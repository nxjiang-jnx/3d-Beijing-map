// Glazed ceramic, drawn on the model in metres. No image textures. The
// tiny pigment pools and crazing are band-limited at street distances.
export function liuli(material){
  material.roughness=.35
  material.metalness=.062
  material.customProgramCacheKey=()=>'palace-liuli'
  material.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 liuliPoint;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nliuliPoint=(modelMatrix*vec4(position,1.)).xyz;')
    s.fragmentShader=`
      varying vec3 liuliPoint;
      float kiln(vec2 p){
        vec3 a=fract(vec3(p.xyx)*vec3(.173,.143,.166));
        a+=dot(a,a.yzx+31.69);
        return fract((a.x+a.y)*a.z);
      }
      float frit(vec2 p){
        vec2 t=fract(p),j=floor(p);
        t=t*t*(3.-2.*t);
        return mix(mix(kiln(j),kiln(j+vec2(1.,0.)),t.x),
                   mix(kiln(j+vec2(0.,1.)),kiln(j+1.),t.x),t.y);
      }
    `+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 fired=vec2(liuliPoint.x-.052*liuliPoint.z,liuliPoint.y);
      float footprint=max(length(dFdx(fired)),length(dFdy(fired)));
      float nearClay=1.-smoothstep(.004,.025,footprint);
      float pigment=frit(fired*12.+.32*frit(fired*43.));
      float granule=frit(fired*133.);
      float vein=frit(fired*vec2(24.,18.)+granule*.21);
      float scar=1.-smoothstep(.008,.065,abs(vein-.514));
      float aged=1.-nearClay*(.31*scar+.21*smoothstep(.67,.91,granule));
      float salt=nearClay*smoothstep(.74,.95,granule);
      diffuseColor.rgb*=aged*(.868+.456*pigment+.103*granule);
      diffuseColor.rgb+=vec3(.103,.077,.043)*salt;
      diffuseColor.rgb*=vec3(1.056,1.128,1.123);
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      normal=normalize(normal+vec3(nearClay*vec2(granule-.48,vein-.45)*.346,0.));
    `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.274+.227*pigment+nearClay*scar*.123,.2,.79);
    `).replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      // A soft reflection of the bright northern sky on the raised edges.
      vec3 kilnRay=reflect(-normalize(vViewPosition),normal);
      float cloud=smoothstep(.42,.944,kilnRay.y);
      float glint=pow(max(0.,dot(kilnRay,normalize(vec3(-.326,.765,.527)))),23.);
      float film=(.043*cloud+.159*glint)*(.476+.826*granule);
      totalEmissiveRadiance+=mix(vec3(.98,.94,.88),diffuseColor.rgb,.34)*film;
    `)
  }
}
