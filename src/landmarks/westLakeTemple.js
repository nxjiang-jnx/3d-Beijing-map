import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {range} from './palaceNingGarden.js'
import {inscription,stoneRail} from './westCoreRooms.js'
import {kiosk} from './westCoreYingtai.js'
import {lift,podium,qiongHeight} from './westLakeRelief.js'

// 永安寺. © OpenStreetMap contributors (ODbL) and BJ-3 summer & winter.
// https://lyzz.visitbeijing.com.cn/news/detail?id=7294
// https://zhuanlan.zhihu.com/p/381626037
// https://zh.wikipedia.org/wiki/北海公园
// The niche pattern represents the glazed reliefs at this scale. Door
// leaves, gilding, tower mouldings and the stair railings are estimates.
const N=Math.PI,E=N/2,R='roof',B='building',gold=0xd6a044
const green=0x28806b,aqua=0x32878c,cream=0xe3dbcd

function shanyin(g){
  g.block('base',0,0,.021,9.878,6.168,.62,cream,B,1.461)
  g.block('plain',0,0,.641,8.913,5.054,5.022,0x547f6b,'wall')
  for(let side=0;side<4;side++){
    const f=frame(g,0,0,side*E)
    const width=side%2?5.054:8.913,n=side%2?-4.457:-2.528
    const tile=(x,z,w,h,c,y)=>f.block('plain',x,n-y,z,w,.067,h,c,B)
    tile(0,.642,width,.624,0xa48046,.09)
    tile(0,4.898,width,.768,green,.09)
    tile(0,4.885,width,.094,gold,.146)
    for(const k of [-1,1])tile(k*(width/2-.129),.681,.246,4.969,gold,.144)
    const count=side%2?9:16
    for(let j=0;j<count;j++){
      const x=(j+.5-count/2)*(width-.518)/count
      if(!side&&Math.abs(x)<2.051)continue
      for(let k=0;k<7;k++){
        const z=1.296+k*.508
        tile(x,z,.499,.488,k%2?aqua:0x347d89,.156)
        tile(x,z+.077,.292,.31,0x174e56,.197)
        tile(x,z+.113,.223,.172,0xb6923a,.253)
        tile(x,z+.288,.118,.095,0xe0b457,.25)
      }
    }
    f.block('dougong',0,n-.157,5.61,width+.269,.441,.395,0xc4ba8c,B,.467)
    f.block('tie',0,n-.124,5.207,width+.441,.4,.379,0xd6c393,B,1.114)
    f.block('rafter',0,n-.285,5.976,width+.742,.851,.211,0xc7ab85,R,1.428)
  }
  for(let k=0;k<4;k++){
    const x=(k-1.5)*.981
    g.block('door',x,-2.661,.699,.941,.176,4.148,0x453327,B)
    g.block('lattice',x,-2.767,2.676,.894,.063,2.02,0x6b5741,B,.707)
    g.block('plain',x,-2.825,1.109,.743,.067,1.378,0x392e27,B)
  }
  inscription(g,-2.884,4.802,2.516,.833,'善因殿')
  palaceRoof(g,0,0,10.878,7.331,6.181,1.757,6.631,3.876,1)
  g.drum('plain',0,0,7.792,3.013,3.014,1.014,green,B,56)
  g.drum('tie',0,0,8.768,3.092,3.241,.397,0xc7b992,B,48)
  for(let j=0;j<36;j++){
    const f=frame(g,0,0,j*N/18)
    f.block('column',0,-3.026,7.874,.111,.128,.921,0xd9aa67,B)
    f.block('dougong',0,-3.173,8.857,.339,.525,.286,0xc8be99,B)
  }
  for(let j=0;j<12;j++){
    const t=j/12,p=(j+1)/12
    const z=t=>9.079+1.741*(.497*t+.503*t*t)
    g.drum('liuli',0,0,z(t),3.794*(1-t),3.794*(1-p)+.026,z(p)-z(t),0xc79039,R,64)
  }
  for(const [z,r,u,h] of [[10.801,.48,.429,.194],[10.995,.297,.476,.392],[11.387,.476,.238,.323],[11.71,.241,.032,.331]])
    g.drum('plain',0,0,z,r,u,h,0xd4a748,R,24)
  for(let j=0;j<4;j++)g.block('slab',0,-3.917+j*.281,.021,4.447,.286,.155*(j+1),cream,B)
}

