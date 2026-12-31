import {frame} from './palaceCining.js'
import {block,hip,hedge,courtWall} from './westCoreRooms.js'
import {wing} from './westCongressRooms.js'
import {fence} from './westXinhuaCourts.js'

// Fuyou Street, residential lanes and the western lakeside garden.
// Individual grey and green tiled roofs from summer and winter BJ-3.
// Street elevations of the five-storey walkups follow January 2023.
// Heights under trees and tile colours are estimates.
const B='building',R='roof',stone=0xc7bda7,grey=0x565d61
const tile=0x456a5f,red=0x884438,iron=0x545b60,both=[-1,1],E=Math.PI/2
const ct=[[-1365.314,34.949],[-1378.936,34.714],[-1379.183,48.036],[-1365.562,48.271]]
function pavilion(g,w,d,h,colour,open=false){
  const rise=Math.min(d*.24,h*.384),eave=h-rise
  g.block('slab',0,0,.122,w+.308,d+.322,.362,0xc2baa7,B,2.03)
  if(!open)g.block('plain',0,0,.484,w-2.369,d-2.249,eave-.544,0xac896d,B)
  for(let k=0;k<4;k++){
    const length=k%2?d:w
    const f=frame(g,0,0,k*E),n=(k%2?w:d)*-.5+.621
    const count=Math.max(1,Math.round((length-1.123)/3.277))
    for(let j=0;j<=count;j++){
      const a=(j/count-.5)*(length-1.219)
      f.drum('plain',a,n,.434,.168,.149,eave-.44,red,B,10)
      f.drum('plain',a,n,.346,.248,.238,.263,0xb7aea2,B,10)
      if(j===count||open)continue
      const pitch=(length-1.219)/count
      const u=a+pitch*.5
      f.block('plain',u,n+.449,1.169,pitch-.331,.241,eave-2.039,0x463b30,B)
      for(let b=-3;b<=3;b++)f.block('plain',u+b*pitch*.114,n+.258,1.172,.063,.132,eave-2.031,0x914633,B)
      f.block('plain',u,n+.186,eave-1.335,pitch-.275,.16,.081,0x8c4332,B)
    }
    f.block('plain',0,n,eave-.514,length-.81,.37,.341,0x34534c,B)
    f.block('plain',0,n-.113,eave-.218,length-.47,.422,.141,0x886746,B)
  }
  hip(g,w+.45,d+.511,h,rise,colour)
  for(const k of both){
    g.block('plain',0,k*(d/2+.412),eave-.149,w+1.012,.341,.269,colour,R)
    const x=(w*.5-d*.392)*k
    g.drum('plain',x,0,h+.049,.192,.112,.528,0xa9894c,R,8)
  }
}
function spring(shop){
  const g=frame(shop,-1092.614,88.614,-.379)
  pavilion(g,31.624,23.788,10.247,tile)
  for(const k of both)pavilion(frame(g,k*17.721,.377,E),21.546,3.691,5.447,tile,true)
  const apron=frame(g,0,-14.466,0)
  apron.block('court',0,0,.128,16.419,5.859,.251,0xc6bcaa,'ground',1.274)
  for(const k of both)apron.drum('court',k*8.192,0,.119,2.926,2.924,.26,0xc6bcaa,'ground',18)
}
function comb(shop,x,n,t){
  const f=frame(shop,x,n,t)
  pavilion(frame(f,0,-8.735,0),110.581,8.812,5.627,grey)
  for(const a of [-39.48,-11.73,15.683,43.621]){
    const wing=frame(f,a,4.32,E)
    pavilion(wing,16.791,9.779,5.353,grey)
    for(const k of both)hedge(wing,.511,k*6.64,12.993,1.648)
  }
}

