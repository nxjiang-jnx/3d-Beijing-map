import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

// 西华门桥两端、南长街东侧. Dimensions in the palace frame, metres.
// © OpenStreetMap contributors, ODbL. gardens7/-1_0, source numbers below.
// 318/319: 42740548/49. 313–317: 660731178/80, 656349093/94/95.
// 327/328: 656349097/96. 342, 298, 295, 424: 652280950, 650006871/73/75.
// 290–292,423: 660667475/74/70/72. 284–288: 650006877/83/80/82/85.
// The bridge, roadway, and stone rails (1031650602/08/09) are in streets.js.
// https://www.dpm.org.cn/explore/building/236501.html
// https://commons.wikimedia.org/wiki/File:West_Glorious_Gate_(20220213150635).jpg
// https://commons.wikimedia.org/wiki/File:West_Glorious_Gate_(20220213150647).jpg
// https://commons.wikimedia.org/wiki/File:Xihuamen_Ave_near_West_Glorious_Gate_(20220213150536).jpg
// Beijing-3 summer and winter 2025, 1_-1_0 & 1_-1_-1, compared relative to
// the parapets and the waterline. Keep map coordinates for the ground plan.
// Roof breaks, openings, heights, detailing and tree dimensions are inferred.
// The 13.5–19.5 m samples on low banks include canopy / adjacent structures.
const B='building',W='wall',R='roof',grey=0x626260,wood=0x59483b
const N=Math.PI,E=N/2

// Source, centre, ridge length, transverse span, orientation, eave, rise,
// bays and door indices. Shorter ridges follow the steps in the parcel edge.
const rows=[
  [318,-389.38,159.12,12.73,8.73,.003,3.52,1.78,3,[1]],
  [319,-386.88,102.92,12.72,8.72,N+.002,3.45,1.73,3,[1]],
  [313,-462.55,184.34,12.07,5.17,-.021,3.44,1.17,3,[1]],
  [314,-452.23,172.67,20.2,7.75,-E-.035,3.78,1.69,5,[1,3]],
  [314,-451.92,159.66,6.17,5.5,N-.035,3.24,1.22,2,[1]],
  [315,-471.86,171.42,18.76,8.19,E-.025,3.69,1.67,5,[2]],
  [316,-472.66,158.7,7.14,6.36,-.027,3.37,1.23,2,[0]],
  [317,-462.8,157.56,12.31,8.06,N-.033,3.58,1.57,3,[1]],
  [327,-480.18,158.69,17.91,7.59,E-.016,3.58,1.48,5,[1,3]],
  [328,-479.09,193.6,9.03,9.07,-.001,3.75,1.82,3,[1]],
  [328,-476.69,186.1,13.78,5.71,.001,3.41,1.24,4,[1]],
  // The south end of 298 is a leafy setback, beside the short cross wing.
  [298,-452.15,97.14,22.91,9.79,-E,3.97,1.97,6,[1,4]],
  [295,-462.75,78.48,10.86,5.88,N,3.25,1.25,3,[1]],
  [342,-481.05,96.6,16.81,8.61,E-.027,3.48,1.54,5,[1,3]],
  [424,-466.2,65.56,32.86,7.66,.028,3.93,1.65,9,[1,4,7]],
  [423,-450.31,41.12,19.53,3.12,-E+.009,3.28,.72,5,[2]],
  [423,-454.14,41.09,19.52,4.06,-E+.009,3.39,.92,5,[1,3]],
  [292,-463.75,48.23,9.61,6.57,.041,3.33,1.28,3,[1]],
  [291,-462.15,29.81,7.97,6.05,N+.028,3.18,1.11,2,[0]],
  [288,-463.64,-3.37,33.61,7.27,N+.014,3.86,1.68,9,[1,4,7]],
  [288,-450.19,6.48,12.01,6.47,-E+.014,3.67,1.46,3,[1]],
  [286,-471,-11.64,8.96,4.93,-.016,3.29,1.01,3,[1]],
  [287,-457.51,-12.04,10.86,4.91,-.013,3.36,1.07,3,[1]],
  [285,-449.6,-24.7,15.43,5.36,-E-.035,3.55,1.17,4,[1,3]],
  // Keep the two slots within 284 open. The lower edge follows 468870459.
  [284,-476.56,-30.4,26.35,6.08,E+.011,3.57,1.36,7,[1,5]],
  [284,-465.84,-23.35,12.52,5.86,-E+.011,3.39,1.16,3,[1]],
  [284,-463.44,-32.58,19.72,5.29,N+.011,3.43,1.19,5,[1,3]],
  [284,-470.24,-39.55,7.92,6.19,E+.011,3.37,1.23,2,[0]]
]

