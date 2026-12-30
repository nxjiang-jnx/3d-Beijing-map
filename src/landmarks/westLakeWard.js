import {block,hedge} from './westCoreRooms.js'
import {frame} from './palaceCining.js'
import {courtPath} from './palaceNingGarden.js'

// © OpenStreetMap contributors (ODbL), -1_-2/196,198,199,437 and
// -2_-2/1241. Beijing-3 summer and winter. Stepped roof outlines are
// traceable, while cornice height, service rooms and glazing are estimated.
const E=Math.PI/2,pale=0xc9c3b6,R='roof'
export function wards(shop){
  const infill=(x,n,w,d,a,h,f,t=0x96968e,paint=pale,pitch=0)=>
    block(shop,x,n,w,d,a,h,f,paint,t,[Math.max(1,Math.round(w/3.251)),1,Math.round(w/3.617),1],[0,Math.floor(w/6.51)],pitch)
  const east=infill(-957.327,1251.821,43.51,21.904,1.5477,10.481,3)
  east.block('slab',5.814,0,10.008,29.641,18.827,1.168,0x8a8984,R)
  east.block('slab',5.814,0,11.176,28.036,17.556,.137,0xa5a195,R)
  for(let k=0;k<7;k++)east.block('plain',-6.37+k*4.092,0,11.313,.116,17.102,.067,0xb9b2a3,R)
  infill(-966.059,1292.217,19.44,10.705,1.5602,5.452,1,0x777571,pale,1.802)
  infill(-940.231,1256.664,13.903,5.898,1.5468,4.173,1,0x757672,pale,1.24)
  const core=infill(-986.218,1247.241,69.972,25.339,E,10.531,3,0xaca698)
  core.block('slab',-1.524,.749,10.064,27.866,11.256,1.439,0x968e85,R)
  core.block('plain',-1.524,.749,11.503,28.235,11.702,.129,0xb8ac98,R)
  for(const [x,n,w,d] of [[-24.156,-7.762,7.415,4.937],[17.224,2.165,6.271,6.772],[25.965,-7.193,5.484,4.813]]){
    core.block('plain',x,n,10.062,w,d,1.257,0xb4ae9e,R)
    core.block('plain',x,n,11.319,w+.383,d+.387,.143,0xc0b7a3,R)
  }
  infill(-1003.027,1220.444,15.768,8.265,-E,10.46,3)
  infill(-1004.033,1247.879,16.584,10.229,-E,10.272,3)
  infill(-1001.621,1275.039,12.563,5.613,-E,10.197,3)
  infill(-979.518,1286.049,11.964,7.913,.007,10.427,3)
  infill(-975.931,1291.719,5.067,4.329,.006,10.133,3)
  shop.block('court',-971.419,1253.681,.144,64.832,79.144,0,0xbab1a2,'ground',2.238)
  hedge(shop,-939.574,1273.258,14.088,1.861,1.691)
  courtPath(shop,[-947.168,1227.396],[-930.391,1289.176],3.582,.158)
  // 437 is a low outbuilding in the trees beyond the eastern channel.
  infill(-470.235,1407.891,7.111,5.514,1.5856,4.164,1,0x73726b,pale,1.241)
}
