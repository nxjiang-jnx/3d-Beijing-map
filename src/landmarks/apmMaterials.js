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
  #if defined(APM_MIRROR) || defined(APM_CURTAIN) || defined(APM_SHOPFRONT)
    // The NW corner sees the opposite sides of two streets. Project each
    // pane to the nearer of the two building lines. Jinyu Hutong's return
    // sits north of the entrance. Leave the intersection open to the sky.
    float tx=direction.x<-.01?(-36.-p.x)/direction.x:999.;
    float tz=direction.z<-.01?(-88.-p.z)/direction.z:999.;
    vec3 opposite=p+direction*min(tx,tz);
    float s=tx<tz?opposite.z:opposite.x;
    float h=tx<tz?(s< -90.?25.:s< -68.?0.:s< -28.?22.:s<8.?19.6:21.5):
                    (s< -38.?25.:s< -4.?0.:s<61.?28.:21.);
    vec2 panel=vec2(s,opposite.y)/vec2(2.18,3.86);
    vec2 st=abs(fract(panel)-.5);
    float opening=(1.-smoothstep(.32,.36,st.x))*(1.-smoothstep(.30,.34,st.y));
    vec3 street=mix(vec3(.43,.31,.227),vec3(.068,.121,.175),opening);
    street*=.7+.65*apmHash(floor(panel));
    float clear=smoothstep(-.13,.72,direction.y);
    vec3 horizon=mix(vec3(.91,.88,.76),vec3(.115,.436,.79),clear);
    horizon+=.32*smoothstep(.44,.76,apmNoise(7.*direction.xy+.7*direction.z));
    reflection=mix(vec3(.22,.16,.115),horizon,smoothstep(-.08,.012,direction.y));
    // Tangential directions can miss both opposing streets at the
    // corner. Do not project panes at an arbitrary range in open sky.
    float visible=step(.1,h)*step(min(tx,tz),230.)*smoothstep(-.15,.14,min(opposite.y,h-opposite.y));
    reflection=mix(reflection,street,visible);
    #ifdef APM_SHOPFRONT
      vec2 streetUV=vec2(s,opposite.y);
      float signRow=smoothstep(3.2,3.8,streetUV.y)*(1.-smoothstep(5.3,5.9,streetUV.y));
      float lights=smoothstep(.52,.76,apmHash(vec2(floor(streetUV.x*.21),1.)));
      reflection+=visible*signRow*mix(vec3(.22,.065,.026),vec3(.66,.47,.29),lights);
      float pavement=1.-smoothstep(-.29,-.015,direction.y);
      reflection=mix(reflection,vec3(.24,.215,.193),pavement*.68);
    #endif
  #endif
  float film=.88+.11*apmNoise(uv*vec2(.36,.22))+.035*apmNoise(uv*vec2(6.,.15));
  vec3 tint=mix(vec3(.031,.119,.18),vec3(.058,.226,.31),smoothstep(2.,33.,p.y));
  vec3 paneLight=tint*film+reflection*(.52+grazing*.52);
  #ifdef APM_DARKGLASS
    paneLight*=vec3(.52,.53,.56);
  #endif
  #if defined(APM_MIRROR) || defined(APM_CURTAIN) || defined(APM_SHOPFRONT)
    float skyWeight=.71+.21*grazing;
    #ifdef APM_CURTAIN
      skyWeight=.38+.36*grazing;
      reflection*=vec3(.54,.86,1.);
    #endif
    vec3 spec=reflection*skyWeight+film*vec3(.015,.064,.081);
    #ifdef APM_SHOPFRONT
      float sky=smoothstep(-.03,.29,direction.y);
      diffuseColor.a=clamp(opacity+.26*grazing+.158*sky,.20,.67);
      spec=reflection*(.98+.19*grazing)+film*vec3(.034,.075,.096);
    #endif
    totalEmissiveRadiance+=spec*diffuseColor.rgb*.56;
    diffuseColor.rgb*=spec*.62;
  #else
    diffuseColor.rgb*=paneLight*edgeLight;
  #endif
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

// Separate finishes for the lower Dongcheng courtyards. Their roof
// coordinate is measured across the tile channels, then down the pitch.
const panTiles = `
  vec2 tile=apmRoofUV/vec2(.195,.264);
  float visibility=1.-smoothstep(.35,1.28,fwidth(tile.x));
  float ridge=cos(6.28318*tile.x);
  vec2 row=tile+vec2(.5,.09*ridge);
  float tone=.94+.11*apmNoise(apmRoofUV*vec2(.76,1.02));
  tone+=visibility*(.12*ridge+.24*sin(6.28318*tile.x)+.16*(apmHash(floor(row))-.5));
  tone-=.235*apmJoint(row,.025);
  tone-=.13*apmNoise(apmRoofUV*vec2(4.,.4));
  diffuseColor.rgb*=tone;
`

