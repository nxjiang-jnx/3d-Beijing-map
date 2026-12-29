import * as T from 'three'

// WGS84 centroid of https://www.openstreetmap.org/way/1021040770
// © OpenStreetMap contributors (ODbL). Way 33614641 is the whole temple.
// https://www.cctv.com/specials/xz/fojiao/white%20pagoda%20fane.htm
// https://zh.wikipedia.org/wiki/妙应寺#白塔
// Photos used for the intermediate levels, setbacks and finishes:
// https://commons.wikimedia.org/wiki/File:晨曦中的白塔寺.jpg
// https://commons.wikimedia.org/wiki/File:北京妙应寺白塔2021_(3).jpg
// https://commons.wikimedia.org/wiki/File:Beijing_Baitasi_(2017)_A.jpg
// https://commons.wikimedia.org/wiki/File:Miaoying_Temple_white_stupa_3.jpg
const center=[116.35709289,39.92426615]
const {PI,sin,cos}=Math, tau=2*PI, bearing=.036
const lime=0xeae8e0, chalk=0xf3f1ea, recess=0xbab7ac, stone=0xcac4b6
const iron=0x443e37, copper=0x74644b, patina=0x514f43, gilt=0xc79750
const radial=(a,r,y)=>[r*cos(a),y,r*sin(a)]

// Two returns on each side of the axial projection. Scale the stepped
// footprint itself to 810 m². Its corners clear both flanking buildings.
const side=[[-.74,-.74],[-.62,-.74],[-.62,-.89],[-.39,-.89],[-.39,-1],
  [.39,-1],[.39,-.89],[.62,-.89],[.62,-.74]]
const outline=[]
for(let i=0;i<4;i++)for(const [x,z] of side){
  const c=Math.round(cos(i*PI/2)),s=Math.round(sin(i*PI/2))
  outline.push([c*x-s*z,s*x+c*z])
}
const extent=Math.sqrt(810/(4*(.74**2+2*(.39*.26+.23*.15))))
export const miaoyingBounds=[outline.map(([x,z])=>[
  center[0]+extent*(x*cos(bearing)+z*sin(bearing))/85500,
  center[1]-extent*(z*cos(bearing)-x*sin(bearing))/111034
])]

// Index the curved surfaces separately from the sharp masonry arrises.
// Positions remain local so that the openwork survives float32 rounding.
function batch(){
  const xyz=[],rgb=[],idx=[],palette=new Map()
  function vertex(p,color,shade=1){
    if(!palette.has(color))palette.set(color,new T.Color(color))
    const {r,g,b}=palette.get(color)
    rgb.push(r*shade,g*shade,b*shade)
    return xyz.push(...p)/3-1
  }
  function face(color,a,b,c,d){
    const i=vertex(a,color)
    vertex(b,color);vertex(c,color)
    idx.push(i,i+1,i+2)
    if(d){vertex(d,color);idx.push(i,i+2,i+3)}
  }
  function surface(rows,n,sample){
    let prev
    for(const row of rows){
      const ring=Array.from({length:n},(_,i)=>vertex(...sample(row,i*tau/n,i)))
      if(prev)for(let i=0;i<n;i++){
        const j=(i+1)%n
        idx.push(prev[i],ring[i],ring[j],prev[i],ring[j],prev[j])
      }
      prev=ring
    }
  }
  function turn(profile,n=72,x=0,z=0){
    surface(profile,n,([y,r,color=lime],a)=>[[x+r*cos(a),y,z+r*sin(a)],color])
  }
  function rod(p,q,r,color){
    const a=new T.Vector3(...p),b=new T.Vector3(...q),v=b.clone().sub(a).normalize()
    const u=new T.Vector3(Math.abs(v.y)>.9?1:0,Math.abs(v.y)>.9?0:1,0).cross(v).normalize()
    const w=u.clone().cross(v)
    surface([a,b],5,(o,t)=>[o.clone().addScaledVector(u,r*cos(t)).addScaledVector(w,r*sin(t)).toArray(),color])
  }
  function finish(group,xy,kind,label,metalness){
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
    geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    geometry.setIndex(idx)
    geometry.computeVertexNormals()
    const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({
      vertexColors:true,side:T.DoubleSide,metalness,roughness:metalness ? .58 : .9
    }))
    const [x,z]=xy(...center)
    mesh.position.set(x,0,z)
    mesh.rotation.y=bearing
    mesh.name='妙应寺白塔 · '+label
    mesh.userData.kind=kind
    group.add(mesh)
  }
  return {face,surface,turn,rod,finish}
}

