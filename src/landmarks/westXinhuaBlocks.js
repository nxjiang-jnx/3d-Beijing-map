import {freshMarket,cornerOffice,roastWest,roastEntry} from './westXinhuaShops.js'
import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {wing} from './westCongressRooms.js'
import {block} from './westCoreRooms.js'
import {octagon,onCampus} from './westXinhuaCourts.js'
import {ballCourt} from './westLakeGate.js'
import {flats} from './westXinhuaFlats.js'
import {longRow,southHips} from './westXinhuaFronts.js'

// © OpenStreetMap contributors, ODbL. BJ-3 summer and winter orthos.
// https://zh.wikipedia.org/zh-cn/北京急救中心
// https://www.huitu.com/newmedia/detail/20140807/183955349906.html
// https://cn.tripadvisor.com/LocationPhotoDirectLink-g294212-d802557-i60283837-BeiJing_Quanjude_Roast_Duck_HePing_Men-Beijing.html
// https://zh.wikipedia.org/zh-cn/全聚德
// https://baike.baidu.com/item/北京市和平门中学/12578507
// Heights, recessed ground floors, sign geometry and flashing estimated.
const B='building',R='roof',stone=0xc9c2b3,iron=0x616969,light=0xe3dfd5
const both=[-1,1],E=Math.PI/2

function emergency(shop){
  // 366 outlines the parcel. A western low wing frames a small open
  // courtyard. The high, light-coloured portion has a chamfered corner.
  const x=-1368.763,n=-1393.68
  const tower=[[-1382.188,-1409.916],[-1359.012,-1410.055],[-1352.665,-1403.611],
    [-1352.622,-1382.318],[-1360.982,-1382.274],[-1360.87,-1369.117],[-1373.831,-1368.979],
    [-1373.892,-1385.982],[-1382.377,-1386.051]]
  wing(shop,[366,24.3,tower],7,0xd2cfc7,0x919494,0)
  const f=frame(shop,x,n,-.006)
  const g=frame(f,-1.952,-16.417,0)
  for(let j=0;j<6;j++){
    const y=3.829+j*3.337
    for(let i=-2;i<=2;i++){
      const a=i*4.241
      g.block('plain',a,-.436,y,3.823,1.181,.479,light,B)
      g.block('plain',a,-.943,y+.484,3.25,.191,1.479,0x567078,B)
      for(const k of [-1,0,1])g.block('plain',a+k*1.517,-1.076,y+.482,.117,.108,1.639,0xd8dfd9,B)
      for(const k of both)g.block('plain',a+k*1.763,-.447,y+.107,.272,1.411,2.913,0xd7d3c6,B)
      g.block('plain',a,-.416,y+2.122,3.794,1.286,.699,light,B)
      g.block('plain',a,-.436,y+2.811,3.943,1.317,.149,iron,B)
    }
  }
  f.block('plain',-8.702,-6.144,24.033,7.393,7.426,2.364,0xaca699,R)
  f.block('plain',-8.706,-6.142,26.397,8.113,8.038,.333,iron,R)
  for(const k of both)f.drum('plain',-9.058+k*1.153,-6.142,26.733,.097,.094,2.13,iron,R,8)
  block(shop,-1407.315,-1392.752,41.411,11.427,1.565,11.768,3,0xc8c4b4,0x8c8d86,[12,3,12,3],[0,4])
  block(shop,-1391.925,-1374.556,18.788,9.507,-.009,10.324,3,stone,0x8a8982,[5,2,5,2],[0,1])
  // The outline covers the parcel. Both orthophotos show a pale
  // canopy at the west of the central court with a clear drive beside it.
  const covered=frame(shop,-1396.984,-1396.268,-.007)
  covered.block('plain',0,0,3.686,9.032,22.719,.296,0xd7d3c8,R)
  for(let j=-3;j<=3;j++)covered.block('plain',0,j*3.676,3.984,9.066,.085,.116,0x949899,R)
  for(const k of both)for(const j of [-2,-1,0,1,2])
    covered.block('plain',k*4.261,j*5.399,.139,.198,.191,3.556,iron,B)
  covered.block('plain',0,0,.141,9.298,22.97,.016,0xa8a699,'ground')
  const bend=frame(shop,-1355.787,-1407.146,Math.PI*.25)
  for(let j=0;j<6;j++){
    const z=3.882+j*3.338
    for(const k of both){
      const b=frame(bend,k*1.772,-.469,k*.144)
      b.block('plain',0,-.316,z,3.472,1.423,.529,light,B)
      b.block('plain',0,-.456,z+.529,3.412,.919,1.476,0x445867,B)
      b.block('plain',0,-.319,z+2.005,3.502,1.491,1.258,light,B)
      for(const u of [-1,0,1])b.block('plain',u*1.576,-.962,z+.484,.119,.151,1.629,light,B)
    }
  }
  const e=frame(shop,-1385.495,-1419.189,-.008)
  e.block('plain',0,4.019,.169,49.417,8.383,6.746,0x808584,B)
  for(let i=-8;i<=8;i++){
    e.block('plain',i*2.721,-.245,.167,2.454,.196,3.427,0x384c53,B)
    e.block('plain',i*2.721,-.253,4.721,2.459,.171,1.677,0x3b5157,B)
    e.block('plain',i*2.721+1.345,-.298,.163,.169,.22,6.593,0xa6aaa3,B)
  }
  e.block('plain',0,3.974,6.913,49.516,8.964,.394,0xa2a296,R)
  e.block('plain',0,-2.051,3.747,24.527,4.672,.432,0x818a91,B)
  e.block('plain',0,-.428,4.407,21.619,.447,2.344,0x515961,B)
  glyph(e,0,-.668,5.957,12.513,.984,'北京急救中心',0xc4d9dc)
  glyph(e,0,-.673,4.998,15.438,.354,'BEIJING EMERGENCY MEDICAL CENTER',0xecf0ec)
  for(const j of [-3,-2,-1,0,1,2,3])for(const y of [-1.751,-3.127])
    e.block('plain',3.219*j,y,3.716,.299,.251,.053,0xece6ca,B)
  for(const k of both)e.block('plain',k*8.271,-.546,1.443,.594,.099,1.891,0x8c312b,B)
  shop.block('court',-1385.131,-1422.723,.145,48.971,7.614,.017,0xbcb5a9,'ground',1.89)
}

