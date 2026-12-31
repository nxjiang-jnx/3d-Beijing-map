import {districtBlock} from './eastLongFuDetail.js'
import {northCourt,bike,streetFront} from './eastJingShanDetail.js'

// 隆福寺东院与连丰胡同. © OpenStreetMap contributors, ODbL.
// gardens7/1_-2, Beijing-3 June and December 2025. Nearby street examples:
// https://new.qq.com/rain/a/20231026A073PL00
// https://hk.trip.com/moments/detail/beijing-1-131938872/
// https://www.meipian.cn/5i2ivkdr
// https://www.toutiao.com/w/1850466061352071/
// Dimensions follow recorded outlines. Small secondary roofs, heights,
// trees, gates, shop positions and hidden elevations are approximate.
const rows=[
  [1392,1518.08,1338.049,9.728,3.168,4.67,2.771],
  [1458,1542.739,1229.027,37.904,8.192,-0.039,3.814],
  [1467,1530.761,1253.29,3.029,2.915,-0.281,2.756],
  [1493,1539.59,1349.91,10.257,1.902,0.045,2.694],
  [1497,1560.08,1343.16,17.083,6.714,-0.105,3.385,1.535,5,[1,4]]
]
const secondary=[
  [1524.5,1321.5,6.441,3.503,1.533,3.317,0.902,2,[1]],
  [1521.5,1304,7.951,4.177,-0.03,2.833],
  [1524.5,1298.5,6.461,3.565,-0.033,3.317,0.914,2,[1]]
]
const walls=[
  [1551.347,1338.01,1568.728,1337.697],
  [1534.537,1347.813,1544.558,1347.633]
]
const pads=[
  [1560.037,1339.085,17.382,2.387],
  [1539.547,1348.954,10.021,2.387]
]
const beds=[

]
const blocks=[
  [1482,1546.225,1264.001,37.839,21.564,-0.378,4,16,0,10],
  [1482,1555.017,1274.561,20.422,3.933,-0.378,4,16,0,6],
  [1485,1550.579,1320.483,43.912,33.087,-0.051,4,13.9,0,12]
]
export const eastLongFuYardTrees=[
  [1537,1352,10.573,3.712],
  [1520.5,1346.5,10.172,3.712],
  [1545,1341,10.6,3.712],
  [1521.5,1331,10.386,3.712]
]

export function buildEastLongFuYard(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=[0xb2a899,0xc1b09d,0xc8b8a8,0xb0a395,0xd0c2b6][i%5]
    const roof=[0x656464,0x6a6b6a,0x74716d,0x676965][i%4]
    districtBlock(shop,r,wall,roof)
  }
  streetFront(shop,1530.178,1225.403,-.039,9.552,0)
  streetFront(shop,1540.716,1225.027,-.039,10.542,2)
  streetFront(shop,1551.491,1224.637,-.039,9.036,1)
  bike(shop,1559.57,1223.181,.34,0x52504a)
}
