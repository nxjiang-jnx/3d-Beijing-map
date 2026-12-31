import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {hedge} from './westCoreRooms.js'
import {gridSurvey} from './westXinhuaGridSurvey.js'
import {streetRow,light,vent,edgeFrame} from './westChanganRow.js'

// Xidan at West Chang'an Avenue, 1_-4_1. Roof positions are from
// the two 2025 orthos. Bay counts and entrance depths are estimates.
// No shop advertisements, transit or temporary scaffolding.
const B='building',R='roof',Q=Math.PI/2,both=[-1,1]
const glass=0x41596a,lightGlass=0x7092a3,ivory=0xded6c2,metal=0x898880,shadow=0x393d41,stone=0xbcb19a

// 09002200122212301133052971C, 09002200122212301133064851C,
// 09002200122212301341112351C. Two differently signed sides.
// The banking hall faces the minor street on the west.
function books(shop,[id,x,n,w,d,t]){
  const f=frame(shop,x,n,t),h=34.382
  f.block('plain',0,0,.135,w,d,h-.135,0xd6ccba,B)
  f.block('plain',0,0,h,w+.104,d+.142,.289,0x887e71,R)
  for(const k of both){
    const g=frame(f,0,k*d*.5,k<0?0:Math.PI)
    g.block('plain',0,-.193,.087,77.019,.571,10.279,0x504e4b,B)
    for(let j=-5;j<=5;j++){
      const a=j*6.576
      light(g,a,.494,5.941,5.321,glass,0x695950,4)
      g.block('plain',a,-.496,6.263,6.132,.548,3.74,0x8e705a,B)
      g.drum('plain',a-3.299,-.814,.167,.338,.347,9.952,0x9c8065,B,10)
      if(k<0)g.block('plain',a,-.786,6.717,4.981,.186,2.861,0x645248,B)
    }
    for(let i=-16;i<=16;i++){
      const u=i*2.154
      for(const z of [11.661,15.263,18.867,22.471])light(g,u,z,1.072,1.741,0x52616b,stone,1)
    }
    for(const j of both){
      const a=j*41.316
      g.block('plain',a,-.44,.143,13.308,1.64,34.921,ivory,B)
      g.block('plain',a,-.351,35.064,11.577,1.376,1.193,ivory,R)
      for(let z=11;z<30;z+=4)for(const r of both)light(frame(g,0,-1.247,0),a+2.027*r,z,1.153,1.843,glass,stone,2)
    }
    const upper=frame(g,0,-2.078,0)
    upper.block('plain',0,.973,24.814,72.954,2.146,9.25,ivory,B)
    for(let i=-15;i<=15;i++)for(const z of [26.309,30.147])
      light(upper,i*2.236,z,1.147,1.562,glass,0xc7bca9,1)
    upper.block('plain',0,.836,24.63,73.011,2.534,.331,0xb0a38d,B)
    if(k<0){
      const sign=frame(g,0,-1.487,0)
      sign.block('plain',0,0,6.061,38.037,.789,4.103,0x604b41,B)
      for(let i=0;i<6;i++)glyph(sign,(i-2.5)*5.748,-.447,8.014,2.681,2.774,'北京图书大厦'[i],0xd9b571)
      for(let j=0;j<5;j++)g.block('plain',0,-2.731-j*.52,.109,38.675,2.216,.407-.078*j,stone,B)
    }
  }
  for(const k of both){
    const g=frame(f,k*w*.5,0,k*Q)
    g.block('plain',0,-.293,.207,42.462,.783,10.746,0x263e4f,B)
    for(let j=-4;j<=4;j++)g.block('plain',j*4.991,-.687,.207,.239,.298,10.488,shadow,B)
    for(const z of [3.426,6.846,10.328])g.block('plain',0,-.673,z,42.519,.402,.164,shadow,B)
    g.block('plain',0,-.622,10.945,42.57,1.387,5.389,0x6a635b,B)
    if(k<0)for(let j=0;j<4;j++){
      const a=(j-1.5)*9.838
      g.block('plain',a,-1.436,11.131,7.918,.34,4.962,shadow,B)
      glyph(g,a,-1.654,13.643,2.43,2.701,'交通银行'[j],0xdad9cf)
    }
    for(let i=-8;i<=8;i++){
      const u=i*2.441
      g.block('plain',u,-.144,16.152,1.104,.4,11.683,0x4f5555,B)
      for(const z of [19.775,23.463,26.728])g.block('plain',u,-.389,z,1.22,.233,.591,stone,B)
    }
    g.block('plain',0,-.372,27.815,d+.32,1.688,6.484,ivory,B)
    for(let j=-10;j<=10;j++)light(frame(g,0,-1.156,0),j*2.731,29.094,1.446,3.671,glass,stone,1)
  }
  f.block('plain',0,0,h+.289,45.619,42.313,3.067,0xa89e8d,R)
  f.block('plain',0,0,h+3.356,39.876,37.866,.579,0x837c70,R)
  f.block('plain',0,0,h+3.935,25.934,21.503,.177,glass,R)
  for(let i=-4;i<=4;i++)f.block('plain',i*2.973,0,h+4.112,.155,21.614,.103,metal,R)
  for(let i=-39;i<=39;i++)f.block('plain',i*.897,-23.895,h+.289,.247,12.913,1.895,0x735445,R)
}

