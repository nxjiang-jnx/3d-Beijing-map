import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

import {hutongRange,streetBuilding} from './eastStreetWorkshop.js'

// 东长安街南侧办公楼. © OpenStreetMap contributors, ODbL.
// gardens7/0_0. BJ-3 June and December 2025. Street examples:
// http://www.zhongkemeiji.com/h-nd-3277.html
// https://www.meipian.cn/5d1ijqsf
// https://www.drft.com.cn/ywbk/yswhyggjz/gjfjz/art/2026/art_4e04ec8379004ddfb5afc4cd56f35982.html
// https://www.chinanews.com.cn/china?idt=54513
// The roofs follow the survey or a visible secondary range. Heights,
// rear and side elevations, trees, gates and fittings are estimates.
const B='building',G='ground',R='roof'
const rows=[
  [878,850.1,-823.32,6.1,1.8,2.056,2.688],
  [879,844.63,-834.11,8.24,3.99,1.565,2.821],
  [880,835.6,-797.43,3.83,3.39,1.528,2.785],
  [891,491.9,-864.83,28.42,5.49,1.561,2.913],
  [892,545.94,-798.06,18.83,5.99,-0.015,2.943],
  [1032,941.5,-731.98,18.46,9.51,1.589,3.158],
  [1033,947.21,-793.55,12.17,10.93,1.61,3.188],
  [1034,946.17,-783.52,5.05,2.9,-0.103,2.755],
  [1035,945.77,-770.17,13.53,6.1,1.515,2.95],
  [1036,975.06,-779.85,13.07,4.7,0.034,2.865]
]
export const eastChangOfficesTrees=[
  [503,-773,9.362,4.013],
  [511,-784,10.887,4.231],
  [521,-762,10.507,3.968],
  [526,-773,10.452,4.263],
  [552,-769,8.404,4.264],
  [579,-781,11.325,4.44],
  [645,-768,9.847,3.899],
  [659,-756,11.31,3.541],
  [677,-782,8.481,3.553],
  [692,-764,10.586,3.931],
  [705,-778,7.624,4.037],
  [715,-752,9.07,3.241],
  [720,-787,8.291,4.33],
  [729,-794,8.575,3.807],
  [732,-819,7.625,3.638],
  [754,-740,7.636,3.974],
  [749,-769,11.351,3.543],
  [738,-843,8.85,4.585],
  [735,-871,9.18,4.583],
  [808,-745,9.345,3.39],
  [805,-760,8.422,3.729],
  [808,-788,8.413,3.669],
  [844,-783,7.389,4.327],
  [851,-791,10.731,3.819],
  [856,-782,8.58,4.211],
  [880,-788,9.503,3.871],
  [898,-786,8.616,3.226],
  [908,-780,9.165,3.527],
  [905,-792,9.161,3.254],
  [932,-792,8.152,4.075],
  [826,-887,9.028,3.748],
  [848,-865,10.322,3.366],
  [869,-858,9.329,3.154],
  [883,-864,10.733,3.709],
  [888,-883,8.498,4.314],
  [902,-883,10.221,3.661],
  [923,-874,9.248,4.495],
  [926,-893,8.313,3.175],
  [904,-910,9.326,3.618],
  [926,-923,9.023,4.386],
  [971,-802,8.304,4.364]
]

