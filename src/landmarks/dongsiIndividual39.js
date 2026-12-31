// 东四 faces[390..399]，轮廓 © OpenStreetMap contributors。高度沿用登记值或估值。
// 以下分层、屋面构造、门窗和材质均为推断，不是实测。双季差值只作明暗依据。
// 四边形 u 沿边0，v 从边0走向边2；所有边号按原环，不重新排序。
const lerp=([x,y],[a,b],t)=>[x+(a-x)*t,y+(b-y)*t]
function tools(shop,[,,h,,,,,mask,raw]){
  const p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  const uv=(u,v)=>lerp(lerp(p[0],p[1],u),lerp(p[3],p[2],u),v)
  const surface=(pts,c,k='roof')=>{
    if(pts.length===3)shop.face('plain',pts,c,k)
    else shop.quad('plain',pts,c,k)
  }
  const panel=(a,b,z,t,c,k='building')=>surface([[...a,z],[...b,z],[...b,t],[...a,t]],c,k)
  const belt=(z,t,c,k='building',ring=p)=>shop.wall('plain',ring,z,t-z,c,k)
  const cap=(ring,z,c)=>shop.horizontal('plain',ring,z,c,'roof')
  const curb=(ring,z,t,c)=>{belt(z,t,c,'roof',ring);cap(ring,t,c)}
  // Cut one storey along one edge. Sorted spans [start,end,sill,head,finish,depth].
  // Recesses replace the wall rather than painting coplanar rectangles over it.
  function edge(i,z,t,c,holes=[]){
    const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)
    const at=(s,d=0)=>[a[0]+dx*s-dy*d/l,a[1]+dy*s+dx*d/l]
    let last=0
    if(mask&(1<<i))for(const [s,e,low,high,fill=0x405054,d=.12] of holes){
      const A=at(s),B=at(e),C=at(e,d),D=at(s,d)
      if(last<s)panel(at(last),A,z,t,c)
      if(low>z)panel(A,B,z,low,c)
      if(high<t)panel(A,B,high,t,c)
      panel(A,D,low,high,0x746e62);panel(D,C,low,high,fill);panel(C,B,low,high,0x857e71)
      for(const y of [low,high]){
        const q=[A,B,C,D].map(r=>[...r,y])
        surface(y===low?q:q.reverse(),0xaaa192,'building')
      }
      last=e
    }
    if(last<1)panel(at(last),b,z,t,c)
  }
  // One transverse course, including its two rake closures.
  function course(base,v,z,w,t,c,end=0x89847a){
    const a=uv(0,v),b=uv(1,v),d=uv(0,w),e=uv(1,w)
    surface([[...a,z],[...b,z],[...e,t],[...d,t]],c)
    for(const [i,j,rev] of [[b,e,false],[a,d,true]]){
      const q=[[...i,base],[...j,base]]
      if(t>base)q.push([...j,t])
      if(z>base)q.push([...i,z])
      if(q.length>2)surface(rev?q.reverse():q,end,'building')
    }
  }
  const rect=(u,v,r,s)=>[uv(u,v),uv(r,v),uv(r,s),uv(u,s)]
  return {h,p,uv,surface,panel,belt,cap,curb,edge,course,rect}
}

// 1149 G -25/-15：宽进深暖灰厅，明前坡折脚，深门斗夹在两对落地窗间。
function foreHall({edge,belt,course,h}){
  belt(0,.32,0x756b61)
  edge(0,.32,3.54,0xa89b89,[[.07,.15,.62,2.92],[.17,.25,.62,2.92],[.41,.59,.32,3.16,0x49392f,.65],[.75,.83,.62,2.92],[.85,.93,.62,2.92]])
  edge(1,.32,3.54,0x9c9184,[[.66,.79,.32,2.55,0x534337]])
  edge(2,.32,3.54,0x968d81,[[.14,.37,2.2,2.95],[.63,.86,2.2,2.95]])
  edge(3,.32,3.54,0x9c9184)
  belt(3.54,3.76,0x56493d,'roof')
  course(3.76,0,3.76,.14,4.02,0xa29b93)
  course(3.76,.14,4.02,.48,h,0x918c86)
  course(3.76,.48,h,1,3.76,0x78736f)
}

