import {polygon,interpolate,signs} from './palaceSurface.js'
import {imperialHall} from './palaceRoofs.js'

const stone=0xd3cdbf,light=0xe5e2da

// Individually jointed and chamfered flagstones on the raised imperial walk.
function paving({quad},x,south,north,width,cols,y,tint){
  const rows=Math.ceil((north-south)/1.16)
  const w=width/cols,d=(north-south)/rows
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const u=x-width/2+w*(i+.5),v=south+d*(j+.5)
    const foot=polygon(u,v,w,d),cap=polygon(u,v,w-.029,d-.03)
    const top=y+(((j+61)*71+i*29)%13)*.00061
    const vertices=cap.map(p=>[...p,top])
    const shift=(i*37+j*123)%23/23
    quad('slab',vertices,tint,'road',1.2,.85,shift,shift*3)
    for(let edge=0;edge<4;edge++){
      const k=(edge+1)%4
      quad('plain',[[...foot[edge],y-.032],[...foot[k],y-.032],vertices[k],vertices[edge]],0x736e62,'road')
    }
  }
}

function terraceStones(shop){
  const width=60.7,depth=43.66,cols=94,rows=67,w=width/cols,d=depth/rows
  let seed=17636
  const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const x=1.18+(i+.5-cols/2)*w,n=326.88+(j+.5)*d
    const z=8.15+random()*.007
    const slab=Math.floor(random()*16),s=slab%4,t=Math.floor(slab/4)
    const rotate=Math.floor(random()*4)
    const q=polygon(x,n,w-.016,d-.016).map(a=>[...a,z])
    const base=polygon(x,n,w,d).map(a=>[...a,8.129])
    const uv=polygon((s+.5)/4,(t+.5)/4,.232,.232)
    const tex=uv.map((_,k)=>uv[(k+rotate)%4])
    shop.face('paver',q,0xffffff,'building',tex)
    for(let k=0;k<4;k++){
      const l=(k+1)%4
      shop.quad('plain',[base[k],base[l],q[l],q[k]],0x756f63,'building')
    }
  }
}

export function palaceGround(shop,perimeter){
  const {horizontal,block}=shop
  horizontal('court',perimeter,.083,0xd5cfc9,'ground',.57,.46)
  horizontal('path',polygon(-1,-42,79.5,80.7),.09,0xe3dccc,'ground',1.13,.63)
  for(const [n,d] of [[36,63],[125,48],[246,106],[576,26]]){
    horizontal('court',polygon(.4,n,159,d),.094,0xcdc9c2,'ground',.53,.38)
    for(const k of signs){
      horizontal('court',polygon(k*87.3,n,14,d),.095,0xaaa59f,'ground',.56,.42)
      block('base',k*80.23,n,.092,.37,d,.034,0xa8a193,'road',1.7)
    }
  }
  for(const [x,a,b,width,cols] of [[-1.4,-82,69,8,5],[-.6,91.5,151.3,7.5,5],
    [0,201.5,300.1,7.7,5],[1,561.5,591.9,7,5],[1,623,666,8,5]]){
    block('plain',x,(a+b)/2,.08,width+.15,b-a,.064,0x71695a,'road')
    paving(shop,x,a,b,width,cols,.17,0xf5f0e9)
    for(const k of signs)block('base',x+k*(width/2+.11),(a+b)/2,.084,.24,b-a,.086,0xe0dad7,'road',1.6)
  }
  for(const [n,w] of [[51,184],[143,187],[227,195],[282,185],[339,188],[451,201],[567,203],[602,212]]){
    horizontal('path',polygon(.4,n,w,4.6),.112,0xcfcac4,'road',1.22,.83)
    for(const k of signs)block('plain',0,n+2.36*k,.093,w,.24,.023,0x8e8371,'road')
  }
}

