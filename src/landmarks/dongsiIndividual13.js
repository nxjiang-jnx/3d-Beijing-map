// 东四 faces[130..139]，轮廓 © OpenStreetMap contributors。高度沿用登记估值。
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


// 1040 宽进深、两季边2均暗。推断高厅，前部缓坡接陡坡，背侧高窗。
function hall({h,edge,belt,course}){
  belt(0,.26,0x726e68)
  edge(0,.26,3.64,0xb2aa9c,[[.06,.21,.94,2.8],[.26,.37,.94,2.8],[.42,.58,.26,3.13,0x604339,.38],[.63,.74,.94,2.8],[.79,.94,.94,2.8]])
  edge(1,.26,3.64,0xa49f96,[[.19,.3,.26,2.52,0x574941]])
  edge(2,.26,3.64,0x999589,[[.18,.39,2.34,3.05],[.61,.82,2.34,3.05]])
  edge(3,.26,3.64,0xa49f96)
  course(3.64,0,3.64,.16,3.93,0x85847d)
  course(3.64,.16,3.93,.54,h,0x80817b)
  course(3.64,.54,h,1,3.64,0x626660)
}

// 1043 青灰、季差近零，不据绿值判定材质。推断短脊四坡收山，侧入口。
function hip({p,h,uv,surface,edge,belt}){
  edge(0,0,3.04,0xabaea3,[[.12,.36,.9,2.29],[.42,.51,0,2.4,0x594f43,.26],[.69,.86,1.24,2.29]])
  edge(1,0,3.04,0x999f95,[[.37,.65,1.6,2.45]])
  edge(2,0,3.04,0xa6a79c,[[.1,.24,1,2.13],[.32,.46,1,2.13],[.67,.86,1,2.13]])
  edge(3,0,3.04,0x999f95)
  belt(3.04,3.18,0x5c6159,'roof')
  const [a,b,c,d]=p.map(q=>[...q,3.18]),l=[...uv(.17,.5),h],r=[...uv(.83,.5),h]
  surface([a,b,r,l],0x7c8982);surface([b,c,r],0x76817a)
  surface([c,d,l,r],0x77857e);surface([d,a,l],0x838e87)
}

// 1042 低窄长屋，弱同向差。推断硬山小平脊，双户错位门窗。
function pair({edge,course,h}){
  edge(0,0,2.38,0xaaa69b,[[.07,.15,0,2.06,0x604c40],[.19,.41,.77,1.96],[.55,.72,.86,2.02],[.77,.86,0,2.12,0x54483d]])
  edge(1,0,2.38,0x958f87)
  edge(2,0,2.38,0x9e9b92,[[.23,.34,1.56,2.04],[.68,.76,1.52,2.04]])
  edge(3,0,2.38,0x958f87,[[.34,.6,.96,1.93]])
  course(2.38,0,2.38,.48,h,0x797a75)
  course(2.38,.48,h,.51,h,0x565852)
  course(2.38,.51,h,1,2.38,0x6c706b)
}

// 727 方形暗顶，季差反号；推断平顶高间、偏置出屋面间，边0共墙。
function loft({edge,belt,cap,curb,p,uv,h}){
  edge(0,0,4.54,0x928f85)
  edge(1,0,4.54,0xa6a298,[[.1,.21,0,2.5,0x464442],[.43,.81,2.86,3.91]])
  edge(2,0,4.54,0xa9a497,[[.08,.28,1,3.43],[.36,.65,0,3.7,0x505856,.32],[.73,.93,1,3.43]])
  edge(3,0,4.54,0x99968e,[[.24,.38,2.91,3.84],[.5,.64,2.91,3.84]])
  belt(4.54,4.78,0x646863,'roof');cap(p,4.78,0x656c66)
  curb([uv(.54,.09),uv(.91,.09),uv(.91,.39),uv(.54,.39)],4.78,h,0x81847d)
}

// 726 仅1.9米宽，两长边均封闭；单季强差不足以改坡，推断端门连廊、暗侧压边。
function passage({edge,belt,cap,p,curb,uv,h}){
  edge(0,0,4.13,0xaba498);edge(2,0,4.13,0x9a9388)
  edge(1,0,4.13,0xbcb4a4,[[.12,.88,0,2.71,0x373b38,.46],[.89,.96,2.9,3.6]])
  edge(3,0,4.13,0xb6afa3,[[.2,.8,0,2.34,0x574b42,.23]])
  belt(4.13,4.39,0x8f897f,'roof');cap(p,4.39,0x979188)
  curb([uv(0,.85),uv(1,.85),p[2],p[3]],4.39,h,0x625f59)
}

