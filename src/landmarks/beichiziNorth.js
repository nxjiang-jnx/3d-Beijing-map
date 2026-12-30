import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {tiledRange,serviceRoom} from './westMoatSouth.js'
import {streetWall} from './eastMoatNorth.js'
import {range} from './palaceNingGarden.js'
import {glyph} from './palaceChangyin.js'
import {pitchRoof} from './palaceChaofang.js'

// 北池子大街北段. © OpenStreetMap contributors, ODbL, gardens7/0_-1.
// Beijing-3 June and December 2025, 1_0_-1. Building feet are taken
// from the survey. There is a northward displacement of the upper roofs
// in both images. Use them for ridge direction and separations only.
// Street photographs listed in eastMoatNorth inform the wall material
// and gate type. Gate bays, storeys, trees and obscured edges estimated.
const N=Math.PI,E=N/2,B='building',W='wall',R='roof',G='ground'

const houses=[
  // West side from the offset in the old bank south of #287.
  [419838223,479.49,688.474,15.149,10.336,-E-.019,3.726,1.733,4,[1]],
  [419838181,476.504,710.616,14.431,6.108,-.012,3.321,1.184,4,[1]],
  [419838167,476.32,725.43,13.347,3.897,N+.007,3.226,.964,4,[1]],
  [419838219,475.502,731.229,12.371,5.516,.012,3.374,1.172,3,[1]],
  [419838137,475.598,750.389,10.534,7.528,.019,3.377,1.257,3,[1]],
  [419838165,472.574,760.573,8.422,9.394,-E-.008,3.318,1.341,3,[0]],
  [419838205,465.475,770.323,21.197,6.076,N+.015,3.351,1.241,6,[1,4]],
  [419838149,465.653,778.573,21.169,6.079,.012,3.488,1.235,6,[2,4]],
  [215,455.116,759.647,13.593,7.189,E-.011,3.414,1.397,4,[1,3]],
  [216,481.456,766.619,22.316,5.818,-E+.009,3.29,1.181,6,[1,4]],
  // #212 straddles a canopy. Both dates show low ridges around two
  // open spaces. Stop the east range behind the pavement.
  [212,471.778,788.297,25.348,5.901,N-.01,3.428,1.231,7,[1,4]],
  [212,473.319,803.918,23.664,6.057,-.007,3.392,1.286,6,[1,4]],
  [212,487.006,797.962,25.591,4.173,-E-.009,3.297,.987,7,[2,5]],
  [212,454.948,796.012,21.719,7.351,E+.009,3.392,1.327,6,[2,4]],
  [212,475.747,796.011,9.495,6.742,-E+.009,3.396,1.314,3,[1]],
  [213,469.553,816.949,14.682,4.312,-.012,3.329,1.092,4,[1,3]],
  [205,455.033,827.514,22.511,7.321,E-.009,3.391,1.359,6,[1,4]],
  [206,481.016,825.272,21.103,6.493,-E-.008,3.343,1.273,6,[1,4]],
  [204,467.785,851.57,12.719,1.395,.006,2.998,.529,5,[]],
  [203,455.418,872.927,8.144,8.052,E-.014,3.479,1.481,2,[0]],
  [202,480.007,878.177,16.36,9.538,-E-.017,3.494,1.542,4,[2]],
  [1406,453.056,917.384,5.387,3.171,E-.015,3.256,.82,2,[1]],
  [419838232,463.482,952.594,21.367,8.583,-.008,3.792,1.693,6,[1,4]],
  [419838246,468.163,969.847,32.682,9.566,.032,4.156,1.931,9,[2,5,7]],
  // North side of the school. The U-shaped inner wing and the two
  // ranges by the street leave a small tree court between them.
  [419838286,519.718,742.198,16.124,6.052,N-.023,3.761,1.458,4,[1,3]],
  [419838286,525.067,748.133,5.415,5.108,-E-.023,3.439,1.107,2,[1]],
  [419838255,517.566,756.814,11.108,8.654,.011,3.381,1.472,3,[1]],
  [419838293,517.491,766.136,10.349,5.676,.008,3.33,1.19,3,[1]],
  [419838247,554.401,752.114,13.767,10.647,-E-.019,3.697,1.899,4,[1,3]],
  [419838208,557.23,699.062,17.635,8.586,-.024,3.856,1.719,5,[2]],
  [419838189,525.347,826.302,14.771,8.829,-.021,3.486,1.551,4,[1]],
  [208,522.475,843.079,7.464,2.647,.009,3.194,.734,2,[1]],
  [201,518.962,870.743,12.573,8.563,.023,3.389,1.447,3,[1]],
  [1378,553.739,955.397,7.746,4.217,-E-.017,3.216,1.039,2,[0]]
]

