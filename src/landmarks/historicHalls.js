import {workshop} from './palaceSurface.js'
import {imperialHall,palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'

// © OpenStreetMap contributors, ways 258088839 and 227782229.
// The straight edges contain intermediate nodes. Both are mapped at
// the eave, not at the column line. Local heights are photo estimates.
const geo=([x,z])=>[116.3908+x/855000,39.914-z/1110340]
export const archiveBounds=[[[5620,5934],[5626,6175],[6120,6163],[6114,5921]].map(geo)]
export const dachengBounds=[[[15203,-35153],[14732,-35143],[14739,-34830],[15210,-34840]].map(geo)]
const B='building',W='wall',marble=0xe3ded4,red=0x9a3625,gold=0xe2ac58
const pair=[-1,1]

function platform(shop,w,d,z,front,width,stairs,spacing=0){
  const {block,quad}=shop
  const rail=(x,n,u,v)=>balustrade(shop,[x,n,z],[u,v,z])
  function deck(n,width,depth){
    block('base',0,n,.068,width-.25,depth-.16,z-.19,0xbbb6a9,B,3.3)
    block('slab',0,n,z-.122,width,depth,.122,marble,B,1.4)
  }
  deck(0,w,d)
  deck(-d/2-front/2,width,front)
  const bottom=-d/2-front
  for(const k of pair){
    rail(k*w/2,d/2,k*w/2,-d/2)
    rail(k*w/2,-d/2,k*width/2,-d/2)
    rail(k*width/2,-d/2,k*width/2,bottom)
    rail(k*width/2,bottom,k*(stairs/2+spacing),bottom)
    if(spacing)rail(k*(stairs/6+spacing),bottom,k*stairs/6,bottom)
  }
  rail(-w/2,d/2,w/2,d/2)
  const count=Math.ceil((z-.11)/.16),run=.35*count
  for(const k of pair){
    for(let j=0;j<count;j++)
      block('base',k*(stairs/3+spacing),bottom-.35*(j+.5),.09,stairs/3,.356,(z-.09)*(1-j/count),marble,B,1.53)
    for(const x of [k*(stairs/2+spacing),k*(stairs/6+spacing)])
      balustrade(shop,[x,bottom-run,.1],[x,bottom,z])
  }
  const a=stairs/6
  if(spacing)for(const k of pair){
    balustrade(shop,[k*a,bottom-run,.1],[k*a,bottom,z])
    quad('base',[[k*a,bottom-run,.068],[k*a,bottom,.068],[k*a,bottom,z+.02],[k*a,bottom-run,.14]],marble,B)
  }
  if(spacing)shop.band('base',[-a,bottom-run,.068],[a,bottom-run,.068],.072,marble,B)
  quad('carving',[[-a,bottom-run,.14],[a,bottom-run,.14],[a,bottom,z+.02],[-a,bottom,z+.02]],marble,B)
}

// Huangshicheng. Five deeply recessed archivolts, including the widely
// separated outer pair visible in the architectural model.
// https://commons.wikimedia.org/wiki/File:皇史宬模型.JPG
// https://zh.wikipedia.org/wiki/皇史宬
export async function buildArchive(ctx){
  const angle=.02465
  const shop=await workshop(ctx,587,604.8,Math.cos(angle),Math.sin(angle))
  const {block,band,quad,face}=shop,z=1.62,depth=10.14
  platform(shop,52,25.1,z,7.15,25,11.1,1.65)
  block('plaster',0,.49,z,45.5,19.28,6.22,0xeab29e,W)
  let last=-22.75
  for(const x of [-17.85,-5.49,0,5.49,17.85]){
    const r=x===0?1.53:1.34,l=x-r,h=z+2.9
    block('plaster',(l+last)/2,-9.635,z,l-last,1.01,6.22,0xebb5a4,W)
    block('plain',x,-9.16,z,2*r,.05,4.48,0x251b18,W)
    band('door',[l,-9.21,z],[x+r,-9.21,z],2.98,0x795f4b,B,2)
    for(const s of pair){
      block('base',x+s*(r+.14),-depth-.064,z,.28,.18,h-z,marble,B)
      block('plain',x+s*(r-.025),-9.64,z,.05,1.01,h-z,0x6a3d2d,W)
    }
    function arc(i,radius,off){
      const t=Math.PI*i/18
      return [x-Math.cos(t)*radius,-depth-off,h+Math.sin(t)*radius]
    }
    for(let i=0;i<18;i++){
      const a=arc(i,r,0),b=arc(i+1,r,0)
      quad('plain',[a,b,[b[0],-depth,z+6.22],[a[0],-depth,z+6.22]],red,W)
      quad('base',[arc(i,r,.15),arc(i+1,r,.15),arc(i+1,r+.28,.15),arc(i,r+.28,.15)],marble,B)
      quad('plain',[arc(i,r,.15),arc(i+1,r,.15),arc(i+1,r,-.96),arc(i,r,-.96)],0x96614d,W)
      face('plain',[[x,-9.22,h],arc(i,r,-.92),arc(i+1,r,-.92)],0x492820,B)
    }
    last=x+r
  }
  block('plaster',(22.75+last)/2,-9.635,z,22.75-last,1.01,6.22,0xebb5a4,W)
  for(const s of pair)for(const end of pair){
    block('base',s*22.81,end*5.4,z+2.11,.23,2.65,2.67,marble,B)
    block('lattice',s*22.96,end*5.4,z+2.31,.09,2.21,2.26,0xa68364,B)
  }
  block('tie',0,0,z+6.19,46.1,20.64,.56,0xffeccc,B,5.1)
  block('dougong',0,0,z+6.75,46.43,21.05,.79,0xe9dbc7,B,2.67)
  for(const k of pair)for(let j=-18;j<=18;j++){
    block('plain',j*1.26,k*10.55,z+6.86,.31,.58,.46,0x345957,B)
    block('plain',j*1.26,k*10.8,z+7.18,.84,.2,.13,gold,B)
  }
  palaceRoof(shop,0,0,49.45,24.12,z+7.54,5.51,26.77,0)
  await shop.finish()
  for(const m of ctx.group.children)m.name='皇史宬大殿 · '+m.userData.kind
}

// https://commons.wikimedia.org/wiki/File:BeijingConfuciusTemple2.jpg
// https://zh.wikipedia.org/wiki/北京孔庙
export async function buildDacheng(ctx){
  const angle=.02123
  const shop=await workshop(ctx,1497.1,-3499.12,Math.cos(angle),Math.sin(angle))
  platform(shop,48.36,32.1,1.93,4.14,23.94,9.26)
  // Nine bays across, five deep, double hipped eaves. No palace-specific
  // signage. The blue vertical tablet and terrace are distinct to this hall.
  imperialHall(shop,0,0,47.13,31.33,1.93,18.79,'dacheng')
  const {block}=shop
  const tablet=(x,y,w,h,col,offset)=>block('plain',x,-11.56-offset,y,w,.083,h,col,B)
  tablet(0,9.89,1.67,2.25,gold,0)
  tablet(0,9.98,1.5,2.07,0x263d75,.057)
  // The three principal characters in relief. Smaller inscriptions omitted.
  ;['0494 5054361809 547799','1282 121609 24545748 5053668899 7172 846749',
    '111609 11535313 2414 2437 4447 1555 1757 2819 4859 5361828455 65856859 6689'].forEach((glyph,i)=>{
    for(const line of glyph.split(' '))for(let j=2;j<line.length;j+=2){
      const p=k=>[(line[k]-4.5)*.061,-11.69,11.95-i*.653-line[k+1]*.06]
      const [a,b,c]=p(j-2),[u,,v]=p(j)
      const len=Math.hypot(u-a,v-c)
      if(!len)continue
      const r=.019*(c-v)/len,t=.019*(u-a)/len
      shop.quad('plain',[[a+r,b,c+t],[u+r,b,v+t],[u-r,b,v-t],[a-r,b,c-t]],gold,B)
    }
  })
  await shop.finish()
  for(const m of ctx.group.children)m.name='北京孔庙大成殿 · '+m.userData.kind
}
