import {northCourt,bike} from './eastJingShanDetail.js'

// 东不压桥西侧. © OpenStreetMap contributors, ODbL.
// gardens7/0_-3, Beijing-3 June and December 2025. Nearby street examples:
// https://m.takefoto.cn/news/2023/12/08/10642174.shtml
// https://so.html5.qq.com/page/real/search_news?docid=70000021_015648ef28a29952
// Dimensions follow recorded outlines. Small secondary roofs, heights,
// trees, gates, shop positions and hidden elevations are approximate.
const rows=[
  [85,267.437,2218.638,6.064,6.019,0.644,3.474,1.45,2,[1]]
]
const secondary=[

]
const walls=[

]
const pads=[

]
const beds=[

]
export const eastBuYaWestTrees=[

]

export function buildEastBuYaWest(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  bike(shop,266.068,2214.616,.45,0x414b55)
}
