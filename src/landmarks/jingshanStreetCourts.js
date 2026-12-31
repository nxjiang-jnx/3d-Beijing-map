import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {yardRange,lowCover,windowBay} from './jingshanWestLodges.js'
import {column} from './jingshanFront.js'
import {courtPath} from './palaceNingGarden.js'
import {apron,hedge,bed,edgeWall} from './jingshanGardenBeds.js'
import {tube} from './palaceInnerCourts.js'
import {houjieFront} from './jingshanHoujie.js'
import {westPerimeter} from './jingshanWestWall.js'

// Roof ridges traced from two seasons of Beijing-3 imagery. The west
// street complex has a green tiled central hall, two unequal wings, a
// separate open paved forecourt and several grey hipped roofs to the west.
// Window subdivision and the exact number of storeys are inferred.
const B='building',R='roof',W='wall',G='ground'
const pi=Math.PI,east=pi/2,slate=0x696d74,green=0x47715d,clay=0x8a9a8d
const trim=0xd2c9ae,base=0x938c81,wood=0x5d3427

export function hipped(g,w,d,h,rise,c,tile=true,trimCol=0xafaaa0){
  const a=w/2,b=d/2,r=Math.min(b*.901,a-.09)
  for(const k of signs){
    const pt=(x,t,z=0)=>[x*(a-r*t),k*b*(1-t),h+rise*(.841*t+.159*t*t)+z]
    const paint=tile?'clay':'plain'
    g.grid(paint,Array.from({length:7},(_,j)=>{
      const t=j/6
      return signs.map(s=>[pt(s,t),s*(a-r*t)/2.274,t*b/2.21])
    }),c,R)
    for(const s of signs){
      const l=pt(s,0),u=pt(s,1)
      g.band('plain',l,u,.127,trimCol,R)
      g.quad('plain',[[l[0]-.069,l[1],l[2]+.124],[l[0]+.069,l[1],l[2]+.124],
        [u[0]+.069,u[1],u[2]+.124],[u[0]-.069,u[1],u[2]+.124]],trimCol,R)
    }
    g.face(paint,[[k*a,-b,h],[k*a,b,h],[k*(a-r),0,h+rise]],c,R,[[0,0],[d/2.49,0],[d/4.98,r/2.53]])
    g.block('plain',0,k*(b-.059),h-.236,w,.145,.239,trimCol,R)
    g.block('plain',k*(a-.053),0,h-.237,.144,d,.241,trimCol,R)
  }
  g.block('plain',0,0,h+rise-.05,(a-r)*2+.194,.277,.263,trimCol,R)
  g.block('plain',0,0,h-.324,w-.162,d-.107,.136,0x645f54,R)
}

function porch(g,u,v,w,h,col,stair){
  const f=frame(g,u,v,0)
  f.block('plain',0,0,.332,w,.212,h,0x483d32,B)
  for(const k of signs){
    f.block('plain',k*w*.228,-.122,.382,w*.424,.101,h-.282,0x344953,B)
    f.block('plain',k*w*.044,-.207,.958,.037,.076,.742,trim,B)
    f.block('plain',k*w*.487,-.306,.212,.187,.569,h+.186,col,B)
    f.block('plain',k*w*.427,-.637,.161,.103,.121,h+.176,col,B)
    for(let j=0;j<3;j++)f.block('plain',k*(j+.126)*w*.197,-.182,.371,.067,.07,h-.172,col,B)
  }
  for(const z of [.41,h-.424,h+.212])f.block('plain',0,-.197,z,w,.072,.081,col,B)
  for(let i=0;i<stair;i++)f.block('slab',0,-.288-i*.381,.111,w+.772,.524,.384-i*.089,0xb8b09c,B,1.43)
  f.block('plain',0,-.861,h+.287,w+.902,1.892,.154,col,B)
  f.block('plain',0,-.941,h+.443,w+.96,1.971,.092,0x777569,R)
}

