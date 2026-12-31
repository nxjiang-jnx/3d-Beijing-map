import {shopfront,shopSigns} from './westQianmenShops.js'
import {theatreShell} from './theatre.js'
import * as THREE from 'three'
import { squareKit, squareWgs84 } from './square.js'

// © OpenStreetMap contributors, ODbL. Bank 724540379 and footprint 4974233.
// All metre offsets use the local frame shared with Tian'anmen Square.
const pool=[
  [-755,268],[-761,268],[-772,272],[-779,277],[-785,287],[-791,313],
  [-797,362],[-800,397],[-800,440],[-796,464],[-790,489],[-783,505],
  [-774,513],[-760,517],[-725,522],[-696,524],[-680,525],[-662,525],
  [-635,524],[-602,520],[-579,515],[-567,510],[-560,503],[-553,483],
  [-548,460],[-545,439],[-545,410],[-547,360],[-552,321],[-559,286],
  [-567,275],[-581,268],[-600,266],[-647,264],[-685,264],[-740,266],
]
// West shops north to south 477760833..837, east shops 477760918, 912,
// 439956437, 477760907..905. Bay widths, storeys and colours are estimates.
// Each entry is [plan, estimated floors, frontage divisions, mapped signs].
const shops=[
  [[[-29.2,1149.3],[-17.5,1149.4],[-18.2,1154.8],[-13,1155.9],[-12.8,1172.6],[-16.7,1174.3],[-22.3,1173],[-22.3,1163.5],[-31.3,1162.7]],2,1,['星巴克']],
  [[[-26.7,1190.1],[-13.7,1191.1],[-13.7,1228.1],[-28.6,1228.3]],2,3,[]],
  [[[-27.5,1233.3],[-14.4,1232.9],[-14.6,1274.8],[-26.3,1274.3]],2,3,['','','天福号']],
  [[[-27,1279.2],[-13.7,1279.5],[-14.4,1333.6],[-27.7,1333.4]],3,4,[]],
  [[[-26.6,1395.5],[-13.1,1396.2],[-13.4,1338.1],[-27.8,1337.6]],2,4,['艾杰斯古绣庄','方砖厂69号炸酱面']],
  [[[17,1146.3],[31,1146.2],[31.3,1177.8],[17.3,1177.9]],2,2,['','喜茶']],
  [[[11.4,1199.3],[17.1,1194.5],[23.8,1195.4],[27.1,1198.7],[27.4,1237],[10.9,1237]],3,3,['','名创优品']],
  [[[11.8,1240.2],[30.5,1240.5],[29.9,1281.8],[11.2,1281.6]],3,3,['大白兔','古仁堂','杜莎夫人蜡像馆']],
  [[[13.2,1285.2],[29.5,1285.4],[30.3,1330.9],[12.1,1331.8]],2,3,[]],
  [[[15.1,1333.3],[30.5,1332.3],[30.8,1358.8],[13.4,1358.6],[12.5,1334.1]],3,2,['全聚德']],
  [[[13.9,1366.6],[32.1,1365.7],[33.5,1406],[14.5,1405.3]],2,3,['鲜芋仙','东来顺','都一处']],
]
const arch=[[-14.1,1178],[22.3,1178],[22.3,1182.6],[-14.1,1182.6]]
export const qianmenBounds=[pool,arch,...shops.map(row=>row[0])].map(pts=>pts.map(squareWgs84))

