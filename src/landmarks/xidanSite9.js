import {edgeFrame} from './westChanganRow.js'

// gardens7/-3_0 (© OpenStreetMap contributors, ODbL). Use bankSurvey's
// registered rings, not raw decimetres. 1_-5_1 is the 512 m review cell;
// ground.STEP=1024 puts the original rings on ortho/{,winter/}1_-3_0.
// June / December 2025 RGB medians below, sampled before registration.
// Heights are source estimates. Relief, cut lines, materials and all
// facade details are inferred, not measured from overhead brightness.
// 28,160,204: green cover; 211: inconsistent exposed patches. No dispatch.
const B='building',R='roof',iron=0x646968,stone=0xc3bcac,shade=0x474e50
const at=([x,y],[u,v],t)=>[x+(u-x)*t,y+(v-y)*t]
function panel(g,x,z,w,h,c,depth=.09){
  g.block('plain',x,-depth*.45,z,w,depth,h,c,B)
}
function seam(s,a,b,z,h,c){
  s.band('plain',[...a,z],[...b,z],h,c,R)
}

// 24: 152/146/151, 117/140/130. Uniform long summer strip;
// winter east quarter stays lighter than the two central quarters.
function longStrip(s,r){
  const p=r[8],h=r[6],[a,b,c,d]=p,u=at(a,b,.76),v=at(d,c,.76)
  s.wall('plain',p,.08,h-.32,0xb4aca0,B)
  s.wall('plain',[a,u,v,d],h-.24,.14,iron,R)
  s.horizontal('plain',[a,u,v,d],h-.1,0x989294,R)
  s.wall('plain',[u,b,c,v],h-.24,.24,stone,R)
  s.horizontal('plain',[u,b,c,v],h,0xb3b3aa,R)
  const [g,w]=edgeFrame(s,p,0)
  panel(g,0,.08,w,.46,iron)
  panel(g,-2.6,2.83,15.44,.53,shade)
  for(const x of [-10.28,-6.44,-2.6,1.24,5.08])panel(g,x,.54,.2,3.76,stone,.18)
  panel(g,7.78,.1,3.36,3.21,0x73787a)
  for(const z of [.58,1.34,2.1,2.86])panel(g,7.78,z,3.4,.045,stone,.15)
}

// 139: 153/158/159, 106/128/117. North summer shadow, bright
// southern leg. Split at the reentrant vertex, retaining its narrow tail.
function hookedRange(s,r){
  const p=r[8],h=r[6],[a,b,c,d,e,f]=p,k=at(c,d,.778)
  s.wall('plain',p,.09,h-.65,0xc1b5a5,B)
  s.horizontal('plain',[a,b,c,k],h-.56,0x919799,R)
  const leg=[k,d,e,f,a]
  s.wall('plain',leg,h-.56,.56,0x999995,B)
  s.horizontal('plain',leg,h,0xb2b4b2,R)
  const [g]=edgeFrame(s,p,5),[back]=edgeFrame(s,p,1)
  panel(g,0,.12,4.85,2.81,0x645c53)
  panel(g,0,.12,.11,2.81,stone,.18)
  g.block('plain',0,-.39,3.03,5.58,.88,.16,iron,B)
  for(const x of [-4.45,0,4.45]){
    panel(back,x,1.31,3.25,1.73,0x536369)
    panel(back,x,1.22,3.54,.09,stone,.23)
    panel(back,x,1.31,.1,1.73,stone,.13)
  }
}

