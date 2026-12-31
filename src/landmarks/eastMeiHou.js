// 美术馆后街、美后肆时、魏家胡同与张自忠路。
import {buildEastMeiHouHall,eastMeiHouHallTrees} from './eastMeiHouHall.js'
import {buildEastHuaRenBlock,eastHuaRenBlockTrees} from './eastHuaRenBlock.js'
import {buildEastJianSheBlock,eastJianSheBlockTrees} from './eastJianSheBlock.js'
import {buildEastShanLaoWest,eastShanLaoWestTrees} from './eastShanLaoWest.js'
import {buildEastXiYangWei,eastXiYangWeiTrees} from './eastXiYangWei.js'
import {buildEastLiBoYing,eastLiBoYingTrees} from './eastLiBoYing.js'
import {buildEastShanLao,eastShanLaoTrees} from './eastShanLao.js'
import {buildEastDaFoNorth,eastDaFoNorthTrees} from './eastDaFoNorth.js'
import {buildEastShiJinNorth,eastShiJinNorthTrees} from './eastShiJinNorth.js'
import {buildEastNanJianZi,eastNanJianZiTrees} from './eastNanJianZi.js'
import {buildEastNanJiXiang,eastNanJiXiangTrees} from './eastNanJiXiang.js'
import {buildEastWeiJiaSouth,eastWeiJiaSouthTrees} from './eastWeiJiaSouth.js'
import {buildEastWeiJiaNorth,eastWeiJiaNorthTrees} from './eastWeiJiaNorth.js'
import {buildEastWangZhiMa,eastWangZhiMaTrees} from './eastWangZhiMa.js'
import {buildEastXieZuoWest,eastXieZuoWestTrees} from './eastXieZuoWest.js'
import {buildEastXieZuoEast,eastXieZuoEastTrees} from './eastXieZuoEast.js'
import {buildEastZhangZiZhong,eastZhangZiZhongTrees} from './eastZhangZiZhong.js'
import {buildEastWangZhiMaEast,eastWangZhiMaEastTrees} from './eastWangZhiMaEast.js'
import {buildEastNanYangGarden,eastNanYangGardenTrees} from './eastNanYangGarden.js'
export const eastMeiHouTrees=[
  ...eastMeiHouHallTrees,
  ...eastHuaRenBlockTrees,
  ...eastJianSheBlockTrees,
  ...eastShanLaoWestTrees,
  ...eastXiYangWeiTrees,
  ...eastLiBoYingTrees,
  ...eastShanLaoTrees,
  ...eastDaFoNorthTrees,
  ...eastShiJinNorthTrees,
  ...eastNanJianZiTrees,
  ...eastNanJiXiangTrees,
  ...eastWeiJiaSouthTrees,
  ...eastWeiJiaNorthTrees,
  ...eastWangZhiMaTrees,
  ...eastXieZuoWestTrees,
  ...eastXieZuoEastTrees,
  ...eastZhangZiZhongTrees,
  ...eastWangZhiMaEastTrees,
  ...eastNanYangGardenTrees,
]
export function buildEastMeiHou(shop){
  buildEastMeiHouHall(shop)
  buildEastHuaRenBlock(shop)
  buildEastJianSheBlock(shop)
  buildEastShanLaoWest(shop)
  buildEastXiYangWei(shop)
  buildEastLiBoYing(shop)
  buildEastShanLao(shop)
  buildEastDaFoNorth(shop)
  buildEastShiJinNorth(shop)
  buildEastNanJianZi(shop)
  buildEastNanJiXiang(shop)
  buildEastWeiJiaSouth(shop)
  buildEastWeiJiaNorth(shop)
  buildEastWangZhiMa(shop)
  buildEastXieZuoWest(shop)
  buildEastXieZuoEast(shop)
  buildEastZhangZiZhong(shop)
  buildEastWangZhiMaEast(shop)
  buildEastNanYangGarden(shop)
}
