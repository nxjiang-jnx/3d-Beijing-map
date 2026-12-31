import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {hipTop,hutongRange,streetBuilding} from './eastStreetWorkshop.js'

// 东交民巷东段与正金银行旧址. © OpenStreetMap contributors, ODbL.
// gardens7/0_1. BJ-3 June and December 2025. Street examples:
// https://view.inews.qq.com/k/20230816A06U1J00?scene=wap&no-redirect=1
// https://www.sohu.com/a/501458648_121106842
// https://s.visitbeijing.com.cn/gallery/22939
// https://www.sohu.com/a/203101203_786454
// https://www.so.com/link?m=e0t5AYtOKACHtvVhyNZYVbrO7FL9VBSFllzUHj8cvdU2l4WE98Lz9Omp7xPv0si3ByJ6Oru4cUx2k%2FeQ14e5%2Fc9x%2FVACcmQ5ing8XA2msByB9xMd6Ng0LORWzcfGcYVYWEuVXANubFA5wBRQxw%2B8H7GacVcoSX5ZBVP3ZootfyF4jDNFAkGqTlukdzdKO2FfJWWBZxN%2BNTXuElQDyuPCxJU%2FPswk%3D
// https://www.douyin.com/video/7562703178266070330
// The roofs follow the survey or a visible secondary range. Heights,
// rear and side elevations, trees, gates and fittings are estimates.
const B='building',G='ground',R='roof'
const rows=[
  [203,888.68,-1173.85,10.44,5.9,0.006,2.938],
  [204,901.51,-1175.64,5.75,2.7,-0.108,2.743],
  [214,932.86,-1269.97,23.75,6.7,-0.004,2.987],
  [215,897.35,-1271.3,16.94,10.58,-0.007,3.188],
  [216,896.4,-1252.8,12.32,6.09,-0.042,2.949],
  [217,906.89,-1246.17,28.49,5.38,1.519,2.906],
  [218,899.09,-1225.48,20.14,6.39,-0.027,2.968],
  [221,772.08,-1282.36,7.46,3.68,0.036,0],
  [222,807.56,-1256.26,51.02,24.85,1.553,0],
  [224,865.49,-1178.95,21.89,7.09,-0.032,0]
]
export const eastJiaoMinEastTrees=[
  [812.308,-1064.748,9.632,3.599],
  [823.893,-1067.914,9.688,3.566],
  [847.262,-1067.276,8.599,4.338],
  [866.893,-1066.914,7.509,4.399],
  [896.382,-1066.178,9.289,3.932],
  [913,-1069,10.226,4.405],
  [938.893,-1064.914,9.703,3.27],
  [963,-1070,8.164,3.48],
  [805,-1085,10.441,3.472],
  [807,-1117,8.989,3.513],
  [807,-1143,9.43,3.308],
  [803,-1172,9.857,4.379],
  [803,-1197,11.239,3.902],
  [800,-1214,8.192,3.416],
  [794,-1237,9.75,4.54],
  [794,-1250,8.691,3.248],
  [813.641,-1284.371,8.805,4.406],
  [835.631,-1289.638,10.99,3.239],
  [853.641,-1280.371,10.799,3.812],
  [868.637,-1286.63,9.151,3.584],
  [886.769,-1276.645,8.315,4.566],
  [913.637,-1284.63,9.27,4.37],
  [937,-1278,8.82,4.466],
  [942,-1277,8.233,4.496],
  [965,-1271,9.83,3.474],
  [934,-1220,9.262,4.315],
  [921,-1223,9.602,3.966],
  [899,-1233,10.571,4.433],
  [838,-1219,9.26,4.077],
  [836,-1184,11.064,3.916],
  [864.897,-1173.92,8.625,4.039],
  [840.893,-1133.914,11.44,4.452],
  [852,-1093,9.118,3.409],
  [905,-1099,7.711,4.273],
  [914,-1141,11.526,4.255]
]

