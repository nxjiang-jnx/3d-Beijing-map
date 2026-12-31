// 东四 faces[70..79]，轮廓 © OpenStreetMap contributors (ODbL)。114、113 用登记高度，余为估高。
// 开间、门窗、檐高、脊位及材质均为推算，并非实测；季差仅提示相对明暗，不据此认定坡度。
// u 顺原边0，v 由边0向边2。仅共用切墙、单片坡面与局部砌块。
const mix=([x,y],[X,Y],u)=>[x+(X-x)*u,y+(Y-y)*u]
function parts(shop,[,,h,,,,,mask,r]){
  const p=[0,2,4,6].map(i=>[r[i]/10,-r[i+1]/10])
  const at=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const face=(q,c,k='roof')=>shop[q.length===3?'face':'quad']('plain',q,c,k)
  const panel=(a,b,z,t,c)=>face([[...a,z],[...b,z],[...b,t],[...a,t]],c,'building')
  const band=(z,t,c)=>shop.wall('plain',p,z,t-z,c,'building')
  const deck=(z,c)=>shop.horizontal('plain',p,z,c,'roof')
  function block(u,U,v,V,z,t,c){
    const q=[at(u,v),at(U,v),at(U,V),at(u,V)]
    shop.wall('plain',q,z,t-z,c,'roof')
    shop.horizontal('plain',q,t,c,'roof')
  }
  // 洞口按边长比例定位，侧壁和上下口收进原环内。
  function wall(i,z,t,c,open=[]){
    const a=p[i],b=p[(i+1)%4],dx=b[0]-a[0],dy=b[1]-a[1],d=.105/Math.hypot(dx,dy)
    const inner=([x,y])=>[x-dy*d,y+dx*d]
    let start=a
    if(mask&(1<<i))for(const [l,s,lo,hi,paint=0x435154] of open){
      const A=mix(a,b,l),B=mix(a,b,s),C=inner(B),D=inner(A)
      panel(start,A,z,t,c)
      if(lo>z)panel(A,B,z,lo,c)
      if(hi<t)panel(A,B,hi,t,c)
      panel(A,D,lo,hi,0x736b5e);panel(D,C,lo,hi,paint);panel(C,B,lo,hi,0x847970)
      face([A,B,C,D].map(x=>[...x,lo]),0xaaa295,'building')
      face([D,C,B,A].map(x=>[...x,hi]),0x817969,'building')
      start=B
    }
    panel(start,b,z,t,c)
  }
  function strip(base,v,z,V,t,c,end=0x958d80){
    const a=at(0,v),b=at(1,v),d=at(0,V),e=at(1,V)
    face([[...a,z],[...b,z],[...e,t],[...d,t]],c)
    for(const [x,y,reverse] of [[b,e,false],[a,d,true]]){
      const q=[[...x,base],[...y,base]]
      if(t>base)q.push([...y,t])
      if(z>base)q.push([...x,z])
      if(q.length>2)face(reverse?q.reverse():q,end,'building')
    }
  }
  return {h,band,wall,block,deck,strip}
}

