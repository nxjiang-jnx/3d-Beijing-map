import * as T from 'three'

// Lake, moat and pool heights in this scene differ by less than 16 cm.
// The mirror pass uses a common datum. Only solid objects above it are
// drawn. Reuse its texture until the next settled camera or tile change.
const datum=.075
const eye=new T.PerspectiveCamera()
const buffer=new T.WebGLRenderTarget(1,1,{depthBuffer:true})
const shared={
  bjMirror:{value:buffer.texture},
  bjProject:{value:new T.Matrix4()},
  bjReflect:{value:0}
}
const up=new T.Vector3(0,1,0)
const clip=new T.Plane(up,-datum)
const plane=new T.Vector4(),corner=new T.Vector4()
const frustum=new T.Frustum()

export function waterFinish(material){
  material.roughness=.29
  material.metalness=.08
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,shared)
    shader.vertexShader='varying vec3 bjSurface;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nbjSurface=(modelMatrix*vec4(transformed,1.)).xyz;')
    shader.fragmentShader=`
      varying vec3 bjSurface;
      uniform mat4 bjProject;
      uniform sampler2D bjMirror;
      uniform float bjReflect;
    `+shader.fragmentShader.replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      // Two directions of short wind ripples, fixed to the lake in metres.
      vec2 p=bjSurface.xz;
      float footprint=max(length(dFdx(p)),length(dFdy(p)));
      vec2 rough=sin(vec2(dot(p,vec2(3.59,8.21)),dot(p,vec2(5.21,-3.31)))+
        1.6*sin(p.yx*1.9))*(1.-smoothstep(.08,.46,footprint));
      vec2 slope=rough*.56+sin(vec2(p.x*.82+p.y*2.45,p.y*2.13-p.x*.56)+
        sin(p.yx*.47)*2.)*(1.-smoothstep(.27,1.5,footprint));
      normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y)*.045);
    `).replace('#include <opaque_fragment>',`
      if(bjReflect>0.){
        vec4 mirror=bjProject*vec4(bjSurface,1.);
        vec2 uv=.5+.5*mirror.xy/mirror.w;
        float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
        vec2 ripple=slope*vec2(.002,.005);
        vec3 sceneLight=texture2D(bjMirror,uv+ripple).rgb;
        float grazing=1.-clamp(normalize(cameraPosition-bjSurface).y,0.,1.);
        float f=.16+.61*grazing*grazing;
        outgoingLight=mix(outgoingLight*.81,sceneLight,f*bjReflect*smoothstep(.0,.04,edge));
      }
      #include <opaque_fragment>
    `)
  }
}

export function clearMirror(){
  shared.bjReflect.value=0
}

export function mirrorWater(renderer,scene,camera,distance){
  clearMirror()
  if(distance>1100 || camera.position.y<datum+.5)return
  camera.updateMatrixWorld()
  frustum.setFromProjectionMatrix(shared.bjProject.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  const water=[]
  scene.traverseVisible(m=>{
    if(m.isMesh && m.userData.kind==='water')water.push(m)
  })
  if(!water.some(m=>frustum.intersectsObject(m)))return

  eye.copy(camera,false)
  eye.position.y=2*datum-camera.position.y
  eye.up.copy(up).applyQuaternion(camera.quaternion).reflect(up).negate()
  const look=camera.getWorldDirection(new T.Vector3()).reflect(up)
  eye.lookAt(look.add(eye.position))
  // Overscan keeps the outer pixels covered after refraction offsets.
  eye.zoom*=.9
  eye.updateProjectionMatrix()
  eye.updateMatrixWorld()
  // Oblique near clip in eye space. The other three rows, including the
  // projection used for sampling, are unchanged by the plane substitution.
  const local=clip.clone().applyMatrix4(eye.matrixWorldInverse)
  plane.set(local.normal.x,local.normal.y,local.normal.z,local.constant)
  corner.set(Math.sign(plane.x),Math.sign(plane.y),1,1).applyMatrix4(eye.projectionMatrixInverse)
  const scale=plane.dot(corner)
  if(scale<.0001)return
  plane.multiplyScalar(2/scale)
  const e=eye.projectionMatrix.elements
  e[2]=plane.x;e[6]=plane.y;e[10]=plane.z+1;e[14]=plane.w
  eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert()
  shared.bjProject.value.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
  const dims=renderer.getDrawingBufferSize(new T.Vector2())
  const ratio=Math.min(.64,980/Math.max(dims.x,dims.y))
  buffer.setSize(Math.max(1,Math.round(dims.x*ratio)),Math.max(1,Math.round(dims.y*ratio)))
  const target=renderer.getRenderTarget()
  try{
    for(const mesh of water)mesh.visible=false
    renderer.setRenderTarget(buffer)
    renderer.render(scene,eye)
    shared.bjReflect.value=1
  }finally{
    renderer.setRenderTarget(target)
    for(const mesh of water)mesh.visible=true
  }
}
