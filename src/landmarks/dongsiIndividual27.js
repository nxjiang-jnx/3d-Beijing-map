// 东四 faces[270..279]，原环 © OpenStreetMap contributors，登记高度为估值。
// G/F 为候选；季差只用于明暗判断。檐高、屋脊、退台、开口及材料均为推断。
// 沿用 Individual0 的局部绘图工具；u 顺边0，v 由边0至边2。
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
  return {h,p,rect,belt,edge,course,curb,cap}
}

// 661 长22米，季差 +1/+3，推断近等色双坡；边2共墙，向边0成组开间。
function range({h,belt,edge,course}){
  belt(0,.25,0x68675e)
  const c=0xa19c8f
  edge(0,.25,3.82,c,[[.04,.13,1,2.85],[.15,.23,1,2.85],[.27,.36,.25,3,0x553d32,.38],
    [.4,.49,1,2.85],[.51,.6,1,2.85],[.66,.73,.25,2.7,0x624b38],[.78,.85,1.2,2.7],[.87,.96,1.2,2.7]])
  edge(1,.25,3.82,c,[[.42,.58,2.59,3.32]])
  edge(2,.25,3.82,0x827f75)
  edge(3,.25,3.82,c,[[.22,.4,1.45,2.66],[.6,.78,1.45,2.66]])
  belt(3.82,4,0x51483c)
  course(4,0,4,.48,h-.09,0x737672)
  course(4,.48,h-.09,.52,h,0x565953)
  course(4,.52,h,1,4,0x767974)
}

// 641 窄进深，+48/-5 不足以定坡度；推断偏脊、边2浅色缓坡，封边1山墙。
function lane({h,edge,course}){
  edge(0,0,3.53,0x938b79,[[.08,.24,2.14,2.87],[.57,.83,2.14,2.87]])
  edge(1,0,3.53,0x80796a)
  edge(2,0,3.53,0xb5ab96,[[.06,.22,.8,2.6],[.26,.41,.8,2.6],[.48,.63,0,2.84,0x51362c,.42],[.7,.92,.98,2.6]])
  edge(3,0,3.53,0x9a958a,[[.29,.55,.16,2.24,0x594a3a]])
  course(3.53,0,3.53,.43,h,0x736f65)
  course(3.53,.43,h,.89,3.67,0x918e82)
  course(3.53,.89,3.67,1,3.53,0x817e70)
}

// 643 暗方顶 +1/+38，推断靠边2抬起一段带侧窗的采光顶。
function lantern({h,edge,belt,p,rect,curb}){
  edge(0,0,3.49,0x958e82,[[.16,.48,0,2.95,0x474139,.29],[.67,.84,1.36,2.69]])
  edge(1,0,3.49,0x978e81,[[.13,.36,1,2.4],[.42,.65,1,2.4]])
  edge(2,0,3.49,0xa49c8e,[[.57,.88,1.84,2.64]])
  edge(3,0,3.49,0x928a7f)
  curb(p,3.49,3.72,0x666962)
  const light=rect(.22,.53,.78,.83)
  belt(3.72,3.98,0x817c71,'building',light)
  belt(3.98,4.46,0x495b5d,'building',light)
  curb(light,4.46,h,0x85877d)
}

// 518 斜置亮长条 -10/+43，推断横向拼接板、错高端舱。
function diagonal({h,edge,belt,p,rect,curb}){
  edge(0,0,3.97,0xbdb9ad,[[.09,.21,0,2.43,0x675540],[.3,.48,1.05,2.58],[.53,.71,1.05,2.58]])
  edge(1,0,3.97,0xa59f94,[[.19,.81,.1,3.13,0x535655,.26]])
  edge(2,0,3.97,0xcac6ba,[[.34,.86,2.45,3.26]])
  edge(3,0,3.97,0xb9b6ae)
  belt(3.97,4.1,0x736e64)
  curb(p,4.1,4.27,0xacaeb0)
  for(const u of [.18,.37,.56])curb(rect(u,.02,u+.011,.98),4.27,4.34,0xd0ceca)
  curb(rect(.77,0,1,1),4.27,h,0xbabbbc)
}

// 519 高亮且季差小 -1/-5；推断浅色平顶，边3共墙上翻，边0深门洞。
function pale({h,p,edge,belt,rect,curb}){
  belt(0,.16,0x837e74)
  edge(0,.16,4.02,0xb9b4a3,[[.12,.41,.16,3.16,0x554738,.53],[.55,.89,.82,2.81]])
  edge(1,.16,4.02,0xbeb9ab,[[.13,.3,1.47,2.75],[.39,.56,1.47,2.75],[.65,.82,1.47,2.75]])
  edge(2,.16,4.02,0xb3b1a7,[[.24,.39,2.37,3.2]])
  edge(3,.16,4.02,0x969386)
  curb(p,4.02,4.24,0xb1b4ae)
  curb(rect(0,0,.034,1),4.24,h,0x949588)
  curb(rect(.034,.965,1,1),4.24,4.43,0xc5c4bb)
}

