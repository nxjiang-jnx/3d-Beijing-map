import {apmShop} from './apmSurface.js'
import {line,winding} from './wfUnion.js'
import {rows} from './jinbaoRemainderData.js'

// Local x,z metres. Only verified single rings; never mask a courtyard by its hull.
const plans=rows.map(([id,,h,,dm,rgb,,,clear])=>({
  id,h,clear,tone:rgb.slice(0,3).reduce((v,x)=>v*256+x,0),
  ring:Array.from({length:dm.length/2},(_,i)=>[dm[2*i]/10,dm[2*i+1]/10])
}))
export const bounds=plans.map(({ring})=>ring.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))

// Proposals only: all heights are register estimates. No roof:shape tags.
// Long four-sided low houses get an inferred short-span pitch, not a fitted ridge.
// Other roofs use a level cap rather than bridging concave returns. Colour uses
// survey RGB; finishes, ridge, plinth, storeys and window rhythm are inferred.
const pitched=new Set([392,407,422,423,1137,1179,1185,1216])
const wall=0xaaa69d, trim=0x696660
function gable(s,ring,eave,h,tone){
  // In these source rings edges 0 and 2 are the two long eaves.
  const [a,b,c,d]=ring.map(p=>[...p,eave])
  const peak=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2,h-.08]
  const left=peak(b,c),right=peak(d,a)
  s.face('plain',[a,b,left,right],tone,'roof')
  s.face('plain',[c,d,right,left],tone,'roof')
  s.face('concrete',[b,c,left],wall,'wall')
  s.face('concrete',[d,a,right],wall,'wall')
  const ridge=line(s,left,right)
  ridge.box('metal',ridge.l/2,0,h-.13,ridge.l,.19,.13,trim,'roof')
}
export function build(ctx){
  const s=apmShop(ctx,(x,z,h)=>[x,h,z])
  for(const {id,h,clear,tone,ring} of plans){
    const sign=winding(ring),sloped=pitched.has(id),levels=h>7?2:1
    const eave=h-(sloped?.86:.15)
    if(sloped)gable(s,ring,eave,h,tone)
    else s.extrude('plain',ring,eave,h-eave,tone,'roof')
    ring.forEach((a,i)=>{
      const {l,p,pane,box}=line(s,a,ring[(i+1)%ring.length],sign)
      s.band('concrete',p(0,0,0),p(l,0,0),.32,trim,'building',l,.32)
      s.band('concrete',p(0,0,.32),p(l,0,.32),eave-.32,wall,'building',l,eave-.32)
      if(!(clear & (1<<i)) || l<3)return
      if(!sloped || i%2===0)box('metal',l/2,.04,eave-.14,l-.12,.13,.14,trim,'roof')
      const bays=Math.max(1,Math.floor(l/3)),step=(eave-.32)/levels
      for(let f=0;f<levels;f++)for(let j=0;j<bays;j++){
        const u=(j+.5)*l/bays,y=1.02+f*step,w=Math.min(l/bays*.6,1.76)
        pane('plain',u,.025,y-.08,w+.16,1.56,0xd1ccc1)
        pane('glass',u,.045,y,w,1.4,0x495759)
        pane('metal',u,.06,y,.064,1.4,trim)
        pane('metal',u,.06,y+1.02,w,.06,trim)
      }
    })
  }
  s.finish()
}
