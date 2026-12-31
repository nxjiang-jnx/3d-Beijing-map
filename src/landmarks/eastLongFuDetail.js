import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {glyph} from './palaceChangyin.js'
import {luoBlock} from './eastLuoModern.js'

// East of the gallery. The L and U footprints are split into wings
// before constructing the envelope. Long roof boxes and frames use June
// and December 2025 orthophotos. Secondary mullions have estimated pitch.
const B='building',R='roof',W='wall'
function plant(f,u,v,z,w,d,h,filled=false){
  f.block('plain',u,v,z,w,d,h,0x9e9a90,R)
  f.block('plain',u,v,z+h,w+.155,d+.138,.195,0xc2bdb2,R)
  if(!filled||w<4.05||d<3.935)return
  const n=Math.floor(w/3.746)
  for(let j=0;j<n;j++){
    const a=u+(j+.5-n/2)*(w/n)
    f.block('plain',a,v,z+h+.196,2.72,2.766,.392,0xa8a49f,R)
    f.drum('plain',a,v,z+h+.588,.996,.982,.137,0x535656,R,14)
  }
}

function aviation(shop){
  const f=frame(shop,1274.37,1181.48,-.056)
  // The south-west return is set back about ten metres.
  for(const [x,y,w,d]of [[5.436,0,51.172,57.014],[-25.627,5.192,10.732,46.621]]){
    f.block('base',x,y,.123,w,d,3.771,0x69665d,W,1.361)
    f.block('plain',x,y,3.894,w,d,22.283,0x64757d,W)
    f.block('plain',x,y,26.177,w+.142,d+.157,.591,0x8c8e89,R)
    for(const k of signs){
      f.block('plain',x+k*(w/2-.144),y,26.762,.263,d,.639,0xaaa79e,R)
      f.block('plain',x,y+k*(d/2-.144),26.762,w,.261,.643,0xaaa79e,R)
    }
  }
  for(let j=0;j<6;j++){
    const z=4.053+j*3.656
    f.block('plain',5.426,-28.658,z,51.218,.451,.717,0x929294,B)
    f.block('plain',5.426,-28.683,z+.724,51.218,.315,2.81,0x475967,B)
    f.block('plain',0,28.611,z,61.85,.316,.685,0xaea99e,B)
    for(const k of signs)f.block('plain',k*31.039,k<0?5.174:0,z,.315,k<0?46.64:56.766,.667,0x989994,B)
    for(let t=0;t<16;t++){
      const u=-18.729+t*3.121
      f.block('plain',u,-28.978,z+.824,.123,.187,2.733,0xa7adb0,B)
      f.block('plain',u,-28.885,z+2.255,3.086,.121,.069,0xb3b6b6,B)
    }
  }
  for(let j=0;j<=8;j++){
    const u=-19.669+j*5.183
    f.block('plain',u,-29.141,.259,.375,.811,26.431,0xbdbcb4,B)
    f.block('plain',u,-29.618,5.991,.162,.193,18.982,0x807e7a,B)
  }
  for(let j=-7;j<=7;j++)f.block('plain',j*4.174,28.816,3.811,.285,.311,22.473,0xa19e97,B)
  for(const k of signs)for(let j=-4;j<=5;j++){
    f.block('plain',k*31.174,j*4.394,4.112,.316,.276,22.115,0xacaaa1,B)
  }
  f.block('plain',25.394,-28.661,.16,10.454,2.187,29.364,0x55595a,B)
  for(let j=0;j<=6;j++){
    f.block('plain',20.124+j*1.739,-29.648,.142,.437,.905,30.364,0xc0bbb1,B)
    f.block('plain',20.124+j*1.739,-29.992,30.427,.466,2.348,.238,0x70706f,R)
  }
  f.block('plain',25.362,-29.286,30.613,11.614,3.883,.391,0xb8b3ac,R)
  f.block('plain',-.881,-28.967,.384,14.571,.489,3.713,0x39444a,B)
  for(let j=-3;j<=3;j++)f.block('plain',j*1.904-.847,-29.192,.385,.109,.235,3.691,0xb1aca2,B)
  f.block('plain',-.841,-30.124,4.079,17.268,3.703,.517,0x9b978f,B)
  for(let j=-3;j<=3;j++)f.block('plain',j*3.704-.853,-26.066,26.888,.137,.132,3.376,0x7a7c73,R)
  glyph(f,-.899,-26.143,29.136,24.454,2.321,'民航信息大厦',0xc6392c)
  plant(f,1.142,17.462,26.768,28.717,9.876,2.359,true)
  plant(f,-22.548,1.9,26.768,8.345,22.376,1.82)
  plant(f,20.879,-4.655,26.768,14.157,15.198,2.004,true)
  for(let k=-2;k<=2;k++){
    f.block('plain',-3.471,k*4.347,26.947,20.673,2.814,.421,0x777a79,R)
    for(let j=-2;j<=2;j++)f.block('plain',-3.471+j*3.949,k*4.347,27.372,.131,2.796,.083,0xbcb9b4,R)
  }
}