// Four narrow transverse roofs at the front and rear, two middle
// cross ranges and eight side rooms. Retain the gap between the two
// central rows of gables visible in the winter image.
function twinCourts(shop){
  for(const [source,x,n,w,d,a,bays] of [
    [218,522.986,778.099,21.923,5.861,N-.006,6],
    [218,546.764,778.052,23.741,5.988,N-.003,6],
    [210,522.853,795.787,20.431,4.632,.007,6],
    [224,546.952,797.626,23.018,4.313,.009,6],
    [225,523.298,812.111,20.145,7.927,.022,5],
    [225,543.564,812.534,19.611,7.878,.022,5],
    [211,514.051,787.429,11.917,3.758,E,3],
    [211,528.232,787.509,11.743,7.691,-E+.004,3],
    [223,538.841,788.347,13.836,6.642,E+.006,3],
    [223,555.63,788.371,13.843,5.437,-E+.009,3],
    [210,514.297,803.022,9.437,4.178,E,3],
    [211,528.603,803.019,9.351,7.433,-E+.009,3],
    [224,539.237,803.883,7.778,6.372,E+.006,2],
    [224,550.379,804.042,7.711,5.289,-E+.008,2]
  ])tiledRange(shop,[source,x,n,w,d,a,3.359,d*.155+.34,bays,bays>4?[1,4]:[1]])
}

// A single exterior ring for each flat roof, including the re-entrant
// north-west corner of #238 and #1405. No extra parapet on the seam.
export function floorBlock(shop,[id,x,n,w,d,a,h,levels,tint,arm=0,tail=0],facade=elevations[id],equipment=plant[id]){
  const g=frame(shop,x,n,a)
  const u=w/2,v=d/2,bottom=.081,storey=(h-.452)/levels
  // Individual courses, facade bays, sill / head heights, glazing and
  // frame colours. The school uses the cool panel joints seen through
  // its gate. Canal-side facades remain interpretive under tree cover.
  const [surface,stone,frameColour,glass,sill,head,ratio,counts,entry]=facade
  const ring=[[-u,-v],[u,-v],[u,v]]
  if(arm)ring.push([u-arm,v],[u-arm,v-tail])
  ring.push([-u,v-tail])
  g.wall('base',ring,bottom,.521,0x92877d,W,2.45)
  g.wall(surface,ring,.602,h-.602,stone,W,2.751)
  g.block('slab',0,-tail/2,h,w,d-tail,0,tint,R,3.41)
  if(arm)g.block('slab',u-arm/2,v-tail/2,h,arm,tail,0,tint,R,3.41)
  for(let j=0;j<ring.length;j++){
    const [p,q]=ring[j],[r,t]=ring[(j+1)%ring.length]
    const f=frame(g,(p+r)/2,(q+t)/2,Math.atan2(t-q,r-p))
    const span=Math.hypot(p-r,q-t),count=counts[j]
    const dx=(span-1.144)/Math.max(count,1)
    f.block('plain',0,0,h-.261,span+.308,.313,.322,0xaea598,B)
    f.block('plain',0,.061,h+.061,span+.113,.176,.366,0x9c978b,R)
    f.block('plain',0,.063,h+.427,span+.159,.247,.063,0xd2c6b8,R)
    const door=j===entry[0]?entry[1]:-1
    if(id===419838323||id===419838211){
      const cols=Math.round(span/1.516)
      for(let k=1;k<cols;k++)f.block('plain',(k/cols-.5)*span,-.011,.604,.024,.027,h-.944,0x848789,W)
      for(let k=1;k<levels*3;k++)f.block('plain',0,-.012,.452+k*storey/3,span,.031,.029,0x7f8084,W)
    }
    if(id===419838317&&j===5)canalGallery(f,span,h,storey,levels)
    for(let i=0;i<levels;i++){
      const z=.452+i*storey
      if(i&&(id===419838175||id===419838252||id===419838249))
        f.block('plain',0,-.023,z-.111,span,.187,id===419838249?.28:.161,frameColour,B)
      for(let k=0;k<count;k++){
        const m=(k+.5-count/2)*dx,gate=!i&&k===door
        const left=z+(gate?-.143:sill),right=z+storey-head
        const width=Math.min(gate?3.376:4.226,dx*(gate?.859:ratio))
        const panes=gate?2:width>2.77?4:width>1.771?3:2
        f.block('plain',m,-.035,left,width,.094,right-left,glass,B)
        for(let l=0;l<=panes;l++)f.block('plain',m+(l/panes-.5)*width,-.087,left,.066,.1,right-left,frameColour,B)
        if(id!==419838175&&id!==419838279)
          f.block('plain',m,-.088,right-(id===419838323?.621:.418),width,.1,.056,frameColour,B)
        if(gate){
          f.block('base',m,-.43,.079,width+.623,.875,.236,0xbdb3a6,B)
          const canopy=id===419838323||id===419838317?2.287:1.1
          f.block('slab',m,-canopy/2,right+.053,width+.957,canopy,.172,frameColour,B)
          for(const s of signs)f.block('plain',m+s*(width/2+.31),.147-canopy,.084,.141,.176,right-.031,frameColour,B)
        }else f.block('plain',m,-.063,left-.097,width+.161,.218,.105,frameColour,B)
        if((id===419838164&&j===2&&k%3===1)||(id===419838249&&j===2&&(k===2||k===5))){
          f.block('plain',m+width*.249,-.246,left-.624,.863,.498,.494,0xd6d0c4,B)
          f.block('plain',m+width*.249,-.51,left-.559,.711,.069,.344,0x666a66,B)
        }
      }
    }
    if((id===419838249&&j===0)||(id===419838317&&j===0)||(id===419838210&&j===2)){
      const n=id===419838317?3:2
      for(let k=0;k<n;k++){
        const m=(k+.5-n/2)*span/n
        f.block('slab',m,-.358,.321,.692*span/n,.877,.312,0x777568,B)
        for(let i=0;i<3;i++)f.block('slab',m,-.352,.671+i*.041,.68*span/n,.871,.061,0x598247,'green')
      }
    }
    if(span>8)f.block('plain',span/2-.23,-.061,.467,.134,.147,h-.73,0x766e61,B)
  }
  if(equipment)roofPlant(g,equipment,h,stone)
}

