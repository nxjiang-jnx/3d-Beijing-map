// 东四 faces[370..379]，轮廓 © OpenStreetMap contributors。高度按源值，来源1保留3.1米，其余估值。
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
  const rect=(a,b,c,d)=>[uv(a,b),uv(c,b),uv(c,d),uv(a,d)]
  return {h,p,uv,surface,panel,belt,cap,curb,edge,course,rect}
}

// 本段掩码均15。370 / 1158：+18/+22，近方库房，推断低前廊接亮后平台。
function square({edge,rect,cap,panel,h}){
  edge(0,0,3.65,0x938d81,[[.12,.29,.05,2.4,0x493f37],[.39,.88,.05,3.12,0x595d59,.35]])
  edge(1,0,3.65,0x90887c,[[.5,.77,2,2.85]])
  edge(2,0,3.65,0x90887c,[[.17,.35,1.6,2.55],[.65,.83,1.6,2.55]])
  edge(3,0,3.65,0x90887c)
  cap(rect(0,0,1,.34),3.65,0x70716e)
  const rear=rect(0,.34,1,1)
  for(let i=1;i<4;i++)panel(rear[i],rear[(i+1)%4],3.65,h,0x999285)
  panel(rear[0],rear[1],3.65,3.86,0x655f54)
  panel(rear[0],rear[1],3.86,4.41,0x506064)
  panel(rear[0],rear[1],4.41,h,0xa69f92,'roof')
  cap(rear,h,0x858783)
}

// 371 / 326：-6/0，49米低长排，微坡分水，推断两组大门夹连续气窗。
function depot({edge,belt,course,h}){
  const slot=x=>[x,x+.054,1.57,2.18]
  edge(0,0,2.47,0x888579,[[.024,.11,.03,2.31,0x495048,.25],[.12,.202,.03,2.31,0x495048,.25],
    ...[.253,.338,.423,.508,.593,.678].map(slot),[.79,.87,.03,2.31,0x495048,.25],[.914,.94,.04,2.2,0x493f35]])
  edge(1,0,2.47,0x807f74,[[.35,.65,1.54,2.23]])
  edge(2,0,2.47,0x807f74,[.08,.16,.37,.45,.53,.74,.82].map(slot))
  edge(3,0,2.47,0x807f74,[[.19,.31,.05,2.19,0x48453c]])
  belt(2.47,2.56,0x494f49,'roof')
  course(2.56,0,2.56,.49,3.06,0x656d66)
  course(2.56,.49,3.06,.505,h,0x82847a)
  course(2.56,.505,h,1,2.56,0x5d655f)
}

// 372 / 364：+1/+4，46.4×7.5米窄楼，推断六层单廊，暖灰平顶双端梯间。
function gallery({edge,belt,cap,p,curb,rect,h}){
  belt(0,.24,0x827469)
  for(let n=0;n<6;n++){
    const z=.24+3.24*n,t=z+3.24,c=n?0xb89f91:0xa28c7f
    const light=x=>[x,x+.043,z+.82,z+2.53,0x516065]
    const bays=[.04,.11,.18,.25,.32,.39,.46,.53,.6,.67,.74,.81,.88]
    edge(0,z,t,c,bays.map(light))
    edge(1,z,t,c,[[.38,.57,z+.46,t-.43]])
    edge(2,z,t,c,[n?light(.068):[.045,.116,z,z+2.84,0x3e494c,.56],
      ...[.17,.34,.51,.68].map(x=>[x,x+.126,z+1.27,t-.68]),n?light(.894):[.877,.944,z,z+2.84,0x414b4e,.56]])
    edge(3,z,t,c,[[.22,.37,z+.77,t-.51],[.59,.74,z+.77,t-.51]])
  }
  belt(19.68,20.04,0x94746e,'roof');cap(p,20.04,0xa07e7e)
  curb(rect(.043,.19,.137,.74),20.04,h,0x947573)
  curb(rect(.855,.25,.951,.82),20.04,h,0x9b7876)
}

// 373 / 363：-2/+20，季差不稳，推断四面收坡小厅，山向宽门。
function pavilion({edge,belt,p,uv,surface,h}){
  belt(0,.21,0x6f6057)
  edge(0,.21,3.14,0xa29183,[[.12,.28,.94,2.52],[.42,.58,.94,2.52],[.72,.88,.94,2.52]])
  edge(1,.21,3.14,0x998577,[[.31,.69,.21,2.81,0x594438,.42]])
  edge(2,.21,3.14,0x998577,[[.16,.39,1.57,2.43],[.61,.84,1.57,2.43]])
  edge(3,.21,3.14,0x998577)
  const [a,b,c,d]=p.map(q=>[...q,3.14]),l=[...uv(.26,.49),h],r=[...uv(.73,.49),h]
  surface([a,b,r,l],0x83736e);surface([b,c,r],0x796963)
  surface([c,d,l,r],0x907f78);surface([d,a,l],0x84736b)
}

// 374 / 362：+13/-16，季差反转，不定坡向。推断七层，中央深门厅，上层横窗，退台平顶。
function centre({edge,belt,cap,rect,p,curb,h}){
  for(let n=0;n<7;n++){
    const z=n?3.58+(n-1)*3:0,t=n?z+2.85:3.43,c=n?0xb3ada2:0x928878
    const pane=x=>[x,x+.078,z+.76,t-.41,0x4d6067,.21]
    edge(0,z,t,c,[...[.033,.145,.257].map(pane),n?[.414,.586,z+.38,t-.23]:[.408,.592,.06,3.22,0x35474a,.83],...[.665,.777,.889].map(pane)])
    edge(1,z,t,c,[[.12,.29,z+.9,t-.48],[.42,.49,z+.4,t-.26],[.7,.87,z+.9,t-.48]])
    edge(2,z,t,c,[.06,.18,.3,.42,.54,.66,.78].map(pane).concat([n?pane(.89):[.892,.95,.08,2.63,0x484842]]))
    edge(3,z,t,c,[[.27,.42,z+.96,t-.39],[.58,.73,z+.96,t-.39]])
    belt(t,t+.15,0xccc3b5)
  }
  belt(21.58,21.91,0x928d83,'roof');cap(p,21.91,0x807d77)
  curb(rect(.34,.21,.66,.78),21.91,h,0x938e85)
  curb(rect(.09,.61,.24,.79),21.91,22.34,0x686965)
}

