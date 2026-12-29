import * as THREE from 'three'
import {gateFacade,gateMaterials} from './gate.js'
import {batch,glazedRoofs} from './gateArchitecture.js'
import {buildQianmenTowers} from './qianmenTowers.js'

// Plan and building:part elevations derived from © OpenStreetMap contributors,
// ODbL (https://www.openstreetmap.org/copyright). Local coordinates in metres,
// +z follows the axis from the centre gate through the flagstaff to Zhengyangmen.
// Polygon extents cover only the parts replaced here. Chang'an Ave stays open.
const origin = [116.3912162, 39.9073]
const axis = 2.2 * Math.PI / 180
const c = Math.cos(axis), s = Math.sin(axis)
export const squareWgs84 = ([x, z]) => [origin[0] + (x*c + z*s)/85512, origin[1] - (z*c - x*s)/111034]
const rect = (x1, z1, x2, z2) => [[x1,z1],[x2,z1],[x2,z2],[x1,z2]]
const hallPlan = [
  [-425,246],[-248,246],[-248,276],[-274,276],[-274,356],[-271,356],
  [-271,473],[-275,473],[-275,552],[-248,552],[-248,581],[-424,581],
  [-424,552],[-390,552],[-390,480],[-418,480],[-418,476],[-457,476],
  [-457,352],[-420,352],[-420,348],[-390,348],[-390,277],[-425,277],
]
const museumPlan = [[245,246],[404,246],[404,283],[447,283],[447,541],[402,541],[402,576],[245,576]]
export const squareBounds = [
  rect(-65,-479,-49,-209), rect(52,-479,69,-209), rect(-11,-435,11,-241),
  rect(-62,-209,67,16), rect(-242,7,244,79),
  rect(-141,166,141,930), rect(-33,1018,29,1056), rect(-7.8,1055,5.8,1072),
  hallPlan, rect(-276,354,-235,474), museumPlan,
].map(poly => poly.map(squareWgs84))

const stone = 0xd2c6ac, white = 0xe1dbca, limestone = 0xc6ad87
const slate = 0x505965, glass = 0x394751, bronze = 0x695041
const red = 0xa73928, jade = 0x216365
const ochre = 0xd88927, gold = 0xf4b748
const both = [-1, 1]