const elevations={
  419838249:['plain',0xb49c81,0xf0dfbe,0x4b5556,.872,.564,.664,[7,2,8,1],[0,2]],
  419838176:['base',0xb48f7d,0xddd2bf,0x4f5757,1.079,.625,.639,[10,3,11,4],[2,5]],
  419838211:['slab',0xadaeb0,0xd9ddd7,0x45595d,.846,.653,.776,[10,1,10,1],[2,3]],
  419838323:['plain',0xb3bac1,0xf5f5ef,0x556266,.681,.418,.579,[12,8,1,3,8,3],[0,3]],
  419838309:['plain',0xac8e7e,0x715443,0x4b5453,.872,.659,.71,[3,4,3,4],[3,1]],
  419838175:['slab',0xd8cbb6,0x787972,0x47575a,.715,.419,.604,[6,2,6,2],[0,2]],
  419838252:['base',0x999187,0xc8c3b7,0x424e4f,1.024,.781,.748,[10,2,9,1],[0,6]],
  419838317:['plain',0xc4b5a5,0x7b6d5f,0x4a5557,.774,.475,.644,[8,9,1,6,7,3],[4,3]],
  419838164:['base',0xb79e8a,0xf2ebdb,0x454e53,.859,.562,.569,[7,1,8,1],[0,4]],
  419838210:['slab',0xa59a8b,0xe1dbd1,0x4d5c63,.832,.641,.763,[8,1,8,0],[0,2]],
  419838279:['plain',0xc1bcb7,0x695e55,0x5a6868,1.194,.732,.824,[3,2,3,2],[0,1]]
}

function canalGallery(g,span,h,storey,levels){
  const w=span-1.226
  for(let i=1;i<levels;i++){
    const z=.452+i*storey
    g.block('slab',0,-.61,z-.15,w,1.472,.151,0xb6afa5,B)
    g.block('plain',0,-1.276,z,w,.141,.541,0xd5cbbd,B)
    g.block('plain',0,-1.282,z+.956,w,.096,.073,0x69645c,B)
    for(let j=0;j<=34;j++)g.block('plain',(j/34-.5)*w,-1.287,z+.54,.035,.051,.421,0x746e66,B)
  }
  for(const k of [-.5,-.167,.167,.5])
    g.block('plain',w*k,-1.275,.08,.262,.276,h-.067,0xc9bdae,B)
  g.block('slab',0,-.664,h-.129,w+.427,1.712,.149,0x9b9288,R)
}

