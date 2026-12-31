// 东四 faces[220..229]，原环 © OpenStreetMap contributors (ODbL)。
// 登记高度均为估值；G/F 为候选，双季差仅辅助判断明暗。以下体量、坡折、材质和开口均为推断。
// u 顺原边0，v 走向边2。沿用 individual0 的单边凹口及单坡段几何，mask 零位封墙。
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

// 783 长院房，+10/-37 反号：浅灰双坡，不固定强阴影。前后缓檐，中央门与两侧窗组。
function range({h,belt,edge,course}){
  belt(0,.16,0x77746b)
  edge(0,.16,3.32,0xb6ab98,[[.06,.19,.92,2.6],[.21,.33,.92,2.6],[.43,.56,.16,2.84,0x594438,.31],[.68,.81,.92,2.6],[.83,.95,.92,2.6]])
  edge(1,.16,3.32,0xa49d91)
  edge(2,.16,3.32,0xada597,[[.13,.27,1.85,2.54],[.7,.85,1.85,2.54]])
  edge(3,.16,3.32,0xa49d91,[[.32,.6,1.3,2.36]])
  course(3.32,0,3.32,.12,3.49,0x777772)
  course(3.32,.12,3.49,.5,h,0x92918a)
  course(3.32,.5,h,.89,3.47,0x898984)
  course(3.32,.89,3.47,1,3.32,0x72736f)
}

// 798 斜置近方，-15/+13：灰绿平顶，推断角部退台小间，宽门转侧窗。
function corner({h,p,edge,cap,rect,curb}){
  edge(0,0,3.74,0xaaa496,[[.1,.54,.04,2.96,0x555953,.23],[.68,.89,1.22,2.48]])
  edge(1,0,3.74,0xb4aea0,[[.09,.31,1.22,2.48],[.38,.6,1.22,2.48]])
  edge(2,0,3.74,0x99968c)
  edge(3,0,3.74,0xa29e92,[[.23,.38,.06,2.29,0x605246]])
  cap(p,3.74,0x797e79)
  curb(rect(.08,.46,.49,.93),3.74,4.47,0x92948b)
  curb(rect(.08,.46,.49,.93),4.47,h,0x696f6c)
}

// 799 -13/-16，同向微暗。边0共墙，脊略偏向封墙侧；边2单门配横窗。
function sideRoom({h,edge,course}){
  edge(0,0,3.56,0x968e81)
  edge(1,0,3.56,0xaaa091,[[.39,.63,2.21,2.87]])
  edge(2,0,3.56,0xb2a590,[[.09,.26,.05,2.42,0x654d3c,.21],[.43,.84,1.04,2.35]])
  edge(3,0,3.56,0xa29a8c)
  course(3.56,0,3.56,.43,h,0x8a847c)
  course(3.56,.43,h,1,3.56,0x79746f)
}

// 797 -3/+5，窄长低坡，边0、1实墙。推断双户共脊，平脊帽和连续檐枋。
function pair({h,edge,belt,course}){
  edge(0,0,3.62,0x999389);edge(1,0,3.62,0x999389)
  edge(2,0,3.62,0xada695,[[.04,.18,.85,2.55],[.21,.32,.85,2.55],[.36,.45,.07,2.7,0x5c4840,.25],[.55,.64,.07,2.7,0x5c4840,.25],[.68,.79,.85,2.55],[.82,.96,.85,2.55]])
  edge(3,0,3.62,0xa79f93,[[.29,.66,1.72,2.45]])
  belt(3.62,3.84,0x60594e)
  course(3.84,0,3.84,.47,h,0x7e7e78)
  course(3.84,.47,h,.53,h,0x595a57)
  course(3.84,.53,h,1,3.84,0x797972)
}

// 796 +35/+32，宽跨明暗稳定，边2亮。边3封山，另一山面开双扇门。
function broad({h,belt,edge,course}){
  belt(0,.21,0x706d65)
  edge(0,.21,3.08,0x9a9184,[[.14,.27,1.61,2.4],[.62,.75,1.61,2.4]])
  edge(1,.21,3.08,0xbfb098,[[.29,.49,.21,2.8,0x584135,.26],[.5,.71,.21,2.8,0x584135,.26]])
  edge(2,.21,3.08,0xb3a692,[[.07,.29,.69,2.51],[.38,.6,.69,2.51],[.69,.91,.69,2.51]])
  edge(3,.21,3.08,0x999083)
  course(3.08,0,3.08,.54,h,0x686861)
  course(3.08,.54,h,.86,3.41,0x919087)
  course(3.08,.86,3.41,1,3.08,0x807d73)
}

