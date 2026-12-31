import {edgeFrame,light} from './westChanganRow.js'

// bankSurvey, gardens7/-3_0 (© OpenStreetMap contributors, ODbL).
// ortho/{,winter/}1_-3_0.webp: ((x/10+3072)*2,z/10*2) on raw dm rings.
// Paired medians of mean RGB in sixths, u=A→B, v=A→D before reflection.
// Keep survey corners and estimated row[6] maxima. Relief, finishes and all
// openings are inferences pending street review, particularly under foliage.
const B='building',R='roof',glass=0x445960,stone=0xc9c5b9,metal=0x626c70
const mix=([x,y],[a,b],t)=>[x+(a-x)*t,y+(b-y)*t]
function slice([a,b,c,d],s,t){
  return [mix(a,d,s),mix(b,c,s),mix(b,c,t),mix(a,d,t)]
}
const along=([a,b,c,d],s,t)=>slice([d,a,b,c],s,t)
function slab(shop,p,z,top,color){
  shop.wall('plain',p,z,top-z,color,R)
  shop.horizontal('plain',p,top,color,R)
}
function panel(g,x,z,w,h,color,depth=.18){
  g.block('plain',x,-depth*.43,z,w,depth,h,color,B)
}

// 210 v 104 130 131 124 124 142 / 67 72 74 71 89 144.
// Distinct narrow south lip; summer-only dark east end left intact.
function southLip(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.39,0xaaa394,B)
  slab(shop,slice(p,0,.85),h-.29,h-.15,0x788482)
  slab(shop,slice(p,.85,1),h-.29,h,0xaaaead)
  const [g]=edgeFrame(shop,p,2),[end]=edgeFrame(shop,p,3)
  panel(g,-3.04,.1,1.27,2.47,0x625349)
  panel(g,-3.04,2.61,1.77,.14,stone,.65)
  for(const x of [-.87,1.94])light(g,x,1.12,2.13,1.43,glass,stone,3)
  light(end,0,2.31,2.2,.54,glass,metal,4)
}

// 212 u 99 112 106 107 132 128 / 84 87 83 89 99 111.
// Short higher east bay, no transverse step where seasonal contrast flips.
function eastBay(shop,row){
  const p=row[8],h=row[6],q=along(p,.66,1)
  shop.wall('plain',p,.1,h-.66,0xb5aea0,B)
  slab(shop,along(p,0,.66),h-.56,h-.32,0x747b79)
  shop.wall('plain',q,h-.56,.37,0xaaa79b,B)
  slab(shop,q,h-.19,h,0x969991)
  const [g]=edgeFrame(shop,p,0),[side]=edgeFrame(shop,p,1)
  panel(g,2.05,.1,1.5,2.78,metal)
  light(g,2.05,3,1.48,.63,glass,stone)
  light(g,-1.05,1.24,3.14,1.61,glass,metal,4)
  for(const x of [-1.37,1.37])light(side,x,1.86,1.07,1.28,glass,stone)
}

// 216 u contrast reverses. v 131 112 94 102 92 97 / 133 125 92 87 83 114.
// Shallow raised apron only on the persistent bright southern fifth.
function courtApron(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,.48,0x7a766c,B)
  shop.wall('plain',p,.58,h-.92,0xb8b1a3,B)
  slab(shop,slice(p,.23,1),h-.34,h-.16,0x656f6e)
  slab(shop,slice(p,0,.23),h-.34,h,0x909790)
  const [g,w]=edgeFrame(shop,p,0),[back]=edgeFrame(shop,p,2)
  panel(g,0,3.14,w,.2,stone,.42)
  panel(g,0,.1,1.86,2.86,0x594f43)
  panel(g,0,.1,.07,2.86,stone,.25)
  for(const x of [-2.55,2.55])light(g,x,.96,2.23,1.8,glass,stone,3)
  light(back,0,2.53,4.32,.61,glass,metal,6)
}

