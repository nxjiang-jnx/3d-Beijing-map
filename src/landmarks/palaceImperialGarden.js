import {frame} from './palaceCining.js'
import {balustrade} from './palaceCourts.js'
import {signs} from './palaceSurface.js'
import {pitchRoof} from './palaceChaofang.js'
import {rolledRoof,glyph} from './palaceChangyin.js'
import {base,steps,front,range,rock,hill,courtPath} from './palaceNingGarden.js'
import {wall,gateway,crown,panel} from './palaceInnerLanes.js'

// 御花园. © OpenStreetMap contributors, ODbL, including the two pools,
// 42353096 and 42353097, 42424158 (堆秀山) and the gate passages. Tree
// groups checked against BJ-3 summer and winter 2025, 1_-1_-1 & 1_0_-1.
// Framing, heights, inscriptions, rock shapes and hidden steps estimated.
// Palace Museum catalogue and individual building photographs:
// https://www.dpm.org.cn/explore/building/236519.html
// https://www.dpm.org.cn/explore/building/236443.html
// https://www.dpm.org.cn/explore/building/236444.html
// https://www.dpm.org.cn/explore/building/236445.html
// https://www.dpm.org.cn/explore/building/236489.html
// https://www.dpm.org.cn/explore/building/236490.html
// https://www.dpm.org.cn/explore/building/236543.html
// https://www.dpm.org.cn/explore/building/236494.html
// https://www.dpm.org.cn/explore/building/236541.html
// https://www.dpm.org.cn/explore/building/236521.html
// https://www.dpm.org.cn/explore/building/236499.html
// https://www.dpm.org.cn/explore/building/236530.html
// https://www.dpm.org.cn/explore/building/236488.html
// https://www.dpm.org.cn/explore/building/236468.html
// https://www.dpm.org.cn/explore/building/236466.html
// https://www.dpm.org.cn/explore/building/236582.html
const pi=Math.PI,turn=pi/2,tau=pi*2
const {sin,cos,ceil,abs}=Math
const B='building',W='wall',R='roof',P='road',G='ground'
const gold=0xe3a738,teal=0x2d5c53,jade=0x3d8366,red=0x952e22,wood=0x622119
const ivory=0xe8decd,grey=0xb0a699,pale=0xe1d8b8,slate=0x635d52,blue=0x2a497c

export const imperialGardenTrees=[
  [-41.5,882.9,11.8,4],[-38.7,898.51,10.96,3.13],[-32.8,881.8,14.5,4.2],
  [-32.1,868.21,13.37,4.66],[-20.5,893.7,12.82,2.73],[-9.548,893.1,11.23,2.984],
  [16.687,895.51,13.81,3.143],[23.6,885.74,12.3,3.66],[41.38,888.49,14.18,3.22],
  [46.42,881.45,11.66,3.817],[64.42,877.61,11.732,3.964],[39.46,876.51,10.85,3.99],
  [26.885,872.641,12.433,3.554],[-57.89,875.83,9.83,3.294],
  [-43.92,875.72,12.526,3.542],[40.548,871.69,11.32,3.786],
  [-8.997,866.47,12.355,3.154],[12.73,866.431,13.106,3.157],[4.123,860.141,10.78,3.39],
  [31.689,859.515,12.636,4.284],[36.671,856.309,10.459,3.743],[65.492,853.327,10.268,3.481],
  [-42.709,851.972,12.617,4.292],[-22.535,859.442,12.551,3.368],
  [-49.89,841.257,12.575,3.846],[-39.99,829.21,13.276,4.73],[-31.83,845.653,9.94,3.411],
  [-28.314,832.68,12.299,4.492],[-18.324,849.514,13.192,4.691],[-23.527,840.172,11.481,4.135],
  [-12.918,829.467,13.715,5.133],[-11.156,840.957,10.779,4.119],[-5.124,847.159,12.872,3.512],
  [10.63,831.547,14.28,4.569],[11.599,845.464,10.512,3.854],[17.275,839.869,12.246,4.179],
  [23.548,829.641,11.713,4.268],[21.037,849.745,13.183,4.623],[32.579,833.621,11.856,3.847],
  [38.753,839.187,13.148,4.662],[42.715,828.135,12.174,4.411],[34.669,846.863,11.511,3.752],
  [-21.55,876.328,11.627,2.313],[-29.56,889.529,11.105,2.661],[36.98,884.637,8.516,1.928]
]

function tablet(g,n,z,label,h=.965){
  const w=h*.612
  g.block('plain',0,n,z-h*.563,w+.156,.108,h*1.12,wood,B)
  g.block('plain',0,n-.063,z-h*.51,w+.058,.067,h*1.027,gold,B)
  g.block('plain',0,n-.109,z-h*.476,w,.047,h*.96,0x1c3770,B)
  for(const [i,ch] of [...label].entries())
    glyph(g,0,n-.14,z+h*(1-i)*.31,h*.322,h*.299,ch,0xe2bc62)
}