function stripOffice(f,w,d,e,levels,brick,band,gap){
  const h=(e-.498)/levels
  f.block('base',0,0,.079,w-.272,d-.273,.429,0x8d877d,B,1.199)
  f.block('plain',0,0,.508,w-.547,d-.553,e-.657,brick,W)
  for(const k of signs){
    const count=Math.max(1,Math.round((w-.551)/gap)),span=(w-.534)/count
    for(let j=0;j<levels;j++){
      const z=.516+j*h
      f.block('plain',0,k*(d/2-.231),z+h*.201,w-.696,.174,h*.659,0x415560,B)
      for(let q=0;q<count;q++){
        const u=(q+.5-count/2)*span
        f.block('plain',u-span*.5,k*(d/2-.122),z+h*.184,.123,.178,h*.677,0x979b9c,B)
        if(q%3===1)f.block('plain',u,k*(d/2-.166),z,.426,.285,h,brick,B)
      }
      f.block('plain',0,k*(d/2-.062),z+h*.826,w-.307,.36,h*.217,band,B)
      f.block('plain',k*(w/2-.261),0,z+h*.743,.131,d-.518,.248,band,B)
      if(d>9.112)f.block('plain',k*(w/2-.189),0,z+h*.191,.211,d*.466,h*.505,0x49585e,B)
    }
    f.block('plain',k*(w/2-.16),0,e,.25,d,.542,band,R)
    f.block('plain',0,k*(d/2-.16),e,w,.25,.542,band,R)
  }
  f.block('plain',0,0,e-.206,w,d,.258,0x898985,R)
}

export function districtBlock(shop,r,wall,roof,apartments=false){
  const [i,x,n,w,d,a,levels,e,rise,count]=r
  if(i===1200){aviation(shop);return}
  const f=frame(shop,x,n,a)
  if([1205,1207,1457,1370,1371,1341,1389,1397,1398,1405,1407,1413,1482,1485,1881].includes(i)){
    const north=i>=1389&&i<=1413,east=i===1482||i===1485
    stripOffice(f,w,d,e,levels,north?0xb1a28d:east?0x96816d:0x918a85,
      north?0xc6c3bb:east?0xb38a76:0x797571,north?2.859:2.154)
    if(i===1457||i===1207&&w>55){
      plant(f,0,0,e+.052,w*.63,d*.483,1.274)
      for(const k of signs)plant(f,k*w*.287,.168,e+1.517,w*.123,d*.316,.859,true)
      for(const k of signs)f.block('plain',k*w*.183,-d*.365,e+.179,1.498,d*.22,.177,0x747571,R)
    }else if(i===1205&&w>70){
      for(const k of signs)plant(f,k*23.754,1.916,e+.052,17.686,8.241,2.631,true)
      f.block('plain',0,-d/2-.116,.316,26.284,1.453,3.196,0x344245,B)
      f.block('plain',0,-d/2-1.061,3.526,26.482,3.082,.536,0x99988f,B)
    }else if(i===1371&&w>35){
      plant(f,-8.454,2.186,e+.052,13.427,27.516,1.622,true)
      plant(f,9.428,-2.437,e+.052,11.717,15.432,2.191)
    }else if(i===1341){
      for(let j=-2;j<=2;j++)plant(f,j*13.85,1.216,e+.052,5.117,3.837,.625)
    }else if(i===1881&&w>50){
      plant(f,1.174,2.733,e+.052,29.771,8.763,2.648,true)
      for(let j=-2;j<=2;j++)f.block('plain',j*9.054,-d/2-.161,.315,1.579,.571,e-.433,0xc2b5a2,B)
    }else if(d>8.323&&w>20.881)plant(f,w*.2,0,e+.052,w*.274,d*.54,1.541,i===1485)
  }else{
    luoBlock(shop,r,wall,roof,apartments)
    if(i===1340){
      f.block('plain',0,-d/2-.277,.49,w-.711,.453,3.458,0x566778,B)
      for(let j=-9;j<=9;j++)f.block('plain',j*2.954,-d/2-.516,.49,.187,.224,3.683,0xd8d7cd,B)
      f.block('plain',0,-d/2-.587,4.094,w-.247,1.171,.344,0x54697a,B)
    }
    if(!rise&&w>21.78&&d>8.174)plant(f,-w*.233,.216,e+.061,w*.221,d*.633,1.642)
  }
  return f
}
