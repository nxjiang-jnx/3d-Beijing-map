import {frame} from './palaceCining.js'
import {wing} from './westCongressRooms.js'
import {courtyardWing} from './westJingshanWindows.js'
import {block,hip,courtWall} from './westCoreRooms.js'

// Beijing-3 summer and winter, tile 1_-1_-1. The inner court of 379,
// split ridge of 449 and equipment pads are interpreted from the winter
// image. Heights from the source are uncertain among dense tree canopies.
// https://www.sohu.com/a/436963272_114988 (grey roof and column details)
// https://peking.bjd.com.cn/content/s64b5f539e4b03d11a64d70b8.html
const B='building',R='roof',pale=0xc5c0b4
const corners={
  450:[1,0xc1b8a7,0xb3afa7,2],
  465:[1,0xb6b2ac,0x83939d,2],
  555:[1,0xc8c2b7,0xc8c3b6,2],
  556:[1,0xbdbbb5,0xb3afa7,2],
  362:[1,0xa09f98,0x727570,6],
  439:[1,0xa9aaa4,0x787974,2],
  458:[3,0xd3c8b6,0xc7c4ba,4],
  459:[3,0xc8c7bc,0x91928d,3],
  464:[3,0xb0a99f,0x8c8b84,4],
  499:[1,0x96948d,0x686a6b,5],
  505:[1,0xa49f93,0x6a6d69,1],
  529:[3,0xd4d1c8,0xb7b7b2,5],
  546:[3,0xb6b2a7,0x80807d,3],
  587:[4,0xbbb6aa,0xa39f98,1],
  677:[4,0xd5caba,0xb8b3a9,9]
}
function plant(shop,x,n,w,d,a,z,h){
  const f=frame(shop,x,n,a)
  f.block('plain',0,0,z-.29,w,d,h+.29,0xa5a399,R)
  f.block('slab',0,0,z+h,w+.15,d+.14,.158,0xc2bfb2,R)
  for(const k of [-1,1])for(let i=0;i<3;i++)
    f.block('plain',0,k*d*.5,z+.17+i*.18,w*.698,.084,.079,0x6c6c65,B)
}

function northCourt(shop,house){
  // Keep the depressed inner square and the narrow east return clear.
  wing(shop,[379,13.1,[[-294.707,1625.401],[-266.191,1627.62],[-267.917,1648.71],[-296.334,1646.487]]],
    3,0xb6b0a2,0x9b9891,0,false,[[-289.17,1631.746],[-290.03,1641.93],[-274.22,1643.18],
      [-273.878,1638.854],[-279.696,1638.389],[-279.251,1632.521]])
  plant(shop,-285.94,1644.414,4.152,2.632,.078,13.1,1.175)
  plant(shop,-271.493,1635.093,6.419,3.553,.077,13.1,1.338)
  const f=frame(shop,-281.348,1637.021,.07766)
  f.block('slab',0,0,.148,18.178,13.927,.068,0xb8b3a9,'ground',1.371)
  f.block('grass',-3.726,-.29,.216,3.191,5.381,.22,0x8b9a74,'green')
  f.block('plain',0,-11.282,3.31,6.754,1.537,.326,0x76736c,B)
  // A blue-grey addition occupies the shallow triangular yard to the north.
  house(shop,[379,-279.529,1654.172,8.133,4.307,.027,3.389,'b','wdw',0x7d98a3])
}

function longRidges(shop,house){
  // 449's 16.7 m raster sample sits on three visible roof sections.
  // Their north shadows resemble those of the opposite low courtyards.
  house(shop,[449,-389.155,1440.255,18.606,10.445,-.04793,5.921,'t','wwdwdw',0x666a69])
  house(shop,[449,-378.365,1439.713,2.871,9.101,-.04793,4.631,'f','d',0x9b998c])
  house(shop,[449,-372.367,1439.422,8.979,10.392,-.04793,5.713,'t','wdw',0x5a5f60])
  // 541. The broad uninterrupted dark roof and parapet are visible in
  // both seasons. No opening through this roof is discernible.
  const f=block(shop,-281.788,1515.921,30.63,20.902,-.02843,11.2,3,
    0xaca99f,0x707473,[8,6,8,5],[1,2],0,null,[0xe1ded2,0x424e51,.921,.635,.67])
  for(const s of [-1,1]){
    f.block('plain',0,s*10.385,10.984,30.643,.209,.429,0x777775,R)
    f.block('plain',s*15.239,0,10.986,.205,20.649,.429,0x777775,R)
  }
  for(const [x,n]of [[-12.137,-5.149],[-10.554,2.72],[5.107,3.925],[10.602,3.854]]){
    f.block('plain',x,n,10.937,.899,.824,.534,0x777671,R)
    f.block('plain',x,n,11.471,1.141,.998,.096,0x989790,R)
  }
  const door=frame(f,15.352,-1.732,Math.PI/2)
  door.block('plain',0,-.634,3.206,5.127,1.444,.28,0x666b67,B)
  for(const s of [-1,1])door.block('plain',s*2.271,-.994,.137,.207,.211,3.077,pale,B)
}

