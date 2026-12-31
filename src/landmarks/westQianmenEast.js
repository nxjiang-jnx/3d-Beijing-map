import {frame} from './palaceCining.js'
import {hip} from './westCoreRooms.js'
import {wing} from './westCongressRooms.js'
import {station} from './westQianmenRail.js'

const B='building',R='roof',stone=0xd4cfc1,iron=0x596064
const both=[-1,1]

// Beijing Planning Exhibition Hall, OSM 194280230. The glass screen
// projects beyond the inset entry and the west and east end walls.
function exhibition(shop){
  const f=frame(shop,289.611,-1543.459,Math.PI+.139)
  f.block('plain',0,9.017,.289,95.115,18.11,20.418,0x526872,B)
  f.block('plain',0,0,1.48,94.251,.558,18.911,0x637e84,B)
  for(let j=-20;j<=20;j++)f.block('plain',2.309*j,-.432,.484,.106,.233,20.341,0xa6afa8,B)
  for(let j=0;j<15;j++){
    const y=1.164+j*1.372
    f.block('plain',0,-.618,y,95.358,.562,j%3?.106:.221,0x9a9f99,B)
    if(j%3===0)f.block('plain',0,-.792,y+.233,95.381,.478,.094,iron,B)
  }
  f.block('slab',0,9.323,20.706,96.131,19.172,.705,0xaeb0aa,R,2.138)
  f.block('plain',0,-1.667,5.342,27.717,3.937,.413,0x747e7d,B)
  for(let i=-4;i<=4;i++)f.block('plain',2.66*i,-1.31,.383,.238,1.755,4.972,stone,B)
  for(let i=0;i<4;i++)f.block('plain',0,-1.791-i*.819,.099,25.828,.918,1.084-i*.23,stone,B)
  const side=frame(f,0,0,Math.PI)
  side.block('slab',32.101,-36.372,.123,30.174,36.262,16.861,0x989b9c,B,2.671)
  side.block('plain',32.098,-36.225,16.984,30.624,36.556,.571,0xbebfbb,R)
  side.block('plain',-15.812,-31.146,.136,63.511,24.326,12.448,0x6c787c,B)
  side.block('plain',-15.792,-31.133,12.584,63.854,24.45,.452,0x838682,R)
  for(let k=-3;k<=3;k++)side.block('plain',-16,-31.167+k*2.772,13.036,61.389,.184,.338,stone,R)
  for(const k of both){
    const end=frame(f,k*47.621,9.019,k*Math.PI/2)
    end.block('plain',0,0,.347,18.752,.302,20.413,0x76878b,B)
    for(let j=-4;j<=4;j++)end.block('plain',j*2.249,-.217,.398,.118,.232,20.381,stone,B)
    for(let j=0;j<15;j++)end.block('plain',0,-.371,1.164+j*1.372,19.432,.567,.154,0x9caaa8,B)
  }
}
// OSM 1007889368. The pale roof is visible in both seasons. The
// clearance and the spacing of the supports are estimates.
function plazaShelter(shop){
  const f=frame(shop,84.7,-1488.583,-.03012)
  f.block('slab',0,0,.104,19.84,8.876,.108,0xb1aea5,'ground')
  for(const k of both){
    f.block('plain',0,4.163*k,2.021,19.582,.216,.143,iron,B)
    for(const j of [-2,-1,0,1,2])f.block('plain',4.721*j,4.16*k,.212,.162,.161,1.814,0x82827a,B)
  }
  f.block('plain',0,0,2.158,19.851,8.901,.237,0xe2ded5,R)
  for(const j of [-3,-2,-1,0,1,2,3])f.block('plain',2.481*j,0,2.395,.052,8.902,.041,0xbfbdb7,R)
  f.block('plain',0,4.319,2.389,19.85,.205,.069,0x959791,R)
}
function lodgings(shop){
  const f=frame(shop,212.52622,-1605.19851,0.35693)
  f.block('plain',0,.783,.187,45.273,1.681,9.062,0xd4cab7,B)
  f.block('plain',0,-.192,.233,41.039,.181,2.939,0x435053,B)
  for(let j=-12;j<=12;j++)f.block('plain',j*1.693,-.326,.234,.098,.144,2.943,0xa29f91,B)
  for(const k of both)f.block('plain',6.742*k,-.431,.382,.77,.922,8.812,stone,B)
  for(let j=-7;j<=7;j++){
    const x=j*2.857
    f.block('plain',x,-.124,.387,2.153,.177,2.983,0x38484c,B)
    f.block('plain',x,-.13,4.13,1.881,.194,1.76,0x425458,B)
    if(Math.abs(j)>2)f.block('plain',x,-.124,6.749,1.772,.173,1.897,0x435556,B)
    else for(const side of both)f.block('plain',x+side*.413,-.192,6.751,.462,.139,2.001,0x8a6147,B)
    f.block('plain',x,-.247,3.975,2.225,.348,.157,stone,B)
  }
  f.block('plain',0,-.769,3.41,46.221,1.876,.451,0xa99a81,B)
  f.block('plain',0,-.362,7.014,12.814,.621,2.144,0xd8d0ba,B)
  f.block('plain',0,-.137,9.211,45.743,1.92,.363,stone,R)
}

export function eastAvenue(shop,details){
  station(shop)
  exhibition(shop)
  plazaShelter(shop)
  for(const part of details){
    const [id,h]=part
    if(id===797||id===801)continue
    const traditional=[805,806,817,819,823,824,826,804].includes(id)
    const shared={798:{3:h,4:h},799:{0:h,8:h},817:{2:11.9},819:{4:h}}
    wing(shop,part,Math.round(h/3.861),traditional?0xcbb69b:0xbdb8ac,
      [819,823].includes(id)?0x9b624a:0x8f908c,0,traditional,null,shared[id])
  }
  lodgings(shop)
  for(const [x,n,w,d,a,z,color]of [[237.764,-1422.138,32.973,16.162,1.557,12.43,0xa45941],
    [205.874,-1412.693,33.89,15.861,-.021,12.17,0xa59f94],[102.203,-1723.394,37,14,-.164,28.128,0x74746f],
    [373.011,-1542.165,61.776,19.45,.108,20.812,0x92918d]])
    hip(frame(shop,x,n,a),w,d,z+2.113,2.131,color)
  // Roofs behind the commercial street, including the north light courts.
  for(const [x,n,a,h]of [[105.028,-1795.263,.114,11.084],[113.781,-1858.082,.091,11.412]]){
    const f=frame(shop,x,n,a)
    for(const k of both){
      hip(frame(f,0,k*13.781,0),46.471,11.982,h+2.113,2.531,0x686a68)
      hip(frame(f,k*20.313,0,Math.PI/2),16.738,8.321,h+1.773,2.082,0x656865)
    }
    f.block('plain',0,0,h-.091,28.627,11.058,.222,0x828884,R)
    for(let j=-3;j<=3;j++)f.block('plain',j*4.006,0,h+.131,.136,11.092,.187,stone,R)
  }
}
