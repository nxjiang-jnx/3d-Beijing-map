// 东四 faces[180..189]，原轮廓 © OpenStreetMap contributors。保留登记高度和边序。
// F/G 与两季短轴亮差仅为线索；以下体量分段、构造、开口和用材均为推断。
// 与 Individual0 相同的局部绘图原语，u 沿边0，v 指向边2。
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


// 590 F -5/-46 暖褐方院房：边1共墙封死，背侧暗低台与前侧高平顶相接。
function party({edge,uv,p,h,cap,panel}){
  const z=3.97,a=uv(0,.64),b=uv(1,.64)
  edge(0,0,z,0xad9583,[[.1,.27,.04,2.49,0x573f36,.26],[.42,.8,.9,2.53]])
  edge(1,0,z,0x967e72)
  edge(2,0,z,0x98867d,[[.21,.42,2.37,3.12]])
  edge(3,0,z,0xa58e80,[[.53,.65,1.14,2.4],[.7,.82,1.14,2.4]])
  cap([a,b,p[2],p[3]],z,0x756861)
  panel(a,p[0],z,h,0x967e72);panel(p[0],p[1],z,h,0xa38a7a)
  panel(p[1],b,z,h,0x967e72);panel(b,a,z,h,0x826f65)
  cap([p[0],p[1],b,a],h,0xa58c7e)
}

// 601 F 缺测，深灰折尺：两翼沿凹角分缝，短翼低顶；内角两侧分设入口。
function elbow({edge,p,h,cap,panel}){
  const z=3.82,q=lerp(p[5],p[4],.64)
  edge(0,0,z,0x888783,[[.13,.45,.93,2.5],[.72,.86,.05,2.44,0x51463d,.3]])
  edge(1,0,z,0x928f87,[[.12,.31,.04,2.29,0x484641],[.53,.84,1.1,2.3]])
  edge(2,0,z,0x888783,[[.34,.61,2.15,2.81]])
  edge(3,0,z,0x817f79,[[.09,.23,1.76,2.64],[.38,.52,1.76,2.64]])
  edge(4,0,z,0x807f7b,[[.45,.56,1.1,2.86],[.61,.72,1.1,2.86],[.77,.88,1.1,2.86]])
  edge(5,0,z,0x888783)
  cap([p[1],p[2],p[3],p[4],q],z,0x666865)
  const high=[p[0],p[1],q,p[5]]
  high.forEach((a,i)=>panel(a,high[(i+1)%4],z,h,0x777773))
  cap(high,h,0x7a7c78)
}

// 591 G +3/0 低反差斜置小屋，等坡宽脊，山墙偏门，长面连窗。
function oblique({edge,belt,course,h}){
  belt(0,.28,0x565855)
  edge(0,.28,3.54,0x898b83,[[.18,.47,.96,2.47],[.5,.79,.96,2.47]])
  edge(1,.28,3.54,0x81847d,[[.51,.8,.28,2.51,0x493d33,.21]])
  edge(2,.28,3.54,0x83847f);edge(3,.28,3.54,0x81847d,[[.42,.58,2.18,2.86]])
  course(3.54,0,3.54,.47,h,0x6e726d);course(3.54,.47,h,.53,h,0x868881)
  course(3.54,.53,h,1,3.54,0x72756f)
}

// 603 G +47/-6 带绿采样，季差反转，不作强阴阳坡；高厅折檐、中央深门及气窗。
function courtHall({edge,belt,course,h}){
  belt(0,.32,0x696861)
  edge(0,.32,3.58,0xaaa597,[[.07,.21,.91,2.72],[.25,.37,.91,2.72],[.43,.57,.32,3.03,0x523a2c,.46],[.63,.75,.91,2.72],[.79,.93,.91,2.72]])
  edge(1,.32,3.58,0x9b998f,[[.26,.38,2.44,3.13],[.62,.74,2.44,3.13]])
  edge(2,.32,3.58,0x989588,[[.14,.34,1.53,2.58],[.66,.86,1.53,2.58]])
  edge(3,.32,3.58,0x99968d)
  belt(3.58,3.8,0x56493e,'roof')
  course(3.8,0,3.8,.16,4.08,0x777972);course(3.8,.16,4.08,.49,h,0x85867e)
  course(3.8,.49,h,.86,4.02,0x95958c);course(3.8,.86,4.02,1,3.8,0xa09e93)
}

// 602 F -26/+39 暖亮平房，季差相反；屋中偏东条形采光台，南侧两处宽门。
function lantern({edge,belt,uv,p,cap,curb,h}){
  edge(0,0,3.93,0xb39b89,[[.12,.28,2.18,2.97],[.53,.85,2.18,2.97]])
  edge(1,0,3.93,0xad9788,[[.31,.65,1.04,2.36]])
  edge(2,0,3.93,0xb8a18f,[[.08,.32,.07,2.92,0x66544a,.34],[.38,.62,.07,2.92,0x66544a,.34],[.74,.91,1.13,2.49]])
  edge(3,0,3.93,0xa48e80)
  cap(p,3.93,0xa69083)
  const box=[uv(.13,.36),uv(.67,.36),uv(.67,.62),uv(.13,.62)]
  belt(3.93,4.45,0x667574,'roof',box);curb(box,4.45,h,0xc1aca0)
}