// 218 v 83 97 118 121 109 109 / 64 66 69 71 77 109.
// Shadowed front; infer a low continuous fall rather than a second volume.
function courtFall(shop,row){
  const p=row[8],h=row[6],e=h-.36,[a,b,c,d]=p
  shop.wall('plain',p,.1,e-.1,0xa39a8c,B)
  shop.quad('plain',[[...a,e],[...b,e],[...c,h],[...d,h]],0x737b78,R)
  shop.quad('plain',[[...c,e],[...d,e],[...d,h],[...c,h]],metal,B)
  shop.face('plain',[[...b,e],[...c,e],[...c,h]],stone,B)
  shop.face('plain',[[...d,e],[...a,e],[...d,h]],stone,B)
  const [g,w]=edgeFrame(shop,p,0),[west]=edgeFrame(shop,p,3)
  g.block('plain',0,-.09,e-.14,w,.23,.14,metal,R)
  for(const x of [-1.69,1.69])light(g,x,1.27,2.8,1.46,glass,stone,4)
  panel(west,-.92,.1,1.4,2.53,0x66584e)
  light(west,1.04,1.62,1.17,1.09,glass,stone)
}

// 230 canopy: v 67 73 77 74 73 73 / 88 91 91 91 90 92.
// No reliable break. Retain the slender skew slab and a plain end access.
function shadedBar(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.33,0x958f83,B)
  slab(shop,p,h-.23,h,0x697472)
  const [end]=edgeFrame(shop,p,3),[side]=edgeFrame(shop,p,0)
  panel(end,0,.1,2.48,2.9,metal)
  for(const x of [-.62,.62])light(end,x,1.81,.85,.75,glass,stone,1)
  for(const x of [-2.47,0,2.47])light(side,x,2.36,1.67,.64,glass,metal,3)
}

// 234 u 132 143 190 192 193 193 / 59 63 71 75 74 74.
// Square plan; lower south third. Narrow west return darkens in both dates.
function squareCourt(shop,row){
  const p=row[8],h=row[6],north=along(p,.32,1)
  shop.wall('plain',p,.1,h-.75,0xc2b9aa,B)
  slab(shop,along(p,0,.32),h-.65,h-.43,0x999996)
  // along rotates the ring: original west edge is now the first edge.
  slab(shop,slice(north,0,.1),h-.65,h-.21,0xaaa9a1)
  slab(shop,slice(north,.1,1),h-.65,h,0xc4bdb5)
  const [front]=edgeFrame(shop,p,3),[east]=edgeFrame(shop,p,0)
  panel(front,0,.1,2.36,2.88,metal)
  light(front,0,1.06,2.11,1.58,glass,stone,2)
  panel(front,0,3.02,3.34,.21,stone,.93)
  for(const x of [-3.13,3.13])light(front,x,1.09,2.07,1.83,glass,stone,3)
  for(const x of [-2.98,.16,3.3]){
    light(east,x,1.58,1.88,1.4,glass,metal)
    panel(east,x,3.12,2.13,.13,stone,.36)
  }
}

// 239 u 123 131 133 133 135 134 / 65 66 66 68 71 72.
// Even narrow run; keep a low perimeter fascia without a ridge.
function narrowRun(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.55,0xa69788,B)
  shop.wall('plain',p,h-.45,.22,stone,B)
  slab(shop,p,h-.23,h,0x908782)
  const [g]=edgeFrame(shop,p,0),[end]=edgeFrame(shop,p,3)
  panel(g,-3.56,.1,1.3,2.7,0x554941)
  for(const x of [-1.64,.63,2.9]){
    light(g,x,1.39,1.47,1.61,glass,stone)
    panel(g,x,1.16,1.69,.12,metal,.34)
  }
  for(const z of [2.84,3.12,3.4])panel(end,0,z,2.49,.14,metal)
}

