// 地安门东大街、织染局胡同和东黄城根北街。
import {buildEastLuoGate,eastLuoGateTrees} from './eastLuoGate.js'
import {buildEastDiAnAvenue,eastDiAnAvenueTrees} from './eastDiAnAvenue.js'
import {buildEastFireLane,eastFireLaneTrees} from './eastFireLane.js'
import {buildEastBeiHeYard,eastBeiHeYardTrees} from './eastBeiHeYard.js'
import {buildEastDyeOffice,eastDyeOfficeTrees} from './eastDyeOffice.js'
import {buildEastShuiBo,eastShuiBoTrees} from './eastShuiBo.js'
import {buildEastDyeLane,eastDyeLaneTrees} from './eastDyeLane.js'
import {buildEastDrumCourt,eastDrumCourtTrees} from './eastDrumCourt.js'
import {buildEastDrumSouth,eastDrumSouthTrees} from './eastDrumSouth.js'
import {buildEastBeiHeBlock,eastBeiHeBlockTrees} from './eastBeiHeBlock.js'
import {buildEastHuangChengNorth,eastHuangChengNorthTrees} from './eastHuangChengNorth.js'
import {buildEastFineArtNorth,eastFineArtNorthTrees} from './eastFineArtNorth.js'
import {buildEastDaQuDeng,eastDaQuDengTrees} from './eastDaQuDeng.js'
import {buildEastXiaoQuDeng,eastXiaoQuDengTrees} from './eastXiaoQuDeng.js'
export const eastNanLuoEastTrees=[
  ...eastLuoGateTrees,
  ...eastDiAnAvenueTrees,
  ...eastFireLaneTrees,
  ...eastBeiHeYardTrees,
  ...eastDyeOfficeTrees,
  ...eastShuiBoTrees,
  ...eastDyeLaneTrees,
  ...eastDrumCourtTrees,
  ...eastDrumSouthTrees,
  ...eastBeiHeBlockTrees,
  ...eastHuangChengNorthTrees,
  ...eastFineArtNorthTrees,
  ...eastDaQuDengTrees,
  ...eastXiaoQuDengTrees,
]
export function buildEastNanLuoEast(shop){
  buildEastLuoGate(shop)
  buildEastDiAnAvenue(shop)
  buildEastFireLane(shop)
  buildEastBeiHeYard(shop)
  buildEastDyeOffice(shop)
  buildEastShuiBo(shop)
  buildEastDyeLane(shop)
  buildEastDrumCourt(shop)
  buildEastDrumSouth(shop)
  buildEastBeiHeBlock(shop)
  buildEastHuangChengNorth(shop)
  buildEastFineArtNorth(shop)
  buildEastDaQuDeng(shop)
  buildEastXiaoQuDeng(shop)
}
