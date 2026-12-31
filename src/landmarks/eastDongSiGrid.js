import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'
import {bike} from './eastJingShanDetail.js'
import {glass} from './eastDongSiGlass.js'

// South side of Chaoyangmen Neidajie at Dongsi. The northern envelope
// follows way 352521247 (© OpenStreetMap contributors, ODbL), with the
// curved roof perimeter and skylight checked in June and December 2025.
// Western glass bow, stepped centre, vertical fins, shop and bus shelter
// from April 2021 and January 2023. Offsets, framing, plant, rear walls
// and all heights are estimates. The shop label dates from the street view.
// https://map.baidu.com/?panotype=street&panoid=09002200122104231619073437C
// https://map.baidu.com/?panotype=street&panoid=09002200122301081453426951C
// https://map.baidu.com/?panotype=street&panoid=09002200122301081453451951C
// https://map.baidu.com/?panotype=street&panoid=09002200122301081453462421C
// https://map.baidu.com/?panotype=street&panoid=09002200122301081453472741C
const B='building',W='wall',R='roof',G='ground'
const steel=0x35404a,seam=0x242e35,metal=0x65707a
const rows=[
  [17,1914.51,1036.37,78.8,55.99,-.04,0]
]
export const eastDongSiGridTrees=[
  [1876.427,1067.477,13.345,4.437],
  [1886.02,1067.239,10.789,3.369],
  [1900.647,1066.746,10.32,3.647],
  [1917.568,1065.576,10.637,3.163],
  [1931.195,1064.989,12.362,3.438],
  [1943.875,1066.471,10.998,3.317]
]
const width=78.678
// Plan stationing measured from the west end of the rear wall.
// Spline at the central re-entrant corner, rounded at the east return.
const nodes=[[0,43.98,-.26],[18,39.981,-.203],[26,39.139,.054],
  [42,44.383,.436],[57,52.234,.428],[69,56.611,.068],[width,55.946,-.27]]
