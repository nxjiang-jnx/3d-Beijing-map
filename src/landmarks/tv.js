import {envelope,rect,lift,disc} from './eastEnvelope.js'

// Beijing Television Center, separate from the CCTV campus. Ground plane
// © OpenStreetMap contributors, ways 220881238, 764434383, 764434382.
// Registration by ground corners, never by the displaced satellite roof.
// 239 m, 42 floors: https://www.skyscrapercenter.com/building/beijing-television-center/1014
// North and east elevations, sky lobby, fin and dish: photos 48500, 58746,
// 46294, 58747, and Nikken Sekkei views 9340, 33447. Heights of individual
// bands and the studio wings are estimates. The June/December BJ-3 pair
// resolves the oval cap, diagonal penthouse and the studio's fan-shaped plan.
const lon=116.462257-4.4/85500,lat=39.905418-6.8/111034
const east=(lon-116.46)*85500,north=(lat-39.91)*111034
const wgs=([x,n])=>[lon+x/85500,lat+n/111034]
export const tvBounds=[
  rect(63,70),rect(47,185,-58,-60),rect(78,111,7,-98)
].map(loop=>loop.map(wgs))
const stone=0xb8b4af,trim=0xd4d5cf,shadow=0x35434a,glass=0x3e6077
const both=[-1,1]
const oval=(x,n,w,d)=>disc(0,0,1,64).map(([a,b])=>[x+a*w,n+b*d])

