// 东四 faces[360..369]，轮廓 © OpenStreetMap contributors。保持源环与登记高度。
// 体量分段、开口、材料及屋顶均为推断；F/G 仅作建议，双季亮度不用于测高。
const mix=([x,y],[a,b],t)=>[x+(a-x)*t,y+(b-y)*t]
function tools(shop,[,,h,,,,,mask,r]){
  const p=[0,2,4,6].map(i=>[r[i]/10,-r[i+1]/10])
  const uv=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const face=(q,c,k='roof')=>q.length===3?shop.face('plain',q,c,k):shop.quad('plain',q,c,k)
  const panel=(a,b,z,t,c)=>face([[...a,z],[...b,z],[...b,t],[...a,t]],c,'building')
  // 原环边上的净开口，含内退门窗和洞口四壁；掩码关闭时整面跳过。
  function edge(i,z,t,c,holes=[]){
    if(!(mask&(1<<i)))return
    const a=p[i],b=p[(i+1)%4],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)
    let last=0
    for(const [s,e,lo,hi,col=0x46565a,d=.13] of holes){
      const A=mix(a,b,s),B=mix(a,b,e),inside=([x,y])=>[x-d*dy/l,y+d*dx/l],C=inside(B),D=inside(A)
      if(last<s)panel(mix(a,b,last),A,z,t,c)
      if(lo>z)panel(A,B,z,lo,c)
      if(hi<t)panel(A,B,hi,t,c)
      panel(A,D,lo,hi,0x786e62);panel(D,C,lo,hi,col);panel(C,B,lo,hi,0x81786c)
      face([A,B,C,D].map(q=>[...q,lo]),0xaaa294,'building')
      face([D,C,B,A].map(q=>[...q,hi]),0x736e66,'building')
      last=e
    }
    if(last<1)panel(mix(a,b,last),b,z,t,c)
  }
  function band(z,t,c){for(let i=0;i<4;i++)edge(i,z,t,c)}
  const deck=(z,c)=>shop.horizontal('plain',p,z,c,'roof')
  function step(u,v,w,f,z,t,c){
    const q=[uv(u,v),uv(w,v),uv(w,f),uv(u,f)]
    shop.wall('plain',q,z,t-z,c,'roof');shop.horizontal('plain',q,t,c,'roof')
  }
  // 沿 u 的单段瓦坡；山墙封边也遵守共墙位。
  function slope(base,v,z,w,t,c){
    const a=uv(0,v),b=uv(1,v),d=uv(0,w),e=uv(1,w)
    face([[...a,z],[...b,z],[...e,t],[...d,t]],c)
    for(const [i,x,y] of [[1,b,e],[3,a,d]]){
      if(!(mask&(1<<i)))continue
      const q=[[...x,base],[...y,base]]
      if(t>base)q.push([...y,t]);if(z>base)q.push([...x,z])
      if(q.length>2)face(i===3?q.reverse():q,0x90897f,'building')
    }
  }
  return {h,edge,band,deck,step,slope,uv,face,p}
}