// Visible service strips in the December image are broken into sections
// along each roof. Fan sizes, stair head height and ducts are estimated.
function roofPlant(g,equipment,h,tint){
  const [stair,fans,ducts]=equipment
  if(stair){
    const [x,n,w,d,z]=stair
    g.block('base',x,n,h,w,d,z,tint,B,2.131)
    g.block('slab',x,n,h+z,w+.344,d+.341,.142,0xc1b9aa,R)
    g.block('plain',x-w*.163,n-d/2-.026,h+.02,1.108,.108,z-.138,0x6a6156,B)
  }
  for(const [x,n,num,a] of fans){
    const q=frame(g,x,n,a)
    for(let j=0;j<num;j++){
      const m=(j+.5-num/2)*1.518
      q.block('plain',m,0,h,1.262,1.314,.624,0xbcb8b1,R)
      q.drum('plain',m,0,h+.624,.49,.517,.081,0x505455,R,12)
      for(let k=-2;k<=2;k++)q.block('plain',m+k*.173,0,h+.705,.039,.981,.023,0x918d85,R)
    }
  }
  for(const [x,n,w,d] of ducts){
    g.block('plain',x,n,h,w,d,.246,0x969690,R)
    g.block('slab',x,n,h+.246,w+.043,d+.049,.063,0xb5b4ad,R)
  }
}
const plant={
  419838249:[[10.48,-2.217,4.29,4.04,1.712],[[-5.48,-2.61,4,0],[-6.122,.979,2,0]],[[2.371,-2.618,11.889,.476],[-5.13,-.816,.419,3.081]]],
  419838176:[[9.871,2.692,6.997,6.218,1.96],[[-11.264,1.933,3,E],[-6.613,2.566,2,0]],[[.073,2.576,14.124,.793],[9.456,-3.322,.507,6.099]]],
  419838211:[null,[[15.262,.515,1,0]],[[-1.807,2.669,31.685,.393],[11.299,.091,.416,4.793]]],
  419838323:[[15.237,-10.732,6.612,5.552,1.172],[[-8.619,-3.223,2,0],[16.249,10.261,3,E]],[[2.688,-3.172,19.371,.451],[16.233,.614,.383,15.992],[14.309,-5.561,4.113,.397]]],
  419838309:[[1.763,4.166,5.73,4.263,1.652],[[-4.124,2.735,1,0]],[[4.605,-2.184,.525,8.407]]],
  419838175:[null,[[-4.547,-3.601,2,0],[5.341,-3.691,2,0]],[[0,-3.615,8.246,.412]]],
  419838252:[[-12.431,2.399,8.236,5.371,1.81],[[3.851,.256,3,0]],[[.166,.141,14.821,.483],[7.911,-.057,.494,8.141]]],
  419838317:[[-11.823,-10.671,7.864,8.686,2.062],[[12.437,8.067,3,E],[13.763,-10.552,2,E]],[[1.153,-10.473,18.752,.661],[10.626,-2.837,.596,16.053],[12.283,.186,.471,9.541]]],
  419838164:[[8.472,1.241,5.976,4.226,1.574],[[-2.261,1.659,3,0],[-10.263,-.555,2,E]],[[-6.361,1.564,4.254,.539]]],
  419838210:[null,[[-10.755,-1.825,2,0],[14.665,1.327,1,0]],[[2.329,-1.846,23.085,.378],[14.213,-.452,.391,2.709]]],
  419838279:[null,[[-4.041,.271,1,0],[-1.007,.091,1,0],[1.736,-.867,1,0],[4.237,.441,1,0]],[]]
}

