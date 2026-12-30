import {frame,roofKit} from './palaceCining.js'
import {plane,signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'

// The Palace Museum, https://www.dpm.org.cn/explore/building/236536.html
// and catalogue entries 236534 (咸若馆), 236537 (临溪亭), 236569, 236483,
// 236574, 236580 and 236545. The Museum's elevations and oblique views
// inform the bays, joinery and roof types. Heights and ornamental detail
// are proportional estimates. © OpenStreetMap contributors, ODbL, garden
// 30802251. Positions in metres along the palace axes, checked against
// June and December 2025 imagery. Canopy centres and radii are approximate.
export const xianruoTrees=[
  [-265.1,487.6,11.4,3.65],[-249.5,487.3,12.8,3.9],
  [-279,515,12,4.75],[-273.7,519,9.8,3.5],[-237,517.6,11.5,4.2],
  [-268.6,475.6,10.2,3.5],[-262.9,474.2,11.1,3.8],[-248.6,474,11.3,4.3],
  [-267.4,468.7,11.2,4],[-248.4,467.5,9.2,3.4],
  [-269.8,461.4,11.8,4.25],[-263.7,461,10,3.25],[-248.1,461.4,11,4.6],
  [-278.6,453,9.9,4.3],[-271,454,13,4.9],[-263.8,454,9.4,3.1],
  [-251.4,454.1,10.1,3.5],[-244.8,453.5,10.9,4.1],[-237.9,450.7,11.6,4],
  [-280,446,11,4],[-272.7,446.9,11.3,4.5],[-265.8,446.6,10.4,3.6],
  [-250.2,446.8,8.9,3.7],[-243.4,447,10.2,4.4],[-237,443.5,10.4,3.9],
  [-280.3,439,10.6,3.8],[-236.6,436,11.8,4.2],
  [-279,431,9.6,3.9],[-271,430.5,12,4.2],[-264.4,431,9.6,3.3],
  [-250.9,430.5,9.9,3.6],[-243.4,430.3,12,4.8],
  [-271,423,11.4,4.2],[-265,424,9.4,3.2],[-250.1,423,11.7,3.8],
  [-243,422.5,11.4,4],[-271.8,416.3,10.6,3.9],[-264.7,416,9.8,3.6],
  [-250.5,416,9.4,3.3],[-243.5,415.8,10.3,3.8],[-271.7,409,10.8,3.9],
  [-263.7,409,9.1,3.4],[-250.9,408.3,11,3.9],[-243.4,409,11.8,4.6],
  [-278,401.6,10.8,4.3],[-270.2,401.2,12.2,4.7],[-244.9,401.8,11,4.5],
  [-237.8,402.6,9.3,3.9]
]

const B='building',R='roof',stone=0xd1cabe,white=0xece4d4,wood=0x59271e
const red=0x942c22,gilt=0xdfaf56,green=0x2a6f60,grey=0x56595a,pi=Math.PI
const axis=-.0107

function base({block},x,n,w,d,h){
  block('base',x,n,.09,w,d,h-.23,0xb9b2a8,B,3)
  block('slab',x,n,h-.14,w+.12,d+.12,.14,white,B,1)
}

function stairs({block,quad},x,n,w,h,count,side=-1){
  const run=.34*count
  for(let i=0;i<count;i++){
    const z=h-(h-.115)*i/count
    block('base',x,n+side*(i+.5)*.34,.09,w,.34,z-.09,stone,B,2.2)
    block('plain',x,n+side*((i+1)*.34-.02),z-.033,w,.067,.033,white,B)
  }
  for(const k of signs){
    const u=x+k*w/2,v=u+k*.28
    const ramp=(a,b)=>[a,n+b*side*run,h+.08-(h-.115)*b]
    quad('slab',[ramp(u,0),ramp(v,0),ramp(v,1),ramp(u,1)],white,B,1,2)
    for(const a of [u,v])quad('base',[[a,n,.09],[a,n+side*run,.09],ramp(a,1),ramp(a,0)],stone,B)
  }
}

function column({drum},x,n,z,h,r){
  drum('base',x,n,z,r*1.38,r*1.28,.13,stone,B,10)
  drum('column',x,n,z+.13,r,r*.94,h-.13,0xe3a494,B,12)
  drum('cuff',x,n,z+h-.32,r*.99,r*1.04,.32,0xfde9ce,B,12)
}

function fascia({band},pt,a,b,v,z,h,repeats=1){
  for(const [m,u,t,f] of [['tieLower',0,.33,.03],['tie',.33,.34,.08],['dougong',.67,.33,.13]]){
    const p=x=>pt(x,v+f,z+u*h)
    band(m,p(a),p(b),t*h,0xffedd0,B,repeats*(m==='dougong'?2:1))
  }
}

// Recessed red silk-backed lattice, projecting gilded rails and masonry sills.
// The main entrance and Linxi pavilion have four leaves. At the pavilion
// only the centre bays have doors. The adjacent sills carry glazed tiles.
function screen({quad},pt,a,b,v,z,h,door,num=4,style=''){
  const panel=(m,l,r,y,t,off,col=0xffffff)=>{
    const p=(x,k)=>pt(x,v+off,z+k*h)
    quad(m,[p(l,y),p(r,y),p(r,t),p(l,t)],col,B)
  }
  const foot=door?.027:.3,low=door?.395:.375
  const top=style==='main'||style==='pond'?.9:.71
  const trim=style==='grey'?0x976c45:gilt
  panel('plain',a,b,0,1,0,wood)
  if(!door){
    panel('base',a,b,0,foot,.035,0x8f8a85)
    if(style==='pond'){
      panel('plain',a,b,.01,foot,.045,green)
      panel('bronze',a+.045,b-.045,.03,foot-.022,.051,0xb2ab68)
    }
    panel('plain',a,b,foot,foot+.026,.085,red)
  }
  for(let i=0;i<num;i++){
    const w=(b-a)/num,l=a+i*w+.035,r=l+w-.07
    panel('door',l,r,foot,1,.047,0xd6a292)
    panel('plain',l,r,low-.018,top+.018,.067,trim)
    panel('lattice',l+.034,r-.034,low,top,.076,0xebd0aa)
    panel('plain',l-.022,l+.014,foot,.99,.09,trim)
    if(top<.8)panel('lattice',l+.028,r-.028,.794,.969,.08,0xeedaba)
    if(door){
      panel('plain',l+.04,r-.04,.116,.343,.07,trim)
      panel('plain',l+.068,r-.068,.127,.334,.08,0x832a22)
      if(style!=='grey')panel('bronze',l+.106,r-.106,.146,.319,.092,0xe6b768)
    }
  }
}

function plaque({block,quad},v,h,w,main=false){
  const rect=(a,y,W,H,f,c)=>block('plain',a*w,v-f,h+y*w,W*w,.05,H*w,c,B)
  rect(0,-.223,1.06,.446,.01,red)
  rect(0,-.184,.923,.368,.047,gilt)
  rect(0,-.172,.907,.345,.061,0x193976)
  for(const k of signs)for(const j of signs)rect(k*.488,j*.18-.03,.15,.06,.054,red)
  const stroke=(a,b,c,d)=>{
    const ang=Math.atan2(d-b,c-a),dx=.006*Math.sin(ang),dy=.006*Math.cos(ang)
    const p=(x,y,s)=>[(x-dx*s)*w,v-.096,h+(y+dy*s)*w]
    quad('plain',[p(a,b,1),p(a,b,-1),p(c,d,-1),p(c,d,1)],gilt,B)
  }
  if(main){
    // 館 若 咸, right to left on the south plaque. Flanking script indicated in relief.
    const path=(...p)=>{for(let i=2;i<p.length;i+=2)stroke(p[i-2],p[i-1],p[i],p[i+1])}
    path(.418,.055,.315,.055,.315,-.026,.291,-.085)
    path(.373,.096,.387,-.035,.414,-.092,.423,-.061)
    path(.407,.025,.389,-.038,.361,-.084)
    path(.323,.022,.366,.022)
    path(.331,-.067,.331,-.006,.361,-.006,.361,-.055,.331,-.055)
    path(.153,.057,.275,.057)
    for(const x of [.186,.245])path(x,.094,x,.033)
    path(.164,.01,.271,.01)
    path(.208,.046,.188,-.017,.151,-.06)
    path(.193,-.096,.193,-.03,.252,-.03,.252,-.084,.193,-.084)
    path(.015,.027,.043,.084,.071,.038)
    path(.028,-.087,.028,.023,.059,.023,.059,-.022,.029,-.022)
    path(.028,-.087,.055,-.056,.065,-.08)
    path(.079,.028,.079,.056,.137,.056,.137,.028)
    path(.11,.091,.11,.057)
    path(.089,-.018,.126,-.018,.126,.019,.089,.019,.089,-.086,.132,-.086,.132,-.044,.089,-.044)
  }
  for(const x of main?[-.37,-.24,-.104]:[-.36,-.23,-.11,.07,.2,.34]){
    stroke(x,-.09,x,.092)
    for(let j=0;j<4;j++)stroke(x-.03,.07-j*.041,x+.025,.036-j*.041)
  }
}

// A rolled crown and two short hip faces. The rolled roofs do not have
// a solid straight ridge. The gallery roofs have yellow borders on green,
// while the waterside pavilion reverses the colours and converges to a point.
export function roof(shop,x,n,w,d,z,rise,type){
  const {block,quad,grid,band}=shop
  const tower=type==='tower',spire=type==='pond',hard=type==='grey'
  const pan=tower?[0x245c51,0x347665]:hard?[0x4d5053,0x686964]:[0x214c49,0x365954]
  const levels=spire?[0,.12,.32,.5,.71,.9,1]:[0,.12,.32,.54,.74,.89,.96,1]
  const crown=t=>z+rise*(spire?.4*t+.6*t*t:t<.89?.61*t+.39*t*t:1-12.21*(1-t)**2)
  const shrink=t=>hard?0:spire?t:Math.min(1,t/.54)*.54
  const half=(side,t)=>side%2?d*(1-t)/2:w/2-d*shrink(t)/2
  for(let side=0;side<4;side++){
    const pt=plane(x,n,side),a=half(side,0),b=half(1-side%2,0)
    const sample=(t,k,off=0)=>{
      const lift=hard?0:d*.037*Math.abs(k)**6*(1-shrink(t)/(spire?1:.54))**3
      return pt(half(side,t)*k,half(1-side%2,t),crown(t)+lift+off)
    }
    if(hard&&side%2){
      for(const k of signs)for(let j=1;j<levels.length;j++){
        const e=(t,y)=>pt(k*a*(1-t),b,y)
        const l=levels[j-1],r=levels[j]
        quad('base',[e(l,z-.19),e(r,z-.19),e(r,crown(r)),e(l,crown(l))],0x8a8885,R)
        band('plain',e(l,crown(l)-.07),e(r,crown(r)-.07),.18,grey,R)
      }
      continue
    }
    const rows=side%2&&!spire?levels.slice(0,4):levels
    const stripes=Math.max(6,Math.round(a*2/.3)),pitch=a*2/stripes
    const path=(t,k)=>sample(t,k,.005)
    for(let j=1;j<rows.length;j++){
      const l=rows[j-1],r=rows[j],glazed=!hard&&(j===1?!spire:!tower)
      const row=t=>{
        const u=half(side,t),out=[]
        for(let i=0;i<=stripes*2;i++){
          const x=Math.max(-u,Math.min(u,i*.5*pitch-a)),k=u?x/u:0
          out.push([sample(t,k,i%2?.049:0),(x+a)/2.8,t*b/1.7])
        }
        return out
      }
      const low=row(l),high=row(r)
      if(glazed)grid('glaze',[low,high],0xffefdb,R)
      else{
        // Separate the two facets at the crest of a cover tile. Sharing a
        // normal across the entire rib makes the green runs look flat.
        for(let i=1;i<low.length;i++){
          const p=low[i-1][0],q=low[i][0],a=high[i][0],b=high[i-1][0]
          if(p[0]===q[0]&&p[1]===q[1])continue
          if(a[0]===b[0]&&a[1]===b[1])shop.face('plain',[p,q,a],pan[i%2],R)
          else quad('plain',[p,q,a,b],pan[i%2],R)
        }
      }
      if(!hard)for(const k of signs){
        const rim=t=>sample(t,k*(1-Math.min(.99,.22/Math.max(.001,half(side,t)))),.083)
        quad('plain',[sample(l,k,.11),sample(r,k,.11),rim(r),rim(l)],spire?0x1c423e:0xd99937,R)
        band('plain',path(l,k),path(r,k),.127,spire?green:0xe7ab50,R)
      }
    }
    if(!hard&&!spire)for(let i=0;i<stripes;i++){
      const u=(i+.5)*pitch-a,h=sample(0,u/a)[2]
      const disk=t=>pt(u+.082*Math.cos(t),b+.049,h-.019+.082*Math.sin(t))
      const tex=t=>[.5+.49*Math.cos(t),.5+.49*Math.sin(t)]
      for(let k=0;k<6;k++){
        const t=k*pi/3,q=t+pi/3
        shop.face('endTile',[pt(u,b+.049,h-.019),disk(t),disk(q)],0xffedce,R,[[.5,.5],tex(t),tex(q)])
      }
    }
    for(let i=0;i<16;i++){
      const l=i/8-1,r=(i+1)/8-1
      band('rafterEnd',sample(0,l,-.2),sample(0,r,-.2),.21,0xffe1bd,R,Math.max(1,stripes/16))
      quad('rafter',[sample(0,l,-.2),sample(0,r,-.2),sample(.32,r,-.24),sample(.32,l,-.24)],0xae896e,R,stripes/16)
    }
    if(side%2&&!spire){
      const end=half(0,1)
      for(const k of signs)for(let j=4;j<levels.length;j++){
        const p=(t,y)=>pt(k*a*(1-t),end,y)
        const l=levels[j-1],r=levels[j]
        quad('plain',[p(l,crown(.54)),p(r,crown(.54)),p(r,crown(r)),p(l,crown(l))],red,R)
        band('plain',p(l,crown(l)-.08),p(r,crown(r)-.08),.198,0xe3ab4c,R)
      }
    }
  }
  if(spire){
    for(const [h,u,v,t,c] of [[-.32,.4,.24,.34,green],[.02,.24,.31,.15,gilt],
      [.17,.31,.21,.1,green],[.27,.2,.29,.17,gilt],[.44,.29,.264,.16,gilt],[.6,.264,.06,.16,gilt]])
      shop.drum('plain',x,n,z+rise+h,u,v,t,c,R,14)
  }
  block('plain',x,n,z-.34,w-.94,d-.98,.18,wood,R)
}

function mainHall(shop){
  const {block}=shop,floor=.84,y=5.96,depth=6.13
  base(shop,0,0,23.97,13.47,floor)
  base(shop,-.37,-9.145,15.86,4.82,floor)
  stairs(shop,-.37,-11.61,5.06,floor,4)
  stairs(shop,0,6.79,4,floor,4,1)
  block('plain',0,0,floor,19.1,9.12,y-floor,wood,B)
  block('plain',-.37,-7.41,floor,13.56,5.79,4.69,wood,B)
  block('plain',0,0,y-1.14,22.92,12.52,.95,wood,B)
  block('plain',-.37,-8.3,4.73,15.21,5.27,.72,wood,B)
  const grid=[-11.41,-7.47,-2.94,2.2,6.73,11.41]
  for(const k of signs){
    const face=plane(0,0,k<0?0:2)
    for(const x of grid)column(shop,x,k*depth,floor,y-floor-.55,.194)
    for(let j=0;j<5;j++){
      const a=grid[j],b=grid[j+1]
      fascia(shop,face,a,b,depth,y-1.39,1.11)
      if(k===1||j===0||j===4)screen(shop,face,Math.max(-9.54,a)+.1,Math.min(9.54,b)-.1,
        4.57,floor,3.74,j===2,j===0||j===4?2:4,'main')
    }
    const side=plane(0,0,k===1?1:3)
    for(const n of [-2.05,2.05])column(shop,k*11.41,n,floor,y-floor-.55,.195)
    for(let i=0;i<3;i++){
      const a=i*3.04-4.56
      screen(shop,side,a+.08,a+2.96,9.56,floor,3.77,false,3,'main')
      fascia(shop,side,(i-1.5)*4.09,(i-.5)*4.09,11.44,y-1.39,1.11)
    }
    const flank=plane(-.37,-7.41,k===1?1:3)
    screen(shop,flank,-2.76,2.76,6.8,floor,3.51,false,5,'main')
    fascia(shop,flank,-3.51,3.51,7.61,4.43,1.05,2)
    column(shop,-.37+k*7.56,-8.35,floor,4.29,.17)
  }
  const front=plane(-.37,0,0),pitch=[-7.56,-2.57,2.57,7.56]
  for(const u of pitch)column(shop,u-.37,-10.87,floor,4.45,.18)
  for(let i=0;i<3;i++){
    const a=pitch[i],b=pitch[i+1]
    screen(shop,front,Math.max(-6.7,a)+.113,Math.min(6.7,b)-.113,10.326,floor,3.39,i===1,4,'main')
    fascia(shop,front,a,b,10.96,4.29,1.215)
    for(const k of signs){
      const u=k<0?a:b
      shop.quad('spandrel',[front(u,11.11,3.99),front(u-.83*k,11.11,4.29),
        front(u-.83*k,11.11,4.34),front(u,11.11,4.34)],0xf5d594,B)
    }
    for(let j=0;j<5;j++){
      const u=a+(b-a)*(j+.5)/5
      block('tie',u-.37,-11.14,5.17,.27,.56,.18,0xfdecd3,B)
      block('cuff',u-.37,-11.29,5.35,.43,.6,.15,0xf4e5ca,B)
    }
  }
  plaque(shop,-11.21,4.56,1.65,true)
  palaceRoof(roofKit(shop,.57),0,0,26.4,15.44,y,4.42,18.42,0,1,false,true)
  roof(shop,-.37,-9.28,17.67,6.34,5.752,1.44,'porch')
}

// Two storeys sharing a single roof and a cantilevered upper walkway.
// Ciyin's east end is a passage between the forecourt and the garden.
function library(shop,w,d,bays){
  const {block,band}=shop,back=bays===5
  const pt=plane(0,0,0),W=w-2.48,D=d-2.54,pitch=W/bays,front=D/2
  const middle=4.04,y=8.56
  base(shop,0,0,W+.89,D+.97,.44)
  const gate=back?pitch:0
  block('plaster',-gate/2,.76,.44,W-gate,D-1.52,middle-.44,0xd2a498,'wall')
  block('plaster',0,.76,middle,W,D-1.52,y-middle,0xd0a395,'wall')
  block('plain',0,0,middle-.32,W+.54,D+.52,.32,wood,B)
  block('tie',0,-front-.27,middle-.29,W+.63,.24,.33,0xffdfa6,B,pitch)
  block('plain',0,0,y-1.05,W+.24,D+.34,.86,wood,B)
  for(let i=0;i<=bays;i++){
    const a=(i-bays/2)*pitch,b=a+pitch
    for(const z of [.44,middle])column(shop,a,-front,z,z===middle?3.99:3.44,.163)
    if(i===bays)continue
    const centre=i===(bays-1)/2,pass=back&&i===4
    if(!pass)screen(shop,pt,a+.1,b-.1,front-1.505,.44,3.27,back?i===0:centre)
    else{
      for(const k of signs)block('door',a+pitch/2+k*pitch*.38,0,.44,.15,1.26,3.01,0xe4b894,B)
      stairs(shop,(a+b)/2,front+.54,pitch-.56,.44,2,1)
      stairs(shop,(a+b)/2,-front-.54,pitch-.56,.44,2,-1)
    }
    screen(shop,pt,a+.097,b-.097,front-1.505,middle,3.16,centre)
    fascia(shop,pt,a,b,front,7.19,1.08)
    band('tieLower',pt(a,front+.01,3.47),pt(b,front+.01,3.47),.27,0xd6b98b,B)
    block('plain',(a+b)/2,-front,middle,pitch,.15,.23,red,B)
    block('plain',(a+b)/2,-front,middle+.66,pitch,.15,.091,green,B)
    for(let k=0;k<7;k++){
      const x=a+(k+.5)*pitch/7
      block('plain',x,-front,middle+.23,.053,.065,.43,gilt,B)
      block('plain',x,-front,middle+.53,.104,.092,.066,white,B)
    }
    block('tie',a,-front+.38,7.05,.22,1.9,.2,0xeddcc3,B)
  }
  for(const k of signs){
    block('plaster',k*W*.5,0,.44,.29,D,7.72,0xcea698,'wall')
    block('base',k*W*.5,0,.44,.34,D,.62,0xc0b8b0,B,2)
    if(!back)block('door',k*(W*.5+.169),.11,.44,.08,1.44,2.41,0xe6d0ad,B)
  }
  plaque(shop,-front-.31,7.68,1.45)
  if(!back)stairs(shop,0,-front-.54,3.12,.44,2)
  roof(shop,0,0,w,d,y,2.82,'tower')
}

// The bridge is a true open vault. Its central arch links both halves
// of the east-west pool. Only the banks carry stone balustrades.
function pavilion(shop){
  const {block,quad}=shop,floor=.92
  block('plain',0,0,.17,31,8.36,0,0x416c64,'water')
  for(const k of signs){
    const bank=(x,n,w,d)=>block('slab',x,n,.097,w,d,.156,stone,'bridge',1.6)
    bank(15.5*k,0,.47,8.8)
    balustrade(shop,[k*15.5,-4.18,.25],[k*15.5,4.18,.25],false,'bridge')
    for(const j of signs){
      bank(9.55*k,4.18*j,11.9,.48)
      balustrade(shop,[k*3.63,4.18*j,.25],[k*15.49,4.18*j,.25],false,'bridge')
    }
    block('base',0,k*2.96,.096,7.33,2.48,.683,stone,'bridge',1.61)
    stairs(shop,0,k*4.21,3.44,floor,5,k)
    block('plain',k*3.33,0,floor+.67,.092,2.91,.12,red,B)
    for(let i=-2;i<=2;i++)block('plain',k*3.33,i*.592,floor,.075,.075,.71,gilt,B)
  }
  const arch=(s,i)=>[3.665*s,1.72*Math.cos(i*pi/16),.125+.54*Math.sin(i*pi/16)]
  for(let i=0;i<16;i++){
    quad('base',[arch(-1,i),arch(1,i),arch(1,i+1),arch(-1,i+1)],0x948478,'bridge')
    for(const k of signs){
      const top=j=>[3.665*k,arch(k,j)[1],.782]
      quad('base',[arch(k,i),arch(k,i+1),top(i+1),top(i)],0xe6ded4,'bridge')
    }
  }
  block('slab',0,0,.774,7.55,8.42,.146,white,'bridge',1.45)
  block('plain',0,0,floor,6.27,6.27,3.51,wood,B)
  const bays=[-3.19,-1.46,1.46,3.19]
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side)
    for(let i=0;i<3;i++){
      const a=bays[i],b=bays[i+1]
      column(shop,...pt(a,3.19,floor),3.31,.124)
      screen(shop,pt,a+.096,b-.096,3.16,floor,2.23,i===1,i===1?4:2,'pond')
      fascia(shop,pt,a,b,3.26,3.15,1.21)
    }
  }
  roof(shop,0,0,9.05,9.05,4.62,2.36,'pond')
  for(const s of signs){
    const n=15.42*s
    for(const [w,z,h,col] of [[6.5,.115,.18,0x918f86],[6.29,.295,.14,0xa5a59e],
      [6.1,.435,.38,0x85837d],[6.28,.815,.125,0xa8a399],[6.5,.94,.175,0xc7bfb3]])
      block('base',0,n,z,w,w,h,col,'ground',1.25)
    block('plain',0,n,1.123,5.84,5.84,0,0x636537,'ground')
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
      const x=i*1.09+.11*Math.cos(i+j),a=n+j*1.1+.11*Math.sin(i-j)
      shop.drum('plain',x,a,1.126,.47,.35,.21+.067*Math.cos(i-j),0x59672e,'tree',6)
    }
  }
}