// Street-facing elevations of the two open-backed blocks along Chang'an.
// The recessed centre uses a separate wall plane to keep the portal open.
function streetWing(shop,x,n,w,d,a,h,levels,bays,grey){
  const f=frame(shop,x,n,a),col=grey?0x9d9890:0xc3b7a3,pale=grey?0xded9ce:0xd9ceba
  const front=d/2-.155,step=(h-.863)/levels
  f.block('base',0,0,.077,w,d,.867,0x8a8175,B,1.916)
  f.block('base',0,0,.944,w-.117,d-.341,h-1.276,col,'wall',3.831)
  f.block('plain',0,0,h-.424,w+.241,d+.136,.523,pale,B)
  f.block('slab',0,0,h+.099,w-.336,d-.544,.127,0xbeb5aa,R,2.738)
  for(const s of signs){
    const v=front*s
    f.block('plain',0,v,h-.974,w-.041,.443,.204,pale,B)
    f.block('plain',0,v,h+.226,w-.176,.251,.353,col,R)
    f.block('plain',s*(w/2-.144),0,h+.226,.266,d-.471,.353,col,R)
    if(grey)f.block('base',0,v,.944,w-.211,.219,step*1.795,pale,B,1.928)
    for(let j=0;j<levels;j++){
      const z=.884+j*step+step*.187,k=step*.634
      for(let i=0;i<bays;i++){
        const u=(i+.5-bays/2)*(w-1.43)/bays,span=(w-1.43)/bays*(grey?.466:.519)
        f.block('plain',u,v+s*.133,z-.087,span+.174,.194,k+.191,grey?0x4c463e:0x817968,B)
        f.block('plain',u,v+s*.241,z,span,.091,k,(i+3*j)%4?0x465355:0x596467,B)
        f.block('plain',u,v+s*.311,z,.065,.041,k,grey?0x4e4b45:0xb0aa9a,B)
        f.block('plain',u,v+s*.308,z+k*.742,span,.036,.062,pale,B)
        f.block('plain',u,v+s*.196,z-.123,span+.32,.399,.117,pale,B)
      }
      const count=Math.max(3,Math.round((d-1.727)/3.534))
      for(let i=0;i<count;i++){
        const v=(i+.5-count*.5)*(d-1.727)/count
        f.block('plain',s*(w/2-.021),v,z,.166,1.627,k,0x445258,B)
        f.block('plain',s*(w/2+.086),v,z,.085,.075,k,pale,B)
      }
    }
    for(let i=0;i<=bays;i++)if(!grey||i%2===0){
      const u=(i/bays-.5)*(w-1.43)
      f.block('plain',u,v+s*.105,grey?2*step:.957,grey?.412:.275,.414,
        grey?h-2*step-1.067:h-1.951,grey?0xada9a2:0xd7cebf,B)
    }
  }
  if(w>24){
    const bands=Math.max(2,Math.floor(w/10.752))
    for(let j=0;j<bands;j++){
      const u=(j+.5-bands/2)*(w-3.537)/bands
      f.block('plain',u,0,h+.226,w/bands*.913,d*.638,.214,0x8a8a81,R)
      for(let i=0;i<3;i++)f.block('plain',u,d*.212*(i-1),h+.44,w/bands*.898,d*.199,.071,0x666b6b,R)
    }
  }
}

