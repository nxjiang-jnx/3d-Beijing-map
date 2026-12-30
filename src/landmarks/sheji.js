import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {signs} from './palaceSurface.js'

// 北京中山公园 · 社稷坛. Coordinates in metres in the palace frame.
// https://www.zhongshan-park.cn/central_axis.html#central_axis3
// https://www.zhongshan-park.cn/scenic_spot_detail/227.html
// https://www.zhongshan-park.cn/scenic_spot_detail/223.html
// Park photographs, relative to https://www.zhongshan-park.cn/Uploads/Picture/
// 2026/10/12/s6acc83d41878c.jpg (diagonal soil divisions, stone edging,
// fences, white gates and hall), 2026/10/08/s6ae0445568a2b.jpg (社主石),
// 2026/09/28/s6aba75fe0efb4.jpg (through the south arch towards 中山堂),
// 2026/10/12/s6acc867a23eaa.jpg (sloped board, metal rails and red screen).
// © OpenStreetMap contributors, ODbL. Individual ways in the site plan
// below. Compare both 2025 seasons of Beijing-3 1_-1_0. The large opening
// in gardens7/-1_0/121 is the paved court. Both 15.2 m estimates here
// are extraneous. Use the park's 0.96 m above paving for the altar.
// Bays and flights follow the park catalogue. Heights other than the altar
// and the mapped outer wall, door states, ornament and trees are estimates.
const B='building',W='wall',R='roof',P='road',G='ground',pi=Math.PI
const stone=0xddd7c9,white=0xeee8de,brick=0xaa9f90,iron=0x3e4140,bronze=0x4a5650
const red=0x99291d,wood=0x63231d,teal=0x264e48,gold=0xe2a945,ground=.162

function join(shop,[x,n],[a,b],draw){
  draw(frame(shop,(x+a)/2,(n+b)/2,Math.atan2(b-n,a-x)),Math.hypot(a-x,b-n))
}

function steps({block,quad},front,w,z,count,y=.109,step=.345){
  const run=count*step
  for(let j=0;j<count;j++){
    const level=z-(z-y)*j/count
    block('base',0,front-step*(j+.5),y-.039,w,step,level-y+.039,stone,B,1.54)
    block('plain',0,front-step*(j+1),level-.041,w+.011,.06,.041,0xe9e2cf,B)
  }
  for(const k of signs){
    const a=w/2*k,b=a+.204*k
    const p=(x,j)=>[x,front-j*run,.078+z+(y-z)*j]
    quad('slab',[p(a,0),p(b,0),p(b,1),p(a,1)],white,B,.24,run*.8)
    quad('base',[[b,front,y-.036],[b,front-run,y-.036],p(b,1),p(b,0)],stone,B,1.68)
  }
}

function railing({block,band},w,height,z){
  const bays=Math.ceil(w/2.189),bars=Math.ceil(w/.156)
  for(const h of [z+.061,z+height-.051])block('plain',0,0,h,w,.047,.043,iron,B)
  for(let j=0;j<=bays;j++){
    const x=w*(j/bays-.5)
    block('plain',x,0,z,.064,.065,height+.036,iron,B)
    block('plain',x,0,z,.23,.434,.043,iron,B)
  }
  for(let j=1;j<bars;j++){
    const x=w*(j/bars-.5)
    band('plain',[x-.012,0,z+.092],[x+.012,0,z+.092],height-.14,iron,B)
  }
}