export function squareKit(ctx) {
  const [ox, oz] = ctx.xy(...origin)
  const cube = new THREE.BoxGeometry()
  const drum = new THREE.CylinderGeometry(1,1,1,10)
  const crown = new THREE.IcosahedronGeometry(1,0)
  const materials = new Map()
  function add(g, color, kind, x, y, z, w=1, h=1, d=1, yaw=0) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({
      color, roughness: kind === 'water' ? 0.28 : 0.8, side: THREE.DoubleSide,
    }))
    const m = new THREE.Mesh(g, materials.get(color))
    m.position.set(ox + c*x + s*z, y, oz + c*z - s*x)
    m.rotation.y = axis + yaw
    m.scale.set(w,h,d)
    m.userData.kind = kind
    ctx.group.add(m)
    return m
  }
  // For solid primitives y is always the bottom, x and z are the plan centre.
  const box = (x,y,z,w,h,d,color,kind='building',yaw=0) =>
    add(cube,color,kind,x,y+h/2,z,w,h,d,yaw)
  const column = (x,y,z,r,h,color,kind='building') =>
    add(drum,color,kind,x,y+h/2,z,r,h,r)
  function prism(points,y,h,color,kind='building',holes=[]) {
    const path = pts => pts.map(([x,z]) => new THREE.Vector2(x,-z))
    const shape = new THREE.Shape(path(points))
    shape.holes = holes.map(p => new THREE.Path(path(p)))
    const g = new THREE.ExtrudeGeometry(shape, {depth:h,bevelEnabled:false})
    g.rotateX(-Math.PI/2)
    add(g,color,kind,0,y,0)
  }
  function line(a,b,y,width,height,color,kind) {
    const [x,z]=a, dx=b[0]-x, dz=b[1]-z
    box(x+dx/2,y,z+dz/2,Math.hypot(dx,dz),height,width,color,kind,-Math.atan2(dz,dx))
  }
  function quads(faces,color,kind,x=0,z=0,yaw=0) {
    const g = new THREE.BufferGeometry(), verts = [], ids = []
    for (const [a,b,c,d] of faces) {
      const i=verts.length/3
      verts.push(...a,...b,...c,...d)
      ids.push(i,i+1,i+2,i,i+2,i+3)
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts,3))
    g.setIndex(ids)
    g.computeVertexNormals()
    return add(g,color,kind,x,0,z,1,1,1,yaw)
  }
  function steps(x,z,w,d,y,h,n,color=stone) {
    for(let k=0;k<n;k++) box(x,y+k*h/n,z,w-k*0.79,h/n,d-k*0.79,color)
  }
  function rail(x,y,z,length,n,side=false,kind='building') {
    const w = side ? 0.23 : length, d = side ? length : 0.23
    box(x,y+0.28,z,w,0.48,d,stone,kind)
    box(x,y+0.85,z,w,0.16,d,white,kind)
    for(let i=0;i<=n;i++) {
      const a=length*(i/n-0.5)
      box(x+(side?0:a),y,z+(side?a:0),0.34,1.26,0.34,white,kind)
    }
  }
  function tree(x,z,r) {
    ctx.trees?.([[ox+c*x+s*z,0,oz+c*z-s*x,2.93*r,r,'cypress']])
  }
  // Optional facade panels are drawn at runtime. The geometry path also runs
  // without a DOM for metric checks and server-side scene export.
  function attachPanel(panel,x,y,z,w,h,yaw) {
    const map=new THREE.CanvasTexture(panel)
    map.colorSpace=THREE.SRGBColorSpace
    map.anisotropy=4
    const face=add(new THREE.PlaneGeometry(w,h),white,'building',x,y,z,1,1,1,yaw)
    face.material=new THREE.MeshStandardMaterial({map,roughness:0.91})
  }
  function inscription(str,x,y,z,w,h,yaw,ink,base,vertical=false) {
    if (typeof document==='undefined') return
    const panel=document.createElement('canvas')
    panel.width=vertical?160:1024
    panel.height=vertical?1024:Math.round(1024*h/w)
    const pen=panel.getContext('2d')
    if (!pen) return
    pen.fillStyle=base
    pen.fillRect(0,0,panel.width,panel.height)
    pen.fillStyle=ink
    pen.textBaseline='middle'
    pen.textAlign='center'
    const cellW=panel.width/(vertical?1:str.length), cellH=panel.height/(vertical?str.length:1)
    pen.font='bold '+Math.floor(0.88*Math.min(cellW,cellH))+'px "Noto Sans CJK SC","Microsoft YaHei",sans-serif'
    for (const [i,ch] of [...str].entries()) pen.fillText(ch,cellW*(vertical?0.5:i+0.5),cellH*(vertical?i+0.5:0.5))
    attachPanel(panel,x,y,z,w,h,yaw)
  }

  // Four continuous curved roof slopes. The final lifted corner is shared by
  // the two eaves, with a separate raised roll on each hip and the main ridge.
  function roof(x,y,z,w,d,h,tile=ochre,turn=false,upper=true) {
    const yaw=turn ? Math.PI/2 : 0
    const rim=tile===ochre?gold:0x81878a
    const gable=upper&&!turn&&w>=30
    const a=w/2,b=d/2, r=Math.max(0.1,a-b*(gable?0.46:upper?0.61:0.42))
    const top=upper?0.055:b*0.52, up=Math.min(1.65,h*0.31)
    function ring(t) {
      const X=a+(r-a)*(gable?Math.min(1,t*2):t), Z=b+(top-b)*t, Y=y+h*(0.42*t+0.58*t*t)
      const loop=[]
      for (const sign of both) {
        for(const q of [-1,-0.9,-0.7,-0.35,0,0.35,0.7,0.9])
          loop.push([sign*q*X,Y+up*q**8*(1-t),sign*Z])
        for(const q of [1,0.78,0.4,0,-0.4,-0.78])
          loop.push([sign*X,Y+up*q**6*(1-t),sign*q*Z])
      }
      return loop
    }
    const faces=[],edge=[],roll=[],ends=[],tiles=[]
    let prev=ring(0)
    for (let i=0;i<prev.length;i++) {
      const p=prev[i],q=prev[(i+1)%prev.length]
      const down=([u,v,w])=>[u,v-0.33,w]
      edge.push([down(p),down(q),q,p])
    }
    for (let j=1;j<=6;j++) {
      const next=ring(j/6)
      for(let i=0;i<prev.length;i++) {
        const k=(i+1)%prev.length
        const surface=gable&&j>3&&i%14>=8?ends:faces
        surface.push([prev[i],prev[k],next[k],next[i]])
        if(w>40&&!turn&&i%14<8) {
          const point=(loop,t)=>loop[i].map((n,b)=>n+t*(loop[k][b]-n)+(b===1?0.048:0))
          for(let n=0;n<7;n++) {
            const t=n/7
            tiles.push([point(prev,t),point(prev,t+0.023),point(next,t+0.023),point(next,t)])
          }
        }
        if ([0,8,14,22].includes(i)) {
          const tip=([u,v,w],off)=>[u+off,v+0.21,w]
          roll.push([tip(prev[i],-0.18),tip(prev[i],0.18),tip(next[i],0.18),tip(next[i],-0.18)])
        }
      }
      prev=next
    }
    quads(faces,tile,'roof',x,z,yaw)
    if(ends.length) quads(ends,jade,'roof',x,z,yaw)
    if(tiles.length) quads(tiles,tile===ochre?0xed9f35:0x626c72,'roof',x,z,yaw)
    quads(edge,rim,'roof',x,z,yaw)
    quads(roll,rim,'roof',x,z,yaw)
    box(x,y-0.59,z,w-1,0.36,d-1,tile===ochre?jade:slate,'roof',yaw)
    if(upper) {
      box(x,y+h-0.08,z,2*r+0.7,0.55,0.46,rim,'roof',yaw)
      for (const sign of both)
        box(x+(turn?0:sign*r),y+h,z+(turn?sign*r:0),0.71,0.96,0.55,rim,'roof',yaw)
    }
  }

  return {add,box,column,prism,line,quads,steps,rail,tree,inscription,attachPanel,roof,crown}
}

