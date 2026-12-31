import {subwayExit} from './eastLuoStation.js'
import {frame} from './palaceCining.js'
import {northCourt,bike,northBlock} from './eastJingShanDetail.js'

// 南锣鼓巷地铁站. © OpenStreetMap contributors, ODbL.
// gardens7/0_-2, Beijing-3 June and December 2025. Nearby street examples:
// https://baike.sogou.com/v75298955.htm
// http://mt.sohu.com/20150920/n421632706.shtml
// https://cj.sina.com.cn/articles/view/1617264814/606580ae02001qmtr
// https://www.openstreetmap.org/way/188456530
// Dimensions follow recorded outlines. Small secondary roofs, heights,
// trees, gates, shop positions and hidden elevations are approximate.
const G='ground'
const rows=[
  [570,638.98,2199.96,21.238,5.891,-0.041,3.474,1.426,6,[1,3,4]],
  [575,678.11,2185.57,163.928,14.201,-0.035,0],
  [745,711.08,2197.97,18.828,6.001,-0.047,3.474,1.446,5,[1,4]],
  [753,801.4,2193.52,15.128,4.281,4.672,3.474,1.128,4,[1,3]]
]
const secondary=[

]
const walls=[

]
const pads=[

]
const beds=[
  [797.475,2173.758,2.065,1.777],
  [794.333,2182.509,2.025,1.892],
  [796.611,2202.269,1.74,2.112],
  [679.625,2207.615,1.795,1.83],
  [797.266,2191.149,1.892,1.83],
  [690.219,2204.928,2.109,2.207],
  [649.366,2207.742,1.752,1.865]
]
const blocks=[
  [754,778.285,2188.37,22.03,6.794,-0.042,4,13.119,0.958,6],
  [754,785.745,2178.196,11.897,6.231,1.529,4,13.119,0.879,3]
]
export const eastLuoGateTrees=[
  [797.475,2173.758,11.167,3.542],
  [794.333,2182.509,11.548,4.177],
  [796.611,2202.269,8.437,3.71],
  [679.625,2207.615,10.529,4.405],
  [797.266,2191.149,9.036,3.547],
  [690.219,2204.928,8.791,4.686],
  [649.366,2207.742,9.169,3.433]
]

export function buildEastLuoGate(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=i===754?0xae9f92:[0xb2a899,0xc1b09d,0xc8b8a8,0xb0a395,0xd0c2b6][i%5]
    const roof=[0x656464,0x6a6b6a,0x74716d,0x676965][i%4]
    northBlock(shop,r,wall,roof,i===754)
  }
  // #575 is the below-grade station. The plaza includes cycle parking.
  const f=frame(shop,678.02,2185.614,-.035)
  f.block('slab',0,0,.072,162.861,13.914,0,0xa4a098,G,1.477)
  subwayExit(shop,575.488,2188.891,-.038,'E',-1)
  subwayExit(shop,659.53,2181.94,-.035,'F',1)
  for(const x of [610,613,616,620,623,631,634,638,643,684,690,698,707,721,725]){
    bike(shop,x,2185.429-(x-600)*.034,1.11,x%2?0x8a5037:0x355b61)
  }
}
