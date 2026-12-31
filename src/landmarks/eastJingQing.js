import {northCourt} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {gardenHall,veranda,stoneStairs} from './eastNorthTemple.js'
import {pitchRoof} from './palaceChaofang.js'
import {glyph,rolledRoof} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'

// 静心斋与镜清斋. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://www.meipian.cn/5gfgzgy4
// https://map.baidu.com/?panotype=street&panoid=09002200122301011224268601C
// https://zhuanlan.zhihu.com/p/382380284
// https://map.baidu.com/?panotype=street&panoid=0900220012200312121532708HJ
// https://www.meipian.cn/4ntrcl71
// http://guoqing.china.com.cn/2019-06/12/content_74880200_14.htm
// https://www.sohu.com/a/838790442_121124386
// https://zhuanlan.zhihu.com/p/558651443
// https://m.toutiao.com/w/1748338447583246/
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',G='ground',W='wall',R='roof'
const rows=[
  [915,-604.425,2038.405,8.952,4.889,4.233,3.119,1.182,2,[1]],
  [920,-539.438,2175.179,4.906,2.489,-0.023,2.803],
  [922,-583.766,2170.212,12.366,1.791,-0.026,2.772],
  [923,-584.559,2139.02,15.216,3.288,-0.009,3.304,0.843,4,[2]],
  [926,-522.475,2167.27,8.214,3.305,4.73,3.304,0.847,2,[1]],
  [930,-524.731,2175.42,3.83,2.4,0.032,2.799]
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
  [901,-549.28,2124.195,9.902,9.007,1.549,4.883,2.52,3,"grey","garden",""],
  [905,-588.413,2149.802,9.93,6.089,-0.01,4.361,1.796,3,"grey","garden",""],
  [917,-588.196,2109.04,14.107,8.99,-0.041,4.88,2.516,3,"grey","garden",""],
  [918,-587.731,2128.44,20.706,11.986,-0.032,5.416,2.693,5,"grey","garden","镜清斋"],
  [919,-606.859,2129.553,10.142,7.999,1.539,4.703,2.27,3,"grey","garden",""],
  [921,-605.785,2149.36,8.53,6.504,1.495,4.435,1.899,1,"grey","garden",""],
  [922,-593.453,2167.31,8.088,6.106,1.545,4.364,1.8,1,"grey","garden",""],
  [924,-563.115,2135.675,11.116,9.394,-0.032,4.953,2.616,3,"grey","garden","抱素书屋"],
  [925,-514.27,2167.431,10.215,8.51,0.006,4.794,2.396,3,"grey","garden",""],
  [927,-552.909,2156.02,11.74,8.899,0.001,4.864,2.493,3,"grey","garden",""],
  [928,-546.13,2167.65,18.252,6.699,-0.004,4.47,1.947,3,"grey","garden",""],
  [941,-540.708,2141.395,7.535,6.989,0.009,4.522,2.019,1,"grey","garden",""]
]
export const eastJingQingTrees=[
  [-575,2147,7.76,3.33],
  [-579,2156,8.89,3.61],
  [-597,2156,9.74,4.02],
  [-603,2162,7.17,3.36],
  [-579,2112,10.12,3.88],
  [-563,2125,9.33,3.76],
  [-552,2142,8.44,3.17],
  [-571,2161,7.91,2.99],
  [-596,2106,9.73,3.14]
]
// The upper window lights are green grilles above clear panes. At
// Jingqing the five bays look south across a white parapet and a pond.
function study(shop,x,n,w,d,a,e,rise,bays){
  const waterside=bays===5,f=frame(shop,x,n,a),base=waterside?.924:.481
  const depth=d-2.372,pitch=(w-2.15)/bays,red=0x993227,teal=0x285746
  f.block('base',0,0,.057,w-.808,d-.392,base-.057,0xc1b7a4,B,1.669)
  veranda(f,pitch*bays,depth,base,e,bays,'red',true)
  const back=depth/2-1.143
  f.block('plain',0,0,base,w-2.237,back*2,e-base-.327,0xbeb6a8,W)
  for(const k of signs){
    f.block('base',k*(w/2-1.178),0,base,.379,depth+.613,e-base-.361,0xbdbab2,W,1.474)
    const g=frame(f,0,k*back,k>0?Math.PI:0)
    for(let i=-Math.floor(bays/2);i<=Math.floor(bays/2);i++){
      const u=i*pitch,z=base+(i?.615:.048),h=e-.976-z
      g.block('plain',u,-.059,z,pitch-.332,.166,h,0x2d2723,B)
      if(i)g.block('plain',u,-.108,base,pitch-.237,.142,.608,0xe0d9c7,W)
      for(let j=0;j<4;j++){
        const leaf=(pitch-.386)/4,q=u+(j-1.5)*leaf
        if(!i&&waterside&&(j===1||j===2))continue
        g.block(i?'plain':'door',q,-.184,z,leaf-.046,.106,h*.473,i?0x4c5955:red,B,.827)
        g.block('lattice',q,-.194,z+h*.473,leaf-.056,.124,h*.52,0x4d876d,B,.673)
        g.block('plain',q-leaf/2,-.239,z,.087,.115,h,i?teal:red,B)
        if(!i)for(const t of [.106,.439])g.block('plain',q,-.257,z+h*t,leaf-.158,.048,.048,0xc7964b,B)
      }
      for(const t of [0,.473,.976])g.block('plain',u,-.285,z+h*t,pitch-.271,.112,.09,i?teal:red,B)
      g.block('lattice',u,-.301,e-1.059,pitch-.328,.146,.397,0x316153,B,.632)
      g.block('plain',u-pitch/2,-.087,base,.181,.571,e-base-.241,red,B)
    }
  }
  const name=waterside?'齋清鏡':'屋書素抱',v=-depth/2-.338,bw=waterside?2.163:2.247
  f.block('plain',0,v,e-.971,bw,.223,.679,waterside?0x29221c:0x542829,B)
  glyph(f,0,v-.129,e-.633,bw-.242,.463,name,0xe5bf75)
  for(const k of signs){
    const u=k*pitch/2
    f.block('plain',u,v+.123,base+.448,.437,.164,2.173,0x312b26,B)
    if(waterside){
      const verse=k>0?'遠趣悟清靜':'妙理察無為'
      for(const [j,ch] of [...verse].entries())glyph(f,u,v+.025,base+2.322-j*.393,.302,.341,ch,0xe0bc81)
    }
  }
  // Grey rolled roof without a straight ridge. Keep the curve and the
  // raised gable boards but use unglazed-looking tile and verge colours.
  rolledRoof({...f,
    grid:(mat,rows)=>f.grid('glaze',rows,0x7495dd,R),
    quad:(mat,p,tint,...rest)=>f.quad(mat==='liuli'?'plain':mat,p,mat==='liuli'?0x62645e:tint,...rest)
  },w,d,e,rise)
  if(!waterside)stoneStairs(f,0,-d/2+.224,4.003,base)
}

