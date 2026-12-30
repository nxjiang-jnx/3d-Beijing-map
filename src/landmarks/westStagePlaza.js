import {frame} from './palaceCining.js'
import {courtPath} from './palaceNingGarden.js'

// 国家大剧院. OSM 4974233 and 724540379 (ODbL), Beijing-3 dual-season
// orthophotos. The shell, skylight and pool live in theatre.js and
// qianmen.js. This section follows the curving paths south of the water.
// https://s.visitbeijing.com.cn/attraction/101362
// https://www.mct.gov.cn/whzx/tpxw/200706/t20070622_828452.htm
// The glazed wells, kerbs and railings are above-ground approximations.
const N=Math.PI,E=N/2,G='ground',B='building',R='roof'
const stone=0xe0d6c4,green=0xc2d699
function ring(g,x,n,w,d,z,t,c,k='green',begin=0,end=2*N){
  const steps=Math.ceil((end-begin)*Math.max(w,d)*.65)
  const p=(j,u)=>[x+(w-u)*Math.cos(begin+j*(end-begin)/steps),n+(d-u)*Math.sin(begin+j*(end-begin)/steps),z]
  for(let j=0;j<steps;j++){
    const a=p(j,0),b=p(j+1,0)
    if(t===0)g.face(k==='green'?'grass':'plain',[[x,n,z],a,b],c,k)
    else g.quad(k==='green'?'grass':'plain',[a,b,p(j+1,t),p(j,t)],c,k)
  }
}
function lightWell(shop,x,n,a,w,d,high){
  const g=frame(shop,x,n,a)
  const p=(j,t,z)=>[w*t*Math.cos(j*N/44),d*t*Math.sin(j*N/44),z]
  for(let j=0;j<88;j++){
    const c=j%2?0x516862:0x4c625b
    g.quad('plain',[p(j,1,.167),p(j+1,1,.167),p(j+1,1,high),p(j,1,high)],0x6d7772,B)
    g.quad('plain',[p(j,1,high),p(j+1,1,high),p(j+1,.956,high),p(j,.956,high)],stone,R)
    g.face('plain',[[0,0,high+.693],p(j,.956,high),p(j+1,.956,high)],c,R)
    if(j%4===0)g.band('plain',[0,0,high+.688],p(j,.958,high),.055,0x98a19d,R)
  }
  for(const side of [0,N]){
    ring(g,0,0,w+4.1,d+3.992,.241,1.872,stone,G,side-.865,side+.818)
    ring(g,0,0,w+6.61,d+6.713,.251,1.153,stone,G,side-.759,side+.777)
  }
}
function treeLane(trees,x,n,u,v,count,H,r){
  for(let i=0;i<count;i++){
    const t=i/(count-1)
    trees.push([x+(u-x)*t,n+(v-n)*t,H+.539*(i%4),r+.18*(i%3)])
  }
}
function approach(shop,trees,side){
  const x=-677.819
  lightWell(shop,x+side*75.128,-1101.471,side*.297,18.967,10.879,1.733)
  const g=frame(shop,x+side*76.661,-1149.641,-side*.772)
  g.block('base',0,0,.172,52.647,11.218,.672,0xb0a899,B)
  g.block('plain',0,0,.844,52.396,10.848,.061,0x57605b,R)
  for(const sign of [-1,1]){
    ring(g,sign*26.216,0,5.603,5.603,.859,0,0x68716b,R)
    g.block('slab',0,sign*5.184,.821,52.631,.391,.18,stone,B)
    g.band('plain',[-26.191,sign*5.208,1.812],[26.191,sign*5.208,1.812],.073,0x777c75,B)
    for(let i=-14;i<=14;i++)g.block('plain',i*1.871,sign*5.208,.991,.074,.081,.823,0xa7a097,B)
  }
  for(let i=1;i<22;i++)g.block('plain',i*2.381-26.191,0,.898,.068,10.032,.023,0xa6a59b,R)
  // 634. A low circular ring with a cross-grid in the canopy. The high
  // raster return is not borne out by either seasonal shadow.
  const f=frame(shop,x+side*111.845,-1152.866,-side*.792)
  ring(f,0,0,13.441,13.441,.216,1.131,stone,G)
  f.block('plain',0,0,.222,16.836,13.346,.547,0x3d4743,B)
  for(let j=-3;j<=3;j++){
    f.block('plain',2.709*j,0,.769,.193,13.842,.374,0xb9ac99,R)
    f.block('plain',0,2.226*j,.824,17.619,.187,.321,0xb9ac99,R)
  }
  for(const [u,v] of [[33.314,79.836],[65.486,79.053],[81.716,113.937]])
    treeLane(trees,x+side*u,-1171.554,x+side*v,-1171.966,Math.max(2,Math.round((v-u)/6)),8.743,3.967)
  treeLane(trees,x+side*99.791,-1093.395,x+side*134.182,-1128.628,7,10.674,4.281)
  treeLane(trees,x+side*58.314,-1126.619,x+side*89.673,-1159.418,7,9.196,4.114)
  for(const [x1,n1,x2,n2] of [[40,-1115,60,-1108],[60,-1108,76,-1115],[76,-1115,104,-1113],
    [104,-1113,111,-1122],[111,-1122,123,-1124],[121,-1124,132,-1111],[123,-1124,128,-1133]])
    courtPath(shop,[x+side*x1,n1],[x+side*x2,n2],1.811,.191)
}

