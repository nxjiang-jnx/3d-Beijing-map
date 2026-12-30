import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {range,front,courtPath,steps} from './palaceNingGarden.js'
import {field,inscription,stoneRail} from './westCoreRooms.js'

// 团城, 承光殿 and the southern shore of 北海. © OpenStreetMap
// contributors (ODbL), gardens7/-1_-1 22,32–34,170–173,214.
// Circular platform area 4553 sq m, height about 5 m. The four gables,
// bent rear ranges and crenels follow the visible silhouettes. Rear
// bays, the small pavilions and individual tree dimensions are inferred.
// https://xinwen.bjd.com.cn/content/s61b42ba3e4b0d5b7f35505f7.html
// https://www.visitbeijing.com.cn/article/47QkJClprt9
// https://www.bjxch.gov.cn/zt/schjmp/xxxq/pnidpv932683.html
// https://you.ctrip.com/travels/beijing1/4056583.html
const N=Math.PI,E=N/2,B='building',R='roof',pale=0xe4dbcc,jade=0x437959
const z=5.144
export const parkTrees=[
  [-672.354,1024.821,11.817,4.714,z],[-665.28,1017.27,11.281,4.331,z],
  [-658.321,1011.57,10.157,3.947,z],[-642.379,1011.512,11.921,4.661,z],
  [-635.22,1016.718,10.312,4.332,z],[-631.513,1022.416,9.575,3.632,z],
  [-665.129,1030.21,10.414,4.419,z],[-640.111,1029.811,11.336,4.216,z],
  [-671.821,1054.387,11.945,4.626,z],[-660.241,1059.716,10.92,4.234,z],
  [-647.726,1057.636,12.387,4.816,z],[-636.781,1053.221,10.113,3.61,z],
  [-682.086,1061.653,11.363,4.532],[-610.471,1063.176,11.572,4.339],
  [-694.437,1046.529,11.374,4.466],[-609.657,1027.511,10.626,4.149],
  [-584.268,1054.487,11.118,4.982],[-582.117,1018.177,10.42,4.115]
]

// Local elevation applies equally to tessellated tiles and ornaments.
function above(g,z){
  const pt=([x,n,h])=>[x,n,h+z]
  return {profiles:g.profiles,
    quad:(m,p,...a)=>g.quad(m,p.map(pt),...a),face:(m,p,...a)=>g.face(m,p.map(pt),...a),
    band:(m,p,q,...a)=>g.band(m,pt(p),pt(q),...a),wall:(m,p,h,...a)=>g.wall(m,p,z+h,...a),
    block:(m,x,n,h,...a)=>g.block(m,x,n,z+h,...a),drum:(m,x,n,h,...a)=>g.drum(m,x,n,z+h,...a),
    figure:(m,p,f,...a)=>g.figure(m,p,(...v)=>pt(f(...v)),...a),
    grid:(m,p,...a)=>g.grid(m,p.map(row=>row.map(([v,u,w])=>[pt(v),u,w])),...a)}
}