// 157: 153/148/147, 141/150/139. One level (OSM 521048337).
// South quarter 185/84 vs centre 147/148: keep a low, continuous
// perimeter rather than inferring another storey from seasonal contrast.
function squareDeck(s,r){
  const p=r[8],h=r[6],inner=p.map(q=>at(q,[r[1],r[2]],.046))
  s.wall('plain',p,.07,h-.07,0xb5aca2,B)
  s.horizontal('plain',inner,h-.23,0x999694,R)
  s.wall('plain',[...inner].reverse(),h-.23,.23,iron,R)
  p.forEach((q,i)=>{
    const j=(i+1)%4
    s.horizontal('plain',[q,p[j],inner[j],inner[i]],h,i===2?0xd0cac1:stone,R)
  })
  const [front,w]=edgeFrame(s,p,2)
  for(const x of [-7.8,0,7.8]){
    panel(front,x,.08,6.63,2.22,0x787873)
    for(const u of [-1.66,0,1.66])panel(front,x+u,.08,.06,2.22,shade,.13)
  }
  panel(front,0,2.36,w,.28,stone,.34)
  for(const i of [1,3]){
    const [side]=edgeFrame(s,p,i)
    for(const x of [-8,-4,0,4,8])panel(side,x,.08,.29,2.69,0x998f83,.16)
  }
}

// 159: 133/133/128, 86/113/100. West end bright in both seasons
// (151/146); the elbow and east return are markedly darker.
function westShoulder(s,r){
  const p=r[8],h=r[6],[a,b,c,d,e,f]=p,k=at(e,d,.414)
  s.wall('plain',p,.08,h-.48,0xaa9d8b,B)
  s.horizontal('plain',[a,b,c,d,k],h-.4,0x787d77,R)
  s.wall('plain',[e,f,a,k],h-.4,.4,stone,R)
  s.horizontal('plain',[e,f,a,k],h,0xa6a397,R)
  const [end]=edgeFrame(s,p,4),[court]=edgeFrame(s,p,0)
  panel(end,0,1.08,2.75,1.65,shade)
  for(const z of [1.04,2.12,2.72])panel(end,0,z,2.94,.09,stone,.19)
  panel(court,.73,.1,1.54,2.63,0x64584d)
  panel(court,-1.19,1.62,1.53,.94,0x4f595c)
  court.block('plain',.73,-.52,2.84,2.19,1.13,.13,0x887968,B)
}

// 170: 189/151/111, 74/88/68. Warm narrow strip in June;
// only the west edge remains light in December. Slight transverse fall.
function ochreLeanTo(s,r){
  const p=r[8],h=r[6],top=p.map(([x,y],i)=>[x,y,i===0||i===3?h:h-.29])
  s.wall('plain',p,.08,h-.5,0xbca384,B)
  p.forEach(([x,y],i)=>{
    const j=(i+1)%4
    s.quad('plain',[[x,y,h-.42],[...p[j],h-.42],top[j],top[i]],0x926942,R)
  })
  s.quad('plain',top,0xb98c60,R)
  const [g]=edgeFrame(s,p,1)
  panel(g,-1.72,.09,1.33,2.36,0x725d4e)
  for(const z of [2.81,3.03,3.25])panel(g,.85,z,3.14,.12,shade,.14)
  panel(g,0,4.02,6.08,.11,iron,.22)
}

// 186: 70/103/80, 130/140/119. Use leaf-off tone. Both
// east and south ends lighter; diagonal fold follows tapered ends.
function taperedFold(s,r){
  const p=r[8],h=r[6],[a,b,c,d]=p
  s.wall('plain',p,.1,h-.35,0xaaa693,B)
  s.horizontal('plain',[a,b,d],h-.25,0x95997f,R)
  s.horizontal('plain',[b,c,d],h-.25,0x808571,R)
  seam(s,b,d,h-.25,.25,iron)
  seam(s,a,b,h-.25,.12,stone)
  const [end]=edgeFrame(s,p,3),[side]=edgeFrame(s,p,0)
  panel(end,0,.12,1.57,2.53,0x635f50)
  panel(end,0,2.77,1.57,.53,shade)
  panel(side,0,.1,8.48,.73,0x868071)
}

