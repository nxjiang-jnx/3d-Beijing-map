import {frame} from './palaceCining.js'
import {wing} from './westCongressRooms.js'
import {hip} from './westCoreRooms.js'
import {fence} from './westXinhuaCourts.js'

// Baidu street photographs, 2019-02-05 (north school) and 2022-12-30
// (South Xinhua Street). Classroom wall colours and bay widths are
// inferred from outside. The open passage is visible at both ends.
const B='building',R='roof',white=0xdcd8cf,glass=0x526269
const red=0x824036,stone=0x9f9b92,iron=0x4d5252,both=[-1,1]
function oldGate(shop){
  const g=frame(shop,-1157.283,-1721.223,-1.553)
  for(const s of both){
    for(const x of [1.974,4.763]){
      const h=x<3?6.529:5.075
      g.block('base',s*x,0,.146,.618,.827,h,0x948b80,B,1.327)
      g.block('slab',s*x,0,.115,.866,1.038,.848,0x979084,B)
      g.block('slab',s*x,0,h-.121,.882,1.066,.361,stone,B)
      g.drum('plain',s*x,0,h+.238,.293,.099,.339,0x72665c,B,8)
    }
  }
  for(const k of [-1,0,1]){
    const f=frame(g,k*3.369,0,0)
    const w=k?1.068:1.682,h=k?2.744:3.324
    const top=k?4.773:5.743
    const p=(j,z,d,n)=>[Math.cos(j*Math.PI/18)*w,n,z+Math.sin(j*Math.PI/18)*d]
    for(let i=0;i<18;i++){
      const a=p(i,h,w*.525,-.316),b=p(i+1,h,w*.525,-.316)
      const c=p(i,top,w*.454,-.316),d=p(i+1,top,w*.454,-.316)
      f.quad('base',[a,b,d,c],0x8b8072,B)
      f.quad('base',[a,b,p(i+1,h,w*.525,.321),p(i,h,w*.525,.321)],0x82796c,B)
      f.quad('plain',[c,d,p(i+1,top,w*.454,.358),p(i,top,w*.454,.358)],0x746b62,B)
      for(const y of [h,top]){
        const e=p(i,y,w*(y===h?.525:.454),-.428),q=p(i+1,y,w*(y===h?.525:.454),-.428)
        f.band('plain',e,q,.142,0xb3a897,B)
      }
    }
    for(let i=-6;i<=6;i++)f.block('plain',i*w*.151,-.026,.194,.053,.073,h-.157+.379*Math.sqrt(1-(i/6)**2),0x343332,B)
    for(const y of [.593,h-.273])f.block('plain',0,0,y,2*w,.119,.093,iron,B)
    f.block('plain',0,-.366,top-.731,1.648*w,.194,.662,0xa59a85,B)
    for(let i=-2;i<=2;i++)f.block('plain',i*w*.277,-.481,top-.625,.186,.082,.387,0x867667,B)
  }
}
function greyLanes(shop){
  // Two grey street roofs with a sheltered entrance opposite the
  // apartments. The short strip 1429 is part of the courtyard wall.
  const f=frame(shop,-897.515,-1435.468,-.0294)
  f.block('base',0,0,.149,15.204,8.226,3.626,0x898481,B,1.374)
  hip(f,15.248,8.357,5.418,1.652,0x51595b)
  for(const i of [-2,0,2]){
    f.block('plain',3.167*i,-4.183,2.263,1.347,.244,.829,0x4c555a,B)
    f.block('plain',3.167*i,-4.328,2.263,.083,.103,.822,0xbdbcb4,B)
  }
  f.block('plain',2.194,-4.364,2.118,.776,.54,.662,0xc0b7a9,B)
  const g=frame(shop,-884.583,-1436.754,-.025)
  g.block('plain',0,0,.117,4.224,4.397,3.716,0x503e35,B)
  for(const k of both){
    g.block('plain',k*1.596,-2.268,.793,.294,.491,3.251,0x79573e,B)
    g.drum('plain',k*1.441,-2.632,3.147,.22,.28,.379,0x9e302a,B,10)
  }
  hip(g,5.062,5.398,5.548,1.719,0x505557)
  for(let j=0;j<5;j++)g.block('slab',0,-2.474-j*.398,.147,3.347,.596,.829-j*.151,stone,B,1.1)
  for(const [x,n,w]of [[-888.277,-1438.24,3.258],[-874.27,-1437.891,16.253]]){
    const wall=frame(shop,x,n,-.026)
    wall.block('base',0,0,.146,w,.415,2.594,0x85827b,B,1.371)
    wall.block('plain',0,0,2.724,w+.159,.554,.216,0x585b58,B)
  }
  const store=frame(shop,-858.333,-1436.623,.05387)
  store.block('plain',0,0,.162,14.973,10.928,4.128,0x868481,B)
  store.block('plain',0,0,4.284,15.242,11.272,.263,0x777b7a,R)
  for(let i=-2;i<=2;i++){
    store.block('plain',2.918*i,-5.53,2.731,1.121,.172,.936,glass,B)
    store.block('plain',2.918*i,-5.663,2.753,.097,.099,.913,white,B)
  }
}
function window(f,x,z,w,h,air){
  f.block('plain',x,-.097,z,w,.217,h,glass,B)
  for(const k of both)f.block('plain',x+k*(w*.5+.029),-.133,z-.088,.108,.371,h+.237,0xb5b1a7,B)
  f.block('plain',x,-.244,z,.081,.127,h,white,B)
  f.block('plain',x,-.231,z+h*.67,w,.123,.072,white,B)
  f.block('plain',x,-.179,z-.117,w+.272,.426,.122,0xbdb8ae,B)
  if(air){
    f.block('plain',x,-.367,z-.827,.932,.624,.673,0xbab6a9,B)
    for(let j=0;j<4;j++)f.block('plain',x,-.691,z-.715+j*.136,.72,.117,.056,0x73756f,B)
  }
}
export function classrooms(shop){
  greyLanes(shop)
  const f=frame(shop,-787.618,-1420.055,.005)
  f.block('plain',0,1.285,.131,59.429,2.863,17.663,white,B)
  f.block('plain',0,6.397,14.342,59.271,12.949,3.478,0xc2c3bd,B)
  f.block('slab',0,6.772,17.822,60.246,14.573,.468,0xb1aea9,R,2.371)
  f.block('plain',0,-.437,17.594,60.471,1.172,.442,stone,R)
  f.block('plain',0,-.171,3.748,59.489,.631,.282,0xb5afa4,B)
  for(let i=-7;i<=7;i++){
    const x=i*3.916
    for(let j=0;j<5;j++){
      if(j===0&&Math.abs(i)<2)continue
      window(frame(f,x,-.174,0),0,1.219+j*3.459,1.931,1.967,(i*3+j)%5===0)
    }
  }
  f.block('plain',0,-.317,.448,6.717,.432,3.264,0x3c4346,B)
  for(let i=-2;i<=2;i++)f.block('plain',i*1.311,-.646,.452,.138,.254,3.23,0xb4ae9d,B)
  for(const k of both)f.block('plain',k*4.634,-1.993,.154,.66,.686,3.608,white,B)
  f.block('plain',0,-1.359,3.771,11.863,3.704,.349,0xc4bcb1,B)
  for(let k=0;k<4;k++)f.block('slab',0,-1.316-k*.541,.116,8.619,.964,.698-.141*k,stone,B)
  const stair=frame(f,25.579,-.939,0)
  stair.block('plain',0,0,3.728,6.324,1.655,13.938,white,B)
  for(let j=0;j<4;j++)for(const k of [-1,0,1])window(frame(stair,0,-.814,0),k*1.918,4.753+3.458*j,1.547,2.103,false)
  for(const k of both)stair.drum('plain',k*2.674,-.409,.163,.256,.259,3.591,0xb0a99a,B,10)
  fence(shop,-789.378,-1428.396,102.258,.006,1.883)
  for(const x of [-738.067,-731.412])shop.block('plain',x,-1427.691,.146,.663,.838,2.137,stone,B)
  for(let j=0;j<11;j++){
    const x=-737.775+j*.595
    for(const k of both)shop.band('plain',[x,-1427.668,.222+(k===1?0:1.334)],[x+.586,-1427.668,.222+(k===1?1.334:0)],.071,iron,B)
  }
}

