import {glass} from './eastDongSiGlass.js'
import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {glyph} from './palaceChangyin.js'
import {bike,northCourt} from './eastJingShanDetail.js'

// Dongsi crossroads, southwest quadrant, way 476128602.
// © OpenStreetMap contributors (ODbL), gardens7/1_-1 (21).
// Beijing-3 June and December 2025 show a split in the eastern range.
// Fire station and restaurant, April 2021, bakery, January 2023.
// https://map.baidu.com/?panotype=street&panoid=09002200122104190949597357C
// https://map.baidu.com/?panotype=street&panoid=09002200122104190949571577C
// https://map.baidu.com/?panotype=street&panoid=09002200122301081509113861C
// https://map.baidu.com/?panotype=street&panoid=09002200122301081509129171C
// Hidden elevations, shutters, advertising and equipment are estimates.
// The temporary contractor's fence in the 2021 view is omitted.
const B='building',R='roof',W='wall',G='ground',cream=0xd2d1ca,iron=0x514f4a
const rows=[
  [21,1755.187,1031.679,24.375,18.438,1.56,0],
  [21,1738.24,1034.485,15.072,18.143,-.011,0],
  [21,1753.413,1056.35,22.636,24.414,-.011,0]
]
export const eastDongSiFireTrees=[
  [1768.719,1044.752,11.6,3.96],
  [1768.208,1066.714,10.98,3.76],
  [1758.318,1074.192,10.79,3.41],
  [1744.672,1074.681,10.74,3.31]
]
function sash(f,u,v,z,w,h){
  f.block('plain',u,v,z,w,.211,h,0x412f2b,B)
  glass(f,u,v-.109,z+.119,w-.199,.081,h-.248,0xcad1d8)
  const count=w>3.43?6:2
  for(let j=1;j<count;j++)f.block('plain',u+(j/count-.5)*w,v-.175,z+.093,.076,.092,h-.23,0x544039,B)
  f.block('plain',u,v-.188,z+h-.574,w-.094,.105,.084,0x4d372f,B)
  f.block('plain',u,v-.108,z-.082,w+.206,.355,.093,cream,B)
}
function shutter(g,u,w){
  g.block('plain',u,-.068,.227,w,.202,3.921,0x353936,B)
  for(let j=1;j<32;j++){
    const v=u+(j/32-.5)*w
    g.block('plain',v,-.187,.249,.039,.053,3.762,cream,B)
  }
  for(let j=0;j<34;j++)g.block('plain',u,-.206,.26+j*.112,w,.048,.041,cream,B)
  for(const k of signs)g.block('plain',u+k*w/2,-.202,.209,.127,.16,3.958,0xc9c8c2,B)
  g.block('plain',u,-.267,3.97,w+.202,.25,.285,0x9d9c99,B)
  g.block('base',u,-.792,.076,w+.04,1.566,.16,0xaba9a3,G,1.331)
}
function station(shop){
  // South end, dark grey brick below white parapet. Four rolling doors
  // and a deep projecting loggia over the third, with its own handrail.
  const f=frame(shop,1763.786,1031.578,1.56)
  f.block('eastMasonry',0,8.759,.085,23.974,17.505,6.941,0x8d8782,W,2.296)
  f.block('lime',0,8.76,7.027,23.986,17.486,2.484,cream,B,3.489)
  f.block('plain',0,8.747,9.511,24.226,17.821,.233,0x53504d,R)
  f.block('slab',0,8.752,9.744,23.69,17.363,0,0xadaba8,R,1.9)
  f.block('base',0,8.887,9.752,7.91,4.529,1.118,0xb8b4ab,R,1.52)
  for(const j of [-1,0,1])f.drum('plain',j*2.026,8.886,10.87,.728,.697,.128,0x7c807e,R,16)
  for(const [u,w]of [[-8.34,3.762],[-4.284,3.739],[.99,4.865],[7,4.617]])shutter(f,u,w)
  for(const u of [-10.439,-7.984,-5.479,-2.934,5.182,7.227,9.317])sash(f,u,-.064,6.075,1.724,1.978)
  const b=1.067
  f.block('lime',b,-.684,4.301,6.824,1.469,1.411,0xe1dfde,B,2.672)
  f.block('plain',b,-.087,5.712,6.467,.326,3.176,0x23282c,B)
  sash(f,b,-.279,5.846,5.56,2.658)
  for(const k of signs){
    f.block('lime',b+k*3.149,-.745,5.712,.509,1.344,3.236,0xe6e2df,B,1.573)
    f.block('plain',b+k*3.066,-1.402,4.495,.122,.074,4.86,0xb8b7b4,B)
  }
  f.block('lime',b,-.667,8.948,6.829,1.675,.655,0xe5dfd8,B,2.596)
  for(let j=-14;j<=14;j++)f.block('plain',b+j*.203,-1.238,5.733,.038,.042,.83,iron,B)
  f.block('plain',b,-1.228,6.536,5.769,.078,.074,0xa5a8a7,B)
  // Omit the partly legible service motto on the projecting balcony.
  f.block('plain',10.918,-.194,.279,1.196,.192,2.988,iron,B)
  f.block('plain',11.313,-.363,1.189,.055,.157,.316,cream,B)
  f.block('path',-.223,-3.452,.108,24.913,7.048,0,0xb7ada0,G,1.317)
  for(let j=-5;j<=5;j++){
    const u=j*1.916,v=-4.662
    f.drum('plain',u,v,.112,.116,.114,.651,0x5e5b57,B,12)
    for(const z of [.256,.473,.682])f.drum('plain',u,v,z,.119,.118,.077,0xd5a334,B,12)
  }
  bike(f,-10.681,-2.793,.328,0x923020)
  bike(f,-9.366,-2.819,.456,0x404849)
  const rear=frame(shop,1738.24,1034.485,-.011)
  rear.block('eastMasonry',0,0,.081,15.072,18.143,6.246,0x8a857f,W,2.147)
  rear.block('slab',0,0,6.327,15.134,18.251,.289,0xa8a499,R,1.443)
  for(let j=0;j<5;j++)sash(rear,(j-2)*2.673,-9.103,3.693,1.856,1.735)
}
function shopfront(f,w,name,colour){
  f.block('plain',0,-.179,.179,w,.347,4.23,0x413d37,B)
  const bays=7,pitch=(w-.24)/bays
  for(let i=0;i<bays;i++){
    const u=(i-3)*pitch
    glass(f,u,-.353,.318,pitch-.116,.057,3.789,0xd3e7ea)
    f.block('plain',u-pitch*.5,-.416,.219,.091,.093,3.954,iron,B)
    if(Math.abs(i-3)<=1)f.block('plain',u+.51,-.461,1.084,.051,.116,.92,cream,B)
  }
  f.block('plain',0,-.506,3.195,w+.098,.935,1.12,colour,B)
  f.block('plain',0,-.542,4.313,w+.131,.984,.134,0x95938f,B)
  if(name)glyph(f,0,-.996,3.765,name.length>3?6.647:2.716,name.length>3?.661:.871,name,name==='KFC'?0xb53329:0xf7f2eb)
  for(let j=-4;j<=4;j++)f.drum('plain',j*w/10,-.692,3.157,.068,.068,.071,0xffefc4,B,10)
}
function corner(shop){
  const f=frame(shop,1753.413,1056.35,-.011)
  f.block('lime',0,0,.06,21.804,23.66,4.921,0x726f6b,W,2.553)
  f.block('plain',0,0,4.981,21.568,23.432,2.536,0x3a3532,B)
  f.block('lime',0,0,7.517,22.064,23.897,2.672,0xb9b8b4,B,3.114)
  f.block('plain',0,0,10.189,22.251,24.097,.117,iron,R)
  f.block('slab',0,0,10.306,21.826,23.658,0,0x9c9994,R,1.928)
  f.block('base',-2.48,-1.461,10.311,10.731,4.197,1.056,0x858481,R,1.855)
  const g=frame(f,10.93,0,Math.PI/2)
  shopfront(frame(g,5.244,0,0),12.408,'KFC',0xc6c2ba)
  for(let j=-2;j<=2;j++){
    const u=j*4.351
    glass(g,u,-.061,5.15,3.731,.128,2.229,0xcad5e4)
    g.block('lime',u-1.428,-.147,5.089,2.409,.355,2.361,0xbebeb9,B,2.588)
  }
  shopfront(frame(g,-3.473,.023,0),4.787,'',0x605954)
  for(let i=0;i<18;i++)g.block('plain',-11.571+i*.325,-.31,.265,.122,.237,8.893,0x762b27,B)
  const n=frame(f,0,11.818,Math.PI)
  n.block('plain',0,-.167,4.071,22.008,.396,6.123,0x77736f,B)
  for(let i=0;i<22;i++)n.block('plain',i-10.479,-.383,4.513,.032,.059,5.521,0x484544,B)
  for(let j=0;j<6;j++)n.block('plain',0,-.389,4.253+.953*j,21.994,.087,.042,iron,B)
  shopfront(frame(n,2.461,-.055,0),16.301,'Holiland 好利来',0xa3a09d)
  g.block('path',.201,-2.893,.116,25.027,6.535,0,0xbbb6a6,G,1.679)
  n.block('path',.182,-3.582,.114,22.617,7.127,0,0xc6beb3,G,1.436)
  for(let i=0;i<5;i++)bike(g,-7.755+i*.732,-4.138,1.13,i%2?0x324e55:0x877449)
}
export function buildEastDongSiFire(shop){
  northCourt(shop,rows,[],[],[],[])
  station(shop)
  corner(shop)
}