// OSM way 25097188 fixes the footprint at 117.7 by 38.6 metres. The imperial
// passage follows the mapped path rather than the centre of this polygon.
// Commons 115348889 (north) gives the clear widths and visible spring lines.
// The south face is fitted to 137253721 and 196346867, including the screen
// erected in 2017. See /data/patina/credits.json for the rectified materials.
function duanmen(ctx,kit,z) {
  const {box,column,rail}=kit
  const textures=gateMaterials(ctx,kit)
  const loader=typeof document==='undefined'?null:new THREE.TextureLoader()
  function layer(id,rough=.82) {
    const map=loader?.load('./data/patina/'+id+'.webp',()=>ctx.invalidate?.())??null
    if(map){map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8}
    const mat=new THREE.MeshStandardMaterial({map,side:THREE.DoubleSide,roughness:rough})
    if(id==='museum'||id==='duanmen'){
      mat.emissiveMap=map
      mat.emissive.setRGB(.14,.14,.14)
    }else if(map){
      mat.bumpMap=map
      mat.bumpScale=.043
    }
    mat.name='端门 · '+id
    return batch({mesh:textures.mesh,material:()=>mat},id)
  }
  const lattice=layer('lattice'), beams=layer('beam'), brackets=layer('bracket')
  const sign=layer('duanmen'),screen=layer('museum',.42)
  const half=19.3, deck=14, centre=-.36
  const wall=new THREE.Shape()
  wall.moveTo(-54.6,0)
  let start=-54.6
  function base(to) {
    for(const side of both){
      for(const [h,t,d,tint] of [[0,.34,.44,0x908579],[.34,.58,.28,stone],[.92,.13,.41,white],[1.05,.16,.25,0xa29787]])
        box((start+to)/2,h,z+side*half,to-start,t,d,tint,'wall')
    }
  }
  for(const [a,r,h] of [[-24.9,1.915,2.56],[-13.9,2.215,2.87],[0,2.65,3.36],
    [13.9,2.215,2.87],[24.9,1.915,2.56]]){
    const x=centre+a
    base(x-r)
    wall.lineTo(x-r,0)
    wall.lineTo(x-r,h)
    wall.absarc(x,h,r,Math.PI,0,true)
    wall.lineTo(x+r,0)
    start=x+r
    const edge=new THREE.Shape()
    edge.moveTo(-r-.095,0)
    edge.lineTo(-r-.095,h)
    edge.absarc(0,h,r+.095,Math.PI,0,true)
    edge.lineTo(r+.095,0)
    edge.lineTo(r,0)
    edge.lineTo(r,h)
    edge.absarc(0,h,r,0,Math.PI,false)
    edge.lineTo(-r,0)
    edge.closePath()
    const rim=new THREE.ExtrudeGeometry(edge,{depth:.083,bevelEnabled:false,curveSegments:18})
    for(const side of both) {
      kit.add(rim,0x813526,'wall',x,0,z+side*half-.04)
      box(x+side*(r-.068),.1,z,.135,.51,2*half,0x867766,'wall')
      box(x+side*(r-.09),.61,z,.18,.11,2*half,0xb7a590,'wall')
      // Fold the double leaves back against the passage walls. Rows of
      // gilt studs face into the passage. Keep the full route open.
      box(x+side*(r-.093),.15,z-half+3,.156,h+r-.67,r,0x671d19,'wall')
      for(let j=0;j<9;j++)for(let i=0;i<9;i++)
        kit.add(kit.crown,0xba9357,'wall',x+side*(r-.18),.42+(h+r-1.26)*j/8,
          z-half+3+r*(i-4)/9,.048,.046,.046)
    }
    box(x,0,z,2*r,.135,2*half+.88,0x968b7d,'ground')
  }
  base(63.1)
  wall.lineTo(63.1,0)
  wall.lineTo(61.42,deck)
  wall.lineTo(-52.92,deck)
  wall.closePath()
  const mass=new THREE.ExtrudeGeometry(wall,{depth:2*half,curveSegments:18,bevelEnabled:false})
  const {position:p,normal:n,uv}=mass.attributes
  const shade=[]
  for(let i=0;i<p.count;i++){
    const face=Math.abs(n.getZ(i))>.98
    uv.setXY(i,(face?p.getX(i):p.getZ(i))/6,p.getY(i)/6)
    const inside=!face&&Math.abs(p.getX(i))<30&&p.getY(i)<7
    const light=inside?.096+.62*Math.exp(-Math.min(p.getZ(i),2*half-p.getZ(i))/2.65):1
    shade.push(light,light,light)
  }
  mass.setAttribute('color',new THREE.Float32BufferAttribute(shade,3))
  const plaster=textures.material('plaster',.89,0xfff5f5)
  plaster.vertexColors=true
  textures.mesh(mass,plaster,'wall',0,0,z-half).name='端门 · 城台'
  box(4.25,deck-.06,z,114.4,.09,38.55,0x8f8578,'ground')
  const capitals=batch(textures,'post','wall',.78)
  const profile=[[.14,0],[.166,.046],[.137,.1],[.161,.171],[.147,.252],[.069,.334],[0,.363]]
  function finial(x,v){
    const point=(i,j)=>{
      const a=i*Math.PI/4,[r,h]=profile[j]
      return [x+Math.cos(a)*r,deck+1.26+h,v-Math.sin(a)*r]
    }
    for(let i=0;i<8;i++)for(let j=0;j<profile.length-1;j++){
      const u=i/8,w=(i+1)/8,l=profile[j][1]/.363,t=profile[j+1][1]/.363
      capitals.face([point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1)],
        [[u,l],[w,l],[w,t],[u,t]])
    }
  }
  for(const s of both){
    for(const [y,h,d,tint] of [[12.61,.16,.25,stone],[12.77,1.09,.14,0x9b948b],[13.86,.14,.32,white]]){
      box(4.25,y,z+s*half,114.82,h,d,tint,'wall')
      box(4.25+s*57.32,y,z,d,h,2*half,tint,'wall')
    }
    rail(0,deck,z+s*(half-.81),76,38,false,'wall')
    rail(s*38,deck,z,36.98,18,true,'wall')
    for(let i=-19;i<=19;i++)finial(i*2,z+s*(half-.81))
    for(let i=-8;i<=8;i++)finial(s*38,z+i*36.98/18)
  }
  capitals.end().name='端门 · 望柱'
  // The lighter, raised imperial walk is a separate strip above this court.
  // Keep the pavement below the surveyed paths approaching Meridian Gate.
  const yard=batch(textures,'square','ground',.83)
  const edges=[[-52,.055,z-half],[55,.055,z-half],[55,.055,-476.5],[-52,.055,-476.5]]
  yard.face(edges,edges.map(([x,y,v])=>[x/12,v/12]),.78)
  yard.end()

  const stations=[-28.57,-22.49,-16.41,-10.31,-4.2,4.2,10.31,16.41,22.49,28.57]
  box(0,deck,z,59.4,.32,23.2,stone)
  box(0,14.31,z,56.5,6.55,16.44,0x44201c)
  box(0,23.19,z,50.98,3.93,17.94,0x203940)
  for(const s of both){
    const front=z+s*10.5,back=z+s*8.44
    for(const [i,x] of stations.entries()){
      column(x,14.31,front,.57,.26,0xbcb0a0)
      column(x,14.57,front,.46,4.62,0x8f3027)
      if(!i)continue
      const dx=x-stations[i-1], u=x-dx/2
      for(const high of [false,true]){
        const scale=high?.88:1,y=high?24.14:18.93
        const f=z+s*(high?9.1:10.48)
        beams.panel(u*scale,y,f+s*.37,dx*scale-.12,.72,s)
        brackets.panel(u*scale,y+.72,f+s*.42,dx*scale,1.29,s)
        box(u*scale,y-.07,f,dx*scale,.78,.68,0x1e3c38)
        for(let j=0;j<5;j++){
          const a=(x-j*dx/5)*scale
          box(a,y+.76,f+s*.62,.49,.20,.54,jade)
          box(a,y+.98,f+s*.83,.32,.18,.62,0x9e7442)
          box(a,y+1.16,f+s*.99,.78,.26,.73,0x26403d)
        }
      }
      // Four individually framed lattice leaves in each of nine bays.
      const step=(dx-.68)/4
      for(let j=0;j<4;j++){
        const a=u+step*(j-1.5)
        box(a,14.32,back,step-.03,4.6,.2,0x672c24)
        lattice.panel(a,15.02,back+s*.11,step-.14,2.94,s)
        lattice.panel(a,18.05,back+s*.11,step-.14,.81,s)
        for(const y of [14.46,14.94,17.96,18.83])box(a,y,back+s*.14,step-.02,.075,.09,0x9a6643)
        for(const side of both)box(a+side*(step/2-.065),14.36,back+s*.13,.062,4.58,.09,0x803d2e)
      }
    }
    for(let i=1;i<5;i++)column(s*28.57,14.36,z+4.2*(i-2.5),.46,4.78,0x8f3027)
    for(const [y,h,w,d] of [[19,2.18,28.5,21.35],[24.17,2.12,25,18.6]])
      box(s*w,y,z,.99,h,d,0x234641)
  }
  // Free-standing 8 × 2.5 × 5.9 m glass vestibule on the south terrace.
  box(0,14.16,z+8.79,8,5.9,2.5,0x35445b)
  screen.panel(0,14.16,z+10.06,8,5.9)
  for(const s of both)box(s*3.98,14.16,z+10.08,.052,5.9,.075,0x76665d)
  box(0,23.89,z+10.42,1.93,2.06,.17,0x753627)
  sign.panel(0,23.89,z+10.52,1.92,2.06)
  for(const part of [screen,sign,lattice,beams,brackets])part.end()
  // Both towers have the same hipped and gabled roof form. Preserve the
  // independent platform height and leave flags and insignia at Tiananmen.
  const raise=fn=>(...args)=>{
    const m=fn(...args)
    m.position.y+=.9
    return m
  }
  glazedRoofs({box:raise(box),quads:raise(kit.quads)},{...textures,mesh:raise(textures.mesh)},z)

  // Paired lanterns, planters and pines along the southern approach.
  // Locations are estimates from Commons 196346867 and 137253721.
  const globe=new THREE.SphereGeometry(1,10,7)
  const [ox,oz]=ctx.xy(...origin)
  function plant(x,y,v,h,r,form){
    ctx.trees?.([[ox+c*x+s*v,y,oz+c*v-s*x,h,r,form]])
  }
  for(const side of both){
    for(const [off,v] of [[7.25,-163.4],[11.27,-137.1]]){
      const x=off*side
      box(x,.13,v,.97,.18,.97,stone)
      box(x,.31,v,.76,.84,.76,limestone)
      column(x,1.15,v,.4,.15,white)
      column(x,1.3,v,.154,6.5,0xb2986d)
      column(x,7.59,v,.29,.31,0xc4a261)
      for(let j=0;j<4;j++){
        const t=j*Math.PI/2, X=x+Math.cos(t)*.68,V=v+Math.sin(t)*.68
        box((X+x)/2,7.71,(V+v)/2,j%2?.105:.75,.13,j%2?.75:.105,0xab8958)
        column(X,7.83,V,.10,.22,0xa58657)
        kit.add(globe,0xf5f1e6,'building',X,8.25,V,.226,.23,.226)
      }
      column(x,7.87,v,.121,.64,0xc3a170)
      kit.add(globe,0xfff9ec,'building',x,8.77,v,.32,.32,.32)
    }
    for(const [from,to] of [[3.34,10.84],[17.04,21.8],[28.24,35]]){
      const count=Math.ceil((to-from)/1.16)
      for(let i=0;i<=count;i++){
        const x=centre+side*(from+(to-from)*i/count),v=z+20.43
        box(x,.124,v,.72,.42,.69,0x77624c)
        box(x,.54,v,.78,.078,.75,0x967a4e)
        plant(x,.57,v,1.15+.083*Math.sin(i),.7,'small')
      }
    }
    for(let i=0;i<6;i++)for(const off of [8.85,18,27.6,37.6]){
      if(off===37.6&&side<0&&i<=3)continue
      const a=Math.sin(i*2.66+side*off)
      plant(side*off,.12,-154+i*7.65,10.9+a*1.58,3.26+.36*a,'pine')
    }
  }
}

