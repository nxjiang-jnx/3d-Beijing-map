import {frame} from './palaceCining.js'
import {pitchRoof} from './palaceChaofang.js'
import {officeRange,redWall,stand} from './southSquareSide.js'
import {tiledRange,serviceRoom} from './westMoatSouth.js'
import {signs} from './palaceSurface.js'
import {buildNanChiSouth,nanChiSouthTrees} from './nanChiSouth.js'
import {buildEastQihe,eastQiheTrees} from './eastQihe.js'
import {buildEastErQi,eastErQiTrees} from './eastErQi.js'
import {buildEastJianGan,eastJianGanTrees} from './eastJianGan.js'
import {buildEastBeiHe,eastBeiHeTrees} from './eastBeiHe.js'
import {buildEastYanHe,eastYanHeTrees} from './eastYanHe.js'

// 天安门东侧 · 劳动人民文化宫南门. © OpenStreetMap contributors, ODbL.
// gardens7/0_0, BJ-3 June and December 2025, 1_0_0. Both sets of
// images show grey flanking ridges at 637953172 and four stair slots
// per stand. Leave the centre walk, three approaches and the narrow
// planted parterres along the east-west path open. #787 and #800 are
// already handled as pavement by the south court of 太庙.
// https://special.cpd.com.cn/2023/pingan_beijing/ggpcs/723/t_1096194.html
// http://www.nipic.com/detail/huitu/20130731/193517179201.html
// Bay widths, eaves, surface detail, hidden windows, height and planting
// inferred. The outer sign uses square.js's existing inscription layer.
const N=Math.PI,E=N/2,B='building',W='wall',R='roof',P='road',G='ground'
const stone=0xcac2b4,trim=0xaca69b,red=0x9f3021

function outerCourt(shop){
  officeRange(shop,[[57.002,-421.776,49.689,8.913,false],[57.086,-461.191,28.72,13.513,true],
    [56.516,-500.099,48.827,9.152,false]],-E-.005)
  const f=frame(shop,32.569,-398.886,-.017)
  f.block('base',0,0,.091,11.329,4.992,3.804,0xaca798,W,1.66)
  for(let j=-2;j<=2;j++)f.block('door',j*2.17,-2.561,.228,1.883,.133,3.092,0xc09d77,B,1)
  pitchRoof(f,11.914,5.618,3.896,5.943,true)
  // #849 is the small temporary cover at the north end of the
  // projection. #855 is the separate cabinet at the south end.
  serviceRoom(shop,44.643,-447.951,7.315,4.381,-.003,2.765,0xdcd9ca)
  serviceRoom(shop,45.317,-527.576,9.765,5.333,-.004,2.848,0xb0a798)
  redWall(shop,58.228,-524.656,58.038,-541.498,3.322)
  // The two dark squares #848 and #865 stay flush with the court.
  for(const [n,d] of [[-492.308,7.591],[-512.644,6.458]]){
    shop.block('base',-18.237,n,.114,9.018,d,.213,0xa9a292,G,1.329)
    shop.block('plain',-18.237,n,.327,8.52,d-.552,.098,0x556060,G)
    for(let j=-5;j<=5;j++)
      shop.block('plain',-18.233+.773*j,n,.425,.096,d-.596,.072,0x817e73,B)
  }
  // The Tiananmen platform and apertures belong to square.js. The two
  // narrow strips #863 and #866 are flush with the existing apron.
  for(const [x,n] of [[32.09,-583.861],[-38.183,-583.476]])
    shop.block('plain',x,n,.217,10.763,5.429,0,0xbab3a2,G)
}

