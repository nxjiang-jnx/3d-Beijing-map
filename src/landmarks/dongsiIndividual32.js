// 东四 faces[320..329]，排除源 ID 323、324。轮廓 © OpenStreetMap contributors。
// 保留登记总高、边序和共墙；屋形依据候选，双季差仅辅助判读坡面亮暗。
// 层数、分段、开口、材料及屋面细部均为推断，非实测。u 顺边0，v 指向边2。
const mix = (a,b,s) => a.map((x,i)=>x+(b[i]-x)*s)
function parts(shop,[,,h,,,,,mask,ring]){
  const p=[]
  for(let i=0;i<ring.length;i+=2)p.push([ring[i]/10,-ring[i+1]/10])
  const at=(u,v,z)=>[...mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v),z]
  const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]].map(q=>at(...q,0).slice(0,2))
  const face=(q,c,k='roof')=>shop[q.length===3?'face':'quad']('plain',q,c,k)
  const band=(z,t,c,r=p,k='building')=>shop.wall('plain',r,z,t-z,c,k)
  const deck=(z,c,r=p)=>shop.horizontal('plain',r,z,c,'roof')
  const panel=(a,b,z,t,c)=>face([[...a,z],[...b,z],[...b,t],[...a,t]],c,'building')
  // 沿原边切出凹口，洞侧及上下收口；未暴露的边始终封实。
  function edge(i,z,t,c,holes=[]){
    const a=p[i],b=p[(i+1)%4],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)
    let last=a
    if(mask&(1<<i))for(const [s,e,lo,hi,col=0x405055,d=.13] of holes){
      const A=mix(a,b,s),B=mix(a,b,e),inside=([x,y])=>[x-d*dy/l,y+d*dx/l]
      const C=inside(B),D=inside(A)
      panel(last,A,z,t,c)
      if(lo>z)panel(A,B,z,lo,c)
      if(hi<t)panel(A,B,hi,t,c)
      panel(A,D,lo,hi,0x746f65);panel(D,C,lo,hi,col);panel(C,B,lo,hi,0x827d72)
      face([A,B,C,D].map(q=>[...q,lo]),0xb0a89a,'building')
      face([D,C,B,A].map(q=>[...q,hi]),0x676157,'building')
      last=B
    }
    panel(last,b,z,t,c)
  }
  // 单条坡带及两端山墙，允许不同坡度与局部进深。
  function strip(base,v,z,w,t,c,g=0x968e80){
    face([at(0,v,z),at(1,v,z),at(1,w,t),at(0,w,t)],c)
    for(const u of [0,1]){
      const q=[at(u,v,base),at(u,w,base)]
      if(t>base)q.push(at(u,w,t))
      if(z>base)q.push(at(u,v,z))
      if(q.length>=3)face(u?q:q.reverse(),g,'building')
    }
  }
  return {h,p,at,rect,face,band,deck,panel,edge,strip}
}

// 510：12.7 m 窄长灰屋，两季反号，不作强分色；前檐缓折，后墙高窗。
function longEave({h,band,edge,strip}){
  const c=0xa0988e
  band(0,.24,0x726e67)
  edge(0,.24,3.32,c,[[.05,.19,1,2.63],[.22,.36,1,2.63],[.43,.54,.24,2.81,0x503e34,.3],[.61,.75,1,2.63],[.79,.94,1,2.63]])
  edge(1,.24,3.32,c,[[.34,.61,1.69,2.56]])
  edge(2,.24,3.32,c,[[.18,.29,2.08,2.7],[.7,.83,2.08,2.7]])
  edge(3,.24,3.32,c)
  band(3.32,3.46,0x574d44)
  strip(3.46,0,3.46,.14,3.61,0x706b69)
  strip(3.46,.14,3.61,.53,h,0x847e7c)
  strip(3.46,.53,h,1,3.46,0x7b7675)
}

// 325：近方低平顶，强反号不支持固定坡向；宽双扇入口，三边压顶留后排水。
function lowCourt({h,edge,deck,rect,band}){
  const c=0xb2a58e,z=2.88
  edge(0,0,z,c,[[.09,.23,.85,2.28],[.38,.495,.04,2.53,0x554436,.28],[.505,.62,.04,2.53,0x59483a,.28],[.77,.91,.85,2.28]])
  edge(1,0,z,c,[[.21,.36,1.3,2.24],[.52,.67,1.3,2.24]])
  edge(2,0,z,c,[[.71,.8,.1,2.15,0x65594a]])
  edge(3,0,z,c,[[.16,.26,1.8,2.39],[.32,.42,1.8,2.39],[.48,.58,1.8,2.39]])
  deck(z,0x888276)
  for(const r of [rect(0,0,1,.024),rect(0,.024,.019,1),rect(.981,.024,1,1)]){
    band(z,h,0x948a78,r,'roof');deck(h,0xb8ae9d,r)
  }
}

