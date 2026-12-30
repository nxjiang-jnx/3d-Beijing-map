import * as T from 'three'

// The long western elevation is almost, but not quite, parallel to the city
// grid. Anchor courses and reflections to the building, including its curve.
const surface = `
  varying vec3 apmPoint;
  float apmHash(vec2 p) {
    vec3 a=fract(p.xyx*vec3(.1637,.1359,.1517));
    a+=dot(a,a.yzx+23.63);
    return fract((a.x+a.y)*a.z);
  }
  float apmNoise(vec2 p) {
    vec2 k=floor(p),a=fract(p);
    a=a*a*(3.-2.*a);
    return mix(mix(apmHash(k),apmHash(k+vec2(1,0)),a.x),
               mix(apmHash(k+vec2(0,1)),apmHash(k+1.),a.x),a.y);
  }
  float apmJoint(vec2 q,float width) {
    vec2 a=max(vec2(.00001),fwidth(q));
    vec2 d=abs(fract(q-.5)-.5);
    vec2 seam=(1.-smoothstep(vec2(width)-a*.52,vec2(width)+a*.52,d))
              *(1.-smoothstep(vec2(.22),vec2(.63),a));
    return max(seam.x,seam.y);
  }
  vec3 apmLocal(vec3 p) {
    vec2 d=p.xz-vec2(1234.3,70.6);
    return vec3(dot(d,vec2(.99945,-.03312)),p.y,dot(d,vec2(.03312,.99945)));
  }
`

// One draw programme per surface family. The street profile follows the
// opposite frontage in gardens7, including the breaks between 173, 178,
// 180, 179 and WF Central. Reflected glazing is approximate. There is no
// interior model or photograph baked into the glass.
const glazing = `
  vec3 incident=normalize(p-apmLocal(cameraPosition));
  vec3 direction=reflect(incident,n);
  float grazing=pow(1.-abs(dot(incident,n)),3.);
  float edgeLight=.7+.3*smoothstep(-.14,.64,direction.y);
  vec3 skyTint=mix(vec3(.19,.30,.36),vec3(.069,.35,.52),smoothstep(.05,.72,direction.y));
  vec3 reflection=mix(vec3(.15,.135,.115),skyTint,smoothstep(-.04,.055,direction.y));
  if(direction.x<-.12){
    vec2 hit=p.zy+direction.zy*((-38.-p.x)/direction.x);
    float z=hit.x;
    float height = z< -98.?24.6:z< -63.?0.:z< -31.?24.2:z< -28.?0.:
                   z<8.?18.9:z<43.?18.9:z<52.?0.:z<108.?21.5:
                   z<124.?0.:z<170.?19.3:z<190.?0.:z<280.?15.8:z<297.?0.:20.1;
    vec2 cell=hit/vec2(2.25,3.8);
    vec2 pane=abs(fract(cell)-.5);
    float clear=(1.-smoothstep(.30,.37,pane.x))*(1.-smoothstep(.28,.34,pane.y));
    float light=apmHash(floor(cell));
    vec3 street=mix(vec3(.27,.225,.184),vec3(.062,.108,.144)*(.75+.6*light),clear);
    float silhouette=smoothstep(-.18,.18,min(hit.y,height-hit.y));
    reflection=mix(reflection,street,silhouette*step(.1,height));
  }
  float film=.88+.11*apmNoise(uv*vec2(.36,.22))+.035*apmNoise(uv*vec2(6.,.15));
  vec3 tint=mix(vec3(.031,.119,.18),vec3(.058,.226,.31),smoothstep(2.,33.,p.y));
  vec3 paneLight=tint*film+reflection*(.52+grazing*.52);
  #ifdef APM_DARKGLASS
    paneLight*=vec3(.52,.53,.56);
  #endif
  diffuseColor.rgb*=paneLight*edgeLight;
`

const masonry = `
  float fade=1.-smoothstep(.006,.085,max(length(dFdx(uv)),length(dFdy(uv))));
  float chips=apmNoise(uv*126.);
  float veins=apmNoise(uv*vec2(2.4,5.1)+.36*apmNoise(uv*11.));
  float stain=apmNoise(uv*vec2(1.8,.25));
  float tone=.948+.072*veins+.032*stain+fade*(chips-.5)*.23;
  #ifdef APM_STONE
    vec2 q=uv/vec2(1.38,.83);
    tone*=.968+.064*apmHash(floor(q));
    tone*=1.-.46*apmJoint(q,.0046);
  #elif defined(APM_GRANITE) || defined(APM_PAVER)
    #ifdef APM_GRANITE
      vec2 q=uv/vec2(.92,.46);
    #else
      vec2 q=uv/vec2(.6,.3);
    #endif
    q.x+=mod(floor(q.y),2.)*.5;
    tone*=.93+.128*apmHash(floor(q));
    tone*=1.-.44*apmJoint(q,.011);
    tone+=.044*(chips-.5);
  #elif defined(APM_TARMAC)
    tone+=.095*(apmNoise(uv*12.)-.5)+.085*(stain-.5);
  #elif defined(APM_CONCRETE)
    tone*=.945+.095*apmNoise(uv*.37);
  #endif
  diffuseColor.rgb*=tone;
`

const finish = `
  float streaks=apmNoise(uv*vec2(.55,28.));
  float subtle=apmNoise(uv*vec2(3.6,.31));
  float tone=.94+.063*streaks+.046*subtle;
  #ifdef APM_LOUVER
    float rib=fract(p.y*8.);
    tone*=mix(.43+.72*smoothstep(.11,.83,rib),.79,smoothstep(.029,.125,fwidth(p.y)));
  #endif
  #ifdef APM_CERAMIC
    tone*=.9+.16*apmNoise(uv*vec2(5.,2.1));
  #endif
  diffuseColor.rgb*=tone;
`

const properties = {
  plain:[.78,0],metal:[.34,.61,finish],anodized:[.39,.46,finish],
  glass:[.16,.24,glazing],darkGlass:[.18,.29,glazing],
  lit:[.53,.02],stone:[.55,.035,masonry],ceramic:[.31,.14,finish],
  concrete:[.89,0,masonry],tarmac:[.92,0,masonry],granite:[.65,.04,masonry],
  paver:[.86,0,masonry],louver:[.56,.4,finish]
}

export function apmFinish(name){
  if(!Object.hasOwn(properties,name))throw Error('Unknown apm finish '+name)
  const [roughness,metalness,code]=properties[name]
  const mat=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness,metalness})
  mat.name='北京 apm · '+name
  if(name==='lit'){
    mat.onBeforeCompile=s=>{
      s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',
        'totalEmissiveRadiance+=diffuseColor.rgb*.51;')
    }
  }else if(code){
    mat.defines={['APM_'+name.toUpperCase()]:1}
    mat.onBeforeCompile=s=>{
      s.vertexShader='varying vec3 apmPoint;\n'+s.vertexShader.replace(
        '#include <begin_vertex>', '#include <begin_vertex>\napmPoint=(modelMatrix*vec4(position,1.)).xyz;')
      s.fragmentShader=surface+s.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        {
          vec3 p=apmLocal(apmPoint);
          vec3 n=normalize(cross(dFdx(p),dFdy(p)));
          vec3 a=abs(n);
          vec2 uv=a.y>max(a.x,a.z)?p.xz:(a.x>a.z?p.zy:p.xy);
          ${code}
        }
      `)
    }
  }
  mat.customProgramCacheKey=()=>'apm-'+name
  return mat
}
