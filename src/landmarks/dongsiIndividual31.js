// 东四 faces[310..319]，轮廓 © OpenStreetMap contributors。高度沿用登记估值。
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
  const box=(u,v,r,s)=>[uv(u,v),uv(r,v),uv(r,s),uv(u,s)]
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
  return {h,p,uv,box,surface,panel,belt,cap,curb,edge,course}
}


// 612 双季 +86/+85，浅色大跨；推断两坡反差强，缓檐转陡坡，宽脊盖瓦。
function brightHall({h,belt,edge,course}){
  belt(0,.32,0x83796f)
  const c=0xc1b3a4
  edge(0,.32,3.68,c,[[.08,.24,.96,2.74],[.39,.61,.32,2.93,0x643f32,.31],[.76,.92,.96,2.74]])
  edge(1,.32,3.68,c,[[.38,.62,2.4,3.1]])
  edge(2,.32,3.68,c,[[.18,.33,1.5,2.6],[.67,.82,1.5,2.6]])
  edge(3,.32,3.68,c)
  belt(3.68,3.91,0x665245)
  course(3.91,0,3.91,.12,4.12,0x807775)
  course(3.91,.12,4.12,.48,h-.09,0x918785)
  course(3.91,.48,h-.09,.5,h,0xbfb6ab)
  course(3.91,.5,h,.52,h-.09,0xd6cdc2)
  course(3.91,.52,h-.09,.91,4.04,0xd4ccc5)
  course(3.91,.91,4.04,1,3.91,0xbeb4ab)
}

// 611 偏红、横差小；窄进深推断短端入口，平顶后段退台。
function redRoom({h,p,edge,belt,cap,curb,box}){
  edge(0,0,3.82,0xaf8978,[[.14,.35,.88,2.36],[.52,.87,1.03,2.36]])
  edge(1,0,3.82,0xa98170,[[.24,.7,0,2.53,0x574239]])
  edge(2,0,3.82,0xa98170)
  edge(3,0,3.82,0xb79584,[[.3,.7,2.61,3.28]])
  belt(3.82,4.04,0x80574a,'roof');cap(p,4.04,0x9a8079)
  curb(box(.06,.08,.43,.92),4.04,h,0x89716b)
}

// 608 仅宽1.4m，+20/+3 不足判坡；推断封闭走廊、连续高窗及偏侧压顶。边1封墙。
function passage({h,p,edge,belt,cap,box,curb}){
  belt(0,.54,0x706e64)
  edge(0,.54,4.08,0xaba79c,[[.09,.27,2.47,3.36],[.31,.49,2.47,3.36],[.53,.71,2.47,3.36],[.75,.93,2.47,3.36]])
  edge(1,.54,4.08,0x969389)
  edge(2,.54,4.08,0x99968d,[[.72,.82,.54,2.85,0x524338]])
  edge(3,.54,4.08,0xabaa9f)
  belt(4.08,4.3,0x696965,'roof');cap(p,4.3,0x83827e)
  curb(box(0,.86,1,1),4.3,h,0x999890)
}

// 609 -44/+4 季间相悖，推断平顶错层而非双坡，暗侧窄低披。
function step({h,p,uv,edge,cap,panel}){
  edge(0,0,3.74,0xb4a792,[[.08,.31,0,2.81,0x5d5042,.2],[.57,.91,1.14,2.47]])
  edge(1,0,3.74,0xa89e8e)
  edge(2,0,3.74,0x9d9382,[[.12,.28,2.45,3.11]])
  edge(3,0,3.74,0xaca190,[[.22,.68,1.25,2.16]])
  const a=uv(0,.69),b=uv(1,.69),upper=[p[0],p[1],b,a]
  cap([a,b,p[2],p[3]],3.74,0x726f68)
  upper.forEach((q,i)=>panel(q,upper[(i+1)%4],3.74,h,i===2?0x807a70:0xb4ac9f))
  cap(upper,h,0xa49e94)
}

// 610 微绿暗面、+4/-10；推断低库，双扇宽门及三边矮女儿墙。
function store({h,p,edge,belt,cap,curb,box}){
  edge(0,0,3.51,0x938e7f,[[.12,.48,0,2.94,0x534d40],[.5,.86,0,2.94,0x605848]])
  edge(1,0,3.51,0x989483,[[.49,.83,2.29,2.97]])
  edge(2,0,3.51,0x858275)
  edge(3,0,3.51,0x969181)
  belt(3.51,3.82,0x78786b,'roof');cap(p,3.82,0x65675d)
  curb(box(0,0,1,.05),3.82,h,0x88887c)
  curb(box(0,.05,.035,1),3.82,h,0x78796c)
  curb(box(.965,.05,1,1),3.82,h,0x79796d)
}

