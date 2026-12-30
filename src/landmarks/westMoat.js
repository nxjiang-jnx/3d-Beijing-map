import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {buildFuyou} from './fuyou.js'

// 北长街、筒子河. Geometry in metres, in the same frame as the palace.
// © OpenStreetMap contributors. Ways 650010553–571, 478553688/9/94,
// 625786044/5, 42740551, 650006867/70, 652345084. Full IDs in refine.js.
// https://zh.wikipedia.org/wiki/北长街 and /wiki/西华门 for orientation.
// 2025 summer and winter 1_-1_-1. Compare the east bank ridge and the courtyards
// relative to Fuyou Temple, rather than moving all the roofs with parallax.
// Roof pitches, eave heights, doors, window patterns and colours are inferred.
// Do not assume a single metre-height raster cell describes all connected roofs.
const R='roof',B='building',W='wall',wood=0x5e4036,grey=0x605f5b
const east=1.551,west=-1.59,north=Math.PI-.02

// Independently resolved ridges in the order of the map, north to south.
// Centre, span, depth, bearing, eave, rise, bays, openings, hip setback.
// The short end returns leave the light wells between 850, 767 and 766 open.
const ranges=[
  [-467.14,634.12,35.08,8.48,-.01,4.38,1.91,9,[2,4,6],1.25],
  [-480.14,620.92,17.89,8.18,east-.016,3.78,1.69,5,[1,3]],
  [-454.28,620.96,17.96,9.24,west,3.84,1.93,5,[2]],
  [-473.18,615.01,5.82,6.22,north,3.24,1.27,2,[1]],
  [-461.85,614.87,5.36,6.36,north,3.18,1.32,2,[0]],
  [-466.59,604.92,34.32,13.17,.013,5.02,2.55,9,[2,4,6],1.34],
  [-465.32,588.87,35.35,4.95,north+.022,3.14,1.09,11,[2,5,8]],
  [-479.25,594.76,7.08,7.67,east,3.47,1.37,2,[1]],
  [-453.46,594.74,6.97,10.59,west,3.49,1.41,2,[0]],
  [-470.38,580.1,22.19,5.71,-.019,3.34,1.24,7,[3]],
  // 650010564. Keep the mapped small return, but let the neighbouring
  // roof and the obscured outer edge constrain its eaves. Height inferred.
  [-448.74,578.73,8.19,4.97,-.018,3.14,1.13,2,[0]],
  [-461.64,569.22,35.02,11.38,-.015,4.32,2.29,9,[1,4,7],.82],
  [-468.24,556.55,11.52,6.61,east,3.44,1.28,3,[1]],
  [-447.07,555.41,11.12,6.06,west,3.31,1.36,3,[0]],
  [-464.15,545.98,31.56,5.87,north,3.41,1.23,9,[1,4,7]],
  [-459.64,536.06,31.82,7.36,-.017,4.02,1.71,9,[2,5]],
  [-464.74,526.12,17.54,8.77,-.014,4.09,1.88,5,[2]],
  [-479.97,509.4,28.71,9.44,east,4.07,1.97,7,[2,5]],
  [-452.69,511.17,12.88,11.22,west,4.29,2.13,3,[1],1.68],
  [-465.49,501.02,17.08,7.52,north,3.65,1.56,5,[2]],
  [-465.19,505.94,13.32,3.04,north,2.96,.71,5,[2]],
  // Staggered ridges of 478553694. The south side has a recessed centre.
  [-473.19,479.62,19.77,9.08,-.02,4.32,1.98,5,[1,3]],
  [-457.42,474.21,23.37,11.31,west-.01,4.47,2.4,7,[2,5],2.71],
  [-480.44,469.99,10.24,6.14,east,3.62,1.32,3,[0]],
  [-469.83,471.63,14.12,6.32,north,3.78,1.43,4,[1]],
  [-462.75,451.51,14.71,4.19,-.041,3.11,.89,5,[2]],
  [-480.02,449.09,12.03,6.97,east,3.73,1.32,3,[1]],
  // T-shaped north court, detached middle hall and small square court.
  [-464.34,414.02,31.98,10.66,-.035,4.71,2.32,9,[2,4,6],1.16],
  [-468.37,403.78,10.46,7.47,east,3.86,1.61,3,[1]],
  [-467.12,389.29,30.62,8.33,-.036,4.09,1.75,9,[2,6]],
  [-465.93,378.19,35.26,8.14,-.033,4.17,1.82,9,[2,5]],
  [-470.45,366.08,15.76,6.41,east,3.69,1.29,5,[1,3]],
  [-451.94,365.76,15.94,7.45,west,3.77,1.45,5,[2]],
  [-460.64,354.21,25.06,8.12,north,3.97,1.87,7,[3]],
  // Long L on the water. The return stops against the eastern ridge.
  [-453.83,295.26,51.95,10.11,west+.008,4.62,2.09,15,[2,6,10,13],2.57],
  [-472.11,312.48,26.41,7.63,-.014,4.15,1.55,7,[2,5]],
  [-481.07,317.53,8.05,3.21,-.012,3.11,.67,3,[1]],
  [-472.82,290.41,23.95,12.71,-.012,4.15,2.52,7,[1,3,5],2.19],
  [-474.28,222.19,25.47,5.83,east-.022,3.23,1.18,7,[2,5]],
  [-462.66,215.44,18.74,6.84,north-.017,3.68,1.41,5,[2]],
  [-507.72,465.14,25.51,5.03,east+.031,3.31,.96,7,[1,4]],
  [-509.95,344.13,10.83,5.21,east-.013,3.31,1.13,3,[1]],
  // Long grey gable along the east bank of the moat, separate from the rampart.
  [-390.48,241.34,149.86,12.26,-1.574,4.93,2.48,41,[3,10,17,23,30,37]]
]

