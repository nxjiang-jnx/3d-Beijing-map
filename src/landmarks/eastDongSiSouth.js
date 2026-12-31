// 东四南大街及西侧街巷
import {buildEastDongSiMosque,eastDongSiMosqueTrees} from './eastDongSiMosque.js'
import {buildEastDongSiFire,eastDongSiFireTrees} from './eastDongSiFire.js'
import {buildEastDongSiBrick,eastDongSiBrickTrees} from './eastDongSiBrick.js'
import {buildEastDongSiMetro,eastDongSiMetroTrees} from './eastDongSiMetro.js'
import {buildEastDongSiGrid,eastDongSiGridTrees} from './eastDongSiGrid.js'
export const eastDongSiSouthTrees=[...eastDongSiMosqueTrees,...eastDongSiFireTrees,...eastDongSiBrickTrees,...eastDongSiMetroTrees,...eastDongSiGridTrees]
export function buildEastDongSiSouth(shop){
  buildEastDongSiMosque(shop)
  buildEastDongSiFire(shop)
  buildEastDongSiBrick(shop)
  buildEastDongSiMetro(shop)
  buildEastDongSiGrid(shop)
}
