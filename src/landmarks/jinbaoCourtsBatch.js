import {replace as individual} from './jinbaoIndividual.js'
import {apmShop} from './apmSurface.js'
import {line,winding} from './wfUnion.js'
import {plans} from './jinbaoCourtsBatchBounds.js'
export {bounds,cameras,mapping} from './jinbaoCourtsBatchBounds.js'

// 2025 June/December ortho 1_1_-1: interior colour samples only, not
// elevation evidence. No roof_fit.ridge passed both seasons. 1052/1057
// have matched grey hipped tags. Other roof forms, pitch, finishes, floor
// counts, glazing and entrances are provisional. No exterior review claims.
const steel=0x545b5d,trim=0xc9c6bb
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function roofType({ring,h,shape}){
  if(shape==='hipped')return shape
  if(ring.length!==4||h<4||h>5)return 'flat'
  const [a,b,c,d]=ring,u=length(a,b),v=length(b,c)
  const skew=Math.abs((b[0]-a[0])*(c[0]-b[0])+(b[1]-a[1])*(c[1]-b[1]))
  return skew<.12*u*v&&Math.abs(u-length(c,d))<.6&&Math.abs(v-length(d,a))<.6&&
    Math.max(u,v)>1.35*Math.min(u,v)?'gable':'flat'
}
function pitched(s,ring,hip,eave,h,tone,wall){
  let [a,b,c,d]=ring
  if(length(a,b)<length(b,c))[a,b,c,d]=[b,c,d,a]
  const l=mix(a,d,.5),r=mix(b,c,.5),span=length(l,r)
  const cut=hip?length(a,d)*.48/span:0
  const west=[...mix(l,r,cut),h-.09],east=[...mix(l,r,1-cut),h-.09]
  const ends=[west,east,east,west],corners=[a,b,c,d].map(p=>[...p,eave])
  corners.forEach((p,i)=>{
    const j=(i+1)%4,q=corners[j],gabled=i%2&&!hip
    const points=i%2?[p,q,ends[i]]:[p,q,ends[j],ends[i]]
    s.face(gabled?'hutongBrick':'panTiles',points,gabled?wall:tone,gabled?'building':'roof',length(p,q),length(a,d)*.55)
    if(hip){
      const rib=line(s,p,ends[i])
      s.face('metal',[rib.p(0,-.08,eave+.025),rib.p(0,.08,eave+.025),
        rib.p(rib.l,.08,h-.065),rib.p(rib.l,-.08,h-.065)],steel,'roof')
    }
  })
  const ridge=line(s,west,east)
  ridge.box('metal',ridge.l/2,0,h-.14,ridge.l,.23,.14,steel,'roof')
}
function house(s,row){
  const {ring,h,rgb,use,index}=row,sign=winding(ring),low=h<6,shop=use==='commercial'
  const type=roofType(row),flat=type==='flat',hip=type==='hipped'
  const tone=rgb.reduce((n,x)=>n*256+x,0)
  const wall=low?(rgb[0]>rgb[2]+10?0xa29587:0x999993):shop?0xb4b2a9:hip?0xbdaea0:0xc3bcb0
  const eave=h-(flat?.18:hip?1.97:.91),floors=Math.max(1,Math.round(eave/(shop?3.85:3.12)))
  const step=(eave-.33)/floors
  const edges=ring.map((a,i)=>line(s,a,ring[(i+1)%ring.length],sign))
  const front=edges.reduce((a,b)=>a.l>b.l?a:b)
  if(flat)s.cap('concrete',ring,eave+.04,tone)
  else pitched(s,ring,hip,eave,h,tone,wall)
  edges.forEach(({l,p,pane,box},i)=>{
    s.band(low?'hutongBrick':'concrete',p(0,0,.08),p(l,0,.08),eave-.08,wall,'building',l,eave)
    pane('concrete',l/2,.025,.09,l,.29,0x787875)
    box('metal',l/2,0,eave-.1,l,flat?.18:.3,flat?.28:.1,steel,'roof')
    if(l<3.15||low&&l<front.l*.66)return
    const n=Math.max(1,Math.floor(l/(shop?3.85:3.1))),bay=l/n
    for(let j=0;j<n;j++){
      const u=bay*(j+.5),entry=edges[i]===front&&(n>9?j%6===2:j===Math.floor(n/2))
      const w=Math.min(bay*.72,shop?3.4:low?1.55:2.05)
      for(let f=0;f<floors;f++){
        const door=entry&&!f,base=.33+step*f,y=door?.16:base+(shop?.4:.7)
        const height=door?2.2:Math.min(step-(shop?.86:1.15),low?1.33:shop?2.7:1.62)
        pane('plain',u,.036,y-.07,w+.17,height+.15,door?steel:trim)
        pane('glass',u,.057,y,w,height,door?0x293639:(index+j+f)%5?0x46565d:0x68767a)
        pane('metal',u,.072,y,.06,height,low?steel:trim)
        if(!low)pane('metal',u,.077,y+height*.73,w,.06,trim)
        if(door)box('concrete',u,.28,2.43,w+.44,.68,.13,trim)
      }
    }
  })
}
export function build(ctx){
  const s=apmShop(ctx,(x,z,h)=>[x,h,z])
  for(const row of plans)if(!individual(s,row))house(s,row)
  s.finish()
}
