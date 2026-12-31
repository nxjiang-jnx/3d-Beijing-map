import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {hedge} from './jingshanGardenBeds.js'

// North side of Jingshan Houjie. Beijing-3, June and December 2025.
// Baidu road views, 2022-12-28, 09002200122212280955296611C,
// 09002200122212280955270671C, 09002200122212280955249991C,
// 09002200122212280955235931C. West return: April 2021.
// Panoramas guide the silhouette, returns and rhythm only. Glazing, shades,
// roof fittings and the unobserved courtyard elevation are interpretations.
const B='building',R='roof',W='wall',G='ground'
const white=0xe4e3d8,limestone=0xdad5ca,silver=0xb7b9b3,iron=0x4c504d
const red=0xa34336,green=0x496849,dark=0x494943,half=Math.PI/2

// A narrow reveal behind the outer sash, separate sill and vertical lights.
// Each closed balcony also has real glazed returns, to keep a side view open.
function casement(g,x,n,z,w,h,count,key){
  const a=w/2,step=(w-.091)/count
  const col=key%6===1?0xc1c3b9:white
  const q=(u,v)=>[x+u,n-.036,z+v]
  g.block('plain',x,n+.009,z,w+.082,.068,h+.039,0x505045,B)
  g.quad('houGlass',[q(-a,0),q(a,0),q(a,h),q(-a,h)],0xffffff,B,
    .247,.247,.001+(key%4)*.25,.001+((key>>2)%4)*.25)
  for(let j=0;j<=count;j++){
    const u=x+(j-count/2)*step
    g.block('plain',u,n-.064,z,j===0||j===count?.078:.047,.096,h,col,B)
  }
  for(const dz of [0,h-.067])g.block('plain',x,n-.064,z+dz,w,.094,.066,col,B)
  if(h>1.54&&key%5!==2)g.block('plain',x,n-.078,z+h*.747,w,.079,.052,col,B)
  g.block('slab',x,n-.077,z-.059,w+.206,.294,.078,0xc4beb1,B,1.1)
}

function condenser(g,x,n,z,key){
  const col=key%3?0xc4c1b3:0xd8d4cc
  g.block('plain',x,n-.213,z,.851,.36,.559,col,B)
  g.band('houFan',[x-.376,n-.399,z+.039],[x+.376,n-.399,z+.039],.485,0xffffff,B)
  for(const k of signs)g.block('plain',x+k*.312,n-.193,z-.046,.053,.448,.047,iron,B)
}

function balcony(g,x,n,z,w,h,key){
  g.block('slab',x,n-.527,z-.129,w+.12,1.205,.146,0xafa999,B,1.37)
  g.block('lime',x,n-.552,z,w,1.112,.841,0xd1cbbc,W)
  g.block('plain',x,n-.529,z+h-.349,w,1.072,.36,0xb8b4a9,W)
  g.block('plain',x,n-.718,z+.84,w-.19,.614,h-1.16,0x444b46,B)
  casement(g,x,n-1.102,z+.856,w-.107,h-1.208,6,key)
  for(const k of signs){
    const side=frame(g,x+k*w/2,n-.536,k*half)
    casement(side,0,0,z+.856,.942,h-1.208,1,key+3)
    g.block('plain',x+k*(w-.09)/2,n-1.064,z+.821,.117,.119,h-1.111,white,B)
  }
  g.block('plain',x,n-1.124,z+.094,w+.082,.117,.081,white,B)
}

function parapet(g,x,n,w,z){
  g.block('plain',x,n,z-.246,w,.337,.218,0xa19a89,R)
  g.block('slab',x,n-.071,z-.049,w+.13,.566,.193,white,R,1.35)
  g.block('plain',x,n,z+.137,w,.244,.112,0xcac4b7,R)
  const bays=Math.round(w/2.924),pitch=w/bays
  for(let i=0;i<bays;i++){
    const u=x+(i+.5-bays*.5)*pitch
    for(let j=-2;j<=2;j++){
      const a=u+j*pitch*.171
      g.block('plain',a,n,z+.236,.231,.233,.452,limestone,R)
      g.block('plain',a,n,z+.229,.303,.277,.103,white,R)
    }
    g.block('plain',u-pitch/2,n,z+.213,.299,.288,.522,limestone,R)
  }
  g.block('plain',x,n,z+.682,w+.049,.298,.103,white,R)
  g.block('plain',x,n,z+.78,w+.105,.344,.061,iron,R)
}

