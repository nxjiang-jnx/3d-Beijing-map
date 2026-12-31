import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

// Beijing-3 imagery, June and December 2025. Match the paired foul lanes,
// blue running oval west of the north shore campus and the three parallel
// courts north of Shijin. Rim, net and goal dimensions are estimated.
const G='ground',B='building',white=0xe1e2ce,pi=Math.PI
function stripe(f,x,n,a,b,z=.179,width=.101){
  const g=frame(f,(x+a)/2,(n+b)/2,Math.atan2(b-n,a-x))
  g.block('plain',0,0,z,Math.hypot(b-n,a-x)+.023,width,0,white,G)
}
function arc(f,x,n,r,start,end,z=.18,steps=18){
  const p=i=>[x+r*Math.cos(start+(end-start)*i/steps),n+r*Math.sin(start+(end-start)*i/steps)]
  for(let i=0;i<steps;i++)stripe(f,...p(i),...p(i+1),z)
}
function backboard(f){
  const steel=0x485b62
  f.block('plain',0,0,.154,1.325,1.197,.429,steel,B)
  f.block('plain',0,0,.583,.218,.218,3.132,steel,B)
  f.block('plain',0,-.872,3.558,.224,1.952,.189,steel,B)
  f.block('plain',0,-1.896,2.926,1.82,.101,1.08,0xe0e4d9,B)
  f.block('plain',0,-1.953,3.068,.723,.047,.593,0xb35435,B)
  f.block('plain',0,-1.983,3.124,.601,.043,.469,0xdfe3db,B)
  f.block('plain',0,-2.095,3.016,.152,.229,.064,0xc45735,B)
  const p=(j,r,z)=>[r*Math.sin(j*pi/8),-2.401+r*Math.cos(j*pi/8),z]
  for(let j=0;j<16;j++){
    f.band('plain',p(j,.225,3.013),p(j+1,.225,3.013),.046,0xc15333,B)
    if(j%2===0)f.band('plain',p(j,.225,3.024),p(j+1,.128,2.681),.023,white,B)
  }
}
function court(f,paint){
  f.block('plain',0,0,.142,14.998,28.527,.01,paint,G)
  stripe(f,-7.394,0,7.394,0)
  arc(f,0,0,1.871,0,pi*2)
  for(const k of signs){
    stripe(f,k*7.399,-13.986,k*7.399,13.986)
    stripe(f,-7.409,k*13.985,7.409,k*13.985)
    f.block('plain',0,k*11.064,.157,4.846,5.746,0,0xb97763,G)
    stripe(f,-2.422,k*8.174,2.422,k*8.174)
    for(const u of signs){
      stripe(f,u*2.422,k*8.174,u*2.422,k*13.989)
      stripe(f,u*6.414,k*12.452,u*6.414,k*13.989)
    }
    const a=k>0?pi:0
    arc(f,0,k*8.174,1.822,a,a+pi)
    arc(f,0,k*12.452,6.414,a,a+pi)
    backboard(frame(f,0,k*14.853,a===pi?0:pi))
  }
}
export function shijinYard(shop){
  const f=frame(shop,1323.81,1691.874,-.006)
  f.block('plain',3.76,0,.084,40.201,49.985,.04,0xb97d66,G)
  f.block('plain',-20.102,-7.105,.084,7.516,35.756,.04,0xb97d66,G)
  f.block('plain',0,0,.124,33.272,47.412,.008,0x6b958b,G)
  for(const j of [-1,0,1])court(frame(f,0,j*15.889,pi/2),0x6c948b)
  const g=frame(shop,1276.398,1676.098,.008)
  g.block('plain',0,0,.093,35.487,21.552,.041,0x789e96,G)
  court(frame(g,0,0,pi/2),0x769e95)
  for(const k of signs){
    stripe(f,k*20.913,-24.768,k*20.913,k>0?24.768:10.462,.142)
    stripe(f,k*18.687,-24.768,k*18.687,k>0?24.768:10.462,.142)
  }
}
export function shoreYard(shop){
  const f=frame(shop,-931.307,2089.446,.006)
  f.block('plain',0,0,.082,90.087,39.106,.042,0x516a8f,G)
  f.block('plain',0,0,.124,49.791,31.608,.009,0x729e97,G)
  for(const k of signs)f.drum('plain',k*24.885,0,.134,15.808,15.808,.006,0x729e97,G,48)
  for(let j=0;j<4;j++){
    const r=16.061+j*1.058
    for(const k of signs)stripe(f,-24.885,k*r,24.885,k*r,.154)
    arc(f,24.885,0,r,-pi/2,pi/2,.154,30)
    arc(f,-24.885,0,r,pi/2,pi*1.5,.154,30)
  }
  for(let j=-1.5;j<2;j++)court(frame(f,j*15.614,0,0),0x729e97)
  const g=frame(shop,-820.72,2092.24,-.009)
  g.block('plain',0,0,.083,53.635,32.748,.044,0x69988f,G)
  for(const j of [-1,0,1])court(frame(g,j*15.973,0,0),0x6c9c92)
}
