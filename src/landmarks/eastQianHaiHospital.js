import {northCourt,northBlock} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'

// 前海股骨头医院. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://mip.yyk.99.com.cn/xicheng/68103/jianjie.html
// https://map.baidu.com/?panotype=street&panoid=09002200122301011223110351C
// https://map.baidu.com/?panotype=street&panoid=09002200122301011223013311C
// https://map.baidu.com/?panotype=street&panoid=09002200122301011223076291C
// https://map.baidu.com/?panotype=street&panoid=09002200122301011223160201C
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',R='roof'
const rows=[
  [5,-879.497,2104.025,5.9,2.425,4.705,2.8]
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
  [4,-916.215,2122.615,56.095,11.9,0.015,5,16.4,0,15],
  [5,-870.605,2117.068,32.118,14.416,1.564,5,17.3,0,9],
  [6,-874.76,2083.21,25.578,11.246,1.623,4,16,0,7],
  [8,-939.674,2056.529,33.562,9.413,0.021,4,15.5,0,9],
  [28,-942.146,2160.254,157.282,9.941,-0.003,4,14.513,0,42],
  [28,-897.735,2151.785,68.412,5.968,-0.003,4,14.513,0,18],
  [28,-992.341,2151.43,42.568,7.208,-0.003,4,14.513,0,11],
  [28,-1017.369,2153.715,6.754,2.778,-0.003,4,14.513,0,2]
]
export const eastQianHaiHospitalTrees=[
  [-914,2174,9.7,3.28],
  [-924,2174,10.11,4.2],
  [-946,2173,9.34,3.52]
]

export function buildEastQianHaiHospital(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i,x,n,w,d,a,levels,e,rise,count]=r
    const wall=i===28?0xbfb8ac:[0xbcb4ad,0xbbaf9f,0xc7b9a7,0xac9e91,0xc7beb2][i%5]
    const roof=[0x666668,0x706f6b,0x716f6e,0x777874][i%4]
    const f=northBlock(shop,r,wall,roof)
    if(i===28&&w>120){
      // Continuous dark balcony strips break at the projecting cores.
      const front=frame(f,0,d/2+.261,Math.PI)
      for(let j=0;j<4;j++){
        const z=.54+j*3.455
        front.block('plain',0,-.168,z,156.708,.571,.841,0x645e56,B)
        front.block('plain',0,-.212,z+.842,156.622,.527,2.352,0x50565e,B)
        front.block('plain',0,-.357,z+2.298,156.754,.201,.124,0x292d30,B)
        front.block('plain',0,-.527,z+3.102,156.823,.519,.261,0x332d27,B)
        for(let t=-40;t<=40;t++)
          front.block('plain',t*1.938,-.463,z+.782,.105,.174,2.442,0x303334,B)
      }
      for(let t=-10;t<=10;t++){
        const u=t*7.314
        front.block('plain',u,-.497,.394,.591,.717,e-.371,0xa6998a,B)
        if(t%3===0){
          front.block('base',u,-.625,.173,2.356,.906,e+.249,0xa09681,B,1.382)
          front.block('plain',u,-.863,e+.421,2.516,1.109,.19,0xbeb1a1,R)
        }
      }
      front.block('plain',0,-.493,3.636,w-.747,1.934,.37,0x423a32,B)
      front.block('plain',0,-.947,3.974,18.911,2.116,.652,0xc8bdb1,B)
      glyph(front,0,-2.04,4.321,6.13,.515,'前海医院',0xac3029)
    }
  }

}