const buildings=[
  [419838249,460.623,730.493,28.231,13.026,E-.011,17.484,5,0xc5b8a3],
  // 1517563535 (#239, 北京书法学校) is the entire parcel. Its 16.1 m
  // sample repeats #238. Keep the other survey roofs and yards exposed.
  [419838176,543.46,665.927,45.239,18.563,-.01,12.367,3,0xb49586],
  [419838211,546.32,685.662,36.368,8.114,.005,12.526,3,0x958c80],
  [419838323,543.52,722.351,41.549,30.038,-.023,15.651,4,0x918e80,8.893,15.234],
  [419838309,523.745,853.128,15.062,16.068,.04,11.765,3,0xb29985],
  [419838175,546.996,853.13,23.977,14.614,.011,10.477,3,0xb9aea2],
  [419838252,538.686,884.819,38.608,13.587,.016,10.897,3,0x85837a],
  [419838317,469.54,908.239,33.749,34.291,.003,17.691,5,0xb1a79d,8.961,21.474],
  [419838164,481.87,943.517,26.764,9.237,E+.022,16.997,5,0xbdb1a1],
  [419838210,516.809,917.972,37.111,8.642,E+.012,11.993,3,0x8d8276],
  [419838279,539.667,929.739,15.533,12.621,.045,5.179,1,0xdad7d5]
]

// North of the side street, #1400 is an irregular compound outline.
// Keep the foreground and side courts exposed between the yellow roofs.
function northYard(shop){
  for(const [id,x,n,w,d,a,H,rise,bays] of [
    [1401,532.829,959.837,11.574,5.924,-.01,3.972,1.866,3],
    [1400,532.442,978.511,11.076,6.496,-.011,4.235,2.134,3],
    [1395,532.827,1002.889,15.073,12.841,-.009,5.366,3.78,3],
    [1397,533.627,1020.499,18.446,8.514,-.011,4.546,2.733,5]
  ])range(frame(shop,x,n,a),w,d,bays,{z:.526,H,rise,cover:'gable',sides:1})
  for(const row of [
    [515.377,956.208,10.641,8.698,-.009,3.434,0xb0a99e], // #1402
    [514.79,975.591,19.146,3.692,E-.011,3.761,0x928d86],
    [521.421,969.161,9.257,6.401,.003,3.653,0xb8af9d],
    [553.337,973.699,16.412,8.248,-E+.002,3.717,0xaeaa9e],
    [518.229,1020.745,11.833,8.461,-.005,3.329,0xb3a898] // #1396
  ])serviceRoom(shop,...row)
  // Narrow blue-grey covered walk along the east edge of the court.
  const g=frame(shop,546.966,1002.928,-E-.012)
  g.block('slab',0,0,.059,26.101,6.651,.228,0xb6afa2,G)
  for(let i=-4;i<=4;i++)for(const k of signs)
    g.block('plain',i*3.143,k*2.891,.287,.191,.209,3.124,0x726861,B)
  g.block('slab',0,0,3.411,26.451,6.771,.211,0x688287,R)
  // The two transverse walls part on the same approach to the halls.
  for(const n of [965.481,986.159]){
    shop.block('path',532.552,n,.113,3.663,8.173,0,0xc2bcaf,'road',1.14)
    for(const [lo,hi] of [[510.114,530.63],[534.48,557.971]]){
      shop.block('base',(lo+hi)/2,n,.067,hi-lo,.367,2.126,0x989486,W,2.327)
      shop.block('plain',(lo+hi)/2,n,2.193,hi-lo+.177,.534,.203,0x736f66,R)
    }
  }
  xuanGate(frame(shop,510.056,977.617,-E))
  shop.block('path',507.146,968.551,.113,5.659,37.477,0,0xb8afa1,'road',.869)
}

