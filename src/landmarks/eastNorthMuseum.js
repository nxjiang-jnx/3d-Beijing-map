// 五四大街、智珠寺、北河沿与中国美术馆。
import {buildEastZhiZhu,eastZhiZhuTrees} from './eastZhiZhu.js'
import {buildEastSongZhu,eastSongZhuTrees} from './eastSongZhu.js'
import {buildEastBeiDaNorth,eastBeiDaNorthTrees} from './eastBeiDaNorth.js'
import {buildEastRedBuilding,eastRedBuildingTrees} from './eastRedBuilding.js'
import {buildEastJingShanLane,eastJingShanLaneTrees} from './eastJingShanLane.js'
import {buildEastMuseumSchool,eastMuseumSchoolTrees} from './eastMuseumSchool.js'
import {buildEastTheatre77,eastTheatre77Trees} from './eastTheatre77.js'
import {buildEastFineArtLane,eastFineArtLaneTrees} from './eastFineArtLane.js'
import {buildEastMeiYuan,eastMeiYuanTrees} from './eastMeiYuan.js'
import {buildEastArtMuseum,eastArtMuseumTrees} from './eastArtMuseum.js'
export const eastNorthMuseumTrees=[
  ...eastZhiZhuTrees,
  ...eastSongZhuTrees,
  ...eastBeiDaNorthTrees,
  ...eastRedBuildingTrees,
  ...eastJingShanLaneTrees,
  ...eastMuseumSchoolTrees,
  ...eastTheatre77Trees,
  ...eastFineArtLaneTrees,
  ...eastMeiYuanTrees,
  ...eastArtMuseumTrees,
]
export function buildEastNorthMuseum(shop){
  buildEastZhiZhu(shop)
  buildEastSongZhu(shop)
  buildEastBeiDaNorth(shop)
  buildEastRedBuilding(shop)
  buildEastJingShanLane(shop)
  buildEastMuseumSchool(shop)
  buildEastTheatre77(shop)
  buildEastFineArtLane(shop)
  buildEastMeiYuan(shop)
  buildEastArtMuseum(shop)
}
