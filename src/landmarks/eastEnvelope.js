import * as T from 'three'

// Local coordinates throughout the CBD models are [east, north, up] in metres.
export const turns=[0,1,2,3], tau=Math.PI*2
export const rotate=([x,n,h],k)=>[[x,n,h],[-n,x,h],[-x,-n,h],[n,-x,h]][k]
export const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
export const lift=(p,z)=>p.map(([x,n])=>[x,n,z])
export const rect=(w,d,x=0,n=0)=>[
  [x-w/2,n-d/2],[x+w/2,n-d/2],[x+w/2,n+d/2],[x-w/2,n+d/2]
]
export function rounded(w,d,r,steps=5,x=0,n=0){
  const pts=[]
  for(const k of turns){
    const a=w/2-r,b=d/2-r
    for(let i=0;i<=steps;i++){
      const t=(k+i/steps)*tau/4
      pts.push([x+(k===0||k===3?a:-a)+r*Math.cos(t),n+(k<2?b:-b)+r*Math.sin(t)])
    }
  }
  return pts
}
export const disc=(x,n,r,steps=48)=>Array.from({length:steps},(_,i)=>
  [x+r*Math.cos(i*tau/steps),n+r*Math.sin(i*tau/steps)])

// Coordinates measure bay and floor numbers on the actual surface. Use
// derivatives to filter the fine gaskets and glazing beads at skyline scale.
// Opaque spandrels, insulated vision panes and metal have different responses
// to the sky. The larger fins, frames, vents and trusses are separate solids.
function curtainWall(ctx){
  // Coarse reflection volumes only. A reflected ray blocked by a neighbour
  // should see its darker glass and slab edges instead of the HDR sky. Use
  // the surveyed plan in east/north metres to avoid rendering extra cameras.
  const volumes=[
    [11.4,166.7,30,528],[-118.2,95.8,22,260],[-119,181,24,227.65],
    [140.4,174.1,23,238],[166.6,92.8,23,238],[-221.7,106.8,21,205],
    [139,-6.1,28,223.4],[246,-15,21,189],[-222,462,22,234],[-135,375,23,212],
    [-179,635,23,159],
    [-653,109,26,330],[-464,168,27,295.6]
  ].map(v=>new T.Vector4(...v))
  const m=new T.MeshStandardMaterial({
    vertexColors:true,side:T.DoubleSide,roughness:.16,metalness:.43,envMapIntensity:.48
  })
  m.onBeforeCompile=s=>{
    s.uniforms.eastOrigin={value:new T.Vector2(...ctx.xy(116.46,39.91))}
    s.uniforms.eastBoxes={value:volumes}
    const vary='varying vec2 vBay; varying vec3 vDistrict;\n'
    s.vertexShader=vary+'uniform vec2 eastOrigin;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vBay=uv;
      vec3 district=(modelMatrix*vec4(position,1.)).xyz;
      vDistrict=vec3(district.x-eastOrigin.x,eastOrigin.y-district.z,district.y);
    `)
    s.fragmentShader=vary+'uniform vec4 eastBoxes['+volumes.length+'];\n'+s.fragmentShader.replace(
      '#include <color_fragment>',`
      #include <color_fragment>
      vec2 pixel=max(fwidth(vBay),vec2(.001));
      vec2 f=fract(vBay);
      vec2 edge=min(f,1.-f);
      vec2 frame=1.-smoothstep(vec2(.022,.012)-pixel*.48,vec2(.022,.012)+pixel*.48,edge);
      vec2 fade=1.-smoothstep(vec2(.28),vec2(1.),pixel);
      float gasket=max(frame.x*fade.x,frame.y*fade.y);
      float slab=(1.-smoothstep(.097-pixel.y*.5,.097+pixel.y*.5,edge.y))*fade.y;
      vec3 seed=fract(vec3(floor(vBay).xy,floor(vBay.y))*.1031);
      seed+=dot(seed,seed.yzx+33.33);
      float pane=fract((seed.x+seed.y)*seed.z);
      float blind=smoothstep(.85,.93,pane)*smoothstep(f.y-.025,f.y+.025,(pane-.84)*4.);
      float detail=fade.x*fade.y;
      diffuseColor.rgb*=1.+detail*((pane-.5)*.17+blind*.24)-.27*slab-.46*gasket;
      `).replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      roughnessFactor+=.24*slab+.22*gasket;
      `).replace('#include <opaque_fragment>',`
      vec3 skyRay=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      vec3 ray=vec3(skyRay.x,-skyRay.z,skyRay.y);
      ray.z+=detail*(pane-.5)*.019;
      vec2 inv=sign(ray.xy+1.e-6)/max(abs(ray.xy),vec2(.0001));
      float reflected=0.;
      for(int i=0;i<${volumes.length};i++){
        vec4 b=eastBoxes[i];
        vec2 nearCorner=(b.xy-vDistrict.xy-b.zz)*inv;
        vec2 farCorner=(b.xy-vDistrict.xy+b.zz)*inv;
        vec2 entry=min(nearCorner,farCorner), exitPt=max(nearCorner,farCorner);
        float t=max(entry.x,entry.y), h=vDistrict.z+ray.z*t;
        float edgeDist=min(min(exitPt.x,exitPt.y)-t,min(h,b.w-h));
        float vis=step(5.,t)*smoothstep(-2.,3.,edgeDist)*(1.-smoothstep(130.,890.,t));
        reflected=max(reflected,vis*(.9+.1*cos(h*1.39)));
      }
      float sky=smoothstep(-.25,.35,ray.z);
      float fresnel=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
      float tint=smoothstep(.05,.32,diffuseColor.b);
      outgoingLight+=vec3(.14,.23,.36)*(.22+.22*tint+fresnel*.56)*sky*(1.-.67*gasket-.4*slab);
      outgoingLight*=1.-reflected*.57;
      #include <opaque_fragment>
      `)
  }
  m.customProgramCacheKey=()=>'east-glazing-2'
  return m
}