function masonry({face,turn},metal){
  const corners=(y,r)=>outline.map(([x,z])=>[x*r,y,z*r])
  function terrace(rows){
    let lower
    for(const [y,r,col=lime] of rows){
      const upper=corners(y,r)
      if(!lower && y>25)upper.forEach((p,i)=>face(recess,[0,y,0],p,upper[(i+1)%upper.length]))
      if(lower)upper.forEach((p,i)=>{
        const j=(i+1)%upper.length
        face(col,lower[i],p,upper[j],lower[j])
      })
      lower=upper
    }
    const y=rows.at(-1)[0]
    lower.forEach((p,i)=>face(stone,[0,y,0],lower[(i+1)%lower.length],p))
  }
  function seat(base,top,r){
    const h=top-base
    terrace([[0,1],[.07,1],[.09,.982,stone],[.16,.982],[.26,.948,stone],
      [.31,.942],[.34,.92,recess],[.65,.92],[.68,.942,chalk],
      [.73,.942],[.82,.982],[.85,.982],[.87,1,recess],[1,1,chalk]]
      .map(([v,s,c])=>[base+h*v,r*s,c]))
    for(const [i,[u,v]] of outline.entries()){
      const x=u*r*.92,z=v*r*.92
      turn([[base+.3*h,.18,stone],[base+.35*h,.14],[base+.63*h,.14],
        [base+.69*h,.19,chalk]],8,x,z)
      if(i%9===4){
        for(const f of [.33,.67]){
          const [a,b]=outline[i+1]
          turn([[base+.32*h,.1],[base+.68*h,.1]],6,x+f*(a-u)*r*.92,z+f*(b-v)*r*.92)
        }
      }
    }
  }
  terrace([[0,extent],[.22,extent,0x867a6d],[.22,extent-.09,stone],
    [1.98,extent-.15,0xa04433],[2.02,extent,recess],[2.18,extent,stone]])
  seat(2.18,5.68,13.95)
  seat(5.68,9,12.3)
  seat(25.42,28.56,5.89)
  // The small dark opening is visible on the south face of the upper seat.
  const z=5.89*.92+.015
  face(iron,[-.27,26.52,z],[.27,26.52,z],[.27,27.39,z],[-.27,27.39,z])

  // Distribute the iron lamp niches along both parapets, including returns.
  for(const [y,r,counts] of [[2.18,extent-.34,[1,1,2,1,5,1,2,1,1]],
    [9,11.99,[1,1,1,1,4,1,1,1,1]]]){
    for(const [i,[a,b]] of outline.entries()){
      const [c,d]=outline[(i+1)%outline.length],n=counts[i%9]
      for(let j=0;j<n;j++){
        const f=(j+.5)/n,x=r*(a+(c-a)*f),z=r*(b+(d-b)*f)
        metal.turn([[y,.265,iron],[y+.08,.245,patina],[y+.09,.15,iron],
          [y+.34,.15,iron],[y+.35,.305,patina],[y+.41,.28,iron],[y+.54,.08,copper],
          [y+.6,.105,iron],[y+.69,.018,patina]],4,x,z)
      }
    }
  }
}

function vessel({surface,turn}){
  // A continuous fluted bed. Each of the 24 lobes rounds over independently.
  surface([[9,10.18,.02],[9.18,10.24,.17],[9.85,10.08,.26],
    [10.54,9.76,.29],[11.04,9.49,.23],[11.31,9.24,.08],[11.4,9.03,0]],
  192,([y,r,d],a)=>{
    const f=Math.pow(.5-.5*cos(a*24),.34)
    return [radial(a,r+f*d,y+(f-.5)*d),lime,.82+.18*f]
  })
  for(let i=0;i<5;i++){
    const y=11.38+i*.303,r=9.14-i*.146
    turn([[y,r,stone],[y+.09,r+.025],[y+.21,r-.018],[y+.303,r-.146,chalk]],96)
  }
  // Seven iron hoops lie under the limewash. Express them as faint
  // compressed courses. Vertical runoff varies along the continuous wall.
  const profile=[[12.895,8.41],[13.17,8.4]]
  for(let i=0;i<7;i++){
    const y=13.68+1.35*i,r=8.4+.085*(y-13.17)
    profile.push([y-.06,r-.005],[y,r+.009,.95],[y+.06,r+.005])
  }
  profile.push([22.5,9.2],[22.96,9.18],[23.37,9.04],[23.78,8.69],
    [24.17,8.1],[24.58,7.18],[24.94,6.12],[25.21,5.57],[25.46,5.41],[25.46,4.2])
  surface(profile,192,([y,r,tint=1],a,i)=>{
    const grain=sin(78.13*i+34.7)*.5+.5
    const wet=(.12*grain**5+.035*sin(a*13)+.021*cos(a*29))*(.52+.48*cos((y-22)*.36))
    return [radial(a,r,y),lime,(.97-wet)*tint]
  })
  // The thirteen shallow lips share one tapered core.
  const rings=[[28.56,5.25,stone],[28.93,5.23]]
  for(let i=0;i<13;i++){
    const y=28.93+i*1.16,r=5.23-i*.257
    rings.push([y+.055,r+.105,recess],[y+.172,r+.1,chalk],
      [y+.245,r+.04],[y+1.16,r-.257])
  }
  rings.push([44.32,1.89],[44.7,1.96,stone],[45.06,2.06,recess])
  turn(rings,88)
}

