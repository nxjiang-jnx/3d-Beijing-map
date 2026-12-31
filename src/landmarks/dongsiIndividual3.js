// faces[30..39], OSM © OpenStreetMap contributors. Coordinates stay in ring order.
// All ten masks expose every edge; narrow gaps still favor blind walls/high lights.
// Comments give summer/winter short-axis deltas, not measured slopes. All pitch,
// roof details, storeys, finishes and recessed openings below are inferences.
export const ids = [47,48,55,41,86,95,42,40,58,60]

const mix = (a,b,t) => a.map((x,i)=>x+(b[i]-x)*t)
const glass = 0x465354, timber = 0x594537

export function replace(shop,row){
  const [id,,H,,rgb,,,mask,raw] = row
  if(!ids.includes(id)) return false
  const p=[]
  for(let i=0;i<raw.length;i+=2) p.push([raw[i]/10,-raw[i+1]/10])
  const center=p.reduce((s,a)=>s.map((x,i)=>x+a[i]/p.length),[0,0])
  const tone=d=>rgb.slice(0,3).reduce((s,x)=>256*s+x+d,0)
  const patch=(points,color,kind='roof')=>{
    if(points.length===3) shop.face('plain',points,color,kind)
    else shop.quad('plain',points,color,kind)
  }
  function panel(a,b,z,h,c,kind='building'){
    if(h>z) patch([[...a,z],[...b,z],[...b,h],[...a,h]],c,kind)
  }
  function band(r,z,h,c,kind){
    r.forEach((a,i)=>panel(a,r[(i+1)%r.length],z,h,c,kind))
  }
  // Cut actual reveals in a single wall course. Slots in ascending edge order.
  function wall(i,z,h,c,slots=[]){
    const a=p[i], b=p[(i+1)%p.length], at=t=>mix(a,b,t)
    const depth=.12/Math.hypot(center[0]-(a[0]+b[0])/2,center[1]-(a[1]+b[1])/2)
    let start=a
    if(mask&(1<<i)) for(const [u,v,lo,hi,fill=glass] of slots){
      const l=at(u),r=at(v),x=mix(l,center,depth),y=mix(r,center,depth)
      panel(start,l,z,h,c); panel(l,r,z,lo,c); panel(l,r,hi,h,c)
      panel(l,x,lo,hi,0x73685c); panel(y,r,lo,hi,0x73685c)
      panel(x,y,lo,hi,fill)
      patch([l,r,y,x].map(q=>[...q,lo]),0xb4aa97,'building')
      patch([r,l,x,y].map(q=>[...q,hi]),0x685e51,'building')
      start=r
    }
    panel(start,b,z,h,c)
  }
  const uv=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const cap=(r,z,d)=>shop.horizontal('plain',r,z,tone(d),'roof')
  function curb(r,z,h,d){
    band(r,z,h,tone(d-21),'roof'); cap(r,h,d)
  }
  // One longitudinal roof course with its two rake closures.
  function slope(v,z,w,h,base,d){
    const a=uv(0,v),b=uv(1,v),c=uv(1,w),e=uv(0,w)
    patch([[...a,z],[...b,z],[...c,h],[...e,h]],tone(d))
    for(const [l,r] of [[b,c],[a,e]]){
      const end=[[...l,base],[...r,base]]
      if(h>base) end.push([...r,h])
      if(z>base) end.push([...l,z])
      if(end.length>2) patch(l===a?end.reverse():end,0x93897b,'building')
    }
  }
  switch(id){
    case 47:{
      // -11/-22: pale south apron, darker broken north pitch. Entry away from 48.
      band(p,0,.28,0x756961)
      wall(0,.28,3.19,0xb1a398,[[.08,.23,1,2.55],[.28,.43,1,2.55],[.53,.72,.28,2.86,timber],[.79,.93,1,2.55]])
      wall(1,.28,3.19,0xa09689)
      wall(2,.28,3.19,0xa09689,[[.22,.41,2,2.62],[.61,.83,2,2.62]])
      wall(3,.28,3.19,0xa09689,[[.4,.53,1.18,2.47]])
      slope(0,3.19,.19,3.51,3.19,3); slope(.19,3.51,.54,H,3.19,8)
      slope(.54,H,.85,3.48,3.19,-10); slope(.85,3.48,1,3.19,3.19,-15)
      break
    }
    case 48:{
      // +3/+7: almost even, narrow flat ridge. Both long sides face gaps;
      // put paired tall leaves under the north gable instead.
      wall(0,0,3.52,0x978c81,[[.18,.33,2.24,2.91],[.62,.77,2.24,2.91]])
      wall(1,0,3.52,0xa39888,[[.24,.485,0,2.94,timber],[.51,.76,0,2.94,timber]])
      wall(2,0,3.52,0x978c81); wall(3,0,3.52,0x978c81,[[.28,.71,1.3,2.58]])
      slope(0,3.52,.482,H,3.52,-3); slope(.482,H,.518,H,3.52,16)
      slope(.518,H,1,3.52,3.52,3)
      break
    }
    case 55:{
      // +1/+12: slight east lift. Short hips inferred, no west openings toward 48.
      const e=3.32,l=[...uv(.21,.48),H],r=[...uv(.82,.48),H]
      wall(0,0,e,0x918c82); wall(1,0,e,0xa69b88,[[.12,.37,.86,2.4],[.52,.81,.86,2.4]])
      wall(2,0,e,0xaaa08d,[[.09,.24,0,2.6,timber],[.36,.59,.76,2.57],[.66,.88,.76,2.57]])
      wall(3,0,e,0x918c82)
      const [a,b,c,d]=p.map(q=>[...q,e])
      patch([a,b,r,l],tone(-4)); patch([b,c,r],tone(-9))
      patch([c,d,l,r],tone(4)); patch([d,a,l],tone(1))
      break
    }
    case 41:{
      // +4/0: level slab with a narrow longitudinal stair cover near one end.
      for(let k=0;k<5;k++){
        const z=k*3.1,h=z+3.1
        wall(0,z,h,0xc0b6a7,[.06,.25,.44,.63,.82].map(t=>[t,t+.12,z+.88,z+2.49]))
        wall(1,z,h,0xafa596,[[.16,.28,z+.69,z+2.78],[.34,.46,z+.69,z+2.78]])
        wall(2,z,h,0xb9af9e,[[.12,.34,z+1,z+2.36],[.43,.65,z+1,z+2.36],[.74,.92,z+1,z+2.36]])
        wall(3,z,h,0xcfc2ac,k?[[.33,.67,z+.86,z+2.4]]:[[.27,.73,0,2.78,0x354344]])
      }
      curb(p,15.5,15.76,0)
      curb([uv(.73,.16),uv(.94,.16),uv(.94,.48),uv(.73,.48)],15.76,H,5)
      break
    }
    case 86:{
      // +42/+38: strong persistent split; dark north slope and bright south skirt.
      wall(0,0,2.31,0x837f74); wall(1,0,2.31,0x938878)
      wall(2,0,2.31,0x998f7d,[[.08,.3,0,2.08,timber],[.39,.63,.65,1.94],[.66,.9,.65,1.94]])
      wall(3,0,2.31,0x938878,[[.33,.61,1.37,1.96]])
      slope(0,2.31,.46,3.02,2.31,-20); slope(.46,3.02,.49,H,2.31,-4)
      slope(.49,H,.8,2.47,2.31,18); slope(.8,2.47,1,2.31,2.31,23)
      break
    }
    case 95:{
      // -18/+12 reversal: no durable tonal bias. Raised tiled spine, blind east end.
      band(p,0,.12,0x605b53)
      wall(0,.12,2.49,0x9b9082,[[.13,.39,1.6,2.04]])
      wall(1,.12,2.49,0x978e82,[[.31,.68,.12,2.13,timber]])
      wall(2,.12,2.49,0xa39989,[[.12,.38,.85,2.02],[.57,.84,.85,2.02]])
      wall(3,.12,2.49,0x978e82)
      slope(0,2.49,.5,3,2.49,0); slope(.5,3,1,2.49,2.49,0)
      curb([uv(0,.469),uv(1,.469),uv(1,.531),uv(0,.531)],2.96,H,12)
      break
    }
    case 42:{
      // -1/+6: weak reversal; uniform terrace and twin low service plinths.
      // Keep 40-facing lower east wall blank between the two window banks.
      for(let k=0;k<5;k++){
        const z=3.4*k,h=z+3.4
        wall(0,z,h,0xb7b1a3,[.05,.21,.37,.53,.69,.85].map(t=>[t,t+.1,z+.9,z+2.62]))
        wall(1,z,h,0xc9bda9,[[.08,.32,z+.78,z+2.66],[.405,.595,k?z+.78:0,z+2.86],[.68,.92,z+.78,z+2.66]])
        wall(2,z,h,0xb0aa9f,[[.07,.27,z+1,z+2.43],[.61,.92,z+1,z+2.43]])
        wall(3,z,h,0xbab2a3,[[.19,.81,z+1.34,z+2.33]])
      }
      curb(p,17,17.26,0)
      for(const v of [.23,.61]) curb([uv(.34,v),uv(.68,v),uv(.68,v+.14),uv(.34,v+.14)],17.26,H,7)
      break
    }
    case 40:{
      // +12/-6: dark cap without a fixed gradient; east raised coping.
      wall(0,0,4.24,0x737d79); wall(1,0,4.24,0x898c81,[[.17,.78,0,3.28,0x404a48]])
      wall(2,0,4.24,0x838981,[[.15,.83,2.89,3.64]])
      wall(3,0,4.24,0x737d79)
      curb(p,4.24,4.44,0)
      curb([uv(0,.92),uv(1,.92),p[2],p[3]],4.44,H,9)
      break
    }
    case 58:{
      // +51/+4: seasonal lift, not a ridge. Split the tapered deck at the
      // diagonal return; only a modest light strip along the long east side.
      wall(0,0,4.29,0x808b84); wall(1,0,4.29,0x93998c,[[.28,.56,0,2.74,timber]])
      wall(2,0,4.29,0x828e89,[[.23,.41,1.61,3.02],[.52,.7,1.61,3.02]])
      wall(3,0,4.29,0x828e89,[[.21,.76,3.12,3.78]])
      band(p,4.29,4.48,tone(-12),'roof')
      cap([p[0],p[1],uv(1,.72),uv(0,.72)],4.48,-3)
      curb([uv(0,.72),uv(1,.72),p[2],p[3]],4.48,H,10)
      break
    }
    case 60:{
      // No seasonal samples. Follow all three west facets with concentric
      // setbacks; glazed angled vestibule and two separate long window runs.
      for(let k=0;k<5;k++){
        const z=k*3.25,h=z+3.25
        wall(0,z,h,0xbcae9f,[[.18,.82,k?z+.8:0,z+2.68]])
        wall(1,z,h,0xaba499,[[.16,.4,z+1,z+2.55],[.6,.84,z+1,z+2.55]])
        wall(2,z,h,0xbcae9f,[[.3,.7,z+1.14,z+2.42]])
        wall(3,z,h,0xc4b9a6,[.04,.29,.54,.79].map(t=>[t,t+.17,z+.85,z+2.57]))
        wall(4,z,h,0xb1a99b,[[.41,.49,z+.48,z+2.93],[.52,.6,z+.48,z+2.93]])
        wall(5,z,h,0xbfb5a7,[.05,.2,.35,.59,.74,.89].map(t=>[t,t+.08,z+1,z+2.52]))
      }
      curb(p,16.25,16.51,0)
      curb(p.map(q=>mix(q,center,.11)),16.51,16.72,4)
      curb(p.map(q=>mix(q,center,.58)),16.72,H,-4)
      break
    }
  }
  return true
}