// Sloping and horizontal rails share one construction. The upper openings
// between the carved balusters are real voids, including along the staircases.
// Two connected rail runs share one carved end post in their local frame.
// Remember only joints, and only for the lifetime of that workshop.
const railEnds=new WeakMap()
export function balustrade(shop,a,b,decorated=false,kind='building'){
  const {block,drum,quad,band}=shop
  const [x,n]=a,[u,v]=b,len=Math.hypot(x-u,n-v)
  if(len<.4)return
  const count=Math.max(1,Math.round(len/2.02))
  const tx=(u-x)/len,tn=(v-n)/len
  if(!railEnds.has(shop))railEnds.set(shop,new Set())
  const ends=railEnds.get(shop)
  const point=(i,off,z)=>{
    const p=interpolate(a,b,i/count)
    return [p[0]+off*tn,p[1]-off*tx,p[2]+z]
  }
  for(let i=0;i<=count;i++){
    const [X,N,Y]=point(i,0,0)
    const end=i===0||i===count
    const key=end&&[kind,Math.round(1000*X),Math.round(1000*N),Math.round(1000*Y)].join('/')
    if(!end||!ends.has(key)){
      block('panel',X,N,Y,.303,.303,1.03,0xffffff,kind)
      block('plain',X,N,Y+.99,.32,.32,.08,light,kind)
      drum('post',X,N,Y+1.07,.164,.15,.35,0xe7e1d8,kind,8)
      if(end)ends.add(key)
    }
    if(i===count)break
    if(decorated){
      const [A,B,Z]=point(i,.32,-.23)
      block('base',A,B,Z,.28+Math.abs(tn)*.54,.28+Math.abs(tx)*.54,.215,0xccc5b3,kind)
      const p=point(i,.644,-.198)
      drum('post',...p,.08,.158,.19,stone,kind,7)
    }
    for(const [z,h,w,mat] of [[0,.13,.158,'base'],[.13,.49,.097,'panel'],[.84,.12,.104,'panel']]){
      for(const k of signs)band(mat,point(i,w*k,z),point(i+1,w*k,z),h,0xffffff,kind)
      quad('plain',[point(i,w,z+h),point(i+1,w,z+h),point(i+1,-w,z+h),point(i,-w,z+h)],light,kind)
    }
    for(const j of [.3,.5,.7]){
      const [X,N,Y]=point(i+j,0,.598)
      drum('panel',X,N,Y,.073,.138,.25,0xffffff,kind,5)
    }
  }
}

function ramp(shop,x,y,n,end,level,height){
  const {quad,block,grid,profiles}=shop
  const steps=16,rise=height/steps,d=(end-n)/steps
  for(const k of signs)for(const [l,w] of [[3.21,2.5],[9.4,4.86]]){
    for(let j=0;j<steps;j++){
      const z=y+j*rise
      block('base',x+k*l,n+d*(j+.5),z-.1,w,Math.abs(d),rise+.1,0xdedbd0,'building',2.1)
      block('plain',x+k*l,n+d*j,z+rise-.036,w,.076,.038,stone,'building')
    }
  }
  const p=(a,b)=>[x+a*3.93,n+(end-n)*b,y+height*b+.144]
  const image=profiles.tablet
  const rows=[]
  for(let j=0;j<=44;j++){
    const row=[],v=(level+j/44)/3
    for(let i=0;i<=32;i++){
      const u=i/32,q=p(u-.5,j/44)
      q[2]+=.088*(image[Math.round((1-v)*136)][Math.round(60*u)]/255-.25)
      row.push([q,u,v])
    }
    rows.push(row)
  }
  grid('carving',rows)
  for(const k of signs){
    for(const a of [4.51,6.85,11.99]){
      balustrade(shop,[x+k*a,n,y],[x+k*a,end,y+height])
    }
    for(const [a,b] of [[1.89,2.07],[4.45,6.98],[11.81,12.18]]){
      const low=[x+k*a,n,y+.226],high=[x+k*a,end,y+height+.226]
      quad('panel',[low,[x+k*b,n,y+.226],[x+k*b,end,y+height+.226],high],0xeae7de,'building',1,Math.abs(end-n)/2.4)
      shop.band('base',low,high,-height-.11,0xeee7dc,'building',3)
      shop.band('base',[x+k*b,n,y+.226],[x+k*b,end,y+height+.226],-height-.11,0xe9dfca,'building',3)
      shop.band('panel',low,[x+k*b,n,y+.226],-.26,0xfdf8e8,'building')
    }
  }
}

