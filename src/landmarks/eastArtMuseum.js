import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {glyph} from './palaceChangyin.js'
import {palaceRoof} from './palaceRoofs.js'
import {hutongRange,streetBuilding,brickScreen} from './eastStreetWorkshop.js'

// 中国美术馆. © OpenStreetMap contributors, ODbL.
// gardens7/0_-2. BJ-3 June and December 2025. Street examples:
// https://www.topnews.cn/news/145ED1E149B04572
// https://travelnews.qunar.com/ugc/beijing-free-museum
// http://www.thepaper.cn/newsDetail_forward_4384028
// https://m.ctrip.com/webapp/you/community/detail?articleId=326767589
// https://www.nipic.com/show/4814940.html
// https://tw.trip.com/moments/detail/beijing-1-143100470/
// https://www.culturedc.cn/venue-detail.html?resId=20426
// The roofs follow the survey or a visible secondary range. Heights,
// rear and side elevations, trees, gates and fittings are estimates.
const B='building',G='ground',R='roof'
const rows=[
  [1036,1027.12,1165.75,9.04,5.89,1.583,2.937],
  [1057,993.86,1324.13,27.38,11.61,0.017,3.188],
  [1058,988.01,1312.26,17.74,7.09,-0.014,3.01],
  [1059,1040.33,1317.7,22.36,3.09,-0.019,2.766],
  [1061,1047.38,1327.87,8.24,3.91,0.183,2.817],
  [1062,1060.46,1344.34,6.13,3.99,-0.058,2.821],
  [1063,1061.57,1330.48,7.2,4.23,1.396,2.836],
  [1069,1058,1230.58,139.4,86.78,-0.019,0],
  [1070,1024.04,1280.64,12.45,8.15,0.077,3.075],
  [1071,1025.39,1292.406,14.544,9.254,1.71,3.188]
]
export const eastArtMuseumTrees=[
  [1004,1298,9.647,3.728],
  [1022.307,1314.748,10.978,3.146],
  [1056,1313,9.351,3.477],
  [1048,1285,7.496,4.505],
  [1055,1287,9.273,4.359],
  [1068,1287,7.558,4.326],
  [1076,1291,9.904,4.29],
  [1087,1292,11.187,4.113],
  [1093,1291,7.789,3.328],
  [999,1178,9.747,3.921],
  [1009,1171,9.155,3.646],
  [1018,1177,8.036,4.063],
  [1028,1177,7.938,4.147],
  [1032,1186,11.34,3.226],
  [1090,1182,9.362,4.013],
  [1109,1172,10.887,4.231],
  [1099,1177,10.507,3.968],
  [1111,1180,10.452,4.263],
  [1117,1174,8.404,4.264],
  [1128,1185,11.325,4.44],
  [1132,1210,9.705,3.209],
  [1131,1234,10.87,3.986],
  [1130,1250,10.267,4.363],
  [1131,1266,10.943,4.54],
  [982.538,1217.262,9.586,3.946],
  [982.461,1238.019,7.624,4.037],
  [982.461,1263.019,9.043,4.438]
]