// 784 +13/-19，狭浅平屋，边0、3贴邻。沿背墙抬高半跨，短端留气口。
function strip({h,p,edge,belt,cap,curb,rect}){
  edge(0,0,4.02,0x918e84);edge(3,0,4.02,0x918e84)
  edge(1,0,4.02,0xaaa28f,[[.27,.71,2.61,3.24]])
  edge(2,0,4.02,0xb6aa97,[[.06,.16,.05,2.45,0x504639],[.24,.44,1.1,2.47],[.56,.91,2.28,3.23]])
  belt(4.02,4.19,0x716d66,'roof');cap(p,4.19,0x888479)
  curb(rect(0,0,.52,.38),4.19,h,0x78746b)
}

// 759 +78/+91，暗蓝灰窄翼，边1接邻。推断强背光陡坡、边2低檐，入口靠自由端。
function shadow({h,edge,course}){
  edge(0,0,3.12,0x817f79,[[.06,.17,.04,2.41,0x433f39,.24],[.32,.47,1.78,2.54],[.7,.87,1.78,2.54]])
  edge(1,0,2.89,0x888883)
  edge(2,0,2.89,0x99968b,[[.08,.2,.83,2.26],[.24,.36,.83,2.26],[.48,.61,.83,2.26],[.76,.92,.83,2.26]])
  edge(3,0,2.89,0x979084,[[.36,.62,1.39,2.34]])
  course(2.89,0,3.12,.46,h,0x404c50)
  course(2.89,.46,h,1,2.89,0x879193)
}

// 788 0/+2，近方冷亮平顶；推断通高工作间，前宽门、转角高侧窗，三面薄女儿墙。
function workshop({h,edge,belt,p,cap,curb,rect}){
  edge(0,0,4.18,0xb4b5b1,[[.08,.24,.08,2.54,0x515859],[.34,.91,.03,3.46,0x697277,.32]])
  edge(1,0,4.18,0xadafac,[[.08,.44,2.73,3.62],[.51,.91,2.73,3.62]])
  edge(2,0,4.18,0xa6a6a1,[[.09,.41,2.73,3.62]])
  edge(3,0,4.18,0xbabbb7,[[.39,.55,1.16,2.84],[.61,.77,1.16,2.84]])
  belt(4.18,4.34,0x727d85,'roof');cap(p,4.34,0x9197a1)
  curb(rect(0,0,1,.024),4.34,h,0xb1b6ba)
  curb(rect(0,.024,.022,1),4.34,h,0xa6abb0)
  curb(rect(.978,.024,1,1),4.34,h,0xa6abb0)
}

// 789 -25/+30，浅暖方顶，反号不定坡向。推断偏心采光顶，南北错开门窗。
function lantern({h,p,edge,belt,cap,rect,curb}){
  belt(0,.12,0x92877f)
  edge(0,.12,3.83,0xc9beb0,[[.12,.38,.86,2.59],[.43,.69,.86,2.59]])
  edge(1,.12,3.83,0xbeb7b1,[[.56,.79,1.62,2.67]])
  edge(2,.12,3.83,0xc8bfb5,[[.13,.35,.12,2.61,0x64514b,.33],[.52,.88,.93,2.55]])
  edge(3,.12,3.83,0xbcb5b0)
  cap(p,3.83,0xaaa5a8)
  const light=rect(.32,.21,.83,.58)
  belt(3.83,4.03,0x897f79,'roof',light)
  belt(4.03,4.48,0x64767d,'roof',light)
  curb(light,4.48,h,0xc1bcbc)
}

// 787 +22/-13，暗灰窄平顶，边0、3封闭。推断端进储间，长面高窗，屋面沿长向错台。
function store({h,edge,rect,cap,belt}){
  edge(0,0,4.03,0x88857c);edge(3,0,4.03,0x88857c)
  edge(1,0,4.03,0xa29b8f,[[.16,.83,.03,2.95,0x494942,.19]])
  edge(2,0,4.03,0x999487,[[.12,.36,2.43,3.22],[.53,.66,2.43,3.22],[.72,.85,2.43,3.22]])
  cap(rect(.6,0,1,1),4.03,0x797974)
  const high=rect(0,0,.6,1)
  belt(4.03,4.49,0x908a80,'building',high)
  belt(4.49,h,0x585853,'roof',high);cap(high,h,0x6d6d66)
}

const designs=new Map([[783,range],[798,corner],[799,sideRoom],[797,pair],[796,broad],
  [784,strip],[759,shadow],[788,workshop],[789,lantern],[787,store]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
