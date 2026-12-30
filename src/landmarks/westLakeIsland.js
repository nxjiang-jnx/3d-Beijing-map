import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {range,front,steps,courtPath} from './palaceNingGarden.js'
import {field,stoneRail,inscription} from './westCoreRooms.js'
import {kiosk} from './westCoreYingtai.js'

// 瀛台 south precinct. © OpenStreetMap contributors, ODbL, 207–224
// in gardens7/-1_0. Beijing-3 summer and winter. The central yellow
// eaves and staggered side galleries use the roof boundaries in the
// public aerial views. Tree cover obscures the smaller garden roofs.
// https://xinwen.bjd.com.cn/content/s6985b072d5de6b42d6cfd80e.html
// https://www.sohu.com/a/912912796_121124760
// https://baike.baidu.com/item/瀛台/1916860
// https://www.sohu.com/a/641087362_121124760
const N=Math.PI,E=N/2,B='building',R='roof',pale=0xe6dcc7
export const islandTrees=[
  [-1034.487,-289.561,11.762,4.729],[-1023.451,-290.267,10.617,4.226],
  [-1041.546,-299.537,11.214,4.277],[-1032.16,-301.765,11.441,4.735],
  [-1024.613,-307.019,9.241,4.254],[-1037.747,-320.192,10.223,4.295],
  [-1020.616,-323.47,9.716,4.285],[-1007.117,-331.057,11.141,4.486],
  [-999.712,-342.331,10.443,4.338],[-1011.522,-342.156,11.486,4.518],
  [-1010.713,-354.363,11.566,5.174],[-997.683,-358.367,10.347,4.683],
  [-989.134,-351.632,8.327,3.769],[-968.995,-351.647,8.841,3.323],
  [-958.442,-359.341,11.334,4.413],[-945.172,-353.343,11.873,4.926],
  [-938.443,-343.296,10.776,4.716],[-950.187,-338.829,11.719,4.541],
  [-944.615,-331.546,10.344,4.276],[-934.351,-331.528,10.766,4.333],
  [-925.271,-323.632,11.286,4.818],[-922.193,-313.317,10.842,4.341],
  [-926.163,-300.751,11.181,4.863],[-934.542,-294.656,11.711,4.733],
  [-1001.826,-308.296,6.419,2.238],[-952.748,-306.816,7.137,2.562]
]

function approach(g){
  // Paired pitched roofs, a deeper central gable and white railings
  // at the over-water platform. The side wings are lower than the nave.
  g.block('base',-1.89,1.844,-.398,21.67,37.831,1.224,0xbeaf94,'bridge',1.725)
  g.block('slab',-1.89,1.844,.826,21.815,37.966,.158,pale,'bridge',1.49)
  for(const k of [-1,1]){
    stoneRail(frame(g,-1.89+k*10.681,1.844,E),37.636,.984,21)
    stoneRail(frame(g,k<0?-8.313:6.393,-16.974,0),k<0?8.516:4.796,.984,k<0?5:3)
  }
  steps(g,0,-17.132,7.946,.984)
  const main=frame(g,0,0,0)
  range(main,12.744,14.195,3,{z:1.414,H:4.662,cover:'none',open:true,stair:false})
  front(frame(main,0,0,N),11.116,12.704,1.414,4.662,3,[],{open:true})
  for(const k of [-1,1]){
    const porch=frame(g,0,k*5.046,k===1?N:0)
    palaceRoof(field(porch,0x42705e),0,0,13.137,4.372,6.057,1.271,9.624,0)
    if(k<0)inscription(porch,-1.763,4.878,2.615,.813,'迎薰亭')
  }
  palaceRoof(main,0,0,12.851,10.743,6.226,3.763,6.772,0,1,false,true)
  g.block('base',0,18.717,.101,9.139,4.179,.882,0xb8ae9a,B)
}

export function southIsland(shop){
  const central=frame(shop,-976.085,-318.753,N-.0078)
  range(central,17.815,13.682,5,{H:5.773,z:1.414,cover:'none',doors:[1,2,3],glass:true,sides:3})
  front(frame(central,0,0,N),16.173,12.184,1.414,5.773,5,[1,2,3],{setback:.009,glass:true})
  inscription(central,-6.396,5.786,3.117,1.021,'涵元殿')
  palaceRoof(central,0,0,18.263,14.085,7.187,4.821,10.447,0,1,false,true)
  for(const k of [-1,1])stoneRail(frame(central,6.672*k,-6.454,0),3.312,1.414,2)
  shop.block('court',-977.023,-311.479,.134,66.362,39.936,0,0xd7c9b4,'ground',1.432)
  for(const [x,n,w,d,a,H,rise,bays,levels] of [
    [-1018.651,-298.587,10.737,8.031,-.029,3.276,1.909,3,1],
    [-1018.79,-313.928,10.308,7.124,-.0318,3.332,1.651,3,1],
    [-993.469,-319.983,11.624,8.811,-.0071,3.647,2.272,3,2],
    [-1009.658,-304.599,35.251,7.612,1.5435,3.798,2.164,9,2],
    [-992.983,-301.038,16.064,10.167,1.5479,4.224,2.724,3,1],
    [-959.348,-302.585,17.099,9.51,1.5609-N,4.113,2.652,3,1],
    [-958.51,-321.709,11.142,8.795,-.0187,3.532,2.354,3,2],
    [-1002.864,-350.721,12.162,7.827,-.0248,3.412,1.972,3,1],
    [-951.857,-351.888,10.613,7.382,-.0511,3.651,2.217,3,1],
    [-936.227,-320.159,10.531,7.204,-.0415,3.197,1.914,3,1],
    [-936.542,-306.034,9.396,5.824,-.0197,3.341,1.675,3,1],
    [-944.867,-306.488,34.082,7.424,1.5617-N,3.876,2.221,9,2]
  ]){
    range(frame(shop,x,n,a),w,d,bays,{z:.681,H,rise,levels,cover:'grey',glass:true})
    if(levels===2)for(let j=0;j<levels;j++)
      front(frame(shop,x,n,a+N),w-1.628,d-1.49,.681+j*H,H,bays,[],{setback:0,glass:true,rail:j>0})
  }
  // 八音克谐 turns twice before reaching the octagonal corner pavilion.
  for(const [x,n,w,a] of [[-1033.455,-314.314,13.869,-.405],[-1025.1,-321.846,13.017,-1.155],
    [-1021.448,-328.88,5.191,-.382]])
    range(frame(shop,x,n,a),w,4.174,Math.max(1,Math.floor(w/3)),{open:true,stair:false,cover:'roll',green:false,H:3.313,rise:1.281})
  kiosk(frame(shop,-1015.595,-329.866,-.339),8,4.828,0xb48a46)
  // 217 consists of two returns and one connected front overlooking
  // the south terrace. Leave the central rectangle open.
  const p=frame(shop,-977.179,-337.415,-.0218)
  for(const k of [-1,1])range(frame(p,k*17.103,2.997,-E*k),11.224,6.812,3,
    {z:.894,H:3.991,levels:2,rise:1.953,cover:'gable',glass:true})
  range(frame(p,0,-4.775,0),40.679,7.622,9,{z:.894,H:4.024,levels:2,rise:2.318,cover:'gable',glass:true,name:'蓬萊閣'})
  courtPath(shop,[-978.157,-329.315],[-978.546,-338.797],3.341,.162)
  courtPath(shop,[-978.123,-345.831],[-978.418,-357.427],4.218,.154)
  approach(frame(shop,-978.562,-377.952,-.0274))
}
