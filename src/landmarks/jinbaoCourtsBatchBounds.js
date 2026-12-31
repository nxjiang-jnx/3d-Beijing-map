import {rows} from './jinbaoCourtsBatchData.js'
export {mapping} from './jinbaoCourtsBatchData.js'

export const plans=rows.map(([index,,h,source,[dm],rgb,shape,fit,seasons,use])=>({
  index,h,source,rgb,shape,fit,seasons,use,
  ring:Array.from({length:dm.length/2},(_,i)=>[dm[i*2]/10,dm[i*2+1]/10])
}))
export const bounds=plans.map(({ring})=>ring.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))
export const cameras={
  jinbaoCourtsBatch:['金宝街北侧院落与楼群','东城区','金宝街片区',116.411759064,39.917692563,465,-9,59,7],
  jinbaoCourtsHip:['南排两座灰顶长楼','东城区','金宝街片区',116.41028538,39.916566781,112,-32,32,8],
  jinbaoCourtsEast:['东北侧小院屋面','东城区','金宝街片区',116.412905263,39.918097844,133,22,52,3],
  jinbaoCourtsNorth:['北部商业长楼','东城区','金宝街片区',116.41054269,39.918214925,108,-24,34,12]
}