// 196: 134/140/121, 32/73/65. Winter fully shaded. June
// north-middle bright, south quarter down to 78. Recess southern end.
function shortSetback(s,r){
  const p=r[8],h=r[6],[a,b,c,d]=p,u=at(a,b,.73),v=at(d,c,.73)
  s.wall('plain',p,.08,h-.76,0xa19a89,B)
  s.horizontal('plain',[u,b,c,v],h-.68,0x797b70,R)
  s.wall('plain',[a,u,v,d],h-.68,.68,0x948e7c,B)
  s.horizontal('plain',[a,u,v,d],h,0xa9ac99,R)
  const [north]=edgeFrame(s,p,3)
  panel(north,0,.08,2.42,2.85,iron)
  for(const x of [-1.25,1.25])panel(north,x,.08,.14,3.26,stone,.21)
  panel(north,0,3.2,2.65,.14,stone,.23)
}

// 197: 144/148/150, 150/164/155. Preserve oblique north edge;
// low strip there (61/73), light broad plane behind (160/162).
function skewLip(s,r){
  const p=r[8],h=r[6],[a,b,c,d]=p,u=at(b,a,.23),v=at(c,d,.23)
  s.wall('plain',p,.1,h-.29,0xb1aca2,B)
  s.horizontal('plain',[u,b,c,v],h-.19,0x676d71,R)
  s.horizontal('plain',[a,u,v,d],h-.19,0xb0b6b5,R)
  seam(s,v,u,h-.19,.19,iron)
  seam(s,d,a,h-.19,.13,stone)
  const [g]=edgeFrame(s,p,0)
  panel(g,-.86,1.03,3.25,2.13,0x485963)
  for(const x of [-2.48,-.86,.76])panel(g,x,1.03,.09,2.13,stone,.14)
  panel(g,1.85,.11,1.34,3.05,0x656865)
  panel(g,0,3.16,5.41,.19,stone,.32)
}

// 209: 95/100/100, 56/90/80. Dark trough just west of centre
// in both profiles (68/68); east end 106/95. Two inward falls.
function valley(s,r){
  const p=r[8],h=r[6],[a,b,c,d]=p,u=at(b,a,.37),v=at(c,d,.37)
  s.wall('plain',p,.09,h-.48,0x968f83,B)
  const top=q=>[...q,q===u||q===v?h-.28:h]
  s.quad('plain',[a,u,v,d].map(top),0x626c6d,R)
  s.quad('plain',[u,b,c,v].map(top),0x535b5f,R)
  const rim=[a,u,b,c,v,d]
  rim.forEach((q,i)=>{
    const next=rim[(i+1)%6]
    s.quad('plain',[[...q,h-.39],[...next,h-.39],top(next),top(q)],iron,R)
  })
  const [g]=edgeFrame(s,p,2)
  panel(g,-.78,.09,.13,h-.39,shade,.18)
  panel(g,1.04,.09,2.47,2.64,0x605e5a)
  panel(g,1.04,1.34,2.46,.11,iron,.15)
}

// 231: 149/157/159, 135/149/141. Almost even cool roof,
// slight north brightening in summer; shallow end flashing only.
function narrowCap(s,r){
  const p=r[8],h=r[6],[a,b,c,d]=p
  s.wall('plain',p,.09,h-.34,0xbcb8ac,B)
  s.wall('plain',p,h-.25,.17,iron,R)
  s.horizontal('plain',p,h-.08,0x979f9f,R)
  seam(s,b,c,h-.08,.08,stone)
  const [g,w]=edgeFrame(s,p,2)
  panel(g,0,2.51,w-.63,.74,shade)
  for(const x of [-2.1,1.61])panel(g,x,.1,.24,3.96,stone,.16)
  panel(g,-.23,.1,3.37,2.27,0x85867d)
  panel(g,-.23,2.32,3.72,.11,iron,.24)
}

const models=new Map([[24,longStrip],[139,hookedRange],[157,squareDeck],[159,westShoulder],
  [170,ochreLeanTo],[186,taperedFold],[196,shortSetback],[197,skewLip],[209,valley],[231,narrowCap]])
export const ids=Object.freeze([...models.keys()])
export function replace(shop,row){
  const draw=models.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
