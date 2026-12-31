import {districtBlock} from './eastLongFuDetail.js'
import {northCourt,streetFront} from './eastJingShanDetail.js'

// 连峰胡同. © OpenStreetMap contributors, ODbL.
// gardens7/1_-2, Beijing-3 June and December 2025. Nearby street examples:
// https://www.sina.cn/news/detail/5281856060921766.html
// https://www.toutiao.com/w/1850466061352071/
// https://www.toutiao.com/w/1864612924425227/
// Dimensions follow recorded outlines. Small secondary roofs, heights,
// trees, gates, shop positions and hidden elevations are approximate.
const rows=[
  [1400,1509.349,1432.654,23.042,6.067,4.697,2.948],
  [2041,1515.13,1474.33,10.868,9.291,-0.014,3.385,2.042,3,[1]],
  [2042,1508.985,1455.275,14.534,4.975,4.65,3.385,1.192,4,[1,3]],
  [2043,1498.525,1455.349,11.453,3.917,1.675,3.385,0.984,3,[1]]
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
  [2044,1501.71,1492.105,25.018,8.989,-0.01,4,13.55,1.456,7],
  [2045,1479.077,1474.23,49.921,17.492,-0.016,4,14.3,1.748,14]
]
export const eastLianFengTrees=[

]

export function buildEastLianFeng(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=[0xb2a899,0xc1b09d,0xc8b8a8,0xb0a395,0xd0c2b6][i%5]
    const roof=[0x656464,0x6a6b6a,0x74716d,0x676965][i%4]
    districtBlock(shop,r,wall,roof)
  }
  streetFront(shop,1515.06,1469.721,-.014,8.621,3)
}