export function tiledRange(shop,[source,x,n,w,d,a,eave,rise,count,doors]){
  const {block,band,grid,face}=frame(shop,x,n,a)
  const gate=source===318||source===319||source===42740565
  const colour=gate?0x713531:wood
  const half=d/2,wall=half-(gate?.82:.49)
  const pitch=(w-.68)/count,roof=gate?0x52595a:rise>1.42?grey:0x76746c
  block('base',0,0,.039,w-.21,wall*2+.34,.36,0xb2ac9f,B,1.94)
  block('base',0,0,.399,w-.29,wall*2,eave-.57,0xaba69e,W,2.08)
  for(let i=0;i<count;i++){
    const m=(i+.5-count/2)*pitch,door=doors.includes(i)
    const b=door?.41:1.06,r=Math.min(pitch*(door?.389:.356),1.39)
    const top=eave-.57,sill=door?1.28:1.19
    band('door',[m-r,-wall-.027,b],[m+r,-wall-.027,b],top-b,gate?0xcb8e84:0xa09080,B,2)
    band('lattice',[m-r+.076,-wall-.05,sill],[m+r-.076,-wall-.05,sill],top-sill-.13,
      gate?0xc9b39a:0xabb2ae,B,gate?4:2)
    for(const u of [-1,0,1])block('plain',m+u*r,-wall-.069,b,.081,.098,top-b,colour,B)
    block('plain',m,-wall-.074,b-.05,2*r+.19,.16,.105,colour,B)
    if(door)block('base',m,-wall-.4,.041,r*2+.27,.61,.185,0xc6bcaa,B,1.46)
  }
  if(gate){
    for(let j=0;j<=count;j++){
      const m=(j-count/2)*pitch
      block('base',m,-wall-.24,.066,.39,.4,.33,0xa3a096,B)
      block('plain',m,-wall-.24,.396,.242,.23,eave-.73,colour,B)
    }
    block('plain',0,-wall-.21,eave-.59,w-.5,.31,.27,colour,B)
    for(let i=0;i<35;i++)block('plain',(i-17)*w/36,-half+.24,eave-.291,.104,.57,.099,0x6a5140,R)
  }
  // Raised brick base, drip course and shallow pilasters on the blank side
  // of the long river ranges. Keep the openings facing into the courts.
  block('base',0,wall+.028,.403,w-.19,.114,.407,0x827f78,W,2.22)
  block('plain',0,wall+.078,.81,w-.18,.093,.071,0x8b857b,W)
  block('plain',0,wall+.049,eave-.678,w-.21,.176,.13,0x81786c,W)
  if(w>15)for(let i=0;i<=count;i++){
    const x=(i-count/2)*pitch
    block('base',x,wall+.057,.827,.278,.13,eave-1.45,0x9f9b91,W)
  }
  // Four samples per pitch give the barrel a curved cross-section. The
  // clay map supplies eight runs across and a metre of overlap down slope.
  const at=t=>eave+rise*t*(.72+.28*t)
  const strips=4*Math.round(w/(gate?.26:.347)),steps=gate?7:4
  const relief=[0,.011,.071,.011]
  for(const s of signs){
    block('plain',0,s*(wall+.073),eave-.49,w-.23,.158,.33,colour,B)
    const runs=[]
    for(let j=0;j<=steps;j++){
      const t=j/steps,row=[]
      const len=Math.hypot(t*half,at(t)-eave)
      for(let i=0;i<=strips;i++)row.push([[(i/strips-.5)*w,s*half*(1-t),at(t)+relief[i%4]],i/32,len])
      runs.push(row)
      if(!j)continue
      const p=(k,v)=>[s*w/2,k*half*(1-v),at(v)],q=t-1/steps
      const panel=[p(-1,q),p(1,q),p(1,t)]
      if(j<steps)panel.push(p(-1,t))
      face('plain',panel,gate?0x784435:0x85837e,W)
      for(const k of signs){
        const lo=p(k,q),hi=p(k,t)
        const height=t=>gate?.14+.21*t**4+.079*(1-t)**4:.118
        const cap=([u,v,h],off,t)=>[u+off,v,h+height(t)]
        face('plain',[lo,hi,cap(hi,0,t),cap(lo,0,q)],gate?0x605c55:0x74716a,R)
        face('plain',[cap(lo,-.095,q),cap(hi,-.095,t),cap(hi,.095,t),cap(lo,.095,q)],0x807d74,R)
      }
    }
    grid('clay',runs,roof,R)
    band('plain',[-w/2,s*half,eave],[w/2,s*half,eave],-.17,0x504941,R)
    const spacing=4*w/strips
    for(let i=0;i<strips/4;i++){
      const x=(i+.5)*spacing-w/2
      const rim=j=>[x+.083*Math.cos(j*Math.PI/3),s*(half+.013),eave-.018+.085*Math.sin(j*Math.PI/3)]
      face('plain',[rim(0),rim(1),rim(2),rim(3)],0x6a6966,R)
      face('plain',[rim(3),rim(4),rim(5),rim(0)],0x545552,R)
      face('plain',[[x+.066,s*(half+.009),eave-.041],
        [x+spacing-.066,s*(half+.009),eave-.041],[x+spacing*.5,s*(half+.009),eave-.137]],0x838077,R)
    }
    block('base',s*(w/2-.12),0,.039,.24,d-.51,eave-.052,0x97948e,W,2.34)
    if(gate){
      block('plaster',s*(w/2-.021),0,.434,.083,d-.96,eave-.45,0xe9bcac,W)
      block('tieLower',s*w/2,0,eave-.489,.111,d-1.16,.418,0xbfc1b7,B,2.86)
      for(const k of signs)for(const t of [.092,.229]){
        const v=k*half*(1-t),z=at(t)+.13
        block('plain',s*w/2,v,z,.175,.23,.165,0x6a645c,R)
        block('plain',s*w/2,v+k*.092,z+.151,.13,.12,.124,0x716b62,R)
      }
      block('plain',s*(w/2-.12),0,at(1)+.19,.254,.37,.323,0x625d56,R)
    }
  }
  block('plain',0,0,at(1)-.032,w+.14,.31,.215,0x74716a,R)
  if(gate)block('plain',0,0,at(1)+.183,w+.26,.21,.131,0x65605b,R)
}