function westBlock(shop){
  const x=615.646,y=-819.28
  for(const s of signs){
    streetWing(shop,x+s*64.625,-835.541,86.03,32.371,-.001,25.361,7,25,false)
    streetWing(shop,x+s*77.935,-865.751,59.139,27.686,-.001,21.759,6,17,false)
  }
  const f=frame(shop,x,y,-.001)
  f.block('base',0,-19.911,.069,43.224,25.34,21.223,0xc8bdad,'wall',3.186)
  f.block('plain',0,-16.372,21.149,43.475,32.833,4.157,0xc9bda9,B)
  f.block('slab',0,-16.131,25.306,43.232,32.471,.313,0xd5cdc0,R,2.236)
  f.block('plain',0,-6.987,1.161,34.54,.88,7.641,0x554f44,B)
  for(const side of signs){
    f.block('base',side*18.612,-3.518,.076,5.912,7.251,21.252,0xd4c6af,B,3.311)
    for(let i=0;i<4;i++){
      f.block('plain',side*(15.755+i*.674),-2.982+i*.787,.157,.231,2.47,21.051,0x948675,B)
      f.block('plain',0,-2.982+i*.787,18.587+i*.675,31.47+i*1.348,2.441,.257,0x998b75,B)
    }
    for(let i=0;i<6;i++){
      const u=side*(4.217+i*1.642)
      f.block('plain',u,-6.413,9.192,1.025,.312,7.683,0x476068,B)
      f.block('plain',u,-6.208,9.27,.061,.078,7.473,0x8c9287,B)
    }
  }
  f.block('base',0,-6.804,8.335,31.356,.589,10.334,0xd8cbbb,B,3.215)
  f.block('plain',0,-6.419,9.957,6.641,.327,6.416,0xc7baa4,B)
  for(let k=0;k<20;k++){
    const pt=(j,r)=>[r*Math.cos(Math.PI*j/10),-6.195,13.149+r*Math.sin(Math.PI*j/10)]
    f.quad('plain',[pt(k,1.935),pt(k+1,1.935),pt(k+1,2.357),pt(k,2.357)],0xb29a76,B)
  }
  f.block('plain',0,-6.139,12.103,2.608,.142,.566,0xac946d,B)
  f.block('plain',0,-6.133,12.669,1.739,.143,.391,0xb69c73,B)
  for(let i=-8;i<=8;i++){
    f.block('plain',i*1.755,-6.459,1.228,.142,.37,6.616,0x9a835d,B)
    if(i<8)f.block('plain',(i+.5)*1.755,-6.481,1.257,1.563,.227,6.326,0x4a4942,B)
  }
  f.block('plain',0,-5.98,7.828,31.323,2.437,.511,0xb6aa95,B)
  for(let i=0;i<35;i++)f.block('plain',(i-17)*1.176,.176,22.069,.667,.236,2.347,0x534e47,B)
  for(let j=0;j<7;j++)f.block('slab',0,1.362-j*.966,.071,32.213,.977,.162*(j+1),0xcfbfaa,G,1.933)
}

