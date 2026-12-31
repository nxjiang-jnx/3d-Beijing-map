// 东四 faces[40..49]，原环 © OpenStreetMap contributors (ODbL)。保留登记高度；
// 进深分段、层数、屋脊、门窗和材料均为推算。双季短轴差只约束色调，不视作测高。
const mix=([x,y],[a,b],s)=>[x+s*(a-x),y+s*(b-y)]
function parts(shop,[,,h,,,,,mask,r]){
  const p=[0,2,4,6].map(i=>[r[i]/10,-r[i+1]/10])
  const at=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const tile=(a,b,c,d)=>[at(a,b),at(c,b),at(c,d),at(a,d)]
  const top=(q,z,c)=>shop.horizontal('plain',q,z,c,'roof')
  const band=(z,t,c,q=p,k='building')=>shop.wall('plain',q,z,t-z,c,k)
  function raised(a,b,c,d,z,t,color){
    const q=tile(a,b,c,d)
    band(z,t,0x827f77,q,'roof');top(q,t,color)
  }
  function skin(q,c,k='roof'){
    if(q.length===3)shop.face('plain',q,c,k)
    else shop.quad('plain',q,c,k)
  }
  const panel=(a,b,z,t,c)=>skin([[...a,z],[...b,z],[...b,t],[...a,t]],c,'building')
  // 在外露边切洞，洞口两侧及上下返进墙内。
  function side(i,z,t,c,holes=[]){
    const a=p[i],b=p[(i+1)%4],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)
    const pt=(u,d=0)=>[a[0]+u*x-d*y/l,a[1]+u*y+d*x/l]
    let last=0
    if(mask&(1<<i))for(const [u,v,s,e,col=0x49585b,d=.14] of holes){
      const A=pt(u),B=pt(v),C=pt(v,d),D=pt(u,d)
      if(last<u)panel(pt(last),A,z,t,c)
      if(s>z)panel(A,B,z,s,c)
      if(e<t)panel(A,B,e,t,c)
      panel(A,D,s,e,0x736c62);panel(D,C,s,e,col);panel(C,B,s,e,0x888074)
      skin([A,B,C,D].map(q=>[...q,s]),0xaca597,'building')
      skin([D,C,B,A].map(q=>[...q,e]),0x726c63,'building')
      last=v
    }
    if(last<1)panel(pt(last),b,z,t,c)
  }
  // 一条坡带及两端封山，允许折坡及平脊。
  function strip(base,v,z,w,t,c,end=0x958e82){
    const a=at(0,v),b=at(1,v),d=at(0,w),e=at(1,w)
    skin([[...a,z],[...b,z],[...e,t],[...d,t]],c)
    for(const [i,j,flip] of [[b,e,false],[a,d,true]]){
      const q=[[...i,base],[...j,base]]
      if(t>base)q.push([...j,t]);if(z>base)q.push([...i,z])
      if(q.length>2)skin(flip?q.reverse():q,end,'building')
    }
  }
  return {p,h,top,band,raised,side,strip,at,skin,panel,tile}
}
const lights=(xs,width,s,e)=>xs.map(x=>[x,x+width,s,e])

