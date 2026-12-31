// 东四 faces[0..9]，轮廓 © OpenStreetMap contributors。高度沿用登记估值。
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

// 18 六边折角，季差缺测；保留凹口，推断七层、折角楼梯窄窗和退后机房。
function notch({h,p,belt,edge,cap,curb}){
  belt(0,.42,0x807970)
  for(let k=0;k<7;k++){
    const z=.42+k*3.1,t=z+3.1,c=k?0xc4beb6:0xa49989
    const lights=xs=>xs.map(x=>[x,x+.071,z+.78,z+2.56,0x58676d])
    edge(0,z,t,c,lights([.06,.19,.32,.61,.74,.87]))
    edge(1,z,t,c,lights([.13,.32,.68]))
    edge(2,z,t,c,[[.39,.59,z+.36,z+2.79]])
    edge(3,z,t,c,lights([.17,.37,.57,.77]))
    edge(4,z,t,c,[...lights([.05,.16,.27]),k?[.43,.57,z+.78,z+2.56]:[.42,.58,z,z+2.93,0x39454a,.48],...lights([.66,.77,.88])])
    edge(5,z,t,c,lights([.04,.14,.24,.34,.57,.67,.77,.87]))
  }
  belt(22.12,22.36,0x938e86,'roof');cap(p,22.36,0xb7b5b3)
  curb([[1829,948],[1816,948],[1816,942],[1829,942]],22.36,h,0xa39e97)
}

// 32 0/-4：近等亮平顶，侧向卷门与背面两扇气窗，窄边压顶。
function shed({p,h,uv,edge,belt,cap,curb}){
  edge(0,0,4.26,0xa39c91,[[.13,.55,.06,3.42,0x555b59,.28],[.7,.86,.08,2.32,0x584b40]])
  edge(1,0,4.26,0x999489);edge(3,0,4.26,0x999489)
  edge(2,0,4.26,0x999489,[[.19,.37,2.55,3.33],[.53,.71,2.55,3.33]])
  belt(4.26,4.43,0x726e69,'roof');cap(p,4.43,0x999794)
  curb([p[0],p[1],uv(1,.045),uv(0,.045)],4.43,h,0xaca8a0)
}

// 31 -1/+11：不判坡向；中置低矮采光台，转角服务窗与单门分面。
function kiosk({p,h,uv,edge,belt,cap,curb}){
  belt(0,.24,0x575c5b)
  edge(0,.24,4.12,0x898986,[[.11,.57,1.04,2.39,0x36474b,.24]])
  edge(1,.24,4.12,0x898986,[[.12,.38,1.04,2.39],[.65,.84,.24,2.48,0x49423c]])
  edge(2,.24,4.12,0x848480);edge(3,.24,4.12,0x848480)
  cap(p,4.12,0x6c7375)
  const light=[uv(.28,.34),uv(.73,.34),uv(.73,.6),uv(.28,.6)]
  belt(4.12,4.53,0x485b60,'roof',light);curb(light,4.53,h,0x959e9e)
}

// 30 -18/-30：边0贴邻，亮坡较窄。背靠高墙的窄间，边2偏门加竖窗。
function narrow({h,course,edge,belt}){
  belt(0,.16,0x575651)
  edge(0,.16,3.74,0x858583);edge(1,.16,3.74,0x969288);edge(3,.16,3.74,0x969288)
  edge(2,.16,3.74,0x969288,[[.12,.33,.16,2.47,0x574636,.19],[.55,.65,.7,2.57],[.71,.81,.7,2.57]])
  course(3.74,0,3.74,.41,h,0x898f94)
  course(3.74,.41,h,.85,3.88,0x71777c)
  course(3.74,.85,3.88,1,3.74,0x676f75)
}

// 35 +2/+59：冬季末端显亮，推断蓝灰板大跨厅，边3封闭，双装卸口。
function hall({h,edge,course,belt}){
  edge(0,0,3.08,0xaaa8a0,[[.09,.32,.04,2.85,0x545d69,.32],[.39,.62,.04,2.85,0x535965,.32],[.81,.9,.08,2.24,0x42484b]])
  edge(1,0,3.08,0xa3a197,[[.23,.76,1.98,2.66]])
  edge(2,0,3.08,0xa3a197,[[.12,.39,1.6,2.58],[.49,.76,1.6,2.58]])
  edge(3,0,3.08,0x93918c);belt(3.08,3.22,0x525866,'roof')
  course(3.22,0,3.22,.52,4.49,0x757e90)
  course(3.22,.52,4.49,.54,h,0x9ba6bc)
  course(3.22,.54,h,.56,4.49,0x858fa3)
  course(3.22,.56,4.49,1,3.22,0x939bb0)
}

// 34 +24/+9：斜置短排，推断折檐灰瓦、中央对开木门，两翼低窗。
function shortRange({h,edge,belt,course}){
  belt(0,.19,0x686159)
  edge(0,.19,3.51,0x9a9286,[[.07,.3,.85,2.2],[.39,.496,.19,2.61,0x503c30,.23],[.504,.61,.19,2.61,0x503c30,.23],[.7,.93,.85,2.2]])
  edge(1,.19,3.51,0x958f84);edge(3,.19,3.51,0x958f84)
  edge(2,.19,3.51,0x958f84,[[.43,.57,2.22,2.83]])
  course(3.51,0,3.51,.18,3.75,0x686d6b)
  course(3.51,.18,3.75,.48,h,0x747876)
  course(3.51,.48,h,.83,3.73,0x858987)
  course(3.51,.83,3.73,1,3.51,0x90938e)
}

