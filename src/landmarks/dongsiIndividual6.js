// 东四 faces[60..69]，轮廓 © OpenStreetMap contributors (ODbL)。沿用登记高度，
// 层数、开口、脊线、屋顶附属物均为推算。双季亮差仅辅助配色，不据此认定材质。
const mix=([x,y],[a,b],s)=>[x+(a-x)*s,y+(b-y)*s]
function parts(shop,[,,h,,,,,mask,raw]){
  const p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  const uv=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const top=(pts,c,k='roof')=>pts.length===3?shop.face('plain',pts,c,k):shop.quad('plain',pts,c,k)
  const panel=(a,b,z,t,c)=>top([[...a,z],[...b,z],[...b,t],[...a,t]],c,'building')
  const belt=(z,t,c)=>shop.wall('plain',p,z,t-z,c,'building')
  const deck=(z,c,r=p)=>shop.horizontal('plain',r,z,c,'roof')
  function block(r,z,t,c,lid){
    shop.wall('plain',r,z,t-z,c,'roof');deck(t,lid,r)
  }
  const rect=(a,b,c,d)=>[uv(a,b),uv(c,b),uv(c,d),uv(a,d)]
  // 原环逆时针；凹入窗洞仅切在邻接掩码允许的边上。
  function edge(i,z,t,c,holes=[]){
    const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)
    const inset=([x,y],d)=>[x-d*dy/l,y+d*dx/l]
    let prev=a
    if(mask&(1<<i))for(const [s,e,lo,hi,col=0x465659,d=.13] of holes){
      const A=mix(a,b,s),B=mix(a,b,e),C=inset(B,d),D=inset(A,d)
      panel(prev,A,z,t,c);if(lo>z)panel(A,B,z,lo,c)
      panel(A,B,hi,t,c);panel(A,D,lo,hi,0x777064);panel(D,C,lo,hi,col);panel(C,B,lo,hi,0x81796d)
      top([A,B,C,D].map(q=>[...q,lo]),0xb6ad9d,'building')
      top([D,C,B,A].map(q=>[...q,hi]),0x736c61,'building');prev=B
    }
    panel(prev,b,z,t,c)
  }
  // 单条坡面及两端山墙，允许一端收为三角。
  function slope(z,v,a,w,b,c,end=0x938a7d){
    const A=uv(0,v),B=uv(1,v),C=uv(1,w),D=uv(0,w)
    top([[...A,a],[...B,a],[...C,b],[...D,b]],c)
    for(const [x,y,r,s] of [[B,C,a,b],[D,A,b,a]]){
      const f=[[...x,z],[...y,z]]
      if(s>z)f.push([...y,s]);if(r>z)f.push([...x,r]);top(f,end,'building')
    }
  }
  return {p,h,uv,top,edge,belt,deck,block,rect,slope,panel}
}