function cultureGate(shop){
  // A single vaulted bay in the roadside wall. The lintel course and
  // navy plaque project from the vermilion piers on the south face.
  const f=frame(shop,151.982,-577.174,-.003)
  const radius=2.189,d=4.385,e=2.541,h=6.249
  for(const k of signs){
    f.block('plaster',k*3.077,0,.099,1.781,d,h-.099,0xe0a090,W)
    f.block('base',k*3.077,0,.084,1.863,d+.162,.883,stone,W,1.276)
    for(let j=0;j<12;j++){
      const v=(i,s,cap=false)=>[k*radius*Math.cos(i*N/24),s*d/2,cap?h:e+radius*Math.sin(i*N/24)]
      f.quad('plain',[v(j,-1),v(j,1),v(j+1,1),v(j+1,-1)],0x693324,B)
      for(const s of signs)
        f.quad('plaster',[v(j,s),v(j+1,s),v(j+1,s,true),v(j,s,true)],0xe0a090,W)
    }
    for(const [x,z,w,t] of [[9.121,4.671,10.367,.132],[9.145,.983,10.426,.131]]){
      f.block('plain',x*k,-1.537,z,w,.213,t,red,W)
    }
    f.block('panel',k*7.123,-1.693,2.319,1.324,.114,.841,stone,B)
  }
  f.block('plain',0,0,h,8.287,4.783,.269,0x81775e,W)
  f.block('slab',0,0,h+.269,8.438,4.902,.159,stone,B,1.621)
  pitchRoof(f,8.674,5.005,h+.487,8.046,true)
  f.block('plain',0,-2.349,5.099,5.359,.317,1.49,0xe2b05d,B)
  f.block('plain',0,-2.534,5.217,5.127,.096,1.249,0x242846,B)
  for(const s of signs){
    f.block('plain',s*2.63,-2.529,4.902,.127,.152,.331,0xe7bb68,B)
    for(let j=0;j<3;j++)f.block('plain',s*(2.414+j*4.264),0,6.296,.069,.079,4.717,0x72695d,B)
  }
  f.block('court',0,5.952,.196,15.883,34.165,0,0xdad1c1,G,1.118)
  // Keep the inner canopy open in line with the central arch (#912).
  for(const s of signs)for(let j=0;j<5;j++){
    const x=s*6.393,n=5.193+j*3.675
    f.block('base',x,n,.176,.573,.592,.409,trim,B)
    f.drum('column',x,n,.585,.199,.173,3.213,0xde9077,B,10)
  }
  const g=frame(f,0,12.963,-E)
  g.block('tie',0,0,3.798,16.443,13.391,.472,0xc6be9d,B,3.619)
  pitchRoof(g,16.917,14.433,4.352,6.443)
}

function reviewingStands(shop){
  // OSM 257208025 and 257208026. Break the south edge at the turn.
  stand(shop,42.853,-597.521,111.516,-598.359,[-19.863,.171,20.943])
  stand(shop,111.516,-598.359,138.096,-595.073,[1.157])
  stand(shop,164.821,-591.695,239.186,-592.393,[-28.579,-9.659,10.25,29.831])
  redWall(shop,59.051,-576.987,148.035,-577.165,2.961)
  redWall(shop,155.906,-577.209,391.617,-578.34,2.798)
  redWall(shop,249.093,-578.795,248.481,-627.103,2.248)
  redWall(shop,248.251,-627.116,487.389,-629.021,2.114)
  cultureGate(shop)
  // Two separate light covers: east checkpoint and the street shelter.
  for(const [x,n,w,d,a] of [[251.4,-638.19,9.249,15.346,-.012],[404.77,-643.361,15.554,7.946,-.004]]){
    const f=frame(shop,x,n,a)
    f.block('plain',0,0,3.743,w,d,.186,0xe1ddce,R)
    for(const k of signs){
      f.block('plain',k*(w/2-.38),0,3.585,.244,d-.131,.162,trim,B)
      for(let j=-2;j<=2;j++)f.block('plain',k*(w/2-.38),j*(d-.847)/4,.089,.164,.178,3.547,0x797876,B)
    }
  }
}

