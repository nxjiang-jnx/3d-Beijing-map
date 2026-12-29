import * as T from 'three'
import { jingshi } from './bnuPlaza.js'

// Beijing Normal University, Haidian. The tall tower beyond the fan is the
// library (gardens6 -3_-5 b[522]), separate from the Main Building b[141].
// Footprint © OpenStreetMap contributors, https://www.openstreetmap.org/way/267948584
// Beijing-3 202506 + 202512, 0.5 m. Register to the garden axis and the wall
// feet, not the roof, which leans 5–6 m east in the two images.
// https://english.bnu.edu.cn/lifeatbnu/mapscampuses/campuses/btpzxq/20190911164828118328.jpg
// https://www.bnu.edu.cn/images/content/2018-03/20180313082601887646.jpg
// https://english.bnu.edu.cn/images/content/2019-11/20191122163215885868.jpg
// https://english.bnu.edu.cn/images/content/2019-11/20191122163215866713.jpg
// Local coordinates are east, south, height in metres along the campus axes.
// Storey heights, opening depths, roof plant and north elevations are estimates.
const origin=[116.36247076,39.95815269], angle=Math.atan(.053)
const cos=Math.cos(angle),sin=Math.sin(angle)
const geo=([x,z])=>[origin[0]+(x*cos+z*sin)/85500,origin[1]+(z*cos-x*sin)/-111034]
const footprint=[
  [-23740,-49047],[-23775,-49688],[-23899,-49682],[-23900,-49818],
  [-23959,-49949],[-23969,-49986],[-23956,-50063],[-23987,-50073],
  [-23946,-50121],[-23971,-50148],[-24010,-50180],[-24056,-50175],
  [-24055,-50181],[-24054,-50202],[-24122,-50198],[-24125,-50221],
  [-24187,-50216],[-24193,-50234],[-24262,-50232],[-24267,-50255],
  [-24402,-50246],[-24404,-50218],[-24464,-50209],[-24475,-50193],
  [-24537,-50196],[-24547,-50166],[-24609,-50164],[-24610,-50159],
  [-24615,-50136],[-24670,-50111],[-24639,-50069],[-24662,-50067],
  [-24610,-49944],[-24655,-49940],[-24653,-49910],[-24612,-49906],
  [-24639,-49761],[-24592,-49626],[-24751,-49618],[-24723,-49002]
]
// The two replacement garden panels also clip the survey's false tree
// detections on the lawns. Leave cross streets and the outer trees intact.
export const bnuBounds=[
  footprint.map(([x,z])=>[116.3908+x/855000,39.914-z/1110340]),
  ...[[12,43],[54,126]].map(([a,b])=>[[-33,a],[33,a],[33,b],[-33,b]].map(geo))
]
const stone=0xd5cfc5,trim=0xe9e5da,edge=0xada99f,metal=0x9b9e9a
const roof=0xb4b5b2,glass=0x384c57,shadow=0x756f67,sides=[-1,1]
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
const lift=(p,y)=>p.map(([x,z])=>[x,z,y])
const around=(p,f)=>p.forEach((a,i)=>f(a,p[(i+1)%p.length],i))

function workshop(group,xy){
  const buffers={},colors=new Map()
  function face(k,c,...pts){
    const b=buffers[k]??={p:[],c:[],i:[]},i=b.p.length/3
    if(!colors.has(c))colors.set(c,new T.Color(c).toArray())
    for(const [x,z,y] of pts){
      b.p.push(x,y,z)
      b.c.push(...colors.get(c))
    }
    b.i.push(i,i+1,i+2)
    if(pts.length===4)b.i.push(i,i+2,i+3)
  }
  function block(k,c,p,y,h,top=c){
    const hi=lift(p,y+h),lo=lift(p,y)
    if(h)around(lo,(a,b,i)=>face(k,c,a,b,hi[(i+1)%p.length],hi[i]))
    if(p.length===4)face(k,top,...hi.reverse())
    else for(const [a,b,d] of T.ShapeUtils.triangulateShape(p.map(q=>new T.Vector2(...q)),[]))
      face(k,top,hi[d],hi[b],hi[a])
  }
  function box(k,c,x,z,y,w,d,h){
    block(k,c,rect(x,z,w,d),y,h)
  }
  function finish(){
    const [x,z]=xy(...origin)
    const classes={glazing:'building',skylight:'roof',jet:'water'}
    for(const [type,b] of Object.entries(buffers)){
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(b.p,3))
      g.setAttribute('color',new T.Float32BufferAttribute(b.c,3))
      g.setIndex(b.i)
      g.computeVertexNormals()
      const pane=type==='glazing'||type==='skylight'
      const m=new T.Mesh(g,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,
        roughness:pane?.24:.78,metalness:pane?.28:.035}))
      m.name='北京师范大学 · '+type
      m.userData.kind=classes[type]??type
      m.position.set(x,0,z)
      m.rotation.y=angle
      group.add(m)
    }
  }
  return {box,block,face,finish}
}

