// 东四 faces[400..409]，原环 © OpenStreetMap contributors。沿用登记高度作顶点上限。
// 十环暴露位均为15；仍按位封闭共墙。G/F 是候选，以下分层、坡折、材质、开口均为推断。
// 双季短轴亮差只指导配色，不把阴影或绿量判为实测构造。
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
  const rect=(a,b,c,d)=>[uv(a,b),uv(c,b),uv(c,d),uv(a,d)]
  return {h,p,uv,panel,belt,cap,curb,edge,course,rect}
}


// 1144 暖灰 -1/-2，近对称缓折瓦坡，窄平脊；东侧双扇门与两间落窗。
function warm({edge,belt,course,h}){
  belt(0,.28,0x797368)
  edge(0,.28,3.23,0xbab0a0,[[.17,.28,1.64,2.45],[.69,.8,1.64,2.45]])
  edge(1,.28,3.23,0xb1a797,[[.4,.59,1.25,2.51]])
  edge(2,.28,3.23,0xc2b5a4,[[.08,.29,.78,2.62],[.41,.59,.28,2.85,0x594035,.26],[.71,.92,.78,2.62]])
  edge(3,.28,3.23,0xb1a797)
  belt(3.23,3.34,0x594e44)
  course(3.34,0,3.34,.48,h,0x99928b)
  course(3.34,.48,h,.52,h,0x706860)
  course(3.34,.52,h,1,3.34,0x979087)
}

// 1118 +13/+19，暗青偏脊，亮侧坡脚折缓，山墙入户。
function skew({edge,course,h}){
  edge(0,0,3.54,0x85867c,[[.09,.19,2.16,2.87],[.23,.33,2.16,2.87],[.73,.86,1.32,2.68]])
  edge(1,0,3.54,0x919289,[[.19,.49,0,2.47,0x473d34,.32],[.62,.81,1.49,2.28]])
  edge(2,0,3.54,0x98988b,[[.12,.36,.91,2.58],[.49,.62,.91,2.58],[.66,.79,.91,2.58]])
  edge(3,0,3.54,0x898a80)
  course(3.54,0,3.54,.43,h,0x555f5a)
  course(3.54,.43,h,.84,3.73,0x69736e)
  course(3.54,.84,3.73,1,3.54,0x747c75)
}

// 1145 +41/+17，绿量18可能遮阴；小平顶靠亮边设高压沿，卷门上留独立气窗区（侧墙）。
function booth({edge,cap,rect,p,curb,h}){
  edge(0,0,4.19,0x83867d,[[.18,.34,2.83,3.52]])
  edge(1,0,4.19,0x989a90,[[.26,.76,3.02,3.67]])
  edge(2,0,4.19,0xa3a599,[[.08,.65,.04,3.19,0x575e59,.21],[.73,.92,0,2.35,0x4a4038]])
  edge(3,0,4.19,0x858880)
  cap(p,4.19,0x68756d)
  curb(rect(0,.84,1,1),4.19,h,0x99a196)
  curb(rect(0,0,.04,.84),4.19,4.35,0x787f77)
}

// 1115 +8/+36，窄长三开间，深色挑檐下收口，脊后短陡面。
function bays({edge,belt,course,h}){
  belt(0,.15,0x66655d)
  edge(0,.15,3.31,0x989584,[[.12,.24,1.71,2.62],[.42,.51,1.71,2.62],[.77,.89,1.71,2.62]])
  edge(1,.15,3.31,0x8f8b80)
  edge(2,.15,3.31,0xaca795,[[.05,.22,.68,2.72],[.26,.34,.15,2.72,0x514438],[.4,.61,.71,2.72],[.68,.76,.15,2.72,0x514438],[.8,.95,.68,2.72]])
  edge(3,.15,3.31,0x908c83,[[.48,.69,2.31,2.89]])
  belt(3.31,3.52,0x52493f)
  course(3.52,0,3.52,.58,h,0x60625d)
  course(3.52,.58,h,1,3.52,0x7a7b74)
}

// 1116 -12/+27 反号，保守取等色两坡，中央窄脊座，五间中厅高门。
function longHall({edge,belt,course,rect,curb,h}){
  belt(0,.36,0x726d64)
  const back=[.07,.24,.31,.46,.64,.71,.88].map(x=>[x,x+.047,2.12,3.12])
  edge(0,.36,3.81,0xa7a295,back)
  edge(1,.36,3.81,0x969488,[[.58,.77,.36,2.64,0x504238]])
  edge(2,.36,3.81,0xb5ad9e,[[.04,.16,.92,3.11],[.24,.36,.92,3.11],[.443,.557,.36,3.41,0x50382d,.46],[.64,.76,.92,3.11],[.84,.96,.92,3.11]])
  edge(3,.36,3.81,0x999589,[[.22,.37,1.52,2.75],[.63,.78,1.52,2.75]])
  course(3.81,0,3.81,.46,5.27,0x767870)
  course(3.81,.46,5.27,.54,5.27,0x696b65)
  course(3.81,.54,5.27,1,3.81,0x797b74)
  curb(rect(.021,.475,.979,.525),5.27,h,0x555650)
}

