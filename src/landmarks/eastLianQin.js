import {northCourt} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {laneFront} from './eastLongFuDetail.js'
import {glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'

// 联勤加油站与黄化门街口. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://m.thepaper.cn/newsDetail_forward_7818152
// https://map.baidu.com/?panotype=street&panoid=09002200122212281024375911C
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',W='wall'
const rows=[
  [108,21.707,1798.789,16.698,6.112,1.488,3.119,1.442,5,[2]],
  [253,32.59,1866.06,7.84,9.55,-0.094,0],
  [254,54.5,1869.033,8.147,6.117,0.051,3.304,1.443,2,[1]]
]
const secondary=[

]
const walls=[
  [25.577,1806.765,38.128,1805.721,2.592],
  [37.01,1870.201,50.191,1868.959,2.592]
]
const pads=[

]
const beds=[

]
export const eastLianQinTrees=[
  [23,1783,8.7,3.141],
  [24,1838,8.1,2.924],
  [-3,1854,10.5,3.79],
  [-6,1792,9.4,3.393]
]

export function buildEastLianQin(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  const fuel=frame(shop,32.59,1866.06,-.094)
  fuel.block('plain',0,0,4.136,7.866,9.559,.226,0xbbb8b2,B)
  fuel.block('plain',0,0,4.362,8.023,9.648,.346,0x7d342b,B)
  for(const k of signs){
    fuel.block('plain',0,k*2.864,.121,.561,.522,4.023,0xa8adad,B)
    fuel.block('base',0,k*2.864,.088,3.658,1.38,.151,0xb9b6af,B,1.31)
    fuel.block('plain',1.142,k*2.864,.239,.91,.519,1.636,0xa5a7a7,B)
    fuel.block('plain',1.142,k*2.864,1.167,.934,.574,.386,0x3d4849,B)
  }
  const wall=frame(shop,24.334,1863.127,-1.576)
  wall.block('base',0,0,.062,24.764,.329,2.482,0xb2ac9b,W,1.263)
  wall.block('plain',0,0,2.544,24.921,.436,.176,0x595853,W)
  glyph(wall,0,-.224,1.482,13.481,1.216,'严禁烟火',0x9e3122)
  laneFront(shop,18.643,1799.043,4.63,16.423,3.1,0,2)
}
