import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {signs} from './palaceSurface.js'

// 故宫博物院, 螽斯门 and rear guard room (dc/13146, 13144, 13145)
// https://www.dpm.org.cn/explore/building/236551.html
// 寿安宫, three separate glazed gates and the inner wooden screen (dc/4662, 4674)
// https://www.dpm.org.cn/explore/building/236505.html
// 春华门 (舂华门 in the map), 太极殿, 永寿宫 and 养心殿围房
// https://www.dpm.org.cn/explore/building/236446.html
// https://www.dpm.org.cn/explore/building/236475.html
// https://www.dpm.org.cn/explore/building/236450.html
// https://www.dpm.org.cn/explore/building/236442.html
// 乾清门 western screen and 内右门. Photos s5fb36b5c38de7 and s5fb36b5c3db52.
// https://www.dpm.org.cn/explore/building/236473.html
// © OpenStreetMap contributors, ODbL, e.g. https://www.openstreetmap.org/way/42450626
// https://www.openstreetmap.org/way/42311516 and https://www.openstreetmap.org/way/638807616
// Compare the June/December 2025 Beijing-3 views on 1_-1_-1. Retain the
// ground plans despite northward image displacement at eaves. Gate heights,
// low cross walls, door states, glaze, badges and service bays are estimates.

const B='building',W='wall',R='roof',pi=Math.PI
const white=0xeee6d4,stone=0xc0b8aa,red=0x94291f,wood=0x58221b
const gold=0xe3ae4e,teal=0x205346,jade=0x20653f,clay=0xb47229

export {survey,rooms,panel,crown,wall,flower,gateway}

// The measured runs deviate slightly both from the palace axes and from
// each other. Project onto the long edge closest to the specified bearing.
function survey(shop,q,bearing){
  const c=Math.cos(bearing),s=Math.sin(bearing)
  let long=0,angle=bearing
  for(let i=1;i<q.p.length;i++){
    const a=q.p[i][0]-q.p[i-1][0],b=q.p[i][1]-q.p[i-1][1]
    const u=c*a+s*b,v=c*b-s*a
    if(Math.abs(u)>long&&Math.abs(v)<Math.abs(u)*.08){
      angle=bearing+Math.atan(v/u)
      long=Math.abs(u)
    }
  }
  const C=Math.cos(angle),S=Math.sin(angle)
  const local=([x,n])=>[(x-q.x)*C+(n-q.n)*S,(n-q.n)*C-(x-q.x)*S]
  const p=q.p.map(local),u=p.map(v=>v[0]),v=p.map(v=>v[1])
  const w=Math.max(...u)-Math.min(...u),d=Math.max(...v)-Math.min(...v)
  const a=Math.max(...u)-w/2,b=Math.max(...v)-d/2
  return [frame(shop,q.x+C*a-S*b,q.n+S*a+C*b,angle),w,d,
    point=>local(point)[0]-a]
}

function strip(shop,[x,n],[X,N],draw){
  const length=Math.hypot(X-x,N-n)
  if(length>.04)draw(frame(shop,(X+x)/2,(N+n)/2,Math.atan2(N-n,X-x)),length)
}

