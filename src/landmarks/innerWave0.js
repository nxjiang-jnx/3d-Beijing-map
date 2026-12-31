import * as group0 from './mallSite0.js'
import * as group1 from './mallSite1.js'
import * as group2 from './mallSite2.js'
import * as group3 from './mallSite3.js'
import * as group4 from './mallSite4.js'
import * as group5 from './mallSite5.js'
import * as group6 from './mallSite6.js'
import * as group7 from './mallSite7.js'
import {lots} from './innerWave0Data.js'
export {views,modeled} from './innerWave0Data.js'

// Register decimetres -> workshop east/north. No yard or street masks.
const rings=lots.map(row=>{
  const raw=row[8],p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  return p
})
export const bounds=rings.map(p=>p.map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))

const drawings=new Map()
for(const group of [group0,group1,group2,group3,group4,group5,group6,group7]){
  for(const id of group.ids){
    if(drawings.has(id))throw Error('Duplicate mall building '+id)
    drawings.set(id,group.replace)
  }
}
export function drawMall(shop){
  for(const row of lots){
    if(!drawings.get(row[0])?.(shop,row))throw Error('Missing mall building '+row[0])
  }
}

export async function build(ctx){
  const {workshop}=await import('./palaceSurface.js')
  const [ox,oz]=ctx.xy(116.3908,39.914)
  const shop=await workshop(ctx,ox,oz,1,0)
  drawMall(shop)
  await shop.finish()
}
