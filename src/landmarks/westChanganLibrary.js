import {frame} from './palaceCining.js'
import {hip,courtWall} from './westCoreRooms.js'
import {streetRow,light,edgeFrame,vent} from './westChanganRow.js'
import {churchSurvey,librarySurvey} from './westChanganLibrarySurvey.js'

// Xishiku and Xisi South Street. Survey years differ, especially for
// the courtyards behind the shopfronts and the corner of the old cinema.
const B='building',R='roof',Q=Math.PI/2
const trim=0xb2aa9c,glass=0x444f56,stone=0xa29c93
function brickWall(g,w,h){
  g.quad('path',[[-w/2,-.034,.347],[w/2,-.034,.347],[w/2,-.034,h],[-w/2,-.034,h]],0xd1967e,B,w/.272,h/.094)
}
// 09002200122301011115536351C. The red corner facing the junction
// corresponds to 385. The separate L-shaped footprint 567 is south.
function readingRoom(shop,row){
  const [id,,,,,,,,p]=row,corner=id===385,h=corner?12.857:10.693
  const focus=corner?[1,2,3,4]:[3,4]
  streetRow(shop,row,{height:h,levels:3,wall:0x9d6250,roof:0x999488,skip:focus})
  for(const i of focus){
    const [g,w]=edgeFrame(shop,p,i)
    const count=Math.max(1,Math.round(w/4.15)),pitch=w/count
    brickWall(g,w,h)
    g.block('plain',0,-.083,.138,w,.264,.694,0x878076,B)
    for(let j=0;j<count;j++){
      const a=(j+.5-count/2)*pitch
      g.block('plain',a-pitch*.5,-.211,.447,.499,.718,h-.527,0xa99f93,B)
      light(g,a,.688,pitch*.766,2.549,0x463f36,0x5c5248,2)
      light(g,a,h*.39,pitch*(i===1?.851:.537),1.996,0x3b3c40,0x49413b,3)
      light(g,a,h*.693,pitch*.445,1.824,glass,0x463c35,2)
      if(corner&&j%3===1){
        g.block('plain',a+.826,-.49,.39*h-.531,.852,.611,.591,0xbdbdb9,B)
        for(let k=0;k<4;k++)g.block('plain',a+.825,-.779,.39*h-.425+k*.112,.687,.111,.043,0x777873,B)
      }
    }
    for(const z of [3.661,h*.594,h-.758,h-.209])g.block('plain',0,-.188,z,w+.296,.662,.214,stone,B)
    for(let j=0;j<Math.floor(w/.307);j++)g.block('plain',-w*.5+j*.307+.144,-.236,h-.593,.122,.454,.389,0x914f3e,B)
  }
  if(corner)vent(frame(shop,-1951.885,1013.655,.012),0,0,h,10.186)
}
function ward(shop,row){
  const [id,,,,,,,,p]=row
  const high=id===1266,h=high?22.057:13.319
  const side=high?13:2
  streetRow(shop,row,{height:h,levels:high?6:3,wall:0xb7a9a6,roof:0xc8c4b9,skip:high?[side,8]:[side]})
  const [g,w]=edgeFrame(shop,p,side)
  g.block('plain',0,.048,.104,w,.373,h-.154,0xb9afa9,B)
  const qty=Math.floor(w/3.955)
  for(let j=0;j<qty;j++){
    const x=(j+.5-qty/2)*w/qty
    if(high){
      g.block('plain',x,-.137,.445,1.982,.25,h-.715,0xc9bdb2,B)
      for(let r=0;r<6;r++)light(g,x,2.021+3.238*r,1.387,r===1?.859:1.562,glass,trim,2)
    }else light(g,x,10.97,2.272,.685,glass,stone,2)
  }
  if(!high)return
  for(const z of [4.427,7.673,10.92,14.172,17.46])g.block('plain',0,-.242,z,w,.207,.287,0xc8b9ae,B)
  for(const x of [-1606.455,-1584.573,-1563.625])vent(shop,x,1660.933,h,14.326)
  vent(shop,-1551.728,1711.814,h,12.761)
  courtWall(shop,-1627.623,1680.311,74.491,1.561,null,2.881)
}
function inn(shop,row){
  const [id,x,n,w,d,t]=row
  const f=frame(shop,x,n,t)
  f.block('plain',0,0,.143,w,d,11.742,0x4b494d,B)
  f.block('plain',0,0,11.885,w+.583,d+.428,.311,trim,R)
  const g=frame(f,w/2,0,Q)
  g.block('plain',0,-.132,.067,d,.405,1.674,0xc8c0b5,B)
  for(let j=-3;j<=3;j++){
    const a=j*3.22
    g.block('plain',a,-.191,1.741,2.275,.456,9.542,0xc2c2c0,B)
    for(const z of [.448,2.166,5.34,8.548])light(frame(g,0,-.393,0),a,z,2.057,z<1?.781:1.68,glass,trim,2)
  }
  for(const k of [-1,1]){
    const side=frame(f,0,k*d/2,k<0?0:Math.PI)
    for(let j=-5;j<=5;j++)for(let r=0;r<3;r++)light(side,j*3.682,2.144+r*3.228,2.156,1.697,glass,trim,2)
  }
  vent(f,0,0,12.196,12.392)
}
function tiledWing(shop,row){
  const [id,,,,,,,,p]=row
  const h=id===704?14.289:10.831
  streetRow(shop,row,{height:h,levels:id===704?4:3,wall:0xbca98c,roof:0x796b5d})
  const roof=id===704?0xb3694a:0x656862
  const arms=id===704?[
    [-1675.883,1573.785,56.97,15.72,Q],[-1691.478,1595.144,29.025,14.531,0],[-1691.469,1553.491,27.351,15.471,0]
  ]:[[-1703.64,1776.367,61.97,14.713,0],[-1704.3,1733.441,61.06,14.379,0],[-1678.792,1754.655,39.23,11.277,Q]]
  for(const [x,n,w,d,t]of arms)hip(frame(shop,x,n,t-.014),w,d,h+3.172,3.249,roof)
}
export function westernBlocks(shop){
  for(const row of churchSurvey){
    const [id]=row
    // The church and both stelae already have dedicated meshes in
    // imperialWest.js. The smaller chapel, gate and garden remain.
    if([1215,1308,1332].includes(id))continue
    if([1266,705].includes(id)){ward(shop,row);continue}
    if(id===500){inn(shop,row);continue}
    if([704,1338].includes(id)){tiledWing(shop,row);continue}
    if(id===1213){shop.horizontal('grass',row[8],.133,0x779063,'green');continue}
    const grey=[464,473,1323,1356,1349,1278,1269,1270,583,584,707,642,1284,773,766,1333].includes(id)
    streetRow(shop,row,grey?{pitch:row[7]>.934,roof:0x636d70}:{})
  }
  for(const row of librarySurvey){
    const [id,x,n,w,d,t,h,fill]=row
    if([385,567].includes(id)){readingRoom(shop,row);continue}
    if(id===848){courtWall(shop,x,n,w,t,null,3.095);continue}
    const tiled=(x> -1835&&n<987&&fill>.905&&d>4.715&&d<17.71)||[104,113,114,146,191,213,286,1057].includes(id)
    const high=h===3.1&&d>7.776
    // 185 and 190 share an eave along the party wall.
    streetRow(shop,row,{height:high?4.916:h,pitch:tiled||undefined,roof:tiled?0x61645e:undefined,skip:id===190?[3]:undefined})
  }
}
