import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {glyph} from './palaceChangyin.js'
import {masonry} from './eastStreetWorkshop.js'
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
    f.block('houGlass',5.426,-28.683,z+.724,51.218,.315,2.81,0xb3c7d2,B,3.201)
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
      f.block('houGlass',0,k*(d/2-.231),z+h*.201,w-.696,.174,h*.659,0xa9bfcb,B,span)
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

// West end of Cui Fu. Four blue glass bands and a row of diamond
// window frames behind the colonnade, seen from the west in January 2023.
function cuiFuGlass(f,w,d,e){
  const stone=0xc7bfb1,glass=0x2c4864
  stripOffice(f,w,d,e,4,0x899bad,0xb9afa2,2.84)
  const front=frame(f,-w/2-.183,0,-Math.PI/2)
  front.block('plain',0,0,.156,d,.593,e-.149,glass,B)
  for(const z of [3.485,9.161,12.682,14.293])
    front.block('plain',0,-.331,z,d+.71,.875,.369,stone,B)
  for(let i=-2;i<=2;i++){
    const u=i*3.515
    front.drum('plain',u,-.371,.173,.324,.315,3.351,0x355a7e,B,16)
    front.block('plain',u,-.374,3.569,.547,.621,9.318,stone,B)
  }
  for(let i=-2;i<2;i++){
    const u=(i+.5)*3.515
    for(const k of signs){
      front.block('plain',u+k*1.132,-.628,3.895,.366,.51,3.712,stone,B)
      front.block('plain',u,-.63,5.753+k*1.546,2.504,.484,.584,stone,B)
      for(const a of signs)front.band('plain',[u+k*1.18,-.775,5.753],[u,-.775,5.753+a*1.18],.152,stone,B)
    }
    for(let k=0;k<4;k++)front.block('plain',u,-.47,7.896+k*.323,3.25,.2,.074,0xb9bdb7,B)
  }
  front.block('plain',0,-.675,e+.407,d+1.437,2.399,.235,0x787771,R)
  plant(f,-w*.15,.674,e+.052,w*.41,d*.72,1.893,true)
  plant(f,w*.336,-.382,e+.052,w*.263,d*.716,2.941,true)
}

// Recessed windows and continuous square frames on the two returns.
function creamBay(f,w,d,e,levels,count,colour){
  const pitch=(w-.408)/count,h=(e-1.039)/levels
  f.block('base',0,0,.126,w-.484,d-.583,e-.156,colour,W,2.016)
  for(const k of signs){
    const v=k*(d*.5-.253)
    for(let j=0;j<=count;j++){
      const u=(j-count/2)*pitch
      f.block('plain',u,v,.332,.234,.715,e-.422,colour,B)
      if(j===count)continue
      for(let i=0;i<levels;i++){
        const z=.548+i*h,mid=u+pitch*.5
        f.block('plain',mid,v,z+h*.204,pitch*.66,.147,h*.637,0x525e5f,B)
        f.block('plain',mid,v+k*.099,z+h*.235,.086,.136,h*.627,0xb9b5a8,B)
        f.block('plain',mid,v+k*.112,z+h*.678,pitch*.639,.109,.089,0xc2c0b3,B)
        f.block('plain',mid,v+k*.229,z,pitch-.124,.349,.158,colour,B)
      }
    }
    for(let j=1;j<=levels;j++)f.block('plain',0,v,.454+j*h,w,.709,.231,colour,B)
    f.block('plain',0,v,e-.493,w,.753,1.035,colour,R)
    f.block('plain',k*(w*.5-.131),0,e-.146,.252,d,.647,colour,R)
  }
  f.block('plain',0,0,e-.156,w-.314,d-.383,.241,0x777576,R)
  if(w>22)plant(f,-w*.076,0,e+.085,w*.396,d*.652,1.923,true)
}

// Tall pale L-range on Qianliang Hutong. Lower arcades have deep
// limestone reveals. The number and pitch of the upper bays are estimates.
function qianLiangArcade(f,w,d,e){
  creamBay(f,w,d,e,7,w>40?18:7,0xd4cdbc)
  const arch=frame(f,-w/2-.297,0,-Math.PI/2)
  const pitch=(d-.382)/4,stone=0xc7b195
  arch.block('plain',0,-.311,.073,d,.649,8.227,stone,B)
  arch.block('plain',0,-.647,8.158,d+.786,1.368,.453,0xe6d8be,B)
  for(let j=0;j<=4;j++){
    const u=(j-2)*pitch
    arch.block('plain',u,-.716,.271,.593,.936,7.899,0xd6c4a9,B)
    arch.block('plain',u,-.749,.151,.817,1.133,.667,stone,B)
    if(j===4)continue
    const x=u+pitch/2,b=pitch*.39,z=6.019
    arch.block('plain',x,-.711,.331,2*b,.196,z-.31,0x344347,B)
    const at=(i,v)=>[x+b*Math.cos(Math.PI*i/14),v,z+1.382*Math.sin(Math.PI*i/14)]
    for(let i=0;i<14;i++){
      const a=at(i,-.807),t=at(i+1,-.807)
      arch.quad('plain',[[a[0],a[1],z-.118],[t[0],t[1],z-.118],t,a],0x344347,B)
      arch.band('plain',at(i,-.924),at(i+1,-.924),.167,0xe6d5b8,B)
    }
    for(const y of [2.774,4.124,5.598])arch.block('plain',x,-.837,y,2*b,.164,.089,0xbcb29b,B)
    for(const h of [-1,0,1])arch.block('plain',x+h*b*.523,-.843,.337,.097,.111,5.989,0xc1b59d,B)
  }
  if(w>50)for(let j=0;j<5;j++)plant(f,10.94+j*4.212,-5.516,e+.108,3.911,5.446,.951,true)
}

