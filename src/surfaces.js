import * as T from 'three'

const table = new Map()
const source = new T.TextureLoader()
const deferred=[]
let colorsReady,detailsReady
const pixels={color:[185,180,170,255],normal:[128,128,255,255],rough:[255,255,255,255]}
const layers = {paving:3,grass:3.8,asphalt:4,stone:3.3,roof:2.5,masonry:2.4,concrete:4,granite:2.6}
const tint = {
  paving: [1.66,1.79,1.97], grass:[.78,1.36,.79], asphalt:[.81,.85,.96], stone:[1.44,1.57,1.7],
  roof: [1.0,1.04,1.39], masonry:[1.19,1.53,1.97], concrete:[1.75,2.0,2.31], granite:[1.5,1.75,1.99]
}
// Keep one Texture per slot. MeshStandardMaterial.clone() shares the map
// reference, including the repeat transform, with its original material.
// Neutral pixels also keep USE_NORMALMAP and USE_ROUGHNESSMAP stable.
export function pendingMap(url,rgba){
  const headless=typeof document==='undefined'&&typeof ImageData==='undefined'
  const texture=headless?new T.DataTexture(new Uint8Array(rgba),1,1):
    new T.Texture(new ImageData(new Uint8ClampedArray(rgba),1,1))
  texture.needsUpdate=true
  async function load(){
    if(headless)return false
    const full=await source.loadAsync(url)
    // WebGL2 allocates immutable storage for the 1x1 image. Free that
    // allocation before uploading the original image at its native size.
    texture.dispose()
    texture.image=full.image
    texture.needsUpdate=true
    return true
  }
  return {texture,load}
}

export function initSurfaces(invalidate,start){
  if(colorsReady)return invalidate?colorsReady:Promise.all([colorsReady,loadSurfaceDetails()])
  const waits=[]
  for(const [name,scale] of Object.entries(layers)){
    const textures=['color','normal','rough'].map(kind=>{
      const {texture:t,load}=pendingMap('./data/materials/'+name+'_'+kind+'.jpg',pixels[kind])
      if(kind==='color')t.colorSpace=T.SRGBColorSpace
      t.anisotropy=4
      t.wrapS=t.wrapT=T.RepeatWrapping
      t.repeat.setScalar(1/scale)
      const fetchMap=()=>load().then(changed=>{if(changed)invalidate?.()})
      if(kind==='color')waits.push(start?start.then(fetchMap):fetchMap())
      else deferred.push(fetchMap)
      return t
    })
    const mat=new T.MeshStandardMaterial({
      map:textures[0],normalMap:textures[1],roughnessMap:textures[2],
      color:new T.Color(...tint[name]),side:T.DoubleSide,roughness:1,
      normalScale:new T.Vector2(.58,.58),vertexColors:true
    })
    mat.userData.shared=true
    table.set(name,mat)
  }
  colorsReady=Promise.all(waits)
  // A one-shot export has no interactive first paint to trigger refinement.
  return invalidate?colorsReady:Promise.all([colorsReady,loadSurfaceDetails()])
}

export function loadSurfaceDetails(){
  if(!colorsReady)return initSurfaces()
  return detailsReady??=Promise.all(deferred.map(load=>load()))
}
export const material=name=>table.get(name)
// Match the haze to the scene fog at the astronomical horizon. The equirectangular
// environment also lights glass, water, metal and the curved glazed tiles.
export function skyDome(texture,haze){
  const mat=new T.ShaderMaterial({
    uniforms:{dome:{value:texture},haze:{value:haze}},
    side:T.BackSide,depthWrite:false,
    vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*ray,1.)).xyww;
      }`,
    fragmentShader:`
      varying vec3 ray;
      uniform sampler2D dome;
      uniform vec3 haze;
      void main(){
        vec3 d=normalize(ray);
        vec2 uv=vec2(.5+atan(d.z,d.x)/6.2831853,.5+asin(clamp(d.y,-1.,1.))/3.14159265);
        vec3 c=texture2D(dome,uv).rgb;
        c=vec3(1.)-exp(-c*1.95);
        gl_FragColor=vec4(mix(haze,c,smoothstep(-.035,.10,d.y)),1.);
        #include <colorspace_fragment>
      }`
  })
  const mesh=new T.Mesh(new T.SphereGeometry(1,48,32),mat)
  mesh.frustumCulled=false
  mesh.renderOrder=-200
  return mesh
}
