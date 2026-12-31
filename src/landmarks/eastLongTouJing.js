import {northCourt,northBlock} from './eastJingShanDetail.js'

// 龙头井街与三座桥胡同. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://www.toutiao.com/article/7658806843371717147
// https://map.baidu.com/?panotype=street&panoid=0900220012200312121529594HJ
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const rows=[
  [36,-745.961,2260.18,5.681,2.518,4.514,2.804],
  [38,-681.88,2230.547,9.92,6.745,-0.358,3.119,1.576,3,[1]],
  [39,-680.795,2241.166,19.511,7.726,-0.449,3.72,1.784,5,[2]],
  [41,-708.863,2217.04,16.215,4.699,0.001,3.304,1.142,4,[2]]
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
  [36,-757.671,2266.391,22.136,13.264,-0.198,3,9.8,0,6],
  [36,-739.923,2252.083,19.189,11.754,1.373,3,9.8,0,5],
  [36,-773.389,2271.828,10.073,8.774,-0.198,3,9.308,1.386,3],
  [36,-769.686,2251.938,19.018,4.245,1.373,3,9.562,0.671,5],
  [37,-758.366,2223.907,32.009,17.005,-0.06,4,13.2,0,8],
  [37,-751.039,2234.327,18.625,3.892,-0.06,4,12.982,0.615,5],
  [40,-628.547,2244.735,33.129,23.239,-0.022,3,11.4,0,9],
  [40,-604.995,2250.264,12.97,11.136,-0.022,3,11.4,0,3],
  [40,-628.84,2229.233,10.045,6.99,-0.022,3,11.008,1.104,3],
  [40,-647.765,2246.885,19.794,4.644,1.549,3,11.14,0.734,5],
  [40,-643.02,2228.058,9.971,4.918,1.549,3,11.124,0.777,3]
]
export const eastLongTouJingTrees=[
  [-693,2220,8.22,3.88],
  [-673,2217,9.45,3.77]
]

export function buildEastLongTouJing(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=[0xbcb4ad,0xbbaf9f,0xc7b9a7,0xac9e91,0xc7beb2][i%5]
    const roof=[0x666668,0x706f6b,0x716f6e,0x777874][i%4]
    northBlock(shop,r,wall,roof)
  }

}
