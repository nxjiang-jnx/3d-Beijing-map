import {material} from './surfaces.js'
import {buildingPoint,buildingProfile,layout,matchedParts} from './envelope.js'
import {elevation,roofEdge} from './facadeGeometry.js'
import {facadeGlass} from './facadeMaterial.js'
import {waterFinish} from './water.js'
import {addVegetation,disposeVegetation} from './vegetation.js'
import {streetGeometry} from './streets.js'
import * as T from 'three'

export const size = 1024
export const xy = (lon,lat) => [(lon-116.3908)*85500, (39.914-lat)*111034]
export const geo = (x,z) => [116.3908+x/85500, 39.914-z/111034]
export const palette = {
  ground:0xc8c0ad, building:0xee996b, roof:0xc4523a, wall:0x793f51,
  water:0x458ebb, tree:0x4c975e, green:0x91bc79, road:0x586776, bridge:0xf6cc72
}
const classes = new Map()
export function setMode(group, mode) {
  group.traverse(m => {
    if (!m.isMesh) return
    const {kind, base} = m.userData
    m.visible = mode === 'photo' ? kind === 'image' : kind !== 'image' || mode === 'model'
    if (kind === 'green') m.visible = mode !== 'photo'
    if (mode === 'semantic' && kind !== 'image') {
      if (!classes.has(kind)) classes.set(kind,new T.MeshBasicMaterial({
        color:palette[kind] ?? palette.building, side:T.DoubleSide
      }))
      m.material = m.userData.semantic ?? classes.get(kind)
    } else m.material = base
  })
}

export function prepare(mesh, kind) {
  if(kind==='water' && mesh.material.isMeshStandardMaterial)waterFinish(mesh.material)
  mesh.userData.kind = kind
  mesh.userData.base = mesh.material
  mesh.receiveShadow = kind !== 'image'
  mesh.castShadow = !['image','ground','road','water','green'].includes(kind)
  return mesh
}

// Group the thousands of fixed-size ornament meshes by semantic class.
// Retain existing indexed colour batches, textured signs and their own materials.
export function combine(group) {
  const batches = new Map(), v = new T.Vector3(), normal = new T.Matrix3()
  group.updateMatrixWorld(true)
  for (const m of [...group.children]) {
    if (!m.isMesh) continue
    const kind = m.userData.kind ?? 'building'
    if (m.userData.preserve || m.material.vertexColors || m.material.map || m.material.transparent) {
      prepare(m,kind)
      continue
    }
    const data = batches.get(kind) ?? {pos:[],norm:[],rgb:[],idx:[]}
    batches.set(kind,data)
    const g = m.geometry, start = data.pos.length/3
    if (!g.attributes.normal) g.computeVertexNormals()
    normal.getNormalMatrix(m.matrixWorld)
    for(let a=0;a<g.attributes.position.count;a++){
      v.fromBufferAttribute(g.attributes.position,a).applyMatrix4(m.matrixWorld)
      data.pos.push(v.x,v.y,v.z)
      v.fromBufferAttribute(g.attributes.normal,a).applyNormalMatrix(normal)
      data.norm.push(v.x,v.y,v.z)
      const {r,g:green,b} = m.material.color
      data.rgb.push(r,green,b)
    }
    const ids = g.index?.array
    for(let n=0;n<(ids?.length??g.attributes.position.count);n++)data.idx.push(start+(ids?ids[n]:n))
    group.remove(m)
  }
  for(const [kind,b] of batches) {
    const g = new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(b.pos,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(b.norm,3))
    g.setAttribute('color',new T.Float32BufferAttribute(b.rgb,3))
    g.setIndex(b.idx)
    group.add(prepare(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide})),kind))
  }
}

export function exclusions(polygons){
  const areas = polygons.map(poly => {
    const pts = poly.map(p=>xy(...p))
    return {pts, box:new T.Box2().setFromPoints(pts.map(([x,z])=>new T.Vector2(x,z)))}
  })
  return (x,z)=>{
    for(const {pts,box} of areas){
      if(x<box.min.x || x>box.max.x || z<box.min.y || z>box.max.y)continue
      let inside = false
      for(let i=0,j=pts.length-1;i<pts.length;j=i++){
        const [a,b]=pts[i], [c,d]=pts[j]
        if ((b>z)!==(d>z) && x<(c-a)*(z-b)/(d-b)+a) inside=!inside
      }
      if (inside) return true
    }
    return false
  }
}

