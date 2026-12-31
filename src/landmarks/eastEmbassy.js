import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {hipTop,hutongRange,streetBuilding} from './eastStreetWorkshop.js'

// 日本使馆旧址与街区. © OpenStreetMap contributors, ODbL.
// gardens7/0_1. BJ-3 June and December 2025. Street examples:
// https://www.huitu.com/photo/show/20200517/063220310020.html
// https://www.toutiao.com/article/7671460783108227638
// https://m.163.com/dy/article/FS2C59EO0523D4DA.html
// https://www.360doc.cn/article/80048972_1067608376.html
// https://news.qq.com/rain/a/20200922A08GD800
// The roofs follow the survey or a visible secondary range. Heights,
// rear and side elevations, trees, gates and fittings are estimates.
const B='building',G='ground',R='roof'
const rows=[
  [171,871.9,-956.07,7.14,3.39,-0.041,2.785],
  [172,887.21,-932.9,45.74,36.59,0.09,0],
  [189,918.01,-929.06,3.99,3.95,0.125,0],
  [190,908.58,-929.57,16.72,6,1.601,0],
  [194,814.36,-1019.62,53.18,7.51,1.602,3.036]
]
export const eastEmbassyTrees=[
  [840,-924,11.34,3.226],
  [851,-915,9.362,4.013],
  [872,-910,10.887,4.231],
  [902.385,-911.823,10.507,3.968],
  [916,-926,11.486,3.848],
  [931,-947,10.452,4.263],
  [919,-958,8.404,4.264],
  [893,-966,11.325,4.44],
  [869,-966,9.847,3.899],
  [858,-958,11.31,3.541],
  [844,-947,8.481,3.553],
  [842,-966,10.586,3.931],
  [853,-985,7.624,4.037],
  [863,-994,9.07,3.241],
  [871,-998,8.291,4.33],
  [909,-976,8.575,3.807],
  [920,-985,7.625,3.638],
  [922,-997,7.636,3.974],
  [838,-991,11.351,3.543],
  [834,-1004,8.85,4.585],
  [832,-1023,9.18,4.583],
  [824,-1032,9.345,3.39],
  [853,-1022,8.422,3.729]
]

// The two-storey red masonry villa in the public orthophoto, with the
// shorter wing to the southeast. Gate photographs alone do not establish
// the rear window count.
function embassyRange(shop,x,n,w,d,a,bays){
  const f=frame(shop,x,n,a),h=8.832,q=(w-1.154)/bays
  f.block('base',0,0,.074,w-.18,d-.177,1.243,0x948475,B,1.513)
  f.block('plain',0,0,1.316,w-.421,d-.541,h-1.374,0xa3634d,B)
  f.block('plain',0,0,h-.342,w-.015,d-.004,.292,0xd4bba3,B)
  for(const side of signs){
    const v=side*(d/2-.157)
    f.block('plain',0,v,4.772,w-.143,.341,.256,0xd3b59f,B)
    for(let i=0;i<bays;i++)for(const z of [1.718,5.212]){
      const u=(i+.5-bays/2)*q
      f.block('plain',u,v,z,1.744,.168,2.476,0x3e4743,B)
      f.block('plain',u,v+side*.143,z-.172,2.135,.226,.171,0xe2cbb0,B)
      for(const s of [-1,0,1])f.block('plain',u+s*.878,v+side*.132,z,.081,.123,2.452,0xd5c5ac,B)
      f.block('plain',u,v+side*.139,z+1.782,1.725,.134,.088,0xc9b59e,B)
      f.block('plain',u,v+side*.106,z+2.421,2.192,.207,.246,0xd5bfa5,B)
    }
  }
  hipTop(f,w+.764,d+.727,h,Math.min(3.718,d*.288),0x9d5640)
}
export function buildEastEmbassy(shop){
  for(const r of rows)hutongRange(shop,r)
  for(const [i,x,n,w,d,a,levels,e,rise,count] of [
    [173,856.85,-883.84,23.664,18.594,1.636,2,7.881,3.121,6],
    [188,902.77,-891.69,50.544,17.684,-0.016,3,10.121,0,13],
    [193,947.843,-977.744,53.869,25.136,1.583,6,21.48,0,14],
    [193,912.672,-1026.148,103.312,34.319,0.022,6,21.483,0,26]
  ]){
    const wall=i===173?0xa26451:i===193?0xd5cdc1:[0xb2a899,0xc1b09d,0xc8b8a8,0xb0a395,0xd0c2b6][i%5]
    const roof=i===173?0x9d523d:[0x656464,0x6a6b6a,0x74716d,0x676965][i%4]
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
  for(const [x,n,w,d] of [
    [840,-924,1.974,1.999],
    [851,-915,2.037,2.149],
    [872,-910,1.991,1.877],
    [931,-947,2.038,2.352],
    [919,-958,1.984,1.92],
    [893,-966,2.139,1.801],
    [869,-966,2.275,2.122],
    [858,-958,2.205,2.277],
    [844,-947,2.284,2.35],
    [842,-966,2.125,2.105],
    [853,-985,2.062,2.308],
    [863,-994,2.361,1.864],
    [871,-998,1.872,2.066],
    [909,-976,2.201,1.991],
    [920,-985,2.35,2.346],
    [922,-997,2.289,2.365],
    [838,-991,1.964,1.982],
    [834,-1004,2.255,2.215],
    [832,-1023,2.222,2.118],
    [824,-1032,1.963,2.025],
    [853,-1022,1.965,2.106]
  ]){
    shop.block('base',x,n,.086,w,d,.131,0xa8a193,G,1.372)
    shop.block('grass',x,n,.217,w-.246,d-.246,.053,0x62823d,G,1.786)
  }
  embassyRange(shop,880.963,-931.464,29.944,24.193,.089,7)
  embassyRange(shop,900.943,-945.433,18.396,7.618,.058,4)
  embassyRange(shop,880.494,-945.532,16.367,4.706,.067,4)
  for(const [x,n,w,d] of [
    [841.729,-948.112,28.681,92.477],[892.382,-978.156,69.182,41.227],
  ])shop.block('grass',x,n,.076,w,d,0,0x65834e,G,2.617)
}
