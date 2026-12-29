import {gardenKit} from './parks.js'

// St Joseph's (Dongtang), 74 Wangfujing Street. © OpenStreetMap contributors,
// https://www.openstreetmap.org/way/85902975. gardens7 1_-1 #930. The
// measured west edge is 21.0 m. BJ-3 June 2025 shows the long east-west
// ridge, hipped sanctuary and two lower eastern annexes. Dome heights and
// carving depths are estimates from the front photograph, not survey levels.
// Beijing Municipal Cultural Heritage Bureau confirms a west-facing stone
// and brick church, three to four storeys and three crosses:
// https://wwj.beijing.gov.cn/bjww/362771/362779/dqpqgzdwwbhdw/523538/index.html
// https://commons.wikimedia.org/wiki/File:St._Joseph's_Cathedral,_Beijing.JPG
// https://zh.wikipedia.org/wiki/王府井天主堂
const footprint=[[1262.7,-226.1],[1263.2,-205.1],[1311.5,-206.1],
  [1313.5,-208.5],[1323.6,-208.7],[1323.4,-214.8],[1327.4,-216.5],
  [1327.2,-220.6],[1322.5,-221.8],[1315.7,-221.7],[1309.5,-227.1]]
const geo=([x,z])=>[116.3908+x/85500,39.914-z/111034]
// Keep the north pavilion and the two lines of trees flanking the square.
// Only the hardscape immediately on the axis replaces the grass estimates.
const court=[[1220,-224.1],[1263.6,-224.8],[1263.6,-205.9],[1220,-205.1]]
export const wangfujingBounds=[footprint.map(geo),court.map(geo)]

const wall='wall',base='building',roof='roof'
const ash=0x928981,brick=0x958b7f,stone=0xc9bba9,pale=0xecdcc4,shade=0x796e62
const grey=0x696764,metal=0x52555a,dark=0x272429,glass=0x35404a,wood=0x48332f
const pi=Math.PI,{sin,cos}=Math
const sides=[-1,1]

