import {subwayExit} from './eastLuoStation.js'
import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'
import {hipTop} from './eastStreetWorkshop.js'
import {northCourt,bike,streetFront,northBlock} from './eastJingShanDetail.js'

// 东板桥街与宽街堂. © OpenStreetMap contributors, ODbL.
// gardens7/0_-2, Beijing-3 June and December 2025. Nearby street examples:
// http://tuchong.com/19644043/94266982/
// http://ditu.so.com/?pid=39ad36835b74ca6a&src=pc_shenbian
// https://m.toutiao.com/w/1819290531274762/?use_new_style=1
// https://cj.sina.com.cn/articles/view/1617264814/606580ae02001qmtr
// https://www.openstreetmap.org/way/200325773
// Dimensions follow recorded outlines. Small secondary roofs, heights,
// trees, gates, shop positions and hidden elevations are approximate.
const B='building',G='ground',R='roof',W='wall'
const rows=[
  [385,416.19,2119.38,7.248,4.191,-0.409,3.474,1.111,2,[1]],
  [386,401.77,2124.99,21.968,15.541,1.665,0],
  [396,434.62,2130.33,21.988,3.161,3.304,2.778],
  [397,471.131,2119.707,17.483,7.951,3.429,3.921,1.807,5,[1,4]],
  [397,468.387,2112.234,7.988,3.934,3.429,3.921,1.064,2,[1]],
  [409,542.23,2138.79,172.288,47.571,-0.287,0]
]
const secondary=[
  [530.661,2133.126,11.73,5.585,-0.029,3.317,1.312,3,[1]],
  [458.442,2128.85,8.73,4.552,-0.029,2.856],
  [458.022,2145.425,13.342,8.532,-0.044,3.317,1.893,4,[1,3]],
  [479.16,2145.18,27.38,8.57,3.117,3.317,1.9,7,[1,3,5]],
  [508.516,2146.946,21.05,4.454,-0.033,3.317,1.089,6,[1,5]],
  [507.808,2140.841,19.018,4.815,-0.031,2.872],
  [527.385,2139.416,15.374,5.557,3.12,3.317,1.307,4,[1,3]],
  [484.463,2123.72,6.646,4.656,0.119,2.862],
  [495.722,2123.691,14.085,6.615,0.09,3.317,1.515,4,[1,3]]
]
const walls=[

]
const pads=[

]
const beds=[
  [536.833,2181.23,1.928,1.729],
  [477.398,2112.563,2.284,1.732],
  [441.072,2190.322,2.144,2.122],
  [380.9,2116.132,1.852,1.983],
  [374.897,2127.714,2.028,1.94],
  [420.468,2126.229,1.845,1.816],
  [437.696,2181.022,2.034,2.161],
  [436.046,2125.481,2.286,2.097],
  [379.828,2139.525,2.048,1.7]
]
const blocks=[
  [384,417.95,2144.03,41.518,11.591,-0.046,3,9.128,1.674,11]
]
export const eastBanQiaoNorthTrees=[
  [536.833,2181.23,8.624,4.5],
  [477.398,2112.563,8.512,4.197],
  [466.73,2107.901,7.777,3.458],
  [441.072,2190.322,10.967,4.407],
  [380.9,2116.132,9.917,4.037],
  [374.897,2127.714,11.622,4.612],
  [420.468,2126.229,10.555,3.884],
  [437.696,2181.022,10.571,3.591],
  [520.453,2175.077,9.258,3.765],
  [436.046,2125.481,11.525,3.596],
  [414.236,2154.254,10.238,3.833],
  [470.122,2152.232,7.805,3.509],
  [379.828,2139.525,10.1,4.106]
]
// The pointed upper lights and the paired centre windows are visible in
// the west elevation. The two return walls follow the side-view photo.
function lancet(f,u,v,z,w,h){
  const r=w/2,a=z+h-w*.66,glass=0x33404c,border=0xedece8
  f.block('plain',u,v,z,w,.126,a-z,glass,B)
  f.quad('plain',[[u-r,v-.061,a],[u+r,v-.061,a],
    [u,v-.061,z+h],[u,v-.061,z+h]],glass,B)
  f.block('plain',u,v-.096,z,.088,.119,h-.016,border,B)
  f.block('plain',u,v-.117,a-.071,w,.123,.115,border,B)
  f.block('plain',u,v-.133,z-.136,w+.338,.326,.155,border,B)
  for(const k of signs){
    f.block('plain',u+k*r,v-.077,z-.046,.127,.173,a-z+.092,border,B)
    f.band('plain',[u+k*r,v-.103,a-.046],[u,v-.103,z+h+.054],.135,border,B)
  }
}

