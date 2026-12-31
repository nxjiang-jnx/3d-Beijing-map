// 东四 faces[120..129]，轮廓 © OpenStreetMap contributors (ODbL)。
// 1038 沿用登记高度，其余为估高。十环均为 mask=15，未标共墙，仍按位限制开口。
// G/F 和沿 v 的双季亮度差仅作证据。以下坡折、分层、材料及全部开口均为推断。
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
  const cap=(ring,z,c)=>shop.horizontal('plain',ring,z,c,'roof')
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
  function block(u,v,s,w,z,t,c,top){
    const ring=[uv(u,v),uv(s,v),uv(s,w),uv(u,w)]
    shop.wall('plain',ring,z,t-z,c,'roof')
    cap(ring,t,top)
  }
  return {h,p,uv,panel,cap,block,edge,course}
}

// 112 F +9/+104，方院房，强反光仅见一季，后段用低矮浅色罩而不增层。
function square({edge,h,p,cap,block}){
  const z=h-.38
  edge(0,0,z,0xa59c89,[[.12,.29,.06,2.52,0x543e31,.28],[.41,.83,.93,2.55]])
  edge(1,0,z,0x999385,[[.46,.59,2.56,3.31],[.63,.76,2.56,3.31]])
  edge(2,0,z,0xa59c89,[[.32,.63,1.45,2.64]])
  edge(3,0,z,0x999385)
  cap(p,z,0x66685f)
  block(.09,.62,.92,.94,z,h,0x83837b,0xafafa5)
}

// 773 G -1/-24，21米长排房，浅青灰缓折坡、宽脊，沿长边分两组入口。
function range({edge,h,course}){
  const z=3.65,c=0xb7b4a9
  edge(0,0,z,c,[[.04,.15,.75,2.66],[.19,.25,.08,2.78,0x574338,.24],
    [.29,.41,.75,2.66],[.48,.61,.86,2.66],[.67,.73,.08,2.78,0x574338,.24],[.78,.95,.86,2.66]])
  edge(1,0,z,c,[[.36,.6,1.45,2.83]])
  edge(2,0,z,c,[.08,.31,.56,.79].map(x=>[x,x+.13,1.83,2.75]))
  edge(3,0,z,c,[[.14,.28,.1,2.34,0x655344]])
  course(z,0,z,.15,4.02,0x858e91)
  course(z,.15,4.02,.48,h,0x919b9e)
  course(z,.48,h,.51,h,0x515759)
  course(z,.51,h,.88,3.96,0x778285)
  course(z,.88,3.96,1,z,0x697476)
}

// 774 G +33/+19，暗瓦短屋，背坡偏亮，山墙深门，檐下保留实墙带。
function dark({edge,h,course}){
  const z=3.19
  edge(0,0,z,0x928c81,[[.17,.37,1.13,2.38],[.59,.79,1.13,2.38]])
  edge(1,0,z,0x847e74,[[.29,.64,.04,2.56,0x453932,.32]])
  edge(2,0,z,0x928c81,[[.1,.44,.82,2.29],[.54,.88,.82,2.29]])
  edge(3,0,z,0x847e74)
  course(z,0,z,.46,h,0x4e5855)
  course(z,.46,h,.82,3.54,0x737b78)
  course(z,.82,3.54,1,z,0x646d69)
}

// 772 F -6/+2，窄条附房，平整暖灰面，两端压边，单侧大门。
function strip({edge,h,p,cap,block}){
  const z=h-.19
  edge(0,0,z,0xb1a18e,[[.1,.52,.03,3.01,0x625246,.19],[.69,.9,1.53,2.48]])
  edge(1,0,z,0xa39585)
  edge(2,0,z,0xb1a18e,[[.23,.72,3.08,3.65]])
  edge(3,0,z,0xa39585,[[.32,.64,2.06,2.83]])
  cap(p,z,0x847b72)
  for(const u of [0,.965])block(u,0,u+.035,1,z,h,0x756b61,0xaaa092)
}

// 771 F -22/-11，近方形，浅色前平台接较暗退台，台阶立面采光。
function terrace({edge,h,p,uv,panel,cap}){
  const z=3.49,a=uv(0,.38),b=uv(1,.38),c=0xada99f
  edge(0,0,z,c,[[.08,.29,.65,2.53],[.38,.59,.05,2.72,0x493f37,.38],[.68,.89,.65,2.53]])
  edge(1,0,z,c,[[.49,.83,1.25,2.58]])
  edge(2,0,z,c,[[.15,.26,1.92,2.73],[.72,.83,1.92,2.73]])
  edge(3,0,z,c,[[.17,.31,.08,2.39,0x58493a]])
  cap([p[0],p[1],b,a],z,0x898c89)
  panel(a,b,z,3.74,c);panel(a,b,3.74,4.33,0x495855);panel(a,b,4.33,h,c)
  panel(b,p[2],z,h,c);panel(p[2],p[3],z,h,c);panel(p[3],a,z,h,c)
  cap([a,b,p[2],p[3]],h,0x696c6b)
}

