import * as THREE from 'three'
const mix=(a,b,t)=>a+(b-a)*t
const {PI}=Math

// https://www.arup.com/projects/national-aquatics-center-water-cube/
// https://commons.wikimedia.org/wiki/File:Beijing_National_Aquatics_Centre_1.jpg
// https://commons.wikimedia.org/wiki/File:Water_Cube_2008.08-02.jpg
// The Weaire–Phelan foam starts with the eight sites of the A15 cell.
// Intersecting its three-dimensional Voronoi diagram with five planes
// keeps the same bubbles across cube corners. A spatial grid bounds the
// number of clipping operations. This omits the relaxed soap-film curves.
export function aquatics({site,at,box,finish,random,xy},group) {
  const pitch=14.75, width=177, height=31, r=width/2
  const location=[384172.55,991578.5], angle=-.0422
  const [east,south]=xy(...location)
  const buffers={roof:{p:[],col:[],idx:[]},building:{p:[],col:[],idx:[]}}
  const sites=[]
  const cell=[[0,0,0],[.5,.5,.5],[0,.5,.25],[0,.5,.75],[.5,.25,0],[.5,.75,0],[.25,0,.5],[.75,0,.5]]
  const rotation=new THREE.Euler(.347,.551,.659)
  const palette=[0x80acd8,0x90bce1,0x8fb2d9,0x88b2db,0x83afd8,0x8bb9e0]
  for(let a=-11;a<=11;a++)for(let b=-11;b<=11;b++)for(let c=-11;c<=11;c++)
    for(const [x,y,z] of cell) {
      const p=new THREE.Vector3(a+x,b+y,c+z).multiplyScalar(pitch).applyEuler(rotation)
      if(Math.abs(p.x)>r+pitch||Math.abs(p.z)>r+pitch||Math.abs(p.y)>height/2+pitch) continue
      if(Math.max(Math.abs(p.x)-r,p.y-height/2,Math.abs(p.z)-r)<-pitch) continue
      sites.push([p.x,p.y+height/2,p.z,palette[Math.floor(random()*palette.length)]])
    }
  function panel(dimX,dimY,dimZ,plane,sign,minV,maxV,minU=-r,maxU=r) {
    const grid=new Map(), candidates=[]
    const key=(i,j)=>i+j*128
    const world=(u,v,d)=>{
      const p=[]
      p[dimX]=u; p[dimY]=v; p[dimZ]=plane+sign*d
      return p
    }
    for(const p of sites){
      const u=p[dimX],v=p[dimY],d=p[dimZ]-plane
      if(Math.abs(d)>pitch*.62)continue
      const i=Math.floor(u/pitch),j=Math.floor(v/pitch),k=key(i,j)
      const q={u,v,d2:d*d,i,j,color:p[3]}
      if(!grid.has(k))grid.set(k,[])
      grid.get(k).push(q)
      candidates.push(q)
    }
    for(const center of candidates) {
      const {u,v,d2,i,j,color}=center
      let poly=[[minU,minV],[maxU,minV],[maxU,maxV],[minU,maxV]]
      for(let a=i-1;a<=i+1&&poly.length;a++)for(let b=j-1;b<=j+1&&poly.length;b++) {
        const neighbors=grid.get(key(a,b))
        if(!neighbors)continue
        for(const n of neighbors) {
          if(n===center||!poly.length)continue
          const dx=n.u-u, dy=n.v-v
          const limit=(dx*dx+dy*dy+n.d2-d2)*.5
          const offset=([x,y])=>dx*(x-u)+dy*(y-v)-limit
          const next=[]
          let last=poly.at(-1),value=offset(last)
          for(const p of poly){
            const f=offset(p)
            if((f<0)!==(value<0)) {
              const t=value/(value-f)
              next.push([mix(last[0],p[0],t),mix(last[1],p[1],t)])
            }
            if(f<=0)next.push(p)
            last=p;value=f
          }
          poly=next
        }
      }
      if(poly.length<3)continue
      const cx=poly.reduce((s,p)=>s+p[0],0)/poly.length
      const cy=poly.reduce((s,p)=>s+p[1],0)/poly.length
      const kind=dimZ===1?'roof':'building'
      const batch=buffers[kind],tone=new THREE.Color(color)
      if(dimZ===1)tone.lerp(new THREE.Color(0xd1d8e6),.55)
      // Share normals across the concentric rings of a single inflated
      // cushion. Keep a narrow recessed seam between adjacent cushions.
      const area=poly.reduce((s,[x,y],k)=>{
        const [a,b]=poly[(k+1)%poly.length]
        return s+x*b-y*a
      },0)*.5
      if(area<.03)continue
      const rise=Math.min(.65,.115*Math.sqrt(area))
      const vertex=(x,y,d,value)=>{
        batch.p.push(...world(x,y,d))
        batch.col.push(tone.r*value,tone.g*value,tone.b*value)
        return batch.p.length/3-1
      }
      const hub=vertex(cx,cy,rise,1.17)
      let inner
      for(const [f,h,light] of [[.54,.84,1.08],[.87,.46,.93],[.982,.035,.6]]){
        const ring=poly.map(([x,y])=>vertex(mix(cx,x,f),mix(cy,y,f),rise*h,light))
        for(let k=0;k<ring.length;k++){
          const j=(k+1)%ring.length
          if(inner)batch.idx.push(inner[k],ring[k],ring[j],inner[k],ring[j],inner[j])
          else batch.idx.push(hub,ring[k],ring[j])
        }
        inner=ring
      }
    }
  }
  site(...location,0,()=>{
    // The architectural envelope is 177 × 177 × 31 m. The OSM footprint
    // includes the outer ledge and reports a coarser 40 m height.
    box('ground',0xc2c2bd,0,0,0,184,.23,184)
    box('building',0x8599aa,0,.22,0,width-.04,height-.25,width-.04)
    box('roof',0x9aa8bd,0,height-.04,0,width,.035,width)
    panel(0,2,1,height,1,-r,r)
    for(const side of [-1,1]){
      panel(0,1,2,side*r,side,.78,height)
      const centre=side<0?31:0,half=side<0?15.55:19
      panel(2,1,0,side*r,side,.78,height,-r,centre-half)
      panel(2,1,0,side*r,side,5.65,height,centre-half,centre+half)
      panel(2,1,0,side*r,side,.78,height,centre+half,r)
      at(side*r,0,centre,-side*PI/2,()=>{
        box('building',0x243a4d,0,.22,.04,half*2,5.43,.16)
        box('roof',0xd1d6d9,0,5.29,1.5,2*half+1.2,.36,3.65)
        for(const s of [-1,1])box('building',0xb7c5d0,s*half,.22,1.48,.48,5.35,3.55)
        for(let j=-8;j<=8;j++)box('building',0x93a6b0,half*j/8,.23,.14,.096,5.1,.18)
        for(const h of [2.8,4.7])box('building',0x93a6b0,0,h,.15,half*2,.11,.14)
      })
    }
    for(let i=0;i<4;i++)at(0,0,0,i*PI/2,()=>{
      box('building',0x567080,0,.23,r+.015,width,.55,.11)
      box('building',0xc2cdd0,r,.23,r,.32,height-.23,.32)
      box('roof',0xd0d8d8,0,30.93,r,width,.21,.22)
    })
    for(const [x,z] of [[-74,-61],[-72,12],[-62,59],[-36,34],[6,25],[24,-57],[63,-15],[65,65]]){
      box('roof',0x7c899c,x,31,z,4.6,.83,3.7)
      box('roof',0xdfdfdd,x,31.83,z,4.74,.13,3.84)
    }
  },angle)
  finish('国家游泳中心 · 水立方')
  for(const [kind,{p,col,idx}] of Object.entries(buffers)){
    const geometry=new THREE.BufferGeometry()
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(p,3))
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(col,3))
    geometry.setIndex(idx)
    geometry.computeVertexNormals()
    const mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({
      side:THREE.DoubleSide,vertexColors:true,roughness:.235,metalness:.11,envMapIntensity:1.25
    }))
    mesh.name='国家游泳中心 · ETFE 膜枕 · '+kind
    mesh.position.set(east,0,south)
    mesh.rotation.y=-angle
    mesh.userData.kind=kind
    group.add(mesh)
  }
}

