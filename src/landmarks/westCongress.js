import {workshop} from './palaceSurface.js'
import {westSide} from './westCongressBlocks.js'
import {eastSide} from './westCongressEast.js'

export async function buildWestCongress(ctx){
  const [ox,oz]=ctx.xy(116.390987,39.91238)
  const c=Math.cos(.0415),s=Math.sin(.0415)
  const shop=await workshop(ctx,ox,oz,c,s)
  westSide(shop)
  eastSide(shop)
  await shop.finish()
}
