import {frame} from './palaceCining.js'
import {courtPath} from './palaceNingGarden.js'
import {signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'
import {column,lintels,roofWall} from './jingshanFront.js'
import {glyph} from './palaceChangyin.js'
import {oval,tube} from './palaceInnerCourts.js'
import {yardRange,screen,lowCover,windowBay} from './jingshanWestLodges.js'

// Jingshan west entrance. © OpenStreetMap contributors (ODbL), ways
// 26390246, 478118221, 478118216–478118219. Beijing-3 summer and winter
// 2025. Wikimedia Commons curids 85698220 (2020 reader and ticket booth),
// 153562752, 85662705 (street), 182362921/945/956/965 (Mapillary).
// The older photos are visual references only. Opening widths, lintels,
// the hidden elevations and the interpretation of the tree cover are estimates.
const B='building',G='ground',W='wall',R='roof',pi=Math.PI,west=-pi/2
const wood=0x651e19,red=0x9b2d22,gold=0xcd9d51,stone=0xb7ada0
const grey=0x817e77,shadow=0x3a3633,blue=0x164c98,ice=0xe3e7db
const cove=0x3b6857,brick=0x666363
const kerb=[
  [-239.772,1226.714,15.314,4.502],[-239.49,1237.371,14.787,4.648],
  [-239.637,1246.623,15.639,4.955],[-239.496,1255.141,14.416,4.814],
  [-239.41,1264.278,15.172,4.323],[-239.298,1274.105,15.734,4.947],
  [-239.158,1283.657,14.936,4.472],[-239.181,1293.186,16.234,4.973],
  [-239.047,1303.611,16.511,5.113],[-238.963,1313.489,14.927,4.822],
  [-238.678,1337.317,14.959,4.983],[-238.576,1347.657,15.648,4.703]
]
export const jingshanNorthWestTrees=[
  ...kerb,
  [-261.81,1203.71,12.727,3.844],[-261.79,1213.32,14.618,4.138],
  [-261.35,1222.58,14.812,4.41],[-260.63,1231.41,13.652,4.29],
  [-259.937,1241.316,15.762,4.893],[-259.49,1250.849,14.957,4.492],
  [-259.362,1261.217,15.711,4.523],[-259.124,1272.12,13.874,4.116],
  [-258.913,1281.634,14.467,4.338],
  [-229.684,1216.093,8.35,2.613],[-229.806,1239.869,9.323,2.778],
  [-231.224,1301.738,10.49,3.759],[-231.972,1308.477,11.336,4.072],
  [-225.433,1311.886,12.583,4.418],[-218.68,1312.054,10.387,3.251],
  [-227.817,1339.077,11.415,3.954],[-218.173,1339.944,12.62,4.116],
  [-204.112,1300.247,10.133,3.255],[-200.13,1306.215,12.867,4.518],
  [-198.164,1314.448,12.883,3.881],[-190.874,1318.735,11.881,4.139],
  [-198.187,1344.273,12.572,4.127],[-202.218,1352.487,12.771,3.973],
  [-203.512,1362.874,11.489,3.781],[-200.13,1370.112,11.98,3.62],
  [-193.33,1310.128,11.482,4.206,'cypress'],[-184.869,1312.445,13.381,4.397,'pine'],
  [-179.7,1316.023,9.941,3.615],[-181.45,1306.71,11.616,4.073,'cypress'],
  [-172.741,1309.328,13.178,4.626],[-169.43,1319.503,11.471,4.116],
  [-169.312,1328.152,12.598,4.229,'cypress'],[-162.56,1322.99,12.981,4.364],
  [-156.47,1329.108,14.39,4.744],[-163.113,1334.884,13.367,4.011,'pine'],
  [-184.331,1337.554,11.562,3.877],[-179.743,1341.757,11.021,4.114],
  [-192.472,1341.786,12.369,4.19],[-185.784,1348.863,12.782,3.952],
  [-187.131,1357.19,10.89,3.754],[-178.142,1352.72,11.571,4.248,'cypress'],
  [-163.145,1350.846,12.188,4.074],[-169.45,1346.646,10.031,3.979],
  [-176.516,1363.219,12.776,4.16],[-168.201,1356.881,12.011,4.175],
  [-161.21,1364.565,13.342,4.573,'cypress']
]

// A low return wall with individually staggered grey brick courses.
// The relief is kept on the pedestrian side of the sill.
function courses(g,x,n,z,w,H){
  g.block('lime',x,n,z,w,.221,H,brick,W)
  const rows=Math.round(H/.094),h=H/rows,dx=.313
  for(let j=0;j<rows;j++){
    for(let i=0;i<=Math.ceil(w/dx);i++){
      const a=x-w/2+(i-(j%2)*.5)*dx
      const l=Math.max(x-w/2,a),r=Math.min(x+w/2,a+dx)
      if(r-l<.013)continue
      const c=[0x524e50,0x575457,0x505054,0x5a5553,0x535051][(i+j*7)%5]
      g.block('plain',(l+r)/2,n-.114,z+j*h+.004,r-l-.006,.016,h-.007,c,W)
    }
  }
}

// The photographed reader has a rounded blue casing, a black bezel,
// a narrow separate LCD and a lower blue panel with vertical lettering.
function reader(g,x,n){
  const f=frame(g,x,n,0)
  f.block('plain',0,.081,.369,.172,.148,1.218,shadow,B)
  f.block('plain',0,.029,1.006,.363,.173,.56,blue,B)
  for(const k of signs){
    f.block('plain',k*.183,.024,1.054,.056,.167,.461,blue,B)
    for(const z of [1.055,1.511]){
      const points=Array.from({length:16},(_,j)=>{
        const a=j*pi/8
        return [k*.158+.053*Math.cos(a),-.051,z+.053*Math.sin(a)]
      })
      f.face('plain',points,blue,B,points.map(([x,,h])=>[x,h]))
    }
  }
  f.block('plain',0,-.065,1.296,.38,.022,.244,0x161d27,B)
  f.block('plain',0,-.078,1.329,.278,.012,.176,0xcad5d3,B)
  glyph(f,0,-.086,1.471,.189,.026,'公园检票机',0x27333d)
  glyph(f,0,-.086,1.417,.12,.029,'2.00',0x384c5b)
  f.block('plain',0,-.068,1.039,.348,.02,.237,0x1550ab,B)
  for(const k of signs){
    f.block('plain',-.063+k*.064,-.08,1.059,.003,.007,.187,ice,B)
    f.block('plain',-.063,-.08,1.152+k*.094,.132,.007,.003,ice,B)
  }
  for(let j=0;j<3;j++)glyph(f,-.063,-.085,1.209-.059*j,.058,.054,'刷卡区'[j],ice)
  tube(f,[[.115,.071,1.021,.012],[.18,.086,.806,.012],[.128,.094,.516,.011],[.08,.055,.379,.012]],shadow,6)
}

function doorway(g){
  // Paired leaves held open, with return battens, a threshold and
  // recessed side glazing. Leave a clear passage along the centre.
  for(const k of signs){
    const f=frame(g,k*2.019,-1.33,k>0?-1.464:1.464)
    const cx=-k*.995
    f.block('plain',cx,0,.403,1.983,.185,4.351,wood,B)
    for(let j=0;j<7;j++){
      const x=cx+(j-3)*.282
      f.block('plain',x,-.111,.433,.277,.084,4.286,j%2?red:0x8b2a20,B)
      for(let i=0;i<7;i++)oval(f,x,-.157,.719+i*.601,.045,.035,.045,gold,0,6)
    }
    for(const h of [.521,1.788,3.088,4.38])f.block('plain',cx,.112,h,1.963,.104,.168,wood,B)
    const a=frame(g,k*5.161,0,0)
    a.block('plain',0,-1.164,.371,5.503,.517,4.441,wood,B)
    a.block('plain',0,-1.455,.413,5.323,.154,4.269,red,B)
    courses(a,0,-1.494,.362,5.411,1.052)
    a.block('plain',0,-1.583,1.392,5.502,.158,.102,wood,B)
    for(let j=-1;j<=1;j++){
      windowBay(a,j*1.617,-1.513,1.533,1.529,1.193,0x85291d,false)
      a.block('plain',j*1.617,-1.561,2.907,1.504,.091,1.461,0x7d2119,B)
      a.block('plain',j*1.617,-1.632,2.986,1.369,.072,1.293,red,B)
    }
    for(const x of [-2.52,-.805,.805,2.52])a.block('plain',x,-1.644,.414,.116,.138,4.213,wood,B)
    const inner=frame(g,k*5.161,-.896,pi)
    courses(inner,0,-.099,.367,5.397,.943)
    for(let j=-1;j<=1;j++)windowBay(inner,j*1.61,-.075,1.493,1.471,1.272,red,true)
  }
  for(const x of [-1.949,-.682,.671,1.954]){
    g.block('plain',x,-1.862,.369,.166,.16,.716,0x524e4a,B)
    g.block('slab',x,-1.862,.369,.282,.277,.094,stone,G,1.09)
  }
  reader(g,-1.946,-2.18)
  reader(g,.667,-2.18)
  for(const x of [-1.299,.028,1.312])
    g.block('plain',x,-.336,.372,.995,4.283,.008,0xa1392c,G)
}

function gate(shop){
  // Long axis 19.97 m north/south. The west face points to the street.
  const g=frame(shop,-201.557,1327.034,west-.0278)
  g.block('base',0,0,.097,19.517,11.363,.174,0xb7a993,B,1.831)
  g.block('slab',0,0,.271,19.643,11.506,.098,0xd9cfc1,G,1.161)
  for(const k of signs){
    g.block('slab',0,k*5.991,.162,13.21,.612,.117,0xbbafa1,G,1.261)
    g.block('slab',0,k*6.488,.119,13.36,.391,.069,0xc8baaa,G,1.104)
    g.block('plaster',k*8.911,.139,.379,2.107,8.142,5.382,0xb05d44,W)
    g.block('base',k*8.911,.139,.37,2.223,8.249,.771,0x978c80,W)
    g.block('plain',k*9.793,0,5.426,.342,8.676,.471,wood,W)
    for(const x of [-7.711,-2.489,2.489,7.711])column(g,x,k*3.823,.365,5.871,.257)
    lintels(g,15.464,k*3.823,5.619,3)
    g.block('plain',0,k*4.268,4.723,16.165,.12,.066,cove,B)
    for(const x of [-7.711,-2.489,2.489,7.711]){
      if(k>0)g.block('tieLower',x,0,5.217,.437,8.283,.442,0xddceaa,B,2.303)
      g.block('plain',x,k*4.233,5.657,.191,1.282,.221,wood,B)
    }
  }
  g.block('tie',0,-1.223,4.724,16.016,.628,.593,0xe4d09f,B,5.342)
  g.block('rafter',0,0,6.087,19.645,10.349,.343,0xa7735b,R,2.084)
  g.block('plain',0,0,6.42,20.057,10.741,.169,wood,R)
  palaceRoof(g,0,0,21.672,12.431,6.57,3.976,14.581,0,1,false,true)
  doorway(g)
}

function lodges(shop){
  // 478118221 wraps three sides of a recess. The apparent 21.2 m
  // volume conflicts with the road silhouettes and the short roof
  // shadows. Three independently pitched runs meet at the shoulders.
  const a=frame(shop,-225.318,1237.351,-.012)
  a.block('court',0,0,.153,21.792,44.231,0,0xb3aa9a,G,1.192)
  yardRange(a,-.079,-12.427,pi+.003,17.281,11.241,3.917,5.853,6,2,0x696864,0xc0b19a)
  yardRange(a,.092,11.544,-.003,17.482,12.919,4.166,6.319,6,3,0x545758,0xada28c)
  yardRange(a,4.24,-.819,west+.004,11.974,8.999,3.65,5.197,4,2,0x616260,0xb9aa97)
  a.block('path',-5.314,-2.232,.177,10.634,1.824,0,0xd1c4b2,G,1.121)
  a.block('path',-2.935,-.704,.179,1.55,12.319,0,0xcbbca8,G,1.173)
  a.block('slab',-4.321,2.402,.158,1.968,1.418,.283,0x9c8e7e,G,1.41)
  a.block('plain',-4.321,2.402,.442,1.796,1.278,.012,0x534535,G)
  shop.block('court',-226.211,1279.473,.158,20.796,43.69,0,0xbab0a3,G,1.113)
  // Separate gaps between the eaves survive in both images.
  yardRange(shop,-226.425,1261.947,-.021,17.73,6.333,3.124,4.682,6,2,0x60615c,0xc2b199)
  yardRange(shop,-226.375,1270.658,pi-.009,17.415,7.186,3.168,4.701,5,2,0x626662,0xb6a38f)
  yardRange(shop,-226.039,1281.012,-.018,16.707,7.839,3.309,4.774,5,1,0x696861,0xb2a592)
  yardRange(shop,-226.057,1292.794,pi-.021,17.526,10.683,3.677,5.551,6,3,0x585952,0xc0b49c)
  for(const n of [1256.84,1266.071,1275.61,1286.073,1299.883])
    shop.block('path',-226.297,n,.174,20.779,1.279,0,0xd8c3a6,G,1.297)
  lowCover(shop,-225.588,1345.806,10.399,5.673,3.144,0xb9b6aa,.294,5)
  screen(shop,-219.83,-207.451,1344.78,2.316,0x998d80)
}

function street(shop){
  const f=frame(shop,-236.598,1258.373,west-.009)
  screen(f,-43.659,43.666,0,3.504,0xa14636)
  screen(shop,-236.218,-216.702,1302.039,3.39,0x9e4938)
  // The existing paving strip from the south ends at n=1248.867.
  shop.block('path',-212.522,1278.397,.146,6.555,59.251,0,0xbba78e,G,1.429)
  shop.block('slab',-209.485,1278.397,.154,.337,59.251,.065,grey,G,1.316)
  const kerbWay=frame(shop,-238.13,1283.674,west-.009)
  kerbWay.block('path',0,0,.161,133.117,4.347,0,0xc3b8a4,G,1.31)
  kerbWay.block('slab',0,-2.247,.119,133.119,.22,.11,stone,G,1.42)
  for(const [x,n] of kerb){
    shop.block('slab',x,n,.165,1.517,1.567,.103,grey,G)
    shop.block('plain',x,n,.27,1.317,1.309,.025,0x5b523f,G)
  }
  for(const [x,n] of [[-240.139,1231.371],[-239.817,1274.974],[-239.568,1316.121]]){
    shop.drum('plain',x,n,.205,.153,.104,1.051,0x454644,B,10)
    shop.drum('plain',x,n,1.251,.081,.054,7.494,0x75776e,B,10)
    tube(shop,[[x,n,8.713,.058],[x-.093,n,8.944,.055],[x-.283,n,9.082,.05],
      [x-1.828,n,9.293,.046],[x-2.103,n,9.24,.052]],0x727571,8)
    oval(shop,x-2.329,n,9.223,.464,.194,.101,0x6c7068)
    oval(shop,x-2.329,n,9.139,.431,.175,.061,0xe1decb)
  }
  // At the ticket entrance the park wall bends toward the end bays.
  const ends=[
    [[-208.925,1215.32],[-207.334,1239.313],[-207.213,1307.803],
      [-203.615,1312.661],[-203.061,1318.209]],
    [[-202.881,1336.013],[-206.961,1345.112],[-206.351,1371.033]]
  ]
  for(const line of ends)for(let i=1;i<line.length;i++)roofWall(shop,line[i-1],line[i])
  shop.block('path',-204.044,1251.33,.165,4.489,99.213,0,0xcebb9f,G,1.126)
  const p=frame(shop,-221.058,1327.471,-.0231)
  p.block('court',0,0,.159,30.171,26.291,0,0xc5b8a6,G,1.317)
  p.block('path',-.312,.026,.168,28.358,9.43,0,0xd4c9b9,G,1.242)
  for(const k of signs){
    p.block('slab',-.09,k*5.058,.169,28.156,.313,.057,0xb2a89c,G,1.251)
    p.block('slab',-3.208,k*11.646,.166,20.128,.441,.215,grey,G,1.336)
    for(let i=0;i<5;i++){
      p.drum('plain',-13.73+i*2.191,k*6.223,.158,.088,.078,.749,shadow,B,8)
      p.drum('plain',-13.73+i*2.191,k*6.223,.832,.088,.091,.054,stone,B,8)
    }
  }
  shop.block('court',-184.636,1326.527,.153,22.734,12.53,0,0xc7b698,G,1.148)
  for(const line of [
    [[-176.453,1329.128],[-174.228,1335.197],[-169.195,1342.061],
      [-163.754,1345.402],[-152.461,1351.019],[-145.935,1358.59]],
    [[-176.13,1323.154],[-174.486,1319.312],[-177.088,1311.381],
      [-182.437,1301.757],[-183.772,1296.612],[-183.249,1289.343]],
    [[-195.191,1369.283],[-192.214,1376.691],[-185.373,1379.605],[-164.327,1383.04]]
  ])for(let j=1;j<line.length;j++)courtPath(shop,line[j-1],line[j],j===1?3.684:2.894,.165+.001*j)
  shop.block('path',-195.31,1351.892,.16,3.588,40.441,0,0xc9b99d,G,1.516)
}

export function buildJingshanNorthWest(shop){
  street(shop)
  lodges(shop)
  gate(shop)
}
