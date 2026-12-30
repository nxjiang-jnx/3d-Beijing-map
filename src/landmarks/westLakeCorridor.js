import {frame} from './palaceCining.js'
import {range,front} from './palaceNingGarden.js'
import {stoneRail,inscription} from './westCoreRooms.js'
import {podium,lift} from './westLakeRelief.js'

// © OpenStreetMap contributors (ODbL), -1_-2/152,153,388. Beijing-3.
// https://s.visitbeijing.com.cn/gallery/21720  阅古楼
// https://s.visitbeijing.com.cn/attraction/120907  漪澜堂
// https://s.visitbeijing.com.cn/index.php/gallery/15160
// https://xinwen.bjd.com.cn/content/s63eef4fce4b03a6b6edc5481.html
// Curved eaves share a mitred section at each measured bend. Balcony
// balusters and the occluded inner windows are representative.
const N=Math.PI,E=N/2,grey=0x605e5c,B='building',R='roof',red=0x892d20
function gallery(shop,path,w,h,z,closed=false){
  const edges=path.slice(1).map(([x,n],i)=>{
    const dx=x-path[i][0],dn=n-path[i][1],length=Math.hypot(dx,dn)
    return {length,a:Math.atan2(dn,dx),u:-dn/length,v:dx/length}
  })
  const joints=path.map(([x,n],j)=>{
    const {u,v}=edges[j]||edges[j-1],old=edges[j-1]||edges[j]
    const div=1+u*old.u+v*old.v
    return (offset,height)=>[x+offset*(u+old.u)/div,n+offset*(v+old.v)/div,height]
  })
  for(let j=0;j<edges.length;j++){
    const [x,n]=path[j],[X,Y]=path[j+1],{a,length}=edges[j]
    const f=frame(shop,(x+X)/2,(n+Y)/2,a),p=joints[j],q=joints[j+1]
    const count=Math.max(1,Math.round(length/3.315))
    function strip(m,r,z,t,H,col,k,div=2.22){
      shop.quad(m,[p(r,z),q(r,z),q(t,H),p(t,H)],col,k,length/div,Math.hypot(t-r,H-z)/1.732)
    }
    strip('slab',-w/2-.117,z,w/2+.117,z,0xd4c9b6,B)
    for(const k of [-1,1]){
      const outside=k*w/2
      strip('base',outside,z-2.577,outside,z,0xb5aa99,B)
      if(closed){
        if(k===-1){
          strip('plaster',outside+.257,z,outside+.257,z+h*2-.353,0xc4846c,'wall')
          strip('plaster',1.012,z,1.012,z+h*2-.352,0xb4735b,'wall')
        }
      }
      strip('plain',outside,z+h-.23,outside,z+h,0x684033,B)
      strip('slab',0,z+h,outside,z+h,0xbcad96,B)
      for(let level=0;level<2;level++){
        const y=z+level*h
        const ff=frame(f,0,0,k===1?N:0)
        if(!closed||k===1||level===1){
          front(ff,length,w-.559,y,h,count,[],{open:!closed,rail:!closed||level===1,
            setback:k===1?1.284:.21,glass:closed})
        }
        strip('tie',outside,y+h-.844,outside,y+h-.363,0xb7b394,B,3.3)
        if(closed&&level===1&&k===1)stoneRail(frame(f,0,outside+.052,0),length,y,Math.max(2,2*count))
      }
      const roof=z+h*2
      for(let i=0;i<5;i++){
        const d=t=>(outside+.862*k)*(1-t),y=t=>roof+(.678*t+.772*t*t)*(closed?1.454:1)
        strip('liuli',d(i/5),y(i/5),d((i+1)/5),y((i+1)/5),grey,R,2.631)
      }
      strip('plain',outside+.86*k,roof-.194,outside+.86*k,roof,0x484943,R)
      strip('rafter',outside,roof-.214,outside+.866*k,roof-.191,0x91694c,R,1.382)
    }
    const top=z+h*2+(closed?2.104:1.45)
    shop.band('plain',p(0,top),q(0,top),.237,0x65655d,R)
  }
}

function yuegu(shop){
  const g=podium(shop,-703.491,1406.523,31.062,7.667,1.0786,5.314)
  const path=Array.from({length:11},(_,j)=>[12.779*Math.cos(N*j/10),3.411+15.395*Math.sin(N*j/10)])
  for(let j=0;j<10;j++){
    const p=path[j],q=path[j+1]
    const tri=[[0,2.234,.033],[...p,.033],[...q,.033]]
    g.face('court',tri,0xcfc3ac,'ground',tri.map(([x,n])=>[x/1.524,n/1.524]))
  }
  gallery(g,path,6.148,3.876,.614,true)
  for(const k of [-1,1]){
    const f=frame(g,k*10.051,0,0)
    range(f,10.414,5.806,3,{z:.627,H:3.921,levels:2,glass:true,cover:'grey',rise:1.574})
  }
  range(g,9.531,5.806,3,{z:.627,H:3.921,levels:2,clear:true,cover:'grey',rise:1.574,doors:[1]})
  inscription(g,-2.531,3.331,2.64,.916,'閱古樓')
  for(let j=0;j<5;j++)g.block('slab',0,-5.176+j*.443,-1.476,5.311,.453,1.758+j*.072,0xcdbead,B)
}

export function northCorridor(shop){
  yuegu(shop)
  gallery(shop,[[-717.853,1436.457],[-713.734,1447.696],[-706.546,1456.129],[-697.567,1465.157],
    [-689.363,1471.251],[-682.839,1472.121],[-661.194,1472.226],[-643.524,1472.199],
    [-619.256,1472.092],[-599.618,1472.411],[-588.149,1471.505],[-579.141,1467.778],
    [-568.87,1458.469],[-561.362,1451.848],[-554.141,1439.335]],4.114,3.492,.578)
  const p=lift(frame(shop,-640.927,1456.643,.006),.468)
  p.block('court',0,0,-.817,82.712,26.11,.817,0xc1b7a6,'ground',1.32)
  for(const [x,n,w,d,bays,levels] of [[-24.187,5.649,24.409,12.49,5,2],[3.942,5.677,29.056,12.657,7,2],
    [29.818,5.649,18.147,12.761,5,2],[-25.891,-8.441,22.763,7.62,5,1],
    [1.917,-8.883,23.761,7.654,5,1],[28.891,-8.683,22.387,7.659,5,1]]){
    const g=frame(p,x,n,0)
    range(g,w,d,bays,{levels,H:3.889,rise:d*.246,glass:true,cover:'grey'})
    for(let j=0;j<levels;j++)front(frame(g,0,0,N),w-1.628,d-1.49,.592+j*3.889,3.889,bays,[],{glass:true,rail:j>0,setback:0})
  }
  for(const x of [-38.544,-11.832,15.331,38.373])
    range(frame(p,x,-2.156,E),6.014,4.044,2,{H:3.499,open:true,stair:false,cover:'grey'})
  const quay=frame(shop,-654.879,1479.318,-.029)
  quay.block('base',0,0,-1.496,32.07,5.399,2.047,0xada18a,'bridge')
  quay.block('slab',0,0,.551,32.173,5.51,.134,0xc6bdaa,'bridge',1.562)
  quay.block('slab',0,-3.849,-.704,32.173,2.696,1.281,0xc6bdaa,'bridge',1.562)
  for(const k of [-1,1])stoneRail(frame(quay,k*15.862,0,E),5.127,.685,3)
}
