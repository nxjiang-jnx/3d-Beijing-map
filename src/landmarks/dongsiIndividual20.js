// 东四 faces[200..209]，轮廓 © OpenStreetMap contributors。高度沿用登记估值。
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

// 200 · 559 +68/+97：深进三间，前坡折脚、后坡亮，门置中间。
function deep({h,belt,edge,course}){
  belt(0,.22,0x797971)
  edge(0,.22,3.2,0xc1baaa,[[.07,.29,.86,2.58],[.42,.58,.22,2.86,0x584335,.32],[.71,.93,.86,2.58]])
  edge(1,.22,3.2,0xb4af9e,[[.63,.77,1.94,2.64]])
  edge(2,.22,3.2,0xbeb7a8,[[.18,.34,1.48,2.43],[.66,.82,1.48,2.43]])
  edge(3,.22,3.2,0xb4af9e)
  course(3.2,0,3.2,.13,3.38,0x696d68)
  course(3.2,.13,3.38,.52,h,0x828681)
  course(3.2,.52,h,1,3.2,0xcacbc3)
}

// 201 · 561 +26/+12：浅进偏脊，短边入户，长面两组对窗。
function pairs({h,edge,belt,course}){
  edge(0,0,3.46,0xaa9988,[[.1,.23,.92,2.5],[.25,.38,.92,2.5],[.62,.75,.92,2.5],[.77,.9,.92,2.5]])
  edge(1,0,3.46,0x998c80,[[.2,.4,.08,2.47,0x544339,.24],[.68,.8,1.7,2.4]])
  edge(2,0,3.46,0xafa291,[[.41,.59,2.1,2.84]])
  edge(3,0,3.46,0x998c80)
  belt(3.46,3.62,0x675d55,'roof')
  course(3.62,0,3.62,.4,h,0x767172)
  course(3.62,.4,h,1,3.62,0x908888)
}

// 202 · 563 -69/-65：长条亮前坡，短平脊，边门旁连续窗带。
function ribbon({h,belt,edge,course}){
  belt(0,.14,0x656762)
  edge(0,.14,3.38,0xb4b0a6,[[.05,.18,.14,2.8,0x483f38,.3],[.27,.46,.88,2.72],[.49,.68,.88,2.72],[.71,.9,.88,2.72]])
  edge(1,.14,3.38,0x9e9d95)
  edge(2,.14,3.38,0xb6b3ac,[[.07,.29,2.19,2.78],[.54,.76,2.19,2.78]])
  edge(3,.14,3.38,0x9e9d95,[[.4,.6,1.2,2.54]])
  course(3.38,0,3.38,.49,h,0xafafac)
  course(3.38,.49,h,.53,h,0x777875)
  course(3.38,.53,h,1,3.38,0x686a69)
}

// 203 · 558 -11/+3：绿量可能来自树影，暗平顶上退台横向高窗。
function monitor({h,p,uv,edge,belt,cap,panel}){
  edge(0,0,3.65,0x918d7f,[[.12,.43,.04,3,0x4b504a,.34],[.64,.84,1.33,2.64]])
  edge(1,0,3.65,0x868378,[[.2,.32,.05,2.27,0x513f34]])
  edge(2,0,3.65,0x918d7f,[[.14,.4,1.8,2.6],[.6,.86,1.8,2.6]])
  edge(3,0,3.65,0x868378)
  belt(3.65,3.83,0x545b54,'roof');cap(p,3.83,0x626b65)
  const r=[uv(.12,.53),uv(.88,.53),uv(.88,.8),uv(.12,.8)]
  panel(r[0],r[1],3.83,4.44,0x445659)
  for(const i of [1,2,3])panel(r[i],r[(i+1)%4],3.83,4.44,0x878678)
  belt(4.44,h,0x76786e,'roof',r);cap(r,h,0x777d72)
}

// 204 · 555 -21/+30：近方形，季差反向不定坡，四面浅攒尖，边3封实。
function point({h,p,uv,edge,belt,surface}){
  belt(0,.31,0x766958)
  edge(0,.31,3.72,0xbcae96,[[.16,.36,.31,2.65,0x574135,.22],[.54,.85,1,2.54]])
  edge(1,.31,3.72,0xb7aa94,[[.35,.65,1.22,2.85]])
  edge(2,.31,3.72,0xbcae96,[[.68,.83,2.16,2.88]])
  edge(3,.31,3.72,0xb7aa94)
  p.forEach((a,i)=>surface([[...a,3.72],[...p[(i+1)%4],3.72],[...uv(.5,.5),h]],[0x898578,0x938e80,0x888678,0x777368][i]))
}