// 1148 F -15/+31：季差反向，登记仅3.1m；长低库房平板、两道分仓上翻带。
function depot({edge,cap,p,curb,rect,h}){
  const bays=[.045,.188,.415,.558,.785].map(x=>[x,x+.111,.04,2.55,0x535957,.31])
  edge(0,0,2.92,0x999890,[...bays,[.924,.96,.04,2.19,0x434542]])
  edge(1,0,2.92,0x93938e,[[.2,.58,1.83,2.47]])
  edge(2,0,2.92,0x92918c,[[.11,.23,2,2.48],[.43,.57,2,2.48],[.76,.89,2,2.48]])
  edge(3,0,2.92,0x93938e,[[.47,.59,.02,2.3]])
  cap(p,2.92,0x797a78)
  curb(rect(.35,0,.36,1),2.92,h,0x999891)
  curb(rect(.72,0,.73,1),2.92,h,0x898b86)
}

// 1142 F -14/+18：浅色窄附房，边2共墙；靠墙高压顶，前面连续传递窗、端门。
function counter({edge,belt,cap,p,rect,curb,h}){
  belt(0,.15,0x817968)
  edge(0,.15,3.97,0xb5aa96,[[.06,.27,1.05,2.46],[.29,.5,1.05,2.46],[.52,.73,1.05,2.46],[.84,.932,.15,2.62,0x674d37,.21]])
  edge(1,.15,3.97,0xa69d8d,[[.25,.68,2.67,3.43]])
  edge(2,.15,3.97,0x999287);edge(3,.15,3.97,0xaca393)
  belt(3.97,4.2,0xd0c4af,'roof');cap(p,4.2,0x999489)
  curb(rect(0,.87,1,1),4.2,h,0xbdb4a7)
}

// 1141 G +11/+30：贴边2封实；长院房三间组，端山高窗，后坡亮、脊瓦平收。
function courtRow({edge,course,belt,h}){
  belt(0,.24,0x615e58)
  const front=[]
  for(const x of [.034,.367,.7])front.push([x,x+.084,.92,2.64],[x+.105,x+.16,.24,2.8,0x594132,.28],[x+.18,x+.264,.92,2.64])
  edge(0,.24,3.68,0xa09787,front)
  edge(1,.24,3.68,0x928b80,[[.42,.58,2.57,3.22]])
  edge(2,.24,3.68,0x898379);edge(3,.24,3.68,0x928b80,[[.38,.46,2.46,3.24],[.54,.62,2.46,3.24]])
  course(3.68,0,3.68,.535,5.36,0x73706b)
  course(3.68,.535,5.36,.544,h,0x8e877b)
  course(3.68,.544,h,.566,h,0xaba290)
  course(3.68,.566,h,1,3.68,0x908c86)
}

// 1161 F -15/+3：近方，绿色占21，暗斑或为树影；推断内退小天窗而非绿化屋顶。
function lantern({edge,p,cap,rect,belt,curb,h}){
  edge(0,0,3.81,0x87897f,[[.17,.36,.08,2.63,0x413f35,.4],[.5,.84,.91,2.64]])
  edge(1,0,3.81,0x86897d,[[.09,.32,.91,2.64],[.59,.73,1.57,2.45]])
  edge(2,0,3.81,0x7a8079);edge(3,0,3.81,0x80847a,[[.29,.43,2.31,3.1]])
  cap(p,3.81,0x696f69)
  const well=rect(.32,.36,.66,.64)
  belt(3.81,4.03,0x575b54,'roof',well);belt(4.03,4.47,0x40585a,'roof',well)
  curb(well,4.47,h,0x92998e)
}

// 1162 G +3/+9：弱同向，灰瓦近等坡，双侧缓檐；侧门入，正面四扇长窗。
function sideEntry({edge,belt,course,h}){
  edge(0,0,3.01,0x9d9486,[[.08,.24,.69,2.55],[.27,.43,.69,2.55],[.57,.73,.69,2.55],[.76,.92,.69,2.55]])
  edge(1,0,3.01,0x938d83,[[.14,.34,.07,2.46,0x533e30,.37],[.68,.78,1.7,2.47]])
  edge(2,0,3.01,0x8c867b,[[.26,.34,1.92,2.55],[.66,.74,1.92,2.55]])
  edge(3,0,3.01,0x938d83);belt(3.01,3.16,0x594c41,'roof')
  course(3.16,0,3.16,.12,3.35,0x6e6d6a)
  course(3.16,.12,3.35,.5,h,0x807d79)
  course(3.16,.5,h,.88,3.35,0x878480)
  course(3.16,.88,3.35,1,3.16,0x767570)
}

