import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {range,front,steps,courtPath} from './palaceNingGarden.js'
import {glyph} from './palaceChangyin.js'
import {field,inscription,stoneRail,hedge} from './westCoreRooms.js'

// 西长安街北侧, © OpenStreetMap contributors (ODbL), gardens7/-1_0
// #228–237. Beijing-3 summer and winter 2025. The street-facing hall,
// flanking wall panels and painted beams follow public photographs.
// Secondary cornices and the individual trees are approximate.
// https://s.visitbeijing.com.cn/gallery/6103
// https://xinwen.bjd.com.cn/content/s6397cf43e4b06154fc84a976.html
// https://baike.baidu.com/item/新华门/8803588
const N=Math.PI,E=N/2,B='building',R='roof',pale=0xe7dec8,gold=0xe6b44f,red=0xb02d24
export const changAnTrees=[
  [-1023.661,-639.146,10.188,4.073],[-1032.169,-640.413,10.176,4.871],
  [-1044.461,-639.283,10.379,4.164],[-1056.186,-636.983,10.628,4.269],
  [-1032.714,-627.551,10.975,4.718],[-1021.147,-623.485,11.036,4.572],
  [-1012.633,-617.418,11.389,4.685],[-972.376,-617.336,10.458,4.246],
  [-964.147,-619.115,11.728,4.329],[-950.914,-626.624,11.316,4.172],
  [-938.366,-627.639,10.821,4.515],[-924.334,-626.294,10.634,4.733],
  [-872.927,-604.647,10.368,4.265],[-853.328,-603.748,11.297,4.684],
  [-830.229,-591.377,10.294,4.274],[-816.735,-580.915,11.381,4.775],
  [-799.873,-569.353,11.273,4.672],[-787.944,-561.271,11.088,4.513],
  [-768.156,-548.717,10.269,4.721],[-753.467,-538.621,10.837,4.365],
  [-737.479,-530.621,11.671,4.921],[-728.49,-518.573,11.631,4.734],
  [-720.365,-511.759,11.347,4.586],[-712.873,-495.46,11.364,4.498],
  [-715.574,-480.318,11.546,4.475],[-709.438,-464.82,10.896,4.241],
  [-706.321,-448.233,10.88,4.391],[-698.767,-436.281,11.427,4.816],
  [-699.877,-424.216,10.279,4.258],[-694.635,-409.241,11.719,4.624],
  ...[[-947.827,-657.67],[-935.177,-657.007],[-921.641,-657.442],[-907.879,-656.98],
    [-895.375,-656.923],[-882.627,-656.581],[-869.171,-656.433],[-854.181,-656.197],
    [-842.256,-655.855],[-827.597,-655.604],[-813.804,-655.117],[-800.268,-655.021],
    [-785.488,-654.938],[-771.311,-654.675],[-756.687,-654.344],[-742.488,-654.071],
    [-727.148,-653.938],[-713.984,-653.664],[-697.864,-653.383],[-683.283,-653.074],
    [-670.877,-652.741],[-657.545,-652.648],[-644.263,-652.513],[-631.159,-652.267],
    [-618.667,-652.146],[-605.355,-651.917],[-592.645,-651.614],[-578.871,-651.234]]
    .map(([x,n],j)=>[x,n,9.624+j%4*.473,4.015+j%3*.263])
]

function star(g,x,n,z,r){
  const p=j=>{
    const a=N*j/5,t=j%2?r*.382:r
    return [x+t*Math.sin(a),n,z+t*Math.cos(a)]
  }
  for(let j=0;j<10;j++)g.face('plain',[[x,n,z],p(j),p(j+1)],gold,B)
}
function badge(g,x,n,z,r){
  const p=(j,f,y)=>[x+r*f*Math.cos(N*j/28),n-y,z+r*f*Math.sin(N*j/28)]
  for(let j=0;j<56;j++){
    g.face('plain',[[x,n,z],p(j,.862,.022),p(j+1,.862,.022)],0xa71d15,B)
    g.quad('plain',[p(j,.853,.024),p(j+1,.853,.024),p(j+1,1,.024),p(j,1,.024)],gold,B)
  }
  star(g,x,n-.057,z+r*.432,r*.231)
  for(const k of [-1,1]){
    star(g,x+k*r*.367,n-.057,z+.331*r,r*.093)
    star(g,x+k*r*.527,n-.057,z+.163*r,r*.093)
  }
  for(const [w,h,y] of [[1.233,.171,-.415],[.918,.133,-.216],[.682,.121,-.077]])
    g.block('plain',x,n-.064,z+y*r,w*r,.046,h*r,gold,B)
}

