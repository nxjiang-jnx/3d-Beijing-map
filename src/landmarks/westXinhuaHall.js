import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'

// 北京音乐厅. The northern entrance has six columns in front of the
// glass wall, a shallow curved glass canopy and a registration panel.
// https://www.bjconcerthall.cn/bjyyt/gywm/Jump.shtml
// https://www.bjconcerthall.cn/bjyyt/xhtml/img/intro_img01.jpg
// https://baike.baidu.com/item/北京音乐厅/850028
// The 9.4 m source reading is below the facade height suggested by
// the glass divisions and entrance scale. Upper elevation approximate.
const B='building',R='roof',metal=0xb4b4ad,stone=0xbcbdbb,iron=0x535c60
const both=[-1,1],blue=0x416270
export function concertHall(shop){
  const g=frame(shop,-1287.042,-772.647,Math.PI-.031)
  g.block('plain',0,27.697,.16,27.914,44.793,18.397,stone,B)
  g.block('plain',0,27.812,18.557,28.168,44.321,.706,0x909691,R)
  g.block('plain',0,28.657,19.263,24.375,41.485,.289,0x767c7c,R)
  g.block('plain',0,27.019,19.552,20.718,35.902,.115,0x656c6d,R)
  for(let i=-4;i<=4;i++)g.block('plain',i*2.424,28.606,19.667,.071,37.314,.124,0x929897,R)
  g.block('plain',0,55.063,.13,27.601,10.574,13.633,0xb5b3ac,B)
  g.block('plain',0,55.073,13.763,27.86,10.713,.438,0x969592,R)
  const annex=frame(g,16.932,37.438,-Math.PI/2)
  annex.block('plain',0,0,.146,30.266,5.433,9.681,0xa3a59f,B)
  annex.block('plain',0,0,9.827,30.577,5.696,.289,0x7e8384,R)
  for(let j=-4;j<=4;j++)for(const z of [1.122,5.386])
    annex.block('plain',j*3.196,-2.761,z,2.499,.108,2.697,blue,B)
  for(const k of both){
    const side=frame(g,13.957*k,25.72,k*Math.PI/2)
    side.block('plain',0,0,.872,41.132,.117,3.107,0x566570,B)
    for(let j=-8;j<=8;j++){
      const x=2.402*j
      side.block('plain',x,-.103,.525,.147,.146,3.552,metal,B)
      side.band('plain',[x-.019,-.033,4.107],[x+.019,-.033,4.107],14.123,0x949995,B)
    }
    for(let j=0;j<=5;j++)side.block('plain',0,-.056,4.141+j*2.793,40.952,.083,.043,0x8d9595,B)
    side.block('plain',0,-.125,3.976,41.291,.536,.293,iron,B)
  }
  // The curtain wall returns around each corner. Narrow and wide
  // mullions occupy separate depth planes in front of the glass.
  const face=frame(g,0,4.896,0)
  // Street photograph from June 2017. Reflective blue panels are
  // divided by a fine dark steel secondary frame behind the columns.
  const glass=[0x303f4e,0x35465a,0x42607a,0x496987,0x506e90,0x577a9f,0x5b7fa5]
  for(let i=-9;i<=9;i++){
    const depth=.397-.367*(i/9)**2
    for(let j=0;j<7;j++){
      const tone=glass[j]-(i%3===1?0x030303:0)-(Math.abs(i)>7?0x0c0b08:0)
      const z=.368+j*2.137
      face.block('plain',i*1.484,.007-depth,z,1.486,.113,2.138,tone,B)
      face.block('plain',i*1.484,-.083-depth,z,1.493,.076,.079,0x232f3b,B)
    }
    face.block('plain',i*1.484-.741,-.081-depth,.368,.067,.103,14.943,0x293544,B)
    if(i%3===2||i%3===-1)face.block('plain',i*1.484-.741,-.213-depth,.368,.267,.382,14.991,0x222934,B)
  }
  for(const k of both)face.block('plain',k*14.054,1.949,.157,.164,4.218,15.229,blue,B)
  for(const k of both)for(let j=0;j<=24;j++)
    face.block('plain',k*12.456,-.496,3.566+j*.479,3.201,.849,.088,0x353d44,B)
  for(let j=0;j<=4;j++)face.block('plain',0,-.674,13.394+j*.425,27.976,1.148,.115,iron,B)
  const vestibule=frame(face,0,-1.214,0)
  vestibule.block('plain',0,.138,.389,12.519,1.335,3.887,0x263443,B)
  for(let i=-2;i<=2;i++){
    const a=i*2.329
    vestibule.block('plain',a,-.494,3.117,2.143,.314,1.073,0x5b6671,B)
    for(const s of both){
      vestibule.block('plain',a+s*1.135,-.609,.428,.124,.193,3.829,0x262c38,B)
      vestibule.block('plain',a+s*.551,-.549,.517,1.018,.113,2.424,i%2?0x36404a:0x36424e,B)
      vestibule.block('plain',a+s*.162,-.699,1.413,.073,.193,.879,metal,B)
    }
    vestibule.block('plain',a,-.696,2.978,2.299,.169,.128,0x202834,B)
  }
  vestibule.block('plain',0,-.013,4.255,12.81,2.136,.413,0x1b2835,B)
  for(const s of both)vestibule.block('plain',s*6.117,.003,.402,.391,1.91,3.867,0x25303a,B)
  for(const k of both)for(const j of [1,3,5]){
    const x=k*2.313*j
    face.drum('plain',x,-3.312,.317,.223,.211,15.194,metal,B,14)
    face.drum('plain',x,-3.312,.199,.363,.278,.319,iron,B,14)
    face.block('plain',x,-2.645,15.456,.331,5.873,.384,iron,B)
  }
  // Curved open web canopy, intermediate rails and crossed bracing.
  const cap=(s,t)=>[s*(14.239+t*1.332),-.092-6.134*t,15.694+.856*(1-s*s)]
  for(let i=0;i<16;i++){
    const s=i/8-1,u=(i+1)/8-1
    for(let j=0;j<=8;j++){
      const a=cap(s,j/8),b=cap(u,j/8)
      face.band('plain',a,b,j===8?.243:.093,iron,R)
      if(j===8)continue
      const c=cap(u,(j+1)/8),d=cap(s,(j+1)/8)
      face.quad('plain',[a,b,c,d],i%3===0?0x9fbec5:0xa6c2ca,R)
      if(i%2===0||i===15)face.band('plain',a,d,.179,iron,R)
      if(j===1||j===6)face.band('plain',i%2?a:b,i%2?c:d,.082,iron,R)
    }
    if(i%2===0){
      const [x,n,z]=cap(s,.297)
      face.block('plain',x,n,15.435,.137,.183,z-15.285,iron,R)
    }
  }
  face.band('plain',cap(1,0),cap(1,1),.204,iron,R)
  const outer=frame(g,0,-13.827,0)
  for(const k of both){
    outer.block('plain',k*9.489,0,.164,11.873,.268,.322,0x796358,'wall')
    for(let j=0;j<42;j++){
      const x=k*(3.641+j*.282)
      outer.block('plain',x,0,.461,.052,.063,1.843,0x292826,'wall')
      outer.drum('plain',x,0,2.302,.079,.014,.159,iron,'wall',6)
    }
    for(const y of [.648,1.984])outer.block('plain',k*9.477,0,y,11.867,.136,.081,0x282521,'wall')
    for(const j of [3.517,9.498,15.429]){
      outer.block('plain',k*j,0,.139,.224,.24,2.638,0x302f2e,'wall')
      outer.drum('plain',k*j,0,2.766,.328,.261,.341,0xf4ebcf,B,12)
    }
    for(let j=0;j<12;j++){
      const x=k*(4.036+j*.959)
      outer.block('plain',x,-.311,.154,.894,.277,.329,0x765140,'wall')
      outer.block('plain',x,-.311,.483,.887,.228,.147,0x556b48,'green')
      for(let l=0;l<3;l++)outer.drum('plain',x-.226+l*.188,-.34,.608,.049,.063,.089,l===1?0x9c3330:0x708445,'green',5)
    }
  }
  for(let j=0;j<3;j++)outer.drum('plain',-10.411-j*2.214,4.13,.21,.067,.047,12.122+j%2*.883,metal,B,9)
  // Open retractable gate parked beside the eastern fence post.
  for(let i=0;i<7;i++){
    const x=-3.347+i*.226
    outer.block('plain',x,-.046,.241,.058,.103,1.31,metal,'wall')
    for(const s of both)outer.band('plain',[x,.148*s,.373],[x+.413,.148*s,1.347],.074,metal,'wall')
    outer.drum('plain',x,-.034,.162,.109,.106,.14,iron,'wall',6)
  }
  g.block('court',0,-6.619,.137,29.083,14.354,.029,0xbeb8b1,'ground',1.289)
  for(let j=-4;j<=4;j++)g.block('plain',j*3.062,-6.612,.166,.135,14.302,.011,0x948d86,'ground')
  g.block('plain',0,7.371,15.485,27.572,5.731,3.479,0x78828a,B)
  glyph(g,.815,4.426,17.985,9.838,1.069,'北京音乐厅',0xeae0d0)
  glyph(g,.815,4.42,16.986,12.116,.447,'BEIJING CONCERT HALL',0xe6e7e3)
  g.drum('plain',-5.588,4.397,17.135,.429,.379,1.194,0xae3d39,B,9)
  for(let j=0;j<3;j++)g.block('slab',0,2.487-.609*j,.104,26.87,4.956,.354-j*.084,paleStone,B,1.73)
}
const paleStone=0xc7c4b8
