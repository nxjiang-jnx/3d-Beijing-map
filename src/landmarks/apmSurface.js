import * as T from 'three'
import {apmFinish} from './apmMaterials.js'
import {cleanIndex} from './palaceDetail.js'

// Local axes follow the long shopfront. Points are [east, south, height]
// in metres, converted only at vertex submission to the city's Y-up frame.
const c=.99945,s=.03312
export const apmWorld=(x,z,h=0)=>[1234.3+c*x+s*z,h,70.6-s*x+c*z]
const rise=([x,z,h],d)=>[x,z,h+d]
const kinds=new Set(['building','roof','wall','road','bridge','water','green','ground','tree'])

export function apmShop({group},world=apmWorld){
  const layers=new Map(),materials=new Map(),colours=new Map()
  let closed=false
  function material(name,mat){
    if(mat){
      if(closed||materials.has(name)||!mat.isMaterial)throw Error('Invalid apm material '+name)
      materials.set(name,mat)
    }
    if(!materials.has(name))materials.set(name,apmFinish(name))
    return materials.get(name)
  }
  function layer(id,kind){
    if(closed||!kinds.has(kind))throw Error('Invalid apm geometry '+kind)
    const key=id+'/'+kind
    if(!layers.has(key))layers.set(key,{kind,id,position:[],uv:[],rgb:[],index:[]})
    return layers.get(key)
  }
  function vertex(data,point,col,uv){
    if(!colours.has(col))colours.set(col,new T.Color(col))
    const value=colours.get(col)
    data.position.push(...world(...point))
    data.rgb.push(value.r,value.g,value.b)
    data.uv.push(uv[0],uv[1])
  }
  function face(id,points,col=0xffffff,kind='building',u=1,v=1){
    if(points.length<3)throw Error('Short apm polygon')
    const data=layer(id,kind),base=data.position.length/3
    const uv=Array.isArray(u)?u:[[0,0],[u,0],[u,v],[0,v]]
    for(let i=0;i<points.length;i++)vertex(data,points[i],col,uv[i]??points[i])
    for(let i=2;i<points.length;i++)data.index.push(base,base+i-1,base+i)
  }
  function band(id,a,b,height,col=0xffffff,kind='building',u=1,v=1){
    face(id,[a,b,rise(b,height),rise(a,height)],col,kind,u,v)
  }
  function block(id,x,z,h,w,d,height,col=0xffffff,kind='building',angle=0){
    const X=w*Math.cos(angle)*.5,Z=w*Math.sin(angle)*.5
    const U=-d*Math.sin(angle)*.5,V=d*Math.cos(angle)*.5
    const p=[[x-X-U,z-Z-V,h],[x-X+U,z-Z+V,h],[x+X+U,z+Z+V,h],[x+X-U,z+Z-V,h]]
    face(id,p.map(a=>rise(a,height)),col,kind)
    if(height){
      for(let i=0;i<4;i++)band(id,p[i],p[(i+1)%4],height,col,kind)
      face(id,p.reverse(),col,kind)
    }
  }
  function cap(id,points,h,col=0xffffff,kind='roof',holes=[]){
    const lines=[points,...holes].map(ring=>ring.map(([x,z])=>new T.Vector2(x,z)))
    const indices=T.ShapeUtils.triangulateShape(lines[0],lines.slice(1))
    const all=lines.flat()
    for(const tri of indices){
      const [a,b,d]=tri.map(i=>all[i])
      const p=tri.map(i=>[all[i].x,all[i].y,h])
      if((b.x-a.x)*(d.y-a.y)>(d.x-a.x)*(b.y-a.y))p.reverse()
      face(id,p,col,kind,p)
    }
  }
  function extrude(id,points,h,height,col=0xffffff,kind='building',holes=[]){
    cap(id,points,h+height,col,kind,holes)
    if(!height)return
    for(const line of [points,...holes]){
      for(let j=0;j<line.length;j++){
        const p=line[j],q=line[(j+1)%line.length]
        band(id,[p[0],p[1],h],[q[0],q[1],h],height,col,kind)
      }
    }
  }
  function finish(){
    if(closed)throw Error('Repeated apm submission')
    closed=true
    for(const [key,data] of layers){
      const geometry=new T.BufferGeometry()
      for(const [attr,values,n] of [['position',data.position,3],['color',data.rgb,3],['uv',data.uv,2]]){
        const a=new T.Float32BufferAttribute(values,n)
        if(a.count!==data.position.length/3||!a.array.every(Number.isFinite))throw Error('Invalid apm '+key+' '+attr)
        geometry.setAttribute(attr,a)
      }
      const index=cleanIndex(geometry.attributes.position.array,data.index)
      if(!index.length)continue
      geometry.setIndex(index)
      geometry.computeVertexNormals()
      geometry.computeBoundingBox()
      const mesh=new T.Mesh(geometry,material(data.id))
      mesh.name=(group.userData.landmark?.label||'北京 apm')+' · '+key
      mesh.userData.kind=data.kind
      mesh.userData.preserve=true
      group.add(mesh)
    }
    layers.clear()
  }
  return {material,face,quad:face,band,block,cap,extrude,finish,world}
}
