import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {survey,rooms,panel,crown,wall,flower} from './palaceInnerLanes.js'
import {glyph} from './palaceChangyin.js'

// 乾清门东影壁、内左门. Palace Museum, 刘鸿武, 乾清门:
// https://www.dpm.org.cn/explore/building/236473.html
// https://img.dpm.org.cn/Uploads/Picture/2020/11/17/s5fb36b5c3db52.jpg
// Front elevation, jambs, exposed hinges and pavement:
// https://pic.huitu.com/pic/20200714/2209760_20200714081146455060_0.jpg
// © OpenStreetMap contributors, ODbL. 638807612, 638959717, 638959716,
// 639048710, 42623315, passage 42393817 and footway 43534222.
// BJ-3 June & December 2025 tile 1_0_-1. Both suggest three dark roofs
// south of 上书房. Their tile colours, bay counts, ornaments, the tablet
// frame, wall heights and openings away from camera are estimates.
const B='building',W='wall',R='roof',pi=Math.PI
const red=0x94271a,gold=0xe3ad4f,jade=0x235543,clay=0xb8782f
const stone=0xb9b0a2,ivory=0xe9dfce,plaster=0xe1afa2,wood=0x6d2a1d

// Outline the six sprays and central blossom in relief over the deep
// green ground. Petal edges and gilded buds stand in front of the border.
function sprays(g,x,n,z,w,h){
  const point=(t,r,y)=>[x+w*r*Math.cos(t),n-y,z+h*r*Math.sin(t)]
  for(let j=0;j<7;j++){
    const t=j*pi/3
    const [u,v,b]=point(t,j===6?0:.57,.101)
    for(let k=0;k<6;k++){
      const a=k*pi/3,pt=(r,s,y)=>[u+w*(r*Math.cos(a)-s*Math.sin(a)),v-y,b+h*(r*Math.sin(a)+s*Math.cos(a))]
      const base=pt(.034,0,0),l=pt(.141,-.062,.027),r=pt(.141,.062,.027),tip=pt(.218,0,.009)
      g.face('liuli',[base,l,tip],0xe3a038,W)
      g.face('liuli',[base,r,tip],0xbd7828,W)
      g.face('liuli',[pt(0,0,.045),pt(.071,-.039,.032),pt(.071,.039,.032)],0xb05129,W)
    }
    if(j===6)break
    for(const s of signs)g.face('liuli',[point(t,.231,.119),point(t+s*.441,.519,.146),point(t+s*.295,.837,.117)],0x567847,W)
  }
}

function screen(shop){
  // The detached end has a narrow return facing the gate and a wider
  // panel facing southwest. Follow the oblique footprint at the bend.
  const g=frame(shop,25.254,596.79,Math.atan2(-6.459,5.27)),w=8.581
  const {block}=g
  block('base',0,0,.093,w,2.91,.513,stone,W,1.82)
  for(const [z,d,h,m,c] of [[.606,2.96,.19,'slab',gold],[.796,2.78,.489,'panel',clay],
    [1.285,2.931,.196,'ridge',0xffdeab],[1.481,2.979,.131,'plain',gold]])
    block(m,0,0,z,w-.082,d,h,c,W,1.104)
  block('plaster',0,0,1.612,w-.294,2.528,4.146,0xe9b7ab,W)
  panel(g,0,-1.274,1.603,w-.254,4.16,true)
  sprays(g,0,-1.292,3.683,1.534,1.065)
  panel(frame(g,-w/2+.134,0,-pi/2),0,0,1.603,2.568,4.16)
  block('tie',0,0,5.758,w-.218,2.72,.437,0xe1c694,W,2.97)
  block('dougong',0,0,6.195,w-.163,2.883,.438,0xe2caac,W,.717)
  crown(g,w+.273,3.442,6.71,.638)
  wall(frame(shop,21.285,600.132,-.027),3.897,1.074,6.473)
  wall(frame(shop,44.733,594.835,-.028),34.423,2.231,7.184)
}

