import {northCourt,northBlock} from './eastJingShanDetail.js'

// 东官房胡同. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://www.toutiao.com/article/7658806843371717147
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const rows=[
  [17,-940.693,2246.991,9.23,4.313,0.032,3.304,1.06,3,[1]],
  [18,-938.136,2243.078,3.311,2.785,-0.042,2.816],
  [19,-919.915,2243.225,12.586,8.308,4.671,3.304,1.907,3,[1]],
  [20,-929.421,2245.179,6.04,3.999,5.155,3.304,0.994,2,[1]],
  [21,-912.395,2266.48,14.563,10.31,-0.109,3.72,2.332,4,[2]],
  [22,-943.758,2268.037,3.806,1.991,-0.041,2.781],
  [23,-883.803,2263.195,5.034,1.799,-0.136,2.772],
  [25,-869.59,2216.16,17.591,6.018,0.054,3.304,1.422,5,[2]],
  [26,-915.406,2226.57,16.099,5.105,4.706,3.304,1.228,4,[2]],
  [27,-936.53,2219.084,11.189,10.901,4.671,3.72,2.457,3,[1]],
  [27,-928.322,2216.998,7.696,4.924,4.671,3.72,1.19,2,[1]],
  [34,-796.358,2215.74,36.254,3.609,-0.051,3.72,0.911,10,[1,8]],
  [34,-794.596,2212.256,13.06,2.389,-0.051,2.798],
  [34,-783.082,2218.214,9.988,1.907,-0.051,2.777]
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
  [24,-849.069,2244.18,49.636,15.799,-0.005,3,12.4,0,13],
  [35,-791.56,2249.1,18.835,14.501,1.54,3,10.9,0,5]
]
export const eastDongGuanFangTrees=[
  [-854,2217,9.11,3.32],
  [-888,2226,8.71,3.47]
]

export function buildEastDongGuanFang(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=[0xbcb4ad,0xbbaf9f,0xc7b9a7,0xac9e91,0xc7beb2][i%5]
    const roof=[0x666668,0x706f6b,0x716f6e,0x777874][i%4]
    northBlock(shop,r,wall,roof)
  }

}