// 328：暗灰绿平顶，29.7 m 长边；推断五层，边3共墙，边0入口上方为楼梯窗。
function block({h,edge,band,rect,deck}){
  const c=0xa29f95
  for(let i=0;i<5;i++){
    const z=i*3.06,t=z+2.9
    const entry=i?[.44,.51,z+.48,z+2.59]:[.43,.52,.08,2.71,0x344244,.41]
    edge(0,z,t,c,[[.04,.11,z+.85,z+2.41],[.16,.23,z+.85,z+2.41],[.29,.36,z+.85,z+2.41],entry,
      [.59,.66,z+.85,z+2.41],[.72,.79,z+.85,z+2.41],[.85,.93,z+.85,z+2.41]])
    edge(1,z,t,0x918e84,[[.22,.32,z+1.25,z+2.38],[.68,.78,z+1.25,z+2.38]])
    edge(2,z,t,c,[.06,.17,.32,.43,.58,.69,.84].map(s=>[s,s+.065,z+1,z+2.47]))
    edge(3,z,t,0x87847c)
    band(t,z+3.06,0x777970)
  }
  deck(15.3,0x595e5b)
  const stair=rect(.39,.12,.55,.42)
  band(15.3,h,0x797c74,stair);deck(h,0x70766e,stair)
}

// 322：双季差弱，宽进深等坡灰瓦；山面入户，侧面连续窗台。
function endHouse({h,edge,strip}){
  const c=0xaaa398,z=3.19
  edge(0,0,z,c,[[.14,.31,.91,2.4],[.41,.58,.91,2.4],[.68,.85,.91,2.4]])
  edge(1,0,z,c,[[.16,.34,1.08,2.38],[.51,.72,.09,2.62,0x553f31,.27]])
  edge(2,0,z,c,[[.13,.28,1.52,2.41],[.72,.87,1.52,2.41]])
  edge(3,0,z,c)
  strip(z,0,z,.48,4.53,0x807e7d)
  strip(z,.48,4.53,.5,h,0x625f5c)
  strip(z,.5,h,.52,4.53,0x706d69)
  strip(z,.52,4.53,1,z,0x838180)
}

// 327：斜置小屋，边2较亮；前段平披接偏脊主屋，檐下横向采光。
function porch({h,edge,strip,deck,rect,panel,at}){
  const c=0xb1a693,z=2.79
  edge(0,0,z,c,[[.1,.26,.05,2.33,0x544331,.32],[.42,.61,.74,2.26],[.65,.84,.74,2.26]])
  edge(1,0,z,c,[[.43,.7,1.34,2.22]])
  edge(2,0,z,c,[[.36,.64,1.67,2.29]])
  edge(3,0,z,c)
  deck(z,0x857e72,rect(0,0,1,.21))
  const a=at(0,.21,z).slice(0,2),b=at(1,.21,z).slice(0,2)
  panel(a,b,z,3.22,0x465352);panel(a,b,3.22,3.41,0x685848)
  strip(z,.21,3.41,.6,h,0x817b72)
  strip(z,.6,h,1,z,0x999187)
}

// 646：4 m 见方暗顶，双季向边2变暗；保留平顶，后段降台，侧门上设高窗带。
function cube({h,edge,deck,rect,band}){
  const c=0x918f85
  edge(0,0,3.03,c,[[.23,.74,1.07,2.57]])
  edge(1,0,3.03,c,[[.17,.46,.08,2.45,0x47443b,.23]])
  edge(2,0,3.03,c)
  edge(3,0,3.03,c,[[.33,.56,1.85,2.57]])
  band(3.03,3.49,0x424f4f);band(3.49,3.96,0x827f76)
  deck(3.96,0x5d605c,rect(0,.68,1,1))
  const top=rect(0,0,1,.68)
  band(3.96,h,0x89877c,top);deck(h,0x747672,top)
}

// 645：暖褐色双坡，边2略亮；短山头收坡，双间不对称门窗。
function clipped({h,edge,at,face,band}){
  const c=0xb29b85,z=3.27
  edge(0,0,3.1,c,[[.16,.37,1.51,2.39]])
  edge(1,0,3.1,c,[[.41,.62,1.14,2.32]])
  edge(2,0,3.1,c,[[.08,.24,.81,2.54],[.28,.44,.81,2.54],[.61,.78,.12,2.68,0x613f30,.26]])
  edge(3,0,3.1,c)
  band(3.1,z,0x694e40)
  const a=at(0,0,z),b=at(1,0,z),d=at(0,1,z),e=at(1,1,z),l=at(.11,.47,h),r=at(.89,.47,h)
  face([a,b,r,l],0x927969);face([l,r,e,d],0xa88f7e)
  face([a,l,d],0x876f61);face([b,e,r],0x997e70)
}

// 626：双季一致明显增亮，浅瓦长坡向边2；高勒脚，三间中门，后坡分檐。
function paleRange({h,edge,band,strip}){
  const c=0xb9aea0,z=3.36
  band(0,.31,0x847e75)
  edge(0,.31,z,c,[[.13,.24,1.94,2.65],[.43,.56,1.94,2.65],[.75,.86,1.94,2.65]])
  edge(1,.31,z,c)
  edge(2,.31,z,c,[[.08,.19,.9,2.74],[.21,.32,.9,2.74],[.42,.58,.31,2.9,0x584338,.34],[.68,.79,.9,2.74],[.81,.92,.9,2.74]])
  edge(3,.31,z,c,[[.29,.48,1.48,2.51]])
  strip(z,0,z,.39,h,0x857c74)
  strip(z,.39,h,.89,3.54,0xb6aea5)
  strip(z,.89,3.54,1,z,0xa29a90)
}

const designs=new Map([[510,longEave],[325,lowCourt],[328,block],[322,endHouse],
  [327,porch],[646,cube],[645,clipped],[626,paleRange]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(parts(shop,row))
  return true
}
