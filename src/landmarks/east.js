import {envelope,rect,rounded,turns,rotate,lift,disc,tau,helipad} from './eastEnvelope.js'
import {citic} from './eastCitic.js'
import {cctv} from './eastCctv.js'
import {tvcc} from './eastTvcc.js'
import {south} from './eastSouth.js'

// Local survey origin 116.46° E, 39.91° N. Parcels from OpenStreetMap
// contributors (ODbL, https://www.openstreetmap.org/copyright), ways
// 599547918, 599547915, 662019986, 764434414–16, 547523486–87, 548126516–17,
// 764434360, 764434361 and 1022407217.
// Roof centres back-projected from the 2025-06 / 2025-12 Beijing-3 pair,
// using the displacement of CITIC as the height reference. Both images
// show the ~26 m eastward stagger between the two CP landing pads.
export const eastBounds=[
  [-312,277,-72,518],[-66,60,87,242],[-180,59,-82,225],
  // OSM 116944495 and two height-raster fragments on the paved forecourt
  // and north verge. Neither fragment casts a shadow in the June mosaic.
  [-265,609,-190,677],[-306,587,-285,608],[-163,695,-146,709],
  // Four roof lights, OSM 1147348913-16.
  [-289,531,-115,547],
  [-277,57,-185,131],[110,58,194,211],[-62,-58,86,28],[107,-47,180,31],
  [218,-61,272,25]
].map(([x,y,X,Y])=>rect(X-x,Y-y,(x+X)/2,(y+Y)/2)
  .map(([e,n])=>[116.46+e/85500,39.91+n/111034]))

// Heights and rooftop levels checked against CVU's Beijing directory,
// https://www.skyscrapercenter.com/city/beijing (16367, 18475/6, 41821).
// Facade photos https://commons.wikimedia.org/?curid=100035414, 153523692,
// 100035613 and 99663209. Bay spacing and insets are photo estimates.
const silver=0xd3dcde, graphite=0x364650, zinc=0x838f93
const sides=[-1,1]
function screen(m,k,u,n,z,w,d,h,col,kind){
  const [x,y]=rotate([u,-n,z],k)
  m.box(x,y,z,k%2?d:w,k%2?w:d,h,col,kind)
}
function services(m,w,z,x=0,n=0){
  const deck=rect(w-1,w-1)
  m.cap(lift(deck,z),0x889498)
  for(const k of turns){
    screen(m,k,0,w/2-.48,z,w-.47,.48,1.24,0xb1b6b5,'roof')
    for(const u of [-1,0,1]){
      const [a,b]=rotate([u*3.5,-w/2+3,0],k)
      m.box(a,b,z,3.2,3.2,1.2,0x626e72,'roof')
      m.solid(disc(a,b,1.26,12),z+1.2,.24,0x39494e,'roof')
    }
  }
  helipad(m,x,n,z+.37,Math.min(15,w*.307))
}

function samsung(building){
  const m=building('三星大厦',260,-118.2,95.8,.004,[16367,'samsung-china-headquarters',57])
  const bay=2.96,w=15*bay,y=15,step=4.28
  m.wrap(rect(84,58,-12),0,y,0x3e5865,1.55,5)
  m.box(-12,0,y,85,59,.94,0x626f75,'roof')
  m.box(-35,0,15.94,30,44,.5,0x394b53,'roof')
  for(let i=-49;i<-20;i+=2.9)m.box(i,0,16.44,.72,44,.63,0xa7b1b4,'roof')
  m.wrap(rect(w,w),y,259.65,0x41606b,bay/2,step)
  for(const k of turns){
    // Offset service grilles wrap around alternating corners of the tower.
    const sign=k%2?1:-1
    const band=(u,z,a,h)=>{
      screen(m,k,u,w/2+.14,z,a,.43,h,graphite)
      for(let i=.65;i<h;i+=1.1)screen(m,k,u,w/2+.41,z+i,a,.38,.23,0x88949a)
    }
    const vent=k%2?-3.5:1.5
    band(vent*bay,y+51*step,8*bay,4*step)
    band(sign*bay*5.5,y+24*step,4*bay,12*step)
    if(k===3)m.letters('SAMSUNG',21.9,3.28,(u,v,d)=>rotate([u-21.2,-w/2-.85-d,253.93+v],k),0x1846af)
    for(let j=0;j<=15;j++){
      const u=(j-7.5)*bay
      const rib=(a,b)=>screen(m,k,u,w/2+.29,a,.42,.76,b-a,silver)
      const mid=sign*u>3.5*bay&&j>0&&j<15
      if(mid)rib(y,y+24*step)
      const from=mid?y+36*step:y
      if(Math.abs(u/bay-vent)<3.99){
        rib(from,y+51*step)
        rib(y+55*step,260)
      }else rib(from,260)
    }
    for(let i=0;i<=57;i++){
      const z=i===57?259.53:y+i*step
      screen(m,k,0,w/2+.09,z,w,.31,.41,0xbac9cb)
    }
    for(let i=-5;i<=5;i++){
      const [x,n]=rotate([i*(k%2?5.4:7.9),k%2?-42.2:-29.2,0],k)
      m.box(x-12,n,0,.55,.55,15,0xa2aab0)
    }
  }
  services(m,w,258.35,-3,3)
  m.finish()
}

