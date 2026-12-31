import {northSurvey} from './westChanganNorthSurvey.js'
import {frame} from './palaceCining.js'
import {wing} from './westCongressRooms.js'
import {hip,courtWall,hedge} from './westCoreRooms.js'
import {house} from './westJingshanStreet.js'

// West bank, 1_-3_-3. Street observations from 2017/2019 and 2023.
// The street-facing strip and the hotel behind it are distinct buildings.
// No interior geometry. Concealed windows and heights are approximate.
const B='building',R='roof',both=[-1,1],Q=Math.PI/2
const dark=0x474849,stone=0xbbb6ad,metal=0x676664,glass=0x405056,trim=0xacaea5

function brick(f,w,z,h,c){
  f.quad('plain',[[-w/2,-.011,z],[w/2,-.011,z],[w/2,-.011,z+h],[-w/2,-.011,z+h]],c,B)
  for(let j=1;j<h/.387;j++)f.block('plain',0,-.023,z+j*.387,w,.031,.016,0x887d73,B)
}
function panes(f,x,w,z,h,col,frameColor,div){
  f.block('plain',x,-.093,z,w,.194,h,col,B)
  for(let j=0;j<=div;j++)f.block('plain',x+w*(j/div-.5),-.207,z,.084,.132,h,frameColor,B)
  f.block('plain',x,-.214,z+h*.736,w,.121,.078,frameColor,B)
  f.block('plain',x,-.189,z-.076,w+.184,.316,.113,frameColor,B)
}
function rack(f,x,n,z,w,d){
  f.block('plain',x,n,z-.264,w,d,1.798,0xa8a69b,R)
  f.block('plain',x,n,z+1.534,w+.418,d+.333,.268,0x858783,R)
  for(const k of both){
    f.drum('plain',x+k*w*.271,n,z+1.802,.861,.879,.498,0xb7b8b4,R,12)
    f.drum('plain',x+k*w*.271,n,z+2.3,.689,.704,.041,0x525558,R,12)
  }
}
function parkFence(f,w,count){
  f.block('plain',0,0,.145,w,.301,.345,0x938878,'wall')
  const d=w/count
  for(let i=0;i<count;i++){
    const x=d*(i+.5-count/2)
    for(let j=-4;j<=4;j++)f.block('plain',x+j*d*.104,0,.472,.041,.043,1.585,0xbebcb4,'wall')
    f.block('plain',x-.5*d,0,.341,.091,.102,1.972,0xd1ccc6,'wall')
    for(const z of [.619,1.757])f.block('plain',x,0,z,d,.079,.073,0xb2b2af,'wall')
  }
}