function parasol({turn,rod,face}){
  // Red timber soffit with a rolled copper edge and a shallow tiled crown.
  turn([[45.03,1.85,0x472e24],[45.03,4.68,0x763c2e],[45.02,4.85,iron],
    [45.21,4.85,patina],[45.29,4.8,0x999783],[45.66,2.94,patina],
    [45.9,1.02,copper],[45.9,.68,iron]],108)
  for(let i=0;i<36;i++){
    const a=i*tau/36
    const joint=radial(a,2.94,45.685)
    rod(radial(a,1,45.925),joint,.036,patina)
    rod(joint,radial(a,4.81,45.305),.036,patina)
    if(i%3===0)rod(radial(a,2.31,42.25),radial(a,4.16,45.04),.06,iron)
    if(i%6===0){
      const tie=t=>radial(a,.23+4.48*t,49.5-4.19*t-2.58*t*(1-t))
      for(let j=0;j<6;j++)rod(tie(j/6),tie((j+1)/6),.018,iron)
    }
    // Pierced rectangular pendants. The radial petals, slot borders and
    // scalloped tips have real gaps so the interior braces show through.
    const point=(x,y)=>radial(a+x/4.79,4.79,y)
    function ribbon(x,y,u,v,w,c=patina){
      const f=w/(2*Math.hypot(u-x,v-y)),dx=(v-y)*f,dy=(x-u)*f
      face(c,point(x+dx,y+dy),point(u+dx,v+dy),point(u-dx,v-dy),point(x-dx,y-dy))
    }
    for(const s of [-1,1]){
      ribbon(s*.375,45.04,s*.375,43.49,.074)
      ribbon(s*.38,43.51,0,43.36,.078)
      ribbon(s*.37,44.07,s*.16,43.45,.061,copper)
      ribbon(s*.15,44.07,s*.06,43.4,.052)
    }
    for(const y of [44.94,44.1,43.6])ribbon(-.4,y,.4,y,.09)
    for(let j=0;j<8;j++){
      const t=j*PI/4
      ribbon(0,44.51,.35*cos(t),44.51+.42*sin(t),.08,j%2?copper:patina)
      ribbon(.27*cos(t),44.51+.3*sin(t),.27*cos(t+PI/4),44.51+.3*sin(t+PI/4),.048)
    }
    const [x,,z]=point(0,0)
    turn([[42.68,.026,copper],[42.8,.046,iron],[42.89,.036,copper],
      [42.91,.112,iron],[43.04,.079,copper],[43.1,.038,patina],[43.39,.02,iron]],7,x,z)
  }
  // Miniature gilt stupa and short needle. The weathered bronze vessel is
  // more prominent than the upper discs in the telephoto views.
  turn([[45.88,1.04,iron],[46.03,1.06,gilt],[46.14,.86,copper],
    [46.25,.9,patina],[46.65,1.02,copper],[47.13,1.04,0xb68b50],[47.4,.91,copper],
    [47.58,.55,gilt],[47.68,.48,iron],[47.82,.64,copper],[48.06,.63,patina],
    [48.18,.43,copper],[48.28,.38,iron],[48.36,.51,gilt],[48.46,.5,patina],
    [48.59,.35,copper],[48.68,.42,gilt],[48.79,.39,patina],[48.91,.29,copper],
    [49,.34,gilt],[49.12,.27,copper],[49.21,.21,iron],[49.3,.305,copper],
    [49.49,.29,gilt],[49.69,.11,0xe1b871],[49.76,.032,copper],[50.9,.012,iron]],32)
}

export function buildMiaoying({group,xy}){
  const white=batch(),metal=batch(),crown=batch()
  masonry(white,metal)
  vessel(white)
  parasol(crown)
  white.finish(group,xy,'building','折角须弥座、覆钵与十三天',0)
  metal.finish(group,xy,'wall','铁灯龛',.32)
  crown.finish(group,xy,'roof','华盖、华鬘与鎏金塔刹',.41)
}
