import * as site0 from './xidanSite0.js'
import * as site1 from './xidanSite1.js'
import * as site2 from './xidanSite2.js'
import * as site3 from './xidanSite3.js'
import * as site4 from './xidanSite4.js'
import * as site5 from './xidanSite5.js'
import * as site6 from './xidanSite6.js'
import * as site7 from './xidanSite7.js'
import * as site8 from './xidanSite8.js'
import * as site9 from './xidanSite9.js'
import * as site10 from './xidanSite10.js'
import {replaceXidanBespoke} from './xidanBespokeCourts.js'
import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {hip,hedge} from './westCoreRooms.js'
import {light,edgeFrame,vent} from './westChanganRow.js'
import {bankSurvey} from './westXinhuaFiveSurvey.js'

// Xidan west, 1_-5_1. Compare Beijing-3 both seasons to street views
// 09002200122212301133461741C, 09002200122301011150341601C,
// 09002200122212301149191181C and 09002200122212301149159921C.
const both=[-1,1],B='building',R='roof',Q=Math.PI/2
const pale=0xe1d9c5,white=0xd5d2c9,metal=0x7f8485,steel=0x444e53,glass=0x405461,blue=0x557b85

// Bank of China. The diagonal lattice spans the skylight, the corner
// glass and the deep recess above the entrance. Clip each diagonal to
// its panel to avoid rails extending through the stone end piers.
function lattice(g,w,h,step,depth,z,horizontal=false){
  const point=(x,y)=>horizontal?[x-w*.5,y-h*.5,z]:[x-w*.5,depth,z+y]
  for(const k of both)for(let i=0;i<w+h;i+=step){
    const x=Math.max(0,i-h),u=Math.min(i,w)
    if(u-x<.141)continue
    g.band('plain',point(x,k>0?i-x:h-i+x),point(u,k>0?i-u:h-i+u),horizontal?.292:.519,white,horizontal?R:B)
  }
}
function officeFace(shop,p,i){
  const [g,w]=edgeFrame(shop,p,i)
  g.block('plain',0,.176,.104,w,.517,43.996,0xd2c8b4,B)
  g.block('plain',0,-.37,.316,w-3.013,1.083,10.212,0x454a48,B)
  const m=Math.round(w/5.41),step=w/m
  for(let j=0;j<m;j++){
    const u=(j+.5-m*.5)*step
    for(let k=0;k<8;k++)light(g,u,16.893+k*2.879,step*.791,2.047,glass,metal,3)
    g.block('plain',u,-.143,40.236,step*.887,.515,2.531,0x3d4242,B)
    if(j%4===0)g.block('plain',u-step*.5,-.543,15.851,.798,1.252,27.539,pale,B)
  }
  g.block('plain',0,-1.181,9.871,w+.646,2.727,6.417,glass,B)
  lattice(g,w,6.167,7.467,-2.693,9.977)
  for(const z of [9.789,16.155,39.847,43.057])g.block('plain',0,-1.181,z,w+.934,3.093,.461,pale,B)
  for(const k of both){
    g.block('plain',k*(w/2-1.853),-.449,.126,3.722,1.817,44.019,0xe3dac7,B)
    g.block('plain',k*w*.337,-2.843,.146,1.761,3.172,9.657,0xc5bba8,B)
    g.block('plain',k*w*.337,-2.843,9.803,2.571,3.917,.372,0x919088,B)
  }
  for(let j=-3;j<=3;j++)g.block('plain',j*2.511,-.963,.187,.13,.226,8.973,pale,B)
}
function bank(shop,row){
  const p=row[8]
  // Rear bays and parapets are estimates, independent of the entrance lattice.
  shop.wall('plain',p,.113,44.237,0xd2c6af,B)
  shop.horizontal('plain',p,44.35,0xb6ada2,R)
  for(const [side,bays] of [[0,6],[1,5],[5,10],[15,12]]){
    const [g,w]=edgeFrame(shop,p,side)
    for(let j=0;j<bays;j++){
      const u=w*((j+.5)/bays-.5)
      g.block('plain',u,-.13,6.72,w/bays-.91,.22,33.88,glass,B)
      for(let k=0;k<9;k++)g.block('plain',u,-.29,9.6+3.63*k,w/bays-.74,.18,.55,pale,B)
    }
  }
  for(const i of [10,12])officeFace(shop,p,i)
  const [g,w]=edgeFrame(shop,p,11)
  g.block('plain',0,-.124,.139,w,.594,44.134,glass,B)
  for(const k of both)g.block('plain',k*w*.5,-.621,.137,1.117,1.531,44.313,stone,B)
  for(let i=0;i<10;i++)g.block('plain',0,-.452,4.216*i+1.437,w,.291,.197,metal,B)
  lattice(g,w,42.219,10.443,-.846,.629)
  const f=frame(shop,-2109.617,-534.451,-.0431)
  f.block('plain',0,0,44.35,68.132,68.474,.515,0xbeb9ad,R)
  f.block('plain',0,0,44.865,65.644,65.749,.226,0x4c656c,R)
  lattice(f,65.58,65.634,13.136,0,45.281,true)
  for(const k of both){
    f.band('plain',[-32.884,k*32.884,45.462],[32.884,-k*32.884,45.462],.557,white,R)
    f.block('plain',k*33.131,0,44.865,.828,66.618,.853,pale,R)
    f.block('plain',0,k*33.158,44.865,65.581,.779,.891,pale,R)
  }
  for(let i=-2;i<=2;i++)f.block('plain',i*12.061,-55.375,.113,9.231,10.673,.176,0x668157,'green')
}
const stone=0xbfb7ab
function palace(shop,row){
  const p=row[8]
  shop.wall('plain',p,.113,15.314,0xdad6ca,B)
  shop.horizontal('plain',p,15.427,0xc2bdb1,R)
  for(const [side,bays] of [[0,8],[5,9],[13,15],[16,9],[17,9],[19,9]]){
    const [g,w]=edgeFrame(shop,p,side)
    g.block('plain',0,-.26,14.07,w,.72,.55,stone,B)
    for(let j=0;j<bays;j++)for(const z of [1.77,6.21,10.37])
      light(g,w*((j+.5)/bays-.5),z,2.24,2.84,glass,white,3)
  }
  const f=frame(shop,-2444.612,-515.427,-.04512)
  const tower=frame(f,0,-.881,0)
  tower.block('plain',0,0,14.932,29.473,22.139,38.362,white,B)
  tower.block('plain',0,0,53.294,25.534,20.815,6.489,pale,B)
  tower.block('plain',0,0,59.783,22.145,18.712,3.836,0xbbb6a7,B)
  for(const k of both){
    const g=frame(tower,0,k*11.111,k<0?0:Math.PI)
    for(let j=0;j<8;j++){
      const z=17.684+j*4.357
      for(let i=-3;i<=3;i++)light(g,i*3.246,z,2.481,2.339,blue,metal,2)
      g.block('plain',0,-.293,z+2.443,23.522,1.006,.422,pale,B)
      if(j%2===0)g.block('plain',0,-.516,z-.312,23.857,1.016,.234,stone,B)
    }
    const side=frame(tower,k*14.757,0,k*Q)
    for(let j=-1;j<=1;j++)for(let i=0;i<8;i++)light(side,j*3.616,17.519+i*4.323,2.297,2.691,glass,metal,2)
    for(const s of both)g.block('plain',s*13.181,-.235,15.419,2.411,.836,37.943,pale,B)
    for(let j=-2;j<=2;j++)light(frame(g,0,.613,0),j*3.317,55.763,1.997,2.532,glass,stone,3)
  }
  for(let j=0;j<5;j++)tower.block('plain',0,0,58.867+j*.323,26.137+j*.346,21.442+j*.361,.259,j%2===0?0x567678:pale,B)
  hip(tower,27.34,22.519,66.758,3.244,0x347376)
  tower.drum('plain',0,0,66.483,.105,.077,4.166,metal,R,10)
  // The entrance is separate from the forward arms of the podium.
  const porch=frame(f,-.381,-15.778,0)
  porch.block('plain',0,0,.114,45.739,1.153,14.931,0xbbb6a6,B)
  for(let j=-5;j<=5;j++)light(frame(porch,0,-.618,0),j*3.581,1.663,2.867,9.672,glass,stone,3)
  porch.block('plain',0,-2.314,11.579,44.238,5.493,2.759,0x935b43,B)
  glyph(porch,0,-5.237,12.974,15.449,1.893,'民族文化宫',0xe4c57d)
  for(let j=-3;j<=3;j++)porch.drum('plain',j*6.668,-4.461,.438,.419,.431,11.241,pale,B,10)
  for(let j=0;j<6;j++)porch.block('plain',0,-4.927-j*.459,.127,45.781,2.876,.691-.107*j,stone,B)
  hip(frame(porch,0,-.42,0),51.381,12.044,17.181,2.956,0x357471)
  for(const k of both){
    const g=frame(f,k*41.113,-.587,0)
    hip(g,35.148,18.651,17.693,2.723,0x357471)
    const side=frame(f,k*70.23,-44.231,0)
    side.block('plain',0,0,.127,26.313,.914,15.297,white,B)
    for(let j=-2;j<=2;j++)for(const z of [1.917,8.333])light(frame(side,0,-.487,0),j*4.398,z,2.966,4.419,glass,stone,3)
    hedge(f,k*34.761,-46.972,21.725,5.319)
  }
  const yard=frame(f,.562,-46.882,0)
  yard.block('plain',0,0,.118,89.932,44.711,.097,0xb4aea2,'ground')
  yard.drum('plain',0,0,.215,10.516,10.512,.082,0x98978f,'ground',32)
}
function junTai(shop,row){
  const p=row[8],h=37.753
  shop.wall('plain',p,.113,h-.113,0xc9c1b7,B)
  shop.horizontal('plain',p,h,0xb4ada7,R)
  for(const side of [1,2,12,16]){
    const [g,w]=edgeFrame(shop,p,side)
    for(const z of [5.62,16.44,31.68])g.block('plain',0,-.16,z,w,.33,.42,metal,B)
    for(const k of [-1,1])g.block('plain',k*w*.34,-.15,6.3,2.17,.24,24.97,glass,B)
  }
  for(const i of [13,18]){
    const [g,w]=edgeFrame(shop,p,i)
    g.block('plain',0,-.514,.118,w,1.337,8.87,glass,B)
    for(let j=-6;j<=6;j++)g.block('plain',j*w/13,-1.356,.326,.486,.573,8.729,metal,B)
    g.block('plain',0,-.558,8.97,w+.139,1.997,11.58,i===18?0x903936:0xc4c2c0,B)
    if(i===18){
      g.block('plain',0,-1.577,5.482,w,.496,2.097,0x873438,B)
      glyph(g,0,-1.881,6.438,11.55,1.434,'君太百货',0xe0c6a3)
    }
    for(let j=0;j<5;j++){
      const z=20.55+j*3.389
      g.block('plain',0,-.649,z,w,1.543,2.012,i===18?0x58758a:metal,B)
      g.block('plain',0,-.748,z+2.012,w+.227,1.888,1.377,white,B)
      for(let l=-11;l<=11;l++)g.block('plain',l*w/23,-1.416,z,.132,.194,2.035,stone,B)
    }
    for(const k of both){
      g.drum('plain',k*(w*.5-.611),-.213,7.34,2.144,2.144,30.973,0xc1bbb4,B,16)
      for(let j=0;j<9;j++)g.drum('plain',k*(w*.5-.611),-.213,9.672+j*3.194,2.172,2.172,1.074,metal,B,16)
    }
  }
  vent(shop,-2079.476,-371.269,h,24.83)
}
function guesthouse(shop,row){
  const p=row[8],h=41.817
  shop.wall('plain',p,.113,h-.113,0xc4ac98,B)
  shop.horizontal('plain',p,h,0xb5ae9e,R)
  for(const [side,bays] of [[0,10],[1,4],[3,10],[5,15]]){
    const [g,w]=edgeFrame(shop,p,side)
    for(let j=0;j<bays;j++)for(let level=0;level<10;level++)
      light(g,w*((j+.5)/bays-.5),6.1+3.39*level,2.01,1.84,glass,stone,2)
  }
  const [g,w]=edgeFrame(shop,p,4)
  for(let i=-3;i<=3;i++){
    const a=i*w/7
    g.block('plain',a,-.334,8.723,3.514,.962,31.723,0xa58477,B)
    for(let j=0;j<10;j++)light(frame(g,0,-.817,0),a,9.761+3.029*j,3.033,1.927,glass,stone,3)
    g.block('plain',a-w/14,-.893,8.947,.768,1.335,31.556,pale,B)
  }
  g.drum('plain',0,-1.011,.127,8.235,8.237,8.452,glass,B,32)
  g.drum('plain',0,-1.011,8.579,8.524,8.526,.483,stone,B,32)
  for(let j=-6;j<=6;j++){
    const a=j*Math.PI/12
    g.drum('plain',8.245*Math.sin(a),-1.013-8.247*Math.cos(a),.164,.114,.113,8.412,stone,B,8)
  }
}
const individual=new Map()
for(const group of [site0,site1,site2,site3,site4,site5,site6,site7,site8,site9,site10]){
  for(const id of group.ids){
    if(individual.has(id))throw Error('Duplicate Xidan building '+id)
    individual.set(id,group.replace)
  }
}
export function avenueWest(shop){
  const custom={184:palace,34:bank,32:junTai,215:guesthouse}
  for(const row of bankSurvey){
    const [id,x,n,w,d,t,h]=row
    if(replaceXidanBespoke(shop,row))continue
    if(custom[id]){custom[id](shop,row);continue}
    if(id===39){shop.horizontal('plain',row[8],.085,0x86817b,'ground');continue}
    if(id===187){
      shop.wall('plain',row[8],.113,37.471,0xcec7b8,B)
      shop.horizontal('plain',row[8],37.584,0xa7a69e,R)
      for(const side of [0,1,4,6,8,11,12]){
        const [g,len]=edgeFrame(shop,row[8],side)
        for(const z of [4.83,13.7,22.57,31.44]){
          g.block('plain',0,-.14,z,len-1.7,.18,2.34,glass,B)
          g.block('plain',0,-.21,z-.32,len-1.1,.43,.29,pale,B)
        }
      }
      const f=frame(shop,x-2.962,n-9.432,t)
      f.block('plain',0,.631,.178,53.667,1.568,36.914,0xd4cdbc,B)
      for(let j=-6;j<=6;j++)for(let i=0;i<7;i++)light(f,j*3.873,9.113+i*3.631,2.316,1.638,glass,stone,3)
      f.block('plain',0,-.136,34.855,56.111,1.554,.509,pale,B)
      for(let k=-2;k<=2;k++)f.drum('plain',k*9.371,-3.139,.163,.611,.623,7.858,pale,B,10)
      f.block('plain',0,-1.141,8.021,48.867,5.718,.748,pale,B)
      continue
    }
    if(!individual.get(id)?.(shop,row))throw Error('Missing Xidan building '+id)
  }
}
