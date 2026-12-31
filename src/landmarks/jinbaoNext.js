import {apmShop} from './apmSurface.js'
import {line,winding} from './wfUnion.js'
import {jinbaoNextRows} from './jinbaoNextBounds.js'

// survey.a: residential, hipped, grey on both ways. Use source heights as
// ridge estimates. Storeys, pitch, openings, entrance spacing, masonry and
// trim are inferred; the ortho is tree-obscured, not facade evidence.
const trim=0xd5d0c2,steel=0x575e62,base=0x817f78
function hip(s,{ring,h,grey},eave){
  const [ne,nw,sw,se]=ring
  const north=line(s,nw,ne),depth=Math.hypot(sw[0]-nw[0],sw[1]-nw[1])
  const east=north.p(north.l-depth/2,-depth/2,h-.08)
  const west=north.p(depth/2,-depth/2,h-.08)
  const corners=ring.map(([x,z])=>[x,z,eave])
  const ends=[east,west,west,east]
  for(let j=0;j<4;j++){
    const k=(j+1)%4,a=corners[j],b=corners[k],c=ends[k],d=ends[j]
    s.face('panTiles',c===d?[a,b,c]:[a,b,c,d],grey,'roof')
    const rib=line(s,a,d)
    s.face('metal',[rib.p(0,-.09,eave+.02),rib.p(0,.09,eave+.02),
      rib.p(rib.l,.09,h-.05),rib.p(rib.l,-.09,h-.05)],steel,'roof')
  }
  north.box('metal',north.l/2,-depth/2,h-.15,north.l-depth+.2,.33,.15,steel,'roof')
}

function elevations(s,{ring,index},eave){
  const floors=index===1017?7:6,step=(eave-.42)/floors
  ring.forEach((a,i)=>{
    const {box,pane,l}=line(s,a,ring[(i+1)%4],winding(ring))
    box('stone',l/2,.04,.12,l,.12,.56,base)
    box('concrete',l/2,.09,eave-.38,l+.2,.27,.2,trim)
    box('metal',l/2,.14,eave-.18,l+.32,.35,.18,steel,'roof')
    const count=i%2?2:20,bay=l/count
    for(let j=0;j<count;j++){
      const u=(j+.5)*bay,stair=i===0&&j%5===2
      if(stair){
        box('concrete',u,.055,.66,2.76,.16,eave-1.06,0xabaaa1)
        box('metal',u,.17,.2,1.86,.16,2.34,steel)
        pane('darkGlass',u,.26,.86,1.52,1.42,0x32434a)
        box('metal',u,.29,.2,.07,.08,2.33,trim)
        box('concrete',u,.71,2.57,2.82,1.59,.17,trim)
        box('stone',u,.58,.1,2.5,1.29,.15,base,'ground')
      }
      for(let f=stair?1:0;f<floors;f++){
        const y=.42+step*f+(stair?-.28:.81)
        const w=stair?1.12:i%2?1.32:i===2&&j%5===2?2.32:1.78
        const t=stair?.15:.02
        pane('plain',u,t,y-.08,w+.2,1.66,trim)
        pane('glass',u,t+.025,y,w,1.5,(j+3*f)%7===0?0x7c8584:0x435460)
        pane('metal',u,t+.047,y,.067,1.5,trim)
        pane('metal',u,t+.052,y+1.12,w,.062,trim)
        box('concrete',u,t+.07,y-.1,w+.29,.22,.09,base)
      }
    }
  })
}

export function buildJinbaoNext(ctx){
  const s=apmShop(ctx,(x,z,h)=>[x,h,z])
  for(const row of jinbaoNextRows){
    const eave=row.h-(row.index===1017?2.35:2.14)
    s.extrude('hutongBrick',row.ring,.1,eave-.1,row.index===1017?0xc4b8a6:0xbbae9d)
    elevations(s,row,eave)
    hip(s,row,eave)
  }
  s.finish()
}
