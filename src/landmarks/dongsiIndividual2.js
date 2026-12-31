// faces[20..29] · OSM rings © OpenStreetMap contributors. u: corner 0→1,
// v: 0→3. All ten masks are 15; a clear edge need not be a good entrance.
// 双季差为沿 v 的亮度线索，不能实测坡度。以下分坡、材料、门窗及用途均为推断。
const glass=0x404e50, wood=0x594436, iron=0x52595a
function tools(shop,[,,height,,,,,mask,raw]){
  function point([u,v,z]){
    const at=i=>((1-v)*(raw[i]*(1-u)+raw[i+2]*u)+v*(raw[i+6]*(1-u)+raw[i+4]*u))/10
    return [at(0),-at(1),z]
  }
  function panel(color,p,kind='building'){
    shop[p.length===3?'face':'quad']('plain',p.map(point),color,kind)
  }
  const roof=(color,...p)=>panel(color,p,'roof')
  // Edge-local masonry, with actual recessed openings in increasing edge order.
  // Depth is a fraction of the transverse span. Do not offset past the ring.
  function wall(i,top,color,cuts=[]){
    const p=(s,z,d=0)=>[[s,d,z],[1-d,s,z],[1-s,1-d,z],[d,1-s,z]][i]
    function band(a,b,l,h,c,d=0){
      if(b>a&&h>l)panel(c,[p(a,l,d),p(b,l,d),p(b,h,d),p(a,h,d)])
    }
    let start=0
    if(mask&(1<<i))for(const [a,b,l,h,d,c,bars=0,rail] of cuts){
      band(start,a,0,top,color)
      band(a,b,0,l,color)
      band(a,b,h,top,color)
      const rim=[p(a,l),p(b,l),p(b,h),p(a,h)]
      const back=[p(a,l,d),p(b,l,d),p(b,h,d),p(a,h,d)]
      for(let j=0;j<4;j++){
        const k=(j+1)%4
        panel(j===0?0xa69c89:0x6c6255,[rim[j],rim[k],back[k],back[j]])
      }
      panel(c,back)
      for(let j=1;j<=bars;j++){
        const s=a+(b-a)*j/(bars+1)
        band(s-.0025,s+.0025,l,h,0x947d61,d*.76)
      }
      if(rail)band(a,b,rail,rail+.055,0x91785e,d*.6)
      start=b
    }
    band(start,1,0,top,color)
  }
  // One strip of a longitudinal roof and its two rake closures.
  function course(base,v,z,w,h,color,end=0x847e73){
    roof(color,[0,v,z],[1,v,z],[1,w,h],[0,w,h])
    if(v===w||(z===base&&h===base))return
    for(const u of [0,1]){
      const side=[[u,v,base],[u,w,base]]
      if(h!==base)side.push([u,w,h])
      if(z!==base)side.push([u,v,z])
      panel(end,u?side:side.reverse())
    }
  }
  function slab(a,b,v,w,z,h,side,cap){
    const ring=[[a,v],[b,v],[b,w],[a,w]]
    ring.forEach((p,i)=>{
      const q=ring[(i+1)%4]
      panel(side,[[...p,z],[...q,z],[...q,h],[...p,h]],'roof')
    })
    roof(cap,...ring.map(p=>[...p,h]))
  }
  return {wall,course,roof,slab,H:height}
}

// 90 · +5/+15: subdued south lift. Broken eave slopes and narrow crown;
// paired south rooms face the gap before 91, small rear light towards 26.
function range90({wall,course,H}){
  wall(0,2.32,0x918d83,[[.58,.76,1.44,2.03,.017,glass,2]])
  wall(1,2.32,0x817970)
  wall(2,2.32,0xa09887,[[.07,.26,.74,2,.024,glass,3,1.64],[.31,.43,.07,2.16,.065,wood,1],
    [.5,.68,.77,2,.024,glass,3,1.64],[.74,.92,.77,2,.024,glass,3,1.64]])
  wall(3,2.32,0x897f74)
  course(2.32,0,2.32,.19,2.48,0x696963)
  course(2.32,.19,2.48,.49,3.02,0x75746f)
  course(2.32,.49,3.02,.502,H,0x989286)
  course(2.32,.502,H,.514,3.02,0x827e73)
  course(2.32,.514,3.02,.86,2.43,0x807f79)
  course(2.32,.86,2.43,1,2.32,0x777671)
}

