import {frame} from './palaceCining.js'
import {wing} from './westCongressRooms.js'
import {block,hip,hedge} from './westCoreRooms.js'
import {ballCourt} from './westLakeGate.js'
import {apartments} from './westHepingmenHomes.js'
import {classrooms,college} from './westHepingmenCampus.js'
import {hotel} from './westHepingmenHotel.js'

// 1_-2_3. © OpenStreetMap contributors, ODbL. The longitudinal notch
// lines of the roof, rounded east corner and two pavilions are visible
// in Beijing-3, June and December 2025. Tints and fenestration inferred.
const B='building',R='roof',pale=0xd0c7b9,blue=0x354b65,half=Math.PI/2
function pavilion(g,x,n,r,z,h,col=blue){
  g.drum('plain',x,n,z,r,r,.42,0x888882,B,8)
  g.drum('plain',x,n,z+.42,r+.141,r*.147,h,col,R,8)
  g.drum('plain',x,n,z+.42+h,r*.147,.15,.546,col,R,8)
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4
    const point=t=>[x+t*Math.cos(a),n+t*Math.sin(a)]
    g.band('plain',[...point(r+.136),z+.426],[...point(r*.147),z+h+.418],.095,0x536778,R)
  }
}
function vents(g,x,n,w,d,a,h,count){
  const f=frame(g,x,n,a)
  f.block('plain',0,0,h-.312,w,d,.732,0x898a81,R)
  for(let j=0;j<count;j++){
    const u=w*((j+.5)/count-.5)
    f.block('plain',u,0,h+.417,w/count-.269,d-.252,.747,0xccc3b9,R)
    f.drum('plain',u,0,h+1.164,.591,.524,.18,0x666962,R,12)
  }
}
// #124 has blue tile cornices and a two-storey glazed corner.
// East and west façades viewed from the street in 2019, 2021, 2022.
// The southeast arcade is lower than the tower and set forward of it.
function bankGlazing(g,w,h,gate){
  const count=Math.max(1,Math.round(w/4.363))
  const base=6.281,step=(h-base-1.192)/6
  g.block('plain',0,.173,.157,w+.009,.397,h-.138,0xbaa58d,B)
  g.block('plain',0,-.054,.343,w,.283,5.878,0x958873,B)
  for(let j=0;j<6;j++){
    const z=base+j*step
    g.block('plain',0,-.171,z,w,.494,.506,0xc3b49b,B)
    g.block('plain',0,-.045,z+.491,w,.302,step-.516,0x625e59,B)
    for(let i=0;i<count;i++){
      const x=w*((i+.5)/count-.5)
      g.block('plain',x,-.231,z+.772,w/count-.517,.202,step-1.021,j%2?0x4f6271:0x465866,B)
      g.block('plain',x,-.401,z+.693,.081,.103,step-.893,0x828685,B)
      g.block('plain',x,-.349,z+step-.739,w/count-.512,.15,.062,0x9a9b95,B)
    }
  }
  for(let i=0;i<count;i++){
    const x=w*((i+.5)/count-.5),main=gate&&Math.abs(x)<6.773
    g.block('plain',x,-.256,main?.144:1.539,w/count-.411,.244,main?5.739:3.847,0x3e4749,B)
    g.block('plain',x,-.409,1.544,.133,.181,4.216,0xa69983,B)
  }
  for(let i=0;i<=count;i++){
    const x=w*(i/count-.5)
    g.block('plain',x,-.289,.233,.426,.737,h-1.197,0xc6b498,B)
    if(i%2===0)g.block('plain',x,-.697,.127,.887,1.327,6.248,0xcebea7,B)
  }
  g.block('plain',0,-.671,6.081,w+.463,1.372,.321,0x52716d,R)
  g.block('plain',0,-.717,h-1.119,w+.763,1.788,.334,0xcfbfa6,R)
  g.block('plain',0,-.572,h-.781,w+1.332,2.313,.536,0x35595c,R)
  for(let j=0;j<count*4;j++)g.block('plain',w*((j+.5)/(count*4)-.5),-1.416,h-1.374,.161,.487,.287,0xa3937d,B)
  if(!gate)return
  g.block('plain',0,-1.424,5.761,17.942,3.926,.387,0x605849,B)
  g.block('plain',0,-1.618,5.017,13.091,.634,.873,0x277776,B)
  for(const k of [-1,1]){
    g.block('plain',k*7.623,-2.883,.216,.627,.639,5.564,0xc7b59f,B)
    g.drum('plain',k*5.447,-3.127,4.124,.372,.439,.667,0xa42b24,B,12)
  }
}
function arcade(shop,p){
  const arc=p.slice(17,25),deck=[...arc,[-560.142,-1389.832],[-576.071,-1407.618]]
  shop.horizontal('slab',deck,14.224,0x7b8585,R,2.486)
  for(let i=0;i<arc.length-1;i++){
    const [x,n]=arc[i],[u,v]=arc[i+1],len=Math.hypot(x-u,n-v)
    const g=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
    const count=Math.max(2,Math.round(len/1.658))
    g.block('plain',0,2.932,.133,len+1.084,.301,4.663,0x3b4548,B)
    g.block('plain',0,1.638,4.663,len+1.042,3.816,.691,0x9e886a,B)
    g.block('plain',0,.137,5.353,len+.153,.392,8.217,0x3b4b57,B)
    for(const z of [5.289,8.891,12.494])g.block('plain',0,-.144,z,len+.218,.591,.437,0xb6a488,B)
    for(let j=0;j<count;j++){
      const X=len*(j/count-.5)
      g.block('plain',X,-.169,5.442,.086,.184,7.154,0x8a8379,B)
      g.block('plain',X,2.637,.416,.127,.346,4.158,0x827769,B)
    }
    const shift=-len*.5
    g.drum('plain',shift,.476,.176,.518,.492,4.721,0xbead99,B,14)
    g.block('plain',shift,-.147,4.086,.809,.741,9.367,0xc4af91,B)
    g.block('plain',0,-.215,13.372,len+.618,1.118,.459,0xd3c6af,B)
    g.block('plain',0,-.248,13.789,len+1.027,1.784,.462,0x385d60,R)
    if(i>=1&&i<6){
      g.block('plain',0,-4.689,.148,len+1.369,.383,.672,pale,B)
      for(let j=0;j<count;j++)g.block('plain',(j/count-.5)*len,-4.689,.819,.28,.29,.934,pale,B)
      g.block('plain',0,-4.696,1.445,len+1.459,.286,.247,pale,B)
    }
  }
  const g=frame(shop,-563.197,-1399.728,0)
  g.drum('plain',0,0,14.021,10.893,10.892,16.456,0xc2ae93,B,8)
  for(let i=0;i<8;i++){
    const face=frame(g,0,0,(i+.5)*Math.PI/4)
    for(let j=0;j<4;j++){
      const z=15.121+j*3.647
      face.block('plain',0,-10.083,z,6.514,.311,2.642,0x465b69,B)
      for(let k=-2;k<=2;k++)face.block('plain',k*1.592,-10.276,z,.109,.188,2.66,0x918f82,B)
    }
    face.block('plain',0,-10.172,29.281,8.559,.685,.848,pale,B)
  }
  g.drum('plain',0,0,30.023,12.673,9.341,1.821,0x305352,R,8)
  g.drum('plain',0,0,31.844,8.295,8.286,2.571,0x393a38,B,8)
  for(let i=0;i<8;i++){
    const f=frame(g,0,0,(i+.5)*Math.PI/4)
    f.block('plain',0,-7.699,31.993,6.447,.314,.471,pale,B)
    f.block('plain',-3.085,-7.639,31.836,.583,.521,2.676,pale,B)
  }
  pavilion(shop,-563.197,-1399.728,10.412,34.293,2.839,0x355657)
}
function blueRoof(shop,[id,h,p]){
  const shell=[...p.slice(0,18),[-576.122,-1410.113],[-556.264,-1410.356],[-555.238,-1389.544],...p.slice(25)]
  const edges=[6,11,14,16,17,18,19,21]
  wing(shop,[id,h,shell],7,0xc4af93,0xaaa494,14,false,null,Object.fromEntries(edges.map(i=>[i,h])))
  for(const i of edges){
    const [x,n]=shell[i],[u,v]=shell[(i+1)%shell.length]
    const w=Math.hypot(x-u,n-v),f=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
    if(i===6){
      const u=13.522
      for(const k of [-1,1]){
        const span=w*.5-k*u-4.132
        bankGlazing(frame(f,k*(w-span)*.5,0,0),span,h,false)
      }
      f.block('plain',u,.071,5.685,8.271,.361,h-5.685,0xc4af91,B)
      for(let j=0;j<6;j++)f.block('plain',u,-.211,7.138+j*3.683,7.357,.281,2.678,0x546571,B)
    }else if(i===16){
      // Vehicle passage at the centre of the south frontage.
      for(const k of [-1,1]){
        const span=(w-8.317)/2
        bankGlazing(frame(f,k*(w-span)/2,0,0),span,h,false)
      }
      const face=frame(f,0,0,0)
      face.block('plain',0,.145,5.861,8.337,.511,h-5.861,0xb99f81,B)
      for(let j=0;j<6;j++){
        face.block('plain',0,-.084,7.152+j*3.683,7.732,.413,2.737,0x476071,B)
        for(const k of [-1,0,1])face.block('plain',k*1.879,-.313,7.133+j*3.683,.097,.142,2.751,0x858881,B)
      }
      face.block('plain',0,-.381,5.731,10.074,1.756,.485,0xc5b69b,B)
      for(const k of [-1,1])face.block('plain',k*4.26,9.662,.139,.398,20.808,5.735,0xa18a70,B)
      face.block('plain',0,9.664,5.704,8.412,20.832,.331,0xa59882,B)
      face.block('court',0,6.383,.129,8.121,34.442,.034,0x88857f,'ground',2.129)
      face.block('plain',14.83,-.693,4.894,14.739,.316,.935,0x287775,B)
    }else bankGlazing(f,w,h,i===14)
  }
  arcade(shop,p)
  const west=frame(shop,-714.391,-1426.792,-.009)
  hip(west,21.264,10.443,10.911,2.543,0x345758)
  west.block('plain',0,-.336,7.794,19.969,8.657,.618,0x82674e,B)
  for(const k of [-1,1]){
    west.block('plain',k*7.347,-3.428,.277,.794,.849,7.597,0xc3b296,B)
    west.drum('plain',k*4.613,-3.372,6.036,.517,.555,.943,0xa13427,B,12)
  }
  pavilion(shop,-711.453,-1397.302,6.163,h,3.184)
  for(const row of [[-604.538,-1410.878,26.013,4.283,0,h,6],[-608.73,-1417.603,20.212,4.37,0,h,5],
    [-679.527,-1417.348,16.423,3.132,0,h,3],[-716.336,-1378.331,17.793,5.432,0,h,4]])
    vents(shop,...row)
  const east=frame(shop,-546.691,-1351.756,-.012)
  east.block('plain',0,0,h-.142,13.452,60.114,.327,0x93a5b1,R)
  for(let i=-5;i<=5;i++)east.block('plain',0,i*5.323,h+.185,13.146,.086,.061,pale,R)
}

