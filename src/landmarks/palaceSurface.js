import * as T from 'three'
import {liuli} from './palaceLiuli.js'
import {material as cityMaterial,initSurfaces} from '../surfaces.js'
import {addReliefTriangle,indexLevels,distantGrid,distantDrum,useDistant} from './palaceDetail.js'

// All dimensions in the palace frame are metres, ordered east, north, height.
// Keep the photographs in separate materials for independent texel scales,
// repeat modes, relief and attribution. Geometry is batched by semantic class.
const roof=new Set(['glaze','clay','ridge','endTile','guardians','chiwen','rafter','rafterEnd'])
const relief={baoCement:.037,baoScale:.052,paver:.16,slab:.14,plaster:.045,lime:.038,base:.11,panel:.08,post:.1,glaze:.09,
  eastMasonry:.054,eastTimber:.032,eastNiche:.067,eastFrieze:.018,eastAwning:.016,
  tie:.027,tieLower:.028,rafter:.06,dougong:.18,carving:.32,bronze:.13,door:.04,ridge:.15,clay:.048}
const uv=[[0,0],[1,0],[1,1],[0,1]]
export const signs=[-1,1]
export const polygon=(x,n,w,d)=>[[x-w/2,n-d/2],[x+w/2,n-d/2],[x+w/2,n+d/2],[x-w/2,n+d/2]]
export const interpolate=(a,b,t)=>a.map((v,i)=>v+t*(b[i]-v))
export const plane=(x,n,side)=>{
  const dx=[1,0,-1,0][side],dn=[0,1,0,-1][side]
  return (u,v,h)=>[x+dx*u+dn*v,n+dn*u-dx*v,h]
}

// Stagger the paving bonds, mineral colour and worn joints in metre space.
// Raised granite blocks, stair runs and kerbs have their own explicit geometry.
function joints(shader){
  shader.fragmentShader=`
    float stoneHash(vec2 p){
      vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
      q+=dot(q,q.yzx+19.19);
      return fract((q.x+q.y)*q.z);
    }
    float wear(vec2 p){
      vec2 q=floor(p),t=fract(p);
      t=t*t*(3.-2.*t);
      return mix(mix(stoneHash(q),stoneHash(q+vec2(1.,0.)),t.x),
                 mix(stoneHash(q+vec2(0.,1.)),stoneHash(q+vec2(1.)),t.x),t.y);
    }
  `+shader.fragmentShader.replace('#include <map_fragment>',`
    vec2 p = vMapUv;
    p.x += .5 * mod(floor(p.y),2.);
    vec2 k = floor(p);
    vec2 f = fract(p);
    vec2 a = fwidth(vMapUv);
    vec2 z = min(f,1.-f);
    float rnd=stoneHash(k);
    vec2 stepUV=smoothstep(vec2(.004)-.45*a,vec2(.022)+.45*a,z);
    float joint=(1.-min(stepUV.x,stepUV.y))*(1.-smoothstep(.15,.57,max(a.x,a.y)));
    #ifdef STONE_ATLAS
      vec2 cell=mod(floor(vec2(rnd,stoneHash(k.yx+43.8))*4.),4.);
      vec2 uv=(cell+.04+.92*f)*.25;
      vec3 grain=textureGrad(map,uv,dFdx(vMapUv)*.23,dFdy(vMapUv)*.23).rgb;
    #else
      vec3 grain=textureGrad(map,vMapUv+vec2(rnd,rnd*.53),dFdx(vMapUv),dFdy(vMapUv)).rgb;
    #endif
    float stains=.145*wear(vMapUv*.154)+.11*wear(vMapUv*.032);
    diffuseColor.rgb*=grain*(.80+.145*rnd+stains)*(1.-.48*joint);
  `)
}

// Reuse the eight runs in the palace tile photograph for the unglazed
// roofs along the moat. Work in linear light and retain the vertex tint.
function greyTile(shader){
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    vec3 sampleTile = texture2D(map, vMapUv).rgb;
    float value = dot(sampleTile, vec3(.2126,.7152,.0722));
    diffuseColor.rgb *= .36 + 1.58 * value;
  `)
}

// Retain the cracks and the falloff of the plaster sample without
// transferring the vermilion pigment to a grey or limewashed facade.
function limewash(shader){
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    vec3 plasterSample=texture2D(map,vMapUv).rgb;
    float tooth=dot(plasterSample,vec3(.63,.29,.08));
    diffuseColor.rgb *= clamp(.72+.72*tooth,.72,1.11);
  `)
}

