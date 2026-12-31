import {workshop} from './palaceSurface.js'
import {avenueWest} from './westXinhuaMinzu.js'

// One group only: bankSurvey. avenueWest also handles the paving at #39.
export async function buildWestFiveNext(ctx){
  const [ox,oz]=ctx.xy(116.390987,39.91238)
  const shop=await workshop(ctx,ox,oz,Math.cos(.0415),Math.sin(.0415))
  avenueWest(shop)
  await shop.finish()
}
