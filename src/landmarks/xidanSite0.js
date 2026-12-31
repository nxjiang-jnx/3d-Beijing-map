import {edgeFrame,light} from './westChanganRow.js'

// gardens7/-3_0, bankSurvey (© OpenStreetMap contributors, ODbL).
// June / December ortho 1_-3_0: compare in raw dm at (6144+x/5,z/5),
// before reflection. Keep surveyed corners even where roof images shift.
// Relief, colours, storeys and openings are inferred, not measured heights.
const B='building',R='roof',pane=0x465d68,stone=0xd4cfc1,metal=0x677476
const mix=([x,y],[u,v],t)=>[x+(u-x)*t,y+(v-y)*t]
function slab(shop,p,z,d,c){
  shop.wall('plain',p,z,d,c,R)
  shop.horizontal('plain',p,z+d,c,R)
}

// 0: bright northern half in June; winter shadow flattens the contrast.
// Interpret as a modest step parallel to the 21 m frontage.
function northStep(shop,row){
  const p=row[8],h=row[6],[a,b,c,d]=p
  shop.wall('plain',p,.1,h-.86,0xb1aa99,B)
  shop.horizontal('plain',p,h-.76,0x757d7a,R)
  slab(shop,[a,mix(a,b,.54),mix(d,c,.54),d],h-.76,.76,0xcdcbbf)
  const [front]=edgeFrame(shop,p,1),[rear]=edgeFrame(shop,p,3)
  for(let i=0;i<8;i++){
    const z=1.02+i*3.18
    for(const x of [-8,-4,4,8])light(front,x,z,2.86,1.72,pane,stone,3)
    if(i)light(front,0,z,1.65,1.72,metal,stone)
    for(const x of [-6.9,0,6.9])rear.block('plain',x,-.1,z+.19,5.3,.25,1.42,pane,B)
  }
  front.block('plain',0,-.08,.12,2.57,.23,2.56,metal,B)
  front.block('plain',0,-.54,2.75,3.42,1.19,.17,stone,B)
  for(const i of [0,2]){
    const [end]=edgeFrame(shop,p,i)
    end.block('plain',0,-.09,.13,2.4,.26,h-1,0x918e82,B)
    for(let k=0;k<15;k++)end.block('plain',0,-.25,1.48+k*1.59,1.71,.12,.83,pane,B)
  }
}

// 9: southern edge darker in both seasons. Infer a single shallow fall.
function longEave(shop,row){
  const p=row[8],h=row[6],e=h-.62,[a,b,c,d]=p
  shop.wall('plain',p,.09,e-.09,0xc1b49e,B)
  shop.quad('plain',[[...a,e],[...b,e],[...c,h],[...d,h]],0xd7d5c9,R)
  shop.quad('plain',[[...c,e],[...d,e],[...d,h],[...c,h]],stone,B)
  shop.face('plain',[[...b,e],[...c,e],[...c,h]],stone,B)
  shop.face('plain',[[...d,e],[...a,e],[...d,h]],stone,B)
  const [g,w]=edgeFrame(shop,p,0)
  g.block('plain',0,-.14,e-.17,w,.32,.17,metal,R)
  for(const x of [-12,-7.2,-2.4,2.4,7.2,12]){
    g.block('plain',x,-.06,.1,4.19,.17,3.13,0x788380,B)
    light(g,x,3.47,4.21,.86,pane,stone,5)
  }
}

// 13: pale northeast field, west margin dark in both views. Shadow or
// occlusion uncertain: infer a lower perimeter, not a cut in the T plan.
function paleCourt(shop,row){
  const p=row[8],h=row[6],[south]=edgeFrame(shop,p,2),[neck]=edgeFrame(shop,p,6)
  shop.wall('plain',p,.1,h-1.15,0xc5bdae,B)
  shop.horizontal('plain',p,h-1.05,0x939591,R)
  south.block('plain',2.16,11.23,h-1.05,15.81,15.57,.64,0xd5d4c9,R)
  slab(shop,[p[5],p[6],p[7],p[0]],h-1.05,1.05,stone)
  for(let k=0;k<8;k++){
    const z=1.19+3.32*k
    for(const x of [-7.94,-4.78,4.78,7.94])light(south,x,z,2.31,1.81,pane,stone)
    south.block('plain',0,-.26,z-.31,6.15,.68,.25,stone,B)
    light(south,0,z,5.67,1.96,pane,metal,5)
    if(k)light(neck,0,z+.25,3.9,1.34,metal,stone,3)
  }
  neck.block('plain',0,-.09,.1,3.61,.22,2.78,pane,B)
  for(const i of [1,3]){
    const [side]=edgeFrame(shop,p,i)
    for(const x of [-6,0,6])for(let k=0;k<8;k++)light(side,x,1.32+3.32*k,2.62,1.57,pane,stone)
  }
}

