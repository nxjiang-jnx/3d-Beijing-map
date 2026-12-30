import {workshop} from './palaceSurface.js'
import {lake,shoreTrees} from './westCoreLake.js'
import {northSide,northSideTrees} from './westCoreNorth.js'
import {southSide,southTrees} from './westCoreSouth.js'
import {southGarden,gardenTrees} from './westCoreYingtai.js'
import {librarySide,libraryTrees} from './westCoreLibrary.js'
import {beihai,parkTrees} from './westCorePark.js'
import {wenjin,wenjinTrees} from './westCoreWenjin.js'

// One independent stream for the west-side districts. Preserve the
// palace frame so adjoining ridges and roads share a common origin.
export async function buildWestCore(ctx){
  const [ox,oz]=ctx.xy(116.390987,39.91238)
  const c=Math.cos(.0415),s=Math.sin(.0415)
  const g=await workshop(ctx,ox,oz,c,s)
  lake(g)
  northSide(g)
  southSide(g)
  southGarden(g)
  librarySide(g)
  beihai(g)
  wenjin(g)
  ctx.trees?.([...shoreTrees,...northSideTrees,...southTrees,...gardenTrees,...libraryTrees,...parkTrees,...wenjinTrees]
    .map(([x,n,h,r,z=0])=>[ox+c*x-s*n,z+.118,oz-s*x-c*n,h,r]))
  await g.finish()
}
