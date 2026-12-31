import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {mainHall} from './palaceZhaiYuqing.js'
import {palaceRoof} from './palaceRoofs.js'
import {base,steps,range,front,courtPath} from './palaceNingGarden.js'
import {wall,crown} from './palaceInnerLanes.js'
import {glyph} from './palaceChangyin.js'
import {pitchRoof} from './palaceChaofang.js'
import {floorBlock} from './beichiziNorth.js'
import {buildDashizuo,dashizuoTrees} from './dashizuo.js'

// 景山前街西段、大高玄殿南部. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-1 116,119–128,147,148; -1_-2 672. Beijing-3 tile
// 1_-1_-1 and 1_-1_-2 June / December 2025. Both images place the
// southern pailou against the north bank of the moat, behind the kerb.
// http://art.people.com.cn/n1/2017/0302/c226026-29117650.html
// https://www.sohu.com/a/790908197_121124386
// https://commons.wikimedia.org/wiki/File:大高玄殿大门.jpg
// https://commons.wikimedia.org/wiki/File:大高玄殿南牌楼.jpg
// https://baike.baidu.com/item/大高玄殿/3227290
// Reconstructed south arch only. Lost east/west arches and the two
// Xili pavilions seen in old photographs do not appear in current images.
// Estimates: floor heights, gate reveals, terrace levels, tree sizes,
// crest detail, facade colours and west compound fenestration.
const E=Math.PI/2,N=Math.PI,B='building',W='wall',R='roof',G='ground'
const grey=0xbeb6aa,stone=0xe7e4d7,blue=0x245283,red=0xa43b2b,gold=0xe0b05b
const green=0x3a7d66

// Trim the roots of the street trees to the footway. #119 and #120 in
// the automatic inventory cover the crowns between the wall and street.
export const jingshanWestStreetTrees=[
  ...dashizuoTrees,
  [-264.346,1084.114,11.134,4.736],[-262.42,1097.943,12.667,5.697],
  [-262.942,1111.381,14.143,5.644],[-262.552,1121.148,12.66,5.381],
  [-263.612,1132.497,13.626,5.751],[-263.15,1143.198,11.86,5.531],
  [-263.19,1155.776,13.742,5.673],[-264.451,1167.419,12.141,5.625],
  [-263.373,1184.314,13.931,5.514],[-264.181,1194.587,11.744,5.996],
  [-271.723,1072.517,9.516,3.637],[-283.856,1071.859,8.116,3.197],
  [-306.218,1071.89,9.32,3.611],[-319.793,1072.193,8.118,3.887],
  [-338.452,1073.005,8.614,3.992],[-357.363,1073.026,9.112,4.186],
  [-308.731,1041.84,8.016,3.741],[-280.429,1041.727,9.54,4.514],
  [-314.819,1085.281,6.551,2.883],[-306.687,1084.973,6.94,2.906],
  [-300.216,1084.752,6.373,2.618],[-289.142,1084.695,6.881,2.849],
  [-281.534,1084.587,6.149,2.614],[-273.281,1084.611,6.454,2.965],
  [-302.573,1109.067,5.891,2.256],[-287.435,1109.454,6.074,2.629],
  [-304.627,1146.369,8.433,3.596],[-284.013,1146.585,7.784,3.484],
  [-360.631,1092.639,10.561,4.741],[-360.277,1104.777,10.072,4.395],
  [-358.62,1138.46,11.852,4.269],[-360.715,1160.514,10.152,4.824],
  [-360.763,1172.571,12.461,5.098],[-361.678,1186.313,11.461,5.166]
]

function plaque(g,x,n,z,w,h,text){
  g.block('plain',x,n,z,w,.167,h,0x193c62,B)
  g.block('plain',x,n-.117,z+.052,w-.137,.084,h-.104,gold,B)
  g.block('plain',x,n-.172,z+.093,w-.229,.051,h-.19,stone,B)
  glyph(g,x,n-.206,z+h*.5,w-.437,h-.273,[...text].reverse().join(''),0x4a4539)
}