function longHouse(shop){
  const g=frame(shop,-105.867,1661.034,-.023)
  const w=78.444,b=5.192,h=3.204,H=.728+4*h
  g.block('base',0,0,.114,w+.165,b*2+.196,.72,0x9b988d,B,1.642)
  g.block('lime',0,0,.828,w,b*2,H-.822,0xcac7bc,W)
  // The paired enclosed balconies are separated by two masonry piers.
  // Single lights at the east end remain visible above the gate.
  const piers=[-38.91,-32.35,-27.18,-20.16,-14.91,-7.83,-2.58,4.15,9.48,16.24,21.54,28.46,33.74,38.91]
  for(let i=0;i<piers.length-1;i++){
    const u=(piers[i]+piers[i+1])/2,d=piers[i+1]-piers[i]
    const glazed=i%2===1
    if(!glazed)for(const k of signs)g.block('lime',u+k*(d-.4)/2,-b-.039,.819,.321,.168,H-.889,0xd7d2c5,W)
    for(let j=0;j<4;j++){
      const z=.728+j*h,key=i*21+j*11+9
      if(glazed){
        balcony(g,u,-b,z,d-.293,h,key)
        if(j===3)g.block('slab',u,-b-.531,z+h-.13,d-.06,1.29,.193,0xdcd9d1,R,1.05)
        continue
      }
      for(const k of signs){
        const x=u+k*d*.222
        const width=(i===12&&k>0)||i===0&&k<0?1.298:1.679
        casement(g,x,-b-.004,z+.879,width,1.703,2,key+(k>0?3:0))
        if(j&&((key+k*7)%4!==0))condenser(g,x-.205*k,-b,z+.128,key)
      }
    }
    if(!glazed){
      g.drum('plain',u,-b-.087,.36,.046,.045,H-.487,silver,B,7)
      g.block('plain',u,-b-.111,.167,.162,.133,.476,iron,B)
    }
  }
  // Narrow gable openings and the stair towers are independent of the
  // street-facing balcony grid. Their plan steps follow the roof shadows.
  for(const k of signs){
    const f=frame(g,k*w/2,0,k*half)
    for(let j=0;j<4;j++)for(const u of [-2.49,1.966]){
      casement(f,u,0,1.507+h*j,1.151,1.649,2,11+j*3)
      if(j===2||j===3)condenser(f,u+.127,0,.844+j*h,j)
    }
    parapet(f,0,0,b*2,H)
  }
  const f=frame(g,0,0,Math.PI)
  for(const u of [-31.74,-5.296,20.456]){
    f.block('lime',u,-b-.456,.135,4.309,1.253,H+.092,0xc3beb4,W)
    f.block('slab',u,-b-.493,H+.226,4.758,1.44,.234,white,R,1.362)
    f.block('plain',u,-b-1.11,.481,2.117,.196,2.588,iron,B)
    f.block('plain',u,-b-1.677,3.101,3.254,1.924,.206,limestone,B)
    for(let j=0;j<3;j++)casement(f,u,-b-1.119,3.535+j*h,1.771,1.946,3,j+1)
    for(let j=0;j<3;j++)f.block('slab',u,-b-1.326-.346*j,.132,2.678,.534,.371-j*.118,silver,B,1.252)
  }
  for(const [start,count] of [[-37.23,2],[-27.391,7],[-.996,7],[24.829,5]]){
    for(let i=0;i<count;i++)for(let j=0;j<4;j++)
      casement(f,start+i*3.051,-b,.728+j*h+.829,1.692,1.714,2,2+i*13+j)
  }
  parapet(g,0,-b,w,H)
  parapet(f,0,-b,w,H)
  for(const k of signs){
    g.quad('plain',[[-w/2,k*(b-.096),H+.114],[w/2,k*(b-.096),H+.114],
      [w/2,0,H+.533],[-w/2,0,H+.533]],k<0?0x8d9c91:0x758879,R)
    for(const u of [-29.471,-16.229,-3.169,10.142,23.146,32.861]){
      g.band('plain',[u,k*(b-.114),H+.122],[u,0,H+.548],.064,0x656e69,R)
    }
  }
  for(const u of [-27.139,-17.38,-2.94,7.28,22.83,34.22]){
    g.block('plain',u,.872,H+.279,.765,.716,.613,0xc9cac0,R)
    g.block('plain',u,.872,H+.892,.827,.799,.127,0x706c66,R)
    g.block('plain',u,.872,H+1.014,.948,.879,.117,limestone,R)
  }
}

function redWall(f,left,right,z=3.071){
  const w=right-left,x=(left+right)/2
  f.block('base',x,0,.132,w,.629,.473,0x897c71,W,1.425)
  f.block('plaster',x,0,.591,w,.499,z-.793,red,W)
  f.block('plain',x,0,z-.206,w,.686,.211,0x61594e,W)
  for(const k of signs)f.quad('clay',[[left,k*.443,z],[right,k*.443,z],
    [right,0,z+.275],[left,0,z+.275]],0x565553,R,w/2.182,.342)
  f.block('plain',x,0,z+.242,w,.137,.115,dark,R)
}

