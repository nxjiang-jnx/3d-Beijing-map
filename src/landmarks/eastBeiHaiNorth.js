// 北海北岸、西天梵境、静心斋、地安门西大街。
import {buildEastDaCi,eastDaCiTrees} from './eastDaCi.js'
import {buildEastXiTianGate,eastXiTianGateTrees} from './eastXiTianGate.js'
import {buildEastLiuLiPavilion,eastLiuLiPavilionTrees} from './eastLiuLiPavilion.js'
import {buildEastZhenDi,eastZhenDiTrees} from './eastZhenDi.js'
import {buildEastJingQing,eastJingQingTrees} from './eastJingQing.js'
import {buildEastFangShan,eastFangShanTrees} from './eastFangShan.js'
import {buildEastBaoJi,eastBaoJiTrees} from './eastBaoJi.js'
import {buildEastWuLong,eastWuLongTrees} from './eastWuLong.js'
import {buildEastNorthShoreSchool,eastNorthShoreSchoolTrees} from './eastNorthShoreSchool.js'
import {buildEastQianHaiHospital,eastQianHaiHospitalTrees} from './eastQianHaiHospital.js'
import {buildEastNorthShoreFuel,eastNorthShoreFuelTrees} from './eastNorthShoreFuel.js'
import {buildEastDongGuanFang,eastDongGuanFangTrees} from './eastDongGuanFang.js'
import {buildEastLongTouJing,eastLongTouJingTrees} from './eastLongTouJing.js'
import {buildEastQianHaiWest,eastQianHaiWestTrees} from './eastQianHaiWest.js'
export const eastBeiHaiNorthTrees=[
  ...eastDaCiTrees,
  ...eastXiTianGateTrees,
  ...eastLiuLiPavilionTrees,
  ...eastZhenDiTrees,
  ...eastJingQingTrees,
  ...eastFangShanTrees,
  ...eastBaoJiTrees,
  ...eastWuLongTrees,
  ...eastNorthShoreSchoolTrees,
  ...eastQianHaiHospitalTrees,
  ...eastNorthShoreFuelTrees,
  ...eastDongGuanFangTrees,
  ...eastLongTouJingTrees,
  ...eastQianHaiWestTrees,
]
export function buildEastBeiHaiNorth(shop){
  buildEastDaCi(shop)
  buildEastXiTianGate(shop)
  buildEastLiuLiPavilion(shop)
  buildEastZhenDi(shop)
  buildEastJingQing(shop)
  buildEastFangShan(shop)
  buildEastBaoJi(shop)
  buildEastWuLong(shop)
  buildEastNorthShoreSchool(shop)
  buildEastQianHaiHospital(shop)
  buildEastNorthShoreFuel(shop)
  buildEastDongGuanFang(shop)
  buildEastLongTouJing(shop)
  buildEastQianHaiWest(shop)
}