export class Batch {
  p=[]; c=[]; uv=[]; idx=[]; ids=[]
  vertex(x,y,z,color,u=0,v=0){
    this.p.push(x,y,z)
    this.c.push(color.r,color.g,color.b)
    this.uv.push(u,v)
  }
  quad(a,b,c,d,color,width=0,height=0,v0=0,u0=0){
    const n = this.p.length/3
    this.vertex(...a,color,u0,v0)
    this.vertex(...b,color,u0+width,v0)
    this.vertex(...c,color,u0+width,v0+height)
    this.vertex(...d,color,u0,v0+height)
    this.idx.push(n,n+1,n+2,n,n+2,n+3)
  }
  flat(loops,y,color,i,j){
    if (!loops.length || loops[0].length<6) return
    const paths = loops.map(loop=>{
      const pts = []
      for(let k=0;k<loop.length;k+=2)pts.push(new T.Vector2(loop[k]*.1,loop[k+1]*.1))
      return pts
    })
    const offset = this.p.length/3
    const tris = T.ShapeUtils.triangulateShape(paths[0],paths.slice(1))
    for(const path of paths)for(const {x,y:z} of path)
      this.vertex(x,y,z,color,x,-z)
    for(const [a,b,c] of tris)this.idx.push(offset+a,offset+c,offset+b)
  }
  end(group,kind,material) {
    if(!this.p.length)return
    const g = new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.p,3))
    g.setAttribute('color',new T.Float32BufferAttribute(this.c,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
    g.setIndex(this.idx)
    g.computeVertexNormals()
    const mesh = prepare(new T.Mesh(g,material??new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true})),kind)
    mesh.userData.ids = this.ids
    group.add(mesh)
    return mesh
  }
}


const white=new T.Color(0xffffff), ash=new T.Color(0xb5b9b8), blue=new T.Color(0x427f83)
const walk=new T.Color(0xbec3c4), wood=new T.Color(0x5c372f)
const metal=new T.Color(0x747a7f),edge=new T.Color(0x928e87),zinc=new T.Color(0xc0c8c9)

