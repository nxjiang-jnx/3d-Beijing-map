// 东四 faces[300..309]，轮廓 © OpenStreetMap contributors (ODbL)。
// 原环、估高和露边掩码取自登记；G/F 是候选，季差仅作相对明暗线索。
// 以下檐高、脊位、折坡、材料、用途及门窗均为推断，非实测。v 从边0指向边2。
const mix=([x,y],[X,Y],s)=>[x+(X-x)*s,y+(Y-y)*s]
const glass=0x425355, wood=0x664535
function parts(shop,[,,h,,,,,mask,r]){
  const p=[0,2,4,6].map(i=>[r[i]/10,-r[i+1]/10])
  const uv=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const rect=(a,b,c,d)=>[uv(a,b),uv(c,b),uv(c,d),uv(a,d)]
  const skin=(q,c,k='roof')=>q.length===3?shop.face('plain',q,c,k):shop.quad('plain',q,c,k)
  const panel=(a,b,z,t,c,k='building')=>skin([[...a,z],[...b,z],[...b,t],[...a,t]],c,k)
  const band=(z,t,c,q=p,k='building')=>shop.wall('plain',q,z,t-z,c,k)
  const top=(q,z,c)=>shop.horizontal('plain',q,z,c,'roof')
  // 分割墙面，洞口两侧、上下收口及内退面；共墙不凿洞。
  function edge(i,z,t,c,holes=[]){
    const a=p[i],b=p[(i+1)%4],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)
    const inset=([x,y],d)=>[x-dy*d/l,y+dx*d/l]
    let prev=a
    if(mask&(1<<i))for(const [s,e,lo,hi,color=glass,d=.14] of holes){
      const A=mix(a,b,s),B=mix(a,b,e),C=inset(B,d),D=inset(A,d)
      panel(prev,A,z,t,c)
      if(lo>z)panel(A,B,z,lo,c)
      if(hi<t)panel(A,B,hi,t,c)
      panel(A,D,lo,hi,0x80796c);panel(D,C,lo,hi,color);panel(C,B,lo,hi,0x736e65)
      skin([A,B,C,D].map(x=>[...x,lo]),0xafa797,'building')
      skin([D,C,B,A].map(x=>[...x,hi]),0x70695e,'building')
      prev=B
    }
    panel(prev,b,z,t,c)
  }
  // 一条顺脊坡带及两端山墙；按原环插值，不把斜四边形拉正。
  function strip(base,v,z,w,t,c,end=0x998f80){
    const a=uv(0,v),b=uv(1,v),d=uv(0,w),e=uv(1,w)
    skin([[...a,z],[...b,z],[...e,t],[...d,t]],c)
    for(const [x,y,flip] of [[b,e,false],[a,d,true]]){
      const q=[[...x,base],[...y,base]]
      if(t>base)q.push([...y,t])
      if(z>base)q.push([...x,z])
      if(q.length>2)skin(flip?q.reverse():q,end,'building')
    }
  }
  return {h,p,uv,rect,skin,panel,band,top,edge,strip}
}

// 480 暖褐长屋，+11/+46。边3贴邻，边1留高气窗，亮坡下推断双户。
function twin({band,edge,strip,h}){
  band(0,.24,0x736459)
  edge(0,.24,3.14,0xb29c86,[[.19,.32,1.45,2.3],[.68,.81,1.45,2.3]])
  edge(1,.24,3.14,0xa18b79,[[.42,.58,2.2,2.73]])
  edge(2,.24,3.14,0xc4aa91,[[.07,.26,.94,2.48],[.34,.46,.24,2.53,wood,.36],[.54,.66,.24,2.53,wood,.36],[.74,.93,.94,2.48]])
  edge(3,.24,3.14,0x918276)
  band(3.14,3.3,0x624938)
  strip(3.3,0,3.3,.44,4.52,0x806556)
  strip(3.3,.44,4.52,.47,h,0x654d43)
  strip(3.3,.47,h,1,3.3,0xa58470)
}

