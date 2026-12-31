import {frame} from './palaceCining.js'
import {block,hedge,courtWall} from './westCoreRooms.js'
import {house} from './westJingshanStreet.js'
import {fence} from './westXinhuaCourts.js'
import {courtyardRoofs} from './westXinhuaBounds.js'

// BJ-3 2025 summer and winter. No inferred tenant names. The narrow
// courtyards of East Pine Alley have small sheds along the party walls.
// Parking counts, gates, bay spacing and canopy finishes are estimates.
const B='building',R='roof',W='wall',E=Math.PI/2,both=[-1,1]
const steel=0x606762,light=0xc2bdb3
function parking(g,x,n,count,a,reverse=false){
  const f=frame(g,x,n,a+(reverse?Math.PI:0)),width=count*2.538
  f.block('plain',0,0,.142,width+.129,5.397,.013,0x888881,'ground')
  f.block('plain',0,2.483,.155,width,.11,.012,0xd5d0bd,'ground')
  for(let i=0;i<=count;i++){
    const u=width*(i/count-.5)
    f.block('plain',u,0,.155,.094,5.042,.011,0xd5d0bd,'ground')
    if(i<count)f.block('plain',u+1.269,1.938,.155,1.152,.201,.147,0xb1a987,'ground')
  }
}
function stand(g,w,count,panel){
  g.block('plain',0,-.284,.15,w,.629,2.277,0x435559,B)
  g.block('plain',0,-.385,2.425,w,.812,.524,panel,B)
  g.block('plain',0,-.531,2.949,w+.063,1.214,.123,steel,R)
  for(let j=0;j<count;j++){
    const u=w*((j+.5)/count-.5),pitch=w/count
    g.block('plain',u-pitch/2,-.617,.175,.166,.261,2.265,light,B)
    g.block('plain',u,-.653,1.994,pitch,.115,.083,light,B)
    g.block('plain',u,-.665,.185,.074,.127,1.809,light,B)
    if(j%3===1)for(const k of both)g.block('plain',u+k*.123,-.759,.981,.036,.089,.531,light,B)
    else g.block('plain',u,-.684,.163,pitch-.169,.131,.433,0x928c7e,B)
  }
}
function market(shop){
  stand(frame(shop,-1126.048,-1434.993,-.017),20.226,7,0x61453a)
  stand(frame(shop,-1101.552,-1435.489,-.032),26.205,9,0x505d60)
  stand(frame(shop,-1162.548,-1397.951,-E+.011),36.943,12,0x61534a)
  for(const [x,n,w,a,gate]of [
    [-1121.136,-1316.133,74.89,-.009,5.286],[-1133.846,-1333.196,23.162,E-.014,null],
    [-1150.436,-1356.631,20.242,-.017,2.145],[-1104.567,-1357.917,26.531,.013,null],
    [-1149.818,-1391.669,14.499,.006,-3.898],[-1153.955,-1407.367,18.191,E,null],
    [-1129.314,-1400.646,19.776,E-.01,2.791],[-1082.888,-1406.89,53.036,E-.024,null],
    [-1092.561,-1386.329,9.72,.006,1.272],[-1116.694,-1387.327,4.579,E,null]
  ])courtWall(shop,x,n,w,a,gate,2.217)
  courtWall(shop,-1236.337,-1694.574,11.276,.092,-1.274)
  courtWall(shop,-1238.763,-1713.267,31.14,.024,6.542)
  courtWall(shop,-1256.347,-1692.617,44.61,E-.046)
}
function avenue(shop){
  parking(shop,-1114.151,-1516.729,25,-.014)
  parking(shop,-1105.889,-1530.522,21,-.013,true)
  parking(shop,-1113.967,-1536.246,24,-.013)
  shop.block('court',-1115.342,-1547.711,.125,19.026,13.772,.019,0xbbb2a3,'ground',1.496)
  shop.block('court',-1151.929,-1587.246,.125,19.451,12.151,.028,0xb2ac9c,'ground',1.135)
  shop.block('court',-1385.611,-1430.001,.125,18.037,20.635,.027,0xb4b2a9,'ground',1.274)
  for(const k of both){
    const x=-1385.611+k*8.118
    hedge(shop,x,-1430.68,1.482,11.579)
    fence(shop,-1385.611+k*17.649,-1438.426,17.379,0,1.245)
    for(const y of [-1425.869,-1435.734]){
      shop.drum('plain',x,y,.154,.161,.151,3.139,steel,W,10)
      shop.drum('plain',x,y,3.293,.356,.351,.477,0xdcd4b2,W,10)
    }
  }
  fence(shop,-1144.037,-1545.417,16.966,.016,1.144)
  fence(shop,-1093.555,-1546.206,21.141,.016,1.144)
  hedge(shop,-1073.585,-1547.729,12.98,2.274)
  parking(shop,-1284.559,-1347.827,18,-.016)
  parking(shop,-1402.594,-1330.211,9,-.014,true)
  parking(shop,-1402.552,-1340.52,9,-.014)
  fence(shop,-1400.571,-1348.976,29.971,.009)
  courtWall(shop,-1510.874,-1355.657,59.157,.017,18.56)
  courtWall(shop,-1534.096,-1341.662,26.312,E-.021)
  courtWall(shop,-1449.63,-1355.134,49.674,.019,-13.213)
}
function garden(shop){
  const lane=frame(shop,-1494.583,-1769.257,.041)
  lane.block('court',0,0,.14,137.64,7.246,.014,0xbab299,'ground',1.622)
  for(const side of both){
    lane.block('plain',0,side*3.678,.156,137.673,.198,.102,0xada897,'ground')
    for(const x of [-57.749,-33.723,-11.381,11.417,32.591,54.111]){
      const f=frame(lane,x,side*9.194,.062)
      f.block('grass',0,0,.141,14.876,9.476,.019,0x9baa7b,'green',3.696)
      hedge(f,0,-side*4.573,12.553,.816)
      for(const k of both){
        f.block('plain',k*3.446,-side*5.34,.191,2.181,.444,.362,0x787269,B)
        f.block('plain',k*3.446,-side*5.341,.553,2.224,.513,.074,0x856449,B)
      }
    }
  }
  for(const [x,n,w,d]of [[-1544,-1703,16.119,9.618],[-1513.428,-1702,12.814,8.61],
    [-1485.57,-1702.472,14.642,11.189],[-1452.814,-1700.685,16.135,11.681]]){
    const f=frame(shop,x,n,.037)
    f.block('grass',0,0,.134,w,d,.029,0x9ea97f,'green',3.18)
    for(const k of both)hedge(f,0,k*d*.494,w,.698)
  }
  fence(shop,-1581.779,-1735.217,166.943,E-.016,1.663)
  for(const [x,n]of [[-1544.16,-1692.41],[-1491.695,-1704.516],[-1448.857,-1694.285]]){
    shop.drum('plain',x,n,.123,3.166,3.166,.291,0xb7ad99,'ground',18)
    shop.drum('grass',x,n,.414,2.816,2.816,.208,0x849367,'green',18)
  }
  const dome=frame(shop,-1419.329,-1765.213,0)
  for(let j=0;j<22;j++){
    const f=frame(dome,0,0,j*Math.PI/11)
    f.block('plain',0,-4.353,.763,1.149,.146,3.195,0x536870,B)
    f.block('plain',.614,-4.354,.435,.132,.237,4.469,0x929187,B)
    f.block('plain',0,-4.484,3.963,1.305,.231,.156,light,B)
  }
}
function north(shop){
  parking(shop,-1360.127,-977.669,13,-.022,true)
  parking(shop,-1273.324,-1138.697,9,-.026)
  parking(shop,-1272.664,-1152.176,9,-.016,true)
  parking(shop,-1280.668,-1200.773,20,-.064)
  parking(shop,-1383.778,-1082.482,19,-.012)
  parking(shop,-1490.077,-1011.72,20,-.01)
  for(const [x,n,w,a,g]of [
    [-1438.823,-937.516,92.391,E-.017,-12.732],[-1423.777,-938.653,13.431,E,.411],
    [-1424.489,-962.541,23.842,E+.021,null],[-1404.785,-935.182,12.773,.013,null],
    [-1408.621,-954.835,21.038,-.011,2.743],[-1407.983,-979.833,13.953,-.041,null],
    [-1350.264,-927.512,65.471,-.018,-23.758],[-1379.283,-944.728,29.429,E-.024,8.521],
    [-1291.863,-952.515,46.695,E-.031,-12.228],[-1323.859,-958.87,25.15,.028,-3.445],
    [-1318.923,-1147.819,18.232,E-.013,1.748],[-1304.024,-1161.547,23.418,-.029,null],
    [-1427.852,-1037.717,39.228,E+.012,-9.212],[-1440.382,-1051.764,16.057,.016,-2.493]
  ])courtWall(shop,x,n,w,a,g,2.353)
  fence(shop,-1358.411,-984.965,42.068,-.022,1.39)
  fence(shop,-1541.791,-974.737,92.465,-.017,2.802)
  fence(shop,-1487.97,-946.829,50.206,E-.027,3.565)
  fence(shop,-1600.33,-949.16,40.318,E-.013,3.565)
  fence(shop,-1280.438,-1231.829,33.271,-.03,1.217)
}
export function streets(shop){
  for(const row of courtyardRoofs){
    const [x,n,w,d,a,h,type,bays,col]=row
    if(h>5)block(shop,x,n,w,d,a,h,Math.round(h/3.359),0xbeb8ae,col,
      [bays.length,Math.ceil(d/3.781),bays.length,Math.ceil(d/3.781)],[0,bays.indexOf('d')])
    else house(shop,[0,...row])
  }
  market(shop)
  avenue(shop)
  garden(shop)
  north(shop)
}
