import {workshop} from './palaceSurface.js'
import {house} from './westJingshanStreet.js'
import {folded} from './westStageRooms.js'
import {houseRows,folds,buildings,green} from './westXinhuaSurvey.js'
import {xinhuaBuildings} from './westXinhuaBlocks.js'
import {xinhuaNorth} from './westXinhuaNorth.js'
import {streets} from './westXinhuaStreet.js'

export async function buildWestXinhua(ctx){
  const [ox,oz]=ctx.xy(116.390987,39.91238)
  const shop=await workshop(ctx,ox,oz,Math.cos(.0415),Math.sin(.0415))
  for(const row of houseRows)house(shop,row)
  for(const row of folds)folded(shop,row)
  for(const [id,p]of green)if(![388,1146,1147,834,836,899,900,901].includes(id))
    shop.horizontal('grass',p,.144,0xa5b68f,'green')
  xinhuaBuildings(shop,buildings.filter(q=>!q[0]))
  xinhuaNorth(shop,buildings.filter(q=>q[0]))
  streets(shop)
  await shop.finish()
}