function earth(g){
  const {block,face,quad}=g,z=ground+.96
  // The scholarly account notes that texts count the levels differently.
  // Model the three visible stone bands including the lip around the soil.
  for(let j=0;j<3;j++){
    const w=19.24-j*.943,h=ground+j*.32
    block('base',0,0,h,w-.03,w-.03,.291,0xc6c2b6,B,1.47)
    for(let k=0;k<4;k++){
      const side=frame(g,0,0,k*pi/2)
      for(let i=0;i<12;i++){
        const pitch=(w-.454)/12
        side.block('plain',-w/2+pitch*(i+.5),-w/2+.227,h+.066,pitch-.015,.448,.254,
          [0xf8efe1,0xece3d6,0xf6eadd,0xeee7dd][(j+3*i+k)%4],B,1.167)
      }
    }
  }
  for(let k=0;k<4;k++){
    const side=frame(g,0,0,k*pi/2)
    steps(side,-8.678,2.566,z,4,ground,.422)
    railing(frame(side,0,-10.74,0),21.48,.714,ground)
  }

  // South, east, north and west run in from the four outer edges.
  const a=8.196,m=1.079,soil=z-.018
  const colours=[0xbb784f,0x67797b,0x454443,0xded0b1]
  const point=(x,n)=>[x,n,soil]
  for(let k=0;k<4;k++){
    const side=frame(g,0,0,k*pi/2)
    side.face('plain',[point(-a,-a),point(a,-a),point(m,-m),point(-m,-m)],colours[k],G)
  }
  block('plain',0,0,soil,2*m,2*m,0,0xcf9f5a,G)
  // Gravel is irregular in the close-up. Keep the coarse grains as flat,
  // deterministic flecks with no separate meshes or per-frame updates.
  let seed=1420
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  for(let i=0;i<1240;i++){
    const x=(rnd()-.5)*16.19,n=(rnd()-.5)*16.19,r=.013+rnd()*.031
    face('plain',[[x-r,n,soil+.004],[x+r,n-r*.54,soil+.005],[x,n+r,soil+.013]],
      [0x998467,0x625447,0xb59c73,0x726556][i%4],G)
  }
  // Weathered, near-square shoulder and the lower, chipped crown.
  const ring=(r,z,dx)=>[[-.93,-.76],[-.72,-1],[.84,-.947],[1,-.75],
    [.91,.85],[.74,.973],[-.82,1],[-1,.73]].map(([x,n])=>
    [x*r+dx,n*r*.928,soil+z+.018*rnd()])
  let prev=ring(.392,-.027,0)
  for(const [r,h,x,col] of [[.362,.073,0,0xb59b78],[.195,.143,-.015,0xc5ac83],
    [.16,.18,-.033,0xb3936a],[.074,.207,-.047,0xcba777]]){
    const next=ring(r,h,x)
    for(let j=0;j<8;j++){
      const k=(j+1)%8
      quad('plain',[prev[j],prev[k],next[k],next[j]],col,B)
    }
    prev=next
  }
  for(let j=0;j<8;j++)face('plain',[prev[j],prev[(j+1)%8],[-.049,0,soil+.231]],0xcaa772,B)
}

function stoneGate(g){
  const {block,drum}=g,y=ground
  for(const k of signs){
    const x=k*1.586
    block('base',x,0,y,.766,.89,.326,stone,B,.73)
    block('plain',x,0,y+.326,.573,.634,4.352,white,B)
    block('panel',x,-.326,y+.51,.419,.051,3.798,white,B)
    block('plain',x,0,y+4.678,.65,.678,.103,white,B)
    drum('plain',x,0,y+4.781,.299,.228,.183,stone,B,8)
    drum('plain',x,0,y+4.964,.228,.03,.223,white,B,8)
    for(const s of signs){
      block('base',x,s*.562,y+.052,.316,.576,.491,white,B)
      drum('plain',x,s*.502,y+.543,.213,.086,.242,stone,B,8)
    }
    for(let j=0;j<4;j++)
      block('plain',x+k*(.314+j*.091),0,y+3.806+j*.095,.271,.434,.169,white,B)
  }
  block('plain',0,0,y+2.832,2.742,.527,.322,white,B)
  block('base',0,0,y+3.154,2.722,.381,.587,stone,B,1.69)
  block('plain',0,0,y+3.741,3.898,.594,.221,white,B)
  for(const k of signs)block('panel',0,k*.202,y+3.219,2.432,.062,.447,white,B)
}

function lowWall(g,w,colour){
  const {block,band,quad}=g
  block('base',0,0,.079,w,1.423,.322,0xbbb8ad,W,1.513)
  block('plain',0,0,.401,w,1.142,.877,colour,W)
  for(const k of signs){
    for(let i=0;i<4;i++)band('plain',[-w/2,k*.574,.49+.207*i],
      [w/2,k*.574,.49+.207*i],.012,0x81786b,W)
    quad('plain',[[-w/2,k*.689,1.348],[w/2,k*.689,1.348],[w/2,0,1.568],
      [-w/2,0,1.568]],colour,R)
    const count=Math.round(w/.336)
    for(let i=0;i<count;i++){
      const x=w*((i+.5)/count-.5)
      quad('plain',[[x-.042,k*.69,1.386],[x+.042,k*.69,1.386],
        [x+.042,0,1.602],[x-.042,0,1.602]],colour,R)
    }
  }
  block('plain',0,0,1.266,w,1.385,.089,colour,R)
  block('plain',0,0,1.524,w,.244,.101,colour,R)
}

