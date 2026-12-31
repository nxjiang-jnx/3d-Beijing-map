import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {range,courtPath} from './palaceNingGarden.js'
import {yardRange,lowCover,panRoof,windowBay} from './jingshanWestLodges.js'
import {roofWall} from './jingshanFront.js'
import {edgeWall,bed,hedge,apron} from './jingshanGardenBeds.js'

// East of the restored Shouhuang precinct. The low blue covering at
// way 584628603 and the bare, partly covered ground in the old court
// are visible in both seasons. Do not extrapolate the lost Yongsi Hall.
const pi=Math.PI,east=pi*.5
const B='building',R='roof',W='wall'
const rows=(x,n,dn,count)=>Array.from({length:count},(_,j)=>[x+.493*Math.sin(n+j*1.417),
  n+j*dn,10.447+2.336*Math.sin(x*2+j*2.17),3.448+.641*Math.cos(n+j*2.61),'cypress'])
export const northeastTrees=[
  ...rows(87.34,1489.61,7.933,8),...rows(125.415,1517.34,7.337,6),
  ...rows(139.881,1514.84,7.493,6),...rows(225.914,1493.243,7.613,12),
  ...rows(196.924,1494.217,7.68,3),...rows(213.358,1496.413,7.187,7),
  ...[156.837,175.214,191.721].flatMap((u,j)=>rows(u,1525.445+j*.746,7.081,3)),
  ...Array.from({length:10},(_,j)=>[85.4+j*5.61,1596.831,9.621+Math.sin(j)*1.287,2.916]),
  [105.443,1495.71,13.377,4.216],[117.817,1492.566,11.333,4.076],[128.834,1483.455,14.243,4.193],
  [144.687,1567.155,11.717,4.461],[179.996,1590.913,9.627,3.843]
]
function bays(g,x,n,ang,count,w,d){
  const f=frame(g,x,n,ang)
  for(let i=0;i<=count;i++){
    const u=(i-count*.5)*w
    f.block('plain',u,0,.16,.077,d,.011,0xe8e3d4,'road')
    if(i<count)f.block('plain',u+w/2,-d/2,.161,w-.112,.077,.012,0xe8e3d4,'road')
  }
}
function blueCover(g){
  const f=frame(g,112.034,1507.985,-.0149)
  apron(f,0,0,19.047,11.241,.167)
  for(const k of signs){
    for(let j=-3;j<=3;j++){
      const x=2.614*j
      f.block('plain',x,k*4.087,.158,.122,.136,3.68,0x555651,B)
      f.block('base',x,k*4.087,.163,.242,.266,.236,0xa4a49d,B)
    }
    f.block('plain',0,k*4.085,3.414,16.119,.141,.257,0x6b6b66,B)
    const point=(x,r,z=0)=>[x,k*(1-r)*4.694,3.674+r*1.044+z]
    for(let i=0;i<18;i++){
      const x=(i-9)*.944,top=i%5===0?0x516ea5:0x52699b
      f.quad('plain',[point(x,0),point(x+.944,0),point(x+.944,1),point(x,1)],top,R)
      f.band('plain',point(x,0),point(x,1),.04,0x91a3b6,R)
      f.band('plain',point(x,0,-.211),point(x+.944,0,-.211),.213,0x335588,R)
    }
  }
  f.block('plain',0,0,4.695,17.143,.177,.123,0xaab3c1,R)
}
function rearWing(shop){
  const f=frame(shop,113.577,1566.97,-.015)
  // The two arms stand back from the central gable; the centre extends
  // six metres further south. Leave a clear strip behind the back wall.
  yardRange(f,0,-1.432,0,23.225,15.391,5.543,9.576,7,3,0x545857,0x9b806c,0x6e3224)
  for(const k of signs)yardRange(f,k*16.903,2.318,0,10.754,10.566,4.976,7.565,3,1,
    0x565859,0xb3977d,0x713526)
  yardRange(shop,83.687,1565.747,east-.019,19.571,6.047,3.162,4.893,5,2,0x5c5e5f,0xa98876)
  for(const [x,n,a,w,d,j] of [[93.637,1549.092,east,12.568,7.611,3],[93.264,1521.765,east,11.979,7.519,3],
    [131.851,1548.572,-east,12.594,8.345,3],[131.597,1521.154,-east,11.83,8.38,3]]){
    yardRange(shop,x,n,a-.015,w,d,3.219,5.022,j,1,0x616465,0x9c8974,0x672923)
  }
  lowCover(shop,80.519,1544.969,5.685,5.613,3.081,0xa9a596,.48,2)
  hedge(shop,131.39,1559.463,6.573,5.165,1.534,0)
  for(const x of [85.416,138.284])edgeWall(shop,[x,1504.59],[x+.79,1576.126],2.982)
  // Pale crossing at the former hall, edged with low masonry on the
  // three sides still visible under the blue-green ground protection.
  apron(shop,112.468,1534.785,28.668,25.857,.151,0x677b71)
  for(let j=0;j<7;j++){
    shop.block('plain',112.394,1523.594+j*3.746,.154,26.485,3.671,.012,
      [0x718b7b,0x697e75,0x697e73,0x677f75][j%4],'ground')
    shop.block('plain',112.51,1523.529+j*3.745,.169,26.616,.029,.012,0x43534a,'ground')
  }
  for(const s of signs)shop.block('base',112.384+13.884*s,1534.86,.155,.531,25.841,.374,0xa39a86,W,1.243)
  shop.block('base',112.55,1547.804,.144,28.378,.668,.42,0x9a9387,W,1.132)
  const hall=frame(shop,107.912,1588.527,-.0138)
  range(hall,53.573,9.778,15,{H:4.949,z:.774,setback:1.503,doors:[2,5,7,9,12],rise:3.326})
}
function northLot(shop){
  apron(shop,179.288,1549.832,76.593,93.33,.122)
  for(const [x,n,w,d] of [[156.816,1532.43,14.269,24.824],[175.123,1532.73,13.68,24.812],
    [191.027,1533.482,11.559,25.074],[155.048,1566.922,6.258,19.866]]){
    shop.block('grass',x,n,.123,w,d,.036,0x8b9758,'ground')
    for(const k of signs)hedge(shop,x+k*(w/2-.432),n,d-.47,.541,.665,east)
  }
  for(const [x,n,angle,m] of [[146.613,1531,east,10],[201.545,1533,east,10],
    [163.217,1551.878,0,10],[189.321,1552.061,0,8],[162.338,1513.915,pi,10],
    [161.299,1569.254,east,7],[211.796,1583.124,0,4]])bays(shop,x,n,angle,m,2.52,4.86)
  const gate=frame(shop,167.079,1584.856,-.011)
  range(gate,12.394,12.185,3,{H:4.235,setback:1.42,rise:3.617,cover:'gable',doors:[1],clear:true})
  const f=frame(shop,200.646,1576.042,-.0134)
  for(const [y,h,eave] of [[12.335,8.163,5.612],[-1.786,7.44,5.213],[-15.74,6.947,4.984]]){
    const a=frame(f,.177,y,0)
    a.block('base',0,0,.158,32.997,6.872,.664,0xaaa49a,B,1.283)
    a.block('lime',0,0,.819,32.902,6.783,eave-.929,0xc4b6a4,W)
    for(const s of signs){
      const b=frame(a,0,0,s<0?pi:0)
      for(let i=-5;i<=5;i++){
        if(s>0&&!(i%4))b.block('plain',i*2.93,-3.442,.285,1.872,.116,2.686,0x514846,B)
        else windowBay(b,i*2.932,-3.438,1.191,1.852,1.545,0x736e5e,false)
        windowBay(b,i*2.932,-3.422,3.489,1.752,1.005,0x585c5a,false)
      }
    }
    panRoof(a,34.065,7.907,eave,h-eave-.206,0x676861)
  }
  for(const n of [1581.234,1566.641])bays(shop,200.628,n,-.013,12,2.565,4.63)
  edgeWall(shop,[180.901,1555.719],[181.531,1596.329],3.494)
  edgeWall(shop,[181.093,1555.817],[218.437,1555.382],3.345)
  edgeWall(shop,[218.445,1555.373],[218.977,1595.588],3.477)
  courtPath(shop,[168.163,1518.605],[167.384,1596.29],4.546,.16)
  courtPath(shop,[183.344,1506.627],[203.416,1506.435],3.733,.142)
  hedge(shop,195.513,1506.907,11.384,5.829,.787,-.023)
  bed(shop,144.287,1592.556,7.532,6.308,.604,1)
}
export function northeastGround(shop){
  rearWing(shop)
  blueCover(shop)
  northLot(shop)
  for(const [p,q] of [[[78.979,1598.136],[222.88,1596.612]],
    [[222.702,1596.628],[222.667,1581.073]],[[222.655,1581.083],[232.653,1580.978]],
    [[232.678,1581.027],[232.345,1413.596]]])roofWall(shop,p,q)
  edgeWall(shop,[79.08,1484.304],[79.412,1500.478],3.619)
  hedge(shop,83.222,1492.66,14.805,4.54,1.269,east-.017)
  courtPath(shop,[85.73,1505.671],[106.312,1505.583],2.633,.153)
  courtPath(shop,[111.882,1493.624],[111.893,1522.893],3.804,.151)
  courtPath(shop,[120.428,1505.671],[145.071,1505.381],2.856,.152)
  courtPath(shop,[187.338,1491.715],[205.338,1491.508],2.469,.148)
  edgeWall(shop,[185.969,1502.26],[219.137,1501.727],2.729)
  bed(shop,208.352,1494.939,17.377,10.374,.641,1)
}