// 241 v 72 121 158 195 190 189 / 62 64 69 77 76 77.
// Long shallow south range, intermediate seam, broad light north deck.
function longCourt(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.89,0xbfb5a6,B)
  slab(shop,slice(p,0,.29),h-.79,h-.56,0x818686)
  slab(shop,slice(p,.29,.46),h-.79,h-.31,0xa6a29d)
  slab(shop,slice(p,.46,1),h-.79,h,0xbfbab2)
  const [g,w]=edgeFrame(shop,p,0),[side]=edgeFrame(shop,p,1)
  panel(g,0,3.31,w,.25,stone,.54)
  for(const x of [-6.99,-3.5,0,3.5,6.99])panel(g,x,.1,.24,3.21,stone,.34)
  for(const x of [-5.24,-1.75,5.24])light(g,x,.86,2.67,2.09,glass,metal,4)
  panel(g,1.75,.1,2.66,3.06,metal)
  for(const x of [1.11,2.39])light(g,x,.63,1.04,2.18,glass,stone,1)
  light(side,.95,2.46,5.28,.88,glass,stone,6)
}

// 258 v 131 132 139 138 147 150 / 111 125 125 119 133 139.
// Skewed east shoulder; u minimum shifts, so no cross joint.
function skewShoulder(shop,row){
  const p=row[8],h=row[6],q=slice(p,.69,1)
  shop.wall('plain',p,.1,h-.51,0xb0a99c,B)
  slab(shop,slice(p,0,.69),h-.41,h-.21,0x838d90)
  slab(shop,q,h-.41,h,0x9ca4a4)
  const [g]=edgeFrame(shop,p,1),[short]=edgeFrame(shop,p,2)
  panel(g,2.77,.1,1.42,2.62,0x5c5146)
  panel(g,2.77,2.8,2.07,.19,metal,.69)
  light(g,-1.26,1.13,4.47,1.62,glass,stone,5)
  for(const x of [-1.49,1.49])light(short,x,1.58,1.82,1.27,glass,metal,3)
}

// 294 u 141 122 133 131 143 110 / 143 127 118 110 139 138.
// Both ends brighter than adjacent bins near u=.1 and .75. East tip
// uncertain; carry the second cap to the end instead of adding a cutout.
function pairedEnds(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.61,0xaea798,B)
  slab(shop,along(p,0,.17),h-.51,h,0x9a9b92)
  slab(shop,along(p,.17,.67),h-.51,h-.28,0x797f7b)
  slab(shop,along(p,.67,1),h-.51,h-.08,0x92948c)
  const [g]=edgeFrame(shop,p,0),[rear]=edgeFrame(shop,p,2)
  panel(g,-4.89,.1,1.32,2.72,metal)
  for(const x of [-2.4,.51])light(g,x,1.08,2.29,1.79,glass,stone,3)
  panel(g,3.91,.1,3.21,3.08,0x686f70)
  for(let k=0;k<8;k++)panel(g,3.91,.38+.34*k,3.17,.046,0x999e99,.25)
  light(rear,.96,2.61,5.24,.74,glass,metal,6)
}

// 386 v 113 112 99 120 123 129 / 94 85 76 78 90 85.
// Oblique quadrilateral with a shared trough around the third sixth.
function obliqueDrain(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.47,0xaaa294,B)
  slab(shop,slice(p,0,.39),h-.37,h-.09,0x767b80)
  slab(shop,slice(p,.39,.48),h-.37,h-.24,0x596369)
  slab(shop,slice(p,.48,1),h-.37,h,0x84888b)
  const [g]=edgeFrame(shop,p,1),[side]=edgeFrame(shop,p,2)
  panel(g,-.49,.1,1.59,2.97,0x625750)
  panel(g,-.49,3.14,2.29,.16,stone,.76)
  light(g,-2.45,1.45,1.31,1.44,glass,metal)
  light(g,1.98,1.13,2.36,1.76,glass,stone,3)
  for(const x of [-2.82,0,2.82])light(side,x,2.02,1.39,1.25,glass,stone)
}

const drawings=new Map([[210,southLip],[212,eastBay],[216,courtApron],[218,courtFall],
  [230,shadedBar],[234,squareCourt],[239,narrowRun],[241,longCourt],
  [258,skewShoulder],[294,pairedEnds],[386,obliqueDrain]])
export const ids=Object.freeze([...drawings.keys()])
export function replace(shop,row){
  const draw=drawings.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
