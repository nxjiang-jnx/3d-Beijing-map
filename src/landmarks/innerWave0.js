import {lots} from './innerWave0Data.js'
export {views,modeled} from './innerWave0Data.js'

// Register decimetres -> workshop east/north. No yard or street masks.
const rings=lots.map(row=>{
  const raw=row[8],p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  return p
})
export const bounds=rings.map(p=>p.map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))

// Design hypotheses, not surveyed elevations. Main edge indices refer to
// the stored winding. Avoid adding signage, extra wings or rooftop equipment.
// [floor pitch, facade, trim, glazing, bay pitch, entry edge, retail base]
const profiles={
  392:[5,0xd1cabb,0x493f39,0x354147,5.4,9,true], // Lafayette: dark screen on west
  359:[4.1,0xc1ad9a,0x815447,0x465155,4.6,3,true], // Huawei: wrap chamfer
  358:[4,0xcbc6ba,0x555c61,0x3f565e,4.2,1,true],
  391:[3.8,0xc1beb2,0x768189,0x415965,3.8,2,false],
  305:[3.55,0xd2c7ad,0x88694e,0x55616a,3.3,5,false],
  356:[3.2,0xccbfae,0x886755,0x515b60,3.5,2,false],
  355:[3.1,0xc8b39b,0x8f7664,0x596267,3.1,2,false],
  361:[3.1,0xb5aba0,0x856658,0x4d595c,3.2,2,false]
}
const lane=[3.9,0xa69c8b,0x635b50,0x484b48,2.8]
const court=[3.25,0xc4b8a9,0x948678,0x536169,3.2]
const block=[3.55,0xc9c6ba,0xa4a59f,0x50626b,3.7]

function shell(shop,p,[id,h,,[r,g,b],,contrast,clear]){
  const low=h<6
  const [storey,wall,trim,glass,bay,entry,retail]=profiles[id]??(low?lane:h<14?court:block)
  const cap=low?.18:.38, base=.26, floors=low?1:Math.round((h-cap)/storey)
  const level=(h-base-cap)/floors
  shop.wall('plain',p,0,base,0x79756c,'building')
  shop.wall('plain',p,base,h-base-cap,wall,'building')
  shop.wall('plain',p,h-cap,cap,trim,'roof')
  // Neutral cap at source height; two-season colour does not imply roof form.
  shop.horizontal('plain',p,h,(r<<16)|(g<<8)|b,'roof')
  p.forEach(([x,n],i)=>{
    if(clear[i]!=='1')return
    const [a,b]=p[(i+1)%p.length],len=Math.hypot(a-x,b-n)
    const count=Math.floor((len-.9)/bay)
    if(!count)return
    const u=(a-x)/len,v=(b-n)/len,step=(len-.9)/count
    const pt=(t,z,d)=>[x+t*u+d*v,n+t*v-d*u,z]
    const band=(l,r,z,height,d,col)=>shop.band('plain',pt(l,z,d),pt(r,z,d),height,col,'building')
    const front=i===entry, wrap=retail&&(front||id===359&&i<3||id===392&&i>=7)
    if(retail)band(.12,len-.12,base+level-.43,.41,.08,trim)
    if(contrast[i]>=9)band(.15,len-.15,h-cap-.15,.15,.065,trim)
    for(let j=0;j<count;j++){
      const t=.45+step*(j+.5),door=front&&j===Math.floor(count/2)
      if(wrap)band(t-step*.49,t-step*.49+.15,base,h-base-cap,.09,trim)
      for(let k=0;k<floors;k++){
        const lobby=k===0&&(door||retail)
        const sill=base+k*level+(lobby?0:low?1:.85)
        const top=base+(k+1)*level-(lobby?.56:low?.98:.58)
        const w=step*(lobby?.46:id===391?.44:wrap?.36:low?.26:.31)
        band(t-w,t+w,sill,top-sill,.025,glass)
        if(lobby||low||id===361||id===355)band(t-.045,t+.045,sill,top-sill,.05,lobby?trim:wall)
        if(door&&k===0)band(t-w-.15,t+w+.15,top,.18,.13,trim)
        if(id===392&&wrap&&k>0)band(t-.12,t+.12,sill,top-sill,.075,trim)
      }
    }
  })
}

export async function build(ctx){
  const {workshop}=await import('./palaceSurface.js')
  const [ox,oz]=ctx.xy(116.3908,39.914)
  const shop=await workshop(ctx,ox,oz,1,0)
  lots.forEach((row,i)=>shell(shop,rings[i],row))
  await shop.finish()
}
