import {workshop} from './palaceSurface.js'
import {plaza} from './westStagePlaza.js'
import {hutong} from './westStageRooms.js'
import {districtBlocks} from './westStageBlocks.js'

export async function buildWestStage(ctx){
  const [ox,oz]=ctx.xy(116.390987,39.91238)
  const c=Math.cos(.0415),s=Math.sin(.0415)
  const shop=await workshop(ctx,ox,oz,c,s)
  const trees=[...plaza(shop),...hutong(shop)]
  districtBlocks(shop)
  ctx.trees?.(trees.map(([x,n,h,r])=>[ox+c*x-s*n,.118,oz-s*x-c*n,h,r]))
  await shop.finish()
}