function zhongxiu(building){
  const m=building('众秀大厦',227.65,-119,181,.006)
  const basalt=0x373839,w=48,bay=4,step=4.25
  const plinth=rect(60,63,-7,-4)
  m.wrap(plinth,0,23,0x283a49,1.64,4.6)
  m.cap(lift(plinth,23),0x515556)
  m.wrap(rect(w-.38,w-.38),23,226.5,0x405a70,bay,step)
  for(const k of turns){
    const wall=(u,z,len,h,col)=>screen(m,k,u,w/2+.13,z,len,.74,h,col,'stone')
    // Recess each square vision pane behind continuous marble jambs.
    for(let j=0;j<=12;j++){
      wall(j*bay-24,28,j===0||j===12?.78:1.31,198.5,j%3===0?0x353739:basalt)
      const [x,n]=rotate([j*5-30,k%2?-30:-31.5,0],k)
      m.box(x-7,n-4,0,k%2?.91:2,k%2?2:.91,23,basalt,'stone')
    }
    for(let i=0;i<46;i++){
      const z=28+step*i
      const plant=i===12||i===26||i===39||i===43
      wall(0,z,w+.68,plant?2.18:1.42,i%4===0?0x3a3d3e:basalt)
      if(plant)screen(m,k,0,w/2+.56,z+2,w,.15,1.95,0x1c2429)
    }
    wall(0,223.5,w+.73,4.15,basalt)
    for(let i=0;i<=5;i++){
      const p=rotate([0,-31.9,4.6*i],k)
      m.box(p[0]-7,p[1]-4,p[2],k%2?.9:60,k%2?63:.9,1.5,basalt,'stone')
    }
  }
  services(m,w,225.9)
  m.finish()
}

// Crown inscriptions measured on the south and west elevations of Commons
// 100035414. The sign face stands proud of the mullions on short brackets.
function cpSigns(m,north){
  const gold=0xffc659
  for(const k of [0,3]){
    const at=(u,v,d=0)=>rotate([u,-24.48-d,v],k)
    const line=(text,u,z,w,h)=>m.letters(text,w,h,(x,y,d)=>at(x+u,y+z,d),gold)
    if(north&&k===0){
      line('世界华商中心',-16.5,230.1,29,4.25)
      line('CW CENTER',-16.5,225.7,29,3.45)
      continue
    }
    const path=p=>{
      for(let i=0;i<p.length;i++){
        const a=at(...p[i]),b=at(...p[(i+1)%p.length])
        m.beam(a,b,.6,.47,gold,'metal',rotate([0,-1,0],k))
      }
    }
    const x=-12.7,z=229.55
    if(north){
      path([[x-4.1,z-3.8],[x+4.1,z-3.8],[x,z+3.9]])
      line('中国生物',-6.4,227.3,23.35,5.25)
    }else{
      path(rect(7.76,7.76,x,z))
      line(k===3?'正大制药':'正大集团',-7.7,230.1,20,4.23)
      line(k===3?'CP PHARM':'CP GROUP',-7.7,225.7,20,3.42)
    }
    path(disc(x,z-(north?1.15:0),north?1.78:3.12,24))
  }
}