// 1160 F +20/+68：方形不强判脊；暗端低跨，亮半部升板，交界设高侧光。
function workshop({edge,cap,rect,panel,uv,p,h}){
  edge(0,0,3.62,0x999994,[[.18,.72,.06,3.13,0x535c5c,.38]])
  edge(1,0,3.62,0x94958f,[[.67,.83,.06,2.32,0x504d46]])
  edge(2,0,3.62,0xaaa89e,[[.12,.45,1.41,2.96],[.55,.88,1.41,2.96]])
  edge(3,0,3.62,0x94958f,[[.15,.33,1.41,2.96]])
  const a=uv(0,.48),b=uv(1,.48)
  cap(rect(0,0,1,.48),3.62,0x676c6c)
  for(const [x,y] of [[b,p[2]],[p[2],p[3]],[p[3],a]])panel(x,y,3.62,h,0xaaa89e)
  panel(a,b,3.62,3.81,0x676965);panel(a,b,3.81,4.42,0x51676b);panel(a,b,4.42,h,0xc3c2b9,'roof')
  cap(rect(0,.48,1,1),h,0xa5a8a6)
}

// 1143 G +12/+64：浅进深长排，灰绿暗短坡、亮长坡；亮侧双入口，暗侧条窗。
function gallery({edge,belt,course,h}){
  belt(0,.1,0x575c56)
  edge(0,.1,3.46,0x898e83,[[.08,.29,2.23,2.91],[.39,.61,2.23,2.91],[.71,.92,2.23,2.91]])
  edge(1,.1,3.46,0x888980);edge(3,.1,3.46,0x888980,[[.36,.64,1.34,2.41]])
  edge(2,.1,3.46,0x9f9b8c,[[.05,.22,.81,2.54],[.26,.34,.1,2.7,0x504337,.22],[.39,.61,.81,2.54],[.66,.74,.1,2.7,0x504337,.22],[.78,.95,.81,2.54]])
  course(3.46,0,3.46,.39,h,0x5b6262)
  course(3.46,.39,h,.92,3.56,0x919893)
  course(3.46,.92,3.56,1,3.46,0xa3a79f)
}

// 1139 F -3/-48：仅2m深，背墙无孔；前段浅板、后段暗槽，双宽门上留气窗。
function stores({edge,p,cap,curb,rect,h}){
  edge(0,0,4.24,0x998e7e,[[.055,.374,.04,2.87,0x574f46,.18],[.42,.52,3.06,3.77],[.57,.89,.04,2.87,0x62584c,.18]])
  edge(1,0,4.24,0x91887b);edge(2,0,4.24,0x827970);edge(3,0,4.24,0x91887b)
  cap(p,4.24,0x625f59);curb(rect(0,0,1,.64),4.24,h,0x979185)
}

// 1146 G -14/-13：登记3.1m限制起坡，推断深青薄板缓坡、山墙装货口和侧边人门。
function lowSpan({edge,course,h}){
  edge(0,0,2.52,0x737c75,[[.13,.19,.03,2.19,0x3e4039,.19],[.37,.51,1.51,2.17],[.68,.82,1.51,2.17]])
  edge(1,0,2.52,0x69736f,[[.32,.68,.02,2.37,0x37433f,.32]])
  edge(2,0,2.52,0x64716d,[[.09,.31,1.77,2.23],[.65,.87,1.77,2.23]])
  edge(3,0,2.52,0x69736f)
  course(2.52,0,2.52,.49,h,0x515d59,0x69736f)
  course(2.52,.49,h,1,2.52,0x414e4b,0x69736f)
}

const designs=new Map([[1149,foreHall],[1148,depot],[1142,counter],[1141,courtRow],[1161,lantern],
  [1162,sideEntry],[1160,workshop],[1143,gallery],[1139,stores],[1146,lowSpan]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
