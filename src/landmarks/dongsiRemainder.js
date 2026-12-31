import {faces} from './dongsiRemainderData.js'
export {views,modeled} from './dongsiRemainderData.js'

// Source clockwise x,z -> counterclockwise x,north, preserving all returns.
const rings=faces.map(row=>{
  const raw=row[6],p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  return p
})
export const bounds=rings.map(p=>p.map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))

// Inferred finishes, storey count, bays and trim. A level cap is a placeholder
// within register height, not evidence of flat construction or a walkable roof.
function shell(shop,[id,,h,,[r,g,b]],p){
  const low=h<5, floors=low?1:Math.round(h/3.5), cap=low?.16:.35
  const level=(h-cap-.24)/floors, wall=low?0xa69e90:id===340?0xd0bfa7:0xc7c4b9
  shop.wall('plain',p,0,.24,0x78756d,'building')
  shop.wall('plain',p,.24,h-cap-.24,wall,'building')
  shop.wall('plain',p,h-cap,cap,low?0x665e55:0xb1aea3,'roof')
  shop.horizontal('plain',p,h,(r<<16)|(g<<8)|b,'roof')
  p.forEach(([x,n],i)=>{
    if(id===442&&i<2)return
    const [a,b]=p[(i+1)%p.length], len=Math.hypot(a-x,b-n)
    const count=Math.floor((len-1)/(low?2.7:3.2))
    if(!count)return
    const u=(a-x)/len,v=(b-n)/len,pitch=(len-1)/count
    const point=(t,z,d)=>[x+u*t+v*d,n+v*t-u*d,z]
    for(let j=0;j<count;j++){
      const t=.5+(j+.5)*pitch, w=Math.min(.31*pitch,low?.82:1.2)
      for(let k=0;k<floors;k++){
        const sill=.24+k*level+.77, top=sill+Math.min(1.8,level-.77-.42)
        const strip=(width,z,height,d,color)=>shop.band('plain',point(t-width,z,d),point(t+width,z,d),height,color,'building')
        strip(w,sill,top-sill,.025,low?0x444843:0x53636a)
        strip(.04,sill,top-sill,.045,low?0x836950:0xb7b6ac)
        strip(w+.08,top,.1,.055,low?0x675749:0xdedbd0)
      }
    }
  })
}
export async function build(ctx){
  const {workshop}=await import('./palaceSurface.js')
  const [ox,oz]=ctx.xy(116.3908,39.914)
  const shop=await workshop(ctx,ox,oz,1,0)
  faces.forEach((row,i)=>shell(shop,row,rings[i]))
  await shop.finish()
}
