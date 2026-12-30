import * as T from 'three'
import {gateArchitecture} from './gateArchitecture.js'
import {gatePaving} from './gatePaving.js'

// The south face uses rectified photographic measurements and materials.
// Source, licensing and transformation details in tools/assets/gate.py and
// /data/gate/credits.txt. Positions below are in squareKit's local metres.
const sides = [-1, 1]
const white = 0xddd2ba, brass = 0xc49451
const depth = 19.25
const portals = [[-24.88,1.86,2.38],[-13.9,2.16,2.69],[0,2.625,3.02],[13.9,2.16,2.69],[24.88,1.86,2.38]]

export function gateMaterials(ctx, kit) {
  const maps = new Map(), materials = new Map()
  const loader = typeof document==='undefined' ? null : new T.TextureLoader()
  function material(name, roughness=.87, color=0xffffff) {
    const key = name + '/' + color + '/' + roughness
    if(materials.has(key))return materials.get(key)
    if(loader && !maps.has(name)) {
      const map = loader.load('./data/gate/'+name+'.webp',()=>ctx.invalidate?.())
      map.colorSpace = T.SRGBColorSpace
      map.anisotropy = 8
      if(['plaster','paving','square'].includes(name))map.wrapS=map.wrapT=T.RepeatWrapping
      maps.set(name,map)
    }
    const mat = new T.MeshStandardMaterial({map:maps.get(name)??null, roughness, color, side:T.DoubleSide})
    if(loader && name==='square') {
      mat.bumpMap=loader.load('./data/gate/square-relief.webp',()=>ctx.invalidate?.())
      mat.bumpMap.wrapS=mat.bumpMap.wrapT=T.RepeatWrapping
      mat.bumpMap.anisotropy=4
      mat.bumpScale=.088
    }
    if(['post','paving','plaster','gable'].includes(name)) {
      mat.bumpMap=mat.map
      mat.bumpScale=name==='post'||name==='gable'?.074:.023
    }
    materials.set(key,mat)
    return mat
  }
  function mesh(g,mat,kind,x,y,z) {
    const m=kit.add(g,0xffffff,kind,x,y,z)
    m.material=mat
    return m
  }
  return {material,mesh}
}

// Extrude all five openings through the full depth. The shoulders of the
// platform taper in cross section. Keep the arch reveals continuous all
// the way through to the north courtyard.
function podium({box,add,rail}, {mesh,material}, z) {
  const shape=new T.Shape()
  shape.moveTo(-59.8,0)
  let last=-59.8
  function courses(left,right) {
    const x=(left+right)/2, w=right-left
    for(const sign of sides) {
      for(const [y,h,d,c] of [[0,.31,.37,0xbeb49f],[.31,.19,.29,0xd4c6af],
        [.5,.30,.21,0xbfb7a7],[.8,.12,.31,white],[.92,.08,.2,0xcfbca4]])
        box(x,y,z+sign*depth,w,h,d,c,'wall')
      for(let i=1;i<w/1.8;i++)box(left+i*1.8,.5,z+sign*(depth+.106),.016,.30,.012,0x807664,'wall')
    }
  }
  for(const [x,r,spring] of portals) {
    shape.lineTo(x-r,0)
    shape.lineTo(x-r,spring)
    shape.absarc(x,spring,r,Math.PI,0,true)
    shape.lineTo(x+r,0)
    courses(last,x-r)
    last=x+r
    // A recessed barrel vault, with a moulded red lip at either end.
    for(const sign of sides) {
      const arch=new T.Shape()
      arch.moveTo(-r-.082,0)
      arch.lineTo(-r-.082,spring)
      arch.absarc(0,spring,r+.082,Math.PI,0,true)
      arch.lineTo(r+.082,0)
      arch.lineTo(r,0)
      arch.lineTo(r,spring)
      arch.absarc(0,spring,r,0,Math.PI,false)
      arch.lineTo(-r,0)
      arch.closePath()
      const g=new T.ExtrudeGeometry(arch,{depth:.09,bevelEnabled:false,curveSegments:24})
      add(g,0x8a362e,'wall',x,0,z+sign*depth-.045)
    }
    for(const side of sides) {
      box(x+side*(r-.08),.11,z,.18,.45,2*depth,0x817462,'wall')
      box(x+side*(r-.09),.56,z,.21,.09,2*depth,0xac9e8c,'wall')
    }
  }
  courses(last,59.8)
  shape.lineTo(59.8,0)
  shape.lineTo(58.1,13.05)
  shape.lineTo(-58.1,13.05)
  shape.closePath()
  const g=new T.ExtrudeGeometry(shape,{depth:2*depth,bevelEnabled:false,curveSegments:24})
  const {position:p,normal:n,uv}=g.attributes
  const tones=[]
  for(let i=0;i<p.count;i++) {
    const front=Math.abs(n.getZ(i))>.95
    const inside=!front && Math.abs(p.getX(i))<30 && p.getY(i)<7
    uv.setXY(i,(front?p.getX(i):p.getZ(i))/6,p.getY(i)/6)
    const f=inside?.22+.5*Math.exp(-Math.min(p.getZ(i),2*depth-p.getZ(i))/2):1
    tones.push(f,f,f)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(tones,3))
  const plaster=material('plaster')
  plaster.vertexColors=true
  mesh(g,plaster,'wall',0,0,z-depth)
  for(const sign of sides) {
    for(const [y,h,d,c] of [[11.58,.18,.19,0xf1e5d1],[11.76,1.13,.13,0x978979],
      [12.89,.14,.24,0xce8238],[13.03,.075,.31,0xf4d3a3]]) {
      box(0,y,z+sign*depth,116.6,h,d,c,'wall')
      box(sign*58.15,y,z,d,h,2*depth,c,'wall')
    }
    box(0,13.08,z+sign*(depth-.86),83,.28,1.33,0x41492a,'wall')
    rail(0,13.05,z+sign*(depth-2.24),78,39,false,'wall')
    rail(sign*39,13.05,z,34,17,true,'wall')
  }
  box(0,13.04,z,116,.035,38.36,0x8e8479,'ground')
}

