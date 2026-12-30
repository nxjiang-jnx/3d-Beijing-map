import * as T from 'three'
import {uncompressed} from './data.js'
import {pendingMap} from './surfaces.js'

// CC0 models and CC BY cypress photography are credited in /data/vegetation/sources.json.
const root = './data/vegetation/'
const forms = ['shade', 'broadleaf', 'small', 'pine', 'fir', 'cypress']
const plane = new T.PlaneGeometry(1.25, 1.25)
const loader = new T.TextureLoader()
const library = new Map()
let ready
let onLoad
let canLoadDetails
const treeColor = new T.Color(0x4c975e)

// Pick an orthographic snapshot of the source model in tree-local coordinates.
// The selected plane rotates about the trunk, including when viewed from above.
// A shadow pass selects its own view towards the light, using the same cutout.
const chooseView = `
  vec3 toEye = isOrthographic
    ? vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2])
    : cameraPosition - instanceMatrix[3].xyz;
  mat3 axes = mat3(instanceMatrix);
  vec3 ray = normalize((toEye * axes) / vec3(dot(axes[0],axes[0]),
                                           dot(axes[1],axes[1]), dot(axes[2],axes[2])));
  float az = floor(atan(ray.x,ray.z + 1.e-7)*4./PI + .5);
  float pitch = asin(clamp(ray.y,0.,1.));
  float el = clamp(floor(pitch*6./PI + .5),0.,3.);
  float a = az * PI * .25;
  float e = el * PI / 6.;
  vec3 right = vec3(cos(a),0.,-sin(a));
  // A horizontal card pivoted at the trunk foot sinks into the ground.
  // Above 60 degrees follow the eye continuously. By the 75 degree atlas
  // change both views share the same plane centred halfway up the tree.
  float tilt = el >= 2. ? max(PI/3.,pitch) : e;
  vec3 up = vec3(-sin(a)*sin(tilt),cos(tilt),-cos(a)*sin(tilt));
  float pivot = .5 * (1. - smoothstep(PI/3.,5.*PI/12.,pitch));
  vec3 cardCenter = pivot * (cos(tilt)*up - vec3(0.,1.,0.));
  vMapUv = (vec2(mod(az,8.),3.-el) + uv) / vec2(8.,4.);
`

function solidClass(shader) {
  // Retain the alpha-tested contour in semantic mode, without instance tint.
  shader.uniforms.treeColor = {value:treeColor}
  shader.fragmentShader = 'uniform vec3 treeColor;\n' + shader.fragmentShader
    .replace('#include <color_fragment>', 'diffuseColor.rgb = treeColor;')
}

function materialSet(map) {
  const params = {map, alphaTest: .18}
  const base = new T.MeshLambertMaterial(params)
  const semantic = new T.MeshBasicMaterial(params)
  const depth = new T.MeshDepthMaterial({...params, depthPacking:T.RGBADepthPacking})
  for (const material of [base, semantic, depth]) {
    material.shadowSide = T.DoubleSide
    material.onBeforeCompile = shader => {
      shader.vertexShader = 'varying vec2 trunkUv;\n' + shader.vertexShader
        .replace('#include <uv_vertex>', '#include <uv_vertex>\n' + chooseView)
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(.5*position.x*right + vec3(0.,1.,0.));')
        .replace('#include <begin_vertex>',
          'trunkUv = vec2(position.x, position.y + .5*cos(e));\n' +
          'vec3 transformed = position.x*right + position.y*up + cardCenter;')
      // Preserve the coverage of sub-pixel trunks in the lower mip levels.
      shader.fragmentShader = 'varying vec2 trunkUv;\n' + shader.fragmentShader.replace(
        '#include <map_fragment>', `#include <map_fragment>
        float stem = (1. - smoothstep(.035,.11,abs(trunkUv.x))) *
                     (1. - smoothstep(.26,.52,trunkUv.y)) * step(-.012,trunkUv.y);
        diffuseColor.a *= 1. + stem*2.6;`)
      if (material === semantic) solidClass(shader)
    }
    material.customProgramCacheKey = () => 'canopy-' + material.type
  }
  return {geometry:plane, base, semantic, depth}
}

