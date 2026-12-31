import {northCourt,northBlock} from './eastJingShanDetail.js'

// 前海西街南口. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://www.toutiao.com/article/7658806843371717147
// https://map.baidu.com/?panotype=street&panoid=0900220012200312121535074HJ
// https://map.baidu.com/?panotype=street&panoid=09002200122301011224244061C
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const rows=[
  [932,-567.02,2237.025,10.218,2.739,4.488,2.814],
  [933,-533.035,2221.4,11.796,8.584,-0.066,3.72,1.966,3,[1]],
  [933,-521.441,2225.723,10.18,6.841,-0.066,3.72,1.596,3,[1]],
  [934,-509.202,2228.922,9.207,6.685,-0.041,3.304,1.563,3,[1]]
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
  [931,-585.566,2219.282,18.811,10.478,-0.041,3,11.314,1.651,5],
  [931,-596.695,2229.75,11.502,8.893,-0.041,3,11.401,1.405,3]
]
export const eastQianHaiWestTrees=[
  [-567,2223,7.55,3.13],
  [-541.358,2242.428,8.32,3.17]
]

export function buildEastQianHaiWest(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=[0xbcb4ad,0xbbaf9f,0xc7b9a7,0xac9e91,0xc7beb2][i%5]
    const roof=[0x666668,0x706f6b,0x716f6e,0x777874][i%4]
    northBlock(shop,r,wall,roof)
  }

}
