import {districtBlock} from './eastLongFuDetail.js'
import {northCourt,bike,streetFront} from './eastJingShanDetail.js'

// 隆福寺西街. © OpenStreetMap contributors, ODbL.
// gardens7/1_-2, Beijing-3 June and December 2025. Nearby street examples:
// https://www.sina.cn/news/detail/5290521825640655.html
// https://hk.trip.com/moments/detail/beijing-1-131938872/
// https://www.toutiao.com/w/1770955877100556/
// https://www.sohu.com/a/489205199_121106842
// Dimensions follow recorded outlines. Small secondary roofs, heights,
// trees, gates, shop positions and hidden elevations are approximate.
const rows=[
  [1338,1237.753,1261.26,6.01,4.393,-0.041,2.846],
  [1339,1238.763,1251.754,5.798,2.64,1.296,2.739],
  [1342,1272.609,1278.725,12.606,4.183,-0.042,2.833],
  [1343,1264.605,1285.965,10.379,5.999,-0.004,2.944],
  [1344,1302.84,1276.32,18.85,8.186,-0.036,3.077]
]
const secondary=[
  [1252.5,1300.5,10.47,4.841,-0.034,3.317,1.166,3,[1]]
]
const walls=[

]
const pads=[

]
const beds=[

]
const blocks=[
  [1337,1238.109,1287.256,22.005,6.01,-0.033,4,15.399,0.974,6],
  [1337,1229.304,1278.528,11.236,4.98,1.538,4,15.485,0.807,3],
  [1337,1238.332,1278.741,10.215,4.009,1.538,4,15.566,0.649,3],
  [1337,1234.192,1282.602,3.774,2.77,-0.033,4,15.9,0,2],
  [1340,1281.885,1235.755,58.188,8.09,-0.011,7,25.2,0,16],
  [1341,1290.448,1251.215,78.417,15.093,-0.024,7,24.4,0,22],
  [1370,1356.475,1244.119,29.109,22.698,-0.031,8,27.8,0,8],
  [1371,1403.555,1256.62,45.909,43.29,-0.042,8,27.6,0,13],
  [1371,1378.872,1268.158,22.288,3.627,1.529,8,27.6,0,6],
  [1371,1375.077,1274.421,10.088,3.73,1.529,8,27.6,0,3]
]
export const eastLongFuWestTrees=[
  [1284,1287,10.6,3.712],
  [1288,1283.5,10.6,3.712],
  [1377.5,1283.5,10.255,3.712],
  [1291,1279,10.6,3.712],
  [1321.5,1277.5,10.165,3.712],
  [1352,1276,10.599,3.712],
  [1292,1273.5,10.6,3.712],
  [1371,1269.5,10.11,3.712],
  [1276,1265,10.384,3.712],
  [1311.5,1265,9.984,3.712],
  [1357,1262.5,10.581,3.712],
  [1296.5,1261,10.592,3.712],
  [1371.5,1240.5,10.6,3.712]
]

export function buildEastLongFuWest(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=i===1340?0xe0dfd5:[0xb2a899,0xc1b09d,0xc8b8a8,0xb0a395,0xd0c2b6][i%5]
    const roof=[0x656464,0x6a6b6a,0x74716d,0x676965][i%4]
    districtBlock(shop,r,wall,roof)
  }
  streetFront(shop,1302.723,1272.291,-.036,9.841,0)
  bike(shop,1296.161,1271.511,-.371,0x845035)
}