function finial(g,h,s){
  const rows=[[0,.385],[.135,.391],[.238,.206],[.443,.16],[.512,.303],
    [.649,.322],[.826,.281],[.993,.105],[1.14,0]]
  for(let j=1;j<rows.length;j++){
    const [v,r]=rows[j-1],[u,R1]=rows[j]
    g.drum('liuli',0,0,h+v*s,r*s,R1*s,(u-v)*s,j===3?teal:gold,R,12)
  }
}

// Square or octagonal 攒尖. A frustum leaves an actual open octagon on
// the wells. Corner pavilions alternate three colours on individual tiles.
function tip(g,w,z,rise,colour=jade,sides=4,check=false,voidWidth=0){
  const r=w/2,b=Math.tan(pi/sides),slope=(r-voidWidth/2)/r
  const runs=2*ceil(w*b/.229),rows=check?9:7
  for(let k=0;k<sides;k++){
    const f=frame(g,0,0,tau*k/sides)
    const pt=(j,i,y=0)=>{
      const t=i/rows,u=j*2/runs-1,a=r*(1-t*slope)
      return [u*a*b,-a,z+rise*t*(.49+.51*t)+.152*r*abs(u)**7*(1-t)**4+y]
    }
    const roof=(j,i)=>pt(j,i,j%2?.058:0)
    if(check){
      const palette=[teal,0x325d8a,gold]
      for(let i=0;i<rows;i++)for(let j=0;j<runs;j++)
        f.quad('liuli',[roof(j,i),roof(j+1,i),roof(j+1,i+1),roof(j,i+1)],
          palette[(i+Math.floor(j/2))%3],R)
    }else f.grid('liuli',Array.from({length:rows+1},(_,i)=>Array.from({length:runs+1},(_,j)=>
      [roof(j,i),j/14,i/6])),colour,R)
    for(let j=0;j<runs;j+=2){
      f.quad('rafterEnd',[pt(j,0,-.198),pt(j+2,0,-.198),pt(j+2,0),pt(j,0)],ivory,R)
      f.quad('rafter',[pt(j,0,-.2),pt(j+2,0,-.2),pt(j+2,3,-rise*.32-.3),pt(j,3,-rise*.32-.3)],pale,R)
      f.band('liuli',pt(j,0,-.032),pt(j+2,0,-.032),.106,gold,R)
    }
    for(let j=0;j<rows;j++){
      f.band('liuli',pt(0,j),pt(0,j+1),.162,gold,R)
      f.quad('liuli',[pt(0,j,.162),pt(0,j+1,.162),pt(.825,j+1,.119),pt(.825,j,.119)],gold,R)
    }
    const [x,n,h]=pt(0,0)
    f.drum('liuli',x,n,h+.087,.097,.033,.256,gold,R,7)
    if(voidWidth)f.band('liuli',pt(0,rows,-.095),pt(runs,rows,-.095),.226,gold,R)
  }
  if(!voidWidth)finial(g,z+rise-.031,Math.min(w*.16,1.11))
}

function seat(g,x,n,z,w){
  g.block('plain',x,n,z+.343,w,.271,.107,red,B)
  g.block('lattice',x,n,z+.061,w-.113,.074,.294,0x8eb69b,B,.648)
  for(const s of signs)g.block('plain',x+s*(w-.104)/2,n,z,.085,.196,.381,wood,B)
}

function openFrame(g,w,z,h,bays,label,closed=false){
  const a=w/2,pitch=w/bays,e=z+h
  for(let k=0;k<4;k++){
    const f=frame(g,0,0,turn*k)
    for(let j=0;j<bays;j++){
      const x=-a+j*pitch
      f.drum('base',x,-a,z,.204,.166,.127,ivory,B,8)
      f.drum('column',x,-a,z+.127,.141,.132,h-.519,0xc4876b,B,10)
      f.block('cuff',x,-a,e-.934,.286,.296,.398,pale,B)
      if(closed){
        f.block('door',x+pitch/2,-a,z,pitch-.127,.109,h-.99,0xbb8872,B)
        f.block('lattice',x+pitch/2,-a-.065,z+.698,pitch-.263,.063,h-1.821,0xe3bb99,B,pitch/3)
      }else if(k%2||j!==Math.floor(bays/2))seat(f,x+pitch/2,-a,z,pitch-.124)
    }
    f.block('tie',0,-a,e-.936,w,.371,.443,pale,B,pitch)
    f.block('dougong',0,-a,e-.499,w+.196,.548,.357,0xbccca3,B,.54)
  }
  g.block('plain',0,0,e-.336,w+.182,w+.182,.242,wood,B)
  g.quad('tie',[[-a,-a,e-.34],[a,-a,e-.34],[a,a,e-.34],[-a,a,e-.34]],pale,B,bays,bays)
  if(label)tablet(g,-a-.302,e-.929,label,w<4?.674:1.084)
}