// Small buildings along the wooded east side. The two southern footprints
// are nearly hidden in winter too. Keep the sides open under those roofs.
function garden(shop,house){
  house(shop,[332,-313.151,1703.385,14.912,8.009,.00574,4.357,'t','wwdww',0x6b7070])
  house(shop,[385,-316.337,1670.938,11,7.2,-.04147,4.267,'t','wdw',0x6a6a62])
  house(shop,[386,-315.489,1685.402,15.539,7.424,1.60015-Math.PI,4.2,'t','wdww',0x636763])
  house(shop,[575,-348.678,1591.48,15.071,9.081,1.06856,4.792,'t','wwdww',0x76787b])
  for(const [x,n,w,d,a]of [[-334.164,1648.959,8.629,7.405,-.018],
    [-360.21,1504.932,6.129,5.544,-.15208],[-361.645,1548.763,6.226,4.395,-.32201]]){
    const f=frame(shop,x,n,a),h=4.218,rise=1.124
    f.block('slab',0,0,.112,w,d,.271,pale,B,1.418)
    for(const s of [-1,1]){
      for(const j of [-1,1])f.drum('plain',s*(w/2-.571),j*(d/2-.56),.383,.114,.11,h-rise-.392,0x83382c,B,9)
      f.block('plain',0,s*(d/2-.56),h-rise-.407,w-.88,.316,.263,0x365458,B)
      f.block('plain',s*(w/2-.571),0,h-rise-.412,.298,d-.789,.274,0x435e5e,B)
    }
    hip(f,w-.556,d-.531,h,rise,0x585e60)
  }
}

// Tie the detached portions of the hutongs back to the masonry along
// the lanes. Short gaps at the gates and cross lanes remain accessible.
function gardenEdges(shop){
  const walks=[
    [[-290.82,1694.65],[-290.48,1677.44],[-290.73,1674.49]],
    [[-267.59,1705.67],[-267.94,1693.66]],
    [[-293.88,1658.18],[-297.16,1646.95]],
    [[-264.854,1657.49],[-264.51,1643.816],[-264.23,1628.41]],
    [[-296.32,1612.49],[-296.18,1592.491],[-282.51,1591.122]],
    [[-289.67,1594.61],[-289.28,1573.27],[-278.12,1573.57]],
    [[-294.55,1562.17],[-294.16,1547.278],[-270.164,1547.256]],
    [[-259.702,1544.457],[-259.941,1529.89],[-269.556,1530.172]],
    [[-302.519,1509.931],[-302.694,1493.689],[-297.672,1493.698]],
    [[-262.834,1504.961],[-262.82,1491.771]],
    [[-258.831,1481.872],[-258.633,1460.076]],
    [[-387.969,1412.781],[-397.401,1413.343]],
    [[-354.623,1402.102],[-354.63,1385.023],[-340.896,1385.14]],
    [[-321.792,1429.808],[-324.443,1429.952],[-324.679,1418.442]],
    [[-334.196,1413.453],[-334.573,1405.62],[-328.059,1405.382]],
    [[-422.37,1387.983],[-427.682,1388.173],[-427.78,1374.459],[-414.582,1374.272]],
    [[-410.17,1353.193],[-414.027,1353.115]],
    [[-391.484,1352.983],[-387.239,1352.884]],
    [[-324.717,1360.113],[-325.109,1370.38],[-341.389,1370.627]],
    [[-290.948,1413.407],[-291.196,1406.86]],
    [[-256.971,1434.716],[-256.979,1402.883]],
    [[-412.108,1267.282],[-412.313,1257.355],[-420.765,1257.31]],
    [[-441.173,1266.531],[-441.863,1232.448]],
    [[-401.897,1257.246],[-402.23,1232.482]]
  ]
  for(const path of walks)for(let j=1;j<path.length;j++){
    const [x,n]=path[j-1],[u,v]=path[j],w=Math.hypot(u-x,v-n)
    courtWall(shop,(x+u)/2,(n+v)/2,w,Math.atan2(v-n,u-x),null,2.274)
  }
}

export function westLodges(shop,returns,house){
  gardenEdges(shop)
  for(const row of returns)if(!courtyardWing(shop,row))wing(shop,row,...corners[row[0]])
  for(const row of [
    [-372.14,1395.131,6.941,3.941,-.033,12.5,1.351],
    [-332.884,1378.457,4.681,4.314,.011,10.4,1.103],
    [-392.125,1377.918,6.223,3.274,.03,9.9,.961],
    [-265.864,1421.394,5.514,4.431,-.065,9.6,1.483],
    [-280.793,1419.826,3.284,1.889,-.065,9.6,1.014],
    [-267.118,1453.966,5.768,3.747,-.011,9.9,1.142],
    [-315.449,1584.972,4.965,3.451,-.138,16.4,.932],
    [-431.051,1280.798,6.617,4.911,-.01,13.2,1.188]
  ])plant(shop,...row)
  const corner=frame(shop,-256.073,1447.182,1.56)
  corner.block('plain',0,-.729,3.126,6.515,1.651,.367,0x787973,B)
  for(const s of [-1,1]){
    corner.block('plain',s*3.017,-1.158,.127,.291,.289,3.064,pale,B)
    corner.block('plain',s*8.11,-.227,.339,.483,.636,9.113,pale,B)
  }
  for(let j=0;j<3;j++)corner.block('slab',0,-.417-j*.389,.079,6.153,.8,.327-j*.094,pale,B)
  northCourt(shop,house)
  longRidges(shop,house)
  garden(shop,house)
  for(const [x,n,w,a,j]of [
    [-304.94,1379.86,6.06,.014,null],[-305.21,1388.195,9.671,.011,null],
    [-374.118,1432.897,10.711,-.043,2.31],[-389.134,1425.411,10.221,1.532,null],
    [-363.331,1405.566,11.188,1.53,0],[-311.96,1570.995,9.918,1.44,null],
    [-308.353,1575.853,4.979,-.143,null],
    [-396.417,1320.317,5.126,-.032,null]
  ])courtWall(shop,x,n,w,a,j)
}
