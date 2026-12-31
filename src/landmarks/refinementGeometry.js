import {ShapeUtils, Vector2} from 'three'

// Split both walls and triangulated roof at exactly the same ridge.
function split(poly, distance){
  const left=[], right=[]
  for(let i=0;i<poly.length;i++){
    const a=poly[i], b=poly[(i+1)%poly.length], u=distance(a), v=distance(b)
    if(u<=0)left.push(a)
    if(u>=0)right.push(a)
    if(u*v<0){
      const t=u/(u-v), p=a.map((x,j)=>x+t*(b[j]-x))
      left.push(p); right.push(p)
    }
  }
  return [left,right].filter(r=>r.length>=3)
}

// Pass a shared apmShop(ctx,(x,z,h)=>[x,h,z]); caller owns finish().
// Input is the original face and its Python-validated design.
export function drawDesign(shop,face,design){
  if(face.id!==design.id)throw Error('Wrong refinement source')
  const [[,wall,tint,frame,trim],[,roof,color,rise,angle,peak],[,...shared],...parts]=design.parts
  const rings=face.rings.map(raw=>{
    const r=[]
    for(let i=0;i<raw.length;i+=2)r.push([raw[i]/10,raw[i+1]/10])
    if(r[0][0]===r.at(-1)[0]&&r[0][1]===r.at(-1)[1])r.pop()
    return r
  })
  const theta=angle*Math.PI/180, c=Math.cos(theta), s=Math.sin(theta)
  const project=([x,z])=>x*c+z*s, values=rings[0].map(project)
  const lo=Math.min(...values), span=Math.max(...values)-lo, eave=face.height-rise
  const distance=p=>(project(p)-lo)/span-peak
  const pitched=rise>0&&peak>0&&peak<1
  function top(p){
    const t=Math.min(1,Math.max(0,(project(p)-lo)/span))
    const f=peak===0?1-t:peak===1?t:t<=peak?t/peak:(1-t)/(1-peak)
    return [...p,eave+rise*f]
  }
  const lines=rings.map(r=>r.map(p=>new Vector2(...p))), points=rings.flat()
  for(const ids of ShapeUtils.triangulateShape(lines[0],lines.slice(1))){
    const tri=ids.map(i=>points[i])
    for(const poly of pitched?split(tri,distance):[tri]){
      shop.face(roof,poly.map(top).reverse(),color,'roof')
    }
  }
  const edges=[]
  rings.forEach((ring,k)=>{
    const area=ShapeUtils.area(lines[k])
    const side=(k===0?1:-1)*Math.sign(area)
    ring.forEach((a,i)=>{
      const b=ring[(i+1)%ring.length], dx=b[0]-a[0], dz=b[1]-a[1], len=Math.hypot(dx,dz)
      edges.push((u,h,d)=>[a[0]+(dx*u+side*dz*d)/len,a[1]+(dz*u-side*dx*d)/len,h])
      const segment=(p,q)=>{
        const quad=[[...p,0],[...q,0],top(q),top(p)]
        shop.face(wall,side>0?quad.reverse():quad,tint,'wall')
      }
      const u=distance(a), v=distance(b)
      if(pitched&&u*v<0){
        const mid=edges.at(-1)(len*u/(u-v),0,0).slice(0,2)
        segment(a,mid); segment(mid,b)
      }else segment(a,b)
    })
  })
  const blocked=new Set([...shared,...(face.sharedEdges??[])])
  for(const part of parts){
    const [kind,e,x,y,w,h,mat,col,nx=1,dx=0,ny=1,dy=0]=part[0]==='door'
      ?[...part.slice(0,3),0,...part.slice(3)]:part
    if(blocked.has(e))throw Error('Shared wall opening')
    const point=edges[e]
    for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
      const a=x+i*dx, b=y+j*dy
      const rect=(m,t,inset,d)=>{
        const l=a+inset, r=a+w-inset, base=kind==='door'?b:b+inset, high=b+h-inset
        shop.face(m,[point(l,base,d),point(r,base,d),point(r,high,d),point(l,high,d)],t,'building')
      }
      if(kind==='panel')rect(mat,col,0,.025)
      else{
        rect(frame,trim,0,.025)
        rect(mat,col,.055,.045)
      }
    }
  }
}
