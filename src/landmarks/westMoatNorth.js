import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {tube} from './palaceInnerCourts.js'
import {floorBlock} from './beichiziNorth.js'
import {buildJingshanWestStreet,jingshanWestStreetTrees} from './jingshanWestStreet.js'

// 北长街北口、筒子河西岸. © OpenStreetMap contributors, ODbL,
// 478118197, 478118203, 625787545–48, 651000448, 651000526–27.
// Beijing-3 tile 1_-1_-1 June / December 2025. Both dates show the
// lawn at #212 instead of a roof, and the blue hard court at #254.
// Surveyed outer wings and height samples, estimated storeys, colours,
// service access, skylights and window patterns beneath tree cover.
const B='building',R='roof',G='ground',E=Math.PI/2,white=0xe3e2d9

export const westMoatNorthTrees=[
  ...jingshanWestStreetTrees,
  [-448.138,833.584,8.339,3.316],[-448.427,844.628,10.445,4.531],
  [-448.276,852.196,9.977,3.671],[-448.261,861.221,11.715,4.828],
  [-448.509,870.41,10.047,4.118],[-448.546,879.948,9.524,3.879],
  [-448.264,888.317,11.332,4.168],[-448.374,898.114,10.336,3.885],
  [-486.282,805.165,9.836,3.776],[-486.429,815.213,11.212,4.139],
  [-486.307,831.644,10.866,3.419],[-486.271,843.093,9.189,4.366],
  [-486.233,864.891,8.478,3.628],[-486.41,881.254,9.36,3.215],
  [-481.362,927.389,11.175,4.337],[-472.217,930.532,12.475,5.927],
  [-460.619,929.265,11.722,5.629],[-451.736,932.113,10.933,4.111],
  [-478.638,942.343,12.937,5.048],[-467.634,942.968,13.62,6.402],
  [-453.179,945.319,12.861,5.992],[-453.038,978.664,10.745,4.572],
  [-451.629,994.734,11.446,4.097],[-456.391,1000.519,12.912,4.271]
]
function pitch(g){
  const blue=0x455f87,red=0xb0674f,metal=0x386359
  g.block('plain',0,0,.157,18.721,29.594,.036,red,G)
  g.block('plain',0,0,.194,15.082,27.6,0,blue,G)
  g.block('plain',0,0,.203,15.097,.074,0,white,G)
  const arc=(g,x,n,r,start,end,col,t=.071)=>{
    const pt=(a,j)=>[x+(r+t*j)*Math.sin(a),n+(r+t*j)*Math.cos(a),.209]
    for(let i=0;i<42;i++){
      const a=start+(end-start)*i/42,b=start+(end-start)*(i+1)/42
      g.quad('plain',[pt(a,0),pt(b,0),pt(b,1),pt(a,1)],col,G)
    }
  }
  arc(g,0,0,1.761,0,4*E,white)
  for(const s of signs){
    const f=frame(g,0,0,s<0?0:Math.PI)
    f.block('plain',0,-10.868,.199,4.793,5.887,0,red,G)
    f.block('plain',0,-13.796,.205,15.121,.074,0,white,G)
    f.block('plain',0,-7.942,.205,4.884,.074,0,white,G)
    f.block('plain',7.493,0,.205,.074,27.594,0,white,G)
    for(const k of signs)f.block('plain',k*2.415,-10.868,.205,.074,5.887,0,white,G)
    arc(f,0,-7.937,1.763,-E,E,white)
    arc(f,0,-12.217,6.747,-E,E,white)
    f.block('plain',0,-14.347,.194,.231,.234,3.531,metal,B)
    f.block('plain',0,-13.483,3.536,.187,1.863,.178,metal,B)
    f.block('plain',0,-12.503,3.069,1.789,.088,1.062,white,B)
    f.block('plain',0,-12.449,3.374,.714,.032,.507,metal,B)
    f.block('plain',0,-12.424,3.411,.631,.034,.429,white,B)
    tube(f,Array.from({length:21},(_,i)=>[.231*Math.sin(i*E/5),-12.148+.231*Math.cos(i*E/5),3.244,.024]),0xc2522e)
    for(let j=0;j<12;j++){
      const a=j*E/3
      tube(f,[[.226*Math.sin(a),-12.148+.226*Math.cos(a),3.244,.009],
        [.147*Math.sin(a+.4),-12.148+.147*Math.cos(a+.4),2.844,.006]],white,4)
    }
  }
}

