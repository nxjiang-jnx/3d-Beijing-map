import {signs,interpolate} from './palaceSurface.js'

// Outer faces and moat: https://www.dpm.org.cn/explore/building/236522.html
// https://img.dpm.org.cn/Uploads/Picture/2020/04/20/s5e9d3ef250ba9.jpg
// https://www.dpm.org.cn/explore/building/236508.html
// https://img.dpm.org.cn/Uploads/Picture/2017/04/26/s58ffed5fbaecb.jpg
// https://en.wikipedia.org/wiki/Forbidden_City (8.62 to 6.66 m batter)
// © OpenStreetMap contributors, ODbL. Axis endpoints on the corner bastions,
// gate podiums and both banks of the 内金水河 outfall. The upper edges vary
// in width. Align the deck and parapets with palaceWestWall and the corner
// towers. Crenel pitch, scuppers, masonry courses, gate steps and the exposed
// drain mouth above its underground reach are estimates.
const W='wall',grey=0x90908e,brick=0x817f7f,edge=0xb9b3a7
const deck=8.36,foot=.014

// At each end the first point is the outer parapet and the second the
// inner one. Surveyed joints are not necessarily perpendicular to the run.
function span(shop,outerA,innerA,outerB,innerB){
  const a=interpolate(outerA,innerA,.5),b=interpolate(outerB,innerB,.5)
  const length=Math.hypot(b[0]-a[0],b[1]-a[1])
  const dx=(b[0]-a[0])/length,dn=(b[1]-a[1])/length
  const project=([x,n])=>(x-a[0])*dx+(n-a[1])*dn
  function p(u,k,z,off=0){
    const l=k<0?outerA:innerA,r=k<0?outerB:innerB
    const [x,n]=interpolate(l,r,u/length)
    const d=k*(off+.98*Math.max(0,1-z/8.22))
    return [x-dn*d,n+dx*d,z]
  }
  const {quad}=shop
  // Closed on the exposed sides and top. Repeated caps stay in this
  // primitive's cell, including along the 778 m east curtain.
  function ledge(k,l,r,low,high,d0,d1,mat,col,repeat=1,ends=true){
    const pt=(u,z,d)=>p(u,k,z,d)
    for(const d of [d0,d1])quad(mat,[pt(l,low,d),pt(r,low,d),
      pt(r,high,d),pt(l,high,d)],col,W,repeat)
    quad(mat,[pt(l,high,d0),pt(r,high,d0),pt(r,high,d1),pt(l,high,d1)],col,W,repeat)
    if(ends)for(const u of [l,r])quad(mat,[pt(u,low,d0),pt(u,low,d1),
      pt(u,high,d1),pt(u,high,d0)],col,W)
  }
  return {length,p,project,ledge,...shop}
}

function masonry(g,k,l,r,base=foot){
  const {p,quad}=g
  for(const [z,h,c,u,v] of [[foot,.762,0xa39f96,5.13,1.51],[.762,8.22,brick,3.45,1.12]]){
    const low=Math.max(z,base)
    if(h<=low)continue
    quad('base',[p(l,k,low),p(r,k,low),p(r,k,h),p(l,k,h)],c,W,
      (r-l)/u,(h-low)/v,l/u,low/v)
  }
}

function parapet(g,k){
  const {length:L,ledge}=g,outer=k<0
  // Split the continuous courses so the long eastern curtain can be
  // culled by the same masonry cells as the neighbouring buildings.
  const n=Math.ceil(L/66)
  for(let i=0;i<n;i++){
    const l=i*L/n,r=(i+1)*L/n,d=r-l
    ledge(k,l,r,8.14,8.33,-.147,.102,'base',grey,d/3,false)
    if(outer)ledge(k,l,r,deck,9.28,-.7,0,'base',grey,d/2.95,false)
    else{
      ledge(k,l,r,deck,9.33,-.56,-.02,'base',grey,d/2.9,false)
      ledge(k,l,r,9.33,9.44,-.605,.025,'slab',0x918e87,d/1.15,false)
    }
  }
  const count=Math.round(L/2.09),pitch=L/count,w=.305*pitch
  for(let i=0;i<count;i++){
    const u=(i+.5)*pitch
    if(outer){
      ledge(k,u-w,u+w,9.28,9.92,-.7,0,'base',i%3===1?0x817e7c:grey)
      ledge(k,u-w-.02,u+w+.02,9.92,10,-.727,.027,'plain',0x74736f)
    }else if(i%6===2)ledge(k,u-.16,u+.16,7.81,8.03,-.122,.646,'base',0x81807d)
  }
}

// Walk up to the raised podia of the four gates. The deck on the
// corner platforms is at grade.
function steps({p,quad,length},end,height){
  const count=Math.round((height-deck)/.17),run=.312
  const at=(u,s,z)=>p(end<0?u:length-u,s,z,-.943)
  for(let i=0;i<count;i++){
    const l=run*i,r=l+run,h=height-(height-deck)*i/count
    const low=height-(height-deck)*(i+1)/count
    quad('slab',[at(l,-1,h),at(l,1,h),at(r,1,h),at(r,-1,h)],edge,W,3,.33)
    quad('base',[at(r,-1,low),at(r,1,low),at(r,1,h),at(r,-1,h)],grey,W,2)
    for(const s of signs)quad('base',[at(l,s,deck),at(r,s,deck),at(r,s,h),at(l,s,h)],grey,W)
  }
}