// 93 · -5/+11 reverses: nearly uniform roof with clipped ends. West end
// near 24 left solid; deep north gate rather than entry opposite 92.
function gate93({wall,roof,H}){
  const e=2.4
  wall(0,e,0x9c9183,[[.09,.23,.92,2.12,.03,glass,2],[.37,.56,0,2.29,.12,wood,1,1.86],[.7,.89,.92,2.12,.03,glass,4]])
  wall(1,e,0x837e78)
  wall(2,e,0x8e887e,[[.44,.58,.08,2.14,.045,wood,1]])
  wall(3,e,0x968c7d,[[.33,.62,1.24,2,.012,glass,2]])
  const a=[0,0,e],b=[1,0,e],c=[1,1,e],d=[0,1,e],l=[.11,.5,H],r=[.89,.5,H]
  roof(0x83817e,a,b,r,l)
  roof(0x797874,b,c,r)
  roof(0x85837f,c,d,l,r)
  roof(0x7f7b76,d,a,l)
}

// 24 · -56/-11, west darker. North–south offset ridge with a long west
// skirt. 93 leaves only ~1.8 m east: high vents there, doors to the west.
function wing24({wall,course,H}){
  wall(0,2.38,0x86867e,[[.24,.36,1.69,2.08,.018,iron,2],[.7,.82,1.69,2.08,.018,iron,2]])
  wall(1,2.38,0x88877e)
  wall(2,2.38,0xa39d90,[[.06,.18,.04,2.19,.054,wood,1],[.23,.43,.65,2,.021,glass,4,1.57],
    [.52,.73,.65,2,.021,glass,4,1.57],[.8,.89,.04,2.12,.036,wood]])
  wall(3,2.38,0x807f75)
  course(2.38,0,2.38,.41,H,0x8e918a)
  course(2.38,.41,H,.44,3.04,0x787b72)
  course(2.38,.44,3.04,.76,2.53,0x6a6e68)
  course(2.38,.76,2.53,1,2.38,0x606660)
}

// 92 · -15/+1: pale broad span, little persistent gradient. Shallow hip
// with flat ridge flashing. East loading bay across from 91, no south door
// into the narrow passage along 94.
function hall92({wall,roof,H}){
  const e=2.54
  wall(0,e,0xb9afa1,[[.14,.25,1.28,2.26,.014,glass,2],[.34,.45,1.28,2.26,.014,glass,2],[.7,.78,.03,2.31,.032,iron]])
  wall(1,e,0xa09890)
  wall(2,e,0xb3a99c,[[.22,.46,1.77,2.31,.01,glass,5],[.55,.79,1.77,2.31,.01,glass,5]])
  wall(3,e,0xc0b7a8,[[.12,.24,.04,2.18,.022,wood],[.38,.72,0,2.47,.052,iron,3,1.93]])
  const a=[0,0,e],b=[1,0,e],c=[1,1,e],d=[0,1,e]
  const p=[.26,.46,H],q=[.74,.46,H],r=[.74,.51,H],s=[.26,.51,H]
  roof(0xc2bbb6,a,b,q,p)
  roof(0xb4afaa,b,c,r,q)
  roof(0xbab3ae,c,d,s,r)
  roof(0xbeb7b2,d,a,p,s)
  roof(0xd0c9bf,p,q,r,s)
}

// 94 · -17/-83: narrow light strip with shaded south fall. Twin south
// entrances open to the space before 95/96. Blank north back towards 92.
function strip94({wall,course,H}){
  wall(0,2.49,0x92887c)
  wall(1,2.49,0x90867a)
  wall(2,2.49,0xb9ab98,[[.04,.18,.88,2.13,.035,glass,3],[.21,.29,.06,2.27,.1,wood,1],
    [.33,.46,.88,2.13,.035,glass,3],[.54,.67,.88,2.13,.035,glass,3],[.71,.79,.06,2.27,.1,wood,1],[.82,.96,.88,2.13,.035,glass,3]])
  wall(3,2.49,0x9e9081)
  course(2.49,0,2.49,.54,3.03,0xc6bdb4)
  course(2.49,.54,3.03,.54,H,0x988c81)
  course(2.49,.54,H,.59,H,0xd1c6b8)
  course(2.49,.59,H,.59,3.03,0x786f69)
  course(2.49,.59,3.03,1,2.49,0x918981)
}

// 91 · -6/-63: cool roof with dark south lean-to past a vertical step.
// 89 pinches the east side and 87 the south; north work doors facing 90.
function shed91({wall,course,H}){
  wall(0,2.46,0x999995,[[.12,.41,0,2.36,.07,iron,2],[.47,.6,.04,2.2,.04,wood],[.68,.91,1,2.22,.018,glass,3,1.74]])
  wall(1,2.46,0x83827b,[[.29,.54,1.29,2.07,.011,glass,2]])
  wall(2,2.46,0x8a8b88)
  wall(3,2.46,0x777a79)
  course(2.46,0,2.46,.36,H,0x808991)
  course(2.46,.36,H,.69,2.83,0x69717a)
  course(2.46,.69,2.83,.69,2.65,0x424a51)
  course(2.46,.69,2.65,1,2.46,0x515b64)
}

