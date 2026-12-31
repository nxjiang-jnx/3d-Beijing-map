import * as partyWall from './mallPartyWall.js'
import * as survey0 from './mallSurvey0.js'
import * as survey1 from './mallSurvey1.js'
import * as survey2 from './mallSurvey2.js'
import * as survey3 from './mallSurvey3.js'
import * as survey4 from './mallSurvey4.js'
import * as survey5 from './mallSurvey5.js'
import * as extra0 from './mallRemaining0.js'
import * as extra1 from './mallRemaining1.js'
import * as extra2 from './mallRemaining2.js'
import * as extra3 from './mallRemaining3.js'
import * as extra4 from './mallRemaining4.js'
import * as extra5 from './mallRemaining5.js'
import * as extra6 from './mallRemaining6.js'
import * as extra7 from './mallRemaining7.js'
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
// Source 306: keep a conservative narrow mass between the two mapped roads.
// The eastern edge clears way 217107637 by at least 3.95 m from its axis.
// 72% vegetation: roof, wall finish and even building identity remain provisional.
const strip=[[-1762.46,-427.11],[-1763.29,-460.9],[-1761.13,-460.96],[-1760.34,-427.17]]
function hengertiao(shop){
  shop.wall('plain',strip,0,.39,0x78746a,'building')
  shop.wall('plain',strip,.39,3.82,0x9b978a,'building')
  const [a,b,c,d]=strip.map(([x,n],i)=>[x,n,i<2?4.6:4.21])
  shop.quad('plain',[a,b,c,d],0x656861,'roof')
  shop.quad('plain',[[...strip[0],4.21],[...strip[1],4.21],b,a],0x87857a,'wall')
  for(const [u,v] of [[a,d],[b,c]])shop.quad('plain',[[u[0],u[1],4.21],u,v,[(u[0]+v[0])/2,(u[1]+v[1])/2,4.21]],0x928e81,'wall')
}
const additional=[partyWall,extra0,extra1,extra2,extra3,extra4,extra5,extra6,extra7,survey0,survey1,survey2,survey3,survey4,survey5]
export const bounds=[...rings,strip].map(p=>p.map(([x,n])=>[116.3908+x/85500,39.914+n/111034])).concat(additional.flatMap(group=>group.bounds))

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
  hengertiao(shop)
  for(const group of additional)group.draw(shop)
  await shop.finish()
}
