// 东四 faces[260..269]，原环 © OpenStreetMap contributors。登记高度作顶标高。
// G/F 是候选；季差仅用于明暗。脊位、檐高、材料、附属体量及开口均为推断。
// 沿用第 0 组的面、墙段和横向坡段原语；u 顺边0，v 指向边2。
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

// 301 G -1/-31：两边贴邻的小间，冬季边2暗。短坡接低披檐，山面留高气孔。
function corner({edge,belt,course,h}){
  edge(0,0,3.43,0x928c81)
  edge(1,0,3.43,0xaba192,[[.36,.58,2.42,2.91]])
  edge(2,0,3.43,0xafa598,[[.13,.34,.06,2.39,0x594337,.26],[.48,.8,.88,2.24]])
  edge(3,0,3.43,0x928c81)
  belt(3.43,3.59,0x645c50)
  course(3.59,0,3.59,.55,h,0x928f85)
  course(3.59,.55,h,.83,3.79,0x77766f)
  course(3.59,.83,3.79,1,3.59,0x686962)
}

// 306 G +9/+21：浅亮宽厅，边2长亮坡，宽脊盖；正面三开间，后墙横窗。
function paleHall({belt,edge,course,h}){
  belt(0,.15,0x787671)
  edge(0,.15,3.12,0xc3bdb1,[[.08,.29,.65,2.64],[.4,.6,.15,2.87,0x51453b,.42],[.71,.92,.65,2.64]])
  edge(1,.15,3.12,0xbab6ab,[[.14,.27,.15,2.35,0x60584b]])
  edge(2,.15,3.12,0xb4afa5,[[.15,.42,1.98,2.6],[.58,.85,1.98,2.6]])
  edge(3,.15,3.12,0xbab6ab)
  course(3.12,0,3.12,.445,h,0x959895)
  course(3.12,.445,h,.47,h,0x737771)
  course(3.12,.47,h,1,3.12,0xabaca7)
}

// 714 G -5/-6：细长低排，两坡几乎等亮，窄脊对分。沿长边分四户，末端另开库门。
function lane({edge,course,h}){
  const bays=[]
  for(const x of [.02,.25,.49,.74]){
    bays.push([x,x+.044,.04,2.09,0x544738,.2],[x+.071,x+.156,.8,1.97])
  }
  edge(0,0,2.46,0x928f84,bays)
  edge(1,0,2.46,0x85847c,[[.22,.78,.03,2.17,0x515550,.17]])
  edge(2,0,2.46,0x83847d,[[.094,.152,1.68,2.12],[.6,.673,1.68,2.12]])
  edge(3,0,2.46,0x88867d)
  course(2.46,0,2.46,.5,h,0x70736c)
  course(2.46,.5,h,1,2.46,0x696d68)
}

// 595 G -54/-33：深灰大进深，暗侧陡收，明侧折坡。双扇门偏山端，对侧两组窄窗。
function darkCourt({edge,course,belt,h}){
  belt(0,.1,0x585851)
  edge(0,.1,2.29,0x908d82,[[.07,.25,.1,2.11,0x47382e,.33],[.35,.48,.74,1.94],[.64,.87,.74,1.94]])
  edge(1,.1,2.29,0x888579,[[.68,.82,1.37,1.95]])
  edge(2,.1,2.29,0x858277,[[.18,.24,1,1.87],[.26,.32,1,1.87],[.71,.77,1,1.87],[.79,.85,1,1.87]])
  edge(3,.1,2.29,0x858277)
  course(2.29,0,2.29,.19,2.42,0x777971)
  course(2.29,.19,2.42,.59,h,0x81847b)
  course(2.29,.59,h,1,2.29,0x515650)
}

// 596 F -5/+16：季差反向，不设脊。贴边1封墙，沿该边起挡水墙，边3深门洞。
function backDeck({p,uv,belt,edge,cap,curb,h}){
  edge(0,0,2.78,0x999589,[[.24,.66,1.18,2.18]])
  edge(1,0,2.78,0x89867d)
  edge(2,0,2.78,0x999589,[[.09,.18,1.61,2.24],[.24,.33,1.61,2.24]])
  edge(3,0,2.78,0xa19b90,[[.39,.73,.05,2.36,0x514941,.36]])
  belt(2.78,2.9,0x696c66,'roof');cap(p,2.9,0x797b75)
  curb([uv(.973,0),p[1],p[2],uv(.973,1)],2.9,h,0x999991)
}

