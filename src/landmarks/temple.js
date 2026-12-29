import { gardenKit } from './parks.js'
import { prayerHall } from './templeHall.js'

// © OpenStreetMap contributors, ODbL. Building centres and precinct walls
// are WGS84, stored here as microdegrees east of 116° and north of 39°.
// https://www.openstreetmap.org/copyright
// Dimensions, sequence and architectural details: 北京天坛、地坛
// https://zh.wikipedia.org/wiki/北京天坛 and https://zh.wikipedia.org/wiki/地坛
// Intermediate eave heights, paint, relief and planting are estimates.
// The terrain datum is the southern end of the raised Danbi causeway.
const north = [
  [405737,881025],[407642,881079],[407635,882044],
  [407555,882790],[406909,882769],[406865,883050],
  [406349,883040],[406333,882756],[405654,882734],
]
// Include the gates astride the wall line in the building exclusion mask.
const south = [[405934,876343],[406014,874765],[408023,874815],[407962,876401]]
const boxBounds=(x,z,w,d)=>[[x-w,z-d],[x+w,z-d],[x+w,z+d],[x-w,z+d]]
export const templeBounds = [
  north, south,
  [[406486,876295],[407340,876320],[407253,877465],[407078,877550],
    [407022,881110],[406357,881083],[406526,877542],[406440,877463]],
  boxBounds(407166,880192,91,102),
  [[407517,881784],[408440,881818],[408410,882287],[410098,882325],
    [410024,882795],[410330,882805],[410332,883195],[409814,883152],
    [409843,882563],[408786,882526],[408759,882998],[407833,882977],
    [407852,882455],[408142,882459],[408124,882120],[407518,882123]],
  boxBounds(407116,873213,167,74),
  boxBounds(406494,884350,178,72),
  [[408944,951991],[410483,952105],[410632,950921],[409093,950808]],
  [[409615,950800],[409654,950429],[410143,950476],[410086,950830]],
].map(ring=>ring.map(([x,z])=>[116+x/1e6,39+z/1e6]))

const PI=Math.PI, TAU=PI*2, {sin,cos}=Math
const blue=0x294d78, cobalt=0x223f65, sky=0x3a6388, green=0x367567
const amber=0xe5ab40, brass=0xd7a544, red=0xac3928, mahogany=0x792822
const cream=0xe5e1d4, stone=0xd2cfc2, slate=0x868a85, pearl=0xf3eddf
const paint=0x286463, ink=0x253b42
const axis=-.0383 // Qinian Dian to Yuanqiu, ~28.2 m east over 740.6 m south
const point=(r,y,t)=>[r*cos(t),y,r*sin(t)]

