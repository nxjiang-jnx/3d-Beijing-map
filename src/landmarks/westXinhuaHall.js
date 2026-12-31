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
  face.block('plain',0,1.755,.15,28.004,3.843,15.21,blue,B)
  for(let j=-9;j<=9;j++){
    const x=j*1.483
    face.block('plain',x,-.211,.333,j%3?.072:.147,.134,15.153,j%3?iron:metal,B)
  }
  for(let i=0;i<=12;i++){
    const y=.387+i*1.239
    face.block('plain',0,-.215,y,28.092,.172,i%3?.063:.156,iron,B)
    if(i%3===0)face.block('plain',0,-.289,y+.076,28.132,.073,.059,metal,B)
    for(const k of both)face.block('plain',k*13.991,1.571,y,.152,3.637,.109,iron,B)
  }
  face.block('plain',0,-.277,.429,13.801,.309,3.581,0x434e53,B)
  for(let i=-4;i<=4;i++)face.block('plain',i*1.581,-.488,.432,.078,.157,3.592,metal,B)
  for(let i=-2;i<=2;i++)for(const s of both)
    face.block('plain',i*2.892+s*.229,-.638,1.438,.061,.179,.795,metal,B)
  for(const k of both)for(const j of [1,3,5]){
    const x=k*2.313*j
    face.drum('plain',x,-3.312,.317,.223,.211,15.194,metal,B,14)
    face.drum('plain',x,-3.312,.199,.363,.278,.319,iron,B,14)
    face.block('plain',x,-2.645,15.456,.331,5.873,.384,iron,B)
  }
  const cap=(s,t)=>[s*15.507,-.092-5.264*t,15.751+.531*(1-s*s)]
  for(let i=0;i<18;i++){
    const s=i/9-1,u=(i+1)/9-1
    face.quad('plain',[cap(s,0),cap(u,0),cap(u,1),cap(s,1)],0x8ba5a8,R)
    face.band('plain',cap(s,1),cap(u,1),.266,iron,R)
    face.band('plain',cap(s,0),cap(s,1),.114,metal,R)
  }
  g.block('plain',0,7.371,15.485,27.572,5.731,3.479,0x78828a,B)
  glyph(g,.815,4.426,17.985,9.838,1.069,'北京音乐厅',0xeae0d0)
  glyph(g,.815,4.42,16.986,12.116,.447,'BEIJING CONCERT HALL',0xe6e7e3)
  g.drum('plain',-5.588,4.397,17.135,.429,.379,1.194,0xae3d39,B,9)
  for(let j=0;j<3;j++)g.block('slab',0,2.487-.609*j,.104,26.87,4.956,.354-j*.084,paleStone,B,1.73)
}
const paleStone=0xc7c4b8