function bridgePavilion(g,label){
  // One low stone arch across the pool. The two side spandrels,
  // underside and deck follow the same sampled arch.
  const a=3.576,r=4.832,z=1.173
  const at=(s,j,y)=>[s*a,-cos(pi*j/24)*r,y??(.173+.792*sin(pi*j/24))]
  for(let j=0;j<24;j++){
    for(const s of signs)g.quad('base',[at(s,j),at(s,j+1),at(s,j+1,z),at(s,j,z)],grey,'bridge')
    g.quad('base',[at(-1,j),at(1,j),at(1,j+1),at(-1,j+1)],grey,'bridge',5,1)
  }
  g.block('slab',0,0,z-.058,7.294,r*2,.082,ivory,'bridge',1.074)
  for(const s of signs)balustrade(g,[s*a,-r,z],[s*a,r,z])
  openFrame(g,6.229,z,4.284,3,null)
  tip(g,9.018,z+4.284,2.877)
  const y=-6.186
  g.block('base',0,y,.163,6.873,3.169,z-.163,grey,'bridge',1.421)
  g.block('slab',0,y,z-.057,6.992,3.303,.087,ivory,'bridge',1.173)
  steps(g,0,-7.843,3.248,z)
  const back=frame(g,0,0,pi)
  for(let i=0;i<5;i++)back.block('slab',0,-4.962-i*.276,.081,3.421,.293,1.085-i*.191,ivory,P)
  const f=frame(g,0,y+.512,0)
  openFrame(f,4.616,z,3.511,3,label)
  rolledRoof(f,7.308,4.708,z+3.515,1.1,true)
}

function rockery(shop){
  const g=frame(shop,32.91,901.744,-.004)
  // Offset stone runs climb each side. Leave the summit level and the
  // southern face rugged instead of hiding the flights behind a cone.
  const top=9.317
  const outline=[[0,8.75,7.034],[2.911,7.196,6.112],[5.129,6.178,5.296],[8.976,4.532,4.415]]
  for(let i=0;i<3;i++)for(let j=0;j<20;j++){
    const at=(k,l)=>{
      const [z,a,b]=outline[k],t=l*pi/10
      return [a*Math.sign(cos(t))*abs(cos(t))**.62,b*Math.sign(sin(t))*abs(sin(t))**.62-1.68+k*.456,z]
    }
    g.quad('base',[at(i,j),at(i,j+1),at(i+1,j+1),at(i+1,j)],slate,G,1,2)
  }
  for(let j=0;j<10;j++)for(let i=0;i<4;i++){
    const a=j*1.648-7.44,x=a*(1-.142*i)+.347*cos(j*14+i*45)
    const n=-8.137+i*1.239+.76*sin(j*7.644+i*13.62)+abs(x)*.114
    const z=i*2.065-.113,h=2.917+.532*sin(i*13+j)
    rock(g,x,n,z,1.326+.335*cos(i+j*9),1.427,Math.min(h,9.097-z),j*17+i*7.632)
  }
  for(const s of signs){
    for(let j=0;j<11;j++){
      const z=j*.696
      rock(g,s*(8.582-j*.357),2.792-.387*j,z,1.27,1.643,2.389,j*3+s*71)
    }
    const path=[[s*9.437,-6.485],[s*8.543,2.776],[s*6.533,-2.545],[s*4.672,1.204]]
    for(let k=1;k<path.length;k++){
      const [x,n]=path[k-1],[u,v]=path[k],d=Math.hypot(u-x,v-n),m=18
      const f=frame(g,x,n,Math.atan2(v-n,u-x)-turn)
      for(let j=0;j<m;j++){
        const y=(j+.5)*d/m,H=.094+(top-.094)*((k-1)*m+j+1)/54
        f.block('base',0,y,Math.max(.099,H-1.05),1.038,d/m+.016,Math.min(H-.099,1.05),grey,P)
        f.block('slab',0,y,H-.064,1.074,d/m+.009,.073,ivory,P)
      }
    }
  }
  g.block('base',0,0,8.792,9.273,8.779,.392,grey,B)
  g.block('slab',0,0,9.184,9.381,8.965,top-9.184,ivory,B)
  for(const s of signs){
    balustrade(g,[-4.43,s*4.315,top],[4.43,s*4.315,top])
    for(const [l,r] of [[-4.198,.635],[1.893,4.198]])balustrade(g,[s*4.484,l,top],[s*4.484,r,top])
  }
  openFrame(g,5.037,top,3.793,3,'御景亭',true)
  tip(g,7.918,top+3.793,2.437)
}

