import * as T from 'three'
import {gardenKit} from './parks.js'
import {aquatics} from './olympicCube.js'
import {forecourt} from './olympicPlaza.js'

// WGS84 centroids from https://www.openstreetmap.org/way/152301551 and
// https://www.openstreetmap.org/way/29201257 © OpenStreetMap contributors, ODbL.
// Coordinates in microdegrees relative to 116 E, 39 N (gardenKit convention).
const {cos,sin,PI}=Math, turn=2*PI
const stadium=[390283.98,991413.91]
export const olympicBounds=[
  Array.from({length:64},(_,i)=>[
    stadium[0]+1790*cos(i*turn/64),stadium[1]+1504*sin(i*turn/64)
  ]),
  [[383075,992359],[383165,990730],[385270,990798],[385180,992427]]
]

export function buildOlympic(ctx){
  const kit=gardenKit(ctx)
  kit.site(...stadium,0,()=>{
    bowl(kit)
    shell(kit)
  },-.03175)
  kit.finish('国家体育场 · 鸟巢')
  aquatics(kit,ctx.group)
  forecourt(kit)
}

// https://www.n-s.cn/article_8f40ed628459423285ef875561413fb1.html
// https://zh.wikipedia.org/wiki/国家体育场_(北京市)
// https://commons.wikimedia.org/wiki/File:Beijing_China_Beijing-National-Stadium-01.jpg
// The 24 bays, saddle and rolled rim are constrained by the elevation and the
// aerial image. The secondary steel paths are interpolated, not a shop drawing.
// Aperture fitted to https://www.openstreetmap.org/way/261554590
const A=148.2,B=166.15,rx=63.35,rz=92.8,R=9
const top=t=>42.8+25.7*cos(t)**2
const span=(a,b,t,y)=>[a*cos(t),y,b*sin(t)]
const opening=(t,h=0)=>span(rx,rz,t,50+5.7*cos(t)**2+h)
function deck(x,z){
  const t=Math.atan2(z/(B-R),x/(A-R))
  const r=Math.hypot(x/(A-R),z/(B-R))
  const k=1/Math.hypot(cos(t)*(A-R)/rx,sin(t)*(B-R)/rz)
  const v=Math.atan2(z/rz,x/rx)
  return [x,top(t)+(opening(v)[1]-top(t))*(1-r)/(1-k),z]
}
// From a flared support up through a quarter-round into the roof plane.
function rim(t,u){
  const y=top(t)-R
  if(u<=0){
    const inset=-u*(18-2*u)
    return span(A-inset,B-inset,t,y+(y-.25)*u)
  }
  const d=R*(1-cos(u*PI/2))
  return span(A-d,B-d,t,y+R*sin(u*PI/2))
}