// A glazed saddle over the wall, with continuous bedding and a narrow
// roll at the crown. The rooms use the same two slopes with hard gables.
function saddle(g,w,d,e,rise,room=false,grey=false){
  const {block,grid,quad,band}=g
  const runs=Math.max(2,Math.round(w/.31)),rows=room?7:3
  const tint=grey?0x787873:0xf8e1bf
  const rim=grey?0x56554f:clay
  for(const k of signs){
    const at=(x,t,h=0)=>[x,k*d/2*(1-t),e+rise*t*(.59+.41*t)+h]
    const surface=[]
    for(let j=0;j<=rows;j++){
      const t=j/rows
      const count=grey?2*runs:1
      surface.push(Array.from({length:count+1},(_,i)=>[
        at(w*(i/count-.5),t,grey&&i%2?.042:0),runs*i/count/8,t*d/3.2
      ]))
      if(!j)continue
      for(const s of signs){
        const x=s*w/2,y=(j-1)/rows
        const foot=t=>[x,k*d/2*(1-t),e-.16]
        quad('plain',[foot(y),foot(t),at(x,t),at(x,y)],grey?0x68645b:0x9e582c,R)
        if(room){
          band('plain',at(x,y,-.09),at(x,t,-.09),.18,rim,R)
          quad('plain',[at(x,y,.09),at(x,t,.09),at(x-.17*s,t,.09),at(x-.17*s,y,.09)],grey?0x878781:gold,R)
        }
      }
    }
    grid(grey?'plain':'glaze',surface,tint,R)
    const l=-w/2,r=w/2
    band(room?'rafterEnd':'plain',at(l,0,-.158),at(r,0,-.158),.16,room?0xe0c3a2:rim,R,runs)
    quad(room?'rafter':'plain',[at(l,0,-.16),at(r,0,-.16),at(r,.45,-.16-rise*.35),
      at(l,.45,-.16-rise*.35)],room?0xc99677:0x634020,R,runs)
  }
  const h=room?.269:.123,depth=room?.33:.207
  block(grey?'plain':'ridge',0,0,e+rise-.052,w,depth,h+.052,tint,R,2.5)
  block('plain',0,0,e+rise+h,w,depth+.04,.057,grey?0x5c5b56:gold,R)
}

function masonry({block},l,r,d,top,z=.082){
  if(r-l<.01)return
  const foot=Math.min(.817,.151*top),x=(l+r)/2
  if(z<foot)block('base',x,0,z,r-l,d+.071,foot-z,stone,W,1.84)
  if(z<foot)block('slab',x,0,foot-.007,r-l,d+.095,.076,white,W,1.09)
  const lower=Math.max(z,foot+.062)
  block('plaster',x,0,lower,r-l,d,top-lower,0xe8afa3,W)
}

function wall(g,w,d,h,opening=null){
  const rise=Math.min(.828,.298*d+.137),e=h-rise-.18
  if(opening){
    const [x,r,z]=opening
    masonry(g,-w/2,x-r,d,e-.14)
    masonry(g,x+r,w/2,d,e-.14)
    masonry(g,x-r,x+r,d,e-.14,z)
    threshold(frame(g,x,0,0),r,d,z,.255,true)
  }else masonry(g,-w/2,w/2,d,e-.14)
  g.block('plain',0,0,e-.331,w,d+.077,.112,teal,W)
  g.block('plain',0,0,e-.219,w,d+.162,.109,clay,W)
  saddle(g,w,d+.283,e,rise)
}

// Scale the existing 歇山 roof as a whole to keep the glazed verge,
// gable recess, eave and small ridge beasts in proportion to each other.
function crown(g,w,d,e,rise,hip=false){
  const k=Math.min(.67,.115*d+.18)
  const pt=([x,n,z])=>[k*x,k*n,e+k*z]
  const kit={
    profiles:g.profiles,
    block:(m,x,n,z,a,b,h,...rest)=>g.block(m,...pt([x,n,z]),k*a,k*b,k*h,...rest),
    face:(m,p,...rest)=>g.face(m,p.map(pt),...rest),
    quad:(m,p,...rest)=>g.quad(m,p.map(pt),...rest),
    grid:(m,rows,...rest)=>g.grid(m,rows.map(row=>row.map(([p,u,v])=>[pt(p),u*k,v*k])),...rest),
    figure:(m,profile,point,...rest)=>g.figure(m,profile,(...args)=>pt(point(...args)),...rest)
  }
  palaceRoof(kit,0,0,w/k,d/k,0,rise/k,(w-(hip?.88:.61)*d)/k,0,0,false,!hip)
  if(hip)return
  // Drip pans and circular end tiles on the two long eaves.
  const count=Math.round(w/.285),pitch=w/count
  for(const k of signs)for(let j=0;j<count;j++){
    const x=(j+.5)*pitch-w/2,n=k*(d/2+.031),z=e+.042*d*(2*x/w)**8
    const disc=i=>[x+.081*Math.cos(i*pi/3),n,z+.081*Math.sin(i*pi/3)]
    const uv=i=>[.5+.49*Math.cos(i*pi/3),.5+.49*Math.sin(i*pi/3)]
    for(let i=0;i<6;i++)g.face('endTile',[[x,n,z],disc(i),disc(i+1)],0xffebc5,R,[[.5,.5],uv(i),uv(i+1)])
    if(j<count-1)g.face('plain',[[x+.052,n,z-.046],[x+pitch-.052,n,z-.046],
      [x+pitch*.5,n,z-.142]],clay,R)
  }
}

