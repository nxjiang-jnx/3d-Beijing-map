import * as T from 'three'

// Axes used by squareKit and the palace workshop. Working in local metres
// keeps the traces vertical on walls and fixed to the paving as the view moves.
const palaceFrame=[116.390987,39.91238,.0415]
const frames={
  buildPalace:palaceFrame,
  buildJingshanPavilions:palaceFrame,
  buildJingshanNorthWest:palaceFrame,
  buildJingshanShouhuang:palaceFrame,
  buildEastJingShanNorth:palaceFrame,
  buildEastDongHua:palaceFrame,
  buildWestCore:palaceFrame,
  buildSquare:[116.3912162,39.9073,2.2*Math.PI/180],
}
const installed=new WeakMap()
let field
function weatherMap(){
  field??=new T.TextureLoader().loadAsync('./data/patina/weather.webp').then(texture=>{
    texture.wrapS=texture.wrapT=T.MirroredRepeatWrapping
    texture.anisotropy=4
    return texture
  })
  return field
}

// Opt in only known finishes. The gate textures may still be loading at
// combine time. No URL, canvas contents or state of a pending fetch is needed.
function finish(mesh,mat,site){
  const {kind}=mesh.userData
  if(!mat?.isMeshStandardMaterial||!mat.vertexColors||mat.userData.shared||mat.transparent)return
  if(frames[site]===palaceFrame){
    const id=mesh.name.split(' · ')[1]?.split('-')[0]
    if(id==='glaze')return 'glaze'
    if(id==='plaster')return 'stucco'
    if(id==='column')return 'lacquer'
    if(['panel','post','battlement','base'].includes(id))return 'marble'
    if(id==='court'||id==='path')return 'court'
    if(id==='paver'||(id==='slab'&&kind==='road'))return 'slabs'
    return
  }
  if(mesh.name==='端门 · 望柱')return 'marble'
  if(kind==='wall')return mat.map?'portal':'wall'
  if(kind==='bridge')return mat.map&&mat.roughness===.91?'slabs':'marble'
  if(kind==='roof'&&mat.map&&mat.roughness===.41)return 'glaze'
  if(kind==='ground')return mat.map?mat.bumpMap===mat.map?'slabs':'square':'axis'
}

// Distances to the actual top and foot of each separate vertical face,
// including stepped platforms, posts on slopes and elevated timberwork.
// Portal reveals use their own full-height reference in the shader.
function faceHeights(geometry){
  if(geometry.hasAttribute('ptEnds'))return
  const pos=geometry.attributes.position,ids=geometry.index?.array
  const ends=new Float32Array(2*pos.count)
  for(let i=0;i<pos.count;i++)ends[2*i]=ends[2*i+1]=pos.getY(i)
  // Detail variants share vertex attributes. Only the full-resolution
  // primitives define the physical upper/lower limits of each face.
  const full=Math.min(geometry.drawRange.count,ids?.length??pos.count)
  for(let i=0;i<full;i+=3){
    const a=ids?ids[i]:i,b=ids?ids[i+1]:i+1,c=ids?ids[i+2]:i+2
    const A=pos.getY(a),B=pos.getY(b),C=pos.getY(c)
    const low=Math.min(A,B,C),high=Math.max(A,B,C)
    for(let j=i;j<i+3;j++){
      const k=(ids?ids[j]:j)*2
      ends[k]=Math.min(ends[k],low)
      ends[k+1]=Math.max(ends[k+1],high)
    }
  }
  geometry.setAttribute('ptEnds',new T.BufferAttribute(ends,2))
}

const helpers=`
  uniform sampler2D ptField;
  uniform float ptAmount;
  varying vec3 ptPosition;
  float ptRandom(vec2 p) {
    vec3 a=fract(p.xyx*vec3(.1081,.113,.137));
    a+=dot(a,a.yzx+27.31);
    return fract((a.x+a.y)*a.z);
  }
  float ptStone(vec2 uv) {
    return texture2D(ptField,mat2(.893,.45,-.45,.893)*uv).b-.5;
  }
  float ptLime(vec2 uv) {
    return texture2D(ptField,uv).g-.5;
  }
  float ptDistance(vec2 p,vec2 size) {
    vec2 d=abs(p)-size;
    return length(max(d,0.))+min(max(d.x,d.y),0.);
  }
  // A shallow occlusion band at the sill widens inside the deep vault.
  float ptVault(float d) {
    return .24*(1.-smoothstep(-.65,1.22,d))+.62*(1.-smoothstep(-5.,.15,d));
  }
`

