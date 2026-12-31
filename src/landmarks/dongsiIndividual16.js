// 东四 faces[160..169]，原环 © OpenStreetMap contributors。登记高度为估值。
// F/G 与双季亮差仅为证据；下列体量、屋面细部、开口和材质均为推断。
// 沿用第0组的面片、凹洞和横坡工具；边号遵从原环，共墙不设洞。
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


// 293 暖灰 F，-4/-7：近等亮整板，矮三面压边，边1留排水口。
function court({edge,h,belt,cap,p,uv,curb}){
  belt(0,.24,0x776f60)
  edge(0,.24,4.18,0xb6a994,[[.12,.29,.24,2.58,0x59483a],[.48,.82,1,2.65]])
  edge(1,.24,4.18,0xab9e89,[[.63,.85,2,2.78]])
  edge(2,.24,4.18,0xb4a58e,[[.23,.42,1.4,2.6],[.5,.69,1.4,2.6]])
  edge(3,.24,4.18,0xaa9d86)
  belt(4.18,4.34,0x978b79,'roof');cap(p,4.34,0x848177)
  curb([p[0],p[1],uv(1,.035),uv(0,.035)],4.34,h,0x999180)
  curb([uv(0,.965),uv(1,.965),p[2],p[3]],4.34,h,0x999180)
  curb([uv(0,.035),uv(.03,.035),uv(.03,.965),uv(0,.965)],4.34,h,0x999180)
}

// 768 浅暖 F，-4/+3：窄端宽门，上部收进，四周露出浅色檐肩。
function pale({edge,cap,p,uv,curb,h}){
  edge(0,0,4.03,0xc6b9a7,[[.25,.4,1.14,2.77],[.55,.7,1.14,2.77]])
  edge(1,0,4.03,0xb6a691,[[.19,.81,.06,2.86,0x69574a,.23]])
  edge(2,0,4.03,0xc2b5a1)
  edge(3,0,4.03,0xb2a28f,[[.28,.72,2.25,2.89]])
  cap(p,4.03,0xaba090)
  curb([uv(.05,.07),uv(.95,.07),uv(.95,.93),uv(.05,.93)],4.03,h,0x938c84)
}

// 292 暗 F，+8/-27 不一致：保留暗平顶，局部抬高角间而不立通脊。
function corner({edge,cap,p,uv,curb,h}){
  edge(0,0,3.79,0x908c80,[[.15,.36,.09,2.39,0x483f35],[.57,.86,1.21,2.48]])
  edge(1,0,3.79,0x848479,[[.09,.28,1.34,2.45]])
  edge(2,0,3.79,0x999487,[[.57,.76,1.9,2.71]])
  edge(3,0,3.79,0x88887c)
  cap(p,3.79,0x626660)
  const q=[uv(.57,.46),uv(1,.46),p[2],uv(.57,1)]
  curb(q,3.79,h,0x747770)
}

// 632 冷灰方院 F，-11/+33：沿共墙3保留高跨，边1低跨接带窗高差。
function step({edge,uv,p,panel,cap,h}){
  edge(0,0,3.68,0xadaea7,[[.19,.42,1,2.65],[.72,.89,.08,2.55,0x55473b]])
  edge(1,0,3.68,0xa4a69f,[[.17,.39,1.55,2.7],[.59,.81,1.55,2.7]])
  edge(2,0,3.68,0xacaca4,[[.13,.36,1.26,2.44]])
  edge(3,0,3.68,0x939793)
  const a=uv(.62,0),b=uv(.62,1)
  cap([a,p[1],p[2],b],3.68,0x797e81)
  for(const [s,t] of [[p[0],a],[b,p[3]],[p[3],p[0]]])panel(s,t,3.68,h,0x989b96)
  panel(a,b,3.68,3.91,0x888882);panel(a,b,3.91,4.39,0x526365);panel(a,b,4.39,h,0xaaaead)
  cap([p[0],a,b,p[3]],h,0x909598)
}

// 631 仅约2m深，F -7/-7：边0贴邻，窄条暗顶，向边2微落水。
function lean({edge,course,panel,p,h}){
  edge(0,0,4.3,0x797b72);edge(1,0,4.3,0x929386)
  edge(2,0,4.3,0x979989,[[.08,.24,.05,2.24,0x52493d],[.37,.56,1.52,2.39],[.71,.91,1.52,2.39]])
  edge(3,0,4.3,0x87897e,[[.3,.7,2.38,2.94]])
  panel(p[0],p[1],4.3,h,0x808378,'roof')
  course(4.3,0,h,1,4.3,0x6d7370)
}