// Splayed flower medallions and ceramic spandrels. Wreath lobes and
// centres stand in front of the red field on the exposed side.
function flower({grid,face},x,n,z,w,h){
  const point=(i,r,y)=>[x+w*r*Math.cos(i*pi/16),n-y,z+h*r*Math.sin(i*pi/16)]
  grid('plain',[[1,.011],[1,.044],[.93,.061],[.88,.039]].map(([r,y],j)=>
    Array.from({length:33},(_,i)=>[point(i,r*(i%2?.964:1),y),i/32,j/3])),gold,W)
  for(let i=0;i<32;i++){
    face('plain',[point(0,0,.05),point(i,.933,.049),point(i+1,.933,.049)],teal,W)
  }
  for(let j=0;j<7;j++){
    const [a,b,c]=point(j*32/6,j===6?0:.57,.065)
    const p=i=>[a+w*(i%2?.125:.223)*Math.cos(i*pi/6),b,c+w*(i%2?.125:.223)*Math.sin(i*pi/6)]
    for(let i=0;i<12;i++)face('plain',[[a,b-.038,c],p(i),p(i+1)],gold,W)
  }
}

function panel(g,x,n,z,w,h,wide=false){
  const {block,face}=g
  for(const k of signs){
    block('plain',x+k*(w/2-.066),n,z,.131,.116,h,gold,W)
    block('plain',x,n,z+(h-.104)*(1+k)/2,w,.122,.104,clay,W)
    for(const s of signs){
      const a=x+k*(w/2-.11),b=z+(h/2-.091)*s+h/2
      const side=wide?.956:Math.min(.53,w*.34)
      face('plain',[[a,n-.07,b],[a-k*side,n-.07,b],[a,n-.07,b-s*side]],teal,W)
      flower(g,a-k*side*.27,n-.074,b-s*side*.27,side*.13,side*.13)
    }
  }
  const r=Math.min(w*.326,h*.256)
  flower(g,x,n-.023,z+h/2,wide?r*1.44:r,wide?r:r*1.24)
}

// Positive n is into the court. Open leaves lie alongside the reveals,
// leaving a real passage. The cut threshold retains its two stone ends.
function threshold(g,r,d,top,z,open){
  const {block,quad}=g
  const h=top-z
  block('slab',0,0,.116,2*r,d+.532,z-.116,white,B,1.14)
  block('plain',0,0,top-.116,2*r+.158,d+.096,.152,wood,B)
  quad('plain',[[-r,-d/2,top-.12],[r,-d/2,top-.12],[r,d/2,top-.12],[-r,d/2,top-.12]],wood,B)
  for(const k of signs){
    block('plain',k*(r-.048),0,z,.125,d+.107,h-.069,red,B)
    block('slab',k*(r-.1),0,z,.195,.551,.168,stone,B)
    const leaf=frame(g,k*(open?r-.183:(r-.09)/2),open?r*.47:0,open?-k*pi/2:0)
    const w=r-.102
    leaf.block('door',0,0,z+.043,w,.119,h-.166,0xf9c3a5,B)
    for(const t of [.13,.47,.79,.956])
      leaf.block('plain',0,.072,z+.04+(h-.2)*t,w,.083,.069,wood,B)
    leaf.block('bronze',-k*(w/2-.115),-.076,z+1.226,.099,.084,.136,0xffdf93,B)
  }
  if(!open)block('plain',0,0,z,2*r,.219,.111,wood,B)
  for(const i of [-3,-1,1,3]){
    const u=i*r*.23,n=-d/2-.116
    block('column',u,n,top-.041,.149,.264,.157,0xeeaf93,B)
    block('plain',u,n-.14,top-.035,.136,.021,.14,gold,B)
  }
}