function southArch(g){
  // Four posts, three passages, three large and six small rooflets.
  // The stone cheeks and square bases replace external raking braces.
  g.block('slab',0,0,.091,18.183,4.926,.129,0xcac3b5,G,1.237)
  for(const x of [-7.016,-2.842,2.842,7.016]){
    g.block('base',x,0,.22,1.53,1.877,1.217,0xcfcabc,B,2.081)
    g.block('slab',x,0,1.437,1.617,1.938,.149,grey,B)
    g.drum('column',x,0,1.586,.332,.319,Math.abs(x)>5?4.807:5.561,0xe39a8d,B,14)
    for(const s of signs){
      const y=s*.554
      g.block('panel',x,y,1.586,.858,.456,.371,stone,B)
      g.drum('post',x,y,1.957,.358,.256,.321,stone,B,10)
      g.drum('plain',x,y,2.278,.227,.072,.253,stone,B,10)
    }
    for(const y of [4.785,5.396,6.063])g.drum('cuff',x,0,y,.371,.361,.174,stone,B,12)
  }
  for(const [x,w,z,d] of [[0,5.731,9.172,3.287],[-4.923,4.203,8.081,2.741],[4.923,4.203,8.081,2.741]]){
    const f=frame(g,x,0,0),h=x?4.838:5.346
    f.block('tie',0,0,h,w,.743,.566,0xcdddf1,B,w)
    f.block('plain',0,0,h+.566,w,.662,.095,gold,B)
    f.block('tie',0,0,h+.661,w,.637,.487,0xb9c9db,B,w)
    for(const s of signs){
      for(let i=0;i<4;i++)
        f.block('dougong',s*(w/2-.261-i*.093),0,h-.353+i*.117,.716+i*.106,.724,.137,stone,B,.717)
      const m=s*(w/2-.528),b=x?6.369:7.306
      f.block('dougong',m,0,b-.319,1.135,1.383,.421,stone,B,.489)
      crown(frame(f,m,0,0),1.764,1.684,b+.102,.422)
    }
    f.block('tie',0,0,h+1.148,w*.713,.934,z-h-1.673,0xb9cddf,B,w*.713)
    f.block('dougong',0,0,z-.525,w*.794,1.465,.528,stone,B,.614)
    crown(f,w*.882,d,z,x?1.033:1.194)
    if(!x){
      plaque(f,0,-.54,6.951,3.846,1.102,'乾元資始')
      plaque(frame(f,0,0,N),0,-.54,6.951,3.846,1.102,'大德曰生')
    }
  }
}

function jadeRoof(g){
  return {...g,grid:(m,p,c,k)=>m==='glaze'||m==='ridge'?g.grid('liuli',p,green,R):g.grid(m,p,c,k)}
}
function gate(g,w,r,z,inner){
  const t=inner?.846:.758,q=z+2.327,h=q+r+.344
  for(const s of signs){
    const x=s*(w/4+r/2)
    g.block('plaster',x,0,z,w/2-r,t*2,h-z,0xf4a992,W)
    g.block('base',x,0,.096,w/2-r,t*2+.166,z-.096,stone,W)
    if(!inner)g.block('plain',s*(r/2+.006),0,z,r-.012,.142,q-z+.02,red,B)
  }
  for(let i=0;i<18;i++){
    const at=(j,n)=>[r*Math.cos(N*j/18),n,q+r*Math.sin(N*j/18)]
    for(const s of signs){
      const a=at(i,s*t),b=at(i+1,s*t)
      g.quad('plaster',[a,b,[b[0],b[1],h],[a[0],a[1],h]],0xebae99,W)
    }
    g.quad('plain',[at(i,-t),at(i+1,-t),at(i+1,t),at(i,t)],0x972f28,W)
    if(!inner)g.face('plain',[at(i,-.072),at(i+1,-.072),[0,-.072,q]],red,B)
  }
  g.block('slab',0,0,.091,2*r,t*2+.476,z-.091,stone,G)
  g.block('tie',0,0,h,w,2*t+.232,.491,stone,B,w)
  g.block('dougong',0,0,h+.491,w+.186,2*t+.385,.529,0xc2d2bd,B,.724)
  crown(inner?jadeRoof(g):g,w+.888,t*2+1.566,h+1.023,1.069)
}