// Meridian Gate stucco (Commons 53670880) has pale traces running down
// from isolated parts of the coping. Keep maintained Tiananmen much cleaner.
const vertical=`
  vec3 faceN=normalize(cross(dFdx(ptP),dFdy(ptP)));
  float upright=1.-smoothstep(.48,.94,abs(faceN.y));
  float u=abs(faceN.x)>abs(faceN.z)?ptP.z:ptP.x;
  float h=ptP.y;
  float foot=max(0.,h-ptLimits.x);
  float drop=max(0.,ptLimits.y-h);
  float pat=ptStone(vec2(u*.37,h*.91)+.13);
  float dust=ptStone(vec2(u*.076,h*.203));
  float damp=0.;
  #ifdef PT_PORTAL
    bool duan=ptP.z<-100.;
    float localZ=ptP.z+(duan?189.:4.1);
    foot=max(0.,h-(duan?1.21:1.));
    drop=max(0.,(duan?12.61:11.58)-h);
    float depth=(duan?19.3:19.25)-abs(localZ);
    if(abs(ptP.x)<30.&&h<7.) ptColor*=1.-.81*smoothstep(-.02,4.6,depth);
  #endif
  #if defined(PT_STUCCO) || defined(PT_PORTAL) || defined(PT_WALL)
    float amount=1.;
    #ifdef PT_STUCCO
      if(abs(ptP.x)<72.&&ptP.z>-24.8&&ptP.z<82.6&&h<12.){
        drop=max(0.,11.79-h);
        foot=max(0.,h-1.49);
      }
    #elif defined(PT_PORTAL)
      amount=duan?.87:.53;
    #else
      // Combined walls also contain limestone sills and painted trim.
      amount=.54;
    #endif
    float red=step(1.82*ptColor.g,ptColor.r);
    float wet=clamp(1.-drop*.071,0.,1.);
    vec2 flow=vec2(u*.038+.006*dust,1.-clamp(drop*.076,0.,1.));
    float line=ptLime(flow)+.53*ptLime(flow*vec2(1.73,.69)+vec2(.29,.28));
    float streak=wet*(.32*line+.28*max(0.,line-.11));
    float chalk=amount*red*upright;
    damp=(1.-smoothstep(.02,.65+pat*.6,foot))*upright;
    float lip=1.-smoothstep(.0,.32,drop);
    ptColor*=1.+amount*(.24*dust+.12*pat)-.22*damp-.13*lip*upright;
    ptColor+=chalk*(vec3(.045,.024,.017)*wet+vec3(.22,.119,.082)*streak);
    ptRough+=chalk*(.05*line+.053*damp);
  #elif defined(PT_LACQUER)
    // The underside of the bracket and the collar interrupt a smooth
    // run of red lacquer. The exposed shaft catches a cleaner highlight.
    float collar=1.-smoothstep(.01,.42,min(foot,drop));
    float scuff=(1.-smoothstep(.13,1.09,foot))*(.38+pat);
    ptColor*=1.-.19*collar+.095*pat;
    ptColor+=vec3(.019,.009,.004)*scuff;
    ptRough+=.12*scuff-.056*(1.-collar);
  #else
    // Water splash at the low course of the Golden Water bridges and
    // capillary staining below the white marble panels (Commons 70063266).
    float line=ptLime(vec2(u*.31,.99-.32*drop));
    float span=ptLimits.y-ptLimits.x;
    float heel=1.-smoothstep(.015,min(.35,.35*span)+.02,foot);
    float seam=1.-smoothstep(.004,.092,min(foot,drop));
    float tide=(1.-smoothstep(.18,.47+.18*pat,h))*upright;
    float runoff=(1.-smoothstep(0.,1.65,drop))*line;
    damp=upright*min(.49,.20*heel+.12*seam+.34*tide);
    ptColor*=1.+.33*pat+.26*dust+.26*runoff*upright-damp;
    ptColor*=mix(vec3(1.),vec3(.99,.95,.88),damp);
    ptRough+=.057*pat+.057*damp;
    ptHeight=.0013*pat+.00048*line;
  #endif
`