// 2025 north elevation and the entrance from the west side.
// https://commons.wikimedia.org/wiki/File:Quanjude_Roast_Duck_Restaurant,_Hepingmen_(20250523172620).jpg
// https://echo978.pixnet.net/blog/posts/5065250055
function hepingmen(shop,[,id,h,p]){
  wing(shop,[id,h,p],6,0xb5a98e,0x96968e,1)
  const g=frame(shop,-1101.782,-1555.561,Math.PI-.006)
  const pink=0xc19d86,cream=0xcfbca7,shadow=0x504e47
  for(let j=0;j<6;j++){
    const z=.189+3.589*j
    g.block('plain',0,-.385,z,73.251,.859,3.593,cream,B)
    g.block('plain',0,-.637,z+.141,72.997,1.328,.451,0xd1bca6,B)
    const count=j===5?36:18
    for(let i=0;i<count;i++){
      const x=(i+.5-count/2)*3.982*(18/count)
      const w=j===5?1.426:3.343
      if(x>21.76&&x<27.263)continue
      g.block('plain',x,-.852,z+.768,w,.178,2.395,shadow,B)
      g.block('plain',x,-.951,z+.892,w-.174,.083,2.118,j===5?0x434744:0x4f5c64,B)
      g.block('plain',x,-1.044,z+2.565,w,.103,.085,0x453f39,B)
      if(j!==5)for(const k of both)g.block('plain',x+k*.838,-1.013,z+.803,.075,.109,2.279,0x4d4543,B)
      g.block('plain',x+w*.5+.267,-.979,z+.462,.376,.772,3.132,pink,B)
    }
  }
  g.block('plain',0,-.627,21.762,73.819,1.558,.407,cream,R)
  g.block('plain',25.245,-1.641,.152,5.784,1.531,22.357,0x425f67,B)
  for(let i=0;i<=7;i++)g.block('plain',25.245,-2.434,.657+3.071*i,5.963,.142,.116,0xa9b1b0,B)
  for(const k of both)g.block('plain',25.245+k*2.863,-1.682,.187,.343,1.816,22.547,0xd0ccbf,B)
  const gate=frame(g,13.576,-1.524,0)
  gate.block('plain',0,-.293,.219,15.812,.738,4.779,0x433e38,B)
  for(let i=-4;i<=4;i++)gate.block('plain',i*1.778,-.739,.321,.147,.192,4.291,0xb09a63,B)
  for(const y of [.394,3.047,4.468])gate.block('plain',0,-.763,y,15.879,.193,.136,0xaf935e,B)
  gate.block('plain',0,-1.077,.219,4.181,1.792,3.478,0x544d41,B)
  for(const k of both)gate.block('plain',k*1.024,-1.99,.522,1.933,.152,2.467,0x3e4d4f,B)
  gate.block('plain',0,-2.114,3.094,3.521,.291,1.115,0x292b27,B)
  glyph(gate,0,-2.278,3.633,2.435,.708,'全聚德',0xe8bd62)
  gate.block('plain',0,-3.477,5.037,16.581,7.514,.366,0x656766,B)
  gate.block('plain',0,-3.576,5.403,16.849,7.516,.134,0x92938d,R)
  for(let i=-7;i<=7;i++)gate.block('plain',i*1.107,-3.641,4.863,.146,6.945,.176,shadow,B)
  for(const k of both){
    gate.drum('plain',k*8.277,-5.647,.142,.519,.498,6.954,0xc7bdad,B,14)
    for(const y of [.146,.589,1.345,5.453,6.672])gate.drum('plain',k*8.277,-5.647,y,.583,.561,.149,0xa89f91,B,14)
    for(const j of [2.149,5.959]){
      gate.drum('plain',k*j,-5.919,4.365,.035,.043,.706,iron,B,6)
      gate.drum('plain',k*j,-5.919,3.895,.386,.611,.529,0xb73525,B,12)
      gate.drum('plain',k*j,-5.919,4.424,.611,.331,.246,0x9c2c21,B,12)
      gate.drum('plain',k*j,-5.919,3.596,.14,.176,.307,0xcda662,B,8)
    }
  }
  for(let i=-5;i<=5;i++)gate.block('plain',i*1.433,-5.668,5.537,.064,.112,2.372,shadow,B)
  for(const y of [5.872,6.427,7.746])gate.block('plain',0,-5.707,y,14.561,.141,.079,shadow,B)
  glyph(gate,0,-5.811,7.041,14.518,1.167,'北京全聚德和平门店',0x973b30)
  glyph(gate,0,-5.823,6.053,14.784,.357,'QUANJUDE HEPINGMEN RESTAURANT',0x80342f)
  roastWest(shop)
  roastEntry(shop)
  for(const [x,n,w,d]of [[-1117.42,-1567.71,13.307,6.321],[-1083.65,-1563.22,5.233,4.114],[-1134.21,-1584.74,9.719,15.18]]){
    shop.block('plain',x,n,21.812,w,d,1.893,0xb7b0a5,R)
    shop.block('plain',x,n,23.704,w+.486,d+.477,.329,0x8f9088,R)
  }
}

