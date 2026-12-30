import {buildEastZhiDe,eastZhiDeTrees} from './eastZhiDe.js'
import {buildEastDongAn,eastDongAnTrees} from './eastDongAn.js'
import {buildEastNanHua,eastNanHuaTrees} from './eastNanHua.js'
import {buildEastNanBei,eastNanBeiTrees} from './eastNanBei.js'
import {buildEastNanYuan,eastNanYuanTrees} from './eastNanYuan.js'
import {buildEastZhiNan,eastZhiNanTrees} from './eastZhiNan.js'
import {buildEastNanHe,eastNanHeTrees} from './eastNanHe.js'
import {buildEastPuDu,eastPuDuTrees} from './eastPuDu.js'

// East of Donghuamen. Kept separate from the northern blocks so the
// Jiangan and Qihe meshes are not rebuilt when entering this area.
export const eastDongHuaTrees=[
  ...eastZhiDeTrees,
  ...eastDongAnTrees,
  ...eastNanHuaTrees,
  ...eastNanBeiTrees,
  ...eastNanYuanTrees,
  ...eastZhiNanTrees,
  ...eastNanHeTrees,
  ...eastPuDuTrees,
]
export function buildEastDongHua(shop){
  buildEastZhiDe(shop)
  buildEastDongAn(shop)
  buildEastNanHua(shop)
  buildEastNanBei(shop)
  buildEastNanYuan(shop)
  buildEastZhiNan(shop)
  buildEastNanHe(shop)
  buildEastPuDu(shop)
}