// The three-storey base is one continuous I-shaped terrace. Extents are fitted
// to OSM 638449433 and 638467894 and the measured setbacks of the visible stairs.
export function threePlatforms(shop){
  const {wall,horizontal,block,drum}=shop
  const h=2.71,x=1.18
  for(let i=0;i<3;i++){
    const z=i*h,off=i*5.8,a=44.16-off,b=66.3-off,c=35.8-off
    const south=315+off,north=544-off
    const right=[[a,south],[a,350+off],[b,350+off],[b,439-off],[c,439-off],
      [c,471+off],[b,471+off],[b,north]]
    const outline=[...right,...right.slice().reverse().map(([u,v])=>[-u,v])].map(([u,v])=>[x+u,v])
    wall('base',outline,z,h,0xffffff,'building',8.3)
    horizontal('court',outline,z+h,0xe1e0dd,'building',.62,.54)
    for(let j=0;j<outline.length;j++){
      const p=outline[j],q=outline[(j+1)%outline.length]
      const L=Math.hypot(q[0]-p[0],q[1]-p[1])
      const dx=(q[1]-p[1])/L,dn=(p[0]-q[0])/L
      const pt=(t,r,H)=>[p[0]+(q[0]-p[0])*t+dx*r,p[1]+(q[1]-p[1])*t+dn*r,z+H]
      for(const [k,T] of [[.04,.22],[1.66,.132],[2.4,.284]]){
        const r=k>2?.205:.125
        shop.band('base',pt(0,r,k),pt(1,r,k),T,0xf7f2ea,'building',L/4)
        shop.quad('panel',[pt(0,0,k+T),pt(1,0,k+T),pt(1,r,k+T),pt(0,r,k+T)],0xfdf9ed,'building',L/2)
      }
      const cross=p[1]===q[1]&&(p[1]===south||p[1]===north)
      if(cross){
        for(const k of signs){
          const side=k<0?Math.min(p[0],q[0]):Math.max(p[0],q[0])
          const v=p[1]===south?south+.2:north-.2
          const f=[side,v,z+h],t=[x+k*12.1,v,z+h]
          if(k*dn<0)balustrade(shop,f,t,true)
          else balustrade(shop,t,f,true)
        }
      }else balustrade(shop,pt(0,-.19,h),pt(1,-.19,h),true)
    }
    for(const k of signs){
      const v=k<0?south:north
      const start=i===0?k<0?300:561.6:v+k*5.68
      ramp(shop,x,z,start,v-k*.2,i,h)
    }
  }
  terraceStones(shop)
  terraceInstruments(shop,x)
  // Keep the first pair clear of the instruments on the south corners.
  for(const k of signs)for(let j=0;j<9;j++){
    const u=x+k*30.44,n=333.1+j*4.03,z=8.13
    block('panel',u,n,z,1.45,1.45,.25)
    for(const l of signs)for(const a of signs)drum('plain',u+l*.32,n+a*.29,z+.25,.088,.121,.55,0x405046)
    for(const [y,r,R,H] of [[.64,.36,.61,.46],[1.1,.61,.55,.28],[1.38,.6,.69,.12],[1.5,.61,.33,.23],[1.73,.28,.09,.17]])
      drum('plain',u,n,z+y,r,R,H,0x3f554c,'building',14)
    for(const a of signs)block('plain',u+a*.59,n,z+1.24,.097,.25,.48,0x3b5046)
  }
}

