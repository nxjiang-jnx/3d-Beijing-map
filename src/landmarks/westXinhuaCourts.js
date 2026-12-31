import {frame} from './palaceCining.js'
import {courtWall,hedge} from './westCoreRooms.js'
import {octagonWings} from './westXinhuaBounds.js'

// The two staggered roofs flank a narrow slot. The octagon stands
// west of a thin open court. Ground edges derived from both BJ-3
// images, allowing for the displaced tops of the taller structures.
// Heights of secondary wings and details of the entrances estimated.
const B='building',R='roof',metal=0x7b7f7c,light=0xd9d5c9
const both=[-1,1],E=Math.PI/2

function section(g,x,w,z,h,upper,bow){
  const pane=w*(bow?.798:.611),rise=upper?.715:.28,cap=h-.634
  const paint=bow?0xbfb6a4:0xc6bdb0
  const solid=(a,b,y,t,col)=>g.block('plain',a,.164,y,b,.417,t,col,B)
  solid(x,w,z,rise,paint)
  solid(x,w,z+cap,h-cap,paint)
  for(const k of both)solid(x+k*(w+pane)/4,(w-pane)/2,z+rise,cap-rise,paint)
  const l=x-pane/2,r=x+pane/2,sill=z+rise
  g.band('plain',[l,.194,sill],[r,.194,sill],cap-rise,bow?0x416170:0x4b626c,B)
  for(const k of [-1,0,1])g.block('plain',x+k*(pane-.07)/2,.108,sill,.069,.099,cap-rise,metal,B)
  g.block('plain',x,.111,z+cap-.472,pane,.092,.083,light,B)
  g.block('plain',x,-.039,sill-.089,pane+.16,.274,.091,light,B)
}
function facade(shop,p,h,levels,bow=false){
  shop.horizontal('slab',p,h-.368,0xb0aea5,R,2.468)
  const pitch=(h-.841)/levels
  // Each traced wing is clockwise. Here local north is the interior.
  for(let i=0;i<p.length;i++){
    const [x,n]=p[i],[a,b]=p[(i+1)%p.length],l=Math.hypot(a-x,b-n)
    const f=frame(shop,(x+a)/2,(n+b)/2,Math.atan2(n-b,x-a))
    const count=Math.max(1,Math.round(l/(bow?2.966:3.608)))
    f.block('plain',0,.153,.126,l+.11,.595,.381,metal,B)
    f.block('plain',0,.173,h-.398,l+.197,.733,.415,light,R)
    f.block('plain',0,.126,h+.002,l+.326,.815,.096,metal,R)
    for(let j=0;j<levels;j++){
      const z=.477+j*pitch
      for(let k=0;k<count;k++)section(f,l*((k+.5)/count-.5),l/count,z,pitch,j,bow)
      if(j&&(!bow||j===levels-1))f.block('plain',0,-.071,z-.143,l+.116,.411,.209,light,B)
    }
    if(bow)for(let j=0;j<=count;j++)f.block('plain',(j/count-.5)*(l-.159),-.137,.474,.317,.407,h-.837,0xaca18f,B)
  }
}
function vestibule(g,w,h){
  g.block('plain',0,-.323,.249,w,.717,h,0x465258,B)
  for(let j=-4;j<=4;j++)g.block('plain',j*w/9,-.724,.25,.107,.136,h,0xb7b3a5,B)
  for(const k of both){
    g.block('plain',k*(w*.45),-3.157,.198,.484,.506,h,0xb6ad9a,B)
    g.block('base',k*(w*.45),-3.158,.122,.749,.748,.454,metal,B)
    g.block('plain',k*.183,-.856,1.155,.063,.089,.707,light,B)
  }
  g.block('plain',0,-1.917,h+.184,w+1.323,4.148,.364,metal,B)
  g.block('plain',0,-1.945,h+.542,w+1.692,4.307,.141,light,R)
}
export function octagon(shop){
  const [tower,back,front]=octagonWings
  facade(shop,tower,26.5,7,true)
  facade(shop,back,17.146,5)
  facade(shop,front,28.7,8)
  vestibule(frame(shop,-1508.416,-1416.067,-.004),13.712,3.217)
  const west=frame(shop,-1540.171,-1423.053,0)
  for(let j=-3;j<=3;j++)west.block('plain',j*3.875,-.182,.438,.478,.528,27.942,light,B)
  const top=frame(shop,-1545.002,-1383.362,.009)
  top.drum('plain',0,0,26.118,12.342,12.216,.618,0x8c9191,R,8)
  top.drum('plain',0,0,26.732,10.219,10.251,.198,0x888f94,R,8)
  for(const [x,n,w,d,a,h]of [[-1540.81,-1410.79,24.19,13.68,-.014,28.7],
    [-1506.58,-1390.28,24.967,4.58,0,17.146],[-1482.14,-1402.771,11.6,4.89,.781,28.7]]){
    const f=frame(shop,x,n,a)
    f.block('plain',0,0,h-.396,w,d,1.363,0xb6aea4,R)
    f.block('plain',0,0,h+.967,w+.471,d+.437,.212,metal,R)
    for(const k of both)f.block('plain',k*w*.329,0,h+1.179,1.486,1.583,.774,0xa2a7a4,R)
  }
  hedge(shop,-1534.42,-1428.79,31.894,1.361)
  hedge(shop,-1481.81,-1429.17,19.98,1.369)
  shop.block('court',-1508.349,-1425.143,.133,14.776,18.33,.037,0xb9b3a8,'ground',1.345)
  courtWall(shop,-1562.588,-1396.245,61.02,E)
  courtWall(shop,-1514.251,-1363.294,95.761,-.012)
}

