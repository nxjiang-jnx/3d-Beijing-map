import {frame} from './palaceCining.js'
import {pitchRoof} from './palaceChaofang.js'
import {palaceRoof} from './palaceRoofs.js'
import {signs} from './palaceSurface.js'
import {serviceRoom} from './westMoatSouth.js'

// 端门西朝房 and the stands west of Tiananmen. © OpenStreetMap
// contributors, ODbL. Conform the two stepped aprons to 257208023/24.
// Compare the eight dark stair slots and the oblique west return in
// Beijing-3, June and December 2025, 1_-1_0. Temporary seating is omitted.
// https://www.dotdotnews.com/a/202106/25/AP60d53ca5e4b0c070ccc408a7.html
// https://baike.baidu.com/item/端门/16840817
// Widths are plan dimensions, levels and the column pitch estimates.
const B='building',W='wall',R='roof',P='road',red=0xa2382a,stone=0xcac6b8

export function officeRange(shop,rows,orientation){
  // 637953173. The road side is open between posts, the park side solid.
  for(const [x,n,w,d,gate] of rows){
    const g=frame(shop,x,n,orientation)
    const e=gate?6.527:4.946,z=.546,v=d/2-1.043,count=gate?7:12,dx=(w-.614)/count
    g.block('base',0,0,.093,w,d-.147,.453,stone,B,1.619)
    g.block('plaster',0,.984,z,w-.427,2*v-1.962,e-z-.199,0xeeb2a1,W)
    g.block('plain',0,0,e-.177,w-.242,d-.231,.139,0x522d22,B)
    for(let j=0;j<=count;j++){
      const u=(j-count/2)*dx
      g.drum('base',u,-v,z,.262,.241,.173,stone,B,12)
      g.drum('column',u,-v,z+.173,.157,.151,e-z-.854,0xe5977d,B,12)
      if(j===count)break
      const a=u+dx/2
      g.block('door',a,-v+1.924,z,dx-.112,.191,e-z-.82,0xc9846f,B,.853)
      g.block('lattice',a,-v+1.782,1.717,dx-.236,.088,e-2.632,0xd2a88a,B,.739)
      for(const k of [-1,0,1])g.block('plain',a+k*.433*dx,-v+1.676,.558,.083,.113,e-1.351,red,B)
      if(j%4===1)g.block('slab',a,-d/2-.481,.124,3.197,.969,.167,stone,B,1.428)
    }
    g.block('tie',0,-v,e-.818,w-.127,.359,.464,0xf4dfb3,B,dx)
    g.block('dougong',0,-v,e-.354,w+.053,.61,.33,0xd5b88d,B,dx/3)
    for(const s of signs)g.block('plaster',s*(w/2-.22),0,z,.339,2*v,e-z-.127,0xe3aa97,W)
    if(gate)palaceRoof(g,0,0,w+.97,d+.231,e,4.392,23.499,0,1,false,true)
    else pitchRoof(g,w,d,e,7.878)
  }
}
function offices(shop){
  officeRange(shop,[[-59.066,-419.979,48.479,7.744,false],
    [-59.174,-460.746,32.612,15.451,true],[-59.956,-501.169,48.103,7.69,false]],Math.PI/2-.0128)
  // #107 small grey range north of the separately visible service cover.
  const f=frame(shop,-38.696,-398.817,-.023)
  f.block('base',0,0,.084,11.248,5.089,3.853,0x9d988b,W,1.721)
  pitchRoof(f,11.613,6.234,3.941,5.989)
  for(const x of [-4,-2,0,2,4])f.block('door',x,-2.611,.201,1.886,.158,3.291,0xb98468,B,.934)
  // Temporary white roof at #108. The #549 cabinet is detached.
  serviceRoom(shop,-49.731,-526.95,8.458,4.791,-.015,2.856,0xb4ada3)
  const canopy=frame(shop,-43.276,-416.887,-.017)
  canopy.block('plain',0,0,2.984,18.111,17.451,.128,0xd7d4c7,R)
  for(const k of signs)for(let j=-2;j<=2;j++){
    canopy.block('plain',j*4.341,k*8.338,.083,.126,.155,2.927,0x6b6861,B)
    canopy.block('plain',j*4.341,0,2.816,.141,17.149,.168,0x736e6b,B)
  }
  shop.block('path',-52.227,-531.126,.127,18.072,2.379,0,0xd9d2be,P,1.32)
}