// 29 -3/+16：季差异号，不推断强阴阳坡；长条两端收山，三户错列入口。
function longRange({h,p,uv,surface,edge,belt}){
  belt(0,.12,0x655e54)
  edge(0,.12,3.32,0x988e80,[[.04,.16,.83,2.28],[.2,.28,.12,2.46,0x584332],[.36,.44,.12,2.46,0x584332],[.48,.6,.83,2.28],[.7,.83,.83,2.28],[.87,.95,.12,2.46,0x584332]])
  edge(1,.12,3.32,0x8e877c);edge(3,.12,3.32,0x8e877c)
  edge(2,.12,3.32,0x8e877c,[[.19,.27,1.81,2.35],[.46,.54,1.81,2.35],[.79,.87,1.81,2.35]])
  const [a,b,c,d]=p.map(q=>[...q,3.32]),l=[...uv(.13,.5),h],r=[...uv(.82,.5),h]
  surface([a,b,r,l],0x838077);surface([b,c,r],0x747167)
  surface([c,d,l,r],0x88847b);surface([d,a,l],0x908c80)
}

// 19 缺季差，切角面作首层大堂，边2整面盲墙；推断四层与双段设备带。
function chamfer({p,h,edge,belt,cap,curb}){
  for(const z of [0,4.08,7.5,10.92]){
    const t=z+(z?3.24:3.9),c=z?0xbab2a7:0xa49a8d
    const ribbon=(a,b)=>[a,b,z+.96,t-.53,0x516269,.18]
    edge(0,z,t,c,z?[ribbon(.16,.84)]:[ribbon(.06,.26),[.31,.69,.06,3.47,0x354751,.63],ribbon(.74,.94)])
    edge(1,z,t,c,[ribbon(.06,.22),ribbon(.27,.43),ribbon(.62,.92)])
    edge(2,z,t,c)
    edge(3,z,t,c,[ribbon(.04,.24),ribbon(.3,.48),ribbon(.54,.72),ribbon(.78,.96)])
    edge(4,z,t,c,[ribbon(.08,.23),ribbon(.34,.49),ribbon(.6,.75),z?ribbon(.83,.93):[.83,.93,.1,2.92,0x474748]])
    belt(t,t+.18,0xd1c9ba)
  }
  cap(p,14.34,0xa9a5a1)
  curb([[1776,929],[1776,911],[1781,911],[1781,929]],14.34,h,0x908d86)
  curb([[1784,936],[1784,932],[1797,932],[1797,936]],14.34,14.85,0xbdb9b1)
}

// 28 +13/+18：边3盲封，浅色末坡；推断偏脊、宽平脊瓦和靠端廊门。
function sideWing({h,edge,course,belt}){
  edge(0,0,3.17,0x928e82,[[.09,.22,1.34,2.39],[.38,.51,1.34,2.39],[.67,.8,1.34,2.39]])
  edge(1,0,3.17,0x8e8a80);edge(3,0,3.17,0x8e8a80)
  edge(2,0,3.17,0xa09989,[[.06,.23,.1,2.6,0x584739,.38],[.34,.54,.72,2.36],[.59,.79,.72,2.36],[.84,.93,1.63,2.36]])
  belt(3.17,3.31,0x504c43,'roof')
  course(3.31,0,3.31,.425,h,0x797975)
  course(3.31,.425,h,.46,h,0xaaa79a)
  course(3.31,.46,h,1,3.31,0x8b8b86)
}

// 27 +58/+76：近方形，强差不等同双坡；推断两级平顶，亮端抬高，错层高窗。
function splitDeck({h,p,uv,edge,cap,panel}){
  const a=uv(0,.43),b=uv(1,.43),z=4.02
  edge(0,0,z,0x8f887d,[[.1,.39,.76,2.65],[.45,.58,.09,2.62,0x483d33,.29],[.68,.9,.76,2.65]])
  edge(1,0,z,0x968f83,[[.55,.73,1.86,3.22],[.78,.92,1.86,3.22]])
  edge(2,0,z,0x968f83,[[.21,.32,2.1,3.04],[.68,.79,2.1,3.04]])
  edge(3,0,z,0x968f83,[[.26,.39,.12,2.43,0x51453c]])
  cap([p[0],p[1],b,a],z,0x605f5b)
  panel(b,p[2],z,h,0x968f83);panel(p[2],p[3],z,h,0x968f83);panel(p[3],a,z,h,0x968f83)
  panel(a,b,z,4.13,0x706b62);panel(a,b,4.13,4.48,0x465659);panel(a,b,4.48,h,0xb5afa4,'roof')
  cap([a,b,p[2],p[3]],h,0x9e9d99)
}

const designs=new Map([[18,notch],[32,shed],[31,kiosk],[30,narrow],[35,hall],
  [34,shortRange],[29,longRange],[19,chamfer],[28,sideWing],[27,splitDeck]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