function front(x){
  let i=1
  while(i<nodes.length-1&&x>nodes[i][0])i++
  const [a,p,u]=nodes[i-1],[b,q,v]=nodes[i],s=(x-a)/(b-a)
  return p+(q-p)*s*s*(3-2*s)+(b-a)*s*(1-s)*(u*(1-s)-v*s)
}
function strip(f,x,y,fn,h,H,col,kind){
  f.quad('plain',[[x,fn(x),h],[y,fn(y),h],[y,fn(y),H],[x,fn(x),H]],col,kind)
}
function deck(f,x,y,lo,hi,z,col,kind){
  f.quad('plain',[[x,lo(x),z],[y,lo(y),z],[y,hi(y),z],[x,hi(x),z]],col,kind)
}
function blade(f,x,n,h,H){
  f.block('plain',x,n,h,.08,.286,H-h,0x454f5a,B)
  f.block('plain',x,n+.142,h,.037,.035,H-h,metal,B)
}
function curtain(f,a,b,count,face,mode){
  const l=mode===0?8.618:mode===1?4.915:.542
  const t=mode===0?24.604:23.907
  const panes=mode===0?16:mode===1?19:23
  const pane=(t-l)/panes,step=(b-a)/count
  for(let i=0;i<count;i++){
    const x=a+i*step,y=a+(i+1)*step,back=r=>face(r)-.187
    const sample=r=>face(r)+.059
    deck(f,x,y,r=>34.861,face,l,0x283039,B)
    deck(f,x,y,r=>34.861,face,t,0x353e48,R)
    for(let j=0;j<panes;j++){
      const z=l+j*pane
      // Panes share a sky gradient, with alternating floor spandrels
      // and occasional projecting vents seen along the western curve.
      const tone=(mode===1&&j%4===0)?0x364958:j<5&&mode===2?0x405668:
        [0x7795b0,0x829eb6,0x8da7c4,0x839dbc][(Math.floor(i/4)+Math.floor(j/6))%4]
      strip(f,x,y,face,z,z+pane,tone,B)
      strip(f,x,y,sample,z,z+.065,seam,B)
      if(i%3===1&&j%4===2&&j>=5){
        strip(f,x+step*.18,x+step*.82,r=>face(r)+.073,z+.123,z+pane-.083,steel,B)
        strip(f,x+step*.22,x+step*.78,r=>face(r)+.084,z+.173,z+pane-.152,0x647e99,B)
      }
    }
    f.block('plain',x,face(x)+.042,l,.067,.094,t-l,seam,B)
    if(i===0||i===count-1){
      const u=i===0?x:y
      f.quad('plain',[[u,34.861,l],[u,face(u),l],[u,face(u),t],[u,34.861,t]],steel,W)
    }
    // Keep the bottom return solid at oblique viewing angles.
    strip(f,x,y,back,l-.221,l,steel,B)
    deck(f,x,y,back,face,l-.221,seam,B)
  }
}
function envelope(f){
  const h=26.421,low=x=>front(x)-3.521
  f.block('lime',width/2,17.426,.089,width,34.852,h-.089,0x51504e,W,3.567)
  for(let i=0;i<88;i++){
    const x=width*i/88,y=width*(i+1)/88
    const solid=i<=3||i>=73||i>=37&&i<=41
    deck(f,x,y,()=>34.85,front,h,0x958e85,R)
    strip(f,x,y,front,h-.063,h+.232,steel,R)
    strip(f,x,y,front,solid?4.423:23.948,h-.066,steel,W)
    strip(f,x,y,low,.265,solid?4.429:23.946,i%3?0x38475a:0x425062,B)
    if(solid)deck(f,x,y,low,front,4.423,seam,B)
    else deck(f,x,y,()=>34.879,front,23.945,seam,B)
    for(let j=0;j<3;j++){
      const u=x+(y-x)*j/3
      blade(f,u,front(u)+.042,solid?4.431:23.948,h-.027)
    }
    f.block('plain',x,low(x),.261,.13,.249,8.847,0x242d36,B)
    for(const z of [.352,2.913,4.273,5.946,8.017])strip(f,x,y,r=>low(r)+.131,z,z+.104,seam,B)
    if(i%7===4&&i<37)f.drum('plain',x,low(x)+.551,.114,.231,.237,8.586,0x576069,B,12)
  }
  const bow=x=>front(x)+.849+4.871*Math.sin((x-3.577)/23.835*Math.PI)
  curtain(f,3.577,27.412,15,bow,0)
  curtain(f,27.412,33.081,5,x=>front(x)-1.871,1)
  curtain(f,37.554,44.827,5,x=>front(x)-.938,2)
  curtain(f,44.827,56.135,8,x=>front(x)-2.166,2)
  curtain(f,56.135,65.268,6,x=>front(x)-1.333,2)
  for(const x of [0,width]){
    const g=frame(f,x,0,x?Math.PI/2:-Math.PI/2)
    const len=front(x)-34.852,side=x?1:-1
    g.block('plain',side*(34.852+len/2),.195,.09,len,.443,h-.09,steel,W)
    for(let i=0;i<len/.336;i++)g.block('plain',side*(34.861+i*.336),-.062,4.15,.073,.183,h-4.171,0x48545c,B)
  }
  const shop=frame(f,71.486,52.361,Math.PI)
  shop.block('plain',0,-.842,3.871,13.378,1.821,1.374,0x2e5055,B)
  glyph(shop,-2.45,-1.779,4.536,4.982,.727,'国家电网',0xf2f4ef)
  glyph(shop,2.892,-1.786,4.528,4.953,.548,'STATE GRID',0xf3f4f3)
  for(let j=-4;j<=4;j++){
    const u=j*1.392
    glass(shop,u,-.901,.262,1.303,.815,3.591,0xeadfdc)
    shop.block('plain',u-.677,-1.334,.218,.082,.143,3.638,metal,B)
    shop.block('plain',u,-1.321,2.909,1.421,.165,.112,metal,B)
  }
  for(let j=0;j<3;j++)shop.block('base',0,-1.582-j*.389,.116,12.956,.429,.12*(3-j),0x979892,G,1.583)
}
function top(f){
  const g=frame(f,34.971,19.922,0)
  g.block('base',0,0,26.421,43.821,16.379,.755,0xa29c91,R,2.113)
  // The narrow barrel light runs parallel to the long axis of the roof.
  for(let j=0;j<12;j++){
    const pt=(x,i)=>[x,3.189*Math.cos(i*Math.PI/12),27.183+1.898*Math.sin(i*Math.PI/12)]
    const a=pt(-20.291,j),b=pt(20.291,j),c=pt(20.291,j+1),d=pt(-20.291,j+1)
    g.quad('plain',[a,b,c,d],j===5||j===6?0xdadfda:0x7599b2,R)
    for(const k of signs){
      const u=k*20.29
      g.face('plain',[[u,0,27.083],pt(u,j),pt(u,j+1)],0xa6a8a5,R,[[.5,.5],[0,0],[1,0]])
    }
    for(let t=-10;t<=10;t++){
      const u=t*2.009
      const rib=(x,i)=>{const p=pt(x,i);p[2]+=.053;return p}
      g.quad('plain',[rib(u-.051,j),rib(u+.051,j),rib(u+.051,j+1),rib(u-.051,j+1)],0xced1ca,R)
    }
  }
  for(const [x,n]of [[-13.061,6.534],[4.171,6.534],[-7.517,-6.595],[8.491,-6.595]]){
    g.block('plain',x,n,27.173,7.829,4.892,1.842,0x969693,R)
    g.block('plain',x,n,29.014,8.168,5.111,.174,0x8096aa,R)
  }
  f.block('base',65.271,15.764,26.424,15.632,17.387,1.491,0x746d65,R,1.953)
  f.block('plain',3.588,19.019,26.421,6.339,11.273,1.286,0xa59889,R)
  for(let j=0;j<8;j++){
    f.drum('plain',34.718+j*2.713,4.311,26.422,.986,.973,1.045,0xa2a299,R,12)
    f.drum('plain',34.718+j*2.713,4.311,27.468,.819,.816,.069,0x6f7070,R,12)
  }
}
function eastWall(f){
  const g=frame(f,width,17.426,Math.PI/2)
  for(let j=0;j<6;j++){
    const z=5.119+j*3.452
    for(let k=-5;k<=5;k++){
      glass(g,k*3.008,-.059,z,2.913,.137,1.924,0xdee4ee)
      g.block('plain',k*3.008,-.142,z+.821,2.94,.093,.059,steel,B)
    }
    g.block('plain',0,-.143,z-.171,33.248,.229,.177,0xb1aca3,B)
  }
  for(const u of [-12.445,0,12.445])g.block('plain',u,-.22,.096,.555,.632,5.011,0x696259,B)
  const rear=frame(f,39.342,0,0)
  for(let i=0;i<6;i++)for(let j=-10;j<=10;j++){
    const u=3.608*j,z=1.561+i*3.953
    glass(rear,u,-.053,z,2.706,.107,1.964,0xcacccc)
    rear.block('plain',u,-.117,z-.074,2.839,.179,.088,0x989691,B)
  }
  for(let j=0;j<7;j++)f.block('plain',.019,17.531,1.043+j*3.648,.111,33.947,.095,0x736e65,W)
}
function forecourt(f){
  f.block('path',34.173,55.714,.086,60.337,11.439,0,0xaba9a3,G,1.412)
  f.block('path',32.092,46.787,.084,46.651,7.215,0,0xaca8a2,G,1.609)
  const g=frame(f,32.941,58.144,Math.PI)
  for(const u of [-9.117,0,9.117]){
    g.block('plain',u,.067,3.147,8.854,2.741,.197,0x4d5456,B)
    g.block('plain',u,.119,3.344,8.921,2.589,.118,0x8c9290,R)
    for(const k of signs){
      g.drum('plain',u+k*3.895,.443,.097,.09,.085,3.05,steel,B,12)
      g.block('plain',u+k*2.237,.408,.43,3.092,.302,2.284,steel,B)
      g.block('plain',u+k*2.237,.228,.573,2.932,.096,1.984,k>0?0x476b72:0x58767e,B)
      g.block('plain',u+k*2.237,.156,2.386,2.927,.048,.172,0xd4d3c3,B)
      g.block('plain',u+k*2.237,.126,.564,2.858,.037,.251,0x314854,B)
    }
  }
  for(let j=0;j<6;j++)bike(g,15.569+j*.674,1.348,.963,j%2?0xbc9833:0x376279)
}
export function buildEastDongSiGrid(shop){
  const [,x,n]=rows[0]
  const f=frame(shop,x-40.455,n-25.581,-.05028)
  envelope(f)
  eastWall(f)
  top(f)
  forecourt(f)
}
