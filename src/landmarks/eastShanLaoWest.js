import {northCourt,northBlock} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'

// 山老胡同西院. © OpenStreetMap contributors, ODbL.
// gardens7/1_-2. Beijing-3, June and December 2025. Street references:
// https://news.lianjia.com/bj/xiaoqu/1111027378391.html
// https://map.baidu.com/?panotype=street&panoid=09002200121901241348181582K
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',R='roof'
const rows=[
  [791,1189.757,1994.678,6.585,2.214,1.53,2.79]
]
const secondary=[

]
const walls=[
  [1191.313,1997.833,1194.026,1997.722,2.289]
]
const pads=[

]
const beds=[

]
const blocks=[
  [823,1158.497,1954.486,41.988,24.709,1.534,5,17.994,0,11],
  [824,1131.198,1931.97,81.091,18.758,1.572,6,21.475,0,21],
  [824,1156.155,1901.844,30.36,20.801,0.001,6,21.475,0,8]
]
export const eastShanLaoWestTrees=[

]

export function buildEastShanLaoWest(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=i===824?0xb7bdb8:[0xbcb4ad,0xbbaf9f,0xc7b9a7,0xac9e91,0xc7beb2][i%5]
    const roof=[0x666668,0x706f6b,0x716f6e,0x777874][i%4]
    northBlock(shop,r,wall,roof)
  }
  const west=frame(shop,1121.769,1932.266,-1.57)
  west.block('plain',0,-.254,.176,80.825,.568,20.754,0x788a8e,B)
  for(let j=-11;j<=11;j++)west.block('plain',j*3.43,-.624,.174,.143,.245,20.941,0xadadab,B)
  for(let j=1;j<=6;j++)west.block('plain',0,-.616,.429+j*3.38,80.967,.278,.367,0x575e61,B)
  west.block('plain',0,-.471,21.077,81.911,1.713,.411,0x9f9f95,R)
  west.block('plain',-6.12,-1.172,3.817,24.815,3.869,.599,0x6a6b62,B)
}
