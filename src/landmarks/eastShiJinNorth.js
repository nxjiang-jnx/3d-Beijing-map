import {northCourt,northBlock} from './eastJingShanDetail.js'
import {shijinYard} from './eastPlayYards.js'

// 什锦花园胡同北排. © OpenStreetMap contributors, ODbL.
// gardens7/1_-2. Beijing-3, June and December 2025. Street references:
// http://www.obj.cc/forum.php?mod=viewthread&tid=78423
// https://map.baidu.com/?panotype=street&panoid=09002200011602051550533572Q
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const rows=[
  [873,1246.831,1720.895,12.814,6.59,-0.013,3.304,1.543,3,[1]],
  [874,1248.248,1733.62,6.105,3.883,3.129,3.304,0.969,2,[1]],
  [875,1265.971,1727.486,16.94,8.91,1.529,3.72,2.035,5,[2]],
  [876,1295.055,1728.835,12.441,8.093,-0.026,3.304,1.862,3,[1]],
  [1066,1300.74,1711.479,13.919,11.615,1.579,3.72,2.608,4,[2]]
]
const secondary=[

]
const walls=[
  [1240.467,1717.503,1240.293,1704.098,2.592],
  [1253.101,1717.271,1252.933,1704.29,2.592],
  [1251.516,1731.665,1261.442,1731.535,2.592],
  [1301.079,1724.382,1300.931,1718.682,2.417]
]
const pads=[
  [1246.767,1716.066,10.908,2.607]
]
const beds=[

]
const blocks=[
  [877,1326.924,1727.965,41.027,10.299,-0.01,3,11.722,1.627,11],
  [1067,1262.115,1697.325,43.787,13.711,0.015,3,11.032,0,12]
]
export const eastShiJinNorthTrees=[
  [1241,1685,8.8,3.177],
  [1264,1653,8.7,3.141],
  [1291,1663,8.4,3.032],
  [1235,1691,11,4.95],
  [1360,1694,11.5,4.5],
  [1378,1696,8.7,4.14]
]

export function buildEastShiJinNorth(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=[0xbcb4ad,0xbbaf9f,0xc7b9a7,0xac9e91,0xc7beb2][i%5]
    const roof=[0x666668,0x706f6b,0x716f6e,0x777874][i%4]
    northBlock(shop,r,wall,roof)
  }
  shijinYard(shop)
}