function pier(g,x,a,d){
  const {block}=g
  for(const [z,h,t,m,c] of [[.104,.174,.197,'base',stone],[.278,.184,.136,'slab',ivory],
    [.462,.096,.088,'slab',stone],[.558,.375,.021,'panel',ivory],
    [.933,.118,.105,'base',ivory],[1.051,.229,.159,'slab',ivory]])
    block(m,x,0,z,a+t,d+t+.414,h,c,W,1.219)
  block('plaster',x,0,1.28,a,d+.4,3.776,plaster,W)
  for(const k of signs){
    const f=frame(g,x,-k*(d/2+.204),k>0?0:pi)
    panel(f,0,0,1.28,a,3.786)
    sprays(f,0,-.019,3.173,a*.326,a*.404)
    for(const s of signs)for(const p of [-1,0,1]){
      flower(f,p*(a-.39)*.337,-.085,3.173+s*(1.649-.096*Math.abs(p)),.112,.133)
    }
  }
}

function door(g,s,r){
  const f=frame(g,s*(r-.155),.133,-s*pi/2),w=r-.063
  f.block('door',0,0,.278,w,.142,4.138,0xedc3a5,B)
  for(let j=0;j<9;j++){
    f.block('plain',0,.097,.535+.44*j,w,.064,.085,wood,B)
    for(let k=-2;k<=2;k++)
      f.block('bronze',k*w/5,-.087,.535+.44*j,.062,.048,.062,0xf3d19a,B)
  }
  f.block('bronze',-s*(w/2-.143),-.09,1.287,.154,.065,.212,0xffdd97,B)
}

function plaque(g,n){
  g.block('plain',0,n,5.246,.817,.104,1.125,wood,B)
  g.block('plain',0,n-.057,5.277,.717,.045,1.044,gold,B)
  g.block('plain',0,n-.089,5.311,.675,.029,.988,0x173473,B)
  for(const s of signs){
    g.block('plain',s*.402,n-.055,5.203,.073,.115,1.218,red,B)
    for(const k of signs)
      g.block('plain',s*.42,n-.067,5.756+k*.573,.181,.117,.091,clay,B)
  }
  for(const [j,ch] of [...'內左門'].entries())
    glyph(g,-.139,n-.107,6.129-j*.319,.31,.303,ch,gold)
  // The second column is visible in the source only as a fine line.
  g.block('plain',.154,n-.112,5.434,.018,.019,.737,clay,B)
}

function neizuo(shop){
  const g=frame(shop,64.836,594.281,-.019),r=1.579,d=2.326
  const {block}=g
  block('slab',0,0,.111,2*r+.156,d+.912,.094,ivory,'road',.87)
  for(const s of signs){
    const span=s<0?1.321:1.034
    pier(g,s*(r+span/2),span,d)
    block('plain',s*(r-.051),0,.202,.139,d+.076,4.39,red,B)
    block('plain',s*(r-.102),-d/2-.061,.275,.039,.037,4.267,gold,B)
    block('base',s*(r-.14),-.397,.202,.201,.477,.175,ivory,B)
    door(g,s,r)
  }
  block('plain',0,0,4.498,r*2,d+.103,.566,red,B)
  g.quad('plain',[[-r,-d/2,4.496],[r,-d/2,4.496],[r,d/2,4.496],[-r,d/2,4.496]],wood,B)
  block('plain',0,-d/2-.063,4.492,r*2,.034,.038,gold,B)
  for(const x of [-1.075,-.351,.351,1.075]){
    const at=(i,n,R)=>[x+R*Math.cos(pi*i/3),n,4.829+R*Math.sin(pi*i/3)]
    for(let i=0;i<6;i++){
      g.quad('plain',[at(i,-1.151,.126),at(i+1,-1.151,.126),at(i+1,-1.624,.126),at(i,-1.624,.126)],wood,B)
      g.quad('plain',[at(i,-1.624,.126),at(i+1,-1.624,.126),at(i+1,-1.628,.1),at(i,-1.628,.1)],gold,B)
      g.face('plain',[[x,-1.628,4.829],at(i,-1.628,.101),at(i+1,-1.628,.101)],red,B)
    }
  }
  block('tie',-.134,0,5.056,5.537,d+.482,.686,0xd7ce99,B,5.537)
  block('plain',-.134,0,5.731,5.599,d+.536,.139,jade,B)
  block('dougong',-.134,0,5.866,5.611,d+.712,.537,0xe6c594,B,.617)
  block('plain',-.134,0,6.398,5.596,d+.729,.116,wood,B)
  plaque(g,-d/2-.513)
  crown(frame(g,-.134,0,0),6.021,3.562,6.557,1.03)
  const path=frame(shop,64.969,601.605,-.0176)
  path.block('path',0,0,.126,2.334,12.334,.018,0xd4ccc0,'road',1.166)
}

