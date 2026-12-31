import {frame} from './palaceCining.js'
import {hip} from './westCoreRooms.js'
import {glyph} from './palaceChangyin.js'

// 正乙祠戏楼. Footprints 271 and 273, OSM 1545745086 and 1545745088.
// Gate reference, five steps, guardian lions, two red columns and an
// inset double leaf panel. The masonry, carvings and plaques are sketches.
// https://baike.baidu.com/item/正乙祠/5883346
// https://bkimg.cdn.bcebos.com/pic/14ce36d3d539b6003af3dcc0b508222ac65c10381909
// https://whlyj.beijing.gov.cn/zwgk/xwzx/hycz/202205/t20220513_2709083.html
// The aerial does not resolve the hidden side elevations.
const B='building',R='roof',W='wall',red=0x8f271e,brass=0xdca958
const slate=0x55595d,sides=[-1,1],pale=0xc3c0b7,teal=0x295653

function lion(g){
  const stone=0xb3b0a7
  g.block('base',0,0,.112,.786,.931,.354,stone,B)
  g.block('plain',0,0,.466,.719,.875,.118,pale,B)
  function round(x,y,z,w,d,h,col=stone){
    const p=(i,j)=>{
      const a=Math.PI*i/10-Math.PI/2,b=Math.PI*j/8
      return [x+w*Math.cos(a)*Math.cos(b),y+d*Math.cos(a)*Math.sin(b),z+h*Math.sin(a)]
    }
    for(let i=0;i<10;i++)for(let j=0;j<16;j++)g.quad('plain',[p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],col,B)
  }
  round(0,.089,.858,.278,.293,.359)
  round(0,-.119,1.214,.279,.288,.287)
  for(const k of sides){
    round(k*.142,-.154,.78,.099,.102,.226)
    round(k*.174,-.238,.63,.121,.136,.069)
    round(k*.131,-.335,1.247,.088,.054,.056,0x85847e)
    round(k*.183,-.078,1.404,.092,.104,.11)
  }
  round(0,-.396,1.15,.174,.085,.095,pale)
  round(0,-.455,1.19,.074,.064,.05,0x87877f)
  for(let i=0;i<11;i++){
    const a=Math.PI*i/10
    round(.276*Math.cos(a),-.128,1.223+.261*Math.sin(a),.077,.103,.073)
  }
}

function tiles(g,w,d,h,rise){
  const a=w/2,b=d/2
  for(const k of sides){
    const pt=(s,t)=>[a*s,k*b*(1-t),h+rise*t*(.652+.348*t)]
    for(let i=0;i<4;i++){
      const t=i/4,u=(i+1)/4
      g.quad('liuli',[pt(-1,t),pt(1,t),pt(1,u),pt(-1,u)],slate,R,w/2.42,d/6.4,0,t*d/1.6)
      for(const s of sides)g.band('plain',pt(s,t),pt(s,u),.158,0x666366,R)
    }
    g.face('plain',[[a*k,-b,h],[a*k,b,h],[a*k,0,h+rise]],0x858484,W)
    g.block('plain',0,k*b,h-.116,w,.169,.121,0x753d32,B)
    g.block('plain',a*k,0,h+rise,.278,.386,.332,0x737372,R)
  }
  g.block('plain',0,0,h+rise-.05,w+.258,.233,.185,0x636361,R)
  const count=Math.ceil(w/.215)
  for(let j=0;j<count;j++){
    const x=w*((j+.5)/count-.5)
    g.block('plain',x,-b+.109,h-.172,.086,.438,.109,j%2?teal:0x875136,B)
    g.block('plain',x,-b-.018,h-.027,.121,.197,.103,slate,R)
  }
}

