import {frame} from './palaceCining.js'
import {pitchRoof} from './palaceChaofang.js'
import {plane,signs} from './palaceSurface.js'

// 景运门. The northern court rooms and the southern waiting rooms.
// https://www.dpm.org.cn/explore/building/236497.html
// https://zh.wikipedia.org/wiki/景運門
// https://www.dpm.org.cn/explore/building/236530.html (open well roof)
// https://zh.wikipedia.org/wiki/御茶膳房 (《内务府册》, east-facing entry)
// © OpenStreetMap contributors, ODbL. 638808974–976 give a 5 m wall
// and 7 m ridge at 九卿房. The opposite well at 隆宗门 and 638807769 have
// similar plans. Bay counts, split of the duty rooms, individual details,
// and the small modern ranges are estimates. 2025 Beijing-3, both seasons
// 1_0_-1, for the current grey roof east of the archery ground.

const B='building',R='roof',W='wall',turn=Math.PI/2
const stone=0xddd7c9,grey=0x9f9c97,red=0x9a3023,plaster=0xe1b9ab
const dark=0x492720,gilt=0xe5b66a,pale=0xf2dec1

// South-facing duty rooms, or the smaller range turned towards the
// northern courtyard. Keep a continuous open strip behind the posts.
function rooms(g,w,d,n,eave,rise,kitchen=false){
  const {block,drum,band}=g
  const post=d/2-(kitchen?1.423:.762),b=post-(kitchen?1.86:1.141)
  const pitch=(w-.477)/n,base=kitchen?.827:.517,top=eave-(kitchen?1.287:.798)
  block('base',0,0,.048,w,d,base-.184,grey,B,2.47)
  block('path',0,0,base-.136,w,d,.136,stone,B,1.272)
  block('plaster',0,(post-b)/2,base,w-.089,post+b,eave-base-.083,plaster,W)
  block('base',0,(post-b)/2,base,w-.058,post+b+.087,.769,grey,W,2.221)
  block('plain',0,0,top,w-.089,post*2+.23,eave-top-.127,dark,B)
  block('plain',0,post,top-.116,w-.089,.326,.227,red,B)
  block('tie',0,-post,top,w,.353,.398,pale,B,pitch)
  block('dougong',0,-post-.097,top+.398,w,.417,eave-top-.537,0xd4d1b3,B,pitch/3)
  const panel=(m,l,r,z,h,v,c,t=1)=>band(m,[l,-b-v,z],[r,-b-v,z],h,c,B,t)
  for(let i=0;i<=n;i++){
    const a=(i-n/2)*pitch,r=kitchen?.19:.142
    drum('base',a,-post,base,r+.061,r+.044,.178,stone,B,10)
    drum('column',a,-post,base+.178,r,r-.009,top-base-.18,0xd09178,B,12)
    block('cuff',a,-post,top-.058,r*2.546,r*2.458,.161,0xded8b1,B)
    if(i===n)break
    const x=a+pitch/2,l=a+.104,u=a+pitch-.104
    const door=n===5?i===2:kitchen?[1,5,9].includes(i):i%4===2
    const y=door?base+.102:base+.858,sill=base+(kitchen?1.472:.99),head=top-.608
    block('plain',a,-b,base,.189,.19,top-base,red,B)
    panel('plain',l,u,y,top-y,.065,dark)
    if(door){
      const steps=kitchen?4:3
      for(let j=0;j<steps;j++)block('slab',x,-d/2-.17-.34*j,.045,pitch-.414,.34,
        (base-.068)*(1-j/steps),stone,B,1.387)
    }else block('base',x,-b,base,pitch-.178,.191,y-base,grey,B,1.765)
    for(let j=0;j<4;j++){
      const v=l+j*(u-l)/4,V=l+(j+1)*(u-l)/4
      panel('plain',v+.012,V-.012,y,top-y-.051,.085,red)
      panel('lattice',v+.065,V-.065,sill,head-sill,.106,0xe6c6a9)
      panel('lattice',v+.059,V-.059,head+.154,.311,.098,0xd6b499)
      if(door){
        panel('plain',v+.052,V-.052,y+.075,sill-y-.184,.109,0x75241e)
        panel('plain',v+.067,V-.067,sill-.162,.018,.122,gilt)
      }
    }
    block('plain',x,-b-.098,head+.031,pitch-.18,.139,.096,red,B)
    for(const s of signs)block('plain',x+s*pitch*.243,-post-.207,
      top+.315,.193,.486,.133,0x395956,B)
  }
  pitchRoof(g,w,d,eave,eave+rise,!kitchen)
}

