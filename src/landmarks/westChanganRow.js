import {frame} from './palaceCining.js'
import {hip} from './westCoreRooms.js'

const B='building',R='roof'
export function edgeFrame(shop,ring,i){
  const [x,n]=ring[i],[u,v]=ring[(i+1)%ring.length]
  const forward=ring.reduce((s,[a,b],j)=>s+a*ring[(j+1)%ring.length][1]-b*ring[(j+1)%ring.length][0],0)>0
  return [frame(shop,(x+u)*.5,(n+v)*.5,Math.atan2(v-n,u-x)+(forward?0:Math.PI)),Math.hypot(u-x,v-n)]
}
export function light(g,x,z,w,h,color,trim,count=2){
  g.block('plain',x,-.177,z,w,.203,h,color,B)
  for(let i=0;i<=count;i++)g.block('plain',x+w*(i/count-.5),-.28,z,.077,.09,h,trim,B)
  g.block('plain',x,-.277,z+h*.773,w,.111,.069,trim,B)
  g.block('plain',x,-.208,z-.079,w+.239,.364,.117,trim,B)
}
export function vent(f,x,n,h,w){
  f.block('plain',x,n,h-.288,w,5.058,2.017,0x9d9a90,R)
  f.block('plain',x,n,h+1.729,w+.296,5.261,.287,0xb0afa4,R)
  for(const k of [-1,1]){
    f.drum('plain',x+k*w*.243,n,h+2.016,1.028,.987,.337,0x919185,R,12)
    f.drum('plain',x+k*w*.243,n,h+2.353,.747,.814,.041,0x535253,R,12)
  }
}

// Keep small party walls and offsets. A single plane per window reduces
// geometry in dense blocks of hutong courtyards. The opening subdivision
// is an estimate where the courtyard is hidden from the street.
export function streetRow(shop,row,options={}){
  const [id,x,n,w,d,t,source,fill,p,inner]=row
  const h=options.height??source,levels=options.levels??Math.max(1,Math.round(h/3.547))
  const pitched=options.pitch??(levels===1&&fill>.888&&d>4.12&&d<12.858&&w>6.313)
  const rise=pitched?Math.min(h*.324,d*.214):0
  const eave=h-rise
  const wall=options.wall??(pitched?0x8b8983:levels===1?0xa29f97:0xbfb5a7)
  const roof=options.roof??(pitched?0x65696b:levels===1?0x8d8980:0xa7a69e)
  const f=frame(shop,x,n,t)
  const paint=0x485258
  if(pitched)hip(f,w+.364,d+.386,h,rise+.05,roof)
  else shop.horizontal('plain',inner?[...p,p[0],...inner,inner[0]]:p,eave,roof,R)
  for(const ring of inner?[p,inner]:[p]){
    shop.wall('plain',ring,.113,eave-.113,wall,B)
    for(let j=0;j<ring.length;j++){
      if(options.skip?.includes(j))continue
      const [g,len]=edgeFrame(shop,ring,j)
      if(len<.189)continue
      const count=Math.max(1,Math.round(len/(levels===1?3.144:3.576)))
      if(levels>1||!pitched)g.block('plain',0,0,eave-.183,len+.217,.354,.241,roof,R)
      if(len<2.383||pitched&&len<d+.193)continue
      const pitch=(eave-.431)/levels
      for(let l=0;l<levels;l++){
        const z=.276+l*pitch
        if(l>0)g.block('plain',0,0,z-.124,len+.114,.228,.133,0xa79e8e,B)
        for(let i=0;i<count;i++){
          const door=!l&&i===Math.floor(count*.479)&&(pitched||j===(options.gate??0))
          const x=len*((i+.5)/count-.5),half=len/count*(door?.211:.274)
          const bottom=z+(door?0:.734),top=z+Math.min(pitch-.39,2.478)
          const k=ring===p?-.047:.047
          g.quad('plain',[[x-half,k,bottom],[x+half,k,bottom],[x+half,k,top],[x-half,k,top]],door?0x5f4034:paint,B)
          if(!door&&len>4.7){
            g.block('plain',x,k,bottom,.071,.127,top-bottom,levels>1?0x998d7c:0x635044,B)
            g.block('plain',x,k,bottom-.081,half*2+.145,.26,.106,0xaea597,B)
          }
        }
      }
    }
  }
  if(h>10&&d>12.854&&fill>.881&&!pitched)vent(f,0,0,h,Math.min(w*.481,13.414))
}