function wing(shop,x,n,a,w,d,e,r,levels,count,doors,roof,tone,style=0){
  const f=frame(shop,x,n,a),s=(w-1.437)/count,b=d/2-.556,h=(e-.974)/levels
  f.block('base',0,0,.101,w-.871,2*b+.16,.716,base,B,1.87)
  f.block('lime',0,0,.817,w-1.079,b*2,e-1.079,tone,W)
  for(const side of signs){
    const g=frame(f,0,0,side>0?0:pi)
    for(let i=0;i<count;i++){
      const u=(i+.5-count/2)*s
      for(let j=0;j<levels;j++){
        const front=side>0,z=.847+j*h
        if(front&&doors.includes(i)&&j===0){
          porch(g,u,-b-.055,s*.84,Math.min(2.58,h-.25),style===1?wood:trim,3)
          continue
        }
        const wide=front?style===1?.782:.717:style===2?.573:.648
        const winH=h*(style===1?.671:.585)
        windowBay(g,u,-b-.041,z+.459,s*wide,winH,
          style===1?0x762e22:style===2?0xb8c0b5:0xa0988b,style===1,(i+j)%5===2?.27:0)
        if(front&&style===1){
          g.block('plain',u,-b-.201,z+h-.198,s*.937,.346,.177,wood,B)
          g.block('tieLower',u,-b-.246,z+h-.336,s*.942,.203,.168,0xdaac74,B)
        }
        if(front&&style===2&&j>0){
          g.block('plain',u,-b-.485,z-.114,s-.286,.951,.154,0xb6b6a8,B)
          for(let q=0;q<8;q++)g.block('plain',u+(q-3.5)*(s-.353)/7,-b-.911,z,.035,.046,.812,0x707573,B)
          g.block('plain',u,-b-.907,z+.808,s-.312,.065,.061,0x717571,B)
        }
      }
      if(side>0&&style===1){
        column(g,u-s*.5,-b-.527,.409,e-.453,.145)
        if(i===count-1)column(g,u+s*.5,-b-.527,.409,e-.453,.145)
      }
    }
    g.block('plain',0,-b-.073,e-.68,w-.661,.196,.392,style===1?wood:trim,B)
    for(let j=1;j<levels;j++)g.block('slab',0,-b-.066,.704+j*h,w-.86,.169,.155,trim,B,1.989)
    const end=frame(f,0,0,side*east)
    for(const u of signs)for(let j=0;j<levels;j++)windowBay(end,u*(b-.794)*.433,
      -w/2+.492,1.508+j*h,Math.min(1.632,d*.194),h*.494,style===1?wood:0xc3baa3,style===1)
  }
  hipped(f,w,d,e,r,roof,true,style===1?0x476053:0x707579)
}

