import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {glyph} from './palaceChangyin.js'
import {hutongRange,streetBuilding} from './eastStreetWorkshop.js'

// 瑞安宾馆与周边楼群. © OpenStreetMap contributors, ODbL.
// gardens7/0_1. BJ-3 June and December 2025. Street examples:
// https://hotels.ctrip.com/hotels/detail/?hotelId=469544&v2_mod=24&v2_version=E
// https://www.toutiao.com/article/7656358375194493459
// https://hotels.ctrip.com/hotels/469544.html
// https://hotels.ctrip.com/hotels/detail/?hotelId=469544&isFull=T&v2_mod=60&v2_version=E
// The roofs follow the survey or a visible secondary range. Heights,
// rear and side elevations, trees, gates and fittings are estimates.
const B='building',G='ground',R='roof'
const rows=[
  [150,464.94,-1088.75,23.62,5.71,-0.313,0],
  [151,458.85,-1115.07,27.29,13.47,1.62,3.188],
  [152,580.26,-1107.67,143.79,62.22,-0.013,0],
  [865,516.4,-1147.6,17.66,7.92,0.009,0],
  [866,545.94,-1142.16,7.3,2.7,-0.121,0],
  [152,580.26,-1107.67,144.06,62.53,-0.013,0]
]
export const eastRuiAnTrees=[
  [519.262,-1068.276,8.413,3.669],
  [526.307,-1068.252,9.376,4.338],
  [548.513,-1062.097,7.389,4.327],
  [561.524,-1068.552,10.731,3.819],
  [578.385,-1062.823,9.14,4.004],
  [592.893,-1068.914,8.58,4.211],
  [608.128,-1063.274,7.791,3.534],
  [620.262,-1069.276,9.503,3.871],
  [650,-1063,10.178,3.825],
  [660,-1096,10.955,3.913],
  [676,-1072,8.11,4.34],
  [694,-1074,8.107,4.066],
  [717,-1075,10.056,3.367],
  [731,-1068,10.644,3.887],
  [730,-1093,10.392,4.204],
  [719,-1117,8.326,3.767],
  [713,-1125,10.502,3.337],
  [720,-1140,8.955,4.295],
  [698,-1140,8.043,3.615],
  [688,-1131,11.189,3.659],
  [659,-1121,9.086,4.445],
  [670,-1143,8.118,3.163],
  [648,-1142,10.624,3.162],
  [619,-1145,8.156,3.665],
  [591,-1145,10.889,3.217],
  [579,-1146,8.067,4.175],
  [568,-1143,11.301,3.811],
  [545.256,-1144.548,9.376,4.117],
  [472,-1128,7.874,3.589],
  [486,-1138,8.372,3.766],
  [499,-1123,8.941,3.172]
]

export function buildEastRuiAn(shop){
  for(const r of rows)hutongRange(shop,r)
  for(const [i,x,n,w,d,a,levels,e,rise,count] of [
    [153,674.21,-1121.64,13.544,10.294,0.006,2,6.969,1.552,4],
    [154,707.05,-1091.35,32.724,16.594,-0.041,3,10.138,2.644,9],
    [155,744.32,-1091.64,146.944,12.484,1.545,8,27.942,0,39],
    [231,672.58,-1154.83,14.584,10.284,-0.028,2,6.376,1.99,4],
    [232,706,-1157.36,33.444,15.984,-0.024,3,10.113,0,9],
    [867,490.26,-1152.7,30.134,16.684,-0.012,4,13.548,0,8]
  ]){
    const wall=i===155?0xe0ddce:[0xb2a899,0xc1b09d,0xc8b8a8,0xb0a395,0xd0c2b6][i%5]
    const roof=i===154?0x6d635f:[0x656464,0x6a6b6a,0x74716d,0x676965][i%4]
    const f=streetBuilding(shop,x,n,w,d,a,levels,e,rise,count,wall,roof)
    if(i===155){
      // Pale vertical bays and blue-grey glazing along the street elevation.
      const v=-d/2-.19
      f.block('plain',0,v,.564,w-.526,.268,e-.672,0xd5d2c5,B)
      for(let l=0;l<levels-1;l++)for(let j=0;j<count;j++){
        const z=4.086+l*3.296,u=(j+.5-count*.5)*(w-1.537)/count
        f.block('plain',u,v-.176,z,2.433,.129,2.452,0x506369,B)
        for(const t of [-1,0,1])f.block('plain',u+1.208*t,v-.287,z,.083,.096,2.462,0xded9c8,B)
        f.block('plain',u,v-.28,z+1.736,2.342,.147,.091,0xafa999,B)
        f.block('plain',u-1.636,v-.292,z-.43,.457,.622,3.306,0xe4dfce,B)
      }
      f.block('plain',0,v-.243,.33,14.533,.17,3.658,0x445352,B)
      f.block('plain',0,v-1.483,3.901,17.124,3.416,.416,0xc9c1ad,B)
      for(const s of signs)for(let j=0;j<3;j++)
        f.block('base',s*(4.665+j*1.367),v-2.359,.078,.546,.685,3.878,0xc2bcac,B,1.49)
      glyph(f,0,v-3.255,4.103,4.437,.374,'瑞安宾馆',0x725239)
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
    [548.513,-1062.097,2.318,2.36],
    [650,-1063,2.012,1.808],
    [660,-1096,2.076,1.933],
    [676,-1072,2.076,1.82],
    [694,-1074,1.958,2.158],
    [717,-1075,2.06,2.024],
    [731,-1068,2.211,1.866],
    [730,-1093,2.095,1.779],
    [719,-1117,2.259,2.008],
    [713,-1125,1.998,2.257],
    [720,-1140,2.2,1.988],
    [698,-1140,2.086,2.331],
    [688,-1131,1.977,1.787],
    [659,-1121,2.095,1.97],
    [670,-1143,2.06,2.286],
    [648,-1142,1.976,2.278],
    [619,-1145,2.057,1.941],
    [591,-1145,2.128,2.08],
    [568,-1143,2.098,2.195],
    [472,-1128,2.354,2.117],
    [486,-1138,2.121,2.179],
    [499,-1123,1.892,2.354]
  ]){
    shop.block('base',x,n,.086,w,d,.131,0xa8a193,G,1.372)
    shop.block('grass',x,n,.217,w-.246,d-.246,.053,0x62823d,G,1.786)
  }
  // The outer footprint is a perimeter block. Preserve the planted court
  // and the pale rectangular roof on its west side in both orthophotos.
  for(const [x,n,w,d,a] of [
    [580.431,-1087.214,143.231,20.487,-.013],
    [579.899,-1129.284,143.399,18.453,-.013],
    [517.087,-1108.426,22.517,15.953,1.557],
    [620.803,-1108.733,61.072,20.168,-.013],
  ]){
    const f=streetBuilding(shop,x,n,w,d,a,6,21.486,0,Math.round(w/3.813),0xbdafa0)
    f.block('slab',0,0,21.537,w-.945,d-1.491,.174,0xb4a89c,R,3.636)
  }
  shop.block('plain',539.196,-1107.923,.113,26.773,22.521,12.236,0xcfc8bf,B)
  shop.block('plain',539.196,-1107.923,12.349,26.926,22.672,.584,0xbcc6c5,R)
  shop.block('grass',571.628,-1107.856,.079,36.813,18.262,0,0x698551,G,2.338)
}