// The Yokohama Specie Bank uses a chamfered corner, rusticated stone base,
// alternating stone and brick bands, high arched windows and a copper cupola.
function bankBays(f,span,count,depth){
  const pale=0xd6c8af,ashlar=0xb7aa93,red=0x984834
  f.block('base',0,depth/2,.071,span,depth,2.258,ashlar,B,1.647)
  f.block('plain',0,depth/2,2.329,span,depth,9.042,red,B)
  for(let i=0;i<7;i++)f.block('plain',0,-.043,.183+i*.313,span,.11,.036,0x756a5e,B)
  for(let j=0;j<9;j++)f.block('plain',0,-.082,2.392+j*1.086,span,.185,.251,pale,B)
  for(const z of [2.166,6.545,10.788]){
    f.block('plain',0,-.152,z,span+.117,.334,.282,pale,B)
    f.block('plain',0,-.143,z+.277,span+.186,.471,.126,ashlar,B)
  }
  const step=span/count
  for(let j=0;j<count;j++){
    const u=(j+.5-count/2)*step,r=Math.min(1.09,step*.281)
    f.block('plain',u,-.196,.87,1.396,.137,.871,0x403e39,B)
    for(const z of [2.911,7.083]){
      const top=z+2.113
      f.block('plain',u,-.237,z,2*r,.164,2.113,0x3e4441,B)
      f.block('plain',u,-.336,z,.071,.072,2.132,0xe2d5bd,B)
      f.block('plain',u,-.326,top-.046,r*2,.147,.084,0xecdcc2,B)
      f.block('plain',u,-.254,z-.143,2*r+.436,.421,.163,pale,B)
      for(const s of signs)f.block('base',u+s*(r+.123),-.238,z,.245,.341,2.153,pale,B,1.213)
      for(let i=0;i<13;i++){
        const p=(j,w,v)=>[u+w*Math.cos(Math.PI*j/13),v,top+w*Math.sin(Math.PI*j/13)]
        f.face('plain',[[u,-.283,top],p(i,r,-.283),p(i+1,r,-.283)],0x40423e,B,[[.5,0],[0,1],[1,1]])
        f.quad('plain',[p(i,r,-.391),p(i+1,r,-.391),p(i+1,r+.28,-.391),p(i,r+.28,-.391)],i%2?pale:ashlar,B)
      }
      f.block('plain',u,-.332,top+r-.117,.388,.254,.496,pale,B)
    }
  }
  f.block('plain',0,depth/2,11.322,span+.33,depth+.423,.246,pale,B)
  // The street line is the outer wall plane. Shift the roof to the
  // centre of the range so the rear half and the corner join are covered.
  const pitched={
    block:(m,x,n,...a)=>f.block(m,x,n+depth/2,...a),
    band:(m,[x,n,z],[u,v,h],...a)=>f.band(m,[x,n+depth/2,z],[u,v+depth/2,h],...a),
    grid:(m,rows,...a)=>f.grid(m,rows.map(row=>row.map(([[x,n,z],u,v])=>
      [[x,n+depth/2,z],u,v])),...a)
  }
  hipTop(pitched,span+.516,depth+.587,11.657,Math.min(3.818,depth*.287),0x925444)
  for(let i=0;i<count;i++){
    const u=(i+.5-count*.5)*step
    for(const z of [2.871,7.025]){
      f.block('plain',u,depth+.047,z,1.837,.169,2.978,0x454544,B)
      f.block('plain',u,depth+.134,z+2.054,1.826,.079,.096,pale,B)
      f.block('plain',u,depth+.151,z-.128,2.231,.278,.151,ashlar,B)
      for(const j of [-1,0,1])f.block('plain',u+j*.912,depth+.138,z,.086,.073,2.966,pale,B)
    }
  }
  for(const side of signs)for(const z of [2.893,7.052]){
    const x=side*(span/2+.047)
    for(const t of [.235,.5,.765]){
      f.block('plain',x,t*depth,z,.113,1.85,2.947,0x474a44,B)
      f.block('plain',x+side*.087,t*depth,z+.693,.092,1.867,.096,pale,B)
      f.block('plain',x+side*.091,t*depth,z,.097,.088,2.95,pale,B)
    }
  }
}