// A small four-post 盝顶 with a hole through the collar and the stone
// head. The tower at the eastern garden well is only a typology reference.
function well(g){
  const {block,drum,grid,quad,band}=g
  block('slab',0,0,.074,4.733,4.522,.214,stone,B,1.182)
  drum('plain',0,0,.289,.537,.537,.055,0x314448,B,18)
  const rings=[[.398,.339],[.398,1.035],[.656,1.035],[.656,.911],[.591,.873],[.625,.293]]
  grid('base',rings.map(([r,h])=>Array.from({length:25},(_,i)=>{
    const t=i*Math.PI/12
    return [[r*Math.cos(t),r*Math.sin(t),h],i/12,h]
  })),stone,B)
  for(let i=0;i<4;i++){
    const pt=plane(0,0,i),a=i%2?1.554:1.731,b=i%2?1.731:1.554
    const [x,y]=pt(-a,b,0)
    drum('base',x,y,.288,.248,.234,.208,stone,B,12)
    drum('column',x,y,.496,.161,.148,2.284,0xd2977d,B,12)
    drum('cuff',x,y,2.781,.168,.18,.291,pale,B,12)
    const beam=(m,z,h,off,c,t=1)=>band(m,pt(-a,b+off,z),pt(a,b+off,z),h,c,B,t)
    beam('tie',2.677,.358,.103,pale)
    beam('dougong',3.035,.295,.118,0xc0bca6,4)
    if(i!==2){
      beam('panel',.302,.509,0,stone,2)
      beam('plain',.814,.077,0,0xf7ead8)
      for(const s of [-.5,0,.5]){
        const [u,v]=pt(s*a,b,0)
        block('base',u,v,.289,.155,.155,.699,stone,B)
        drum('post',u,v,.988,.099,.078,.188,stone,B,8)
      }
    }
    const p=(u,t,z=0)=>pt(u*((a+.882)*(1-t)+.41*t),(b+.882)*(1-t)+.41*t,
      3.359+1.288*t*(.687+.313*t)+.135*(1-t)**3*u**6+z)
    for(const z of [0,-.119])grid(z?'rafter':'glaze',Array.from({length:8},(_,j)=>
      Array.from({length:19},(_,k)=>[p(k/9-1,j/7,z),k/8,j/6])),z?0x886751:pale,R)
    for(let j=0;j<18;j++){
      const u=j/9-1,v=(j+1)/9-1
      quad('rafterEnd',[p(u,0,-.159),p(v,0,-.159),p(v,0),p(u,0)],pale,R)
    }
    grid('ridge',Array.from({length:8},(_,j)=>[-1,0,1].map(s=>{
      const [x,n,h]=p(1,j/7,s===0?.16:.02),[u,v]=pt(s*.086,-s*.086,0)
      return [[x+u,n+v,h],s,j/6]
    })),pale,R)
    const [u,v]=pt(0,.412,0)
    block('ridge',u,v,4.49,i%2?.189:1.024,i%2?1.024:.189,.366,pale,R)
  }
}

function wall(g){
  g.block('base',0,0,.049,12.442,1.994,.777,grey,W,2.391)
  g.block('plaster',0,0,.826,12.417,1.892,5.072,plaster,W)
  pitchRoof(g,12.438,2.392,6,7,true)
}

// Low auxiliary buildings alongside the open ground. Do not extend
// their rectangular roofs across the inner corners of the mapped lots.
function service({block,band},w,d,h,colour=0x959595,k=-1){
  const n=Math.max(1,Math.round(w/3.69)),b=d/2-.208
  block('base',0,0,.06,w-.246,2*b,h-.372,0xaaa59f,W,2.095)
  block('base',0,0,.06,w-.159,2*b+.079,.491,grey,W,2.286)
  block('slab',0,0,h-.314,w,d,.237,0xc6c0b6,R,2.422)
  block('slab',0,0,h-.077,w-.153,d-.153,.077,colour,R,1.268)
  for(let i=0;i<n;i++){
    const x=w*((i+.5)/n-.5),r=w*.321/n,door=i===Math.floor(n/2)
    const top=Math.min(3.041,h-.58),y=door?.161:1.017
    const panel=(l,u,z,t,v,c)=>band('plain',[l,k*(b+v),z],[u,k*(b+v),z],t,c,B)
    panel(x-r,x+r,y,top-y,.061,door?dark:0x504e4a)
    panel(x-r+.081,x+r-.081,y+.083,top-y-.179,.084,door?0x813e2d:0x475154)
    panel(x-.028,x+.028,y,top-y,.093,door?dark:0x8f908c)
    if(!door)panel(x-r,x+r,top-.437,.054,.107,0x8e9190)
    else block('slab',x,k*(b+.185),.061,2*r+.14,.38,.126,stone,B)
  }
}