// A complete wall with openings. The sill, head, jambs, mullions and
// recessed glass share one wall frame, including on the stepped north fan.
function wall({face},a,b,bays,levels,base,pitch,width=1.68,tone=stone,front=1){
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L
  const pt=(x,h,r=0)=>[a[0]+dx*x-dz*r*front,a[1]+dz*x+dx*r*front,h]
  const panel=(c,x,l,y,t,r=0,k='building')=>face(k,c,pt(x,y,r),pt(l,y,r),pt(l,t,r),pt(x,t,r))
  const bay=L/bays
  for(let j=0;j<levels;j++){
    const large=(levels===8&&(j<2||j===7))||(levels===2&&j===1)
    const w=large?Math.min(5.7,bay*.89):Math.min(width,bay*.8)
    const y=base+j*pitch,lo=y+pitch*(large?.14:.27),hi=y+pitch*(large?.82:.77)
    panel(tone,0,L,y,lo)
    panel(tone,0,L,hi,y+pitch)
    panel(edge,0,L,y+pitch-.36,y+pitch,.035)
    let prev=0
    for(let i=0;i<bays;i++){
      const x=(i+.5)*bay,u=x-w/2,v=x+w/2,r=-.21
      panel(tone,prev,u,lo,hi)
      for(const p of [u,v])face('building',edge,pt(p,lo),pt(p,hi),pt(p,hi,r),pt(p,lo,r))
      for(const h of [lo,hi])face('building',h===hi?shadow:trim,pt(u,h),pt(v,h),pt(v,h,r),pt(u,h,r))
      panel([glass,0x4b5e65,0x354651,0x425862][(i*7+j*3)%4],u,v,lo,hi,r,'glazing')
      panel(metal,x-.036,x+.036,lo,hi,-.16)
      if(large)for(const s of sides)panel(metal,x+s*w*.26-.04,x+s*w*.26+.04,lo,hi,-.16)
      panel(metal,u,v,hi-.49,hi-.42,-.16)
      prev=v
    }
    panel(tone,prev,L,lo,hi)
  }
}

