// 地安门、米粮库胡同与恭俭胡同。
import {buildEastDiAnInner,eastDiAnInnerTrees} from './eastDiAnInner.js'
import {buildEastLianQin,eastLianQinTrees} from './eastLianQin.js'
import {buildEastCiHuiWest,eastCiHuiWestTrees} from './eastCiHuiWest.js'
import {buildEastDiAnEastCourt,eastDiAnEastCourtTrees} from './eastDiAnEastCourt.js'
import {buildEastMiLiangEast,eastMiLiangEastTrees} from './eastMiLiangEast.js'
import {buildEastMiLiangNorth,eastMiLiangNorthTrees} from './eastMiLiangNorth.js'
import {buildEastMiLiangWest,eastMiLiangWestTrees} from './eastMiLiangWest.js'
import {buildEastMiLiangSouth,eastMiLiangSouthTrees} from './eastMiLiangSouth.js'
import {buildEastGongJianSouth,eastGongJianSouthTrees} from './eastGongJianSouth.js'
import {buildEastGongJianMid,eastGongJianMidTrees} from './eastGongJianMid.js'
import {buildEastBeiHaiAlley,eastBeiHaiAlleyTrees} from './eastBeiHaiAlley.js'
import {buildEastGongJianNorth,eastGongJianNorthTrees} from './eastGongJianNorth.js'
import {buildEastYouQiZuo,eastYouQiZuoTrees} from './eastYouQiZuo.js'
import {buildEastSiLouSouth,eastSiLouSouthTrees} from './eastSiLouSouth.js'
import {buildEastSiLouNorth,eastSiLouNorthTrees} from './eastSiLouNorth.js'
import {buildEastDiAnWall,eastDiAnWallTrees} from './eastDiAnWall.js'
import {buildEastNorthMoatCourt,eastNorthMoatCourtTrees} from './eastNorthMoatCourt.js'
import {buildEastDiAnWestCourt,eastDiAnWestCourtTrees} from './eastDiAnWestCourt.js'
export const eastMiLiangTrees=[
  ...eastDiAnInnerTrees,
  ...eastLianQinTrees,
  ...eastCiHuiWestTrees,
  ...eastDiAnEastCourtTrees,
  ...eastMiLiangEastTrees,
  ...eastMiLiangNorthTrees,
  ...eastMiLiangWestTrees,
  ...eastMiLiangSouthTrees,
  ...eastGongJianSouthTrees,
  ...eastGongJianMidTrees,
  ...eastBeiHaiAlleyTrees,
  ...eastGongJianNorthTrees,
  ...eastYouQiZuoTrees,
  ...eastSiLouSouthTrees,
  ...eastSiLouNorthTrees,
  ...eastDiAnWallTrees,
  ...eastNorthMoatCourtTrees,
  ...eastDiAnWestCourtTrees,
]
export function buildEastMiLiang(shop){
  buildEastDiAnInner(shop)
  buildEastLianQin(shop)
  buildEastCiHuiWest(shop)
  buildEastDiAnEastCourt(shop)
  buildEastMiLiangEast(shop)
  buildEastMiLiangNorth(shop)
  buildEastMiLiangWest(shop)
  buildEastMiLiangSouth(shop)
  buildEastGongJianSouth(shop)
  buildEastGongJianMid(shop)
  buildEastBeiHaiAlley(shop)
  buildEastGongJianNorth(shop)
  buildEastYouQiZuo(shop)
  buildEastSiLouSouth(shop)
  buildEastSiLouNorth(shop)
  buildEastDiAnWall(shop)
  buildEastNorthMoatCourt(shop)
  buildEastDiAnWestCourt(shop)
}
