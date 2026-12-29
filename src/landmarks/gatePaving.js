import {batch} from './gateArchitecture.js'

// Local coordinates from OSM 523763740 and its crossings. Each tuple is
// centre x, centre z, overall width and run between the two abutments.
const crossings=[[-154,43,7.5,27],[-25,58,6.7,34],[-14,58,7.6,35],[0,58,10,41],
  [14,58,7.6,35],[25,58,6.7,34],[157,43,7.5,31]]
const sides=[-1,1]
const marble=0xd9d4ca, shadow=0xb8b2a5
const variation=(i,j)=>.5+.5*Math.sin(i*97.71+j*23.39)
const slabSeed=(i,j)=>Math.floor(variation(i,j)*7.99)

// The main square has broad panels separated by expansion joints. Draw the
// narrower joints and aggregate in the material at their own physical scale.
function squares(kit,textures) {
  const surface=batch(textures,'square','ground',.83)
  function patch(x0,z0,x1,z1,y,pitch=12,kerb=false) {
    const nx=Math.ceil((x1-x0)/pitch),nz=Math.ceil((z1-z0)/pitch)
    // Join adjacent bevels at the bottom of each joint. A full backing
    // plate just below the paving breaks through it at survey distances.
    const bevel=.018, drop=.024
    for(let i=0;i<nx;i++)for(let j=0;j<nz;j++) {
      const l=x0+(x1-x0)*i/nx+bevel,r=x0+(x1-x0)*(i+1)/nx-bevel
      const f=z0+(z1-z0)*j/nz+bevel,b=z0+(z1-z0)*(j+1)/nz-bevel
      const tone=.94+.071*variation(i,j)
      const u=(r-l)/pitch,v=(b-f)/pitch
      const p=[[l,y,b],[r,y,b],[r,y,f],[l,y,f]]
      surface.face(p,[[0,0],[u,0],[u,v],[0,v]],tone)
      for(let k=0;k<4;k++){
        const a=p[k],b=p[(k+1)%4]
        const edge=([x,t,z])=>[x+(x===l?-bevel:bevel),t-drop,z+(z===f?-bevel:bevel)]
        surface.face([edge(a),edge(b),b,a],[[0,0],[1,0],[1,.002],[0,.002]],tone*.68)
      }
    }
    if(kerb) {
      const rim=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]]
      kit.quads(rim.map(([x,z],i)=>{
        const [u,v]=rim[(i+1)%4]
        return [[x,0,z],[u,0,v],[u,y-drop,v],[x,y-drop,z]]
      }),0x8b8478,'ground')
    }
  }
  patch(-141,166,141,930,.165,12,true)
  patch(-241.5,9.5,241.5,82.5,.143)
  patch(-52,-168.5,52,-23.5,.124,9)
  patch(-58,-23.1,58,14.9,13.108,7)
  surface.end()
}

// The close paving is built stone by stone. Top surfaces have independent
// UVs into the four calibrated slab samples. The sides form the chamfer
// between stones, including on the convex bridge deck.
function slab(surface,l,f,r,b,level,seed) {
  const h=level(f),t=level(b)
  const p=[[l+.012,h,f+.012],[l+.012,t,b-.012],[r-.012,t,b-.012],[r-.012,h,f+.012]]
  const u=(seed&1)*.5, v=(seed&2)*.25
  const chart=[[u+.004,v+.004],[u+.004,v+.496],[u+.496,v+.496],[u+.496,v+.004]]
  if(seed&4)chart.reverse()
  surface.face(p,chart,.94+.077*variation(l,b))
  for(let j=0;j<4;j++){
    const a=p[j],q=p[(j+1)%4]
    const down=([x,y,z])=>[x+((x-l)<.04?-.012:.012),y-.016,z+((z-f)<.04?-.012:.012)]
    surface.face([down(a),down(q),q,a],[[u,v],[u+.48,v],[u+.48,v+.014],[u,v+.014]],.72)
  }
}

// Stonework at the north landing continues under all five portals.
function approaches(textures) {
  const apron=batch(textures,'paving','ground',.91)
  for(let i=-27;i<27;i++)for(let j=-24;j<38;j++) {
    const x=1.46*i
    if(j<15 && Math.abs(x)>29)continue
    slab(apron,x,j,x+1.46,j+1,()=>.169,slabSeed(i,j))
  }
  apron.end()
}