// The two photographed blue tablets. Small relief strokes, including
// the vertical right column, are a visual approximation at street scale.
function tablet({block,quad},n,z,h,shou){
  const w=h*(shou?.55:.76)
  block('plain',0,n,z-.56*h,w+.1,.116,1.12*h,wood,B)
  block('plain',0,n-.069,z-.5*h,w+.028,.052,h,gold,B)
  block('plain',0,n-.101,z-.483*h,w,.019,h*.967,0x183973,B)
  for(const k of signs){
    block('plain',k*(w/2+.034),n-.064,z-.56*h,.046,.09,1.12*h,red,B)
    for(const s of signs)block('plain',k*(w/2+.062),n-.066,z+h*s*.504-.036,.168,.116,.082,red,B)
  }
  const strokes=(a,b,lines)=>{
    for(const line of lines)for(let i=2;i<line.length;i+=2){
      const l=line[i-2],v=line[i-1],r=line[i],u=line[i+1],t=Math.atan2(u-v,r-l)
      const p=(x,y)=>[(a+x*.035)*w,n-.119,z+(b-y*.026)*h]
      const edge=(x,y,s)=>p(x+s*.46*Math.sin(t),y-s*.46*Math.cos(t))
      quad('plain',[edge(l,v,1),edge(l,v,-1),edge(r,u,-1),edge(r,u,1)],0xffcd72,B)
    }
  }
  const insect=x=>[[x,6,x+4,6,x+4,8,x,8,x,6],[x+2,5,x+2,10],[x,10,x+4,10]]
  const name=shou?[
    [[1,1,9,1],[5,0,5,2],[2,3,8,3,7,4],[0,5,10,5],[1,7,4,7,4,10,1,10,1,7],[5,7,10,7],[8,6,8,10,7,10],[5,8,6,9]],
    [[4,0,6,1],[0,4,0,2,10,2,10,4],[0,5,10,5],[4,3,2,7,9,10],[8,5,6,8,1,10]]
  ]:[
    [[3,0,1,3],[3,1,8,1,3,4,0,5],[3,2,10,5],...insect(0),...insect(6)],
    [[0,2,6,2],[0,7,6,7],[1,0,1,7],[5,0,5,7],[1,4,5,4],[1,5.5,5,5.5],[2,8,0,10],[4,8,5,10],[10,0,7,1,7,7,6,10],[7,4,11,4],[9,4,9,10]]
  ]
  name.push([[1,10,1,0,4,0,4,5,1,5],[1,2,4,2],[9,10,9,0,6,0,6,5,9,5],[6,2,9,2],[9,10,8,10]])
  name.forEach((v,i)=>strokes(-.425,.432-i*.305,v))
  const right=[[[3,0,3,8,2,10,0,10],[3,2,1,1],[3,5,1,4],[3,7,1,6]],
    [[3,0,1,1,3,2,3,8,1,9,0,8,1,7],[3,4,1,3],[3,6,1,5]],
    [[2,0,3,2,2,5,0,5,1,3,3,3,2,7,6,9,8,8]]]
  right.forEach((v,i)=>strokes(.138,.431-i*.305,v))
}