function southGarden(shop){
  // #851/852/853, #915/916: the parterres run along the central walk.
  for(const [x,n,w,d] of [[118.571,-445.812,4.737,3.774],[148.05,-449.568,29.447,3.764],
    [122.128,-467.758,32.932,2.357],[186.849,-468.282,37.854,3.379],[229.504,-468.917,20.742,2.968]]){
    shop.block('grass',x,n,.077,w,d,.241,0xdce4bc,'green')
    shop.block('plain',x,n,.318,w-.184,d-.242,.306,0x456331,'green')
  }
  shop.block('path',171.986,-458.678,.081,142.381,8.229,0,0xe0d5c1,P,1.431)
  shop.block('court',212.672,-434.678,.092,11.868,42.792,0,0xd9d3c3,G,1.493)
  shop.block('path',152.017,-504.039,.088,14.127,90.622,0,0xe1d6c6,P,1.553)
  // The walk bends to the west through #857. Do not close the T
  // junction with a tall building where only paving is distinguishable.
  shop.block('path',124.076,-510.037,.089,8.523,23.486,0,0xd6cbbb,P,1.367)
  shop.block('path',129.411,-525.839,.087,33.931,9.256,0,0xd9cfbe,P,1.367)
  serviceRoom(shop,71.347,-490.473,6.013,7.098,-.014,2.813,0xaaa498)
  serviceRoom(shop,129.156,-551.243,14.839,5.212,-.013,3.224,0xbab2a5)
  serviceRoom(shop,99.961,-569.949,8.658,5.437,-.018,2.812,0x988f86)
  // Side offices, the police station, and the east service court.
  for(const row of [
    [860,113.232,-564.336,18.273,10.718,E-.005,3.615,2.149,5,[1,3]],
    [861,132.04,-558.381,21.941,6.028,-.015,3.591,1.468,6,[1,4]],
    [861,132.118,-564.549,21.955,5.919,N-.015,3.573,1.406,6,[1,4]],
    [862,131.336,-571.565,21.634,5.485,N-.013,3.43,1.337,6,[1,4]],
    [913,184.713,-569.481,17.742,9.312,N-.011,3.541,1.896,5,[1,3]],
    [914,183.234,-556.592,30.077,10.19,-.022,3.909,2.127,8,[1,4,6]],
    [910,222.843,-560.133,38.57,8.114,-.021,3.574,1.872,10,[1,4,7]],
    [910,222.603,-568.772,38.536,8.337,N-.021,3.612,1.832,10,[2,5,8]],
    [906,272.915,-564.982,20.791,8.438,E+.003,3.633,1.734,5,[1,3]],
    [907,285.103,-564.937,12.266,11.059,.007,3.833,2.047,3,[1]],
    [908,297.989,-565.477,20.492,11.154,E+.017,4.741,2.472,5,[1,3]],
    [905,318.548,-558.723,26.914,6.669,-.018,3.796,1.598,7,[1,3,5]],
    [901,311.914,-568.611,15.823,7.672,.011,3.326,1.483,4,[1,3]],
    [902,358.714,-570.814,29.995,9.557,N-.012,3.812,1.943,8,[1,4,6]],
    [903,364.693,-557.323,20.107,14.81,-.009,4.286,2.738,5,[1,3]],
    [903,349.493,-559.069,9.724,10.971,-.009,3.855,1.742,3,[1]],
    [904,362.094,-537.516,25.704,16.093,-.011,4.582,3.208,7,[1,3,5]],
    [917,361.761,-521.985,26.936,8.473,-.024,3.846,1.925,7,[1,3,5]]
  ])tiledRange(shop,row)
  for(const [x,n,w,d] of [[122.864,-564.628,37.674,20.779],[204.316,-563.247,81.228,22.419],
    [298.142,-564.714,73.372,21.386],[360.343,-545.641,36.362,60.284]])
    shop.block('court',x,n,.067,w,d,0,0xc9c3b8,G,1.438)
}

