import {apmShop} from './apmSurface.js'
import {lots} from './xidanRemainderData.js'
export {views,modeled} from './xidanRemainderData.js'

const rings=lots.map(([,,,,dm])=>Array.from({length:dm.length/2},(_,i)=>[dm[i*2]/10,dm[i*2+1]/10]))
export const bounds=rings.map(r=>r.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))
export const radius=25

// Inferred low-slope cap, fascia, rendered wall and plinth. No roof-fit,
// verified entrances or storey counts. All bands inside register height;
// no offset, lot fill or overhang across shared walls. Roof tint from survey.
export function build(ctx){
  const g=apmShop(ctx,(x,z,y)=>[x,y,z])
  rings.forEach((ring,k)=>{
    const [,h,,[r,green,b]]=lots[k]
    const trim=h*.035,base=.28,paint=r>green?0xc4b9ac:0xc3c2bb
    g.cap('dustCover',ring,h,r*65536+green*256+b)
    ring.forEach(([x,z],i)=>{
      const [u,v]=ring[(i+1)%ring.length],width=Math.hypot(u-x,v-z)
      const band=(bottom,top,color,kind)=>g.band('plain',[x,z,bottom],[u,v,bottom],top-bottom,color,kind,width,top-bottom)
      band(0,base,0x877f75,'building')
      band(base,h-trim,paint,'building')
      band(h-trim,h,0x77736e,'roof')
    })
  })
  g.finish()
}