function gateway(g,w,d,h,r,style,open=true){
  const {block}=g,shou=style==='shou',plain=style==='lane'||style==='zhongsi'
  const depth=d*(plain?.641:.58)
  const e=h-.227*d-.49,head=e-(plain?.716:1.074)
  const z=shou?.562:plain?.317:.413
  const plinth=shou?1.276:plain?.943:1.017
  const wing=w/2-r
  for(const k of signs){
    const x=k*(r+wing/2)
    block('base',x,0,.082,wing,depth+.04,plinth-.186,stone,W,1.31)
    block('slab',x,0,plinth-.104,wing+.055,depth+.112,.104,white,W,1.06)
    block('plaster',x,0,plinth,wing,depth,head-plinth+.007,0xe3ada2,W)
    if(!plain){
      block('panel',x,0,plinth-.432,wing+.085,depth+.136,.204,white,W)
      block('plain',x,0,plinth-.227,wing+.048,depth+.106,.081,0xb7a586,W)
      panel(g,x,-depth/2-.009,plinth,wing-.124,head-plinth)
    }
    const steps=shou?3:plain?1:2
    for(let j=0;j<steps;j++){
      const n=k*(depth/2+.23+(j+.5)*.325)
      block('base',0,n,.109,r*2.13,.33,(z-.109)*(steps-j)/steps,white,B,1.14)
    }
  }
  threshold(g,r,depth,head,z,open)
  block('plain',0,0,head,w,depth+.034,e-head-.09,teal,B)
  for(const k of signs){
    const n=k*(depth/2+.041)
    block(plain?'plain':'tie',0,n,head,w-.271,.173,plain?.349:.42,plain?jade:0xfce6b2,B,2.706)
    block('plain',0,n,head+(plain?.348:.413),w-.229,.195,.061,gold,B)
    if(!plain)block('dougong',0,n+k*.07,head+.474,w-.176,.339,e-head-.578,0xe2d1a9,B,.713)
  }
  block('plain',0,0,e-.232,w-.157,depth+.487,.103,teal,B)
  if(style==='zhongsi'||shou)tablet(g,-depth/2-.194,e-(shou?.494:.374),shou?1.048:.643,shou)
  crown(g,w,d,e,.227*d)
}

// Wall gates have one uninterrupted ridge in line with the adjacent
// wall. The tunnel centre follows the mapped pedestrian route.
function wallGate(g,w,d,h,x,r){
  const head=Math.min(4.47,h*.623)
  wall(g,w,d,h,[x,r,head])
  const a=frame(g,x,0,0)
  for(const k of signs){
    a.block('slab',0,k*(d/2+.11),head+.002,2*r+.773,.236,.392,0xe6bb79,W)
    a.block('plain',0,k*(d/2+.111),head+.386,2*r+.9,.252,.084,clay,W)
    for(const s of signs)
      a.block('plain',s*(r+.069),k*(d/2+.021),.836,.147,.064,head-.836,0xaf4830,W)
  }
}

// Four upright wooden leaves with a raised openwork transom. The outer
// pair stays fixed against the jambs. See the reverse view in dc/4674.
function screen(g){
  const {block,drum}=g,w=5.18
  block('slab',0,0,.102,w,.952,.176,stone,B,1.102)
  for(const k of signs){
    drum('base',k*2.21,0,.272,.394,.327,.438,white,B)
    block('plain',k*2.21,0,.702,.261,.276,2.832,wood,B)
    block('plain',k*1.796,0,.282,.61,.151,2.752,red,B)
    for(const h of [.472,1.122,2.748])
      block('plain',k*1.796,0,h,.609,.189,.052,clay,B)
  }
  threshold(g,1.48,.246,3.032,.279,false)
  block('lattice',0,0,3.03,4.432,.206,.421,0x88644d,B,.692)
  block('tie',0,0,3.451,4.862,.474,.29,0xe7cfa8,B,2.27)
  crown(g,w,1.823,3.816,.366)
}

function guardRoom(g,w,d){
  const {block,band}=g,n=-d/2+.137
  block('base',0,0,.083,w,d-.188,.741,stone,W,1.13)
  block('plaster',0,0,.824,w,d-.291,1.814,0xd39685,W)
  block('door',-w/2+.612,n,.181,.783,.166,2.311,0xe8bda9,B)
  block('lattice',-w/2+.612,n-.087,1.18,.63,.046,1.155,0xf5d0ba,B)
  const lo=-w/2+1.119,hi=w/2-.142,front=n-.084
  band('plain',[lo,front,.892],[hi,front,.892],1.461,wood,B)
  for(let i=0;i<=18;i++){
    const x=lo+(hi-lo)*i/18
    block('plain',x,front-.05,.892,i===9?.12:.045,.11,1.486,red,B)
  }
  for(let i=0;i<=6;i++)block('plain',(lo+hi)/2,front-.049,.889+i*.241,
    hi-lo,.116,i%3?.036:.081,red,B)
  block('plain',0,0,2.491,w+.024,d-.172,.212,teal,B)
  saddle(g,w,d,2.803,.411,true)
}