function gallery(shop){
  const g=frame(shop,-1149.624,-1799.836,-Math.PI/2+.012)
  // Recessed two-storey verandah, with exposed red timber piers and
  // a low masonry plinth. Length and return against the side wing inferred.
  g.block('base',0,.191,.184,19.842,13.468,.718,0x87817b,B,1.681)
  g.block('plain',0,1.398,.902,19.259,10.427,6.979,0x713b33,B)
  hip(g,20.484,13.274,9.681,1.817,0x414d4e)
  for(let j=0;j<2;j++){
    const z=.924+3.422*j
    const f=frame(g,0,-6.228,0)
    f.block('plain',0,.993,z+3.319,20.189,3.961,.213,0x4c4c40,B)
    for(let i=-4;i<=4;i++){
      const x=i*2.369
      f.drum('plain',x,0,z,.153,.147,3.418,red,B,9)
      f.block('plain',x,.016,z+2.891,.639,.352,.312,red,B)
      if(i===4)continue
      const X=x+1.184
      f.block('plain',X,2.303,z+.287,1.954,.168,2.546,0x38302b,B)
      for(let c=-4;c<=4;c++)f.block('plain',X+c*.209,2.156,z+.293,.057,.144,2.499,red,B)
      if(j){
        f.block('plain',X,-.116,z+.987,2.384,.143,.126,red,B)
        for(let c=-4;c<=4;c++)f.block('plain',X+c*.226,-.088,z,.061,.104,.989,red,B)
      }
    }
  }
  for(const k of both)g.block('base',k*9.689,.073,.833,.517,13.392,7.112,0x69625b,B,1.851)
  fence(shop,-1157.848,-1799.157,23.477,1.559,2.285)
}
function westWing(shop,p){
  // Six levels, west and east through openings at the south end.
  const h=20.894
  wing(shop,[1495,h,p],6,0xc9c2ad,0x85847d,17,false,null,{2:h,8:h})
  const f=frame(shop,-1140.151,-1745.825,-1.54759)
  const front=frame(f,0,0,0),back=frame(shop,-1122.998,-1766.605,1.57086)
  const open=27.749
  for(const [g,length,u,face]of [[front,81.972,open,true],[back,45.747,-6.975,false]]){
    const L=length*.5
    g.block('plain',0,.192,4.196,length,.457,h-4.196,0xcac6b7,B)
    for(const k of both){
      const span=L-u*k-5.153
      g.block('plain',k*(L-span/2),.181,.136,span,.496,4.074,0xd4cbb5,B)
    }
    g.block('plain',0,-.056,h-.259,length+.473,.733,.254,0xa29d93,R)
    const count=face?21:12
    for(let i=0;i<count;i++){
      const x=length*((i+.5)/count-.5)
      if(face&&x>14.623)continue
      const dark=i%6<3
      if(dark)g.block('plain',x,-.121,4.223,length/count-.157,.263,h-5.019,0x746b5c,B)
      for(let j=0;j<6;j++){
        if(!j&&Math.abs(x-u)<6.724)continue
        window(frame(g,0,dark?-.277:-.031,0),x,1.481+j*3.337,2.384,1.747,j>0&&(i+j)%8===0)
      }
    }
  }
  const gate=frame(f,open,-.037,0)
  gate.block('plain',0,-.148,4.247,12.032,.343,16.261,0x73685b,B)
  for(const k of both){
    gate.block('plain',k*9.127,-.311,.157,6.732,.757,20.482,0xd8d0b6,B)
    gate.block('plain',k*5.236,8.191,.179,.294,17.126,4.039,0x8a8177,B)
  }
  gate.block('plain',0,8.415,4.075,10.554,17.132,.293,0x8d8273,B)
  gate.block('court',0,3.833,.125,10.231,38.271,.053,0x989187,'ground',2.073)
  for(let i=-1;i<=1;i++)for(let j=0;j<5;j++)
    window(frame(gate,0,-.361,0),i*3.739,4.916+j*3.231,2.689,1.978,false)
  for(const k of both){
    gate.block('base',k*6.481,-16.864,.161,.888,.917,3.287,0x837569,B,1.616)
    gate.block('plain',k*6.481,-16.864,3.441,1.11,1.167,.253,0x645849,B)
    gate.drum('plain',k*4.385,2.533,.171,.252,.24,3.923,0xe1d7c3,B,10)
    gate.block('plain',k*3.056,-16.885,2.062,6.132,.179,.143,iron,B)
    for(let i=0;i<28;i++)gate.block('plain',k*(.138+i*.217),-16.894,.199,.082,.084,2.281,iron,B)
  }
  oldGate(shop)
  fence(shop,-1157.036,-1735.443,18.194,1.591,2.171)
  fence(shop,-1156.492,-1698.013,9.296,1.588,2.862)
}
export function college(shop,p){
  westWing(shop,p)
  gallery(shop)
}
