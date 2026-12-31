import {frame} from './palaceCining.js'
import {hip} from './westCoreRooms.js'

// 小西天极乐世界殿. Beijing-3 orthos 2025-06 and 2025-12,
// gardens7/-2_-2 1049, 1052–1055 and 1059. The gates are offset
// from the hall. The surviving tree cover hides the bases. No interior.
// https://zh.wikipedia.org/wiki/北海公园
const B='building',R='roof',Q=Math.PI/2,both=[-1,1]
const red=0x8c392e,paint=0x2e6056,wood=0x794237,blue=0x30576b
const tile=0xbc8433,green=0x47705c,grey=0x676562,stone=0xc3bca8

// Four roof slopes meet at a common metal terminal on the upper roof.
// Camber along the eaves is separate from the rise of the ridge.
function tent(f,width,base,rise,top,col,lift){
  const e=width*.5,cap=top*.5
  for(let k=0;k<4;k++){
    const g=frame(f,0,0,k*Q)
    const pt=(i,r)=>{
      const t=r/5,u=i/6,w=e+(cap-e)*t
      return [u*w,-w,base+rise*(.449*t+.551*t*t)+lift*u**4*(1-t)**2]
    }
    for(let i=-6;i<6;i++){
      for(let j=0;j<5;j++){
        const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1)
        g.quad('liuli',[a,b,c,d],j===0?green:col,R,width/22,rise/9)
      }
      g.band('plain',pt(i,0),pt(i+1,0),width*.0076+.081,green,R)
    }
    for(let j=0;j<5;j++)g.band('plain',pt(6,j),pt(6,j+1),width*.008+.073,0xc59c50,R)
  }
}
function posts(f,w,base,h,bays,closed){
  const pitch=w/bays
  for(let j=0;j<=bays;j++){
    const x=(j-bays*.5)*pitch
    if(j<bays){
      f.drum('plain',x,0,base,.238,.214,h-.5,red,B,12)
      f.drum('plain',x,0,base,.365,.383,.414,stone,B,12)
      for(const [dy,b,c]of [[1.069,.568,green],[.856,.862,blue],[.63,1.144,green]])
        f.block('plain',x,0,base+h-dy,b,.754,.242,c,B)
    }
    if(j===bays)continue
    const a=x+pitch*.5
    f.block('plain',a,0,base+h-.521,pitch,.656,.517,paint,B)
    f.block('plain',a,-.373,base+h-.379,pitch*.756,.093,.215,blue,B)
    if(!closed)continue
    f.block('plain',a,1.016,base,pitch,.339,h-.311,red,B)
    for(let i=-2;i<=2;i++){
      const u=a+i*pitch*.174
      f.block('plain',u,.799,base+h*.26,pitch*.149,.152,h*.579,0x435556,B)
      for(const y of [.359,.498,.647,.778])f.block('plain',u,.679,base+h*y,pitch*.153,.097,.064,wood,B)
      f.block('plain',u,.671,base+h*.26,.071,.08,h*.575,red,B)
    }
  }
}
function hall(shop){
  const f=frame(shop,-977.224,1858.442,.03811)
  f.block('plain',0,0,.132,39.264,39.136,.927,stone,B)
  f.block('plain',0,0,1.059,37.972,37.886,.325,0xd3c7b6,B)
  f.block('plain',0,0,1.384,26.853,26.862,12.818,red,B)
  f.block('plain',0,0,12.822,29.149,29.149,4.142,paint,B)
  for(let k=0;k<4;k++){
    const q=frame(f,0,0,k*Q)
    posts(frame(q,0,-15.527,0),31.054,1.384,9.128,5,true)
    posts(frame(q,0,-14.834,0),29.668,13.934,2.827,5,false)
    for(let j=0;j<7;j++)q.block('plain',0,-19.588-j*.341,.118,9.621,.553,1.262-.175*j,stone,B)
    for(const s of both){
      q.block('plain',s*11.733,-18.829,1.412,11.752,.334,.209,stone,B)
      q.block('plain',s*11.733,-18.829,2.372,11.752,.227,.149,stone,B)
      for(let j=0;j<=7;j++)q.block('plain',s*(5.918+j*1.676),-18.829,1.459,.171,.228,1.207,stone,B)
    }
  }
  tent(f,38.563,10.433,3.61,28.926,tile,.858)
  tent(f,35.786,16.573,8.478,.459,tile,1.078)
  f.drum('plain',0,0,25.051,.986,.471,.672,0xa7813d,R,16)
  f.drum('plain',0,0,25.723,.561,.06,1.046,0xcb9f42,R,16)
}
function kiosk(shop,x,n,w,t){
  const f=frame(shop,x,n,t)
  f.block('plain',0,0,.117,w-.163,w-.152,.719,stone,B)
  for(let k=0;k<4;k++)posts(frame(frame(f,0,0,k*Q),0,-w*.357,0),w*.714,.836,3.435,3,false)
  f.block('plain',0,0,4.176,w*.788,w*.788,.172,paint,R)
  tent(f,w,4.195,3.616,.242,grey,.414)
  f.drum('plain',0,0,7.811,.451,.048,.798,0x907f50,R,8)
}
function gate(shop,x,n,w,d,t){
  const f=frame(shop,x,n,t)
  f.block('plain',0,0,.113,w-.661,d-.339,.336,stone,B)
  for(const k of both){
    f.block('plain',k*w*.317,0,.449,w*.291,d*.652,3.826,red,B)
    for(let i=-1;i<=1;i++){
      f.drum('plain',k*1.927,i*d*.335,.427,.177,.201,3.623,red,B,10)
      f.drum('plain',k*1.927,i*d*.335,.328,.273,.262,.347,stone,B,10)
    }
    f.block('plain',0,k*d*.344,3.921,w-.657,.557,.387,paint,B)
  }
  hip(f,w,d,6.117,1.855,green)
}
function portico(shop,x,n,length,t){
  const f=frame(shop,x,n,t)
  f.block('plain',0,0,.134,length,3.873,.521,stone,B)
  for(const k of both){
    const g=frame(f,0,k*1.462,0)
    for(let j=0;j<=5;j++)g.drum('plain',length*(j/5-.5),0,.655,.124,.116,3.154,red,B,8)
    g.block('plain',0,0,3.618,length,.318,.381,paint,B)
  }
  hip(f,length,4.441,5.138,1.194,green)
}

