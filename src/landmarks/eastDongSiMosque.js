import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {pitchRoof} from './palaceChaofang.js'
import {templeRoof,stoneStairs} from './eastNorthTemple.js'
import {glyph} from './palaceChangyin.js'
import {northCourt} from './eastJingShanDetail.js'

// Dongsi Mosque. © OpenStreetMap contributors (ODbL), gardens7/1_-1,
// Beijing-3, June and December 2025. The 13.3 m reported for the small
// entrance is inconsistent with the east frontage. Treat the separate
// square call tower inside the court as the high point. Heights, timber
// ornament, upper windows and the side courts are inferred.
// https://map.baidu.com/?panotype=street&panoid=09002200121901271426247892K
// https://www.meipian.cn/5oa88t4w
// https://m.douban.com/note/831477998/
// https://www.toutiao.com/article/7651765306989232667/
// https://www.sohu.com/a/631707959_121124760
// https://baijiahao.baidu.com/s?id=1837968268204844100&wfr=spider&for=pc
const B='building',R='roof',W='wall',G='ground'
const stone=0xb8b6ac,brick=0x8f8b83,rust=0x8a372b,gold=0xcb9a53
const rows=[
  [22,1743.18,1006.77,24.45,8.55,-.041,4.11,1.78,7,[1,5]],
  [23,1752.28,985.13,17.92,8.501,1.554,0],
  [134,1687.64,974.47,6.91,8.4,-.018,3.752,1.44,2,[0]],
  [135,1713.48,977.18,5.966,4.001,1.672,3.435,1.044,2,[0]],
  [136,1728.32,962.05,5.811,4.278,-.174,3.301,1.145,2,[1]],
  [137,1710.59,988.51,7.661,7.812,-.042,0],
  [138,1709.14,1010.14,29.113,7.539,-.041,4.347,1.775,9,[1,4,7]],
  [139,1681.01,994.29,4.041,4.03,.368,0],
  [140,1698.53,992.01,11.547,6.208,1.64,0],
  [141,1665.47,985.91,26.31,21.558,1.598,0],
  [142,1673.86,1008,21.69,5.421,-.019,3.821,1.147,6,[1,4]]
]
export const eastDongSiMosqueTrees=[
  [1690.753,987.113,13.04,5.047],
  [1718.219,995.624,9.78,3.654],
  [1748.211,997.334,8.13,3.172]
]
// The mosque uses grey ridge tiles and upturned ridges. Keep the relief
// of the eaves, with dark ceramic end caps in place of palace finials.
function greyRoof(f,w,d,h,rise,top,b=0,spire=false,gable=false){
  const ridge=0x686a67,cap=0x7c7b75
  const edge={
    ...f,
    grid:(mat,rows,...args)=>mat==='ridge'?f.grid('plain',rows,ridge,R):f.grid(mat,rows,...args),
    quad:(mat,pts,col,...args)=>f.quad(mat,pts,col===0xe6a943||col===0xeabb5c?cap:col,...args),
    drum:(mat,x,n,z,r,s,l)=>f.drum('plain',x,n,z,r,s,l,ridge,R,16),
    block:(mat,x,n,z,w,d,H,col,...args)=>f.block(mat==='ridge'?'plain':mat,x,n,z,w,d,H,
      mat==='ridge'?ridge:col===0xf0b957||col===0xdd9e4e?cap:col,...args),
    figure:()=>{}
  }
  templeRoof(edge,w,d,h,rise,'grey',top,b,spire,gable)
  if(spire||b)return
  for(const k of signs){
    const tip=k*(top/2+.167)
    f.block('plain',tip,0,h+rise+.348,.484,.664,.384,ridge,R)
    f.band('plain',[tip,0,h+rise+.611],[tip+k*.364,0,h+rise+.974],.239,cap,R)
  }
}
function column(f,u,v,z,h,r){
  f.drum('base',u,v,z,r*1.45,r*1.38,.123,stone,B,12)
  f.drum('plain',u,v,z+.123,r,r*.862,h-.123,rust,B,16)
  for(const d of [.127,h-.199])f.drum('plain',u,v,z+d,r*1.049,r*1.047,.043,0x643326,B,16)
}
function lintel(f,w,v,z,bays){
  f.block('eastFrieze',0,v,z-.456,w,.536,.52,0xf7ebd0,B,w/bays)
  for(const k of [-.381,-.089])f.block('plain',0,v-.284,z+k,w,.085,.045,gold,B)
  for(let i=0;i<=bays;i++){
    const u=(i/bays-.5)*(w-.438)
    for(let j=0;j<3;j++){
      const l=.471+.29*j
      f.block('plain',u,v,z-.617+j*.169,l,l*.828,.144,j===1?0x2a6470:0x395942,B)
      f.block('plain',u,v-l*.421,z-.559+j*.169,l*.813,.033,.031,gold,B)
    }
  }
  const count=Math.ceil(w/.29)
  for(let j=0;j<count;j++){
    const u=((j+.5)/count-.5)*w
    f.block('plain',u,v-.35,z-.011,.129,1.198,.142,0x802f26,B)
    f.block('plain',u,v-.954,z+.003,.076,.029,.086,gold,B)
  }
}
function gate(shop){
  const f=frame(shop,1752.28,985.13,1.554)
  f.block('slab',0,-.198,.082,17.811,8.231,.368,stone,G,1.117)
  for(const k of signs){
    const u=5.352*k
    f.block('eastMasonry',u,.285,.45,6.41,4.316,4.054,brick,W,2.37)
    f.block('base',u,-1.866,.45,6.42,.23,.67,0x757671,W,1.752)
    f.block('eastTimber',k*1.016,-1.849,.463,2.015,.234,3.417,0x792921,B,1.368)
    f.block('plain',k*.147,-1.986,1.977,.114,.055,.238,0x906b36,B)
    f.block('plain',k*2.103,-2.092,.45,.36,.442,3.747,rust,B)
    f.block('plain',k*2.038,-2.322,.802,.063,.032,3.047,gold,B)
    for(const x of [4.245,6.625]){
      f.quad('plain',[[k*x,-1.899,2.118],[k*x+.493,-1.899,2.616],
        [k*x,-1.899,3.114],[k*x-.493,-1.899,2.616]],0xe0dace,B)
      f.block('plain',k*x,-1.929,2.46,.104,.043,.288,gold,B)
    }
    for(const x of [2.492,7.522])column(f,k*x,-3.22,.45,4.002,.189)
    f.block('eastMasonry',k*8.546,0,.432,.379,7.648,4.173,brick,W,2.054)
    f.block('base',k*8.565,-3.763,.427,.603,.556,4.085,stone,W,1.251)
  }
  f.block('plain',0,-1.973,3.788,4.401,.546,.623,rust,B)
  f.block('base',5.531,-1.946,1.241,2.328,.151,.865,0xe9dfca,B,1.64)
  glyph(f,5.531,-2.029,1.627,1.85,.251,'东四清真寺',0x393027)
  lintel(f,15.493,-3.212,4.516,3)
  pitchRoof(f,17.934,8.547,4.616,6.79)
  stoneStairs(f,0,-4.316,6.086,.429)
  f.block('path',0,-6.419,.089,18.542,4.223,0,0xbab5a7,G,1.427)
}
function passage(f,v){
  const r=1.199,y=1.991,H=4.25
  for(const k of signs){
    f.block('eastMasonry',k*2.319,v,.193,2.242,.295,H-.193,brick,W,1.892)
    f.block('base',k*1.308,v-.116,.193,.235,.256,y-.193,0xf0ebdf,B,1.468)
    f.block('base',k*2.395,v-.127,.193,1.989,.26,.211,stone,W,1.268)
  }
  const arc=(t,q,d)=>[q*Math.cos(t),v+d,y+q*Math.sin(t)]
  for(let j=0;j<24;j++){
    const a=j*Math.PI/24,b=(j+1)*Math.PI/24
    const p=arc(a,r,-.15),q=arc(b,r,-.15)
    f.quad('eastMasonry',[p,q,[q[0],v-.15,H],[p[0],v-.15,H]],brick,W,.14,.842)
    f.quad('plain',[arc(a,r,-.271),arc(b,r,-.271),arc(b,r+.241,-.271),arc(a,r+.241,-.271)],0xe4e1d8,B)
    f.quad('plain',[arc(a,r,-.271),arc(b,r,-.271),arc(b,r,.147),arc(a,r,.147)],stone,B)
  }
}
function tower(shop){
  const f=frame(shop,1710.59,988.51,1.529)
  f.block('slab',0,0,.08,7.115,7.181,.113,0xb7b5ac,G,1.316)
  for(const k of signs){
    passage(frame(f,0,0,k===1?Math.PI:0),-3.254)
    f.block('eastMasonry',k*3.252,0,.193,.353,6.276,4.041,brick,W,1.724)
    f.block('plain',k*3.366,0,1.239,.252,6.326,.116,stone,W)
    for(const u of signs)f.block('plain',u*2.415,k*3.384,1.239,1.99,.174,.117,stone,W)
  }
  for(let j=0;j<4;j++){
    const g=frame(f,0,0,j*Math.PI/2)
    lintel(g,6.669,-3.179,4.697,3)
    lintel(g,5.276,-2.326,9.159,3)
    g.block('plain',0,-2.398,6.134,4.774,.218,.421,0x97372c,W)
    for(let t=0;t<=10;t++)g.block('plain',(t-5)*.426,-2.387,6.522,.077,.107,.396,rust,B)
    for(const z of [6.399,6.947])g.block('plain',0,-2.387,z,4.669,.133,.115,rust,B)
    column(g,2.355,-2.355,6.106,3.05,.152)
    column(g,1.241,-2.355,6.106,3.05,.117)
  }
  f.block('base',0,0,4.167,6.882,6.889,.527,0x8c8375,B,1.813)
  greyRoof(f,8.041,8.031,4.768,1.294,5.095,5.087)
  f.block('plain',0,0,5.959,5.13,5.126,.216,0x923f31,B)
  greyRoof(f,7.624,7.611,9.322,2.521,4.139,0,false,true)
}
function hall(shop){
  const f=frame(shop,1669.374,985.937,1.598)
  f.block('base',0,0,.068,25.039,13.64,.692,0xbdb8a8,B,1.716)
  f.block('eastMasonry',0,1.347,.76,24.339,10.038,6.437,brick,W,2.438)
  f.block('eastTimber',0,-3.774,.765,17.86,.291,6.378,0x7c2d24,B,1.736)
  for(const i of [-1,0,1]){
    const u=i*5.738
    f.block('plain',u,-3.969,.812,5.297,.21,4.937,0x321d1b,B)
    for(let j=0;j<4;j++){
      const v=u+(j-1.5)*1.249
      f.block('door',v,-4.121,.833,1.202,.152,4.853,0x894336,B,1.77)
      f.block('plain',v,-4.218,1.127,1.043,.039,1.448,0x6a2b23,B)
      f.block('lattice',v,-4.21,2.778,1.037,.078,2.565,0xa65c46,B,.878)
    }
    for(const k of signs)f.drum('plain',u+k*.186,-4.312,2.257,.068,.067,.187,gold,B,10)
  }
  for(const k of signs){
    f.block('lime',k*10.239,-3.909,.772,3.721,.27,6.391,0xe3ded2,W,2.5)
    f.block('base',k*10.215,-4.117,.762,3.781,.223,1.392,0x818383,W,1.844)
    for(const u of [2.869,8.607])column(f,u*k,-5.652,.76,6.41,.276)
  }
  lintel(f,17.711,-5.645,7.023,3)
  f.block('plain',0,-5.807,6.219,3.826,.325,.697,0x36302c,B)
  f.block('plain',0,-5.984,6.274,3.662,.046,.558,0x242e38,B)
  greyRoof(f,25.923,14.107,7.228,3.718,15.769,0,false,true)
  const rear=frame(f,0,10.731,0)
  rear.block('base',0,0,.069,15.783,7.561,.669,0xb4af9f,B,1.874)
  rear.block('eastMasonry',0,0,.738,15.328,7.201,5.787,brick,W,1.993)
  greyRoof(rear,16.224,7.709,6.524,2.39,10.704,0,false,true)
  stoneStairs(f,0,-6.817,7.518,.722)
}
function innerDoor(shop){
  const f=frame(shop,1698.53,992.01,1.64)
  f.block('base',0,0,.083,11.299,6.075,.356,stone,B,1.387)
  f.block('eastMasonry',0,.35,.439,10.947,3.308,3.601,brick,W,1.53)
  f.block('plain',0,-1.351,.441,10.781,.22,3.296,0x362520,B)
  for(const k of signs){
    f.block('eastTimber',k*.934,-1.518,.444,1.818,.191,3.157,0x6e856e,B,1.302)
    for(const u of [2.589,3.673,4.757]){
      f.block('door',u*k,-1.531,.457,1.042,.198,3.119,0x743f30,B)
      f.block('lattice',u*k,-1.657,1.622,.893,.12,1.697,0xb29375,B,.652)
    }
    for(const u of [1.73,5.165])column(f,u*k,-2.157,.439,3.497,.14)
  }
  lintel(f,10.789,-2.156,3.892,3)
  pitchRoof(f,11.624,6.292,4.072,6.475)
  stoneStairs(f,0,-3.111,4.188,.416)
}
function forecourt(shop){
  const f=frame(shop,1729.089,986.456,-.051)
  f.block('path',0,0,.096,37.274,21.178,0,0xc3bfae,G,1.22)
  for(const k of signs){
    const g=frame(f,.9,k*12.404,k>0?0:Math.PI)
    g.block('base',0,0,.083,28.467,4.058,.332,stone,B,1.123)
    g.block('lime',0,0,.415,28.24,3.937,3.984,0xe5e0d5,W,2.696)
    g.block('plain',0,-2.028,3.386,28.271,.184,.151,0x797970,W)
    g.block('plain',0,0,4.399,28.638,4.213,.215,0x63635d,R)
    for(let j=-4;j<=4;j++){
      const u=j*3.096
      g.block('eastTimber',u,-2.013,.447,2.132,.243,2.846,0x814332,B,1.07)
      for(const t of signs)g.block('lattice',u+t*.514,-2.139,j===0?.484:1.211,.898,.096,j===0?2.676:1.949,0x6e9082,B,.752)
      g.block('base',u-1.537,-2.113,.436,.31,.371,3.988,0xafada3,W,1.376)
      g.block('plain',u,-2.037,3.698,2.582,.194,.517,0xe7e3dc,W)
      if(j===0||j%2===0)continue
      g.block('base',u,-2.936,.115,1.882,.81,.449,0x978065,B,1.421)
      g.block('plain',u,-2.94,.561,1.73,.69,.447,0x466140,G)
    }
  }
  for(const [x,n,w,d]of [[1686.113,987.922,18.423,23.712],[1703.95,990.331,5.823,22.184]]){
    shop.block('path',x,n,.091,w,d,0,0xb2aca0,G,1.352)
  }
  const t=frame(shop,1690.753,987.113,.064)
  t.drum('base',0,0,.081,2.243,2.279,.433,0xa5a298,G,8)
  t.drum('plain',0,0,.514,2.043,2.041,.036,0x495b34,G,8)
  const b=frame(shop,1681.01,994.29,.368)
  b.block('base',0,0,.097,3.661,3.643,.449,stone,B,1.059)
  for(const x of signs)for(const n of signs)column(b,x*1.309,n*1.306,.546,2.666,.105)
  greyRoof(b,4.192,4.166,3.229,1.727,.168,0,true)
}
export function buildEastDongSiMosque(shop){
  northCourt(shop,rows,[],[],[],[])
  gate(shop)
  forecourt(shop)
  tower(shop)
  innerDoor(shop)
  hall(shop)
}