function altar(shop){
  const g=frame(shop,-217.604,-277.79,-.0036)
  const {block}=g
  block('base',0,0,.045,62.63,63.22,ground-.06,stone,B,1.68)
  block('court',0,0,ground,62.51,63.08,0,0xc9c3bc,P,.574)
  earth(frame(g,-.394,-.12,.009))
  const palette=[0x9e4d36,0x365d57,0x383e3f,0xe1d7c2]
  for(let k=0;k<4;k++){
    const edge=frame(g,0,0,k*pi/2),n=k%2?-30.581:-30.907,half=k%2?30.18:31.221
    for(const s of signs)
      lowWall(frame(edge,s*(half+1.675)/2,n,0),half-1.675,palette[k])
    stoneGate(frame(edge,0,n,0))
    edge.block('slab',0,n-.573,.074,3.69,2.75,.091,stone,P,1.28)
  }
}

function post({block,drum},x,n,z,beam,r){
  drum('base',x,n,z,1.53*r,1.53*r,.133,stone,B,10)
  drum('plain',x,n,z+.133,1.5*r,1.18*r,.152,0xe2ded3,B,10)
  drum('column',x,n,z+.285,r,.907*r,beam-z-.285,0xe8a48b,B,12)
  drum('cuff',x,n,beam-.315,.963*r,.946*r,.364,0xecd095,B,10)
  for(const [h,w,d,col] of [[.04,3.3,2.94,teal],[.224,2.13,4.11,0x873c2b],
    [.412,4.83,3.43,0x355949],[.581,3.33,5.627,0x765031]])
    block('plain',x,n,beam+h,w*r,d*r,.204,col,B)
}

function timber(g,w,d,e){
  for(const k of signs){
    const n=k*d/2
    g.block('tie',0,n,e-1.43,w+.847,.537,.651,0xf2ddbd,B,w/5)
    g.block('dougong',0,n+k*.207,e-.779,w+1.08,.815,.526,0xe0c9a2,B,w/11)
    g.block('plain',0,n+k*.235,e-.253,w+1.273,1.042,.156,teal,B)
  }
}

function windowBay({block,band},x,n,w,z,top,door){
  const bottom=door?z+.074:z+1.163,glass=bottom+(door?1.22:.187),bar=top-.831
  const panel=(m,a,b,y,t,off,c)=>band(m,[x+a,n-off,y],[x+b,n-off,y],t-y,c,B)
  if(!door){
    block('base',x,n-.139,z,w+.078,.337,bottom-z,0xcac4b7,W,1.69)
    block('slab',x,n-.16,bottom-.102,w+.114,.464,.148,stone,B,1.172)
  }
  panel('plain',-w/2,w/2,bottom,top,.023,0x302224)
  const leaves=door?6:4
  for(let i=0;i<leaves;i++){
    const l=w*(i/leaves-.5),r=l+w/leaves
    if(door){
      panel('door',l+.041,r-.041,bottom+.052,glass-.117,.055,0xd39986)
      panel('plain',l+.156,r-.156,bottom+.166,glass-.236,.068,0x7b291c)
    }
    panel('lattice',l+.074,r-.074,glass,bar-.077,.089,0xcebca5)
    panel('lattice',l+.071,r-.071,bar+.057,top-.089,.096,0xdfc1ad)
    panel('plain',l-.052,l+.053,bottom,top,.127,red)
    for(const f of [.33,.66]){
      const h=glass+f*(bar-glass)
      panel('plain',l,r,h-.021,h+.021,.151,red)
    }
    if(door&&(i===2||i===3)){
      const u=i===2?-.156:.156
      panel('bronze',u-.055,u+.055,glass+.156,glass+.321,.198,0xc59854)
    }
  }
  for(const h of [bottom-.067,glass-.101,bar-.067,top-.135])
    block('plain',x,n-.108,h,w+.101,.177,.127,red,B)
}