export function buildSquare(ctx) {
  const kit=squareKit(ctx)
  const {add,box,column,prism,line,quads,steps,rail,tree,inscription,roof,crown}=kit
  function emblem(x,y,z,r,yaw) {
    add(new THREE.CircleGeometry(r,28),gold,'building',x,y,z,1,1,1,yaw)
    const a=Math.sin(yaw), b=Math.cos(yaw)
    add(new THREE.CircleGeometry(0.79*r,28),0xa71716,'building',x+0.07*a,y,z+0.07*b,1,1,1,yaw)
    for(let i=-2;i<=2;i++) {
      const radius=(i===0?0.18:0.082)*r
      add(crown,gold,'building',x+0.12*a+i*0.23*r*b,y+(0.48-i*i*0.048)*r,
        z+0.12*b-i*0.23*r*a,radius,radius,radius)
    }
    for(const [dy,w,h] of [[-0.43,1.15,0.2],[-0.18,0.99,0.16],[-0.03,0.74,0.13]])
      box(x+0.16*a,y+dy*r,z+0.16*b,w*r,h*r,0.1,gold,'building',yaw)
  }
  // Relation 8847697 and way 25097188.
  function imperialGate(z,front) {
    if(front) gateFacade(ctx,kit,z)
    else duanmen(ctx,kit,z)
    for(const sign of both) {
      const u=(front?0:4.3)+sign*44.3
      box(u,front?13.04:14,z-12,12.5,3.3,6.7,red)
      roof(u,front?16.41:17.35,z-12,14.4,8.8,1.9)
    }
  }
  imperialGate(-4.1,true)
  imperialGate(-189,false)
  // Quezuomen / Queyoumen and the two long flanking galleries immediately
  // south of the Meridian Gate. Ways 638170121, 638170124, 638249691/2.
  box(0,0,-343,10.4,0.1,267,0xb9b1a3,'ground')
  box(0,0,-96,104,0.09,145,0xb8aa96,'ground')
  for (const sign of both) {
    const u=sign===1?60.7:-57.6
    for (const [a,b] of [[-478,-465],[-435,-263],[-245,-223]]) {
      box(u,0,(a+b)/2,9.2,5.5,b-a,red)
      roof(u,5.62,(a+b)/2,b-a+1.8,11.6,2.05,ochre,true)
      for(let z=a+2;z<b;z+=5.35) column(u-4.95*sign,0,z,0.22,5.55,red)
    }
    for(const [z,d] of [[-450,30],[-254,18]]) {
      for(const side of both) {
        box(u,0,z+side*(d/4+1.9),9,8,d/2-3.8,red)
        for(let j=-1;j<=1;j++) column(u+side*4.9,0,z+j*(d/2-3),0.35,8.2,red)
      }
      box(u,6.4,z,10,2.2,d-2,jade)
      roof(u,8.6,z,d+0.6,14.3,3.65,ochre,true)
    }
    box(u,0,-216,3.2,5.5,15,red,'wall')
    box(u,5.5,-216,3.8,0.68,15,ochre,'roof')
    for(let i=0;i<=22;i++) tree(sign*7.15,-430+i*8.1,2.4+0.21*Math.sin(i))
    for(let i=0;i<6;i++)tree(sign*7,-94+7.7*i,2.38)
  }
  for(const sign of both) {
    const x=sign<0?-56:60.5
    box(x,0,-104,9.6,4.6,130,red)
    for(let i=0;i<24;i++) column(x-sign*4.99,0,-166+5.4*i,0.21,4.6,red)
    roof(x,4.75,-104,131,12,2.55,ochre,true)
    box(x,0,-104,14.3,6.1,30,red)
    roof(x,6.35,-104,33,17.4,3.2,ochre,true)
    const a=sign<0?-148.4:153.4
    box(a,0,12,181,6,4.5,red,'wall')
    box(a,6,12,181,0.54,5,ochre,'roof')
    for(const [u,z,w] of [[95,31.5,95],[204,27,74]]) {
      for(let i=0;i<9;i++) box(sign*u,0,z+6-i*1.5,w,0.67+i*0.57,1.51,red,'wall')
      box(sign*u,5.22,z-6,w,0.46,1.6,stone,'wall')
    }
  }

  // Outer Golden Water River, way 523763740. Two flank bridges are also
  // mapped as crossed footways 29241084 and 29241090.
  const banks=[[-241,39],[-239,35],[-161,35],[-112,41],[-31,51],[30,50],
    [105,43],[149,36],[164,35],[240,35],[244,42],[240,51],[164,50],
    [149,52],[121,57],[91,61],[30,67],[-31,67],[-65,64],[-118,56],[-161,50],[-238,50]]
  box(0,0,46,483,0.11,73,0xb7afa0,'ground')
  prism(banks,0.11,0.08,0x528886,'water')
  banks.forEach((p,i)=>line(p,banks[(i+1)%banks.length],0.18,0.78,0.53,stone,'wall'))
  // The deck, arch reveals and parapets are constructed in gatePaving.js.
  for (const [x,z] of [[-46.3,74.5],[48.7,74.3],[-32.8,-37.2],[19.9,-37.2]]) {
    box(x,0,z,2.3,1.2,2.3,stone)
    column(x,1.1,z,0.58,8.7,white)
    box(x,7.7,z,4.1,0.83,0.45,white)
    column(x,9.6,z,1.04,0.4,white)
    add(crown,white,'building',x,10.45,z,0.55,0.72,0.55)
  }
  for(const sign of both) {
    prism([[60,65],[142,54],[142,73],[60,73]].map(([x,z])=>[sign*x,z]),0.11,0.19,0x65814a,'ground')
    box(sign*201,0.11,63.5,64,0.2,20,0x63824a,'ground')
  }

  // Kerb 178766984 and the garden islands were surveyed separately. Keep
  // their paving above the aerial base, below the white stone monuments.
  for(const sign of both) {
    const x=115*sign
    box(x,0.14,285,33,0.25,164,stone,'ground')
    box(x,0.39,285,29.7,0.22,159,0x789256,'ground')
    box(x,0.61,285,26.4,0.09,155,0x64854c,'ground')
    for(let z=185;z<=875;z+=46) {
      const u=sign*135
      column(u,0.12,z,0.36,1.2,bronze)
      column(u,1.3,z,0.15,10.5,bronze)
      for(let j=0;j<6;j++) {
        const a=j*Math.PI/3
        add(crown,white,'building',u+Math.cos(a)*0.83,11.64,z+Math.sin(a)*0.83,0.43,0.56,0.43)
      }
      add(crown,white,'building',u,12.25,z,0.55,0.69,0.55)
    }
  }
  steps(0,191.4,11,11,0.16,1.3,6,white)
  column(0,1.46,191.4,0.16,28.54,0xd9dbd4)
  box(2.46,26.62,191.4,4.96,3.28,0.09,0xda2419)
  for(const [x,y,r] of [[0.83,29.08,0.49],[1.66,29.74,0.165],[1.99,29.41,0.165],[1.99,28.92,0.165],[1.66,28.59,0.165]]) {
    const star=new THREE.Shape()
    for(let j=0;j<10;j++) {
      const a=j*Math.PI/5,rad=j%2?r*0.382:r
      const u=rad*Math.sin(a),v=rad*Math.cos(a)
      if(j===0) star.moveTo(u,v)
      else star.lineTo(u,v)
    }
    const g=new THREE.ShapeGeometry(star)
    for(const sign of both) add(g,0xffdb49,'building',x,y,191.4+sign*0.068)
  }
  for(const sign of both) for(const dz of both)
    box(5.9*sign,0.16,191.4+5.9*dz,5.9,0.37,5.9,0x527a42,'ground')

  // Monument, ways 637467905 / 637834382 / 637834383 (37.94 m).
  const mz=457.1
  steps(1,mz,55,67,0.16,1.84,9)
  steps(1,mz,34,40,2,2,9,white)
  for(const sign of both) for(const dz of both) {
    box(1+sign*39,0.16,mz+dz*27,17,0.28,35,0x587943,'ground')
    box(1+sign*23,0.16,mz+dz*44,15,0.28,14,0x587943,'ground')
    rail(1+sign*15.4,2,mz+dz*29.7,14,5)
    rail(1+sign*24,2,mz+dz*18.5,22,8,true)
    rail(1+sign*9,4,mz+dz*16.3,9.2,4)
    rail(1+sign*13.5,4,mz+dz*10,12,5,true)
  }
  for(const [y,w,h,col] of [[4,17,0.8,stone],[4.8,15.4,3.35,white],[8.15,16.2,0.63,stone],
    [8.78,14.9,0.35,white],[9.13,9.1,0.58,stone],[9.71,8.3,1.72,0xb2a792],
    [11.43,8.8,0.57,stone],[12,6.3,23.75,0xc5bcab],[35.75,6.7,0.56,stone],
    [36.31,7.1,0.48,white],[36.79,7.6,0.67,stone],[37.46,6.9,0.48,white]])
    box(1,y,mz,w,h,w-0.5,col)
  for(const sign of both) {
    box(1,13.1,mz+sign*2.92,4.5,21.8,0.15,0xada696)
    for(let i=-1;i<=1;i++) {
      box(1+i*4.68,5.1,mz+7.5*sign,4.38,2.71,0.22,0xbdb4a4)
      box(1+7.73*sign,5.1,mz+i*4.53,0.22,2.71,4.24,0xbdb4a4)
    }
  }
  inscription('人民英雄永垂不朽',1,24,mz-3.03,3.49,18.9,Math.PI,'#f6c658','#ada696',true)

  // Mausoleum. 44 square granite columns, open ambulatory, stepped terraces.
  const mx=2.3, nz=689.2
  steps(mx,nz,106,110,0.16,2.34,12)
  steps(mx,nz,91,94,2.5,1.5,8,white)
  box(mx,4,nz,64,19.4,64,limestone)
  for(const sign of both) {
    box(mx,4,nz+sign*32.12,22,14.6,0.4,glass)
    for(let i=-3;i<=3;i++) box(mx+3.1*i,4,nz+sign*32.46,0.43,14.8,0.33,bronze)
    box(mx,18.8,nz+sign*32.55,26,3.55,0.66,0x80664a)
    inscription('毛主席纪念堂',mx,20.6,nz+sign*32.91,23,3.45,sign===1?0:Math.PI,'#f6c658','#80664a')
    for(let i=0;i<12;i++) {
      const t=75*(i/11-0.5)
      box(mx+t,4,nz+sign*37.5,2.24,19.2,2.24,0xd5b692)
      if (i>0&&i<11) box(mx+sign*37.5,4,nz+t,2.24,19.2,2.24,0xd5b692)
    }
    for(let j=0;j<2;j++) for(let k=0;k<15;k++) tree(sign*(84+12*j),666+k*9,3.5+0.43*Math.cos(k))
    for(let j=0;j<7;j++) {
      tree(sign*(43+j*9.7),563,3.4)
      tree(sign*(47+j*9.4),808,3.6)
      tree(sign*(80+j*4.3),596+j*5.8,3.7)
    }
    for(const [offset,z,w,d] of [[94,721,31,139],[70,804,78,28],[72,567,75,21],
      [93,602,33,48],[37,608,45,25],[33,759,32,13]])
      box(sign*offset,0.16,z,w,0.27,d,0x5e7e42,'ground')
    for(const dz of both) {
      const u=sign*42, z=dz<0?570:771
      box(u,0.16,z,5.4,1.33,14.3,0xa78465)
      for(let i=0;i<7;i++) {
        const h=2.6+2.9*Math.sin(i*Math.PI/7)
        add(crown,0xa77d61,'building',u+Math.sin(i),1.46+h/2,z+1.79*(i-3),1.6,h/1.6,1.58)
      }
    }
  }
  for(const [y,w,h,col] of [[23,82,1.4,white],[24.4,81.5,1.6,limestone],
    [26,82.4,0.6,0xa88240],[26.6,66.8,6.9,0xd0ba96],[33.5,68,1.5,0x9b763e],
    [35,58,0.56,limestone],[35.56,50,1.44,0xb3a386]])
    box(mx,y,nz,w,h,w,col,'roof')

  buildQianmenTowers(ctx,kit,origin,axis)

  // Recessed window panels in one indexed mesh per elevation.
  function windows(x,z,length,count,levels,alongZ=false,height=3.7) {
    const faces=[]
    const pt=(u,v)=>alongZ?[x,v,z+u]:[x+u,v,z]
    const pitch=length/count
    for (const y of levels) for(let j=0;j<count;j++) {
      const l=(j-count/2+0.23)*pitch, r=l+0.54*pitch
      faces.push([pt(l,y),pt(r,y),pt(r,y+height),pt(l,y+height)])
    }
    quads(faces,glass,'building')
  }
  function cap(x,z,w,d,y,col=0x9e8969) {
    box(x,y-1.2,z,w+1.2,1.23,d+1.2,stone,'roof')
    box(x,y,z,w+1.9,0.49,d+1.9,col,'roof')
    box(x,y+0.49,z,w-1.7,0.2,d-1.7,0x9b9687,'roof')
  }
  // Great Hall. OSM relation 8848389 with the open southern light court.
  // Main conference hall and side halls use ways 637929777..637929804.
  prism(hallPlan,0,31,limestone,'building',[rect(-369,486,-295,520)])
  prism(hallPlan,30.8,0.46,0x948672,'roof',[rect(-369,486,-295,520)])
  for(const [x,z,w,d,h] of [[-330,539.7,80,34,38],[-329,568.4,114,25,45],
    [-329.5,258.2,115,23,45],[-331.4,414.4,121.5,117,39],[-397.2,415.6,84,77,45]]) {
    box(x,31,z,w,h-31,d,stone)
    cap(x,z,w,d,h,0x987a49)
  }
  for(const [x,z,w,d] of [[-332,311,103,69],[-397,415,69,68],[-332,414,83,95]]) {
    const y=z===311?31.28:x===-397?45.72:39.72
    box(x,y,z,w,1.7,d,0x9b8b73,'roof')
    for(let j=-4;j<=4;j++) box(x+w*j/10,y+1.7,z,1.3,0.28,d*0.94,stone,'roof')
  }
  windows(-457.56,414,120,21,[5,12,19,25],true)
  for(const sign of both) {
    const z=414+sign*98
    windows(sign<0?-273.56:-274.54,z,75,14,[5,12,19,25],true)
    windows(-390.5,z,73,13,[5,12,19,25],true)
    for(const y of [3.6,10.4,17.4,24.3,29.3]) {
      box(sign<0?-273.81:-274.81,y,z,0.68,0.44,75,stone)
      box(-390.18,y,z,0.62,0.44,73,stone)
    }
    const end=sign<0?245.44:581.56
    windows(-332,end,159,28,[5,12,19,25])
    windows(-329,end,107,19,[34],false,6)
    for (let i=0;i<16;i++) column(-381+i*6.8,3,end+sign*2,1.09,24,white)
    box(-330,26.7,end+sign*2,117,2.4,8,stone)
    box(-330,29.1,end+sign*2,118,0.7,9,0xa0834c,'roof')
    box(-330,0,end+sign*3.8,122,3,11,stone)
    windows(-247.52,sign<0?261:567,25,4,[5,12,19,25],true)
    windows(-261,sign<0?276.46:551.54,21,4,[5,12,19,25])
  }
  // East portico, twelve 25 m tall fluted columns facing the square.
  for(let j=0;j<17;j++) box(-235.5-j*1.15,0,414,1.17,0.27*(j+1),117-j*0.51,stone)
  box(-262,0,414,18,4.59,110,stone)
  box(-270.2,4.6,414,2,26,101,0x927553)
  windows(-268.88,414,96,13,[5,17],true,9)
  for(let j=0;j<12;j++) {
    const z=366.7+j*8.6
    column(-257.5,4.6,z,1.62,1.1,stone)
    column(-257.5,5.7,z,1.12,23.5,white)
    column(-257.5,28.2,z,1.56,1,stone)
  }
  box(-262,29.2,414,21,4.2,110,stone)
  box(-262,33.4,414,22,1,111,0xaf8854,'roof')
  for(let i=-7;i<=7;i++) box(-251.45,30.45,414+i*6.5,0.11,1.35,4.43,limestone)
  emblem(-250.8,31.6,414,2.93,Math.PI/2)

  // National Museum. OSM relations 8848466/7, transverse wings, central
  // 2011 addition, west colonnade, east light well and roof lanterns.
  prism(museumPlan,0,4,stone)
  for(const [x,z,w,d,h] of [[326.7,267,150,26,33],[326.7,554.5,150,28,33],
    [268,318.5,20,77,33],[267.5,503,20,76,33],[325.5,263.6,55,32,37],
    [327,559.2,55,29,37],[285.6,362.3,43,11,27],[285.6,459.9,43,11,27],
    [395,327,88,60,31],[395,497,88,60,31],[432,412,6,110,31],
    [329,413,44,255,43],[368,412.5,122,111,43],[300,412.5,15,99,43],
    [330,413.5,59,87,46]]) {
    box(x,4,z,w,h-4,d,0xd1b995)
    cap(x,z,w,d,h-0.7,0x99734a)
  }
  prism(rect(373,383,421,446),43,3,0x998c76,'roof',[rect(379,392,416,439)])
  for(const [x,z,w,d] of [[313,441,14,7],[348,441,14,7],[313,385,14,7],[348,385,14,7],[332,414,25,39]])
    box(x,46,z,w,2,d,0x849496,'roof')
  box(307,4,412,1,37,91,glass)
  box(292,4,412,1,37,92,0x556670)
  for(let i=0;i<16;i++) box(291.3,4,370+i*5.6,1.2,37,0.66,stone)
  box(257.5,31,411.2,10,8,87,0xc4a77c)
  inscription('中国国家博物馆',252.45,34.8,411.2,39,5.1,-Math.PI/2,'#5a402b','#c4a77c')
  cap(257.5,411.2,10,87,38.4,0x936a35)
  for(let j=0;j<12;j++) box(257.5,4,369.5+j*7.55,5.65,27,2.36,stone)
  for(let j=0;j<15;j++) box(230+j,0,411,1.02,0.27*(j+1),116-0.46*j,stone)
  for(const sign of both) {
    const z=sign<0?362.3:459.8
    box(257.5,4,z,13.1,35,11.3,0xcbb494)
    roof(257.5,39,z,14.5,12.9,3,0x936733)
    const mid=sign<0?318:503
    windows(sign<0?257.55:257.05,mid,72,12,[7,16,24],true,5)
    windows(251.22,sign<0?267:554.5,21,4,[7,16,24],true,5)
    windows(327,sign<0?253.54:568.96,147,28,[7,16,24],false,5)
    windows(326,sign<0?247.14:574.16,51,9,[8,17,26],false,5.6)
    windows(439.1,sign<0?327:497,57,12,[7,15,23],true)
    for(let i=-6;i<=6;i++) box(256.9,4,mid+i*5.89,2,24,0.91,stone)
    box(255.9,28,mid,4.65,1.56,77,stone)
  }
}