function shell({face,random}){
  const steel=0xe0dfda,silver=0xcdd1d1,web=0x73797c
  // Sweep each box section continuously. Sampling the neighbouring centres
  // on either side of the eave avoids an open joint where the normals turn.
  function girder(path,width,depth,color,offset=0){
    const points=path.map(([p])=>new T.Vector3(...p))
    let prev
    for(let i=0;i<path.length;i++){
      const [,t,u]=path[i]
      const angle=Math.max(0,u)*PI/2
      const n=new T.Vector3(cos(angle)*cos(t),sin(angle),cos(angle)*sin(t))
      const v=points[Math.min(i+1,points.length-1)].clone().sub(points[Math.max(i-1,0)]).normalize()
      const side=v.clone().cross(n).normalize()
      n.crossVectors(side,v).normalize()
      const corner=(w,d)=>{
        const p=points[i].clone().addScaledVector(n,offset-d).addScaledVector(side,width*w)
        p.y=Math.max(.22,Math.min(68.5,p.y))
        return p.toArray()
      }
      const next=[corner(-.5,0),corner(.5,0),corner(.5,depth),corner(-.5,depth)]
      const kind=u>0?'roof':'building'
      if(prev)for(let j=0;j<4;j++){
        const k=(j+1)%4
        face(kind,j===0?color:j===2?0x9ca2a1:web,prev[j],next[j],next[k],prev[k])
      }
      prev=next
    }
  }
  const sample=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n))
  const ring=(n,fn)=>sample(n,u=>fn(u*turn))
  // The waterproof layer sits behind the open steel. No opaque skirt around
  // the concourse. Its floor plates and red parapets are visible through it.
  for(let i=0;i<144;i++){
    const t=turn*i/144,v=turn*(i+1)/144
    function membrane(a,r){
      const [x,,z]=span((A-R)*(1-r)+rx*r,(B-R)*(1-r)+rz*r,a,0)
      const p=deck(x,z)
      p[1]-=1.95
      return p
    }
    for(let j=0;j<6;j++){
      const a=j/6,b=(j+1)/6
      face('roof',0xb0b2b3,membrane(t,a),membrane(t,b),membrane(v,b),membrane(v,a))
    }
    const fold=(a,u)=>{
      const [x,h,z]=rim(a,u)
      const d=1.95*cos(u*PI/2)
      return [x-d*cos(a),h-1.95*sin(u*PI/2),z-d*sin(a)]
    }
    for(let j=1;j<5;j++)face('roof',0x969b9e,fold(t,j/5),fold(v,j/5),fold(v,(j+1)/5),fold(t,(j+1)/5))
    face('roof',0x535960,opening(t,-6),opening(t),opening(v),opening(v,-6))
  }
  for(const y of [0,-2,-5.9])girder(ring(144,t=>[opening(t,y),t,1]),1.35,.69,steel)
  girder(ring(144,t=>[rim(t,.2),t,.2]),1.15,1.8,web,-1.75)

  // Tangents to the roof opening, projected to the outer ellipse. Changing
  // the tangent distance adds shorter crossing chords in the outer annulus.
  const angle=(x,z)=>Math.atan2(z/(B-R),x/(A-R))
  function chord(t,scale,main){
    const cx=rx*cos(t)*scale,cz=rz*sin(t)*scale,dx=-rx*sin(t),dz=rz*cos(t)
    const aa=(dx/(A-R))**2+(dz/(B-R))**2
    const ab=cx*dx/(A-R)**2+cz*dz/(B-R)**2
    const cc=(cx/(A-R))**2+(cz/(B-R))**2-1
    const delta=Math.sqrt(ab*ab-aa*cc)
    const p=s=>deck(cx+dx*(s*delta-ab)/aa,cz+dz*(s*delta-ab)/aa)
    const roof=sample(20,u=>[p(2*u-1),0,1])
    const end=s=>{
      const [x,,z]=p(s),a=angle(x,z)
      const lean=s*(main?.15+.14*random():.07+.47*random())
      const turn=.109*lean
      return [-1,-.75,-.5,-.25,0,.2,.4,.6,.8].map(u=>{
        const v=a+turn*(1-Math.max(0,u))-lean*Math.min(0,u)
        return [rim(v,u),v,u]
      })
    }
    girder([...end(-1),...roof,...end(1).reverse()],main?1.65:1.13,main?1.83:1.18,main?steel:silver,main?0:-.15)
  }
  for(let i=0;i<24;i++){
    const t=turn*(i+.5)/24
    chord(t,1.012,true)
    chord(t+.051+.07*random(),1.23+.37*random(),false)
    chord(t+.165+.07*random(),1.06+.43*random(),false)
    // V-shaped uprights meet at each truss column base and roll onto
    // the roof. A recessed diagonal web ties the ring to the concourse.
    for(const s of [-1,1]){
      const leg=[-1,-.75,-.5,-.25,0,.2,.4,.6,.8,1].map(u=>{
        const v=t+s*(.012+.092*(1+Math.min(0,u))+.032*Math.max(0,u))
        return [rim(v,u),v,u]
      })
      const angle=leg.at(-1)[1]
      const [x,,z]=leg.at(-1)[0]
      const [a,,b]=opening(angle+.74*s)
      for(let j=1;j<=11;j++)leg.push([deck(x+(a-x)*j/11,z+(b-z)*j/11),0,1])
      girder(leg,1.56,1.84,steel,-.27)
      girder(sample(6,u=>{
        const v=t+s*.14*u
        return [span(144-34*u,162-29*u,v,top(v)-7-u*14),v,0]
      }),1.2,1.4,0x7d868b)
    }
    for(let j=0;j<3;j++){
      const start=t+random()*.25,drift=(i+j)%2?1:-1
      const run=drift*(.27+random()*.58)
      const path=sample(9,u=>{
        const v=start+run*u,h=u-1
        return [rim(v,h),v,h]
      })
      girder(path,1.06+random()*.47,1.27,silver,-.43)
    }
  }
}