function bridge(kit,deck,posts,x,z,w,len) {
  const {box,column,quads}=kit
  const arch=[],vault=[],cap=[],rails=[]
  const height=p=>.181+1.59*(1-((p-z)*2/len)**2)
  const count=Math.round(len/2.12), pitch=len/count
  const start=z-len/2
  // There are three openings per central crossing. Their piers continue
  // below the river. Each segment has independent intrados and spandrels.
  const spans=Math.abs(x)<40?[[-5.27,2.22,.81],[0,2.62,1.24],[5.27,2.22,.81]]:[[0,4,1.16]]
  const stations=[[start,.08]]
  for(const [offset,r,h] of spans)for(let k=0;k<=18;k++) {
    const a=(k/18-.5)*Math.PI
    stations.push([z+offset+r*Math.sin(a),.08+h*Math.cos(a)])
  }
  stations.push([start+len,.08])
  const left=x-w/2,right=x+w/2
  for(let k=1;k<stations.length;k++){
    const [a,h]=stations[k-1], [b,t]=stations[k]
    if(b-a>4) {
      const split=Math.ceil((b-a)/2.05)
      stations.splice(k,0,[a+(b-a)/split,.08])
      k--
      continue
    }
    for(const u of [left,right]) {
      const d=(u===left?-1:1)*.058
      arch.push([[u,h,a],[u,t,b],[u,height(b)-.085,b],[u,height(a)-.085,a]])
      cap.push([[u+d,height(a)-.167,a],[u+d,height(b)-.167,b],
        [u+d,height(b)-.011,b],[u+d,height(a)-.011,a]])
    }
    vault.push([[left,h,a],[right,h,a],[right,t,b],[left,t,b]])
  }
  const n=Math.round(w/1.13), dz=len/(count*2)
  for(let i=0;i<n;i++)for(let k=0;k<2*count;k++) {
    const a=start+dz*k
    slab(deck,left+i*w/n,a,left+(i+1)*w/n,a+dz,height,slabSeed(i,k))
  }
  // The imperial bridge has carved dragon capitals. The adjoining bridges
  // carry tapered lotus buds on hexagonal collars.
  for(const dir of sides) {
    const u=x+dir*(w/2-.087)
    for(let i=0;i<=count;i++){
      const p=start+pitch*i, y=height(p)
      box(u,y-.077,p,.37,1.145,.369,marble,'bridge')
      box(u,y+.963,p,.39,.107,.388,0xd7cfc0,'bridge')
      const profile=x===0?
        [[.0,.169],[.06,.192],[.15,.184],[.24,.186],[.35,.193],[.514,.181],[.578,.164],[.61,0]]:
        [[.0,.151],[.082,.146],[.152,.171],[.207,.115],[.25,.179],[.313,.192],[.395,.158],[.496,.064],[.556,.032],[.563,0]]
      for(let j=0;j<10;j++)for(let k=1;k<profile.length;k++){
        function pt(a,b) {
          const ang=a*Math.PI/5,[v,r]=profile[b]
          return [u+r*Math.cos(ang),y+1.07+v,p-r*Math.sin(ang)]
        }
        const uv=(a,b)=>[a/5,profile[b][0]/profile.at(-1)[0]]
        posts.face([pt(j,k-1),pt(j+1,k-1),pt(j+1,k),pt(j,k)],
          [uv(j%5,k-1),uv(j%5+1,k-1),uv(j%5+1,k),uv(j%5,k)],x===0?1.05:1.12)
      }
      if(i===count)continue
      for(const f of [.23,.5,.77]) {
        const q=p+pitch*f
        column(u,height(q)+.47,q,.062,.292,marble,'bridge')
        column(u,height(q)+.696,q,.109,.112,marble,'bridge')
      }
      for(const [low,high,r] of [[.0,.096,.159],[.096,.482,.098],[.482,.526,.134],
        [.786,.832,.101],[.832,.928,.138]]) {
        const point=(side,p,h)=>[u+r*side,height(p)+h,p]
        for(const s of sides)rails.push([point(s,p,low),point(s,p+pitch,low),
          point(s,p+pitch,high),point(s,p,high)])
        rails.push([point(-1,p,high),point(1,p,high),point(1,p+pitch,high),point(-1,p+pitch,high)])
      }
    }
  }
  for(const face of arch)deck.face(face,face.map(([,y,z])=>[z/4,y/3]),.84)
  quads(vault,0x696254,'bridge')
  quads(cap,marble,'bridge')
  quads(rails,marble,'bridge')
}

export function gatePaving(kit,textures) {
  squares(kit,textures)
  approaches(textures)
  const deck=batch(textures,'paving','bridge',.91)
  const posts=batch(textures,'post','bridge',.78)
  for(const span of crossings)bridge(kit,deck,posts,...span)
  deck.end()
  posts.end()
}