// The raised centre, flanking caps, brick base, recessed fanhead and
// flush studded doors of 宣仁庙 are visible from 北池子大街.
// https://s.visitbeijing.com.cn/attraction/101741
// https://baike.baidu.com/item/宣仁庙/3228644
// https://news.qq.com/rain/a/20240606A0B1ZF00
function xuanGate(g){
  const tile=(x,w,h)=>{
    const f=frame(g,x,0,0)
    f.block('plain',0,0,h-.212,w+.14,1.173,.214,0x75716b,W)
    pitchRoof(f,w+.17,1.451,h,h+.492)
    const count=Math.ceil(w/.202)
    for(let j=0;j<count;j++){
      const u=((j+.5)/count-.5)*w
      f.block('plain',u,-.733,h-.116,.143,.125,.117,0x696a64,R)
    }
  }
  const red=0xb55943
  for(const [x,w,h] of [[-2.427,1.481,4.91],[2.427,1.481,4.91]]){
    g.block('base',x,0,.078,w,1.022,1.323,0x8c8984,W,1.918)
    g.block('plaster',x,0,1.401,w,.964,h-1.401,red,W)
    tile(x,w,h)
  }
  for(const [a,b] of [[-8.542,-3.17],[3.17,27.737]]){
    const x=(a+b)/2,w=b-a
    g.block('base',x,.185,.078,w,.678,1.298,0x979086,W,1.958)
    g.block('plaster',x,.185,1.376,w,.61,2.492,red,W)
    tile(x,w,3.879)
  }
  const r=1.686,spring=2.331
  g.block('plaster',0,.205,2.962,3.407,.571,2.706,red,W)
  for(let i=0;i<24;i++){
    const arc=(j,y)=>[r*Math.cos(j*N/24),y,spring+r*Math.sin(j*N/24)]
    const a=arc(i,-.509),b=arc(i+1,-.509)
    g.quad('plaster',[a,b,[b[0],-.509,5.675],[a[0],-.509,5.675]],red,W)
    g.quad('plaster',[a,arc(i,-.074),arc(i+1,-.074),b],0x8a382b,W)
  }
  g.block('plain',0,0,5.628,3.487,1.033,.105,red,W)
  tile(0,3.677,5.729)
  for(const k of signs){
    g.block('plaster',k*1.489,.14,.084,.415,.589,2.884,red,W)
    g.block('plain',k*.64,.184,.202,1.262,.174,2.763,0x8f3026,B)
    for(let j=0;j<7;j++)for(let i=0;i<5;i++)
      g.block('bronze',k*(.137+i*.246),.081,.489+j*.367,.042,.044,.042,0xba904f,B)
    for(let j=0;j<3;j++)
      g.block('plain',k*(1.593+j*.136),0,6.148+j*.089,.158,.186,.276,0x656562,R)
  }
  g.block('base',0,-.543,.078,3.498,1.711,.121,0xb9ab9e,'road')
  for(const x of [-4.053,-5.003]){
    g.block('plain',x,-.191,1.687,.833,.089,.537,0xbbad8b,B)
    if(x< -5)glyph(g,x,-.241,1.936,.738,.223,'宣仁庙',0x403831)
    else for(let j=0;j<5;j++)g.block('plain',x,-.243,1.811+j*.047,.632,.008,.017,0x635348,B)
  }
}

// Beijing Calligraphy School. The dated photograph shows open iron
// doors, two tiled gate piers, grey panel joints, a booth, noticeboards
// and a covered link across the lane. The exact depth is estimated.
// https://baike.baidu.com/item/北京书法学校/3125875
// https://bkimg.cdn.bcebos.com/pic/d31b0ef41bd5ad6e597416e98acb39dbb6fd3c27
function academy(shop){
  const g=frame(shop,510.056,692.241,-E)
  g.block('path',0,-2.714,.113,11.424,5.984,0,0xbfb8ad,'road',.846)
  g.block('path',0,18.821,.092,4.556,38.583,0,0xb9afa5,'road',.779)
  for(const k of signs){
    const f=frame(g,k*2.795,0,0)
    f.block('base',0,0,.063,1.105,1.441,.433,0x66625c,W)
    f.block('base',0,0,.496,.941,1.322,3.198,0x85888a,W,1.996)
    for(let j=0;j<3;j++)f.block('plain',0,0,3.306+j*.132,1.074+j*.109,1.531+j*.103,.136,0x676664,B)
    pitchRoof(f,1.453,1.894,3.731,4.389)
    f.block('plain',0,-.699,.671,.611,.093,2.559,0x4c4740,B)
    f.block('plain',0,-.76,.711,.547,.048,2.482,0xe7e0d5,B)
    const titles=k<0?[[0,3.139,.386,'北京書法學校']]:
      [[.116,3.139,.149,'中国共产党北京市燃气'],[-.116,3.139,.149,'集团有限责任公司委员会'],[0,1.49,.346,'党校']]
    for(const [x,z,h,title] of titles)for(const [i,ch] of [...title].entries())
      glyph(f,x,-.79,z-(i+.5)*h,h*.977,h,ch,k<0?0x2e2924:0x7e4134)
    g.block('plain',k*2.243,1.319,.19,.148,2.146,2.76,0x88453a,B)
    for(let j=0;j<11;j++)g.block('plain',k*2.152,.282+j*.203,.192,.043,.053,2.892,0x453935,B)
    g.block('base',k*4.278,0,.064,2.042,.787,3.231,0x828281,W,1.991)
    g.block('plain',k*4.281,0,3.295,2.103,1.006,.169,0x686965,R)
  }
  const booth=frame(g,-3.419,4.244,0)
  booth.block('base',0,0,.087,2.831,3.174,.767,0x8c8985,B)
  booth.block('plain',0,0,.854,2.783,3.147,1.721,0x54636a,B)
  for(const k of signs)for(const x of [-1.394,0,1.394])
    booth.block('plain',x,k*1.579,.852,.105,.099,1.759,0xd2c7b9,B)
  booth.block('slab',0,0,2.575,3.158,3.536,.252,0x7c5847,R)
  for(let j=0;j<6;j++){
    const n=3.814+j*2.632
    g.block('base',2.477,n,.074,.334,2.632,2.532,0xa48f80,W)
    g.block('plain',2.272,n,.822,.12,2.574,1.489,j%2?0xb2bfbb:0xc5b9ac,B)
    g.block('plain',2.167,n,2.324,.416,2.633,.111,0x575d5a,B)
    g.block('plain',2.176,n-1.306,.773,.117,.119,1.599,0x744537,B)
  }
  const link=frame(shop,534.579,698.719,0)
  link.block('slab',0,0,4.259,3.644,17.847,.291,0xc0b7ac,B)
  link.block('base',0,0,4.55,3.419,17.837,.719,0x9aa09e,W)
  link.block('plain',0,0,5.269,3.404,17.817,1.829,0x55706d,B)
  for(let i=-6;i<=6;i++)link.block('plain',0,i*1.436,5.262,3.514,.116,1.857,0xc7c5be,B)
  link.block('slab',0,0,7.098,3.743,17.854,.336,0x738c87,R)
}

