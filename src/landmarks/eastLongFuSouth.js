import {districtBlock} from './eastLongFuDetail.js'
import {northCourt,bike} from './eastJingShanDetail.js'

// 隆福寺南坊与民航信息大厦. © OpenStreetMap contributors, ODbL.
// gardens7/1_-2, Beijing-3 June and December 2025. Nearby street examples:
// http://www.ymhmq.com/wap/?Article1410/1591.html
// http://www.bjkcsj.com/v2s1be/202305/738cbba1de87253a068fb72d92150d47.html
// https://www.douyin.com/video/7687636716433186987
// https://cul.sohu.com/a/1013093398_121106842
// Dimensions follow recorded outlines. Small secondary roofs, heights,
// trees, gates, shop positions and hidden elevations are approximate.
const G='ground'
const rows=[
  [1198,1229.065,1160.385,19.243,6.668,4.686,3.822,1.526,5,[1,4]],
  [1199,1236.29,1197.065,18.601,5.466,1.535,3.385,1.289,5,[1,4]],
  [1204,1322.853,1165.447,10.601,8.787,-0.042,3.114],
  [1369,1308.465,1214.285,5.027,2.9,0.015,2.755]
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
  [1200,1279.884,1181.166,57.09,51.21,1.515,8,26.8,0,16],
  [1205,1382.89,1193.55,94.412,21.032,-0.034,8,27.7,0,26],
  [1205,1332.258,1204.292,27.058,6.778,1.537,8,27.7,0,7],
  [1205,1338.715,1211.79,11.632,4.87,1.537,8,27.7,0,3],
  [1205,1427.912,1205.681,5.505,5.248,1.537,8,27.7,0,2],
  [1207,1496.595,1177.41,63.438,32.616,1.545,6,21.8,0,17],
  [1207,1454.836,1178.803,62.815,21.661,1.545,6,21.8,0,17],
  [1207,1472.509,1160.081,16.122,13.895,1.545,6,21.8,0,4],
  [1207,1438.777,1159.953,24.297,8.72,1.545,6,21.8,0,7],
  [1207,1439.794,1205.129,10.942,9.028,1.545,6,21.8,0,3],
  [1457,1546.437,1178.77,69.494,56.126,1.535,5,18,0,19]
]
export const eastLongFuSouthTrees=[
  [1320.5,1215,10.6,3.712],
  [1361,1214.5,10.6,3.712],
  [1324,1209,10.6,3.712],
  [1341.5,1208,10.374,3.712],
  [1390,1207,10.444,3.712],
  [1324.5,1203.5,10.6,3.712],
  [1514.5,1198.5,10.6,3.712],
  [1310.5,1192,10.373,3.712]
]

export function buildEastLongFuSouth(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=i===1200?0xb7b5ac:[0xb2a899,0xc1b09d,0xc8b8a8,0xb0a395,0xd0c2b6][i%5]
    const roof=[0x656464,0x6a6b6a,0x74716d,0x676965][i%4]
    districtBlock(shop,r,wall,roof)
  }
  shop.block('slab',1278.44,1148.407,.078,53.122,4.215,0,0xadb1ad,G,1.844)
  for(const x of [1263.759,1265.433,1290.023])bike(shop,x,1148.376,1.014,0x47484a)
}