function gates(shop){
  for(const [n,inner] of [[1078.132,false],[1095.106,true]]){
    const g=frame(shop,-294.647,n,-.007),gap=inner?17.484:8.613
    for(const s of [-1,0,1]){
      const f=frame(g,s*gap,0,0),r=s?1.296:1.714
      gate(f,s?5.705:7.138,r,s?.479:.725,inner)
      steps(f,0,-1.004,r*2,s?.479:.725)
      for(const k of signs){
        const v=k*(r+.181)
        f.block('panel',v,-1.726,.136,.311,1.781,.531,stone,B)
        f.block('post',v,-2.386,.212,.23,.246,.944,stone,B)
      }
    }
    for(const s of signs){
      const l=gap-6.364,q=26.07-gap-2.814
      wall(frame(g,s*(3.561+l/2),0,0),l,.823,4.733)
      wall(frame(g,s*(gap+2.811+q/2),0,0),q,.823,4.733)
    }
  }
}

// The paired towers have square lower stages, a waist of yellow tile
// and a distinct upper lantern. A bronze object stands behind each rail.
function tower(g,drum){
  base(g,7.471,7.472,.823)
  range(g,8.038,8.166,3,{H:3.878,z:.825,glass:true,cover:'none',sides:3})
  palaceRoof(g,0,0,8.556,8.554,4.703,1.425,5.137,5.137,1)
  g.block('plain',0,0,5.863,5.823,5.832,.364,0x67291e,B)
  for(let j=0;j<4;j++)front(frame(g,0,0,j*E),5.142,5.142,6.227,3.308,1,[],{open:true,rail:true,sharedCorner:1})
  if(drum){
    g.drum('plain',0,0,6.248,1.116,1.216,1.187,0x80251d,B,16)
    g.drum('plain',0,0,7.435,1.219,1.179,.172,0xddba86,B,16)
  }else{
    g.drum('bronze',0,0,6.747,.997,.741,1.587,0x5a6248,B,16)
    g.drum('bronze',0,0,8.334,.741,.189,.354,0x5a6248,B,16)
  }
  palaceRoof(g,0,0,7.592,7.59,9.535,2.859,.03,0,1,true)
}

function temple(shop){
  southArch(frame(shop,-294.697,1036.618,-.011))
  gates(shop)
  shop.block('court',-294.095,1136.104,.153,54.978,116.832,0,0xcac2b1,G,1.12)
  courtPath(shop,[-294.631,1078.051],[-293.882,1171.574],2.517,.196)
  courtPath(shop,[-314.336,1137.352],[-272.853,1137.183],2.127,.196)
  for(const s of signs){
    for(const [n,d] of [[1129.365,12.821],[1147.313,15.494]])
      shop.block('grass',-294.128+s*7.079,n,.164,9.125,d,0,0xe1dbbf,'green')
    wall(frame(shop,-294.211+s*26.416,1136.471,E-.005),117.687,.914,5.783)
    // 644302111/113, then the two narrow bell towers at the cross axis.
    range(frame(shop,s<0?-317.312:-271.117,s<0?1114.347:1111.632,-s*E-.008),
      29.833,7.188,9,{H:3.786,z:.619,rise:1.934,doors:[1,4,7]})
    tower(frame(shop,s<0?-314.922:-273.407,1133.713,-s*E-.008),s<0)
    const g=frame(shop,s<0?-315.385:-274.557,s<0?1152.009:1154.099,-s*E-.014)
    mainHall(jadeRoof(g),s<0?22.324:22.961,s<0?8.836:9.642,5.724,3.317,.876,5,1,true,false,1)
    steps(g,0,-4.218,3.485,.876)
    wall(frame(shop,-294.82+s*17.243,1117.047,-.014),18.533,.624,4.336)
  }
  // 644302109 大高玄门 and 262853257 大高玄殿.
  const gate=frame(shop,-294.908,1116.758,-.012)
  mainHall(gate,16.497,9.542,5.982,3.527,1.053,3,3,true,true,1,{porch:1.234})
  steps(gate,0,-4.193,4.687,1.053)
  plaque(gate,0,-4.416,4.718,2.85,.873,'大高玄門')
  const hall=frame(shop,-293.774,1180.682,-.009)
  mainHall(hall,38.675,20.965,8.036,6.171,1.485,7,3,true,true,1,{hip:true,porch:1.81})
  base(frame(hall,0,-12.136,0),22.879,5.266,1.484)
  for(const s of [-1,0,1])steps(hall,s*7.047,-14.774,s?3.946:4.582,1.484)
  plaque(hall,0,-9.942,6.497,3.973,1.164,'大高玄殿')
}