export function redWall(shop,x,n,u,v,d=3.461){
  const g=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x)),w=Math.hypot(u-x,v-n)
  g.block('base',0,0,.081,w,d+.086,.695,0xada695,W,1.763)
  g.block('plaster',0,0,.776,w,d,4.175,0xe2a392,W)
  g.block('plain',0,0,4.951,w,d+.241,.204,0x8e6744,W)
  pitchRoof(g,w,d+.638,5.178,6.164,true)
}

export function stand(shop,x,n,u,v,stairs){
  const len=Math.hypot(u-x,v-n),g=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
  let a=-len/2
  const slab=(left,right,y,depth,h,c)=>{
    if(right<=left)return
    g.block('plain',(left+right)/2,y,.119,right-left,depth,h-.119,c,B)
  }
  for(const opening of [...stairs,len/2+1.32]){
    const b=opening-1.32
    for(let j=0;j<10;j++){
      const h=1.033+j*.392
      slab(a,b,-5.891+1.18*j,1.182,h,0xa73a2d)
      const y=-5.891+1.18*j
      g.block('slab',(a+b)/2,y,h,b-a,1.177,.066,0xd07565,B,2.66)
      g.block('plain',(a+b)/2,y-.585,h-.098,b-a,.053,.091,0x752b26,B)
      g.block('plain',(a+b)/2,y-.584,h,b-a,.117,.082,0xc45843,B)
      const parts=Math.ceil((b-a)/2.842)
      for(let k=1;k<parts;k++){
        g.block('plain',a+(b-a)*k/parts,y,h+.061,.026,1.104,.011,0x87372d,B)
      }
    }
    slab(a,b,5.914,1.461,4.986,red)
    g.block('slab',(a+b)/2,5.916,4.986,b-a,1.487,.087,stone,B,1.131)
    g.block('plain',(a+b)/2,6.551,5.073,b-a,.217,.549,red,W)
    g.block('slab',(a+b)/2,6.551,5.622,b-a,.301,.096,stone,B,1.024)
    g.block('base',(a+b)/2,-6.519,.125,b-a,.221,.302,0xac9e8d,B,1.469)
    if(opening>len/2)break
    for(let j=0;j<25;j++){
      const y=-6.231+j*.511,h=.347+j*.186
      slab(b,b+2.64,y,.515,h,0x843025)
      g.block('plain',opening,y-.232,h,2.634,.057,.029,stone,B)
    }
    for(const s of signs){
      const q=opening+1.228*s
      for(let i=0;i<=6;i++)g.block('plain',q,-6.211+i*2.051,.124,.058,.061,1.211+i*.766,red,B)
      for(const h of [.879,1.291])g.band('plain',[q,-6.211,h],[q,6.095,h+4.597],.071,stone,B)
    }
    a=b+2.64
  }
}

export function buildSouthSquareSide(shop){
  offices(shop)
  // Keep the three arches of the garden entrance free through the wall.
  redWall(shop,-250.864,-574.884,-168.032,-575.978)
  redWall(shop,-146.961,-576.188,-58.632,-577.197)
  redWall(shop,-251.877,-625.895,-251.235,-574.955,3.053)
  stand(shop,-244.399,-591.078,-170.557,-590.863,[-28.867,-9.942,10.064,29.292])
  stand(shop,-146.52,-592.597,-119.729,-596.32,[-1.641])
  stand(shop,-119.729,-596.32,-52.166,-598.199,[-19.716,.274,20.412])
  // #555 is tree covered. #551 sits along the open pedestrian island.
  shop.block('grass',-281.18,-602.859,.121,8.943,7.521,0,0xf8f7ed,'green')
  // The existing continuous grass island already includes #551.
  const f=frame(shop,-257.966,-635.442,-.011)
  f.block('plain',0,0,3.884,12.249,15.516,.233,0xf1eee4,R)
  for(const s of signs){
    for(let i=-2;i<=2;i++)f.block('plain',s*5.731,3.628*i,.071,.167,.17,3.826,0x898983,B)
    f.block('plain',s*5.731,0,3.622,.188,15.417,.266,stone,B)
  }
}