// 89 · -2/-39: rotated, estimated 4.6 m. Faceted high roof with short
// crown. Keep edge 0 blind against 91; tall doors on the oblique east face.
function shop89({wall,course,H}){
  wall(0,3.38,0x85837e)
  wall(1,3.38,0x959188,[[.18,.74,2.26,3.06,.022,glass,5]])
  wall(2,3.38,0xaaa396,[[.08,.21,.02,2.29,.043,wood],[.3,.69,0,3.14,.089,iron,3,2.55],[.76,.93,1.16,2.68,.025,glass,1]])
  wall(3,3.38,0x938d83,[[.28,.56,1.48,2.83,.02,glass,2,2.32]])
  course(3.38,0,3.38,.23,4.22,0x828583)
  course(3.38,.23,4.22,.48,H,0x7e807d)
  course(3.38,.48,H,.53,H,0x999a93)
  course(3.38,.53,H,.81,4.14,0x707372)
  course(3.38,.81,4.14,1,3.38,0x646867)
}

// 87 · -37/-29 consistent: steep short south slope, longer light north
// plane. Service hatch and single door south; avoid 91 north and 88 east.
function kiosk87({wall,course,H}){
  wall(0,2.43,0x858580)
  wall(1,2.43,0x908c81,[[.34,.68,1.32,2.07,.018,glass,1]])
  wall(2,2.43,0xa49a89,[[.09,.22,.05,2.19,.11,wood],[.31,.68,.97,2.15,.075,glass,2,1.83],[.77,.91,1.61,2.1,.042,iron,3]])
  wall(3,2.43,0x787973)
  course(2.43,0,2.43,.57,H,0x929694)
  course(2.43,.57,H,.87,2.51,0x707472)
  course(2.43,.87,2.51,1,2.43,0x616563)
}

// 88 · -2/+120: unstable winter highlight, not evidence for a pitch.
// Estimated 4.6 m flat deck with bright north upstand, recessed south
// storefront. West return near 87 stays closed.
function corner88({wall,slab,H}){
  const e=4.24
  wall(0,e,0xb3a99e,[[.08,.52,.41,3.5,.055,glass,2,2.53],[.59,.87,.02,3.5,.135,wood,1,2.53]])
  wall(1,e,0xa19b94,[[.21,.77,2.71,3.58,.025,glass,3]])
  wall(2,e,0x95908b,[[.63,.81,.06,2.24,.049,iron]])
  wall(3,e,0x898580)
  slab(0,1,0,1,e,4.34,0x716e70,0x929095)
  slab(0,1,0,.042,4.34,4.49,0x797477,0xa8a3a0)
  slab(0,.03,.042,.88,4.34,4.49,0x797477,0xaba6a5)
  slab(.97,1,.042,.88,4.34,4.49,0x797477,0xaba6a5)
  slab(0,1,.88,1,4.34,H,0x928f91,0xc1bfc0)
}

// 49 · +7/+2: nearly uniform square deck. Low perimeter coping with
// two drainage gaps on west. East delivery opening, south office; no
// opening into the north gap by 47.
function yard49({wall,slab,H}){
  wall(0,2.79,0xb4aea5,[[.11,.39,0,2.63,.06,iron,3],[.57,.7,.02,2.28,.027,wood,1],[.76,.93,1.14,2.33,.017,glass,2]])
  wall(1,2.79,0x96938b)
  wall(2,2.79,0xa5a29a,[[.18,.37,1.63,2.39,.015,glass,3],[.57,.76,1.63,2.39,.015,glass,3]])
  wall(3,2.79,0xb9b1a5,[[.12,.31,.8,2.36,.021,glass,2,1.95],[.36,.55,.8,2.36,.021,glass,2,1.95],[.68,.81,.04,2.34,.045,wood]])
  slab(0,1,0,1,2.79,2.94,0x807d78,0xa7a7a7)
  slab(0,1,0,.016,2.94,H,0x85847e,0xbab8b1)
  for(const [a,b] of [[0,.17],[.2,.8],[.83,1]])slab(a,b,.984,1,2.94,H,0x8e8c86,0xbebcb6)
  for(const a of [0,.986])slab(a,a+.014,.016,.984,2.94,H,0x898781,0xbab8b1)
}

const drawings=new Map([[90,range90],[93,gate93],[24,wing24],[92,hall92],[94,strip94],
  [91,shed91],[89,shop89],[87,kiosk87],[88,corner88],[49,yard49]])
export const ids=[...drawings.keys()]
export function replace(shop,row){
  const draw=drawings.get(row[0])
  if(!draw)return false
  draw(tools(shop,row))
  return true
}