function gateCourt(shop,ways,add){
  for(const [id,yaw,name] of [[42393615,0,'承光門'],[42393617,turn,'集福門'],[42393622,-turn,'延和門']])
    add(id,yaw-.009,(g,q)=>{
      const w=yaw?5.892:9.805,d=yaw?2.708:3.611
      gateway(g,w,d,6,yaw?1.238:1.736,'glaze')
      tablet(g,-d*.29-.197,4.189,name,.837)
    })
  for(const id of [42393620,42393624]){
    const p=ways.get(id)?.p
    if(!p)continue
    for(let j=1;j<p.length;j++){
      const [x,n]=p[j-1],[u,v]=p[j]
      wall(frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x)),Math.hypot(u-x,v-n)+.107,.754,3.689)
    }
  }
  add(639122654,-.004,g=>{
    for(const [x,w,h] of [[-7.728,4.48,6.54],[-.147,6.674,7.45],[8.071,4.229,6.54]]){
      const f=frame(g,x,0,pi),r=w<5?1.144:1.624
      gateway(f,w,3.711,h,r,'glaze',false)
      for(const s of signs){
        f.block('plain',s*(r-.09)/2,-.074,.513,r-.12,.065,h-3.004,red,B)
        f.block('plain',s*(r-.09)/2,-.119,1.993,r-.121,.041,.115,wood,B)
      }
      for(const s of signs)for(let i=0;i<9;i++)for(let j=0;j<9;j++){
        const X=s*(.115+i*(r-.238)/8),z=.679+j*(h-3.437)/8
        f.block('plain',X,-.148,z,.061,.058,.061,0xbe944d,B)
      }
      if(w>5)tablet(f,-1.304,5.325,'順貞門',1.113)
    }
    for(const [x,w] of [[-4.469,2.071],[4.575,2.833]])wall(frame(g,x,0,0),w,1.236,5.503)
    g.block('court',0,-5.363,.121,28.336,7.155,.018,0xb9b3a6,G,.6)
  })
}

function north(shop,ways,add){
  gateCourt(shop,ways,add)
  add(42424174,0,()=>rockery(shop))
  for(const [id,label] of [[40795241,'浮碧亭'],[40795243,'澄瑞亭']])
    add(id,id===40795241?.001:-.014,(g,q)=>bridgePavilion(frame(g,0,id===40795241?1.633:2.256,0),label))
  for(const [id,name] of [[42424137,'凝香亭'],[42424162,'玉翠亭']])add(id,0,g=>{
    base(g,3.514,3.639,.346)
    steps(g,0,-1.816,1.145,.346)
    openFrame(g,2.548,.346,2.817,1,name)
    tip(g,3.864,3.163,1.419,jade,4,true)
  })
  add(40795237,-.002,g=>range(g,17.597,8.738,5,{glass:true,name:'位育齋'}))
  add(40795239,-.008,g=>range(g,18.073,6.339,5,{name:'摛藻堂',glass:true}))
  add(42424165,0,g=>range(g,3.703,3.859,1,{H:3.253,z:.345}))
  add(40795238,-.005,g=>{
    range(g,17.411,8.074,3,{H:5.496,levels:2,name:'延暉閣',cover:'gable',sides:1,glass:true,rise:3.476})
    pitchRoof(frame(g,0,-3.608,0),17.269,2.245,5.333,6.007,true)
    for(const s of signs)front(frame(g,s*7.76,0,s*turn),6.224,.63,6.076,5.498,2,[],{open:true,rail:true})
  })
  add(42353091,turn-.007,g=>range(g,9.686,4.873,3,{H:3.696,z:.421}))
  add(639122653,turn-.007,g=>wall(g,85.447,1.992,8))
}