// 09002200122301010953503021C. Five upper window groups across
// the eastern return with a recessed vertical stair strip.
function hospital(shop,[id,,,,,,,,p]){
  const h=19.127
  wing(shop,[id,h,p],5,0xb6aaa1,0x979591,7,false,null,{11:h,0:h})
  for(const [a,b,m] of [[11,12,9],[0,1,6]]){
    const [x,n]=p[a],[u,v]=p[b],w=Math.hypot(u-x,v-n),t=Math.atan2(v-n,u-x)
    const f=frame(shop,(x+u)/2,(n+v)/2,t)
    brick(f,w,.138,h-.138,0xb7a99e)
    f.block('plain',0,-.087,.147,w,.234,1.13,0x706e65,B)
    for(let i=0;i<m;i++){
      const e=w*((i+.5)/m-.5)
      if(i===4&&a===11)f.block('plain',e,-.096,1.243,2.578,.273,h-1.414,0x675b53,B)
      for(let j=0;j<5;j++)panes(f,e,i%3===1?2.897:1.926,1.671+3.51*j,1.672,0x384b48,0x56544d,i%3===1?3:2)
    }
    f.block('plain',0,-.097,18.477,w+.13,.521,.217,0x435674,B)
    f.block('plain',0,-.08,18.783,w+.219,.672,.349,0xbcb9ac,R)
  }
  rack(shop,-1453.124,1670.483,h,12.634,7.726)
  rack(shop,-1499.938,1687.482,h,8.157,12.322)
  const f=frame(shop,-1432.799,1690.374,1.563)
  parkFence(f,68.566,22)
}
function teaching(shop,[id,,,,,,,,p]){
  const h=9.682
  wing(shop,[id,h,p],2,0x967d70,0x9a948d,4,false,null,{2:h,3:h})
  for(const i of [2,3]){
    const [x,n]=p[i],[u,v]=p[i+1],w=Math.hypot(u-x,v-n)
    const f=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
    brick(f,w,.139,h-.141,0x9d8378)
    const count=i===2?28:6
    for(let j=0;j<count;j++){
      const a=w*((j+.5)/count-.5)
      for(const z of [1.341,5.761])panes(f,a,1.285,z,2.521,0x343e41,dark,1)
    }
    f.block('plain',0,-.071,h-.26,w+.082,.429,.279,0x9b887a,R)
  }
  parkFence(frame(shop,-1475.317,1631.133,-.012),83.671,26)
}
// Dark ceramic and brick frontage. The 2019 photographs do not
// identify the business occupying the street-facing rooms.
function shops(shop,[id,x,n,w,d,t,,fill,p]){
  const white=id===1217,levels=white?3:2,h=white?10.682:8.397
  wing(shop,[id,h,p],levels,white?0xd3cec3:0x68696a,0x737474,2,false,null,id===1135?{0:h,1:h}:{2:h})
  const f=frame(shop,x,n,t)
  const g=frame(f,0,-d*.5,0)
  brick(g,w,.138,h-.138,white?0xd2cfc5:0x66676a)
  const count=Math.round(w/(white?4.14:5.796)),step=w/count
  g.block('plain',0,-.267,.139,w+.127,.671,.533,0x585351,B)
  for(let j=0;j<count;j++){
    const x=(j+.5-count/2)*step
    g.block('plain',x-step*.5,-.183,.583,white?.266:.451,.757,h-.639,white?stone:0x5c5d60,B)
    const door=j%6===2
    if(door){
      g.block('plain',x,-.157,.426,2.24,.341,2.927,white?0x68554d:0x484951,B)
      for(const k of both)g.block('plain',x+.579*k,-.37,1.211,.941,.142,1.682,glass,B)
    }else panes(g,x,step*.561,white?.734:1.238,white?2.387:2.034,white?0x6d6961:0x484949,dark,2)
    for(let v=1;v<levels;v++)panes(g,x,step*(white?.527:.591),white?1.348+3.18*v:5.326,white?1.56:1.822,0x444d54,white?trim:dark,2)
    if(white&&j%3===0){
      g.block('plain',x,-.457,3.522,1.147,.591,.671,stone,B)
      for(let k=0;k<4;k++)g.block('plain',x,-.752,3.601+k*.141,.912,.077,.064,metal,B)
    }
  }
  g.block('plain',0,-.147,h-.267,w+.086,.611,.28,white?stone:0x565861,R)
  if(white)g.block('plain',0,-.737,3.272,w+.198,1.843,.289,0x72564b,B)
}
function northHousing(shop,[id,x,n,w,d,t,,fill,p]){
  const h=21.359
  wing(shop,[id,h,p],7,0xb7ae9f,0x8c8e88,3,false,null,{1:h})
  const f=frame(shop,x,n,t-Math.PI)
  const g=frame(f,0,-d*.5,0)
  g.block('plain',0,.089,.136,w,.232,h-.137,0xc4bbb1,B)
  for(let i=-11;i<=11;i++){
    const a=i*3.773
    for(let j=0;j<7;j++){
      const z=1.052+j*2.872
      panes(g,a,3.372,z,1.857,glass,trim,3)
      for(let k=-6;k<=6;k++)g.block('plain',a+k*.268,-.412,z-.113,.038,.049,2.121,0x787c79,B)
      for(const dz of [.192,1.573])g.block('plain',a,-.419,z+dz,3.572,.074,.068,trim,B)
      g.block('plain',a,-.341,z+2.117,3.774,.778,.119,0xb8b6b2,B)
    }
  }
  const a=33.471
  g.block('plain',a,-.592,3.129,3.547,1.256,2.327,0x303d4e,B)
  g.block('plain',a,-1.743,2.839,4.327,1.847,.312,0x888886,B)
  for(const k of both){
    for(let j=0;j<15;j++)g.block('plain',a+k*(2.253+j*.334),-1.713,.139,.343,1.665,2.996-j*.19,0x92918b,B)
    g.band('plain',[a+k*2.187,-2.513,4.144],[a+k*7.148,-2.513,1.271],.088,iron,B)
  }
}
const iron=0x524f4f

