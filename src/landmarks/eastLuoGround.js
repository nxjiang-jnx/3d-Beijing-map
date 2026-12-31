import {frame} from './palaceCining.js'
const G='ground',W='wall'

// Temporary ground covers appear in both the winter and summer imagery.
// Their limits follow the two dated images. Folds and panel widths are
// illustrative, and the open gates leave the recorded paths unobstructed.
export function coveredPlot(shop,x,n,w,d,a){
  const f=frame(shop,x,n,a),rows=Math.ceil(d/5.148),b=d*.5
  f.block('plain',0,0,.076,w,d,.012,0x938b79,G)
  for(let j=0;j<rows;j++){
    const v=(j+.5)*d/rows-b,h=d/rows
    const cut=j===0||j===rows-1?.633:.173
    f.block('plain',0,v,.091,w-2*cut,h-.144,.037,j%2?0x72978a:0x66897d,G)
    f.block('plain',0,v-.411*h,.131,w-2*cut,.117,.017,0x8fa692,G)
    f.block('plain',-w*.261,v,.132,.111,h-.184,.019,0x557269,G)
  }
}

export function siteFence(shop,x,n,u,v,h=2.247){
  const w=Math.hypot(u-x,v-n),f=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
  f.block('plain',0,0,.064,w,.165,h,0xbab9b1,W)
  f.block('plain',0,0,h+.049,w,.24,.132,0x707473,W)
  f.block('plain',0,0,.076,w,.244,.272,0x747a78,W)
  const count=Math.ceil(w/3.126)
  for(let j=0;j<=count;j++)f.block('plain',w*(j/count-.5),0,.166,.101,.252,h-.077,0x969b98,W)
}