// 481 近方灰绿顶，+92/+13 强弱不一。推断厚檐、边2外段缓坡及山面门厅。
function vestibule({edge,band,strip,h}){
  edge(0,0,3.26,0x938e81,[[.32,.68,1.72,2.33]])
  edge(1,0,3.26,0xa9a290,[[.19,.49,.08,2.68,0x594638,.61],[.63,.78,1.1,2.29]])
  edge(2,0,3.26,0xb9b4a2,[[.12,.35,.8,2.54],[.41,.64,.8,2.54],[.73,.87,1.3,2.54]])
  edge(3,0,3.26,0x989384)
  band(3.26,3.48,0x56584e)
  strip(3.48,0,3.48,.49,h,0x696e66,0xa8a396)
  strip(3.48,.49,h,.84,3.68,0x95978d,0xa8a396)
  strip(3.48,.84,3.68,1,3.48,0x81847a,0xa8a396)
}

// 479 浅色大跨，-46/+71 反号，不据此定向；推断对称双坡、平脊帽和五开间。
function wide({band,edge,strip,h}){
  band(0,.36,0x918878)
  const c=0xd0c6b7
  edge(0,.36,3.06,c,[[.06,.19,1,2.54],[.24,.39,1,2.54],[.43,.57,.36,2.78,wood,.55],[.61,.76,1,2.54],[.81,.94,1,2.54]])
  edge(1,.36,3.06,0xb5ada1)
  edge(2,.36,3.06,c,[[.12,.23,1.6,2.38],[.45,.55,1.6,2.38],[.77,.88,1.6,2.38]])
  edge(3,.36,3.06,0xb5ada1,[[.64,.8,.36,2.35,wood]])
  band(3.06,3.2,0x726456)
  strip(3.2,0,3.2,.485,h,0xafa69c,0xb5ada1)
  strip(3.2,.485,h,.515,h,0x857b70,0xb5ada1)
  strip(3.2,.515,h,1,3.2,0xb0aaa3,0xb5ada1)
}

// 469 边3共墙；-9/-40，暗侧低檐，亮侧抬墙，推断偏脊。
function raised({edge,strip,panel,p,h}){
  edge(0,0,3.12,0xc1b8a9,[[.08,.28,.93,2.56],[.35,.55,.93,2.56],[.69,.85,.1,2.65,wood,.31]])
  edge(1,0,3.12,0xa49d92,[[.22,.32,1.6,2.54],[.39,.49,1.6,2.54]])
  edge(2,0,3.12,0xa8a194,[[.49,.77,1.74,2.31]])
  edge(3,0,3.12,0x918a81)
  panel(p[0],p[1],3.12,3.62,0x958978)
  strip(3.12,0,3.62,.4,h,0xb2ada2)
  strip(3.12,.4,h,1,3.12,0x88867f)
}

// 614 斜置小屋，-19/+8 反号，灰瓦近等亮；推断一端削山，另一端完整三角山墙。
function clipped({edge,band,p,skin,uv,h}){
  band(0,.15,0x6e695e)
  edge(0,.15,3.51,0xaea999,[[.14,.43,.15,2.71,0x65584a,.28],[.61,.83,1.18,2.46]])
  edge(1,.15,3.51,0xa29d8f,[[.39,.61,2.34,2.89]])
  edge(2,.15,3.51,0xaca697)
  edge(3,.15,3.51,0x999486,[[.21,.39,1.39,2.24]])
  const [a,b,c,d]=p.map(x=>[...x,3.51]),l=[...uv(0,.5),h],r=[...uv(.86,.5),h]
  const m=[...uv(1,.25),4.055],n=[...uv(1,.75),4.055]
  skin([a,b,m,r],0x908f87);skin([a,r,l],0x908f87)
  skin([l,r,n,d],0x8b8c84);skin([d,n,c],0x8b8c84)
  skin([r,m,n],0x777970);skin([b,c,n,m],0xa29d8f,'building');skin([d,a,l],0x999486,'building')
}

// 613 -54/-29，紧凑深灰房；边0宽门，推断高过梁和短陡背坡。
function workshop({edge,strip,band,h}){
  edge(0,0,3.57,0xb1aa9b,[[.09,.56,.04,3.12,0x534e44,.24],[.68,.9,1.51,2.6]])
  edge(1,0,3.57,0x999487)
  edge(2,0,3.57,0x969285,[[.12,.38,2.45,3.03],[.42,.68,2.45,3.03]])
  edge(3,0,3.57,0xa39b8b,[[.45,.72,.04,2.2,wood]])
  band(3.57,3.76,0x686458)
  strip(3.76,0,3.76,.62,h,0x93948b)
  strip(3.76,.62,h,1,3.76,0x69695f)
}