// Recessed Romanesque openings, with separate radial stones and returns.
function masonry({box,face,at,lathe}){
  function band(x,y,z,r,t,depth,c,full=false,n=16){
    const p=(a,R,D)=>[x+R*cos(a),y+R*sin(a),z+D]
    for(let i=0;i<n;i++){
      const a=i*pi*(full?2:1)/n,b=(i+1)*pi*(full?2:1)/n
      const col=i%3===0&&c===stone?0xbfb2a3:c
      face(base,col,p(a,r,depth),p(b,r,depth),p(b,r+t,depth),p(a,r+t,depth))
      for(const radius of [r,r+t])
        face(base,col,p(a,radius,0),p(b,radius,0),p(b,radius,depth),p(a,radius,depth))
    }
  }
  function disk(x,y,z,r,c){
    for(let i=0;i<24;i++){
      const pt=j=>[x+r*cos(j*pi/12),y+r*sin(j*pi/12),z]
      face(base,c,[x,y,z],pt(i),pt(i+1))
    }
  }
  function arch(x,bottom,head,z,r,t,c,trim=stone,depth=.21){
    const h=head-bottom
    box(base,c,x,bottom,z-.016,r*2,h,.05)
    for(let i=0;i<16;i++){
      const pt=j=>[x+r*cos(j*pi/16),head+r*sin(j*pi/16),z+.009]
      face(base,c,[x,head,z+.009],pt(i),pt(i+1))
    }
    band(x,head,z,r,t,depth,trim)
    band(x,head,z,r+t,t*.23,depth+.05,pale)
    for(const s of sides){
      const u=x+s*(r+t/2)
      box(base,trim,u,bottom,z+depth/2,t,h,depth)
      box(base,pale,u,head-.13,z+depth*.53,t+.14,.15,depth+.09)
      box(base,shade,u,bottom,z+depth*.55,t+.09,.14,depth+.06)
    }
  }
  function column(x,z,b,h,w){
    box(base,stone,x,b,z,w,h,.54)
    box(base,ash,x,b+.32,z+.275,w*.67,h-.64,.04)
    box(base,stone,x,b+.41,z+.31,w*.45,h-.82,.06)
    for(const dy of [0,h-.5]){
      for(const [level,add] of [[0,.23],[.14,.11],[.34,.3]])
        box(base,level===.14?ash:pale,x,b+dy+level,z,w+add,.15,.77+add*.3)
    }
    for(const s of sides){
      disk(x+s*w*.4,b+h-.42,z+.445,.15,shade)
      band(x+s*w*.4,b+h-.42,z+.45,.07,.075,.065,pale,true,12)
    }
  }
  function cornice(x,y,z,w,d,n){
    for(const [h,r,c] of [[0,.08,shade],[.1,.18,stone],[.32,.1,brick],[.49,.28,pale],[.63,.36,grey]])
      box(base,c,x,y+h,z,w+2*r,.15,d+2*r)
    for(let i=0;i<n;i++)box(base,stone,x+w*((i+.5)/n-.5),y+.21,z+d/2+.19,.14,.28,.21)
  }
  function shutter(x,b,h,z,r){
    arch(x,b,h,z,r,.105,dark,stone,.145)
    for(let y=b+.08;y<h;y+=.122)box(base,metal,x,y,z+.031,2*r-.04,.043,.046)
  }
  function drum(x,y,z,r,high){
    at(x,y,z,0,()=>{
      const top=high?3.35:3.05
      lathe(wall,brick,[[0,r],[top,r]],8)
      const a=r*cos(pi/8)
      for(let j=0;j<8;j++)at(0,0,0,j*pi/4,()=>{
        if(high){
          disk(0,1.32,a+.023,.48,dark)
          band(0,1.32,a,.48,.14,.125,stone,true,20)
          band(0,1.32,a,.64,.06,.18,pale,true,20)
        }else shutter(0,.19,1.78,a,.39)
        column(r*sin(pi/8)-.025,a-.06,.04,top-.83,.3)
        box(base,shade,0,top-.65,a,1,.52,.1)
        box(base,stone,0,top-.6,a+.05,.88,.4,.08)
        disk(0,top-.4,a+.1,.17,brick)
      })
      for(const dy of [top-.92,top-.17])
        lathe(base,stone,[[dy,r],[dy+.06,r+.1],[dy+.14,r+.19],[dy+.23,r+.2]],8)
      const arc=Array.from({length:13},(_,i)=>[top+.05+r*.91*sin(i*pi/24),r*.96*cos(i*pi/24)])
      lathe(roof,grey,arc,32)
      for(let j=0;j<8;j++)at(0,0,0,(j+.5)*pi/4,()=>{
        for(let i=0;i<12;i++){
          const p=(n,u)=>[u,arc[n][0]+.023,arc[n][1]+.025]
          face(roof,ash,p(i,-.055),p(i,.055),p(i+1,.055),p(i+1,-.055))
        }
      })
      const h=top+r*.91
      lathe(roof,metal,[[h-.04,.52],[h+1.03,.46]],12)
      for(let j=0;j<8;j++)at(0,0,0,j*pi/4,()=>box(base,stone,0,h,.5,.1,1.15,.14))
      lathe(roof,ash,[[h+1,.63],[h+1.19,.59],[h+1.64,.28],[h+1.75,.13]],12)
      box(roof,metal,0,h+1.65,0,.085,1.51,.095)
      box(roof,metal,0,h+2.67,0,1.09,.083,.094)
      for(const [u,v] of [[0,3.16],[-.545,2.67],[.545,2.67]])
        band(u,h+v,-.05,.054,.049,.104,metal,true,10)
    })
  }
  return {arch,band,disk,column,cornice,shutter,drum}
}