// 14: both images have a transverse bright bar just beyond mid-length.
// The dark northern end is ambiguous in both; deck depth inferred.
function crossBar(shop,row){
  const p=row[8],h=row[6],[a,b,c,d]=p
  shop.wall('plain',p,.1,h-.92,0xa99e8f,B)
  shop.horizontal('plain',p,h-.82,0x787e7b,R)
  slab(shop,[mix(a,d,.54),mix(b,c,.54),mix(b,c,.69),mix(a,d,.69)],h-.82,.82,0xbcbdb5)
  for(const i of [1,3]){
    const [side]=edgeFrame(shop,p,i),s=i===1?1:-1
    side.block('plain',s*2.65,-.09,.1,3.28,.24,h-1,0x89867c,B)
    for(let k=0;k<8;k++){
      const z=1.07+3.22*k
      for(const x of [-9.23,-5.47,-1.71,6.14,9.61])light(side,x*s,z,2.18,1.66,pane,stone)
      side.block('plain',s*2.65,-.23,z+.39,2.5,.11,.91,pane,B)
    }
  }
  const [entry]=edgeFrame(shop,p,0)
  entry.block('plain',0,-.12,.1,2.41,.31,2.7,metal,B)
  entry.block('plain',0,-.58,2.85,4.2,1.26,.24,stone,B)
  for(let k=1;k<8;k++)light(entry,0,1.21+3.22*k,1.66,1.81,pane,stone)
}

// 15: muted central field, unlike 13; south darkens mainly in winter.
// Infer a continuous roof with a low rear return on the offset projection.
function offsetReturn(shop,row){
  const p=row[8],h=row[6],[back]=edgeFrame(shop,p,6),[front]=edgeFrame(shop,p,2)
  shop.wall('plain',p,.1,h-.79,0xb8afa1,B)
  slab(shop,p,h-.69,.28,0x8b908c)
  back.block('plain',0,4.69,h-.41,7.89,8.61,.41,0xa4a59e,R)
  for(const x of [-6.75,6.75])front.block('plain',x,-.19,.12,4.46,.45,h-.91,0xd0c5b3,B)
  for(let k=0;k<8;k++){
    const z=1.04+3.36*k
    for(const x of [-6.75,6.75])front.block('plain',x,-.44,z,3.78,.16,1.92,pane,B)
    for(const x of [-2,2])light(front,x,z,2.74,1.74,pane,stone,3)
    front.block('plain',0,-.21,z+2.03,8.71,.51,.17,stone,B)
    if(k)for(const x of [-2.17,2.17])light(back,x,z,2.24,1.5,pane,metal)
  }
  back.block('plain',-.71,-.08,.1,3.1,.24,2.81,metal,B)
  for(const i of [1,3]){
    const [side]=edgeFrame(shop,p,i)
    for(let k=0;k<8;k++)for(const x of [-7.88,-4.63,4.63,7.88])light(side,x,1.34+k*3.36,1.94,1.4,pane,stone)
  }
}