function kitchenYard(g,north){
  if(north){
    service(frame(g,.054,-2.991,0),12.561,4.135,4.39)
    service(frame(g,1.781,2.145,0),9.054,6.135,4.226,0xc4b7a3)
  }else{
    service(frame(g,-3.122,.376,0),7.845,6.352,4.312,0xa79ca1)
    service(frame(g,3.561,-3.492,0),7.005,6.998,4.452)
    service(frame(g,5.514,3.513,0),2.973,7.005,4.086,0xc5beba)
  }
}

// Way 685500189 has a hexagonal footprint. The summer image shows a
// central dark spot and a short roof ridge in each direction. Use a
// lantern opening as at a well. The building's function is unconfirmed.
function hexagon({drum,grid,quad,band}){
  const p=(i,r,z)=>[r*Math.cos(i*Math.PI/3),r*Math.sin(i*Math.PI/3),z]
  drum('base',0,0,.054,3.977,3.964,.323,stone,B,6)
  drum('plain',0,0,.378,.761,.761,.192,0x48505b,B,18)
  for(let i=0;i<6;i++){
    const [x,y]=p(i,2.877,0)
    drum('base',x,y,.377,.284,.269,.178,stone,B,12)
    drum('column',x,y,.555,.184,.163,2.754,0xc58a73,B,12)
    drum('cuff',x,y,3.309,.209,.256,.294,pale,B,12)
    band('tie',p(i,2.903,3.203),p(i+1,2.903,3.203),.341,pale,B)
    band('dougong',p(i,2.943,3.544),p(i+1,2.943,3.544),.439,0xe6cfa7,B,3)
    const point=(u,t,z=0)=>{
      const r=3.973-3.492*t,h=4.047+1.862*t*(.744+t*.256)+z
      const a=p(i,r,h),b=p(i+1,r,h)
      return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,h+.19*(2*u-1)**6*(1-t)**3]
    }
    for(const z of [0,-.152])grid(z?'rafter':'glaze',Array.from({length:7},(_,j)=>
      Array.from({length:13},(_,k)=>[point(k/12,j/6,z),k/7,j/4])),z?0x936c54:pale,R)
    for(let k=0;k<12;k++)quad('rafterEnd',[point(k/12,0,-.162),point((k+1)/12,0,-.162),
      point((k+1)/12,0),point(k/12,0)],pale,R)
    grid('ridge',Array.from({length:7},(_,j)=>[-1,0,1].map(k=>{
      const q=point(0,j/6,k===0?.211:.043),[u,v]=p(i+1.5,k*.139,0)
      return [[q[0]+u,q[1]+v,q[2]],k,j/6]
    })),pale,R)
    band('ridge',p(i,.481,5.723),p(i+1,.481,5.723),.412,pale,R)
    grid('base',[[.491,.569],[.491,1.223],[.771,1.223],[.771,.387]].map(([r,h])=>
      [0,1].map(k=>[p(i+k,r,h),k,h])),stone,B)
  }
}

function section(shop,p,q,h){
  const x=q[0]-p[0],y=q[1]-p[1],w=Math.hypot(x,y)
  const g=frame(shop,p[0]+x/2,p[1]+y/2,Math.atan2(y,x))
  g.block('base',0,0,.04,w+.06,1.184,.776,grey,W,2.321)
  g.block('plaster',0,0,.816,w+.021,1.079,h-1.627,plaster,W)
  pitchRoof(g,w+.112,1.583,h-.68,h,true)
}

// https://zh.wikipedia.org/wiki/寧壽宮 (皇极门前西侧锡庆门).
// 523763695 and court 42310572 pass through the notch in 43525078.
// The offset short way 1593966613 is attributed to layer -1.
function xiqing(g){
  const {block,quad}=g
  block('path',0,0,.069,3.708,5.483,.087,stone,'road',1.292)
  block('plaster',0,0,3.663,3.691,1.141,1.761,plaster,W)
  quad('plain',[[-1.425,-.575,3.66],[1.425,-.575,3.66],[1.425,.575,3.66],[-1.425,.575,3.66]],dark,B)
  for(const k of signs){
    block('base',k*1.593,0,.156,.548,1.394,.633,stone,W)
    block('plaster',k*1.59,0,.789,.543,1.122,2.874,plaster,W)
    block('column',k*1.342,0,.156,.162,1.219,3.57,0xc78a71,B)
    block('plain',k*1.163,.491,.168,.139,1.118,3.397,red,B)
    block('tie',0,k*.648,3.687,3.538,.266,.308,pale,B)
    for(let i=0;i<7;i++)for(let j=0;j<7;j++){
      const p=(a,b)=>[k*1.086,.059+i*.146+a*.038,.451+j*.467+b*.038]
      quad('plain',[p(-1,0),p(0,1),p(1,0),p(0,-1)],gilt,B)
    }
  }
  pitchRoof(g,4.335,2.498,4.132,4.881,true)
  pitchRoof(g,3.728,1.654,5.58,6.26,true)
}