// Four trapezoidal slopes terminating at a high, flat rectangle (盝顶).
// The separate levels follow the mapped roof parts 685600277–285.
function cropped(g,w,d,z,W1,D1,h,open){
  for(let i=0;i<4;i++){
    const f=frame(g,0,0,i*turn),a=(i%2?d:w)/2,b=(i%2?w:d)/2
    const A=(i%2?D1:W1)/2,C=(i%2?W1:D1)/2,N=2*ceil(a/.155)
    const p=(u,t,v=0)=>[u*(a+(A-a)*t),-b+(b-C)*t,z+h*t*(.637+.363*t)+.386*abs(u)**8*(1-t)**3+v]
    f.grid('glaze',Array.from({length:8},(_,j)=>Array.from({length:N+1},(_,k)=>
      [p(k*2/N-1,j/7,k%2?.055:0),k/17,j/7])),0xf9e3ba,R)
    for(let j=0;j<7;j++){
      f.band('liuli',p(-1,j/7),p(-1,(j+1)/7),.219,gold,R)
      f.quad('liuli',[p(-1,j/7,.213),p(-1,(j+1)/7,.213),p(-.982,(j+1)/7,.121),p(-.982,j/7,.121)],gold,R)
    }
    for(let j=0;j<N;j+=2){
      const u=j*2/N-1,v=(j+2)*2/N-1
      f.quad('rafterEnd',[p(u,0,-.218),p(v,0,-.218),p(v,0),p(u,0)],ivory,R)
      f.quad('rafter',[p(u,0,-.219),p(v,0,-.219),p(v,.34,-h*.285-.381),p(u,.34,-h*.285-.381)],pale,R)
    }
    if(!open){
      f.block('ridge',0,-C,z+h-.048,A*2+.219,.231,.32,0xffeda7,R,1.623)
      f.drum('liuli',-A,-C,z+h,.173,.073,.525,gold,R,9)
    }
  }
  g.block('plain',0,0,z+h-.197,W1,D1,.205,gold,R)
}

function qinan(g){
  const z=1.224
  base(g,23.697,13.23,z)
  g.block('panel',0,0,.371,23.739,13.245,.588,ivory,B,1.474)
  front(g,20.021,10.442,z,4.565,5,[2],{setback:1.336})
  g.block('plaster',0,.74,z,20.101,9.218,4.297,0xe5b5a9,W)
  for(const s of signs){
    front(frame(g,0,0,s*turn),10.312,20.019,z,4.565,3,[],{setback:0})
    balustrade(g,[s*11.58,-6.526,z],[s*11.58,6.405,z],true)
  }
  balustrade(g,[-11.58,6.418,z],[11.58,6.418,z])
  g.block('plain',0,0,5.472,21.207,11.32,.213,wood,B)
  cropped(g,23.776,13.324,5.799,19.724,9.26,1.12,true)
  g.block('plaster',0,0,6.356,19.24,8.676,1.213,0xdc9c84,W)
  g.block('tie',0,0,7.017,19.478,8.91,.39,0xd5d1ae,B,3.896)
  g.block('dougong',0,0,7.402,19.684,9.175,.334,0xb1c596,B,.795)
  cropped(g,21.701,11.288,7.827,14.706,4.286,1.836,false)
  tablet(g,-5.722,4.742,'欽安殿',1.211)
}

function terrace(g){
  const z=1.224
  base(g,23.673,7.518,z)
  g.block('panel',0,0,.371,23.699,7.563,.588,ivory,B,1.219)
  for(const s of signs){
    balustrade(g,[s*11.628,-3.614,z],[s*11.628,-1.126,z],true)
    balustrade(g,[s*11.628,1.114,z],[s*11.628,3.608,z],true)
    balustrade(g,[s*11.628,-3.614,z],[s*1.466-.686,-3.614,z],true)
    steps(frame(g,0,0,s*turn),0,-11.854,1.91,z)
    balustrade(g,[s*1.466-.686,-3.614,z],[s*1.466-.686,-6.731,.154])
    for(const k of signs)balustrade(g,[s*11.639,k*1.113,z],[s*14.602,k*1.113,.132])
  }
  steps(g,-.686,-3.759,2.634,z)
}

