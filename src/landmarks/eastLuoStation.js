import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {pitchRoof} from './palaceChaofang.js'
import {glyph} from './palaceChangyin.js'

// Nanluoguxiang. The two long survey rectangles include the underground
// platforms. Locate the individual street exits using the OSM nodes instead.
// https://www.openstreetmap.org/node/4400766338
// https://www.openstreetmap.org/node/4400766339
// https://www.openstreetmap.org/node/4400766340
// https://www.openstreetmap.org/node/4400766341
// https://baike.sogou.com/v75298955.htm
// http://mt.sohu.com/20150920/n421632706.shtml
// https://cj.sina.com.cn/articles/view/1617264814/606580ae02001qmtr
// The count and orientation of the rear windows are approximate.
const B='building',W='wall',R='roof',G='ground'
export function subwayExit(shop,x,n,a,label,side){
  const c=Math.cos(a),s=Math.sin(a),f=frame(shop,x,n,a)
  const move=(u,y)=>frame(shop,x+c*u-s*y,n+s*u+c*y,a)
  f.block('slab',0,.393,.077,9.541,5.528,0,0xb9b9b0,G,1.734)
  f.block('base',0,3.398,.086,8.426,6.786,4.445,0xa5a19c,W,1.234)
  f.block('plain',0,0,.13,8.468,.413,.783,0x918e88,B)
  for(let i=0;i<3;i++)f.block('slab',0,-.922+i*.156,.082+.169*i,
    6.237,2.227-.312*i,.169,0xb6afa1,B,1.891)
  f.block('plain',0,-.178,.588,5.016,.139,3.174,0x242525,B)
  for(const k of signs){
    f.block('plain',k*2.836,-.248,.593,.731,.622,3.448,0x8e3126,B)
    f.block('plain',k*2.384,-.371,.593,.319,.274,2.918,0x5f2220,B)
    f.block('plain',k*3.118,-.201,3.736,1.103,.576,.383,0x9b4133,B)
    f.block('plain',k*2.823,-1.068,.617,.072,1.707,.095,0xc3bca9,B)
    for(let j=0;j<3;j++)f.block('plain',k*2.823,-.424-j*.627,.477-j*.162,.063,.076,.803,0xc3bca9,B)
  }
  f.block('plain',0,-.279,3.379,6.136,.631,.817,0x9f3828,B)
  f.block('plain',0,-.637,3.463,5.692,.151,.613,0x303638,B)
  glyph(f,0,-.733,3.784,4.745,.439,'南锣鼓巷站 '+label+'口',0xf1eee6)
  f.block('plain',0,3.418,4.404,8.796,7.318,.194,0x585955,R)
  pitchRoof(move(0,3.398),8.798,7.248,4.658,5.788)
  if(side){
    const u=10.444*side
    f.block('base',u,3.598,.081,12.372,6.284,3.574,0xa9a69e,W,1.329)
    f.block('plain',u,.434,.072,12.376,.274,.552,0x969590,B)
    for(let i=0;i<4;i++){
      const v=u+(i-1.5)*2.739
      f.block('plain',v,.317,1.18,1.829,.194,1.681,0xded9c9,B)
      f.block('plain',v,.198,1.304,1.583,.112,1.428,0x324143,B)
      for(const k of signs)for(const t of signs)f.block('plain',v+k*.741,.117,1.913+t*.638,.328,.13,.322,0xded9c9,B)
    }
    pitchRoof(move(u,3.598),12.641,6.696,3.823,4.882)
  }
  const post=move(-4.384,-.851)
  post.block('plain',0,0,.086,.683,.553,3.343,0x20436a,B)
  post.block('plain',0,0,3.429,.831,.634,.843,0x284265,B)
  glyph(post,0,-.339,3.847,.58,.537,'地铁',0xf6f6e6)
  glyph(post,0,-.289,2.811,.469,.504,label,0xf6f6e6)
}
