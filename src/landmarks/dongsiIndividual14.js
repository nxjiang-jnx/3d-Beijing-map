// 东四 faces[140..149]，原环 © OpenStreetMap contributors；高度取登记值。
// 屋形据 G/F 候选；季差只用于坡面明暗。以下分层、脊线、材质、开口均为推断，非实测。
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
  const box=(a,b,c,d)=>[uv(a,b),uv(c,b),uv(c,d),uv(a,d)]
  return {h,p,belt,cap,curb,edge,course,box}
}

// 1032 长宽比四比一，-31/-88；五开间低排房，背坡暗，前檐缓折。
function range({h,belt,edge,course}){
  belt(0,.12,0x716d63)
  const front=[]
  for(const x of [0,.2,.4,.6,.8])front.push([x+.021,x+.074,.12,2.12,0x5e4938,.23],[x+.09,x+.177,.76,2])
  edge(0,.12,2.24,0xb2a797,front)
  edge(1,.12,2.24,0x938b80)
  edge(2,.12,2.24,0x98948a,[.1,.3,.7,.9].map(x=>[x-.035,x+.035,1.45,1.94]))
  edge(3,.12,2.24,0x938b80,[[.37,.58,1,1.87]])
  belt(2.24,2.33,0x615447)
  course(2.33,0,2.33,.14,2.46,0x999890)
  course(2.33,.14,2.46,.51,h,0x92928a)
  course(2.33,.51,h,1,2.33,0x70716d)
}

// 1026 F，11/-107 反向，不据单季改坡；小进深暗顶，局部抬高通风帽。
function booth({h,p,box,edge,belt,cap,curb}){
  edge(0,0,4,0x918d82,[[.09,.61,.03,3.19,0x4c5652,.26],[.72,.91,0,2.27,0x554b40]])
  edge(1,0,4,0x878378,[[.2,.77,2.83,3.56]])
  edge(2,0,4,0x89877e)
  edge(3,0,4,0x928e81,[[.27,.61,1.1,2.38]])
  belt(4,4.19,0x666e68,'roof');cap(p,4.19,0x616d66)
  curb(box(.14,.56,.47,.82),4.19,h,0x788079)
}

// 1035 -48/-78，宽背阴坡；中厅深门洞，两侧成对槛窗，脊顶短平封瓦。
function court({h,edge,course}){
  edge(0,0,2.29,0xb7ae9c,[[.06,.2,.65,2],[.22,.36,.65,2],[.425,.575,0,2.2,0x594638,.46],[.64,.78,.65,2],[.8,.94,.65,2]])
  edge(1,0,2.29,0x9e998d,[[.62,.8,1.31,1.94]])
  edge(2,0,2.29,0xaaa596,[[.15,.3,1,1.98],[.68,.84,1,1.98]])
  edge(3,0,2.29,0x9e998d)
  course(2.29,0,2.29,.45,h,0x93968d)
  course(2.29,.45,h,.48,h,0x636860)
  course(2.29,.48,h,1,2.29,0x72766d)
}

// 1037 季差 -15/73，绿量较高，弱化坡差。深宅侧入，后坡近檐放缓。
function deep({h,belt,edge,course}){
  belt(0,.16,0x716e65)
  edge(0,.16,2.22,0xa19b8d,[[.08,.28,.81,1.92],[.41,.59,.81,1.92],[.72,.92,.81,1.92]])
  edge(1,.16,2.22,0xa9a193,[[.12,.26,.16,2.14,0x52473e,.32],[.5,.63,.87,1.96],[.68,.81,.87,1.96]])
  edge(2,.16,2.22,0x9e988d,[[.13,.25,1.28,1.92],[.75,.87,1.28,1.92]])
  edge(3,.16,2.22,0x928d82,[[.46,.56,1.48,1.94]])
  course(2.22,0,2.22,.53,h,0x72776f)
  course(2.22,.53,h,.83,2.43,0x7f847b)
  course(2.22,.83,2.43,1,2.22,0x777c74)
}

// 1029 边2共墙，-53/-121，明坡下设高门和两组窗，背坡短陡。
function workshop({h,edge,belt,course}){
  edge(0,0,3.31,0xb4ad9e,[[.05,.34,0,3.05,0x625b50,.3],[.44,.63,.92,2.64],[.7,.91,.92,2.64]])
  edge(1,0,3.31,0xa7a193,[[.24,.68,2.27,2.94]])
  edge(2,0,3.31,0x908c84)
  edge(3,0,3.31,0xaaa398,[[.46,.71,0,2.34,0x574a40]])
  belt(3.31,3.5,0x716759)
  course(3.5,0,3.5,.57,h,0xa7a79e)
  course(3.5,.57,h,1,3.5,0x73756f)
}

