// 五四大街、北河沿大街与东厂胡同。
import {buildEastKouDai,eastKouDaiTrees} from './eastKouDai.js'
import {buildEastCaoEast,eastCaoEastTrees} from './eastCaoEast.js'
import {buildEastCaoWest,eastCaoWestTrees} from './eastCaoWest.js'
import {buildEastDongChang,eastDongChangTrees} from './eastDongChang.js'
import {buildEastCuiHua,eastCuiHuaTrees} from './eastCuiHua.js'
import {buildEastQiSchool,eastQiSchoolTrees} from './eastQiSchool.js'
import {buildEastYinZha,eastYinZhaTrees} from './eastYinZha.js'
import {buildEastShaLane,eastShaLaneTrees} from './eastShaLane.js'
export const eastSouthLanesTrees=[
  ...eastKouDaiTrees,
  ...eastCaoEastTrees,
  ...eastCaoWestTrees,
  ...eastDongChangTrees,
  ...eastCuiHuaTrees,
  ...eastQiSchoolTrees,
  ...eastYinZhaTrees,
  ...eastShaLaneTrees,
]
export function buildEastSouthLanes(shop){
  buildEastKouDai(shop)
  buildEastCaoEast(shop)
  buildEastCaoWest(shop)
  buildEastDongChang(shop)
  buildEastCuiHua(shop)
  buildEastQiSchool(shop)
  buildEastYinZha(shop)
  buildEastShaLane(shop)
}