function tianyi(g){
  const r=1.331,b=1.135,spring=2.831,head=4.675
  const p=(j,n)=>[-r*cos(pi*j/24),n,spring+r*sin(pi*j/24)]
  base(g,6.331,3.455,.672)
  steps(g,0,-1.711,3.189,.672)
  for(const k of signs){
    g.block('plain',k*(r+3.09)/2,0,.672,3.09-r,2*b,head-.672,0xcac4b5,W)
    for(let j=1;j<17;j++){
      g.block('plain',k*(r+3.09)/2,-b,.672+.231*j,3.09-r,.013,.009,grey,W)
      for(let i=0;i<3;i++){
        const u=r+.13+.26*(j%2)+i*.586
        g.block('plain',k*u,-b,.672+.231*(j-1),.009,.013,.231,grey,W)
      }
    }
    g.block('plain',k*(r+.017),0,.677,.069,2*b+.017,spring-.672,grey,W)
    g.block('plain',k*r/2,0,.679,r-.012,.209,spring-.66,red,B)
    for(let j=0;j<24;j++){
      const a=p(j,k*b),u=p(j+1,k*b)
      g.quad('plain',[a,u,[u[0],k*b,head],[a[0],k*b,head]],j%4?0xcac4b5:0xc7c0b5,W)
      if(k<0)g.quad('base',[a,u,p(j+1,b),p(j,b)],grey,W)
      const v=p(j,k*.104),w=p(j+1,k*.104)
      g.quad('plain',[v,w,[w[0],k*.104,spring],[v[0],k*.104,spring]],red,B)
    }
    for(let j=0;j<9;j++)for(let i=0;i<9;i++){
      const x=.082+.143*i,z=.862+j*.367
      if(z<spring+Math.sqrt(r*r-x*x))g.block('bronze',k*x,-.123,z,.056,.059,.056,0xf9e1a5,B)
    }
    const f=frame(g,k*4.336,0,0)
    f.block('base',0,0,.156,2.496,1.142,.965,ivory,B)
    f.block('plaster',0,0,1.116,2.494,1.06,2.736,0xe1a292,W)
    panel(f,0,-.543,1.114,2.447,2.756)
    pitchRoof(f,2.684,1.612,3.915,4.615,true)
    balustrade(g,[k*1.839,-1.639,.672],[k*3.082,-1.639,.672])
  }
  g.block('tie',0,0,head,6.303,2.371,.383,0xc5c89e,B,3.167)
  g.block('dougong',0,0,head+.383,6.392,2.58,.309,0x99bb98,B,.725)
  crown(g,7.142,3.821,5.422,1.08)
  tablet(g,-1.465,4.764,'天一門',.953)
}

function centre(shop,add){
  add(40795244,-.008,qinan)
  add(685600272,-.008,g=>terrace(frame(g,0,1.608,0)))
  add(685600291,-.008,tianyi)
  for(const id of [685600255,685600260,685600257,685600258])add(id,-.009,(g,q)=>{
    if(id===685600257||id===685600258){
      const s=id===685600257?1:-1
      wall(frame(g,s*1.23,0,0),q.w-2.457,.797,4.236)
    }else wall(g,q.w,.699,5)
  })
  for(const id of [685600256,685600259])add(id,turn-.009,g=>wall(g,33.193,.713,5,[.662,.887,2.939]))
  for(const id of [42424140,42424151])add(id,-.011,g=>{
    base(g,3.932,3.92,.436)
    openFrame(g,3.122,.436,3.961,1,null,true)
    tip(g,4.729,4.397,1.681,gold)
    steps(g,0,-1.963,1.565,.436)
  })
  shop.block('path',2.837,862.138,.124,2.449,9.756,.013,ivory,P,1.226)
}

function roundCap(g){
  // Round umbrella of bamboo-joint tiles over a cruciform lower roof.
  const N=152,r=4.667,z=8.413
  const p=(j,t,y=0)=>{
    const a=tau*j/N,b=r*(1-t)
    return [b*cos(a),b*sin(a),z+3.315*t*(.451+.549*t)+y]
  }
  const rows=[0,.095,.219,.368,.539,.724,.846,.926,1]
  g.grid('liuli',rows.map(t=>Array.from({length:N+1},(_,j)=>[p(j,t,j%2?.079:0),j/18,t*3])),gold,R)
  for(let j=0;j<N;j+=2){
    g.band('rafterEnd',p(j,0,-.207),p(j+2,0,-.207),.216,ivory,R)
    g.quad('rafter',[p(j,0,-.21),p(j+2,0,-.21),p(j+2,.217,-.984),p(j,.217,-.984)],ivory,R)
  }
  for(const [y,r,R1,h,m,c] of [[5.144,3.463,3.367,1.891,'column',0xce9589],
    [7.035,3.398,3.513,.401,'tie',pale],[7.436,3.554,3.931,.623,'dougong',pale],
    [8.059,3.873,4.562,.179,'plain',wood]])
    g.drum(m,0,0,y,r,R1,h,c,B,48)
  for(let j=0;j<16;j++){
    const f=frame(g,0,0,tau*j/16)
    f.block('lattice',0,-3.404,6.393,1.143,.137,.645,0xa98f76,B)
    f.block('column',.654,-3.364,6.183,.122,.176,1.011,0xcb9386,B)
    f.block('dougong',0,-3.833,7.537,1.397,.248,.579,pale,B,.699)
  }
  finial(g,11.68,1.247)
}

