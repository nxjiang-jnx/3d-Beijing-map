import {frame,roofKit} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {plane,signs} from './palaceSurface.js'

// 故宫博物院《南薰殿》. Five bays, yellow glazed single-eave 歇山 roof.
// https://www.dpm.org.cn/explore/building/236503.html
// https://img.dpm.org.cn/Uploads/Picture/dc/8351[1024].jpg  南薰殿翼角
// https://zh.wikipedia.org/wiki/南薰殿  Independent enclosure, gate at NE.
// https://zh.wikipedia.org/wiki/南大库  Surviving E–W yellow glazed 灯库.
// © OpenStreetMap contributors, ODbL: 40478532, 42569626/7, 660730549,
// 40478533 and the smaller service ranges. June and December 2025 Beijing-3
// tile 1_-1_0 confirms the roof colours and orientation. Satellite roof
// displacement is not a ground control. Survey heights are approximate.
// Column spacing, joinery, stair, bracket tiering, ridge figures and
// openings on unphotographed elevations are inferred.

const B='building',R='roof',W='wall'
const stone=0xd5cfc5,light=0xeee8d9,brick=0xa49f97,slate=0x67686a
const red=0x992f21,plaster=0xe7b7a9,dark=0x49251e,green=0x35705a
const blue=0x314854,gold=0xd3a55c,pale=0xfde8c8
const axes=[-9.8,-6.22,-2.225,2.225,6.22,9.8],depth=4.78
const deck=.974,head=5.084,eave=6.83

function column({drum},x,y){
  drum('base',x,y,deck,.322,.283,.158,stone,B,14)
  drum('plain',x,y,deck+.158,.279,.227,.102,brick,B,14)
  drum('column',x,y,deck+.26,.214,.199,head-deck-.286,0xd99d8a,B,16)
  drum('plain',x,y,head-.048,.204,.213,.128,0x968a6b,B,14)
}

// A weathered blue-green stack and two rising diagonal arms above each
// corner post. The dark rafters in the Museum photograph have red necks
// and small light end rings.
function bracket({block,quad},x,y,angle,corner){
  const c=Math.cos(angle),s=Math.sin(angle)
  const p=(u,v,z)=>[x+c*u-s*v,y+s*u+c*v,head+z]
  const arm=(u,v,z,w,d,h,col)=>{
    const a=p(u,v-d/2,z),b=p(u,v+d/2,z+h)
    const line=(a,k)=>[a[0]+k*c*w/2,a[1]+k*s*w/2,a[2]]
    const up=a=>[a[0],a[1],a[2]+.121]
    const l=line(a,-1),r=line(a,1),L=line(b,-1),R=line(b,1)
    quad('plain',[l,r,R,L],col,B)
    quad('plain',[L,R,up(R),up(L)],0xa98b55,B)
    for(const [a,b] of [[l,L],[r,R]])quad('plain',[a,b,up(b),up(a)],col,B)
    quad('plain',[up(l),up(r),up(R),up(L)],green,B)
  }
  block('plain',x,y,head,.432,.43,.214,0x69745e,B)
  for(let j=0;j<2;j++){
    const t=.189+j*.427,a=.155+j*.248
    arm(0,a,t,.214,2*a+.247,.162,j?blue:green)
    const [u,v]=p(0,2*a+.046,t)
    block('cuff',u,v,head+t+.252,.281,.274,.165,0xacc69f,B)
    if(corner)for(const k of signs)arm(k*.22,a,t+.152,.144,2*a+.034,.179,green)
  }
  arm(0,corner?.58:.5,1.025,.232,corner?1.46:1.19,.239,0x486659)
}