function kuanJie(shop){
  const x=401.77,n=2124.99,a=-1.477,f=frame(shop,x,n,a)
  const wing=(u,v,t=0)=>frame(shop,x+u*Math.cos(a)-v*Math.sin(a),
    n+u*Math.sin(a)+v*Math.cos(a),a+t)
  const white=0xe2e2df,edge=0xecebe6,iron=0x363636
  f.block('slab',0,-7.5,.072,21.987,9.416,0,0xb5b3ac,G,1.468)
  f.block('base',0,.478,.08,21.893,14.445,1.081,0x787577,B,1.536)
  f.block('plain',0,.478,1.161,21.876,14.435,7.963,white,B)
  f.block('plain',0,.478,4.53,22.085,14.62,.175,edge,B)
  f.block('plain',0,.478,8.819,22.193,14.785,.166,edge,B)
  f.block('plain',0,.478,9.102,22.389,15.014,.181,edge,B)
  hipTop(wing(0,.478),22.472,15.075,9.328,1.226,0x828486)
  for(const k of signs){
    const side=wing(k*10.942,.45,k*Math.PI/2)
    for(let j=-2;j<=2;j++){
      lancet(side,j*2.735,-.043,1.316,1.201,2.647)
      lancet(side,j*2.735,-.043,5.581,1.201,2.641)
    }
    for(const j of [5.073,8.98]){
      lancet(f,k*j,-6.789,1.203,1.388,2.957)
      lancet(f,k*j,-6.789,5.439,1.388,2.886)
    }
    const back=wing(0,7.721,Math.PI)
    for(let i=0;i<3;i++)for(const z of [1.362,5.632])lancet(back,k*(i+.5)*3.386,0,z,1.273,2.577)
    f.block('plain',k*10.731,-6.78,1.158,.343,.294,7.74,edge,B)
  }
  f.block('plain',0,-5.842,.514,7.022,3.653,9.042,white,B)
  f.block('plain',0,-5.861,9.447,7.492,4.214,.239,edge,B)
  hipTop(wing(0,-4.714),7.697,6.309,9.728,1.627,0xa7a8a5)
  f.block('plain',0,-5.248,10.878,.149,.155,3.259,iron,B)
  f.block('plain',0,-5.248,13.071,1.976,.157,.159,iron,B)
  for(const k of signs){
    f.block('plain',k*3.169,-7.706,1.35,.373,.295,8.061,edge,B)
    lancet(f,k*.964,-7.706,5.15,1.38,3.47)
    f.block('plain',k*1.106,-7.718,.598,2.071,.232,2.803,0x2e393b,B)
    f.block('plain',k*1.117,-7.848,.632,.127,.168,2.721,0x5b4940,B)
    f.block('plain',k*2.871,-9.146,.465,.318,.342,3.19,iron,B)
    f.block('plain',k*2.871,-9.146,.455,.533,.558,.583,0x757472,B)
    f.block('plain',k*2.871,-9.146,3.413,.462,.476,.278,0xbdbbb3,B)
    for(const u of [3.501,6.871,10.305]){
      f.block('base',k*u,-11.292,.087,.469,.518,1.946,0x909091,W,1.331)
      f.block('slab',k*u,-11.292,2.033,.578,.647,.17,0xbdbcb8,W,1.266)
    }
    for(let j=0;j<=28;j++)f.block('plain',k*(3.642+j*.231),-11.285,.144,.038,.053,1.645,iron,W)
    for(const z of [.349,1.482])f.block('plain',k*6.909,-11.283,z,6.652,.093,.077,iron,W)
    f.block('grass',k*7.208,-9.456,.084,5.938,2.656,0,0x57733b,G,1.604)
  }
  for(let j=0;j<3;j++)f.block('slab',0,-9.092+.257*j,.083+.172*j,
    6.995-.234*j,3.411-.512*j,.172,0xaea99e,B,1.3)
  f.block('plain',0,-8.677,3.704,7.237,2.503,.18,0x767776,B)
  f.block('plain',0,-9.808,3.884,7.151,.189,.791,0x555452,B)
  glyph(f,0,-9.926,4.266,6.274,.592,'北京基督教会宽街堂',0xe4c785)
}
export function buildEastBanQiaoNorth(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i,x,n,w,d,a,levels,e,rise,count]=r
    const wall=i===384?0xbdb9ae:[0xb2a899,0xc1b09d,0xc8b8a8,0xb0a395,0xd0c2b6][i%5]
    const roof=[0x656464,0x6a6b6a,0x74716d,0x676965][i%4]
    const f=northBlock(shop,r,wall,roof)
    if(w>22){
      const front=d/2+.366
      f.block('plain',0,front,.296,w-.626,.458,2.165,0x42504e,B)
      f.block('plain',0,front,2.461,w-.313,.781,.556,0x694032,B)
      const span=(w-.539)/count
      for(let j=0;j<count;j++){
        const u=(j+.5-count/2)*span,trim=[0x653b2d,0x6a3e30,0x4e473e][j%3]
        f.block('plain',u,front+.307,2.527,span-.19,.378,.381,trim,B)
        for(const k of signs)f.block('plain',u+k*span*.465,front+.236,.296,.139,.162,2.201,0xb5ad9e,B)
        for(let q=-1;q<=1;q++)f.block('plain',u+q*span*.251,front+.25,.281,.055,.081,2.154,trim,B)
      }
      f.block('plain',0,front+.203,3.014,w-.163,1.278,.123,0x585755,R)
    }
  }
  // The long, tapered #409 footprint covers the below-grade station.
  // Use the entrance node and the roof row visible on both orthophotos.
  kuanJie(shop)
  subwayExit(shop,560.6,2142.2,3.1,'A',1)
  streetFront(shop,458.193,2149.716,3.098,11.651,0)
  streetFront(shop,480.067,2149.425,3.117,13.671,4)
  streetFront(shop,508.59,2149.247,3.109,10.335,2)
  for(const x of [549.072,551.979,553.651])bike(shop,x,2143.734,2.692,0x334346)
}