// 366 -4/-10，低矮灰瓦房，南面偏门连窗，北面只留高缝。
function low({edge,course,h}){
  edge(0,0,2.38,0xaaa496,[[.08,.19,0,2.14,0x513d32,.19],[.21,.4,.7,2.1],[.55,.72,.85,2.03],[.76,.92,.85,2.03]])
  edge(1,0,2.38,0x908c81)
  edge(2,0,2.38,0x969387,[[.33,.44,1.63,2.04],[.61,.72,1.63,2.04]])
  edge(3,0,2.38,0x999588)
  course(2.38,0,2.38,.51,h,0x747877)
  course(2.38,.51,h,1,2.38,0x696e6d)
}

// 374 -21/-3，红褐长翼，东侧分户、西侧两组通风窗，浅折坡脚。
function wing({edge,belt,course,h}){
  belt(0,.12,0x675b53)
  const east=[]
  for(const x of [.035,.23,.445,.686,.852])east.push([x,x+.035,.12,2.17,0x54392f,.18],[x+.048,x+.118,.74,2.02])
  edge(0,.12,2.34,0xb49983,east)
  edge(1,.12,2.34,0xa68d7d,[[.14,.28,.82,1.96],[.72,.86,.82,1.96]])
  edge(2,.12,2.34,0x998577,[.09,.16,.23,.68,.75,.82].map(x=>[x,x+.046,1.34,2.03]))
  edge(3,.12,2.34,0x998173,[[.43,.57,.12,2.16,0x483a33]])
  course(2.34,0,2.34,.14,2.46,0x876e60)
  course(2.34,.14,2.46,.48,h,0x7f6a60)
  course(2.34,.48,h,1,2.34,0x705c53)
}

// 365 -39/-12，宽跨浅红两坡，南墙两处宽门分隔工作窗，西端大口。
function span({edge,belt,course,h}){
  edge(0,0,2.37,0xc0a897,[[.045,.14,.66,2.04],[.18,.27,0,2.23,0x624e42,.28],[.32,.39,.86,2.04],[.42,.49,.86,2.04],[.52,.59,.86,2.04],[.67,.78,0,2.23,0x624e42,.28],[.83,.95,.66,2.04]])
  edge(1,0,2.37,0xb29c8b,[[.29,.68,0,2.29,0x605855,.3]])
  edge(2,0,2.37,0xaa9689,[.07,.21,.44,.58,.78,.86].map(x=>[x,x+.058,1.56,2.11]))
  edge(3,0,2.37,0xb29986)
  belt(2.37,2.47,0x705b50)
  course(2.47,0,2.47,.53,h,0xa38f85)
  course(2.47,.53,h,.56,3.07,0x806c63)
  course(2.47,.56,3.07,1,2.47,0x89736c)
}

// 358 蓝灰平屋面 +12/-63 不判坡；推断七层，入口通高玻璃、偏轴楼梯与退台设备间。
function block({edge,belt,rect,p,cap,curb,h}){
  belt(0,.24,0x777c80)
  for(let i=0;i<7;i++){
    const z=.24+i*3.12,t=z+2.96
    const lights=(xs,w)=>xs.map(x=>[x,x+w,z+.82,z+2.52,0x536574,.16])
    edge(0,z,t,0xc2c4c3,[...lights([.04,.13,.22,.31],.062),i?[.435,.565,z+.44,z+2.73]:[.417,.583,z,z+2.86,0x374955,.64],...lights([.63,.72,.81,.9],.062)])
    edge(1,z,t,0xadb2b4,lights([.08,.19,.39,.5,.7,.81],.078))
    edge(2,z,t,0xb9bec1,[...lights([.05,.14],.06),[.26,.31,z+.23,z+2.81],...lights([.37,.46,.55,.64,.73,.82,.91],.057)])
    edge(3,z,t,0xaeb3b6,[...lights([.05,.15,.25,.35,.45,.55],.069),i?[.75,.81,z+.88,z+2.52]:[.72,.8,z,z+2.53,0x46515c,.31]])
    belt(t,t+.16,0x8b939a)
  }
  belt(22.08,22.39,0x747f8e,'roof');cap(p,22.39,0x909aaf)
  curb(rect(.61,.69,.86,.91),22.39,h,0x737f93)
  curb(rect(.14,.12,.47,.24),22.39,22.84,0xaab3c4)
  curb(rect(.1,.37,.19,.48),22.39,23.03,0x86929d)
}

// 1119 +22/-39，细条平顶，背墙无窗，前廊式连续门面，一端局部抬升。
function strip({edge,belt,cap,curb,rect,p,h}){
  edge(0,0,3.84,0xa19785,[[.06,.18,0,2.53,0x54473b,.19],[.21,.48,.79,2.54],[.52,.74,.79,2.54],[.8,.94,0,2.53,0x50473e,.19]])
  edge(1,0,3.84,0x938877)
  edge(2,0,3.84,0x898070)
  edge(3,0,3.84,0x988f7f,[[.22,.76,2.56,3.19]])
  belt(3.84,4.02,0x61594d,'roof');cap(p,4.02,0x827b6d)
  curb(rect(0,0,.235,1),4.02,h,0x938875)
  curb(rect(.235,0,1,.1),4.02,4.24,0x70685a)
}

const designs=new Map([[1144,warm],[1118,skew],[1145,booth],[1115,bays],[1116,longHall],
  [366,low],[374,wing],[365,span],[358,block],[1119,strip]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