function house(shop,[x,n,w,d,a,h,rise,bays,doors,hip=0]){
  const {block,band,grid,face}=frame(shop,x,n,a)
  const y=d/2-.61,pitch=(w-.58)/bays
  block('base',0,0,.043,w-.15,2*y+.38,.38,0xbab5ab,B,2.1)
  block('base',0,0,.423,w-.45,2*y,h-.54,0xa49f96,W,2.53)
  block('plain',0,0,h-.32,w-.12,d-.37,.21,wood,B)
  for(let i=0;i<bays;i++){
    const m=(i+.5-bays/2)*pitch,door=doors.includes(i)
    const b=door?.46:1.23,half=pitch*(door?.398:.363)
    band('door',[m-half,-y-.033,b],[m+half,-y-.033,b],h-b-.67,0xb4a8a0,B,2)
    const sill=door?1.41:b+.11
    band('lattice',[m-half+.08,-y-.055,sill],[m+half-.08,-y-.055,sill],h-sill-.84,0xa9b9bf,B,3)
    for(const t of [-1,0,1])block('plain',m+t*half,-y-.079,b,.072,.093,h-b-.63,wood,B)
    block('plain',m,-y-.12,b-.04,half*2+.17,.26,.096,wood,B)
    if(door)block('base',m,-y-.44,.035,2*half+.29,.61,.195,0xd4cdbc,B,1.57)
  }
  for(const k of signs){
    block('plain',0,k*(y+.09),h-.69,w-.26,.21,.33,wood,B)
    const p=(u,t)=>[u*(w/2-t*hip),k*d/2*(1-t),h+rise*t*(.72+.28*t)]
    // Use shared rows, including the grey cover tile ribs, even for the 150 m run.
    const stripes=4*Math.round(w/.342),rows=[],rib=[0,.031,.054,.031]
    for(let j=0;j<=5;j++){
      const v=j/5,row=[]
      for(let i=0;i<=stripes;i++){
        const q=p(2*i/stripes-1,v)
        q[2]+=rib[i%4]
        row.push([q,i/32,v*Math.hypot(d/2,rise)])
      }
      rows.push(row)
    }
    grid('clay',rows,grey,R)
    band('plain',p(-1,0),p(1,0),-.17,0x524844,R)
    const verge=(u,t)=>[k*(w/2-hip*t),u*d/2*(1-t),h+rise*t*(.72+.28*t)]
    for(let j=0;j<5;j++){
      const t=j/5,T=(j+1)/5
      const panel=[verge(-1,t),verge(1,t),verge(1,T)]
      if(j<4)panel.push(verge(-1,T))
      face('plain',panel,hip?0x6d6e68:0x96908a,R)
    }
  }
  block('plain',0,0,h+rise-.046,w-hip*2+.07,.32,.218,0x74726b,R)
}