// The palace chart spans eight barrel tiles. Each chart on Tiananmen
// and Duanmen spans one. Follow that chart through the curvature of each hip.
const glaze=`
  #ifdef PT_PALACE
    vec2 course=vMapUv*vec2(8.,4.);
  #else
    vec2 course=vMapUv*vec2(1.,10.);
  #endif
  vec2 footprint=fwidth(course);
  float hollow=1.-smoothstep(.14,.43,.5-abs(fract(course.x)-.5));
  hollow=mix(hollow,.56,smoothstep(.26,1.2,footprint.x));
  float lap=1.-smoothstep(.02,.056+footprint.y,abs(fract(course.y+.5)-.5));
  lap*=1.-smoothstep(.15,.73,footprint.y);
  float deposit=ptStone(ptP.xz*vec2(.136,.12))+.5*ptStone(ptP.zx*.52);
  float pits=ptStone(ptP.xz*1.77);
  float dust=clamp(.19+.57*hollow-deposit+.27*lap,0.,1.);
  ptColor*=vec3(.965,.96,.972)*(1.-.163*dust-.15*lap+.20*deposit+.09*pits);
  ptRough+=.20*dust-.088+.15*pits;
  ptHeight=.00078*pits-.0016*lap;
`

const paving=`
  vec2 plane=ptP.xz;
  float shaded=0.;
  float traffic=1.-smoothstep(.66,3.6,abs(plane.x));
  #ifdef PT_PALACE
    if(ptP.y<1.){
      float core=ptDistance(plane+vec2(1.25,11.15),vec2(69.,13.55));
      float wing=ptDistance(vec2(abs(plane.x+1.25)-51.1,plane.y-42.4),vec2(11.1,40.));
      shaded=ptVault(min(core,wing));
    }
    if(ptP.y>8.){
      float hall=ptDistance(plane-vec2(1.4,-390.6),vec2(33.23,19.84));
      shaded=.32*(1.-smoothstep(-.3,1.42,hall));
    }
  #else
    if(ptP.y<1.){
      float gate=ptDistance(plane+vec2(0.,4.1),vec2(59.8,19.25));
      float duan=ptDistance(plane-vec2(4.25,-189.),vec2(58.85,19.3));
      shaded=ptVault(min(gate,duan));
    }
  #endif
  #if defined(PT_COURT) || defined(PT_SQUARE) || defined(PT_AXIS)
    #ifdef PT_AXIS
      vec2 unit=plane/vec2(1.48,1.08);
      bool walk=plane.y<=-208.&&abs(plane.x)<=5.22;
      bool vault=abs(plane.y+189.)<20.&&abs(plane.x)<28.5;
      if(!(walk||vault)||ptP.y<.085||ptP.y>.15)ptStrength=0.;
    #elif defined(PT_SQUARE)
      vec2 unit=vMapUv*vec2(8.,12.);
    #else
      vec2 unit=vMapUv;
    #endif
    vec2 dx=dFdx(unit),dy=dFdy(unit);
    #ifdef PT_COURT
      unit.x+=.5*mod(floor(unit.y),2.);
    #endif
    vec2 id=floor(unit),uv=fract(unit);
    float seed=ptRandom(id);
    vec2 cell=floor(vec2(seed,ptRandom(id.yx+27.3))*2.);
    vec2 chart=(cell+.024+.952*uv)*.5;
    float surface=textureGrad(ptField,chart,dx*.476,dy*.476).r-.5;
    vec2 footprint=abs(dx)+abs(dy);
    float focus=1.-smoothstep(.16,.67,max(footprint.x,footprint.y));
    vec2 edgeDist=.5-abs(uv-.5);
    float rim=min(edgeDist.x,edgeDist.y);
    float chips=(1.-smoothstep(.008,.09,rim))*focus;
    #ifdef PT_COURT
      float relief=.94;
      ptColor*=.83+.32*seed;
    #else
      float relief=.44;
      ptColor*=.95+.09*seed;
    #endif
    ptColor*=1.+relief*(.75*surface*focus-chips*(.114-.57*surface));
    ptRough+=.1*chips-.068*surface;
    ptHeight=relief*(.0035*surface*focus-.006*chips);
  #endif
  float stone=ptStone(plane*.23)+.52*ptStone(plane.yx*.91);
  float exposure=ptStone(plane*.033);
  ptColor*=1.+.265*stone+.30*exposure;
  ptColor*=vec3(.963,.978,1.025)*(1.-shaded);
  #ifdef PT_PALACE
    float grey=dot(ptColor,vec3(.213,.715,.072));
    ptColor=mix(ptColor,vec3(grey),.29);
  #endif
  ptRough+=.118*stone-.09*traffic;
  ptHeight+=.0014*stone;
`