// A three-roll grey roof over each square front range and a single roll
// above the rear. The connecting walk is on the side facing the main axis.
function smallRoom(shop,w,d,front){
  const {block}=shop,y=3.65,z=.48,depth=d/2-.57,pitch=(w-.62)/3
  base(shop,0,0,w-.28,d-.49,z)
  block('base',0,0,z,w-.31,d-1.14,y-z,0x8d8883,B,2.8)
  for(const k of signs){
    const pt=plane(0,0,k===1?0:2)
    for(let i=0;i<3;i++){
      const a=(i-1.5)*pitch
      screen(shop,pt,a+.079,a+pitch-.079,depth+.019,z,2.77,i===1,4,'grey')
    }
    block('plain',0,k*depth,3.27,w-.22,.17,.21,wood,B)
  }
  stairs(shop,0,-d/2+.192,pitch,.48,2)
  const count=front?3:1
  for(let i=0;i<count;i++)roof(shop,0,((i+.5)/count-.5)*d,w,d/count,y,front?.99:1.39,'grey')
}

function sideRange(shop,w,d){
  const depth=d/2-1
  base(shop,0,0,w-1.43,d-1.25,.44)
  shop.block('plaster',0,.32,.44,w-1.97,d-2.65,3.38,0xc59c8d,'wall')
  const pt=plane(0,0,0),pitch=(w-2)/5
  for(let i=0;i<=5;i++){
    const a=pitch*(i-2.5)
    column(shop,a,-depth,.44,2.98,.115)
    if(i<5){
      screen(shop,pt,a+.1,a+pitch-.1,depth-.62,.44,2.61,i===2,3)
      fascia(shop,pt,a,a+pitch,depth,3.03,.66)
    }
  }
  stairs(shop,0,-depth-.43,pitch-.13,.44,2)
  palaceRoof(shop,0,0,w,d,3.97,1.88,w-3.82,0,0,false,true)
}