// DPM 236465, photographs dc/1609 and dc/2536. The two instruments sit
// inside the corner rails. Dimensions and offsets are scaled against the
// balusters in the views from the southeast (Commons 32709553).
export function terraceInstruments({block,drum,quad,face},axis,n=329.44,z=8.15,offset=29.65){
  for(const side of signs){
    const x=axis+offset*side
    const course=(base,w,h,mat='panel')=>block(mat,x,n,z+base,w,w,h,0xe1ddd4,'building')
    course(0,1.92,.12,'base')
    course(.12,1.75,.23)
    course(.35,1.56,.11,'base')
    course(.46,1.66,.09)
    if(side>0){
      // Equatorial sundial. The gnomon is parallel to Earth's axis, with
      // both ends projecting through the marble plate at Beijing's latitude.
      for(const i of signs)for(const j of signs)
        drum('base',x+i*.4,n+j*.4,z+.55,.17,.156,1.36,0xe9e5dc)
      course(1.91,1.36,.15)
      course(2.06,1.58,.12,'base')
      course(2.18,.72,.58)
      const lat=39.915*Math.PI/180,c=Math.cos(lat),s=Math.sin(lat)
      const p=(j,r,t)=>{
        const a=j*Math.PI/48,b=r*Math.sin(a)
        return [x+r*Math.cos(a),n-b*s+t*c,z+3.05+b*c+t*s]
      }
      for(let j=0;j<96;j++){
        quad('plain',[p(j,.45,-.074),p(j+1,.45,-.074),p(j+1,.45,.074),p(j,.45,.074)],0xb5b1a9)
        for(const k of signs){
          face('plain',[p(0,0,k*.074),p(j,.45,k*.074),p(j+1,.45,k*.074)],0xe1dcd1)
          const mark=(u,r)=>p(j+u,r,k*.077)
          const inner=j%8?.365:.28
          quad('plain',[mark(-.12,inner),mark(.12,inner),mark(.12,.426),mark(-.12,.426)],0x877b68)
        }
        if(j%8===0)quad('plain',[p(j,.014,-.67),p(j+8,.014,-.67),p(j+8,.014,.67),p(j,.014,.67)],0x3e3931)
      }
    }else{
      // Jia Liang stone canopy, the four openings and undercut plinth are
      // visible from the stairs and from the north edge of the forecourt.
      for(const [h,w,H] of [[.55,1.4,.31],[.86,1.53,.12],[.98,1.38,.21],[1.19,.82,.73],[1.92,1.27,.17],[2.09,1.66,.19]])course(h,w,H)
      for(const i of signs)for(const j of signs)
        block('panel',x+i*.586,n+j*.586,z+2.28,.21,.21,.9,0xe5e2dc)
      course(3.18,1.45,.19)
      course(3.37,1.73,.12)
      for(let i=0;i<4;i++){
        const pt=(u,t)=>[x+(1-t)*[u,.92,-u,-.92][i]+t*[u,.92,-u,-.92][i]*.54,n+(1-t)*[-.92,u,.92,-u][i],
          z+3.48+.48*t*t+.08*(1-t)*Math.abs(u)**4]
        for(let j=0;j<14;j++)for(let m=0;m<4;m++){
          const u=j/14*1.84-.92,v=u+1.84/14,a=m/4,b=a+.25
          quad('plain',[pt(u,a),pt(v,a),pt(v,b),pt(u,b)],j%2?0xaeaaa1:0xcac7c1)
        }
      }
      block('base',x,n,z+3.93,1.03,.1,.1,0xe7e1d8)
      for(const k of signs)drum('post',x+k*.47,n,z+3.95,.073,.041,.19,0xd9d4cb)
    }
  }
}