function longBlock(shop,[id,h,p,x,n,w,d,t],levels,body,tone,units){
  wing(shop,[id,h,p],levels,body,tone,2)
  const g=frame(shop,x,n,t)
  const edge=d/2
  // Apartment staircases appear as distinct short returns along the
  // northern edge. Separate roof panels on either side of each return.
  for(let j=0;j<units;j++){
    const u=w*((j+.5)/units-.5)
    const b=0
    g.block('plain',u,b,h-.291,3.017,3.371,1.127,0xa19e93,R)
    g.block('plain',u,b,h+.835,3.342,3.704,.157,tone,R)
    g.block('plain',u,edge+.18,.308,2.992,.53,h-.308,body,B)
    for(let i=0;i<levels;i++){
      const z=.63+i*(h-.781)/levels
      g.block('plain',u,edge+.461,z,1.325,.117,1.892,0x4d5a5e,B)
      for(const s of [-1,1])g.block('plain',u+s*.813,edge+.375,z-.115,.217,.298,2.253,0xe1dacf,B)
      g.block('plain',u,edge+.532,z+.789,1.362,.092,.082,0xa39786,B)
    }
  }
}
function offices(shop,rows){
  const bars={
    194:[5,0xaeadab,0x737675,5],
    239:[6,0xbfae9c,0x767b75,2],307:[5,0xbab5ab,0x737470,4],
    308:[4,0xbab8b0,0x8a8b87,3],
    1554:[3,0xb7afa5,0x8b8b85,2],1555:[4,0xc3c0b4,0x9e9f9c,3],1556:[4,0xb8afa5,0x777878,4]
  }
  const wings={
    123:[8,0xbeb7ae,0x757778,1],127:[8,0xcbc2b0,0x7d7f7b,1],
    183:[6,0xc9c3b6,0xb7b0ac,6,false,null,{7:23.1}],185:[7,0xb9b2a4,0x93968e,3,false,null,{1:23.1}],
    200:[3,0xb7afa2,0x838179,1],263:[3,0xaea9a1,0x6a6e70,1],
    266:[3,0xe0d6be,0xcec8bb,3]
  }
  for(const row of rows){
    const [id]=row
    if(id===1495)college(shop,row[2])
    else if(id===237)hotel(shop,row)
    else if([189,191,1544,1547,1549].includes(id))apartments(shop,row)
    else if(id===124)blueRoof(shop,row)
    else if(bars[id])longBlock(shop,row,...bars[id])
    else wing(shop,row,...wings[id])
  }
  vents(shop,-1046.739,-1680.811,12.493,3.592,.008,15.8,3)
  vents(shop,-700.645,-1339.675,11.431,3.156,-.029,23.1,3)
  vents(shop,-618.571,-1345.622,8.439,3.268,-.017,27.1,2)
  const cap=frame(shop,-735.178,-1561.355,-.014)
  block(shop,-735.178,-1561.355,13.681,10.319,-.014,5.624,1,pale,0xa65943,[3,2,3,2],[0,1],1.306)
  cap.block('slab',0,-5.804,.099,7.332,1.615,.173,pale,B)
  ballCourt(frame(shop,-758.043,-1559.193,half),25.112,13.39,0x658787)
}