// 767 F +58/+15：强亮差解释为两侧高屋面夹低槽，非确定双坡。
function channel({edge,uv,p,cap,curb,h,belt}){
  belt(0,.32,0x73736c)
  edge(0,.32,3.95,0xb1aea3,[[.1,.28,1,2.8],[.4,.6,.32,2.98,0x5a493c,.3],[.72,.9,1,2.8]])
  edge(1,.32,3.95,0xa9a79c,[[.24,.66,1.65,2.69]])
  edge(2,.32,3.95,0xb5b1a8,[[.16,.31,1.43,2.63],[.69,.84,1.43,2.63]])
  edge(3,.32,3.95,0x99988f,[[.58,.76,.32,2.5,0x615549]])
  cap(p,3.95,0x545955)
  curb([p[0],p[1],uv(1,.39),uv(0,.39)],3.95,4.23,0x70716e)
  curb([uv(0,.51),uv(1,.51),p[2],p[3]],3.95,h,0xaaa9a4)
}

// 766 G +3/+11：长厅中央对称缓坡，窄平脊，边0三开间。
function hall({edge,belt,course,h}){
  belt(0,.28,0x706e66)
  edge(0,.28,3.38,0xafa89a,[[.07,.28,.95,2.81],[.43,.57,.28,2.87,0x614c3d,.24],[.72,.93,.95,2.81]])
  edge(1,.28,3.38,0x9c9587,[[.42,.58,2.22,2.9]])
  edge(2,.28,3.38,0xa69f91,[[.19,.33,1.66,2.6],[.44,.56,1.66,2.6],[.67,.81,1.66,2.6]])
  edge(3,.28,3.38,0x999486)
  belt(3.38,3.54,0x685e53,'roof')
  course(3.54,0,3.54,.485,h,0x82807d)
  course(3.54,.485,h,.515,h,0xaaa599)
  course(3.54,.515,h,1,3.54,0x8e8c89)
}

// 528 暗绿灰 G -26/+4：季差反转，弱化背坡阴影，偏脊，端门与长边双联窗。
function range({edge,course,h}){
  edge(0,0,3.62,0x979689,[[.14,.28,1,2.55],[.3,.44,1,2.55],[.63,.77,1,2.55],[.79,.93,1,2.55]])
  edge(1,0,3.62,0x888878,[[.3,.65,.13,2.56,0x554837,.19]])
  edge(2,0,3.62,0x939283,[[.34,.48,2.15,2.81],[.52,.66,2.15,2.81]])
  edge(3,0,3.62,0x898977)
  course(3.62,0,3.62,.44,h,0x767a6f,0x888878)
  course(3.62,.44,h,1,3.62,0x65695f,0x888878)
}

// 298 G -13/-3：边2暗，长后坡，前坡近檐折缓；偏端双扇入口。
function bent({edge,belt,course,h}){
  edge(0,0,3.26,0xaaa193,[[.08,.26,.1,2.64,0x564133,.25],[.38,.54,.91,2.52],[.66,.9,.91,2.52]])
  edge(1,0,3.26,0x958f82)
  edge(2,0,3.26,0x9d998c,[[.21,.36,1.56,2.61],[.7,.82,1.56,2.61]])
  edge(3,0,3.26,0x948e82,[[.52,.8,1.31,2.45]])
  belt(3.26,3.45,0x675e50,'roof')
  course(3.45,0,3.45,.12,3.62,0x77746f)
  course(3.45,.12,3.62,.46,h,0x82817c)
  course(3.45,.46,h,1,3.45,0x73726d)
}

// 544 F -5/-23：两长边0/2共墙，端部采光，暗色通长平顶加偏置采光带。
function passage({edge,belt,cap,p,uv,curb,h}){
  edge(0,0,3.92,0x858479);edge(2,0,3.92,0x858479)
  edge(1,0,3.92,0x979488,[[.13,.6,.04,2.7,0x494239,.26],[.68,.87,1.24,2.55]])
  edge(3,0,3.92,0x99988e,[[.18,.82,1.76,2.88]])
  belt(3.92,4.11,0x79786e,'roof');cap(p,4.11,0x686b66)
  const slot=[uv(.2,.24),uv(.76,.24),uv(.76,.51),uv(.2,.51)]
  belt(4.11,4.47,0x83847b,'roof',slot);curb(slot,4.47,h,0x909e9b)
}

const designs=new Map([[293,court],[768,pale],[292,corner],[632,step],[631,lean],
  [767,channel],[766,hall],[528,range],[298,bent],[544,passage]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