export function fence(g,x,n,w,a,h=2.189){
  const f=frame(g,x,n,a),count=Math.ceil(w/3.162)
  f.block('plain',0,0,.116,w,.253,.368,0x978e80,'wall')
  for(let j=0;j<=count;j++){
    const pos=w*(j/count-.5)
    f.block('plain',pos,0,.472,.106,.126,h-.434,0x40565a,'wall')
    if(j===count)continue
    for(let k=1;k<=5;k++){
      const p=pos+w*k/(count*6)
      f.band('plain',[p-.016,0,.479],[p+.016,0,.479],h-.579,0x506564,'wall')
    }
  }
  for(const y of [.581,h-.112])f.block('plain',0,0,y,w+.073,.086,.062,0x4b6062,'wall')
}

export function onCampus(shop){
  for(const k of both)fence(shop,-1335.838+k*21.236,-1669.74,47.568,E-.044,3.762)
  fence(shop,-1334.778,-1645.87,42.535,-.044,3.783)
  fence(shop,-1341.133,-1693.355,31.409,-.044,3.783)
  const annex=frame(shop,-1368.584,-1671.674,.047)
  for(const k of both){
    annex.block('plain',0,k*8.267,.171,20.019,7.494,6.213,0xbcb7a9,B)
    annex.block('plain',0,k*8.267,6.382,20.433,7.881,.349,0x8b9091,R)
    for(let j=-2;j<=2;j++)for(let i=0;i<2;i++)
      annex.block('plain',j*3.737,k*8.267-3.784,.875+i*3.106,2.56,.123,1.938,0x546571,B)
    annex.block('plain',k*8.148,0,.151,3.714,9.053,6.119,0xc2bdb4,B)
    annex.block('plain',k*8.148,0,6.27,4.074,9.393,.278,0x898b8b,R)
  }
  fence(shop,-1349.664,-1809.248,66.475,E-.019,2.955)
  fence(shop,-1312.664,-1808.321,67.317,E-.019,2.955)
  courtWall(shop,-1379.691,-1672.869,46.376,E-.041)
  courtWall(shop,-1270.256,-1751.293,90.165,.077)
  hedge(shop,-1300.353,-1718.311,29.494,1.803,.071)
  vestibule(frame(shop,-1283.132,-1708.07,.046),9.968,3.355)
  const south=frame(shop,-1301.059,-1748.131,.079)
  for(let j=-6;j<=6;j++){
    const x=4.311*j
    south.block('plain',x,6.981,15.554,3.869,6.368,.518,0x647478,R)
    south.block('plain',x,6.984,16.072,.137,6.459,.096,0xb3b5b3,R)
    south.block('plain',x,-.14,.493,.339,.619,14.966,0xd5cec2,B)
  }
}