export function buildQianmen(ctx) {
  const kit=squareKit(ctx)
  shopSigns(kit)
  const {add,box,prism,line,column,roof,inscription,crown}=kit
  const light=0xd0c6b1, charcoal=0x4b5053, teal=0x1e615d, brass=0xc4974d, red=0xa5392a
  const bronzeColor=0x6b5237
  const sides=[-1,1]
  const X=-672.2, Z=413.9
  // Shell envelope 212.20 × 143.64 × 46.68 m.
  // https://en.wikipedia.org/wiki/National_Centre_for_the_Performing_Arts_(China)
  // The mapped outline also includes a ~5 m apron at water level. Angular
  // glass boundaries and panel pitches approximate the exterior photographs.
  prism(pool,0,0.12,0x568480,'water')
  pool.forEach((p,i)=>line(p,pool[(i+1)%pool.length],0.11,1.1,0.42,light,'wall'))
  for (const sign of sides) {
    const len=sign===1?33:72
    box(X,0.12,Z+sign*(72+len/2),29,0.07,len,0x426b71,'ground')
    for(let j=-4;j<=4;j++) box(X+j*3.52,0.19,Z+sign*(72+len/2),0.21,0.09,len,0xa0b3ac,'ground')
    for(let j=0;j<len;j+=4.8) box(X,0.28,Z+sign*(72+j),29,0.07,0.15,0x8daba7,'ground')
  }
  const tau=Math.PI*2
  const ring=Array.from({length:96},(_,i)=>[X+111.2*Math.sin(tau*i/96),Z+76.9*Math.cos(tau*i/96)])
  prism(ring,0.11,0.25,0x616967,'building')
  theatreShell(add,X,Z)
  const base=add(new THREE.CylinderGeometry(1,1,1,96),0x425664,'building',X,1.58,Z,106.4,2.46,72.2)
  base.material.roughness=0.42

  // Zhengyang Bridge five-bay paifang, way 824117437. Four nested crossbars
  // at each post create bracket clusters below the projecting glazed eaves.
  const posts=[-14.1,-8.9,-0.55,8.98,17.15,22.3]
  for(let j=0;j<posts.length;j++) {
    const x=posts[j],h=[7.8,10.1,12.7,12.7,10.1,7.8][j]
    box(x,0,1180.4,1.32,0.6,1.63,light)
    box(x,0.6,1180.4,0.97,1.04,1.37,0x978f7f)
    column(x,1.64,1180.4,0.38,h-1.64,red)
    for(let k=0;k<4;k++) {
      box(x,h-1.54+k*0.34,1180.4,1+k*0.44,0.32,1.1+0.54*k,k%2?teal:brass)
    }
  }
  for(let j=0;j<5;j++) {
    const x=(posts[j]+posts[j+1])/2, w=posts[j+1]-posts[j]
    const h=[7.8,10.1,12.7,10.1,7.8][j]
    box(x,h-2.46,1180.4,w,2.3,0.66,teal)
    for(let k=0;k<3;k++) box(x,h-2.54+k*1.02,1180.4,w+0.48,0.19,0.91,brass)
    for(let k=-1;k<=1;k++) box(x+0.29*w*k,h-1.49,1180.4,w*0.22,0.89,0.93,0x265478)
    const pitch=(w-.752)/6
    for(const k of sides){
      const v=1180.4+.563*k
      for(let i=0;i<6;i++){
        const u=x+pitch*(i-2.5)
        box(u,h-.717,v,pitch-.093,.417,.127,0x276057)
        box(u,h-.584,v+k*.084,pitch-.217,.135,.187,0xb09059)
        for(const l of sides){
          box(u+l*pitch*.29,h-.473,v,.218,.244,1.282,0x1d554b)
          box(u+l*pitch*.29,h-.237,v+.238*k,.325,.159,1.731,0x867845)
        }
      }
      for(let i=-3;i<=3;i++)box(x+pitch*i,h-2.174,v,.094,1.383,.117,0xa98548)
      for(const y of [h-2.361,h-2.179,h-1.043])box(x,y,v+.125*k,w,.068,.083,0xab873e)
      for(const l of sides)for(let i=0;i<4;i++)
        box(x+l*(w/2-.391-.177*i),h-3.298+.182*i,v-k*.166,.418,.319,.57,0x35675f)
    }
    roof(x,h,1180.4,w+2.15,3.5+j%2,1.47,0x35664f)
  }
  for (const sign of sides) {
    box(4.22,10.27,1180.4+sign*0.52,4.8,1.82,0.25,0x153b58)
    inscription('橋陽正',4.22,11.19,1180.4+sign*0.67,4.22,1.55,sign===1?0:Math.PI,'#ebcb79','#153b58')
  }
  // Tramway 127159286, with enough pedestrian space for the storefronts.
  box(0,0,1271,20.4,0.085,258,0xb2aa9f,'ground')
  for(const sign of sides) {
    line([1+sign*0.72,1162],[-2+sign*0.72,1404],0.09,0.18,0.055,0x55585a,'road')
    box(8.6*sign,0.085,1275,0.34,0.045,249,0x968e84,'ground')
    box(13.82*sign,0,1271,7.28,0.12,258,0xbfb6aa,'ground')
    for (let z=1146;z<1400;z+=6)
      box(13.82*sign,0.12,z,7.28,0.017,0.1,0xa39789,'ground')
    for(let z=1198;z<1390;z+=19.8) {
      const x=9.23*sign
      column(x,0.08,z,0.23,0.94,0x514840)
      column(x,0.96,z,0.095,3.9,0x4c4034)
      box(x,4.4,z,0.2,0.2,1.86,bronzeColor)
      for (const side of sides)
        add(crown,0xe8c89a,'building',x,4.82,z+0.74*side,0.35,0.57,0.35)
    }
  }
  for (const [index,[plan,floors,bays,labels]] of shops.entries()) {
    const xs=plan.map(p=>p[0]), zs=plan.map(p=>p[1])
    const left=Math.min(...xs), right=Math.max(...xs)
    const sign=right<0?-1:1, face=sign<0?right:left
    const height=floors*3.65+1.15
    const start=index===0?1156:index===6?1199.3:Math.min(...zs)
    const length=Math.max(...zs)-start, width=length/bays, xc=(left+right)/2
    const tone=[0xbcb3a2,0x9d9180,0xb0a08e,0x928b81][index%4]
    prism(plan,0,height,tone)
    for(let k=0;k<bays;k++) {
      const z=start+(k+0.5)*width
      const ornate=index===0||index===6||index===7||(index!==5&&(index+k)%3===0)
      const wall=ornate?light:k%2?0xbfad93:0x998778
      const wood=index%3===1?0x7a3826:0x523728
      const u=face-0.2*sign
      box(face+sign*0.72,0,z,1.85,height,width-0.12,wall)
      box(u,0.15,z,0.68,3.4,width-0.52,0x324040)
      for(let p=0;p<5;p++)
        box(u-0.39*sign,0.1,z+width*(p/4-0.5),0.39,3.96,0.29,wood)
      for(let l=1;l<floors;l++) {
        const y=4.82+(l-1)*3.55
        box(u-0.16*sign,y-0.2,z,0.47,0.28,width,light)
        for(let p=0;p<4;p++) {
          const t=z+width*((p+0.5)/4-0.5)
          box(u-0.19*sign,y+0.26,t,0.2,2.18,width*0.17,0x3d4748)
          box(u-0.31*sign,y+0.26,t,0.12,2.18,0.085,wood)
          box(u-0.31*sign,y+1.74,t,0.12,0.11,width*0.17,wood)
          if(ornate) box(u-0.24*sign,y+2.46,t,0.41,0.32,width*0.2,light)
        }
      }
      box(u-0.45*sign,3.55,z,0.44,1.08,width-0.28,wood)
      if(index<3||index>=5&&index<=7)shopfront(kit,index,k,u,z,width,height,sign)
      if(labels[k]&&index!==0&&index!==6&&(index!==7||k===1)&&index!==2) inscription(labels[k],u-0.71*sign,4.09,z,Math.min(width-0.7,labels[k].length*1.54),
        0.97,-sign*Math.PI/2,'#f7d695','#553426')
      box(u-0.65*sign,4.58,z,1.83,0.24,width-0.08,charcoal,'roof')
      if(ornate) {
        box(xc,height,z,right-left+0.48,0.58,width,0x958b79,'roof')
        box(u,height+0.25,z,0.78,0.71,width,light)
        box(u,height+0.96,z,0.82,0.72,width*0.46,wall)
        box(u,height+1.68,z,0.86,0.32,width*0.52,light)
      } else {
        roof(xc,height+0.14,z,width+0.63,Math.min(right-left+0.8,width+0.2),1.94,charcoal,true)
        if (right-left>width+0.2)
          box(xc,height,z,right-left+0.21,0.33,width,charcoal,'roof')
      }
      for(const side of sides) {
        const t=z+side*(width/2-0.67)
        add(crown,red,'building',u-1.08*sign,3.58,t,0.31,0.47,0.31)
      }
    }
  }
}
