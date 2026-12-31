// 东四 faces[190..199]，原环 © OpenStreetMap contributors (ODbL)。登记高度作顶限。
// G/F 是候选；坡度、分层、退台、开口和材料均为推断，季差仅约束明暗。
// 沿用 individual0 的局部面片、凹口和坡带工具；v 从边0至边2。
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

// 599：27.5m 长排，双季 -20；推断两层，中门上方三联窗，缓挑檐转陡坡。
function range({h,belt,edge,course}){
  belt(0,.24,0x756e65)
  const bays=[.09,.205,.32,.68,.795,.91]
  edge(0,.24,3,0xb2a697,[ [.14,.21,1.5,2.47],[.34,.41,1.5,2.47],[.59,.66,1.5,2.47],[.79,.86,1.5,2.47] ])
  edge(1,.24,3,0xa89f90,[[.58,.71,.24,2.46,0x604539]])
  edge(2,.24,3,0xb2a697,[...bays.slice(0,3).map(x=>[x-.037,x+.037,.88,2.52]),
    [.448,.552,.24,2.74,0x65463a,.27],...bays.slice(3).map(x=>[x-.037,x+.037,.88,2.52])])
  edge(3,.24,3,0xa89f90)
  belt(3,3.16,0x837b70)
  for(const i of [0,2])edge(i,3.16,5.91,0xb9b0a3,[...bays,.455,.5,.545].sort((a,b)=>a-b)
    .map(x=>[x-.019,x+.019,3.98,5.37]))
  edge(1,3.16,5.91,0xaba294,[[.29,.39,4.14,5.38]])
  edge(3,3.16,5.91,0xaba294,[[.43,.57,4.51,5.29]])
  belt(5.91,6.08,0x605249,'roof')
  course(6.08,0,6.08,.1,6.23,0x817e78)
  course(6.08,.1,6.23,.49,h,0x898883)
  course(6.08,.49,h,.51,h,0x565552)
  course(6.08,.51,h,.9,6.23,0x74736f)
  course(6.08,.9,6.23,1,6.08,0x696863)
}

// 600：仅宽4.2m，青暗瓦，两季同向；偏脊，窄山门，单侧采光。
function alley({h,edge,belt,course}){
  edge(0,0,3.48,0x948f82,[[.16,.31,.86,2.52],[.35,.5,.86,2.52],[.74,.84,1.89,2.68]])
  edge(1,0,3.48,0x898779,[[.31,.6,.06,2.38,0x50372e,.19]])
  edge(2,0,3.48,0x918d81,[[.12,.22,2.41,2.93]])
  edge(3,0,3.48,0x918d81)
  belt(3.48,3.58,0x544e44,'roof')
  course(3.58,0,3.58,.56,h,0x747d79)
  course(3.58,.56,h,1,3.58,0x596360)
}

// 577：亮灰，+52/+3 季差不稳；取中等反差。推断高厅、宽门及山墙高窗。
function hall({h,edge,course,belt}){
  belt(0,.15,0x817d78)
  edge(0,.15,3.71,0xc3b8a9,[[.08,.22,.75,2.86],[.26,.4,.75,2.86],[.44,.65,.15,3.22,0x594339,.32],[.71,.92,.75,2.86]])
  for(const i of [1,3])edge(i,.15,3.71,0xb5afa4,[[.28,.45,2.46,3.25],[.55,.72,2.46,3.25]])
  edge(2,.15,3.71,0xafa89e,[[.11,.18,.15,2.45,0x615249],[.49,.82,2.28,3.03]])
  course(3.71,0,3.71,.46,5.32,0x83817d)
  course(3.71,.46,5.32,.49,h,0x696663)
  course(3.71,.49,h,.52,5.32,0xb1ada6)
  course(3.71,.52,5.32,1,3.71,0x9e9b96)
}

// 549：边2共墙，-9/-4；低矮贴墙附房，单道前压顶。
function strip({h,p,uv,edge,cap,curb}){
  const z=h-.16
  edge(0,0,z,0xa49b8c,[[.07,.18,.04,2.22,0x624c3e],[.29,.53,1.11,2.29],[.68,.89,1.11,2.29]])
  edge(1,0,z,0x998f83)
  edge(2,0,z,0x998f83)
  edge(3,0,z,0x998f83,[[.27,.64,1.82,2.4]])
  cap(p,z,0x85827d)
  curb([p[0],p[1],uv(1,.06),uv(0,.06)],z,h,0xa19b94)
}

// 551：边2封闭，-4/+21 不支持稳定坡向；暗平台上推断偏后采光箱。
function lightBox({h,p,uv,edge,cap,belt}){
  edge(0,0,3.72,0x938e83,[[.1,.41,.07,2.74,0x534437,.2],[.57,.87,1.31,2.72]])
  edge(1,0,3.72,0x918979,[[.34,.52,2.28,3.09]])
  edge(2,0,3.72,0x918979)
  edge(3,0,3.72,0x918979)
  cap(p,3.72,0x696a64)
  const box=[uv(.21,.55),uv(.81,.55),uv(.81,.81),uv(.21,.81)]
  belt(3.72,3.94,0x79766e,'building',box)
  belt(3.94,4.5,0x455454,'building',box)
  belt(4.5,h,0x898780,'roof',box)
  cap(box,h,0x98978d)
}