// 09002200122212301132334501C. Successive light fascias and recessed
// glazing, with a continuous colonnade along the South elevation.
function air(shop,row){
  const [id,,,,,,,,p]=row
  const h=29.412
  streetRow(shop,row,{height:h,levels:7,wall:0xd1d2c9,roof:0xb8b9b3,skip:[2]})
  const [g,w]=edgeFrame(shop,p,2)
  g.block('plain',0,-.286,.279,w,.717,5.271,glass,B)
  for(let j=-10;j<=10;j++)g.drum('plain',j*4.742,-1.389,.173,.326,.334,5.091,ivory,B,10)
  for(let j=0;j<6;j++){
    const z=5.021+j*4.037
    g.block('plain',0,-.72,z,w+.416,2.364,1.611,0xdce1db,B)
    g.block('plain',0,-.458,z+1.611,w,1.534,2.426,lightGlass,B)
    for(let i=-24;i<=24;i++)g.block('plain',i*2.02,-1.21,z+1.611,.111,.193,2.426,metal,B)
  }
  g.block('plain',0,-.86,29.238,w+.498,2.49,1.093,0xd1d7cf,R)
  g.block('plain',0,-1.957,29.411,w+.53,.27,.146,metal,R)
  for(const k of both)vent(g,k*29.265,7.167,h,15.535)
}
function grid(shop,[id,x,n,w,d,t]){
  const f=frame(shop,x,n,t),h=31.312
  f.block('plain',0,.373,.116,w-.836,d-1.033,h-.116,stone,B)
  for(const k of both)for(const along of [true,false]){
    const g=along?frame(f,0,k*d*.5,k<0?0:Math.PI):frame(f,k*w*.5,0,k*Q)
    const count=along?19:15,len=along?w:d,pitch=len/count
    g.block('plain',0,.264,.281,len,.791,h-.476,glass,B)
    for(let i=0;i<count;i++){
      const u=pitch*(i+.5-count/2)
      g.block('plain',u-pitch*.5,-.397,.19,.734,1.074,h-.217,0xccc1ad,B)
      g.block('plain',u,-.29,3.321,.138,.411,h-3.668,metal,B)
      for(let j=1;j<8;j++){
        const z=j*3.787
        g.block('plain',u,-.349,z,pitch-.616,.776,.884,0xb4b4a9,B)
        for(let l=0;l<3;l++)g.block('plain',u,-.771,z+.15+l*.286,pitch-.732,.183,.069,0x777b74,B)
      }
      g.block('plain',u,-.566,h-.552,pitch-.589,2.417,.529,metal,R)
    }
    if(k===1&&along){
      g.block('plain',0,-1.626,.476,34.384,2.349,10.729,0x373834,B)
      for(let i=-4;i<=4;i++)g.block('plain',i*3.795,-2.819,.409,.179,.226,10.844,metal,B)
      for(const s of both)g.block('plain',s*18.318,-1.176,.197,2.995,4.021,31.218,0xb7ab98,B)
      g.block('plain',0,-4.12,9.654,37.157,8.139,.784,0x554e40,B)
      glyph(g,0,-2.931,8.243,10.913,1.276,'国家电网',0xb9a273)
      for(let i=-20;i<=20;i++)g.block('plain',i*1.481,-3.876,31.676,.258,17.127,.818,0x696453,R)
      for(let j=-1;j<=1;j++)g.block('plain',0,j*7.918-3.727,31.403,60.229,.528,1.229,0x7b715f,R)
    }
  }
  f.block('plain',0,0,h,w+.261,d+.361,.341,0xabada8,R)
  for(const k of both)for(const l of both)vent(f,k*26.613,l*19.862,h+.341,13.435)
  f.block('plain',0,.284,h+.341,52.517,10.411,1.175,0x758991,R)
  for(let i=-10;i<=10;i++)f.block('plain',i*2.436,.284,h+1.516,.163,10.478,.122,metal,R)
}
function mall(shop,[id,x,n,w,d,t]){
  const f=frame(shop,x,n,t),h=30.576
  f.block('plain',0,0,.173,w,d,h-.174,0xd5d3cb,B)
  for(const k of both)for(const along of [true,false]){
    const g=along?frame(f,0,k*d*.5,k<0?0:Math.PI):frame(f,k*w*.5,0,k*Q)
    const len=along?w:d,count=along?41:19
    g.block('plain',0,-.071,.276,len,.601,10.727,glass,B)
    for(let i=0;i<=count;i++){
      const u=len*(i/count-.5)
      if(i%2)g.block('plain',u,-.411,.14,.873,1.285,10.939,0x8c796c,B)
      if(i===count)continue
      const a=u+.5*len/count
      for(let j=0;j<5;j++)light(g,a,12.131+3.785*j,1.174,2.067,0x3e5061,0xa69f93,1)
      if(i%2===0)g.block('plain',a,-.382,7.769,4.967,.176,2.771,[0x876459,0x69646e,0x7b8a8c][i%3],B)
    }
    for(let j=0;j<5;j++)g.block('plain',0,-.195,11.076+j*3.775,len+.217,.586,.216,0xb1b1a8,B)
    g.block('plain',0,-.09,h-.127,len+.356,.781,.291,0x875847,R)
  }
  const g=frame(f,0,-d/2,0)
  g.block('plain',0,-1.166,9.221,15.874,2.783,20.989,0x425c76,B)
  for(let i=-3;i<=3;i++)g.block('plain',i*2.489,-2.632,9.276,.127,.215,20.853,0x64767f,B)
  for(let i=-4;i<=4;i++)g.drum('plain',i*8.463,-4.812,.207,.481,.485,6.261,0xb7ae9d,B,10)
  g.block('plain',0,-2.191,6.441,80.645,6.618,3.747,0xc3b9a7,B)
  for(let j=-4;j<=4;j++)g.block('plain',j*8.832,-5.578,6.716,8.626,.174,3.125,j%3===0?0x7c8692:0xaba79a,B)
  f.block('plain',0,0,h,w,d,.416,0xaeada5,R)
  for(const k of both)for(const j of both)vent(f,k*31.551,j*13.124,h+.416,25.087)
}