export function buildTv(ctx){
  const building=envelope(ctx)
  const m=building('北京电视中心',239,east,north,-.0133)
  const ref=ctx.group.userData.entries[0]
  Object.assign(ref,{src:5,ref:[1014,'beijing-television-center',42],oid:220881238})
  const column=(x,n,w,d,h)=>{
    m.box(x,n,0,w,d,h,stone,'stone')
    for(let z=2.3;z<h-.4;z+=2.33)m.box(x,n,z,w+.06,d+.06,.083,0x7d8284)
    m.box(x,n,h,w+.08,d+.1,.48,trim,'roof')
  }
  const brace=(a,b,z,h,count)=>{
    const point=(f,v)=>[a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1]),z+v*h]
    for(const dy of [0,1])m.beam(point(0,dy),point(1,dy),.92,.77,trim)
    for(let i=0;i<count;i++){
      m.beam(point(i/count,0),point((i+.5)/count,1),.65,.62,trim)
      m.beam(point((i+.5)/count,1),point((i+1)/count,0),.65,.62,trim)
    }
  }
  // The open belt recesses the glazed core on all four sides.
  m.wrap(rect(39,43),0,183,0x284453,1.6,4.3)
  const volume=(shape,from,to,floors)=>{
    m.wrap(shape,from,to,glass,1.47,(to-from)/floors)
    m.cap(lift(shape,to),shadow)
    m.cap(lift(shape,from),0x555c60,'stone')
  }
  volume(rect(52,60),0,11,2)
  volume(rect(54,61),16,94,18)
  volume(rect(54,59,0,1),119,166,11)
  volume(rect(46,16,0,22),166,193,6)
  for(const s of both){
    column(s*27,20,6,9,203)
    column(s*26,-25,8,11,163)
    column(s*20.3,29.85,7.1,7.3,s>0?229:210)
    column(s*18,-30,6.2,7.1,166)
    for(const h of [11.5,94.6,114.4]){
      brace([-18,31*s], [18,31*s],h,4.1,6)
      brace([27.2*s,-25],[27.2*s,19],h,4.1,7)
    }
    brace([27.2*s,-25],[27.2*s,19],160,4.65,7)
    for(const [lo,hi,n] of [[16,94,18],[119,160,10]]){
      for(let i=0;i<=n;i++){
        const h=lo+(hi-lo)*i/n
        m.box(27*s,0,h,.68,46,.42,shadow)
        m.box(0,s*30.55,h,39,.59,.43,shadow)
      }
    }
  }
  brace([-18,31],[18,31],192,4.7,6)
  for(let i=0;i<16;i++)m.box(0,30.62,119+i*4.53,36,.48,.38,0x324451)
  // The tower's eastern fin climbs past the oval roof. Its rear edge leans.
  const base=rect(7.1,25,20.3,20.98),tip=rect(7.1,7.3,20.3,29.85)
  m.ring(lift(base,198),lift(tip,229),stone,'stone')
  m.box(20.3,29.85,229,4.72,4.4,5.3,glass)
  for(let j=-2;j<=2;j++)m.box(20.3+j,32.1,229,.11,.09,5.3,trim)
  m.solid(disc(21.82,30,.19,14),234.3,4.7,shadow)
  const shell=oval(0,21.1,19,9)
  m.wrap(shell,196,213,0x406571,1.18,8.5)
  m.solid(oval(0,21.1,22.3,11.55),213,1.34,trim,'roof')
  m.solid(oval(0,21.1,21.8,11.05),214.34,.26,0x9a9b94,'roof')
  m.solid([[-19,-27],[19,12],[-19,12]],166,17,0x587381)
  m.ring(lift([[-19,-27],[19,-27],[19,12]],166),[[-19,-27,183],[19,-27,166.1],[19,12,183]],0x697a85,'roof')
  m.cap([[-19,-27,183],[19,-27,166.1],[19,12,183]],0x7d8e95)
  // White raised logotype on a short red fascia at the western end.
  m.box(-12.1,31.6,191.3,9,.51,4.9,0xa52332)
  const line=(a,b,c,d)=>m.beam([-8.48-a,31.95,192.25+b],[-8.48-c,31.95,192.25+d],.34,.32,0xfff8ed)
  for(const seg of [[0,0,0,3],[0,0,1.54,0],[0,1.47,1.54,1.47],[0,3,1.54,3],
      [1.54,3,1.96,2.25],[1.96,2.25,1.54,1.47],[1.54,1.47,1.96,.73],[1.96,.73,1.54,0],
      [2.26,3,4.42,3],[3.34,3,3.34,0],[4.96,3,6.04,0],[6.04,0,7.12,3]])line(...seg)
  // Two-storey lobby steps and approach.
  for(let i=0;i<16;i++)m.box(0,34+i*.43,0,37,.46,2.61-.16*i,stone,'stone')
  m.box(0,34,10.4,37,7,.42,trim)
  m.finish()

  const p=building('北京电视中心 · 演播区',32,east,north,-.0133)
  const arc=(r,start,end)=>Array.from({length:25},(_,i)=>{
    const a=start+(end-start)*i/24
    return [-37+r*Math.cos(a),-73+r*Math.sin(a)]
  })
  p.wrap(rect(36,173,-57,-58),0,27,0x668087,1.48,4.5)
  p.box(-57,-58,27,36,173,.96,stone,'roof')
  for(const n of [7,-52,-112]){
    p.box(-57,n,28,25,32,3.38,0x858583,'roof')
    for(let k=0;k<3;k++)for(let j=0;j<4;j++){
      const x=-64+k*7,y=n-11+j*7
      p.solid(disc(x,y,2.96,16),31.38,.56,0x606567,'roof')
      p.solid(disc(x,y,2.6,16),31.94,.06,shadow,'roof')
    }
  }
  const fan=[[-40,-92],...arc(54,-.61,.61),[-40,-54]]
  p.wrap(fan,0,22,0x748891,2,5.5)
  p.cap(lift(fan,22),0xbab2a4)
  p.solid([...arc(54,-.61,.61),...arc(43,.61,-.61)],22,.97,0x949da2,'roof')
  p.wrap(rect(68,21,19,-127),0,13,0x687d84,1.5,4.33)
  p.box(19,-127,13,68,21,.6,stone,'roof')
  for(let j=0;j<34;j++)p.box(-14+2*j,-127,13.61,.24,21,.32,trim,'roof')
  p.finish()
  ctx.group.userData.entries[1].src=6
}
