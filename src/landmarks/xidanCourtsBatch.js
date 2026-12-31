import * as n0 from './northInfill0.js'
import * as n1 from './northInfill1.js'
import * as n2 from './northInfill2.js'
import * as n3 from './northInfill3.js'
import * as n4 from './northInfill4.js'
import * as n5 from './northInfill5.js'
import * as n6 from './northInfill6.js'
import * as n7 from './northInfill7.js'
import * as n8 from './northInfill8.js'
import * as n9 from './northInfill9.js'
import * as n10 from './northInfill10.js'
import * as n11 from './northInfill11.js'
import * as set5 from './individualSet5.js'
import * as set6 from './individualSet6.js'
import * as set7 from './individualSet7.js'
import * as set8 from './individualSet8.js'
import * as set9 from './individualSet9.js'
import * as set10 from './individualSet10.js'
import * as set11 from './individualSet11.js'
import * as set12 from './individualSet12.js'
import * as set13 from './individualSet13.js'
import * as set14 from './individualSet14.js'
import * as set15 from './individualSet15.js'
import * as set16 from './individualSet16.js'
import * as set17 from './individualSet17.js'
import * as set18 from './individualSet18.js'
import * as set19 from './individualSet19.js'
import * as set20 from './individualSet20.js'
import * as set21 from './individualSet21.js'
import * as set22 from './individualSet22.js'
import * as set23 from './individualSet23.js'
import * as set24 from './individualSet24.js'
import * as individual from './northXidanIndividual.js'
import {apmShop} from './apmSurface.js'
import {lots} from './xidanCourtsBatchData.js'
export {views,modeled} from './xidanCourtsBatchLinks.js'

// No ownership rectangles: keep the lanes, trees and unmodelled neighbours.
// Radius in metres for main.js's per-footprint visibility spheres.
export const radius=25
const rings=lots.map(row=>{
  const dm=row[7],points=[]
  for(let i=0;i<dm.length;i+=2)points.push([dm[i]/10,dm[i+1]/10])
  return points
})
import * as final0 from './northFinal0.js'
import * as final1 from './northFinal1.js'
import * as final2 from './northFinal2.js'
const infill=[final0,final1,final2,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,n10,n11]
export const bounds=rings.map(r=>r.map(([x,z])=>[116.3908+x/85500,39.914-z/111034])).concat(infill.flatMap(group=>group.bounds))
const drawings=new Map()
for(const group of [individual,set5,set6,set7,set8,set9,set10,set11,set12,set13,set14,set15,set16,set17,set18,set19,set20,set21,set22,set23,set24]){
  for(const id of group.ids){
    if(drawings.has(id))throw Error('Duplicate courtyard model '+id)
    drawings.set(id,group.replace)
  }
}
export function build(ctx){
  const shop=apmShop(ctx,(x,z,h)=>[x,h,z])
  for(const row of lots){
    const id=row[0]
    if(!drawings.get(id)?.(shop,row))throw Error('Missing courtyard model '+id)
  }
  for(const group of infill)group.draw(shop)
  shop.finish()
}