function fort(shop){
  const g=frame(shop,-654.017,1039.189,-.017)
  const radius=38.071,arc=2*N/116,len=2*radius*Math.sin(arc/2)
  g.drum('base',0,0,-.371,36.962,36.864,5.284,0x8c867e,'wall',116)
  g.drum('plain',0,0,4.913,radius,radius,.226,0xb8af9e,'ground',116)
  shop.horizontal('court',Array.from({length:116},(_,j)=>
    [-654.017+radius*Math.cos(arc*j),1039.189+radius*Math.sin(arc*j)]),z,0xd8cbb8,'ground',1.491,1.491)
  for(let j=0;j<116;j++){
    const a=arc*j,E=Math.sin(a),F=Math.cos(a)
    const f=frame(g,radius*E,-radius*F,a)
    f.quad('path',[[-len/2,-.446,-.281],[len/2,-.446,-.281],[len/2,0,4.967],[-len/2,0,4.967]],0xaaa9a1,'wall',len/.381,5.248/.108)
    f.block('base',0,0,4.94,len+.081,.597,.227,0xaba798,'wall')
    if(Math.abs(F)<.09)continue
    f.block('plain',0,.073,5.167,len+.054,.53,.683,0x83807a,'wall')
    f.block('plain',0,.073,5.85,len*.617,.552,.726,0x807c73,'wall')
    f.block('base',0,.073,6.576,len*.644,.608,.073,0xb5af9e,'wall')
  }
  for(const k of [-1,1]){
    const gate=frame(g,k*37.441,0,k*E)
    gate.block('base',0,.045,.107,8.839,3.341,5.035,0xa8a299,'wall',1.441)
    gate.block('plain',0,-1.643,.134,3.693,.379,2.746,0x392923,B)
    for(let j=0;j<32;j++){
      const p=(i,r)=>[r*Math.cos(i*N/32),-1.859,2.861+r*Math.sin(i*N/32)]
      gate.face('plain',[[0,-1.859,2.861],p(j,1.845),p(j+1,1.845)],0x392923,B)
      gate.quad('plain',[p(j,1.845),p(j+1,1.845),p(j+1,2.129),p(j,2.129)],0xd1c8b7,B)
    }
  }
  inscription(g,-.013-radius-.416,3.029,4.819,1.567,'團城')
  const deck=above(shop,z)
  const hall=frame(deck,-651.439,1042.34,-.0351)
  hall.block('base',0,0,.062,27.115,16.461,1.049,0xb7b1a8,B,1.434)
  hall.block('slab',0,0,1.111,27.247,16.624,.118,pale,B,1.307)
  for(let j=0;j<4;j++){
    const f=frame(hall,0,0,j*E)
    const side=j%2,span=side?9.173:11.051,d=side?8.927:8.194
    const porch=frame(f,0,side?-8.676:-5.19,0)
    range(porch,span,d,3,{z:1.229,H:4.952,doors:[1],cover:'none',stair:false,glass:true})
    palaceRoof(porch,0,0,span,d,6.181,2.934,span-4.841,0,0,false,true)
    if(!j){
      inscription(porch,-3.924,4.708,2.748,.917,'承光殿')
      steps(f,0,-9.24,4.518,1.229)
      for(const s of [-1,1])stoneRail(frame(f,s*8.265,-8.175,0),10.137,1.229,7)
    }
  }
  hall.block('plaster',0,0,1.229,13.692,11.207,5.109,0xe5b298,'wall')
  palaceRoof(hall,0,0,16.784,13.474,6.487,4.249,8.19,0,1,false,true)
  for(const [x,n,w,d,a,bays] of [
    [-686.929,1038.869,26.049,6.3,1.5216,7],[-621.641,1040.497,29.565,7.076,-E-.089,7],
    [-662.21,1075.336,16.916,8.669,.057,5],[-647.917,1074.238,14.173,8.558,-.185,3],
    [-635.756,1069.625,13.912,8.213,-.611,3]
  ]){
    const u=frame(deck,x,n,a)
    range(u,w,d,bays,{z:.548,H:3.628,cover:'none',stair:false,open:bays===1})
    palaceRoof(u,0,0,w,d,4.176,d*.312,Math.max(.071,w-d*.775),0)
  }
  // #33 and #214 stand over the entrances at the outer rim. The
  // separate south-west patch #34 is where the ramp meets street level.
  for(const [x,n,w,d,a] of [[-684.967,1015.019,6.673,5.882,1.8511],
    [-624.74,1015.621,7.989,6.369,1.1277]]){
    const foot=frame(shop,x,n,Math.atan2(x+654.017,1039.189-n))
    foot.block('base',0,1.322,.04,w+.374,9.728,z-.261,0x9c968a,'wall',1.567)
    foot.block('slab',0,1.322,z-.221,w+.585,9.975,.221,0xb6afa4,'ground',1.321)
    const house=frame(deck,x,n,a)
    range(house,w,d,1,{z:.357,H:3.291,cover:'none',open:true,stair:false})
    palaceRoof(house,0,0,w,d,3.648,d*.324,Math.max(.105,w-d*.781),0)
  }
  const ramp=frame(shop,-677.226,1008.856,2.45)
  for(let j=0;j<35;j++){
    const x=(j-17)*.539,h=(z-.128)*(j+1)/35
    ramp.block('base',x,0,.114,.542,3.791,h,0x928c82,'wall',1.501)
    ramp.block('slab',x,0,.114+h,.55,3.942,.072,0xc6bda5,'ground',1.411)
    for(const s of [-1,1])ramp.block('plain',x,s*1.829,.186+h,.544,.287,.769,0x867e71,'wall')
  }
  const basin=frame(deck,-651.831,1020.614,0)
  range(basin,7.615,7.529,1,{z:.574,H:3.984,open:true,cover:'none',stair:false})
  palaceRoof(field(basin,jade),0,0,7.615,7.529,4.558,3.237,.015,0,0,true)
  basin.drum('base',0,0,.574,1.238,1.293,.341,pale,B,18)
  basin.drum('plain',0,0,.915,1.035,1.237,.911,0x405b50,B,22)
  basin.drum('plain',0,0,1.826,1.116,1.095,.054,0x182d27,B,22)
  courtPath(deck,[-651.334,1008.18],[-651.422,1032.166],4.387,.131)
  courtPath(deck,[-686.943,1032.627],[-619.048,1032.589],2.151,.132)
  range(frame(shop,-690.733,1059.294,-.1137),8.35,7.417,3,{H:3.416,cover:'grey',rise:1.987})
}

