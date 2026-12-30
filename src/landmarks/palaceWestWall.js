import {frame} from './palaceCining.js'
import {plane,signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'

// 西河沿, from the north pier of Xihua Gate to the NW turret.
// © OpenStreetMap contributors, ODbL. Eave outlines, light wells and the
// two I-shaped roofs checked in both 2025 Beijing-3 images, tile 1_-1_-1.
// https://www.dpm.org.cn/explore/buildings.html (wall height)
// https://en.wikipedia.org/wiki/Forbidden_City (8.62 to 6.66 m batter)
// https://commons.wikimedia.org/wiki/File:Forbidden_City_20170801_101901.jpg
// https://commons.wikimedia.org/wiki/File:West_Tongzihe_River_of_the_Forbidden_City.jpg
// https://zh.wikipedia.org/wiki/西华门 (screen buildings, blind west windows)
// https://zh.wikipedia.org/wiki/故宫文物医院 (long ranges on the west bank)
// Upper-storey heights, bay counts, minor fittings and hidden faces are estimates.
const B='building',R='roof',W='wall',wood=0x682b21,red=0x963d31
const grey=0x90908e,stone=0xc4bdb1,halfPi=Math.PI/2

// The west face is exposed grey masonry. The notches look across the moat.
// Keep the inner parapet low and uninterrupted along the paved walk.
function rampart(shop,q){
  const [nw,sw,se,,ne]=q.p
  const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2]
  const [x,n]=mid(sw,se),[u,v]=mid(nw,ne)
  const length=Math.hypot(u-x,v-n),half=length/2
  const {block,quad}=frame(shop,(u+x)/2,(v+n)/2,Math.atan2(v-n,u-x))
  for(const k of signs){
    for(const [lo,a,hi,b,col] of [[.02,4.31,.74,4.23,0xa39f96],[.74,4.23,8.22,3.33,0x817f7f]]){
      quad('base',[[-half,k*a,lo],[half,k*a,lo],[half,k*b,hi],[-half,k*b,hi]],col,W,
        length/(lo<.1?5.1:3.45),(hi-lo)/(lo<.1?1.51:1.12))
      const p=(s,y,z)=>[k*half,s*y,z]
      quad('base',[p(-1,a,lo),p(1,a,lo),p(1,b,hi),p(-1,b,hi)],col,W,2,(hi-lo)/1.12)
    }
    block('base',0,k*3.32,8.14,length,.22,.19,grey,W,2.9)
  }
  block('path',0,0,8.22,length,6.66,.14,0xa69f92,W,.86)
  block('base',0,-3.04,8.36,length,.54,.97,grey,W,2.9)
  block('slab',0,-3.04,9.33,length,.63,.11,0x918e87,W,1.15)
  block('base',0,2.98,8.36,length,.7,.92,grey,W,2.95)
  const count=Math.round(length/2.09),pitch=length/count
  for(let i=0;i<count;i++){
    const x=(i+.5)*pitch-half
    block('base',x,2.98,9.28,pitch*.61,.7,.64,i%3===1?0x817e7c:grey,W)
    block('plain',x,2.98,9.92,pitch*.61+.04,.754,.08,0x74736f,W)
    if(i%6===2)block('base',x,-3.59,7.81,.32,.79,.22,0x81807d,W)
  }
}