export function buildWestMoatNorth(shop){
  buildJingshanWestStreet(shop)
  shop.block('court',-466.985,859.027,.143,38.876,122.812,0,0xbdb8ae,G,1.643)
  shop.horizontal('grass',[[-484.769,920.649],[-448.363,920.375],[-447.397,1012.143],
    [-453.702,1012.487],[-473.684,986.372],[-480.201,967.019],[-482.49,947.23]],.149,0xcdd39d,'green',8,23)
  pitch(frame(shop,-461.439,858.241,-.006))
  // The prominent stepped white block. The two central strips run
  // along the long axis on the December roof, away from its west wing.
  floorBlock(shop,[478118197,-464.886,808.811,34.069,20.342,-.023,14.543,4,0xcec8ba],
    ['plain',0xc2bfb6,0x716e63,0x46565b,.862,.611,.633,[8,4,8,5],[1,2]],
    [[10.722,-5.663,7.347,5.512,1.773],[[-1.07,.368,8,0]],[[.139,3.572,19.832,1.114],[-.418,-3.382,18.737,.63]]])
  floorBlock(shop,[478118197,-476.742,831.222,24.631,9.225,E-.023,14.543,4,0xcec8ba],
    ['plain',0xc2bfb6,0x716e63,0x46565b,.862,.611,.633,[6,2,6,0],[2,1]],
    [null,[[-6.595,1.047,3,0]],[[2.037,-.646,15.367,.675]]])
  floorBlock(shop,[478118197,-451.301,820.78,7.572,4.162,-.023,14.543,4,0xcec8ba],
    ['plain',0xc2bfb6,0x716e63,0x46565b,.862,.611,.633,[0,1,2,1],[2,0]])
  floorBlock(shop,[625787546,-467.786,912.04,32.646,16.033,-.022,14.793,4,0x898e83],
    ['plain',0xad9b88,0xe1dbcd,0x505961,.938,.659,.564,[9,3,9,2],[0,4]],
    [null,[[7.244,-.816,1,0]],[[.817,-3.211,23.681,.424]]])
  floorBlock(shop,[625787548,-479.39,879.638,37.983,10.644,E-.014,13.931,4,0x99988b],
    ['plain',0xa2998f,0xd1d1c7,0x455154,.898,.698,.629,[9,2,10,1],[0,7]])
  floorBlock(shop,[625787548,-463.387,882.075,20.986,7.955,-.014,10.483,3,0x99988b],
    ['plain',0xaba79d,0xd1d1c7,0x455154,.898,.698,.696,[6,1,6,0],[2,1]])
  for(const [x,n,w,d,a,levels,h] of [[-467.786,912.04,32.646,16.033,-.022,4,14.793],
    [-479.39,879.638,37.983,10.644,E-.014,4,13.931],[-463.387,882.075,20.986,7.955,-.014,3,10.483]]){
    const g=frame(shop,x,n,a)
    for(let i=1;i<levels;i++)g.block('plain',0,0,.216+i*(h-.452)/levels,w+.143,d+.142,.154,0x938a80,B)
  }
  for(const [lo,hi] of [[797.993,849.798],[855.747,897.917],[904.464,921.063]]){
    const g=frame(shop,-485.773,(lo+hi)/2,E)
    g.block('base',0,0,.091,hi-lo,.434,.652,0x958f84,'wall',2.172)
    g.block('plain',0,0,2.071,hi-lo,.164,.094,0x46544e,'wall')
    const count=Math.ceil((hi-lo)/.217)
    for(let i=0;i<count;i++)g.block('plain',i*.217-(hi-lo)/2,0,.743,.04,.05,1.419,0x48524d,'wall')
    for(const s of signs)g.block('base',s*(hi-lo)/2,0,.089,.657,.714,2.451,0xbeb9aa,'wall')
  }
}