function residents(shop,row,p){
  const [id,x,n,w,d,a,h]=row
  const levels=5
  wing(shop,[id,h,p],levels,0xb1a58e,0x838485,0)
  const f=frame(shop,x,n,a)
  // A 3.7 m stair return deepens only the western part of 60.
  if(id===60){
    hip(frame(f,0,-1.834,0),w,d-3.671,h+2.386,2.658,0x5c6975)
    hip(frame(f,-24.942,0,0),22.521,d,h+2.754,3.011,0x556478)
  }else hip(f,w,d,h+2.386,2.658,0x5c6975)
  const count=Math.max(1,Math.round(w/17.826))
  for(let i=0;i<count;i++){
    const X=w*((i+.5)/count-.5)
    const g=frame(f,X,d*.5-(id===60&&X> -13.87?3.679:0),Math.PI)
    g.block('plain',0,-.613,.194,3.871,1.894,h+.159,0x476071,B)
    for(let k=-1;k<=1;k++)g.block('plain',k*1.861,-1.594,.169,.134,.241,h+.234,iron,B)
    for(let j=0;j<=levels*2;j++)g.block('plain',0,-1.589,.392+j*(h-.331)/(levels*2),3.875,.246,.113,0x383e40,B)
    g.block('plain',0,-.881,h+.391,4.261,2.159,.238,grey,R)
    g.block('plain',0,-1.731,.216,1.951,.221,2.379,0x4b4138,B)
    for(const k of both){
      for(let j=0;j<3;j++){
        const z=.879+j*(h-.931)/levels
        const X=k*4.379
        g.block('plain',X,-.432,z,2.428,.803,.141,0xbeb4a3,B)
        for(let v=-4;v<=4;v++)g.block('plain',X+v*.263,-.819,z+.141,.036,.068,2.14,0xb9b8af,B)
        for(const y of [.553,1.917])g.block('plain',X,-.806,z+y,2.371,.081,.067,0xb9b8af,B)
        g.block('plain',X+k*1.627,-.385,z+1.347,.933,.652,.737,0xb3b2a4,B)
        for(let r=0;r<4;r++)g.block('plain',X+k*1.627,-.739,z+1.519+r*.121,.746,.081,.041,0x72746e,B)
      }
    }
    f.block('plain',X,-.278,h+2.168,1.109,.949,1.312,0x8c8275,R)
    f.block('plain',X,-.278,h+3.469,1.363,1.192,.159,0x605f5b,R)
  }
}
function tripleCourt(shop,p){
  wing(shop,[532,15.621,p],4,0xcfc9bd,0x7b827e,10,false,ct)
  for(const [x,n,w,d,a]of [[-1383.407,41.781,112.419,8.94,1.584],
    [-1362.177,89.267,34.837,18.219,.009],[-1362.722,57.893,34.776,18.24,.009],
    [-1355.411,41.286,14.71,18.878,1.584],[-1361.958,25.666,34.714,17.846,.012],
    [-1362.201,-6.436,34.146,16.416,.014]]){
    hip(frame(shop,x,n,a),w,d,18.341,2.743,0x565d5c)
  }
  const g=frame(shop,-1345.114,41.396,E+.012)
  g.block('plain',0,-.232,.214,13.478,.682,5.193,0x6f6e66,B)
  for(let i=-3;i<=3;i++){
    g.block('plain',i*1.777,-.62,.341,1.668,.168,4.747,0x394c53,B)
    g.block('plain',i*1.777+.83,-.739,.342,.148,.196,4.748,0xc6b7a4,B)
  }
  g.block('plain',0,-2.146,4.641,16.013,4.803,.363,0x9c8d79,B)
  for(const k of both){
    g.block('plain',k*6.67,-3.981,.213,.54,.523,4.464,stone,B)
    hedge(g,k*16.228,-3.995,11.358,1.679)
  }
  g.block('court',0,-7.449,.122,18.931,14.992,.038,0xbeb4a3,'ground',1.668)
}
export function fuyou(shop,rows,rings){
  for(const row of rows){
    const [id,x,n,w,d,a,h]=row,p=rings.get(id)
    if(id===518){spring(shop);continue}
    if(id===521){comb(shop,x,n,a);continue}
    if(id===520||id===522||id===524||id===517){
      const height={520:7.788,522:6.27,524:4.849,517:5.49}[id]
      pavilion(frame(shop,x,n,a),w-.611,d-.456,height,id===520?tile:grey,id===524||id===517)
      continue
    }
    if(id===532){tripleCourt(shop,p);continue}
    if([59,60,71,73,74,75,114,115,462].includes(id)){residents(shop,row,p);continue}
    if([125,135,123,529,455,461,451,460,91,514,515,133,608,119].includes(id)){
      const levels=[514,515,91].includes(id)?1:id===455||id===461||id===451||id===125||id===135?2:Math.max(2,Math.round(h/3.452))
      const count=Math.max(3,Math.round(w/3.615)),end=Math.max(1,Math.round(d/3.463))
      block(shop,x,n,w,d,a,levels*3.269+2.477,levels,0xbdb3a1,id===125||id===455?0x4e5454:0x797870,
        [count,end,count,end],[0,Math.floor(count/2)],2.346)
      continue
    }
    const height=id===472?4.363:id===452?3.896:h
    wing(shop,[id,height,p],Math.max(1,Math.round(height/3.438)),[530,536,457,469].includes(id)?0xcac5ba:0xbcb3a4,0x898985,0,false,null,id===469?{3:height}:null)
    if(id===530||id===536||id===457){
      const folds=id===530?[[-1289.326,.421,37.383,16.717,E],[-1265.768,-19.218,59.112,17.736,0]]:
        id===536?[[-1291.782,103.793,31.897,15.134,E],[-1272.226,89.192,49.147,15.81,0]]:
        [[-1282.643,-87.81,47.211,12.841,E],[-1285.338,-68.28,29.657,11.671,0],[-1288.142,-107.18,22.282,9.436,0]]
      for(const [a,b,w,d,t] of folds)hip(frame(shop,a,b,t),w,d,h+2.653,2.94,0x66635f)
    }else if([469,122,121,407,112].includes(id)){
      const g=frame(shop,x,n,a)
      g.block('plain',0,0,height-.311,w*.418,d*.426,1.896,0xb4ad9d,R)
      g.block('plain',0,0,height+1.576,w*.423,d*.44,.148,grey,R)
      for(let i=-2;i<=2;i++)g.drum('plain',i*w*.072,0,height+1.723,.746,.662,.383,0x8e8d85,R,10)
    }
  }
  for(const [x,n,w,a,g]of [
    [-1417.854,-178.483,84.138,1.568,12.454],[-1483.394,-125.267,37.227,.009,-3.891],
    [-1483.127,-194.964,21.521,.006,4.653],[-1519.253,-157.409,34.633,.016,-11.662],
    [-1441.792,-202.113,17.318,-.013,3.591],[-1441.37,-235.232,27.182,.016,null],
    [-1376.448,-51.219,25.881,1.546,-3.284],[-1351.824,-42.112,18.193,1.543,null],
    [-1425.628,-48.352,30.338,.021,9.117],[-1492.573,-35.699,22.526,-.02,null]
  ])courtWall(shop,x,n,w,a,g,2.407)
  for(const [x,n,w,a]of [[-1331.217,11.38,41.872,1.581],[-1332.773,80.766,57.315,1.581],
    [-1330.238,-59.167,65.906,1.585],[-1330.854,-177.966,85.227,1.604],
    [-1460.643,128.893,107.287,-.105],[-1508.355,244.783,62.773,-.096]])fence(shop,x,n,w,a)
}