// The northern yard continues the ground and north wing in westStageBlocks.
// Detections 1385 and 1426 cut across the grass, roofs and paths. Use
// the two long western wings and the stepped eastern return actually
// visible either side of the track. Keep the middle of the yard open.
function northSchool(shop){
  function bar(x,n,w,d,a,h,N,M){
    return block(shop,x,n,w,d,a,h,4,0xbdbab1,0xc2b7a8,[N,M,N,M],
      [0,Math.floor(N/2)],0,null,[0x837e74,0x48585c,.897,.584,.695])
  }
  bar(-821.439,-1340.073,27.091,13.643,half,14.144,7,3)
  bar(-821.385,-1383.635,33.274,13.623,half,15.431,9,3)
  bar(-802.984,-1412.884,31.637,14.284,.008,15.732,8,3)
  bar(-747.593,-1384.568,71.931,14.481,-half,17.9,19,3)
  bar(-747.229,-1344.127,8.896,9.433,-half,17.86,2,2)
  bar(-747.582,-1298.945,16.017,11.195,-half,14.744,4,2)
  for(const [n,w]of [[-1321.473,23.959],[-1334.463,22.824],[-1350.318,22.012],[-1372.746,24.582]]){
    const f=frame(shop,-814.451+w/2,n,.008)
    f.block('plain',0,0,.123,w,4.044,3.425,0x737a7a,B)
    f.block('plain',0,0,3.548,w+.19,4.512,.427,pale,R)
    for(let i=0;i<6;i++)for(const side of [-1,1])f.block('plain',w*(i/5-.5),side*2.042,.153,.318,.342,3.506,pale,B)
  }
  bar(-821.29,-1360.35,13.521,12.936,half,13.938,4,3)
  const light=frame(shop,-773.119,-1412.413,.003)
  light.block('plain',0,0,.134,27.963,13.773,14.221,0x838e92,B)
  light.block('plain',0,0,14.355,28.012,13.856,.651,0xe2dcd1,R)
  for(let j=-4;j<=4;j++)light.block('plain',3.181*j,0,15.006,.132,13.891,.107,0x97948c,R)
  for(let j=-2;j<=2;j++)light.block('plain',0,2.913*j,15.011,28.017,.143,.108,0x99968f,R)
  for(const row of [[-822.463,-1331.716,6.903,3.145,half,14.144,2],
    [-747.821,-1345.069,5.961,3.167,half,17.86,2],[-803.177,-1413.361,7.714,3.149,0,15.732,2]])
    vents(shop,...row)
  for(let j=-2;j<=2;j++)hedge(shop,-783.23+j*6.12,-1403.598,5.517,1.788)
}

