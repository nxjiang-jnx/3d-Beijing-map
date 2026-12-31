import {palaceRoof} from './palaceRoofs.js'
import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'
import {northCourt} from './eastJingShanDetail.js'

// 隆福大厦与隆福文化中心. © OpenStreetMap contributors, ODbL.
// gardens7/1_-2, Beijing-3 June and December 2025. Nearby street examples:
// http://weibo.com/ttarticle/p/show?id=2309405180435868287322
// http://dy.163.com/v2/article/detail/FL9B03R30534H6TE.html
// http://weibo.com/ttarticle/p/show?id=2309404667945774350694
// https://www.sohu.com/a/491470214_120005182
// https://www.douyin.com/video/7568062298444306676
// https://m.toutiao.com/article/7601786338500739635
// https://www.toutiao.com/article/7605548168603812392
// https://www.toutiao.com/article/7681133358016971310
// https://cul.sohu.com/a/1013093398_121106842
// https://map.baidu.com/?panotype=street&panoid=09002200121901241344212652K
// Dimensions follow recorded outlines. Small secondary roofs, heights,
// trees, gates, shop positions and hidden elevations are approximate.
const B='building',R='roof',W='wall'
const rows=[
  [1374,1462.89,1228.44,35.717,6.09,-0.058,3.814],
  [1375,1493.235,1236.24,8.644,2.696,-0.098,2.742],
  [1376,1504.975,1228.445,5.759,2.684,4.572,2.742],
  [1377,1519.391,1237.2,2.715,2.399,-0.01,2.724],
  [1372,1455.73,1262.11,10.4,21.1,-0.042,0],
  [1373,1455.07,1246.33,10.6,10.7,-0.022,0],
  [1378,1499.38,1244.49,10.8,10.6,-0.051,0],
  [1379,1477.61,1246.73,15.2,13.4,-0.057,0],
  [1380,1499.94,1260.18,10.51,21.09,-0.041,0],
  [1381,1479.58,1276.54,24.11,13,-0.054,0],
  [1382,1480.92,1310.66,17.51,11.6,-0.041,0],
  [1383,1479.06,1290.28,54.81,100.35,-0.04,0],
  [1385,1458.99,1335.79,10.99,11.01,-0.041,0],
  [1390,1481.81,1331.8,17.4,10.6,-0.047,0],
  [1391,1502.79,1333.87,11,11.1,-0.033,0]
]
const secondary=[

]
const walls=[

]
const pads=[

]
const beds=[

]
export const eastLongFuHallTrees=[
  [1511.5,1309,10.254,3.712],
  [1510,1279,10.529,3.712],
  [1508,1252,10.502,3.712],
  [1512.5,1241,10.316,3.712],
  [1429,1212.5,10.524,3.712],
  [1514.5,1202,10.6,3.712]
]
// Ten OSM outlines sit on the cultural centre's roof. The pavement and
// each perimeter block share one 23.8 m datum. Only the four central
// halls and the four corner pavilions carry visible raised tile ridges.
function roofHall(shop,x,n,w,d,a,count,corner=false){
  const f=frame(shop,x,n,a),base=24.203,eave=corner?28.591:29.307
  const r=w*.5,b=d*.5,pitch=(w-2.344)/count
  f.block('base',0,0,23.854,w-.944,d-.89,base-23.854,0xb6b1a7,B,1.82)
  f.block('base',0,.284,base,w-2.36,d-3.036,.802,0x8f9390,B,1.42)
  f.block('plain',0,.284,base+.802,w-2.39,d-3.041,eave-base-1.209,0xab3428,W)
  for(const k of signs){
    const v=k*(b-1.099)
    f.block('plain',0,v,eave-.941,w-1.277,.428,.692,0x335f5c,B)
    f.block('plain',0,v+k*.23,eave-.785,w-1.267,.115,.222,0x275069,B)
    for(let j=0;j<=count;j++){
      const u=(j-count/2)*pitch
      f.drum('base',u,v,base,.283,.262,.28,0xc0b9a6,B,12)
      f.drum('plain',u,v,base+.28,.177,.144,eave-base-.919,0xb33529,B,12)
      for(let t=0;t<3;t++)f.block('plain',u,v,eave-.95+t*.174,
        .766+t*.228,.696+t*.139,.148,t===1?0x3c6e6c:0x265168,B)
      if(j===count)continue
      const pos=u+pitch*.5,s=k*(b-1.108)
      f.block('plain',pos,s,base+.177,pitch-.361,.259,3.526,0x912922,B)
      for(let t=-1;t<=1;t++){
        const y=pos+t*(pitch-.442)/3
        f.block('lattice',y,s+k*.146,base+1.058,(pitch-.636)/3,.091,2.291,0xa84730,B,.716)
        f.block('door',y,s+k*.129,base+.284,(pitch-.616)/3,.117,.72,0xad3227,B,1.162)
      }
      f.block('plain',pos,s+k*.255,eave-.782,1.025,.059,.173,0xb6a75b,B)
    }
    for(const t of signs)f.block('plain',k*(r-1.219),t*(b-1.077),base+.095,.233,.244,4.075,0xa9281c,B)
  }
  for(const k of signs){
    // Narrow painted beams, dark green fascia and grey gable plinth.
    f.block('base',k*(r-1.157),.284,base+.573,.146,d-2.938,.775,0xa5a197,W,1.271)
    f.block('plain',k*(r-1.143),.284,eave-.908,.217,d-2.788,.574,0x234254,B)
    f.block('plain',k*(r-1.143),.284,eave-.476,.243,d-2.798,.119,0x32634d,B)
    if(!corner){
      for(let i=0;i<4;i++)f.block('base',0,k*(b-.823+i*.271),23.894,
        3.973+i*.121,.795,.705-i*.157,0xc5c3b7,B,1.28)
    }
  }
  f.block('plain',0,0,eave-.377,w-.673,d-.677,.246,0x794631,B)
  // Yellow glazed field and the narrow green border seen from street level.
  palaceRoof(f,0,0,w-.168,d-.164,eave,corner?2.611:3.273,
    corner?.146:w-d*.498,0,0,corner,!corner)
  for(const k of signs){
    const border=(u,v,h)=>[u*(r-.083),k*(b-.086-v),eave+h+Math.min(1.1,d*.042)*Math.abs(u)**7]
    for(let j=0;j<22;j++){
      const u=j/11-1,t=(j+1)/11-1
      f.quad('plain',[border(u,0,.018),border(t,0,.018),border(t,.353,.147),border(u,.353,.147)],0x386247,R)
      f.band('plain',border(u,0,.036),border(t,0,.036),.123,0x315d4b,R)
    }
  }
}