// Each side has its own bearing and eave width. The narrow, low ranges
// behind the side halls at Yangxin are split into small service bays.
function rooms(g,w,d,count,e,rise,grey=false,hip=false){
  const {block,band,drum}=g
  const floor=hip?.276:grey?.398:.515,beam=e-.788
  const depth=d/2-(hip?.504:grey?.491:.742)
  const front=-depth+(hip?.096:grey?.176:.502)
  const pitch=(w-.5)/count
  block('base',0,0,.094,w-.106,d-.528,floor-.205,stone,B,1.47)
  block('slab',0,0,floor-.111,w-.054,d-.419,.111,white,B,1.073)
  block('plaster',0,(depth+front)/2,floor,w-.397,depth-front,e-floor-.131,0xd79680,W)
  block('plain',0,0,beam,w-.301,2*depth,e-beam-.094,wood,B)
  for(const k of signs){
    block('base',k*(w/2-.162),0,floor,.268,2*depth+.14,.571,stone,W,1.39)
    block('plaster',k*(w/2-.156),0,floor+.571,.251,2*depth+.113,e-floor-.682,0xe0ab95,W)
    block('tie',0,k*depth,beam,w-.269,.203,e-beam-.246,0xe6cdb2,B,pitch)
  }
  for(let i=0;i<=count;i++){
    const x=pitch*(i-count/2)
    drum('base',x,-depth,floor,.174,.147,.136,white,B,8)
    drum('column',x,-depth,floor+.136,.121,.118,beam-floor-.12,0xd1927f,B,9)
    if(i===count)continue
    const a=x+.088,b=x+pitch-.088,u=(a+b)/2
    const door=i===Math.floor(count/2)||(count>5&&(i===1||i===count-2))
    const sill=door?floor+.017:floor+.713,base=door?sill+.693:sill+.038
    if(!door)block('base',u,front,floor,b-a,.165,sill-floor,stone,B,1.359)
    band('door',[a,front-.027,sill],[b,front-.027,sill],beam-sill,0xe5b89f,B,4)
    const num=door?2:4
    for(let j=0;j<num;j++){
      const l=a+(b-a)*j/num,r=a+(b-a)*(j+1)/num
      band('lattice',[l+.048,front-.064,base],[r-.048,front-.064,base],beam-base-.103,0xdec6ae,B)
      block('plain',l,front-.065,sill,.065,.061,beam-sill,red,B)
    }
    block('plain',u,front-.073,base-.033,b-a,.115,.083,wood,B)
    if(door){
      const n=grey||hip?1:2
      for(let j=0;j<n;j++)block('base',u,-d/2+.051-j*.34,.091,pitch*.75,.341,
        (floor-.094)*(n-j)/n,white,B,1.176)
    }
  }
  if(hip)crown(g,w,d,e,rise,true)
  else saddle(g,w,d,e,rise,true,grey)
}

// Keep the long red return separate from the ornate, diagonally set
// 9.7 m by 8 m screen. The notch behind it clears the 南书房 eaves.
function westScreen(shop,q){
  const [a,b]=q.p
  strip(shop,[(a[0]+b[0])/2,(a[1]+b[1])/2],[-24.32,593.99],(g,w)=>{
    wall(g,w,1.914,7.184)
    g.block('slab',0,-.983,.191,w,.184,.72,stone,W,1.043)
  })
  const g=frame(shop,-21.445,597.403,Math.atan2(6.65,4.97)),w=9.7
  const {block}=g
  block('base',0,0,.093,w,2.09,.513,stone,W,1.82)
  for(const [z,width,h,mat,tint] of [[.606,2.17,.19,'slab',gold],[.796,1.99,.489,'panel',clay],
    [1.285,2.141,.196,'ridge',0xffdeab],[1.481,2.189,.131,'plain',gold]])
    block(mat,0,0,z,w-.082,width,h,tint,W,1.104)
  block('plaster',0,0,1.612,w-.294,1.747,4.146,0xe9b7ab,W)
  panel(g,0,-.889,1.603,w-.254,4.16,true)
  block('tie',0,0,5.758,w-.218,1.93,.437,0xe1c694,W,2.97)
  block('dougong',0,0,6.195,w-.163,2.104,.438,0xe2caac,W,.717)
  crown(g,w+.273,2.987,6.71,.638)
}

