import {frame} from './palaceCining.js'
import {wing} from './westCongressRooms.js'
import {block,hip,hedge} from './westCoreRooms.js'
import {ballCourt} from './westLakeGate.js'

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
// The main entrance and bays are based on the architect's south view.
// https://www.biad.com.cn/project/id/59/
// https://www.biad.com.cn/upload/202105/1620799911525.jpg
// https://commons.wikimedia.org/wiki/File:National_People%27s_Congress_Building_(20200904130106).jpg
// This is the former row of windows on edge 16. The end-wall joints,
// door setback and simplified crest still require survey measurements.
function npcFront(shop){
  const g=frame(shop,-640.849,-1423.513,-.00666)
  const warm=0xddd3c6,dark=0x4b5556,bronze=0xd9a341
  const f=frame(g,0,-.724,0)
  f.block('plain',0,.017,.14,129.193,.574,29.719,warm,B)
  // Stone lintels and returns stand proud of the continuous glass foyer.
  f.block('plain',0,-.398,.839,29.377,.192,23.729,0x365561,B)
  for(let i=-7;i<=7;i++){
    const x=i*1.926
    f.block('plain',x,-.558,.894,.094,.128,23.61,0x71888c,B)
    if(Math.abs(i)<5){
      f.block('plain',x,-.773,1.032,1.812,.233,3.41,0x354447,B)
      f.block('plain',x+.855,-.96,1.052,.126,.224,3.438,0x85755c,B)
    }
  }
  for(let j=0;j<=11;j++)f.block('plain',0,-.627,1.017+2.077*j,29.316,.138,.103,0x768784,B)
  f.block('plain',0,-.971,24.004,34.184,2.231,2.284,warm,B)
  for(const k of [-1,1]){
    f.block('plain',k*15.873,-1.074,.863,2.682,2.932,24.312,warm,B)
    f.block('plain',k*14.392,-1.167,1.072,.337,2.978,23.026,0xb6ad9f,B)
    const screen=frame(f,k*19.278,-.31,0)
    for(const side of [-1,1])for(let j=0;j<5;j++)
      screen.block('plain',side*.627,-.061,1.779+j*4.521,.793,.205,3.087,dark,B)
    for(let i=0;i<9;i++){
      const x=k*(23.484+i*4.406)
      for(let j=0;j<5;j++){
        const w=j?2.941:1.552,z=j?1.612+4.44*j:1.202
        f.block('plain',x,-.367,z,w,.138,3.101,0x405868,B)
        f.block('plain',x,-.511,z+.05,.088,.182,3.121,0x848982,B)
        f.block('plain',x,-.483,z-.048,w+.232,.413,.118,0xb1a99f,B)
        f.block('plain',x,-.503,z+2.18,w,.084,.093,0x737f81,B)
        for(const s of [-1,1])f.block('plain',x+s*(w*.5+.056),-.409,z-.019,.119,.164,3.25,0xafa8a0,B)
      }
    }
    f.block('plain',k*41.116,-.547,5.144,40.712,.467,.33,0xc0b7aa,B)
    f.block('plain',k*62.237,-.358,1.254,1.243,.188,23.512,0x435b64,B)
  }
  for(let j=-15;j<=15;j++)f.block('plain',j*4.095,-.342,26.677,3.471,.157,2.016,dark,B)
  f.block('plain',0,-1.782,29.048,139.568,4.297,.847,warm,R)
  f.block('plain',0,-1.758,29.895,139.961,4.612,.179,0x654734,R)
  for(let j=-66;j<=66;j++)f.block('plain',j*1.034,-1.992,28.721,.247,3.583,.359,0x847867,B)
  for(let j=0;j<6;j++)f.block('slab',0,-2.841-j*.622,.09,33.924,1.432,1.049-.164*j,pale,B)
  // Red field and decorative gilt rim at the head of the glazed opening.
  const pt=(i,r,n)=>[r*Math.cos(i*Math.PI/20),n,21.284+r*Math.sin(i*Math.PI/20)]
  for(let j=0;j<40;j++){
    f.face('plain',[[0,-.962,21.284],pt(j,1.697,-.962),pt(j+1,1.697,-.962)],0xa82d21,B)
    f.quad('plain',[pt(j,1.657,-.972),pt(j+1,1.657,-.972),pt(j+1,1.886,-.978),pt(j,1.886,-.978)],bronze,B)
  }
  for(const [x,z,r]of [[0,22.224,.432],[-.731,22.144,.178],[.731,22.144,.178],[-1.107,21.764,.173],[1.107,21.764,.173]]){
    const p=i=>[x+Math.sin(i*Math.PI/5)*r*(i%2?.408:1),-.988,z+Math.cos(i*Math.PI/5)*r*(i%2?.408:1)]
    for(let i=0;i<10;i++)f.face('plain',[[x,-.988,z],p(i),p(i+1)],bronze,B)
  }
  for(const [z,w]of [[20.316,2.337],[20.759,1.872],[21.017,1.432]])f.block('plain',0,-1.003,z,w,.126,.138,bronze,B)
  for(const k of [-1,1]){
    const fence=frame(g,k*43.231,-8.692,0)
    fence.block('plain',0,0,.128,49.128,.274,.373,0x96968e,B)
    for(let j=0;j<=154;j++)fence.block('plain',(j-77)*.319,0,.498,.046,.058,1.226,dark,B)
    for(const y of [.667,1.511])fence.block('plain',0,0,y,49.201,.11,.081,dark,B)
  }
}
function blueRoof(shop,[id,h,p]){
  wing(shop,[id,h,p],8,0xd7cdbc,0xb0ada3,14)
  // Narrow dark bands around the parapet leave a light central roof. The
  // east plan turns through seven short tangents rather than one chamfer.
  for(let i=0;i<p.length;i++){
    const [x,n]=p[i],[u,v]=p[(i+1)%p.length],w=Math.hypot(x-u,n-v)
    const f=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
    f.block('plain',0,0,h-.584,w+.157,.921,1.087,blue,R)
    f.block('plain',0,1.197,h-.069,w+.674,2.141,.317,blue,R)
    f.block('plain',0,-.095,h-3.999,w+.143,.837,.312,pale,B)
    if(i>=18&&i<=22){
      for(let j=-1;j<=1;j++)f.block('plain',w*j/3,-.364,.543,.427,.673,25.814,0xe5ddcf,B)
    }
  }
  pavilion(shop,-563.197,-1399.728,8.723,h,4.418)
  pavilion(shop,-711.453,-1397.302,6.163,h,3.184)
  const g=frame(shop,-644.637,-1413.65,-.0116)
  g.block('plain',0,0,h-.22,37.272,17.526,.627,blue,R)
  g.block('plain',0,-5.615,h+.407,35.735,3.847,.331,0xd3d3cc,R)
  npcFront(shop)
  for(const row of [[-604.538,-1410.878,26.013,4.283,0,h,6],[-608.73,-1417.603,20.212,4.37,0,h,5],
    [-679.527,-1417.348,16.423,3.132,0,h,3],[-716.336,-1378.331,17.793,5.432,0,h,4]])
    vents(shop,...row)
  const east=frame(shop,-546.691,-1351.756,-.012)
  east.block('plain',0,0,h-.142,13.452,60.114,.327,0x93a5b1,R)
  for(let i=-5;i<=5;i++)east.block('plain',0,i*5.323,h+.185,13.146,.086,.061,pale,R)
}

