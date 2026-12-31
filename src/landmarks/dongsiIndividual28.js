// 东四 faces[280..289]，轮廓 © OpenStreetMap contributors (ODbL)。
// 登记高度均为估值。分段体量、坡折、材质、门窗均为推断；双季亮差不作坡度实测。
// 保留原环次序及暴露位。u 沿边0，v 由边0指向边2（仅四边形）。
const mix=([x,y],[X,Y],s)=>[x+s*(X-x),y+s*(Y-y)]
function parts(shop,[,,h,,,,,mask,raw]){
  const p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  const uv=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const face=(q,c,k='roof')=>q.length===3?shop.face('plain',q,c,k):shop.quad('plain',q,c,k)
  const wall=(a,b,z,t,c)=>face([[...a,z],[...b,z],[...b,t],[...a,t]],c,'building')
  const band=(z,t,c,r=p,k='building')=>shop.wall('plain',r,z,t-z,c,k)
  const cap=(r,z,c)=>shop.horizontal('plain',r,z,c,'roof')
  // 单边砌体，洞口按原边比例内退；共墙一律封实。
  function edge(i,z,t,c,holes=[]){
    const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)
    const at=(s,d=0)=>[a[0]+s*dx-d*dy/l,a[1]+s*dy+d*dx/l]
    let last=0
    if(mask&(1<<i))for(const [s,e,lo,hi,col=0x425457,d=.13] of holes){
      const A=at(s),B=at(e),C=at(e,d),D=at(s,d)
      if(s>last)wall(at(last),A,z,t,c)
      if(lo>z)wall(A,B,z,lo,c)
      if(hi<t)wall(A,B,hi,t,c)
      wall(A,D,lo,hi,0x756e63);wall(D,C,lo,hi,col);wall(C,B,lo,hi,0x817a70)
      face([A,B,C,D].map(q=>[...q,lo]),0xaaa398,'building')
      face([D,C,B,A].map(q=>[...q,hi]),0x857e76,'building')
      last=e
    }
    if(last<1)wall(at(last),b,z,t,c)
  }
  // 一条坡带及两端山墙填充。
  function slope(base,v,z,w,t,c){
    const a=uv(0,v),b=uv(1,v),d=uv(0,w),e=uv(1,w)
    face([[...a,z],[...b,z],[...e,t],[...d,t]],c)
    for(const [x,y,reverse] of [[b,e,false],[a,d,true]]){
      const q=[[...x,base],[...y,base]]
      if(t>base)q.push([...y,t])
      if(z>base)q.push([...x,z])
      face(reverse?q.reverse():q,0x918a80,'building')
    }
  }
  return {h,p,uv,edge,wall,band,cap,slope,face}
}

// 280 / 489 -28/-58：深进三开间，起坡亮、背坡长且暗；正中深门，山端气窗。
function deepCourt({h,edge,band,slope}){
  band(0,.24,0x696460)
  edge(0,.24,3.13,0xaaa092,[[.08,.31,.89,2.42],[.41,.59,.24,2.66,0x513b31,.42],[.69,.92,.89,2.42]])
  edge(1,.24,3.13,0x999389,[[.42,.58,2.17,2.81]])
  edge(2,.24,3.13,0x918d84,[[.16,.29,1.7,2.39],[.71,.84,1.7,2.39]])
  edge(3,.24,3.13,0x999389)
  band(3.13,3.28,0x57554f)
  slope(3.28,0,3.28,.14,3.52,0xa2a4a0)
  slope(3.28,.14,3.52,.46,h,0x969996)
  slope(3.28,.46,h,1,3.28,0x696e70)
}

// 281 / 488 +24/+16：边0共墙，向边2开一偏门和两组窗；窄平脊压瓦。
function backWing({h,edge,slope}){
  edge(0,0,3.45,0x8c857a);edge(1,0,3.45,0x9d958b)
  edge(2,0,3.45,0xa59d90,[[.08,.2,.06,2.49,0x5d4634,.25],[.3,.54,.78,2.36],[.63,.87,.78,2.36]])
  edge(3,0,3.45,0x999186,[[.22,.34,1.54,2.51],[.39,.51,1.54,2.51]])
  slope(3.45,0,3.45,.52,h,0x7f807d)
  slope(3.45,.52,h,.55,h,0xafa99d)
  slope(3.45,.55,h,1,3.45,0x959591)
}

