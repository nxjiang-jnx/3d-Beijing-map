import {frame} from './palaceCining.js'
import {range,front,courtPath} from './palaceNingGarden.js'
import {inscription,stoneRail} from './westCoreRooms.js'
import {kiosk} from './westCoreYingtai.js'
import {podium,qiongHeight} from './westLakeRelief.js'

// © OpenStreetMap contributors (ODbL), west, north and east slopes of
// 琼华岛. Beijing-3 summer and winter, Beijing parks photo references.
// https://s.visitbeijing.com.cn/attraction/120900
// https://www.slyar.com/blog/beijing-beihai-park.html
// The hill is inferred. Ground profiles, under-canopy paths and the
// smaller pavilions have lower confidence than the unobstructed ridges.
const N=Math.PI,E=N/2

function westCompound(shop){
  const g=podium(shop,-690.113,1323.293,37.337,39.632,-.014,10.018)
  g.block('court',0,0,.033,37.263,39.512,0,0xc7b49c,'ground',1.628)
  const upper=frame(g,1.192,14.091,.005)
  range(upper,22.811,11.792,5,{H:4.567,z:.917,levels:2,glass:true,cover:'grey',rise:3.375,sides:3,doors:[1,2,3]})
  for(let j=0;j<2;j++)front(frame(upper,0,0,N),21.183,10.302,.917+j*4.567,4.567,5,[],{glass:true,rail:j===1,setback:0})
  inscription(upper,-5.547,8.649,2.661,.938,'慶霄樓')
  const lower=frame(g,-.027,-13.429,0)
  range(lower,20.317,11.924,5,{H:5.193,z:.821,cover:'grey',rise:3.449,sides:3,doors:[1,2,3]})
  front(frame(lower,0,0,N),18.689,10.434,.821,5.193,5,[2],{setback:0,glass:true})
  inscription(lower,-5.791,4.834,2.751,.872,'悅心殿')
  for(const [x,w,d,a] of [[-15.747,29.196,7.292,E],[14.464,18.519,5.146,-E]]){
    range(frame(g,x,-.336,a),w,d,Math.round(w/3.567),{H:3.622,open:x>0,stair:false,cover:'grey',rise:d*.247})
  }
  for(const k of [-1,1]){
    for(const n of [-4.378,5.271]){
      const x=k*7.534
      g.drum('slab',x,n,.047,1.121,1.063,.332,0xb4ad97,'green',16)
      g.drum('plain',x,n,.379,.996,.847,.778,0x415636,'green',16)
    }
    stoneRail(frame(g,k*11.633,-19.644,0),12.617,.062,7)
    stoneRail(frame(g,18.473*k,-.214,E),38.678,.062,17)
  }
  for(let j=0;j<12;j++)g.block('slab',0,-24.951+j*.466,-2.416,8.034,.468,.451+.171*j,0xcac0ae,'building')
  courtPath(g,[0,-7.38],[0,8.114],3.018,.051)
  const hall=podium(shop,-657.128,1315.471,12.321,8.903,-.0172)
  range(hall,12.917,9.293,3,{H:3.865,cover:'grey',name:'靜憩軒',glass:true})
  for(const [x,n,w,d,a] of [[-657.217,1300.061,16.315,7.001,-.037],[-665.904,1318.637,4.4,3.3,E],
    [-708.483,1299.537,6.017,2.953,-.018]])
    range(podium(shop,x,n,w,d,a),w+.401,d+.341,w<7?1:5,{H:3.271,rise:1.267,stair:false,cover:'grey'})
}

function slopes(shop){
  // Corner shelters turn along the west edge. The deeper roof over the
  // two northern halls has a glazed companion towards the rock terrace.
  for(const [x,n,w,d,a,H,kind] of [
    [-746.598,1328.592,10.707,9.905,.035,3.711,'grey'],
    [-736.354,1335.725,16.105,6.966,1.538,3.563,'grey'],
    [-745.652,1348.072,12.064,10.308,1.482,4.285,'grey'],
    [-729.001,1364.896,10.708,9.905,1.529,4.319,'grey'],
    [-716.04,1361.306,10.807,9.905,1.529,4.466,'gable'],
    [-751.761,1363.99,10.804,9.908,1.554,3.988,'grey'],
    [-561.836,1363.509,11.128,8.72,1.5982,4.387,'gable'],
    [-546.582,1364.127,13.706,4.102,1.569,3.417,'gable'],
    [-626.078,1393.149,18.946,4.704,N+.0061,3.652,'grey'],
    [-641.097,1411.088,11,6.399,-.036,3.584,'grey'],
    [-641.016,1419.094,11.433,8.315,-.036,3.859,'grey'],
    [-631.114,1432.306,9.425,6.826,-.004,4.125,'grey'],
    [-602.925,1440.082,10.304,7.808,-.0124,4.049,'grey'],
    [-656.628,1404.626,8.021,4.91,.039,3.614,'grey'],
    [-593.769,1409.296,25.052,6.091,-.0974,3.983,'grey'],
    [-593.881,1414.583,13.503,4.626,-.0974,3.582,'grey']
  ]){
    const g=podium(shop,x,n,w+.257,d+.251,a)
    const bays=w>17?5:3
    range(g,w+.407,d+.352,bays,{H,cover:kind,rise:d*.261,sides:d>6?3:1,glass:true})
    front(frame(g,0,0,N),w-1.221,d-1.138,.592,H,bays,[],{setback:0,glass:true})
  }
  kiosk(frame(podium(shop,-571.107,1302.14,8.301,8.3,-.0415),0,0,N/4),4,5.196,0x68645f)
  for(const path of [
    [[-741,1320],[-736,1336],[-739,1346],[-738,1356],[-735,1366],[-725,1379],[-710,1391]],
    [[-671,1320],[-673,1340],[-687,1354],[-699,1374],[-703,1391]],
    [[-617,1389],[-614,1403],[-619,1415],[-622,1432],[-634,1442]],
    [[-568,1351],[-559,1354],[-553,1362],[-552,1377],[-559,1396],[-569,1410]]
  ])for(let j=1;j<path.length;j++){
    const [x,n]=path[j-1],[u,v]=path[j],steps=Math.ceil(Math.hypot(u-x,v-n)/.792)
    for(let k=0;k<steps;k++){
      const p=x+(u-x)*(k+.5)/steps,q=n+(v-n)*(k+.5)/steps
      const h=qiongHeight(p,q)
      frame(shop,p,q,Math.atan2(v-n,u-x)).block('slab',0,0,h-.617,.863,1.922,.924,0xb3a48d,'ground')
    }
  }
}
export function islandSlopes(shop){
  westCompound(shop)
  slopes(shop)
}