// 554：近方，-14/+3；前低后高两块平顶，落差朝前开横窗。
function step({p,h,uv,edge,panel,cap}){
  const a=uv(0,.38),b=uv(1,.38),z=3.39
  edge(0,0,z,0xaba298,[[.12,.28,.91,2.52],[.33,.49,.91,2.52],[.67,.87,.1,2.67,0x594137,.24]])
  edge(1,0,z,0x999489,[[.57,.86,1.64,2.55]])
  edge(2,0,h,0x999489,[[.28,.39,2.93,3.78],[.61,.72,2.93,3.78]])
  edge(3,0,z,0x999489,[[.14,.27,.06,2.24,0x554d44]])
  panel(b,p[2],z,h,0x999489);panel(p[3],a,z,h,0x999489)
  panel(a,b,z,3.74,0x999489);panel(a,b,3.74,4.22,0x48575b);panel(a,b,4.22,h,0xa2998c)
  cap([p[0],p[1],b,a],z,0x858581);cap([a,b,p[2],p[3]],h,0x777773)
}

// 552：季差缺测、绿占14%，不据此判绿顶。边1共墙；凹口短臂作低门房。
function elbow({p,h,edge,panel,cap}){
  const q=lerp(p[3],p[4],.63),z=3.12
  edge(0,0,h,0x928f83,[[.13,.32,1.23,2.82],[.46,.65,1.23,2.82],[.77,.9,.1,2.52,0x554238]])
  edge(1,0,h,0x888677)
  edge(2,0,h,0x989385,[.1,.32,.54,.76].map(x=>[x,x+.125,1.76,3.31]))
  edge(3,0,z,0x898879,[[.21,.4,1.06,2.32],[.76,.86,.08,2.34,0x514237]])
  edge(4,0,z,0x9c9688,[[.21,.72,.87,2.38]])
  edge(5,0,z,0x9c9688,[[.32,.6,.1,2.24,0x604639]])
  panel(p[3],q,z,h,0x898879);panel(q,p[0],z,h,0x888676)
  cap([p[0],p[1],p[2],p[3],q],h,0x626961)
  cap([p[0],q,p[4],p[5]],z,0x777b6f)
}

// 541：登记3.1，边3共墙；虽 -16/-42，仍依 F，以深浅两段平屋面表达。
function patch({p,h,uv,belt,edge,cap}){
  belt(0,.19,0x746e64)
  edge(0,.19,h,0xafa495,[[.12,.26,.19,2.37,0x60483a],[.41,.56,.8,2.37],[.59,.74,.8,2.37]])
  edge(1,.19,h,0xa49b8e,[[.18,.4,1.45,2.32],[.62,.84,1.45,2.32]])
  edge(2,.19,h,0xa49b8e,[[.68,.79,.19,2.18,0x56483d]])
  edge(3,.19,h,0xa49b8e)
  const a=uv(0,.59),b=uv(1,.59)
  cap([p[0],p[1],b,a],h,0x8f8e8a);cap([a,b,p[2],p[3]],h,0x72716f)
}

// 526：暗灰 -2/-10，推断低平台、角部退进楼梯罩，边3双扇大门。
function stair({h,p,uv,edge,cap,curb,belt}){
  edge(0,0,3.56,0x9b9587,[[.08,.22,1,2.49],[.31,.45,1,2.49],[.73,.84,.05,2.39,0x574537]])
  edge(1,0,3.56,0x918c7f,[[.19,.29,1.99,2.77],[.4,.5,1.99,2.77]])
  edge(2,0,3.56,0x918c7f,[[.34,.66,1.52,2.72]])
  edge(3,0,3.56,0x9b9587,[[.23,.49,.03,3,0x524e47,.26],[.5,.76,.03,3,0x564f45,.26]])
  belt(3.56,3.77,0x79796f,'roof');cap(p,3.77,0x6c6f69)
  curb([uv(.63,.08),uv(.92,.08),uv(.92,.33),uv(.63,.33)],3.77,h,0x86857b)
}

// 562：G 但 +1/-5，推断浅坡等色瓦，长边三开间，端部通风缝。
function shallow({h,belt,edge,course}){
  belt(0,.32,0x82776a)
  edge(0,.32,3.96,0xb0a18d,[[.08,.27,1.03,2.77],[.42,.58,.32,2.93,0x654937,.22],[.73,.92,1.03,2.77]])
  edge(1,.32,3.96,0xa39b8b,[[.31,.69,3.08,3.45]])
  edge(2,.32,3.96,0xa39b8b,[[.18,.28,1.73,2.61],[.72,.82,1.73,2.61]])
  edge(3,.32,3.96,0xa39b8b,[[.19,.37,.32,2.5,0x564438]])
  course(3.96,0,3.96,.5,h,0x838179)
  course(3.96,.5,h,1,3.96,0x807e76)
}

const designs=new Map([[599,range],[600,alley],[577,hall],[549,strip],[551,lightBox],
  [554,step],[552,elbow],[541,patch],[526,stair],[562,shallow]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