function southSchool(shop){
  // West stand and the rounded ends of the outdoor school courts.
  const f=frame(shop,-1009.748,-1748.612,-.015)
  const surface=(x,n,w,d,z,col)=>f.block('plain',x,n,z,w,d,.011,col,'ground')
  surface(0,0,37.528,102.613,.154,0xb47863)
  surface(0,0,31.325,58.518,.169,0x709892)
  for(const k of [-1,1]){
    const end=frame(f,0,k*29.26,0)
    end.drum('plain',0,0,.168,15.662,15.662,.009,0x709892,'ground',44)
    for(const n of [7.117,21.265])ballCourt(frame(f,0,k*n,0),25.997,13.696,0x779c98)
    surface(k*16.572,0,.124,59.034,.238,0xe5c2b2)
    surface(k*17.639,0,.124,59.034,.238,0xe5c2b2)
  }
  const west=frame(shop,-1035.952,-1757.41,1.55832)
  for(let j=0;j<5;j++)west.block('slab',0,2.069-j*.946,.103,30.926,.985,1.739-j*.315,0xc9bdb3,B)
  west.block('plain',0,2.31,1.842,31.109,.138,.681,0x8e8881,B)
  // Rising octagon at the end of the southern bar.
  shop.drum('plain',-1056.538,-1787.517,.137,9.705,9.705,10.649,0xb8a389,B,8)
  pavilion(shop,-1056.538,-1787.517,10.038,10.786,3.167,0xb07a54)
  for(let j=0;j<8;j++){
    const g=frame(shop,-1056.538,-1787.517,(j+.5)*Math.PI/4)
    for(let i=0;i<3;i++)g.block('plain',0,-9.002,1.068+3.287*i,5.351,.147,1.936,0x485554,B)
  }
  for(const [x,n,w,d,a,h] of [[-1027.193,-1814.271,3.698,3.528,-.04143,4.071],
    [-1108.166,-1821.568,6.365,4.242,.10042,4.317]])
    block(shop,x,n,w,d,a,h,1,0xb3b0aa,0x908b83,[2,1,2,1],[0,0])
  for(const k of [-1,1])hedge(shop,-1086.012,-1759.837+k*13.687,37.887,2.574)
  shop.block('court',-1090.947,-1696.127,.161,20.79,8.753,.027,0xb9afa3,'ground',1.58)
}

export function hepingmenBlocks(shop,rows){
  offices(shop,rows)
  northSchool(shop)
  classrooms(shop)
  southSchool(shop)
}