// The 1970s archive is a group of three screen buildings. The top two
// floors appear above the wall. Separate the dark blind lattice from the
// masonry sill, piers and continuous grey lintel, as in the Xihua view.
function archiveBody(g,w,d,eave,levels,ends){
  const {block,band}=g,a=w/2-1.49,b=d/2-1.51
  block('base',0,0,.074,2*a+.58,2*b+.56,.52,stone,B,2.6)
  block('base',0,0,.594,2*a,2*b,eave-.594,0x999695,B,3.8)
  for(let s=0;s<(ends?4:3);s++){
    if(!ends&&s===1)continue
    const pt=plane(0,0,s),span=s%2?b:a,v=s%2?a:b
    const count=Math.max(3,Math.round(span*2/3.74)),pitch=span*2/count
    const rail=(mat,l,r,f,z,h,tint,repeats)=>band(mat,pt(l,v+f,z),pt(r,v+f,z),h,tint,B,repeats)
    for(let i=0;i<=count;i++){
      const u=i*pitch-span
      rail('column',u-.154,u+.154,.136,.61,eave-.9,0xad796c,1)
      if(i===count)break
      const left=u+.176,right=u+pitch-.176,mid=u+pitch/2
      for(let j=0;j<levels;j++){
        const door=j===0&&s===0&&i===Math.floor(count/2)
        const y=.61+(eave-1.11)*j/levels,h=(eave-1.11)/levels
        const sill=door?0:h*.263,head=y+h*.868
        rail('plain',left,right,.035,y+sill,head-y-sill,wood,1)
        rail(door?'door':'lattice',left+.084,right-.084,.062,y+sill+.075,head-y-sill-.14,
          s===2?0x947779:0xc3afa1,door?2:4)
        rail('plain',mid-.052,mid+.052,.099,y+sill,head-y-sill,red,1)
        rail('plain',left,right,.13,y+sill,.085,red,1)
        if(door){
          block('base',mid,-v-.67,.09,pitch,1.34,.248,stone,B)
          block('slab',mid,-v-.36,.338,pitch,.72,.273,stone,B)
        }
      }
    }
    rail('plain',-span,span,.18,eave-1.09,.62,0x64625f,count)
    rail('plain',-span,span,.19,eave-.58,.094,wood,count)
  }
  block('plain',0,0,eave-.45,w-1.2,d-1.2,.31,wood,B)
}

// A common ridge level for the cross wings and the centre. Extend the
// long slopes into both valleys, matching the cross-roof height curve.
function archive(shop,ways,ids,south,spine,north,w,d,e){
  const a=ways.get(south),b=ways.get(spine),c=ways.get(north)
  if(!a||!b||!c)return
  const angle=Math.atan2(a.x-c.x,c.n-a.n)
  const site=frame(shop,(a.x+c.x)/2,(a.n+c.n)/2,angle)
  const length=Math.hypot(c.x-a.x,c.n-a.n),l=(length-d)/2
  const rise=4.03,depth=b.w-.34
  for(const k of signs){
    const g=frame(site,0,k*length/2,0)
    archiveBody(g,w,d,e,4,true)
    palaceRoof(g,0,0,w,d,e,rise,w-7.84,0,0,false,true)
  }
  archiveBody(frame(site,0,0,halfPi),2*l+6.15,depth,e-.06,4,false)
  for(const k of signs){
    const sample=(s,t,h=0)=>[k*(1-t)*depth/2,s*(l+d*t/2),e+rise*t*(.51+.49*t)+h]
    const rows=[]
    for(let j=0;j<=10;j++){
      const t=j/10
      rows.push(signs.map(s=>[sample(s,t),s*(l+d*t/2)/2.84,t*4.8]))
    }
    site.grid('glaze',rows,0xfff4e2,R)
    site.band('rafterEnd',sample(-1,0,-.26),sample(1,0,-.26),.26,0xe5bb86,R,l*5)
    site.quad('rafter',[sample(-1,0,-.26),sample(1,0,-.26),sample(1,.24,-.24),sample(-1,.24,-.24)],
      0xb39073,R,l*5)
    for(const end of signs){
      const rib=[]
      for(let j=0;j<=10;j++){
        const t=j/10
        rib.push([[-.11,.04],[0,.23],[.11,.04]].map(([off,h])=>{
          const [x,n,z]=sample(end,t,h)
          return [[x+off,n,z],j/2,off*4+.5]
        }))
      }
      site.grid('ridge',rib,0xffdfb7,R)
    }
  }
  site.block('ridge',0,0,e+rise-.1,.54,length,.54,0xffe0ad,R,3.4)
  ids.push(south,spine,north)
}