// 16: isolated bright rectangle northeast of centre persists in winter.
// Infer raised housing; exclude the summer-only bright southwest fringe.
function squareLantern(shop,row){
  const p=row[8],h=row[6],[north]=edgeFrame(shop,p,0)
  shop.wall('plain',p,.1,h-1.64,0xb6afa2,B)
  shop.horizontal('plain',p,h-1.54,0x838984,R)
  north.block('plain',-3.9,7.62,h-1.54,6.61,7.23,1.33,0xb2ada0,R)
  north.block('plain',-3.9,7.62,h-.21,6.94,7.56,.21,0xdad8ca,R)
  for(const i of [0,1,2,3]){
    const [g,w]=edgeFrame(shop,p,i)
    g.block('plain',0,.19,h-1.54,w,.38,.39,stone,R)
    for(let k=0;k<8;k++){
      const z=1.15+3.21*k
      for(const x of [-6.96,6.96])light(g,x,z,4.69,1.69,pane,stone,4)
      if(i===2&&!k)continue
      light(g,0,z,5.82,1.45,metal,stone,5)
    }
  }
  const [door]=edgeFrame(shop,p,2)
  door.block('plain',0,-.12,.1,4.71,.29,2.68,pane,B)
  door.block('plain',0,-.77,2.81,6.12,1.69,.24,stone,B)
}

// 21: persistent light line inside west margin and along south. Infer
// L-shaped coping; the shadowed neck is retained at full plan width.
function courtElbow(shop,row){
  const p=row[8],h=row[6],[g,w]=edgeFrame(shop,p,4),[neck]=edgeFrame(shop,p,0)
  shop.wall('plain',p,.1,h-.98,0xc2b8a7,B)
  shop.horizontal('plain',p,h-.88,0x91968f,R)
  g.block('plain',0,1.29,h-.88,w-.36,2.41,.88,0xd2cec2,R)
  g.block('plain',-7.19,12.61,h-.88,2.28,20.19,.69,0xc7c7bf,R)
  neck.block('plain',0,-.08,.1,4.04,.21,2.96,metal,B)
  for(let k=0;k<7;k++){
    const z=1.17+3.38*k
    for(const x of [-9.76,-6.46,-3.16,3.16,6.46,9.76])light(g,x,z,2.4,1.86,pane,stone,3)
    g.block('plain',0,-.11,z+.31,2.03,.31,1.38,metal,B)
    if(k)light(neck,0,z,5.59,1.94,pane,stone,4)
    for(const i of [3,5]){
      const [side]=edgeFrame(shop,p,i)
      for(const x of [-8.06,-2.67,2.67,8.06])light(side,x,z+.16,3.76,1.66,pane,stone,3)
      side.block('plain',0,-.17,z-.39,21.95,.43,.22,stone,B)
    }
  }
}

// 22: mottled diagonal run, both seasons obscure individual roof joints.
// Infer two shallow longitudinal margins, no separate equipment claims.
function diagonalHall(shop,row){
  const p=row[8],h=row[6],[a,b,c,d]=p
  shop.wall('plain',p,.1,3.83,0x89887d,B)
  shop.wall('plain',p,3.93,h-4.58,0xbdb6a8,B)
  shop.horizontal('plain',p,h-.65,0x868882,R)
  slab(shop,[mix(a,b,.86),b,c,mix(d,c,.86)],h-.65,.65,0xa6a9a3)
  slab(shop,[a,mix(a,b,.09),mix(d,c,.09),d],h-.65,.47,0xb3b3aa)
  for(const i of [1,3]){
    const [g,w]=edgeFrame(shop,p,i)
    for(const z of [4.87,8.48,12.09]){
      g.block('plain',0,-.09,z-.31,w,.25,.18,stone,B)
      for(let j=-4;j<=4;j++)light(g,4.96*j,z,4.08,1.94,pane,metal,4)
    }
    for(let j=-4;j<=4;j++)g.block('plain',4.96*j,-.12,.12,4.35,.31,3.13,pane,B)
  }
  const [entry]=edgeFrame(shop,p,0),[rear]=edgeFrame(shop,p,2)
  entry.block('plain',0,-.17,.1,8.6,.39,3.38,pane,B)
  entry.block('plain',0,-.89,3.57,10.08,1.94,.32,stone,B)
  for(const z of [4.64,8.25,11.86]){
    light(entry,0,z,12.32,2.31,pane,stone,8)
    for(const x of [-6,6])light(rear,x,z+.4,4.41,1.57,metal,stone,3)
  }
}

const drawings=new Map([[0,northStep],[9,longEave],[13,paleCourt],[14,crossBar],
  [15,offsetReturn],[16,squareLantern],[21,courtElbow],[22,diagonalHall]])
export const ids=Object.freeze([...drawings.keys()])
export function replace(shop,row){
  const draw=drawings.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