// The river narrows to 3.04 m at the inboard edge of 156149069. Only
// the inside has a visible mouth. Way 40422108 continues below the berm
// to the moat so the south face and its foundation remain uninterrupted.
function outfall(g,u){
  const {p,quad,length}=g
  const a=1.411,shoulder=.865,rise=.798,crown=1.806
  const pt=(x,z,d=0)=>p(u+x,1,z,d)
  masonry(g,1,0,u-a)
  masonry(g,1,u+a,length)
  masonry(g,1,u-a,u+a,crown)
  const arc=(i,d=0,r=0)=>{
    const t=i*Math.PI/16
    return pt(-(a+r)*Math.cos(t),shoulder+(rise+r)*Math.sin(t),d)
  }
  // Keep the dark throat in front of the low underwater bank generated
  // around the closed river polygon in palace.js.
  const back=-.532
  for(let i=0;i<16;i++){
    const x=j=>-a*Math.cos(j*Math.PI/16)
    const P=arc(i),Q=arc(i+1)
    quad('base',[P,Q,pt(x(i+1),crown),pt(x(i),crown)],brick,W,.14,.62)
    quad('base',[P,Q,arc(i+1,back),arc(i,back)],0x746d63,W,.26,.61)
    quad('plain',[pt(x(i),.121,back),pt(x(i+1),.121,back),
      arc(i+1,back),arc(i,back)],0x262b2c,W)
    quad('base',[arc(i,.113),arc(i+1,.113),arc(i+1,.113,.259),arc(i,.113,.259)],
      i%3===1?0xcec6b8:edge,W,.323,.61)
    for(const r of [0,.259])quad('base',[arc(i,0,r),arc(i+1,0,r),
      arc(i+1,.113,r),arc(i,.113,r)],grey,W,.27,.32)
  }
  for(const s of signs){
    const x=s*a
    quad('base',[pt(x,.073,back),pt(x,.073,.113),pt(x,shoulder,.113),pt(x,shoulder,back)],grey,W)
    g.ledge(1,Math.min(u+x,u+x+s*.259),Math.max(u+x,u+x+s*.259),.071,shoulder,-.045,.113,'base',edge)
  }
  quad('plain',[pt(-a,.188,back),pt(a,.188,back),pt(a,.188,.038),pt(-a,.188,.038)],0x394f54,'water')
}

function curtain(g,drain){
  const {length:L,p,quad}=g,n=Math.ceil(L/66)
  for(const k of signs){
    if(k===1&&drain)outfall(g,g.project(drain)+.272)
    else for(let i=0;i<n;i++)masonry(g,k,i*L/n,(i+1)*L/n)
    parapet(g,k)
    for(let i=0;i<n;i++){
      const l=i*L/n,r=(i+1)*L/n
      quad('base',[p(l,k,8.22),p(r,k,8.22),p(r,k,deck),p(l,k,deck)],grey,W,(r-l)/3.4)
    }
  }
  for(let i=0;i<n;i++){
    const l=i*L/n,r=(i+1)*L/n
    quad('path',[p(l,-1,deck),p(r,-1,deck),p(r,1,deck),p(l,1,deck)],
      0xa69f92,W,(r-l)/.86,7.44,l/.86)
  }
  for(const u of [0,L]){
    quad('base',[p(u,-1,foot),p(u,1,foot),p(u,1,deck),p(u,-1,deck)],grey,W,2,7)
    for(const k of signs){
      const w=k===1?.56:.7,h=k===1?9.44:9.28
      quad('base',[p(u,k,deck,-w),p(u,k,deck),p(u,k,h),p(u,k,h,-w)],grey,W)
    }
  }
}

// The west wall north of 西华门 is provided by palaceWestWall. Match
// palaceCourts.meridianGate's actual 190 m podium: its east face stops
// 2.8 m short of the mapped end while its west extends 2.4 m beyond it.
const runs=[
  [156149281,[0,1,3,2],-1,10.39],
  [638206927,[1,2,0,3],1,10],
  [156149069,[0,6,1,2],-1,10],
  [156151148,[4,3,5,0],1,10.39],
  [156151306,[5,4,6,0],-1,10.39],
  // The two north curtains run east to west. Their ends share OSM
  // nodes with the gatehouse (638741722) and both corner platforms.
  [156148328,[1,2,0,5],1,10],
  [156148390,[0,5,1,2],-1,10]
]

export function buildRamparts(shop,ways){
  const ids=[]
  for(const [id,indices,end,height] of runs){
    const q=ways.get(id)
    if(!q?.p)continue
    const ends=indices.map(i=>q.p[i])
    if(ends.some(v=>!v))continue
    if(id===638206927||id===156149069){
      const west=id===638206927,start=west?2:0
      for(let i=start;i<start+2;i++)ends[i]=[west?-96.24:93.74,ends[i][1]]
    }
    const g=span(shop,...ends)
    curtain(g,id===156149069?q.p[4]:null)
    steps(g,end,height)
    ids.push(id)
  }
  return ids
}