// 282 / 487 -16/-9：18米长厅，边2封闭；双扇货门与独立人门，上部通风层。
function loft({h,edge,band,slope}){
  edge(0,0,3.24,0x999389,[[.06,.18,.05,3.04,0x525558,.33],[.19,.31,.05,3.04,0x525558,.33],[.43,.56,1.18,2.73],[.62,.75,1.18,2.73],[.84,.91,.05,2.4,0x544737]])
  edge(1,0,3.24,0x989186,[[.33,.67,1.46,2.7]])
  edge(2,0,3.24,0x898379);edge(3,0,3.24,0x989186)
  band(3.24,3.42,0x736e65)
  edge(0,3.42,4.08,0xaca599,[[.08,.3,3.51,3.96],[.4,.61,3.51,3.96],[.71,.92,3.51,3.96]])
  for(const i of [1,2,3])edge(i,3.42,4.08,0x999488)
  slope(4.08,0,4.08,.49,h,0x858582)
  slope(4.08,.49,h,.86,4.32,0x777774)
  slope(4.08,.86,4.32,1,4.08,0x676965)
}

// 283 / 503 +7/-2：两长边均贴邻，窄通间只开端门与对端高窗；齐平盖板。
function passage({h,p,edge,band,cap}){
  edge(0,0,4.27,0x938c82);edge(2,0,4.27,0x938c82)
  edge(1,0,4.27,0xb1a393,[[.17,.83,.02,3.12,0x504538,.46]])
  edge(3,0,4.27,0xaa9f92,[[.15,.85,2.61,3.71]])
  band(4.27,4.4,0x70665c);band(4.4,h,0xb4aa9d,p,'roof');cap(p,h,0x989087)
}

// 284 / 502 +2/-41：小斜方间，边0、1盲封；冬季暗端推断为退台阴影。
function corner({h,p,edge,uv,band,cap}){
  band(0,.15,0x81786e)
  edge(0,.15,4.04,0xa69b8b);edge(1,.15,4.04,0xa69b8b)
  edge(2,.15,4.04,0xb8ac9c,[[.15,.43,.15,2.59,0x574738,.2],[.6,.84,1.21,2.59]])
  edge(3,.15,4.04,0xb6aa9a,[[.2,.79,1.06,2.18,0x475659,.19]])
  cap(p,4.04,0x908b83)
  const step=[uv(.05,.04),uv(.95,.04),uv(.95,.61),uv(.05,.61)]
  band(4.04,h,0xaaa293,step,'roof');cap(step,h,0xbab3a8)
}

// 285 / 504 季差缺测：六点凹口不填平，边3共墙。低横翼接高纵厅，凹内侧设入口。
function elbow({h,p,edge,wall,cap,band}){
  edge(0,0,4.19,0x988f81,[[.2,.73,.88,2.55]])
  edge(1,0,4.19,0x9d9588,[[.07,.19,1,2.58],[.26,.38,1,2.58],[.58,.7,1,2.58],[.78,.9,1,2.58]])
  edge(2,0,4.19,0x918c83,[[.09,.27,1.56,2.73],[.45,.59,1.56,2.73],[.73,.87,1.56,2.73]])
  edge(3,0,4.19,0x89857c)
  edge(4,0,4.19,0xa09789,[[.12,.33,.94,2.52],[.42,.63,.94,2.52],[.76,.91,.04,2.81,0x494340,.42]])
  edge(5,0,4.19,0xa09789,[[.29,.54,.06,2.47,0x574539,.23],[.63,.86,1.29,2.47]])
  const seam=mix(p[1],p[2],.4),upper=[seam,p[2],p[3],p[4],p[5]]
  cap([p[0],p[1],seam,p[5]],4.19,0x656a68)
  band(4.19,4.47,0x827d73,upper)
  for(let i=0;i<5;i++)wall(upper[i],upper[(i+1)%5],4.47,5.23,i===4?0x425457:0x989287)
  band(5.23,h,0x797a74,upper,'roof');cap(upper,h,0x747773)
}

