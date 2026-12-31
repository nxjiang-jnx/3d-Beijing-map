import {edgeFrame,light} from './westChanganRow.js'

// gardens7/-3_0 bankSurvey · © OpenStreetMap contributors (ODbL).
// ortho/{,winter/}1_-3_0.webp: ((x/10+3072)*2,z/10*2), 24² samples/ring.
// U: vertex 0→1, V: 0→3. Sixth medians of mean RGB, summer / winter.
// Relief and all facade openings inferred, pending field review. Keep estimated
// 4.6/4.2 m envelope even where foliage obscures the roof.
const B='building',R='roof',pane=0x485a60,sill=0xcac5b6,metal=0x606c6f
function patch([a,b,c,d],u0,u1,v0=0,v1=1){
  const at=(u,v)=>a.map((x,i)=>(x*(1-u)+b[i]*u)*(1-v)+(d[i]*(1-u)+c[i]*u)*v)
  return [at(u0,v0),at(u1,v0),at(u1,v1),at(u0,v1)]
}
function solid(shop,p,z,top,wall,roof=wall,kind=R){
  shop.wall('plain',p,z,top-z,wall,kind)
  shop.horizontal('plain',p,top,roof,R)
}

// 166 V 125 139 145 160 140 83 / 118 133 140 134 132 100. Narrow dark gutter.
function skewHut(shop,row){
  const p=row[8],h=row[6]
  solid(shop,p,.1,h-.21,0xaba397,metal,B)
  solid(shop,patch(p,0,1,0,.83),h-.21,h,0x918e8b)
  const [g]=edgeFrame(shop,p,0),[end]=edgeFrame(shop,p,3)
  g.block('plain',-1.77,-.07,.11,1.23,.18,2.36,0x66584b,B)
  light(g,.94,1.28,2.41,1.38,pane,sill,3)
  end.block('plain',0,-.09,3.06,3.67,.23,.16,sill,B)
}

// 169 V 82 137 137 149 151 153 / 107 111 162 170 169 169. Warm broad upper deck.
function ochreBay(shop,row){
  const p=row[8],h=row[6]
  solid(shop,p,.1,h-.42,0xc0ac91,0x8c7766,B)
  solid(shop,patch(p,0,1,.26,1),h-.42,h,0xab8866,0xb59673)
  const [g,w]=edgeFrame(shop,p,3)
  for(const x of [-2.28,2.28]) light(g,x,1,2.08,1.75,pane,0x88725c)
  g.block('plain',0,-.08,.11,1.59,.2,2.64,0x705646,B)
  g.block('plain',0,-.32,2.91,w,.76,.19,0xb38d69,B)
}

// 177 U 175 175 169 191 144 144 / 124 132 123 111 93 75.
// V contrast reverses: retain one continuous lower side aisle, no end towers.
function sideHall(shop,row){
  const p=row[8],h=row[6]
  solid(shop,patch(p,0,.66),.1,h,0xb6afa3,0xa7a6a0,B)
  solid(shop,patch(p,.66,1),.1,h-.53,0x998f81,0x808782,B)
  const [g]=edgeFrame(shop,p,3),[side]=edgeFrame(shop,p,1)
  for(const x of [-5.4,-2.7,0,2.7,5.4]){
    light(g,x,1.04,1.92,1.89,pane,sill)
    light(side,x,2.33,1.39,.71,metal,sill)
  }
  const [end]=edgeFrame(shop,p,0)
  end.block('plain',0,-.1,.12,2.45,.25,2.9,0x695e51,B)
  end.block('plain',0,-.42,3.07,3.04,.94,.16,metal,B)
}

// 190 V 192 164 99 99 92 89 / 137 114 73 69 67 71. Bright parallel strip.
function longApron(shop,row){
  const p=row[8],h=row[6]
  solid(shop,p,.1,h-.32,0x9c968a,0x626a65,B)
  solid(shop,patch(p,0,1,0,.31),h-.32,h,0xb9b9af)
  const [g,w]=edgeFrame(shop,p,0)
  for(const x of [-6.74,-3.37,0,3.37,6.74])g.block('plain',x,-.1,.1,.29,.27,3.92,sill,B)
  for(const x of [-5.05,-1.68,1.68])light(g,x,1.36,2.56,1.42,pane,metal,3)
  g.block('plain',5.05,-.08,.1,2.59,.2,2.88,0x64645c,B)
  g.block('plain',0,-.15,3.56,w,.39,.21,sill,B)
}

// 191 V 102 116 176 105 88 99 / 92 99 128 116 109 109. Low central seam.
function seamRoom(shop,row){
  const p=row[8],h=row[6]
  solid(shop,p,.1,h-.15,0xafa89b,0x697477,B)
  solid(shop,patch(p,0,1,.36,.51),h-.15,h,0xa9afa8)
  const [g]=edgeFrame(shop,p,1)
  g.block('plain',0,-.09,.1,2.12,.21,2.35,0x555952,B)
  for(const x of [-1.21,1.21])g.block('plain',x,-.16,.1,.21,.37,2.54,sill,B)
  light(g,0,2.71,2.62,.58,pane,sill,4)
}

