// 东四 faces[250..259]，原环 © OpenStreetMap contributors，登记高度作估计最高点。
// G/F 仅为候选；坡度、分段、材质、开口均为推断。季差按 v 末减初，异号不认定坡向。
// 沿用第 0 组的局部构件：u 沿边0，v 指向边2；mask 未置位的边按共墙封实。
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

// 316 短灰瓦双坡，两季均背面暗；推断缓收檐口、窄脊，正面偏门双窗。
function smallGable({h,belt,edge,course}){
  belt(0,.24,0x716d64)
  edge(0,.24,3.39,0xb1a595,[[.09,.26,.24,2.49,0x61493b,.23],[.39,.59,.93,2.44],[.63,.83,.93,2.44]])
  edge(1,.24,3.39,0xa19789,[[.42,.58,2.21,2.82]])
  edge(2,.24,3.39,0x948e83,[[.22,.51,1.65,2.37]])
  edge(3,.24,3.39,0xa49a8d)
  belt(3.39,3.52,0x615952)
  course(3.52,0,3.52,.16,3.76,0x85837b)
  course(3.52,.16,3.76,.49,h,0x817f79)
  course(3.52,.49,h,.52,h,0xa39d91)
  course(3.52,.52,h,1,3.52,0x656562)
}

// 315 亮差接近零，平盖三边压顶，留边0排水；边1实墙，转角高窗。
function openDrain({h,p,edge,belt,cap,curb,rect}){
  edge(0,0,4.14,0xb4aa9a,[[.15,.51,0,2.84,0x65584b,.25],[.62,.86,1.18,2.8]])
  edge(1,0,4.14,0x948f84)
  edge(2,0,4.14,0xa49e91,[[.68,.91,2.51,3.44]])
  edge(3,0,4.14,0xaea594,[[.09,.46,2.51,3.44]])
  belt(4.14,4.31,0x89847a);cap(p,4.31,0x777772)
  curb(rect(0,.97,1,1),4.31,h,0xa19c92)
  curb(rect(0,0,.025,.97),4.31,h,0x97958f)
  curb(rect(.975,0,1,.97),4.31,h,0x97958f)
}

// 314 两面共墙的窄附房，末侧单季稍亮；推断低平盖临空侧抬一道采光带。
function lightStrip({h,edge,cap,rect,panel}){
  edge(0,0,4.03,0x928e82);edge(1,0,4.03,0x928e82)
  edge(2,0,4.03,0xa9a597,[[.12,.28,1.32,2.56],[.32,.48,1.32,2.56],[.68,.86,0,2.45,0x574c40]])
  edge(3,0,4.03,0xa19a89,[[.24,.71,2.79,3.48]])
  cap(rect(0,0,1,.72),4.03,0x6c746d)
  const r=rect(0,.72,1,1)
  for(const i of [0,1,3])panel(r[i],r[(i+1)%4],4.03,h,0x908f84)
  panel(r[2],r[3],4.03,4.44,0x465758);panel(r[2],r[3],4.44,h,0xb3b2a4)
  cap(r,h,0x838a80)
}

// 312 长条 G，季差反转，居中等坡；推断三间，两端各自入户，中间成组长窗。
function longCourt({h,belt,edge,course}){
  belt(0,.16,0x807b70)
  edge(0,.16,3.72,0xb5ab9d,[[.06,.15,.16,2.56,0x604739],[.19,.29,.91,2.56],
    [.37,.49,.65,2.72],[.51,.63,.65,2.72],[.71,.81,.91,2.56],[.85,.94,.16,2.56,0x604739]])
  edge(1,.16,3.72,0xa3998b)
  edge(2,.16,3.72,0xaba294,[[.12,.23,1.85,2.52],[.45,.55,1.85,2.52],[.77,.88,1.85,2.52]])
  edge(3,.16,3.72,0xa3998b,[[.39,.61,2.62,3.23]])
  course(3.72,0,3.72,.5,h,0x797a73)
  course(3.72,.5,h,1,3.72,0x7d7c75)
}

// 313 强反差异号，不据此改双坡。浅色平顶分成低门厅和高主间。
function vestibule({h,rect,panel,cap,edge,uv}){
  edge(0,0,3.56,0xbcb8ab,[[.09,.27,0,2.58,0x655247,.28],[.48,.86,1.03,2.48]])
  edge(1,0,3.56,0xb1afa4,[[.33,.68,1.6,2.46]])
  edge(2,0,3.56,0xaaa79a,[[.19,.52,1.96,2.75]])
  edge(3,0,3.56,0xb9b6aa)
  cap(rect(0,0,.34,1),3.56,0x808c88)
  const r=rect(.34,0,1,1)
  for(const i of [0,1,2])panel(r[i],r[i+1],3.56,h,0xb5b6ae)
  const a=uv(.34,.84),b=uv(.34,.16)
  panel(r[3],a,3.56,h,0xb5b6ae);panel(a,b,3.56,4.04,0x526569)
  panel(a,b,4.04,h,0xb5b6ae);panel(b,r[0],3.56,h,0xb5b6ae)
  cap(r,h,0x929995)
}