function streetHall(shop){
  const g=frame(shop,-991.427,-632.337,-.035)
  const base=.897,lower=5.117
  g.block('base',0,0,.108,32.153,14.382,.662,0xc6bca9,B,1.726)
  g.block('slab',0,0,.77,32.266,14.497,.127,pale,B,1.317)
  // A clear central bay leaves the recessed screen visible.
  for(const side of [-1,1]){
    g.block('plaster',side*8.558,.614,base,12.439,10.627,4.491,0xb58475,'wall')
    g.block('plain',side*4.381,-4.899,.966,3.95,.244,3.993,0x812822,B)
    for(let j=0;j<9;j++)for(let k=0;k<9;k++)
      g.block('bronze',side*(2.638+k*.416),-5.047,1.311+j*.418,.087,.114,.092,0xe3ad47,B)
  }
  front(g,29.442,12.022,base,lower,7,[2,3,4],{clear:true,glass:true})
  for(const side of [-1,1])front(frame(g,0,0,side*E),12.083,29.463,base,lower,3,[],{setback:.079,glass:true})
  const eave=base+lower
  g.block('rafter',0,0,eave-.464,30.151,12.669,.462,0xaa8664,R,1.117)
  palaceRoof(g,0,0,32.071,14.67,eave,1.639,27.839,10.381,1)
  g.block('plaster',0,0,7.228,27.334,10.153,3.999,0xc48b7a,'wall')
  for(let j=0;j<4;j++)front(frame(g,0,0,E*j),j%2?10.324:27.727,j%2?27.727:10.324,
    7.556,4.449,j%2?3:7,[],{setback:0,rail:true,glass:true})
  palaceRoof(g,0,0,31.638,14.374,12.005,4.018,23.572,0,1,false,true)
  inscription(g,-6.487,4.823,3.316,.974,'新華門')
  badge(g,0,-5.734,11.057,.811)
  g.block('plain',0,4.243,.916,6.814,.671,4.213,0xad241e,B)
  glyph(g,-.391,3.879,3.063,3.687,.918,'为人民服务',0xe6b660)
  steps(g,0,-7.241,30.513,.897)
  for(const side of [-1,1]){
    const h=frame(g,side*25.746,2.335,0)
    h.block('base',0,0,.135,19.97,1.385,.611,0x9d9281,'wall')
    h.block('plaster',0,0,.746,19.97,1.019,3.891,0xd9a893,'wall')
    palaceRoof(h,0,0,20.232,1.821,4.637,.747,18.632,0)
    glyph(h,0,-.578,2.799,16.257,1.347,side<0?'中国共产党万岁':'战无不胜的毛泽东思想万岁',gold)
    stoneRail(frame(g,side*24.117,-12.317,0),15.818,.22,10)
  }
  const pole=frame(g,-12.451,-15.917,0)
  pole.drum('base',0,0,.132,.557,.397,.662,pale,B,12)
  pole.drum('plain',0,0,.794,.089,.056,18.213,0xb49e77,B,12)
  const cloth=(j,h)=>[j*.25,j<=7?0:.117*Math.sin((j-7)*.84),16.289+h-Math.max(0,j-6)*.049]
  for(let j=0;j<16;j++)pole.quad('plain',[cloth(j,0),cloth(j+1,0),cloth(j+1,2.676),cloth(j,2.676)],0xc92b20,B)
  star(pole,.656,-.019,18.274,.383)
  for(const [x,z] of [[1.249,18.697],[1.56,18.423],[1.559,18.032],[1.251,17.759]])star(pole,x,-.02,z,.113)
  g.block('court',0,-14.671,.161,69.141,21.162,0,0xe3dbc9,'ground',1.291)
}

