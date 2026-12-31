import {northCourt,northBlock} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'

// 华人一品大厦. © OpenStreetMap contributors, ODbL.
// gardens7/1_-2. Beijing-3, June and December 2025. Street references:
// https://news.lianjia.com/bj/xiaoqu/1111027378391.html
// https://map.baidu.com/?panotype=street&panoid=0900220012200312104404156HJ
// https://map.baidu.com/?panotype=street&panoid=09002200122301091538375431C
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',W='wall',R='roof'
const rows=[

]
const secondary=[

]
const walls=[

]
const pads=[

]
const beds=[

]
const blocks=[
  [762,1263.935,2084.535,143.328,22.298,-0.029,2,7.551,0,38]
]
export const eastHuaRenBlockTrees=[
  [1257,2103,9.6,3.466],
  [1274,2105,8.5,3.068]
]

export function buildEastHuaRenBlock(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=i===762?0x958e7d:[0xbcb4ad,0xbbaf9f,0xc7b9a7,0xac9e91,0xc7beb2][i%5]
    const roof=[0x666668,0x706f6b,0x716f6e,0x777874][i%4]
    northBlock(shop,r,wall,roof)
  }
  const north=frame(shop,1264.274,2095.896,3.113)
  for(let j=-8;j<=8;j++){
    const u=j*8.216
    north.block('plain',u,-.273,.249,7.731,.389,3.527,0x3e4d53,B)
    north.block('plain',u,-.456,3.381,7.956,.452,.748,j%4===1?0x89322b:0x645047,B)
    north.block('base',u-4.081,-.216,.094,.509,.691,7.603,0xb5b0a3,W,1.218)
    for(let q=-2;q<=2;q++)north.block('plain',u+q*1.44,-.514,.283,.092,.178,3.154,0xa4a59f,B)
  }
  north.block('plain',0,-.482,7.866,143.651,1.912,.297,0x464743,R)
  for(let j=-4;j<=4;j++){
    const u=j*15.391
    north.block('base',u,11.401,7.757,5.344,5.653,.997,0x857f73,B,1.82)
    north.block('plain',u,11.401,8.754,5.506,5.823,.183,0xadaaa2,R)
  }
  glyph(north,0,-.756,3.759,5.791,.596,'华人一品大厦',0xe5dac3)
}