function longFuWindows(f,width,v,levels,columns){
  const pitch=(width-.318)/columns
  f.block('plain',0,v,.537,width,.384,21.912,0x58616a,B)
  for(let i=0;i<columns;i++){
    const u=(i+.5-columns/2)*pitch
    for(let j=0;j<levels;j++){
      const z=.545+j*3.628,shade=(i*3+j*7+i*j)%9
      const colour=[0x536572,0x81939f,0x738693,0x506271,0x8799a3,0x61717e,0x727f8d,0x536473,0x757e83]
      f.block('plain',u,v-.221,z,pitch-.109,.147,3.447,j?colour[shade]:0x344044,B)
      f.block('plain',u-pitch/2,v-.291,z,.127,.174,3.646,0x494c4d,B)
      const s=shade%2?1:-1,split=u+s*pitch*.238
      f.block('plain',split,v-.289,z,.063,.126,3.454,0x8f938f,B)
      const z1=z+(j<2?2.18:shade<4?2.531:2.759)
      f.block('plain',u,v-.325,z1,pitch,.077,.089,0x9ea39b,B)
      if(j>0&&shade%3!==0){
        const a=shade%4===0?2.456:1.78
        f.block('plain',u+s*pitch*.376,v-.311,z,pitch*.227,.074,a,0x343e44,B)
        f.block('plain',u+s*pitch*.376,v-.356,z+a,pitch*.251,.071,.079,0xa4a6a2,B)
      }
    }
  }
  for(let j=1;j<=levels;j++)f.block('plain',0,v-.165,.286+j*3.628,width+.234,.635,.246,0x454847,B)
}

