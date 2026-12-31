import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {wing} from './westCongressRooms.js'
import {hip,hedge} from './westCoreRooms.js'

// Architectural references only. June and December 2025 determine the
// present massing. Historical photographs inform the street elevations.
// http://zhouenlai.people.cn/n1/2020/0727/c409117-31798267.html
// https://www.chinanews.com.cn/cul/2011/06-27/3139327.shtml
// https://baike.baidu.com/item/怀仁堂/10470034
// https://zh.wikipedia.org/zh-cn/怀仁堂
// http://news.sina.com.cn/c/2008-02-28/074013489380s.shtml
const B='building',R='roof',both=[-1,1],Q=Math.PI/2
const red=0x80382e,green=0x386252,blue=0x315469,slate=0x626362,grey=0x938c80,stone=0xbdb19d

function terrace(f,w,d){
  f.block('slab',0,0,.136,w,d,.425,stone,B,1.637)
  for(let i=0;i<3;i++)f.block('plain',0,-d*.5-.21-i*.363,.138,w*.541,.422,.386-.121*i,0xc6bcae,B)
}
function painted(f,w,h,count,paint,timber=red){
  const p=w/count
  for(let i=0;i<=count;i++){
    const a=(i-count/2)*p
    f.drum('plain',a,0,.397,.193,.154,h-.689,timber,B,10)
    f.drum('plain',a,0,.343,.281,.258,.367,stone,B,10)
    for(const [z,b,c] of [[h-1.1,.637,green],[h-.913,.937,blue],[h-.693,1.095,green]])
      f.block('plain',a,0,z,b,.754,.238,c,B)
    if(i===count)continue
    const x=a+p*.5
    f.block('plain',x,1.114,.527,p-.131,.324,h-1.144,timber,B)
    for(let j=-2;j<=2;j++){
      f.block('plain',x+j*p*.177,.922,1.388,p*.143,.123,h-2.965,paint,B)
      f.block('plain',x+j*p*.177,.818,1.431,.058,.124,h-3.014,timber,B)
      f.block('plain',x+j*p*.177,.815,.735,p*.134,.112,.408,timber,B)
    }
    for(const y of [1.501,h-2.244])f.block('plain',x,.779,y,p*.896,.068,.083,timber,B)
    f.block('plain',x,-.106,h-.721,p-.312,.531,.442,blue,B)
    for(const k of both)f.block('plain',x+k*p*.241,-.394,h-.603,p*.233,.089,.071,0xbb915c,B)
  }
  f.block('plain',0,-.213,h-.244,w+1.014,.612,.251,timber,B)
  const N=Math.floor(w/.268)
  for(let j=0;j<N;j++)f.block('plain',w*((j+.5)/N-.5),-.517,h-.284,.124,.197,.15,0x907d52,B)
}

function hall(shop){
  const f=frame(shop,-1110.829,388.467,-.16302)
  for(const k of both){
    const side=frame(f,k*22.371,15.796,Q)
    side.block('plain',0,0,.137,78.442,9.066,5.418,grey,B)
    for(let i=-9;i<=9;i++)side.block('plain',i*3.935,k*-4.547,1.437,2.166,.137,2.888,0x543e35,B)
    hip(side,78.873,9.637,7.46,1.915,slate)
  }
  const rear=frame(f,-1.947,19.393,0)
  rear.block('plain',0,0,.186,25.033,22.617,8.745,0xa79c86,B)
  hip(rear,25.387,22.731,12.483,3.557,slate)
  const main=frame(f,.094,-10.761,0)
  main.block('plain',0,0,.146,37.619,39.237,13.392,0x98938b,B)
  hip(main,38.619,39.247,19.421,5.904,0xbabdb9)
  const front=frame(f,.113,-38.862,0)
  front.block('plain',0,0,.187,47.241,20.582,13.642,0x76736a,B)
  hip(front,47.591,20.593,18.863,5.046,green)
  for(const k of both){
    const wing=frame(f,k*23.143,-37.034,0)
    wing.block('plain',0,0,.142,12.232,29.657,9.566,0x777266,B)
    hip(frame(wing,0,0,Q),30.362,13.096,12.683,3.008,green)
    for(const z of [1.927,6.121]){
      wing.block('plain',0,-14.87,z,4.383,.261,2.443,0x46382e,B)
      for(let i=-6;i<=6;i++)wing.block('plain',i*.329,-15.053,z,.097,.11,2.448,red,B)
    }
  }
  const porch=frame(f,0,-54.297,0)
  terrace(frame(porch,0,1.845,0),36.782,8.117)
  painted(porch,32.818,6.546,7,0x703327)
  porch.block('plain',0,3.327,.403,34.914,3.547,6.092,0x724536,B)
  hip(frame(porch,0,1.932,0),36.47,6.229,8.574,2.049,green)
  for(const k of both)porch.block('plain',k*10.922,5.089,8.375,.537,.614,5.493,red,B)
  porch.block('plain',0,4.956,8.114,18.435,.558,5.166,0x9d9685,B)
  for(let j=-6;j<=6;j++)porch.block('plain',j*1.373,4.603,8.275,.088,.241,4.817,stone,B)
  for(const k of both)hedge(porch,k*22.079,-1.618,8.182,3.172)
}

