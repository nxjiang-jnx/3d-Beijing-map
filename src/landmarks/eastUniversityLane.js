import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'
import {hipTop} from './eastStreetWorkshop.js'
import {northCourt,bike,laneGate,northBlock} from './eastJingShanDetail.js'

// 大学夹道与院落. © OpenStreetMap contributors, ODbL.
// gardens7/0_-2, Beijing-3 June and December 2025. Nearby street examples:
// http://www.douban.com/note/664099704/?type=collect
// https://weibo.cn/sinaurl?u=https%3A%2F%2Farticle.xuexi.cn%2Farticles%2Findex.html%3Fart_id%3D4291036496150361511%26item_id%3D4291036496150361511%26study_style_id%3Dfeeds_opaque%26pid%3D%26ptype%3D-1%26source%3Dshare%26share_to%3Dweibo
// https://m.dianping.com/ugcdetail/386395785?sceneType=0&bizType=29&msource=baiduappugc
// http://www.sohu.com/a/474479640_121106842
// https://www.sohu.com/a/815017235_121106842
// http://www.timeoutcn.com/m/timeOutArticleDetail.html?id=249
// Dimensions follow recorded outlines. Small secondary roofs, heights,
// trees, gates, shop positions and hidden elevations are approximate.
const B='building',G='ground',R='roof',W='wall'
const rows=[
  [1912,451.55,1332.7,15.69,3.95,1.674,2.819],
  [1914,450.41,1316.37,10.38,8.13,4.968,3.385,1.814,3,[1]],
  [1915,451.45,1294.28,18.83,8.14,4.77,3.822,1.816,5,[1,4]],
  [1939,438.15,1317.28,6.11,5.03,1.834,2.885],
  [1940,440.57,1328.79,10.3,10.26,0.072,3.385,2.233,3,[1]],
  [1943,378.046,1318.269,9.548,7.69,-0.011,3.385,1.727,3,[1]],
  [1996,383.28,1384.56,24.16,4.99,-0.037,3.385,1.195,7,[1,3,5]],
  [2004,383.9,1370.53,14.55,14.51,-0.001,3.188],
  [2005,430.42,1357.89,24.14,24.09,1.53,0],
  [2006,431.02,1389.86,7.14,6.07,2.093,2.948],
  [2008,431.94,1398.23,5.07,3.93,1.661,2.818],
  [2009,440.38,1427.65,17.86,8.51,4.731,0],
  [2030,381.17,1429.89,18.14,6.9,-0.042,2.999]
]
const secondary=[
  [412,1389,18.73,7.69,0.01,3.317,1.727,5,[1,4]],
  [445,1390,8.73,6.69,0.02,2.986]
]
const walls=[
  [413.234,1452.33,450.926,1451.651],
  [376,1281,408.33,1280.418],
  [375.017,1283.936,375.256,1297.211],
  [375.302,1299.75,375.562,1314.237],
  [375.708,1322.354,376.038,1340.671],
  [376.084,1343.21,376.443,1363.159],
  [376.71,1378.006,376.784,1382.09],
  [376.881,1387.508,376.966,1392.234],
  [452.728,1387.468,453.47,1428.662]
]
const pads=[
  [392.165,1282.319,32.576,3.34]
]
const beds=[
  [433.62,1433.93,2.123,2.3],
  [431.5,1337.83,1.887,1.866],
  [425.07,1432.18,1.889,2.262],
  [407.04,1394.7,2.312,2.174],
  [406.01,1430.08,1.916,1.851],
  [398.86,1398.62,2.144,2.095],
  [394.32,1430.06,2.362,2.295],
  [415.63,1430.44,1.974,1.999],
  [378.41,1286.01,2.037,2.149],
  [446.182,1429.7,2.347,2.065],
  [380.93,1356.45,2.156,2.086],
  [452.8,1361.43,2.327,1.938],
  [372.35,1393.78,1.996,1.943],
  [432.71,1327.92,2.242,2.099],
  [452.93,1380.53,1.896,2.143]
]
const blocks=[
  [1938,426.03,1287.01,31.514,8.134,0.066,2,7.026,1.541,9],
  [1941,395.987,1337.741,33.362,13.073,0.038,3,11.561,0,8],
  [1941,395.684,1323.562,14.973,8.041,1.609,3,11.561,0,4],
  [1942,409.5,1301.36,61.964,14.704,0.015,3,11.644,0,17],
  [2007,413.05,1410.76,76.284,10.224,0.025,3,9.815,1.674,21],
  [2010,412.85,1444.23,76.834,10.394,0.031,3,9.885,1.672,21]
]
export const eastUniversityLaneTrees=[
  [441.427,1438.948,7.921,3.804],
  [439.624,1405.148,10.978,3.146],
  [433.62,1433.93,9.351,3.477],
  [431.5,1337.83,7.496,4.505],
  [429.226,1438.572,9.273,4.359],
  [425.07,1432.18,11.227,4.469],
  [424.597,1404.93,8.718,4.442],
  [406.427,1293.008,9.904,4.29],
  [407.04,1394.7,11.315,4.261],
  [406.01,1430.08,10.915,3.843],
  [398.86,1398.62,11.015,3.141],
  [398.675,1437.638,10.425,4.461],
  [394.32,1430.06,9.155,3.646],
  [375.51,1403.6,8.036,4.063],
  [374.714,1308.381,7.493,4.471],
  [410.414,1383.598,7.938,4.147],
  [375.18,1329.22,8.701,4.358],
  [415.63,1430.44,11.34,3.226],
  [378.41,1286.01,9.362,4.013],
  [413.849,1437.786,10.887,4.231],
  [372.75,1341.46,8.434,3.392],
  [446.182,1429.7,10.507,3.968],
  [383.291,1403.859,10.452,4.263],
  [372.715,1381.408,8.835,4.544],
  [452.41,1404.67,8.404,4.264],
  [378.467,1436.9,8.374,3.497],
  [387.873,1436.936,11.325,4.44],
  [380.93,1356.45,9.705,3.209],
  [452.8,1361.43,10.87,3.986],
  [372.35,1393.78,10.267,4.363],
  [432.71,1327.92,10.943,4.54],
  [452.93,1380.53,9.586,3.946],
  [452.152,1433.558,9.043,4.438],
  [399.121,1403.889,9.07,3.241]
]
// #2005. The former PKU mathematics building occupies the square plot
// west of Da Xue Jia Dao on the historical plan. Nine openings per face.
// Arcades remain open on both floors. The recessed inner wall, stair
// orientation, hidden roof planes and chimney dimensions are approximate.
function mathHall(shop){
  const x=430.42,n=1357.89,a=-.041
  const root=frame(shop,x,n,a),brick=0x89847d,stone=0xa49d91,rail=0x8d322b
  root.block('base',0,0,.064,23.831,23.831,.779,0x86827b,W,1.392)
  root.block('base',0,0,.843,18.706,18.706,9.433,0x79776e,W,1.376)
  for(const [z,h,w] of [[.821,.191,24.116],[5.441,.238,24.032],[10.164,.238,24.116],[10.511,.133,24.212]]){
    root.block('plain',0,0,z,w,w,h,0xaaa397,B)
  }
  root.block('base',0,0,10.392,23.876,23.876,.198,brick,W,1.326)
  hipTop(root,23.726,23.726,10.631,2.396,0xb76a5c)
  for(const k of signs)for(const t of signs){
    const u=k*8.287,v=t*8.287
    root.block('base',u,v,10.547,.976,.793,1.471,0x998d7b,R,1.274)
    root.block('plain',u,v,12.018,1.131,.964,.15,0xb9ad98,R)
    root.block('plain',u,v,12.168,.813,.641,.102,0x595147,R)
  }
  const pitch=23.196/9,r=(pitch-.522)/2,v=-11.899
  for(let side=0;side<4;side++){
    const f=frame(shop,x,n,a+side*Math.PI/2)
    for(let z of [1.012,5.679]){
      const spring=z+2.931,upper=z+4.527
      f.block('base',0,v+.257,upper-.517,23.654,.521,.497,brick,W,1.483)
      for(let j=0;j<=9;j++){
        const u=(j-4.5)*pitch
        if(j<9){
          f.block('base',u,v+.257,z,.522,.522,upper-z,brick,W,1.412)
          f.block('base',u,v+.195,z,.282,.577,upper-z-.101,0x96928b,W,1.174)
          f.block('plain',u,v+.203,z,.671,.664,.187,stone,B)
          f.block('plain',u,v+.211,spring-.155,.664,.654,.127,0xb9b1a4,B)
          f.block('plain',u,v+.224,spring-.242,.606,.629,.087,0x776d61,B)
          f.block('lattice',u,v-.114,upper-.854,.282,.084,.513,0x6d6257,B,.486)
        }
        if(j===9)continue
        const mid=u+pitch*.5
        const arc=(i,q=r,depth=0)=>[mid+q*Math.cos(Math.PI*i/12),v+depth,spring+q*Math.sin(Math.PI*i/12)]
        for(let i=0;i<12;i++){
          const l=arc(i),t=arc(i+1),p=arc(i,r,.513),q=arc(i+1,r,.513)
          const cap=([x,y])=>[x,y,upper-.463]
          f.quad('base',[l,cap(l),cap(t),t],brick,W,.317,.932)
          f.quad('base',[q,cap(q),cap(p),p],0x77726a,W,.312,.943)
          f.quad('plain',[l,t,q,p],0x64625b,B)
          f.quad('plain',[arc(i,r,-.039),arc(i,r+.132,-.039),arc(i+1,r+.132,-.039),arc(i+1,r,-.039)],
            i%2?0xb0a89c:0x9a9289,B)
        }
        f.block('plain',mid,v-.065,spring+r-.065,.224,.102,.303,0xb4aa99,B)
        if(z>2){
          for(const h of [.107,1.083])f.block('plain',mid,v+.069,z+h,r*2,.104,.093,rail,B)
          for(let h=-5;h<=5;h++)f.block('plain',mid+h*r/5.941,v+.071,z+.178,.059,.065,.921,rail,B)
        }
      }
      for(let j=-3;j<=3;j++){
        const u=j*pitch,h=j?.735:0
        f.block('plain',u,-9.373,z+h,1.693,.136,2.892-h,0x682820,B)
        for(const k of signs){
          f.block('lattice',u+k*.373,-9.456,z+.979,.661,.1,1.648,0x624030,B,.743)
          f.block('plain',u+k*.841,-9.429,z+h,.091,.117,2.903-h,0x933f32,B)
        }
        f.block('plain',u,-9.471,z+2.601,1.776,.173,.133,rail,B)
      }
    }
    if(side===2||side===3){
      for(let j=0;j<6;j++)f.block('slab',0,-12.981+j*.161,.074+j*.156,
        6.957,2.129-j*.322,.156,0xb3aea3,B,1.276)
      for(const k of signs){
        for(const h of [0,1])f.block('plain',k*3.332,-13.801+h*1.743,.118+h*.767,.061,.061,1.004,0x353633,B)
        f.band('plain',[k*3.332,-13.801,1.122],[k*3.332,-12.058,1.889],.061,0x3e3b36,B)
      }
    }
  }
}
export function buildEastUniversityLane(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i,x,n,w,d,a,levels,e,rise,count]=r
    const wall=i===1941?0x9f9d98:i===1942?0xb8ada2:[0xb2a899,0xc1b09d,0xc8b8a8,0xb0a395,0xd0c2b6][i%5]
    const roof=i===2007||i===2010?0xb2aa9b:[0x656464,0x6a6b6a,0x74716d,0x676965][i%4]
    const f=northBlock(shop,r,wall,roof,i===2007||i===2010)
    if(i===1941&&w>19){
      // North-facing entrance of the block across the court.
      for(let j=0;j<=10;j++)f.block('slab',0,d/2+1.513-j*.13,.078+j*.178,
        8.769,3.389-j*.266,.178,0xd9d4c7,B,1.234)
      for(const u of [-4.021,-1.377,1.377,4.021])f.block('plain',u,d/2+.074,2.023,.441,1.191,8.73,0xc8c6bd,B)
      f.block('plain',0,d/2+.116,10.753,9.632,1.522,.555,0xd5d2c6,B)
    }
  }
  mathHall(shop)
  // Summer tree canopy over the north court, and the paved forecourt.
  shop.block('court',413.079,1355.45,.068,78.813,84.611,0,0xb7b0a2,G,1.917)
  shop.block('grass',419.439,1428.09,.064,52.772,20.064,0,0x6e8749,G,2.843)
  shop.block('court',400.126,1287.403,.068,44.626,12.119,0,0xada99f,G,1.327)
  for(const k of signs)for(let j=0;j<7;j++){
    shop.block('plain',430.42+k*15.557,1349.223+j*2.596,.072,4.823,.087,.017,0xdcd7c6,G)
  }
  laneGate(shop,404.783,1280.349,-.018)
  const gate=frame(shop,402.076,1280.041,-.018)
  gate.block('plain',0,0,.931,1.122,.086,.872,0xb69c5e,B)
  glyph(gate,0,-.063,1.451,1.016,.234,'北大二院旧址',0x573a28)
  bike(shop,398.523,1279.397,.082,0x4c4d43)
  bike(shop,400.683,1279.119,.126,0x834032)
}
