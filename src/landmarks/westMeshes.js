import * as T from 'three'

// Geometry is specified in metres [east, north, up] from the Guomao survey
// origin. Keep positions local so the reveal of a single window survives
// Float32 conversion. Every mesh contains one surface class for one site.
export const origin=[116.453,39.91]
export const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
export const lift=(p,h)=>p.map(([x,n])=>[x,n,h])
export const rect=(x,n,w,d)=>[[x-w/2,n-d/2],[x+w/2,n-d/2],[x+w/2,n+d/2],[x-w/2,n+d/2]]
export const close=(p,fn)=>p.forEach((v,i)=>fn(v,p[(i+1)%p.length],i))
export const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
export function rounded(x,n,w,d,r,steps=5){
  const pts=[]
  for(let k=0;k<4;k++){
    const u=(k===0||k===3?1:-1), v=k<2?1:-1
    const rad=Array.isArray(r)?r[k]:r
    for(let i=0;i<=(rad?steps:0);i++){
      const t=(k+i/steps)*Math.PI/2
      pts.push([x+u*(w/2-rad)+rad*Math.cos(t),n+v*(d/2-rad)+rad*Math.sin(t)])
    }
  }
  return pts
}
export function ellipse(x,n,a,b,count=32){
  return Array.from({length:count},(_,i)=>{
    const t=i*2*Math.PI/count
    return [x+a*Math.cos(t),n+b*Math.sin(t)]
  })
}

// CCW wall-local coordinates. s is distance along a wall and r the setback
// from it (positive outwards). The soffit, returns and top of projecting
// components share exactly the same end vertices as the front.
export function edge(a,b){
  const len=dist(a,b),u=(b[0]-a[0])/len,v=(b[1]-a[1])/len
  return (s,h,r=0)=>[a[0]+u*s+v*r,a[1]+v*s-u*r,h]
}