// 375 / 458：+6/-9，近方小屋，推断角窗、单门，平顶内凹排水。
function courtBox({edge,belt,cap,p,rect,curb,h}){
  edge(0,0,2.76,0x999389,[[.08,.39,.78,2.21],[.66,.81,.04,2.28,0x524537,.2]])
  edge(1,0,2.76,0x948e84)
  edge(2,0,2.76,0x948e84,[[.45,.72,1.79,2.25]])
  edge(3,0,2.76,0x999389,[[.66,.92,.78,2.21]])
  belt(2.76,2.88,0x656560,'roof');cap(p,2.88,0x80807e)
  for(const r of [[0,0,1,.035],[0,.965,1,1],[0,.035,.034,.965],[.966,.035,1,.965]])curb(rect(...r),2.88,h,0xa29d94)
}

// 376 / 457：+11/-13，窄进深，推断高侧窗夹层与折腰坡，不强化坡色。
function loft({edge,belt,course,h}){
  edge(0,0,2.8,0x978e81,[[.08,.28,.85,2.24],[.34,.44,.06,2.35,0x564838],[.59,.89,.85,2.24]])
  edge(1,0,2.8,0x888379);edge(3,0,2.8,0x888379)
  edge(2,0,2.8,0x888379,[[.2,.33,1.61,2.36],[.67,.8,1.61,2.36]])
  belt(2.8,2.96,0x5d574f)
  edge(0,2.96,3.64,0x888379,[[.09,.37,3.06,3.51],[.53,.91,3.06,3.51]])
  for(const i of [1,2,3])edge(i,2.96,3.64,0x888379)
  course(3.64,0,3.64,.21,4.22,0x6f716e);course(3.64,.21,4.22,.5,h,0x80817d)
  course(3.64,.5,h,.79,4.22,0x7e7f7b);course(3.64,.79,4.22,1,3.64,0x70726d)
}

// 377 / 459：-13/-95，末侧明显暗，可能受遮阴。推断浅偏脊与三间低檐铺面。
function lowShops({edge,course,h}){
  edge(0,0,2.41,0xa39889,[[.04,.12,.03,2.18,0x5c4534],[.14,.3,.54,2.13],[.36,.52,.54,2.13],
    [.54,.62,.03,2.18,0x5c4534],[.7,.78,.03,2.18,0x594635],[.8,.96,.54,2.13]])
  edge(1,0,2.41,0x918476);edge(3,0,2.41,0x918476)
  edge(2,0,2.41,0x918476,[[.11,.19,1.62,2.07],[.46,.54,1.62,2.07],[.81,.89,1.62,2.07]])
  course(2.41,0,2.41,.58,h,0xa69e96);course(2.41,.58,h,.92,2.48,0x736f6b)
  course(2.41,.92,2.48,1,2.41,0x605e59)
}

// 378 / 456：-2/-3，21米长厅，推断等坡灰瓦、宽脊及中央高门。
function highHall({edge,belt,course,h}){
  belt(0,.31,0x69655f)
  edge(0,.31,3.69,0xa39b90,[[.05,.16,1,2.84],[.21,.32,1,2.84],[.41,.59,.31,3.35,0x514139,.5],[.68,.79,1,2.84],[.84,.95,1,2.84]])
  edge(1,.31,3.69,0x958e83,[[.19,.32,2.21,3.08],[.68,.81,2.21,3.08]])
  edge(2,.31,3.69,0x958e83,[[.08,.15,.31,2.53,0x554b40],[.29,.48,2,2.98],[.58,.77,2,2.98]])
  edge(3,.31,3.69,0x958e83)
  belt(3.69,3.89,0x56554f,'roof')
  course(3.89,0,3.89,.47,5.32,0x767978);course(3.89,.47,5.32,.485,h,0x97968d)
  course(3.89,.485,h,.515,h,0xaaa79c);course(3.89,.515,h,.53,5.32,0x858680)
  course(3.89,.53,5.32,1,3.89,0x737675)
}

// 379 / 367：+1/-8，弱反差。推断前缓檐、后短陡坡，端门与长边双联窗。
function endEntry({edge,belt,course,h}){
  edge(0,0,3.18,0x918a7e,[[.1,.23,.79,2.39],[.25,.38,.79,2.39],[.62,.75,.79,2.39],[.77,.9,.79,2.39]])
  edge(1,0,3.18,0x898277,[[.16,.39,.05,2.52,0x554538,.3],[.59,.79,1.32,2.44]])
  edge(2,0,3.18,0x898277,[[.39,.61,1.78,2.54]])
  edge(3,0,3.18,0x898277,[[.41,.59,2.06,2.71]])
  belt(3.18,3.3,0x504d46,'roof')
  course(3.3,0,3.3,.24,3.55,0x656865);course(3.3,.24,3.55,.61,h,0x777976)
  course(3.3,.61,h,1,3.3,0x6c6e6b)
}

const designs=new Map([[1158,square],[326,depot],[364,gallery],[363,pavilion],[362,centre],
  [458,courtBox],[457,loft],[459,lowShops],[456,highHall],[367,endEntry]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