// The exterior concourses and only the seating, track and playing surface
// visible through the roof opening. Profiles between deck levels are estimates.
function bowl({face,box}){
  const count=144, red=0x9e2323,grey=0xb9b7b1
  const height=t=>28.7+12.3*cos(t)**2
  for(let i=0;i<count;i++){
    const t=turn*i/count,v=turn*(i+1)/count
    const band=(a,b,color,kind='building')=>face(kind,color,a(t),b(t),b(v),a(v))
    const wall=(r,y)=>a=>span(r,r+21,a,typeof y==='function'?y(a):y)
    const rail=(r,h)=>a=>span(r,r+21,a,height(a)+h)
    band(wall(109,.19),rail(109,0),0x3f4246)
    for(const h of [7,15,23]){
      band(wall(109,h),wall(120,h),0x808285)
      band(wall(120,h),wall(120,h+1.45),grey)
      band(wall(110,h+1.45),wall(110,h+4.5),red)
      if(!(i%3))face('building',grey,span(118,139,t,h-7),span(118,139,t,h),span(118,139,t+.012,h),span(118,139,t+.012,h-7))
    }
    band(rail(112,-5.5),rail(112,0),red)
    band(rail(112,0),rail(112,.9),grey)
    band(rail(112,.9),rail(108,.9),grey)
    const seat=(j,dy=0)=>a=>span(49+59*j,83+46*j,a,1+(height(a)-1)*j+dy)
    for(let j=0;j<36;j++){
      const aisle=j===11||j===21
      const tone=aisle?0x554547:i%4===0?0xca6c5d:j%2?0xb73629:0xcb4734
      band(seat(j/36),seat((j+1)/36,-.42),tone)
      band(seat((j+1)/36,-.42),seat((j+1)/36),aisle?grey:0x731d1d)
    }
    band(seat(0),a=>span(49,83,a,.24),0x754941)
    face('ground',0xac604e,[0,.24,0],span(49,83,t,.24),span(49,83,v,.24))
    for(let j=0;j<=9;j++){
      const line=d=>a=>span(38+j*1.17+d,72+j*1.17+d,a,.26)
      band(line(0),line(.092),0xebc8a9,'ground')
    }
    const line=r=>a=>span(r,r,a,.36)
    band(line(9.09),line(9.23),0xf1f0dd,'ground')
  }
  for(let i=0;i<14;i++)box('ground',i%2?0x579149:0x619c52,0,.27,(i-6.5)*110/14,72,.05,110/14)
  const mark=(x,z,w,d)=>box('ground',0xecebd7,x,.33,z,w,.02,d)
  mark(0,0,68,.15)
  for(const s of [-1,1]){
    mark(s*34,0,.15,105)
    mark(0,s*52.5,68,.15)
    for(const [w,d] of [[40.32,16.5],[18.32,5.5]]){
      mark(0,s*(52.5-d),w,.15)
      for(const k of [-1,1])mark(k*w/2,s*(52.5-d/2),.15,d)
    }
  }
}