function eaves(g){
  const {block,quad}=g
  block('plain',0,0,head,19.62,9.6,1.897,dark,B)
  for(const side of [0,1,2,3]){
    const pt=plane(0,0,side),wide=side%2===0
    const a=wide?9.8:depth,b=wide?depth:9.8
    const lines=wide?axes:[-depth,-1.598,1.598,depth]
    const band=(mat,l,r,v,z,h,col,repeats=1)=>quad(mat,
      [pt(l,v,z),pt(r,v,z),pt(r,v,z+h),pt(l,v,z+h)],col,B,repeats)
    for(let i=0;i<lines.length-1;i++){
      const l=lines[i],r=lines[i+1]
      band('tieLower',l,r,b+.144,head-.352,.341,0xb5b298)
      band('tie',l,r,b+.207,head-.011,.384,0xb1b89f)
      band('dougong',l,r,b+.191,head+.373,.736,0xd0dac3,3)
      band('tie',l,r,b+.664,head+1.109,.349,0xc6cfbd)
      for(const u of [l,(l+r)/2]){
        const [x,y]=pt(u,b,0)
        bracket(g,x,y,(side-2)*Math.PI/2+(u===l&&!i?-Math.PI/4:0),u===l&&!i)
      }
    }
    const count=wide?53:27
    for(let j=0;j<count;j++){
      const x=2*a*((j+.5)/count-.5)
      const p=(u,v,z)=>pt(x+u,b+v,eave+z)
      quad('plain',[p(-.085,.49,-.334),p(.085,.49,-.334),
        p(.085,1.36,-.239),p(-.085,1.36,-.239)],0x42261e,R)
      quad('plain',[p(-.086,1.36,-.26),p(.086,1.36,-.26),
        p(.086,1.36,-.121),p(-.086,1.36,-.121)],red,R)
      const tip=(a,h)=>p(a,1.368,h-.18)
      quad('plain',[tip(-.068,0),tip(0,-.062),tip(.068,0),tip(0,.062)],0xd2ba89,R)
    }
  }
}

function bay({block,band},l,r,door){
  const width=r-l,x=(l+r)/2,n=door?6:4
  const panel=(name,u,v,z,h,d,col,tile=1)=>band(name,[u,-depth-d,z],[v,-depth-d,z],h,col,B,tile)
  const base=door?deck+.14:2.104
  if(door)block('plain',x,-depth,deck,width,.383,.14,dark,B)
  else{
    block('base',x,-depth,deck,width,.264,.971,brick,W,1.89)
    block('plain',x,-depth,deck+.971,width,.291,.159,red,B)
  }
  panel('plain',l,r,base,4.735-base,.016,dark)
  for(let i=0;i<n;i++){
    const a=l+width*i/n,b=l+width*(i+1)/n
    panel('plain',a+.012,b-.012,base,4.741-base,.035,red)
    panel('lattice',a+.073,b-.073,2.195,1.816,.057,0xf9e5c9)
    panel('lattice',a+.064,b-.064,4.202,.414,.049,0xdcc8af,2)
    if(door){
      panel('plain',a+.068,b-.068,base+.096,.663,.061,0x7b251b)
      for(const z of [1.223,1.876,2.063])panel('plain',a+.054,b-.054,z,.019,.072,gold)
      for(const u of [a+.057,b-.076])panel('plain',u,u+.019,1.231,.647,.072,gold)
      if(i===2||i===3)block('bronze',i===2?b-.081:a+.081,-depth-.102,1.878,.084,.119,.193,0xffdc96,B)
    }
    if(i>0)block('plain',a,-depth-.051,base,.061,.104,4.736-base,red,B)
  }
  block('plain',x,-depth-.056,4.064,width,.178,.101,red,B)
}

function stairs({block,quad}){
  const y=-5.88,run=2.145,step=run/5,w=4.18
  for(let i=0;i<5;i++){
    const h=deck-(deck-.092)*i/5
    block('base',0,y-step*(i+.5),.071,w,step,h-.119,stone,B,1.56)
    block('slab',0,y-step*(i+.5),h-.048,w,step,.048,light,B,1.04)
  }
  for(const k of signs){
    const a=k*w/2,b=a+k*.236
    const p=(x,t)=>[x,y-t*run,deck+.126-.836*t]
    quad('slab',[p(a,0),p(a,1),p(b,1),p(b,0)],light,B,2)
    for(const x of [a,b])quad('base',[[x,y,.071],[x,y-run,.071],p(x,1),p(x,0)],stone,B)
    quad('base',[[a,y-run,.071],[b,y-run,.071],p(b,1),p(a,1)],brick,B)
  }
}