// Vertical 中山堂 board photographed through the south gate. The strokes
// are a simplified relief. Avoid placing a matching board on the north hall.
function board({quad},n,h){
  const at=(x,y,d=0)=>[x,n-(y-h)*.343-d,y]
  const rect=(w,b,t,d)=>[at(-w,b,d),at(w,b,d),at(w,t,d),at(-w,t,d)]
  const front=rect(.632,h,h+2.342,0),back=rect(.632,h,h+2.342,-.159)
  for(let j=0;j<4;j++){
    const i=(j+1)%4
    quad('plain',[front[j],front[i],back[i],back[j]],wood,B)
  }
  quad('plain',back,wood,B)
  quad('plain',front,gold,B)
  quad('plain',rect(.574,h+.064,h+2.281,.014),0x1e3655,B)
  const path=(y,pts)=>{
    for(let j=1;j<pts.length;j++){
      const [x,z]=pts[j-1],[X,Z]=pts[j],f=.047/Math.hypot(X-x,Z-z)
      const p=(u,v,s)=>at(.293*(u+s*f*(Z-z)),y+.273*(v-s*f*(X-x)),.029)
      quad('plain',[p(x,z,1),p(X,Z,1),p(X,Z,-1),p(x,z,-1)],0xf3c15f,B)
    }
  }
  path(h+1.84,[[-.87,.54],[.87,.54],[.87,-.31],[-.87,-.31],[-.87,.54]])
  path(h+1.84,[[0,1.1],[0,-1.07]])
  path(h+1.16,[[-.913,.453],[-.913,-.668],[.863,-.668],[.863,.462]])
  path(h+1.16,[[0,1],[0,-.668]])
  for(const line of [[[-.63,.971],[-.456,.698]],[[0,1.14],[0,.618]],[[.633,.972],[.455,.671]],
    [[-.94,.24],[-.94,.618],[.94,.618],[.94,.24]],[[-.483,.37],[.483,.37],[.483,-.123],[-.483,-.123],[-.483,.37]],
    [[-.657,-.444],[.657,-.444]],[[0,-.176],[0,-.888]],[[-.923,-.888],[.923,-.888]]])path(h+.482,line)
}

function hall(g,front){
  const {block}=g
  const w=front?42.03:40.191,d=front?24.873:18.514,e=front?8.12:7.416
  const z=front?1.479:1.274,beam=e-1.383,a=w/2-2.362,b=d/2-2.031
  const pitch=2*a/5,wall=b-.287
  block('base',0,0,.067,w-.956,d-.979,z-.253,0xb8b3a8,B,2.437)
  block('slab',0,0,z-.186,w-.678,d-.779,.186,stone,B,1.297)
  block('plaster',0,0,z,2*a+.312,2*wall,e-z-.186,0xd89a88,W)
  block('plain',0,0,e-.196,w-.812,d-.936,.193,wood,B)
  for(const k of signs){
    const side=frame(g,0,0,k<0?0:pi)
    const triple=front===(k<0)
    for(let j=0;j<=5;j++){
      const x=(j-2.5)*pitch
      post(side,x,-b,z,beam,.328)
      if(j===5)continue
      windowBay(side,x+.5*pitch,-wall,pitch-.519,z,beam,j>0&&j<4)
      side.block('tieLower',x+.5*pitch,-wall-.081,beam-.246,pitch-.382,.268,.246,0xf3d5a9,B)
    }
    for(const u of triple?[-pitch,0,pitch]:[0])
      steps(frame(side,u,0,0),-d/2+.389,u?4.48:5.236,z,8,ground)
    const end=frame(g,0,0,k*pi/2)
    end.block('base',0,-a-.161,z,2*wall,.27,.763,stone,W,1.719)
    steps(end,-w/2+.339,3.778,z,8,ground)
    if(front)for(const s of signs){
      const rail=(g,y,l,r)=>railing(frame(g,s*(l+r)/2,y,0),r-l,.911,z)
      if(triple)rail(side,-d/2+.529,2.909,pitch-2.547)
      rail(side,-d/2+.529,triple?pitch+2.547:2.909,w/2-.598)
      rail(end,-w/2+.524,2.18,d/2-.583)
    }
  }
  timber(g,2*a,2*b,e)
  timber(frame(g,0,0,pi/2),2*b,2*a,e)
  if(front)board(g,-b-.294,e-2.53)
  palaceRoof(g,0,0,w,d,e,front?6.887:5.847,w-d*.514,0,0,false,true)
}