export function buildJiuqing(shop,ways){
  const ids=[]
  const add=(id,a,build)=>{
    const q=ways.get(id)
    if(!q)return
    build(frame(shop,q.x,q.n,a))
    ids.push(id)
  }
  add(40605846,-.0143,g=>rooms(g,39.063,8.098,12,5,2))
  add(638807738,turn-.017,wall)
  add(687866541,-.023,g=>{
    service(frame(g,.08,2.831,0),20.116,4.202,4.375)
    service(frame(g,-7.884,-2.126,0),4.196,5.689,4.218)
  })
  add(40605842,-.034,g=>{
    service(frame(g,0,2.858,0),12.691,3.57,4)
    service(frame(g,3.174,-1.761,0),6.339,5.719,3.913)
  })
  add(40605845,Math.PI-.0295,g=>rooms(g,16.104,6.482,5,3.552,1.796))
  add(638807769,-.041,well)
  add(523763697,turn-.013,g=>service(g,20.294,4.247,3.427))
  add(478109300,turn-.013,g=>{
    service(frame(g,-10.939,-.042,0),18.434,12.843,4.434)
    service(frame(g,9.216,-1.841,0),21.868,9.022,4.248)
  })
  add(642560665,turn-.025,g=>service(g,35.181,13.423,4.496,0xa4a19b))
  // The historic complex included several orientations and materials.
  // Only the E-facing 62 m range is contained in the present footprint.
  add(40544887,turn-.0128,g=>rooms(g,62.111,16.032,12,6.531,4.218,true))
  add(654664221,-.043,g=>service(g,6.301,5.832,4.373))
  add(654664220,-.027,g=>service(g,10.473,4.639,4.311,0xb4a697))
  add(654664222,turn-.015,g=>service(g,6.784,5.909,4.416,0x9a9085,1))
  add(654664223,-.011,g=>service(g,4.651,4.778,4.123,0xbeb2ab))
  add(654664224,turn-.057,g=>service(g,8.781,5.956,4.462,0xb78b80,1))
  add(654664226,-.029,g=>kitchenYard(g,true))
  add(654664225,-.031,g=>kitchenYard(g,false))
  add(40544224,turn+.017,g=>service(g,32.183,11.976,5.664,0xc0bcc0,1))
  add(40544888,turn-.0128,g=>rooms(g,37.794,12.712,9,5.768,3.748,true))
  add(40544892,-.015,g=>service(g,12.061,9.933,4.672))
  add(40544889,turn-.026,g=>service(g,28.69,11.873,5.182,0xb3aaa3,1))
  add(40544890,turn-.018,g=>service(g,23.858,10.99,5.226,0x959592,1))
  add(40548197,-.013,g=>service(g,7.393,8.538,4.584,0xaba29d))
  add(40544225,-.0097,g=>service(g,15.837,8.329,4.599,0xaaa599))
  add(654664352,-.007,g=>service(g,20.758,7.278,5.062,0xa1998d))
  add(654664353,turn-.009,g=>service(g,14.513,5.12,4.163,0x928f8a,1))
  add(409771411,turn-.017,g=>service(g,4.245,5.751,3.774,0xb2a694,1))
  add(685500189,-.018,hexagon)
  add(43519299,turn-.003,xiqing)
  // The modern building list omits these barrier-only wall segments.
  // Stop at the exits to the east court and the neighbouring compounds.
  if(ways.has(43519299)){
    section(shop,[235.01,498.19],[235.35,523.36],6.26)
    section(shop,[235.38,527],[235.97,542.72],6.26)
  }
  if(ways.has(40544888)){
    section(shop,[196.51,356.13],[197.64,481.89],5.946)
    section(shop,[197.64,481.89],[234.9,481.64],5.946)
    section(shop,[234.9,481.64],[235.01,498.19],5.946)
    section(shop,[217.43,440.51],[218.08,424.74],5.184)
  }
  return ids
}