function gardenHall(shop){
  const f=frame(shop,-1230.134,957.866,-.01382)
  const wood=0x654939
  for(const [u,v,w,d,h,a]of [[-1.078,25.706,55.068,8.062,4.381,0],[-28.245,.638,43.354,6.097,4.712,Q],
    [2.213,-16.528,58.214,7.697,4.188,0],[30.175,-8.112,7.574,2.637,4.077,Q]]){
    const g=frame(f,u,v,a)
    g.block('base',0,0,.103,w-.291,d-.306,h-.105,0x83786c,B,1.551)
    hip(g,w,d,h+1.937,1.937,slate)
    const c=Math.max(1,Math.floor(w/3.496))
    for(let j=0;j<c;j++)g.block('plain',w*((j+.5)/c-.5),-d*.5+.043,.956,w/c*.692,.348,2.284,wood,B)
  }
  const g=frame(f,1.673,-19.475,0)
  g.block('plain',0,.682,.156,21.435,19.479,5.704,0x6e5747,B)
  hip(g,22.543,21.081,9.834,3.982,slate)
  const door=frame(g,0,-10.314,0)
  terrace(frame(door,0,1.485,0),22.216,6.344)
  painted(door,20.102,5.845,5,0x3b3f3e,wood)
  door.block('plain',0,-.376,4.331,4.111,.347,1.126,0x302a25,B)
  glyph(door,0,-.593,4.911,3.129,.842,'廳花西',0xd6ae71)
  for(const k of both)hedge(f,k*16.821,4.416,6.691,13.823)
}

function pavilion(shop){
  const f=frame(shop,-1208.984,875.494,-.025)
  f.drum('plain',0,0,.128,7.712,7.659,.446,stone,B,8)
  const pt=(i,r,h)=>[Math.cos(i*Math.PI/4)*r,Math.sin(i*Math.PI/4)*r,h]
  for(let i=0;i<8;i++){
    const [x,n]=pt(i,5.884,0)
    f.drum('plain',x,n,.571,.198,.177,4.434,red,B,10)
    f.drum('plain',x,n,.571,.344,.311,.215,0x958676,B,10)
    f.band('plain',pt(i,5.881,4.291),pt(i+1,5.881,4.291),.531,green,B)
    f.band('plain',pt(i,5.932,4.013),pt(i+1,5.932,4.013),.217,blue,B)
    if(i!==5&&i!==6)for(const z of [.781,1.327])f.band('plain',pt(i,5.85,z),pt(i+1,5.85,z),.134,red,B)
    const a=pt(i,7.429,5.327),b=pt(i+1,7.429,5.327),m=pt(i+.5,6.711,4.811),v=[0,0,8.764]
    for(const q of [a,b])f.face('liuli',[q,m,v],green,R,[[0,0],[1.2,0],[.57,2.419]])
    f.band('plain',a,v,.177,0x84926c,R)
  }
  f.drum('plain',0,0,8.681,.482,.191,1.021,0x997e53,R,12)
}
function ring(shop,[id,x,n,w,d,t,h,,p,inner]){
  const f=frame(shop,x,n,t)
  const thin=id===491,small=id===254
  const z=small?7.137:thin?10.811:14.697
  wing(shop,[id,z,p],small?2:thin?3:4,thin?0xc6b8a0:0xbcb4a1,thin?0xb4ada2:0x777971,0,false,inner)
  const depth=thin?7.158:small?15.479:18.395
  for(const k of both){
    const edge=frame(f,k*(w-depth)*.5,0,Q)
    const end=frame(f,0,k*(d-depth)*.5,0)
    const rise=thin?1.412:3.333,roof=thin?0x67665c:small?0x938f80:0x575e5a
    hip(edge,d,depth,z+rise-.271,rise,roof)
    hip(end,w-depth*1.576,depth,z+rise-.272,rise,roof)
    if(thin)hedge(f,0,k*13.317,74.937,4.035)
  }
  if(!thin&&!small){
    f.drum('plain',0,-3.515,.166,10.617,10.501,.27,0x747e59,'green',22)
    f.drum('plain',0,-3.515,.436,8.684,8.509,.089,0xafa282,'ground',22)
    f.drum('plain',0,-3.515,.525,7.314,7.374,.122,0x626d4f,'green',22)
  }
}
export function courtHalls(shop,rows){
  for(const q of rows)if([1198,491,254].includes(q[0]))ring(shop,q)
  hall(shop)
  gardenHall(shop)
  pavilion(shop)
}
