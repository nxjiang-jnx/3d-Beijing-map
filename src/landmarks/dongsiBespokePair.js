// 1_3_-2 · gardens7/1_-1 · only indices 323 and 324 (not faces[] offsets).
// In dongsiCourtsBatch.js import {drawDongsiPair} from './dongsiBespokePair.js'
// and replace the loop with: for(const row of faces) if(!drawDongsiPair(shop,row)) house(shop,row)
// Keep the existing bounds, modeled, views and single finish(). No second layer.
// OSM rings © OpenStreetMap contributors. Both register heights are 3.10 m.
// Local u runs east to west, v north to south. Even the eaves stay inside the ring.
function frame(shop,raw){
  const point=(u,v,h)=>{
    const axis=i=>((1-v)*((1-u)*raw[i]+u*raw[i+2])+v*((1-u)*raw[i+6]+u*raw[i+4]))/10
    return [axis(0),-axis(1),h]
  }
  const surface=(color,vertices,kind='building')=>{
    const p=vertices.map(q=>point(...q))
    if(p.length===3)shop.face('plain',p,color,kind)
    else shop.quad('plain',p,color,kind)
  }
  function strip(a,b,z,h,color){
    surface(color,[[...a,z],[...b,z],[...b,h],[...a,h]])
  }
  // Extrude a measured transverse section. Close each rake down to the
  // soffit separately so concave courses don't require a triangle fan.
  function section(nodes,base,endColor){
    for(let i=1;i<nodes.length;i++){
      const [v,z]=nodes[i-1], [w,h,color]=nodes[i]
      surface(color,[[0,v,z],[1,v,z],[1,w,h],[0,w,h]],'roof')
      if(v===w)continue
      for(const u of [0,1]){
        const end=[[u,v,base],[u,w,base],[u,w,h],[u,v,z]]
        if(h===base)end.splice(2,1)
        if(z===base)end.pop()
        if(u===0)end.reverse()
        surface(endColor,end)
      }
    }
  }
  return {surface,strip,section}
}

// 636389213. Fitted ridge near (1621.41,630.59)–(1602.81,629.89).
// ortho/{,winter/}1_1_-1: strongest median falls E/M/W at v=.60/.50/.50
// and .60/.60/.50. Retain the fitted offset, not a centered saddle.
// Broken tile slopes, raised roll, north entry recess and joinery are estimates.
function westRange({section,strip,surface}){
  section([[0,2.32],[.037,2.36,0x95938a],[.27,2.58,0x908e86],
    [.533,2.98,0x96948a],[.54,3.075,0x646059],[.547,3.10,0xaaa699],
    [.555,3.075,0x898579],[.562,2.98,0x514e49],[.81,2.52,0x716f69],
    [.96,2.36,0x686763],[1,2.32,0x777572]],2.23,0x807b71)
  // South party wall is continuous. North wall folds into a deep door reveal.
  const path=[[0,.046],[.322,.046],[.322,.139],[.44,.139],[.44,.046],[1,.046],[1,1],[0,1],[0,.046]]
  for(let i=1;i<path.length;i++){
    if(i===3)continue
    strip(path[i-1],path[i],0,.31,0x625f59)
    strip(path[i-1],path[i],.31,2.23,0x928e84)
  }
  strip([.322,.139],[.44,.139],0,2.23,0x473a31)
  strip([.378,.135],[.384,.135],.08,2.05,0x876850)
  strip([0,0],[1,0],2.23,2.32,0x504940)
  strip([1,1],[0,1],2.23,2.32,0x514b43)
  surface(0x64594c,[[0,.14,2.23],[1,.14,2.23],[1,0,2.23],[0,0,2.23]])
  surface(0xa39a89,[[.322,.046,.08],[.44,.046,.08],[.44,.139,.08],[.322,.139,.08]])
  for(const [a,b] of [[.067,.235],[.514,.682],[.75,.92]]){
    strip([a,.043],[b,.043],.77,1.99,0x3d4646)
    strip([a,.039],[b,.039],1.7,1.76,0x79614c)
    for(let j=1;j<4;j++){
      const x=a+(b-a)*j/4
      strip([x-.002,.038],[x+.002,.038],.77,1.99,0x806650)
    }
  }
}

// 636389216. Red roof; opposite contrast to 323 (+24/+78). Winter
// E/M/W transitions .35/.50/.50, summer .70/.70/.70. Not a measured
// ridge: assume shallow pitched sheets and a brighter south apron after .70.
// Standing seams, south loading recess and high south lights are interpretive.
function eastHall({section,strip,surface}){
  section([[0,2.49],[.505,3.04,0x976961],[.518,3.10,0xb8897d],
    [.532,3.04,0x965e54],[.70,2.82,0xab796c],[1,2.49,0xc49784]],2.36,0x9a8174)
  // Folded ribs follow the two planes and stop before the ridge flashing.
  for(let j=1;j<18;j++){
    const u=j/18
    for(const [v,z,w,h] of [[0,2.49,.505,3.04],[.532,3.04,.70,2.82],[.70,2.82,1,2.49]]){
      surface(0x795047,[[u-.001,v,z],[u,v,z+.032],[u,w,h+.032],[u-.001,w,h]],'roof')
      surface(0xc28c7d,[[u,v,z+.032],[u+.001,v,z],[u+.001,w,h],[u,w,h+.032]],'roof')
    }
  }
  const path=[[0,0],[1,0],[1,.977],[.8,.977],[.8,.891],[.59,.891],[.59,.977],[0,.977],[0,0]]
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i]
    if(i===5){
      strip(a,b,0,2.36,0x555858)
      for(let k=1;k<13;k++)strip(a,b,k*.17,k*.17+.025,0x393e40)
    }else{
      strip(a,b,0,.48,0x776f66)
      strip(a,b,.48,2.36,0xb7aa99)
    }
  }
  strip([0,0],[1,0],2.36,2.49,0x714d43)
  strip([1,1],[0,1],2.36,2.49,0x895947)
  surface(0x806c5b,[[0,1,2.36],[1,1,2.36],[1,.89,2.36],[0,.89,2.36]])
  surface(0x8a8176,[[.59,.891,.03],[.8,.891,.03],[.8,.977,.03],[.59,.977,.03]])
  // High glazing along the inset south frontage.
  for(const [a,b] of [[.06,.19],[.215,.345],[.37,.5]]){
    strip([b,.98],[a,.98],1.22,2.09,0x485559)
    strip([b,.984],[a,.984],1.19,1.25,0xd4c6b5)
  }
}

export function drawDongsiPair(shop,[index,way,,,,,,,raw]){
  if(index===323&&way===636389213)westRange(frame(shop,raw))
  else if(index===324&&way===636389216)eastHall(frame(shop,raw))
  else return false
  return true
}
