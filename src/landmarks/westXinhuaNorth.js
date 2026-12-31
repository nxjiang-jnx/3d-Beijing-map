import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {wing} from './westCongressRooms.js'
import {block} from './westCoreRooms.js'
import {ballCourt} from './westLakeGate.js'
import {concertHall} from './westXinhuaHall.js'
import {flats} from './westXinhuaFlats.js'
import {greyRow,greenEaves} from './westXinhuaFronts.js'

const B='building',R='roof',stone=0xc7bfb1,iron=0x636866
const profiles={
  593:[6,0xb7b4a9,0xc1bcaf,1.081],580:[5,0xb9ae9c,0xbdbab4,.871],
  517:[5,0xc6b49b,0xcac1b3,.924],519:[5,0xb9b1a4,0xd0c6b6,1.039],
  516:[5,0xb6b1a9,0xccc2b5,.938],945:[3,0xd3cabb,0xafa89c,0],
  590:[5,0xaaab9f,0xccc4bb,.741],587:[5,0xb8ac9e,0xbaa99b,.824],
  588:[4,0xbebdb6,0xaeaba0,.917],992:[4,0xb5a89b,0xc6bbaa,.846],
  812:[4,0xc6b9a9,0xc3baa5,.331],294:[3,0xc9c4b6,0xb49e91,.59],
  469:[4,0xbdb7aa,0xbfb7a9,.635],482:[4,0xbbafa0,0xb0a99f,0],
  941:[3,0xbab4aa,0xb0b4b1,.51],835:[3,0xb5a796,0xe4d2bf,0]
}

function changsheng(shop,row){
  // The southern and northern chamfers are not parallel. A recessed
  // central light well and two blue roof bands appear in both seasons.
  const court=[[-1247.65,-1074.688],[-1246.472,-1044.991],[-1223.143,-1045.82],[-1224.315,-1075.64]]
  const patched=[...row]
  patched[10]=[court]
  // Street view 2022-12-30 shows a dark glazed office facade with
  // projecting mullions and opening transoms. Tier heights estimated.
  const p=patched[3],h=25.422
  shop.horizontal('slab',[...p,p[0],...court,court[0]],h-.336,0x929293,R,2.734)
  shop.wall('plain',court,.191,h-.527,0x777e7c,B)
  for(let i=0;i<p.length;i++){
    const [x,n]=p[i],[u,v]=p[(i+1)%p.length],w=Math.hypot(u-x,v-n)
    const f=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
    const count=Math.round(w/2.337)
    f.block('plain',0,.321,.154,w+.052,.644,4.482,0x394147,B)
    f.block('plain',0,-.131,4.524,w+.057,.548,.344,0x232e39,B)
    f.block('plain',0,.098,h-.351,w+.132,.379,.438,0x363f46,R)
    for(let j=0;j<count;j++){
      const d=w/count,a=(j+.5-count/2)*d
      f.block('plain',a,-.107,.326,d-.116,.261,3.452,0x293e4c,B)
      f.block('plain',a,-.261,3.778,d,.216,.581,j%6<3?0xb2aaa0:0x57575b,B)
      for(let k=0;k<15;k++){
        const y=4.855+k*1.351
        const c=[0x466482,0x405e7b,0x45627e,0x4a698b,0x4f7296][(j*7+k*k+i)%5]
        f.block('plain',a,.067,y,d+.009,.189,1.357,c,B)
        f.block('plain',a,-.061,y,d+.014,.176,k%3===0?.123:.076,0x1e313d,B)
        if(k%3===1&&(j*7+i*11+k)%13===0){
          f.quad('plain',[[a-d*.461,-.124,y+1.296],[a+d*.461,-.124,y+1.296],[a+d*.461,-.538,y+.243],[a-d*.461,-.538,y+.243]],0x364957,B)
          f.block('plain',a,-.541,y+.181,d-.101,.109,.112,0x1f2b34,B)
        }
      }
      f.block('plain',a-d*.5,-.168,4.74,j%2?.082:.207,j%2?.231:.593,h-4.688,0x203445,B)
      if(j%2===0)f.block('plain',a-d*.5,-.489,4.74,.075,.093,h-4.606,0x677988,B)
    }
  }
  const g=frame(shop,-1244.256,-1059.615,-.0394)
  for(let i=0;i<5;i++){
    const f=frame(g,-22.82+i*5.101,0,0)
    for(let j=-1;j<=1;j++)f.block('plain',.075,j*9.874,25.082,4.617,8.772,.411,0xb8bfc1,R)
  }
  for(const k of [-1,1]){
    g.block('plain',9.192,17.292*k,25.088,27.587,4.092,.765,0x506479,R)
    for(let j=0;j<8;j++)g.block('plain',-4.206+j*3.646,k*17.302,25.853,.093,4.123,.125,stone,R)
  }
  // No. 29. A deep glazed canopy with lettering above its outer edge.
  // https://www.bjcsdasha.cn/images/0loupantu/r1.jpg
  const front=frame(g,46.305,.766,Math.PI/2)
  front.block('plain',0,-.232,.223,13.124,.403,3.418,0x354752,B)
  for(let i=-4;i<=4;i++){
    front.block('plain',i*1.481,-.492,.236,.079,.126,3.356,0xafa795,B)
    front.block('plain',i*1.481,-.476,2.704,1.479,.137,.122,0xafa795,B)
  }
  front.block('plain',0,-1.831,3.63,16.213,3.716,.344,0x657282,B)
  for(let j=-6;j<=6;j++)front.block('plain',j*1.276,-1.869,3.518,.124,3.644,.167,0x343a40,B)
  front.block('plain',0,-3.699,3.56,16.31,.267,.484,0x55514d,B)
  for(const k of [-1,1])front.block('plain',k*6.78,-.608,.157,.594,.516,3.496,stone,B)
  glyph(front,0,-3.697,4.674,8.748,1.353,'北京昌盛',0xd4bb94)
  for(let j=-1;j<=1;j++){
    const x=j*4.137
    front.drum('plain',x,-.734,.352,1.421,1.417,2.487,0x374451,B,20)
    front.drum('plain',x,-.734,2.839,1.437,1.462,.369,0xaf8958,B,20)
    for(let l=-3;l<=3;l++)front.drum('plain',x+1.428*Math.sin(l*.501),-.734-1.428*Math.cos(l*.501),.359,.054,.057,2.493,0xbca074,B,6)
  }
  for(let j=0;j<3;j++)front.block('slab',0,-2.853-j*.379,.124,15.417,1.967,.238-j*.074,stone,B,1.824)
}
function shopfront(shop,row){
  const [,id,h,p,x,n,w,d,t]=row
  wing(shop,[id,7.981,p],2,0xbab6aa,0x7f8079,1)
  const f=frame(shop,x,n,-.019)
  f.block('plain',0,-7.627,7.264,14.232,2.486,.359,0xb9b6aa,R)
  for(const k of [-1,1]){
    f.block('plain',k*4.613,-7.758,4.068,1.073,.668,.693,0x9e9d94,B)
    for(let j=0;j<5;j++)f.block('plain',k*4.613,-8.102,4.145+j*.104,.839,.076,.052,iron,B)
  }
  f.block('plain',0,-7.551,.226,12.934,.467,3.239,0x415458,B)
  for(let j=-4;j<=4;j++)f.block('plain',j*1.413,-7.848,.22,.098,.135,2.61,0xc1b9a7,B)
  for(const k of [-1,1]){
    f.block('plain',k*.156,-7.961,1.108,.062,.107,.654,0xc9c6be,B)
    f.block('plain',k*3.981,-7.844,.172,4.924,.113,.416,0x89887e,B)
  }
  f.block('plain',0,-7.634,2.831,12.951,.686,.864,0x295056,B)
  f.block('plain',0,-7.662,3.695,13.1,.921,.167,0xb3a383,B)
  glyph(f,0,-7.991,3.271,5.034,.563,'物美便利店',0xefeada)
}

