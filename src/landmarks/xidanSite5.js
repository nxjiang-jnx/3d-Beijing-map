import {edgeFrame,light} from './westChanganRow.js'

// bankSurvey (© OpenStreetMap contributors, ODbL), gardens7/-3_0.
// 1_-5_1 is the 512 m register cell, NOT the ortho address. Both WebPs
// there are outside these rings. Sampled b[i][3][0] in original dm on
// ortho/{,winter/}1_-3_0 (1024 m grid), before local rotation/reflection.
// Below: June/December median brightness by sixth along the first long
// edge or fifth across it. Vertex order retained. Relief, drainage, floor
// divisions, openings and finishes are inferred; only row[6] sets height.
// 18: opposite end gradients; 23: canopy and winter shadow hide the break.
// Neither supports a reliable division, so leave both to the caller.
const B='building',R='roof',glass=0x445861,trim=0xd1cec2,iron=0x626c70
const mix=([x,y],[u,v],t)=>[x+(u-x)*t,y+(v-y)*t]
function strip([a,b,c,d],s,t){
  return [mix(a,d,s),mix(b,c,s),mix(b,c,t),mix(a,d,t)]
}
function turn([a,b,c,d]){return [b,c,d,a]}
function cap(shop,p,z,h,color){
  shop.wall('plain',p,z,h,color,R)
  shop.horizontal('plain',p,z+h,color,R)
}

// 3: 46 m spine. Across 189 151 101 89 87 / 129 121 110 113 110.
// Keep the light east margin continuous, not a series of plant boxes.
function spine(shop,row){
  const p=row[8],h=row[6],q=turn(p)
  shop.wall('plain',p,.1,h-.44,0xbab4a6,B)
  shop.horizontal('plain',p,h-.34,0x858982,R)
  cap(shop,strip(q,0,.29),h-.34,.34,0xbdbeb0)
  cap(shop,strip(q,.94,1),h-.34,.19,iron)
  const [east]=edgeFrame(shop,p,1),[west]=edgeFrame(shop,p,3)
  for(const z of [1.12,4.63,8.02,11.41,14.8,18.19]){
    for(const x of [-20,-16.5,-13,-9.5,-6.0,2,5.5,9,12.5,16,19.5]){
      light(east,x,z,2.37,1.74,glass,trim,3)
      light(west,-x,z+.18,1.76,1.49,0x536369,iron)
    }
    east.block('plain',-2,-.12,z+1.91,3.7,.33,.18,trim,B)
  }
  west.block('plain',2,-.11,.12,3.85,.32,h-.61,0x928f84,B)
  for(let k=0;k<11;k++)west.block('plain',2,-.3,1.8+k*1.67,2.64,.13,.85,glass,B)
  east.block('plain',-2,-.09,.12,2.73,.23,2.68,iron,B)
  east.block('plain',-2,-.49,2.85,3.62,1.08,.2,trim,B)
  for(const i of [0,2]){
    const [end]=edgeFrame(shop,p,i)
    for(const x of [-2.24,2.24])end.block('plain',x,-.05,.1,.34,.17,h-.44,trim,B)
  }
}

// 10: along 127 82 82 82 89 82 / 81 77 73 72 67 66.
// Short west head and dark run, bright summer rims on both long sides.
function westHead(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.46,0x958d7c,B)
  shop.horizontal('plain',p,h-.36,0x535e5b,R)
  cap(shop,strip(turn(p),.83,1),h-.36,.36,0x939991)
  for(const i of [0,2]){
    const [g,w]=edgeFrame(shop,p,i)
    g.block('plain',i===0?1.25:-1.25,.08,h-.36,w-2.5,.21,.16,0x959d98,R)
  }
  const [g]=edgeFrame(shop,p,2)
  g.block('plain',5.88,-.08,.11,1.37,.21,2.47,0x544b40,B)
  for(const x of [-4.2,-.63,2.94])light(g,x,1.66,2.93,1.12,glass,trim,4)
}

// 11: 126 127 140 179 163 166 / 74 80 88 142 148 147.
// Abrupt half-length transition; split across the skew, not at world Y.
function splitHut(shop,row){
  const p=row[8],h=row[6],q=turn(p)
  shop.wall('plain',p,.1,h-.69,0xaaa99e,B)
  cap(shop,strip(q,0,.5),h-.59,.59,0xabaeac)
  cap(shop,strip(q,.5,1),h-.59,.15,0x80898b)
  const [end]=edgeFrame(shop,p,1),[side]=edgeFrame(shop,p,2)
  end.block('plain',0,-.11,.1,2.78,.24,2.84,iron,B)
  end.block('plain',0,-.25,.11,.08,.08,2.82,trim,B)
  light(end,0,3.18,2.74,.57,glass,trim,4)
  light(side,1.56,1.24,1.72,1.47,glass,trim)
}