// The canopy in front of the museum changes with the season.
// 477760949 and 687820445 have separate light roofs. Use the narrow
// west link between the three bars and preserve both open slots.
function museumSide(shop){
  const g=frame(shop,431.787,-781.693,-.007)
  const apron=0xc9c3b7
  g.block('court',0,0,.112,55.297,38.269,0,apron,G,1.395)
  for(const [u,v,w,d,a,bays] of [[0,13.433,52.41,9.439,0,13],
    [-4.679,-4.134,27.841,9.39,N,7],[0,-13.736,52.288,8.781,N,13],
    [-22.969,-.246,17.609,6.376,E,5],[21.065,1.383,11.756,11.575,-E,3]]){
    const f=frame(g,u,v,a),h=4.717
    f.block('base',0,0,.113,w-.49,d-.744,.569,stone,B,1.443)
    f.block('plain',0,0,.682,w-.761,d-1.267,h-.682,0xcfc2a7,W)
    for(const s of signs){
      f.block('plain',0,s*(d/2-.56),h-.443,w-.347,.26,.252,0x817965,B)
      for(let i=0;i<bays;i++){
        const x=(i+.5-bays/2)*w/bays,n=s*(d/2-.565)
        const b=i===(bays-1)/2&&s<0?.628:1.508
        f.block('plain',x,n,b,2.239,.135,3.783-b,0x4a6264,B)
        f.block('plain',x,n+s*.049,b-.058,2.337,.246,.123,0xf1dfbc,B)
        for(const q of [-1,0,1])f.block('plain',x+q*1.069,n+s*.097,b,.081,.074,3.835-b,stone,B)
      }
    }
    pitchRoof(f,w,d,h,h+Math.min(2.296,d*.221))
  }
  serviceRoom(shop,239.213,-777.715,7.258,5.634,-.005,2.826,0xbdb8ae) // #883
  for(const [x,n,w,d,a] of [[266.681,-771.867,14.616,8.652,-E],[376.594,-771.692,17.391,7.632,-E-.018]]){
    const f=frame(shop,x,n,a)
    f.block('slab',0,0,.092,w,d,.126,stone,G,1.287)
    f.block('base',0,0,.218,w-.947,d-.813,1.182,0xbbb4a6,B,1.268)
    f.block('slab',0,0,1.401,w-.592,d-.381,.157,stone,B,1.238)
    for(const s of signs){
      f.block('plain',s*(w/2-.416),0,1.557,.138,d-.599,1.419,trim,B)
      f.block('plain',s*(w/2-.416),0,2.976,.217,d-.332,.091,trim,B)
    }
  }
  // #898 lies in the planted quarter of the circular garden.
  const p=frame(shop,320.012,-772.756,-.008)
  p.block('path',0,0,.093,46.234,43.824,0,0xded1ba,P,1.261)
  for(const u of signs)for(const v of signs)
    p.block('grass',u*9.481,v*9.116,.096,15.538,14.758,0,0xf0ead2,'green')
  p.drum('plain',0,0,.099,13.795,13.794,.065,0xc1b09e,G,56)
  // 687819709 covers a section of the through drive. The winter
  // image shows the planted median between the two road edges.
  shop.block('path',474.281,-765.172,.079,7.769,6.963,0,0xdad1c1,P,1.164)
  shop.block('grass',474.281,-765.152,.102,5.728,6.46,.25,0xc2d29d,'green')
  // The winter scene shows the museum's north shadow on #887–890.
  // Retain that loading yard and the two short pale utility sections.
  shop.block('court',422.346,-826.22,.149,41.652,34.218,0,0xc4bfb4,G,1.302)
  shop.block('path',420.243,-815.412,.154,39.767,5.973,0,0xbfbcb3,P,1.266)
  shop.block('path',414.586,-830.212,.157,6.762,3.474,0,0xe4d4c2,P,1.229)
  serviceRoom(shop,427.269,-828.153,16.513,11.986,E+.021,3.491,0xcabda7)
  serviceRoom(shop,437.718,-833.249,18.979,6.213,-E,3.172,0xb9b5ab)
}

export const eastSquareSideTrees=[
  ...eastQiheTrees,
  ...eastErQiTrees,
  ...eastJianGanTrees,
  ...eastBeiHeTrees,
  ...eastYanHeTrees,
  ...nanChiSouthTrees,
  [248.286,-772.51,10.552,4.326],[259.237,-762.472,9.816,3.983],
  [275.33,-781.457,10.279,4.119],[282.992,-768.143,11.253,4.489],
  [352.913,-775.823,12.988,4.842],[365.112,-782.318,10.723,4.533],
  [383.66,-771.156,10.789,3.981],[394.951,-784.188,11.76,4.145],
  [475.173,-765.017,8.438,3.11],
  [119.063,-446.671,11.363,4.133],[133.981,-450.021,9.612,3.714],
  [146.529,-449.282,10.42,4.141],[159.277,-449.181,10.985,4.218],
  [138.623,-473.926,10.71,4.421],[164.217,-473.382,10.112,4.061],
  [138.221,-490.41,9.675,3.952],[165.941,-490.645,11.067,4.465],
  [139.741,-506.381,11.79,4.461],[166.234,-505.867,10.532,3.996],
  [139.258,-538.426,9.51,3.694],[165.774,-538.777,10.167,4.186],
  [190.701,-441.189,11.134,4.171],[231.684,-447.517,10.232,4.287],
  [180.214,-473.987,9.446,3.755],[198.036,-473.488,9.871,4.334],
  [227.369,-473.733,11.472,4.273],[234.838,-547.472,10.646,4.347]
]
export function buildEastSquareSide(shop){
  outerCourt(shop)
  reviewingStands(shop)
  southGarden(shop)
  buildNanChiSouth(shop)
  museumSide(shop)
  buildEastQihe(shop)
  buildEastErQi(shop)
  buildEastJianGan(shop)
  buildEastBeiHe(shop)
  buildEastYanHe(shop)
}