function row(batch,a,b,y,top,col,off=0,v0=0) {
  const len=Math.hypot(b.x-a.x,b.z-a.z)
  const dx=off*(b.z-a.z)/len,dz=-off*(b.x-a.x)/len
  batch.quad([a.x+dx,y,a.z+dz],[b.x+dx,y,b.z+dz],[b.x+dx,top,b.z+dz],[a.x+dx,top,a.z+dz],col,len,top-y,v0)
}
function bySide(loop,fn,hole=false){
  let area=0
  for(let k=0;k<loop.length;k+=2)area+=loop[k]*loop[(k+3)%loop.length]-loop[k+1]*loop[(k+2)%loop.length]
  const p=[]
  for(let k=0;k<loop.length;k+=2)p.push({x:loop[k]*.1,z:loop[k+1]*.1})
  // Keep the open side on the right. For an inner ring this is the courtyard.
  if((area<0)!==hole)p.reverse()
  for(let k=0;k<p.length;k++){
    const a=p[k],b=p[(k+1)%p.length], length=Math.hypot(a.x-b.x,a.z-b.z)
    if(length>.05)fn(a,b,length)
  }
}
const distance=(a,b)=>Math.hypot(b.x-a.x,b.z-a.z)
// Some OSM rectangles have vertices where a path or adjacent building meets
// an eave. Identify four nearly orthogonal turns, retaining every vertex
// in the roof triangles. Reject setbacks, concave corners and short spurs.
export function roofSides(points){
  const n=points.length,starts=[]
  if(n<5||n>64)return null
  for(let j=0;j<n;j++){
    const a=points[(j+n-1)%n],b=points[j],c=points[(j+1)%n]
    const turn=((b.x-a.x)*(c.z-b.z)-(b.z-a.z)*(c.x-b.x))/(distance(a,b)*distance(b,c))
    if(!Number.isFinite(turn))return null
    if(turn>.86)starts.push(j)
  }
  if(starts.length!==4)return null
  const edges=[]
  for(let j=0;j<4;j++){
    const start=starts[j],end=j<3?starts[j+1]:starts[0]+n
    const a=points[start],b=points[end%n],dx=b.x-a.x,dz=b.z-a.z
    const length=distance(a,b)
    if(length<1.5)return null
    const edge=[a]
    let previous=0
    for(let k=start+1;k<end;k++){
      const p=points[k%n],x=p.x-a.x,z=p.z-a.z
      const t=(x*dx+z*dz)/(length*length)
      if(t<=previous||t>=1||Math.abs(x*dz-z*dx)>.12*length)return null
      edge.push(p)
      previous=t
    }
    edges.push([...edge,b])
  }
  return edges
}
function addRidge(batch,face,loop,eave,peak,color,shape,wallTone,documented,orientation){
  const outline=[]
  bySide(loop,a=>outline.push(a))
  const edges=outline.length===4?null:documented&&roofSides(outline)
  if(!edges&&outline.length!==4)return false
  const p=edges?edges.map(e=>e[0]):outline
  if((distance(p[0],p[1])<distance(p[1],p[2]))!==(orientation==='across')){
    p.push(p.shift())
    if(edges)edges.push(edges.shift())
  }
  const [a,b,c,d]=p, u=distance(a,b),v=distance(a,d)
  if(Math.abs(u-distance(c,d))>u*.23 || Math.abs(v-distance(b,c))>v*.23)return false
  const inset=shape==='pyramidal'?.5:shape==='hipped'?Math.min(.5,.5*v/u):shape==='half-hipped'?Math.min(.22,.23*v/u):0
  const mid=(a,b,c,d)=>[(a.x+b.x+inset*(c.x+d.x-a.x-b.x))/2,peak,(a.z+b.z+inset*(c.z+d.z-a.z-b.z))/2]
  const l=mid(a,d,b,c),r=mid(b,c,a,d)
  const runs=edges?[edges[0],edges[2].slice().reverse()]:[[a,b],[d,c]]
  for(const path of runs){
    if(inset===.5){
      for(let j=1;j<path.length;j++){
        const n=batch.p.length/3,s=path[j-1],t=path[j]
        batch.vertex(s.x,eave,s.z,color,distance(path[0],s),0)
        batch.vertex(t.x,eave,t.z,color,distance(path[0],t),0)
        batch.vertex(...l,color,u*.5,Math.hypot(peak-eave,v*.5))
        batch.idx.push(n,n+1,n+2)
      }
      continue
    }
    if(path.length===2){
      const [s,t]=path
      batch.quad([s.x,eave,s.z],[t.x,eave,t.z],r,l,color,u,v*.6)
      continue
    }
    const from=path[0],to=path.at(-1),length=distance(from,to)
    const top=p=>{
      const t=((p.x-from.x)*(to.x-from.x)+(p.z-from.z)*(to.z-from.z))/(length*length)
      return [l[0]+t*(r[0]-l[0]),peak,l[2]+t*(r[2]-l[2])]
    }
    for(let j=1;j<path.length;j++){
      const s=path[j-1],t=path[j]
      batch.quad([s.x,eave,s.z],[t.x,eave,t.z],top(t),top(s),color,distance(s,t),v*.6,0,distance(from,s))
    }
  }
  for(const [path,m] of [[edges?.[3]??[a,d],l],[edges?.[1]??[b,c],r]]){
    const end=inset?batch:face,tone=inset?color:wallTone
    if(!end)continue // Open gable on a mapped canopy.
    for(let j=1;j<path.length;j++){
      const k=end.p.length/3,s=path[j-1],t=path[j]
      end.vertex(s.x,eave,s.z,tone,distance(path[0],s),0)
      end.vertex(t.x,eave,t.z,tone,distance(path[0],t),0)
      end.vertex(...m,tone,v*.5,Math.hypot(peak-eave,inset*u))
      end.idx.push(k,k+1,k+2)
    }
  }
  if(inset===.5)return {a,b}
  const ridge=new T.Color(.32,.33,.33)
  const dz=.13*(b.z-a.z)/u,dx=.13*(b.x-a.x)/u
  batch.quad([l[0]-dz,peak+.08,l[2]+dx],[r[0]-dz,peak+.08,r[2]+dx],
    [r[0]+dz,peak+.08,r[2]-dx],[l[0]+dz,peak+.08,l[2]-dx],ridge,u,.26)
  return {a,b}
}
function attribColor(value){
  if(typeof value!=='string')return
  const tag=value.trim().toLowerCase()
  if(/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/.test(tag)||Object.hasOwn(T.Color.NAMES,tag))
    return new T.Color(tag)
}