function eastBlock(shop){
  const x=871.435
  for(const s of signs){
    streetWing(shop,x+s*28.423,-757.417,25.11,26.351,-.009,19.953,5,7,true)
    streetWing(shop,s===1?920.621:821.342,-770.211,s===1?15.021:17.997,58.151,
      -.006,20.415,5,5,true)
  }
  streetWing(shop,x,-757.341,31.479,29.649,-.009,23.496,6,9,true)
  const f=frame(shop,x,-742.336,-.009)
  f.block('plain',0,-.162,19.621,32.563,1.363,.576,0xe4dccb,B)
  f.block('base',0,.24,.076,16.331,.736,7.419,0xdfd7c9,B,2.316)
  f.block('plain',0,.668,.869,13.543,.317,5.055,0x4e595b,B)
  f.block('plain',0,1.748,5.584,17.712,4.494,.682,0xd4cabd,B)
  for(const s of signs){
    for(let i=0;i<3;i++)f.block('base',s*(5.589+i*1.234),2.967,.649,.529,.614,4.938,0xdbd3c6,B,1.619)
    for(let i=0;i<5;i++)f.block('plain',s*(.246+i*1.166),.863,.967,.085,.086,4.543,0xc9bda8,B)
  }
  for(let j=0;j<5;j++)f.block('slab',0,5.252-.407*j,.073,17.433,.419,(j+1)*.163,0xd6cfc2,G,1.317)
}
export function buildEastChangOffices(shop){
  for(const r of rows)hutongRange(shop,r)
  for(const [i,x,n,w,d,a,levels,e,rise,count] of [
    [881,825.345,-830.51,43.707,19.464,1.587,4,14.639,0,11],
    [881,823.609,-862.699,44.616,19.063,0.017,4,14.639,0,11],
    [881,807.459,-877.328,11.644,9.615,0.017,3,11.852,0,3],
    [873,906.593,-821.395,102.221,20.864,0.036,4,14.373,0,26],
    [873,869.932,-838.973,25.75,11.469,0.03,4,14.373,0,6],
    [873,945.463,-865.063,66.985,24.611,1.605,4,14.373,0,17],
    [873,946.531,-917.551,36.471,31.623,1.604,4,14.373,0,9]
  ]){
    const wall=[0xb2a899,0xc1b09d,0xc8b8a8,0xb0a395,0xd0c2b6][i%5]
    const roof=[0x656464,0x6a6b6a,0x74716d,0x676965][i%4]
    const f=streetBuilding(shop,x,n,w,d,a,levels,e,rise,count,wall,roof)
    if(i===873||i===881){
      for(const side of signs)f.block('plain',0,side*(d/2-.256),e-1.141,w-.091,.436,.211,0xcebcaa,B)
      if(w>39)for(let t=-1;t<=1;t++){
        f.block('plain',w*.269*t,-d*.144,e+.113,w*.241,d*.276,.427,0x8f8980,R)
        for(let j=-2;j<=2;j++)f.block('plain',w*.269*t+j*w*.047,-d*.144,e+.54,w*.045,d*.266,.072,0x676964,R)
      }
    }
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
    [503,-773,2.037,2.149],
    [511,-784,1.991,1.877],
    [521,-762,2.347,2.065],
    [526,-773,2.038,2.352],
    [552,-769,1.984,1.92],
    [579,-781,2.139,1.801],
    [645,-768,2.275,2.122],
    [659,-756,2.205,2.277],
    [677,-782,2.284,2.35],
    [692,-764,2.125,2.105],
    [705,-778,2.062,2.308],
    [715,-752,2.361,1.864],
    [720,-787,1.872,2.066],
    [729,-794,2.201,1.991],
    [732,-819,2.35,2.346],
    [754,-740,2.289,2.365],
    [749,-769,1.964,1.982],
    [738,-843,2.255,2.215],
    [735,-871,2.222,2.118],
    [808,-745,1.963,2.025],
    [805,-760,1.965,2.106],
    [808,-788,2.101,2.267],
    [844,-783,2.318,2.36],
    [851,-791,2.073,2.129],
    [856,-782,1.916,1.935],
    [880,-788,2.195,2.055],
    [898,-786,2.285,2.092],
    [908,-780,1.953,2.267],
    [905,-792,1.953,2.155],
    [932,-792,2.18,1.867],
    [826,-887,2.249,2.081],
    [848,-865,2.219,2.211],
    [869,-858,1.978,2.031],
    [883,-864,2.232,1.854],
    [888,-883,2.052,2.249],
    [902,-883,1.945,1.969],
    [923,-874,2.313,1.987],
    [926,-893,2.067,2.311],
    [904,-910,1.954,1.783],
    [926,-923,2.247,1.782],
    [971,-802,1.958,1.989]
  ]){
    shop.block('base',x,n,.086,w,d,.131,0xa8a193,G,1.372)
    shop.block('grass',x,n,.217,w-.246,d-.246,.053,0x62823d,G,1.786)
  }
  westBlock(shop)
  eastBlock(shop)
  // Survey candidates 893 and 1031 have no corresponding roof in either
  // season. Keep the former carriageway clear and preserve the planted court.
  for(const [x,n,w,d] of [
    [846.837,-785.551,24.772,22.278],[895.943,-785.672,25.736,22.314],
    [588.293,-807.731,62.156,9.881],[647.828,-807.731,54.193,9.881],
    [870.212,-876.152,40.536,48.366],[908.864,-868.273,36.177,30.879],
  ])shop.block('grass',x,n,.072,w,d,0,0x688050,G,2.634)
  shop.block('slab',871.064,-785.195,.077,6.167,26.431,0,0xc5bbaa,G,1.976)
  for(const s of signs){
    shop.block('grass',615.646+s*63.878,-811.142,.079,74.813,3.117,.878,0x46612b,G,1.376)
    shop.block('base',615.646+s*63.878,-811.142,.073,75.107,3.331,.156,0xb1a78f,G,1.738)
  }
}
