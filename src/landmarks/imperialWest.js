import * as T from 'three'
import {facade,chapel} from './imperialWestFacade.js'
import {forecourt} from './imperialWestCourt.js'

// Xishiku Church, listed as 878, V-5 in the State Council register
// https://www.gov.cn/zwgk/2006-06/02/content_297818.htm
// Ground rings © OpenStreetMap contributors (ODbL), gardens7/-2_-2.
// https://www.openstreetmap.org/way/442393124 and 654426433, 654426434.
// Use only the three buildings. The precinct way includes other schools,
// existing paths and tree stands that should remain in the city layer.
const rings=[
  [[-15593,-11318],[-15655,-11318],[-15714,-11266],[-15709,-11160],[-15764,-11160],
   [-15809,-11111],[-15811,-11047],[-15759,-11000],[-15705,-11002],[-15694,-10690],
   [-15504,-10689],[-15510,-10857],[-15484,-10859],[-15488,-10999],[-15429,-11055],
   [-15428,-11123],[-15475,-11171],[-15541,-11172],[-15546,-11266]],
  [[-15695,-10653],[-15774,-10650],[-15771,-10573],[-15692,-10577]],
  [[-15446,-10661],[-15517,-10658],[-15514,-10591],[-15443,-10594]]
]
const coord=(x,z)=>[116.3908+x/85500,39.914-z/111034]
export const imperialWestBounds=rings.map(r=>r.map(([x,z])=>coord(.1*x,.1*z)))

// Coordinates in metres east, north, height above the raised landing.
// The origin is the centre of the south facade. The observed nave axis
// is 2.35 degrees west of grid north. Glass and masonry keep distinct
// finishes and the roof is a separate semantic class.
const rotation=.041, level=1.42
const layers={
  brick:['building',.93],stone:['building',.8],metal:['building',.48],
  glass:['building',.21],roof:['roof',.61],paving:['ground',.95]
}
function makeMaterial(type){
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,
    roughness:layers[type][1],metalness:type==='metal'?.38:type==='glass'?.2:0})
  if(type==='brick'){
    // Fired grey brick joints follow the plane of each wall. Filter them
    // out when a brick subtends less than two pixels.
    mat.onBeforeCompile=s=>{
      const vars='varying vec2 bond;\n'
      s.vertexShader=vars+s.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        bond=vec2(dot(position.xy, vec2(-normal.y,normal.x))/.31,position.z/.096);
      `)
      s.fragmentShader=vars+s.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        float crisp=1.-smoothstep(.23,.85,fwidth(bond.y));
        vec2 p=bond+vec2(.5*mod(floor(bond.y),2.),0.);
        vec2 edge=abs(fract(p)-.5);
        float mortar=max(smoothstep(.465,.5,edge.x),smoothstep(.42,.5,edge.y));
        vec3 rnd=fract(floor(p).xyx*vec3(.1031,.1030,.0973));
        rnd+=dot(rnd,rnd.yzx+33.33);
        diffuseColor.rgb*=1.+crisp*(.13*(fract((rnd.x+rnd.y)*rnd.z)-.5)+.12*mortar);
      `)
    }
    mat.customProgramCacheKey=()=>'xishiku-brick'
  }
  return mat
}

function workshop(ctx){
  const batches=new Map(),palette=new Map()
  const entries=ctx.group.userData.entries=[]
  let id=0
  function select(name,h,oid){
    id=entries.push({name,h,oid,src:6})-1
  }
  function face(kind,col,...p){
    if(!batches.has(kind))batches.set(kind,{xyz:[],idx:[],rgb:[],ids:[]})
    const a=batches.get(kind),k=a.xyz.length/3
    if(!palette.has(col))palette.set(col,new T.Color(col).toArray().map(x=>Math.round(x*255)))
    for(const pt of p){
      a.xyz.push(...pt)
      a.rgb.push(...palette.get(col))
    }
    for(let i=2;i<p.length;i++){
      a.idx.push(k,k+i-1,k+i)
      a.ids.push(id)
    }
  }
  function join(k,c,a,b){
    for(let i=0;i<a.length;i++){
      const j=(i+1)%a.length
      face(k,c,a[i],a[j],b[j],b[i])
    }
  }
  function solid(k,c,points,h,H){
    const top=points.map(([x,n])=>[x,n,H])
    if(H!==h)join(k,c,points.map(([x,n])=>[x,n,h]),top)
    face(k,c,...top)
  }
  function post(k,c,x,n,z,h,r,s=r,N=8){
    const end=(z,r)=>Array.from({length:N},(_,i)=>{
      const a=2*Math.PI*(i+.5)/N
      return [x+r*Math.cos(a),n+r*Math.sin(a),z]
    })
    const upper=end(z+h,s)
    join(k,c,end(z,r),upper)
    face(k,c,...upper)
  }
  function rod(k,c,P,Q,r,N=5){
    const a=new T.Vector3(...P),v=new T.Vector3(...Q).sub(a).normalize()
    const u=v.clone().cross(new T.Vector3(0,0,1))
    if(u.lengthSq()<.0001)u.set(1,0,0)
    u.normalize()
    const w=u.clone().cross(v)
    const ring=p=>Array.from({length:N},(_,i)=>{
      const t=i*Math.PI*2/N
      return p.map((q,j)=>q+r*(u.getComponent(j)*Math.cos(t)+w.getComponent(j)*Math.sin(t)))
    })
    join(k,c,ring(P),ring(Q))
  }
  // Local facade axes are across, outward and up.
  function wall(x=0,n=0,angle=0){
    const a=Math.cos(angle),b=Math.sin(angle)
    const at=(u,d,z)=>[x+a*u+b*d,n+b*u-a*d,z]
    const box=(k,c,u,d,z,w,depth,h)=>solid(k,c,[
      at(u-w/2,d+depth/2),at(u+w/2,d+depth/2),at(u+w/2,d-depth/2),at(u-w/2,d-depth/2)
    ],z,z+h)
    return {at,box,face,rod,post}
  }
  function finish(){
    const [x,z]=ctx.xy(...coord(-1559.9,-1068.95))
    for(const [type,a] of batches){
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(a.xyz,3))
      g.setAttribute('color',new T.Uint8BufferAttribute(a.rgb,3,true))
      g.setIndex(a.idx)
      g.computeVertexNormals()
      const m=new T.Mesh(g,makeMaterial(type))
      m.rotation.x=-Math.PI/2
      m.rotation.z=rotation
      m.position.set(x,level,z)
      m.name='西什库天主堂 · '+type
      m.userData={kind:layers[type][0],preserve:true}
      if(type!=='paving')m.userData.ids=Uint8Array.from(a.ids)
      ctx.group.add(m)
    }
  }
  return {select,face,join,solid,post,wall,rod,finish}
}

export function buildImperialWest(ctx){
  const m=workshop(ctx)
  m.select('西什库天主堂',31,442393124)
  chapel(m)
  facade(m)
  forecourt(m)
  m.finish()
}