// Draw narrow strips between every pair of exterior or hole crossings.
// This keeps all four courtyards of 1068 open, including recesses at
// the corners. Each roof strip ends exactly on the surveyed edge.
function fourYards(shop,[id,,,,,,h,,p,...holes]){
  const rings=[p,...holes],xs=Array.from(new Set(rings.flat().map(q=>q[0]))).sort((a,b)=>a-b)
  const segments=[]
  for(const ring of rings){
    shop.wall('plain',ring,.134,h-.134,0xb5ac9e,B)
    for(const [i,[x,n]] of ring.entries()){
      const [a,b]=ring[(i+1)%ring.length]
      if(a!==x)segments.push([x,n,a,b])
      const len=Math.hypot(a-x,b-n)
      const f=frame(shop,(x+a)*.5,(n+b)*.5,Math.atan2(b-n,a-x))
      const count=Math.floor(len/3.428)
      if(len<.125)continue
      f.block('plain',0,0,h-.154,len+.08,.304,.28,0x918e83,R)
      for(let i=0;i<count;i++)for(const z of [1.352,4.663,7.968])
        f.block('plain',len*((i+.5)/count-.5),0,z,1.943,.145,1.641,glass,B)
    }
  }
  const value=([x,n,a,b],u)=>n+(u-x)*(b-n)/(a-x)
  for(let i=0;i<xs.length-1;i++){
    const x=xs[i],v=xs[i+1],m=(x+v)*.5
    const active=segments.filter(([a,,b])=>Math.min(a,b)<m&&Math.max(a,b)>m)
      .sort((a,b)=>value(a,m)-value(b,m))
    for(let j=0;j<active.length-1;j+=2){
      const lo=active[j],hi=active[j+1]
      const a=[x,value(lo,x),h],b=[v,value(lo,v),h],c=[v,value(hi,v),h],d=[x,value(hi,x),h]
      if(c[1]-b[1]>.003)shop.face('plain',[a,b,c],0x8a8c88,R)
      if(d[1]-a[1]>.003)shop.face('plain',[a,c,d],0x8a8c88,R)
    }
  }
}

function club(shop,[id,,,,,,,,p]){
  const h=14.283
  wing(shop,[id,h,p],4,0xccc4b5,0xbcb6a7,6)
  const f=frame(shop,-1123.745,1298.253,-.01647)
  for(const [x,n,w,d,r]of [[0,40.581,107.889,30.038,2.616],[-36.769,4.591,34.809,37.427,1.917],
    [-2.338,-42.159,103.352,21.978,.819],[31.966,11.935,37.367,27.852,1.147]]){
    f.block('slab',x,n,h-.305,w,d,r,0xc6beac,R,2.732)
    f.block('plain',x,n,h+r-.305,w+.166,d+.189,.19,0xada99e,R)
  }
  f.drum('slab',42.856,.326,.143,11.717,11.837,14.914,0xb9ac99,B,32)
  f.drum('plain',42.856,.326,15.057,11.889,11.781,.543,0xc8b69c,R,32)
  for(let i=0;i<=18;i++){
    const ang=(i/18-.5)*Math.PI
    const g=frame(f,42.856+11.779*Math.sin(ang),.326-11.779*Math.cos(ang),ang)
    for(const z of [1.141,4.716,8.288,11.861])g.block('plain',0,0,z,1.427,.224,2.263,0x545962,B)
  }
  for(const i of [-1,0,1])hedge(f,3.473+i*10.441,-17.163,8.689,6.362)
}
export function hospitalDistrict(shop){
  for(const row of northSurvey){
    const [id,x,n,w,d,t,h,fill,p,inner]=row
    if(id===1265){hospital(shop,row);continue}
    if(id===1122){teaching(shop,row);continue}
    if(id===1253){club(shop,row);continue}
    if(id===1263){northHousing(shop,row);continue}
    if(id===1068){fourYards(shop,row);continue}
    if([1135,1155,1217].includes(id)){shops(shop,row);continue}
    if(h<=5.5&&fill>.898&&d>1.11){
      const qty=Math.max(1,Math.round(w/3.318))
      house(shop,[id,x,n,w,d,t,h,d>4.013?'t':'f',Array.from({length:qty},(_,j)=>j===Math.floor(qty*.43)?'d':'w').join(''),0x76746b])
      continue
    }
    const levels=id===1120?3:id===1137?6:Math.max(1,Math.round(h/3.557))
    const H=id===1120?10.335:id===1137?18.882:h
    const fit=[1219,1220,1225,1223,1224,1250,1248,1298,1305,1307,1150,1148,1149,1120,1119].includes(id)
    const f=frame(shop,x,n,t)
    wing(shop,[id,H,p],levels,id===1120?0xd3c6b6:0xbdb5a7,fit?0x867569:0x92928e,2,false,inner)
    if(fit&&fill>.874){
      const rise=Math.min(3.466,d*.228)
      hip(f,w,d,H+rise-.255,rise,[1219,1220,1225,1223,1224].includes(id)?0x9a5542:0x687275)
      if([1219,1220,1225].includes(id))for(const k of [-2,-1,0,1,2])
        f.block('slab',k*12.239,.396,H+rise-.744,1.077,1.064,1.317,0x885446,R,1.851)
    }else if(d>=13.279&&fill>.824&&h>10)rack(f,.176,0,H,Math.min(15.315,w*.476),Math.min(6.218,d*.291))
  }
  courtWall(shop,-1419.422,1530.221,15.768,1.56,null,2.286)
}