// 286 / 477 -2/-64：约2米进深，冬季背沿暗；前沿抬高压边，长售窗与端门。
function counter({h,p,edge,uv,band,cap}){
  edge(0,0,4.17,0x97948c,[[.1,.47,1.1,2.56,0x37494d,.24],[.5,.87,1.1,2.56,0x37494d,.24]])
  edge(1,0,4.17,0x918c82,[[.22,.76,.04,2.34,0x54483b]])
  edge(2,0,4.17,0x87847e,[[.34,.65,2.84,3.43]])
  edge(3,0,4.17,0x918c82)
  cap(p,4.17,0x686e71)
  const lip=[p[0],p[1],uv(1,.22),uv(0,.22)]
  band(4.17,h,0x898d8d,lip,'roof');cap(lip,h,0xa2a6a5)
}

// 287 / 505 +14/+30：浅进双间，亮坡折脚；相邻户门分列中缝两侧。
function paired({h,edge,band,slope}){
  band(0,.18,0x746d66)
  edge(0,.18,3.63,0xa79a90,[[.14,.31,1.79,2.56],[.69,.86,1.79,2.56]])
  edge(1,.18,3.63,0xa3988e);edge(3,.18,3.63,0xa3988e)
  edge(2,.18,3.63,0xb0a298,[[.05,.27,.84,2.36],[.34,.46,.18,2.62,0x574037,.22],[.54,.66,.18,2.62,0x574037,.22],[.73,.95,.84,2.36]])
  slope(3.63,0,3.63,.43,h,0x868081)
  slope(3.63,.43,h,.77,3.86,0x9a9596)
  slope(3.63,.77,3.86,1,3.63,0xaaa2a0)
}

// 288 / 501 +32/+13：两端贴墙，背面高横窗；亮端高出半层，内侧采光带。
function strip({h,p,edge,wall,uv,cap}){
  const z=3.88,a=uv(0,.48),b=uv(1,.48)
  edge(0,0,z,0xa69b90,[[.14,.42,2.24,2.94],[.58,.86,2.24,2.94]])
  edge(1,0,z,0x998f85);edge(3,0,z,0x998f85)
  edge(2,0,z,0xb3a699,[[.09,.24,.03,2.54,0x584939,.18],[.36,.57,.91,2.54],[.62,.83,.91,2.54]])
  cap([p[0],p[1],b,a],z,0x908c87)
  wall(a,b,z,4.41,0x566467);wall(a,b,4.41,h,0xbdb2a6)
  wall(b,p[2],z,h,0x9c938a);wall(p[2],p[3],z,h,0xb0a699);wall(p[3],a,z,h,0x9c938a)
  cap([a,b,p[2],p[3]],h,0xafa99f)
}

// 289 / 511 +47/+82：边3靠山，亮侧宽坡；仅暴露端收半山，端部偏门。
function halfHip({h,p,uv,edge,band,face}){
  edge(0,0,3.26,0x9d8f84,[[.18,.34,1.63,2.54],[.49,.65,1.63,2.54]])
  edge(1,0,3.26,0xb1a092,[[.52,.81,.06,2.53,0x574037,.31]])
  edge(2,0,3.26,0xb6a596,[[.1,.32,.79,2.44],[.39,.61,.79,2.44],[.68,.9,.79,2.44]])
  edge(3,0,3.26,0x95877c);band(3.26,3.42,0x64564d)
  const [a,b,c,d]=p.map(q=>[...q,3.42]),l=[...uv(0,.4),h],r=[...uv(.81,.4),h]
  face([a,b,r,l],0x827674);face([b,c,r],0x988988);face([c,d,l,r],0xc0b2ac)
  face([d,a,l],0x9c9085,'building')
}

const designs=new Map([[489,deepCourt],[488,backWing],[487,loft],[503,passage],[502,corner],
  [504,elbow],[477,counter],[505,paired],[501,strip],[511,halfHip]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(parts(shop,row))
  return true
}
