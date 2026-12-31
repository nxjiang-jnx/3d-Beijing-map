import {edgeFrame,light} from './westChanganRow.js'

// bankSurvey (© OpenStreetMap contributors, ODbL), gardens7/-3_0.
// ortho/{,winter/}1_-3_0: median L inside b[i][3][0], eight bins in
// increasing source x or z, before survey reflection. Brightness is not
// elevation. All relief, openings and finishes are inferred, pending field
// review, particularly shaded 26/27 and the adjoining ends of 135/137.
const B='building',R='roof',pane=0x465b63,stone=0xd3cfc4,steel=0x666e70
const at=([x,y],[u,v],t)=>[x+(u-x)*t,y+(v-y)*t]
function slice([a,b,c,d],s,t){
  return [at(a,d,s),at(b,c,s),at(b,c,t),at(a,d,t)]
}
function slab(shop,p,z,h,col){
  shop.wall('plain',p,z,h,col,R)
  shop.horizontal('plain',p,z+h,col,R)
}

// 25 x 160 201 193 199 124 159 174 178 / 124 189 188 185 108 172 165 165.
// Bright short wing, dark joint just east of the reentrant corner.
function elbow(shop,row){
  const p=row[8],h=row[6],[a,b,c,d,e,f]=p,j=at(b,a,.48)
  shop.wall('plain',p,.1,h-.73,0xc1b8a8,B)
  shop.horizontal('plain',p,h-.63,steel,R)
  slab(shop,[j,b,c,d],h-.63,.63,0xd0cfc4)
  slab(shop,[a,at(j,a,.24),at(e,f,.24),f],h-.63,.41,0xb6b6ad)
  const [front]=edgeFrame(shop,p,4),[short]=edgeFrame(shop,p,2),[back]=edgeFrame(shop,p,0)
  for(const z of [1,4.97,8.81]){
    for(const x of [-7,-2.4,2.4,7])light(short,x,z,3.36,1.94,pane,stone,3)
    for(const x of [-8,-5,5,8])light(front,x,z,1.82,2.26,pane,steel)
    for(const x of [-18,-12,-6,6,12,18])light(back,x,z+.4,4.1,1.4,pane,stone,4)
  }
  front.block('plain',0,-.14,.1,6.36,.39,h-.95,0x978e82,B)
  for(const z of [.22,4.42,8.24])front.block('plain',0,-.37,z,4.7,.15,3.28,pane,B)
  front.block('plain',0,-.8,3.67,6.95,1.74,.29,stone,B)
}

// 26 z 125 123 126 120 126 115 101 104 / 77 75 73 71 70 64 62 62.
// Shaded throughout in winter; only a shallow lowered south apron.
function apron(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.36,0xaaa498,B)
  shop.horizontal('plain',p,h-.26,0x686e6c,R)
  slab(shop,slice(p,0,.75),h-.26,.26,0x858b86)
  const [south,w]=edgeFrame(shop,p,2),[north]=edgeFrame(shop,p,0)
  for(let i=-4;i<=4;i++){
    const x=i*5.45
    south.block('plain',x,-.1,.16,.37,.34,8.83,stone,B)
    light(north,x,5.63,3.45,1.32,pane,steel,3)
  }
  for(let i=0;i<8;i++){
    const x=(i-3.5)*5.45
    light(south,x,5.06,4.66,2.39,pane,stone,4)
    if(i===1||i===6)south.block('plain',x,-.09,.12,3.83,.25,3.48,steel,B)
    else light(south,x,1.07,4.12,2.23,0x53666e,steel,3)
  }
  south.block('plain',0,-.33,3.84,w,.83,.23,stone,B)
  for(const i of [1,3])light(edgeFrame(shop,p,i)[0],0,6.1,7.9,1.05,pane,steel,6)
}

