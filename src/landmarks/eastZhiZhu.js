import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {pitchRoof} from './palaceChaofang.js'
import {hipTop,hutongRange,streetBuilding,brickScreen} from './eastStreetWorkshop.js'

// 智珠寺与东景缘. © OpenStreetMap contributors, ODbL.
// gardens7/0_-2. BJ-3 June and December 2025. Street examples:
// https://www.sina.cn/news/detail/4756284316325171.html
// https://yoopay.cn/event/161026guitarduoconcert
// https://baike.baidu.com/item/%E6%99%BA%E7%8F%A0%E5%AF%BA/6206014?fromModule=lemma_inlink
// https://news.bjd.com.cn/2021/11/10/213629.shtml
// https://www.sina.cn/news/detail/5083486714858172.html
// http://dy.163.com/v2/article/detail/EITRT6EH0511DFFC.html
// The roofs follow the survey or a visible secondary range. Heights,
// rear and side elevations, trees, gates and fittings are estimates.
const B='building',G='ground',R='roof'
const rows=[
  [443,670.82,1591.51,19.13,8.49,-0.042,0],
  [934,671.65,1599.49,45.53,37.68,1.529,0],
  [935,704.9,1585.43,28.65,15.3,-0.01,4.363,3.226,8,[1,4,6]],
  [1143,719.77,1553.3,8.23,6.09,1.53,2.949],
  [1144,667.62,1536.29,15.68,6.02,4.752,3.19,1.398,4,[1,3]],
  [1145,614.82,1560.26,111.43,61.39,1.529,0]
]
const secondary=[
  [707.558,1639.481,15.55,5.371,-0.036,3.317,1.27,4,[1,3]]
]
export const eastZhiZhuTrees=[
  [651,1541,9.03,3.554],
  [658,1557,7.645,4.485],
  [664,1571,10.239,4.132],
  [671,1572,10.649,4.574],
  [683,1570,8.194,3.903],
  [699,1566,8.768,3.727],
  [709,1568,7.729,4.108],
  [711,1575,8.241,3.654],
  [697,1607,10.486,3.95],
  [710,1611,7.736,3.361],
  [645.685,1539,8.976,4.121],
  [652,1533,8.079,3.424],
  [671.948,1531,9.933,4.473],
  [672,1559,9.516,3.62],
  [599,1565,8.537,3.657],
  [606,1563,9.118,4.227],
  [611,1569,9.699000000000002,4.797],
  [622,1598,10.280000000000001,3.657],
  [637,1555,8.537,4.227],
  [638,1589,9.118,4.797],
  [618,1554,9.699000000000002,3.657],
  [603,1546,10.280000000000001,4.227],
  [592,1532,8.537,4.797]
]