function lowFront(g,w,name){
  g.block('plain',0,-.149,.217,w,.181,2.251,0x404d52,B)
  for(let i=-4;i<=4;i++)g.block('plain',w*i/9,-.31,.19,.077,.152,2.315,0xa89e88,B)
  g.block('plain',0,-.277,2.5,w+.145,.487,.867,0x414d43,B)
  glyph(g,0,-.545,2.961,Math.min(w*.825,name.length*.901),.553,name,0xf2dec3)
  g.block('plain',0,-.302,3.367,w+.3,.924,.172,0x75756d,R)
}
function apartments(shop,row){
  const [,id,h,p,x,n,w,d,t,gate]=row
  const high=[409,4,1961].includes(id)
  const bays=high?10:Math.max(3,Math.round(h/3.374))
  const skin=high?0xc1b8a5:[371,372,423,463].includes(id)?0xbdb5a6:0xb8b1a6
  flats(shop,row,bays,skin,0xbdb9ae,high?1.117:.873)
}

function schools(shop){
  const west=frame(shop,-1335.841,-1669.623,-.044)
  west.block('plain',0,0,.146,42.124,47.354,.019,0x76889c,'ground')
  for(const k of both)ballCourt(frame(west,k*9.425,0,E),34.846,17.845,0x7292ac)
  const south=frame(shop,-1331.079,-1805.363,-.019)
  south.block('plain',0,0,.147,36.737,74.121,.018,0xb37a65,'ground')
  south.block('plain',0,0,.166,27.731,50.514,.004,0x708c82,'ground')
  for(const k of both)ballCourt(frame(south,0,k*12.846,0),23.962,12.409,0x7c9998)
}
// The west gables on either side of the campus were checked from
// South Xinhua Street in December 2022, including the tree-covered 564.
function campusFront(shop){
  for(const [x,n,w,d,t,gate]of [[-1151.687,-1751.396,13.683,12.744,1.61643,false],
    [-1150.737,-1708.699,14.211,13.073,1.58978,true]]){
    const g=frame(shop,x,n,t-Math.PI),a=w*.5,b=d*.5,h=gate?4.116:4.483
    g.block('base',0,0,.153,w,d,h-.153,0x838078,B,1.461)
    g.block('slab',0,0,.176,w+.163,d+.173,1.033,0xbcb7a9,B,1.794)
    for(const k of both){
      g.quad('liuli',[[0,-b-.262,h+2.741],[0,b+.262,h+2.741],[k*(a+.433),b+.262,h-.032],[k*(a+.433),-b-.262,h-.032]],0x515454,R,5.596,4.327)
      g.face('base',[[-a,k*b,h],[a,k*b,h],[0,k*b,h+2.672]],0x878079,B)
      g.band('plain',[0,-b-.351,h+2.625],[k*(a+.361),-b-.351,h-.073],.231,0x5a5c5a,R)
      g.band('plain',[0,-b-.323,h+2.334],[k*a,-b-.323,h-.276],.136,0x9f968a,B)
    }
    g.block('plain',0,0,h+2.687,.266,d+.877,.236,0x494b47,R)
    const X=gate?5.491:4.554
    g.block('plain',X,-b-.122,.936,1.357,.268,2.617,0x34302b,B)
    for(let j=-2;j<=2;j++)g.block('plain',X+j*.227,-b-.317,.937,.057,.126,2.616,0x735841,B)
    if(gate){
      g.block('plain',-.133,-b-.115,1.951,3.521,.141,1.039,0xd4c6ac,B)
      g.block('plain',2.724,-b-.121,2.172,1.594,.168,.791,0x667b82,B)
    }
  }
  const f=frame(shop,-1142.045,-1680.591,-Math.PI/2-.021)
  for(let j=0;j<7;j++){
    const x=(j-3)*3.718
    for(let i=0;i<3;i++){
      const z=5.393+i*3.318
      f.block('plain',x,-.401,z,1.934,.232,1.986,0x505659,B)
      f.block('plain',x,-.559,z,.094,.138,2.026,0x8b8882,B)
      if((i+j)%3!==0){
        f.block('plain',x+.993,-.471,z-.819,.962,.66,.733,0xc6c3ae,B)
        for(let k=0;k<4;k++)f.block('plain',x+.993,-.895,z-.708+k*.162,.779,.073,.063,0x7d7e79,B)
      }
    }
  }
  f.block('plain',13.648,-.318,.226,5.281,.492,15.341,0x66635c,B)
}
export function xinhuaBuildings(shop,rows){
  campusFront(shop)
  emergency(shop)
  schools(shop)
  octagon(shop)
  onCampus(shop)
  for(const row of rows){
    const [,id,h,p,x,n,w,d,t,gate]=row
    if([366,427,432,403,428,429,430,433].includes(id))continue
    if(id===291){hepingmen(shop,row);continue}
    if(id===341){longRow(shop,row);continue}
    if(id===569||id===572){southHips(shop,row);continue}
    if(id===363||id===467){cornerOffice(shop,row);continue}
    if(id===359){
      wing(shop,[id,h,p],1,0x9f9c91,0x7a7c76,3)
      freshMarket(shop)
      continue
    }
    if(id===338){wing(shop,[id,h,p],4,0xcbc6b4,0x9b948c,1);continue}
    if(id===485){
      block(shop,x,n,w,d,t,6.31,2,0xbaab96,0x7a8388,[12,3,12,3],[0,5])
      lowFront(frame(shop,x-.919,n-5.735,t),12.638,'宜宾市人民政府驻北京联络处')
      continue
    }
    if(id===263){
      const g=frame(shop,-1419.329,-1765.213,0)
      g.drum('plain',0,0,.125,4.391,4.377,4.91,0x8a8e86,B,22)
      g.drum('plain',0,0,5.035,4.587,1.116,2.24,0x52666b,R,22)
      block(shop,-1412.21,-1765.371,18.824,6.546,1.554,6.181,2,stone,0x93918a,[5,1,5,1],[0,2])
      continue
    }
    if(id===387){
      wing(shop,[id,h,p],6,0xb1b2ac,0x818785,3,false,[[-1293.147,-1695.514],[-1294.032,-1665.847],[-1277.583,-1664.787],[-1275.68,-1694.551]])
      for(const k of both)for(let i=-4;i<=4;i++)shop.block('plain',x+k*14.971,n+4.844*i,h-.166,4.887,4.109,.263,0x67777b,R)
      continue
    }
    if([4,409,1961,371,372,423,463,367,424,402,415,377,379,394,374,375,376,381,393,414,410].includes(id)){
      apartments(shop,row);continue
    }
    wing(shop,[id,h,p],Math.max(1,Math.round(h/3.674)),stone,id===347?0x908877:0x939089,gate)
  }
}