function post(f,x,high){
  const h=high?4.315:3.484,w=high?1.121:.913
  f.block('base',x,0,.107,w+.224,w+.224,.482,0x696763,W,1.162)
  f.block('plaster',x,0,.577,w,w,h-.592,0xaf4434,W)
  for(let i=0;i<4;i++){
    const g=frame(f,x,0,half*i)
    for(const k of signs)g.block('plain',k*w*.39,-w/2,.728,.042,.076,h-.983,0xc46a4f,W)
    g.block('plain',0,-w/2,h-.279,w*.78,.074,.058,0xc46a4f,W)
    const a=w*.75
    g.face('plain',[[-a,-a,h+.05],[a,-a,h+.05],[0,0,h+.609]],0x2e493a,R)
    for(let j=-4;j<=4;j++){
      const x=j*a*.218
      g.band('plain',[x,-a,h+.046],[x*.119,-a*.12,h+.548],.086,green,R)
      g.block('plain',x,-a,h-.012,.123,.113,.096,green,R)
    }
    g.band('plain',[-a,-a,h+.084],[0,0,h+.595],.091,0x496949,R)
  }
  f.block('plain',x,0,h-.145,w+.362,w+.362,.181,0x573e31,W)
  f.drum('plain',x,0,h+.629,.112,.151,.135,green,R,10)
  f.drum('plain',x,0,h+.746,.149,.035,.186,green,R,10)
}

// The wall is recessed behind a planted verge, not on the kerb. Keep the
// frontage continuous except for the two different driveways in street views.
function frontage(shop){
  const f=frame(shop,-105.944,1646.234,-.019)
  redWall(f,-95.077,-49.85)
  redWall(f,-44.12,35.34)
  redWall(f,43.23,51.838)
  for(const k of signs){
    post(f,39.286+k*3.923,true)
    post(f,39.286+k*6.377,false)
    post(f,-46.984+k*2.86,false)
    const g=frame(f,-46.984+k*1.453,0,0)
    g.block('plain',0,0,.199,2.839,.163,2.689,0x77322b,W)
    for(let i=-5;i<=5;i++)g.block('plain',i*.231,-.103,.243,.208,.066,2.721-Math.abs(i+k*5)*.041,0x913b2c,W)
    g.drum('plain',-k*1.123,-.178,1.251,.065,.064,.289,0xc7ac69,W,8)
  }
  f.block('path',39.362,2.122,.083,7.415,23.24,.134,0x9c9b98,G,2.011)
  f.block('path',-46.899,.923,.087,5.288,19.821,.131,0x959494,G,1.966)
  for(const [x,w] of [[-71.697,41.587],[-4.497,76.091],[47.806,6.442]]){
    f.block('grass',x,-3.448,.131,w,5.676,.125,0x849150,G)
    hedge(f,x,-5.88,w-.242,.949,.827)
    f.block('slab',x,-6.426,.117,w,.163,.195,0xb1ada8,G,1.59)
  }
  f.block('path',-20.895,-8.254,.122,146.816,3.41,.066,0xbcb9ae,G,1.427)
  for(const [x,z,w] of [[8.831,2.249,2.615],[11.588,2.115,2.238],[14.784,1.927,3.867]]){
    f.block('plain',x,-1.024,.363,w,1.316,z,0x818079,B)
    f.block('plain',x,-1.041,z+.368,w+.135,1.383,.095,0x5c5c54,R)
    for(const k of signs)f.block('plain',x+k*w*.238,-1.714,.493,w*.454,.053,z-.293,0x99968b,B)
    for(let j=0;j<5;j++)f.block('plain',x,-1.745,z-.17+j*.069,w*.903,.032,.021,0x555951,B)
  }
  for(const x of [-13.459,-9.124,-4.749]){
    for(const k of signs)f.drum('plain',x+k*1.883,-7.523,.21,.105,.101,2.504,iron,B,9)
    f.block('plain',x,-7.493,.626,3.765,.168,1.796,iron,B)
    f.block('plain',x,-7.443,2.607,4.255,1.419,.138,silver,R)
    f.block('plain',x,-7.648,.732,3.526,.118,1.573,x===-9.124?0x6b3030:0x863c37,B)
    f.band('houPrint',[x-1.71,-7.713,.783],[x+1.71,-7.713,.783],1.476,0xffffff,B)
  }
}

export function houjieFront(shop){
  longHouse(shop)
  frontage(shop)
}