// Three connected temple courts occupy a single outline in the source.
// The stone apron and the lower wing by the pool are separate volumes.
function templeRange(shop,x,n,w,d,a,bays,height,high=false){
  const f=frame(shop,x,n,a),v=-d/2+.821
  f.block('base',0,0,.07,w-.287,d-.563,.529,0xb2a998,B,1.77)
  f.block('slab',0,0,.599,w-.143,d-.31,.159,0xd2ccb9,B,1.592)
  f.block('base',0,.277,.758,w-1.152,d-2.433,height-1.002,0x97918a,'wall',1.734)
  const step=(w-1.686)/bays
  for(let i=0;i<=bays;i++){
    const u=(i-bays/2)*step
    f.block('plain',u,v,.753,.245,.331,height-1.114,0x583828,B)
    f.block('base',u,v,.716,.396,.387,.324,0xada69b,B,1.328)
    if(i===bays)continue
    const entry=i===Math.floor(bays/2),c=u+step*.5
    f.block('plain',c,v+.413,entry?.751:1.72,step-.18,.175,height-(entry?1.525:2.501),0x403e36,B)
    if(entry){
      f.block('door',c,v+.299,.765,step-.267,.178,2.112,0xb75b42,B,1.211)
      for(let j=0;j<4;j++)f.block('slab',c,v-1.95+j*.442,.064,step+.54,.46,.171*(j+1),0xbeb7a9,B,1.272)
    }
    for(let j=1;j<5;j++)f.block('plain',u+step*j*.2,v+.206,1.69,.056,.078,height-2.273,0x845d42,B)
    for(const h of [1.645,2.724,height-1.267])f.block('plain',c,v+.153,h,step-.147,.101,.098,0x805a42,B)
  }
  for(const k of signs){
    f.block('plain',0,k*(d/2-.861),height-.619,w-1.03,.562,.368,0x5c4132,B)
    if(high)for(let i=-12;i<=12;i++)f.block('plain',i*(w-1.916)/24,k*(d*.5-.715),height-.584,.199,.971,.438,0x734b34,B)
  }
  if(high){
    hipTop(f,w,d,height,2.323,0x575953)
    f.block('plain',0,0,height+.756,w-4.237,d-4.612,1.987,0x504131,B)
    hipTop(f,w-2.633,d-2.802,height+2.702,3.212,0x585a56)
  }else pitchRoof(f,w,d,height,height+Math.min(2.898,d*.254))
}
export function buildEastZhiZhu(shop){
  for(const r of rows)hutongRange(shop,r)
  for(const [j,r] of secondary.entries())hutongRange(shop,[j,...r])
  for(const [i,x,n,w,d,a,levels,e,rise,count] of [
    [1142,696.46,1537.63,43.164,18.794,0.006,5,17.635,0,11]
  ]){
    const wall=i===1142?0xa89985:[0xb2a899,0xc1b09d,0xc8b8a8,0xb0a395,0xd0c2b6][i%5]
    const roof=[0x656464,0x6a6b6a,0x74716d,0x676965][i%4]
    const f=streetBuilding(shop,x,n,w,d,a,levels,e,rise,count,wall,roof)

    if(levels>=3&&w>15.218){
      for(const k of signs)for(let j=1;j<count;j++){
        const u=(j/count-.5)*(w-.997)
        f.block('plain',u,k*(d/2-.312),.561,.206,.322,e-.962,0xdbd3c2,B)
        if(j%3===1)for(let n=0;n<levels;n++){
          const z=.782+(e-.69)*n/levels
          f.block('plain',u+.756,k*(d/2-.097),z,.861,.497,.584,0xd3ccbb,B)
          f.block('plain',u+.774,k*(d/2+.161),z+.05,.581,.055,.463,0x727369,B)
        }
      }
    }
    if(!rise&&w>18.63&&d>6.841){
      const u=w*((i%5)-2)*.123
      f.block('plain',u,0,e+.041,w*.223,3.611,.386,0x9e978d,R)
      f.block('plain',u,0,e+.427,w*.22,3.477,.201,0xc3bcb0,R)
      for(let j=-1;j<=1;j++)f.drum('plain',u+j*w*.068,0,e+.628,.643,.613,.118,0x777774,R,10)
      f.block('plain',0,d*.333,e+.041,w*.798,.238,.113,0x878379,R)
    }
  }
  for(const s of [
    [644.506,1530.379,652.902,1530.228],
    [655.441,1530.182,664.642,1530.016],
    [671.1,1529.9,674.71,1529.835],
    [683.03,1548.441,714,1547.884],
    [647.731,1573.63,648.476,1615]
  ])brickScreen(shop,...s)
  for(const [j,[x,n,w,d]] of [
    [648.704,1531.913,8.638,3.34],
    [660.042,1531.709,9.443,3.34],
    [698.515,1549.773,31.216,3.34]
  ].entries())shop.block(j%3===0?'slab':'court',x,n,.074+.0002*j,w,d,0,
    [0xa8a293,0xb9b4ac,0xb4b1a7][j%3],G,1.431)
  for(const [x,n,w,d] of [
    [651,1541,2.105,2.015],
    [658,1557,2.086,1.993],
    [664,1571,2.126,1.797],
    [671,1572,1.959,1.791],
    [683,1570,2.134,1.796],
    [699,1566,2.334,1.831],
    [709,1568,2.089,1.819],
    [711,1575,2.3,1.995],
    [697,1607,2.192,1.808],
    [710,1611,2.069,1.802],
    [652,1533,2.348,2.194],
    [672,1559,2.26,1.812]
  ]){
    shop.block('base',x,n,.086,w,d,.131,0xa8a193,G,1.372)
    shop.block('grass',x,n,.217,w-.246,d-.246,.053,0x62823d,G,1.786)
  }
  shop.block('court',615.215,1573.26,.072,56.193,84.456,0,0xa7a090,G,1.776)
  for(const [x,n,w,a] of [
    [584.266,1571.05,84.818,1.537],[613.77,1616.21,57.53,-.026],
    [643.55,1573.079,83.76,1.564],[626.59,1531.096,33.476,-.019],
    [594.625,1532.581,15.617,-.034],
  ]){
    const f=frame(shop,x,n,a)
    f.block('base',0,0,.092,w,.574,.768,0x91877a,B,1.441)
    f.block('plaster',0,0,.86,w,.481,2.346,0xbc6853,B)
    pitchRoof(f,w+.092,1.103,3.342,3.959)
  }
  for(const r of [
    [602.618,1594.914,19.996,15.887,-.031,5,5.886,true],
    [603.311,1610.673,23.711,9.547,-.037,5,4.531,false],
    [631.117,1603.739,15.371,8.387,-.03,5,4.372,false],
    [593.752,1575.237,19.453,8.973,1.534,5,4.426,false],
    [635.213,1576.218,25.646,8.316,4.674,7,4.023,false],
    [594.052,1555.712,22.378,7.615,-.042,5,4.558,false],
    [629.054,1542.131,27.321,9.466,-.038,7,4.547,false],
    [593.546,1524.292,17.325,8.815,-.018,3,4.418,false],
    [671.512,1615.911,34.019,11.24,-.019,9,4.781,false],
    [655.624,1591.657,31.612,5.477,1.558,7,3.827,false],
    [685.11,1592.942,31.436,7.073,4.693,7,4.123,false],
    [671.563,1591.512,17.423,8.662,-.02,5,4.446,false],
  ])templeRange(shop,...r)
  for(const [x,n,w,d] of [[628.647,1585.793,17.748,6.124],[623.921,1560.955,8.162,43.578]]){
    shop.block('slab',x,n,.086,w+.859,d+.866,.181,0xc0b5a3,G,1.933)
    shop.block('plain',x,n,.267,w,d,.026,0x40645e,G)
  }
  for(const [x,n,w,d] of [[604.112,1571.714,1.343,17.826],[598.517,1535.979,12.372,2.017]]){
    const f=frame(shop,x,n,.017)
    f.block('base',0,0,.057,w,d,1.317,0x989187,B,1.713)
    f.block('plaster',0,0,1.374,w,d,2.114,0xb8695a,B)
    f.block('plain',0,0,3.488,w+.381,d+.381,.271,0x5b5d57,R)
  }
}