function longBlock(shop,[id,h,p,x,n,w,d,t],levels,body,tone,units){
  wing(shop,[id,h,p],levels,body,tone,id===189?0:2)
  const g=frame(shop,x,n,t)
  const edge=id===189?null:d/2
  // Apartment staircases appear as distinct short returns along the
  // northern edge. Separate roof panels on either side of each return.
  for(let j=0;j<units;j++){
    const u=w*((j+.5)/units-.5)
    const b=id===189?(u>22?d*.18:-d*.155):0
    g.block('plain',u,b,h-.291,3.017,3.371,1.127,0xa19e93,R)
    g.block('plain',u,b,h+.835,3.342,3.704,.157,tone,R)
    if(!edge)continue
    g.block('plain',u,edge+.18,.308,2.992,.53,h-.308,body,B)
    for(let i=0;i<levels;i++){
      const z=.63+i*(h-.781)/levels
      g.block('plain',u,edge+.461,z,1.325,.117,1.892,0x4d5a5e,B)
      for(const s of [-1,1])g.block('plain',u+s*.813,edge+.375,z-.115,.217,.298,2.253,0xe1dacf,B)
      g.block('plain',u,edge+.532,z+.789,1.362,.092,.082,0xa39786,B)
    }
  }
  if(id===191)hip(g,w-.442,d-.417,h+1.872,2.017,0xab624b)
}
function offices(shop,rows){
  const bars={
    189:[7,0xb8b9b4,0x787b7c,8],191:[7,0xc4afa1,0xa95d48,5],
    194:[5,0xaeadab,0x737675,5],237:[6,0xc8b7a6,0x969290,3],
    239:[6,0xbfae9c,0x767b75,2],307:[5,0xbab5ab,0x737470,4],
    308:[4,0xbab8b0,0x8a8b87,3],1544:[7,0xc6baae,0x767773,2],
    1547:[7,0xc9bba9,0x787c78,6],1549:[7,0xc3b8aa,0x717676,7],
    1554:[3,0xb7afa5,0x8b8b85,2],1555:[4,0xc3c0b4,0x9e9f9c,3],1556:[4,0xb8afa5,0x777878,4]
  }
  const wings={
    123:[8,0xbeb7ae,0x757778,1],127:[8,0xcbc2b0,0x7d7f7b,1],
    183:[6,0xc9c3b6,0xb7b0ac,6],185:[7,0xb9b2a4,0x93968e,3],
    200:[3,0xb7afa2,0x838179,1],263:[3,0xaea9a1,0x6a6e70,1],
    266:[3,0xe0d6be,0xcec8bb,3],1495:[4,0xc6b8a6,0x747876,17]
  }
  for(const row of rows){
    const [id]=row
    if(id===124)blueRoof(shop,row)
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
  southSchool(shop)
}