export function plaza(shop){
  const trees=[],x=-677.819,n=-1143.129
  const outline=[[-829.381,-1059.812],[-798.711,-1065.932],[-786.361,-1078.741],
    [-762.942,-1082.368],[-723.522,-1085.681],[-683.942,-1087.579],[-638.114,-1087.633],
    [-602.621,-1082.534],[-568.317,-1074.459],[-552.932,-1069.545],[-544.367,-1174.633],
    [-569.251,-1180.361],[-818.883,-1179.147]]
  shop.horizontal('court',outline,.144,0xd6c9b8,G,2.371)
  for(const side of [-1,1]){
    const p=(u,n)=>[x+side*u,n]
    shop.horizontal('grass',[p(49,-1087),p(93,-1083),p(122,-1077),p(135,-1083),p(136,-1176),
      p(89,-1174),p(63,-1151),p(40,-1129),p(38,-1108)],.168,green,'green')
    shop.horizontal('grass',[p(21,-1174),p(37,-1140),p(58,-1175)],.17,green,'green')
    approach(shop,trees,side)
  }
  ring(shop,x,n,28.449,27.992,.162,0,green)
  ring(shop,x,n,39.966,37.124,.168,4.994,0x9eb677,'green',.051,N-.041)
  courtPath(shop,[x,-1173.194],[x,-1108.111],2.519,.184)
  courtPath(shop,[x-29.317,n],[x+29.265,n],1.944,.183)
  for(const k of [-1,1])for(let j=0;j<12;j++){
    const p=t=>[x+k*(11.978*t*t+.799),n-2.841-22.69*t]
    courtPath(shop,p(j/12),p((j+1)/12),1.178,.188)
  }
  // The western colonnade of trees curves away from the water.
  for(const [u,v,a,b,count] of [[-807,-825,-815,-911,12],[-815,-917,-818,-977,9],
    [-819,-986,-828,-1041,9],[-828,-1048,-831,-1122,11],[-829,-1128,-837,-1174,7]]){
    treeLane(trees,u,v,a,b,count,10.674,4.214)
    treeLane(trees,u-6.783,v+1.536,a-6.879,b+2.168,count,9.739,4.307)
    courtPath(shop,[u+3.112,v],[a+3.118,b],3.922,.156)
  }
  courtPath(shop,[-807.264,-1108.287],[-803.187,-1113.263],5.893,.198)
  courtPath(shop,[-829.036,-1139.711],[-824.328,-1141.332],4.864,.198)
  return trees
}