// Paler service roofs, partially obscured on the west by street trees.
// 293, 294 and 422 only have image-derived footprints.
export function serviceRoom(shop,x,n,w,d,a,h,colour){
  const {block,band}=frame(shop,x,n,a)
  block('base',0,0,.04,w-.31,d-.27,h-.04,0xb9afa1,W,2.24)
  block('slab',0,0,h,w,d,.13,colour,R,2.71)
  for(const s of signs)block('plain',s*(w/2-.09),0,h+.13,.17,d,.18,0x918981,R)
  block('plain',0,d/2-.08,h+.13,w-.36,.16,.18,0x918981,R)
  const bays=Math.max(1,Math.round(w/2.73))
  for(let i=0;i<bays;i++){
    const m=(i+.5-bays/2)*w/bays,z=i?.95:.18
    band('plain',[m-.69,-d/2+.1,z],[m+.69,-d/2+.1,z],h-z-.46,0x556368,B)
    for(const k of [-1,0,1])block('plain',m+.67*k,-d/2+.068,z,.051,.064,h-z-.43,0xd4d0c6,B)
  }
}

// The bridge has no tree samples in the street layer. Keep the broadleaf
// rows seen from Xihuamen Avenue separate from its existing landward trees.
export const southMoatTrees=[
  [-439.4,143.91,8.76,3.54],[-428.3,143.84,9.28,3.61],
  [-416.56,144.21,8.86,3.77],[-405.42,144.52,8.16,3.38],
  [-440.86,120.84,9.61,3.92],[-429.43,121.19,8.79,3.86],
  [-417.21,120.35,9.05,3.8],[-405.12,120.73,8.03,3.41],
  [-450.64,190.15,8.3,3.6],[-480.07,176.19,6.6,2.57],
  [-450.74,151.1,6.7,2.94],[-465.74,150.23,7.32,3.12],
  [-464.2,103.63,7.15,3.02],[-468.12,88.16,6.73,2.91],
  [-452.05,79.6,6.93,3.19],[-473.35,59.24,6.93,2.91],
  [-464.13,39.67,5.72,2.45],[-482.84,31.39,7.2,3.24],
  [-478.92,23.67,8.32,3.61],[-470.93,23.42,7.64,3.26],
  [-448.93,26.6,8.41,3.84],[-449.28,20.41,8.53,3.91],
  [-457.26,12.83,7.86,3.74],[-480.22,5.11,8.11,3.61],
  [-480.55,-12.52,8.08,3.41]
]