function front(k){
  const {box,at}=k,{arch,band,disk,column,cornice,shutter,drum}=masonry(k)
  // The outside towers are lower octagons. The centre has a square louvre
  // storey between the rose and the eight oculi of its upper drum.
  for(const x of [-6.68,0,6.68]){
    box(wall,brick,x,.42,-2.36,6.68,14.12,4.72)
    const r=x?1.03:1.21
    arch(x,.55,3.91,.01,r,.39,wood,stone,.51)
    band(x,3.91,.047,r-.13,.125,.32,shade)
    for(const s of sides){
      box(base,shade,x+s*(r-.07),.56,.17,.135,3.35,.32)
      for(let i=0;i<4;i++){
        box(base,0x322824,x+s*(r*.48),.66+i*.75,.066,r*.71,.62,.022)
        box(base,wood,x+s*(r*.48),.699+i*.75,.089,r*.62,.54,.022)
      }
    }
    band(x,3.91,.55,r+.16,.08,.047,ash)
    box(base,dark,x,.56,.055,.052,4.3,.057)
    for(const s of sides){
      box(base,0x9e875d,x+s*.14,1.74,.1,.037,.32,.08)
      const u=x+s*2.07
      box(base,stone,u,.28,.32,1.27,1.95,1.11)
      box(base,pale,u,.33,.33,1.53,.35,1.3)
      column(u,.53,2.07,5.31,.86)
      column(u,.43,8.12,5.85,.81)
      for(const y of [5.96,9.01,12.35]){
        const p=x+s*(y===5.96?1.03:1.23)
        if(x&&y>6)continue
        disk(p,y,.087,.295,stone)
        band(p,y,.09,.2,.086,.055,pale,true)
      }
    }
    disk(x,5.99,.082,.41,stone)
    band(x,5.99,.1,.17,.17,.11,pale,true)
    if(x){
      for(const s of sides)arch(x+s*.5,8.25,10.71,.03,.41,.122,glass,pale)
      band(x,10.7,0,1.02,.18,.27,stone)
      disk(x,11.2,.05,.18,shade)
      band(x,11.2,.09,.18,.09,.18,pale,true)
    }else{
      disk(0,10.69,.072,1.26,glass)
      band(0,10.69,.08,1.22,.29,.28,pale,true,36)
      band(0,10.69,.07,1.52,.062,.33,stone,true,36)
      box(base,pale,0,9.42,.22,.18,2.54,.15)
      box(base,pale,0,10.6,.22,2.54,.18,.15)
      disk(0,10.69,.315,.29,pale)
      band(0,10.69,.31,.16,.082,.055,stone,true)
    }
    for(const y of [7.32,13.78])cornice(x,y,-2.28,5.82,5.65,20)
    if(!x){
      box(wall,brick,0,14.45,-2.35,4.92,4.23,4.92)
      for(const s of sides){
        shutter(s*.56,14.6,17.01,.12,.4)
        column(s*2.14,.22,14.45,3.66,.51)
      }
      cornice(0,18.03,-2.35,5.14,5.19,18)
    }
    drum(x,x?14.51:18.76,-2.39,x?2.02:2.19,!x)
    for(const s of sides)at(x+s*2.15,14.46,-.17,0,()=>{
      box(base,stone,0,0,0,.53,.86,.54)
      k.lathe(base,ash,[[.8,.43],[.97,.43],[1.07,.2],[1.31,.17],[1.43,.01]],8)
    })
  }
  for(const s of sides){
    for(const y of [2.32,8.86]){
      box(base,pale,s*3.34,y,.14,.54,3.82,.23)
      for(const offset of [0,3.82])disk(s*3.34,y+offset,.25,.28,stone)
    }
    for(let i=0;i<4;i++)band(s*(2.75+i*.46),14.91,-.05,.17,.076,.23,stone)
  }
  for(let j=0;j<4;j++)box(base,stone,0,.147+j*.102,1.23,20.89-j*.38,.115,4.14-j*.61)
}

function forecourt({box,at,lathe}){
  const ground='ground'
  // Measured axial strip. The checker inset spacing is read from the
  // orthophoto. Freestanding stone bowls are based on the west view.
  box(ground,0xafaaa2,0,.02,21.7,19,.125,43.4)
  for(let i=0;i<10;i++)for(let j=0;j<22;j++){
    const x=1.9*(i-4.5),z=(j+.5)*43.4/22
    box(ground,(i*3+j*7)%5===0?0xc8c1b8:0xd1c9be,x,.145,z,1.873,.015,1.945)
    if(j%3===0&&j>1&&i%3===0)
      box(ground,grey,x,.16,z,.38,.026,.38)
  }
  for(const s of sides){
    box(ground,0x978f85,s*3.8,.16,21.7,.41,.02,43.4)
    for(let i=0;i<4;i++){
      at(s*(i%2?6.55:4.94),.18,6.1+i*7.52,0,()=>{
        lathe(base,stone,[[0,.52],[.1,.54],[.17,.34],[.42,.23],[.53,.59],[.85,.91],[.94,.85]],20)
        lathe(base,pale,[[.78,.89],[.86,.98],[.95,.97],[.99,.83]],20)
        lathe('green',0x486535,[[.96,.8],[1.14,.69],[1.32,.18]],12)
        for(let j=0;j<13;j++){
          const a=j*pi*2/13
          at(.58*cos(a),1.1,.58*sin(a),0,()=>
            lathe('green',i%2?0xbd5345:0x942d2b,[[0,.15],[.13,.21],[.26,.09]],6))
        }
      })
    }
  }
}