function portico(m){
  const {box,face}=m
  const stoneBox=(...v)=>box('building',...v)
  const h=3.675,H=30.4
  // The eighth floor has broad horizontal lights, unlike the five middle rows.
  for(const s of sides){
    const x=s*40.4
    stoneBox(edge,x,-31.5,0,16.8,63,1)
    const wing=(a,b,n,w=1.75)=>wall(m,a,b,n,8,1,h,w,stone,s)
    wing([s*32,0],[s*44,0],1,1.9)
    wing([s*44,0],[s*48.8,0],1,3.6)
    wing([s*32,-37],[s*32,0],6)
    wing([s*48.8,0],[s*48.8,-63],15,2.2)
    wing([s*48.8,-63],[s*32,-63],4)
    for(const u of [32.25,43.75,48.55])stoneBox(trim,u*s,-.01,.85,.52,.56,29.6)
    for(let j=0;j<=8;j++){
      const y=1+j*h
      stoneBox(trim,38*s,.13,y-.25,12.35,.48,.24)
      stoneBox(edge,46.35*s,.22,y-.51,4.9,.86,.5)
      stoneBox(trim,s*31.93,-18.5,y-.2,.38,37,.2)
      stoneBox(trim,s*48.9,-31.5,y-.24,.35,63,.24)
      if(j<8){
        stoneBox(trim,46.35*s,.2,y+1.5,4.92,.8,.27)
        const balcony=[[48.7,-4],[50.3,-5.5],[50.3,-10.4],[48.7,-12]].map(([u,z])=>[u*s,z])
        m.block('building',trim,balcony,y,1.05)
        m.block('building',edge,balcony,y+1.05,.12)
      }
    }
    stoneBox(trim,x,-31.5,H,17.6,64,.85)
    stoneBox(stone,x,-31.5,H+.85,18.5,64.6,.65)
    wing([8*s,-37],[32*s,-37],5,1.85)
    stoneBox(edge,20*s,-50,0,24,26,1)
    stoneBox(stone,20*s,-50,H,24,26,1.5)
    wing([32*s,-63],[8*s,-63],5)
  }
  stoneBox(stone,0,-50.25,23.05,16,25.5,8.85)
  wall(m,[-8,-37],[8,-37],4,2,23.05,h,1.92)
  stoneBox(shadow,0,-50.55,0,16,24.1,23.05)
  wall(m,[8,-63.35],[-8,-63.35],4,3,19.4,h,2)
  for(const s of sides){
    stoneBox(trim,7.64*s,-37.6,1,.85,2.9,21.85)
    stoneBox(edge,7.09*s,-38.1,1,.38,1.85,21.1)
  }
  for(let j=0;j<6;j++){
    const x=(j-2.5)*2.3
    for(let n=0;n<7;n++){
      const y=1+n*3
      face('glazing',n===0?0x24343e:0x466975,[x-1.15,-38.35,y],[x+1.15,-38.35,y],[x+1.15,-38.35,y+3],[x-1.15,-38.35,y+3])
    }
    stoneBox(metal,x-1.15,-38.25,1,.095,.18,21)
  }
  for(let j=0;j<=14;j++)stoneBox(metal,0,-38.2,1+j*1.5,13.85,.24,.11)
  stoneBox(trim,0,-37.1,22,16.8,3.3,1.04)
  stoneBox(edge,0,-36.85,4.3,15,3.6,.32)
  stoneBox(trim,0,-36.85,4.62,15,3.6,.14)
  for(let j=0;j<6;j++)box('ground',0xb7afa0,0,3.72-j*.42,.21,64,.42,(j+1)*.13)
  box('ground',0xae9f8f,0,-18.55,.2,64,39.92,.79)
  for(let j=-15;j<=15;j++)box('ground',shadow,j*2,-18,.994,.045,38.7,0)
  for(let j=0;j<19;j++)box('ground',shadow,0,-2*j,1,63.7,.045,0)
}

function canopy({box,face}){
  const slab=(...v)=>box('roof',...v)
  const under=(c,x,z,y,w,d)=>face('roof',c,...lift(rect(x,z,w,d),y))
  // Layered perimeter lips and a coffered soffit around the barrel light.
  for(const [y,w,d,h,c] of [[31.9,101,62,.48,edge],[32.38,102.8,63.7,.34,trim],
    [32.72,103.6,64.3,1.42,stone],[34.14,103.9,64.6,.22,trim],[34.36,103.4,64.1,.18,0xc6cacc]]){
    slab(c,0,-29.1,y,w,d,h)
    under(c,0,-29.1,y,w,d)
  }
  under(0x505965,0,-20,31.86,58,28)
  for(let j=-32;j<=32;j++)slab(0xb0aaa3,j*1.58,3.07,32.72,.036,.06,1.42)
  for(let j=0;j<3;j++)slab(edge,0,3.09,32.75+.57*j,103.49,.05,.047)
  for(let i=-8;i<8;i++)for(let j=0;j<8;j++){
    const x=i*3.625,z=-6-3.5*j
    for(const s of sides){
      const a=s===1?x:x+3.625,b=s===1?x+3.625:x
      face('roof',metal,[a-.07,z,31.45],[a+.07,z,31.45],[b+.07,z-3.5,31.45],[b-.07,z-3.5,31.45])
    }
  }
  for(let i=-8;i<=8;i++){
    const x=i*3.625
    slab(trim,x,-20,31.18,.39,28,.68)
    under(stone,x,-20,31.18,.39,28)
  }
  for(let j=0;j<=8;j++){
    const z=-6-3.5*j
    slab(trim,0,z,31.24,58,.38,.62)
    under(stone,0,z,31.24,58,.38)
  }
  for(let i=-4;i<=4;i++)slab(0x949a9a,0,-29+i*6.8,34.54,102.6,.065,.04)
  for(const s of sides){
    slab(roof,s*40,-6.8,34.54,5.1,12.5,5.25)
    for(let j=0;j<=8;j++)slab(metal,s*40,-6.8,34.63+.61*j,5.19,12.6,.055)
    for(let j=0;j<10;j++)slab(metal,s*40,-12.5+j*1.25,34.54,5.18,.064,5.25)
    slab(trim,s*40,-6.8,39.79,5.5,12.95,.36)
    for(let i=0;i<8;i++)slab(shadow,s*40,-.48,35.12+i*.48,3.68,.15,.19)
    for(let i=0;i<5;i++)slab(edge,s*40,-12+i*2.55,40.15,5,.17,.11)
    slab(edge,s*12.8,-51.7,34.54,12.6,10.4,1.84)
    slab(stone,s*12.8,-51.7,36.38,12.9,10.6,.2)
  }
  slab(shadow,0,-51.7,34.54,12.8,8,.4)
  for(let j=-1;j<=1;j++){
    slab(trim,j*3.75,-51.7,34.94,3.3,4.8,1.6)
    for(let k=-3;k<=3;k++)slab(metal,j*3.75+k*.35,-51.7,36.54,.17,3,.05)
  }
  const arc=(x,i,r=0)=>[x,-39+i*2,34.59+4.3*(1-(i/6.5-1)**2)+r]
  for(let i=0;i<13;i++){
    for(const s of sides){
      const x=s*29
      face('skylight',0x82959e,arc(x,i),arc(x,i+1),[x,-37+i*2,34.54],[x,-39+i*2,34.54])
    }
    for(let j=0;j<16;j++){
      const x=-29+j*3.625
      face('skylight',j%2?0x94a4ac:0x9daeb3,arc(x,i),arc(x+3.625,i),arc(x+3.625,i+1),arc(x,i+1))
    }
    for(let j=-8;j<=8;j++){
      const x=j*3.625
      face('roof',0x454849,arc(x-.11,i,.115),arc(x+.11,i,.115),arc(x+.11,i+1,.115),arc(x-.11,i+1,.115))
    }
    const [,z,y]=arc(0,i)
    slab(metal,0,z,y,58,.099,.092)
  }
}

