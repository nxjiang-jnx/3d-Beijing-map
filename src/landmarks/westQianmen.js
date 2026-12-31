import {workshop} from './palaceSurface.js'
import {frame} from './palaceCining.js'
import {dwelling,folded} from './westStageRooms.js'
import {ranges} from './westCongressRooms.js'
import * as data from './westQianmenSurvey.js'
import {westAvenue} from './westQianmenWest.js'
import {eastAvenue} from './westQianmenEast.js'

function lanes(shop,rows,wings,blocks,gardens){
  for(const row of rows)dwelling(shop,row)
  for(const row of wings)folded(shop,row)
  for(const row of blocks){
    const [id,x,n,w,d,a,h]=row
    const tile=[843,941,857,897,773,737,497,721,819,790,803,531,939].includes(id)
    const tint=tile?0xc6baab:id%3?0xc9c3b6:0xb7b5af
    ranges(shop,[row],tint,tile?0x5f6264:0xa09a8f,tile?Math.min(d*.217,h*.26):0)
    if(!tile&&w>21&&d>10&&h>9){
      const f=frame(shop,x,n,a)
      f.block('plain',.171*w,.106*d,h-.404,.248*w,.316*d,1.413,0xaaa498,'roof')
      for(let j=-2;j<=2;j++)f.block('plain',w*(.171+j*.046),.1*d,h+1.009,.114,.291*d,.122,0x6e7371,'roof')
    }
  }
  for(const [,p]of gardens){
    shop.horizontal('grass',p,.157,0xb2ca99,'green')
    shop.wall('base',p,.115,.043,0xaba094,'ground')
  }
}
export async function buildWestQianmen(ctx){
  const [ox,oz]=ctx.xy(116.390987,39.91238)
  const c=Math.cos(.0415),s=Math.sin(.0415)
  const shop=await workshop(ctx,ox,oz,c,s)
  lanes(shop,data.westLanes,data.westFolds,data.westBlocks,data.westGardens)
  lanes(shop,data.eastLanes,data.eastFolds,data.eastBlocks,data.eastGardens)
  westAvenue(shop,data.westDetails)
  eastAvenue(shop,data.eastDetails)
  await shop.finish()
}