class Batch {
  constructor(){
    this.length=0
    this.p=new Float32Array(1536)
    this.uv=new Float32Array(1024)
    this.rgb=new Uint8Array(1536)
    this.ids=[]
    this.changes=[]
  }
  vertex(x,y,z,u,v,c){
    const i=this.length++
    if(i*3===this.p.length){
      for(const key of ['p','uv','rgb']){
        const src=this[key]
        this[key]=new src.constructor(src.length*2)
        this[key].set(src)
      }
    }
    this.p[i*3]=x
    this.p[i*3+1]=y
    this.p[i*3+2]=z
    this.uv[i*2]=u
    this.uv[i*2+1]=v
    this.rgb[i*3]=c[0]
    this.rgb[i*3+1]=c[1]
    this.rgb[i*3+2]=c[2]
    return i
  }
}

// A single glazed-tile mesh used to span the entire 960 m of the palace.
// Route a complete primitive (including all its shared normals) to one cell.
// Three.js culls its actual bounding sphere, so an eave spanning two cells
// remains visible from either side. Keep the small materials in one draw.
const cellSize={glaze:96,clay:96,plain:96,liuli:96,guardians:112,chiwen:112,panel:144,
  base:144,endTile:144,post:144,cuff:144,column:144}

const sharedTextures=new Map()
const paintedSurfaces=new Map()
for(const id of ['shouCoffer','hedge','peony','houGlass','houFan','houPrint'])
  paintedSurfaces.set(id,()=>import('./jingshanPainting.js').then(m=>m.paintGarden(id)))
for(const id of ['baoCement','baoScale','baoPane'])
  paintedSurfaces.set(id,()=>import('./palaceBaoyunFinish.js').then(m=>m.paintBaoyun(id)))
for(const id of ['eastMasonry','eastTimber','eastNiche','eastFrieze','eastAwning'])
  paintedSurfaces.set(id,()=>import('./eastPaint.js').then(m=>m.paintEast(id)))
