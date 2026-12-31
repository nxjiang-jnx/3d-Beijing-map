import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {wing} from './westCongressRooms.js'
import {hip,courtWall} from './westCoreRooms.js'

// Street-facing details only. Office and hospital side walls, roof
// equipment, sign letter widths and setback depths remain estimates.
// 09002200122301010940579291C and 09002200122301011105555201C,
// 09002200122301010956176741C and 09002200011601261613477522K.
const B='building',R='roof',iron=0x544942,glass=0x47545c,stone=0xccc0a6,red=0x903834,sides=[-1,1]
function arch(f,x,z,r){
  const p=(i,d)=>[x-Math.cos(i*Math.PI/12)*d,-.344,z+Math.sin(i*Math.PI/12)*d*.747]
  for(let i=0;i<12;i++)f.quad('plain',[p(i,r),p(i+1,r),p(i+1,r+.135),p(i,r+.135)],0xa7977e,B)
}

function clinic(shop,[id,,,,,,,,p]){
  const h=9.818
  wing(shop,[id,h,p],2,0xc9b99e,0x979285,0,false,null,{3:h,5:h})
  const g=frame(shop,-1258.776,1058.408,-.04406)
  g.block('plain',0,.123,.118,78.021,.248,h-.391,stone,B)
  g.block('plain',0,-.153,.142,78.126,.494,.971,0x99876e,B)
  for(const z of [1.618,5.443,8.891,9.464])
    g.block('plain',0,-.278,z,78.052,.679,.161,0xada08e,B)
  const step=3.469
  for(let j=-11;j<=10;j++){
    const x=j*step+1.511
    for(const z of [2.047,5.893]){
      g.block('plain',x,-.125,z,2.279,.387,2.452,glass,B)
      for(const k of [-1,0,1])g.block('plain',x+k*1.073,-.359,z,.103,.129,2.488,iron,B)
      g.block('plain',x,-.372,z+1.845,2.187,.143,.112,iron,B)
      g.block('plain',x,-.157,z-.111,2.482,.583,.156,0xb9ad98,B)
    }
    g.block('plain',x-step*.5,-.311,1.227,.481,.967,7.944,0xbaa98f,B)
    arch(g,x,8.352,1.079)
    g.block('plain',x,-.511,4.772,2.633,.957,.164,iron,B)
    for(const z of [4.862,5.868])g.block('plain',x,-.993,z,2.543,.107,.103,iron,B)
    for(let i=-5;i<=5;i++){
      const u=x+i*.223
      g.block('plain',u,-.98,4.892,.036,.047,1.039,iron,B)
      if(i!==5)for(const k of sides)g.band('plain',[u,-1.021,5.357],[u+.219,-1.021,5.357+k*.312],.037,iron,B)
    }
    g.block('plain',x-step*.5,-.182,9.448,.391,.476,1.246,stone,R)
    for(let i=-3;i<=3;i++)g.drum('plain',x+i*.396,-.142,9.574,.076,.069,.836,iron,R,6)
    if(j> -2&&j%3===1)g.quad('plain',[[x,-.396,5.921],[x+.946,-.702,5.921],[x+.946,-.702,7.706],[x,-.396,7.706]],0x667275,B)
  }
  g.block('plain',0,-.138,10.412,78.144,.228,.109,iron,R)
  // The pediment, two tall glazing strips and the vertical names
  // are clearly visible in the close view from Wenjin Street.
  const f=frame(g,-26.328,-1.378,0)
  f.block('plain',0,.364,.117,7.497,1.578,12.209,0xd9ccb2,B)
  for(let j=1;j<19;j++)f.block('plain',0,-.415,.121+j*.659,7.494,.024,.023,0xb6a790,B)
  f.face('plain',[[-3.727,-.428,12.289],[3.727,-.428,12.289],[0,-.428,14.239]],stone,B)
  for(const k of sides){
    f.band('plain',[k*3.798,-.501,12.214],[0,-.501,14.151],.251,0xab9c83,B)
    f.block('plain',k*3.488,-.524,.233,.634,.612,12.413,stone,B)
    f.block('plain',k*2.087,-.464,3.359,1.121,.203,6.426,glass,B)
    for(const y of [4.417,6.438,8.472])f.block('plain',k*2.087,-.581,y,1.167,.072,.072,iron,B)
  }
  for(const k of [-1,0,1])arch(frame(f,0,-.253,0),k*2.024,9.821,.898)
  const label='北京大学第一医院'
  for(let j=0;j<label.length;j++)glyph(f,.527,-.553,9.136-.738*j,.663,.689,label[j],0x8a231e)
  const entrance=frame(g,-35.487,-.873,0)
  entrance.block('plain',0,-.343,.529,8.456,.491,3.247,0x43332d,B)
  for(let i=-2;i<=2;i++)entrance.block('plain',i*1.984,-.612,.56,.115,.171,3.279,iron,B)
  entrance.block('plain',0,-1.223,3.778,11.218,3.789,.643,stone,B)
  for(let i=0;i<5;i++)entrance.block('slab',0,-1.871-i*.379,.119,11.547,1.568,.624-.101*i,stone,B,1.655)
  const wall=frame(g,5.653,-4.649,0)
  for(let i=0;i<=12;i++){
    const x=(i-6)*5.166
    wall.block('slab',x,0,.14,.721,.812,2.064,0xbcae93,'wall',1.556)
    if(i===12)continue
    wall.block('plain',x+2.587,0,.138,4.548,.366,.527,0x9b9080,'wall')
    for(let j=0;j<18;j++)wall.block('plain',x+.443+j*.254,0,.656,.037,.051,1.115,iron,'wall')
    for(const z of [.819,1.598])wall.block('plain',x+2.578,0,z,4.576,.086,.06,iron,'wall')
  }
}

