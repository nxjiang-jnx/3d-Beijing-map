import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {range,courtPath} from './palaceNingGarden.js'
import {roofWall} from './jingshanFront.js'
import {yardRange,lowCover} from './jingshanWestLodges.js'
import {apron,bed,edgeWall,hedge} from './jingshanGardenBeds.js'
import {streetCourts,backStreet} from './jingshanStreetCourts.js'

// June and December Beijing-3 imagery, OSM (ODbL), local metres.
// The northeast flower ribbon, paths and cross-shaped beds are easiest
// to distinguish in the leaf-off pass. Flower colours and canopy supports
// are approximate. No inferred storeys over the two fabric shelters.
const pi=Math.PI,east=pi/2,B='building',R='roof',G='ground'
const trees=(x,n,s,t,m,H,r,p,species)=>Array.from({length:m},(_,i)=>[
  x+i*s+.695*Math.cos(i*1.177+p),n+i*t+.76*Math.sin(i*2.21+p),
  H*(1+.193*Math.sin(i*2.65+p)),r*(1+.067*Math.cos(i*3.517+p)),species])
export const jingshanWestGardenTrees=[
  // The inner row here is already supplied by jingshanNorthWest.
  ...[-81.31,-62.75,-44.316,-23.792,-12.016,11.804].map((u,i)=>[
    -256.571+.0134*u,1291.391+u,12.82+1.098*Math.sin(i*1.679),4.234+.687*Math.cos(i*2.29)]),
  ...trees(-303.098,1205.247,.117,7.291,5,9.616,3.648,2.321,'cypress'),
  ...trees(-287.239,1206.487,.041,7.511,5,8.365,3.249,.56,'cypress'),
  ...trees(-302.933,1304.672,7.584,.05,2,8.245,3.242,1.364),
  ...trees(-200.722,1445.177,8.731,-.109,9,11.392,3.932,1.14),
  ...trees(-195.498,1433.77,7.923,-.064,6,10.976,4.153,2.063),
  ...trees(-203.121,1383.19,8.911,1.714,7,10.486,4.917,.663),
  ...trees(-147.142,1398.263,.019,7.584,4,10.387,3.799,.642,'cypress'),
  ...trees(-138.244,1399.78,.03,7.532,4,10.479,3.478,1.544),
  ...trees(-124.864,1401.915,.005,7.537,4,10.841,3.56,.552),
  ...trees(-182.254,1562.746,7.373,-.024,15,11.495,3.423,.038,'cypress'),
  ...trees(-126.561,1517.054,.239,7.376,5,11.545,3.61,1.201),
  ...trees(-132.689,1680.884,-.025,6.18,3,7.618,2.493,1.174),
  ...trees(-94.492,1685.06,6.32,.09,5,8.507,2.614,.851),
  ...trees(-190.64,1642.841,8.877,-.085,16,13.567,4.425,1.573),
  [-152.723,1526.557,11.829,4.996],[-165.372,1503.814,9.327,3.436],
  [-129.236,1482.212,10.967,3.631],[-71.842,1460.573,12.728,4.094]
]
function parterres(g){
  // Split the path network at the offsets. The two eastern arms are
  // narrower, and terminate in a separate row of four square beds.
  for(const [p,q,w] of [
    [[-199.008,1380.751],[-198.919,1563.987],4.023],
    [[-198.918,1381.152],[-158.425,1391.159],3.199],
    [[-198.885,1428.597],[-143.595,1429.674],2.977],
    [[-139.269,1429.274],[-139.283,1508.287],3.387],
    [[-139.289,1508.64],[-134.987,1585.862],4.244],
    [[-197.682,1510.769],[-93.524,1510.785],4.549],
    [[-197.666,1472.382],[-138.445,1472.207],4.131],
    [[-198.985,1444.419],[-139.142,1443.821],3.855],
    [[-138.677,1460.782],[-76.448,1460.637],4.119],
    [[-96.702,1510.819],[-96.198,1548.738],3.427],
    [[-96.303,1548.542],[-135.313,1548.818],3.236],
    [[-96.444,1548.578],[-78.277,1555.349],2.527],
    [[-116.924,1460.079],[-116.63,1510.388],3.636],
    [[-160.727,1561.941],[-133.125,1561.942],3.762],
    [[-160.452,1562.347],[-160.866,1542.361],3.427],
    [[-160.799,1542.133],[-177.022,1541.806],3.242],
    [[-177.033,1541.838],[-177.022,1527.474],3.273],
    [[-177.167,1527.591],[-161.452,1527.534],3.221]
  ])courtPath(g,p,q,w,.152)
  apron(g,-141.546,1516.502,19.259,12.679,.154)
  for(const [x,n,w,d,k] of [
    [-184.815,1491.661,21.35,32.466,0],[-153.917,1491.61,23.589,32.497,1],
    [-185.264,1457.753,20.386,21.732,1],[-151.327,1457.75,17.478,21.876,0],
    [-186.569,1535.24,14.097,42.203,1],[-169.539,1534.61,11.466,10.17,0],
    [-169.419,1551.882,12.854,14.495,0],[-150.026,1542.954,15.354,32.412,1],
    [-158.783,1520.37,10.851,10.464,0],[-128.158,1485.608,15.712,41.257,1],
    [-115.438,1530.661,33.703,32.05,1],[-112.174,1554.969,34.355,6.776,0],
    [-126.239,1444.982,18.919,24.193,1],[-101.595,1450.579,25.071,9.661,0]
  ]){
    if(w*d>280){
      // Larger fields are planted in long beds instead of repetitive
      // small raised boxes.
      g.block('grass',x,n,.112,w,d,.041,0x89984c,G)
      const count=Math.round(w/2.498)
      for(let i=0;i<count;i++)hedge(g,x+(i+.5-count*.5)*w/count,n,d-.413,w/count-.298,.571+.096*Math.sin(i+n),east,k===0)
    }else bed(g,x,n,w,d,.642,k)
  }
  apron(g,-168.669,1471.328,24.458,27.415,.161)
  for(const k of signs){
    for(const s of signs)bed(g,-168.694+4.68*k,1471.504+4.977*s,6.53,6.519,.576,0)
    bed(g,-168.73,1471.45+11.737*k,13.033,3.712,.593,0)
  }
  courtPath(g,[-168.417,1462.53],[-168.426,1482.465],2.988,.177)
  for(let i=0;i<4;i++)bed(g,-107.165,1469.045+10.962*i,13.863,8.711,.641,i%2)
  // Winter imagery shows a winding two-tone strip against the west
  // wall of the Shouhuang compound.
  for(let j=0;j<27;j++){
    const u=j*.327
    const x=-77.911+4.532*Math.sin(u)+1.791*Math.sin(u*2.866),n=1467.89+j*3.115
    const a=Math.atan2(3.115,1.482*Math.cos(u)+1.662*Math.cos(u*2.866))
    hedge(g,x,n,4.998,2.855,.719,a,true)
    hedge(g,x-3.808,n,5.059,2.491,.555,a,false)
  }
}
function shade(shop,x,n,w,d,h,bays){
  const f=frame(shop,x,n,-.013),a=w/bays
  apron(f,0,0,w+.547,d+.631,.143)
  for(const k of signs){
    const p=(x,t,z=0)=>[x,k*d*.5*(1-t),h+t*1.352+z]
    for(let i=0;i<=bays;i++){
      const x=(i-bays*.5)*a
      f.drum('plain',x,k*(d*.5-.283),.152,.072,.062,h-.146,0x8b8a82,B,8)
      f.drum('base',x,k*(d*.5-.283),.151,.139,.121,.291,0xc4beb1,B,8)
      f.band('plain',p(x,0,-.114),p(x,1,-.114),.181,0xacaaa1,R)
      if(i<bays){
        f.quad('plain',[p(x,0),p(x+a,0),p(x+a,1),p(x,1)],i%2?0xece8d9:0xf5f0e4,R)
        f.band('plain',p(x,0,-.369),p(x+a,0,-.369),.366,0xe3ded0,R)
        f.block('plain',x+a/2,k*(d*.5-.301),h-.223,a,.099,.138,0x918e87,B)
      }
    }
  }
  f.block('plain',0,0,h+1.317,w+.054,.134,.121,0xd1cfc6,R)
}
function westWall(g){
  roofWall(g,[-209.418,1371.331],[-208.926,1602.813])
  roofWall(g,[-208.934,1602.792],[-62.716,1601.693])
  const wall=(a,b)=>edgeWall(g,a,b,2.653,0x9d795e)
  wall([-148.164,1395.163],[-117.499,1395.652])
  wall([-117.494,1395.618],[-117.859,1427.55])
  wall([-146.053,1395.138],[-145.729,1427.63])
  wall([-123.398,1443.619],[-123.428,1456.514])
  wall([-123.414,1456.51],[-62.729,1456.538])
  shade(g,-173.124,1402.757,30.027,10.493,3.387,8)
  shade(g,-202.579,1414.84,9.877,9.881,3.072,3)
  yardRange(g,-173.504,1421.219,-.019,31.13,7.407,3.481,5.413,9,3,0x60605b,0xad9c89)
  lowCover(g,-66.882,1567.234,6.642,14.612,3.26,0x8c8782,.479,2)
  range(frame(g,-94.445,1591.764,-.009),56.732,11.303,15,
    {H:5.462,z:.885,rise:3.892,setback:1.493,doors:[1,4,7,10,13]})
  range(frame(g,-143.36,1588.687,.024),13.415,11.287,3,
    {H:4.052,rise:3.267,cover:'gable',doors:[1],clear:true})
  yardRange(g,-174.573,1570.02,-.015,31.056,8.36,3.727,6.427,9,4,0x5d645e,0x9a8d81)
  yardRange(g,-201.164,1578.613,east-.023,31.552,12.388,5.33,8.95,9,5,0x66665e,0xa29986)
  yardRange(g,-183.565,1598.569,-.022,48.476,9.813,5.006,8.257,13,4,0x5f6561,0xafa28e)
  apron(g,-120.151,1580.313,107.452,7.343,.117)
  for(let i=0;i<18;i++)g.block('plain',-123.709+i*2.736,1580.736,.147,.074,4.742,.018,0xf1f0e8,'road')
  for(const [x,n,a,w,d] of [
    [-231.511,1543.357,east-.038,21.401,5.241],[-217.316,1539.445,-east-.025,24.967,4.913],
    [-224.145,1548.721,-.054,8.899,7.738],[-224.389,1529.616,pi-.04,8.681,4.766],
    [-218.119,1519.372,-east-.015,14.681,5.242],[-230.525,1515.667,east-.014,12.509,6.231],
    [-236.447,1517.692,east-.016,12.297,4.211]])
    yardRange(g,x,n,a,w,d,3.303,5.189,w>15?7:3,1,0x5e5e58,0xa4998a)
  lowCover(g,-223.657,1513.781,4.492,3.006,2.761,0x837e75,.401,1)
  lowCover(g,-231.977,1528.616,5.035,7.154,3.056,0x918a81,.476,2)
}
export function buildJingshanWestGarden(shop){
  parterres(shop)
  westWall(shop)
  streetCourts(shop)
  backStreet(shop)
}
