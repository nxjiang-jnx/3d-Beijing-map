import {workshop} from './palaceSurface.js'
import {house} from './westJingshanStreet.js'
import {folded} from './westStageRooms.js'
import {block} from './westCoreRooms.js'
import {houses,folds,talls,detail,shadow} from './westHepingmenSurvey.js'
import {hepingmenBlocks} from './westHepingmenBlocks.js'
import {zhengyici} from './westZhengyici.js'

// East of Hepingmen. Adjacent surveys sometimes overlap slightly at
// eaves. Four returns (199, 228, 1307 and 1448) meet their neighbours
// on the common outline. Keep road edges, playing courts and tile seams.
const profiles={
  1603:[5,3,0xb8b2a8,0x64656a,1.299],
  1586:[7,3,0xc4bdb1,0x7e7b75,.877],
  1679:[9,2,0xbcb8ae,0x626566,1.323],
  444:[5,3,0xa8a69d,0x5a6261,1.194],
  679:[9,3,0xc8bcaa,0x68686a,1.123],
  1607:[4,3,0xc1bbb1,0xafa89c,0]
}
export async function buildWestHepingmen(ctx){
  const [ox,oz]=ctx.xy(116.390987,39.91238)
  const shop=await workshop(ctx,ox,oz,Math.cos(.0415),Math.sin(.0415))
  for(const row of houses)if(row[0]!==236)house(shop,row)
  for(const row of folds)folded(shop,row)
  for(const [i,x,n,w,d,t,h] of talls){
    const [a,b,body,cap,slope]=profiles[i]
    block(shop,x,n,w,d,t,h,2,body,cap,[a,b,a,b],[0,Math.floor((a-1)/2)],slope)
  }
  for(const [i,p]of shadow){
    if([1384,1425,360,361,234,210,265,1430,1452].includes(i))continue
    shop.horizontal('grass',p,.158,0xa0b382,'green')
  }
  hepingmenBlocks(shop,detail)
  zhengyici(shop)
  await shop.finish()
}
