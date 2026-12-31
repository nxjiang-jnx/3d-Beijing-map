import {frame} from './palaceCining.js'
import {block,hedge} from './westCoreRooms.js'
import {courtPath} from './palaceNingGarden.js'
import {ballCourt} from './westLakeGate.js'

// © OpenStreetMap contributors, ODbL. gardens7/-1_1, BJ-3 2025.
// Open courts, round edges and bands of colour follow the aerials.
// The rotunda glazing, heights of low roof plant and hidden facades
// have no measured street elevations and remain interpretive.
const N=Math.PI,E=N/2,B='building',R='roof',light=0xd6d0c0
function wing(shop,x,n,w,d,a,h,k=2,roof=0x918d80,rise=0,paint=light,gear=null){
  const num=Math.max(2,Math.round(w/3.419)),ends=Math.max(0,Math.round(d/4.084)-1)
  return block(shop,x,n,w,d,a,h,k,paint,roof,[num,ends,num,ends],[0,Math.floor((num-1)/2)],rise,gear)
}

function twinCourts(shop){
  const g=frame(shop,-1077.181,-924.731,-.0694)
  for(const [y,d,n] of [[40.033,20.354,0],[.426,18.721,0],[-40.277,19.854,N]]){
    const end=wing(g,0,y,36.213,d,n,18.867,4,0x667474,3.163)
    end.block('plain',0,-d/2-.119,14.912,36.546,.528,.266,0xb4a696,B)
  }
  for(const [y,length] of [[19.821,20.109],[-19.657,21.397]]){
    g.block('grass',0,y,.146,17.197,length,0,0xb6cf9a,'green')
    for(const side of [-1,1]){
      const x=side*13.618
      const f=wing(g,x,y,length,8.973,side*E,18.786,4,0x677271,2.981)
      f.block('plain',0,-4.753,15.082,length+.15,.366,.192,0xc5b8a6,B)
    }
  }
  g.block('court',0,-56.341,.137,38.672,12.177,0,0xd5ceb7,'ground',1.708)
}

function rotunda(shop){
  // 523787974, 东绒线七十八号. The two bars are offset by a full bay.
  const g=frame(shop,-1049.688,-1037.923,-.036)
  wing(g,-16.489,5.432,32.328,12.819,0,12.286,3,0x727475,1.467,0xc0b19f)
  wing(g,16.418,-6.204,32.084,10.768,N,12.471,3,0x727475,1.582,0xc6b7a3)
  wing(g,26.383,-14.323,12.196,5.726,0,11.859,3,0x737475,1.079,0xc6b7a3)
  const r=11.227
  g.drum('base',0,0,.101,r+.178,r+.178,.653,0x93877c,B,58)
  g.drum('plain',0,0,.754,r,r,12.725,0xcabda7,B,58)
  for(let i=0;i<3;i++){
    const z=.755+i*4.123
    for(let j=0;j<29;j++){
      const f=frame(g,0,0,2*N*j/29)
      f.block('plain',0,-r-.04,z+.613,1.862,.113,2.718,0x45575d,B)
      for(const p of [-1,0,1])f.block('plain',p*.903,-r-.134,z+.609,.074,.106,2.735,0xb9bfb4,B)
      f.block('plain',0,-r-.131,z+2.775,1.884,.127,.078,0xe4dcca,B)
    }
    g.drum('plain',0,0,z+3.783,r+.212,r+.217,.193,0xb3a691,B,58)
  }
  g.drum('plain',0,0,13.477,r+.421,r+.417,.343,0x666767,R,64)
  g.drum('plain',0,0,13.82,r+.415,8.683,1.172,0x6e7275,R,64)
  for(const side of [-1,1])g.block('slab',side*4.311,-.545,14.992,3.416,7.57,1.187,0xa29c90,R)
  g.drum('plain',0,0,14.997,2.703,1.447,.764,0x59615d,R,32)
  g.block('slab',0,-12.353,3.841,7.641,3.638,.372,0xbbae98,B)
  for(const s of [-1,1])g.block('base',s*3.456,-13.621,.133,.348,.346,3.708,light,B)
}