function corner(shop,[id,,,,,,,,p]){
  const h=18.247
  wing(shop,[id,h,p],5,0xc0bcb4,0x969796,0,false,null,{3:h,4:h,5:h,6:h,7:h})
  for(let i=3;i<8;i++){
    const [x,n]=p[i],[u,v]=p[i+1],w=Math.hypot(u-x,v-n)
    const f=frame(shop,(x+u)*.5,(n+v)*.5,Math.atan2(v-n,u-x))
    f.block('plain',0,.176,.108,w+.117,.403,h-.291,0xc0b7a9,B)
    f.block('plain',0,-.263,.142,w+.081,.754,7.336,0x48494b,B)
    f.block('plain',0,-.246,7.467,w+.364,.841,3.717,0xb1a896,B)
    for(const z of [11.72,14.888]){
      f.block('plain',0,-.087,z,w-.934,.244,1.477,glass,B)
      const count=Math.ceil(w/1.579)
      for(let j=0;j<=count;j++)f.block('plain',(j/count-.5)*(w-.943),-.191,z,.079,.112,1.457,0x8a8c88,B)
    }
    f.block('plain',0,-.083,17.431,w+.361,.866,.224,red,R)
    f.block('plain',0,-.011,17.666,w+.472,.938,.249,stone,R)
  }
  const f=frame(shop,-1423.609,1217.781,.908)
  f.block('plain',0,-.413,.356,11.263,2.491,6.851,0x3f4448,B)
  for(let j=-4;j<=4;j++)f.block('plain',j*1.272,-1.687,.462,.127,.159,3.524,0x7f7769,B)
  f.block('plain',0,-1.659,4.141,9.387,.698,1.172,0x74554a,B)
  for(let j=0;j<3;j++)f.block('slab',0,-2.147-.252*j,.142,12.351,.928,.336-.093*j,0xabaaa5,B,2.038)
}
function sideStreet(shop,[id,,,,,,,,p]){
  wing(shop,[id,7.882,p],2,0xccc9c2,0x7c8284,6,false,null,{9:7.882})
  const g=frame(shop,-1304.271,645.293,Math.PI/2-.014)
  g.block('plain',0,.149,.147,32.619,.332,7.463,0xd2cfc4,B)
  hip(frame(g,0,7.183,0),32.901,14.634,10.608,2.925,0x606a71)
  for(let i=-5;i<=5;i++){
    const x=i*2.928
    g.block('plain',x,-.089,4.739,1.329,.253,1.994,glass,B)
    g.block('plain',x,-.209,4.731,.073,.126,2.022,iron,B)
    if(i%2===0)g.block('plain',x,-.281,4.054,.838,.481,.616,0xbab4a9,B)
  }
  for(const [x,w]of [[-11.215,10.037],[7.412,18.381]])courtWall(g,x,-4.215,w,0,null,3.349)
  g.block('plain',-4.062,-4.071,.117,4.526,.439,3.857,0x3a3840,B)
  g.block('plain',-4.062,-4.279,3.792,5.035,.577,.773,0x334257,B)
  for(const k of sides)g.block('plain',-4.062+k*2.383,-4.153,.137,.566,.709,4.261,grey,B)
}
const grey=0x7c7a75
export function streetFronts(shop,rows){
  clinic(shop,rows.find(q=>q[0]===52))
  corner(shop,rows.find(q=>q[0]===135))
  sideStreet(shop,rows.find(q=>q[0]===1183))
  courtWall(shop,-1322.416,424.819,77.217,1.544,5.34,3.426)
  courtWall(shop,-1301.554,912.342,39.833,1.556,null,3.479)
}