// 193 V 141 138 121 110 130 125 / 125 107 72 83 114 108. Shallow valley.
function twinDeck(shop,row){
  const p=row[8],h=row[6]
  solid(shop,p,.1,h-.27,0xbcb4a5,0x576561,B)
  solid(shop,patch(p,0,1,0,.34),h-.27,h,0x929992)
  solid(shop,patch(p,0,1,.65,1),h-.27,h-.07,0x828a85)
  for(const i of [1,3]){
    const [g]=edgeFrame(shop,p,i)
    for(const x of [-3.05,3.05])light(g,x,1.13,2.53,1.67,pane,sill,3)
    g.block('plain',0,-.07,.12,1.78,.18,i===1?2.65:3.5,i===1?metal:0xa09688,B)
  }
  const [front]=edgeFrame(shop,p,1)
  front.block('plain',0,-.48,2.86,2.72,1.06,.17,sill,B)
}

// 195 V 163 159 155 159 141 120 / 128 91 86 88 83 90. Winter shadow:
// only the brighter short head is carried through; far end uncertain.
function obliqueRun(shop,row){
  const p=row[8],h=row[6]
  solid(shop,p,.1,h-.24,0xb2a59b,0x948d8c,B)
  solid(shop,patch(p,0,1,0,.17),h-.24,h,0xb1aba4)
  const [end]=edgeFrame(shop,p,0),[g]=edgeFrame(shop,p,1)
  end.block('plain',0,-.07,.1,2.71,.18,3.03,0x686862,B)
  end.block('plain',0,-.26,3.21,3.44,.64,.17,sill,B)
  for(const x of [-5.1,0,5.1])light(g,x,1.85,3.82,1.08,pane,metal,5)
  for(const x of [-2.55,2.55])g.block('plain',x,-.08,.1,.25,.22,4,sill,B)
}

// 199 U 121 127 131 94 64 61 / 124 123 133 122 82 67;
// V starts 148 129 / 154 144. Crosswise step with a short light return.
function elbow(shop,row){
  const p=row[8],h=row[6]
  solid(shop,p,.1,h-.39,0x999a92,0x515b5b,B)
  solid(shop,patch(p,0,.59,.27,1),h-.39,h-.13,0x7d8687)
  solid(shop,patch(p,0,.59,0,.27),h-.39,h,0xa6a9a3)
  const [g]=edgeFrame(shop,p,3),[end]=edgeFrame(shop,p,0)
  light(g,-1.82,1.04,4.56,1.82,pane,sill,5)
  g.block('plain',2.5,-.08,.1,1.72,.2,2.69,metal,B)
  g.block('plain',2.5,-.36,2.87,2.42,.85,.18,sill,B)
  light(end,0,2.29,3.76,.85,metal,sill,3)
}

// 203 U 66 65 81 100 110 138 / 73 81 118 140 157 148. Canopy likely;
// opposite V gradients, limit relief to the consistently bright end.
function endLip(shop,row){
  const p=row[8],h=row[6]
  solid(shop,p,.1,h-.16,0xa6a194,0x707d71,B)
  solid(shop,patch(p,.81,1),h-.16,h,0x999e91)
  const [g]=edgeFrame(shop,p,1),[side]=edgeFrame(shop,p,0)
  light(g,-1.35,1.27,1.83,1.41,pane,sill)
  g.block('plain',1.29,-.09,.12,1.46,.21,2.48,0x655f56,B)
  for(const x of [-1.49,1.49])light(side,x,2.09,2.12,.84,pane,metal,3)
}

// 206 U 129 62 93 102 162 143 / 86 69 71 69 75 79. Obscured;
// no stable internal break. Narrow 8.1 × 4.3 m shed with a thin fascia.
function narrowShed(shop,row){
  const p=row[8],h=row[6]
  solid(shop,p,.1,h-.19,0x918d80,0x737a72,B)
  solid(shop,p,h-.19,h,metal,0x70786d)
  const [g]=edgeFrame(shop,p,3),[end]=edgeFrame(shop,p,1)
  light(g,0,1.45,1.96,1.24,pane,sill)
  end.block('plain',0,-.08,.1,1.34,.19,2.27,0x584f46,B)
  end.block('plain',0,-.25,2.44,1.92,.58,.13,metal,B)
  // Long wall high slit, separate from the short-end openings.
  const [side]=edgeFrame(shop,p,0)
  light(side,1.84,2.39,2.48,.61,pane,metal,3)
}

// 208 V 86 90 91 84 93 135 / 84 91 87 87 111 156. Foliage over
// the main span; last sixth alone supports a continuous raised margin.
function rearBand(shop,row){
  const p=row[8],h=row[6]
  solid(shop,p,.1,h-.26,0x9f998e,0x606e63,B)
  solid(shop,patch(p,0,1,.82,1),h-.26,h,0x9fa69a)
  const [g,w]=edgeFrame(shop,p,2),[end]=edgeFrame(shop,p,3)
  for(const x of [-6.51,-3.59,3.59,6.51])light(g,x,1.02,2.26,1.52,pane,sill,3)
  for(const x of [-.81,.81])g.block('plain',x,-.09,.12,1.56,.22,2.66,0x595f5c,B)
  g.block('plain',0,-.48,2.87,4.04,1.1,.16,metal,B)
  g.block('plain',0,-.09,3.49,w,.23,.14,sill,B)
  light(end,0,2.11,4.65,.93,pane,metal,5)
}

const drawings=new Map([[166,skewHut],[169,ochreBay],[177,sideHall],[190,longApron],
  [191,seamRoom],[193,twinDeck],[195,obliqueRun],[199,elbow],[203,endLip],
  [206,narrowShed],[208,rearBand]])
export const ids=Object.freeze([...drawings.keys()])
export function replace(shop,row){
  const draw=drawings.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