let profileJob
export async function workshop({group},ox,oz,c,s){
  const profiles=await (profileJob??=fetch('./data/palace/profiles.json').then(response=>{
    if(!response.ok)throw Error('Palace profiles '+response.status)
    return response.json()
  }).catch(error=>{profileJob=null;throw error}))
  const layers=new Map(), colours=new Map()
  const vertex=(a,[x,n,h],u,v,color=0xffffff)=>{
    if(!colours.has(color)){
      const t=new T.Color(color)
      colours.set(color,[Math.round(t.r*255),Math.round(t.g*255),Math.round(t.b*255)])
    }
    return a.vertex(ox+c*x-s*n,h,oz-s*x-c*n,u,v,colours.get(color))
  }
  function batch(mat,kind,x,n){
    const key=mat+'-'+(kind??(roof.has(mat)?'roof':'building'))
    const size=cellSize[mat]
    const zone=size?Math.round(x/size)+32*Math.round(n/size):0
    let cells=layers.get(key)
    if(!cells)layers.set(key,cells=new Map())
    let data=cells.get(zone)
    if(!data)cells.set(zone,data=new Batch())
    return data
  }
  function face(mat,p,col=0xffffff,kind,tex=uv){
    const a=batch(mat,kind,p[0][0],p[0][1]),first=a.length
    // Match the continuous world-space UVs of the surrounding park tiles.
    if(mat==='grass')tex=p.map(([x,n])=>[ox+c*x-s*n,-oz+s*x+c*n])
    for(let i=0;i<p.length;i++)vertex(a,p[i],...tex[i],col)
    for(let i=2;i<p.length;i++)a.ids.push(first,first+i-1,first+i)
  }
  function quad(mat,p,col,kind,u=1,v=1,x=0,y=0){
    face(mat,p,col,kind,[[x,y],[x+u,y],[x+u,y+v],[x,y+v]])
  }
  function band(mat,a,b,h,col=0xffffff,kind,repeat=1){
    const up=([x,n,z])=>[x,n,z+h]
    quad(mat,[a,b,up(b),up(a)],col,kind,repeat)
  }
  function wall(mat,p,z,h,col,kind,spacing=0){
    p.forEach(([x,n],i)=>{
      const [a,b]=p[(i+1)%p.length]
      if(mat==='plaster'||mat==='lime'){
        const u=Math.abs(a-x)>Math.abs(b-n)?x:n,v=Math.abs(a-x)>Math.abs(b-n)?a:b
        quad(mat,[[x,n,z],[a,b,z],[a,b,z+h],[x,n,z+h]],col,kind,(v-u)/26,h/13.6,u/26,z/13.6)
        return
      }
      band(mat,[x,n,z],[a,b,z],h,col,kind,spacing?Math.max(1,Math.round(Math.hypot(a-x,b-n)/spacing)):1)
    })
  }
  function horizontal(mat,p,z,col,kind='building',w=1,d=w){
    const shape=p.map(([x,y])=>new T.Vector2(x,y))
    for(const tri of T.ShapeUtils.triangulateShape(shape,[])){
      face(mat,tri.map(i=>[...p[i],z]),col,kind,tri.map(i=>[p[i][0]/w,p[i][1]/d]))
    }
  }
  function block(mat,x,n,z,w,d,h,col=0xffffff,kind,spacing=0){
    const p=polygon(x,n,w,d)
    if(h)wall(mat,p,z,h,col,kind,spacing)
    quad(mat,p.map(v=>[...v,z+h]),col,kind,spacing?w/spacing:1,spacing?d/spacing:1)
  }
  function drum(mat,x,n,h,r,R,height,col,kind,segments=12){
    const a=batch(mat,kind,x,n),k=a.length
    const start=a.ids.length
    for(let i=0;i<=segments;i++){
      const t=2*Math.PI*i/segments,dx=Math.cos(t),dn=Math.sin(t)
      const u=i/segments*(mat==='cuff'?3:mat==='post'?2:1)
      vertex(a,[x+r*dx,n+r*dn,h],u,0,col)
      vertex(a,[x+R*dx,n+R*dn,h+height],u,1,col)
      const j=k+2*i
      if(i)a.ids.push(j-2,j,j+1,j-2,j+1,j-1)
    }
    if(R>0)for(let i=2;i<segments;i++)a.ids.push(k+1,k+2*i-1,k+2*i+1)
    if(segments>=10&&Math.max(r,R)<.75)
      a.changes.push([start,a.ids.length,distantDrum(k,segments,R>0)])
  }
  // Connect a stack of equal-length rings. Ribs and curved ceramic runs use
  // shared vertices so highlights travel continuously down each half-round.
  function grid(mat,rows,col=0xffffff,kind){
    const [x,n]=rows[0][0][0]
    const a=batch(mat,kind,x,n),w=rows[0].length
    const first=a.length,start=a.ids.length
    rows.forEach((row,j)=>row.forEach(([p,u,v],i)=>{
      const k=vertex(a,p,u,v,col)
      if(i&&j){
        const match=(r,s)=>r[0]===s[0]&&r[1]===s[1]&&r[2]===s[2]
        if(!match(rows[j-1][i-1][0],rows[j-1][i][0]))a.ids.push(k-w-1,k-w,k)
        if(!match(row[i-1][0],row[i][0]))a.ids.push(k-w-1,k,k-1)
      }
    }))
    if((mat==='glaze'||mat==='clay'||mat==='plain'||mat==='liuli')&&w>48){
      const [u,v]=rows[0][w-1][0]
      const pitch=Math.hypot(x-u,n-v)/(w-1)
      if(pitch>.01&&pitch<.2){
        const stride=pitch<.1?4:3
        a.changes.push([start,a.ids.length,distantGrid(first,w,rows.length,stride)])
      }
    }
  }
  // Cross-sections closed along the silhouette. The photographed side relief
  // is mirrored about the ridge for the unobserved side.
  function figure(mat,profile,point,u0=0,span=1){
    const [x,n]=point(.5,.5,0)
    const a=batch(mat,undefined,x,n),w=profile[0].length,h=profile.length
    const rim=new Set()
    const index=profile.map((row,j)=>row.map((r,i)=>{
      if(!r)return
      // Let the two half shells meet along a smoothly rounded outside edge.
      // Corners with only three samples get a triangle rather than a stair step.
      let x=0,y=0,edge=false
      for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(!profile[j+b]?.[i+a]){
        x-=a
        y-=b
        edge=true
      }
      const u=(i+x*.071)/(w-1),v=1-(j+y*.071)/(h-1)
      const d=edge?0:r/255
      const k=vertex(a,point(u,v,-d),u0+u*span,v)
      if(edge)rim.add(k)
      vertex(a,point(u,v,d),u0+u*span,v)
      return k
    }))
    for(let j=0;j<h-1;j++)for(let i=0;i<w-1;i++){
      const line=index[j],next=index[j+1]
      const loop=[line[i],line[i+1],next[i+1],next[i]].filter(k=>k!==undefined)
      if(loop.length<3)continue
      const [p,q,r,s]=loop
      addReliefTriangle(a.ids,rim,p,q,r)
      if(loop.length===4)addReliefTriangle(a.ids,rim,p,r,s)
    }
  }
  async function finish(){
    const textures=new Map(),loader=new T.TextureLoader()
    const entries=[...layers.keys()]
    await Promise.all([...new Set(entries.map(k=>k.split('-')[0]))].map(async mat=>{
      if(mat==='plain'||mat==='liuli')return
      if(mat==='grass'){
        if(!cityMaterial('grass'))await initSurfaces()
        return
      }
      const draw=paintedSurfaces.get(mat)
      if(draw){
        if(!sharedTextures.has(mat)){
          sharedTextures.set(mat,draw().then(canvas=>{
            const tex=new T.CanvasTexture(canvas)
            tex.colorSpace=T.SRGBColorSpace
            tex.anisotropy=8
            tex.wrapT=tex.wrapS=T.RepeatWrapping
            return tex
          }).catch(error=>{sharedTextures.delete(mat);throw error}))
        }
        textures.set(mat,await sharedTextures.get(mat))
        return
      }
      const id=mat==='court'?'paver':mat==='path'?'slab':mat==='clay'?'glaze':mat==='lime'?'plaster':mat
      if(!sharedTextures.has(id))sharedTextures.set(id,
        loader.loadAsync('./data/palace/'+id+'.webp').catch(error=>{sharedTextures.delete(id);throw error}))
      const tex=await sharedTextures.get(id)
      tex.colorSpace=T.SRGBColorSpace
      tex.anisotropy=8
      if(!['chiwen','guardians','plaque','meridian'].includes(id)){
        tex.wrapT=tex.wrapS=['paver','slab','plaster'].includes(id)?T.MirroredRepeatWrapping:T.RepeatWrapping
      }
      textures.set(mat,tex)
    }))
    for(const key of entries){
      const [id,kind]=key.split('-'),map=textures.get(id)??null
      const material=id==='grass'?cityMaterial('grass'):new T.MeshStandardMaterial({
        map,vertexColors:true,side:T.DoubleSide,
        roughness:id==='baoPane'?.24:id==='baoScale'?.71:id==='clay'?.84:kind==='roof'?.47:id==='column'?.52:.87,
        bumpMap:relief[id]?map:null,bumpScale:relief[id]??0,
      })
      if(id==='clay')material.onBeforeCompile=greyTile
      if(id==='lime')material.onBeforeCompile=limewash
      if(id==='liuli')liuli(material)
      if(id==='court'||id==='path'){
        material.onBeforeCompile=joints
        if(id==='court')material.defines={...material.defines,STONE_ATLAS:1}
      }
      const cells=layers.get(key)
      for(const [zone,a] of cells){
        const geom=new T.BufferGeometry()
        geom.setAttribute('position',new T.BufferAttribute(a.p.slice(0,3*a.length),3))
        geom.setAttribute('uv',new T.BufferAttribute(a.uv.slice(0,2*a.length),2))
        geom.setAttribute('color',new T.BufferAttribute(a.rgb.slice(0,3*a.length),3,true))
        const {fine,coarse}=indexLevels(geom.attributes.position.array,a.ids,a.changes)
        if(!fine.length)continue
        geom.setIndex(fine)
        geom.computeVertexNormals()
        const mesh=new T.Mesh(geom,material)
        if(coarse?.length){
          const count=fine.length,short=coarse.length
          const ArrayType=a.length>65535?Uint32Array:Uint16Array
          const indices=new ArrayType(count+short)
          indices.set(fine)
          indices.set(coarse,count)
          geom.setIndex(new T.BufferAttribute(indices,1))
          geom.computeBoundingBox()
          geom.setDrawRange(0,count)
          mesh.onBeforeRender=function(renderer,scene,camera){
            if(!camera.isPerspectiveCamera)return
            const wasDistant=geom.drawRange.start>0
            const far=useDistant(geom.boundingBox.distanceToPoint(camera.position),
              camera.projectionMatrix.elements[5],renderer.domElement.height,wasDistant)
            if(far!==wasDistant)geom.setDrawRange(far?count:0,far?short:count)
          }
        }
        mesh.name='紫禁城 · '+key
        mesh.userData.kind=kind
        group.add(mesh)
        cells.delete(zone)
      }
      layers.delete(key)
    }
  }
  return {profiles,face,quad,grid,block,band,wall,drum,horizontal,figure,finish}
}
