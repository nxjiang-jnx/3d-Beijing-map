import {northCourt} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {gardenHall,templeRoof,stoneStairs} from './eastNorthTemple.js'
import {brickScreen} from './eastStreetWorkshop.js'
import {glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'

// 真谛门与阐福寺. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://www.toutiao.com/w/1861319148045324/
// https://map.baidu.com/?panotype=street&panoid=09002200122301011223325761C
// https://map.baidu.com/?panotype=street&panoid=09002200122212281049002131C
// https://map.baidu.com/?panotype=street&panoid=09002200122301011223357801C
// https://sucai.redocn.com/jianzhu_10573083.html
// http://www.nipic.com/show/1/62/7191751keccb0a0a.html
// https://www.huitu.com/photo/show/20240704/175129881215.html
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',G='ground',W='wall'
const rows=[
  [76,-758.64,2112.67,6.121,1.819,4.576,2.773]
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
  [32,-733.322,2168.133,58.221,9.67,-0.022,7.974,2.684,13,"green","red",""],
  [32,-709.957,2141.499,41.756,10.307,1.549,7.974,2.842,9,"green","red",""],
  [32,-758.456,2142.396,42.142,9.122,1.549,7.974,2.548,9,"green","red",""],
  [33,-734.213,2149.235,21.509,11.691,-0.019,6.281,3.185,5,"gold","red",""],
  [59,-711.07,2095.33,19.101,8.215,1.565,4.741,2.323,3,"grey","garden",""],
  [75,-734.645,2114.425,29.01,16.292,-0.017,7.641,4.326,7,"gold","red",""],
  [80,-764.715,2060.405,9.007,7.79,-0.016,4.665,2.218,1,"grey","open",""],
  [82,-764.261,2077.372,12.293,11.711,1.546,5.367,3.19,3,"grey","open",""],
  [83,-760.305,2095.512,19.509,8.815,1.575,4.849,2.472,3,"grey","garden",""],
  [84,-736.071,2080.554,21.711,7.389,-0.023,6.548,2.413,3,"green","gate","真谛门"],
  [85,-739.417,2042.26,24.625,3.189,-0.002,3.842,1.077,5,"grey","garden",""]
]
export const eastZhenDiTrees=[
  [-751,2100,10.25,3.73],
  [-717,2102,8.77,3.16],
  [-746,2060,9.48,3.43],
  [-725,2057,11.5,3.74],
  [-771,2124,10.81,3.22]
]
// Three recessed pairs of doors behind the vertical red-board screen.
// The central opening has a taller crest and a wider flight of steps.
function zhenDi(shop,x,n,w,d,a,e,rise){
  const f=frame(shop,x,n,a),base=.771,post=3.294,face=-1.928
  f.block('base',0,0,.085,w-.332,d-.424,base-.085,0xc9c4b9,B,1.463)
  f.block('plain',0,.394,base,w-1.733,3.808,4.704,0x942920,W)
  for(let j=-1;j<=1;j++){
    const u=j*post*2,r=j?1.343:1.569,top=j?4.436:4.971
    const at=(q,k,v)=>[u+k*r*q[0],v,top-r*q[1]]
    const edge=[[0,0],[.099,.056],[.232,.069],[.352,.123],[.424,.236],[.553,.239],
      [.68,.31],[.747,.414],[.817,.421],[.917,.471],[.98,.56],[1,.658]]
    for(const k of signs){
      f.block('door',u+k*r*.5,-1.585,base+.128,r-.019,.228,top-base-.086,0x9f2d21,B,2.211)
      f.block('eastTimber',u+k*(r+post)*.5,face+.238,base,post-r,.481,5.423-base,0xb63729,W)
      f.block('plain',u+k*r,face-.023,base,.096,.129,top-r*.658-base,0xb7402b,B)
      f.block('base',u+k*(r+.042),face-.13,base,.482,.422,.241,0xc6bcae,B,1.078)
      for(let i=1;i<edge.length;i++){
        const p=at(edge[i-1],k,face),q=at(edge[i],k,face)
        f.quad('plain',[p,q,[q[0],face,5.423],[p[0],face,5.423]],0xa72b21,W)
        f.quad('plain',[p,q,at(edge[i],k,-1.614),at(edge[i-1],k,-1.614)],0x76231c,W)
        f.band('plain',p,q,.101,0xbf4e38,B)
      }
      for(let i=1;i<=17;i++){
        const s=i*post/18,l=edge.find(q=>q[0]*r>=s)
        const z=l?top-l[1]*r+.146:base+.082
        f.block('plain',u+k*s,face-.011,z,.028,.036,5.424-z,0x8a251b,W)
      }
    }
    f.block('plain',u,face+.054,base,2*r,.34,.176,0x91271d,B)
    stoneStairs(f,u,-d/2+.219,j?4.482:5.973,base)
  }
  for(const k of signs){
    const u=k*post
    f.block('plain',u,face-.13,1.927,.594,.263,3.032,0x90432c,B)
    f.block('plain',u,face-.284,2.013,.493,.071,2.851,0x245b88,B)
    f.drum('plain',u,face+.057,base,.209,.181,4.741,0x922a22,B,12)
  }
  for(const [z,col] of [[5.394,0x215c64],[5.739,0x273d61],[6.067,0x2a645c]])
    f.block('eastFrieze',0,0,z,w-1.327,4.854,.327,col===0x273d61?0xbfd7ff:0xfff7eb,B,3.283)
  for(let j=-6;j<=6;j++){
    const u=j*1.612
    f.block('plain',u,-2.478,5.45,.092,.246,.871,0x375775,B)
    f.block('plain',u,-2.577,5.906,.417,.519,.117,0x8a713a,B)
    f.block('plain',u,-2.752,6.131,.741,.676,.164,0x2c5865,B)
  }
  f.block('plain',0,-2.937,5.719,.955,.23,1.042,0x9b5e35,B)
  f.block('plain',0,-3.07,5.788,.825,.063,.907,0x214e78,B)
  for(const [i,ch] of [...'真諦門'].entries())glyph(f,.204,-3.117,6.494-i*.242,.244,.224,ch,0xe8bb66)
  templeRoof(f,w,d,e,rise,'green',w-4.399,0,false,true)
}
export function buildEastZhenDi(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const [id,...hall] of halls){
    if(id===84)zhenDi(shop,...hall)
    else gardenHall(shop,...hall)
  }
  shop.block('slab',-735.106,2095.546,.085,10.413,21.226,0,0xc7b4a0,G,1.461)
  for(const k of signs)brickScreen(shop,-736.121+k*10.858,2080.176,-736.121+k*19.453,2080.156,2.885)
  // The north elevation of the three-sided range is an unbroken
  // cinnabar wall with a continuous upper lattice and two deep entries.
  const front=frame(shop,-733.184,2173.119,3.12)
  front.block('base',0,.1,.097,58.06,.742,1.142,0x8e8474,W,1.548)
  front.block('plain',0,.164,1.239,58.068,.682,5.43,0x9e342a,W)
  for(const z of [4.317,6.679]){
    front.block('plain',0,-.067,z,58.167,.787,.513,0x30594e,W)
    front.block('plain',0,-.401,z+.477,58.313,.516,.129,0xa47835,W)
  }
  for(let j=-12;j<=12;j++){
    front.block('lattice',j*2.248,-.197,5.082,1.986,.136,1.584,0xb15e45,B,.767)
    front.block('plain',j*2.248-1.041,-.26,4.921,.162,.238,1.743,0x932c22,B)
  }
  for(const x of [-12.281,12.281]){
    front.block('door',x,-.415,.224,5.113,.214,3.891,0x78251e,B,1.395)
    for(const k of signs){
      front.block('base',x+k*2.701,-.321,.095,.566,.695,4.107,0xb45333,W,1.793)
      front.block('base',x+k*2.701,-.428,.094,.822,.875,.748,0xd8cbbb,W,1.034)
      front.drum('plain',x+k*.409,-.624,1.962,.102,.105,.147,0x93652e,B,10)
    }
    front.block('plain',x,-.521,4.107,7.196,1.424,.419,0x305447,B)
  }
  const side=frame(shop,-762.935,2144.975,-1.593)
  side.block('base',0,0,.097,47.515,.717,1.148,0x847e72,W,1.777)
  side.block('plain',0,0,1.245,47.496,.683,4.135,0x9f362c,W)
  side.block('plain',0,0,5.38,47.612,.926,.399,0x395747,W)
}
