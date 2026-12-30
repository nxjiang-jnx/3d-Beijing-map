// 皇史宬、南湾子与东长安街。
import {buildEastChangOffices,eastChangOfficesTrees} from './eastChangOffices.js'
import {buildEastHuangShiCourt,eastHuangShiCourtTrees} from './eastHuangShiCourt.js'
import {buildEastDuanKu,eastDuanKuTrees} from './eastDuanKu.js'
import {buildEastRiverNorth,eastRiverNorthTrees} from './eastRiverNorth.js'
import {buildEastNanWanWest,eastNanWanWestTrees} from './eastNanWanWest.js'
import {buildEastNanWanEast,eastNanWanEastTrees} from './eastNanWanEast.js'
import {buildEastChenGuang,eastChenGuangTrees} from './eastChenGuang.js'
export const eastHuangShiTrees=[
  ...eastChangOfficesTrees,
  ...eastHuangShiCourtTrees,
  ...eastDuanKuTrees,
  ...eastRiverNorthTrees,
  ...eastNanWanWestTrees,
  ...eastNanWanEastTrees,
  ...eastChenGuangTrees,
]
export function buildEastHuangShi(shop){
  buildEastChangOffices(shop)
  buildEastHuangShiCourt(shop)
  buildEastDuanKu(shop)
  buildEastRiverNorth(shop)
  buildEastNanWanWest(shop)
  buildEastNanWanEast(shop)
  buildEastChenGuang(shop)
}
