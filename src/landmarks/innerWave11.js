import {faces} from './innerWave11Data.js'
export {views,modeled} from './innerWave11Data.js'

// All 33 selected footprints are single rings. Keep even the short returns.
const plans=faces.map(row=>{
  const [raw]=row[8], p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  const area=p.reduce((s,[x,y],i)=>{
    const [a,b]=p[(i+1)%p.length]
    return s+x*b-y*a
  },0)
  return area>0?p:p.reverse()
})
export const bounds=plans.map(p=>p.map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))

// 506: audit roof-fit 0.5792; seasonal fractions 0.548 / 0.611.
// 439: inferred church hip aligned with the long walls, not a roof fit.
// Both pitches are estimates within the register height.
function pitched(shop,p,id,eave,h,color,wall){
  const ridge=id===506?[[2030.55,-1124.95,h],[2041.05,-1123.95,h]]:
    [[2003.3,-1366.8,h],[1994.2,-1388.9,h]]
  const end=([x,n])=>Math.hypot(x-ridge[0][0],n-ridge[0][1])<Math.hypot(x-ridge[1][0],n-ridge[1][1])?0:1
  p.forEach((a,i)=>{
    const b=p[(i+1)%p.length],u=end(a),v=end(b),gable=id===506&&u===v
    const tri=points=>shop.face('plain',points,gable?wall:color,gable?'building':'roof')
    tri([[...a,eave],[...b,eave],ridge[v]])
    if(u!==v)tri([[...a,eave],ridge[v],ridge[u]])
  })
}

// Facade materials, bays, storeys and level caps are inferred. Seasonal
// brightness only nudges survey colour; dark winter samples include shade.
function shell(shop,row,p){
  const [id,,,h,,use,rgb,[summer,winter]]=row
  const church=use==='church',hotel=use==='hotel',office=use==='commercial',retail=use==='retail'
  const rise=id===506?1.12:id===439?4.2:0, eave=h-rise
  const wall=church?0x995e49:hotel?0xd6c6aa:office?0x9babae:retail?0xb7ada0:
    use==='school'?0xc7a68a:use==='hospital'?0xd4d6cd:use==='residential'?0xb9a797:0xc5bfb4
  const tint=Math.round(((summer+winter)/2-rgb[1])*.18)
  const roof=rgb.slice(0,3).reduce((c,v)=>c*256+Math.min(255,Math.max(0,v+tint)),0)
  shop.wall('plain',p,0,.45,0x77726a,'building')
  shop.wall('plain',p,.45,eave-.8,wall,'building')
  shop.wall('plain',p,eave-.35,.35,church?0x674d41:0xb1aca3,'roof')
  if(rise)pitched(shop,p,id,eave,h,roof,wall)
  else shop.horizontal('plain',p,h,roof,'roof')

  const floors=church||rise?1:Math.round(h/(office||retail?4:hotel?3.65:3.2))
  const base=hotel||office||retail?1.1:.45,step=(eave-base-.5)/floors
  p.forEach(([x,n],i)=>{
    const [a,b]=p[(i+1)%p.length],len=Math.hypot(a-x,b-n)
    const count=Math.floor((len-1)/(church?4.8:hotel?3.65:office?2.8:3.25))
    if(!count)return
    const u=(a-x)/len,v=(b-n)/len,pitch=(len-1)/count
    for(let j=0;j<count;j++){
      const t=.5+(j+.5)*pitch
      const pt=(s,z,d)=>[x+u*(t+s)+v*d,n+v*(t+s)-u*d,z]
      const strip=(w,z,ht,d,col)=>shop.band('plain',pt(-w/2,z,d),pt(w/2,z,d),ht,col,'building')
      for(let k=0;k<floors;k++){
        const lobby=!k&&(hotel||office||retail), w=Math.min(pitch*(office||lobby?.87:church?.38:.56),3.2)
        const sill=base+k*step+step*(church?.21:lobby?.06:.25),ht=step*(church?.46:lobby?.78:.55)
        strip(w,sill,ht,.038,church?0x453e39:office?0x405968:0x535f62)
        strip(w+.16,sill-.1,.1,.075,0xe0d7c8)
        strip(.075,sill,ht,.067,church?0xa2876b:0xafa99f)
        if(church){
          const top=sill+ht
          for(let l=0;l<8;l++){
            const arc=i=>pt(.5*w*Math.cos(i*Math.PI/8),top+.5*w*Math.sin(i*Math.PI/8),.038)
            shop.face('plain',[pt(0,top,.038),arc(l),arc(l+1)],0x453e39,'building')
          }
        }
      }
    }
  })
}

export async function build(ctx){
  const {workshop}=await import('./palaceSurface.js')
  const [x,z]=ctx.xy(116.3908,39.914)
  const shop=await workshop(ctx,x,z,1,0)
  faces.forEach((row,i)=>shell(shop,row,plans[i]))
  await shop.finish()
}