// The aerial and street images show a low roof, a planted public plaza
// and service units. The 21 m estimate for 600 does not describe a tower.
function plaza(shop){
  const f=frame(shop,-1884.222,-524.516,-.0371)
  f.drum('plain',0,0,.139,36.661,36.66,.099,0x928d83,'ground',72)
  f.drum('plain',0,0,.238,32.318,32.316,.073,0xbab3a7,'ground',72)
  for(let j=0;j<48;j++){
    const a=j*Math.PI/24
    const g=frame(f,33.975*Math.sin(a),-33.975*Math.cos(a),a)
    if(j<3||j>45||Math.abs(j-12)<3)continue
    g.block('plain',0,0,.221,4.511,2.084,.531,0x636560,'wall')
    g.block('plain',0,0,.752,4.599,2.124,.115,0x93938c,'wall')
  }
  for(const id of [600,573]){
    const row=gridSurvey.find(q=>q[0]===id),p=row[8],h=id===600?5.721:3.822
    shop.wall('plain',p,.259,h-.259,0x56565a,B)
    shop.horizontal('grass',p,h,0x708359,'green')
    for(let i=0;i<p.length;i++){
      const [g,w]=edgeFrame(shop,p,i)
      g.block('plain',0,0,h-.287,w+.193,.483,.569,ivory,R)
      g.block('plain',0,-.135,.419,w-.314,.316,2.789,0x353d3e,B)
      for(let j=0;j<w/2.071;j++)g.block('plain',-w/2+j*2.071,-.304,.398,.128,.157,2.937,metal,B)
    }
  }
  for(const k of both)hedge(f,42.682*k,-7.358,3.469,19.157)
}

export function xidanCrossing(shop){
  plaza(shop)
  const custom={545:mall,602:books,103:air,618:grid}
  for(const row of gridSurvey){
    const [id,x,n,w,d,t,h]=row
    if(custom[id]){custom[id](shop,row);continue}
    if(id===600||id===573)continue
    // Both seasons show rows of vehicles flanking the grid company's
    // east and west walls, not parallel multi-storey buildings.
    if(id===3||id===627){
      const f=frame(shop,x,n,t)
      f.block('plain',0,0,.101,w,d,.083,0x807f79,'ground')
      const spaces=Math.floor(w/2.801)
      for(let i=0;i<=spaces;i++)f.block('plain',w*(i/spaces-.5),0,.184,.083,d-.789,.022,0xc0bdac,'ground')
      continue
    }
    if(id===540){
      const f=frame(shop,x,n,t)
      f.block('plain',0,0,.142,w,d,.521,stone,'wall')
      f.block('plain',0,0,.663,w-.631,d-.781,.174,0x6f785a,'green')
      continue
    }
    if(id===367){
      streetRow(shop,row,{levels:1,height:4.414,roof:0x767773})
      continue
    }
    if(id===607){
      const f=frame(shop,x,n,t)
      f.block('plain',0,0,.136,w,d,4.103,0x635d58,B)
      f.block('plain',0,0,4.239,w+.272,d+.163,.312,0x807769,R)
      continue
    }
    if(id===596){
      const f=frame(shop,x,n,t)
      f.block('plain',0,0,.136,w,d,7.28,0x50545a,B)
      f.block('plain',0,0,7.416,w+.199,d+.218,.418,0xa3a69c,R)
      f.block('plain',0,0,7.834,w-8.872,d-9.823,.145,0x899178,'green')
      const g=frame(f,-w/2,0,-Q)
      for(let i=-21;i<=21;i++)g.block('plain',i*.998,-.316,4.153,.872,.819,3.349,i%2?0xc3c3bc:0xa2a39f,B)
      continue
    }
    const pitched=[137,139,145,280,285,293,274].includes(id)
    streetRow(shop,row,{pitch:pitched||undefined,roof:pitched?0x666c6f:undefined})
  }
}