// Grey stone wings, repeating upper loggia and the stacked central roofs.
function galleryRange(shop,x,n,w,d,a,h,count,front){
  const f=frame(shop,x,n,a),v=d*.5-.159,p=(w-.932)/count
  const stone=0xddd4c4
  f.block('base',0,0,.072,w-.123,d-.154,.912,0xaa9e8b,B,2.113)
  f.block('plain',0,0,.984,w-.289,d-.375,h-1.287,stone,B)
  for(const k of signs){
    f.block('plain',0,v*k,h-1.021,w-.12,.721,.432,0xcac0aa,B)
    f.block('plain',0,v*k,6.117,w-.207,.567,.362,0xb9b1a2,B)
    for(let j=0;j<count;j++){
      const u=(j+.5-count*.5)*p
      for(const [z,height] of [[1.522,3.971],[7.259,4.115],[12.432,2.92]]){
        if(z+height>h)continue
        f.block('plain',u,v*k,z,p-.314,.143,height,0x536269,B)
        for(const m of [-1,0,1])f.block('plain',u+m*(p-.287)*.5,k*(v+.114),z,.099,.106,height,0x705b46,B)
        f.block('plain',u,k*(v+.131),z+height-.734,p-.197,.157,.118,0xa5957e,B)
      }
      f.block('plain',u+p*.5,k*(v+.174),.766,.342,.391,h-.985,0xd8cbb4,B)
      if(front&&k<0){
        f.block('plain',u+p*.5,-v-.659,12.434,.433,.571,h-12.604,0xeee3cf,B)
        f.block('plain',u,-v-.731,12.332,p+.032,.817,.275,0xc8bba8,B)
        for(let t=-2;t<=2;t++)f.block('plain',u+t*p*.169,-v-.823,12.601,.111,.107,.697,0xcabdac,B)
        f.block('plain',u,-v-.818,13.233,p,.166,.104,0xcabfae,B)
        f.block('plain',u,-v-.675,h-.829,p,.913,.338,0x805235,B)
      }
    }
  }
  for(const side of signs){
    const m=Math.max(2,Math.round(d/4.667))
    if(d>8)for(let i=0;i<m;i++){
      const v=(i+.5-m/2)*(d-2.147)/m
      for(const z of [1.921,7.416]){
        f.block('plain',side*(w*.5-.086),v,z,.227,2.372,3.367,0x516267,B)
        f.block('plain',side*(w*.5+.089),v,z,.156,.119,3.413,0xccc4b5,B)
        f.block('plain',side*(w*.5+.074),v,z-.168,.336,2.743,.163,0xb3aa97,B)
      }
    }
    if(front&&d>10)for(let i=0;i<count;i++){
      const u=(i+.5-count*.5)*p
      f.block('plain',u,side*(v+.821),12.405,p-.796,.176,2.459,0x5a3a34,B)
      f.block('plain',u,side*(v+.925),13.115,p-.876,.087,1.702,0x674b41,B)
      for(const k of signs)f.block('plain',u+k*(p-.928)/2,side*(v+.975),12.417,.112,.162,2.353,0x89342c,B)
      f.drum('plain',u,side*(v+1.093),13.748,.294,.422,.598,0xb63222,B,10)
      f.drum('plain',u,side*(v+1.093),14.346,.414,.277,.452,0xae2e20,B,10)
      f.block('plain',u,side*(v+1.091),14.798,.043,.047,1.326,0x8e7148,B)
    }
  }
  f.block('slab',0,0,h-.311,w,d,.373,0xb2aa9d,R,2.254)
  if(front)palaceRoof(f,0,0,w+1.711,d+1.997,h+.223,2.245,w-3.421,d-3.773)
  else for(const k of signs)f.block('plain',0,k*(d/2-.173),h+.062,w,.311,.533,0xa49885,R)
}
export function buildEastArtMuseum(shop){
  for(const r of rows)hutongRange(shop,r)
  for(const [i,x,n,w,d,a,levels,e,rise,count] of [
    [1060,1029.341,1305.513,39.454,10.438,-0.016,3,10.019,1.761,10],
    [1072,988.74,1286.65,37.444,19.984,-0.017,3,10.554,0,10]
  ]){
    const wall=[0xb2a899,0xc1b09d,0xc8b8a8,0xb0a395,0xd0c2b6][i%5]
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
    [998.464,1300.776,1009.321,1300.58],
    [1049.162,1299.863,1056.934,1299.723],
    [997.092,1315.818,1039.458,1315.056],
    [981.296,1261.421,981.568,1276.564],
    [981.936,1296.973,982.013,1301.276],
    [982.059,1303.816,982.144,1308.583],
    [982.529,1329.957,982.628,1335.428],
    [1030.134,1293.437,1030.253,1300.065],
    [1030.449,1310.929,1030.542,1316.127],
    [1030.606,1319.644,1030.702,1324.993],
    [1030.748,1327.532,1030.854,1333.433]
  ])brickScreen(shop,...s)
  for(const [j,[x,n,w,d]] of [
    [1003.893,1302.288,11.1,3.34],
    [1053.048,1301.403,8.015,3.34],
    [1018.275,1317.047,42.614,3.34]
  ].entries())shop.block(j%3===0?'slab':'court',x,n,.074+.0002*j,w,d,0,
    [0xa8a293,0xb9b4ac,0xb4b1a7][j%3],G,1.431)
  for(const [x,n,w,d] of [
    [1004,1298,1.931,2.047],
    [1056,1313,2.123,2.3],
    [1048,1285,1.887,1.866],
    [1055,1287,2.317,2.321],
    [1068,1287,2.024,2.31],
    [1076,1291,2.327,2.235],
    [1087,1292,2.281,2.063],
    [1093,1291,2.292,1.773],
    [999,1178,2.223,2.317],
    [1009,1171,2.362,2.295],
    [1018,1177,1.881,2.322],
    [1028,1177,2.022,2.275],
    [1032,1186,1.974,1.999],
    [1090,1182,2.037,2.149],
    [1109,1172,1.991,1.877],
    [1099,1177,2.347,2.065],
    [1111,1180,2.038,2.352],
    [1117,1174,1.984,1.92],
    [1132,1210,2.156,2.086],
    [1131,1234,2.327,1.938],
    [1130,1250,1.996,1.943],
    [1131,1266,2.242,2.099]
  ]){
    shop.block('base',x,n,.086,w,d,.131,0xa8a193,G,1.372)
    shop.block('grass',x,n,.217,w-.246,d-.246,.053,0x62823d,G,1.786)
  }
  // The plan steps out on both sides. Retain the circular return to the north.
  galleryRange(shop,1054.62,1231.065,113.587,49.107,-.019,16.94,26,true)
  galleryRange(shop,1058.127,1205.358,72.429,3.413,-.019,13.155,16,true)
  for(const [x,n,w,d] of [
    [1004.832,1199.149,33.948,20.111],[1110.489,1196.622,32.453,18.728],
    [1005.29,1262.201,30.671,17.461],[1111.987,1259.497,29.289,18.643],
  ])galleryRange(shop,x,n,w,d,-.019,12.136,8,false)
  const f=frame(shop,1058.326,1224.728,-.019)
  f.drum('base',0,31.841,.072,18.564,18.565,14.438,0xb9b2a7,B,40)
  f.drum('plain',0,31.841,14.51,18.992,19.078,.778,0xcabdac,R,40)
  f.drum('plain',0,31.841,15.288,17.746,17.241,.483,0x666361,R,40)
  for(const s of signs)for(let j=0;j<6;j++){
    const u=s*(18.121+j*5.741)
    f.block('plain',u,3.891,17.091,5.317,15.314,.546,0x767d7b,R)
    for(let i=0;i<4;i++)f.block('plain',u,3.891+(i-1.5)*3.721,17.637,5.061,3.492,.106,0xaab1ad,R)
  }
  f.block('plain',0,-.425,16.923,21.83,21.517,13.543,0xddd4c4,B)
  for(const [width,base,rise,span] of [[30.912,17.54,2.713,21.821],[27.315,20.706,2.557,20.483],[24.913,23.646,2.581,19.315],[23.622,30.521,4.394,.154]]){
    palaceRoof(f,0,-.453,width,width,base,rise,span,span<1?0:span,0,span<1)
    for(const s of signs)for(let j=-8;j<=8;j++){
      const u=j*(width-4.733)/16
      f.block('plain',u,s*(width/2-1.457)-.453,base-.772,.352,.97,.546,0x74492d,B)
      f.block('plain',s*(width/2-1.457),u-.453,base-.772,.97,.352,.546,0x74492d,B)
    }
  }
  for(const s of signs)for(let i=-4;i<=4;i++){
    f.block('plain',i*2.274,s*10.878-.425,26.104,1.91,.341,3.724,0x546063,B)
    f.block('plain',s*11.054,i*2.27-.42,26.104,.308,1.93,3.721,0x535d61,B)
  }
  f.block('plain',0,-23.153,1.161,17.967,4.713,6.893,0x3b4143,B)
  for(let i=-6;i<=6;i++)f.block('plain',i*1.387,-25.567,1.177,.118,.168,5.651,0xa5997d,B)
  for(const s of signs){
    for(const t of [4.983,12.713]){
      f.block('base',s*t,-26.051,.697,1.124,2.464,8.187,0xd9cebb,B,2.334)
      f.block('plain',s*t,-26.051,8.884,1.833,2.885,.865,0x765839,B)
      f.block('plain',s*t,-26.051,9.749,2.448,3.054,.579,0xa88352,B)
    }
    f.block('plain',s*8.899,-26.044,7.223,7.371,1.73,1.225,0x6c6248,B)
  }
  f.block('plain',0,-25.817,10.051,30.882,6.343,.832,0x7e512c,B)
  for(let i=-14;i<=14;i++){
    f.block('plain',i*1.017,-29.001,10.229,.316,.564,.533,0x476257,B)
    f.block('plain',i*1.017,-29.274,10.374,.671,.269,.126,0x9c814e,B)
  }
  for(const side of signs)for(const x of [4.983,12.713]){
    f.block('plain',side*x,-27.321,7.698,.904,.147,1.097,0x37534a,B)
    f.block('plain',side*x,-27.433,7.927,.532,.112,.537,0xb79759,B)
    f.block('plain',side*x,-27.489,8.037,.308,.084,.321,0x365c52,B)
  }
  palaceRoof(f,0,-25.834,32.877,8.993,11.087,2.941,25.736,0)
  f.block('plain',0,-27.518,7.741,8.551,.478,2.347,0xf2e9d5,B)
  glyph(f,0,-27.794,8.956,7.482,1.65,'中国美术馆',0xa67e36)
  for(let i=0;i<7;i++)f.block('slab',0,-32.367+i*.467,.064,32.463,.476,.16*(i+1),0xc2b6a5,G,1.348)
  f.block('slab',0,-24.981,.073,32.48,8.713,1.12,0xc7bcad,G,1.781)
  f.block('court',0,-47.541,.078,41.744,29.623,0,0xc6bbab,G,1.934)
}