function nave(k){
  const {box,at,face}=k,{arch,band}=masonry(k)
  box(wall,ash,0,.04,-26.7,20.39,14.24,44.18)
  for(const s of sides){
    at(s*10.19,0,-26.69,-s*pi/2,()=>{
      for(const [y,d,h] of [[.12,.45,1.05],[1.17,.48,.21],[12.94,.42,.18],[13.42,.59,.22],[13.85,.72,.32]])
        box(base,stone,0,y,.04,44.26,h,d)
      for(let i=0;i<8;i++){
        const x=(i-3.5)*5.52
        arch(x,3.13,10.11,.032,1.18,.245,glass,stone,.27)
        band(x,10.11,.19,.98,.065,.04,metal)
        for(const j of [-1,0,1])box(base,metal,x+j*.55,3.15,.104,.053,7.99,.13)
        for(let y=3.78;y<10.3;y+=1.12)box(base,metal,x,y,.095,2.38,.049,.089)
        box(base,pale,x,2.97,.22,3.15,.19,.53)
        box(wall,brick,x-2.73,.12,.02,.62,13.84,.68)
        for(const y of [1.01,11.41,12.48,13.58])
          box(base,stone,x-2.73,y,.03,.88,.18,.91)
      }
      for(let i=0;i<70;i++)
        box(wall,0x887f75,0,1.39+i*.164,.01,44.17,.013,.011)
    })
    face(roof,metal,[0,19.64,-4.67],[0,19.64,-47.69],[s*10.68,14.14,-49.23],[s*10.68,14.14,-4.67])
    face(wall,ash,[0,14.12,-4.7],[s*10.69,14.12,-4.7],[0,19.64,-4.7])
    for(let i=1;i<24;i++){
      const t=i/24
      box(roof,grey,s*10.68*t,19.64-5.5*t,-26.18-.77*t,.084,.07,43.03+1.54*t)
    }
  }
  box(roof,grey,0,19.57,-26.2,.37,.25,43.2)
  // Stepped apse, with the two lower sacristy roofs behind the hall.
  const plan=[[-10.19,-48.7],[10.19,-48.7],[6.91,-52.7],[3.33,-54.88],[-3.33,-54.88],[-6.91,-52.7]]
  for(let i=1;i<plan.length;i++){
    const [x,z]=plan[i],[a,b]=plan[(i+1)%plan.length]
    face(wall,brick,[x,.05,z],[a,.05,b],[a,14.24,b],[x,14.24,z])
    face(roof,metal,[x,14.24,z],[a,14.24,b],[0,19.64,-47.69])
  }
  box(base,brick,0,.04,-55.6,13.24,8.61,9.65)
  box(base,ash,0,.04,-61.02,5.41,9.04,6.18)
  for(const [z,w,d,h] of [[-55.6,13.8,10.2,8.64],[-61.02,5.81,6.42,9.08]]){
    for(const s of sides)
      face(roof,grey,[0,h+2.14,z-d/2],[0,h+2.14,z+d/2],[s*w/2,h,z+d/2],[s*w/2,h,z-d/2])
    face(wall,ash,[-w/2,h,z-d/2],[w/2,h,z-d/2],[0,h+2.14,z-d/2])
  }
}
export function buildWangfujing(ctx){
  const k=gardenKit(ctx)
  const [x,z]=ctx.xy(...geo([1262.95,-215.6]))
  k.at(x,0,z,pi/2-.0214,()=>{nave(k);front(k);forecourt(k)})
  k.finish('王府井天主堂 · 东堂')
}
