import {northCourt,northBlock} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'

// 地安门西大街加油站. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://www.toutiao.com/article/7658806843371717147
// https://map.baidu.com/?panotype=street&panoid=09002200122301011223235911C
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',R='roof'
const rows=[
  [29,-850.632,2160.523,13.807,11.694,-0.041,3.119,2.625,4,[2]],
  [30,-825.324,2171.145,9.214,3.988,-0.065,3.119,0.991,3,[1]],
  [31,-813.87,2157.65,37.03,13,-0.044,0],
  [78,-819.47,2139.87,54.366,6.2,0.006,4.137,1.46,15,[1,13]]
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
  [77,-811.172,2123.86,55.188,11.21,0.011,5,17.5,0,15]
]
export const eastNorthShoreFuelTrees=[
  [-836,2171,9.37,3.62],
  [-799,2174,9.52,3.35],
  [-803,2148,8.93,3.24]
]

export function buildEastNorthShoreFuel(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=[0xbcb4ad,0xbbaf9f,0xc7b9a7,0xac9e91,0xc7beb2][i%5]
    const roof=[0x666668,0x706f6b,0x716f6e,0x777874][i%4]
    northBlock(shop,r,wall,roof)
  }
  // The outline describes the filling-station canopy, open below.
  const f=frame(shop,-813.87,2157.65,-.044)
  f.block('plain',0,0,5.127,36.737,12.694,.348,0xd0c9bd,B)
  f.block('plain',0,0,5.475,36.872,12.861,.794,0xbd2f22,R)
  f.block('plain',0,0,6.269,36.574,12.627,.126,0xc1bbb4,R)
  for(const k of signs){
    const face=frame(f,0,k*6.459,k>0?Math.PI:0)
    glyph(face,0,-.048,5.849,5.615,.546,'中国石化',0xedece5)
    for(const q of [-1,0,1]){
      const u=q*12.727
      f.block('base',u,k*2.638,.081,4.856,1.408,.168,0xbcb3a8,B,1.143)
      f.block('plain',u,k*2.638,.249,.725,.647,4.881,0xe0ddd4,B)
      f.block('plain',u+1.361,k*2.638,.249,1.317,.577,1.851,0xb9b6aa,B)
      f.block('plain',u+1.361,k*2.638,.831,1.379,.671,.292,0xbd3429,B)
      f.block('plain',u+1.361,k*2.638,1.342,1.019,.644,.475,0x464948,B)
    }
  }
}