// Flat parapets clearly distinct from the sloping eaves at the south end.
function terrace(shop,x,n,w,d,h){
  const {block,band}=shop
  block('base',x,n,.04,w,d,h-.04,0xc2bfb5,B,2.7)
  block('slab',x,n,h,w,d,.081,0x958f84,R,1.39)
  for(const k of signs){
    block('base',x+k*(w/2-.11),n,h,.22,d,.4,0xa59f93,R,1.4)
    block('base',x,n+k*(d/2-.11),h,w,.22,.4,0xa59f93,R,1.4)
    const count=Math.ceil(w/3.23)
    for(let j=0;j<count;j++){
      const u=x+(j+.5-count/2)*w/count,v=n+k*(d/2+.027)
      for(let z=1.07;z+1.69<h;z+=3.39)
        band('plain',[u-.87,v,z],[u+.87,v,z],1.69,0x47555b,B)
    }
  }
}

export const moatTrees=[
  [-475,338,8,4.2],[-465,339,8.6,4.8],[-472,330,7.2,3.6],
  [-466,303.19,5.61,2.18],[-454.98,579.64,6.59,2.97],
  [-477.5,707.8,7,2.9],[-454.5,708.8,7.3,3.1],[-471,695.5,7.6,2.7],[-461,691,8,3.1],
  [-473,687.1,8.3,2.7],[-462,686.2,8,3.1],[-480,681,9,3.3],[-476,672.7,9.4,3.8],
  [-454,672,7.5,2.9],[-459,668,8.4,3.1],[-476,648,7.3,2.8],[-461,648,7.2,2.7],
  [-480,560,7.3,3.4],[-459,558,8.4,3.6],[-482,536,7,2.4],[-451,497,6.5,2.9],
  [-460,458,8,2.6],[-450,453,7.4,2.9],[-461,440,9,4.3],[-453,432,8.5,3.4],
  [-468,431,8,4],[-478,405,7,3.6],[-459,401,7.7,2.8],[-481,366,7.2,3.6],
  [-454,343,9,4.1],[-457,331,7.9,3.6],[-479,244,8.3,3.8],[-456,228,7.1,2.8]
]
export function buildWestMoat(shop){
  buildFuyou(shop)
  for(const row of ranges)house(shop,row)
  terrace(shop,-511.7,268.29,6.45,8.38,3.96)
  terrace(shop,-454,252.46,9.84,33.15,7.26)
  terrace(shop,-466.22,246.12,14.51,20.16,6.87)
  terrace(shop,-467.98,266.14,18.13,5.91,4.14)
  const {block}=shop
  // June tree crowns and winter ground replace the former L-shaped
  // extrusion at face 613. The original record remains in the register.
  block('grass',-468.16,335.8,.065,28.74,20.77,0,0xaeb38c,'green')
  block('path',-483.2,335.7,.084,2.19,26.47,0,0xc2bdb4,'road',1.39)
  block('base',-466,303.19,.117,3.2,3.1,.16,0x8f877f,'ground')
  block('grass',-466,303.19,.279,2.98,2.88,0,0xabaf89,'green')
  for(const [x,n,w,d] of [[-467,616,34.5,49],[-465,548,35,73],[-465,500,33,50],
    [-464,469,34.4,49.4],[-466,385,35,73],[-466,260,35,107]]){
    block('court',x,n,.055,w,d,0,0xcfc5b4,'ground',1.23)
  }
  for(const [x,n,w,d] of [[-466,622,2.38,12],[-467,558,22,2.1],[-469,515,3,17],
    [-464,404,19,2.23],[-460,365,2.4,19],[-462,290,2.5,36]]){
    block('path',x,n,.079,w,d,0,0xf1ebdc,'road',1.32)
  }
  for(const [x,n,w,d] of [[-484.79,629,.41,24],[-484.07,557,.4,54],[-485.21,462,.39,48],
    [-466.48,441.64,34.43,.41],[-484.43,389,.41,65],[-485.77,268,.41,103]]){
    block('base',x,n,.05,w,d,2.41,0xaba9a3,W,2.4)
    block('plain',x,n,2.46,w+.22,d+.22,.21,grey,R)
  }
}