function gateFittings(shop){
  const q=frame(shop,489.79,773.311,E-.002)
  q.block('plain',0,-.492,2.895,2.677,.42,.225,0x553c32,B)
  q.block('plain',0,-.66,2.765,2.38,.22,.075,0xaa7356,B)
  for(const k of signs){
    q.block('plain',k*1.054,.147,.254,.076,.111,2.509,0x552922,B)
    q.block('plain',k*.035,.183,.254,.063,.083,2.51,0x582c23,B)
    for(const h of [.518,2.483]){
      q.block('plain',k*.831,.18,h,.428,.049,.083,0x4f4334,B)
      for(const u of [.697,.81,.917])q.block('bronze',k*u,.139,h+.015,.033,.042,.046,0xb79358,B)
    }
    for(let j=0;j<12;j++){
      const p=(i,r)=>[k*.166+r*Math.cos(i*N/6),.072,1.439+r*Math.sin(i*N/6)]
      q.face('bronze',[p(j,.088),p(j+1,.088),p(j+1,.116),p(j,.116)],0xcf9d57,B)
    }
    q.block('base',k*1.478,-.036,.197,.838,1.758,.322,0xaba294,W,1.283)
    q.block('plain',k*1.478,-.036,.519,.927,1.847,.074,0xb4ada2,W)
    q.block('plain',k*1.478,-.957,2.166,.263,.224,.042,0x524537,B)
    q.block('plain',k*1.478,-.957,2.541,.263,.224,.049,0x524537,B)
  }
}