// 725 贴廊侧无开口；一季背坡暗，推断偏脊、长背坡脚折缓，院侧三组开间。
function rowHouse({edge,h,course}){
  edge(0,0,2.32,0x989184)
  edge(1,0,2.32,0xa49c90,[[.54,.78,0,2.05,0x604f45]])
  edge(2,0,2.32,0xbdb2a2,[[.04,.19,.8,1.99],[.22,.28,0,2.08,0x634437],[.36,.47,.84,2],[.5,.61,.84,2],[.7,.76,0,2.08,0x624a3c],[.79,.95,.8,1.99]])
  edge(3,0,2.32,0xa49c90)
  course(2.32,0,2.32,.44,h,0x938c83)
  course(2.32,.44,h,.83,2.47,0x6d6964)
  course(2.32,.83,2.47,1,2.32,0x605e5a)
}

// 586 两季强烈明暗分坡；推断两端直山，脊瓦略高，宽门偏东。
function range({edge,h,belt,course}){
  edge(0,0,2.2,0xc1b7a9,[[.08,.23,0,2.1,0x674e42,.31],[.33,.49,.65,1.96],[.56,.72,.65,1.96],[.79,.92,.92,1.96]])
  edge(1,0,2.2,0xada699,[[.42,.58,1.35,1.94]])
  edge(2,0,2.2,0xaaa194,[[.4,.55,1.43,1.92]])
  edge(3,0,2.2,0xaca495)
  belt(2.2,2.34,0x756859)
  course(2.34,0,2.34,.48,2.98,0xa39a8d)
  course(2.34,.48,2.98,.5,h,0x837b6f)
  course(2.34,.5,h,.52,2.98,0x645d54)
  course(2.34,.52,2.98,1,2.34,0x66635f)
}

// 587 绿值较高、窄深，阴坡较暗。推断高侧采光带与小跨双坡。
function highLight({edge,h,course,belt}){
  edge(0,0,3,0x999b92,[[.11,.28,.94,2.3],[.35,.52,.94,2.3],[.71,.88,0,2.46,0x51493f]])
  edge(1,0,3,0x909188);edge(2,0,3,0x98988f);edge(3,0,3,0x909188)
  belt(3,3.14,0x655f57)
  edge(0,3.14,3.94,0xb1aea4,[[.08,.46,3.23,3.79],[.54,.92,3.23,3.79]])
  for(const i of [1,2,3])edge(i,3.14,3.94,0xa09f94)
  course(3.94,0,3.94,.57,h,0x797d74)
  course(3.94,.57,h,1,3.94,0x5d635c)
}

// 584 正差双季一致，仍按F，推断边2明亮抬高平带和前侧深门洞。
function strip({edge,p,uv,panel,cap,h}){
  edge(0,0,4.17,0xbab2a7,[[.06,.28,0,2.87,0x564e45,.42],[.38,.61,1.05,2.55],[.66,.89,1.05,2.55]])
  edge(1,0,4.17,0xb5afa3,[[.21,.67,2.75,3.46]])
  edge(2,0,4.17,0xc0bbae,[[.12,.42,2.51,3.45],[.54,.8,2.51,3.45]])
  edge(3,0,4.17,0xb5afa3)
  const a=uv(0,.46),b=uv(1,.46)
  cap([p[0],p[1],b,a],4.17,0x6e6b66)
  const upper=[a,b,p[2],p[3]]
  upper.forEach((q,i)=>panel(q,upper[(i+1)%4],4.17,h,0xa69f92,'roof'))
  cap(upper,h,0xbab6ae)
}

// 1033 季差相反，推断等色双坡、一端削山，短边入户。
function halfHip({p,edge,h,uv,surface}){
  edge(0,0,2.29,0xaea99d,[[.18,.37,.86,2],[.59,.82,.86,2]])
  edge(1,0,2.29,0xa8a296,[[.21,.43,0,2.09,0x5e493b,.29],[.56,.79,.92,1.96]])
  edge(2,0,2.29,0xb7b1a6,[[.13,.29,1.23,1.95],[.68,.85,1.23,1.95]])
  edge(3,0,2.29,0xa8a296)
  const [a,b,c,d]=p.map(q=>[...q,2.29]),l=[...uv(0,.5),h],r=[...uv(.78,.5),h]
  surface([a,b,r,l],0x82827c);surface([b,c,r],0x767671)
  surface([c,d,l,r],0x807f79);surface([d,a,l],0x999488,'building')
}

const designs=new Map([[1040,hall],[1043,hip],[1042,pair],[727,loft],[726,passage],
  [725,rowHouse],[586,range],[587,highLight],[584,strip],[1033,halfHip]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