function cp(building,north){
  const ref=north?[18475,'z14-plot-tower-1',48]:[18476,'z14-plot-tower-2',48]
  const m=building(north?'世界华商中心':'正大集团总部',238,north?140.4:166.6,north?174.1:92.8,.01,ref)
  const w=47.4,r=4.25,bay=(w-2*r)/22
  const shape=rounded(w,w,r,5),offset=north?1:-1
  const podium=rounded(65,73.4,6,6,offset*8,-offset*3.7)
  m.wrap(podium,0,19,0x3c5364,1.7,4.75)
  m.solid(podium,19,.54,0x839297,'roof')
  m.wrap(shape,19.54,237.7,north?0x34495b:0x374c5e,bay,4.73)
  for(const k of turns){
    for(let i=-11;i<=11;i++){
      const x=i*bay
      screen(m,k,x,w/2+.16,19.54,.178,.53,218.46,0xb7bdc2)
    }
    for(let j=1;j<5;j++){
      const a=tau*(k+j/5)/4
      const x=(k===0||k===3?1:-1)*(w/2-r)+(r+.15)*Math.cos(a)
      const n=(k<2?1:-1)*(w/2-r)+(r+.15)*Math.sin(a)
      m.box(x,n,19.54,.34,.34,218.46,silver)
    }
  }
  for(let j=1;j<46;j++){
    const h=19.54+j*4.73
    const line=rounded(w+.13,w+.13,r+.065)
    m.ring(lift(line,h),lift(line,h+.15),0x708190)
  }
  m.ring(lift(shape,237.7),lift(shape,238),silver,'roof')
  m.cap(lift(shape,236.8),zinc)
  cpSigns(m,north)
  helipad(m,0,0,236.9,15.5)
  for(const k of turns)for(let i=-3;i<=3;i++){
    const [x,n]=rotate([i*3.5,-20.3,0],k)
    m.box(x,n,236.8,3.05,3.05,.92,0x495b60,'roof')
    m.solid(disc(x,n,1.13,12),237.72,.21,0xa1a8a9,'roof')
  }
  m.finish()
}

// Alternate corners of the Z2A roof have very different radii. The curved
// glass podium extends west toward the third ring. Commons 153523692.
function sunshine(building){
  const m=building('阳光保险大厦',205,-221.7,106.8,.003,[41821,'sunshine-financial-center',42])
  const shape=d=>{
    const p=[]
    for(const k of turns){
      const r=k%2?28:6
      for(let i=0;i<=12;i++){
        const theta=(k+i/12)*tau/4
        p.push([(k===0||k===3?1:-1)*(22-r)+(r+d)*Math.cos(theta),
          (k<2?1:-1)*(22-r)+(r+d)*Math.sin(theta)])
      }
    }
    return p
  }
  m.wrap(shape(0),0,205,0x7999ad,1.53,4.78)
  for(let i=1;i<=42;i++){
    const h=4.78*i,plant=i===14||i===28
    m.ring(lift(shape(.2),h),lift(shape(.2),h+(plant?3:.41)),plant?0x797d7c:0xc9d0d1)
  }
  for(const [x,n] of shape(.15))m.box(x,n,0,.18,.18,205,0xc4d1d4)
  m.cap(lift(shape(0),203),0xbdc3c2)
  for(let i=-2;i<=2;i++)m.box(i*5,6,203,4.5,14,1.5,0x667275,'roof')
  const footprint=rounded(60,58,9,8,-6.5,-9)
  m.wrap(footprint,0,29,0x516e7a,1.74,5.8)
  m.solid(footprint,29,1.5,0x9facae,'roof')
  for(let j=0;j<6;j++){
    const h=j*5.8
    m.ring(lift(footprint,h),lift(rounded(60.6,58.6,9.3,8,-6.5,-9),h+.58),silver)
  }
  // The west galleria has an outboard steel bow above the doors and a
  // barrel of glass returning over the louvred plant deck.
  const section=(u,j)=>{
    const n=19-u*1.75
    if(j===0)return [-47,n,0]
    const a=(j-1)*Math.PI/18,arch=Math.sin(u*Math.PI/32)
    return [-36.4-(11.4+1.9*arch)*Math.cos(a),n,21.8+(8.7+3.85*arch)*Math.sin(a)]
  }
  for(let i=0;i<32;i++){
    for(let j=0;j<10;j++){
      const a=section(i,j),b=section(i+1,j),c=section(i+1,j+1),d=section(i,j+1)
      m.glass([a,b,c,d],0x648596,i,j?j+3:0,i+1,j+4)
      if(j>0||i%2===0)m.beam(a,d,.22,.24,silver)
      if(j>0)m.beam(d,c,.17,.17,silver)
    }
    for(let j=0;j<2;j++){
      const arch=u=>[-48.7-j*.36,19-u*1.75,1+(12-j*2)*Math.sin(Math.PI*u/32)]
      m.beam(arch(i),arch(i+1),.43,.48,silver)
      if(i%4===0)m.beam(arch(i),section(i,1),.17,.17,silver)
    }
  }
  for(const i of [0,32]){
    for(let j=0;j<10;j++){
      const a=section(i,j),d=section(i,j+1)
      const edge=p=>[-33,p[1],p[2]]
      m.glass([a,edge(a),edge(d),d],0x617d8f,0,j?j+3:0,8,j+4)
    }
  }
  m.finish()
}

export async function buildEast(ctx){
  const signs=await fetch('./data/east/signs.json')
  const building=envelope(ctx,signs.ok?await signs.json():{})
  citic(building)
  cctv(building,ctx)
  tvcc(building)
  samsung(building)
  zhongxiu(building)
  cp(building,true)
  cp(building,false)
  sunshine(building)
  south(ctx,building)
}
