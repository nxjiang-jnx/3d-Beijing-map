import {glass} from './eastDongSiGlass.js'
import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {northCourt,northBlock,bike} from './eastJingShanDetail.js'
import {hipTop} from './eastStreetWorkshop.js'

// South frontage of Dongsi Xidajie, east of Daduofu Xiang.
// © OpenStreetMap contributors, ODbL. gardens7/1_-1, ways 476128599,
// 476128573, 476128592 and 476128593. June / December 2025 Beijing-3.
// White bands, projecting bays, red brick, street hedge and ground-floor
// variations from July 2015 and July 2017. Rear elevations, courtyard
// structures, storey heights, bars and plant positions are inferred.
// https://map.baidu.com/?panotype=street&panoid=09002200011507150433246885O
// https://map.baidu.com/?panotype=street&panoid=09002200011507150433266545O
// https://map.baidu.com/?panotype=street&panoid=09002200011507150433330405O
// https://map.baidu.com/?panotype=street&panoid=09002200011507150433374395O
// https://map.baidu.com/?panotype=street&panoid=09002200121707101401495992M
// https://map.baidu.com/?panotype=street&panoid=09002200121707101401447072M
// https://map.baidu.com/?panotype=street&panoid=09002200121707101401407332M
const B='building',R='roof',G='ground',W='wall'
const white=0xe8e5dd,steel=0x55524e,red=0xae453a
const rows=[
  [0,1650.381,1021.727,15.345,2.714,1.549,3.321,0],
  [4,1602.68,1033.77,10.481,7.463,-.108,3.586,0],
  [5,1624.74,1060.73,55.834,13.319,-.038,0],
  [6,1641.26,1043.36,20.941,6.384,-.134,4.416,0],
  [7,1640.51,1037.36,5.788,2.829,-.401,3.478,0],
  [74,1587.77,1035.22,10.989,43.79,.015,0],
  [145,1633.43,1010.24,27.28,32.24,-.006,0],
  [146,1629.46,984.67,12.449,5.961,1.561,3.274,0],
  [149,1614.2,982.2,17.837,6.23,.008,3.604,1.141,5,[1,3]],
  [150,1605.55,1000.68,47.51,18,-.018,0]
]
export const eastDongSiBrickTrees=[
  [1596.51,1073.712,12.831,4.135],
  [1605.118,1073.167,11.918,4.417],
  [1636.722,1072.421,11.715,4.302],
  [1645.644,1072.119,9.16,3.719],
  [1578.731,1063.832,13.049,5.116],
  [1579.901,1043.922,11.136,3.627],
  [1578.035,1015.316,14.028,4.741],
  [1576.618,1004.673,9.339,3.317],
  [1612.364,1034.153,12.37,4.133],
  [1602.619,1015.753,10.29,3.137]
]
function casement(f,u,z,level,bay,balcony,grille,ac){
  const width=balcony?1.995:bay%3===2?1.222:1.453
  const y=balcony?-.996:-.053
  const sill=z+(balcony?.874:.931),top=z+(balcony?2.876:2.551)
  if(balcony){
    f.block('plain',u,-.52,z+.035,width+.097,1.196,.191,white,B)
    f.block('plain',u,-.474,z+.226,width,1.047,2.627,0x585654,B)
    f.block('plain',u,y-.077,z+.203,width,.191,.68,0x4a4240,B)
    for(let j=-5;j<=5;j++)f.block('plain',u+j*.169,y-.193,z+.229,.063,.068,.633,0x998f85,B)
  }
  const trim=grille?0xa7a29a:white
  f.block('plain',u,y,sill,width,.127,top-sill,trim,B)
  glass(f,u,y-.077,sill+.099,width-.143,.075,top-sill-.197,
    [0xcaced2,0xcacaca,0xffffff,0xcacacf][(level+bay)%4])
  f.block('plain',u,y-.127,sill,.064,.071,top-sill,trim,B)
  f.block('plain',u,y-.119,top-.381,width,.064,.057,trim,B)
  if(grille){
    for(let j=-3;j<=3;j++)f.block('plain',u+j*width/7,y-.189,sill,.028,.063,top-sill,0x6e645c,B)
    for(const h of [sill,top-.096])f.block('plain',u,y-.187,h,width+.088,.185,.065,0x73675c,B)
  }
  if(ac){
    const x=u+.329
    f.block('plain',x,-.289,z+.276,.864,.562,.552,0xd6cebe,B)
    f.block('plain',x-.087,-.58,z+.347,.478,.035,.41,0x6a6a64,B)
    for(let j=0;j<4;j++)f.block('plain',x-.087,-.603,z+.39+.104*j,.49,.03,.028,0xaaa499,B)
    f.band('plain',[x+.413,-.326,z+.375],[x+.592,-.054,z+1.123],.056,0xd3c8b4,B)
  }
}
function elevation(f,w,count,balconies,piers,lane,quiet){
  for(let j=0;j<=count;j++){
    const p=(j/count-.5)*w
    if(!j||j===count||piers.includes(j)){
      const width=j===0||j===count?.366:.421
      f.block('plain',p-(j===count?.183:j===0?-.183:0),-.036,.315,width,.174,14.863,white,W)
    }
    if(j===count)break
    const u=p+w/(count*2)
    if(j%5===1&&!quiet)f.block('plain',u+w/count*.415,-.102,.113,.136,.15,15.084,0x85382b,B)
    for(let level=0;level<5;level++){
      const z=.253+level*2.965
      if(!level&&piers.includes(j)){
        f.block('plain',u,-.099,z,1.59,.271,2.354,0x443730,B)
        f.block('door',u,-.228,z+.022,1.297,.077,2.235,0x7b6457,B,1.164)
        f.block('slab',u,-.394,.066,1.978,.827,.201,0x9e978d,G,1.121)
        continue
      }
      const balcony=level>0&&balconies.includes(j)&&(level>1||j%2||lane)
      const grille=!quiet&&!balcony&&(level===1||(level+3*j)%7===0)
      casement(f,u,z,level,j,balcony,grille,!quiet&&level&&!balcony&&(level*3+j)%5<3)
    }
  }
}
function block(shop,x,n,yaw,w,d,lane){
  const f=frame(shop,x,n,yaw)
  f.block('base',0,0,.069,w,d,.26,0x7a7874,B,1.376)
  f.block('lime',0,0,.329,w,d,2.872,lane?0x6e6b68:white,W,2.846)
  f.block('eastMasonry',0,0,3.201,w,d,11.838,red,W,2.093)
  for(let h=1;h<5;h++){
    f.block('plain',0,0,.102+h*2.965,w+.263,d+.259,h===4?.336:.173,white,W)
  }
  f.block('plain',0,0,14.932,w+.617,d+.582,.347,0xe2dcd3,B)
  hipTop(f,w+.676,d+.644,15.279,1.522,0x715955)
  const count=lane?14:18
  for(let j=0;j<5;j++){
    const u=(j-2)*w*.167
    f.block('eastMasonry',u,.36,16.569,.636,.692,.841,red,R,2.029)
    f.block('plain',u,.36,17.41,.731,.764,.139,0xa19a91,R)
  }
  elevation(frame(f,0,-d/2,0),w,count,lane?[1,4,6,10,12]:[1,4,7,10,13,16],lane?[3,7,11]:[3,6,9,12,15],lane,false)
  elevation(frame(f,0,d/2,Math.PI),w,count,[2,6,10],[4,10],false,true)
  for(const k of signs){
    const g=frame(f,k*w/2,0,k*Math.PI/2)
    for(let j=0;j<5;j++)for(const u of signs)casement(g,u*d*.21,.253+j*2.965,j,u+1,false,j===1,j>1&&u===1)
  }
  if(lane)return
  const q=frame(f,0,-d/2,0)
  q.block('base',0,-4.512,.075,54.613,3.816,.286,0xafa285,G,1.758)
  for(const k of signs)q.block('grass',0,-4.512+k*.911,.361,54.36,.574,.674,0x49622e,G,2.454)
  for(const h of [.477,1.442])q.block('plain',0,-3.712,h,54.493,.081,.086,0x3c493e,W)
  for(let j=-123;j<=123;j++)q.block('plain',j*.221,-3.724,.36,j%9?.035:.089,.062,1.217,0x394a40,W)
  q.block('path',0,-8.746,.072,57.991,4.604,0,0xbcb2a1,G,1.245)
  for(const [u,t]of [[-5.1,.15],[-6.87,-.117],[14.65,1.79]])bike(q,u,-7.114,t,0x2f545c)
}
function courts(shop){
  // The T and L footprints are broken up at their actual setbacks.
  northBlock(shop,[145,1633.434,1017.415,27.034,16.984,-.024,4,12.367,0,8],0xad9981)
  northBlock(shop,[145,1637.506,1000.975,15.142,11.129,1.556,4,12.217,0,4],0xad9981)
  northBlock(shop,[150,1605.219,997.87,46.669,11.782,-.021,4,12.863,0,14],0x996256,undefined,true)
  northBlock(shop,[150,1588.778,1006.985,12.591,5.659,-.019,4,12.822,0,4],0x996256)
  const f=frame(shop,1621.396,1049.669,-.038)
  f.block('path',0,0,.079,52.539,5.62,0,0x938f88,G,1.615)
  for(let i=-6;i<=1;i++)f.block('plain',-4.27+2.659*i,-.08,.086,.083,4.844,0,0xe4dfcf,G)
}
export function buildEastDongSiBrick(shop){
  northCourt(shop,rows,[],[],[[1599.978,1022.889,11.587,10.375],[1619.087,1028.361,20.379,3.146]],[])
  block(shop,1624.74,1060.73,Math.PI-.038,55.235,12.182,false)
  block(shop,1587.77,1035.22,-1.556,43.021,10.132,true)
  courts(shop)
}
