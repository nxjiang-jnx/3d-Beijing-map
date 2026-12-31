// 东交民巷、正义路与使馆旧址。
import {buildEastZhengYiNorth,eastZhengYiNorthTrees} from './eastZhengYiNorth.js'
import {buildEastEmbassy,eastEmbassyTrees} from './eastEmbassy.js'
import {buildEastRuiAn,eastRuiAnTrees} from './eastRuiAn.js'
import {buildEastJiaoMinWest,eastJiaoMinWestTrees} from './eastJiaoMinWest.js'
import {buildEastJiaoMinEast,eastJiaoMinEastTrees} from './eastJiaoMinEast.js'
import {buildEastJiaoMinSouth,eastJiaoMinSouthTrees} from './eastJiaoMinSouth.js'
export const eastLegationTrees=[
  ...eastZhengYiNorthTrees,
  ...eastEmbassyTrees,
  ...eastRuiAnTrees,
  ...eastJiaoMinWestTrees,
  ...eastJiaoMinEastTrees,
  ...eastJiaoMinSouthTrees,
]
export function buildEastLegation(shop){
  buildEastZhengYiNorth(shop)
  buildEastEmbassy(shop)
  buildEastRuiAn(shop)
  buildEastJiaoMinWest(shop)
  buildEastJiaoMinEast(shop)
  buildEastJiaoMinSouth(shop)
}