function unpack(data) {
  let offset = 0
  function read() {
    const [nv,ni] = new Uint32Array(data,offset,2)
    offset += 8
    const attrs = new Float32Array(data,offset,nv*5)
    offset += 20*nv
    const indices = new Uint16Array(data,offset,ni)
    offset += 2*ni+2*(ni%2)
    return {attrs, indices}
  }
  function geometry(parts, leaves=false) {
    const nv = parts.reduce((s,p)=>s+p.attrs.length/5,0)
    const ni = parts.reduce((s,p)=>s+p.indices.length,0)
    const pos = new Float32Array(nv*3), uv = new Float32Array(nv*2)
    const idx = new Uint16Array(ni)
    let v=0, t=0
    for (const {attrs,indices} of parts) {
      for (const i of indices) idx[t++] = v+i
      for (let i=0; i<attrs.length; i+=5,v++) {
        pos[3*v]=attrs[i]; pos[3*v+1]=attrs[i+1]; pos[3*v+2]=attrs[i+2]
        uv[2*v]=attrs[i+3]; uv[2*v+1]=attrs[i+4]
      }
    }
    const g = new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(pos,3))
    g.setAttribute('uv',new T.BufferAttribute(uv,2))
    g.setIndex(new T.BufferAttribute(idx,1))
    g.computeVertexNormals()
    if (leaves) {
      // Bend the normals out of the crown for the soft response of a leaf cluster.
      const n = new T.Vector3(), normals=g.attributes.normal
      for (let i=0; i<nv; i++) {
        n.fromBufferAttribute(normals,i).multiplyScalar(.17)
        n.x+=pos[3*i]; n.y+=.25+pos[3*i+1]*.6; n.z+=pos[3*i+2]
        n.normalize().toArray(normals.array,3*i)
      }
    }
    return g
  }
  return [geometry([read(),read()]),geometry([read()],true)]
}

function closeMaterial(geometry, map, leaves) {
  map.flipY = false
  map.colorSpace = T.SRGBColorSpace
  if (!leaves) map.wrapS = map.wrapT = T.RepeatWrapping
  const params = {map,side:T.DoubleSide,alphaTest:leaves ? .32 : 0}
  const base = leaves ? new T.MeshLambertMaterial(params) : new T.MeshStandardMaterial({...params,roughness:.9})
  const semantic = new T.MeshBasicMaterial(params)
  semantic.onBeforeCompile = solidClass
  if (leaves) {
    base.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>',
        '#include <normal_fragment_begin>\nnormal *= faceDirection;')
    }
  }
  return {geometry,base,semantic}
}

function loadDetail(asset) {
  const url = root + asset.name
  return asset.job ??= Promise.all([
    fetch(url + '.bin.gz').then(r => {
      if (!r.ok) throw Error('Tree mesh ' + r.status)
      return uncompressed(r)
    }),
    loader.loadAsync(url + '-bark.webp'),
    loader.loadAsync(url + '-leaves.webp')
  ]).then(([data,bark,leaves]) => {
    const [a,b] = unpack(data)
    asset.detail = [closeMaterial(a,bark,false),closeMaterial(b,leaves,true)]
    onLoad?.(true)
  }).catch(error => console.warn('Using tree atlas for ' + asset.name, error))
}

export function initVegetation(invalidate,canRefine=()=>true,start) {
  onLoad = invalidate
  canLoadDetails = canRefine
  return ready ??= Promise.all(forms.map(async name => {
    // Register all six species before yielding. Early tile assembly then
    // uses the same deterministic species selection as a settled frame.
    // The transparent atlas placeholder is shared by all three passes.
    const {texture:map,load}=pendingMap(root + name + '.webp',[0,0,0,0])
    map.colorSpace = T.SRGBColorSpace
    const asset = {...materialSet(map),name}
    library.set(name, asset)
    if(start)await start
    if(!await load())return
    if (onLoad) onLoad(true)
    else await loadDetail(asset)
  }))
}

function createMesh(asset, count) {
  const mesh = new T.InstancedMesh(asset.geometry, asset.base, count)
  mesh.customDepthMaterial = asset.depth
  mesh.userData = {kind:'tree', base:asset.base, semantic:asset.semantic}
  mesh.castShadow = mesh.receiveShadow = true
  mesh.raycast = () => {}
  return mesh
}

function formFor(species, h, r, seed) {
  if (species === 'broadleaf') return seed < .68 ? 'shade' : 'broadleaf'
  if (library.has(species)) return species
  if (r/h < .25) return seed < .32 ? 'cypress' : seed < .51 ? 'fir' : 'small'
  if (seed < .17) return 'pine'
  if (seed < .37) return 'small'
  return seed < .55 ? 'broadleaf' : 'shade'
}