function portrait({box},{mesh,material},face) {
  // Measurements of the physical frame and visible picture are 5 × 6.4
  // and 4.4 × 5.8 metres. Carry the photograph's frame across the rolled
  // lip, inset bevel, inner liner and the flat portrait in the same UVs.
  const y=9.18
  box(0,y-3.2,face+.24,4.99,6.4,.47,0x906738)
  const g=new T.BufferGeometry(), p=[], uv=[], indices=[]
  const rings=[[2.5,3.2,.47,.004],[2.475,3.175,.51,.009],
    [2.437,3.137,.525,.018],[2.412,3.112,.497,.023],
    [2.226,2.926,.462,.065],[2.2,2.9,.435,.071]]
  for(const [i,[w,h,z,u]] of rings.entries()) {
    for(const [j,[dx,dy]] of [[-1,-1],[1,-1],[1,1],[-1,1]].entries()) {
      p.push(dx*w,dy*h,z)
      uv.push(.5+dx*(.5-u),.5+dy*(.5-u*5/6.4))
      if(i) {
        const a=4*i+j, b=4*i+(j+1)%4
        indices.push(a-4,b-4,b, a-4,b,a)
      }
    }
  }
  const start=4*(rings.length-1)
  indices.push(start,start+1,start+2,start,start+2,start+3)
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices)
  const flat=g.toNonIndexed()
  flat.computeVertexNormals()
  const mat=material('portrait',.92)
  mat.emissive.setRGB(.16,.18,.2)
  mat.emissiveMap=mat.map
  mesh(flat,mat,'building',0,y,face+.06)
}