export async function buildTemple(ctx) {
  const { xy,site,at,link,face,box,lathe,rail,wall,stairs,roof,hall,tree,finish,random }=gardenKit(ctx)
  const place=(x,z,y,draw,turn=0)=>site(x,z,y,draw,axis+turn)
  function perimeter(ring,y,h,tile=green) {
    for (let i=1;i<ring.length;i++) {
      const a=xy(...ring[i-1]), b=xy(...ring[i])
      wall(...a,...b,y,h,tile)
    }
  }
  // A panel occupies the arc between two turned posts. Leave openings
  // for the stair runs instead of slicing through the parapet with steps.
  function parapet(r,y,panels,flights,gap) {
    const n=panels/flights
    for(let k=0;k<flights;k++) {
      const a=TAU*k/flights+gap, b=TAU*(k+1)/flights-gap
      for(let i=0;i<=n;i++) {
        const t=a+(b-a)*i/n, u=a+(b-a)*(i+1)/n
        const [x,,z]=point(r,y,t)
        box('wall',pearl,x,y,z,.23,1.08,.23)
        box('wall',cream,x,y+.96,z,.31,.13,.31)
        if(i===n)continue
        face('wall',cream,point(r,y+.15,t),point(r,y+.77,t),point(r,y+.77,u),point(r,y+.15,u))
        face('wall',pearl,point(r-.11,y+.77,t),point(r-.11,y+.77,u),
          point(r+.11,y+.77,u),point(r+.11,y+.77,t))
      }
    }
  }
  function stairFlight(r,y,w,h,run,count,ramp=false) {
    stairs(0,r+run,y,w,run+.22,h,count)
    for(const x of [-w/2,w/2,...(ramp?[0]:[])]) {
      const size=x===0?w*.164:.21
      face('road',pearl,[x-size,y+h+.12,r-.3],[x-size,y+.18,r+run],
        [x+size,y+.18,r+run],[x+size,y+h+.12,r-.3])
      if(x!==0) face('road',stone,[x,y,r-.3],[x,y,r+run],[x,y+.18,r+run],[x,y+h+.12,r-.3])
    }
  }
  function terrace(r,y,h,n,flights,w,count=9,run=4.1) {
    lathe('building',stone,[[y,r],[y+.14,r+.09],[y+.3,r-.22],
      [y+h-.22,r-.22],[y+h-.12,r+.12],[y+h,r+.12]],96)
    parapet(r-.25,y+h,n,flights,Math.asin((w/2+.16)/(r-.25)))
    for(let i=0;i<flights;i++) at(0,0,0,i*TAU/flights,()=>stairFlight(r,y,w,h,run,count,i===0))
  }
  function finial(y,height,r) {
    lathe('roof',brass,[[y-.12,1.27*r],[y+.16*height,1.15*r],
      [y+.24*height,.55*r],[y+.35*height,.48*r],[y+.48*height,.91*r],
      [y+.65*height,r],[y+.8*height,.85*r],[y+.91*height,.57*r],
      [y+.97*height,.2*r],[y+height,.07*r]],32)
  }
  // Radial courses with thin raised tile ribs and a recessed eave soffit.
  function glazedCone(y,r,h,neck) {
    const n=96
    lathe('roof',ink,[[y-.78,r*.79],[y-.38,r*.93],[y-.25,r]],n,false)
    lathe('roof',sky,[[y-.25,r],[y-.06,r+.06],[y,r]],n,false)
    const sample=(t,a,dy=0)=>point(r+(neck-r)*t,y+dy+h*(.42*t+.58*t*t),a)
    for(let j=0;j<n;j++){
      const a=j*TAU/n,b=(j+1)*TAU/n
      for(let i=0;i<5;i++){
        const u=i/5,v=u+.2
        face('roof',j%8 ? blue : 0x2d527e,sample(u,a),sample(v,a),sample(v,b),sample(u,b))
        face('roof',sky,sample(u,a-.004),sample(u,a,.068),sample(v,a,.06),sample(v,a-.004))
      }
    }
  }
  function bracketBand(y,r,n) {
    lathe('building',paint,[[y,r],[y+.77,r+.13],[y+1.32,r+.78]],n*4,false)
    lathe('building',cobalt,[[y+.18,r+.1],[y+.57,r+.18]],n*4,false)
    for(let i=0;i<n;i++) at(0,0,0,TAU*(i+.5)/n,()=>{
      box('building',brass,0,y+.18,r+.18,.47,.36,.14)
      box('building',green,0,y+.72,r+.42,.68,.26,.66)
      box('building',sky,0,y+.99,r+.65,1.18,.29,.79)
    })
  }
  function roundHall(r,n,yEave) {
    const half=PI/n, d=r*cos(half), w=2*r*sin(half)
    const h=yEave-1.91
    lathe('building',stone,[[0,r+.25],[.27,r+.25]],n)
    for(let i=0;i<n;i++) at(0,0,0,TAU*i/n,()=>{
      box('building',mahogany,0,.27,d-.22,w+.11,h,.37)
      box('building',red,0,.34,d,w-.56,h*.39,.18)
      for(let j=-2;j<=2;j++) {
        const x=j*w*.159
        box('building',ink,x,h*.43,d,w*.135,h*.48,.24)
        box('building',red,x,h*.44,d+.14,.061,h*.47,.12)
      }
      for(let j=0;j<3;j++)box('building',red,0,h*(.49+.14*j),d+.16,w*.81,.092,.11)
      at(w/2,0,d,0,()=>{
        lathe('building',red,[[0,.4],[h+.42,.35]],10,false)
        lathe('building',cream,[[0,.55],[.32,.51],[.5,.42]],10)
      })
    })
    bracketBand(h+.18,r,n*3)
    box('building',brass,0,h-.63,r+.51,2.3,2.81,.25)
    box('building',0x183657,0,h-.53,r+.65,2.09,2.6,.09)
    for(let i=0;i<3;i++) box('building',amber,0,h+i*.67,r+.72,.49,.33,.07)
  }

  // Qigu court. The wooden hall and its altar share the same surveyed
  // axis as the rest of the enclosure and the raised Danbi causeway.
  const centre=[406624,882250]
  await prayerHall(ctx,xy(...centre),axis)
  place(...centre,2.5,()=>{
    box('ground',slate,1,-2.5,37,162,2.5,191)
  })
  const northWalls=[
    [[406536,881048],[405737,881025],[405697,881828]],
    [[405691,881991],[405654,882734],[406527,882760]],
    [[406709,882765],[407555,882790],[407591,882044]],
    [[407602,881887],[407642,881079],[406876,881057]],
    [[405724,881288],[406461,881315]],[[406927,881328],[407625,881357]],
  ]
  for(const ring of northWalls)perimeter(ring,0,5.79,blue)
  for(const [x,z,w,d,h,bays,turn,tile,open] of [
    [406069,881599,46.4,15.8,11.7,9,1,blue,false],
    [407304,881638,46.1,15.8,11.7,9,1,blue,false],
    [405707,881910,18,9.6,8.2,3,1,green,true],
    [407606,881966,18,9.6,8.2,3,1,green,true],
    [406696,881318,40,18,14.6,5,0,blue,true],
    [406706,881058,29.3,11.6,10.2,5,0,green,true],
  ])place(x,z,2.5,()=>hall(w,d,h,bays,1,tile,open),turn*PI/2)
  place(406623,882948,2.5,()=>{
    box('ground',0xaaa99e,0,-2.5,4,44,2.5,36)
    hall(34.2,15.3,12.9,5,1,blue)
    at(0,0,20.8,0,()=>hall(15.8,5.6,7.1,3,1,blue,true))
    for(const side of [-1,1]) wall(side*21,-10,side*21,22,0,3,blue)
  })
  finish('天坛 · 祈年殿 · 皇乾殿')

  // The eastern covered corridor turns into the two service enclosures
  // (way 31099286). Elevation change is spread over the west run.
  const gallery=[[407663,881965],[408285,881981],[408263,882435],
    [409968,882484],[409950,882838]].map(p=>xy(...p))
  for(let i=1;i<gallery.length;i++)link(gallery[i-1],gallery[i],len=>{
    const n=Math.ceil(len/3.8)
    for(let j=0;j<n;j++){
      const y=i===1?2.5*(1-j/n):.17, x=len*((j+.5)/n-.5)
      box('road',stone,x,-.04,0,len/n+.03,y+.34,6.2)
      for(const a of [-1,1])box('building',red,x,y,a*2.5,.31,4.22,.31)
    }
    for(let k=0;k<(i===1?3:1);k++) {
      const w=i===1?len/3:len
      const y=i===1?2.5*(1-(k+.5)/3):.17
      at((k+.5)*w-len/2,y,0,0,()=>{
        box('building',paint,0,3.77,0,w+.12,.79,5.54)
        roof(4.56,w+.51,7.6,1.99,0x555c61,slate,4,w-.6)
      })
    }
  })
  for(const [x,z,w,d,turn] of [
    [407964,882646,28,12,1],[408536,882660,28,12,1],
    [408212,882877,33,13,0],[408604,882903,27,11,0],
    [410108,883054,23.4,15.7,0],[409942,882900,11,8,0],
  ])place(x,z,.13,()=>hall(w,d,w>20?10.1:7,w>20?5:3,1,green),turn*PI/2)
  for(const [a,b,w,d] of [[408336,882729,39.5,28],[410108,882979,20.1,23.4]])place(a,b,.11,()=>{
    box('ground',0xacaa9c,0,-.09,0,2*w,.09,2*d)
    for(const k of [-1,1]){
      wall(k*w,-d,k*w,d)
      wall(k*w,d,k*4,d)
    }
    wall(-w,-d,w,-d)
  })
  finish('天坛 · 长廊 · 北神厨 · 宰牲亭')

  // Danbi Bridge (360 × 28 m). Three longitudinal lanes slope from the
  // southern gate to the platform. The central transverse opening is left clear.
  const A=xy(406706,881058), B=xy(406881,877738)
  const length=Math.hypot(B[0]-A[0],B[1]-A[1])
  at(A[0],0,A[1],-Math.atan2(B[0]-A[0],B[1]-A[1]),()=>{
    const yAt=z=>2.5-2.22*Math.min(1,z/360)
    function lane(k,c,x,w,dy) {
      for(const [a,b] of [[0,360],[360,length]]) {
        const y0=yAt(a)+dy,y1=yAt(b)+dy
        face(k,c,[x-w/2,y0,a],[x-w/2,y1,b],[x+w/2,y1,b],[x+w/2,y0,a])
      }
    }
    lane('bridge',0xaaa99f,0,28,0)
    lane('bridge',cream,0,2.66,.052)
    for(const side of [-1,1]){
      lane('bridge',stone,side*6.54,2.1,.047)
      lane('bridge',0xd7d1be,side*13.65,.68,.13)
      for(const [a,b] of [[0,111],[116,length]])face('bridge',slate,
        [14*side,0,a],[14*side,0,b],[14*side,yAt(b)+.13,b],[14*side,yAt(a)+.13,a])
      for(let i=0;i<35;i++) {
        if(i>6&&i<13&&side>0)continue
        const x=(19.4+random()*5)*side,z=11+i*10
        tree(x,0,z,8+random()*4)
      }
    }
  })
  place(406881,877738,.28,()=>hall(23.4,9.8,9,5,1,green,true))
  place(407166,880192,0,()=>{
    box('bridge',slate,0,0,6,21,1.83,30)
    at(0,1.83,0,0,()=>hall(13.7,8,8,3,1,green))
  },PI/2)
  for(const [a,b] of [[407116,873213],[406494,884350]])
    place(a,b,.12,()=>hall(23.7,11,10.8,5,1,green,true))
  finish('天坛 · 丹陛桥 · 成贞门')

  function arch(radius,gap,y,h,tile,thickness=.87) {
    const angle=TAU-2*gap
    const n=Math.ceil(24*angle)
    const p=(r,y,t)=>point(r,y,t+PI/2)
    for(let i=0;i<n;i++){
      const a=gap+i*angle/n,b=gap+(i+1)*angle/n
      for(const s of [-1,1]) {
        const r=radius+s*thickness*.5, e=r+s*.24
        face('wall',red,p(r,y,a),p(r,y,b),p(r,y+h-.32,b),p(r,y+h-.32,a))
        face('wall',tile,p(e,y+h-.41,a),p(e,y+h-.41,b),p(radius,y+h,b),p(radius,y+h,a))
      }
    }
  }
  // Echo Wall and Imperial Vault, ways 43921113 and 43921121. The
  // documented wall diameter is 61.5 m, which takes precedence over the
  // coarser OSM polygon. Keep 2.12 m of podium below the single-eave vault.
  place(406913,876972,.11,()=>{
    lathe('ground',0xb9b6aa,[[-.11,31],[0,31]],80)
    arch(30.75,.313,0,3.72,blue)
    at(0,0,29.6,0,()=>hall(19.8,5.5,7.7,3,1,blue,true))
    box('road',stone,0,0,10.8,4.1,.07,36.4)
    for(let i=0;i<3;i++)box('road',cream,0,.07,16+i*1.53,2.5,.09,1.35)
    for(const side of [-1,1])wall(side*16,26,side*16,69,0,2.7,blue)
  })
  place(406922,877144,.11,()=>{
    terrace(10.02,0,2.12,36,4,3.7,11,3.5)
    at(0,2.12,0,0,()=>{
      roundHall(7.8,8,8.12)
      glazedCone(8.12,10.32,8.44,.53)
      finial(16.56,2.46,.92)
    })
  })
  for(const [a,b] of [[406711,876913],[407150,876924]])
    place(a,b,.14,()=>hall(16,7,8.1,5,1,blue),PI/2)
  finish('天坛 · 皇穹宇 · 回音壁')

  function lingxingGate(width,stoneGate) {
    const body=stoneGate?stone:red, top=stoneGate?cream:green
    for(let j=-1;j<=1;j++) {
      const x=j*width/3,h=j===0?4.81:4.06,w=width*(j===0?.335:.28)
      for(const s of [-1,1]){
        box('building',body,x+s*w*.43,0,0,.5,h+.65,.52)
        box('building',cream,x+s*w*.43,0,0,.96,.63,1.21)
        box('building',top,x+s*w*.43,h+.6,0,.71,.25,.68)
      }
      box('building',body,x,h-.97,0,w,.81,.47)
      box('roof',top,x,h-.12,0,w+.27,.24,.9)
      for(const k of [-1,0,1]) box('building',top,x+k*w*.16,h-.86,.25,.13,1.21,.17)
    }
  }
  place(406954,875585,.12,()=>{
    box('ground',0xb4b2a5,0,-.12,0,167,.12,168)
    lathe('ground',0xaaa99f,[[0,52],[.04,52]],96)
    // 21 / 15 / 9 zhang diameters. Each of the four approaches
    // crosses three flights of nine steps and 180 / 108 / 72 panels.
    for(const [i,r,n] of [[0,35,180],[1,25,108],[2,15,72]])terrace(r,i*1.68,1.68,n,4,5.3)
    lathe('ground',cream,[[5.05,.58],[5.12,.58]],32)
    for(let j=1;j<=9;j++) {
      const r=.57+(j-1)*1.48
      for(let k=0;k<9*j;k++) {
        const a=TAU*k/(9*j)+.002,b=TAU*(k+1)/(9*j)-.002
        face('ground',(k+j)%2?0xb5b7b3:0xbabcb6,point(r,5.09,a),
          point(r,5.09,b),point(r+1.46,5.09,b),point(r+1.46,5.09,a))
      }
    }
    for(let i=0;i<4;i++) at(0,0,0,i*PI/2,()=>{
      box('road',stone,0,.045,62,7,.064,43)
      at(0,0,52,0,()=>lingxingGate(18,true))
      at(0,0,83,0,()=>lingxingGate(18,true))
      const start=.181,end=PI/2-start
      for(let j=0;j<22;j++){
        const [x,,z]=point(52,0,start+(end-start)*j/22)
        const [u,,v]=point(52,0,start+(end-start)*(j+1)/22)
        wall(x,z,u,v,0,2.46,blue)
      }
    })
  })
  for(const ring of [
    [[406016,875481],[406048,874800],[406924,874824]],
    [[407129,874831],[407984,874854],[407953,875523]],
    [[406824,876334],[405969,876310],[406001,875638]],
    [[407951,875680],[407920,876362],[407032,876338]],
  ]) perimeter(ring,0,2.69,blue)
  finish('天坛 · 圜丘 · 棂星门')

  // Temple of Earth, Fangze altar. The surveyed outer square
  // (78050667) has its own orientation, independent of Tiantan.
  const earthAxis=-.096
  site(409788,951456,.11,()=>{
    box('ground',0xaca998,0,-.11,0,132,.11,132)
    for(let i=0;i<4;i++)at(0,0,0,i*PI/2,()=>{
      for(const r of [42,65]){
        wall(-r,r,-7,r,0,2.4,amber)
        wall(7,r,r,r,0,2.4,amber)
        at(0,0,r,0,()=>lingxingGate(14,true))
      }
      // Square moat and axial causeways
      box('water',0x477477,0,.012,19,42,.04,4)
      box('bridge',stone,0,.06,21,5,.17,13)
      for(const a of [-1,1])rail(a*2.4,16,a*2.4,22,.23)
      stairFlight(13.9,.04,3.6,1.19,2.8,8)
      stairFlight(9.45,1.23,3.6,1.23,2.81,8)
      box('building',stone,6.34,1.23,11.4,4.33,.5,1.8)
      for(let j=-4;j<=4;j++)if(Math.abs(j)>1)tree(j*10,0,52,7+random()*3)
    })
    box('building',stone,0,.01,0,28,1.22,28)
    box('building',cream,0,1.23,0,19.2,1.23,19.2)
    for(let i=0;i<12;i++)for(let j=0;j<12;j++)
      box('ground',(i+j)%2?0xb5b2a0:0xb8b4a5,(i-5.5)*1.56,2.46,(j-5.5)*1.56,1.54,.04,1.54)
  },earthAxis)
  site(409892,950531,.14,()=>{
    box('ground',0xb0ae9f,0,-.14,-10,38,.14,33)
    at(0,0,0,PI,()=>hall(23,9.1,10.2,5,1,amber))
    for(const a of [-1,1]){
      at(a*16,0,-10,PI/2,()=>hall(29,6.6,6,7,1,green))
      at(a*9,0,-25,0,()=>hall(14,5,5,3,1,green))
    }
  },earthAxis)
  finish('地坛 · 方泽坛 · 皇祇室')
}