// 131 | 9.5 × 4.2，+13/+9。三间，中门朝边2，窄平脊。
function threeBays({h,edge,belt,slope}){
  const z=h-1.07
  belt(0,.32,0x736e66)
  edge(0,.32,z,0xa0998e,[[.19,.33,1.83,2.53],[.67,.81,1.83,2.53]])
  edge(1,.32,z,0x948d82)
  edge(2,.32,z,0xb0a798,[[.07,.28,.88,2.69],[.42,.58,.32,2.84,0x624639,.24],[.72,.93,.88,2.69]])
  edge(3,.32,z,0x968f84,[[.35,.65,2,2.64]])
  slope(z,0,z,.48,h,0x757675);slope(z,.48,h,.52,h,0x585957);slope(z,.52,h,1,z,0x878682)
}
// 130 | -4/+2，无稳定向差。短屋推算两端收坡，入口偏向边0一端。
function clipped({p,h,uv,edge,top}){
  const z=h-.94,[a,b,c,d]=p.map(q=>[...q,z]),l=[...uv(.21,.49),h],r=[...uv(.79,.49),h]
  edge(0,0,z,0x948d80,[[.1,.28,.08,2.58,0x504239],[.48,.85,1,2.49]])
  edge(1,0,z,0x827d74,[[.39,.61,2.14,2.75]])
  edge(2,0,z,0x90887d,[[.16,.34,1.36,2.4],[.51,.69,1.36,2.4]])
  edge(3,0,z,0x887f73)
  top([a,b,r,l],0x636765);top([b,c,r],0x575c5a);top([c,d,l,r],0x666967);top([d,a,l],0x747573)
}
// 99 | 37.7 × 20.4，登记仅3.1，+7/-35反号。低平大跨，分缝与两列低采光带为推算。
function broad({h,edge,belt,deck,rect,block}){
  const z=h-.34
  edge(0,0,z,0x969791,Array.from({length:9},(_,i)=>[.035+i*.106,.109+i*.106,1.45,2.34]))
  edge(1,0,z,0x898b85,[[.11,.29,.05,2.55,0x565956],[.37,.55,.05,2.55,0x565956],[.78,.9,.05,2.29]])
  edge(2,0,z,0x999892,Array.from({length:6},(_,i)=>[.05+i*.16,.15+i*.16,1.66,2.38]))
  edge(3,0,z,0xaba89d,[[.12,.32,.82,2.37],[.42,.58,.02,2.49,0x35494b,.32],[.68,.88,.82,2.37]])
  belt(z,h-.23,0x666965);deck(h-.23,0x696f6f)
  for(const v of [.22,.68])for(const u of [.09,.39,.69])block(rect(u,v,u+.21,v+.1),h-.23,h,0x929491,0x839495)
  for(const u of [.345,.645])block(rect(u,.01,u+.004,.99),h-.23,h-.16,0x575e61,0x878985)
}
// 156 | 六顶点凹院，无双季差值。按9.5米推三层，内角两翼分别布窗，屋面退台避开凹口。
function elbow({p,h,edge,belt,deck,block}){
  const bays=(n,z)=>Array.from({length:n},(_,j)=>[(j+.21)/n,(j+.79)/n,z+.88,z+2.38])
  for(const z of [0,3,6]){
    const t=z+2.82,front=bays(13,z),court=bays(6,z)
    if(!z){front.splice(5,2,[.396,.53,0,2.66,0x39494b,.52]);court[1]=[.19,.31,0,2.6,0x584939,.34]}
    edge(0,z,t,0xb6b2a8,front);edge(1,z,t,0xa19d92,bays(9,z));edge(2,z,t,0xbab5aa,bays(7,z))
    edge(3,z,t,0x99968c,bays(4,z));edge(4,z,t,0xb0aa9e,court);edge(5,z,t,0xa39f95,bays(3,z))
    belt(t,z+3,0x87857e)
  }
  deck(9,0x858581)
  const wing=(s,t)=>mix(mix(p[1],p[0],s),mix(p[2],p[3],s),t)
  block([wing(.34,.81),wing(.34,.6),wing(.12,.6),wing(.12,.81)],9,h,0x74746f,0xa09f97)
  const arm=(s,t)=>mix(mix(p[0],p[1],s),mix(p[5],p[4],s),t)
  block([arm(.06,.2),arm(.19,.2),arm(.19,.74),arm(.06,.74)],9,9.32,0x666963,0x979891)
}
// 160 | 边2贴159，背墙不开洞。-20/-75，背坡压暗，宽进深推算折坡。
function deep({h,edge,slope,belt}){
  const z=3.06
  edge(0,0,2.91,0xb4a895,[[.05,.21,.72,2.38],[.25,.4,.72,2.38],[.45,.55,.06,2.59,0x704638,.29],[.6,.75,.72,2.38],[.79,.95,.72,2.38]])
  edge(1,0,2.91,0x998f81,[[.16,.32,1.3,2.25]])
  edge(2,0,2.91,0x827d73);edge(3,0,2.91,0xa59c90,[[.22,.37,1,2.35],[.63,.78,1,2.35]])
  belt(2.91,z,0x58483d)
  slope(z,0,z,.17,3.38,0x99938a);slope(z,.17,3.38,.53,h,0x8a867e)
  slope(z,.53,h,.87,3.32,0x5e6060);slope(z,.87,3.32,1,z,0x545754)
}
// 159 | 18.6 × 2.45，边0邻160。-5/+29，沿边2推算连续高窗及后缘压顶。
function gallery({h,edge,belt,block,deck,rect}){
  edge(0,0,4.23,0x928f87);edge(1,0,4.23,0xaaa69d,[[.25,.75,0,2.58,0x63584c]])
  edge(2,0,4.23,0xbab7ac,Array.from({length:10},(_,i)=>[.017+i*.098,.094+i*.098,1.9,3.66,0x526165,.09]))
  edge(3,0,4.23,0xaba89f,[[.32,.68,2.52,3.61]])
  belt(4.23,4.4,0x747875);deck(4.4,0x8b9090);block(rect(0,0,1,.08),4.4,h,0x777b79,0xabada8)
}
// 157 | +26/-13，斜置短体，推算入口上方低平台与后半高顶。
function step({h,p,uv,edge,deck,panel}){
  const z=3.86,a=uv(0,.34),b=uv(1,.34),c=0xaca69a
  edge(0,0,z,0xbfb7a6,[[.11,.45,.96,2.88],[.62,.84,.04,2.75,0x584c40,.31]])
  edge(1,0,z,c,[[.48,.79,1.5,2.7]]);edge(2,0,z,c);edge(3,0,z,c,[[.14,.36,1.9,2.79]])
  deck(z,0xa29e95,[p[0],p[1],b,a]);panel(a,b,z,h,0x77766e)
  panel(b,p[2],z,h,c);panel(p[2],p[3],z,h,c);panel(p[3],a,z,h,c);deck(h,0x93918c,[a,b,p[2],p[3]])
}
// 161 | +52/+22，两季同向。窄屋偏脊，向边2留宽亮坡，门移至山端。
function offset({h,edge,slope}){
  const z=3.41
  edge(0,0,z,0xa59e93,[[.27,.4,1.89,2.65],[.6,.73,1.89,2.65]])
  edge(1,0,z,0xbdb5aa,[[.32,.68,.03,2.75,0x624c3d,.23]])
  edge(2,0,z,0xbeb8af,[[.08,.23,.85,2.56],[.29,.44,.85,2.56],[.56,.71,.85,2.56],[.77,.92,.85,2.56]])
  edge(3,0,z,0xada79e);slope(z,0,z,.43,h,0x707375);slope(z,.43,h,1,z,0xa19fa0)
}
// 158 | -9/+2，长条近等灰。推算缓坡，边0双门分户，背面高窗。
function twin({h,edge,belt,slope}){
  const z=3.78
  belt(0,.17,0x756e65)
  edge(0,.17,z,0xada496,[[.06,.22,.94,2.71],[.29,.39,.17,2.67,0x694b3b],[.61,.71,.17,2.67,0x594539],[.78,.94,.94,2.71]])
  edge(1,.17,z,0x91897f);edge(2,.17,z,0x999288,[[.18,.31,2.06,2.94],[.69,.82,2.06,2.94]])
  edge(3,.17,z,0x9b9186,[[.3,.7,1.3,2.59]])
  slope(z,0,z,.5,h,0x7d7b76);slope(z,.5,h,1,z,0x757572)
}
// 162 | 近方形，+12/+10，推算周边矮女儿墙，边2压顶略亮。
function square({h,edge,belt,deck,rect,block}){
  const z=h-.29
  edge(0,0,4,0xb4aa99,[[.13,.38,1.12,2.9],[.62,.87,1.12,2.9]])
  edge(1,0,4,0xaca394,[[.17,.37,.03,2.76,0x564437],[.54,.85,1.1,2.77]])
  edge(2,0,4,0xbfb5a4,[[.23,.77,2.27,3.16]])
  edge(3,0,4,0xa49b8c,[[.35,.65,1.58,2.72]])
  belt(4,z,0x817a70);deck(z,0x8d8882)
  for(const r of [rect(0,0,1,.035),rect(0,.035,.035,.965),rect(.965,.035,1,.965)])block(r,z,h,0x918b80,0xaba598)
  block(rect(0,.965,1,1),z,h,0x999185,0xbcb5a7)
}
const designs=new Map([[131,threeBays],[130,clipped],[99,broad],[156,elbow],[160,deep],
  [159,gallery],[157,step],[161,offset],[158,twin],[162,square]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(parts(shop,row))
  return true
}