export function buildWestMoatSouth(shop){
  for(const row of rows)tiledRange(shop,row)
  serviceRoom(shop,-481.08,81.44,13.15,8.53,E-.027,3.06,0xc4c1b8) // 342
  serviceRoom(shop,-475.01,80.1,3.16,3.83,0,2.64,0xb1a7a0) // 294
  serviceRoom(shop,-481.02,53.58,7.17,6.24,-.023,2.97,0xaba9a1) // 422
  serviceRoom(shop,-481.87,46.47,6.47,5.05,-.011,2.84,0xb9b9b6) // 293
  serviceRoom(shop,-471.92,33.78,10.86,7.04,E-.028,3.21,0xc3ad94) // 290
  const {block}=shop
  // Keep the open bridge approach and the north/south street unmasked.
  for(const [x,n,w,d] of [[-465.2,173.95,38.9,49.7],[-465.7,54.57,39.3,108.32],
    [-464.72,-8.22,36.86,16.73],[-463.13,-25.94,33.14,18.71],[-473.19,-39.24,12.42,8],
    [-389.21,159.92,13.99,10.99],[-386.93,103.67,13.86,10.83]]){
    block('court',x,n,.049,w,d,0,0xccc4b6,'ground',1.12)
  }
  // 296 and 297 have tree and paving signatures with no definite ridge.
  // 289 is the narrow, heavily shaded edge of the next courtyard.
  for(const [x,n,w,d] of [[-462.18,171.47,9.01,17.46],[-465.22,99.14,11.17,18.55],
    [-464.76,85.47,8.35,7.61],[-462.32,39.05,7.94,10.32],
    [-466.16,12.84,16.2,20.98],[-457.2,14.03,1.69,8.45]]){
    block('path',x,n,.067,w,d,0,0xe5dfcf,'road',1.29)
  }
  for(const [x,n,w,d,h] of [
    [-484.37,174.29,.38,49.12,2.21],[-465.7,198.7,37.62,.38,2.17],
    [-446.72,176.81,.38,43.91,1.38],[-461.04,149.39,28.31,.35,1.83],
    [-468.73,108.8,34.52,.4,2.22],[-486.06,89.73,.4,38.56,2.22],
    [-485.64,51.45,.41,30.48,2.22],[-484.85,15.63,.38,31.56,2.22],
    [-466.15,71.81,37.53,.34,1.94],[-446.38,54.71,.38,107.99,1.33],
    [-446.41,-17.42,.38,34.12,1.34],[-480.88,-16.11,.37,32.06,1.95],
    [-456.03,13.91,.29,8.47,1.71]
  ]){
    block('base',x,n,.042,w,d,h,0x989691,W,2.31)
    block('plain',x,n,h+.042,w+.14,d+.14,.178,0x696860,R)
  }
  // Two planted strips visible in both seasons. Keep the centerline free
  // and the new granite curbs below the continuous stone bridge rails.
  for(const [x,n,w,d] of [[-421.27,118.3,45.58,8.79],[-421.35,147.39,44.87,9.84]]){
    block('slab',x,n,.074,w,d,.12,0xbdb4a4,'bridge',1.37)
    block('plain',x,n,.194,w-.6,d-.61,.04,0x6c774e,'green')
  }
}