function campus(shop){
  // Northern end of the athletics ground. Several small detections
  // 1367–72, 1379–83, 1386–87 lie on continuous roofs, track or paving.
  shop.block('court',-793.535,-1298.839,.162,77.174,56.102,0,0xbcb5aa,'ground',1.711)
  const high=wing(shop,-808.616,-1294.387,41.718,19.277,.0082,14.133,4,0xc4c0b3,0,light,
    [[-10.931,2.083,4.416,4.151,1.634],[[12.826,1.944,3,0]],[[1.542,-1.621,12.241,.621]]])
  high.block('plain',.0,-9.703,11.992,42.029,.419,.259,0xa4a39b,B)
  // 1370 straddles the north building's western drip line and hedge.
  high.block('plain',-21.399,0,13.52,1.15,19.489,.513,0xb5aea1,R)
  // 1368 is the courtyard return. 1386 lies on the full width of the
  // western wing including its parapet, not on the transverse passage.
  wing(shop,-821.312,-1318.461,13.697,15.889,E,14.144,4,0xbabaad)
  wing(shop,-803.669,-1315.626,19.338,7.404,0,14.159,4,0xbab7aa)
  wing(shop,-824.765,-1307.858,8.915,7.768,.001,6.11,2,0xb4b6ac)
  wing(shop,-814.674,-1309.825,11.353,4.389,.001,5.574,1,0xb9b7ae)
  shop.block('grass',-801.241,-1307.65,.199,14.559,6.92,.023,0xa7b985,'green')
  // Across grid 1_-2_3. The south end is straight in both seasonal
  // images. Detections 1384 and 1425 straddle the blue court surface.
  const g=frame(shop,-770.938,-1300.188,.0034)
  const bx=(x,n,z,w,d,h,col)=>g.block('plain',x,n,z,w,d,h,col,'ground')
  bx(0,-39.31,.172,33.292,78.62,.004,0xac715d)
  bx(0,-31.67,.176,22.11,63.34,.004,0x7f9555)
  for(let j=0;j<5;j++)bx(0,-3.88-j*8.031,.18,21.991,3.972,.002,0x728a49)
  const arc=(r,t,z,color)=>{
    const p=(i,u)=>[Math.cos(N*i/42)*u,Math.sin(N*i/42)*u,z]
    for(let i=0;i<42;i++){
      if(r)g.quad('plain',[p(i,r),p(i+1,r),p(i+1,r+t),p(i,r+t)],color,'ground')
      else g.face('plain',[p(i,0),p(i,r+t),p(i+1,r+t)],color,'ground')
    }
  }
  arc(0,16.646,.176,0xac715d)
  arc(0,11.055,.179,0x748e4f)
  for(let j=0;j<5;j++){
    const r=11.335+j*1.242
    arc(r,.087,.184,0xe6d1be)
    for(const k of [-1,1])bx(k*r,-38.868,.18,.086,77.736,.004,0xe6d1be)
  }
  for(const y of [-1.3,-20.18,-38.689])bx(0,y,.182,21.218,.103,.003,0xd4d29d)
  for(const k of [-1,1])bx(k*10.578,-20,.182,.095,37.518,.003,0xd4d29d)
  bx(0,-56.641,.18,18.929,31.925,.004,0x697898)
  ballCourt(frame(g,0,-56.641,E),29.872,16.845,0x778bb9)
  for(let j=0;j<8;j++)hedge(shop,-824.066+j*4.964,-1278.675,3.393,1.394)
  courtPath(shop,[-830.763,-1273.148],[-761.735,-1274.511],4.153,.187)
}

function folds(shop){
  // Measured U, L and shallow offset plans.
  const u=frame(shop,-809.63,-1240.689,-.0043)
  wing(u,0,10.844,42.227,11.981,0,14.615,4,0xa09b91)
  wing(u,-14.922,-5.261,20.184,12.374,E,14.428,4,0xa39e93)
  wing(u,14.478,-5.957,21.637,13.231,-E,14.484,4,0x919182)
  u.block('court',0,-6.621,.151,16.121,22.861,0,0xc6baab,'ground')
  u.block('plain',.284,-1.984,3.774,8.462,2.162,.313,0x88877e,B)
  wing(shop,-649.736,-1242.944,52.819,10.439,-.083,12.61,3,0x707775,2.187)
  wing(shop,-672.496,-1224.014,25.755,9.412,1.4877,12.452,3,0x7e807c,2.128)
  wing(shop,-601.102,-1282.104,24.171,8.398,-.0831,6.867,2,0x846e59,1.381)
  wing(shop,-638.156,-1261.035,28,8.8,-.0415,10.519,3,0x717984,1.414)
  wing(shop,-662.853,-1258.058,17.14,13.618,-.0941,10.728,3,0x807e75,2.588)
  wing(shop,-650.873,-1279.273,55.435,11.038,-.1264,6.313,1,0x606362,2.487)
  wing(shop,-646.063,-1318.116,13.424,10.348,-.035,10.371,3)
  wing(shop,-648.707,-1328.646,11.494,8.483,1.536,10.317,3)
  wing(shop,-679.031,-1322.701,10.596,7.857,-.14,6.34,1,0x666861,1.48)
  wing(shop,-669.311,-1316.83,21.804,7.414,1.431,6.397,1,0x6b6d64,1.506)
  wing(shop,-672.467,-1302.827,15.342,5.554,-.1398,5.331,1,0x75766c,1.375)
  wing(shop,-659.047,-1309.821,12.39,3.75,-.141,5.342,1,0x77776c,.953)
  wing(shop,-719.847,-1313.558,30.56,6.694,1.278,5.492,1,0x626462,1.511)
  wing(shop,-739.9,-1309.102,29.032,4.73,-.2815,5.479,1,0x77736a,1.197)
  const g=frame(shop,-877.765,-992.362,-.0415)
  wing(g,0,-5.652,30.69,5.57,N,8.395)
  wing(g,-9.072,2.802,12.543,11.232,0,8.372)
  wing(g,7.378,1.786,15.686,9.235,0,7.884)
  for(const [x,n,w,d,a,h,r] of [[-974.041,-980.858,36.1,10.801,-.047,9.7,1.729],
    [-930.438,-1159.322,31.705,10.602,-.0226,8.6,1.982],
    [-880.945,-1107.487,27.602,10.601,1.5402,9,1.893],
    [-906.963,-1077.224,50.761,10.612,-.0888,7.6,1.833],
    [-930.452,-1098.217,25.341,12.719,.0138,6.4,1.432],
    [-929.099,-1259.677,42.345,8.529,.0406,7.6,1.673],
    [-917.317,-1280.82,22.171,10.623,.0263,7.7,1.934]])
    wing(shop,x,n,w,d,a,h,2,x===-974.041?0x936e58:0x726e65,r)
  shop.block('court',-976.847,-951.259,.146,43.823,33.184,0,0xb8ac95,'ground')
  ballCourt(frame(shop,-976.714,-953.976,-.0415),28.019,15.217)
  hedge(shop,-946.328,-946.614,24.399,4.132,.036)
}

export function districtBlocks(shop){
  twinCourts(shop)
  rotunda(shop)
  campus(shop)
  folds(shop)
}