// 101 F -1/-27，长窄进深，平顶沿背侧设暗色挡水坎；两宽间夹窄间。
function gallery({edge,h,p,cap,block}){
  const z=h-.32,c=0x999588
  edge(0,0,z,c,[[.05,.24,1,2.76],[.27,.35,.06,2.82,0x584637,.21],[.44,.55,1.52,2.62],
    [.65,.73,.06,2.82,0x584637,.21],[.76,.95,1,2.76]])
  edge(1,0,z,c,[[.22,.69,1.91,2.8]])
  edge(2,0,z,c,[.11,.37,.62,.85].map(x=>[x,x+.068,2.74,3.39]))
  edge(3,0,z,c)
  cap(p,z,0x707672)
  block(0,.93,1,1,z,h,0x555954,0x60645f)
}

// 100 G -15/-38，小跨偏脊，亮侧短陡坡，暗侧低檐，端部入户。
function bay({edge,h,course}){
  const z=3.32
  edge(0,0,z,0xaaa38e,[[.23,.72,.87,2.44]])
  edge(1,0,z,0x938e81,[[.16,.45,.07,2.39,0x4d3e34,.23],[.59,.79,1.54,2.31]])
  edge(2,0,z,0xaaa38e,[[.26,.45,1.82,2.53]])
  edge(3,0,z,0x938e81)
  course(z,0,z,.41,h,0x818373)
  course(z,.41,h,1,z,0x565b52)
}

// 770 G -10/-41，暖灰三开间，前坡挑檐段缓、后坡深，脊上窄平收口。
function court({edge,h,course}){
  const z=3.08,c=0xb6a793
  edge(0,0,z,c,[[.07,.29,.63,2.36],[.42,.56,.04,2.57,0x653f2e,.31],[.68,.93,.63,2.36]])
  edge(1,0,z,c,[[.41,.56,2,2.56]])
  edge(2,0,z,c,[[.17,.32,1.29,2.28],[.71,.86,1.29,2.28]])
  edge(3,0,z,c,[[.63,.82,.09,2.17,0x5e5042]])
  course(z,0,z,.18,3.41,0x92877b)
  course(z,.18,3.41,.51,h,0x9f978e)
  course(z,.51,h,.535,h,0x625d55)
  course(z,.535,h,1,z,0x706a64)
}

// 1038 G -31/-48，高度仅3.1米，低墙浅坡，明暗分界明确，低门配矮窗。
function low({edge,h,course}){
  const z=2.37,c=0x978e7f
  edge(0,0,z,c,[[.05,.18,.72,1.94],[.22,.36,.72,1.94],[.42,.51,.02,2.1,0x514135,.16],
    [.58,.73,.69,1.94],[.79,.94,.69,1.94]])
  edge(1,0,z,c)
  edge(2,0,z,c,[[.07,.15,.04,2,0x574941],[.32,.44,1.41,1.93],[.68,.8,1.41,1.93]])
  edge(3,0,z,c,[[.38,.62,1.11,1.91]])
  course(z,0,z,.49,h,0x909489)
  course(z,.49,h,.54,3.06,0x656860)
  course(z,.54,3.06,1,z,0x555b54)
}

// 1039 G +15/-18，季差反号，不指定强阴阳坡；窄跨高墙，双间错开门窗。
function pair({edge,h,course}){
  const z=3.72,c=0xaca597
  edge(0,0,z,c,[[.12,.29,2.18,3.02],[.62,.87,2.18,3.02]])
  edge(1,0,z,c,[[.29,.68,1.21,2.58]])
  edge(2,0,z,c,[[.06,.16,.04,2.51,0x59463a,.19],[.2,.39,.9,2.49],
    [.52,.74,.78,2.61],[.79,.93,.04,2.68,0x59463a,.26]])
  edge(3,0,z,c)
  course(z,0,z,.44,4.49,0x797a74)
  course(z,.44,4.49,.5,h,0x61625c)
  course(z,.5,h,.56,4.49,0x666761)
  course(z,.56,4.49,1,z,0x767972)
}

const designs=new Map([[112,square],[773,range],[774,dark],[772,strip],[771,terrace],
  [101,gallery],[100,bay],[770,court],[1038,low],[1039,pair]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