function signs(ctx,{box},{mesh,material},face) {
  const lettering = typeof document==='undefined' ? null : fetch('./data/gate/letters.json').then(res=>{
    if(!res.ok)throw Error('Gate lettering '+res.status)
    return res.json()
  })
  for(const side of sides) {
    const x=side*25.52, y=9.43, key=side<0?'west':'east'
    box(x,y-1.5,face+.238,30,3,.44,0x7c3b22)
    box(x,y-1.34,face+.465,29.68,2.68,.045,0xa3191b)
    for(const sign of sides) {
      box(x,y-.112+sign*1.388,face+.515,30,.224,.106,0xe8be74)
      box(x+sign*14.886,y-1.277,face+.515,.228,2.554,.106,0xe8be74)
      box(x,y-.019+sign*1.473,face+.576,30,.038,.024,0xffdc92)
      box(x+sign*14.97,y-1.451,face+.576,.038,2.902,.024,0xffdc92)
    }
    if(!lettering)continue
    // Hold the mesh across the async fetch so the semantic material and its
    // registered base survive a mode switch while the paths are in flight.
    const m=mesh(new T.BufferGeometry(),material(key,.47),'building',x,y,face+.493)
    lettering.then(paths=>{
      function points(ring) {
        return ring.map(([u,v])=>new T.Vector2(u/500-15,1.5-v/500))
      }
      const shapes=paths[key].map(([outer,...holes])=>{
        const s=new T.Shape(points(outer))
        s.holes=holes.map(ring=>new T.Path(points(ring)))
        return s
      })
      const g=new T.ExtrudeGeometry(shapes,{depth:.085,bevelThickness:.011,bevelSize:.009,bevelSegments:1})
      const {position:p,uv}=g.attributes
      for(let i=0;i<p.count;i++)uv.setXY(i,.5+p.getX(i)/30,.5+p.getY(i)/3)
      m.geometry.dispose()
      m.geometry=g
      ctx.invalidate?.(true)
    }).catch(e=>console.error(e))
  }
}

function emblem({box},{mesh,material},z) {
  // Outline includes the red ribbons and wheel. The wheat ring and the
  // creases on each of the five star facets rise from the metal escutcheon.
  const shape=new T.Shape()
  shape.moveTo(-.718,-.697)
  shape.absarc(0,0,1,Math.PI*1.245,-.245*Math.PI,true)
  for(const [x,y] of [[.77,-1.062],[.52,-1.205],[.44,-1.205],[.44,-1.166],
    [.26,-1.205],[0,-1.22],[-.26,-1.205],[-.44,-1.166],[-.44,-1.205],[-.52,-1.205],[-.8,-1.062]])
    shape.lineTo(x,y)
  shape.closePath()
  const g=new T.ExtrudeGeometry(shape,{depth:.11,bevelEnabled:false,curveSegments:48})
  const p=[],uv=[]
  const vertex=(x,y,h)=>{
    p.push(x,y,h)
    uv.push((x+1.024)/2.055,1-(1.041-y)/2.325)
  }
  const pos=g.attributes.position
  for(let i=0;i<pos.count;i++)vertex(pos.getX(i),pos.getY(i),pos.getZ(i))
  for(let i=0;i<96;i++) {
    const ring=(j,r,h)=>vertex(r*Math.cos(j*Math.PI/48),r*Math.sin(j*Math.PI/48),h)
    for(const [r,h,s,t] of [[.748,.113,.83,.184],[.83,.184,.951,.18],[.951,.18,.998,.113]]) {
      ring(i,r,h);ring(i,s,t);ring(i+1,s,t)
      ring(i,r,h);ring(i+1,s,t);ring(i+1,r,h)
    }
  }
  for(const [cx,cy,r,angle] of [[0,.53,.219,0],[-.407,.364,.10,.04],[.377,.364,.10,-.04],
    [-.172,.12,.102,.39],[.147,.12,.102,-.39]]) {
    const tip=i=>vertex(cx+(i%2?.405:1)*r*Math.sin(angle-i*Math.PI/5),
      cy+(i%2?.405:1)*r*Math.cos(angle-i*Math.PI/5),.112)
    for(let i=0;i<10;i++){vertex(cx,cy,.112+r*.45);tip(i);tip(i+1)}
  }
  const relief=new T.BufferGeometry()
  relief.setAttribute('position',new T.Float32BufferAttribute(p,3))
  relief.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  relief.computeVertexNormals()
  box(0,23.48,z-.13,1.13,2.26,.26,brass)
  const mat=material('emblem',.51)
  mat.emissive.setRGB(.24,.26,.28)
  mat.emissiveMap=mat.map
  const m=mesh(relief,mat,'building',0,24.56,z)
  m.scale.setScalar(1.21)
}

export function gateFacade(ctx,kit,z) {
  const textures=gateMaterials(ctx,kit)
  podium(kit,textures,z)
  portrait(kit,textures,z+depth)
  signs(ctx,kit,textures,z+depth)
  gateArchitecture(kit,textures,z)
  emblem(kit,textures,z+11.37)
  gatePaving(kit,textures)
}