function gate(shop,w,d){
  const {block}=shop
  for(const s of signs){
    block('plaster',s*w*.36,0,.09,w*.28,1.2,3.49,0xd2b2a2,'wall')
    block('door',s*(w*.22-.14),.41,.12,.12,1.46,2.76,0xd58c74,B)
    for(const j of signs)column(shop,s*w*.231,j*.74,.12,2.97,.135)
  }
  block('tie',0,0,2.99,w-.83,1.72,.58,0xefe1c6,B,3.4)
  roof(shop,0,0,w,d,3.77,1.07,'porch')
}

function boundary(shop,a,b){
  const [x,n]=a,[u,v]=b,w=Math.hypot(u-x,v-n)
  const {block,quad}=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
  block('base',0,0,.095,w,.74,.57,stone,'wall',2.61)
  block('plaster',0,0,.665,w,.61,2.85,0xd6aa98,'wall')
  block('plain',0,0,3.51,w,.87,.14,0x9f6731,'wall')
  for(const k of signs)quad('glaze',[[-w/2,k*.52,3.65],[w/2,k*.52,3.65],[w/2,0,4],[-w/2,0,4]],
    0xf4dbbd,R,w/2.5,.62)
  block('ridge',0,0,3.95,w,.21,.18,0xf5e3cb,R,2.4)
}

