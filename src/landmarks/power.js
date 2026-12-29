import {envelope,rect,lift,disc,tau} from './eastEnvelope.js'

// Beijing No.1 Thermal Power Plant, retired in 2015. The chimney is not
// an 18-storey building. OSM 764451627, complex 658899045, coal store 764453127.
// https://news.bjd.com.cn/2025/06/12/11196649.shtml
// https://www.beijing.gov.cn/ywdt/yaowen/202405/t20240531_3700067.html
// https://m.thepaper.cn/newsDetail_forward_28931833
// Plant survey frame in metres relative to the flue centre. Silos, boiler
// halls and conveyor positions checked against the June and December mosaics.
// Platform spacing, taper and individual panels are photographic estimates.
const lon=116.479200726,lat=39.910148305
const east=(lon-116.46)*85500,north=(lat-39.91)*111034
const halls=[[-69,-75.2,25,38],[-26.7,-70.2,27,38],[20.9,-73.6,25.2,37.7],[61,-70.3,26.3,34.6]]
export const plantBounds=[disc(0,0,9,24),rect(134,21,-196,196.5),
  rect(170,31,-4.3,-127.4),...halls.map(([x,y,w,d])=>rect(w,d,x,y))]
  .map(path=>path.map(([x,y])=>[lon+x/85500,lat+y/111034]))
const steel=0x525f61,zinc=0x949c9c,grey=0xbab9b1
const profile=[[0,9.2],[21,8.3],[60,7],[130,5.2],[184,4.14],[240,4.02]]
function radius(z){
  for(let k=1;k<profile.length;k++){
    const [h,r]=profile[k],[base,a]=profile[k-1]
    if(z<=h)return a+(z-base)*(r-a)/(h-base)
  }
  return 4.02
}
const at=(t,z,r=radius(z))=>[Math.sin(t)*r,-Math.cos(t)*r,z]
const circle=(z,r=radius(z))=>lift(disc(0,0,r,72),z)
function chimney(m){
  // Casting lifts with fine circumferential joints and isolated weather streaks.
  for(let k=0;k<120;k++){
    const z=2*k,p=circle(z),q=circle(z+1.966)
    m.ring(p,q,k%9===0?0xc1c1b8:k%5===0?0xbdbdb5:0xc6c6bc,'stone')
    m.ring(q,circle(z+2),0xa7a7a1,'stone')
  }
  m.ring(circle(240),circle(240,3.55),0x766d64,'roof')
  m.ring(circle(240,3.55),circle(222,3.55),0x322e2b,'roof')
  m.cap(circle(222,3.55),0x252421)
  for(const z of [61,130,184,232]){
    const r=radius(z)+1.03
    m.ring(circle(z-.19,r),circle(z,r),steel)
    m.ring(circle(z,r),circle(z),zinc)
    for(const h of [.56,1.08])m.ring(circle(z+h,r),circle(z+h+.068,r),steel)
    for(let j=0;j<28;j++){
      const t=j*tau/28
      m.beam(at(t,z,r),at(t,z+1.08,r),.055,.055,steel)
      m.beam(at(t,z,r),at(t,z-(z===232?4:1.9)),.092,.09,steel)
    }
  }
  for(let i=0;i<32;i++){
    const t=i*tau/32
    const arc=v=>at(t,232+7.8*v,4.15+3.77*v*v)
    for(let j=0;j<10;j++)m.beam(arc(j*.1),arc((j+1)*.1),.085,.087,0x565f64)
    if(!(i%4))m.beam(at(t,232,4.95),arc(.91),.08,.08,steel)
  }
  // Individual strokes follow the shaft rather than a camera-facing sign.
  const figures=[
    [[.14,.74,.55,1],[.55,1,.55,0],[.15,0,.9,0]],
    [[0,.5,1,.5],[1,0,1,1],[1,1,0,1],[0,1,0,.5],[1,0,0,0]],
    [[1,1,0,1],[0,1,0,.52],[0,.52,1,.52],[1,.52,1,0],[1,0,0,0]],
    [[0,1,1,1],[1,1,.24,0]]
  ]
  figures.forEach((lines,i)=>{
    const pt=(x,y)=>at(1.25+(i-1.5)*.49+(x-.5)*.32,205.4+y*5.3,radius(205.4+y*5.3)+.054)
    for(const [a,b,c,d] of lines)m.beam(pt(a,b),pt(c,d),.29,.3,0xfffcf0)
  })
  m.finish()
}

export function buildPower(ctx){
  const building=envelope(ctx)
  chimney(building('北京第一热电厂 · 烟囱',240,east,north))
  const s=building('储煤筒仓',43,east,north)
  for(let k=0;k<6;k++){
    const x=-251.6+22.2*k,y=196.46
    const ring=(z,r)=>lift(disc(x,y,r,48),z)
    s.ring(ring(0,10.1),ring(5,10.1),grey,'stone')
    s.ring(ring(5,10.1),ring(40.7,10.1),0x496a80)
    for(let j=0;j<48;j++){
      const theta=j*tau/48
      s.box(x+10.1*Math.cos(theta),y+10.1*Math.sin(theta),5,.16,.16,35.7,0x67879a)
    }
    for(const z of [5,20,40.4])s.ring(ring(z,10.24),ring(z+.36,10.24),zinc)
    s.ring(ring(40.75,10.1),ring(42.7,2.24),0xb3b6b4,'roof')
    s.cap(ring(42.7,2.24),grey)
  }
  s.box(-196,196.46,42.19,129,4.2,.8,zinc,'roof')
  s.finish()
  const m=building('北京第一热电厂 · 主厂房',39,east,north)
  function shed(x,n,w,d,h){
    m.box(x,n,0,w,d,h,0xb5aca0,'stone')
    for(let k=0;k<3;k++)m.wrap(rect(w+.32,d+.42,x,n),h*(.17+.28*k),h*(.30+.28*k),0x4d676e,1.95,h*.065)
    for(const side of [-1,1]){
      const count=Math.round(w/6)
      for(let j=0;j<=count;j++)m.box(x+w*(j/count-.5),n+d/2*side,0,.52,.94,h+.6,zinc)
    }
    m.box(x,n,h,w+.8,d+.6,.7,0x858985,'roof')
    for(let j=1;j<w/2.4;j++)m.box(x-w/2+j*2.4,n,h+.72,.11,d,.09,grey,'roof')
  }
  shed(-4.3,-127.4,169,29.3,24.3)
  for(const [x,n,w,d] of halls){
    shed(x,n,w,d,37)
    m.box(x,n,37.76,w-2.6,d-5.1,1.24,0x635d58,'roof')
    for(let j=0;j<4;j++){
      m.solid(disc(x-9+j*6,-123,2.3,20),25,1.86,zinc,'roof')
      m.solid(disc(x-9+j*6,-123,1.95,20),26.86,.06,shadowTone,'roof')
    }
  }
  m.finish()
  const [stack,silos,plant]=ctx.group.userData.entries
  Object.assign(stack,{src:7,oid:764451627})
  Object.assign(silos,{src:6,oid:764453127})
  plant.src=6
}
const shadowTone=0x414a4f