function namedHall(g,w,d,bays,H,rise,name,doors){
  range(g,w,d,bays,{H,z:.859,cover:'none',sides:3,doors,glass:false})
  palaceRoof(g,0,0,w+.395,d+.392,.859+H,rise,w-.715*d,0,1,false,true)
  inscription(g,-d/2+.267,.859+H-1.311,Math.min(w*.372,2.982),.913,name)
}

function connectingSteps(shop,u,v,a,b,w){
  const length=Math.hypot(b[0]-a[0],b[1]-a[1])
  const f=frame(shop,a[0],a[1],Math.atan2(a[0]-b[0],b[1]-a[1]))
  for(const k of [-1,1]){
    const x=w*k*.5
    f.band('plain',[x,0,u+.764],[x,length,v+.764],.103,0x494745,'wall')
    f.band('plain',[x,0,u+.228],[x,length,v+.228],.213,0x8a8880,'wall')
    const steps=Math.ceil(length/1.189)
    for(let j=0;j<=steps;j++){
      const t=j/steps,h=u+(v-u)*t
      f.block('plain',x,length*t,h-.182,.094,.126,.986,0x413e3b,'wall')
    }
  }
}

export function temple(shop){
  const at=(x,n,z,angle=-.0415)=>lift(frame(shop,x,n,angle),z)
  shanyin(podium(shop,-625.344,1350.28,11.786,7.818,-.0415,32.25))
  const pu=at(-628.56,1314.085,17.491)
  namedHall(pu,19.672,11.389,5,5.819,3.813,'普安殿',[1,2,3])
  namedHall(at(-642.22,1302.09,17.492,1.5293),11.873,8.178,3,4.437,2.599,'宗鏡殿',[1])
  namedHall(at(-616.037,1301.153,17.493,1.5293-N),12.101,8.279,3,4.459,2.66,'聖果殿',[1])
  namedHall(at(-630.408,1286.487,17.492),11.819,8.163,3,4.664,2.735,'正覺殿',[1])
  namedHall(at(-632.745,1231.387,3.044),17.396,12.272,5,5.581,3.687,'法輪殿',[2])
  for(const [x,n,w,d,a] of [[-641.121,1315.456,8.448,7.721,1.5293],[-615.918,1314.861,8.534,7.851,1.5293-N],
    [-640.807,1290.322,12.425,10.091,-.0415],[-619.534,1289.687,12.012,10.231,-.0415]]){
    range(at(x,n,17.472,a),w,d,3,{H:3.759,rise:2.283,cover:'grey',stair:false})
  }
  for(const [x,n,w,d,a] of [[-654.537,1275.429,6.399,6.413,0],[-664.736,1279.468,7.408,6.61,0],
    [-685.54,1277.361,5.786,4.226,0],[-648.255,1279.371,5.519,4.133,0],[-610.805,1278.917,5.627,4.102,0],
    [-598.565,1279.61,13.156,7.3,-.017],[-601.69,1298.355,16.149,7.9,-.0353]]){
    range(podium(shop,x,n,w,d,a),w+.309,d+.262,w<8?1:3,{H:3.664,cover:'grey',stair:false})
  }
  for(const [x,n] of [[-619.986,1261.959],[-643.012,1262.198]]){
    const f=podium(shop,x,n,6.984,6.998,-.0415)
    kiosk(frame(f,0,0,N/4),4,4.381,0xbf8a3d)
  }
  const landing=at(-639.172,1257.376,qiongHeight(-639.172,1257.376))
  landing.block('base',0,0,-1.544,10.001,1.801,1.934,0xb5a58f,'ground')
  stoneRail(landing,9.837,.39,6)
  for(const x of [-632.381,-626.851]){
    const f=at(x,1301.342,17.476)
    f.drum('base',0,0,0,.689,.66,.347,cream,B,8)
    f.drum('plain',0,0,.347,.423,.667,.793,0x625e45,B,10)
    f.drum('plain',0,0,1.14,.761,.481,.387,0x474b39,B,10)
  }
  connectingSteps(shop,17.576,32.189,[-628.317,1319.166],[-626.711,1346.069],6.714)
  connectingSteps(shop,3.119,17.56,[-632.624,1235.974],[-630.6,1282.944],5.632)
}