function north(m){
  const {block,box}=m
  const curve=x=>-84-.008*x*x
  const rim=Array.from({length:17},(_,i)=>[3.5*(i-8),curve(3.5*(i-8))])
  const plan=[[-34,-63],[-34,-90.27],...rim,[34,-90.27],[34,-63]]
  block('building',stone,plan,0,17.4)
  block('roof',trim,plan,17.4,.65,roof)
  for(let i=0;i<16;i++){
    const [x,z]=rim[i],[u,v]=rim[i+1]
    wall(m,[u,v-.32],[x,z-.32],1,4,.6,4,2.22)
  }
  for(const s of sides){
    wall(m,[s*34.28,-63],[s*34.28,-90],7,4,.6,4,1.68,stone,s)
    box('building',edge,31*s,-95,0,5.9,14,10.3)
    box('roof',stone,31*s,-95,10.3,6.3,14.2,.46)
    box('building',stone,38*s,-65.5,0,20,5,12.6)
    box('roof',edge,38*s,-65.5,12.6,20.4,5.2,.5)
  }
  box('building',edge,0,-96,0,13.6,24,11.4)
  box('roof',stone,0,-96,11.4,14,24,.43)
  const fan=[[-36,-112]]
  for(let i=-4;i<=4;i++){
    const z=-124+2.4*Math.abs(i),x=i*6.75
    fan.push([x-3.375,z],[x+3.375,z])
  }
  fan.push([36,-112],[33,-101],[26,-101],[7,-107],[-7,-107],[-26,-101],[-33,-101])
  block('building',edge,fan,0,.55)
  around(fan,(a,b)=>{
    const n=Math.max(1,Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])/3.6))
    wall(m,b,a,n,3,.55,3.78,1.92)
  })
  block('roof',trim,fan,11.89,.52,0x99978f)
  for(let i=-4;i<=4;i++){
    const x=i*6.75,z=-124+2.4*Math.abs(i)
    box('roof',edge,x,z,12.41,6.75,.23,.42)
  }
  // Diagonal glass pyramids at the back of the high block.
  for(let j=0;j<3;j++)for(let i=-6;i<=6;i++){
    const x=i*4+(j%2)*2,z=-66.1-j*4
    const ring=lift([[x-2,z],[x,z-2],[x+2,z],[x,z+2]],18.06)
    around(ring,(a,b,k)=>m.face('skylight',k%2?0x83989e:0xb5bdba,a,b,[x,z,19.7]))
  }
}

export function buildBNU({group,xy,osm,trees,invalidate}){
  const m=workshop(group,xy)
  portico(m)
  canopy(m)
  north(m)
  jingshi(m,(x,z)=>xy(...geo([x,z])),trees)
  m.finish()
}