function hall(g){
  const {block}=g
  block('base',0,0,.071,21.56,11.49,.598,brick,B,2.22)
  block('panel',0,0,.669,21.68,11.59,.134,stone,B,1.61)
  block('path',0,0,.803,21.81,11.76,.171,light,B,1.2)
  stairs(g)
  // Flush infill returns at the corners, as seen in the Museum wing view.
  block('plaster',0,.147,deck,19.584,9.251,head-deck,plaster,W)
  block('base',0,.187,deck,19.674,9.312,.937,brick,W,2.74)
  for(const x of axes){
    for(const k of signs)column(g,x,k*depth)
  }
  for(const x of [-9.8,9.8]){
    for(const v of [-1.598,1.598])column(g,x,v)
    block('plaster',x*.994,-4.554,deck,.113,.465,head-deck,plaster,W)
  }
  for(let i=0;i<5;i++)bay(g,axes[i]+.089,axes[i+1]-.089,i===2)
  eaves(g)
  palaceRoof(roofKit(g,.536),0,0,22.81,12.67,eave,4.195,15.97,0,1,false,true)
}

function enclosure(shop,q,hasGate){
  const pts=q.p
  // Follow 42569626, leaving the break between the gate jambs. The
  // central north stretch coincides with the back edge of the eaves.
  function run(a,b){
    const x=b[0]-a[0],y=b[1]-a[1],w=Math.hypot(x,y)
    if(w<.03)return
    const {block,quad}=frame(shop,(a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(y,x))
    block('base',0,0,.071,w+.056,.842,.759,brick,W,2.14)
    block('plaster',0,0,.83,w+.044,.73,2.697,plaster,W)
    block('plain',0,0,3.527,w+.093,.837,.124,0x76442f,W)
    for(const s of signs){
      const a=(w+.055)/2
      quad('glaze',[[-a,s*.516,3.61],[a,s*.516,3.61],[a,0,3.958],[-a,0,3.958]],0xebc292,R,w/2.46,.42)
    }
    block('ridge',0,0,3.914,w+.16,.181,.136,0xffddaf,R,1.6)
  }
  for(let i=1;i<pts.length;i++)run(pts[i-1],pts[i])
  if(!hasGate)run(pts.at(-1),pts[0])
}

function eastGate(g){
  const {block,quad}=g
  block('path',0,0,.079,2.667,2.436,.068,light,'road',1.32)
  // A short, inferred dogleg joins the threshold to the lane. The gate
  // itself is the boundary of the mapped planting bed (41659558).
  block('path',0,3.184,.079,2.667,3.932,.042,stone,'road',1.32)
  block('path',2.292,3.817,.079,1.917,2.666,.042,stone,'road',1.32)
  block('plain',0,0,3.042,3.771,1.273,.647,red,B)
  quad('plain',[[-1.89,-.637,3.042],[1.89,-.637,3.042],[1.89,.637,3.042],[-1.89,.637,3.042]],dark,B)
  for(const s of signs){
    block('base',s*1.554,0,.067,.694,1.475,.523,stone,W)
    block('plaster',s*1.562,0,.59,.656,1.237,2.452,plaster,W)
    block('column',s*1.241,0,.56,.167,.636,2.573,0xe7aa91,B)
    block('plain',0,s*.629,3.104,3.745,.117,.157,dark,B)
    block('tie',0,s*.616,3.338,3.849,.29,.311,pale,B)
    for(const a of [.26,.784])block('plain',s*a,-.735,3.157,.128,.173,.118,0x9a3528,B)
    // Open leaves hinged just inside the east reveal.
    const x=s*1.113
    block('plain',x,.179,.202,.115,1.136,2.784,red,B)
    for(const h of [.387,2.761])block('plain',x,.179,h,.132,1.081,.091,0x612921,B)
    for(let i=0;i<5;i++)for(let j=0;j<5;j++){
      const y=-.281+.227*i,z=.662+.468*j
      const p=(a,b)=>[x-s*.071,y+a*.041,z+b*.041]
      quad('plain',[p(-1,0),p(0,1),p(1,0),p(0,-1)],gold,B)
    }
  }
  gable(g,3.996,2.212,3.714,4.663,true)
}

// Curved, uninterrupted runs for the service buildings. Broad roofs use
// a shared tile texture, with a narrow raised verge at both gables.
function gable({block,quad,grid,band},w,d,z,h,yellow=false){
  const a=w/2,b=d/2,cap=yellow?.284:.191
  const rise=h-z-cap,rows=yellow?5:4,runs=Math.round(w/.341)
  // Neutralise the yellow tile sample (mean RGB 196,141,76) on grey
  // roofs. Keep its longitudinal rolls and avoid masonry joints on tiles.
  const colour=yellow?0xf5d7ae:0x668ce9
  for(const k of signs){
    const p=(x,t,off=0)=>[x,k*b*(1-t),z+rise*t*(.724+.276*t)+off]
    grid('glaze',Array.from({length:rows+1},(_,i)=>{
      const t=i/rows
      if(!yellow)return signs.map(s=>[p(a*s,t),s*w/4.85,t*b/1.36])
      return Array.from({length:runs*2+1},(_,j)=>[p((j/runs-1)*a,t,j%2?.054:0),j/16,t*b/1.36])
    }),colour,R)
    band(yellow?'rafterEnd':'plain',p(-a,0,-.163),p(a,0,-.163),.166,yellow?0xb7a085:slate,R,w/.325)
    quad('plain',[p(-a,0,-.163),p(a,0,-.163),p(a,1,-rise-.163),p(-a,1,-rise-.163)],dark,R)
    for(const s of signs){
      const x=s*a
      for(let i=0;i<rows;i++){
        const t=i/rows,u=(i+1)/rows
        const low=t=>[x,k*b*(1-t),z-.163]
        quad('base',[low(t),low(u),p(x,u),p(x,t)],brick,W,b/rows/2.19,.875)
        band('plain',p(x+s*.004,t,-.031),p(x+s*.004,u,-.031),.145,yellow?0xc48c45:slate,R)
        quad('plain',[p(x,t,.114),p(x,u,.114),p(x-s*.142,u,.114),p(x-s*.142,t,.114)],yellow?0xddac65:slate,R)
      }
    }
  }
  block(yellow?'ridge':'plain',0,0,h-cap-.09,w,.322,cap+.09,yellow?0xe7be8c:0x5d5e60,R,2.46)
}

// The long yellow roof crosses the south of the court. Preserve the
// unbroken ridge seen in both seasons instead of cutting it into halls.
function lampStore(g){
  const {block,band,drum}=g,w=156.33,d=12.22
  const half=4.964,n=33,pitch=(w-.97)/n
  block('base',0,0,.072,w-.18,d-.365,.449,stone,B,2.49)
  block('plaster',0,0,.521,w-.43,2*half,5.348,plaster,W)
  block('base',0,0,.521,w-.364,2*half+.138,.806,brick,W,2.54)
  block('plain',0,0,5.869,w-.413,2*half+.23,.765,dark,B)
  for(const s of signs){
    block('tie',0,s*(half+.075),5.657,w-.31,.347,.542,0xc0af94,B,pitch)
    block('dougong',0,s*(half+.139),6.199,w-.24,.486,.381,0xd0b999,B,pitch/3)
    for(let i=0;i<=n;i++){
      const x=pitch*(i-n/2)
      drum('column',x,s*half,.631,.164,.155,5.115,0xc78a75,B,8)
      if(i===n)break
      const face=(mat,l,r,z,h,off,col,tile=1)=>band(mat,[x+l,s*(half+off),z],[x+r,s*(half+off),z],h,col,B,tile)
      const a=pitch/2
      if(s===1&&i%6===4){
        face('plain',a-1.532,a+1.532,.531,4.363,.159,dark)
        for(const k of signs){
          const u=a+k*.727
          face('plain',u-.702,u+.702,.59,4.186,.177,red)
          for(const z of [1.108,2.893,4.213])face('plain',u-.678,u+.678,z,.125,.186,0x72251d)
          face('bronze',a+k*.159-.074,a+k*.159+.074,2.263,.195,.201,pale)
        }
        for(let j=0;j<3;j++)block('base',x+a,6.237+j*.285,.071,3.423,.285,.45-j*.144,stone,B,1.49)
      }else{
        face('plain',.61,pitch-.61,3.787,1.285,.052,dark)
        face('lattice',.711,pitch-.711,3.889,1.078,.072,0xc9b296,6)
        for(let j=1;j<4;j++){
          const u=.69+j*(pitch-1.38)/4
          face('plain',u-.037,u+.037,3.861,1.132,.094,red)
        }
      }
    }
  }
  gable(g,w,d,6.72,10.75,true)
}

// Narrow grey ranges within and around 南大库. Principal axes come from
// the mapped eaves. Height samples near the 10 m palace wall also include
// its parapet, so use conservative eave heights on the flanking ranges.
const turn=Math.PI/2
const ranges=[
  [660730549,21.58,4.03,-.011,4.58],
  [40586541,19.36,5.94,turn-.004,4.98],
  [40586546,9.71,4.71,turn-.008,4.65],
  [40586545,11.07,5.47,turn-.013,4.86],
  [40478535,40.05,6.03,-.0137,5.48],
  [40478536,25.92,6.42,-.001,5.48],
  [660730548,12.03,3.71,.002,4.18],
  [660730546,6.56,3.99,-.004,4.22],
  [40478537,114.87,11.55,-.0036,8.61],
  [40478541,70.23,6.39,-.0178,5.81],
  [40478542,56.77,5.8,0,5.64],
  [660666776,25.93,6.75,turn+.001,5.54],
  [40478538,22.54,16.58,-.019,8.88],
  [40478543,22.28,16.44,.0054,8.88],
  [40478544,16.36,9.51,turn+.0065,5.54]
]

function range(g,w,d,h){
  const {block,band}=g,n=Math.max(2,Math.round(w/3.94))
  const z=h-Math.min(3.3,d*.231+.36),half=d/2-.442
  const pitch=(w-.476)/n,head=z-.521,base=.347
  block('base',0,0,.07,w-.16,d-.212,base-.07,stone,B,2.14)
  block('base',0,0,base,w-.238,half*2,z-.5,0xb0a9a2,W,2.685)
  block('base',0,0,base,w-.197,half*2+.059,.505,0x828078,W,2.71)
  for(const s of signs){
    block('plain',0,s*(half+.073),head,w-.227,.229,.237,0x59443c,B)
    for(let i=0;i<n;i++){
      const x=(i+.5-n/2)*pitch
      const door=s===1&&i%5===Math.floor(Math.min(n,5)/2)
      const y=door?base:1.132,top=Math.min(3.248,head-.137)
      const a=door?.932:Math.min(1.16,pitch*.346)
      const panel=(u,v,b,h,off,c)=>band('plain',[x+u,s*(half+off),b],[x+v,s*(half+off),b],h,c,B)
      panel(-a,a,y,top-y,.043,0x513b33)
      if(door){
        for(const k of signs)panel(k*a*.466-.392,k*a*.466+.392,y+.061,top-y-.146,.066,0x793e31)
        block('base',x,s*(half+.33),.072,2.02,.664,.235,stone,B)
      }else{
        panel(-a+.087,a-.087,y+.088,top-y-.181,.056,0x3d4141)
        for(let j=1;j<6;j++){
          const t=a*(j/3-1)
          panel(t-.023,t+.023,y+.071,top-y-.126,.071,0x775647)
        }
        panel(-a+.073,a-.073,top-.391,.048,.078,0x725042)
        block('slab',x,s*(half+.049),y-.066,2*a+.082,.235,.076,stone,B,1.46)
      }
    }
  }
  gable(g,w,d,z,h)
}

export function buildNanxun(shop,ways){
  const ids=[]
  const add=(id,angle,build)=>{
    const q=ways.get(id)
    if(!q)return
    build(frame(shop,q.x,q.n,angle))
    ids.push(id)
  }
  add(40478532,-.0093,hall)
  add(42569627,-turn-.006,eastGate)
  const wall=ways.get(42569626)
  if(wall?.p?.length>2&&ways.has(40478532))enclosure(shop,wall,ways.has(42569627))
  add(40478533,-.00175,lampStore)
  for(const [id,w,d,angle,h] of ranges)add(id,angle,g=>range(g,w,d,h))
  return ids
}
