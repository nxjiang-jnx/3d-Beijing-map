import * as part0 from './dongsiIndividual0.js'
import * as part1 from './dongsiIndividual1.js'
import * as part2 from './dongsiIndividual2.js'
import * as part3 from './dongsiIndividual3.js'
import * as part4 from './dongsiIndividual4.js'
import * as part5 from './dongsiIndividual5.js'
import * as part6 from './dongsiIndividual6.js'
import * as part7 from './dongsiIndividual7.js'
import * as part8 from './dongsiIndividual8.js'
import * as part9 from './dongsiIndividual9.js'
import * as part10 from './dongsiIndividual10.js'
import * as part11 from './dongsiIndividual11.js'
import * as part12 from './dongsiIndividual12.js'
import * as part13 from './dongsiIndividual13.js'
import * as part14 from './dongsiIndividual14.js'
import * as part15 from './dongsiIndividual15.js'
import * as part16 from './dongsiIndividual16.js'
import * as part17 from './dongsiIndividual17.js'
import * as part18 from './dongsiIndividual18.js'
import * as part19 from './dongsiIndividual19.js'
import * as part20 from './dongsiIndividual20.js'
import * as part21 from './dongsiIndividual21.js'
import * as part22 from './dongsiIndividual22.js'
import * as part23 from './dongsiIndividual23.js'
import * as part24 from './dongsiIndividual24.js'
import * as part25 from './dongsiIndividual25.js'
import * as part26 from './dongsiIndividual26.js'
import * as part27 from './dongsiIndividual27.js'
import * as part28 from './dongsiIndividual28.js'
import * as part29 from './dongsiIndividual29.js'
import * as part30 from './dongsiIndividual30.js'
import * as part31 from './dongsiIndividual31.js'
import * as part32 from './dongsiIndividual32.js'
import * as part33 from './dongsiIndividual33.js'
import * as part34 from './dongsiIndividual34.js'
import * as part35 from './dongsiIndividual35.js'
import * as part36 from './dongsiIndividual36.js'
import * as part37 from './dongsiIndividual37.js'
import * as part38 from './dongsiIndividual38.js'
import * as part39 from './dongsiIndividual39.js'
import * as part40 from './dongsiIndividual40.js'
import * as part41 from './dongsiIndividual41.js'
import {drawDongsiPair} from './dongsiBespokePair.js'
import {faces} from './dongsiCourtsBatchData.js'
export {views,modeled} from './dongsiCourtsBatchData.js'

// Exact gardens7 rings; workshop with zero rotation and north = -z.
function ring(raw){
  const p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  return p
}
export const bounds=faces.map(row=>ring(row[8]).map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))
const drawings=new Map([[323,drawDongsiPair],[324,drawDongsiPair]])
for(const group of [
  part0,part1,part2,part3,part4,part5,part6,
  part7,part8,part9,part10,part11,part12,part13,
  part14,part15,part16,part17,part18,part19,part20,
  part21,part22,part23,part24,part25,part26,part27,
  part28,part29,part30,part31,part32,part33,part34,
  part35,part36,part37,part38,part39,part40,part41,
]){
  for(const id of group.ids){
    if(drawings.has(id))throw Error('Duplicate Dongsi drawing '+id)
    drawings.set(id,group.replace)
  }
}
export async function build(ctx){
  const {workshop}=await import('./palaceSurface.js')
  const [ox,oz]=ctx.xy(116.3908,39.914)
  const shop=await workshop(ctx,ox,oz,1,0)
  for(const row of faces){
    const draw=drawings.get(row[0])
    if(!draw?.(shop,row))throw Error('Missing Dongsi drawing '+row[0])
  }
  await shop.finish()
}