export function ballCourt(court,w=27.482,d=14.562,paint=0x767477){
  court.block('plain',0,0,.173,w,d,.019,paint,'ground')
  const line=(x,n,u,v)=>court.block('plain',x,n,.192,u,v,.009,0xd9d6c8,'ground')
  const arc=(x,r,start=0,end=2*N)=>{
    const pt=(j,l)=>[x+l*Math.cos(start+j*(end-start)/40),l*Math.sin(start+j*(end-start)/40),.203]
    for(let j=0;j<40;j++)court.quad('plain',[pt(j,r),pt(j+1,r),pt(j+1,r+.091),pt(j,r+.091)],0xd9d6c8,'ground')
  }
  line(0,0,.103,d-.815)
  arc(0,1.75)
  for(const k of [-1,1]){
    line(0,k*(d/2-.444),w-.811,.103)
    line(k*(w/2-.42),0,.102,d-.815)
    line(k*(w/2-5.819),0,.103,4.614)
    for(const s of [-1,1])line(k*(w/2-3.126),s*2.254,5.407,.103)
    arc(k*(w/2-5.819),1.671)
    arc(k*(w/2-1.579),d/2-1.036,k*E,k*E+N)
    court.block('plain',k*(w/2-.336),0,.186,.135,.241,3.271,0x5f6a66,B)
    court.block('plain',k*(w/2-1.259),0,2.952,.088,1.617,.903,0xd3d1c3,B)
  }
}

export function changAnGate(shop){
  streetHall(shop)
  for(const [x,n,X,Y] of [[-1062.061,-631.049,-1027.11,-631.219],[-955.492,-630.991,-888.365,-630.035],
    [-888.365,-630.035,-798.413,-628.818],[-798.413,-628.818,-702.844,-627.478]]){
    const len=Math.hypot(X-x,Y-n),f=frame(shop,(x+X)/2,(n+Y)/2,Math.atan2(Y-n,X-x))
    f.block('base',0,0,.122,len,1.245,.578,0x928477,'wall')
    f.block('plaster',0,0,.7,len,.967,3.493,0xd19d84,'wall')
    palaceRoof(f,0,0,len+.134,1.843,4.193,.75,len-1.682,0)
  }
  // The source includes long rectangular detections 228–231,234–236.
  // Both seasons show grass, continuous trees, wall coping and paths.
  shop.horizontal('grass',[[-1054,-662],[-726,-657],[-700,-651],[-701,-435],[-716,-489],
    [-748,-521],[-789,-550],[-871,-610],[-917,-626],[-950,-628],[-1054,-626]],.134,0xd9e5c9,'green')
  const hall=frame(shop,-770.258,-606.888,-.0047)
  range(hall,59.81,17.762,13,{z:.945,H:5.712,cover:'none',sides:3,doors:[3,6,9]})
  front(frame(hall,0,0,N),58.182,16.272,.945,5.712,13,[],{setback:0,glass:true})
  palaceRoof(field(hall,0x346259),0,0,59.81,17.762,6.657,4.297,47.451,0)
  for(const side of [-1,1])ballCourt(frame(shop,-770.331+side*14.46,-622.138,-.0047),28.793,11.019)
  // 233 is a low planting strip on the opposite pavement in both seasons.
  hedge(shop,-835.93,-717.217,29.123,2.562,-.0446)
  for(const line of [[[-960,-617],[-930,-623],[-905,-621],[-874,-607],[-833,-580],[-799,-555],[-740,-515],[-717,-487],[-705,-432]],
    [[-895,-615],[-870,-614],[-843,-608],[-827,-592],[-819,-577],[-771,-555],[-752,-550],[-727,-549],[-715,-532],[-729,-506]],
    [[-740,-555],[-714,-565],[-709,-579],[-721,-591],[-747,-585],[-739,-551]]])
    gardenPath(shop,line)
}

function gardenPath(shop,line){
  const mid=([x,n],[u,v])=>[(x+u)/2,(n+v)/2]
  let start=line[0]
  for(let j=1;j<line.length-1;j++){
    const [x,n]=line[j],from=start,to=mid(line[j],line[j+1])
    for(let k=1;k<=6;k++){
      const t=k/6,s=1-t
      const end=[s*s*from[0]+2*s*t*x+t*t*to[0],s*s*from[1]+2*s*t*n+t*t*to[1]]
      courtPath(shop,start,end,2.116,.16+(k%2)*.002)
      start=end
    }
  }
  courtPath(shop,start,line[line.length-1],2.116,.162)
}