// 1028 边0共墙，-77/12 不稳定；背巷双入口，山墙高窗，靠共墙侧长缓坡。
function alley({h,edge,course}){
  edge(0,0,3.13,0x8e8a80)
  edge(1,0,3.13,0x9b968b,[[.36,.61,2.13,2.76]])
  edge(2,0,3.13,0xaea699,[[.06,.18,0,2.32,0x594b3c,.21],[.22,.44,.85,2.26],[.56,.78,.85,2.26],[.82,.94,0,2.32,0x594b3c,.21]])
  edge(3,0,3.13,0x989389,[[.16,.33,2,2.6],[.39,.56,2,2.6]])
  course(3.13,0,3.13,.59,h,0x797f77)
  course(3.13,.59,h,.93,3.23,0x686f69)
  course(3.13,.93,3.23,1,3.13,0x565b55)
}

// 1030 暗色大跨，49/-7；端部装卸口、两侧高采光带，双折脚坡。
function span({h,edge,belt,course}){
  const lights=[.06,.24,.42,.6,.78].map(x=>[x,x+.14,2.55,3.48])
  edge(0,0,3.72,0x979488,lights)
  edge(1,0,3.72,0xaaa498,[[.11,.48,0,3.52,0x4c5352,.45],[.67,.79,0,2.42,0x544a40]])
  edge(2,0,3.72,0x99968b,[[.05,.13,0,2.28,0x574e43],...lights.slice(1)])
  edge(3,0,3.72,0x908d82,[[.29,.69,1.6,3.12]])
  belt(3.72,3.87,0x555952)
  course(3.87,0,3.87,.1,4.06,0x484f4d)
  course(3.87,.1,4.06,.5,h,0x555c5a)
  course(3.87,.5,h,.9,4.06,0x616965)
  course(3.87,.9,4.06,1,3.87,0x565e59)
}

// 576 长楼 F，22/40；三层错位楼梯间、分段屋面，亮侧设退台机房。
function block({h,edge,belt,cap,box,curb}){
  for(const z of [0,3.3,6.6]){
    const row=[.04,.12,.2,.28,.46,.54,.62,.7,.78,.86].map(x=>[x,x+.055,z+.8,z+2.55])
    edge(0,z,z+3.12,0xb6b1a6,[...row.slice(0,4),[.36,.43,z+(z?.36:0),z+2.89,0x43545a,.39],...row.slice(4)])
    edge(1,z,z+3.12,0x99958c,[[.16,.31,z+.9,z+2.5],[.67,.82,z+.9,z+2.5]])
    edge(2,z,z+3.12,0xaca99f,row)
    edge(3,z,z+3.12,0xa19e94,[[.41,.55,z+(z?.67:0),z+2.65]])
    belt(z+3.12,z+3.3,0x85837c)
  }
  cap(box(0,0,1,.48),9.9,0x6d726f);cap(box(0,.48,1,1),9.9,0x828783)
  curb(box(.33,.55,.46,.88),9.9,h,0x939791)
}

// 575 近方 F，-13/-28；底层转角宽窗，上部连续实墙夹窄气窗，偏前采光台。
function square({h,p,edge,cap,belt,box,curb}){
  edge(0,0,3.32,0xb7afa3,[[.04,.31,.41,2.95],[.36,.62,.41,2.95],[.71,.9,0,3,0x394b51,.55]])
  edge(1,0,3.32,0xaaa398,[[.07,.26,.41,2.95],[.33,.52,.41,2.95],[.67,.78,0,2.3,0x544b41]])
  edge(2,0,3.32,0x98958d,[[.4,.63,.08,2.73,0x66635e]])
  edge(3,0,3.32,0x98958d)
  belt(3.32,3.53,0x766e63)
  for(const i of [0,1,2,3])edge(i,3.53,4.91,0xaaa69c,i%2?[]:[[.13,.43,3.91,4.54],[.57,.87,3.91,4.54]])
  cap(p,4.91,0x747576)
  curb(box(.19,.14,.84,.37),4.91,h,0x8d9294)
}

// 1031 纵向窄宅，-12/-2；近等色对坡，端间入户，长边三组窗。
function narrow({h,edge,belt,course}){
  edge(0,0,2.31,0xa49e91,[[.06,.24,.81,1.94],[.34,.52,.81,1.94],[.65,.92,.66,2.04]])
  edge(1,0,2.31,0xaba394,[[.18,.41,0,2.14,0x57493a,.29],[.56,.78,.97,1.94]])
  edge(2,0,2.31,0x9b978c,[[.21,.32,1.39,1.99],[.68,.79,1.39,1.99]])
  edge(3,0,2.31,0x958f83)
  belt(2.31,2.4,0x645b50)
  course(2.4,0,2.4,.5,h,0x7c7b76)
  course(2.4,.5,h,1,2.4,0x767570)
}

const designs=new Map([[1032,range],[1026,booth],[1035,court],[1037,deep],[1029,workshop],
  [1028,alley],[1030,span],[576,block],[575,square],[1031,narrow]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
