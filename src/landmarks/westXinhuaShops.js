import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {wing} from './westCongressRooms.js'
import {fence} from './westXinhuaCourts.js'

// Street references viewed in memory. South market March 2020,
// restaurant west side and corner across Xinhua Street December 2022.
// Roof heights based on storey counts, facade detail at street level.
const B='building',R='roof',stone=0xc3b9ad,iron=0x5c5e59,both=[-1,1]
const pale=0xe1dbd0,bronze=0x84654b,metal=0x565956
function lamp(g,x,n,z){
  g.drum('plain',x,n,z,.219,.288,.238,0x9d3026,B,12)
  g.drum('plain',x,n,z+.238,.288,.173,.172,0xd8462e,B,12)
  for(const y of [-.093,.412])g.drum('plain',x,n,z+y,.121,.135,.085,0xd3a74d,B,10)
  g.drum('plain',x,n,z-.289,.036,.029,.208,0xb98937,B,8)
}
function canopy(g,x,n,z,w){
  g.quad('plain',[[x-w/2,n,z],[x+w/2,n,z],[x+w/2,n-1.164,z-.311],[x-w/2,n-1.164,z-.311]],0xa52d35,B)
  g.block('plain',x,n-1.162,z-.511,w,.094,.209,0x8c222d,B)
  for(const k of both)g.band('plain',[x+k*w*.5,n,z-.668],[x+k*w*.5,n-1.147,z-.484],.076,iron,B)
}
export function freshMarket(shop){
  const g=frame(shop,-1145.392,-1433.758,-.043)
  const row=(f,w,name,doors)=>{
    const bays=doors?3:4,d=w/bays
    f.block('plain',0,.31,.138,w,.681,5.714,0xb2aba2,B)
    f.block('plain',0,-.165,3.446,w,.671,.212,metal,B)
    f.block('plain',0,-.083,3.674,w,.492,2.106,0xb36b43,B)
    for(let j=0;j<=bays*12;j++)f.block('plain',w*(j/(bays*12)-.5),-.372,3.786,.083,.137,1.994,0x824629,B)
    f.block('plain',0,.132,5.79,w+.245,1.407,.178,pale,R)
    for(let j=0;j<=bays;j++)f.block('plain',d*(j-bays/2),-.286,.159,.293,.749,5.843,pale,B)
    for(let i=0;i<bays;i++){
      const x=d*(i+.5-bays/2),door=doors&&i===1
      f.block('plain',x,-.501,4.018,d-.808,.13,1.397,0xd1ccc4,B)
      f.block('plain',x,-.563,5.393,d-.692,.217,.117,0x787574,B)
      if(i===0&&name)glyph(f,x,-.59,4.778,d-.947,.524,name,0x5d392d)
      if(door)glyph(f,x,-.594,4.78,d*.604,.518,'菜市场',0x926e49)
      const v=door?.303:.687
      f.block('plain',x,-.114,v,d-.852,.257,2.713-v,door?0x272828:0x536366,B)
      for(const k of both){
        f.block('plain',x+k*(d/2-.474),-.155,v,.151,.429,2.883-v,iron,B)
        if(!door)lamp(f,x+k*d*.296,-.714,2.382)
      }
      f.block('plain',x,-.211,2.719,d-.743,.371,.201,metal,B)
      if(!door)f.block('plain',x,-.278,.535,d-.479,.483,.154,pale,B)
      canopy(f,x,-.231,3.368,d-.295)
    }
  }
  row(g,14.783,'和平门菜市场',true)
  row(frame(shop,-1126.072,-1435.016,-.015),20.19,'',false)
  row(frame(shop,-1101.512,-1435.503,-.031),26.115,'',false)
  for(let i=0;i<4;i++)g.block('slab',0,-.682-i*.32,.099,5.479,.371,.209-i*.053,stone,B,1.129)
}
export function cornerOffice(shop,[,id,h,p]){
  const low=id===467,H=low?18.364:30.561
  wing(shop,[id,H,p],low?5:8,0x92877a,0x7e807c,3)
  if(low)return
  const f=frame(shop,-1206.243,-1391.935,Math.PI/2-.008)
  f.block('plain',0,-.273,.157,44.722,.693,7.119,0x8d8273,B)
  for(let j=-3;j<=3;j++)f.block('plain',j*5.391,-.591,.216,.079,.101,7.061,0x695e54,B)
  const pier=(u,v,z,w,d,h,c)=>f.block('plain',u,v,z,w,d,h,c,B)
  for(let j=0;j<6;j++){
    const y=7.238+j*3.791
    for(let k=0;k<7;k++){
      const x=-19.477+k*6.461,step=k<4?-1.525:-.226
      pier(x,step+.383,y,6.49,2.023,3.784,0x958575)
      pier(x,step-.683,y+.086,6.513,.736,.263,0xbcafa2)
      pier(x,step-.691,y+1.027,4.631,.302,1.968,0x4a606d)
      for(let j=-2;j<=2;j++)pier(x+1.101*j,step-.887,y+1.024,.076,.107,2.018,0xb2aba3)
      pier(x,step-.906,y+2.296,4.611,.102,.093,0x9e9c90)
      pier(x+2.934,step-.851,y,.672,1.378,3.792,0x928373)
    }
  }
  for(const z of [7.09,29.842,30.479])pier(-9.631,-1.441,z,26.944,3.087,.437,0xbcae9d)
  f.drum('plain',4.281,.202,.143,2.63,2.63,30.581,0x8c7f71,B,24)
  for(let j=1;j<=8;j++)f.drum('plain',4.281,.202,3.736*j,2.743,2.736,.113,0x75685b,B,24)
  f.drum('plain',4.281,.202,30.724,3.139,3.144,.576,0xb6a692,R,24)
  f.block('plain',-11.27,13.621,30.268,10.396,14.273,2.514,0xa69583,R)
  f.block('plain',-11.27,13.621,32.782,10.981,14.806,.317,metal,R)
  fence(shop,-1232.916,-1423.991,58.561,-.023,2.256)
  fence(shop,-1199.919,-1396.58,49.771,Math.PI/2,2.324)
}
export function roastWest(shop){
  const f=frame(shop,-1143.134,-1587.194,-Math.PI/2+.005)
  // Window strips sit behind the exposed pink sandstone piers. The
  // southern return is one floor lower than the glass lift on the north.
  f.block('plain',0,-.501,.163,44.148,1.093,4.208,0x765b49,B)
  f.block('plain',0,-.611,4.316,44.497,1.856,.471,0xad9078,B)
  for(let j=0;j<=8;j++)f.block('plain',j*5.374-21.466,-1.109,.253,.957,1.578,4.223,0x876652,B)
  for(let j=0;j<4;j++){
    const y=4.697+3.644*j
    f.block('plain',0,-.451,y,44.077,1.013,3.644,0x404a52,B)
    f.block('plain',0,-.918,y,44.593,1.718,.809,0xb69f88,B)
    f.block('plain',0,-1.402,y+.782,44.693,.821,.155,0xd0c1af,B)
    for(let k=0;k<8;k++){
      const x=(k-3.5)*5.436
      f.block('plain',x-2.697,-1.227,y+.897,.863,1.017,2.762,0xb6a48c,B)
      for(const i of [-1,0,1])f.block('plain',x+i*1.297,-1.045,y+.901,.092,.169,2.743,0x242d34,B)
      f.block('plain',x,-1.047,y+2.91,4.997,.162,.107,0x222c32,B)
    }
  }
  f.block('plain',0,-.841,19.221,44.758,2.195,.357,0xc6b5a2,R)
  const g=frame(f,-9.511,-1.947,0)
  g.block('plain',0,.56,.119,11.858,1.633,3.137,0x394548,B)
  for(let i=-3;i<=3;i++)g.block('plain',1.631*i,-.352,.176,.099,.183,3.02,metal,B)
  g.block('plain',0,-.071,3.218,12.229,1.024,.937,0xac3230,B)
  g.block('plain',0,-.641,3.218,7.769,.151,.937,pale,B)
  for(let i=-2;i<=2;i++)g.block('plain',i*1.171,-.771,3.418,.234,.078,.507,0x984337,B)
  g.block('plain',0,-.453,4.167,12.662,1.886,.193,metal,R)
  for(let j=-2;j<=2;j++)g.block('plain',j*1.491,-.476,.213,.153,.158,1.992,bronze,B)
}
export function roastEntry(shop){
  const f=frame(shop,-1101.782,-1555.561,Math.PI-.006)
  const g=frame(f,13.576,-1.524,0)
  for(let i=-5;i<=5;i++){
    g.block('plain',i*1.362,-3.82,4.743,.091,6.013,.117,bronze,B)
    g.block('plain',0,-3.732+i*.529,4.721,15.549,.114,.129,iron,B)
  }
  for(const k of both){
    g.block('plain',k*4.662,-1.287,.339,3.975,1.449,3.915,0x3f4646,B)
    for(let j=-1;j<=1;j++)g.block('plain',k*4.662+j*1.187,-2.083,.307,.157,.169,3.888,0xb69a5e,B)
    for(let j=0;j<14;j++){
      const y=.513+j*.428
      g.drum('plain',k*8.277,-5.647,y,.558,.543,.071,0xb3a794,B,14)
    }
    for(const j of [2.148,5.956])lamp(g,k*j,-4.718,3.897)
  }
  for(const x of [29.89,32.726,35.568])f.drum('plain',x,-12.554,.223,.086,.057,x===32.726?11.678:10.312,0x929a99,B,9)
  for(let i=0;i<4;i++)g.block('slab',0,-2.362-i*.467,.095,15.272,.508,.264-i*.061,stone,B,1.294)
}