// 360 / 440，+8/+10：窄长平房，浅灰连续高侧窗，后沿压顶。
function ribbon({h,edge,band,deck,step}){
  band(0,.32,0x777169)
  const c=0xb5afa2
  edge(0,.32,4.21,c,[[.06,.18,.32,2.69,0x513e32,.26],[.24,.52,2.52,3.62],[.55,.94,2.52,3.62]])
  edge(1,.32,4.21,c,[[.3,.7,1.2,2.8]])
  edge(2,.32,4.21,c);edge(3,.32,4.21,c)
  band(4.21,4.38,0x88837d);deck(4.38,0x999793)
  step(.02,.91,.98,.99,4.38,h,0xaba79e)
}
// 361 / 441，+16/+19：宽三间，明瓦四坡，两端收脊。
function hip({h,edge,band,p,uv,face}){
  const c=0xc1b39f,z=3.31
  band(0,.18,0x857869)
  edge(0,.18,z,c,[[.08,.29,.85,2.62],[.43,.57,.18,2.78,0x604533,.36],[.71,.92,.85,2.62]])
  edge(1,.18,z,c,[[.17,.39,1.28,2.47],[.61,.83,1.28,2.47]])
  edge(2,.18,z,c,[[.19,.34,1.94,2.69],[.66,.81,1.94,2.69]])
  edge(3,.18,z,c)
  const [a,b,d,e]=p.map(q=>[...q,z]),L=[...uv(.19,.5),h],R=[...uv(.81,.5),h]
  face([a,b,R,L],0x98928a);face([b,d,R],0x817970);face([d,e,L,R],0x8b837c);face([e,a,L],0xa39b90)
}
// 362 / 443，+30/+35：亮灰长厢，偏脊缓折坡；13 的第2边连山尖均不补。
function wing({h,edge,band,slope}){
  const c=0xc7c3b9,z=3.38
  band(0,.24,0x89857d)
  edge(0,.24,z,c,[[.05,.17,1,2.65],[.22,.34,1,2.65],[.4,.49,.24,2.73,0x554437,.28],[.57,.72,.96,2.65],[.79,.94,.96,2.65]])
  edge(2,.24,z,c,[[.14,.26,2,2.78],[.46,.58,2,2.78],[.78,.9,2,2.78]])
  edge(3,.24,z,c,[[.37,.63,1.34,2.54]])
  slope(z,0,z,.18,3.66,0x9b9996);slope(z,.18,3.66,.56,h,0xadaaa6);slope(z,.56,h,1,z,0x989692)
}
// 363 / 452，-11/+9：小进深暗门间，平顶错台，端部抬高。
function gate({h,edge,deck,step}){
  const c=0xa39a87
  edge(0,0,4.03,c,[[.23,.72,0,3.31,0x443d34,.41],[.79,.9,1.35,2.64]])
  edge(1,0,4.03,c);edge(2,0,4.03,c,[[.34,.65,2.9,3.6]])
  edge(3,0,4.03,c,[[.29,.64,1.11,2.34]])
  deck(4.03,0x827f74);step(.015,.02,.35,.98,4.03,h,0x999486)
}
// 364 / 453，-17/+9：近方低厅，深灰平屋面，两道低矮采光带。
function lowHall({h,edge,band,deck,step}){
  const c=0x99988f
  edge(0,0,2.74,c,[[.08,.19,.83,2.14],[.24,.35,.83,2.14],[.64,.84,0,2.44,0x454239,.29]])
  edge(1,0,2.74,c,[[.12,.44,1.66,2.3],[.56,.88,1.66,2.3]])
  edge(2,0,2.74,c,[[.39,.48,0,2.18,0x51463d],[.6,.78,.91,2.18]])
  edge(3,0,2.74,c,[[.12,.27,1,2.17],[.41,.56,1,2.17],[.7,.85,1,2.17]])
  band(2.74,2.91,0x767770);deck(2.91,0x737771)
  step(.21,.29,.79,.36,2.91,h,0x59686b);step(.21,.64,.79,.71,2.91,h,0x59686b)
}
// 365 / 454，-1/+16：宽而低，浅色双跨连坡，中沟略高于檐。
function twin({h,edge,slope}){
  const z=2.48,c=0xbdbeb9
  edge(0,0,z,c,[[.1,.26,1.27,2.04],[.42,.58,1.27,2.04],[.74,.9,1.27,2.04]])
  edge(1,0,z,c,[[.14,.34,0,2.19,0x56514a,.23],[.64,.86,0,2.19,0x56514a,.23]])
  edge(2,0,z,c,[.06,.24,.42,.6,.78].map(s=>[s,s+.14,.74,2.1]))
  edge(3,0,z,c,[[.16,.31,.85,2],[.68,.83,.85,2]])
  slope(z,0,z,.25,h,0xa1a5a7);slope(z,.25,h,.5,2.57,0x929799)
  slope(z,.5,2.57,.75,h,0xabafb0);slope(z,.75,h,1,z,0x999fa1)
}
// 366 / 436，+7/+100：季差极大，不按峰值漂白；窄条深檐、短坡朝背面。
function asymmetric({h,edge,band,slope}){
  const c=0xaaa69e,z=3.64
  edge(0,0,3.42,c,[[.07,.21,0,2.79,0x574537,.34],[.31,.58,.68,2.76],[.64,.91,.68,2.76]])
  edge(1,0,3.42,c,[[.32,.68,1.6,2.73]])
  edge(2,0,3.42,c,[[.08,.38,2.28,2.99],[.57,.87,2.28,2.99]])
  edge(3,0,3.42,c);band(3.42,z,0x655c54)
  slope(z,0,z,.66,h,0x93928f);slope(z,.66,h,1,z,0x777570)
}
// 367 / 1156，-6/-48：深色长排，三组分户，双坡窄平脊。
function range({h,edge,band,slope}){
  const c=0x979990,z=2.51,front=[]
  for(const s of [.025,.355,.685])front.push([s,s+.068,.78,2.02],[s+.094,s+.14,.12,2.22,0x453a32,.24],[s+.169,s+.269,.78,2.02])
  band(0,.12,0x676763);edge(0,.12,z,c,[.09,.25,.42,.58,.75,.91].map(s=>[s,s+.045,1.56,2.12]))
  edge(1,.12,z,c);edge(2,.12,z,c,front);edge(3,.12,z,c,[[.31,.64,.96,2]])
  slope(z,0,z,.475,h,0x686d69);slope(z,.475,h,.525,h,0x535955);slope(z,.525,h,1,z,0x747873)
}
// 368 / 462，-5/+10：浅暖色短铺，通高展示窗，前沿高平额。
function shopfront({h,edge,band,deck,step}){
  const c=0xc2b9ac
  edge(0,0,3.69,c,[[.07,.57,.39,3.13,0x506269,.18],[.63,.91,0,3.13,0x39484b,.37]])
  edge(1,0,3.69,c,[[.17,.68,.61,3.13]])
  edge(2,0,3.69,c);edge(3,0,3.69,c)
  band(3.69,4.16,0xa09689);deck(4.16,0xa6a29d);step(.01,.01,.99,.13,4.16,h,0xbdb4a9)
}
// 369 / 1157，+5/-9：暗灰方体，转角高窗，居中退台平顶。
function square({h,edge,band,deck,step}){
  const c=0x999b93
  band(0,.21,0x74746b)
  edge(0,.21,4.02,c,[[.14,.31,.21,2.76,0x50453a,.31],[.55,.94,2.14,3.48]])
  edge(1,.21,4.02,c,[[.06,.45,2.14,3.48],[.63,.81,1.03,2.74]])
  edge(2,.21,4.02,c,[[.22,.32,1.23,3.1],[.4,.5,1.23,3.1],[.58,.68,1.23,3.1]])
  edge(3,.21,4.02,c,[[.32,.68,1.8,2.7]])
  deck(4.02,0x787b75);step(.16,.16,.84,.84,4.02,4.42,0x858984);step(.22,.22,.78,.78,4.42,h,0x737771)
}
const designs=new Map([[440,ribbon],[441,hip],[443,wing],[452,gate],[453,lowHall],
  [454,twin],[436,asymmetric],[1156,range],[462,shopfront],[1157,square]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
