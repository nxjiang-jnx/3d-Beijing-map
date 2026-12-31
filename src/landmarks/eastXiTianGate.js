import {northCourt} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {gardenHall,templeRoof,veranda,stoneStairs,archedBay} from './eastNorthTemple.js'
import {pitchRoof} from './palaceChaofang.js'
import {glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'

// 西天梵境山门. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://www.meipian.cn/5a4j5i2x
// https://www.meipian.cn/5gfgzgy4
// https://www.sina.cn/news/detail/5275638225177219.html
// https://web.toutiao.com/w/1870058336149504
// https://www.nipic.com/show/46468421.html
// https://www.nipic.com/show/46468420.html
// https://new.qq.com/rain/a/20221207A0386H00
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',G='ground',W='wall'
const rows=[
  [54,-617.85,2050.525,3.856,2.44,0.152,2.8],
  [54,-620.364,2053.5,3.551,1.938,4.864,2.778],
  [98,-675.09,2012.17,23.22,6.61,-0.011,0]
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
  [53,-621.444,2059.064,8.528,6.317,0.035,4.402,1.853,1,"grey","garden",""],
  [97,-699.92,2028.86,10.935,9.411,0.021,4.758,2.63,3,"amber","red",""],
  [99,-649.171,2028.705,10.515,8.5,0.006,4.758,2.63,3,"amber","red",""],
  [100,-669.76,2042.92,21.355,8.889,-0.014,6.281,2.49,5,"gold","gate",""],
  [101,-633.504,2047.819,11.517,8.801,0.018,4.846,2.469,3,"grey","garden",""],
  [110,-675.71,1976.76,25.12,5.099,0.01,5.881,1.274,3,"green","gate",""]
]
export const eastXiTianGateTrees=[
  [-692,2041,8.59,3.17],
  [-686,2025,8.81,3.82],
  [-664,2021,8.44,3.48],
  [-647,2013,10.26,3.67],
  [-670,1992,8.32,3.94],
  [-692,1988,9.07,4.1]
]
// Seven small roofs above the three openings of the southern gateway.
function outerGateway(shop,x,n,w,d,a){
  const f=frame(shop,x,n,a)
  for(let j=-1;j<=1;j++){
    const u=j*7.476,r=j?1.693:1.824,h=j?5.152:5.881
    archedBay(f,u,3.351,7.464,.119,h,r,j?2.079:2.792)
    for(const k of signs){
      f.block('base',u+k*(1.866+r*.5),0,.08,3.743-r,3.527,.447,0xd3ccbe,W,1.243)
      f.block('plain',u+k*3.622,0,.582,.412,3.587,h+.422,0x3d7957,W)
      for(let t=0;t<7;t++)f.block('plain',u+k*3.631,0,.71+t*.688,.421,3.613,.093,0xc19044,W)
    }
    f.block('plain',u,0,h-.343,7.681,3.583,1.417,0x497853,W)
    f.block('plain',u,0,h+.659,4.543,3.718,2.766,0x53845c,W)
    for(const k of signs){
      f.block(j?'lattice':'base',u,k*1.914,h+1.285,3.493,.171,1.609,j?0xb58947:0xd7cba9,W,1.249)
      for(const v of [1.089,2.907])f.block('plain',u,k*1.982,h+v,3.869,.258,.218,0xb48e53,B)
      for(const t of signs)f.block('plain',u+t*1.817,k*1.991,h+1.275,.214,.243,1.608,0xc39a52,B)
    }
    templeRoof(frame(f,u,0,0),5.687,4.833,h+3.295,1.274,'green',3.673)
  }
  for(const k of signs)for(const i of [0,1]){
    const g=frame(f,k*(i?11.257:3.741),0,0),h=i?5.512:6.265
    g.block('plain',0,0,h-.474,2.974,3.684,.687,0x3c7558,B)
    pitchRoof(g,i?2.657:2.971,4.395,h+.154,h+1.206)
  }
}

// Main gate behind the glazed paifang. The three separate yellow hips
// sit above round white arches and two lower polychrome joining walls.
function mountainGate(shop){
  const f=frame(shop,-675.09,2012.17,-.011)
  for(let j=-1;j<=1;j++){
    const w=j?5.151:6.053,u=j*8.169,h=j?5.742:6.576,r=j?1.417:1.727,base=j?.55:.747
    const g=frame(f,u,0,0)
    g.block('base',0,0,.064,w+.656,5.802,base-.064,0xd0c8bb,B,1.388)
    stoneStairs(g,0,-2.902,2*r+.774,base)
    archedBay(g,0,4.118,w,base,h,r,j?2.858:3.246)
    if(j)for(const k of signs){
      g.block('door',k*r*.5,0,base,r-.018,.239,3.754,0x8b261c,B,1.252)
      for(let row=0;row<6;row++)for(let col=0;col<4;col++)
        g.block('plain',k*(.165+col*.336),-.138,base+.411+row*.536,.074,.058,.066,0xd5a24d,B)
    }
    for(const k of signs){
      g.block('plain',k*(w/4+r*.5),0,base,w/2-r+.085,4.316,.343,0xd8d2c5,B)
      g.block('eastFrieze',0,k*2.119,h-.448,w+.205,.385,.613,0xfffce6,B,2.673)
      for(let t=-5;t<=5;t++)
        g.block('plain',t*(w-.292)/10,k*2.247,h-.371,.266,.586,.325,0x936e38,B)
    }
    templeRoof(g,w+1.117,6.282,h+.158,1.594,'gold',w-1.684)
  }
  for(const k of signs){
    const g=frame(f,k*4.301,0,0)
    g.block('base',0,0,.086,2.679,1.644,.705,0xd4c7b7,W,1.451)
    g.block('plain',0,0,.791,2.697,1.571,3.964,0x9e3927,W)
    for(const z of [.798,4.177,4.513])g.block('plain',0,0,z,2.917,1.819,.194,0xb68b4c,W)
    for(const s of signs){
      for(let t=0;t<2;t++){
        const v=s*(.874+.046*t),r=1.227-.248*t,col=t?0x48835c:0xc5a056
        g.quad('plain',[[-r,v,2.518],[0,v,2.518-r],[r,v,2.518],[0,v,2.518+r]],col,W)
      }
      g.block('lattice',0,s*.954,2.135,.813,.092,.818,0xce984b,W,.643)
    }
    pitchRoof(g,2.902,2.567,4.753,5.413,true)
  }
  f.block('plain',0,-2.416,5.133,1.253,.196,1.648,0xa06d36,B)
  f.block('plain',0,-2.538,5.198,1.143,.092,1.526,0x27395e,B)
  for(const [i,ch] of [...'西天梵境'].entries())glyph(f,.301,-2.603,6.495-i*.341,.299,.304,ch,0xedbf63)
}

function heavenlyKings(shop,x,n,w,d,a,e,rise){
  const f=frame(shop,x,n,a),p=(w-1.919)/5,D=d-2.243
  f.block('base',0,0,.082,w-.774,d-.527,.567,0xc4beaf,B,1.579)
  for(let j=-2;j<=2;j++){
    const u=j*p,window=Math.abs(j)===2,z=window?1.764:.649
    archedBay(f,u,D,p-.007,z,e-.702,.859,3.294,true)
    if(window){
      f.block('base',u,0,.649,p-.004,D+.144,1.115,0x9a897b,W,1.494)
      for(const k of signs)f.block('lattice',u,k*(D/2-.129),z,1.762,.173,2.122,0x86251b,B,.675)
    }else stoneStairs(f,u,-d/2+.281,p-.237,.649)
    for(const k of signs){
      for(let i=0;i<2;i++)for(let t=0;t<6;t++)
        f.block('plain',u+(i?1:-1)*(.961+t*.164),k*(D/2+.019),z,.037,.062,e-.698-z,0x8b271f,W)
      f.block('eastFrieze',u,k*(D/2+.054),e-.991,p-.048,.392,.829,0xe7f2ff,B)
      for(let i=-2;i<=2;i++)f.block('plain',u+i*.754,k*(D/2+.277),e-.681,.355,.276,.265,0x607953,B)
    }
  }
  templeRoof(f,w,d,e,rise,'gold',w-4.131,0,false,true)
  f.block('plain',0,-D/2-.577,e-1.447,.938,.241,1.343,0x27365c,B)
  for(const [i,ch] of [...'天王殿'].entries())glyph(f,0,-D/2-.724,e-.443-i*.374,.341,.324,ch,0xf6c864)
}

// Both towers retain the intermediate timber platform (平座).
function tower(shop,x,n,w,d,a){
  const f=frame(shop,x,n,a)
  f.block('base',0,0,.089,w-.811,d-.657,.576,0xc7bca7,B,1.32)
  veranda(f,w-2.426,d-2.09,.665,4.758,3,'red')
  templeRoof(f,w,d,4.758,1.398,'amber',w-3.046,d-2.874)
  f.block('plain',0,0,5.524,w-2.783,d-2.593,.767,0x8e2e25,B)
  f.block('plain',0,0,6.291,w-1.613,d-1.587,.314,0x524337,B)
  veranda(f,w-3.37,d-3.138,6.605,9.978,3,'red',false,true)
  for(let i=0;i<4;i++){
    const g=frame(f,0,0,i*Math.PI/2),L=(i%2?d:w)-2.046,v=-((i%2?w:d)-2.024)/2
    g.block('plain',0,v,7.242,L+.287,.108,.135,0xa4372b,B)
    for(let j=0;j<=11;j++)g.block('plain',(j/11-.5)*L,v,6.606,.092,.102,.802,0xa33328,B)
  }
  templeRoof(f,w-.366,d-.34,9.978,2.63,'amber',w-5.276,0,false,true)
}
export function buildEastXiTianGate(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const [id,...hall] of halls){
    if(id===110)outerGateway(shop,...hall)
    else if(id===100)heavenlyKings(shop,...hall)
    else if(id===97||id===99)tower(shop,...hall)
    else gardenHall(shop,...hall)
  }
  mountainGate(shop)
  shop.block('slab',-673.922,2025.964,.081,9.236,18.866,0,0xb8afa4,G,1.432)
}