// 648 F +16/+6：两长墙均贴邻，狭长高通道端头设门及上亮，顶板纵向分两条。
function passage({p,uv,belt,edge,cap,h}){
  edge(0,0,4.2,0x918e89);edge(2,0,4.2,0x918e89)
  edge(1,0,4.2,0xaaa397,[[.12,.88,.02,3.63,0x515553,.32]])
  edge(3,0,2.77,0xaca294,[[.19,.69,.06,2.48,0x564638,.21]])
  edge(3,2.77,4.2,0xaca294,[[.14,.86,3.04,3.83]])
  belt(4.2,4.4,0x686564,'roof')
  const a=uv(0,.61),b=uv(1,.61)
  cap([p[0],p[1],b,a],4.4,0x807d7b)
  belt(4.4,h,0xa39f98,'roof',[a,b,p[2],p[3]])
  cap([a,b,p[2],p[3]],h,0x918e89)
}

// 649 G -58/-56：共墙边0不设窗，持续强反差。亮坡贴墙，暗坡下三段不同宽度的院门窗。
function courtRow({edge,course,belt,h}){
  edge(0,0,2.25,0x8a877f);edge(1,0,2.25,0x9f9588)
  edge(2,0,2.25,0xa29889,[[.045,.17,.64,1.96],[.21,.28,.04,2.12,0x533e32,.26],
    [.36,.44,.83,1.89],[.46,.54,.83,1.89],[.61,.73,.04,2.1,0x4a3931,.32],[.82,.94,.75,1.92]])
  edge(3,0,2.25,0x968d80,[[.28,.59,1.42,1.98]])
  belt(2.25,2.36,0x50493f)
  course(2.36,0,2.36,.46,h,0xa29b92)
  course(2.36,.46,h,.93,2.39,0x65625e)
  course(2.36,.93,2.39,1,2.36,0x514f4b)
}

// 597 G -17/-25：近方小院房，缓亮坡接窄脊瓦，山墙偏门与长面连窗分离。
function endEntry({edge,belt,course,h}){
  belt(0,.18,0x65625c)
  edge(0,.18,2.37,0xa19c92,[[.12,.34,.77,1.98],[.37,.59,.77,1.98],[.62,.84,.77,1.98]])
  edge(1,.18,2.37,0x99968d,[[.16,.38,.18,2.21,0x5a4536,.22],[.62,.76,1.16,1.92]])
  edge(2,.18,2.37,0x948f84)
  edge(3,.18,2.37,0x99958b,[[.39,.61,1.64,2.09]])
  course(2.37,0,2.37,.515,3,0x908f88)
  course(2.37,.515,3,.53,h,0x77756c)
  course(2.37,.53,h,.545,3,0x62635d)
  course(2.37,.545,3,1,2.37,0x757570)
}

// 650 G -22/-41：顺斜环布置高檐厅，两端低折檐不等宽。侧门加前面深凹双入口。
function diagonal({edge,belt,course,h}){
  edge(0,0,3.03,0xb1a694,[[.055,.17,.78,2.55],[.22,.36,.08,2.74,0x5b4432,.39],
    [.43,.55,.78,2.55],[.63,.74,.08,2.74,0x534133,.3],[.8,.94,.78,2.55]])
  edge(1,0,3.03,0x9f9788,[[.58,.79,.08,2.29,0x594d40]])
  edge(2,0,3.03,0x9e9688,[[.18,.33,1.88,2.51],[.7,.85,1.88,2.51]])
  edge(3,0,3.03,0x9f9788)
  belt(3.03,3.22,0x615548)
  course(3.22,0,3.22,.13,3.31,0x898478)
  course(3.22,.13,3.31,.49,h,0x928d82)
  course(3.22,.49,h,.81,3.43,0x6d695f)
  course(3.22,.81,3.43,1,3.22,0x625e56)
}

// 642 F 0/+17：绿量高、整体暗，不据局部亮差造坡。深色平顶后置低采光台，转角高窗。
function shaded({edge,belt,cap,curb,p,uv,h}){
  belt(0,.12,0x535951)
  edge(0,.12,3.86,0x8d9084,[[.11,.38,.12,3.04,0x404742,.34],[.57,.87,1.3,2.88]])
  edge(1,.12,3.86,0x83877d,[[.09,.25,2.46,3.37],[.34,.5,2.46,3.37]])
  edge(2,.12,3.86,0x808379,[[.71,.83,.12,2.36,0x484138]])
  edge(3,.12,3.86,0x8a897e,[[.59,.74,1,2.73],[.78,.93,1,2.73]])
  belt(3.86,4.04,0x505852,'roof');cap(p,4.04,0x606961)
  const light=[uv(.19,.63),uv(.72,.63),uv(.72,.81),uv(.19,.81)]
  belt(4.04,4.46,0x404f4c,'roof',light);curb(light,4.46,h,0x737b71)
}

const designs=new Map([[301,corner],[306,paleHall],[714,lane],[595,darkCourt],[596,backDeck],
  [648,passage],[649,courtRow],[597,endEntry],[650,diagonal],[642,shaded]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