// 604 G +16/+56 末坡显亮，偏脊长明坡，入口转至亮侧，暗侧高窗。
function brightSlope({edge,course,h,belt}){
  edge(0,0,3.09,0x98958e,[[.19,.36,1.85,2.57],[.43,.6,1.85,2.57],[.67,.84,1.85,2.57]])
  edge(1,0,3.09,0xa49c92,[[.68,.81,.04,2.22,0x514436]])
  edge(2,0,3.09,0xb0a599,[[.09,.35,.82,2.45],[.42,.55,.03,2.62,0x533e32,.35],[.62,.89,.82,2.45]])
  edge(3,0,3.09,0x99958d,[[.34,.59,1.07,2.29]])
  belt(3.09,3.24,0x746c62)
  course(3.24,0,3.24,.39,h,0x797975);course(3.24,.39,h,.92,3.32,0xa19d95)
  course(3.24,.92,3.32,1,3.24,0xb1aaa0)
}

// 605 G +12/-24 低长排，换季反向；缓坡双坡顶中段浅色补瓦，分户错门。
function longCourt({edge,belt,uv,surface,h}){
  const z=2.46
  belt(0,.1,0x6d6964)
  edge(0,.1,z,0xada297,[[.04,.14,.76,2],[.17,.21,.1,2.2,0x56483c],[.29,.33,.1,2.2,0x56483c],[.36,.46,.76,2],[.55,.66,.76,2],[.69,.73,.1,2.2,0x56483c],[.8,.84,.1,2.2,0x56483c],[.87,.96,.76,2]])
  edge(1,.1,z,0xa09990,[[.35,.63,1.42,2.06]])
  edge(2,.1,z,0x9c958c,[[.07,.18,1.31,2.07],[.33,.44,1.31,2.07],[.49,.53,.1,2.17,0x534339],[.62,.74,1.31,2.07],[.84,.94,1.31,2.07]])
  edge(3,.1,z,0xa09990)
  const at=(u,v)=>[...uv(u,v),v===.51?h:z]
  for(const [a,b,c,d] of [[0,.46,0x99938f,0x8e8984],[.46,.58,0xb2aaa2,0xa59f97],[.58,1,0x99938f,0x8e8984]]){
    surface([at(a,0),at(b,0),at(b,.51),at(a,.51)],c)
    surface([at(a,.51),at(b,.51),at(b,1),at(a,1)],d)
  }
  surface([at(0,1),at(0,0),at(0,.51)],0xa09990,'building')
  surface([at(1,0),at(1,1),at(1,.51)],0xa09990,'building')
}

// 592 F -21/-1 暗端窄压边，方形小铺，转角橱窗与侧后勤门。
function corner({edge,belt,p,uv,cap,curb,h}){
  belt(0,.14,0x675f57)
  edge(0,.14,4.08,0xa39788,[[.11,.28,.14,2.75,0x534037,.25],[.35,.93,.64,2.84,0x43545a,.18]])
  edge(1,.14,4.08,0xa39788,[[.07,.49,.64,2.84,0x43545a,.18],[.72,.84,2.16,2.85]])
  edge(2,.14,4.08,0x958b80,[[.58,.76,.14,2.39,0x54493f]])
  edge(3,.14,4.08,0x93897f)
  belt(4.08,4.29,0x645d52,'roof');cap(p,4.29,0x8e877d)
  curb([uv(0,.91),uv(1,.91),p[2],p[3]],4.29,h,0x76736d)
}

// 594 G -28/+30 季差抵消，低矮通长仓，窄凸脊；两端装卸，长墙成组通风。
function store({edge,course,h}){
  edge(0,0,2.37,0x928d84,[[.08,.16,1.51,2.04],[.2,.28,1.51,2.04],[.72,.8,1.51,2.04],[.84,.92,1.51,2.04]])
  edge(1,0,2.37,0x968d80,[[.24,.73,.03,2.22,0x545755,.28]])
  edge(2,0,2.37,0x9c9488,[[.14,.26,1.16,1.96],[.42,.47,.04,2.15,0x534438],[.52,.64,1.16,1.96],[.78,.9,1.16,1.96]])
  edge(3,0,2.37,0x928a80,[[.18,.54,.03,2.18,0x55544f,.25],[.67,.82,.89,1.93]])
  course(2.37,0,2.37,.48,2.99,0x82807c);course(2.37,.48,2.99,.5,h,0xaaa49b)
  course(2.37,.5,h,.52,2.99,0x969288);course(2.37,.52,2.99,1,2.37,0x87847e)
}

// 598 G -16/-33 极窄带房，末坡较暗且陡，通高墙上设连续分段气窗，下部三间。
function strip({edge,belt,course,h}){
  edge(0,0,2.79,0xa3988d,[[.05,.13,.05,2.32,0x604737],[.16,.29,.91,2.21],[.37,.46,.05,2.32,0x604737],[.49,.61,.91,2.21],[.69,.83,.91,2.21],[.86,.94,.05,2.32,0x604737]])
  edge(1,0,2.79,0x958c83);edge(2,0,2.79,0x91877c);edge(3,0,2.79,0x958c83)
  belt(2.79,2.96,0x6b6056)
  edge(0,2.96,3.77,0xab9e90,[[.05,.29,3.08,3.6],[.37,.61,3.08,3.6],[.69,.94,3.08,3.6]])
  edge(1,2.96,3.77,0x958c83);edge(2,2.96,3.77,0x91877c);edge(3,2.96,3.77,0x958c83)
  course(3.77,0,3.77,.59,h,0x9f988f);course(3.77,.59,h,1,3.77,0x79746f)
}

const designs=new Map([[590,party],[601,elbow],[591,oblique],[603,courtHall],[602,lantern],
  [604,brightSlope],[605,longCourt],[592,corner],[594,store],[598,strip]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