// 493 两季均明显变暗 -51/-65，推断青灰阴坡、折脚、宽明间。
function blue({h,edge,belt,course}){
  edge(0,0,3.06,0xaaa59b,[[.07,.26,.7,2.49],[.34,.66,0,2.79,0x54392d,.34],[.74,.93,.7,2.49]])
  edge(1,0,3.06,0x918b80,[[.4,.56,1.73,2.46]])
  edge(2,0,3.06,0x878479,[[.16,.36,1.6,2.43],[.62,.82,1.6,2.43]])
  edge(3,0,3.06,0x979389)
  belt(3.06,3.24,0x56473c)
  course(3.24,0,3.24,.12,3.44,0x889096)
  course(3.24,.12,3.44,.5,h,0x979ea1)
  course(3.24,.5,h,.91,3.37,0x60676f)
  course(3.24,.91,3.37,1,3.24,0x535960)
}

// 492 深仅2.1米，-43/+11，推断平顶前亮后暗、高腰横窗。
function ribbon({h,p,edge,belt,rect,curb}){
  belt(0,.32,0x746d63)
  edge(0,.32,4.35,0xb0a491,[[.07,.19,.32,2.47,0x634f3c],[.25,.57,1.48,2.72],[.6,.94,1.48,2.72]])
  edge(1,.32,4.35,0xa39a8b)
  edge(2,.32,4.35,0x9a9183,[[.11,.53,2.83,3.57]])
  edge(3,.32,4.35,0xa59a8c,[[.32,.68,2.6,3.42]])
  curb(p,4.35,h-.07,0x827c77)
  curb(rect(0,0,1,.57),h-.07,h,0xa49e96)
}

// 496 深色小间 +4/-10；推断平顶端部排气座，短边单门。
function vent({h,p,edge,rect,curb}){
  edge(0,0,3.78,0x958b7e,[[.16,.43,1.12,2.67],[.49,.76,1.12,2.67]])
  edge(1,0,3.78,0x887e70,[[.24,.69,0,2.57,0x483c31,.23]])
  edge(2,0,3.78,0x8e857a)
  edge(3,0,3.78,0x887e73,[[.16,.84,2.74,3.21,0x444844]])
  curb(p,3.78,4.05,0x6e6b66)
  curb(rect(.09,.33,.24,.66),4.05,4.48,0x55534e)
  curb(rect(.07,.3,.26,.69),4.48,h,0x858179)
}

// 491 宽深大平顶 +11/-20，推断高厅、退台高侧采光带；边2不开口。
function highHall({h,p,edge,belt,rect,curb}){
  edge(0,0,3.71,0xa19b8c,[[.06,.19,.89,2.89],[.23,.36,.89,2.89],[.44,.67,0,3.42,0x483f36,.64],[.74,.93,1.21,2.89]])
  edge(1,0,3.71,0x928e81,[[.12,.29,1.22,2.85],[.36,.53,1.22,2.85],[.6,.77,1.22,2.85]])
  edge(2,0,3.71,0x807e72)
  edge(3,0,3.71,0x958f80,[[.14,.32,0,2.77,0x574b40],[.54,.89,1.7,2.85]])
  curb(p,3.71,3.96,0x70756e)
  const upper=rect(.08,.24,.92,.89)
  belt(3.96,4.28,0xa29d90,'building',upper)
  belt(4.28,5.17,0x536060,'building',upper)
  curb(upper,5.17,h,0x797d75)
}

// 490 边0共墙，-45/-3；推断靠墙亮压顶、向边2暗色低檐。
function lean({h,p,edge,belt,rect,curb}){
  edge(0,0,3.92,0x7f7c71)
  edge(1,0,3.92,0x938d80,[[.27,.68,1.89,2.85]])
  edge(2,0,3.92,0xa09a89,[[.08,.23,0,2.6,0x554131,.21],[.31,.47,.92,2.62],[.51,.67,.92,2.62],[.71,.87,.92,2.62]])
  edge(3,0,3.92,0x918b7d)
  belt(3.92,4.12,0x574f44)
  curb(p,4.12,4.26,0x696e6b)
  curb(rect(0,0,1,.21),4.26,h,0x90948b)
}

const designs=new Map([[661,range],[641,lane],[643,lantern],[518,diagonal],[519,pale],
  [493,blue],[492,ribbon],[496,vent],[491,highHall],[490,lean]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
