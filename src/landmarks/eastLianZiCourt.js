import {northCourt,streetFront} from './eastJingShanDetail.js'

// 黄化门街西口. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2, Beijing-3 June and December 2025. Nearby street examples:
// https://www.163.com/dy/article/L5QKP4EQ05566S50.html
// https://www.toutiao.com/w/1840653338603652/
// Dimensions follow recorded outlines. Small secondary roofs, heights,
// trees, gates, shop positions and hidden elevations are approximate.
const rows=[
  [249,63.895,1920.58,6.209,6.053,4.829,3.474,1.456,2,[1]],
  [250,64.383,1930.964,7.285,7.232,1.41,3.474,1.674,2,[1]]
]
const secondary=[

]
const walls=[

]
const pads=[

]
const beds=[

]
export const eastLianZiCourtTrees=[

]

export function buildEastLianZiCourt(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  streetFront(shop,60.823,1920.212,4.829,4.664,4)
}