function middleArchive(g){
  const w=73.65,d=14.34
  archiveBody(g,w,d,17.72,4,true)
  palaceRoof(g,0,0,w,d,13.36,1.06,w-3.41,d-3.36)
  palaceRoof(g,0,0,w,d,17.72,2.05,w-8.34,d-7.94)
  g.block('slab',0,0,19.67,w-8.18,d-7.79,.19,0xaaa7a0,R,1.64)
  for(const k of signs)g.block('base',0,3.07*k,19.86,w-8.14,.16,.14,grey,R,2.54)
  for(const [x,y,w,d] of [[-29.69,-.58,3.35,4.98],[-24.8,1.16,4.68,2.13],[-20.42,-.57,3.32,3.8]]){
    g.block('base',x,y,19.86,w,d,.52,0xa6a6a1,R)
    for(let j=0;j<5;j++)g.block('plain',x+(j-2)*w/5,y,20.38,.14,d-.29,.06,0x666a68,R)
  }
}

// Grey tiles on paired long roofs flank a narrow glazed strip. In the
// summer image the south end of each strip carries a different cross-piece.
function roofLight({block,quad},x,n,w,d,z){
  block('plain',x,n,z-.39,w,d,.39,0x333d45,R)
  const pane=(u,t)=>[x+w*u,n+d*t/2,z+.32*(1-Math.abs(t))]
  const bars=Math.round(w/1.55)
  for(const k of signs){
    quad('plain',[pane(-.5,0),pane(.5,0),pane(.5,k),pane(-.5,k)],k>0?0x758b97:0x9cafb5,R)
    block('plain',x,n+k*d/2,z-.03,w+.11,.15,.14,0xb3bcba,R)
    for(let i=0;i<=bars;i++){
      const f=i/bars-.5
      const p=(a,b)=>{const q=pane(f+a/w,b);q[2]+=.035;return q}
      quad('plain',[p(-.042,0),p(.042,0),p(.042,k),p(-.042,k)],0xa9b4b6,R)
    }
  }
  block('plain',x,n,z+.29,w,.114,.13,0x77848b,R)
}