function terrace(shop){
  const f=frame(shop,-587.731,2128.44,-.032)
  f.block('base',0,-6.832,.081,20.511,2.146,.843,0xbcb4a4,B,1.624)
  for(const z of [.398,.714])f.block('plain',0,-7.829,z,20.562,.21,.062,0xa49a89,B)
  for(let i=-7;i<=7;i++){
    const u=i*1.374
    f.block('base',u,-7.238,.924,.167,.214,.854,0xe4dfd5,B,.953)
    f.drum('base',u,-7.238,1.778,.123,.081,.132,0xeae4d7,B,8)
    if(i<7)f.block('base',u+.687,-7.238,.95,1.255,.146,.581,0xdcd7cc,B,1.624)
  }
  f.block('plain',0,-7.238,1.517,19.402,.206,.107,0xebe4d5,B)
  // A standing Taihu rock lies near the centre of the shallow pool.
  f.block('base',.112,-10.947,.063,1.419,1.422,.231,0x8c8575,B,1.32)
  for(const [x,y,z,r,t,h] of [[.127,-10.961,.294,.539,.414,.581],[-.162,-11.089,.603,.186,.381,.399],
    [.291,-10.812,.73,.183,.26,.571],[-.162,-10.851,.949,.236,.151,.595],[.051,-10.917,1.381,.261,.121,.479]])
    f.drum('base',x,y,z,r,t,h,0xb5ae9a,B,7)
}