function playground(shop){
  const f=frame(shop,-1537.691,-945.881,-.019)
  const rect=(w,d,z,col)=>f.block('plain',0,0,z,w,d,.008,col,'ground')
  rect(92.87,49.146,.161,0xb4735d)
  for(const k of [-1,1])f.drum('plain',k*21.952,0,.171,16.132,16.132,.009,0x739060,'ground',44)
  rect(44.136,32.28,.181,0x758e58)
  for(let j=-2;j<=2;j++)f.block('plain',j*8.423,0,.192,4.249,31.982,.007,0x638453,'ground')
  for(let j=-1;j<=1;j++)f.block('plain',j*20.184,0,.201,.096,30.488,.007,0xd7cfac,'ground')
  for(const side of [-1,1]){
    f.block('plain',0,side*15.211,.202,40.459,.099,.006,0xd7cfac,'ground')
    for(let j=0;j<4;j++){
      const r=16.767+j*1.235
      f.block('plain',0,side*r,.203,44.02,.074,.008,0xdacab9,'ground')
      const pt=(i,a)=>[side*(21.991+Math.sin(i*Math.PI/32)*a),Math.cos(i*Math.PI/32)*a,.212]
      for(let i=0;i<32;i++)f.quad('plain',[pt(i,r),pt(i+1,r),pt(i+1,r+.082),pt(i,r+.082)],0xead9bf,'ground')
    }
  }
  ballCourt(frame(shop,-1591.54,-949.14,Math.PI/2),31.072,13.816,0x64827a)
}
export function xinhuaNorth(shop,rows){
  concertHall(shop)
  playground(shop)
  for(const row of rows){
    const [,id,h,p,x,n,w,d,a,gate]=row
    // 906 is a marked open parking area visible in both seasons.
    if(id===738||id===906)continue
    if(id===582){shopfront(shop,row);continue}
    if(id===565){changsheng(shop,row);continue}
    if(id===36){greyRow(shop,row);continue}
    if(id===295){greenEaves(shop,row);continue}
    if(id===838){block(shop,x,n,w,d,a,4.172,1,0xcbbaab,0x9a5746,[12,3,12,3],[0,6],1.052);continue}
    if(profiles[id]){flats(shop,row,...profiles[id]);continue}
    const floors=Math.max(1,Math.round(h/3.646))
    const stoneFace=[179,180,177,172,506,507,528,512].includes(id)
    wing(shop,[id,h,p],floors,stoneFace?0xc9c3b7:0xaea99e,stoneFace?0x91938c:0x7b7a76,gate)
  }
}