// The entrance is expressed in deep red glazed units with paired jambs.
// Its own module is much smaller than a bay of the neighbouring curtain wall.
function entryScreen(f){
  const red=0x922e2e,shadow=0x522123,edge=0xb2433c
  f.block('plain',0,-.501,4.417,9.512,.606,17.559,shadow,B)
  for(let j=0;j<41;j++){
    const z=4.495+j*.419
    f.block('plain',0,-.887,z,9.579,.454,.132,red,B)
    f.block('plain',0,-1.112,z+.113,9.579,.066,.047,edge,B)
  }
  for(let j=-4;j<=4;j++){
    const u=j*1.183
    f.block('plain',u,-1.02,4.462,.096,.4,17.588,red,B)
    for(let i=0;i<20;i++)f.block('plain',u,-1.241,4.539+i*.838,.186,.189,.287,0x8b2f28,B)
  }
  f.block('plain',0,-.522,20.983,22.989,.354,1.549,shadow,B)
  for(let t=0;t<6;t++)f.block('plain',0,-.856,21.062+t*.235,23.123,.45,.106,red,B)
  for(let j=-13;j<=13;j++)f.block('plain',j*.85,-.978,21.026,.109,.385,1.529,red,B)
  f.block('plain',0,-1.174,22.429,23.629,2.285,.224,red,B)
  f.block('plain',0,-1.563,22.652,23.761,1.529,.64,edge,B)
  for(let j=-4;j<=4;j++){
    const u=j*2.852
    f.band('plain',[u,-.839,21.852],[u,-2.251,22.468],.119,red,B)
  }
  // Dark perforated brick surrounds the entrance and continues above it.
  for(let i=-30;i<=30;i++){
    const u=i*.241,side=Math.abs(i)>=24
    for(let j=0;j<(side?12:4);j++){
      const z=3.601-j*.231
      f.block('plain',u,-2.212,z,.116,.056,.119,0x302f2c,B)
    }
  }
}