// Rectangular pool south of the terrace. The central rock is modeled
// separately. The small course of water and its stone edge are estimated
// from the continuous dark band in both seasons.
function pool(shop){
  const f=frame(shop,-587.731,2128.44,-.032)
  f.block('plain',-1.16,-11.146,.151,25.774,6.516,0,0x396a68,'water')
  f.block('base',-1.16,-14.628,.085,26.536,.507,.424,0xaba9a1,G,1.2)
  f.block('base',-4.825,-7.465,.089,19.198,.949,.397,0xbcb9af,G,1.1)
  f.block('base',10.783,-7.464,.09,2.866,.953,.38,0xb3b0a1,G,1.19)
  for(const k of signs){
    const x=-1.16+k*13.131
    f.block('base',x,-11.133,.081,.535,6.498,.419,0xaaa79c,G,1.25)
    f.block('slab',x+k*1.151,-11.126,.09,1.956,7.247,.433,0xc6c0b2,G,1.54)
  }
  for(let j=-12;j<=12;j++){
    f.block('base',-1.16+j*1.054,-14.617,.51,1.027,.592,.113,0xcec8bb,G,1.1)
  }
  for(let j=0;j<59;j++){
    const x=11.767*Math.sin(j*4.323)-1.3,n=-11.214+2.883*Math.sin(7.312*j)
    if(Math.hypot(x,n+11)<1.26)continue
    f.block('plain',x,n,.155,.19+.298*(1+Math.cos(j*.485)),.036,0,j%3?0x54817a:0x6d9491,'water')
  }
  // Narrow covered walk visible west of the pool, ending at the west hall.
  const g=frame(f,-16.559,-12.303,Math.PI/2)
  g.block('slab',0,0,.089,14.938,2.126,.495,0xb8b3aa,G,1.116)
  for(const k of signs){
    g.block('plain',0,k*.772,3.059,14.507,.169,.315,0x663329,B)
    g.block('eastFrieze',0,k*.821,3.121,14.423,.103,.152,0xe4b77d,B,2.89)
    for(let j=0;j<=5;j++){
      const u=(j-2.5)*2.823
      g.drum('base',u,k*.772,.584,.174,.162,.177,0xc5beb2,B,8)
      g.drum('plain',u,k*.772,.761,.108,.106,2.298,0x8a3627,B,10)
      if(j<5&&k<0)g.block('plain',u+1.412,k*.778,.706,2.639,.109,.292,0x74362c,B)
    }
  }
  pitchRoof({...g,grid:(m,rows)=>g.grid('clay',rows,0x686663,R)},14.883,2.691,3.368,4.151)
  f.block('path',-.05,-28.793,.101,16.353,9.912,0,0xb2ada2,G,1.354)
  f.block('path',5.936,15.311,.102,17.451,5.648,0,0xb6aea6,G,1.388)
  f.block('path',-9.25,15.406,.103,7.454,5.519,0,0xbcb4ac,G,1.387)
}
export function buildEastJingQing(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const [id,...hall] of halls){
    if(id===918||id===924)study(shop,...hall)
    else gardenHall(shop,...hall)
  }
  terrace(shop)
  pool(shop)
  const perimeter=frame(shop,-579.316,2177.088,-.002)
  perimeter.block('base',0,0,.086,72.223,1.037,4.163,0x9c9389,W,1.632)
  perimeter.block('plain',0,0,4.249,72.273,1.245,.197,0x575650,W)
  for(let i=-27;i<=27;i++){
    perimeter.block('lattice',i*1.277,0,4.446,1.141,.252,.956,0x793932,W,.792)
    perimeter.block('plain',i*1.277-.612,0,4.446,.133,.287,.994,0x872f24,W)
  }
  pitchRoof(perimeter,72.461,1.629,5.428,6.183)
}