const hutongBrick = `
  vec2 q=uv/vec2(.34,.092);
  q.x+=mod(floor(q.y),2.)*.5;
  float rock=.76+.28*apmNoise(uv*vec2(4.,9.));
  float hairline=apmJoint(q,.031);
  float fade=1.-smoothstep(.16,1.1,fwidth(q.y));
  rock+=fade*(.23*(apmHash(floor(q))-.4)+.17*hairline);
  rock*=.87+.18*apmNoise(uv*vec2(.65,.42));
  rock*=.78+.22*smoothstep(.13,1.23,p.y);
  diffuseColor.rgb*=rock;
`

const dustCover = `
  float wrinkle=apmNoise(uv*vec2(.32,.27));
  vec2 coord=uv+vec2(wrinkle,.8*apmNoise(uv*vec2(.85,.26)));
  float seam=apmJoint(coord/vec2(4.,8.),.009);
  float fold=sin(coord.x*7.+3.*sin(coord.y*1.2));
  vec3 dust=mix(vec3(.27,.206,.139),diffuseColor.rgb,smoothstep(.26,.88,wrinkle));
  float tone=.76+.3*apmNoise(uv*vec2(.4,1.7))+.17*apmNoise(uv*3.2);
  tone+=.085*fold*(1.-smoothstep(.14,.6,fwidth(coord.x)));
  diffuseColor.rgb=dust*(tone-.32*seam);
`

// Qinian Street's stone and bronze hotel wings look onto the lower
// museum compound. Only the west-facing lights intersect this silhouette.
const hotelGlass = `
  vec3 ray=normalize(p-apmLocal(cameraPosition));
  vec3 bounce=reflect(ray,n);
  float glint=pow(1.-abs(dot(ray,n)),3.);
  vec3 sky=mix(vec3(.64,.65,.61),vec3(.17,.36,.52),smoothstep(-.12,.61,bounce.y));
  vec3 light=mix(vec3(.14,.12,.105),sky,smoothstep(-.09,.08,bounce.y));
  if(bounce.x<-.2 && p.x> -5.){
    vec2 opposite=p.zy+bounce.zy*((-47.-p.x)/bounce.x);
    float h=opposite.x<1700.?32.:opposite.x<1723.?0.:opposite.x<1895.?22.:0.;
    float edge=smoothstep(.05,.45,min(opposite.y,h-opposite.y));
    vec2 coord=opposite/vec2(3.1,3.75);
    vec2 frame=abs(fract(coord)-.5);
    float windowLight=(1.-smoothstep(.18,.26,frame.x))*(1.-smoothstep(.32,.42,frame.y));
    vec3 facade=mix(vec3(.36,.31,.25),vec3(.09,.12,.145),windowLight);
    light=mix(light,facade,edge);
  }
  float tint=.76+.21*apmNoise(uv*vec2(.53,.21));
  vec3 film=light*(.29+.38*glint)+vec3(.072,.115,.136)*tint;
  totalEmissiveRadiance+=film*diffuseColor.rgb*.54;
  diffuseColor.rgb*=film*.77;
`

// Exposed silver ribs have a much stronger view-dependent response
// than the recessed dark steel. The broad, blurred street reflection
// changes side at the folded returns. Preserve the base colour under it.
const silverTrim = `
  vec3 eyeRay=normalize(p-apmLocal(cameraPosition));
  vec3 r=reflect(eyeRay,n);
  float fres=pow(clamp(1.-abs(dot(eyeRay,n)),0.,1.),3.);
  float falloff=smoothstep(-.12,.41,r.y);
  vec3 reflected=mix(vec3(.18,.149,.113),vec3(.54,.685,.84),falloff);
  float buildings=.17+.17*sin(r.x*9.6+r.z*3.8)+.063*cos(r.z*21.);
  float cover=smoothstep(-.07,.14,buildings-r.y)*smoothstep(-.19,.06,r.y);
  reflected=mix(reflected,vec3(.22,.184,.161),cover*.74);
  float grain=apmNoise(vec2(uv.x*.63,uv.y*37.));
  float band=smoothstep(.86,.99,abs(dot(r.xz,vec2(.723,.691))));
  vec3 light=reflected*(.88+.34*fres)+vec3(.14,.13,.12)*band;
  totalEmissiveRadiance+=diffuseColor.rgb*light*(.54+.09*grain);
  diffuseColor.rgb*=.84+.12*grain;
`

const properties = {
  apmSilver:[.23,.57,silverTrim],
  hotelGlass:[.27,.14,hotelGlass],
  panTiles:[.73,.025,panTiles],hutongBrick:[.84,.03,hutongBrick],dustCover:[.88,0,dustCover],
  plain:[.78,0],metal:[.34,.61,finish],anodized:[.39,.46,finish],
  glass:[.16,.24,glazing],darkGlass:[.18,.29,glazing],
  mirror:[.15,.23,glazing],curtain:[.17,.21,glazing],shopfront:[.14,.1,glazing],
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
      if(name==='panTiles'){
        s.vertexShader='varying vec2 apmRoofUV;\n'+s.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\napmRoofUV=uv;')
        s.fragmentShader='varying vec2 apmRoofUV;\n'+s.fragmentShader
      }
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