function cultureCentre(shop){
  const x=1479.061,n=1290.275,angle=-.04,c=Math.cos(angle),s=Math.sin(angle)
  const f=frame(shop,x,n,angle),at=(u,v,a=0)=>frame(shop,x+u*c-v*s,n+u*s+v*c,angle+a)
  const graphite=0x474a4a,cinnabar=0xa9362b
  f.block('base',0,0,.099,53.775,99.346,23.701,graphite,W,1.937)
  for(const k of signs){
    // The side elevations have three projecting glass boxes separated
    // by recessed vertical grilles and protected by the brick parapet.
    const side=at(k*26.674,0,k*Math.PI/2)
    for(const u of [-31.853,0,31.853])longFuWindows(at(k*26.674,k*u,k*Math.PI/2),26.741,-.396,6,9)
    for(const u of [-47.312,-16.08,16.08,47.312]){
      side.block('base',u,-.147,.486,4.492,.77,22.915,0x575856,W,1.647)
      for(let t=0;t<46;t++)side.block('plain',u,-.577,4.536+t*.388,4.411,.243,.111,0x85847c,B)
    }
    side.block('plain',0,-.166,22.384,99.571,1.331,1.353,0x65655f,W)
    for(let t=0;t<4;t++)side.block('plain',0,-.916,22.434+t*.367,99.582,.209,.122,0x989388,W)
    side.block('plain',0,-.356,23.737,99.372,.843,.782,cinnabar,W)
    const front=at(0,k*49.611,k>0?Math.PI:0)
    longFuWindows(front,52.775,-.106,6,18)
    for(const q of signs){
      front.block('base',q*26.224,-.106,.339,1.026,.86,23.416,graphite,W,1.752)
      front.block('plain',q*12.71,-.513,4.781,.221,.378,17.301,graphite,W)
    }
    entryScreen(front)
    front.block('base',0,-1.037,.127,16.482,2.329,4.873,0x5d5b56,B,1.513)
    front.block('plain',0,-2.262,.313,11.091,.166,2.574,0x28333a,B)
    for(let j=-3;j<=3;j++)front.block('plain',j*1.793,-2.366,.312,.144,.132,2.655,0x8e8980,B)
    front.block('plain',0,-2.913,2.945,11.187,2.016,.178,0x4c4841,B)
    glyph(front,0,-2.232,4.362,5.234,.804,'隆福大厦',0xf3e5bd)
  }
  glyph(at(-27.932,-36.461,-Math.PI/2),0,-.021,20.866,9.634,1.936,'隆福大厦',0xeee5d2)
  f.block('slab',0,0,23.804,54.541,100.056,.049,0xd1cec3,R,1.339)
  for(const k of signs){
    f.block('plain',k*26.828,0,23.851,.37,99.974,1.026,0x74716a,W)
    f.block('plain',k*26.828,0,26.921,.403,99.974,1.137,cinnabar,W)
    for(const [v,d]of [[-36.7,26.511],[-13.7,7.212],[1.5,8.56],[17.9,8.811],[38.3,23.274]])
      f.block('plain',k*26.828,v,24.877,.37,d,2.044,cinnabar,W)
    f.block('base',k*26.509,0,23.853,.475,99.864,.87,0x81817b,W,1.37)
    f.block('grass',k*14.314,7.547,23.858,5.156,49.277,0,0x708542,R,1.741)
    f.block('plain',k*10.881,7.474,23.861,.974,49.572,.033,0xc4c4ba,R)
    f.block('plain',0,k*49.692,23.851,53.363,.68,1.029,cinnabar,W)
    for(const y of [-35.271,1.443,33.12]){
      const g=at(k*22.087,y,k*Math.PI/2)
      g.block('base',0,0,23.856,6.326,4.167,1.315,0x837a71,W,1.366)
      g.block('plain',0,0,25.171,6.586,4.38,.172,0x8f8d82,R)
    }
    // The east and west service wings have pale flat copings.
    f.block('plain',k*22.091,-28.843,23.858,9.578,19.486,3.045,cinnabar,W)
    f.block('plain',k*22.091,-28.843,26.903,9.753,19.684,.192,0xc2bcb0,R)
    f.block('plain',k*25.628,8.006,24.427,.573,41.439,.284,0x635953,B)
    for(const v of [-44.866,44.627]){
      const u=k*21.962
      roofHall(shop,x+u*c-v*s,n+u*s+v*c,10.143,10.245,angle,3,true)
    }
    f.block('plain',k*16.516,10.422,23.891,.411,17.041,2.871,cinnabar,W)
    for(const v of [-37.466,-15.543,19.863,36.173]){
      f.block('plain',k*21.394,v,23.891,9.554,.32,3.164,cinnabar,W)
      f.block('plain',k*21.394,v,27.055,9.732,.504,.14,0x575448,W)
    }
    f.block('plain',k*16.516,10.422,26.762,.522,17.151,.114,0x615955,W)
  }
  f.block('plain',1.064,3.582,23.889,12.736,10.628,.309,0x5e6870,R)
  f.block('plain',1.064,3.582,24.198,11.432,9.362,.071,0x86999e,R)
  for(const k of signs){
    f.block('plain',1.064+k*5.872,3.582,24.27,.271,9.654,.095,0xc4c5bd,R)
    f.block('plain',1.064,3.582+k*4.702,24.27,11.874,.224,.095,0xc4c5bd,R)
  }
  for(let t=-2;t<=2;t++)f.block('plain',1.064+t*1.921,3.582,24.293,.091,9.562,.068,0xc4c5bd,R)
  for(let t=-8;t<=8;t++)f.block('plain',1.062+t*1.056,30.114,23.86,.331,8.21,.032,0x8e8f8a,R)
  roofHall(shop,1477.61,1246.73,15.152,13.05,-.057,3)
  roofHall(shop,1479.58,1276.54,24.08,12.896,-.054,5)
  roofHall(shop,1480.92,1310.66,17.434,11.472,-.041,3)
  roofHall(shop,1481.81,1331.8,17.348,10.426,-.047,3)
}
export function buildEastLongFuHall(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  cultureCentre(shop)
  // The temporary street stalls sit below the southern parapet.
  const front=frame(shop,1462.89,1228.44,-.058)
  for(let j=0;j<6;j++){
    const u=(j-2.5)*5.734
    front.block('plain',u,-3.112,.121,5.373,.142,2.86,0x465154,B)
    front.block('plain',u,-3.314,2.983,5.582,.687,.587,j%2?0x803c2f:0x543f37,B)
    for(const t of signs)front.block('plain',u+t*2.487,-3.237,.151,.142,.27,2.817,0x956451,B)
  }
  const stall=frame(shop,1519.391,1237.2,-.01)
  stall.block('plain',0,-1.237,.621,2.366,.163,1.416,0x544639,B)
  stall.block('plain',0,-1.388,2.041,2.525,.373,.486,0x84725e,B)
  glyph(stall,0,-1.584,2.29,2.054,.343,'野人先生',0xf0deba)
}