// 523775817 and 523775819 each have their own roof return. The long
// light service roof of 644302107 sits between these wings and the temple.
function offices(shop){
  shop.block('court',-347.248,1136.619,.171,48.849,118.579,0,0xc1baaa,G,1.464)
  shop.block('court',-353.784,1206.683,.183,58.371,25.027,0,0xb7b4ac,G,1.163)
  const row=(id,x,n,w,d,a,h,levels,colour,counts,entry,roof=0x918f84)=>{
    const g=frame(shop,x,n,a)
    floorBlock(shop,[id,x,n,w,d,a,h,levels,roof],['plain',colour,0xdad9cf,0x4b5354,.728,.46,.637,counts,entry])
    if(levels===2)g.block('plain',0,0,h/2+.052,w+.248,d+.247,.165,0xb8afa1,B)
    return g
  }
  row(523775817,-347.764,1099.884,43.601,16.114,-E-.006,6.315,2,0xc6bfb1,[12,4,11,4],[0,8],0xd0d2ca)
  row(523775817,-336.881,1112.143,18.681,5.765,E-.007,5.935,2,0xc6bfb1,[5,1,0,1],[3,0])
  for(const [n,w] of [[1090.839,26.761],[1116.85,24.887],[1151.942,39.33]]){
    const g=row(644302107,-327.156,n,w,7.217,-E,6.347,2,0xaba39b,[Math.round(w/3.62),1,0,1],[0,2],0xcfd2cc)
    g.block('slab',0,0,6.803,w+.227,7.441,.112,0xe2e3dc,R,2.022)
  }
  const k=row(523775819,-342.008,1154.137,45.386,18.823,-E-.011,6.287,2,0xc7b89e,[13,5,12,5],[0,6])
  pitchRoof(k,45.937,19.339,6.641,9.106)
  const wing=row(523775819,-353.414,1153.489,14.802,4.564,-E-.006,6.268,2,0xc7b89e,[4,1,0,1],[0,1])
  pitchRoof(wing,15.118,5.131,6.53,7.892)
  row(656342774,-333.817,1183.923,15.019,8.708,-.007,5.014,1,0xaba99e,[4,2,4,2],[0,1])
  // 523775824. The northern T junction leaves two recessed pockets
  // between the grey ridge, west plant deck and the small link.
  const a=row(523775824,-369.237,1209.801,26.856,19.912,-.009,6.395,2,0xaba398,[7,4,7,5],[0,4])
  for(let i=-2;i<=2;i++){
    a.block('plain',i*3,.474,6.395,2.149,4.378,1.133,0x848787,R)
    for(const s of signs)a.drum('plain',i*3,s*1.039+.474,7.528,.866,.837,.143,0x434b4a,R,14)
  }
  const g=row(523775824,-340.086,1205.587,31.358,11.941,-.006,6.361,2,0xb0ac9f,[9,2,7,0],[0,4])
  palaceRoof(g,0,0,31.885,12.546,6.684,3.752,20.536,0,0)
  const u=row(523775824,-341.647,1227.534,31.433,14.422,-E-.005,6.419,2,0xa7a39b,[9,3,7,0],[0,3])
  pitchRoof(u,31.813,14.774,6.731,9.143)
  row(523775824,-329.329,1226.986,20.253,10.028,E-.005,6.183,2,0xa7a39b,[5,2,0,2],[0,1])
}

export function buildJingshanWestStreet(shop){
  buildDashizuo(shop)
  temple(shop)
  offices(shop)
}
