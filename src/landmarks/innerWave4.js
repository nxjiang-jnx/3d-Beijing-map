import {apmShop} from './apmSurface.js'
import {line,winding} from './wfUnion.js'
import {rows} from './innerWave4Data.js'

// Source tops retained. Level caps, finishes, entrances and fenestration are
// proposals only. No ground fill, invented connecting roofs or canopy removal.
function blend(a,b,t){
  return [16,8,0].reduce((c,k)=>c*256+Math.round((a>>k&255)*(1-t)+(b>>k&255)*t),0)
}
const plans=rows.map(([id,h,,dm,june,dec,jBad,dBad,clear])=>({
  id,h,clear,ring:Array.from({length:dm.length/2},(_,i)=>[dm[i*2]/10,dm[i*2+1]/10]),
  tone:blend(june,dec,(100-dBad)/(200-jBad-dBad))
}))
export const bounds=plans.map(({ring})=>ring.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))

// The north L has narrow returns: keep both wings and the inner corner
// in a single concave cap, with five inferred storeys and paired lights.
function wing({l,box,pane},h){
  const step=(h-.75)/5,n=Math.floor(l/3.1)
  for(let f=0;f<5;f++){
    const y=.32+f*step
    box('plain',l/2,.04,y+step-.21,l-.12,.12,.17,0xd5cebd)
    for(let j=0;j<n;j++){
      const u=l*(j+.5)/n
      if(!f && j===Math.floor(n/2) && l>35){
        pane('darkGlass',u,.05,.12,2.74,2.83,0x485355)
        box('metal',u,.34,3.04,3.04,.7,.18,0x817f78)
        pane('metal',u,.08,.12,.09,2.83,0xaeaca3)
      }else{
        pane('plain',u,.03,y+.73,2.23,2.27,0xe0d9ca)
        for(const d of [-.5,.5])pane('glass',u+d,.06,y+.86,.93,2,0x53666d)
        pane('metal',u,.08,y+2.35,2,.07,0xaaa99f)
      }
    }
  }
}

export function build(ctx){
  const s=apmShop(ctx,(x,z,h)=>[x,h,z])
  for(const {id,h,clear,ring,tone} of plans){
    const tall=id===830,south=ring[0][1]>=1792,west=ring[0][0]<768
    const trim=tall?0x827d74:south?0x5e5751:0x626567
    const wall=tall?0xc4bcaa:blend(tone,west?0xb1a698:0xa5a29b,.72)
    const top=h-(tall?.42:.18),sign=winding(ring)
    s.extrude('plain',ring,top,h-top,tone,'roof')
    const edges=ring.map((p,i)=>line(s,p,ring[(i+1)%ring.length],sign))
    const front=edges.filter((e,i)=>clear&(1<<i)).sort((a,b)=>b.l-a.l)[0]
    edges.forEach((edge,i)=>{
      const {l,p,box,pane}=edge
      s.band('concrete',p(0,0,0),p(l,0,0),.35,trim,'building',l,.35)
      s.band('concrete',p(0,0,.35),p(l,0,.35),top-.35,wall,'building',l,top-.35)
      if(!(clear&(1<<i)) || l<2.7)return
      if(tall)return wing(edge,h)
      box('metal',l/2,.04,top-.14,l-.08,.15,.14,trim,'roof')
      if(edge!==front && l<5)return
      const n=Math.max(1,Math.floor(l/2.6)),pitch=l/n
      for(let j=0;j<n;j++){
        const u=(j+.5)*pitch
        if(edge===front && j===(west?0:n-1)){
          pane('plain',u,.03,.08,1.46,2.64,trim)
          pane('plain',u,.05,.1,1.26,2.45,south?0x704c3c:0x554f47)
          pane('glass',u,.07,2.08,1.17,.39,0x435356)
          if(south)box('metal',u,.21,2.77,1.72,.45,.11,trim,'roof')
        }else{
          const w=Math.min(1.94,pitch*.66)
          pane('plain',u,.025,.89,w+.19,1.86,trim)
          pane('glass',u,.046,1,w,1.64,0x48575a)
          pane('metal',u,.06,1,.075,1.64,trim)
          pane('metal',u,.06,2.18,w,.07,trim)
        }
      }
    })
  }
  s.finish()
}
