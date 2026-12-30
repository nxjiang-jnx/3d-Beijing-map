import * as T from 'three'

// Window UVs run from 0 to the number of bays and from floor K to K+1.
// Sills and jambs are modelled in 3D. Sub-pixel sash bars fade with distance.
const finish=`
  varying vec2 opening;
  varying vec3 location3d;
  float frameBar(float x,float halfSize,float scale){
    return (1.-smoothstep(halfSize-scale*.5,halfSize+scale*.5,abs(x)))*
      (1.-smoothstep(.095,.45,scale));
  }
  float paneKey(vec2 v){
    vec3 a=fract(v.xyx*vec3(.1497,.1371,.1694));
    a+=dot(a,a.zxy+34.66);
    return fract((a.x+a.z)*a.y);
  }
`
const detail=`
  vec2 pane=fract(opening);
  vec2 slope=max(fwidth(opening),vec2(.0001));
  float edge=1.-smoothstep(.12,.47,max(slope.x,slope.y));
  float shade=paneKey(floor(opening)+floor(vColor.rg*64.));
  float join=max(frameBar(pane.x-.5,.013,slope.x),frameBar(pane.y-.765,.014,slope.y));
  join=max(join,frameBar(min(pane.x,1.-pane.x),.019,slope.x));
  float recess=smoothstep(.0,.12,pane.y)*smoothstep(0.,.14,1.-pane.y);
  float blinds=1.-smoothstep(.91-.63*shade,.95-.63*shade,1.-pane.y);
  float slats=sin(pane.y*98.)*(1.-smoothstep(.017,.055,slope.y));
  vec3 eye=normalize(location3d-cameraPosition);
  vec3 wall=normalize(cross(dFdx(location3d),dFdy(location3d)));
  vec3 ray=reflect(eye,wall);
  float sky=smoothstep(-.085,.35,ray.y);
  float fresnel=pow(1.-abs(dot(eye,wall)),3.);
  diffuseColor.rgb*=mix(1.,(.84+.29*shade)*(.72+.28*recess),edge);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.325,.294)+.034*slats,
    blinds*edge*smoothstep(.55,.75,shade)*.61);
  diffuseColor.rgb+=vec3(.045,.073,.098)*sky*(.45+fresnel);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.068,.078,.082),join*.91);
`

let glazing
export function facadeGlass(){
  if(glazing)return glazing
  glazing=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,
    roughness:.245,metalness:.17,envMapIntensity:1.14})
  glazing.name='分格玻璃'
  glazing.userData.shared=true
  glazing.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 opening; varying vec3 location3d;\n'+
      shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nopening=uv; location3d=(modelMatrix*vec4(position,1.)).xyz;')
    shader.fragmentShader=finish+shader.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\n{'+detail+'}')
  }
  glazing.customProgramCacheKey=()=>'facade-glass-v1'
  return glazing
}