function bankCorner(shop,x,n){
  const f=frame(shop,x,n,-.775),r=5.337,stone=0xcbbda5,red=0xa3513d
  f.drum('base',0,0,.069,r,r,1.841,0xafa28d,B,8)
  f.drum('plain',0,0,1.91,r,r,12.908,red,B,8)
  for(let i=0;i<10;i++)f.drum('plain',0,0,1.931+1.118*i,r+.146,r+.146,.297,stone,B,8)
  for(const z of [6.413,10.734,14.329])f.drum('plain',0,0,z,r+.387,r+.387,.385,stone,B,8)
  for(const a of [-1.178,-.392,.393,1.178]){
    const g=frame(shop,x,n,a-.775)
    for(const s of signs)g.block('base',s*1.679,-5.107,.182,.502,.519,14.201,stone,B,1.119)
    for(const z of [2.364,6.97,11.387]){
      g.block('plain',0,-5.158,z,1.937,.113,2.535,0x394643,B)
      g.block('plain',0,-5.227,z,.068,.094,2.553,0xd7cbb5,B)
      g.block('plain',0,-5.227,z+1.82,1.968,.094,.108,0xd7cbb5,B)
    }
  }
  f.block('plain',0,-5.49,.398,2.641,.297,4.088,0x302923,B)
  for(const s of signs)f.block('base',s*1.676,-5.232,.076,.746,1.244,5.73,stone,B,1.331)
  f.block('plain',0,-5.622,5.439,4.217,1.23,.569,stone,B)
  for(let j=0;j<5;j++)f.block('slab',0,-7.212+j*.367,.074,3.787,.378,.073*(j+1),0xb8ab98,B,1.092)
  f.drum('plain',0,0,14.714,5.472,5.237,.718,0x9b3935,R,24)
  for(let i=0;i<8;i++){
    const radius=t=>5.28*Math.sqrt(1-(t/8)**2)
    f.drum('plain',0,0,15.432+i*.533,radius(i),Math.max(.19,radius(i+1)),.534,0xb64743,R,24)
  }
  f.drum('plain',0,0,19.671,.772,.746,.426,0x933b32,R,12)
  f.drum('plain',0,0,20.097,.671,.065,.91,0x55352f,R,12)
}
export function buildEastJiaoMinEast(shop){
  for(const r of rows)hutongRange(shop,r)
  for(const [i,x,n,w,d,a,levels,e,rise,count] of [
    [195,882.57,-1078.72,63.614,12.594,-0.007,6,21.335,0,17],
    [196,827.662,-1082.969,28.221,13.061,-0.041,6,21.194,0,7],
    [196,824.891,-1104.341,27.452,15.617,1.525,6,21.194,0,7],
    [196,827.684,-1125.989,33.707,12.479,-0.053,6,21.194,0,8],
    [199,925.064,-1102.573,43.171,13.494,1.572,5,18.141,0,11],
    [199,953.939,-1083.073,41.457,9.151,0.041,5,18.141,0,10],
    [199,949.896,-1102.912,33.897,25.517,-0.015,5,18.141,0,8],
    [200,957.01,-1162.3,35.734,16.374,-0.054,3,10.237,0,10],
    [202,886.31,-1151.24,95.744,16.984,-0.054,5,18.231,0,25],
    [205,918.76,-1176.1,25.764,8.874,-0.006,3,10.322,0,7],
    [206,902.24,-1200.45,29.524,26.204,-0.008,3,10.714,0,8],
    [207,931.03,-1204.84,17.424,16.904,-0.012,3,10.134,0,5],
    [208,945.641,-1208.984,30.399,5.721,1.57,3,10.421,0,8],
    [208,959.718,-1197.012,20.961,5.687,0.017,3,10.421,0,5],
    [208,959.085,-1218.925,20.746,11.197,0.029,3,10.421,0,5],
    [209,955.66,-1184.5,25.224,8.784,-0.038,3,9.779,0,7],
    [211,926.93,-1242.231,15.019,10.213,1.545,2,7.311,1.915,4],
    [211,944.248,-1256.286,30.814,8.656,-0.013,2,7.311,1.971,8],
    [219,871.596,-1237.757,49.392,15.472,1.562,3,10.119,0,12],
    [219,839.418,-1261.372,28.687,22.473,1.541,2,8.231,2.973,7],
    [219,857.217,-1255.232,12.515,13.819,-0.019,2,8.232,2.697,3],
    [220,871.42,-1270.31,21.554,12.984,0.013,3,10.472,0,6],
    [223,812.44,-1204.5,36.534,16.884,1.557,3,10.271,2.876,10],
    [225,852.58,-1195.78,46.324,15.094,-0.022,4,13.246,0,12],
    [226,818.5,-1157.16,43.124,17.594,1.527,4,13.671,0,11]
  ]){
    const wall=i===223?0xa9614b:i===219?0xa98170:[0xb2a899,0xc1b09d,0xc8b8a8,0xb0a395,0xd0c2b6][i%5]
    const roof=i===219||i===223?0xa35d47:[0x656464,0x6a6b6a,0x74716d,0x676965][i%4]
    const f=streetBuilding(shop,x,n,w,d,a,levels,e,rise,count,wall,roof)
    if(i===223){
      for(const t of signs)for(let j=0;j<6;j++)
        f.block('plain',0,t*(d*.5-.083),.917+j*1.703,w-.391,.195,.142,0xcdad96,B)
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
    [913,-1069,2.24,1.826],
    [963,-1070,1.962,2.01],
    [805,-1085,2.2,1.841],
    [807,-1117,2.275,2.277],
    [807,-1143,2.103,1.905],
    [803,-1172,2.357,1.796],
    [800,-1214,1.869,2.015],
    [868.637,-1286.63,1.986,2.339],
    [942,-1277,2.273,2.063],
    [965,-1271,2.013,2.192],
    [934,-1220,2.226,2.269],
    [921,-1223,1.998,2.062],
    [899,-1233,2.03,2.192],
    [838,-1219,1.97,1.968],
    [836,-1184,1.895,2.051],
    [852,-1093,2.148,2.107],
    [905,-1099,2.004,2.359],
    [914,-1141,2.231,1.948]
  ]){
    shop.block('base',x,n,.086,w,d,.131,0xa8a193,G,1.372)
    shop.block('grass',x,n,.217,w-.246,d-.246,.053,0x62823d,G,1.786)
  }
  // West and south facades meet at the chamfered corner of the old bank.
  bankBays(frame(shop,795.64,-1253.238,-1.572),42.229,10,14.478)
  bankBays(frame(shop,811.929,-1281.817,-.013),14.714,3,17.433)
  bankCorner(shop,801.341,-1275.711)
  shop.block('slab',814.062,-1236.323,11.129,8.086,10.393,.519,0xac9480,R,1.873)
  hipTop(frame(shop,814.062,-1236.323,1.557),10.596,8.253,11.653,2.436,0x925444)
  for(const s of signs)shop.block('base',814.062,-1236.282+s*4.99,.081,7.796,.562,11.072,0xa86e53,B,1.616)
  shop.block('plain',814.121,-1236.282,.091,7.233,9.646,11.039,0xac5b43,B)
  for(const t of [-1,0,1])for(const h of [2.891,7.039]){
    const y=-1236.281+t*2.913
    shop.block('plain',817.812,y,h,.183,1.703,2.654,0x424945,B)
    shop.block('plain',817.907,y,h,.089,.092,2.654,0xe0cda9,B)
    shop.block('plain',817.922,y,h-.14,.242,2.017,.144,0xcaba9d,B)
  }
  for(const [x,n,w,d] of [[889.381,-1108.714,58.748,43.173],[948.473,-1272.364,34.972,8.905]]){
    shop.block('court',x,n,.076,w,d,0,0xb8ad9f,G,2.032)
  }
}