function shouLane(shop,ways,draw){
  for(const id of [42311514,42311515])
    draw(id,0,(g,w,d)=>gateway(g,w,d,5.786,1.214,'glaze',false))
  draw(42311516,0,(g,w,d,along)=>{
    gateway(g,w,d,6.377,1.397,'shou')
    screen(frame(g,along([-274.07,695.13]),5.638,0))
  })
  for(const id of [42311517,42311518])
    draw(id,pi,(g,w,d)=>rooms(g,w,d,3,3.403,.902,true))
  for(const [id,bearing] of [[42509070,-pi/2],[42509085,pi/2]])
    draw(id,bearing,(g,w,d)=>gateway(g,w,d,4.281,.888,'lane'))
  // Connect the independent gate piers at the breaks in the barrier
  // lines. 42509057 continues into the wall already built by WestCourts.
  const segment=(a,b,d,h)=>strip(shop,a,b,(g,w)=>wall(g,w,d,h))
  for(const id of [42311513,42311519,42311520,42311521,42311523,42311524,
    41657476,42509071]){
    const p=ways.get(id)?.p
    if(p)segment(p[0],p.at(-1),.611,id===42311523||id===42311524?3.074:3.754)
  }
  const outer=ways.get(42509056)?.p
  if(outer){
    segment(outer[0],outer[2],.672,3.762)
    segment(outer.at(-3),outer.at(-1),.672,3.762)
  }
  for(const id of [42311511,42311512]){
    const p=ways.get(id)?.p
    if(p)segment(p.at(-2),p.at(-1),.533,3.141)
  }
  const south=ways.get(42509057)?.p
  if(south)segment(south[6],[-259.84,685.68],.543,3.05)
}

// The western end of the wide wall is clipped at 45 degrees where it
// meets the north run. Carry the mitre through the stone, stucco and cap.
function bevel(shop,q){
  const [nw,ne,se,sw]=q.p
  const left=t=>[sw[0]+(nw[0]-sw[0])*t,sw[1]+(nw[1]-sw[1])*t]
  const right=t=>[se[0]+(ne[0]-se[0])*t,se[1]+(ne[1]-se[1])*t]
  for(const [a,z,h,m,c] of [[-.012,.082,.766,'base',stone],[0,.848,5.952,'plaster',0xe4afa0],
    [-.017,6.8,.116,'plain',teal],[-.032,6.916,.116,'plain',clay]]){
    shop.wall(m,[left(a),right(a),right(1-a),left(1-a)],z,h,c,W,1.65)
  }
  for(const k of signs){
    const rows=[]
    for(let i=0;i<=4;i++){
      const u=i/4,t=.5+k*.546*(1-u),z=7.029+u*(.417+.375*u)
      rows.push([[[...left(t),z],0,u],[[...right(t),z],5.1-.5*t,u]])
      if(i)for(const j of [0,1]){
        const p=rows[i-1][j][0],v=rows[i][j][0]
        shop.quad('plain',[[p[0],p[1],6.981],[v[0],v[1],6.981],v,p],clay,R)
      }
    }
    shop.grid('glaze',rows,0xf8e1bf,R)
  }
  strip(shop,left(.5),right(.5),(g,w)=>g.block('ridge',0,0,7.723,w,.254,.277,0xffe3af,R,1.72))
}