const avenue=[
  [492.63,684.92,10.94,4.54],[492.59,695.36,11.08,4.5],[492.3,706.22,11.51,4.65],
  [492.44,716.85,10.87,4.36],[492.58,727.68,11.46,4.31],[492.89,737.98,11.58,4.69],
  [492.92,749.11,12.32,4.63],[492.88,760.19,11.45,4.68],[492.74,769.43,10.63,4.51],
  [492.96,780.84,10.97,4.67],[492.63,791.14,11.75,4.5],[492.82,801.65,11.31,4.38],
  [492.95,812.29,11.19,4.69],[492.86,823.21,10.49,4.29],[492.73,833.14,11.47,4.56],
  [492.67,843.74,10.38,4.24],[492.95,854.8,11.83,4.69],[492.21,865.74,11.94,4.61],
  [492.49,877.16,10.47,4.27],[492.82,887.16,11.46,4.68],[492.69,898.72,11.54,4.47],
  [492.75,910.36,11.74,4.73],[492.99,921.14,11.25,4.28],[493.28,932.86,11.32,4.5],
  [493.17,943.44,11.41,4.47],[493.4,954.27,11.34,4.68],[493.32,965.4,10.75,4.33],
  [493.34,976.27,11.47,4.51]
]
export const beichiziNorthTrees=[
  ...avenue,[472.19,742.34,7.76,3.631],[462.61,758.22,8.79,3.355],
  [467.78,840.42,7.73,2.924],[466.2,874.85,9.797,4.591],[469.38,883.661,9.67,3.784],
  [457.19,910.21,8.68,3.139],[465.76,911.61,9.43,4.157],[471.76,920.24,10.02,4.022],
  [459.83,924.49,10.873,4.61],[456.72,937.9,11.71,4.741],[468.12,933.27,10.41,4.49],
  [469.98,942.45,10.34,4.17],[458.45,943.41,9.33,4.13],
  [518.62,685.63,9.241,3.53],[540.08,755.94,10.02,4.153],[535.11,763.54,8.94,3.709],
  [540.46,835.76,9.63,3.83],[552.94,837.72,9.39,4.16],[538.92,871.92,10.39,4.24],
  [547.27,870.19,10.54,4.797],[555.21,868.78,9.826,3.891],
  [526.72,908.31,8.45,3.283],[535.42,906.51,9.394,4.019],[543.12,907.62,8.894,3.662],
  [558.66,915.97,8.36,3.316],[523.01,975.11,8.428,3.645],[543.64,975.43,8.818,3.979]
]

export function buildBeichiziNorth(shop){
  const {block}=shop
  for(const [x,n,w,d] of [
    [470.089,841.273,40.784,287.942],[481.422,688.499,18.429,17.442],
    [539.838,711.883,59.008,116.529],[534.553,836.136,49.015,122.843],
    [539.592,918.417,59.169,38.614],[534.022,967.918,47.965,36.315],
    [531.441,1006.338,39.933,39.688]
  ])block('court',x,n,.051,w,d,0,0xbcb3a2,G,1.153)
  for(const row of houses)tiledRange(shop,row)
  twinCourts(shop)
  for(const row of buildings)floorBlock(shop,row)
  for(const row of [
    [562.296,928.156,13.043,9.217,.027,4.129,0xd1cbc4],
    [467.774,846.74,15.57,7.363,.009,3.492,0xafa59a],
    [478.281,699.896,11.441,5.932,.014,3.08,0xb39c84]
  ])serviceRoom(shop,...row)
  northYard(shop)
  academy(shop)
  streetWall(shop,489.713,734.853,108.923,[-35.034,-12.48,14.892,38.458])
  gateFittings(shop)
  streetWall(shop,489.736,839.778,100.875,[-30.124,-1.31,21.836,42.744])
  streetWall(shop,489.791,934.057,87.626,[-25.726,-6.459,25.784])
  for(const [n,length,doors] of [
    [669.747,34.421,[6.241]],[733.383,72.331,[-22.183,11.761]],
    [835.826,121.677,[-25.042,.368,34.112]],[918.442,38.587,[-9.51]]
  ])streetWall(frame(shop,510.056,n,N),0,0,length,doors)
  for(const [x,n] of avenue){
    block('base',x,n,.058,1.915,1.915,.121,0xb4aa9b,G)
    block('plain',x,n,.179,1.684,1.684,.019,0x64553f,'green')
  }
  for(const [x,n,w,d] of [[472.378,741.209,8.334,10.676],[462.484,758.694,7.384,12.96],
    [469.067,839.093,8.497,6.796],[466.69,876.228,13.06,19.692],
    [463.527,926.136,24.986,40.263],[540.611,757.515,14.459,19.921],
    [546.294,837.385,19.551,11.651],[546.02,869.841,22.472,13.138],
    [535.421,908.535,24.272,16.221],[558.824,913.43,9.66,14.692]])
    block('grass',x,n,.091,w,d,0,0xd9d5c7,'green')
  for(const [x,n,w,d] of [[450.361,840.257,.422,285.821],[469.93,745.596,38.746,.388],
    [469.941,783.662,38.863,.326],[469.926,854.494,38.872,.331],
    [469.906,888.544,38.832,.371],[469.985,961.908,38.961,.353],
    [539.615,770.066,58.971,.371],[568.992,711.593,.377,116.442],
    [534.489,817.915,48.513,.384],[535.008,896.851,49.131,.363]]){
    block('base',x,n,.067,w,d,2.126,0x989486,W,2.327)
    block('plain',x,n,2.193,w+.174,d+.175,.203,0x736f66,R)
  }
}