function basketball(shop,x,n,a,w,d){
  const f=frame(shop,x,n,a),line=0xf0e9d8
  f.block('plain',0,0,.133,w,d,.032,0x73968d,G)
  for(const k of signs){
    f.block('plain',w*.388*k,0,.165,w*.218,4.541,.007,0xbc735c,G)
    for(const x of (k<0?[0,k*(w/2-.435)]:[k*(w/2-.435)]))f.block('plain',x,0,.175,.083,d-.765,.009,line,G)
    f.block('plain',0,k*(d/2-.406),.175,w-.809,.079,.008,line,G)
    for(const u of signs)f.block('plain',u*w*.388,k*2.226,.175,w*.211,.076,.008,line,G)
    f.block('plain',k*(w/2-.632),0,.173,.143,.164,3.524,0xe3ded1,B)
    f.block('plain',k*(w/2-1.035),0,3.106,.912,.134,.114,0xa0a49c,B)
    f.block('plain',k*(w/2-1.459),0,2.933,.092,1.782,1.041,0xe3dfd1,B)
    tube(f,Array.from({length:13},(_,i)=>[k*(w/2-1.718)+.218*Math.cos(pi*i/6),.218*Math.sin(pi*i/6),3.051,.019]),0xc43f22,4)
  }
  for(let i=0;i<32;i++){
    const p=(j,r)=>[r*Math.cos(j*pi/16),r*Math.sin(j*pi/16),.187]
    f.quad('plain',[p(i,1.799),p(i+1,1.799),p(i+1,1.877),p(i,1.877)],line,G)
  }
}
function greenCourt(g){
  apron(g,-294.485,1229.697,51.674,60.009)
  courtPath(g,[-295.446,1199.459],[-294.829,1244.37],3.487,.147)
  for(const k of signs){
    for(const [n,d] of [[1209.488,15.727],[1233.872,10.453]])bed(g,-295.179+k*7.729,n,9.788,d,.742,1)
    courtPath(g,[-295.264,1223.671],[-295.264+k*17.47,1223.394],2.442,.157)
  }
  wing(g,-294.11,1249.941,-.022,35.512,17.907,8.739,4.51,2,9,[4],green,0xb69e82,1)
  wing(g,-314.86,1218.207,east-.008,34.563,7.927,8.191,2.986,2,9,[1,5],0x4b6a5e,0xb9aa91,1)
  yardRange(g,-273.701,1218.38,-east-.014,38.462,9.836,3.023,5.381,11,4,0x647669,0xb9b49d)
  westPerimeter(g)
  edgeWall(g,[-266.182,1261.195],[-309.772,1261.949],2.635,0xb4a48b)
  courtPath(g,[-304.539,1263.942],[-269.204,1263.33],3.477,.148)
  apron(g,-287.339,1292.445,34.93,22.028,.138)
  courtPath(g,[-287.699,1281.442],[-287.568,1301.323],2.039,.154)
  const t=frame(g,-287.617,1299.951,-.012)
  t.drum('slab',0,0,.135,5.15,5.099,.402,0xbdb6a6,B,28)
  t.drum('base',0,0,.53,4.714,4.773,.212,0xcdc4b5,B,28)
  for(let j=0;j<8;j++)column(t,3.516*Math.cos(j*pi*.25),3.516*Math.sin(j*pi*.25),.738,3.68,.15)
  for(let i=0;i<48;i++){
    const p=(j,r,h)=>[r*Math.sin(j*pi/24),r*Math.cos(j*pi/24),h]
    for(let j=0;j<6;j++){
      const q=(v,t)=>p(v,4.99-t*.82,3.717+t*.146+t*t*.047)
      t.quad('clay',[q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1)],0x6f7671,R,.333,.333)
    }
    t.band('plain',p(i,4.923,3.51),p(i+1,4.923,3.51),.248,0x584036,B)
  }
  t.drum('plain',0,0,6.219,.271,.041,.729,0xa3874e,R,10)
}
function school(g){
  apron(g,-346.473,1264.941,68.814,81.229,.128)
  basketball(g,-340.226,1277.604,-.013,28.695,15.348)
  wing(g,-368.219,1296.459,-.018,22.911,16.967,7.967,3.213,2,6,[2],slate,0xbab5a9)
  wing(g,-339.061,1294.81,-.013,30.218,14.135,8.385,3.357,2,8,[1,6],0x646b77,0xbbb6a7)
  wing(g,-316.79,1289.453,-east-.015,32.78,11.326,9.718,2.265,3,9,[4],0xb0a293,0xc1b599)
  wing(g,-372.513,1266.462,east-.008,38.238,11.759,7.986,2.96,2,10,[2,7],slate,0xb1a895)
  wing(g,-347.636,1258.345,pi-.009,38.771,17.161,7.885,3.336,2,10,[4,5],0x636a79,0xbdb5a5)
  // The narrow T at the southern edge belongs to 523775824. Its wing
  // and pitched roof are already built in jingshanWestStreet.
  // South-west annex has a flat terrace and a raised service head.
  const f=frame(g,-369.631,1233.488,-.019)
  f.block('base',0,0,.135,18.97,19.972,.722,base,B,1.558)
  f.block('lime',0,0,.849,18.836,19.84,8.514,0xb1a897,W)
  for(let k=0;k<4;k++){
    const c=frame(f,0,0,k*east),d=k%2?9.424:9.925
    for(let i=-2;i<=2;i++)for(let j=0;j<3;j++){
      if(i===0&&j===0&&k===1)porch(c,0,-d,2.317,2.46,trim,3)
      else windowBay(c,i*3.41,-d-.018,1.331+2.767*j,2.173,1.619,0xbcb9ae,false)
    }
    c.block('plain',0,-d,9.456,2*(k%2?9.953:9.431),.224,.541,trim,R)
  }
  f.block('slab',0,0,9.259,19.365,20.324,.239,0x93897c,R,2.06)
  lowCoverAtRoof(f,-2.736,2.991,9.501,5.889,3.638)
}
function lowCoverAtRoof(f,x,n,z,w,d){
  f.block('lime',x,n,z,w,d,.819,0xbdb0a2,B)
  f.block('plain',x,n,z+.805,w+.23,d+.182,.141,0x918a7f,R)
  for(let i=0;i<8;i++)f.block('plain',x+(i-3.5)*w*.102,n-d*.5,z+.271,.31,.072,.311,0x454848,B)
}
export function streetCourts(shop){
  greenCourt(shop)
  school(shop)
}
export function backStreet(shop){
  apron(shop,-127.196,1683.912,139.448,59.091,.128)
  wing(shop,-193.253,1685.092,east-.011,71.998,10.546,11.739,2.383,3,18,[3,14],clay,0xc1b9a9,2)
  wing(shop,-173.827,1653.252,pi-.011,29.012,9.178,11.573,2.323,3,8,[3],0x839282,0xc4bdac)
  houjieFront(shop)
  wing(shop,-114.564,1707.785,-.022,118.861,13.527,13.304,2.533,4,32,[3,11,20,28],0x80907e,0xbab5a1,2)
  wing(shop,-141.832,1685.072,.005,16.166,17.24,13.197,2.932,4,4,[1],0x8c9881,0xb6aa94)
  wing(shop,-209.872,1691.238,east+.008,67.847,7.346,8.537,1.763,3,18,[3,13],0x868f84,0xb4a993)
  basketball(shop,-114.549,1685.763,-.017,34.131,16.536)
  courtPath(shop,[-187.586,1697.375],[-61.816,1695.419],3.388,.145)
  courtPath(shop,[-151.673,1651.235],[-151.013,1697.877],3.334,.153)
  for(const [x,n,a,w,d,h] of [[-246.582,1727.443,-.11,33.028,6.448,4.738],
    [-233.87,1718.214,-east-.105,12.153,6.257,4.711],[-224.253,1700.318,0,17.342,6.918,3.067],
    [-247.882,1698.217,0,13.681,5.194,2.881],[-223.108,1687.78,-.01,16.643,11.966,3.535],
    [-224.584,1659.269,-.017,20.796,8.292,2.985],[-239.027,1673.59,east,8.734,5.824,3.053],
    [-174.919,1685.068,east,14.523,9.438,3.289],[-166.254,1696.318,0,14.416,4.614,3.189]])
    yardRange(shop,x,n,a,w,d,h,h+Math.max(1.46,d*.291),w>18?7:w>12?5:3,1,0x626461,0xb4a995)
  for(const [x,n,w,d] of [[-218.312,1714.425,6.336,3.943],[-237.547,1686.788,3.466,7.465],
    [-164.483,1681.72,6.39,8.487],[-167.357,1673.652,7.277,4.076],[-166.463,1669.146,5.842,3.004],
    [-155.828,1687.492,3.13,4.347],[-41.187,1696.318,7.461,11.268]])
    lowCover(shop,x,n,w,d,3.035,0x85827c,.495,w<5?1:2)
  for(const k of signs)hedge(shop,-82.46,1684.824+8.5*k,26.485,.995,.715,-.019)
  bed(shop,-82.649,1684.74,25.876,13.614,.49,1)
}
