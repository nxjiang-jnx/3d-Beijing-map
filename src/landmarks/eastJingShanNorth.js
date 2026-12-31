// 景山东街、三眼井胡同和沙滩后街。
import {buildEastJingShanBack,eastJingShanBackTrees} from './eastJingShanBack.js'
import {buildEastUniversityLane,eastUniversityLaneTrees} from './eastUniversityLane.js'
import {buildEastJiAnWest,eastJiAnWestTrees} from './eastJiAnWest.js'
import {buildEastJiAnMid,eastJiAnMidTrees} from './eastJiAnMid.js'
import {buildEastNaFu,eastNaFuTrees} from './eastNaFu.js'
import {buildEastSongNorth,eastSongNorthTrees} from './eastSongNorth.js'
import {buildEastSanYanWest,eastSanYanWestTrees} from './eastSanYanWest.js'
import {buildEastSanYanMiddle,eastSanYanMiddleTrees} from './eastSanYanMiddle.js'
import {buildEastSanYanEast,eastSanYanEastTrees} from './eastSanYanEast.js'
import {buildEastJingShanShop,eastJingShanShopTrees} from './eastJingShanShop.js'
import {buildEastJingShanCourts,eastJingShanCourtsTrees} from './eastJingShanCourts.js'
import {buildEastGaoFang,eastGaoFangTrees} from './eastGaoFang.js'
import {buildEastGaoFangSouth,eastGaoFangSouthTrees} from './eastGaoFangSouth.js'
import {buildEastShaTanWest,eastShaTanWestTrees} from './eastShaTanWest.js'
import {buildEastZhongLao,eastZhongLaoTrees} from './eastZhongLao.js'
export const eastJingShanNorthTrees=[
  ...eastJingShanBackTrees,
  ...eastUniversityLaneTrees,
  ...eastJiAnWestTrees,
  ...eastJiAnMidTrees,
  ...eastNaFuTrees,
  ...eastSongNorthTrees,
  ...eastSanYanWestTrees,
  ...eastSanYanMiddleTrees,
  ...eastSanYanEastTrees,
  ...eastJingShanShopTrees,
  ...eastJingShanCourtsTrees,
  ...eastGaoFangTrees,
  ...eastGaoFangSouthTrees,
  ...eastShaTanWestTrees,
  ...eastZhongLaoTrees,
]
export function buildEastJingShanNorth(shop){
  buildEastJingShanBack(shop)
  buildEastUniversityLane(shop)
  buildEastJiAnWest(shop)
  buildEastJiAnMid(shop)
  buildEastNaFu(shop)
  buildEastSongNorth(shop)
  buildEastSanYanWest(shop)
  buildEastSanYanMiddle(shop)
  buildEastSanYanEast(shop)
  buildEastJingShanShop(shop)
  buildEastJingShanCourts(shop)
  buildEastGaoFang(shop)
  buildEastGaoFangSouth(shop)
  buildEastShaTanWest(shop)
  buildEastZhongLao(shop)
}