export function buildInnerLanes(shop,ways){
  const ids=[]
  function draw(id,bearing,fn){
    const q=ways.get(id)
    if(!q)return
    fn(...survey(shop,q,bearing))
    ids.push(id)
  }
  const run=(id,angle,h)=>draw(id,angle,(g,w,d)=>wall(g,w,d,h))
  const cross=(id,bearing,point,r,h=8)=>draw(id,bearing,(g,w,d,along)=>
    wallGate(g,w,d,h,along(point),r))

  // 西六宫南巷. The front photo of 螽斯门 shows the side gate above
  // the connecting low wall. A full-height cap would bury both eaves.
  for(const id of [688124108,688124107,688124103,688124101,688124102])
    run(id,0,3.859)
  draw(42450632,0,(g,w,d)=>gateway(g,w,d,5.613,1.159,'glaze'))
  draw(42450622,0,(g,w,d)=>gateway(g,w,d,5.829,1.277,'glaze',false))
  draw(42450628,pi/2,(g,w,d)=>gateway(g,w,d,5.336,1.145,'glaze'))
  draw(42450627,-pi/2,(g,w,d)=>gateway(g,w,d,5.493,1.115,'glaze'))
  draw(42450626,0,(g,w,d,along)=>{
    // The footway is about 0.9 m west of the polygon centre. Its east
    // end includes the return at the head of the small north guard room.
    const x=along([-120.61,695.06]),size=w+2*x
    gateway(frame(g,x,0,0),size,d,4.996,1.033,'zhongsi')
    wall(frame(g,w/2+x,0,0),-2*x,1.491,3.744)
  })
  draw(688124104,-pi/2,guardRoom)
  if(ways.has(42450627)&&ways.has(42450626))
    strip(shop,[-117.043,695.036],[-115.241,694.992],(g,w)=>wall(g,w,1.396,3.821))
  const join=ways.get(688124098)?.p
  if(join)strip(shop,join[0],join[1],(g,w)=>wall(g,w,.638,3.742))

  // The two rear service openings align with the mapped passages
  // 吉祥门 and 如意门 (1593966611 and 1593966609).
  draw(688124116,0,(g,w,d,along)=>wall(g,w,d,4.114,[along([-77.5,687.56]),.872,2.799]))
  run(688124117,0,4.114)
  if(ways.has(688124117)&&ways.has(42450628))
    strip(shop,[-136.43,687.535],[-124.767,687.306],(g,w)=>wall(g,w,1.165,4.114,[w/2-1.132,.843,2.77]))
  cross(42450621,pi/2,[-145.93,691.49],1.132)
  run(688124106,0,8)
  const end=ways.get(688124105)
  if(end){
    bevel(shop,end)
    ids.push(688124105)
  }
  draw(42348535,0,(g,w,d)=>gateway(g,w,d,8.675,1.663,'glaze',false))
  shouLane(shop,ways,draw)

  // West and east Yangxin perimeter walls meet at the diagonal corner.
  // Stop the south reach at the inner arris instead of making a second
  // 2.2 m square cap in the same place.
  run(688124118,pi/2,8)
  draw(638807713,0,(g,w,d)=>{
    const cut=2.157
    wall(frame(g,cut/2,0,0),w-cut,d,8)
  })
  run(638807744,pi/2,7)
  run(639109054,pi/2,8)
  run(639109053,pi/2,8)
  cross(42509110,pi/2,[-66.568,690.433],1.136) // 咸和右门
  cross(42509104,pi/2,[-66.94,639.853],.942)   // 遵义门
  cross(42509106,0,[-63.344,594.901],1.204)   // 内右门
  for(const [id,bearing] of [[40606452,pi/2],[40606455,-pi/2]])
    draw(id,bearing,(g,w,d)=>rooms(g,w,d,13,3.841,1.694))
  const west=ways.get(638807616)
  if(west){
    westScreen(shop,west)
    ids.push(638807616)
  }
  // Three low detached roofs in deep shadow between 南书房 and the
  // screen. Use the mapped orientation and 5 m height. Colour and
  // openings on the access side are uncertain.
  for(const id of [638959718,638959719,228767332])
    draw(id,id===228767332?-pi/2:pi,(g,w,d)=>rooms(g,w,d,id===228767332?1:3,3.43,.786,false,true))
  for(const id of [43534192,43534194,43534196,43534212,43534231]){
    const p=ways.get(id)?.p
    if(!p)continue
    for(let j=1;j<p.length;j++)strip(shop,p[j-1],p[j],(g,w)=>
      g.block('path',0,0,id===43534231?.133:.124,w,id===43534212?1.947:1.584,0,0xd7d0c1,'road',1.103))
  }
  return ids
}