function frontage(g,left,right){
  const width=right-left,x=(left+right)/2
  g.block('plain',x,.217,.121,width,4.599,3.802,0x999b9c,W)
  g.quad('path',[[left,-2.092,.343],[right,-2.092,.343],[right,-2.092,3.918],[left,-2.092,3.918]],
    0xb1bdc3,W,width/.346,3.575/.113)
  g.block('plain',x,-2.119,.126,width,.178,.412,0x858682,W)
  const count=Math.max(1,Math.round(width/3.692))
  for(let i=0;i<count;i++){
    const u=left+width*(i+.5)/count
    g.block('plain',u,-2.135,3.082,.937,.127,.511,0x533734,B)
    g.block('lattice',u,-2.206,3.129,.838,.035,.421,0x47605c,B)
    for(let j=-2;j<=2;j++)g.block('plain',u+j*.137,-2.23,3.118,.022,.039,.419,0x374541,B)
  }
  tiles(frame(g,x,0,0),width,5.52,3.912,1.393)
}

export function zhengyici(shop){
  const f=frame(shop,-1026.992,-1640.509,Math.PI-.0923)
  f.block('base',0,0,.106,18.451,22.924,.579,0x98958e,B,1.98)
  f.block('plain',0,0,.685,17.889,22.217,6.106,0x989a96,W)
  for(const k of sides){
    for(let i=-3;i<=3;i++){
      const x=2.408*i
      f.block('plain',x,k*11.123,1.249,1.922,.145,2.554,0x664239,B)
      f.block('lattice',x,k*11.217,4.416,1.823,.098,1.438,0x654438,B)
    }
    f.block('plain',0,k*11.211,4.01,18.264,.562,.294,0x784328,B)
    for(let j=-4;j<=4;j++)f.block('plain',k*8.987,j*2.312,4.57,.147,1.371,1.221,0x64423b,B)
  }
  hip(f,18.112,23.017,9.893,3.124,0x5f6263)
  f.block('plain',0,0,9.821,5.126,.367,.256,0x5d5d5c,R)

  // North-facing entrance, behind the line of the two masonry wings.
  const g=frame(shop,-1027.473,-1621.587,Math.PI-.06532)
  frontage(g,-28.012,-2.017)
  frontage(g,2.017,10.014)
  g.block('slab',0,.654,.115,4.638,4.671,.847,pale,B,1.167)
  for(let j=0;j<5;j++)g.block('slab',0,-1.949-j*.315,.109,2.612,.617,.848-j*.166,pale,B)
  for(const k of sides){
    g.block('base',k*1.891,0,.131,.477,4.497,3.984,0xa7a8a4,W,1.101)
    g.drum('plain',k*1.58,-1.962,.941,.124,.119,3.226,red,B,12)
    g.block('plain',k*.835,.17,.942,1.668,.222,2.924,red,B)
    g.block('bronze',k*.123,.039,2.14,.095,.093,.138,brass,B)
    for(let j=-1;j<=1;j++)g.block('plain',k*(.825+j*.41),.032,3.593,.092,.069,.098,brass,B)
    g.block('plain',k*1.53,-1.66,.101,.352,1.812,.842,0xaca99d,B)
    lion(frame(g,k*1.664,-3.363,0))
    const lantern=frame(g,k*1.082,-1.769,0)
    lantern.drum('plain',0,0,3.112,.152,.19,.562,0xbd3d27,B,13)
    for(const h of [3.043,3.672])lantern.drum('plain',0,0,h,.141,.144,.066,brass,B,10)
    g.block('plain',k*2.697,-2.205,1.683,.769,.073,.584,0xae8150,B)
    g.block('plain',k*3.596,-2.212,1.728,.74,.069,.47,k>0?0x696560:0xb28b55,B)
  }
  g.block('plain',0,0,3.867,3.78,4.381,.286,0x7a2a20,B)
  g.block('plain',0,-2.227,3.899,3.804,.174,.184,teal,B)
  g.block('plain',0,-2.324,4.008,3.957,.068,.051,brass,B)
  tiles(g,4.288,5.847,4.16,1.456)
  glyph(g,-2.693,-2.254,2.014,.651,.115,'正乙祠戏楼',0x573723)
}