// 61 北邻60，北墙高窗，南向三开间；+8/-44 反号，灰褐缓分色。
function threeBays({h,band,side,strip}){
  band(0,.24,0x756e64)
  side(0,.24,3.2,0xb1a595,lights([.12,.72],.15,2.04,2.76))
  side(1,.24,3.2,0xa39989)
  side(2,.24,3.2,0xc0b4a2,[[.07,.28,.83,2.61],[.4,.58,.24,2.82,0x59483a,.29],[.69,.91,.83,2.61]])
  side(3,.24,3.2,0xa5998c,[[.36,.61,1.64,2.51]])
  strip(3.2,0,3.2,.49,h,0x898178);strip(3.2,.49,h,1,3.2,0x706c66)
}
// 63 斜长院房，西端对59留侧门；-2/+48，推算北坡浅灰、窄脊瓦。
function skewRange({h,side,band,strip}){
  side(0,0,3.03,0xb4ada2,[...lights([.04,.19],.11,.9,2.57),[.36,.47,.05,2.74,0x55493f,.3],...lights([.56,.71,.86],.1,.9,2.57)])
  side(1,0,3.03,0x9b968e,[[.42,.55,1.82,2.48]])
  side(2,0,3.03,0xaba79f,lights([.17,.46,.75],.09,1.92,2.62))
  side(3,0,3.03,0xa39c91,[[.57,.76,.08,2.42,0x605144]])
  band(3.03,3.23,0x665f57)
  strip(3.23,0,3.23,.45,h-.1,0x757675);strip(3.23,.45,h-.1,.48,h,0x94928c)
  strip(3.23,.48,h,.51,h-.1,0x82817c);strip(3.23,.51,h-.1,1,3.23,0x92928d)
}
// 59 小斜四边形，+8/-43 季差不稳，推算前低后高的平顶及高侧亮窗。
function offsetBox({h,side,top,tile,panel}){
  side(0,0,3.71,0xb8afa3,[[.28,.65,2.18,3.05]])
  side(1,0,3.71,0xaba195,[[.18,.47,.09,2.64,0x594939]])
  side(2,0,3.71,0xc3b8a8,lights([.13,.54],.31,.97,2.75))
  side(3,0,3.71,0xa9a094)
  top(tile(0,.55,1,1),3.71,0x76736d)
  const [a,b,c,d]=tile(0,0,1,.55)
  panel(a,b,3.71,h,0xb0a798);panel(b,c,3.71,h,0x999184);panel(d,a,3.71,h,0x999184)
  panel(c,d,3.71,3.93,0x82796d);panel(c,d,3.93,4.42,0x506061);panel(c,d,4.42,h,0xbcb4a7)
  top([a,b,c,d],h,0x938e87)
}
// 147 近方形，绿量23且+13/-21，按遮阴处理；南对133，入口偏西，屋面低围边。
function shadedCourt({h,p,side,top,raised}){
  side(0,0,4.27,0x99988b,lights([.09,.28,.66,.82],.1,1.57,3.11))
  side(1,0,4.27,0xaaa693,[[.16,.47,1,3.26],[.61,.83,1,3.26]])
  side(2,0,4.27,0xb2ac9a,[[.1,.3,.02,3.16,0x54483b,.45],...lights([.43,.59,.75],.13,.91,3.14)])
  side(3,0,4.27,0xa4a092,[[.32,.72,2.46,3.41]])
  top(p,4.27,0x72776f)
  raised(0,0,1,.034,4.27,h,0x96988e);raised(0,.034,.024,1,4.27,h,0x909386)
  raised(.976,.034,1,1,4.27,h,0x909386)
}
// 133 边1紧贴120，双季-9/-10；推算暗青灰平顶、东侧采光带。
function annex({h,p,side,band,top,raised}){
  band(0,.36,0x787670)
  side(0,.36,4.1,0xa3a299,[[.23,.69,2.09,3.44]])
  side(1,.36,4.1,0x96948b)
  side(2,.36,4.1,0xaba99e,[[.18,.45,.36,2.89,0x51473b,.24],[.58,.87,1.2,2.82]])
  side(3,.36,4.1,0xa29f94,lights([.09,.37,.65],.21,1.03,3.16))
  band(4.1,4.32,0x656964);top(p,4.32,0x696f6f)
  raised(.13,.16,.32,.82,4.32,h,0x899494)
}
// 120 约41m长，推三层，边3为邻接实墙；-23/-10，向南分两级压暗。
function longBlock({h,side,band,top,tile,raised}){
  band(0,.3,0x857d72)
  for(let i=0;i<3;i++){
    const z=.3+3.5*i,t=z+3.31,c=i?0xd1c6b5:0xb7a999
    side(0,z,t,c,lights([.045,.126,.207,.288,.369,.45,.531,.612,.693,.774,.855],.052,z+.98,z+2.73))
    side(1,z,t,c,[[.09,.26,z+.96,z+2.71],[.44,.54,z+.37,z+3.03],[.71,.88,z+.96,z+2.71]])
    const bay=xs=>lights(xs,.058,z+.79,z+2.85)
    side(2,z,t,c,[...bay([.035,.116,.197,.278]),i?[.384,.49,z+.58,z+2.95]:[.378,.5,z,z+3.14,0x374644,.59],...bay([.535,.616,.697,.778,.859])])
    side(3,z,t,c);band(t,z+3.5,0xa89e90)
  }
  band(10.8,11.18,0xb9afa2)
  top(tile(0,0,1,.49),11.18,0xaba49b);top(tile(0,.49,1,1),11.18,0x97918b)
  raised(.51,.12,.63,.68,11.18,h,0xbeb6ac)
  raised(.12,.22,.23,.39,11.18,11.55,0x908980)
}
// 121 北靠120、西接119方向留窄巷；+3/-28，折檐暗瓦，东段设宽门。
function bentEaves({h,side,strip,band}){
  side(0,0,2.94,0x99948a,lights([.23,.59],.15,1.88,2.52))
  side(1,0,2.94,0x948e82)
  side(2,0,2.94,0xb0a493,[...lights([.05,.22,.39,.56],.13,.75,2.49),[.75,.94,.04,2.68,0x584737,.32]])
  side(3,0,2.94,0xa49a89,[[.31,.68,1.04,2.47]])
  band(2.94,3.12,0x59534c)
  strip(3.12,0,3.12,.55,h,0x7a776f);strip(3.12,.55,h,.87,3.39,0x64635f)
  strip(3.12,.87,3.39,1,3.12,0x53534e)
}
// 119 双季-77/-47，强明暗；推算浅北坡、深南坡，长脊两端收山。
function clippedHall({h,side,band,at,skin}){
  band(0,.32,0x82786d)
  side(0,.32,3.46,0xc4b7a6,lights([.07,.2,.33,.56,.69,.82],.084,1.64,2.92))
  side(1,.32,3.46,0xb4a696,[[.39,.58,.32,2.81,0x635044]])
  side(2,.32,3.46,0xcebea8,[...lights([.04,.15,.26,.37],.084,1,2.94),[.474,.566,.32,3.21,0x62493a,.38],...lights([.59,.7,.81,.92],.069,1,2.94)])
  side(3,.32,3.46,0xb9ad9c,lights([.22,.61],.16,1.61,2.8))
  band(3.46,3.67,0x766658)
  const e=(u,v)=>[...at(u,v),3.67],a=e(0,0),b=e(1,0),c=e(1,1),d=e(0,1)
  const l=[...at(.085,.49),h],r=[...at(.915,.49),h]
  skin([a,b,r,l],0xb7ac9d);skin([b,c,r],0x94897d);skin([c,d,l,r],0x776f66);skin([d,a,l],0x998d7e)
}
// 132 高3.1，东端向97，-37/+29 反转，不推定坡向；长平顶三段接缝。
function lowBar({h,side,band,top,tile,raised}){
  const bays=[.044,.12,.196,.272,.348,.424,.5,.576,.652,.728,.804,.88]
  side(0,0,2.79,0xb0aea4,lights(bays,.047,1.44,2.37))
  side(1,0,2.79,0xa6a397,[[.18,.34,.04,2.43,0x585248,.23],[.49,.88,1.12,2.34]])
  side(2,0,2.79,0xbcb6a9,[...lights([.03,.105,.18],.055,.78,2.39),[.26,.33,.03,2.52,0x484945],...lights([.37,.445,.52,.595],.055,.78,2.39),[.69,.76,.03,2.52,0x494946],...lights([.81,.885],.055,.78,2.39)])
  side(3,0,2.79,0xa5a396,[[.4,.58,1.6,2.39]])
  band(2.79,3,0x898982)
  top(tile(0,0,.34,1),3,0x858980);top(tile(.34,0,.68,1),3,0x93948e);top(tile(.68,0,1,1),3,0x898c88)
  for(const u of [.34,.68])raised(u-.003,0,u+.003,1,3,h,0xb3b3aa)
}
// 97 南北约50m，西侧北段对132少开窗；-80/+13 季变显著，推算偏西暗带、双排采光盖。
function northSouth({h,side,top,tile,raised}){
  side(0,0,2.91,0xbcbab0,[...lights([.03,.092,.154,.216,.278,.34],.042,.95,2.4),[.407,.466,.03,2.62,0x50504b,.35],...lights([.5,.562,.624,.686,.748,.81,.872,.934],.042,.95,2.4)])
  side(1,0,2.91,0xb1afa5,lights([.07,.32,.57,.82],.12,1.34,2.46))
  side(2,0,2.91,0xa7a69d,[[.09,.14,1.79,2.46],[.326,.391,.02,2.54,0x605c53],...lights([.46,.54,.62,.7,.78,.86],.052,1.18,2.44)])
  side(3,0,2.91,0xc3beb2,[[.08,.32,.77,2.39],[.4,.61,.02,2.67,0x4b4c48,.39],[.7,.92,.77,2.39]])
  top(tile(0,0,1,.66),2.91,0x9a9c99);top(tile(0,.66,1,1),2.91,0x818682)
  for(const u of [.09,.37,.65]){
    raised(u,.21,u+.2,.29,2.91,h,0xb4bfbe)
    raised(u,.69,u+.2,.77,2.91,h,0xa1adab)
  }
}
const designs=new Map([[61,threeBays],[63,skewRange],[59,offsetBox],[147,shadedCourt],[133,annex],
  [120,longBlock],[121,bentEaves],[119,clippedHall],[132,lowBar],[97,northSouth]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(parts(shop,row))
  return true
}
