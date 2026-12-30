import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

// Grey roofs on the water side of the two northern turrets.
// © OpenStreetMap contributors, 42740554 (-1_-1/110), 42740573 (0_-1/1407).
// Beijing-3, summer & winter 2025, 1_-1_-1 / 1_0_-1. Both summer images
// show two ridges with one diagonal corner join. The NW raster sample
// (19.4 m) is inconsistent with the footprint and shadow of the low return.
// Clearance, pitches and openings are inferred, using the NE 6.4 m as guide.
const B='building',W='wall',R='roof',wood=0x624940,brick=0xa19d94

function corner(shop,x,n,hand,w,d){
  const {band,block,grid,face}=frame(shop,x,n,-hand*Math.atan(.0087))
  const width=10.61,depth=8.93,h=4.08,rise=2.1
  const pt=(a,b,z)=>[a*hand,-b,z]
  const box=(mat,a,b,z,l,t,q,col,kind,uv=0)=>block(mat,...pt(a,b,z),l,t,q,col,kind,uv)
  // Water corner is the origin. Two inset ranges meet on one party wall.
  for(const [a,b,l,t] of [[width/2,d/2,width-1.14,d-.98],
    [(width+w)/2-.4,depth/2,w-width+.34,depth-1.14]]){
    box('base',a,b,.04,l+.15,t+.15,.42,0xbab5a9,B,2.25)
    box('base',a,b,.46,l,t,h-.64,brick,W,2.34)
  }
  const at=t=>h+rise*t*(.76+.24*t)
  for(const along of [false,true]){
    const P=(u,v,z)=>along?pt(u,v,z):pt(v,u,z)
    const size=along?w:d,run=along?depth:width,cross=along?width:depth
    const part=(mat,u,v,z,l,t,q,col,kind)=>along?
      box(mat,u,v,z,l,t,q,col,kind):box(mat,v,u,z,t,l,q,col,kind)
    for(const side of signs){
      const edge=t=>run/2*(1+side*(1-t))
      const start=t=>cross/2*(1+side*(1-t))
      const strips=2*Math.round(size/.34),rows=[]
      for(let j=0;j<=6;j++){
        const t=j/6,row=[]
        for(let i=0;i<=strips;i++){
          const u=start(t)+(size-start(t))*i/strips
          row.push([P(u,edge(t),at(t)+(i%2)*.047),i/12,j/3])
        }
        rows.push(row)
        if(!j)continue
        const p=(s,v)=>P(size,run/2*(1+s*(1-v)),at(v))
        if(side===1){
          const panel=[p(-1,t-1/6),p(1,t-1/6),p(1,t)]
          if(j<6)panel.push(p(-1,t))
          face('plain',panel,0x88857d,W)
        }
      }
      grid('plain',rows,0x61615e,R)
      band('plain',P(start(0),edge(0),h),P(size,edge(0),h),-.17,0x514b45,R)
      const left=side===1?cross-.42:.47,right=size-.23
      part('plain',(left+right)/2,edge(.98/run),h-.51,right-left,.22,.35,wood,B)
    }
    part('plain',(size+cross/2)/2,run/2,at(1)-.045,size-cross/2+.16,.33,.23,0x76746c,R)
    part('base',size-.26,run/2,.05,.52,run-.72,h-.07,brick,W)
    const span=(size-cross-.5)/3
    for(let i=0;i<3;i++){
      const m=cross+(i+.5)*span,half=.38*span,z=i===1?.45:1.14
      band('door',P(m-half,run-.53,z),P(m+half,run-.53,z),h-z-.52,0x967968,B,2)
      band('lattice',P(m-half+.09,run-.5,1.44),P(m+half-.09,run-.5,1.44),h-2.18,0xb6b5ab,B,2)
      for(const a of [-1,0,1])part('plain',m+a*half,run-.46,z,.088,.1,h-z-.5,wood,B)
      if(i===1)part('base',m,run-.18,.04,half*2+.3,.62,.21,0xc2beb4,B)
    }
  }
  // Diagonal cover tiles to the outer corner only. The inner seam drains.
  const diag=Array.from({length:9},(_,i)=>{
    const t=i/8
    return [0,.25,.5,.75,1].map(a=>{
      const k=.21*Math.cos(Math.PI*a)
      return [pt(width*t/2+k,depth*t/2-k,at(t)+.19*Math.sin(Math.PI*a)),a,t*5]
    })
  })
  grid('plain',diag,0x756f67,R)
}

export function buildTurretHouses(shop){
  corner(shop,-392.47,974.89,1,19.57,18.14)
  corner(shop,396.41,983.35,-1,19.58,18.15)
}