// 午门明三暗五. Three square mouths, a vaulted rear colonnade of five,
// and two side tunnels that turn through the wings before reaching the north.
// https://www.dpm.org.cn/explore/building/236454.html
export const meridianDeck=12
export function meridianGate(shop){
  const {block,band,quad}=shop
  const x=-1.25,H=meridianDeck,south=-2.4,north=24.7
  function mass(l,r,a,b,h=H){
    const center=x+(r+l)/2,v=(a+b)/2
    block('plaster',center,v,0,r-l,b-a,h,0xd7b5a9,'wall',21)
    block('base',center,v,0,r-l+.075,b-a+.075,1.49,0xd9cbba,'wall',7.3)
    block('plain',center,v,h-.21,r-l+.15,b-a+.13,.21,0x837465,'wall')
  }
  function vault(cx,a,b,r,level,roundFront=false){
    const span=r*2
    const edge=(i,n)=>{
      const t=Math.PI*i/20
      return [cx-r*Math.cos(t),n,level+r*Math.sin(t)]
    }
    const crown=level+r+.06
    block('plaster',cx,(a+b)/2,crown,span,b-a,H-crown,0xd7b5a9,'wall',16)
    block('plain',cx,(a+b)/2,H-.21,span,b-a+.13,.21,0x837465,'wall')
    for(let j=0;j<20;j++){
      const p=edge(j,a),q=edge(j+1,a),r0=edge(j,b),s=edge(j+1,b)
      quad('battlement',[p,q,s,r0],0x635448,'wall',1,5)
      for(const [P,Q] of [[p,q],[r0,s]])quad('plaster',[P,Q,[Q[0],Q[1],crown],[P[0],P[1],crown]],0xd7b5a9,'wall')
    }
    if(!roundFront){
      const e=south
      block('plaster',cx,(a+e)/2,crown-.05,span,a-e,H-crown+.05,0xd7b5a9,'wall')
      block('ridge',cx,e-.14,crown-.11,span+2.75,.55,.86,0xbd8352,'wall',3)
      block('plain',cx,e-.13,crown+.75,span+2.91,.62,.069,0xbfa682,'wall')
    }
    for(const k of signs){
      band('battlement',[cx+k*(r-.034),roundFront?a:south,0],[cx+k*(r-.034),b,0],level,0x725d4e,'wall',4)
    }
  }
  let cursor=-69
  for(const u of [-54,-14.6,0,14.6,54]){
    const radius=u===0?2.81:2.47,wing=Math.abs(u)>39
    mass(cursor,u-radius,south,north)
    vault(x+u,wing?-29:3,north,radius,u===0?3.98:3.65,wing)
    cursor=u+radius
  }
  mass(cursor,69,south,north)
  // The wing arches continue through the base. Leave a cross-passage in the
  // inner face directly below the gallery instead of painting on dark openings.
  for(const k of signs){
    const p=(a,b,n,N)=>mass(Math.min(a*k,b*k),Math.max(a*k,b*k),n,N)
    p(40,51.53,-29,south)
    p(56.47,62.2,-29,south)
    p(40,62.2,-82.4,-34)
    p(56.47,62.2,-34,-29)
    block('plaster',x+k*48.25,-31.5,5.7,16.5,5,H-5.7,0xd7b5a9,'wall')
    block('ridge',x+k*39.93,-31.5,5.63,.47,6.8,.65,0xba8864,'wall')
    mass(k===1?69:-95,k===1?95:-69,.05,13.45,10)
    const cx=x+k*51.11
    block('battlement',cx,-42,H-.08,22.56,80.9,.22,0x776e62,'wall',8)
    for(const u of [40.23,62.0]){
      const v=x+k*u
      block('battlement',v,-42,H,.48,80.4,.87,0xb1a89b,'wall',6.3)
      for(let j=0;j<56;j++)block('battlement',v,-81.56+j*1.43,H+.87,.48,.77,.46,0xaaa59c,'wall')
    }
    for(const n of [10,-71])imperialHall(shop,cx,n,23.7,23.6,H+.15,15.6,'pavilion')
  }
  for(const v of [south,north]){
    block('battlement',x,v,H-.02,79.9,.42,1.22,0xaba69d,'wall',5.2)
    for(let j=0;j<57;j++)block('battlement',x-39.4+j*1.41,v,H+1.2,.84,.4,.4,0xb5b0a7,'wall')
  }
  block('base',x,10.8,H,63.13,24.27,1.22,0xded9cc,'wall',6)
  for(const k of signs)balustrade(shop,[x-31.4,10.8+k*11.85,H+1.22],[x+31.4,10.8+k*11.85,H+1.22])
  imperialHall(shop,x,10.8,65.44,29.35,H+1.22,37.95-H-1.22,'meridian')
}
