import * as T from 'three'
import {material} from '../surfaces.js'
import {polygon} from './palaceSurface.js'

// Geometry is authored in local east, north, height metres. Keep separate
// render batches for the wall, roof and plaza semantic masks.
const surfaces={
  stone:['stone','building'], brick:['masonry','building'], wall:['masonry','wall'],
  paving:['granite','ground'], tile:['roof','roof'], glaze:[null,'roof'],
  timber:[null,'building'], plaster:[null,'building'], redWall:[null,'wall'],
  tie:[null,'building'], dougong:[null,'building'], door:[null,'building']
}
function finishMaterial(key){
  const [source]=surfaces[key]
  const ref=source&&material(source)
  if(ref){
    if(!['masonry','roof'].includes(source))return ref
    const mat=ref.clone()
    mat.normalScale.setScalar(source==='roof'?.21:.3)
    // Preserve roughness and pitting of the survey textures but suppress
    // the ochre of the stock mortar and moss on these grey-fired tiles.
    const masonry=source==='masonry'
    mat.color.setScalar(1)
    mat.customProgramCacheKey=()=>masonry?'zhonglou-brick':'zhonglou-roof'
    mat.onBeforeCompile=shader=>{
      const brick=`
        vec2 brickUV=vMapUv*vec2(5.35,9.6);
        brickUV.x+=.5*mod(floor(brickUV.y),2.);
        vec2 id=floor(brickUV);
        vec2 joints=abs(fract(brickUV)-.5);
        vec2 gradient=fwidth(vMapUv)*vec2(5.35,9.6);
        float close=1.-smoothstep(.24,.66,max(gradient.x,gradient.y));
        float seam=smoothstep(.405,.5,max(joints.x,joints.y));
        vec3 r=fract(id.xyx*vec3(.1031,.11369,.13787));
        r+=dot(r,r.yzx+19.19);
        float stone=fract((r.x+r.y)*r.z);
        float grain2=texture2D(map,vMapUv*.171+vec2(.18,.37)).g;
        float oxide=texture2D(map,vMapUv.yx*.039).b;
        diffuseColor.rgb*=.63+.61*sqrt(value)+.24*grain2+.16*oxide
          +close*(.19*(stone-.5)-.18*seam);
      `
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
        vec3 grain=texture2D(map,vMapUv).rgb;
        float value=dot(grain,vec3(.3,.59,.11));
        ${masonry?brick:'diffuseColor.rgb*=.52+1.04*value;'}
      `)
    }
    mat.roughness=masonry?1:.68
    return mat
  }
  const mat=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:key==='glaze'?.38:.75})
  if(typeof document!=='undefined'&&['tie','dougong','door','plaster','redWall'].includes(key)){
    const name=key==='redWall'?'plaster':key
    const tex=new T.TextureLoader().load('./data/palace/'+name+'.webp')
    tex.wrapS=tex.wrapT=T.RepeatWrapping
    tex.anisotropy=4
    tex.colorSpace=T.SRGBColorSpace
    mat.map=mat.bumpMap=tex
    mat.bumpScale=key==='dougong'?.1:.03
  }
  return mat
}

export function masonry({group,xy}){
  const layers=new Map(),tones=new Map()
  let ox,oz,c,s
  function frame(x,z,angle){
    ;[ox,oz]=xy(116.3908+x/85500,39.914-z/111034)
    c=Math.cos(angle)
    s=Math.sin(angle)
  }
  function local([x,z]){
    return [(x-ox)*c-(z-oz)*s,-(x-ox)*s-(z-oz)*c]
  }
  function layer(key){
    if(!layers.has(key))layers.set(key,{pos:[],uv:[],col:[],idx:[]})
    return layers.get(key)
  }
  function vertex(a,[x,n,h],colour,u,v){
    if(!tones.has(colour))tones.set(colour,new T.Color(colour).toArray().map(t=>Math.round(t*255)))
    a.pos.push(ox+x*c-n*s,h,oz-x*s-n*c)
    a.uv.push(u,v)
    a.col.push(...tones.get(colour))
    return a.pos.length/3-1
  }
  function face(key,col,p,uv){
    const a=layer(key),k=a.pos.length/3
    const [x,n,y]=p[0],vertical=p.some(q=>Math.abs(q[2]-y)>.001)
    const east=Math.abs(p[1][0]-x)>=Math.abs(p[1][1]-n)
    const plaster=key==='plaster'||key==='redWall'
    for(let i=0;i<p.length;i++){
      const [u,v,h]=p[i]
      if(uv)vertex(a,p[i],col,...uv[i])
      else if(!vertical)vertex(a,p[i],col,u,v)
      else vertex(a,p[i],col,(east?u:v)*(plaster?.048:1.86),h*(plaster?.076:1.58))
    }
    for(let i=2;i<p.length;i++)a.idx.push(k,k+i-1,k+i)
  }
  function grid(key,col,rows,cols,point){
    const a=layer(key)
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const [p,u,v]=point(i,j)
      const k=vertex(a,p,col,u,v)
      if(i&&j)a.idx.push(k-cols-2,k-cols-1,k,k-cols-2,k,k-1)
    }
  }
  function block(key,col,x,n,y,w,d,h){
    const b=polygon(x,n,w,d).map(v=>[...v,y]),t=b.map(([u,v])=>[u,v,y+h])
    if(h)for(let i=0;i<4;i++){
      const j=(i+1)%4
      face(key,col,[b[i],b[j],t[j],t[i]])
    }
    face(key,col,t)
  }
  function post(x,n,y,r,H,col,top=r){
    grid('timber',col,1,10,(i,j)=>{
      const a=i*Math.PI/5,R=j?top:r
      return [[x+R*Math.cos(a),n+R*Math.sin(a),y+H*j],i/10,j]
    })
  }
  function finish(){
    for(const [key,a] of layers){
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute(a.pos,3))
      geo.setAttribute('uv',new T.Float32BufferAttribute(a.uv,2))
      geo.setAttribute('color',new T.Uint8BufferAttribute(a.col,3,true))
      geo.setIndex(a.idx)
      geo.computeVertexNormals()
      const mesh=new T.Mesh(geo,finishMaterial(key))
      mesh.name='钟鼓楼 · '+key
      mesh.userData.kind=surfaces[key][1]
      group.add(mesh)
    }
  }
  return {frame,local,face,grid,block,post,finish}
}