// 630 跨深最大，两季末坡显暗；推断偏脊青灰瓦，深色长坡下折，山面宽门。
function deepSpan({h,edge,belt,course}){
  edge(0,0,3.03,0xbeb8aa,[[.1,.31,.8,2.43],[.4,.6,.8,2.43],[.69,.9,.8,2.43]])
  edge(1,0,3.03,0xb2aca3,[[.15,.61,0,2.74,0x504941,.32],[.72,.87,1.41,2.36]])
  edge(2,0,3.03,0x999891,[[.28,.42,1.93,2.56],[.58,.72,1.93,2.56]])
  edge(3,0,3.03,0xaaa69c)
  belt(3.03,3.18,0x585453)
  course(3.18,0,3.18,.435,4.5,0x9ba1a8)
  course(3.18,.435,4.5,.45,h,0xb0b3b5)
  course(3.18,.45,h,.465,4.5,0x777f89)
  course(3.18,.465,4.5,.84,3.42,0x69727d)
  course(3.18,.84,3.42,1,3.18,0x626b73)
}

// 304 方形暗平顶，微弱负差，绿分量不作植被认定；推断中央低天窗。
function lantern({h,p,belt,edge,cap,rect,curb}){
  belt(0,.38,0x756e61)
  edge(0,.38,3.88,0xa6a498,[[.21,.42,1.28,2.73],[.46,.67,1.28,2.73]])
  edge(1,.38,3.88,0xada99c,[[.39,.61,.38,2.88,0x554a40,.3]])
  edge(2,.38,3.88,0x96988b)
  edge(3,.38,3.88,0xa19c90,[[.16,.35,2.04,2.91],[.65,.84,2.04,2.91]])
  cap(p,3.88,0x687169)
  belt(3.88,4.06,0x888a80,'roof',rect(.28,.34,.72,.66))
  belt(4.06,4.49,0x415456,'building',rect(.28,.34,.72,.66))
  curb(rect(.26,.32,.74,.68),4.49,h,0x92988c)
}

// 302 最暗的方院角房，边2、3封闭；推断内排水平盖与靠共墙角的退台。
function corner({h,p,edge,belt,cap,rect,curb}){
  edge(0,0,3.74,0x9e9789,[[.46,.86,0,2.68,0x49443f,.36]])
  edge(1,0,3.74,0xaaa393,[[.13,.31,.72,2.68],[.35,.53,.72,2.68],[.57,.75,.72,2.68]])
  edge(2,0,3.74,0x86857e);edge(3,0,3.74,0x86857e)
  belt(3.74,3.92,0x726f67);cap(p,3.92,0x596260)
  curb(rect(.04,.56,.46,.96),3.92,h,0x707672)
}

// 303 略收分的长双坡，边0共墙，末侧两季较亮；推断高后檐、前坡长披。
function highBack({h,edge,course,uv,panel}){
  edge(0,0,3.46,0x918d84);edge(1,0,3.46,0xa59c8f,[[.56,.82,0,2.39,0x634c3c]])
  edge(2,0,3.46,0xb7ab96,[[.07,.23,.83,2.5],[.26,.42,.83,2.5],[.51,.63,0,2.5,0x674c39,.24],[.71,.92,1.03,2.5]])
  edge(3,0,3.46,0xaca18f,[[.28,.46,2.12,2.86]])
  panel(uv(0,0),uv(1,0),3.46,3.91,0x918d84)
  course(3.46,0,3.91,.34,h,0x686863)
  course(3.46,.34,h,.88,3.59,0x8a887e)
  course(3.46,.88,3.59,1,3.46,0x999487)
}

// 300 窄梯形，边1封实；末侧稍亮，推断平屋面边2设窄亮压顶，短端单门。
function taper({h,p,belt,edge,cap,rect,curb}){
  edge(0,0,3.16,0xb7aa98,[[.23,.46,1.16,2.54],[.51,.74,1.16,2.54]])
  edge(1,0,3.16,0xa49a89)
  edge(2,0,3.16,0xc0b6a4,[[.14,.29,1.74,2.49]])
  edge(3,0,3.16,0xb5a993,[[.24,.63,0,2.37,0x624e42,.2]])
  belt(3.16,3.32,0x898175)
  edge(0,3.32,4.32,0xb3aa99);edge(1,3.32,4.32,0xa49a89)
  edge(2,3.32,4.32,0xbfb5a6,[[.19,.79,3.48,4.05]])
  edge(3,3.32,4.32,0xb5a993)
  cap(p,4.32,0x898681);curb(rect(0,.93,1,1),4.32,h,0xaba699)
}

const designs=new Map([[316,smallGable],[315,openDrain],[314,lightStrip],[312,longCourt],
  [313,vestibule],[630,deepSpan],[304,lantern],[302,corner],[303,highBack],[300,taper]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
