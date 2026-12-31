// 隆福寺文化中心、钱粮胡同与黄米胡同。
import {buildEastLongFuHall,eastLongFuHallTrees} from './eastLongFuHall.js'
import {buildEastLongFuNorth,eastLongFuNorthTrees} from './eastLongFuNorth.js'
import {buildEastLongFuSouth,eastLongFuSouthTrees} from './eastLongFuSouth.js'
import {buildEastLongFuWest,eastLongFuWestTrees} from './eastLongFuWest.js'
import {buildEastLongFuYard,eastLongFuYardTrees} from './eastLongFuYard.js'
import {buildEastHuangMiSouth,eastHuangMiSouthTrees} from './eastHuangMiSouth.js'
import {buildEastHuangMiNorth,eastHuangMiNorthTrees} from './eastHuangMiNorth.js'
import {buildEastDaFoWest,eastDaFoWestTrees} from './eastDaFoWest.js'
import {buildEastQianLiangWest,eastQianLiangWestTrees} from './eastQianLiangWest.js'
import {buildEastCuiFu,eastCuiFuTrees} from './eastCuiFu.js'
import {buildEastQianLiangSouth,eastQianLiangSouthTrees} from './eastQianLiangSouth.js'
import {buildEastLianFeng,eastLianFengTrees} from './eastLianFeng.js'
import {buildEastJiaoZi,eastJiaoZiTrees} from './eastJiaoZi.js'
import {buildEastQianLiangNorth,eastQianLiangNorthTrees} from './eastQianLiangNorth.js'
import {buildEastYuQunEast,eastYuQunEastTrees} from './eastYuQunEast.js'
import {buildEastYuQunWest,eastYuQunWestTrees} from './eastYuQunWest.js'
import {buildEastShiJin,eastShiJinTrees} from './eastShiJin.js'
export const eastLongFuTrees=[
  ...eastLongFuHallTrees,
  ...eastLongFuNorthTrees,
  ...eastLongFuSouthTrees,
  ...eastLongFuWestTrees,
  ...eastLongFuYardTrees,
  ...eastHuangMiSouthTrees,
  ...eastHuangMiNorthTrees,
  ...eastDaFoWestTrees,
  ...eastQianLiangWestTrees,
  ...eastCuiFuTrees,
  ...eastQianLiangSouthTrees,
  ...eastLianFengTrees,
  ...eastJiaoZiTrees,
  ...eastQianLiangNorthTrees,
  ...eastYuQunEastTrees,
  ...eastYuQunWestTrees,
  ...eastShiJinTrees,
]
export function buildEastLongFu(shop){
  buildEastLongFuHall(shop)
  buildEastLongFuNorth(shop)
  buildEastLongFuSouth(shop)
  buildEastLongFuWest(shop)
  buildEastLongFuYard(shop)
  buildEastHuangMiSouth(shop)
  buildEastHuangMiNorth(shop)
  buildEastDaFoWest(shop)
  buildEastQianLiangWest(shop)
  buildEastCuiFu(shop)
  buildEastQianLiangSouth(shop)
  buildEastLianFeng(shop)
  buildEastJiaoZi(shop)
  buildEastQianLiangNorth(shop)
  buildEastYuQunEast(shop)
  buildEastYuQunWest(shop)
  buildEastShiJin(shop)
}
