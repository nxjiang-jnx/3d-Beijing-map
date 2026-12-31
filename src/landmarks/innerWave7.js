import {apmShop} from './apmSurface.js'
import {line,winding} from './wfUnion.js'
import {rows} from './innerWave7Data.js'

// Keep register tops, even for estimated heights. Storeys, flat parapets,
// facade colours, window spacing and entry locations are estimates, not survey.
function roofColour(photo,summer,winter){
  const a=summer[3],b=winter[3]
  return [0,1,2].reduce((rgb,k)=>rgb*256+Math.round(
    (photo[k]*60+summer[k]*a+winter[k]*b)/(60+a+b)),0)
}
const plans=rows.map(([id,h,,name,use,dm,photo,june,dec,free])=>{
  const rings=dm.map(r=>Array.from({length:r.length/2},(_,i)=>[r[2*i]/10,r[2*i+1]/10]))
  const housing=use==='apartments'||id===533||id===598
  const office=name.endsWith('大厦')||id===622||id===621
  return {id,h,rings,free,housing,office,roof:roofColour(photo,june,dec)}
})
export const bounds=plans.map(({rings})=>rings[0].map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))

function facade({l,pane,box},plan,top,entry,court){
  const {housing,office,id}=plan
  const floors=Math.round(top/(housing?3.1:office?3.85:3.55))
  const lobby=office?4.55:top/floors,step=(top-lobby)/(floors-1)
  const n=Math.floor(l/(housing?3.55:office?3.15:3.4))
  if(!n)return
  const pitch=l/n,trim=office?0xbfb7a8:0xe0d9c9
  const glass=id===75?0x445e66:office?0x50606a:0x515b60
  for(let f=0;f<floors;f++){
    const y=f?lobby+(f-1)*step:0,dy=f?step:lobby
    if(office||!f||f===floors-1)box('plain',l/2,.045,y+dy-.23,l-.14,.14,.15,trim)
    for(let j=0;j<n;j++){
      const u=(j+.5)*pitch
      if(!f&&entry&&j===Math.floor(n/2)){
        const w=Math.min(pitch-.4,office?2.85:2.3),h=Math.min(3.38,dy-.48)
        pane('darkGlass',u,.04,.08,w,h,0x37494e)
        pane('metal',u,.07,.08,.09,h,trim)
        box('metal',u,.41,h+.12,w+.28,.86,.13,0x74716b,'roof')
        continue
      }
      const balcony=housing&&!court&&f&&n>5&&j%4===1
      const w=office?pitch*(id===52?.72:.83):Math.min(pitch*.66,balcony?2.55:1.92)
      const sill=office?.49:balcony?.38:.89,wh=dy-sill-(office?.63:.55)
      pane('plain',u,.025,y+sill-.09,w+.16,wh+.18,trim)
      pane('glass',u,.045,y+sill,w,wh,glass)
      pane('metal',u,.06,y+sill,.075,wh,trim)
      if(office||balcony)pane('metal',u,.066,y+sill+wh*.72,w,.075,trim)
      if(balcony){
        box('plain',u,.19,y+.1,w+.22,.4,.16,trim)
        box('metal',u,.365,y+.26,w+.2,.07,.66,0x888987)
      }
    }
  }
}

export function build(ctx){
  const s=apmShop(ctx,(x,z,y)=>[x,y,z])
  for(const plan of plans){
    const {h,id,housing,office,roof,rings,free}=plan
    const [shell,...holes]=rings,top=h-(office?.52:.34)
    const wall=housing?(id===598||id===533?0xc4b6a4:0xd4c8b6):
      id===52?0xcdb9a6:id===75?0xb9c2c3:id===895?0xc0c4ca:0xcfcac0
    s.extrude('plain',shell,top,h-top,roof,'roof',holes)
    rings.forEach((ring,k)=>{
      const sign=winding(ring)*(k?-1:1)
      const edges=ring.map((a,i)=>line(s,a,ring[(i+1)%ring.length],sign))
      const entry=k?null:edges.filter((e,i)=>free[i]&&e.l>10).sort((a,b)=>b.l-a.l)[0]
      edges.forEach((e,i)=>{
        const {l,p}=e
        s.band('concrete',p(0,0,0),p(l,0,0),.4,0x827c73,'building',l,.4)
        s.band('concrete',p(0,0,.4),p(l,0,.4),top-.4,wall,'building',l,top-.4)
        if(k||free[i])facade(e,plan,top,e===entry,k>0)
      })
    })
  }
  s.finish()
}