function garden(shop){
  for(const [[x,n],[u,v]] of [
    [[-283.4,525.05],[-283.62,508.2]],[[-283.4,525.05],[-267,525.18]],
    [[-246,525.18],[-230.66,524.6]],[[-230.66,524.6],[-230.88,507.9]],
    [[-284.04,459.72],[-284.34,423.96]],[[-284.49,407.1],[-284.55,393.4]],
    [[-284.55,393.4],[-260,393.5]],[[-255.45,393.5],[-232.4,393.48]],
    [[-232.4,393.48],[-232.19,409.52]],[[-231.96,426.19],[-231.65,451.4]],
    [[-231.57,454.97],[-231.54,457.84]]
  ])boundary(shop,[x,n],[u,v])
  gate(frame(shop,-231.62,453.18,axis-pi/2),5.23,3.68)
  const {block}=frame(shop,-257.56,438.43,axis)
  block('court',0,54,.102,49.9,52,0,0xc8c3ba,'ground',.5)
  for(const k of signs){
    for(const j of signs){
      block('slab',k*13.63,j*16.82,.103,14.86,21.12,0,0x94865c,'ground',1.4)
      block('path',k*4.66,j*15.61,.115,2.81,20,0,0xe9e3cf,'road',.88)
    }
    for(const [n,d] of [[9,5.94],[22.31,6.81],[31.66,12.04]])
      block('path',0,k*n,.114,6.54,d,0,0xe8ddc9,'road',.84)
    block('path',k*7.9,49.13,.123,4,3.71,0,0x776347,'ground',.95)
  }
}