// Separate pale coverings visibly north of gardens7/0_-1/1263. A narrow
// gap runs between the two in both seasons. Keep the adjacent exit lane
// clear and end the covers south of the service roof on 642560665.
function canopy(g,w,d){
  const a=w/2,b=d/2,z=3.162,paint=0xd0c9b7
  for(const s of signs){
    g.block('plain',s*(a-.212),0,z-.065,.122,d,.156,paint,B)
    for(const n of [-b+.227,0,b-.227]){
      g.block('base',s*(a-.212),n,.124,.298,.298,.148,stone,B)
      g.drum('plain',s*(a-.212),n,.272,.063,.063,z-.249,paint,B,8)
    }
    g.quad('plain',[[s*a,-b,z],[s*a,b,z],[0,b,z+.341],[0,-b,z+.341]],0xf3efe5,R)
    g.block('plain',s*a,0,z-.209,.049,d,.234,0xdad6c9,R)
    g.block('plain',0,s*b,z-.209,w,.05,.234,0xdad6c9,R)
    g.face('plain',[[-a,s*b,z],[a,s*b,z],[0,s*b,z+.347]],0xe7e3d6,R)
    for(let j=1;j<5;j++){
      const n=d*(j/5-.5)
      g.band('plain',[s*a,n,z],[0,n,z+.342],.021,0xd4cfc1,R)
    }
  }
}

export function buildNeizuo(shop,ways){
  const ids=[]
  if(ways.has(638807612)){
    screen(shop)
    ids.push(638807612)
  }
  if(ways.has(42623315)){
    neizuo(shop)
    ids.push(42623315)
  }
  for(const id of [638959717,638959716,639048710]){
    const q=ways.get(id)
    if(!q)continue
    const short=id===639048710
    const [g,w,d]=survey(shop,q,short?pi/2:pi)
    rooms(g,w,d,short?1:3,3.524,1.15,true)
    if(short){
      const front=-d/2+.427
      for(let j=-3;j<=3;j++)g.block('plain',j*.486,front,.307,.048,.114,2.43,wood,B)
      for(const h of [.948,2.311])g.block('plain',0,front,h,w-.536,.105,.068,wood,B)
    }
    ids.push(id)
  }
  if(ways.has(642560665)){
    canopy(frame(shop,122.331,436.463,-.013),7.129,8.386)
    canopy(frame(shop,130.784,436.281,-.013),6.393,8.363)
  }
  // gardens7/0_-1/1275 lies on the western garden boundary, 41657447.
  // The northern reach is discernible beyond the trees. Separate from
  // the Wenhua enclosure south of the pond and the Chuanxin walls.
  if(ways.has(41657447))
    wall(frame(shop,156.202,263.382,pi/2-.00751),34.634,.862,4.2)
  return ids
}