function fourSeasons(g,name){
  const z=1.018,eave=5.312
  base(g,9.094,9.094,z)
  g.block('plaster',0,0,z,7.912,7.912,4.176,0xe2b0a1,W)
  cropped(g,10.694,10.694,eave,5.389,5.389,1.14,true)
  for(let i=0;i<4;i++){
    const f=frame(g,0,0,i*turn),a=frame(f,0,-4.011,0)
    a.block('base',0,-.693,.117,6.463,3.527,z-.117,ivory,B)
    a.block('slab',0,-.693,z-.123,6.529,3.541,.124,ivory,B)
    a.block('plaster',0,-.447,z,5.284,2.796,eave-z-.177,0xda9983,W)
    front(a,5.278,3.978,z,eave-z,3,[1],{setback:.218})
    crown(a,7.535,5.316,eave,1.423,true)
    for(const s of signs){
      a.block('liuli',s*1.766,-1.964,z+.096,1.462,.167,.539,jade,B)
      for(const [q,n,w] of [[f,-3.98,1.334],[frame(a,0,0,s*turn),-2.659,1.927]]){
        const x=q===f?s*3.318:-s*.882
        q.block('liuli',x,n,z+.103,w-.109,.087,.549,jade,B)
        q.block('lattice',x,n,z+.691,w-.144,.089,2.184,0xd3a68a,B,1.19)
        q.block('tie',x,n,z+2.945,w,.161,.563,0xcccfaa,B)
        q.block('dougong',x,n,z+3.511,w,.18,.466,pale,B,.577)
        q.block('plain',x,n-.061,z+1.904,w,.111,.084,wood,B)
        for(const t of signs)
          q.block('column',x+t*(w-.063)/2,n,z,.135,.163,3.399,0xca9278,B)
      }
      balustrade(a,[s*2.984,-2.322,z],[s*1.112,-2.322,z])
      balustrade(a,[s*1.112,-2.322,z],[s*1.112,-4.462,.127])
      balustrade(a,[s*2.984,-2.322,z],[s*2.984,-.379,z])
      balustrade(f,[s*3.016,-4.315,z],[s*4.302,-4.315,z])
    }
    steps(a,0,-2.463,1.967,z)
    if(!i)tablet(a,-2.339,4.496,name,.918)
  }
  roundCap(g)
}

function well(g){
  base(g,2.837,2.873,.258)
  for(let k=0;k<4;k++){
    const f=frame(g,0,0,k*turn)
    f.drum('base',-.97,-.97,.258,.193,.146,.164,ivory,B,8)
    f.drum('column',-.97,-.97,.421,.112,.109,2.096,0xce9283,B,10)
    f.block('tie',0,-.97,2.384,2.142,.214,.272,pale,B,2.142)
    f.block('plain',0,-.97,2.651,2.133,.286,.134,teal,B)
    const a=frame(g,0,0,k*turn+turn/2)
    a.block('tie',0,-1.072,2.673,1.273,.23,.168,pale,B)
    balustrade(f,[-.97,-1.007,.258],[.97,-1.007,.258])
  }
  g.drum('slab',0,0,.257,.517,.439,.592,ivory,B,16)
  g.drum('slab',0,0,.848,.487,.472,.121,grey,B,16)
  tip(g,3.546,2.935,1.062,gold,8,false,.911)
}