// 522 +42/-19，保留登记双坡但减弱明差；边2贴邻，推断偏后脊、前排三间。
function rearRidge({h,belt,edge,course}){
  belt(0,.18,0x635e55)
  edge(0,.18,3.52,0xa39988,[[.07,.25,.97,2.36],[.33,.47,.18,2.55,0x563b30],[.6,.72,.97,2.36],[.76,.88,.97,2.36]])
  edge(1,.18,3.52,0x928779)
  edge(2,.18,3.52,0x887e71)
  edge(3,.18,3.52,0x968e81,[[.27,.56,2.56,3.07]])
  belt(3.52,3.73,0x51463e)
  course(3.73,0,3.73,.62,h,0x706c69)
  course(3.73,.62,h,1,3.73,0x867f78)
}

// 521 长17m，-13/+9；推断两端收山的四坡长厢，分户偏门。
function longHip({h,p,uv,belt,edge,surface}){
  belt(0,.26,0x777166)
  edge(0,.26,3.39,0xb1a693,[[.06,.15,.26,2.4,0x624636],[.21,.39,.89,2.41],[.55,.69,1,2.41],[.77,.86,.26,2.4,0x594335]])
  edge(1,.26,3.39,0xa4998a,[[.33,.67,1.25,2.23]])
  edge(2,.26,3.39,0x9f9689,[[.23,.41,2.1,2.86],[.67,.85,2.1,2.86]])
  edge(3,.26,3.39,0xa3998a)
  belt(3.39,3.56,0x665f54)
  const [a,b,c,d]=p.map(q=>[...q,3.56]),l=[...uv(.12,.5),h],r=[...uv(.85,.5),h]
  surface([a,b,r,l],0x898681);surface([b,c,r],0x76746e)
  surface([c,d,l,r],0x86837f);surface([d,a,l],0x93908a)
}

// 515 +2/+47，推断大屋前檐低缓、后坡较亮，端墙双高窗。
function deepWing({h,belt,edge,course}){
  edge(0,0,3.04,0xa09788,[[.06,.19,.82,2.32],[.24,.37,.82,2.32],[.43,.57,0,2.65,0x503829,.35],[.63,.76,.82,2.32],[.81,.94,.82,2.32]])
  edge(1,0,3.04,0x908779,[[.29,.41,1.92,2.67],[.59,.71,1.92,2.67]])
  edge(2,0,3.04,0x928d80,[[.14,.22,0,2.18,0x615140]])
  edge(3,0,3.04,0x998f80)
  belt(3.04,3.24,0x534a40)
  course(3.24,0,3.24,.19,3.45,0x585c5a)
  course(3.24,.19,3.45,.54,h,0x6d706d)
  course(3.24,.54,h,1,3.24,0x858986)
}

// 514 缺季差；原环深槽不填。推断两翼不等高，后跨连通，边4无开口。
function court({h,p,edge,belt,cap,curb}){
  belt(0,.2,0x63645d)
  edge(0,.2,4.48,0xaaa394,[[.11,.4,1,2.86],[.56,.82,.2,2.98,0x45372c]])
  edge(1,.2,4.48,0x938f82,[[.15,.32,1,2.6],[.49,.66,1,2.6],[.77,.87,.2,2.5,0x473b30]])
  edge(2,.2,4.48,0x827e73,[[.26,.74,.2,2.71,0x47352a]])
  edge(3,.2,4.48,0x9c9588,[[.14,.43,2.4,3.34],[.56,.85,2.4,3.34]])
  edge(4,.2,4.48,0x858175)
  edge(5,.2,4.48,0xa59e91,[[.13,.26,.2,2.64,0x534132],[.51,.74,1.12,2.53]])
  edge(6,.2,4.48,0x908d82,[[.2,.34,2.94,3.71],[.66,.8,2.94,3.71]])
  edge(7,.2,4.48,0x9d988e)
  const a=lerp(p[0],p[7],.8),b=lerp(p[5],p[6],.8)
  curb([p[0],p[1],p[2],a],4.48,h,0x7c7f7a)
  cap([a,p[2],p[3],b,p[6],p[7]],4.48,0x686b68)
  curb([p[3],p[4],p[5],b],4.48,4.93,0x747673)
}

// 513 斜置小屋，-10/-14，边1共墙；推断暗瓦窄平脊，独立山门。
function diagonal({h,belt,edge,course}){
  edge(0,0,3.22,0x918c7e,[[.19,.36,1.07,2.23],[.4,.57,1.07,2.23]])
  edge(1,0,3.22,0x77766c)
  edge(2,0,3.22,0x848276,[[.32,.68,2.25,2.73]])
  edge(3,0,3.22,0x9a9080,[[.33,.65,0,2.45,0x463c31,.24]])
  belt(3.22,3.46,0x53544c)
  course(3.46,0,3.46,.42,h,0x6a706b)
  course(3.46,.42,h,.49,h,0x565b57)
  course(3.46,.49,h,1,3.46,0x5d625e)
}

const designs=new Map([[612,brightHall],[611,redRoom],[608,passage],[609,step],[610,store],
  [522,rearRidge],[521,longHip],[515,deepWing],[514,court],[513,diagonal]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