// 205 · 556 -17/-7：三面共墙，仅边1开深门及两侧窄窗，浅双坡带门侧气窗。
function enclosed({h,edge,course}){
  for(const i of [0,2,3])edge(i,0,3.54,0x92887b)
  edge(1,0,3.54,0xaa9c8c,[[.09,.21,1,2.58],[.32,.64,.06,3,0x514638,.44],[.77,.89,1,2.58],[.93,.97,2.65,3.18]])
  course(3.54,0,3.54,.46,h,0x827f79)
  course(3.54,.46,h,1,3.54,0x76726d)
}

// 206 · 557 +10/-1：2.2m窄条，边1共墙，端门侧高缝，单侧高压边。
function slot({p,h,uv,edge,belt,cap,curb}){
  edge(0,0,4.08,0x928e83,[[.2,.27,1.76,3.38],[.51,.58,1.76,3.38],[.82,.89,1.76,3.38]])
  edge(1,0,4.08,0x858179);edge(2,0,4.08,0x928e83)
  edge(3,0,4.08,0xa39e92,[[.25,.75,.05,2.44,0x52493e,.16],[.8,.89,1.42,2.44]])
  belt(4.08,4.25,0x636460,'roof');cap(p,4.25,0x72736e)
  curb([uv(0,.91),uv(1,.91),p[2],p[3]],4.25,h,0x85847e)
}

// 207 · 525 -11/+6：5.5m通高长厅，边0无洞，边2双入口及上排采光，低四坡。
function tall({h,p,uv,edge,belt,surface}){
  edge(0,0,4.48,0xa18b7c)
  edge(1,0,4.48,0xad9482,[[.27,.42,1.14,3.44],[.58,.73,1.14,3.44]])
  edge(2,0,3.25,0xb49b87,[[.05,.17,.08,2.92,0x5c4031,.38],[.23,.36,.82,2.66],[.43,.57,.82,2.66],[.64,.77,.82,2.66],[.83,.95,.08,2.92,0x5c4031,.38]])
  edge(2,3.25,4.48,0xa78d79,[[.06,.31,3.51,4.18],[.36,.64,3.51,4.18],[.69,.94,3.51,4.18]])
  edge(3,0,4.48,0xad9482,[[.34,.66,2.85,3.96]])
  belt(4.48,4.64,0x69594f,'roof')
  const [a,b,c,d]=p.map(q=>[...q,4.64]),l=[...uv(.19,.5),h],r=[...uv(.81,.5),h]
  surface([a,b,r,l],0x918176);surface([b,c,r],0x76665f)
  surface([c,d,l,r],0x897b74);surface([d,a,l],0x99887c)
}

// 208 · 523 -5/+3：方院小楼，两向转角窗，平顶偏置方形天窗。
function lantern({h,p,uv,belt,edge,cap,curb}){
  belt(0,.18,0x69665e)
  edge(0,.18,3.94,0xa79c91,[[.19,.34,.18,2.59,0x533f35,.3],[.63,.94,.94,2.89]])
  edge(1,.18,3.94,0xafa79a,[[.06,.37,.94,2.89],[.62,.79,1.24,2.56]])
  edge(2,.18,3.94,0xa79c91)
  edge(3,.18,3.94,0xafa79a,[[.23,.77,2.29,3.09]])
  belt(3.94,4.13,0x746e66,'roof');cap(p,4.13,0x807d79)
  const r=[uv(.5,.47),uv(.83,.47),uv(.83,.8),uv(.5,.8)]
  belt(4.13,4.46,0x969288,'roof',r);curb(r,4.46,h,0x647579)
}

// 209 · 524 -2/-1：几乎无差，靠共墙边1抬高后段平顶，边3宽门。
function step({h,p,uv,edge,cap,panel}){
  edge(0,0,4.07,0xb1a69a,[[.1,.22,1.16,2.57],[.3,.42,1.16,2.57],[.74,.89,.08,2.58,0x554436,.19]])
  edge(1,0,4.07,0x9c9388)
  edge(2,0,4.07,0xada497,[[.13,.35,2.08,3.12],[.61,.83,2.08,3.12]])
  edge(3,0,4.07,0xb1a69a,[[.12,.61,.04,3.31,0x565753,.32],[.71,.9,1.35,2.61]])
  const a=uv(.58,0),b=uv(.58,1),r=[a,p[1],p[2],b]
  cap([p[0],a,b,p[3]],4.07,0x85817d)
  r.forEach((q,i)=>panel(q,r[(i+1)%4],4.07,h,i===3?0x716a60:0x978e83,'roof'))
  cap(r,h,0x88847e)
}

const designs=new Map([[559,deep],[561,pairs],[563,ribbon],[558,monitor],[555,point],
  [556,enclosed],[557,slot],[525,tall],[523,lantern],[524,step]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