// 478 深蓝灰狭长排房，-32/-30；推断三门分段、背侧高墙及通长折檐。
function rowhouse({edge,band,panel,p,strip,h}){
  band(0,.19,0x595955)
  edge(0,.19,3.27,0xa8a496,[[.04,.125,.19,2.44,wood,.3],[.15,.28,1,2.39],[.37,.5,1,2.39],[.53,.615,.19,2.44,wood,.3],[.7,.785,.19,2.44,wood,.3],[.81,.95,1,2.39]])
  edge(1,.19,3.27,0x85847e)
  edge(2,.19,3.27,0x939189,[[.1,.19,1.9,2.52],[.47,.56,1.9,2.52],[.84,.93,1.9,2.52]])
  edge(3,.19,3.27,0x888680)
  panel(p[2],p[3],3.27,3.56,0x736f68)
  strip(3.27,0,3.27,.18,3.48,0x636d73)
  strip(3.27,.18,3.48,.54,h,0x75838a)
  strip(3.27,.54,h,1,3.56,0x535e64)
}

// 476 旋转方形 F，-10/+32，低亮；推断暗色平顶和只沿两边转折的挡墙。
function corner({edge,band,top,rect,h}){
  edge(0,0,4.18,0x99988f,[[.13,.33,.09,2.63,0x4b4841,.43],[.48,.81,1.07,2.63]])
  edge(1,0,4.18,0xaba99e,[[.14,.39,1.07,2.63],[.47,.72,1.07,2.63]])
  edge(2,0,4.18,0x88877f)
  edge(3,0,4.18,0x949189,[[.35,.68,2.77,3.45]])
  top(rect(0,0,.96,.96),4.18,0x737673)
  const q=[...rect(0,.96,.96,1).slice(0,2),...rect(.96,0,1,1).slice(0,3),rect(0,0,1,1)[3]]
  band(4.18,h,0x888881,q,'roof');top(q,h,0xa19e91)
}

// 475 +15/+15，中灰窄翼。推断偏置深门洞、连续矮窗和双侧缓折坡。
function gallery({edge,band,strip,h}){
  band(0,.31,0x77746d)
  edge(0,.31,3.41,0xaba699,[[.21,.35,1.75,2.47],[.55,.69,1.75,2.47]])
  edge(1,.31,3.41,0x979388,[[.31,.69,1.15,2.57]])
  edge(2,.31,3.41,0xbcb7a9,[[.06,.2,.31,2.74,wood,.58],[.31,.48,.89,2.36],[.51,.68,.89,2.36],[.71,.88,.89,2.36]])
  edge(3,.31,3.41,0x979388)
  strip(3.41,0,3.41,.12,3.57,0x73756f)
  strip(3.41,.12,3.57,.5,h,0x797b78)
  strip(3.41,.5,h,.89,3.55,0x888b87)
  strip(3.41,.89,3.55,1,3.41,0x80837e)
}

// 468 方形 F，+42/+103，方向一致但不足以改判双坡；推断边2一侧为较亮高台。
function terrace({edge,band,top,rect,h}){
  band(0,.27,0x898a7f)
  edge(0,.27,3.92,0xa4a699,[[.18,.39,1.58,2.83],[.61,.82,1.58,2.83]])
  edge(1,.27,3.92,0xb8baaa,[[.11,.28,.27,2.69,wood,.27],[.5,.89,1.13,2.94]])
  edge(2,.27,3.92,0xc4c6b6,[[.08,.31,.88,3.02],[.37,.63,.27,3.02,0x515d57,.47],[.69,.92,.88,3.02]])
  edge(3,.27,3.92,0xb2b4a7,[[.13,.27,2.23,3.21]])
  top(rect(0,0,1,.39),3.92,0x82897f)
  const high=rect(0,.39,1,1)
  band(3.92,h,0xa2a699,high,'roof');top(high,h,0xbac0af)
}

const designs=new Map([[480,twin],[481,vestibule],[479,wide],[469,raised],[614,clipped],
  [613,workshop],[478,rowhouse],[476,corner],[475,gallery],[468,terrace]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(parts(shop,row))
  return true
}
