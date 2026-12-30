import {workshop} from './palaceSurface.js'
import {wards} from './westLakeWard.js'
import {northCorridor} from './westLakeCorridor.js'
import {islandSlopes} from './westLakeCliffs.js'
import {temple} from './westLakeTemple.js'

export async function buildWestLakeNorth(ctx){
  const [ox,oz]=ctx.xy(116.390987,39.91238)
  const c=Math.cos(.0415),s=Math.sin(.0415)
  const shop=await workshop(ctx,ox,oz,c,s)
  wards(shop)
  temple(shop)
  islandSlopes(shop)
  northCorridor(shop)
  await shop.finish()
}
