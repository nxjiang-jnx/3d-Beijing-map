import {polygon} from './palaceSurface.js'
import {balustrade} from './palaceCourts.js'

// OpenStreetMap contributors, ODbL. https://www.openstreetmap.org/copyright
// Ways 371497094–96 give approx. 33.7, 39.3 and 45.1 m at the walkways.
// Steps 371497141–47 and 479265539 form three northern and three southern
// flights and two lateral flights. The north stairs are much closer together.
// The 2025 orthophoto also shows a continuous paved court between the halls.
const tau=2*Math.PI
const flights=[0,30,90,167,180,193,270,330].map(degrees=>({
  a:degrees*tau/360,w:degrees===0?6.18:degrees===180?5.25:4.54,
}))
const stone=0xdedcd0,pale=0xf4f0e4
const circle=(r,n)=>Array.from({length:n},(_,i)=>[r*Math.sin(i*tau/n),-r*Math.cos(i*tau/n)])

// Individual marble panels span two posts. The open space under the
// handrail is split by a central baluster with a flared stone head.
function panels({point,frame,band,quad,drum,block},r,y,start,end){
  const count=Math.max(1,Math.round((end-start)*r/1.92))
  const step=(end-start)/count
  for(let i=0;i<=count;i++){
    const a=start+i*step,b=a+step,p=frame(a)
    const [x,n,h]=point(a,r,y)
    block(p,0,r,y,.329,.323,1.071,stone,'wall')
    drum('post',x,n,h+1.036,.169,.155,.45,pale,'wall',8)
    // Drain heads project beyond the face of the plinth.
    block(p,0,r+.216,y-.31,.242,.816,.229,stone,'wall')
    const [u,v]=p(0,r+.602,y)
    drum('panel',u,v,h-.325,.112,.161,.24,pale,'wall',7)
    if(i===count)break
    for(const [z,H,d,id] of [[0,.142,.168,'base'],[.142,.452,.099,'panel'],[.861,.143,.12,'panel']]){
      const corner=(t,k,lift)=>point(t,r+d*k,y+z+lift)
      for(const k of [-1,1])band(id,corner(a,k,0),corner(b,k,0),H,0xffffff,'wall')
      quad('plain',[corner(a,-1,H),corner(a,1,H),corner(b,1,H),corner(b,-1,H)],stone,'wall')
      if(z>.8)quad('plain',[corner(a,1,0),corner(a,-1,0),corner(b,-1,0),corner(b,1,0)],stone,'wall')
    }
    const mid=frame(a+step/2)
    block(mid,0,r,y+.58,.122,.141,.226,stone,'wall')
    block(mid,0,r,y+.786,.267,.161,.085,pale,'wall')
  }
}

function stair(shop,r,y,{a,w},tier){
  const {frame,quad,grid,profiles}=shop
  const p=frame(a),start=r-.391,end=r+4.454,steps=9
  const span=end-start
  for(let i=0;i<steps;i++){
    const z=start+span*i/steps,u=z+span/steps
    const H=y-2*i/steps
    quad('slab',[p(-w/2,u,H),p(w/2,u,H),p(w/2,z,H),p(-w/2,z,H)],pale,'road',5,1)
    quad('base',[p(-w/2,u,H-2/steps),p(w/2,u,H-2/steps),
      p(w/2,u,H),p(-w/2,u,H)],0xd1c9be,'road',3,1)
  }
  for(const side of [-1,1]){
    const x=side*w/2
    for(const u of [x-.19,x+.19]){
      quad('base',[p(u,start,y-2.02),p(u,end,y-2.02),p(u,end,y-1.86),p(u,start,y+.142)],stone,'building')
    }
    quad('slab',[p(x-.19,start,y+.142),p(x+.19,start,y+.142),
      p(x+.19,end,y-1.86),p(x-.19,end,y-1.86)],pale,'road',.5,4)
    balustrade(shop.workshop,p(x,start,y+.11),p(x,end,y-1.89),false,'wall')
  }
  if(a!==0)return
  // The raised central imperial ramp crosses all three flights. A shallow
  // relief reuses the imperial stone carving study as a proxy for the motif.
  const profile=profiles.tablet
  const rows=[]
  for(let j=0;j<=24;j++){
    const row=[],t=j/24,v=(tier+1-t)/3
    for(let i=0;i<=16;i++){
      const u=i/16
      const d=profile[Math.round((1-v)*136)][Math.round(60*u)]/255
      row.push([p((u-.5)*2.06,start+span*t,y+.201-2*t+.084*d),u,v])
    }
    rows.push(row)
  }
  grid('carving',rows,0xfff6e6,'road')
  for(const j of [0,24]){
    const z=start+span*j/24,H=y-2*j/24
    quad('base',[p(-1.03,z,H-.01),p(1.03,z,H-.01),p(1.03,z,H+.237),p(-1.03,z,H+.237)],pale,'road')
  }
  for(const side of [-1,1]){
    const x=side*1.03
    quad('panel',[p(x,start,y-.056),p(x,end,y-2.061),p(x,end,y-1.74),p(x,start,y+.26)],pale,'road',2)
    quad('slab',[p(x-.064,start,y+.26),p(x+.064,start,y+.26),
      p(x+.064,end,y-1.74),p(x-.064,end,y-1.74)],pale,'road',.26,3)
  }
}

export function altar(shop){
  const {turn,horizontal}=shop
  horizontal('court',polygon(1,-37,162,191),2.518,0xf2efea,'ground',.566,.462)
  horizontal('path',polygon(0,-91.26,2.38,84),2.543,0xfffdf6,'road',1.167,.846)
  for(const [tier,r] of [45.1,39.34,33.68].entries()){
    const y=-4+tier*2,Y=y+8.5
    const courses=[[r+.02,y-2.02],[r+.02,y-1.79],[r-.198,y-1.69],
      [r-.223,y-1.56],[r-.223,y-.429],[r+.084,y-.33],[r+.084,y]]
    turn('base',0xf6f4ee,courses,Math.round(r*1.46),'building',192)
    horizontal('court',circle(r+.084,192),Y,0xf7f4ee,'ground',.587,.451)
    turn('plain',stone,[[r+.084,y],[r-.46,y+.033],[r-.62,y+.033],[r-.62,y]],1,'building',192)
    for(let i=0;i<flights.length;i++){
      const current=flights[i],next=flights[(i+1)%flights.length],R=r-.218
      const start=current.a+Math.asin((current.w/2+.118)/R)
      const end=(next.a||tau)-Math.asin((next.w/2+.118)/R)
      panels(shop,R,y,start,end)
      stair(shop,r,y,current,tier)
    }
  }
  horizontal('path',polygon(0,-23.915,2.26,18.99),8.527,0xffffff,'road',1.13,.819)
}
