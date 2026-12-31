import {apmShop} from './apmSurface.js'
import {line,winding} from './wfUnion.js'
import {rows} from './innerWave10Data.js'
export {views,modeled} from './innerWave10Data.js'

// Keep the U of 368 separate from its taller north bar 369: the court
// belongs to neither footprint. Keep both sides of the stepped 1416/17 join.
const plans=rows.map(([id,h,source,survey,june,dec,dm])=>{
  const ring=Array.from({length:dm.length/2},(_,i)=>[dm[i*2]/10,dm[i*2+1]/10])
  const channel=k=>Math.round(((survey>>k&255)*2+(june>>k&255)+(dec>>k&255))/4)
  return {id,h,source,ring,color:channel(16)*65536+channel(8)*256+channel(0)}
})
export const bounds=plans.map(({ring})=>ring.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))

// 340 only: audit two-season ridge fraction .6425, snapped to source ends.
// Rise estimated within the source top. Other roof profiles are unresolved.
function pitched(s,[a,b,c,d],h,color){
  const at=(p,q)=>[p[0]+.6425*(q[0]-p[0]),p[1]+.6425*(q[1]-p[1]),h]
  const west=at(b,a),east=at(c,d),base=p=>[...p,h-1.05]
  s.face('plain',[base(a),west,east,base(d)],color,'roof')
  s.face('plain',[west,base(b),base(c),east],color,'roof')
  s.face('plain',[base(a),base(b),west],0xa49787)
  s.face('plain',[base(c),base(d),east],0xa49787)
}

// Levels, cladding, openings and entry positions are estimates, not survey
// observations. No additions over lanes, and no glazing on shared seams.
const floors={368:5,369:6,370:3,362:6,1416:6,1417:6,1427:5}
function facade({l,pane,box},id,i,top){
  if(l<5 || (id===1416&&i===3) || (id===1417&&i===2) || (id===1464&&i===1))return
  const hall=id===1464,civic=id===368||id===369,low=top<4
  const front=hall?i===0:id===368?i===3:false
  const count=Math.floor(l/(low?3.8:3.15)),step=(top-.22)/(floors[id]||1)
  const pitch=l/count,trim=civic?0xe3d6be:0xb9b7ae
  if(hall){
    // Broad blind auditorium walls above the inferred west lobby.
    box('metal',l/2,.05,top-.55,l-.1,.15,.27,0x726664)
    if(!front)return
    box('metal',l/2,.38,3.38,l*.53,.8,.26,0x895c4e)
  }
  for(let j=0;j<count;j++){
    const u=(j+.5)*pitch,entry=front&&Math.abs(u-l/2)<(hall?l*.24:5)
    if(hall&&!entry)continue
    for(let k=0;k<(floors[id]||1);k++){
      const door=entry&&!k,y=door?.09:.22+step*k+(low?1.25:.81)
      const w=pitch*(door?.87:low?.52:civic?.61:.7),height=door?(hall?3.17:2.64):low?.88:1.72
      pane('plain',u,.026,y-.065,w+.16,height+.14,trim)
      pane('glass',u,.045,y,w,height,hall?0x394a54:low?0x58615d:0x50616a)
      if(!low)pane('metal',u,.06,y,.074,height,trim)
      if(civic&&!door)box('plain',u,.08,y-.12,w+.23,.18,.11,trim)
    }
  }
}

export function build(ctx){
  const s=apmShop(ctx,(x,z,h)=>[x,h,z])
  for(const {id,ring,h,color,source} of plans){
    const top=h-(id===340?1.05:source===1?.14:.32),sign=winding(ring)
    const wall=id===1464?0xb29c90:id===340?0xa49787:id===368||id===369?0xcabcaa:source===1?0xa5a198:0xb8b6ad
    if(id===340)pitched(s,ring,h,color)
    else s.extrude('plain',ring,top,h-top,color,'roof')
    ring.forEach((a,i)=>{
      const edge=line(s,a,ring[(i+1)%ring.length],sign),{l,p}=edge
      s.band('concrete',p(0,0,0),p(l,0,0),.33,0x797770,'building',l,.33)
      s.band('plain',p(0,0,.33),p(l,0,.33),top-.33,wall,'building',l,top-.33)
      facade(edge,id,i,top)
    })
  }
  s.finish()
}