export function districtBlock(shop,r,wall,roof,apartments=false){
  const [i,x,n,w,d,a,levels,e,rise,count]=r
  if(i===1200){aviation(shop);return}
  const f=frame(shop,x,n,a)
  if(i===1347)cuiFuGlass(f,w,d,e)
  else if(i===1881)qianLiangArcade(f,w,d,e)
  else if([1261,1262,1349,1350,1353,1880,1068,384].includes(i)){
    creamBay(f,w,d,e,levels,count,i===1068?0xcb9784:i===384?0xe0ddcf:0xccc0aa)
    if(i===1262){
      const front=frame(f,0,d*.5+.277,Math.PI)
      front.block('plain',0,-.484,.439,w*.89,1.08,6.551,0x3e525c,B)
      for(let j=-3;j<=3;j++)front.block('plain',j*3,-1.083,.435,.134,.166,6.643,0x8e9996,B)
      front.block('plain',0,-.714,6.991,w*.921,1.811,.308,0xb7b8b1,B)
    }
  }else if([1205,1207,1457,1370,1371,1341,1389,1397,1398,1405,1407,1413,1482,1485,1259,1352,1168].includes(i)){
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
// Small operable windows on the street have painted frames and wire
// guards. Fixed panes, plaques and cooling units vary from bay to bay.
// Individual entrances are schematic. Keep the openings off the road.
export function laneFront(shop,x,n,yaw,width,height,turn,entrance=-1){
  const f=frame(shop,x,n,yaw),wall=turn===1?0x968f86:turn===2?0x8d8b82:0x929391
  const trim=[0x68342a,0x275348,0x803527,0x464844][turn],count=Math.max(2,Math.round(width/3.772))
  const pitch=(width-.431)/count
  masonry(f,0,.103,.093,width,.237,height-.184,wall)
  f.block('base',0,-.024,.079,width,.109,.556,0x646360,W,1.103)
  f.block('plain',0,-.094,height-.39,width+.129,.517,.112,0x676459,B)
  f.block('plain',0,-.13,height-.278,width+.196,.583,.125,0x4c4d49,R)
  for(let j=0;j<count;j++){
    const u=(j+.5-count/2)*pitch
    if(j===entrance){
      f.block('slab',u,-.367,.079,2.518,.798,.141,0xb3aea4,B,1.449)
      f.block('plain',u,-.131,.211,2.139,.123,2.063,0x352d26,B)
      for(const k of signs){
        f.block('eastTimber',u+k*.483,-.217,.212,.897,.107,1.937,0x952d23,B)
        f.block('base',u+k*1.087,-.115,.079,.237,.476,2.327,0xa09d91,W,1.612)
        f.block('plain',u+k*1.083,-.369,.662,.136,.041,1.482,0xb82617,B)
        f.drum('plain',u+k*.127,-.279,1.041,.059,.059,.115,0xba9051,B,9)
      }
      f.block('plain',u,-.22,2.274,2.511,.557,.221,0x572c23,B)
      f.block('plain',u,-.458,2.504,2.784,.831,.098,0x474542,R)
      f.block('plain',u+1.377,-.185,2.053,.378,.17,.211,0x2a3a5b,B)
      continue
    }
    const b=Math.min(.927,pitch*.262),z=turn===3?1.372:.938,h=Math.max(.584,Math.min(height-z-.609,1.266))
    f.block('houGlass',u,-.136,z,b*2,.125,h,0x94a4a6,B)
    f.block('base',u,-.161,z-.129,2*b+.244,.356,.151,0xa29c8c,B,1.471)
    for(let i=-2;i<=2;i++)f.block('plain',u+i*b*.5,-.231,z,.075,.098,h,trim,B)
    for(const y of [z,z+h*.664,z+h])f.block('plain',u,-.238,y,2*b+.069,.085,.074,trim,B)
    if(turn===1||turn===3){
      for(let a=-4;a<=4;a++)f.block('plain',u+a*b*.215,-.308,z,.036,.056,h,0x5f6866,B)
      if(j%2===0&&pitch>3.427){
        const v=u+pitch*.371
        f.block('plain',v,-.362,1.463,.847,.447,.637,0xcec5b3,B)
        f.block('houFan',v,-.601,1.518,.643,.064,.518,0xeeede7,B)
        for(let t=0;t<4;t++)f.block('plain',v,-.654,1.579+t*.121,.696,.062,.029,0xb0b0a4,B)
      }
    }else if(turn===2){
      for(let t=-4;t<=4;t++)f.block('eastAwning',u+t*.242,-.366,z+h+.133,.243,.681,.089,t%2?0xdedbd6:0xa94940,B)
    }
  }
}