function terrace(shop){
  const {block}=shop
  // The main platform has a darker transverse edge at the court. The two
  // halls are separated by a narrow paved connector with one stair per end.
  block('court',-217.51,-218.099,.132,62.013,55.628,0,0xc9c3bb,P,.551)
  block('court',-216.26,-166.659,.134,47.191,47.952,0,0xc7c3ba,P,.551)
  block('path',-217.349,-233.55,.153,4.581,25.31,0,0xe9e0cd,P,1.338)
  block('path',-217.228,-187.746,.155,4.657,15.01,0,0xd8d3c6,P,1.217)
  block('path',-217.121,-152.831,.151,4.458,16.28,0,0xe7ddc7,P,1.283)
  for(const k of signs){
    block('slab',-217.349+k*2.385,-233.55,.15,.196,25.31,.037,white,P,1.28)
    const x=-217.49+k*4.397
    block('base',x,-243.536,.127,1.257,1.283,.264,stone,B,.794)
    for(const [h,r,t,H] of [[.391,.411,.372,.318],[.709,.35,.636,.394],
      [1.103,.636,.617,.088],[1.191,.616,.409,.158],[1.349,.123,.059,.133]])
      shop.drum('bronze',x,-243.536,h,r,t,H,bronze,B,14)
  }
  hall(frame(shop,-215.82,-207.19,-.021),true)   // 60540199
  hall(frame(shop,-216.05,-170.46,-.014),false)  // 60540221
}

// The outside precinct is separate from the low, four-colour enclosure.
// Its long L-shaped wall polygons would otherwise span the gate openings.
function precinctWall(shop,a,b,depth){
  join(shop,a,b,({block,quad},w)=>{
    const h=2.562
    block('base',0,0,.037,w,depth+.048,.476,0xbdb7ae,W,1.842)
    block('plaster',0,0,.513,w,depth,h-.513,0xd99d8d,W)
    block('plain',0,0,h,w,depth+.175,.154,0xba7841,W)
    for(const k of signs){
      const y=k*(depth/2+.211)
      quad('glaze',[[-w/2,y,h+.149],[w/2,y,h+.149],[w/2,0,3.011],[-w/2,0,3.011]],
        0xf5e1b6,R,w/2.682,.588)
    }
    block('ridge',0,0,2.964,w,.264,.186,0xffe1b3,R,2.716)
  })
}

function arch(g,r,d,spring,top){
  const {quad,block}=g
  // Alcove and moulding are fitted to a continuous, open barrel vault.
  for(let j=0;j<18;j++){
    const p=(i,k,u=0,t=0)=>[-Math.cos(i*pi/18)*(r+u),k*(d/2+t),spring+Math.sin(i*pi/18)*(r+u)]
    const head=(i,k)=>[p(i,k)[0],k*d/2,top]
    quad('base',[p(j,-1),p(j,1),p(j+1,1),p(j+1,-1)],0x9e846f,W,2)
    for(const k of signs){
      quad('plaster',[p(j,k),p(j+1,k),head(j+1,k),head(j,k)],0xd99a8b,W,.14,.37)
      quad('plain',[p(j,k,0,.03),p(j+1,k,0,.03),p(j+1,k,.125,.03),p(j,k,.125,.03)],gold,B)
    }
  }
  for(const k of signs){
    for(const s of signs)block('plain',k*(r+.058),s*d/2,.116,.123,.082,spring-.116,gold,B)
    const x=k*(r-.146)
    block('door',x,.104,.167,.133,r-.057,spring+.231,0xf2bdab,B,1.172)
    for(let j=0;j<6;j++)for(let i=0;i<4;i++)
      block('bronze',x-.081*k,(i-1.5)*r/4+.104,.477+j*.401,.072,.088,.088,0xc7964d,B)
  }
}

function gate(g,w,d,three=false){
  const {block}=g
  const e=three?5.674:4.926,top=e-.963,span=w-1.493,depth=d-1.972
  const openings=three?[-5.55,0,5.55]:[0]
  block('path',0,0,.053,w-.684,d+1.106,.103,stone,P,1.183)
  function pier(a,b){
    const x=(a+b)/2
    block('base',x,0,.126,b-a,depth+.104,.372,brick,W,1.653)
    block('plaster',x,0,.498,b-a,depth,top-.498,0xd99a8b,W)
  }
  let left=-span/2
  for(const x of openings){
    const r=x?1.247:1.531
    pier(left,x-r)
    arch(frame(g,x,0,0),r,depth,three?2.482:2.132,top)
    left=x+r
  }
  pier(left,span/2)
  block('plain',0,0,top,span+.207,depth+.352,e-top-.046,wood,B)
  for(const k of signs){
    block('tie',0,k*(depth/2+.177),top,span+.301,.419,.418,0xd5d3b2,B,three?5.572:3.567)
    block('dougong',0,k*(depth/2+.274),top+.418,span+.479,.676,.369,0xcebc96,B,1.523)
    block('plain',0,k*(depth/2+.364),top+.787,span+.68,.751,.11,teal,B)
  }
  palaceRoof(g,0,0,w,d,e,three?2.916:2.179,w-d*.598,0,0,false,true)
}

