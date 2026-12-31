import {glass} from './eastDongSiGlass.js'
import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {northCourt,bike} from './eastJingShanDetail.js'
import {glyph} from './palaceChangyin.js'
import {hipTop} from './eastStreetWorkshop.js'

// Dongsi subway station, southwest plaza. © OpenStreetMap contributors,
// ODbL, gardens7/1_-1, ways 476128609, 1041848298, 476128607, 476128601.
// The glass curtain, red fins, tower louvre, D stair head, racks and the
// brick range reflect the July 2015 street views. Compare the roof masses
// with both Beijing-3 seasons in 2025. The thin central strip may be
// street furniture. Building heights, side and back walls are estimated.
// https://map.baidu.com/?panotype=street&panoid=09002200011507150433374395O
// https://map.baidu.com/?panotype=street&panoid=09002200011507150433415115O
// https://map.baidu.com/?panotype=street&panoid=09002200011507150433450675O
// https://map.baidu.com/?panotype=street&panoid=09002200011507150433501455O
// https://map.baidu.com/?panotype=street&panoid=09002200011507150433540925O
// https://www.douyin.com/video/7461814085194190095
// https://hotels.ctrip.com/hotels/detail/?hotelId=1419853
const B='building',R='roof',G='ground',W='wall'
const steel=0x5e6263,stone=0xa6a49e,grey=0x888888,navy=0x203747
const rows=[
  [8,1674.6,1039.85,9.336,8.192,-.063,3.586,0],
  [9,1681.52,1057.92,39.8,25.4,-.031,0],
  [10,1683.72,1040.27,5.978,2.847,1.276,3.373,0],
  [11,1690.12,1035.46,13.587,4.612,1.566,3.658,0],
  [12,1709.52,1027.69,29.72,12.7,-.048,0],
  [13,1713.67,1056.44,9.02,1.51,-.108,0],
  [14,1732.94,1064,5.2,12.81,-.041,0],
  [143,1675.21,1018.6,22.84,13.7,-.068,0]
]
export const eastDongSiMetroTrees=[
  [1725.064,1073.665,10.641,3.705],
  [1738.028,1073.267,10.782,3.193],
  [1710.671,1044.773,9.31,3.789],
  [1663.488,1039.636,12.762,4.814]
]
function sign(f,id){
  f.block('plain',0,-.132,3.517,4.329,.414,.735,navy,B)
  for(const z of [3.505,4.246])f.block('plain',0,-.146,z,4.397,.467,.056,0xc7c8c4,B)
  glyph(f,-1.609,-.354,3.882,.42,.413,id,0xf0f0f0)
  glyph(f,.177,-.354,3.982,1.367,.285,'东四站',0xf9f9f8)
  glyph(f,.179,-.356,3.705,1.269,.144,'Dongsi',0xe5e6e6)
  f.block('plain',1.552,-.365,3.758,.228,.035,.258,0xa25570,B)
  f.block('plain',1.844,-.365,3.758,.228,.035,.258,0xb6994c,B)
}
function curtain(f){
  const q=frame(f,8.019,12.445,Math.PI)
  q.block('plain',0,0,.211,22.866,.274,8.883,0x40515a,B)
  for(let i=-5;i<=5;i++){
    const u=i*2.064
    for(let j=0;j<3;j++)glass(q,u,-.156,.372+j*2.872,2.014,.093,2.81,
      [0xcad1d6,0xcaeafc,0xcaf5ff][j])
  }
  for(let j=0;j<=3;j++)q.block('plain',0,-.224,.303+j*2.872,22.901,.071,.067,0x454548,B)
  for(let i=0;i<=11;i++)q.block('plain',(i-5.5)*2.064,-.222,.294,.061,.055,8.666,0x43484a,B)
}
function fins(f,w,count,door){
  f.block('plain',0,0,.393,w,.238,8.521,0x663a2d,B)
  const pitch=w/count
  for(let i=0;i<count;i++){
    const u=(i+.5-count/2)*pitch
    const low=door&&Math.abs(u+2.811)<.956?3.574:.378
    f.block('plain',u,-.197,low,.137,.449,8.922-low,i%4?0xa84f36:0x944033,B)
  }
  if(door){
    f.block('plain',-2.811,-.249,.344,1.856,.26,3.222,0x5a4a3d,B)
    f.block('plain',-2.811,-.418,.354,1.61,.176,2.872,0xc7bbae,B)
    f.block('plain',-2.816,-.532,.372,.042,.043,2.811,0x9a8d80,B)
  }
}
function west(shop){
  const f=frame(shop,1681.52,1057.92,-.031)
  f.block('base',0,0,.071,39.331,24.787,9.052,grey,W,2.872)
  f.block('slab',0,0,9.123,39.626,25.022,.167,0xc2bdb6,R,2.846)
  for(const k of signs){
    f.block('plain',0,k*12.364,9.29,39.619,.253,.498,stone,R)
    f.block('plain',k*19.68,0,9.29,.25,24.451,.498,stone,R)
  }
  curtain(f)
  fins(frame(f,-11.66,12.368,Math.PI),16.317,58,true)
  fins(frame(f,-19.649,-.054,-Math.PI/2),24.633,85,false)
  f.block('base',16.112,9.482,9.29,7.447,5.859,2.891,grey,R,2.125)
  f.block('plain',16.112,9.482,12.181,7.602,6.04,.17,stone,R)
  const q=frame(f,19.71,9.301,Math.PI/2)
  q.block('base',0,0,.183,6.186,.349,11.961,grey,W,1.797)
  q.block('plain',0,-.22,7.138,4.829,.201,3.986,0x49494a,B)
  for(let j=0;j<21;j++)q.block('plain',0,-.351,7.26+j*.181,4.766,.112,.051,0x797876,B)
  q.block('plain',0,-.259,.138,4.805,.46,3.577,0x2f3134,B)
  sign(frame(q,0,-.416,0),'G')
  for(const k of signs){
    q.block('base',k*2.478,-.294,.139,.417,.611,3.771,stone,B,1.621)
    q.block('plain',k*1.646,-.627,.137,.105,.131,2.94,0x969895,B)
  }
  q.block('plain',0,-.81,3.156,4.467,1.169,.223,steel,B)
  for(let j=0;j<3;j++)q.block('slab',0,-.876-j*.294,.093,5.149,.391,.146*(3-j),0xbdbab3,G,1.446)
  for(let j=0;j<11;j++)f.block('plain',19.66,-3.452,.513+j*.768,.134,17.946,.038,0x707070,B)
  f.block('plain',19.72,-4.849,.251,.194,5.449,3.842,0x43464a,B)
  for(let j=-2;j<=2;j++)f.block('plain',19.872,-4.849+j,.243,.103,.068,3.873,steel,B)
  f.block('base',-2.197,-2.38,9.29,17.717,6.521,1.589,0xb3aba0,R,2.512)
  for(let i=0;i<5;i++)f.drum('plain',-8.011+i*2.342,-6.732,9.29,1.041,1.039,.591,0x888888,R,14)
  const h=frame(f,-15.879,13.96,Math.PI)
  h.block('base',0,0,.138,6.014,2.379,3.373,steel,B,2.243)
  h.block('plain',0,0,3.511,6.269,2.583,.209,grey,R)
  for(const k of signs){
    h.block('plain',1.934*k,-1.217,.185,.936,.148,2.656,0xb5b5ab,B)
    glass(h,1.934*k,-1.321,1.567,.716,.096,.967,0xcacad3)
    h.block('plain',.698*k,-1.218,1.261,1.249,.141,1.291,0xe8e3da,B)
    glass(h,.698*k,-1.327,1.366,1.064,.127,1.091,0xcad6e3)
  }
}
function east(shop){
  const f=frame(shop,1732.94,1064,Math.PI-.041)
  f.block('base',0,0,.096,5.122,12.517,4.114,grey,W,1.801)
  f.block('plain',0,0,4.21,5.291,12.785,.282,steel,R)
  f.block('slab',0,0,4.492,4.991,12.443,.117,0xb4b1ad,R,1.441)
  f.block('plain',0,-6.292,.126,4.413,.209,3.544,0x23282c,B)
  for(const k of signs){
    f.block('base',k*2.37,-6.34,.121,.477,.528,3.887,stone,W,1.881)
    f.block('plain',k*2.603,.135,.192,.185,11.874,3.912,steel,B)
    for(let i=-4;i<=4;i++)glass(f,k*2.71,i*1.297,.419,.085,1.201,3.461,0xeafffc)
    f.block('plain',k*1.763,-6.506,.191,.105,.17,2.938,0x4f5d5e,B)
    f.block('plain',k*1.878,-6.644,.295,.091,.11,2.533,0x989a95,B)
  }
  for(let j=0;j<3;j++)f.block('base',0,-6.447-j*.321,.097,4.684,.342,.149*(3-j),0xb6b5af,G,1.432)
  f.block('plain',0,-6.951,.51,.092,.216,1.073,0xe1ad3e,B)
  sign(frame(f,0,-6.443,0),'D')
  f.block('plain',2.374,-5.618,4.49,.094,.094,1.213,steel,B)
  f.block('plain',2.374,-5.618,5.635,1.019,.254,.914,navy,B)
  glyph(f,2.374,-5.763,6.073,.544,.623,'D',0xffffff)
}
function plaza(shop){
  const f=frame(shop,1715.661,1054.411,-.041)
  f.block('path',0,0,.085,27.04,42.629,0,0xb6ada0,G,1.653)
  f.block('path',-22.444,19.049,.084,48.225,5.194,0,0xb5ada5,G,1.312)
  for(let j=0;j<6;j++)f.block('slab',0,16.958-j*3.185,.092,26.876,.292,0,0xdbd0ba,G,1.228)
  const p=frame(shop,1713.67,1056.44,-.108)
  p.block('base',0,0,.096,8.812,1.45,.447,0xb8b8ae,G,1.431)
  p.block('grass',0,0,.543,8.506,1.112,.261,0x6a803e,G,1.278)
  for(let j=0;j<6;j++){
    const u=(j-2.5)*1.346
    p.drum('plain',u,0,.692,.645,.384,.571,0x3b572a,G,8)
  }
  for(const k of signs){
    const v=6.734*k
    for(let i=-4;i<=4;i++){
      const u=i*1.29
      for(const dx of signs)f.block('plain',u+dx*.357,v,.094,.062,.073,.902,steel,B)
      f.block('plain',u,v,.996,.773,.07,.086,steel,B)
      if((i+k)%3)bike(f,u,v+.478,1.298,[0xcba64e,0x934531,0x6d9393][(i+6)%3])
    }
  }
  const g=frame(f,-6.122,14.615,Math.PI)
  for(const k of signs)g.block('plain',k*1.432,0,.091,.067,.144,2.346,navy,B)
  g.block('plain',0,0,.469,2.967,.172,1.877,navy,B)
  for(const k of signs)g.block('plain',k*.693,-.093,.591,1.301,.063,1.467,0xdcdacf,B)
}
function rear(shop){
  const f=frame(shop,1709.61,1029.191,Math.PI-.048)
  f.block('eastMasonry',0,0,.088,29.081,9.023,9.466,0xa65f4a,W,2.175)
  f.block('eastMasonry',9.697,6.207,.088,9.691,3.461,9.466,0x9b604c,W,2.113)
  f.block('plain',9.697,6.207,9.554,9.811,3.522,.222,0x646b76,R)
  hipTop(f,29.657,9.58,9.554,1.734,0x768a9f)
  for(const z of [.436,3.392,6.399,9.31])f.block('plain',0,-4.513,z,28.843,.168,.169,0xdfcdbc,B)
  for(let j=-5;j<=5;j++){
    const u=j*2.557
    f.block('plain',u-1.204,-4.521,.276,.203,.201,9.191,0xc89c83,W)
    for(let m=0;m<3;m++){
      const z=m*3.003+(m?.992:.307)
      f.block('plain',u,-4.588,z,1.664,.157,m?1.884:2.619,0x67544c,B)
      glass(f,u,-4.686,z+.087,1.497,.095,m?1.707:2.448,0xe4eff2)
      f.block('plain',u,-4.761,z,.064,.079,m?1.857:2.603,0xe6dfd1,B)
    }
  }
  const g=frame(shop,1675.107,1016.703,-.068)
  g.block('eastMasonry',0,0,.077,22.047,9.226,8.638,0xac9c87,W,2.291)
  g.block('eastMasonry',-7.518,6.493,.077,7.011,3.831,8.638,0xafa08c,W,2.334)
  g.block('plain',-7.518,6.493,8.715,7.156,4.096,.271,0x777974,R)
  hipTop(g,22.588,9.724,8.715,1.834,0x8b847c)
  for(let j=-3;j<=3;j++)for(let m=0;m<3;m++){
    glass(g,j*3.087,-4.663,m*2.879+.838,1.614,.169,1.6,0xdaf2f5)
    g.block('plain',j*3.087,-4.79,m*2.879+.714,1.931,.281,.128,0xc9c3b9,B)
  }
}
export function buildEastDongSiMetro(shop){
  northCourt(shop,rows,[],[],[],[])
  west(shop)
  east(shop)
  plaza(shop)
  rear(shop)
}
