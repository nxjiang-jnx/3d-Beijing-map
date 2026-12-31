import * as n0 from './jbNeighbor0.js'
import * as n1 from './jbNeighbor1.js'
import * as n2 from './jbNeighbor2.js'
import * as n3 from './jbNeighbor3.js'
import * as set0 from './individualSet0.js'
import * as set1 from './individualSet1.js'
import * as set2 from './individualSet2.js'
import * as set3 from './individualSet3.js'
import * as set4 from './individualSet4.js'
import * as individual from './jinbaoIndividual.js'
import {apmShop} from './apmSurface.js'
import {plans} from './jinbaoCourtsBatchBounds.js'
import {bounds as coreBounds} from './jinbaoCourtsBatchBounds.js'
import * as courts from './jbThreeCourts.js'
const neighbors=[n0,n1,n2,n3,courts]
export const bounds=coreBounds.concat(neighbors.flatMap(n=>n.bounds))
export {cameras,mapping} from './jinbaoCourtsBatchBounds.js'

// 2025 June/December ortho 1_1_-1: interior colour samples only, not
// elevation evidence. No roof_fit.ridge passed both seasons. 1052/1057
// have matched grey hipped tags. Other roof forms, pitch, finishes, floor
// counts, glazing and entrances are provisional. No exterior review claims.
const drawings=new Map()
for(const group of [individual,set0,set1,set2,set3,set4]){
  for(const id of group.ids){
    if(drawings.has(id))throw Error('Duplicate courtyard model '+id)
    drawings.set(id,group.replace)
  }
}
export function build(ctx){
  const shop=apmShop(ctx,(x,z,h)=>[x,h,z])
  for(const row of plans){
    const id=row.index
    if(!drawings.get(id)?.(shop,row))throw Error('Missing courtyard model '+id)
  }
  for(const group of neighbors)group.draw(shop)
  shop.finish()
}