function guardRoom(g,w,d){
  const {block,band,quad,face}=g
  const h=3.346,y=-d/2+.529,rise=1.116
  block('base',0,0,.047,w-.077,d-.483,.367,stone,B,1.432)
  block('base',0,0,.414,w-.137,-2*y,h-.585,0xa6a49b,W,1.879)
  for(const k of [-1,0,1]){
    const x=k*w/3,l=w*.127,z=k?1.139:.419
    band('door',[x-l,y-.042,z],[x+l,y-.042,z],h-z-.591,0xb27665,B,2)
    band('lattice',[x-l+.061,y-.061,1.295],[x+l-.061,y-.061,1.295],1.331,0xcdb699,B,3)
    if(!k)block('slab',0,y-.626,.067,2.67,.598,.179,stone,B)
  }
  block('plain',0,y-.099,h-.566,w-.126,.254,.248,wood,B)
  for(const k of signs){
    const pt=(x,t)=>[x,k*d/2*(1-t),h+rise*t*(.682+.318*t)]
    for(let i=0;i<5;i++){
      const l=i/5,r=(i+1)/5
      quad('plain',[pt(-w/2,l),pt(w/2,l),pt(w/2,r),pt(-w/2,r)],0x636460,R)
    }
    for(let j=1;j<=32;j++){
      const x=w*(j/33-.5)
      band('plain',pt(x,0),pt(x,1),.056,0x747670,R)
    }
    face('base',[[k*w/2,-d/2,h-.19],[k*w/2,d/2,h-.19],[k*w/2,0,h+rise]],0x938f87,W)
    band('plain',[-w/2,k*d/2,h-.183],[w/2,k*d/2,h-.183],.183,0x535450,R)
  }
  block('plain',0,0,h+rise-.04,w+.107,.261,.245,0x51534f,R)
}

function perimeter(shop){
  // 687587940–943. Follow the measured offsets of the north and south wall.
  for(const [a,b,d] of [
    [[-318.74,-141.55],[-226.44,-141.983],2.26],[[-318.74,-141.55],[-319.41,-271.98],2.21],
    [[-207.68,-142.143],[-113.21,-142.75],2.237],[[-113.21,-142.75],[-113.87,-271.79],2.389],
    [[-114.01,-283],[-114.66,-409.86],2.274],[[-114.66,-409.86],[-211.56,-409.421],2.147],
    [[-222.67,-409.32],[-320.22,-408.714],2.137],[[-320.22,-408.714],[-319.54,-283.329],2.202]
  ])precinctWall(shop,a,b,d)
  gate(frame(shop,-217.06,-142.25,-.004),20.278,8.603,true) // 60540192
  gate(frame(shop,-217.15,-408.94,-.004),12.632,6.661)      // 60540205
  gate(frame(shop,-113.44,-277.36,pi/2-.006),13.076,7.901)  // 649991830
  gate(frame(shop,-319.34,-277.62,-pi/2-.006),13.061,8.317) // 523750665
  guardRoom(frame(shop,-236.24,-414.58,pi-.005),11.199,5.112) // 687599163
  guardRoom(frame(shop,-199.31,-414.56,pi-.006),10.819,5.034) // 687599162
  const {block}=shop
  for(const [x,n,w,d] of [[-217.17,-417.94,50.803,14.511],[-217.04,-135.51,22.201,14.893],
    [-113.41,-277.347,16.83,13.79],[-322.46,-277.54,23.24,13.65]])
    block('court',x,n,.086,w,d,0,0xd4cdbe,P,.61)
  // 240 is an open lawn in both images. Leave the grass layer visible.
}

export const shejiTrees=[
  [-276.05,-149.2,9.12,4.69],[-264.67,-147.6,8.61,3.91],[-246.73,-151.25,9.91,4.21],
  [-278.92,-164.07,8.417,4.02],[-246.04,-164.93,9.67,4.76],
  [-243.26,-179.03,8.73,3.61],[-245.27,-189.41,9.57,3.84],
  [-188.626,-183.07,9.1,3.39],[-188.157,-191.26,9.74,3.66],
  [-191.16,-417.45,8.22,3.05],[-245.14,-417.28,8.36,3.15]
]

export function buildSheji(shop){
  altar(shop)
  terrace(shop)
  perimeter(shop)
}
