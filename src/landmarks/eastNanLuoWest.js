// 东板桥街、黄化门街与吉安所北巷。
import {buildEastBuYaBridge,eastBuYaBridgeTrees} from './eastBuYaBridge.js'
import {buildEastDiAnMarket,eastDiAnMarketTrees} from './eastDiAnMarket.js'
import {buildEastDiAnCore,eastDiAnCoreTrees} from './eastDiAnCore.js'
import {buildEastBanQiaoNorth,eastBanQiaoNorthTrees} from './eastBanQiaoNorth.js'
import {buildEastCiHuiNorth,eastCiHuiNorthTrees} from './eastCiHuiNorth.js'
import {buildEastCiHuiEast,eastCiHuiEastTrees} from './eastCiHuiEast.js'
import {buildEastJiXiang,eastJiXiangTrees} from './eastJiXiang.js'
import {buildEastCiHuiSouth,eastCiHuiSouthTrees} from './eastCiHuiSouth.js'
import {buildEastLianZiNorth,eastLianZiNorthTrees} from './eastLianZiNorth.js'
import {buildEastZhuiBaNorth,eastZhuiBaNorthTrees} from './eastZhuiBaNorth.js'
import {buildEastBanQiaoMid,eastBanQiaoMidTrees} from './eastBanQiaoMid.js'
import {buildEastBanQiaoEast,eastBanQiaoEastTrees} from './eastBanQiaoEast.js'
import {buildEastHuaMenNorth,eastHuaMenNorthTrees} from './eastHuaMenNorth.js'
import {buildEastLianZiSouth,eastLianZiSouthTrees} from './eastLianZiSouth.js'
import {buildEastZhuiBaSouth,eastZhuiBaSouthTrees} from './eastZhuiBaSouth.js'
import {buildEastHuaMenEast,eastHuaMenEastTrees} from './eastHuaMenEast.js'
import {buildEastHuaMenSouth,eastHuaMenSouthTrees} from './eastHuaMenSouth.js'
import {buildEastJiAnUpper,eastJiAnUpperTrees} from './eastJiAnUpper.js'
import {buildEastJiAnLeftRear,eastJiAnLeftRearTrees} from './eastJiAnLeftRear.js'
import {buildEastJiAnLeftSouth,eastJiAnLeftSouthTrees} from './eastJiAnLeftSouth.js'
import {buildEastNaFuNorth,eastNaFuNorthTrees} from './eastNaFuNorth.js'
import {buildEastJiAnLane,eastJiAnLaneTrees} from './eastJiAnLane.js'
import {buildEastLianZiCourt,eastLianZiCourtTrees} from './eastLianZiCourt.js'
import {buildEastBuYaWest,eastBuYaWestTrees} from './eastBuYaWest.js'
export const eastNanLuoWestTrees=[
  ...eastBuYaBridgeTrees,
  ...eastDiAnMarketTrees,
  ...eastDiAnCoreTrees,
  ...eastBanQiaoNorthTrees,
  ...eastCiHuiNorthTrees,
  ...eastCiHuiEastTrees,
  ...eastJiXiangTrees,
  ...eastCiHuiSouthTrees,
  ...eastLianZiNorthTrees,
  ...eastZhuiBaNorthTrees,
  ...eastBanQiaoMidTrees,
  ...eastBanQiaoEastTrees,
  ...eastHuaMenNorthTrees,
  ...eastLianZiSouthTrees,
  ...eastZhuiBaSouthTrees,
  ...eastHuaMenEastTrees,
  ...eastHuaMenSouthTrees,
  ...eastJiAnUpperTrees,
  ...eastJiAnLeftRearTrees,
  ...eastJiAnLeftSouthTrees,
  ...eastNaFuNorthTrees,
  ...eastJiAnLaneTrees,
  ...eastLianZiCourtTrees,
  ...eastBuYaWestTrees,
]
export function buildEastNanLuoWest(shop){
  buildEastBuYaBridge(shop)
  buildEastDiAnMarket(shop)
  buildEastDiAnCore(shop)
  buildEastBanQiaoNorth(shop)
  buildEastCiHuiNorth(shop)
  buildEastCiHuiEast(shop)
  buildEastJiXiang(shop)
  buildEastCiHuiSouth(shop)
  buildEastLianZiNorth(shop)
  buildEastZhuiBaNorth(shop)
  buildEastBanQiaoMid(shop)
  buildEastBanQiaoEast(shop)
  buildEastHuaMenNorth(shop)
  buildEastLianZiSouth(shop)
  buildEastZhuiBaSouth(shop)
  buildEastHuaMenEast(shop)
  buildEastHuaMenSouth(shop)
  buildEastJiAnUpper(shop)
  buildEastJiAnLeftRear(shop)
  buildEastJiAnLeftSouth(shop)
  buildEastNaFuNorth(shop)
  buildEastJiAnLane(shop)
  buildEastLianZiCourt(shop)
  buildEastBuYaWest(shop)
}