function hospital(g,w,d,light,off,back){
  const {block,quad,band,grid}=g
  const e=5.41,peak=8.24,a=w/2,b=d/2,front=b-1.15
  block('base',0,0,.085,w-.21,d-1.37,.375,stone,B,2.06)
  block('base',0,0,.46,w-.61,front*2,e-.47,0x8f8e8b,B,2.71)
  const count=w>56?15:13,p=(w-.86)/count
  for(const k of signs){
    const n=k*front
    for(let i=0;i<=count;i++){
      const x=(i-count/2)*p
      block('plain',x,n,.46,.24,.36,4.61,wood,B)
      if(i===count)break
      const entry=k<0&&(i===2||i===count-3),z=entry?.468:1.29
      const panel=(m,l,r,y,top,f,c,t)=>band(m,[x+l,n+k*f,y],[x+r,n+k*f,y],top-y,c,B,t)
      panel('plain',.19,p-.19,z,4.55,.026,wood,1)
      panel(entry?'door':'lattice',.27,p-.27,z+.09,3.69,.063,0xc1ada2,entry?2:4)
      panel('lattice',.27,p-.27,3.83,4.48,.064,0xe0c7ae,5)
      for(const u of [.25,.5,.75])panel('plain',u*p-.036,u*p+.036,z,4.55,.08,red,1)
      if(entry){
        block('base',x+p/2,n-.93,.09,p,1.64,.185,stone,B)
        block('slab',x+p/2,n-.66,.275,p,1.12,.189,stone,B)
      }else block('slab',x+p/2,n,1.18,p-.24,.54,.11,grey,B)
    }
    block('plain',0,n,4.55,w-.54,.47,.72,wood,B)
    block('plain',0,n+k*.24,4.69,w-.52,.056,.26,0x354e4b,B)
  }
  // Roof ribs run down the fall, perpendicular to the two long ridges.
  // The central channel and the glazing interrupt the inner falls.
  const ribs=Math.round(w/.322)
  for(const side of signs){
    const ridge=side*(b*.545)+.4
    for(const inner of [false,true]){
      const from=inner?.4+side*1.54:side*b,start=inner?6.95:e
      const pt=(x,t,h=0)=>[x,from+(ridge-from)*t,start+(peak-start)*t*(.61+.39*t)+h]
      const rows=[]
      for(let j=0;j<=4;j++){
        const row=[]
        for(let i=0;i<=2*ribs;i++)row.push([pt(a*(i/ribs-1),j/4,i%2?.062:0),i/16,j/2])
        rows.push(row)
      }
      grid('plain',rows,inner?0x676966:0x656668,R)
      for(const k of signs){
        for(let j=0;j<4;j++){
          const u=j/4,v=(j+1)/4,x=k*a
          const foot=t=>[x,pt(x,t)[1],e-.13]
          quad('base',[foot(u),foot(v),pt(x,v),pt(x,u)],0x888787,W,1)
          band('plain',pt(x,u,-.09),pt(x,v,-.09),.21,0x595b59,R)
        }
      }
      if(!inner){
        band('plain',pt(-a,0,-.23),pt(a,0,-.23),.26,0x424340,R)
        quad('plain',[pt(-a,0,-.23),pt(a,0,-.23),pt(a,.31,-.35),pt(-a,.31,-.35)],wood,R)
      }
    }
    block('plain',0,ridge,peak-.07,w+.12,.43,.29,0x505453,R)
  }
  block('plain',0,.4,e-.12,w,3.1,1.69,0x4f5151,R)
  roofLight(g,off,.4,light,3.33,7.38)
  if(back){
    const y=back===2?-2.34:-4.02
    block('plain',-a+3.07,y,e-.35,5.81,back===2?15.34:7.91,3.46,0x656969,R)
    roofLight(frame(g,-a+3.07,y,halfPi),0,0,back===2?15.34:7.91,5.22,8.46)
  }
}

// East of the old archive. The pale sheet roof in both surveys ends well
// north of the bevel on 40542461. The narrow apron remains open to the lot.
function yard(g){
  const {block,quad,band}=g,l=12.4,b=4.06,e=5.22
  block('base',0,0,.087,2*l,2*b,.32,0xb3afa5,B,2.71)
  block('base',0,0,.407,2*l-.86,2*b-.84,e-.41,grey,B,3.3)
  for(const s of signs){
    const slope=(a,t,h)=>[a,s*t*b,e+(1-t)*1.06+h]
    quad('plain',[slope(-l,0,0),slope(l,0,0),slope(l,1,0),slope(-l,1,0)],
      s<0?0xbdbcb5:0xa8a6a0,R)
    for(let j=0;j<=36;j++){
      const x=l*(j/18-1)
      quad('plain',[slope(x-.031,0,.036),slope(x+.031,0,.036),slope(x+.031,1,.036),
        slope(x-.031,1,.036)],0xd4d0c5,R)
    }
    band('plain',slope(-l,1,-.19),slope(l,1,-.19),.21,grey,R)
    g.face('plain',[[l*s,-b,e],[l*s,b,e],[l*s,0,e+1.06]],grey,B)
  }
  for(let i=0;i<6;i++){
    const x=(i-2.5)*3.97,door=i===1||i===4
    block('plain',x,b-.41,door?.42:1.62,3.22,.11,door?3.82:2.62,0x666968,B)
    block('plain',x,b-.322,door?.53:1.74,3.03,.08,door?3.61:2.41,door?0x878c8b:0x596267,B)
    for(const k of signs)block('plain',x+k*.51,b-.25,1.71,.067,.06,2.46,grey,B)
  }
}