// Repartition only when a tree crosses a LOD boundary. The original point buffers
// stay immutable so camera motion, tile reloads and mode changes preserve variation.
function levelOfDetail(trees, far, asset, items) {
  const capacity = Math.min(12,items.length)
  let matrices,colors
  far.computeBoundingBox()
  far.computeBoundingSphere()
  const last = new T.Vector3(Infinity,0,0)
  let close, previous = new Set()
  function copy(mesh, index, src) {
    mesh.instanceMatrix.array.set(matrices.subarray(src*16,src*16+16), index*16)
    mesh.instanceColor.array.set(colors.subarray(src*3,src*3+3),index*3)
  }
  return camera => {
    const eye = camera.position
    if (!previous.size && far.boundingBox.distanceToPoint(eye)>85) return
    if (!asset.detail && (asset.job || !canLoadDetails())) return
    if (last.distanceToSquared(eye)<.25) return
    last.copy(eye)
    const near = []
    for (let i=0; i<items.length; i++) {
      const [x,y,z,h] = items[i]
      const d = (eye.x-x)**2 + (eye.y-y-h*.5)**2 + (eye.z-z)**2
      const range = Math.min(75,Math.max(20,h*5))
      if (d >= range*range*(previous.has(i)?1.18:1)) continue
      // A kilometre-wide batch may contain the eye while every individual
      // tree is far away. Only request a mesh on a real LOD transition.
      if (!asset.detail) {
        last.set(Infinity,0,0) // Re-evaluate the same eye after the async load.
        loadDetail(asset)
        return
      }
      near.push({i,d})
    }
    if (near.length>capacity) near.sort((a,b)=>a.d-b.d).length=capacity
    if (near.length===previous.size && near.every(({i})=>previous.has(i))) return
    previous = new Set(near.map(p=>p.i))
    // Keep an immutable copy only for batches that actually repartition.
    matrices ??= far.instanceMatrix.array.slice()
    colors ??= far.instanceColor.array.slice()
    if (!close) close=asset.detail.map((part,i)=>{
      const mesh=createMesh(part,capacity)
      mesh.name=asset.name+(i?'-leaves':'-bark')
      mesh.frustumCulled=false
      mesh.setColorAt(0,treeColor)
      mesh.visible=far.visible
      if (far.material===far.userData.semantic) mesh.material=part.semantic
      trees.add(mesh)
      return mesh
    })
    let n=0
    for (let i=0; i<items.length; i++) if (!previous.has(i)) copy(far,n++,i)
    far.count=n
    for (const mesh of close) {
      mesh.count=near.length
      near.forEach(({i},j)=>copy(mesh,j,i))
    }
    for (const mesh of [far,...close]) {
      mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true
    }
  }
}

export function addVegetation(group, points) {
  if (!points.length || !library.size) return
  const batches = new Map()
  for (const [x,y,z,h,r,species] of points) {
    if (!(h > 0 && r > 0 && Number.isFinite(x+y+z+h+r))) continue
    const hash = Math.sin(x*12.9898 + z*78.233)*43758.5453
    const seed = hash-Math.floor(hash)
    const name = formFor(species,h,r,seed)
    if (!batches.has(name)) batches.set(name,[])
    batches.get(name).push([x,y,z,h,r,seed])
  }
  const trees = new T.LOD()
  trees.name = 'vegetation'
  trees.userData.vegetation = true
  trees.raycast = () => {}
  const obj = new T.Object3D(), color = new T.Color()
  const updates = []
  for (const [name, items] of batches) {
    const mesh = createMesh(library.get(name),items.length)
    mesh.name = name
    for (let i=0; i<items.length; i++) {
      const [x,y,z,h,r,seed] = items[i]
      obj.rotation.y = seed*127.31
      obj.position.set(x,y+h*.497,z)
      obj.scale.set(r/.36,h,r/.36)
      obj.updateMatrix()
      const light = .87 + .34*(seed*37 % 1)
      mesh.setMatrixAt(i,obj.matrix)
      mesh.setColorAt(i,color.setRGB(.92+.23*(seed*11%1),1,.94+.1*(seed*5%1)).multiplyScalar(light))
    }
    trees.add(mesh)
    updates.push(levelOfDetail(trees,mesh,library.get(name),items))
  }
  trees.update = camera => { for (const update of updates) update(camera) }
  group.add(trees)
  return trees
}

export function disposeVegetation(group) {
  // Geometry and materials are shared by every tile, only instance buffers expire.
  for (const trees of [...group.children]) {
    if (!trees.userData.vegetation) continue
    trees.traverse(mesh => { if (mesh.isInstancedMesh) mesh.dispose() })
    trees.removeFromParent()
  }
}