// 12: OSM 521048338. Across 113 116 117 113 115 / 150 153 125 109 108.
// No summer ridge; low uninterrupted deck with a shallow south apron.
function lowDeck(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.09,h-.32,0xbab6aa,B)
  shop.horizontal('plain',p,h-.23,0x6d7779,R)
  cap(shop,strip(p,0,.37),h-.23,.23,0x848e8e)
  const [front,w]=edgeFrame(shop,p,0)
  front.block('plain',0,-.12,2.59,w,.37,.27,trim,B)
  for(const x of [-7.37,-2.46,2.46,7.37]){
    front.block('plain',x,-.04,.11,4.46,.15,2.41,0x687479,B)
    for(let k=1;k<=7;k++)front.block('plain',x,-.13,.11+k*.3,4.43,.05,.045,0x96a0a0,B)
  }
  const [back]=edgeFrame(shop,p,2)
  for(const x of [-6.4,0,6.4])light(back,x,1.74,5.36,.66,glass,iron,6)
}

// 17: across 150 163 175 178 177 / 102 123 146 151 160.
// Model the persistent east fall as one plane, retaining all four corners.
function eastFall(shop,row){
  const p=row[8],h=row[6],e=h-.72
  shop.wall('plain',p,.1,e-.1,0xc3b9a7,B)
  const [a,b,c,d]=turn(p),A=[...a,e],D=[...d,e],C=[...c,e],U=[...d,h],V=[...c,h]
  shop.quad('plain',[A,[...b,e],V,U],0xaea8a0,R)
  shop.quad('plain',[C,D,U,V],0xaba494,B)
  shop.face('plain',[D,A,U],trim,B)
  shop.face('plain',[[...b,e],C,V],trim,B)
  const [east,w]=edgeFrame(shop,p,1)
  east.block('plain',0,-.12,e-.16,w,.27,.16,iron,R)
  east.block('plain',-2.98,-.08,.1,1.25,.21,2.43,0x695746,B)
  light(east,1.17,1.03,4.6,1.69,glass,trim,5)
}

// 19: nearly uniform across 187 187 187 185 185 / 85 86 82 80 81.
// Keep this oblique cap unbroken despite the strong seasonal level change.
function oblique(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,.54,0x77746a,B)
  shop.wall('plain',p,.64,h-.94,0xc6bcac,B)
  cap(shop,p,h-.3,.3,0xbdb4ad)
  const [end]=edgeFrame(shop,p,3),[side]=edgeFrame(shop,p,0)
  end.block('plain',-.77,-.06,.1,1.53,.18,2.54,0x655953,B)
  light(end,1.03,1.46,1.18,1.18,glass,trim)
  for(const z of [2.41,2.96,3.51])side.block('plain',0,-.09,z,6.71,.24,.32,glass,B)
  for(const x of [-3.35,0,3.35])side.block('plain',x,-.21,2.34,.12,.12,1.56,trim,B)
}

// 29: along 134 154 154 139 134 126 / 92 99 88 92 79 76.
// Raised east-middle strip, rear channel at summer cross minimum (111).
function channel(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.65,0xa9a398,B)
  shop.horizontal('plain',p,h-.55,0x818889,R)
  cap(shop,strip(p,.78,1),h-.55,.26,0x999d98)
  cap(shop,strip(turn(strip(p,0,.55)),.5,.84),h-.55,.55,0x9fa29c)
  cap(shop,strip(p,.55,.61),h-.55,.15,trim)
  const [g]=edgeFrame(shop,p,0),[west]=edgeFrame(shop,p,1)
  g.block('plain',-2.53,-.09,.1,4.58,.24,3.34,iron,B)
  for(const x of [-3.68,-1.38])light(g,x,2.03,1.86,1,glass,trim)
  g.block('plain',-2.53,-.52,3.52,5.06,1.14,.21,trim,B)
  for(const x of [1.34,4.92])light(g,x,1.24,2.52,1.95,glass,trim,3)
  light(west,0,2.47,6.28,.95,glass,iron,7)
}

// 30: along 131 139 150 154 129 192 / 102 101 96 93 86 105.
// East tip rises out of a darker joint; cross contrast reverses in winter.
function endBay(shop,row){
  const p=row[8],h=row[6],q=turn(turn(p))
  shop.wall('plain',p,.1,h-.6,0xbab1a5,B)
  shop.horizontal('plain',p,h-.5,0x757979,R)
  cap(shop,strip(q,0,.16),h-.5,.5,0xb8b7af)
  cap(shop,strip(q,.21,1),h-.5,.24,0x96918e)
  const [south]=edgeFrame(shop,p,3),[east]=edgeFrame(shop,p,2)
  south.block('plain',-4.29,-.07,.1,1.22,.21,2.67,iron,B)
  for(const x of [-3.26,.84,4.94])south.block('plain',x,-.16,.1,.25,.42,3.87,trim,B)
  for(const x of [-1.21,2.89])light(south,x,.89,3.41,2.16,glass,iron,4)
  light(east,0,2.89,3.88,.84,glass,trim,3)
}

const drawings=new Map([[3,spine],[10,westHead],[11,splitHut],[12,lowDeck],
  [17,eastFall],[19,oblique],[29,channel],[30,endBay]])
export const ids=Object.freeze([...drawings.keys()])
export function replace(shop,row){
  const draw=drawings.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