function riverRoom(g){
  const {block,quad}=g
  block('base',0,0,.083,20.13,5.82,3.01,grey,B,2.22)
  for(let i=-2;i<=2;i++){
    const x=i*3.82
    block(i?'lattice':'door',x,-2.96,i?1.02:.13,2.85,.18,i?1.52:2.41,0xb99686,B,.86)
    block('plain',x,-3.053,2.54,3.01,.14,.17,wood,B)
  }
  for(const s of signs){
    const p=(x,t)=>[x,3.16*s*(1-t),3.09+1.28*t*(.74+.26*t)]
    for(let i=0;i<4;i++){
      const a=i/4,b=(i+1)/4
      quad('plain',[p(-10.19,a),p(10.19,a),p(10.19,b),p(-10.19,b)],0x686966,R)
    }
    g.face('base',[[10.06*s,-3.11,3.08],[10.06*s,3.11,3.08],[10.06*s,0,4.26]],grey,W)
  }
  block('plain',0,0,4.29,20.46,.39,.265,0x545757,R)
}

export function buildWestWall(shop,ways){
  const ids=[]
  function add(id,fn){
    const q=ways.get(id)
    if(!q)return
    fn(q)
    ids.push(id)
  }
  add(156150832,q=>rampart(shop,q))
  archive(shop,ways,ids,157719514,157719513,157719511,28.31,17.05,16.47)
  archive(shop,ways,ids,157718865,157718680,40543882,26.96,16.98,16.42)
  add(40542469,q=>middleArchive(frame(shop,q.x,q.n,halfPi-.0041)))
  // Northward along the river. The two northern roofs continue into the
  // next survey cell. The west-bank access path runs just outside the eaves.
  for(const [id,w,d,angle,light,off,rear] of [
    [625787541,53.11,22.04,.0034,32.43,3.72,2],
    [625787542,52.99,21.11,.0228,35.61,4.21,1],
    [625787543,59.41,20.98,.0201,42.74,4.72,0],
    [40606184,59.25,22.2,.0106,42.9,4.98,1],
    [40606185,51.87,21.29,.0002,34.68,4.2,0],
    [40606186,52.97,21.52,.0087,35.84,4.19,1]
  ])add(id,q=>hospital(frame(shop,q.x,q.n,halfPi-angle),w,d,light,off,rear))
  if(ways.has(625787544)){
    frame(shop,-334.05,654.07,halfPi-.0032).block('path',0,0,.107,378.6,3.48,0,0xd7d0c4,'road',.95)
    shop.block('path',-348.67,464.78,.111,27.9,3.77,0,0xd7d0c4,'road',.95)
  }
  // The roof projects north of the ground trace in the oblique summer
  // image. Fit the western wall to the footprint, keep the eastern drip
  // line west of the 3.30 m revetment offset on waterway 41645244.
  add(40542461,()=>yard(frame(shop,-306.95,314.52,halfPi-.004)))
  add(42569631,q=>riverRoom(frame(shop,q.x,q.n,halfPi-.0368)))
  // Survey 869/868. Two flat covers against the south wall of the lane.
  // The paired marks to the north coincide with the Shou'an gate ensemble.
  if(ways.has(42509072)){
    for(const [x,n,w,d,h,tint] of [[-276.94,682.26,6.61,5.13,3.04,0x767976],
      [-270.62,682.37,4.32,5.88,3.16,0xbdbebc]]){
      const {block}=frame(shop,x,n,-.014)
      block('base',0,0,.084,w-.25,d-.24,h-.084,0x94938e,B,2.68)
      block('plain',0,0,h,w,d,.14,tint,R)
      for(const k of signs)block('plain',k*(w/2-.08),0,h+.14,.16,d,.11,grey,R)
      block('plain',0,-d/2+.09,.12,1.54,.15,2.38,0x555250,B)
    }
  }
  return ids
}