// Surface-gradient bump mapping in metres. Apply after the original
// photographic bump. Fade the relief out below its resolvable pixel scale.
const relief=`
  #include <normal_fragment_maps>
  {
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    vec3 X=cross(dy,normal),Y=cross(normal,dx);
    float det=dot(dx,X);
    vec3 gradient=(dFdx(ptHeight)*X+dFdy(ptHeight)*Y)*sign(det)/max(abs(det),1.e-9);
    float fade=1.-smoothstep(.06,.32,max(length(dx),length(dy)));
    normal=normalize(normal-gradient*(fade*ptAmount));
  }
`

function install(mesh,mat,type,site,map,amount){
  const [lon,lat,theta]=frames[site]
  const origin=new T.Vector4((lon-116.3908)*85500,(39.914-lat)*111034,Math.cos(theta),Math.sin(theta))
  const program=type==='glaze'?glaze:['court','slabs','square','axis'].includes(type)?paving:vertical
  const heights=program===vertical
  if(heights)faceHeights(mesh.geometry)
  const previous=mat.onBeforeCompile
  // Capture the original cache key first. The default Three.js key also
  // includes onBeforeCompile, e.g. the Palace Museum stone atlas callback.
  const key=mat.customProgramCacheKey()
  const strength={value:amount}
  installed.set(mat,{strength,heights})
  mat.customProgramCacheKey=()=>key+'|patina|'+site+'|'+type
  mat.onBeforeCompile=function(shader,renderer){
    previous.call(this,shader,renderer)
    shader.uniforms.ptField={value:map}
    shader.uniforms.ptFrame={value:origin}
    shader.uniforms.ptAmount=strength
    shader.vertexShader=`
      uniform vec4 ptFrame;
      varying vec3 ptPosition;
      ${heights?'attribute vec2 ptEnds; varying vec2 ptLimits;':''}
    `+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec3 ptWorld=(modelMatrix*vec4(transformed,1.)).xyz;
      vec2 ptAxis=ptWorld.xz-ptFrame.xy;
      ptPosition=vec3(ptFrame.z*ptAxis.x-ptFrame.w*ptAxis.y, ptWorld.y,
                      ptFrame.w*ptAxis.x+ptFrame.z*ptAxis.y);
      ${heights?'ptLimits=ptEnds;':''}
    `)
    shader.fragmentShader=`
      #define PT_${type.toUpperCase()}
      ${frames[site]===palaceFrame?'#define PT_PALACE':''}
      ${heights?'varying vec2 ptLimits;':''}
      ${helpers}
    `+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      float ptHeight=0.;
      {
        vec3 ptP=ptPosition,ptColor=diffuseColor.rgb;
        float ptStrength=ptAmount,ptRough=roughnessFactor;
        ${program}
        diffuseColor.rgb=mix(diffuseColor.rgb,max(vec3(0.),ptColor),ptStrength);
        roughnessFactor=mix(roughnessFactor,clamp(ptRough,.16,1.),ptStrength);
        if(ptStrength==0.)ptHeight=0.;
      }
    `)
    if(program===paving||program===glaze||type==='marble')
      shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',relief)
  }
  mat.needsUpdate=true
}

export async function applyPatina(group,site,amount=1){
  if(!frames[site]||typeof document==='undefined')return
  const map=await weatherMap()
  group.traverse(mesh=>{
    if(!mesh.isMesh)return
    const mat=mesh.userData.base
    const current=installed.get(mat)
    if(current){
      // The shader is shared between cells, but vertical limits belong to
      // each geometry. Do not inherit the first cell's vertex attributes.
      if(current.heights)faceHeights(mesh.geometry)
      current.strength.value=amount
      return
    }
    const type=finish(mesh,mat,site)
    if(type)install(mesh,mat,type,site,map,amount)
  })
}