// 27 z 112 116 115 115 115 118 61 59 / 86 64 64 63 62 61 59 65.
// Summer falloff alone cannot establish a separate south storey.
function tapered(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.31,0xa19f95,B)
  shop.horizontal('plain',p,h-.21,0x595f60,R)
  slab(shop,slice(p,0,.745),h-.21,.21,0x797f7c)
  const [west]=edgeFrame(shop,p,1),[east]=edgeFrame(shop,p,3),[end]=edgeFrame(shop,p,2)
  for(const z of [1.15,4.91,8.67,12.43]){
    for(const x of [-17,-13.4,-9.8,-6.2,-2.6,1,4.6,8.2]){
      light(west,x,z,2.06,1.93,pane,stone)
      light(east,-x,z,2.48,1.93,pane,steel)
    }
    for(const x of [-4.8,4.8])light(end,x,z,3.24,1.86,pane,stone,3)
  }
  east.block('plain',-14.6,-.08,.1,7.7,.28,h-.54,0x847f74,B)
  for(let k=0;k<7;k++)east.block('plain',-14.6,-.25,1.9+k*1.88,2.24,.15,1.14,pane,B)
  end.block('plain',0,-.13,.1,3.2,.29,3.05,steel,B)
}

// 31 x 160 140 171 164 151 121 141 152 / 137 141 153 142 128 120 140 144.
// Narrow off-axis longitudinal trough, both runs fade at the south tip.
function trough(shop,row){
  const [a,b,c,d]=row[8],q=[b,c,d,a],h=row[6]
  shop.wall('plain',row[8],.1,h-.48,0xbdb7ab,B)
  shop.horizontal('plain',row[8],h-.38,steel,R)
  slab(shop,slice(q,0,.62),h-.38,.38,0xb0afa7)
  slab(shop,slice(q,.75,1),h-.38,.29,0xa4a59e)
  const [east]=edgeFrame(shop,row[8],3),[west]=edgeFrame(shop,row[8],1)
  for(const x of [-12,-6,0,6,12]){
    for(const z of [1.23,5.17,9.11]){
      light(west,x,z,4.34,1.54,pane,steel,4)
      if(x!==0||z>2)for(const dx of [-1.24,1.24])light(east,x+dx,z,1.72,2.05,pane,stone)
    }
    east.block('plain',x,-.24,11.54,5.02,.58,.19,stone,B)
  }
  east.block('plain',0,-.11,.1,3.39,.28,3.26,pane,B)
  east.block('plain',0,-.62,3.49,5.02,1.42,.24,steel,B)
  for(const i of [0,2])for(const x of [-3.2,3.2])edgeFrame(shop,row[8],i)[0].block('plain',x,-.08,.3,.54,.25,11.7,stone,B)
}

// 33 x 65 108 144 157 168 156 160 148 / 70 88 92 97 126 126 129 116.
// Broad eastern field above a mid-tone strip; retain shadowed west rim.
function broadCourt(shop,row){
  const p=row[8],h=row[6],[a,b,c,d]=p,q=[b,c,d,a]
  shop.wall('plain',p,.1,4.75,0x837f76,B)
  shop.wall('plain',p,4.85,h-5.6,0xbcb6a8,B)
  shop.horizontal('plain',p,h-.75,0x616969,R)
  slab(shop,slice(q,.2,1),h-.75,.27,0x92968f)
  slab(shop,slice(q,.5,1),h-.48,.48,0xb4b6ac)
  for(const i of [0,1,2,3]){
    const [g,w]=edgeFrame(shop,p,i),n=i%2?7:9,step=(w-2)/n
    g.block('plain',0,-.29,4.54,w,.73,.34,stone,B)
    for(let k=0;k<n;k++){
      const x=(k-(n-1)/2)*step
      if(i!==2||Math.abs(x)>6)light(g,x,.6,step-.72,3.39,pane,steel,3)
      if(i===1&&k%2===0){
        g.block('plain',x,-.09,4.85,step-.8,.29,h-5.8,0x9e998e,B)
        continue
      }
      for(let j=0;j<5;j++)light(g,x,5.75+j*3.85,step-1.08,2.34,pane,stone,3)
    }
  }
  const [entry]=edgeFrame(shop,p,2)
  entry.block('plain',0,-.1,.12,14.55,.34,4.32,pane,B)
  for(const x of [-7,-3.5,0,3.5,7])entry.block('plain',x,-.4,.11,.29,.88,4.17,stone,B)
  entry.block('plain',0,-1.27,4.21,15.7,2.69,.32,steel,B)
}

