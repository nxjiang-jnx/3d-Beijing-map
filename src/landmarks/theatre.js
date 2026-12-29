import * as T from 'three'

// The two titanium lobes share a continuous north/south skylight. The measured
// envelope comes from OSM way 4974233 and the published 212.2 × 143.64 m axes.
// Angular stations are fitted to the June BJ-3 orthophoto. Individual cut lines
// are estimates, not a fabrication schedule for the unique titanium sheets.
const A=106.1, B=71.82, H=46.32, HALF=Math.PI/2

export function shellPoint(azimuth,arc,offset=0){
  const x=A*Math.sin(azimuth)
  const z=B*Math.cos(azimuth)*Math.sin(arc)
  const y=H*Math.cos(azimuth)*Math.cos(arc)
  const nx=x/(A*A),ny=y/(H*H),nz=z/(B*B)
  const f=offset/Math.hypot(nx,ny,nz)
  return [x+nx*f,y+.36+ny*f,z+nz*f]
}
export function aperture(arc){
  const t=Math.sin(arc)**2
  return .028+.105*t+.186*t*t
}
function grid(){
  const points=[],normals=[],colors=[],indices=[]
  function patch(p,q,r,s,c){
    const i=points.length/3
    for(const pos of [p,q,r,s]){
      points.push(...pos)
      const n=new T.Vector3(pos[0]/(A*A),(pos[1]-.36)/(H*H),pos[2]/(B*B)).normalize()
      normals.push(n.x,n.y,n.z)
      colors.push(c,c,c)
    }
    // Negative-x and south quadrants use identical positions in reverse order.
    const cross=new T.Vector3().subVectors(new T.Vector3(...q),new T.Vector3(...p))
      .cross(new T.Vector3().subVectors(new T.Vector3(...s),new T.Vector3(...p)))
    if(cross.dot(new T.Vector3(p[0],p[1]-.36,p[2]))>0)indices.push(i,i+1,i+2,i,i+2,i+3)
    else indices.push(i,i+2,i+1,i,i+3,i+2)
  }
  function finish(add,x,z,name,color,roughness,metalness){
    const g=new T.BufferGeometry()
    g.setIndex(indices)
    g.setAttribute('position',new T.Float32BufferAttribute(points,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    const m=add(g,color,'roof',x,0,z)
    m.name='国家大剧院 · '+name
    m.userData.preserve=true
    m.material=new T.MeshStandardMaterial({vertexColors:true,color,metalness,roughness,
      side:T.DoubleSide,envMapIntensity:1.6})
  }
  return {patch,finish}
}

export function theatreShell(add,x,z){
  const inner=grid(),metal=grid(),glass=grid(),frame=grid()
  for(const sx of [-1,1])for(const sz of [-1,1]){
    function tile(batch,u,v,w,t,transparent,lift,tone=1){
      const pos=(a,b)=>{
        const arc=b*HALF,theta=aperture(arc)
        const az=transparent?a*theta:theta+a*(HALF-theta)
        return shellPoint(sx*az,sz*arc,lift)
      }
      batch.patch(pos(u,v),pos(w,v),pos(w,t),pos(u,t),tone)
    }
    // Recessed substrate, then physically separated titanium panels with shadow gaps.
    // Divide both halves from the crown so no longitude ever rotates with elevation.
    const rows=60,cols=76
    for(let j=0;j<rows;j++){
      const f=j/rows,g=(j+1)/rows
      for(let i=0;i<cols;i++){
        const a=i/cols,b=(i+1)/cols
        const shade=.94+.065*(.5+.5*Math.sin(i*829+j*18.71))
        tile(inner,a,f,b,g,false,-.024)
        tile(metal,a+.00009,f+.00014,b-.00009,g-.00014,false,.009,shade)
      }
    }
    // Full-width glass remains at the apex. A pair of deep extruded mullions
    // follows the two glass / titanium interfaces all the way down to the pond.
    for(let j=0;j<64;j++){
      const v=j/64,t=(j+1)/64
      const n= j<16 ? 2 : j<32 ? 3 : j<48 ? 5 : 10
      for(let i=0;i<n;i++){
        const u=i/n,w=(i+1)/n
        tile(glass,u,v,w,t,true,.002,.94+.055*Math.cos(j*13+i*31))
        const width=.055/(A*aperture(v*HALF))
        tile(frame,u-width,u===0?v:v-.00012,u+width,t,true,.075)
      }
      tile(frame,0,v-.00042,1,v+.00042,true,.072)
      const delta=.14/(A*aperture(v*HALF))
      tile(frame,1-delta,v,1+delta,t,true,.11)
      const p=(b,h)=>shellPoint(sx*aperture(b*HALF),sz*b*HALF,h)
      frame.patch(p(v,.03),p(v,.12),p(t,.12),p(t,.03),1)
    }
  }
  inner.finish(add,x,z,'板缝背衬',0x525864,.68,.22)
  metal.finish(add,x,z,'钛板',0xb1b7bf,.325,.53)
  glass.finish(add,x,z,'玻璃天窗',0x4b697b,.115,.43)
  frame.finish(add,x,z,'天窗龙骨',0x91a7b3,.33,.46)
}
