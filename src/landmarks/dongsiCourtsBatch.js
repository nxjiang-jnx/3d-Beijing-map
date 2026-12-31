import * as part20 from './dongsiIndividual20.js'
import * as part21 from './dongsiIndividual21.js'
import * as part28 from './dongsiIndividual28.js'
import * as part36 from './dongsiIndividual36.js'
import * as part37 from './dongsiIndividual37.js'
import * as part0 from './dongsiIndividual0.js'
import * as part1 from './dongsiIndividual1.js'
import * as part2 from './dongsiIndividual2.js'
import * as part3 from './dongsiIndividual3.js'
import * as part4 from './dongsiIndividual4.js'
import * as part5 from './dongsiIndividual5.js'
import * as part6 from './dongsiIndividual6.js'
import * as part7 from './dongsiIndividual7.js'
import * as part8 from './dongsiIndividual8.js'
import * as part9 from './dongsiIndividual9.js'
import * as part10 from './dongsiIndividual10.js'
import * as part11 from './dongsiIndividual11.js'
import {drawDongsiPair} from './dongsiBespokePair.js'
import {faces} from './dongsiCourtsBatchData.js'
export {views,modeled} from './dongsiCourtsBatchData.js'

// Exact gardens7 rings; workshop with zero rotation and north = -z.
function ring(raw){
  const p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  return p
}
export const bounds=faces.map(row=>ring(row[8]).map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))
const B='building',R='roof'
const mix=([x,y],[u,v],t)=>[x+(u-x)*t,y+(v-y)*t]
const length=([x,y],[u,v])=>Math.hypot(u-x,v-y)
const tint=([r,g,b],d)=>[r,g,b].reduce((col,c)=>256*col+Math.max(0,Math.min(255,c+d)),0)

// SOURCE/WINTER: median cross-roof brightness change at 17 stations, sampled
// at .2/.3 vs .7/.8 width. Contrast supports tone only, not proof of pitch.
// G: elongated low quadrangles with paired contrast or neutral long bars.
// F: conservative level cap elsewhere. Wall finish, glazing, pitch and
// trim are architectural estimates. No roof tag or field approval implied.
function roof(shop,p,h,form,rgb,steps){
  if(form==='F'){
    const deck=h-(h>8?.42:.17)
    shop.horizontal('plain',p,deck,tint(rgb,0),R)
    shop.wall('plain',p,deck,h-deck-.07,tint(rgb,-17),R)
    shop.wall('plain',p,h-.07,.07,tint(rgb,19),R)
    return deck
  }
  const [a,b,c,d]=p
  // audit candidate 323, roof-fit-gardens7 rev 1 (.4525 from the other side).
  const [l,r]=form==='R'?[[1621.41,630.59],[1602.81,629.89]]:[mix(a,d,.5),mix(b,c,.5)]
  const width=(length(a,d)+length(b,c))/2
  const e=h-Math.min(1.55,h-2.36,width*.185),top=h-.085
  const delta=steps[0]*steps[1]>0?Math.max(-12,Math.min(12,Math.round((steps[0]+steps[1])/6))):0
  const t=.12/width
  for(const [u,v,i,j,shade] of [[a,b,l,r,-delta],[c,d,r,l,delta]]){
    shop.quad('plain',[[...u,e],[...v,e],[...j,top],[...i,top]],tint(rgb,shade),R)
    shop.quad('plain',[[...mix(i,u,t),top],[...mix(j,v,t),top],[...j,h],[...i,h]],tint(rgb,16),R)
  }
  for(const [u,v,i] of [[b,c,r],[d,a,l]]){
    shop.face('plain',[[...u,e],[...v,e],[...i,top]],0x827e76,B)
  }
  return e
}

function house(shop,[,,h,,rgb,form,steps,open,raw]){
  const p=ring(raw),e=roof(shop,p,h,form,rgb,steps),low=h<8
  const plinth=low?.34:.55,lip=e-.14
  shop.wall('plain',p,0,plinth,low?0x615e58:0x817c74,B)
  shop.wall('plain',p,plinth,lip-plinth,low?0x99958b:0xc4bcae,B)
  shop.wall('plain',p,lip,.14,low?0x534e48:0xa9a095,R)
  // Keep party walls blind. Prefer a long, open courtyard face; never add
  // doors to the short gables. No individual meshes for openings or trim.
  const edges=p.map((a,i)=>{
    const b=p[(i+1)%p.length],len=length(a,b)
    return {a,b,len,i,score:len+.35*(b[0]-a[0])}
  }).filter(({i,len})=>(open&(1<<i))&&len>3.5&&(form==='F'||i%2===0))
  edges.sort((u,v)=>v.score-u.score)
  const floors=low?1:Math.max(2,Math.round(e/3.35)),step=lip/floors
  for(const edge of edges){
    const {a,b,len}=edge,dx=(b[0]-a[0])/len,dn=(b[1]-a[1])/len
    const point=(s,z,d)=>[a[0]+dx*s+dn*d,a[1]+dn*s-dx*d,z]
    const panel=(u,v,z,height,d,color)=>shop.band('plain',point(u,z,d),point(v,z,d),height,color,B)
    const bays=Math.max(1,Math.floor((len-.7)/(low?2.95:3.55))),pitch=(len-.7)/bays
    for(let k=0;k<floors;k++){
      const base=k*step,head=base+Math.min(low?2.32:2.8,step-.25)
      if(k)panel(.1,len-.1,base-.11,.11,.018,0xa69d90)
      for(let j=0;j<bays;j++){
        const entry=edge===edges[0]&&!k&&j===Math.floor(bays/2)
        const x=.35+(j+.5)*pitch,w=Math.min(pitch*.34,entry?.77:low?.89:1.22)
        const sill=entry?.12:base+(low?.82:.93)
        panel(x-w,x+w,sill,head-sill,.024,entry?0x51453b:low?0x414747:0x53636c)
        panel(x-.036,x+.036,sill,head-sill,.045,low?0x796753:0xb9b8ad)
        panel(x-w-.07,x+w+.07,head,.09,.05,low?0x685a4d:0xe3dacd)
        if(entry)panel(x-w-.12,x+w+.12,.06,.12,.08,0xaea598)
      }
    }
  }
}
const drawings=new Map()
for(const group of [part0,part1,part2,part3,part4,part5,part6,part7,part8,part9,part10,part11,part20,part21,part28,part36,part37]){
  for(const id of group.ids){
    if(drawings.has(id))throw Error('Duplicate Dongsi drawing '+id)
    drawings.set(id,group.replace)
  }
}
export async function build(ctx){
  const {workshop}=await import('./palaceSurface.js')
  const [ox,oz]=ctx.xy(116.3908,39.914)
  const shop=await workshop(ctx,ox,oz,1,0)
  for(const row of faces){
    if(drawDongsiPair(shop,row))continue
    const draw=drawings.get(row[0])
    if(!draw)house(shop,row)
    else if(!draw(shop,row))throw Error('Missing Dongsi drawing '+row[0])
  }
  await shop.finish()
}
