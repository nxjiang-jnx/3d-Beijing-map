import {workshop} from './palaceSurface.js'
import {southIsland,islandTrees} from './westLakeIsland.js'
import {changAnGate,changAnTrees} from './westLakeGate.js'
import {eastCourts,eastTrees} from './westLakeCourts.js'
import {southLanes,laneTrees} from './westLakeLane.js'

export async function buildWestLakeSouth(ctx){
  const [ox,oz]=ctx.xy(116.390987,39.91238)
  const c=Math.cos(.0415),s=Math.sin(.0415)
  const shop=await workshop(ctx,ox,oz,c,s)
  southIsland(shop)
  changAnGate(shop)
  eastCourts(shop)
  const plazaTrees=southLanes(shop)
  ctx.trees?.([...islandTrees,...changAnTrees,...eastTrees,...laneTrees,...plazaTrees]
    .map(([x,n,h,r])=>[ox+c*x-s*n,.118,oz-s*x-c*n,h,r]))
  await shop.finish()
}