function sideGardens(shop,add){
  add(685673149,-.032,g=>fourSeasons(g,'萬春亭'))
  add(685673150,-.032,g=>fourSeasons(g,'千秋亭'))
  for(const id of [42424136,42424182])add(id,0,well)
  add(42424173,pi,g=>{
    g.drum('base',0,0,.111,3.289,3.197,.655,grey,B,8)
    g.drum('slab',0,0,.763,3.297,3.299,.13,ivory,B,8)
    for(let j=0;j<8;j++){
      const f=frame(g,0,0,j*pi/4)
      f.drum('column',-.916,-2.217,.893,.116,.104,2.836,0xca947b,B,8)
      f.block('tie',0,-2.217,3.663,1.976,.266,.316,pale,B)
      f.block('door',0,-1.407,.893,1.151,.122,2.895,0xd9a58a,B)
      f.block('lattice',0,-1.482,1.728,.934,.057,1.789,0xa47760,B)
      if(j)seat(f,0,-2.209,.896,1.761)
    }
    tip(g,5.889,4.062,1.957,gold,8)
    rolledRoof(frame(g,0,-2.11,0),3.129,2.455,3.518,1.223)
    steps(g,0,-3.015,2.053,.893)
  })
  add(40795246,-turn-.008,g=>{
    range(frame(g,0,1.734,0),23.614,9.279,5,{glass:true,dark:true,H:4.616})
    range(frame(g,0,-4.299,0),14.32,4.466,3,{open:true,dark:true,H:3.918,cover:'roll',green:false})
    const f=frame(g,0,-11.891,0)
    base(f,9.02,3.679,.761)
    f.block('liuli',0,0,.756,8.867,3.561,.418,jade,B)
    for(let i=-5;i<=5;i++)for(const s of signs)f.block('liuli',i*.849,s*1.726,.769,.134,.151,.593,blue,B)
    for(let i=0;i<7;i++)rock(f,i*1.06-3.21,.29*sin(i),.974,.933,.893,1.12+.631*cos(i*1.29),i*9.3)
    for(let i=0;i<25;i++){
      const x=i*.313-3.694,n=-1.025+.259*cos(i*27),z=1.319+.172*cos(i*5.6)
      f.drum('plain',x,n,1.106,.031,.026,z-1.006,teal,G,5)
      for(let j=0;j<6;j++){
        const t=j*pi/3,u=.341+.182*sin(i+j)
        f.quad('plain',[[x,n,z],[x+.12*sin(t),n-.12*cos(t),z+.063],
          [x+u*cos(t),n+u*sin(t),z+.188],[x-.12*sin(t),n+.12*cos(t),z+.063]],
          j%2?0x527944:0x45623a,G)
      }
      if(i%3)f.drum('plain',x,n,z+.083,.102,.156,.075,i%2?0xf1c9bc:0xdc9989,G,7)
    }
    rock(f,5.336,-1.819,.134,.46,.507,3.2,1.9)
  })
  add(40795247,turn-.008,g=>{
    range(frame(g,0,2.858,0),24.963,5.632,7,{H:4.102,levels:2,glass:true,cover:'none',stair:false})
    crown(frame(g,0,2.858,0),24.972,5.716,8.802,1.955,true)
    for(const s of signs){
      const f=frame(g,s*9.286,-2.644,0)
      range(f,6.378,6.064,3,{H:4.102,levels:2,glass:true,cover:'none',stair:false})
      crown(f,6.447,6.215,8.802,1.955,true)
      hill(g,s*7.838,-8.246,5.832,4.827,3.075,s*8)
    }
    base(frame(g,0,-2.445,0),11.951,5.596,.588)
    steps(g,0,-5.243,3.64,.588)
  })
}

function kunning(g){
  const w=20.535,d=9.212,z=.483
  base(g,w-.647,d-.774,z)
  for(const s of signs){
    g.block('plaster',s*6.131,0,z,6.243,6.463,4.668,0xdea592,W)
    for(const k of signs){
      const f=frame(g,s*6.131,0,k>0?pi:0)
      front(f,5.892,6.768,z,5.393,1,[],{setback:0})
    }
    const a=frame(g,s*2.328,.219,0)
    a.block('door',0,0,z,.137,2.475,4.352,0xe0b094,B)
    a.drum('column',s*.64,-3.331,z,.248,.236,4.808,0xd49378,B,10)
  }
  g.block('plain',0,0,5.209,18.856,7.262,.514,wood,B)
  g.block('tie',0,-3.439,4.953,6.124,.401,.483,pale,B)
  g.block('dougong',0,-3.512,5.431,6.196,.547,.366,pale,B,.76)
  crown(g,w,d,5.966,3.32)
  tablet(g,-3.936,5.077,'坤寧門',1.226)
  for(const s of signs)steps(frame(g,0,0,s<0?0:pi),0,-4.196,4.162,z)
}

function south(shop,add){
  add(639060881,pi-.019,kunning)
  for(const id of [42424144,42424146,42424150,42424164,42424195,43485438]){
    const upright=id!==42424146&&id!==42424164
    add(id,(upright?turn:0)-.013,(g,q)=>{
      const w=upright?q.d:q.w,d=upright?q.w:q.d
      gateway(g,w,d,Number(q.t?.height)||7,Math.min(1.042,w*.205),'glaze')
    })
  }
  add(639109051,turn-.008,g=>wall(g,15.839,2.077,8))
  for(const [a,b,w] of [[[2.247,817.51],[2.726,854.098],3.265],[[-45.162,842.661],[51.326,842.13],2.186],
    [[-51.116,853.55],[-51.037,847.654],2.195],[[56.245,871.04],[56.458,882.155],2.345],
    [[-50.875,870.746],[-49.947,881.621],2.222],[[-25.793,862.026],[-25.663,892.159],2.311],
    [[25.505,842.103],[25.523,872.875],2.044],[[-42.502,862.32],[-18.958,861.976],1.912],
    [[-18.766,892.139],[-18.981,842.44],1.876],[[-25.581,892.094],[23.073,891.967],2.007]])
    courtPath(shop,a,b,w,.133)
}

export function buildImperialGarden(shop,ways){
  const ids=[]
  function add(id,yaw,fn){
    const q=ways.get(id)
    if(!q)return
    fn(frame(shop,q.x,q.n,yaw),q)
    ids.push(id)
  }
  north(shop,ways,add)
  centre(shop,add)
  sideGardens(shop,add)
  south(shop,add)
  return ids
}