// Only coarse silhouettes are used for distant reflections. Intersect the
// reflected ray against the surveyed massing of the surrounding buildings
// rather than painting a skyline onto the quads. A camera move changes the
// reflection, and the face orientations on III A & B vary with elevation.
const neighbours=[
  [-54,108,330,47,51],[135,169,296,47,47],[111,715,267,42,63],
  [-73,-210,155,46,46],[107,-53,155,47,49],[0,-132,72,150,25],
  [-74,-479,186,42,42],[87,-479,186,42,42],[3,-424,250,37,39],
  [619,167,528,63,63],[425,423,234,152,161],[760,97,238,50,50],
  [466,94,260,56,50],[105,520,166,48,50],[-68,714,199,52,46],
  [106,323,124,51,32],[103,280,124,51,32],[-55,407,99,62,53],
  [-142,-92,69,38,38],[-141,-24,69,38,38]
]
const reflectedOutline=neighbours.map(([x,n,h,w,d])=>
  `westHit(vec2(${x}.,${n}.),vec2(${w}.,${d}.)*.5,${h}.,panelP,westInv,westR.z,westDepth);`
).join('\n')
const glassPrefix=`
varying vec2 panelUV;
varying vec3 panelP;
void westHit(vec2 centre,vec2 size,float roof,vec3 pt,vec2 invD,float dz,inout float depth){
  vec2 t=(centre-pt.xy)*invD;
  vec2 s=size*abs(invD);
  float nearT=max(t.x-s.x,t.y-s.y);
  float farT=min(t.x+s.x,t.y+s.y);
  float level=pt.z+dz*nearT;
  if(nearT>3. && nearT<farT && level>0. && level<roof) depth=min(depth,nearT);
}
`
function surface(type){
  const pane=type==='glass'||type==='skylight'
  const metal=type==='alloy'||type==='frame'
  const m=new T.MeshStandardMaterial({
    vertexColors:true,side:T.DoubleSide,
    roughness:pane?.16:metal?.34:.77,metalness:pane?.31:metal?.36:.04,
    envMapIntensity:pane?1.2:.39
  })
  if(pane){
    // The physical BRDF handles sky reflections. The pane coordinates add a
    // small normal variation per IGU, frames within each unit and a dark
    // recessed edge seal. Attenuate subpixel seams before they can alias.
    m.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec2 panelUV;varying vec3 panelP;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\n panelUV=uv; panelP=vec3(position.x,-position.z,position.y);')
      shader.fragmentShader=glassPrefix+shader.fragmentShader.replace(
        '#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        vec2 fw=max(fwidth(panelUV),vec2(.0001));
        vec2 cell=fract(panelUV), gap=min(cell,1.-cell);
        vec2 line=(1.-smoothstep(vec2(0.),fw,gap+fw*.5-vec2(.024,.013)))
            * (1.-smoothstep(vec2(.18),vec2(.77),fw));
        vec2 key=floor(panelUV);
        vec3 q=fract(vec3(key.xyx)*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        vec2 skew=fract((q.xx+q.yz)*q.zy)-.5;
        float amount=1.-smoothstep(.4,1.3,max(fw.x,fw.y));
        float seam=max(line.x,line.y);
        float blinds=smoothstep(.30,.44,skew.x)*(1.-smoothstep(.06,.10,abs(cell.y-.74)));
        diffuseColor.rgb*= (1.-.49*seam)*(1.+(.20*skew.y+.18*blinds)*amount);
        normal=normalize(normal+vec3(.007*skew,.0)*amount);
        `).replace('#include <opaque_fragment>',`
        vec3 westEye=normalize(vViewPosition);
        vec3 westR=inverseTransformDirection(reflect(-westEye,normal),viewMatrix);
        westR=vec3(westR.x,-westR.z,westR.y);
        vec2 westInv=sign(westR.xy)/max(abs(westR.xy),vec2(.0001));
        float westDepth=1600.;
        ${reflectedOutline}
        vec3 westLight=mix(vec3(.17,.18,.16),vec3(.67,.79,.87),smoothstep(-.43,.12,westR.z));
        westLight=mix(westLight,vec3(.24,.48,.73),smoothstep(.05,.66,westR.z));
        if(westDepth<1599.){
          vec3 westAt=panelP+westR*westDepth;
          float band=step(.72,fract(westAt.z*.244));
          float post=step(.92,fract((westAt.x+westAt.y)*.234));
          float frame=.25*band+.21*post;
          vec3 reflected=vec3(.051,.103,.14)+vec3(frame)*(1.-smoothstep(95.,445.,westDepth));
          westLight=mix(reflected,westLight,clamp(westDepth*.00069,.07,.86));
        }
        float fresnel=pow(1.-clamp(dot(westEye,normal),0.,1.),3.);
        vec3 westTint=min(vec3(1.),diffuseColor.rgb*4.4+vec3(.125));
        outgoingLight=outgoingLight*.90+westLight*westTint*(.29+.32*fresnel)*(1.-.64*seam);
        #include <opaque_fragment>
        `)
    }
    m.customProgramCacheKey=()=> 'guomao-insulated-glass'
  }
  if(type==='stone'||type==='paving'){
    // Limestone cladding and plaza paving. Keep the joint size in metres.
    // Use the dominant face plane, so seams continue around returns.
    m.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec2 panelCoords;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>',`
        #include <begin_vertex>
        panelCoords=abs(normal.y)>.7?position.xz:
          vec2(abs(normal.x)>abs(normal.z)?position.z:position.x,position.y);
        `)
      shader.fragmentShader='varying vec2 panelCoords;\n'+shader.fragmentShader.replace(
        '#include <color_fragment>',`
        #include <color_fragment>
        vec2 cell=panelCoords/${type==='stone'?'vec2(1.18,.83)':'vec2(1.5,.75)'};
        vec2 fw=max(fwidth(cell),vec2(.0001));
        vec2 gap=.5-abs(fract(cell)-.5);
        vec2 seam=1.-smoothstep(vec2(-.008)-fw*.5,vec2(.008)+fw*.5,gap);
        float fade=1.-smoothstep(.12,.66,max(fw.x,fw.y));
        float fleck=fract(dot(floor(cell),vec2(.24545,.41931)));
        diffuseColor.rgb*=1.+((fleck-.5)*.074-.38*max(seam.x,seam.y))*fade;
        `)
    }
    m.customProgramCacheKey=()=> 'guomao-joints-'+type
  }
  return m
}

const kinds={stone:'building',glass:'building',alloy:'building',frame:'roof',
  roof:'roof',skylight:'roof',paving:'ground',lawn:'green',pool:'water'}

export class Site {
  constructor(ctx){
    this.ctx=ctx
    this.materials={}
    this.colors=new Map()
    this.buffers={}
  }
  trees(points){
    const [x,z]=this.ctx.xy(...origin)
    this.ctx.trees(points.map(([u,n,h,r,y=0])=>[x+u,y,z-n,h,r]))
  }
  // Quads or triangles, independent normals. Glass UVs are in units of panes.
  face(type,col,a,b,c,d,count=1,level=0,rows=1){
    const buf=this.buffers[type]??={p:[],rgb:[],index:[],uv:[]}
    const i=buf.p.length/3
    let clr=this.colors.get(col)
    if(!clr){
      clr=new T.Color(col).toArray()
      this.colors.set(col,clr)
    }
    buf.p.push(a[0],a[2],-a[1],b[0],b[2],-b[1],c[0],c[2],-c[1])
    buf.rgb.push(...clr,...clr,...clr)
    buf.index.push(i,i+1,i+2)
    if(d){
      buf.p.push(d[0],d[2],-d[1])
      buf.rgb.push(...clr)
      buf.index.push(i,i+2,i+3)
    }
    if(type==='glass'||type==='skylight'){
      buf.uv.push(0,level,count,level,count,level+rows)
      if(d)buf.uv.push(0,level+rows)
    }
  }
  cap(points,col,type='roof'){
    const path=points.map(([x,n])=>new T.Vector2(x,n))
    for(const [i,j,k] of T.ShapeUtils.triangulateShape(path,[]))
      this.face(type,col,points[i],points[j],points[k])
  }
  shell(lo,hi,col,type='stone'){
    close(lo,(a,b,i)=>this.face(type,col,a,b,hi[(i+1)%lo.length],hi[i]))
  }
  block(plan,bottom,top,col,type='stone',lid=col,lidType=type){
    const hi=lift(plan,top)
    if(top>bottom)this.shell(lift(plan,bottom),hi,col,type)
    this.cap(hi,lid,lidType)
  }
  box(x,n,h,w,d,height,col,type='stone'){
    const plan=rect(x,n,w,d)
    if(height)this.shell(lift(plan,h),lift(plan,h+height),col,type)
    this.face(type,col,...lift(plan,h+height))
  }
  // A beam can be a sloping 3D truss member. The extrusion axis is normal
  // to the facade so the steel has a real section from every viewpoint.
  beam(a,b,width,depth,col,type='alloy',axis=[0,0,1]){
    const dir=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize()
    const side=new T.Vector3(...axis).cross(dir)
    if(side.lengthSq()<1e-8)side.set(0,1,0)
    side.normalize()
    const up=dir.clone().cross(side).multiplyScalar(depth*.5)
    side.multiplyScalar(.5*width)
    const ring=p=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t])=>[
      p[0]+s*side.x+t*up.x,p[1]+s*side.y+t*up.y,p[2]+s*side.z+t*up.z])
    const lo=ring(a),hi=ring(b)
    this.shell(lo,hi,col,type)
    this.face(type,col,...lo.reverse())
    this.face(type,col,...hi)
  }
  // Station-paired outlines keep the glazing, spandrel and cover profiles
  // aligned even when two successive slabs are of different sizes.
  curtain(lo,hi,level,tint,band,ratio=.21,bay=1.55){
    const sill=lo.map((a,i)=>mix(a,hi[i],ratio))
    close(lo,(a,b,i)=>{
      const j=(i+1)%lo.length
      const bays=Math.max(1,Math.round(dist(a,b)/bay))
      if(ratio)this.face('alloy',band,a,b,sill[j],sill[i])
      this.face('glass',tint,sill[i],sill[j],hi[j],hi[i],bays,level)
    })
  }
  // Extruded fins, with separate edge and two returns for the shadowed sides.
  fins(lo,hi,pitch,width,depth,col,side,skip=3){
    close(lo,(a,b,k)=>{
      const len=dist(a,b)
      if(len<skip)return
      const num=Math.max(1,Math.round(len/pitch))
      const c=hi[k],d=hi[(k+1)%lo.length]
      const at=edge(a,b),bt=edge(c,d),lenB=dist(c,d)
      for(let i=0;i<=num;i++){
        const u=(.5*width+(len-width)*i/num)
        const v=(.5*width+(lenB-width)*i/num)
        const low=a[2]+(b[2]-a[2])*u/len
        const high=c[2]+(d[2]-c[2])*v/lenB
        const front=(t,z)=>[at(u+t,low,z),bt(v+t,high,z)]
        const [p,q]=front(-.5*width,depth), [r,s]=front(.5*width,depth)
        const [m,n]=front(-.5*width,-.012), [o,l]=front(.5*width,-.012)
        this.face('alloy',col,p,r,s,q)
        this.face('alloy',side,m,p,q,n)
        this.face('alloy',side,r,o,l,s)
        this.face('alloy',col,q,s,l,n)
        this.face('alloy',side,p,m,o,r)
      }
    })
  }
  storeys(plan,base,top,floors,col,band,ratio=.21,bay=1.6){
    let prev=lift(plan,base)
    for(let k=1;k<=floors;k++){
      const next=lift(plan,base+(top-base)*k/floors)
      this.curtain(prev,next,k,col,band,ratio,bay)
      prev=next
    }
  }
  finish(name,h,ref){
    const entries=this.ctx.group.userData.entries??=[]
    const index=ref?entries.push({name,h,ref,src:5})-1:null
    const [x,z]=this.ctx.xy(...origin)
    for(const [type,b] of Object.entries(this.buffers)){
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(b.p,3))
      g.setAttribute('color',new T.Float32BufferAttribute(b.rgb,3))
      if(b.uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2))
      g.setIndex(b.index)
      g.computeVertexNormals()
      const mesh=new T.Mesh(g,this.materials[type]??=surface(type))
      mesh.position.set(x,0,z)
      mesh.name=name+' · '+type
      mesh.userData.kind=kinds[type]
      if(index!==null&&['roof','building'].includes(kinds[type])){
        mesh.userData.ids=new Uint8Array(b.index.length/3).fill(index)
      }
      this.ctx.group.add(mesh)
    }
    this.buffers={}
  }
}
