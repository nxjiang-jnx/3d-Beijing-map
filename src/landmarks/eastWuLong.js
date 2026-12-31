import {northCourt} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {gardenHall,templeRoof,veranda} from './eastNorthTemple.js'
import {signs} from './palaceSurface.js'

// 五龙亭与临湖廊. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://k.sina.com.cn/article_7032852263_p1a330cf2700100jirj.html
// https://www.xcar.com.cn/bbs/viewthread.php?tid=34014097
// https://www.nipic.com/show/7165559.html
// https://www.meipian.cn/59f9beh6
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',R='roof'
const rows=[
  [113,-857.47,1828.47,10.53,11.01,-0.013,0],
  [114,-838.98,1835.23,9.94,11.73,0.001,0],
  [115,-807.871,1847.48,12.415,4.189,-0.002,3.119,1.034,3,[1]],
  [144,-952.641,1865.398,8.681,5.693,4.417,3.304,1.353,2,[1]],
  [147,-943.416,1857.614,13.722,3.106,4.73,3.304,0.804,4,[2]],
  [149,-916.84,1833.47,10.55,10.36,-0.023,0],
  [150,-897.38,1827.8,10.95,11.11,0,0],
  [151,-877.24,1818.58,12.9,13.87,-0.012,0]
]
const secondary=[

]
const walls=[

]
const pads=[

]
const beds=[

]
const halls=[
  [143,-948.466,1829.8,9.915,8.689,-0.002,4.826,2.441,3,"grey","open",""],
  [146,-949.928,1886.61,10.228,10.013,0.025,5.063,2.769,3,"grey","open",""],
  [148,-884.548,1883.695,13.473,10.089,0.002,5.077,2.788,3,"grey","open",""]
]
export const eastWuLongTrees=[
  [-884,1844,8.67,3.62],
  [-853,1852,8.72,3.66],
  [-863,1859,9.82,3.86],
  [-845,1866,8.65,3.15],
  [-854,1881,9.02,3.81],
  [-907,1862,10.3,3.73],
  [-924,1862,8.61,3.05],
  [-934,1875,7.72,2.98],
  [-898,1888,9.26,3.41]
]
// Longze alone has a circular upper roof. The two adjoining pavilions
// have square double eaves, while both ends have a single square cap.
function roundCanopy(g,z){
  const count=96,at=(i,t,h=0)=>{
    const a=i*2*Math.PI/count,r=4.811*(1-t)+.247*t
    return [r*Math.cos(a),r*Math.sin(a),z+2.951*(.386*t+.614*t*t)+h]
  }
  const row=t=>Array.from({length:count+1},(_,i)=>[at(i,t,i%2?.046:0),i/8,t*3])
  g.grid('glaze',[.104,.271,.442,.625,.771,.875,.951,1].map(row),0x398e77,R)
  g.grid('glaze',[0,.104].map(row),0xffe7b4,R)
  for(let i=0;i<count;i++){
    g.band('plain',at(i,0),at(i+1,0),.144,0xd19d44,R)
    g.quad('rafter',[at(i,0,-.148),at(i+1,0,-.148),at(i+1,.274,.043),at(i,.274,.043)],0xb07d5f,R)
    if(i%4===0){
      const [x,n]=at(i,.228)
      g.drum('plain',x,n,z-.743,.121,.114,.693,0x265958,B,8)
    }
  }
  g.drum('eastFrieze',0,0,z-.93,3.774,3.571,.759,0xfff9ee,B,48)
  g.drum('plain',0,0,z-.211,3.731,4.456,.193,0x763927,B,48)
  for(const [dz,r,t,h] of [[2.781,.517,.397,.372],[3.153,.381,.59,.621],[3.774,.588,.498,.163]])
    g.drum('plain',0,0,z+dz,r,t,h,0xd1a351,R,16)
}

function railing(f,span,n){
  const bays=Math.max(2,Math.round(span/1.188)),pitch=span/bays
  for(let t=0;t<=bays;t++){
    const u=(t-bays*.5)*pitch
    f.block('base',u,n,.812,.182,.19,.998,0xded8c9,B,1.249)
    f.drum('base',u,n,1.81,.126,.087,.155,0xe0d9ca,B,8)
    if(t===bays)continue
    f.block('base',u+pitch/2,n,.851,pitch-.141,.145,.397,0xcfc9be,B,1.033)
    f.block('plain',u+pitch/2,n,1.412,pitch-.132,.179,.156,0xe4ded2,B)
  }
}

function waterPavilions(shop){
  const pts=[[-916.837,1833.474,10.217],[-897.379,1827.802,10.68],[-877.239,1818.58,13.574],
    [-857.466,1828.471,10.332],[-838.976,1835.221,10.307]]
  for(let j=0;j<pts.length;j++){
    const [x,n,w]=pts[j],center=j===2,g=frame(shop,x,n,0),e=center?5.669:5.036
    g.block('base',0,0,.018,w+.264,w+.375,.794,0xc4bbae,B,1.306)
    veranda(g,w-2.717,w-2.717,.812,e,3,'red',true)
    if(center||j%2){
      const t=w*.537
      templeRoof(g,w,w,e,1.457,'green',t,t)
      g.block('plain',0,0,e+.673,t-.084,t-.084,1.018,0x833729,B)
      if(center)roundCanopy(g,e+2.342)
      else{
        g.block('plain',0,0,e+1.462,t+.143,t+.143,.415,0x275457,B)
        templeRoof(g,w*.762,w*.762,e+1.84,2.306,'green',.176,0,true)
      }
    }else templeRoof(g,w,w,e,3.173,'green',.184,0,true)
    for(const k of signs){
      if(center&&k>0){
        for(const t of signs)railing(frame(g,t*(w/4+.767),0,0),w/2-1.914,w/2-.161)
      }else railing(g,w-.314,k*(w/2-.161))
      // The inner benches stop either side of the bay facing the bridge.
      for(const u of signs){
        g.block('plain',u*w*.291,k*(w/2-1.544),.812,w*.232,.454,.469,0x65291d,B)
      }
    }
  }
}
export function buildEastWuLong(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const [, ...hall] of halls)gardenHall(shop,...hall)
  waterPavilions(shop)
}