function southGate(shop){
  const g=frame(shop,-602.238,1041.803,-.0123)
  for(const s of [-1,1])for(const t of [-1,1]){
    const x=s*(t===1?7.886:3.267),h=t===1?5.392:7.334
    g.drum('base',x,0,.127,.629,.574,.71,pale,B,10)
    g.drum('column',x,0,.837,.266,.241,h-.837,0xd98d73,B,12)
    for(const k of [-1,1]){
      g.block('base',x,k*1.584,.096,.842,.868,.529,pale,B)
      g.band('plain',[x-.169,k*1.584,.585],[x-.169,k*.098,h-1.679],.303,0x852d21,B)
    }
  }
  for(const s of [-1,0,1]){
    const x=5.574*s,w=s?4.642:6.557,h=s?5.362:7.126
    g.block('tie',x,0,h-1.727,w,.463,.441,pale,B,w)
    g.block('lattice',x,0,h-1.286,w,.356,.487,0xc9d4cc,B,1.641)
    g.block('tie',x,0,h-.806,w,.497,.461,pale,B,w)
    g.block('dougong',x,0,h-.345,w+.285,.764,.413,0xbac4ab,B,.849)
    palaceRoof(field(g,jade),x,0,w+1.091,s?2.819:3.931,h+.068,s?1.139:1.543,w-.845,0)
  }
  inscription(g,-.369,5.139,3.287,1.172,'北海公園')
}

export function beihai(shop){
  fort(shop)
  southGate(shop)
  // Retain the arched Yongan bridge in parks.js and replace its
  // duplicate elevated path with a ground-level approach.
  for(const line of [
    [[-697.57,1065.93],[-697.82,1079.06],[-690.69,1089.37],[-673.48,1091.66],[-650.2,1090.69],[-628.63,1086.99],[-612.91,1075.13],[-605.63,1060.01],[-604.43,1050.46]],
    [[-650.2,1090.69],[-649.94,1096.88],[-649.68,1103.18],[-649.32,1109.37]],
    [[-601.162,1014.491],[-602.238,1041.803],[-604.43,1050.46],[-576.49,1050.8]]
  ])for(let j=1;j<line.length;j++)courtPath(shop,line[j-1],line[j],3.557,.172)
  // On Qionghua Island, 19,167,169 share surveyed centres with
  // existing park ranges. Preserve those and the current island relief.
  for(const [x,n,w,d,a,count] of [
    [-720.091,1216.995,8.585,6.507,1.5881,3],[-700.85,1224.204,11.763,4.729,-.2906,3],
    [-680.783,1218.22,13.489,5.921,-.3116,3],[-704.168,1193.815,8.552,6.399,-.0179,3],
    [-715.49,1199.542,8.786,7.499,-.053,3],[-542.131,1223.769,13.268,6.706,1.1908,3],
    [-552.953,1206.655,15.684,8.239,1.4334,5],[-616.68,1218.159,6.6,5.9,-.0415,1],
    [-646.686,1218.654,8.173,6.311,-.0046,1]])
    range(frame(shop,x,n,a),w,d,count,{z:1.297,H:3.81,cover:'grey',rise:1.743,glass:true})
}