export function envelope(ctx,signs){
  const layers=new Map(), tones=new Map()
  const materials={
    glass:curtainWall(ctx),
    metal:new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.31,metalness:.32}),
    stone:new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.69}),
    roof:new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.62,metalness:.15}),
    ground:new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91}),
    green:new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.87})
  }
  function building(name,h,x,n,angle=0,ref,src=ref?5:0){
    const entries=ctx.group.userData.entries??=[]
    const key=entries.push({name,h,src,ref})-1
    const [ox,oz]=ctx.xy(116.46+x/85500,39.91+n/111034)
    function face(kind,col,points,uv,triangles){
      if(!layers.has(kind))layers.set(kind,{pos:[],rgb:[],uv:[],index:[]})
      const b=layers.get(kind),start=b.pos.length/3
      if(!tones.has(col))tones.set(col,new T.Color(col).toArray())
      const color=tones.get(col)
      for(const [x,n,z] of points){
        b.pos.push(x,n,z)
        b.rgb.push(...color)
      }
      if(uv)b.uv.push(...uv)
      if(triangles){
        for(const [a,c,d] of triangles)b.index.push(start+a,start+c,start+d)
      }else{
        for(let k=2;k<points.length;k++)b.index.push(start,start+k-1,start+k)
      }
    }
    function glass(points,col,u,v,U,V){
      face('glass',col,points,[u,v,U,v,U,V,u,V])
    }
    function ring(p,q,col,kind='metal'){
      for(let i=0;i<p.length;i++){
        const j=(i+1)%p.length
        face(kind,col,[p[i],p[j],q[j],q[i]])
      }
    }
    function wrap(shape,from,to,col,bay,storey){
      const p=lift(shape,from),q=lift(shape,to)
      let u=0
      for(let i=0;i<p.length;i++){
        const j=(i+1)%p.length
        const len=Math.hypot(p[i][0]-p[j][0],p[i][1]-p[j][1])
        const U=u+Math.max(1,Math.round(len/bay))
        glass([p[i],p[j],q[j],q[i]],col,u,0,U,(to-from)/storey)
        u=U
      }
    }
    function cap(points,col,kind='roof'){
      const path=points.map(([a,b])=>new T.Vector2(a,b))
      face(kind,col,points,undefined,T.ShapeUtils.triangulateShape(path,[]))
    }
    function solid(shape,z,height,col,kind='metal'){
      const top=lift(shape,z+height)
      if(height)ring(lift(shape,z),top,col,kind)
      cap(top,col,kind)
    }
    function box(x,n,z,w,d,h,col,kind){
      solid(rect(w,d,x,n),z,h,col,kind)
    }
    // Open at the two joints so adjacent segments can share the same end
    // section. Use an optional reference direction to align sloping members.
    function beam(a,b,w,d,col,kind='metal',reference=[0,0,1]){
      const axis=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize()
      const u=axis.clone().cross(new T.Vector3(...reference))
      if(u.lengthSq()<.00001)u.set(1,0,0)
      u.normalize()
      const v=u.clone().cross(axis)
      const offsets=rect(w,d).map(([x,y])=>[x*u.x+y*v.x,x*u.y+y*v.y,x*u.z+y*v.z])
      const at=p=>offsets.map(([x,y,z])=>[p[0]+x,p[1]+y,p[2]+z])
      ring(at(a),at(b),col,kind)
    }
    function letters(line,width,height,at,col){
      for(const glyph of signs[line]??[]){
        const paths=glyph.map(loop=>loop.map(([x,y])=>new T.Vector2(x*width,y*height)))
        const triangles=T.ShapeUtils.triangulateShape(paths[0],paths.slice(1))
        const front=[]
        for(const path of paths){
          const section=d=>path.map(p=>at(p.x,p.y,d))
          const outline=section(.32)
          ring(section(0),outline,col)
          front.push(...outline)
        }
        face('metal',col,front,undefined,triangles)
      }
    }
    function finish(){
      for(const [layer,b] of layers){
        const g=new T.BufferGeometry()
        g.setAttribute('position',new T.Float32BufferAttribute(b.pos,3))
        g.setAttribute('color',new T.Float32BufferAttribute(b.rgb,3))
        if(b.uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2))
        g.setIndex(b.index)
        g.computeVertexNormals()
        const m=new T.Mesh(g,materials[layer])
        const kind=['roof','ground','green'].includes(layer)?layer:'building'
        m.rotation.x=-Math.PI/2
        m.rotation.z=angle
        m.position.set(ox,0,oz)
        m.name=name+' · '+layer
        m.userData={kind,preserve:true}
        if(kind==='roof'||kind==='building')m.userData.ids=new Uint8Array(b.index.length/3).fill(key)
        ctx.group.add(m)
      }
      layers.clear()
    }
    return {face,glass,ring,wrap,cap,solid,box,beam,letters,finish}
  }
  return building
}

export function helipad(m,x,n,z,r){
  const at=(a,h)=>lift(disc(x,n,a),h)
  m.solid(disc(x,n,r),z,.32,0x89908a,'roof')
  m.cap(at(r*.91,z+.34),0x738780)
  for(const [scale,col] of [[.86,0xe8e5d4],[.57,0xddc98c]]){
    m.ring(at(r*scale,z+.36),at(r*scale-.41,z+.36),col,'roof')
  }
  for(const k of [-1,1])m.box(x+r*.103*k,n,z+.37,.64,r*.41,.02,0xf6f3e4,'roof')
  m.box(x,n,z+.37,r*.21,.64,.02,0xf6f3e4,'roof')
}