function roofTint(photo,fallback){
  if(!photo || photo[3]>=30)return fallback
  const [r,g,b]=photo
  // Skip deep shade, empty samples and residual vegetation. The survey RGB
  // already substitutes December pixels for green June pixels (evidence.py).
  if(r+g+b<120 || g>Math.max(r,b)+10)return fallback
  return new T.Color().setRGB(r/255,g/255,b/255,T.SRGBColorSpace).lerp(fallback,.5)
}

function roofMetres(value){
  if(typeof value!=='string')return
  const tag=value.trim().toLowerCase()
  const inches=/^(\d+)'\s*(\d+(?:\.\d+)?)"$/.exec(tag)
  if(inches && Number(inches[2])<12)return Number(inches[1])*.3048+Number(inches[2])*.0254
  const parts=/^(\d+(?:\.\d+)?|\.\d+)\s*(m|metres?|meters?|cm|ft|feet|foot|')?$/.exec(tag)
  if(!parts)return
  const unit=parts[2]
  return Number(parts[1])*(unit==='cm'?.01:['ft','feet','foot',"'"].includes(unit)?.3048:1)
}

export function blocks(tile,data,i,j,excluded,network,survey,excludePlanting=excluded,architecture,coverStreets=excluded) {
  const oldWalls=new Batch(),walls=new Batch(),stone=new Batch(),roof=new Batch(),hip=new Batch(),water=new Batch()
  const green=new Batch(),glass=new Batch(),bands=new Batch(),parapets=new Batch(),land=new Batch()
  const conflicts=new Set(survey?.check)
  const entries=[]
  const tileKey=i+'_'+j
  const x0=i*size, z0=j*size
  land.quad([x0,0,z0],[x0+size,0,z0],[x0+size,0,z0+size],[x0,0,z0+size],walk,size,size)
  for(const [k,feature] of data.b.entries()){
    if(survey?.omit?.includes(k))continue
    const loops=feature[3]
    const [h,src,name,,ref]=feature
    const [osm,photo]=survey?.a[k]??[]
    const [oid,overlap]=osm??[]
    const [x,z]=buildingPoint(loops)
    if(excluded(x,z))continue
    const trusted=!!osm&&(overlap>.55||(overlap===0&&photo===null))
    const [,,use,form,roofRise,roofColor,roofType,wallType,wallColor]=trusted?osm:[]
    const info=trusted?architecture?.[oid]:undefined
    const levels=ref?.[2]??info?.levels??(src===1?Math.max(1,Math.round(h/3.15)):undefined)
    const srcBase=info?.base??(info?.minLevel||0)*3.15
    const entry={h,src,name,x,z,oid,overlap,photo,loops,levels,ref,
      sourceKey:tileKey+' / '+k,check:conflicts.has(k)}
    const id=entries.push(entry)-1
    const parts=matchedParts(info,loops,overlap,photo)
    if(parts){
      entry.parts=parts.length
      entry.modelHeight=Math.max(...parts.map(p=>p.h))
    }
    let minEave=Infinity
    const faces=new Set()
    for(const sub of parts||[null]){
      const outline=sub?[sub.ring]:loops
      const height=sub?sub.h:h
      const start=sub?sub.base||0:srcBase
      const base=start>=0&&start+1.8<height?start:0
      const type=sub?.type??use,shape=sub?.shape??form
      const masonry=sub?.wallType??wallType,cover=sub?.roofType??roofType
      const canopy=type==='roof'||type==='carport'
      const stories=sub?sub.levels:levels?Math.max(1,levels-(info?.minLevel||0)):undefined
      const localOld=Math.abs(x)<3550&&Math.abs(z)<3850&&height<9.6&&base===0&&
        ['yes','house','bungalow','residential',undefined,null].includes(type)&&!info?.use&&
        shape!=='flat'&&masonry!=='glass'&&masonry!=='concrete'&&!(stories>1)
      const key=buildingProfile(type,name,height,masonry,localOld,info?.use)
      const hutong=key==='courtyard'
      const brick=hutong||masonry==='brick'||masonry==='brickwork'
      const wall=brick?oldWalls:masonry==='stone'||masonry==='limestone'?stone:walls
      const roughCover=cover==='roof_tiles'||cover==='tile'||cover==='tiles'
      const pitch=shape?['gabled','hipped','half-hipped','pyramidal'].includes(shape):hutong||roughCover
      const path=outline[0],edges=[]
      let span=Infinity,longest=0
      for(const [ring,loop] of outline.entries())bySide(loop,(a,b,len)=>{
        edges.push([a,b,len,ring])
        if(!ring){
          longest=Math.max(longest,len)
          if(len>=1.8)span=Math.min(span,len)
        }
      },ring>0)
      const riseTag=roofMetres(sub?.rise??roofRise)
      const limit=Math.max(0,height-base-(canopy?.12:2*(stories??1)))
      const rise=riseTag<=limit?riseTag:Math.min(limit,.4*(height-base),1.65,.239*span)
      // Use the survey RGB sample only on roofs. Wall pigments come from
      // mapped colours or explicitly estimated use/material palettes.
      const shade=attribColor(sub?.roofColor??roofColor)||
        roofTint(photo,hutong?ash:cover==='metal'?zinc:walk)
      const profile=layout(key,height-base,stories)
      const color=attribColor(sub?.wallColor??wallColor)||
        (brick?white:masonry==='metal'?zinc:new T.Color(profile.wall))
      let eave=height
      const angled=outline.length===1&&pitch&&rise>0&&
        addRidge(hip,canopy?null:wall,path,height-rise,height,shade,shape,color,
          trusted&&!!shape,sub?.orientation??info?.orientation)
      if(angled)eave-=rise
      else{
        // Coping is included in the height. Avoid raising surveyed rooflines.
        const curb=!canopy&&height-base>5&&!parts&&type!=='wall'&&type!=='shed'
        if(curb)eave-=Math.min(.39,(height-base)*.04)
        roof.flat(outline,eave,shade,i,j)
        if(curb){
          const cap=color.clone().lerp(ash,.27)
          for(const [a,b,len] of edges)roofEdge(parapets,a,b,len,eave,cap,metal,.235,height-eave)
        }
      }
      minEave=Math.min(minEave,eave)
      const modules=layout(key,eave-base,stories)
      faces.add(canopy?'开敞雨棚':modules.label)
      if(canopy)continue
      const trim=hutong?wood:key==='office'||masonry==='metal'?metal:color.clone().lerp(edge,.55)
      const stock={wall,trim:bands,glass,face:color,profile:modules,frame:trim,
        pane:new T.Color(modules.glass),shadow:trim.clone().multiplyScalar(.54)}
      for(const [a,b,len,ring] of edges){
        if(angled&&hutong){
          const {a:p,b:q}=angled
          const along=Math.abs((b.x-a.x)*(q.x-p.x)+(b.z-a.z)*(q.z-p.z))
          row(bands,a,b,base+.035,base+.39,edge,.042)
          if(along<len*Math.hypot(q.x-p.x,q.z-p.z)*.65){
            row(wall,a,b,base,eave,color)
            continue
          }
          row(bands,a,b,eave-.19,eave-.095,metal,.185)
          row(bands,a,b,eave-.095,eave+.015,edge,.28)
        }
        elevation(stock,a,b,len,base,eave,longest,info?.entrances,ring>0)
      }
    }
    entry.eave=minEave
    entry.hutong=faces.has('院落木窗')
    entry.facade=[...faces].join('、')+'（推算）'
    for(const batch of [roof,hip,walls,oldWalls,stone,glass,bands,parapets])
      while(batch.ids.length<batch.idx.length/3)batch.ids.push(id)
  }
  for(const loops of data.w)water.flat(loops,.04,blue,i,j)
  for(const loops of data.g)green.flat(loops,.017,white,i,j)
  // Independent vector outlines. The lawn material is applied in metres.
  for(const loops of survey?.planting??[]){
    const path=loops[0]
    if(excludePlanting(path[0]*.1,path[1]*.1))continue
    green.flat(loops,.025,white,i,j)
  }
  // A city park polygon may contain a lake. Keep the park under the
  // water at grazing angles without changing the heights of roads or bridges.
  const paved=material('paving'),lawn=material('grass')
  const groundMat=paved.clone(),grassMat=lawn.clone()
  for(const [mat,offset] of [[groundMat,22],[grassMat,8]]){
    mat.userData.shared=false
    mat.polygonOffset=true
    mat.polygonOffsetUnits=offset
  }
  land.end(tile,'ground',groundMat)
  oldWalls.end(tile,'building',material('masonry'))
  walls.end(tile,'building',material('concrete'))
  stone.end(tile,'building',material('stone'))
  glass.end(tile,'building',facadeGlass())
  bands.end(tile,'building')
  parapets.end(tile,'roof')
  roof.end(tile,'roof',material('granite'))
  hip.end(tile,'roof',material('roof'))
  const lake=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,envMapIntensity:1.15})
  water.end(tile,'water',lake)
  green.end(tile,'green',grassMat)
  const ways=network??data.r.map(([width,pts])=>{
    const line=[]
    for(let k=0;k<pts.length;k+=2)line.push(pts[k],pts[k+1],0)
    return [[width,width>=6?2:width>3?1:0,false,false,false,width>=9],line]
  })
  streetGeometry(tile,ways,coverStreets)
  tile.userData.entries=entries
  if(survey){
    const points=[]
    for(const [dx,dz,strength,winter] of survey.t){
      const x=x0+dx+.5,z=z0+dz+.5
      if(excludePlanting(x,z))continue
      const r=2.5+(strength-150)/72
      points.push([x,0,z,r*(2.42+(dx%11)*.065),r,winter>16?'pine':undefined])
    }
    addVegetation(tile,points)
  }
}