// 135 z 121 120 120 121 123 115 120 88 / 117 114 113 114 110 104 116 127.
// Opposite seasonal contrast at the clipped end: one continuous deck.
function longReturn(shop,row){
  const p=row[8],h=row[6],[a,b,,, ,f]=p
  shop.wall('plain',p,.1,h-.35,0xb5afa2,B)
  shop.horizontal('plain',p,h-.25,0x818785,R)
  slab(shop,[a,at(a,b,.09),at(f,p[4],.3),f],h-.25,.25,0x747b79)
  const [west,w]=edgeFrame(shop,p,1),[east]=edgeFrame(shop,p,5),[foot]=edgeFrame(shop,p,2)
  for(let k=0;k<5;k++){
    const z=1.13+3.77*k
    for(let j=-7;j<=7;j++)if(Math.abs(j)!==4)light(west,j*4.08,z,2.63,1.79,pane,stone)
    west.block('plain',0,-.13,z+2.16,w,.41,.16,stone,B)
    for(const x of [-20,-12,0,12,20])light(east,x,z,6.8,1.96,pane,steel,5)
    for(const x of [-3.3,3.3])light(foot,x,z+.3,2.15,1.42,pane,stone)
  }
  for(const x of [-16.32,16.32]){
    west.block('plain',x,-.12,.12,3.81,.35,h-.57,0x908b80,B)
    for(let j=0;j<9;j++)west.block('plain',x,-.36,1.81+j*1.89,2.42,.16,1,pane,B)
  }
  const [notch]=edgeFrame(shop,p,4)
  notch.block('plain',0,-.12,.1,3.35,.3,3,steel,B)
  notch.block('plain',0,-.5,3.25,4.72,1.22,.23,stone,B)
}

// 137 x 103 128 125 111 106 100 116 85 / 126 123 129 115 112 115 121 96.
// Offset head spans both returns; lower outer edge, not a separate tower.
function offsetHead(shop,row){
  const p=row[8],h=row[6],[a,b,c,d,e,f,g,j]=p
  shop.wall('plain',p,.1,h-.62,0xaca598,B)
  shop.horizontal('plain',p,h-.52,0x6d7474,R)
  slab(shop,[a,b,c,j],h-.52,.52,0x878d89)
  slab(shop,slice([g,d,e,f],0,.68),h-.52,.26,0x7c817e)
  const [south]=edgeFrame(shop,p,1),[north]=edgeFrame(shop,p,7),[head]=edgeFrame(shop,p,4)
  for(const z of [1,4.61,8.22,11.83]){
    for(const x of [-18,-10,-2,6,14])light(south,x,z,6.63,1.81,pane,stone,5)
    for(let i=-5;i<=5;i++)light(north,i*3.83,z,2.25,1.69,pane,steel)
    for(const x of [-5,5])light(head,x,z,2.62,2.08,pane,stone,3)
    for(const i of [3,5])light(edgeFrame(shop,p,i)[0],0,z,6.49,1.87,pane,stone,4)
  }
  head.block('plain',0,-.16,.1,5.57,.42,h-.82,steel,B)
  head.block('plain',0,-.42,.2,4.74,.18,13.78,pane,B)
  for(const z of [3.52,7.13,10.74,14.35])head.block('plain',0,-.54,z,5.69,.31,.21,stone,B)
  south.block('plain',19.6,-.1,.12,2.91,.28,3.08,steel,B)
}

const drawings=new Map([[25,elbow],[26,apron],[27,tapered],[31,trough],
  [33,broadCourt],[135,longReturn],[137,offsetHead]])
export const ids=Object.freeze([...drawings.keys()])
export function replace(shop,row){
  const draw=drawings.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