// 114：15.2m 低房，156 的折角在边0外，入口推在对面；-62/-37，暗坡加宽。
function lowCourt({h,band,wall,strip}){
  band(0,.18,0x898379)
  wall(0,.18,2.31,0xbab3a8,[[.14,.29,1.36,1.95],[.39,.54,1.36,1.95]])
  wall(1,.18,2.31,0xa8a197)
  wall(2,.18,2.31,0xc7bfb0,[[.07,.21,.8,2],[.25,.38,.8,2],[.44,.55,.18,2.13,0x65483c],[.62,.75,.8,2],[.79,.93,.8,2]])
  wall(3,.18,2.31,0xafa699)
  strip(2.31,0,2.31,.425,h-.06,0xaaa8a2)
  strip(2.31,.425,h-.06,.45,h,0x797978)
  strip(2.31,.45,h,1,2.31,0x66686b)
}
// 117：6.3×4.2 小屋，向116的边2仅开高窗；+19/+30，亮侧短缓檐。
function smallBay({h,wall,band,strip}){
  wall(0,0,3.42,0xaaa192,[[.12,.34,0,2.36,0x614537],[.49,.86,.91,2.54]])
  wall(1,0,3.42,0x968f83,[[.33,.64,1.22,2.49]])
  wall(2,0,3.42,0x9c978a,[[.24,.68,2.3,2.88]])
  wall(3,0,3.42,0x948c80)
  band(3.42,3.59,0x574e41)
  strip(3.59,0,3.59,.52,h,0x646864)
  strip(3.59,.52,h,.87,3.73,0x888b80)
  strip(3.59,.87,3.73,1,3.59,0x777a70)
}
// 116：端墙临115，西侧与117错位，门偏向空段；+19/+45，推算亮瓦面和窄平脊。
function westEntry({h,wall,band,strip}){
  band(0,.22,0x746d63)
  wall(0,.22,3.3,0xada69b,[[.09,.25,.94,2.59],[.38,.55,.94,2.59],[.69,.88,.94,2.59]])
  wall(1,.22,3.3,0x968e84)
  wall(2,.22,3.3,0xb8afa1,[[.14,.32,1.45,2.53],[.49,.62,.22,2.68,0x644938],[.71,.91,.85,2.53]])
  wall(3,.22,3.3,0xa69e92,[[.4,.6,2.04,2.7]])
  strip(3.3,0,3.3,.48,h,0x616362)
  strip(3.3,.48,h,.515,h,0x494b49)
  strip(3.3,.515,h,1,3.3,0x898984)
}
// 115：深仅1.6–1.8m，推为长夹道附房，背116侧少开口；+7/-8 不定向，平顶两端压边。
function passage({h,wall,band,deck,block}){
  wall(0,0,3.08,0x938d82,[[.38,.57,2.1,2.64]])
  wall(1,0,3.08,0x9d9386,[[.16,.84,0,2.29,0x53473c]])
  wall(2,0,3.08,0xaca396,[[.08,.23,.94,2.5],[.29,.44,.94,2.5],[.51,.66,.94,2.5],[.74,.85,0,2.55,0x655043]])
  wall(3,0,3.08,0x948e82)
  band(3.08,3.26,0x625b52);band(3.26,4.39,0xaaa398)
  deck(4.39,0x706f69)
  block(0,.022,0,1,4.39,h,0x827e76);block(.978,1,0,1,4.39,h,0x827e76)
}
// 167：边1对168封实，东端侧门；-16/-45，暗面推作折坡。
function eastGate({h,wall,band,strip}){
  band(0,.14,0x746b5f)
  wall(0,.14,3.17,0xb1a392,[[.12,.31,.87,2.55],[.4,.59,.87,2.55],[.68,.87,.87,2.55]])
  wall(1,.14,3.17,0x938778)
  wall(2,.14,3.17,0xa29888,[[.23,.35,1.6,2.48],[.63,.75,1.6,2.48]])
  wall(3,.14,3.17,0xb6ac9d,[[.19,.43,.14,2.63,0x664637],[.62,.78,1.16,2.51]])
  strip(3.17,0,3.17,.47,h,0x87847b)
  strip(3.17,.47,h,.8,3.51,0x5d5b56)
  strip(3.17,.8,3.51,1,3.17,0x696661)
}
// 168：近方院房，边1封闭、边3朝169；+25/+77 可能是遮挡，按平顶加边0高挡墙推算。
function square({h,wall,band,deck,block}){
  wall(0,0,3.66,0xa99a89,[[.17,.38,1,2.56],[.56,.77,1,2.56]])
  wall(1,0,3.66,0x938478)
  wall(2,0,3.66,0xb8a591,[[.11,.36,0,2.76,0x684635],[.5,.89,.92,2.76]])
  wall(3,0,3.66,0xa29383,[[.35,.62,2.4,3.02]])
  band(3.66,4.13,0x8c7c6f);deck(4.13,0x918272)
  block(0,1,0,.045,4.13,h,0x685f54)
  block(.09,.38,.12,.34,4.13,4.42,0x74675c)
}
// 169：边2靠168段留实墙；绿量24、0/+2，推双坡近同色，脊两侧分段变坡。
function shadedRange({h,wall,band,strip}){
  band(0,.32,0x736e65)
  wall(0,.32,3.38,0xa39f91,[[.07,.18,1,2.63],[.23,.34,1,2.63],[.4,.52,.32,2.74,0x54463a],[.59,.7,1,2.63],[.76,.87,1,2.63]])
  wall(1,.32,3.38,0x979687)
  wall(2,.32,3.38,0x969387,[[.11,.28,1.12,2.6],[.33,.44,1.12,2.6]])
  wall(3,.32,3.38,0x989486,[[.41,.58,1.84,2.58]])
  strip(3.38,0,3.38,.16,3.64,0x626962)
  strip(3.38,.16,3.64,.5,h,0x6d7671)
  strip(3.38,.5,h,.84,3.64,0x707873)
  strip(3.38,.84,3.64,1,3.38,0x626962)
}
// 781：四边露出，独立端开间；绿量23、+34/-13 反号，不强化坡向，推矮脊宽檐板。
function endBay({h,wall,band,strip}){
  wall(0,0,3.31,0xa8a79b,[[.13,.34,.96,2.61],[.57,.78,.96,2.61]])
  wall(1,0,3.31,0xb4aa99,[[.1,.29,1.17,2.44],[.35,.65,0,2.73,0x654c40],[.71,.9,1.17,2.44]])
  wall(2,0,3.31,0xaaa598,[[.08,.24,.85,2.55],[.42,.58,.85,2.55],[.76,.92,.85,2.55]])
  wall(3,0,3.31,0x97948b)
  band(3.31,3.63,0x665e50)
  strip(3.63,0,3.63,.46,h-.09,0x727872)
  strip(3.63,.46,h-.09,.5,h,0x545c58)
  strip(3.63,.5,h,.54,h-.09,0x59605c)
  strip(3.63,.54,h-.09,1,3.63,0x757974)
}
// 164：边2不露，向113的边0留高气窗；-4/-1，推均质灰顶和退台天窗。
function lantern({h,wall,band,deck,block}){
  band(0,.2,0x776e60)
  wall(0,.2,3.72,0xaaa090,[[.23,.39,2.48,3.07],[.58,.74,2.48,3.07]])
  wall(1,.2,3.72,0xb2a392,[[.21,.53,.2,2.53,0x684b38]])
  wall(2,.2,3.72,0x978a7d)
  wall(3,.2,3.72,0xa89d90,[[.19,.79,.94,2.67]])
  band(3.72,3.93,0x897d71);deck(3.93,0x78736c)
  block(.28,.69,.36,.68,3.93,4.09,0x635c54)
  block(.31,.66,.4,.64,4.09,h,0x586463)
}
// 113：29.4m 长排低房，邻164的后段减少开口；-9/-23，推浅坡、宽暗侧和低檐。
function longCourt({h,band,wall,strip}){
  band(0,.12,0x716f68)
  const bays=[]
  for(const center of [.175,.5,.825]){
    bays.push([center-.13,center-.05,.78,1.96],[center-.026,center+.026,.12,2.08,0x574336],[center+.05,center+.13,.78,1.96])
  }
  wall(0,.12,2.27,0xb3aea2,bays)
  wall(1,.12,2.27,0x979791,[[.19,.36,.83,1.92],[.63,.8,.83,1.92]])
  wall(2,.12,2.27,0x9c9b92,[[.07,.16,1.23,1.91],[.52,.6,1.23,1.91],[.76,.84,1.23,1.91]])
  wall(3,.12,2.27,0xa5a49b)
  strip(2.27,0,2.27,.435,h-.05,0x78868b)
  strip(2.27,.435,h-.05,.46,h,0x535f64)
  strip(2.27,.46,h,.49,h-.05,0x4d595f)
  strip(2.27,.49,h,1,2.27,0x626e76)
}

const designs=new Map([[114,lowCourt],[117,smallBay],[116,westEntry],[115,passage],[167,eastGate],
  [168,square],[169,shadedRange],[781,endBay],[164,lantern],[113,longCourt]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(parts(shop,row))
  return true
}