// Maintain the skyline beyond the detailed street tiles. Retain every ring,
// including holes. Transition to the full facade when the street loads.
function distantGround(group,data,i,j,excluded){
  const x=i*size,z=j*size,land=new Batch(),parks=new Batch(),lakes=new Batch(),roads=new Batch()
  const plaza=new T.Color(0x80796f),green=new T.Color(0x777b50),grass=new T.Color(0x81875c)
  const asphalt=new T.Color(0x615f5b),lake=new T.Color(0x597574)
  land.quad([x,0,z],[x+size,0,z],[x+size,0,z+size],[x,0,z+size],plaza)
  for(const loops of data.g)parks.flat(loops,.017,grass)
  for(const loops of data.p)parks.flat(loops,.025,green)
  for(const loops of data.w)lakes.flat(loops,.04,lake)
  for(const [width,pts] of data.r){
    for(let k=3;k<pts.length;k+=3){
      const ax=pts[k-3]*.1,az=pts[k-2]*.1,bx=pts[k]*.1,bz=pts[k+1]*.1
      const a=.115+pts[k-1]*.01,b=.115+pts[k+2]*.01
      const len=Math.hypot(bx-ax,bz-az)
      if(len<.01)continue
      const dx=(bz-az)*width*.5/len,dz=(ax-bx)*width*.5/len
      roads.quad([ax+dx,a,az+dz],[bx+dx,b,bz+dz],[bx-dx,b,bz-dz],[ax-dx,a,az-dz],asphalt)
    }
  }
  // At these distances a mature crown occupies only a few pixels. Use
  // the same tree atlas and actual mapped positions, with no extra trunks.
  const points=[]
  for(const [a,b] of data.t){
    const u=x+a+.5,v=z+b+.5
    if(!excluded(u,v))points.push([u,0,v,8+(a%5),3.5+(b%5)*.22])
  }
  const trees=addVegetation(group,points)
  trees?.traverse(m=>{m.castShadow=m.receiveShadow=false})
  for(const [batch,kind,offset] of [[land,'ground',22],[parks,'green',8],[lakes,'water',2],[roads,'road',0]]){
    if(!batch.p.length)continue
    const m=batch.end(group,kind,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,
      polygonOffset:!!offset,polygonOffsetUnits:offset}))
    m.castShadow=m.receiveShadow=false
    m.raycast=()=>{}
  }
}
export function distantBuildings(group,data,excluded,i,j,excludePlanting=excluded){
  if(data.b)distantGround(group,data,i,j,excludePlanting)
  const buildings=data.b??data
  const walls=new Batch(),roofs=new Batch()
  const farWall=[0x79756e,0x747672,0x83807b,0x565f65,0x76726e].map(c=>new T.Color(c))
  const farRoof=new T.Color(0x777268)
  for(const [h,loops] of buildings){
    const [x,z]=buildingPoint(loops)
    if(excluded(x,z))continue
    const tint=farWall[h>=45?3:Math.floor(Math.abs(x+z))%farWall.length]
    roofs.flat(loops,h,farRoof)
    for(const loop of loops)bySide(loop,(a,b)=>row(walls,a,b,-1,h,tint))
  }
  for(const [batch,kind] of [[walls,'building'],[roofs,'roof']]){
    const m=batch.end(group,kind,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
    if(m){m.castShadow=m.receiveShadow=false;m.raycast=()=>{}}
  }
}

export function release(tile){
  disposeVegetation(tile)
  tile.traverse(m=>{
    if(!m.isMesh)return
    m.geometry.dispose()
    const mat=m.userData.base
    if(mat&&!mat.userData.shared)mat.dispose()
  })
  tile.removeFromParent()
}