export function buildXianruo(shop,ways){
  const ids=[]
  function draw(id,callback,turn=0){
    const q=ways.get(id)
    if(!q)return
    callback(frame(shop,q.x,q.n,axis+turn))
    ids.push(id)
  }
  if(ways.has(30802251))garden(shop)
  draw(40543884,()=>mainHall(frame(shop,-256.63,501.89,-.023)))
  draw(40543909,g=>library(g,23.81,10.79,5))
  draw(40543910,g=>library(g,29.31,10.99,7),pi/2)
  draw(40543911,g=>library(g,29.5,8.64,7),-pi/2)
  draw(40543883,pavilion)
  draw(42509830,g=>gate(g,6.81,3.94))
  draw(40543894,g=>sideRange(g,16.67,6.02),-pi/2)
  draw(42509825,g=>sideRange(g,16.85,8.43),pi/2)
  for(const k of signs){
    const east=k>0,front=east?40587067:40587068,rear=east?40587069:40587070
    draw(front,g=>smallRoom(g,east?11.04:8.53,10.85,true))
    draw(rear,g=>smallRoom(g,east?11.12:10.82,5.57,false))
    if(!ways.has(front)||!ways.has(rear))continue
    const x=east?-240.6:-276.8,n=east?470.14:471.3
    const g=frame(shop,x,n,axis)
    base(g,0,0,2.85,3.01,.478)
    g.block('base',0,0,.478,2.68,2.96,2.86,0x848181,B)
    screen(g,plane(0,0,east?1:3),-1.33,1.33,1.36,.48,2.62,true,3,'grey')
    roof(frame(shop,x,n,axis+pi/2),0,0,3.13,3.22,3.46,.91,'grey')
  }
  return ids
}