export function smallWesternParadise(shop){
  hall(shop)
  kiosk(shop,-1006.822,1883.267,11.625,-.0415)
  kiosk(shop,-1005.803,1827.443,11.487,.0367)
  kiosk(shop,-951.267,1885.483,11.492,.031)
  kiosk(shop,-949.661,1829.326,11.462,.031)
  gate(shop,-977.533,1825.753,12.145,4.005,-.00025)
  gate(shop,-979.956,1889.108,12.302,6.102,Math.PI-.02516)
  gate(shop,-1007.513,1855.417,12.144,5.452,-Q+.031)
  gate(shop,-947.953,1858.476,12.184,5.487,Q+.031)
  portico(shop,-999.393,1846.075,14.841,1.59887)
  portico(shop,-1000.091,1868.346,14.481,1.59887)
  portico(shop,-955.389,1847.524,14.804,1.599)
  portico(shop,-955.973,1869.728,14.291,1.599)
  for(const [x,n,w,t] of [[-992.493,1826.733,17.389,-.016],[-962.37,1827.013,16.836,.023],
    [-993.16,1886.177,15.027,.018],[-964.33,1887.268,16.184,.032],[-1007.106,1841.822,15.027,1.586],
    [-1007.184,1869.854,15.586,1.595],[-949.012,1844.938,14.911,1.592],[-949.718,1872.518,14.487,1.591]]){
    const f=frame(shop,x,n,t)
    f.block('plain',0,0,.116,w,.465,2.296,red,'wall')
    f.block('plain',0,0,2.412,w+.328,.728,.317,grey,'wall')
  }
}
