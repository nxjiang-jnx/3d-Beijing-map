// 东四 faces[380..389]，轮廓 © OpenStreetMap contributors。高度沿用登记估值。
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
  return {h,p,uv,surface,panel,belt,cap,curb,edge,course}
}

// 455 F -24/+5：20×3 米浅亮长条，边2共墙；推断连续后压墙，前排两铺夹窄门。
function strip({h,p,edge,belt,cap,curb,uv}){
  edge(0,0,3.86,0xb3aea3,[[.04,.13,0,2.84,0x524942,.3],[.15,.36,.54,2.84],[.43,.49,0,2.37,0x574335],[.56,.79,.76,2.72],[.82,.95,0,2.72,0x606867,.24]])
  edge(1,0,3.86,0xa29d91,[[.27,.74,2.31,3.19]])
  edge(2,0,3.86,0x89857e);edge(3,0,3.86,0xa29d91)
  belt(3.86,4.2,0x777975);cap(p,4.2,0xa4aaab)
  curb([uv(0,.91),uv(1,.91),p[2],p[3]],4.2,h,0x919596)
}
// 369 G +25/+90：边2贴邻无窗；推断浅色短后坡、前檐小折面，入口转向山墙。
function endEntry({h,edge,course}){
  const z=3.43
  edge(0,0,z,0xaaa493,[[.14,.32,.97,2.52],[.36,.54,.97,2.52],[.71,.87,1.68,2.52]])
  edge(1,0,z,0x938d81,[[.23,.57,0,2.47,0x453931,.31]])
  edge(2,0,z,0x928d84);edge(3,0,z,0x999487,[[.4,.64,2.13,2.84]])
  course(z,0,z,.12,3.55,0x787f81);course(z,.12,3.55,.58,h,0x858d90)
  course(z,.58,h,1,z,0xbac0bb)
}
// 368 F +56/-1：近方形，亮差不稳定；推断退台方顶天窗，下设厚窗台。
function lantern({h,p,belt,edge,cap,curb,uv}){
  belt(0,.48,0x746b60)
  edge(0,.48,3.81,0xaba293,[[.16,.42,1,2.88],[.58,.84,1,2.88]])
  edge(1,.48,3.81,0x9b9386,[[.1,.25,2.24,3.04]])
  edge(2,.48,3.81,0x999488)
  edge(3,.48,3.81,0xa59d90,[[.12,.31,1.2,2.66],[.53,.79,.48,2.92,0x514436,.32]])
  cap(p,3.81,0x80817d)
  const light=[uv(.26,.34),uv(.7,.34),uv(.7,.76),uv(.26,.76)]
  belt(3.81,4.05,0x736e65,'roof',light);belt(4.05,4.48,0x596c70,'roof',light)
  curb(light,4.48,h,0xa7aaa6)
}
// 451 G +4/-6：两坡近等亮，推断对称缓坡宽脊、通长檐枋和三开间正房。
function centralHall({h,edge,belt,course}){
  edge(0,0,2.93,0xb2a898,[[.08,.29,.79,2.56],[.4,.6,0,2.72,0x573e31,.42],[.71,.92,.79,2.56]])
  edge(1,0,2.93,0x958e82,[[.39,.61,1.66,2.45]])
  edge(2,0,2.93,0x9d968b,[[.16,.27,1.85,2.49],[.73,.84,1.85,2.49]])
  edge(3,0,2.93,0x958e82)
  belt(2.93,3.14,0x625448)
  course(3.14,0,3.14,.487,h,0x878782);course(3.14,.487,h,.513,h,0x6e6c66)
  course(3.14,.513,h,1,3.14,0x82837f)
}
// 450 F -14/+25：登记低屋，推断边1留低跨卸货区，内侧主跨升半米。
function loading({h,p,edge,cap,curb,uv}){
  edge(0,0,2.61,0x9b978e,[[.07,.14,0,2.19,0x54483a],[.21,.39,1.48,2.24],[.44,.62,1.48,2.24]])
  edge(1,0,2.61,0x86857c)
  edge(2,0,2.61,0xaaa294,[[.04,.24,0,2.41,0x515856,.39],[.38,.52,.95,2.13],[.57,.71,.95,2.13],[.83,.9,0,2.19,0x453d34]])
  edge(3,0,2.61,0x99968d,[[.16,.41,1.75,2.31]])
  const a=uv(.71,0),b=uv(.71,1)
  cap([a,p[1],p[2],b],2.61,0x70736f);curb([p[0],a,b,p[3]],2.61,h,0x80847f)
}
// 371 F +68/-40：斜置小屋，季差反转不据此定坡；推断深灰平盖，入口端凸起横梁。
function oblique({h,p,edge,cap,uv,curb,belt}){
  edge(0,0,3.94,0x978d7d,[[.14,.31,.88,2.6],[.36,.53,.88,2.6],[.69,.89,0,2.57,0x463529,.23]])
  edge(1,0,3.94,0x8f877c,[[.28,.67,2.76,3.47]])
  edge(2,0,3.94,0x948e82);edge(3,0,3.94,0x888377,[[.48,.78,1.4,2.47]])
  belt(3.94,4.19,0x60605b,'roof');cap(p,4.19,0x737874)
  curb([uv(.66,0),uv(.92,0),uv(.92,.34),uv(.66,.34)],4.19,h,0x898982)
}
// 1152 G +102/+2：窄进深，强差仅一季；推断偏脊、亮侧缓收檐，檐下连气窗。
function highEave({h,edge,course}){
  const z=3.58
  edge(0,0,z,0x9b9589,[[.11,.28,0,2.36,0x484036],[.47,.84,1.22,2.53]])
  edge(1,0,z,0x92897e);edge(3,0,z,0x938d82,[[.21,.43,1.55,2.57]])
  edge(2,0,z,0xb2ab9a,[[.08,.36,2.48,3.16],[.39,.63,2.48,3.16],[.66,.92,2.48,3.16]])
  course(z,0,z,.43,h,0x777975);course(z,.43,h,.84,3.76,0x9a9890)
  course(z,.84,3.76,1,z,0xaaa89f)
}
// 1154 G +40/-13：本组最亮，推断浅灰板顶、偏置平脊盖板与双户错宽门。
function palePair({h,edge,belt,course}){
  belt(0,.17,0x79746a)
  edge(0,.17,3.32,0xbfb6a8,[[.06,.18,.17,2.67,0x605042,.25],[.23,.43,.94,2.67],[.54,.76,.86,2.61],[.79,.95,.17,2.61,0x554638,.36]])
  edge(1,.17,3.32,0xaea598,[[.32,.55,1.11,2.45]])
  edge(2,.17,3.32,0xb3ada2,[[.12,.21,2.05,2.84],[.26,.35,2.05,2.84],[.69,.87,2.05,2.84]])
  edge(3,.17,3.32,0xaaa293)
  course(3.32,0,3.32,.51,4.46,0xa09d9a);course(3.32,.51,4.46,.54,h,0xbcbab3)
  course(3.32,.54,h,.57,4.46,0xc2bfb9);course(3.32,.57,4.46,1,3.32,0xb2afab)
}
// 1147 G +1/+4：暗且带植被标记，不推断材质；登记仅3.1米，取极缓双坡，长面分仓。
function lowRange({h,edge,course,belt}){
  edge(0,0,2.38,0x938d80,[[.05,.19,0,2.19,0x504f48,.29],[.23,.32,1.45,2.13],[.39,.55,0,2.19,0x485050,.33],[.62,.71,1.45,2.13],[.78,.94,0,2.19,0x54534c,.29]])
  edge(1,0,2.38,0x807e75,[[.68,.8,0,2.06,0x453b34]])
  edge(2,0,2.38,0x89867d,[[.1,.28,1.63,2.16],[.42,.6,1.63,2.16],[.73,.91,1.63,2.16]])
  edge(3,0,2.38,0x868279)
  belt(2.38,2.51,0x565955);course(2.51,0,2.51,.5,h,0x616662);course(2.51,.5,h,1,2.51,0x656b67)
}
// 1151 G +47/+14：两季末坡均亮；推断短亮坡、暗侧两段起坡，山墙偏门配窄侧光。
function sideLight({h,edge,course}){
  const z=3.07
  edge(0,0,z,0x928878,[[.17,.41,1.26,2.41],[.57,.81,1.26,2.41]])
  edge(1,0,z,0x9e9486,[[.15,.37,0,2.49,0x563f30,.33],[.4,.48,.4,2.49],[.65,.85,1.02,2.49]])
  edge(2,0,z,0xaaa18f,[[.09,.29,.83,2.64],[.34,.54,.83,2.64],[.59,.79,.83,2.64]])
  edge(3,0,z,0x8f897d,[[.39,.54,2.12,2.7]])
  course(z,0,z,.17,3.31,0x63635e);course(z,.17,3.31,.56,h,0x706e67)
  course(z,.56,h,1,z,0x8e8b80)
}
const designs=new Map([[455,strip],[369,endEntry],[368,lantern],[451,centralHall],[450,loading],
  [371,oblique],[1152,highEave],[1154,palePair],[1147,lowRange],[1151,sideLight]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
