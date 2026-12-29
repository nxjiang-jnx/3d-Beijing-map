import * as THREE from 'three'

// Horizontal controls and way outlines © OpenStreetMap contributors (ODbL).
// https://www.openstreetmap.org/copyright . Pairs below store microdegrees
// relative to (116°E,39°N). Only ctx.xy converts them to metres.
// Architectural references: https://zh.wikipedia.org/wiki/景山公园 (景山五亭,
// 寿皇殿), https://zh.wikipedia.org/wiki/北海公园 (白塔、五龙亭、团城).
// Roof profiles, secondary elevations, planting, paths and relief are
// interpretive reconstructions. There is no per-tree survey or local DTM.
const island = [
  [381371,924601],[381373,924274],[381436,923946],[381582,923355],
  [381900,922821],[382234,922683],[382470,922683],[382673,922783],
  [382912,922788],[382979,922726],[383048,922728],[383114,922776],
  [383382,922770],[383646,922705],[383857,922779],[384077,922946],
  [384343,923669],[384322,924080],[384224,924699],[383849,925242],
  [383582,925422],[383450,925469],[382962,925456],[382957,925488],
  [382509,925480],[382402,925473],[382410,925426],[382145,925398],
  [381932,925276],[381804,925096],[381725,924943],[381625,924831],
] // way 9487828
const ll = ([x,z]) => [116 + x/1e6, 39 + z/1e6]
const rect = (x,z,w,d) => [[x-w,z-d],[x+w,z-d],[x+w,z+d],[x-w,z+d]]
export const parkBounds = [
  island,
  // Jingshan wooded ridge, south entrance, Shouhuang precinct
  [[388045,922210],[389987,922183],[389987,921990],[391035,922000],
    [391035,922231],[392872,922654],[392896,923774],[392021,924501],
    [389021,924547],[388070,924220]],
  [[389539,925392],[391211,925413],[391147,926814],[389498,926785]],
  rect(382835,921536,455,365), // Tuancheng
  rect(379824,928472,581,210), // Five Dragon Pavilions
  rect(381340,930472,181,42),  // Nine Dragon Screen
  rect(378632,928712,383,313), // Small Western Paradise
  rect(382150,930567,364,413), // Xitian Fanjing front courts
].map(poly => poly.map(ll))

const PI = Math.PI, TAU = 2*PI, sin = Math.sin, cos = Math.cos
const mix = (a,b,t) => a+(b-a)*t
const clamp = t => Math.max(0, Math.min(1,t))
function smooth(t) { t = clamp(t); return t*t*(3-2*t) }
const gold = 0xdba140, yellow = 0xe5aa41, ridge = 0xf2c264, green = 0x387a68
const red = 0x9c3827, brick = 0x963928, teal = 0x286061, dark = 0x442f29
const grey = 0x555c5d, stone = 0xc2bba7, pale = 0xe0d9c5, paving = 0xa7a18f

// Small independent static batches. Each triangle has one semantic class,
// and colors are linear. Shared corners are indexed within each flat facet.
function geometryKit(group) {
  const batches = {}, colors = new Map()
  let ox=0, oy=0, oz=0, c=1, s=0
  function at(x,y,z,angle,draw) {
    const save=[ox,oy,oz,c,s]
    ox += x*c-z*s; oz += x*s+z*c; oy += y
    const ca=cos(angle), sa=sin(angle)
    ;[c,s]=[c*ca-s*sa, s*ca+c*sa]
    draw()
    ;[ox,oy,oz,c,s]=save
  }
  function append(kind,color,points,indices) {
    const batch = batches[kind] ??= { p:[], col:[], idx:[] }
    const offset=batch.p.length/3
    if (!colors.has(color)) colors.set(color, new THREE.Color(color).toArray())
    const rgb=colors.get(color)
    for (const [x,y,z] of points) {
      batch.p.push(ox+x*c-z*s, oy+y, oz+x*s+z*c)
      batch.col.push(...rgb)
    }
    if(indices) for(const i of indices)batch.idx.push(offset+i)
    else for(let i=2;i<points.length;i++) batch.idx.push(offset,offset+i-1,offset+i)
  }
  function face(kind,color,...points) {
    append(kind,color,points)
  }
  function finish(label) {
    for (const [kind,b] of Object.entries(batches)) {
      const g = new THREE.BufferGeometry()
      g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3))
      g.setAttribute('color',new THREE.Float32BufferAttribute(b.col,3))
      g.setIndex(b.idx)
      g.computeVertexNormals()
      const mesh = new THREE.Mesh(g,new THREE.MeshStandardMaterial({
        vertexColors:true, roughness:kind==='roof' ? .67 : .91, side:THREE.DoubleSide,
      }))
      mesh.name=label+' · '+kind
      mesh.userData.kind=kind
      group.add(mesh)
      delete batches[kind]
    }
  }
  function strip(kind,color,a,b) {
    for (let i=0;i<a.length;i++) {
      const j=(i+1)%a.length
      face(kind,color,a[i],b[i],b[j],a[j])
    }
  }
  function box(kind,color,x,y,z,w,h,d) {
    const a=rect(x,z,w/2,d/2).map(([x,z])=>[x,y,z])
    const b=a.map(([x,y,z])=>[x,y+h,z])
    strip(kind,color,a,b)
    face(kind,color,...b.reverse())
    if(kind==='roof'||kind==='bridge'||kind==='building')face(kind,color,...a)
  }
  const circle=(r,y,n=12)=> Array.from({length:n},(_,i)=>{
    const t=TAU*(i+.5)/n
    return [r*cos(t),y,r*sin(t)]
  })
  function lathe(kind,color,profile,n=16,caps=true) {
    let prev
    for(const [y,r] of profile) {
      const next=circle(r,y,n)
      if(prev) strip(kind,color,prev,next)
      else if(caps) face(kind,color,...next)
      prev=next
    }
    if(caps) face(kind,color,...prev.reverse())
  }
  function link([x,z],[u,v],draw) {
    const dx=u-x,dz=v-z
    at((x+u)/2,0,(z+v)/2, Math.atan2(dz,dx),()=>draw(Math.hypot(dx,dz)))
  }
  return {append,face,strip,box,at,link,finish,lathe,circle,world:(x,y,z)=>[ox+x*c-z*s,oy+y,oz+x*s+z*c]}
}

// Shared by the two imperial altars in temple.js.
export function gardenKit(ctx) {
  const xy = (x,z) => ctx.xy(...ll([x,z]))
  const {append,face,strip,box,at,link,finish,lathe,circle,world} = geometryKit(ctx.group)
  function site(a,b,y,draw,angle=-.028) {
    const [x,z]=xy(a,b)
    at(x,y,z,angle,draw)
  }
  let seed=1749
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  function post(x,y,z,h,r=.2) {
    box('building',red,x,y,z,r*2,h,r*2)
    box('building',pale,x,y,z,r*2.7,.24,r*2.7)
    box('building',teal,x,y+h-.44,z,r*3.4,.28,r*3.4)
    box('building',gold,x,y+h-.17,z,r*4.4,.13,r*4.4)
  }
  function rail(x1,z1,x2,z2,y,kind='wall') {
    link([x1,z1],[x2,z2],len=>{
      const n=Math.ceil(len/2.4)
      box(kind,pale,0,y+.16,0,len,.43,.12)
      box(kind,pale,0,y+.77,0,len,.12,.18)
      for(let i=0;i<=n;i++) box(kind,pale,len*(i/n-.5),y,0,.23,1.03,.23)
    })
  }
  function wall(x1,z1,x2,z2,y=0,h=3.4,tile=grey) {
    link([x1,z1],[x2,z2],len=>{
      box('wall',brick,0,y,0,len,h,.8)
      box('wall',tile,0,y+h,0,len+.2,.37,1.23)
    })
  }
  function stairs(x,z,y,w,length,rise,steps) {
    for(let i=0;i<steps;i++){
      const h=rise*(i+1)/steps
      box('road',stone,x,y,z-(i+.5)*length/steps,w,h,length/steps+.02)
    }
  }
  // Tiled surfaces have a concave profile in section and upswept hips.
  // n=4 is a rectilinear roof, n=8 an octagon, n=24 a circular roof.
  function roof(y,w,d,h,color,trim=gold,n=4,topW=.09,topD=.09) {
    const compact=topW>1&&w<25&&n===4
    const circular=n>8, samples=circular ? 1 : n===4 ? compact?4:6 : 3
    const hip=color===yellow||color===gold ? ridge : trim
    const corners=(w,d)=>n===4 ? rect(0,0,w/2,d/2)
      : circle(w/2,0,n).map(([x,,z])=>[x,z])
    const edge=corners(w,d), top=corners(topW,topD)
    const contour=(t,dy=0,expand=0)=>{
      const pts=[]
      for(let i=0;i<n;i++){
        const j=(i+1)%n
        for(let k=0;k<samples;k++){
          const f=k/samples
          const coord=axis=>mix(mix(edge[i][axis],edge[j][axis],f),
            mix(top[i][axis],top[j][axis],f),t)*(1+expand)
          const kick=circular ? 0 : Math.pow(Math.abs(2*f-1),3)*Math.min(d*.061,1.2)*(1-t)**2
          pts.push([coord(0),y+dy+h*(.52*t+.48*t*t)+kick,coord(1)])
        }
      }
      return pts
    }
    const edge0=contour(0)
    strip('roof',dark,contour(.12,-.45),contour(0,-.19))
    strip('roof',trim,contour(0,-.19),edge0)
    let previous=edge0
    for (const t of compact?[.10,.55,1]:[.10,.32,.62,1]) {
      const r=contour(t)
      strip('roof',t===.10 ? trim : color,previous,r)
      if (!circular) for(let j=0;j<n*samples;j+=samples) {
        const [a,b,c]=previous[j], [u,v,q]=r[j]
        const dx=-Math.sign(c)*.10,dz=Math.sign(a)*.10
        face('roof',hip,[a+dx,b,c+dz],[a,b+.18,c],[u,v+.18,q],[u+dx,v,q+dz])
        face('roof',hip,[a,b+.18,c],[a-dx,b,c-dz],[u-dx,v,q-dz],[u,v+.18,q])
      }
      previous=r
    }
    if(topD<.2 && topW>1) box('roof',trim,0,y+h-.08,0,topW+.44,.37,.38)
  }
  function pavilion(w,h,n,levels,tile,trim,closed=true) {
    const sq=n===4, cols=sq ? levels===3 ? 5 : 3 : 1, frame=Math.min(8,n)
    box('building',pale,0,0,0,w*.91,.58,w*.91)
    const base=h*.4
    const ring=sq ? rect(0,0,w*.37,w*.37) : circle(w*.38,0,frame).map(([x,,z])=>[x,z])
    for(let i=0;i<ring.length;i++){
      const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length]
      for(let j=0;j<cols;j++) post(mix(x,u,j/cols),.58,mix(z,v,j/cols),base-.46,.17)
      link([x,z],[u,v],len=>box('building',teal,0,base-.42,0,len,.56,.54))
    }
    if(closed){
      if(sq) box('building',red,0,.58,0,w*.5,base-.5,w*.5)
      else lathe('building',red,[[.58,w*.267],[base,w*.267]],frame)
    }
    for(let i=0;i<levels;i++) {
      const f=1-.135*i, y=base+i*h*.29/(levels-1)
      const last=i===levels-1
      if(i===0) {
        box('building',0x204955,0,y-.85,w*.38,1.98,.73,.15)
        box('building',gold,0,y-.78,w*.39,1.41,.07,.1)
      }
      const neck=w*(f-.38)
      if(!last) {
        const r=neck*(sq ? .72 : .51)
        lathe('building',teal,[[y,r],[y+h*.29/(levels-1),r]],frame)
      }
      roof(y,w*f,w*f,last?h*.246:h*.21/(levels-1),tile,trim,n,last?.08:neck,last?.08:neck)
    }
    lathe('roof',gold,[[h*.925,.46],[h*.954,.32],[h*.971,.39],[h,.04]],10)
  }
  function hall(w,d,h,bays=5,levels=1,tile=yellow,open=false) {
    const tw=w*.82,td=d*.72, base=h*(levels===1?.56:.39)
    const trim=tile===grey ? 0x707477 : tile===green ? gold : tile===yellow ? ridge : tile
    box('building',stone,0,0,0,tw+1.6,.68,td+1.8)
    if(!open) box('building',brick,0,.68,0,tw-.36,base-.35,td*.8)
    for(const side of [-1,1]){
      for(let k=0;k<=bays;k++){
        const x=tw*(k/bays-.5)
        post(x,.68,side*td/2,base-.66,Math.min(.34,w*.016))
        if(k===bays||open)continue
        const mid=x+tw/(2*bays)
        // Flat lattice panels are inset behind the front colonnade.
        const window=(color,y,z,w,h)=>face('building',color,[mid-w/2,y,z],
          [mid+w/2,y,z],[mid+w/2,y+h,z],[mid-w/2,y+h,z])
        window(dark,1,side*(td*.4+.04),tw/bays*.76,base-1.15)
        window(red,1,side*(td*.4+.075),.14,base-1.15)
        window(red,base*.47,side*(td*.4+.11),tw/bays*.82,.19)
      }
      box('building',teal,0,base-.47,side*td/2,tw+.8,.57,.6)
      box('building',gold,0,base-.15,side*td/2,tw+.9,.08,.65)
    }
    if(levels===2) {
      roof(base,w,d,h*.163,tile,trim,4,w*.65,d*.61)
      box('building',red,0,base,0,w*.67,h*.27,d*.63)
      box('building',teal,0,h*.603,0,w*.71,h*.055,d*.66)
    }
    const upper=levels===2 ? .85 : 1
    const y=levels===2 ? .657*h : base
    roof(y,w*upper,d*upper,h-y,tile,trim,4,Math.max(1,(w-d*.8)*upper))
  }

  function tree(x,y,z,h) {
    const r=h*(.275+random()*.17), species=Math.floor(random()*7)
    ctx.trees([[...world(x,y-.25,z),h,r,species<2?'pine':'broadleaf']])
  }
  function path(knots,getY,width) {
    for(let k=1;k<knots.length;k++){
      const [x,z]=knots[k-1], [u,v]=knots[k]
      const len=Math.hypot(x-u,z-v), n=Math.ceil(len/1.65)
      const dx=(v-z)*width/(2*len), dz=(x-u)*width/(2*len)
      let last
      for(let i=0;i<=n;i++) {
        const p=mix(x,u,i/n), q=mix(z,v,i/n)
        const pair=[-1,1].map(a=>[p+a*dx,getY(p+a*dx,q+a*dz)+.29,q+a*dz])
        if(last)face('road',stone,last[0],pair[0],pair[1],last[1])
        last=pair
      }
    }
  }

  return { xy, site, at, link, face, strip, box, circle, lathe, rail, wall,
    stairs, post, roof, pavilion, hall, tree, path, finish, random }
}

export function buildParks(ctx) {
  const { xy, site, at, link, face, strip, box, circle, lathe, rail, wall,
    stairs, roof, pavilion, hall, tree, path, finish, random } = gardenKit(ctx)

  // Ridge crest follows 189309373, 189309374, 26390235, 189309372,
  // 189309369. The central summit is 45.7 m above grade.
  const peaks=[
    [388751,923146,25.3,11.3,24,0x2f8e9d,0x79546c],
    [389562,923334,35.1,14.2,8,green,gold],
    [390494,923522,45.7,17.4,4,yellow,green],
    [391416,923379,35.1,14.2,8,green,gold],
    [392234,923290,25.3,11.3,24,0x2f8e9d,0x79546c],
  ].map(([a,b,...spec])=>[...xy(a,b),...spec])
  const [mx,mz]=peaks[2]
  const crest=[[mx-203,mz+48,0]]
  peaks.forEach(([x,z,y],i)=>{
    if(i) {
      const [u,v,h]=peaks[i-1]
      crest.push([(x+u)*.5,(z+v)*.5+3,(y+h)*.5-5])
    }
    crest.push([x,z,y])
  })
  crest.push([mx+201,mz+34,0])
  function ridgeHeight(x,z) {
    const i=crest.findIndex(([u])=>u>=x)
    if(i<=0)return 0
    const [u,v,h]=crest[i-1], [a,b,d]=crest[i]
    const f=smooth((x-u)/(a-u)), top=mix(h,d,f)
    const dist=z-mix(v,b,f)
    const radius=(dist>0?42:64)+top*1.075+6*sin(x*.066)+3*cos(z*.113)
    const fall=1-smooth((Math.abs(dist)-8)/(radius-8))
    return Math.max(0,fall*(top+2.2*(1-fall)*(sin(x*.103+z*.052)+cos(z*.16))))
  }
  const vertex=(x,z)=>[x,ridgeHeight(x,z)-.13,z]
  const [hutX,hutZ]=xy(391797,923950)
  for(let x=mx-204;x<mx+201;x+=4)for(let z=mz-124;z<mz+120;z+=4) {
    const quad=[vertex(x,z),vertex(x,z+4),vertex(x+4,z+4),vertex(x+4,z)]
    if(quad.some(p=>p[1]>.03))face('ground',random()>.5?0x536b40:0x526943,...quad)
    const u=x+random()*4,v=z+random()*4,h=ridgeHeight(u,v)
    if(h<.14||random()>.63||peaks.some(([a,b])=>Math.hypot(a-u,b-v)<13)) continue
    if(Math.abs(u-mx)<16&&v>mz+84 || Math.hypot(u-hutX,v-hutZ)<9)continue
    if(crest.some(([a,b])=>Math.hypot(a-u,b-v)<7))continue
    tree(u,h,v,6.5+random()*5.8)
  }
  path(crest,ridgeHeight,2.7)
  for(const route of [
    [[390137,922621],[390322,923059],[390190,923114],[390131,923373],[390388,923530]],
    [[390430,924244],[390193,923569],[390180,923474],[390388,923530]],
    [[391646,923664],[391755,923826],[392689,924369]],
    [[388741,923650],[389045,923288],[389562,923334]],
  ])path(route.map(p=>xy(...p)),ridgeHeight,2.35)
  for (const [x,z,h,tall,n,tile,trim] of peaks) {
    at(x,h+.08,z,-.028,()=>{
      const w=n===4?16.5:n===8?13.5:11.9
      const r=w*.67
      box('ground',paving,0,-2,0,2*r,2.14,2*r)
      for(const a of [-1,1]){
        rail(-r,a*r,r,a*r,.12)
        rail(a*r,-r,a*r,-2,.12)
        rail(a*r,2,a*r,r,.12)
      }
      pavilion(w,tall,n,n===4?3:2,tile,trim)
    })
  }
  site(390490,922624,.12,()=>hall(23.6,13.4,15.4,5,2))
  at(hutX,ridgeHeight(hutX,hutZ)+.21,hutZ,.277,()=>{
    box('ground',paving,0,-3.4,0,10.8,3.4,5.4)
    hall(10.9,5.6,5.4,3,1,grey)
  })
  site(390518,922076,.12,()=>hall(27,11,10.2,5,1,yellow,true))
  for(const x of [390151,390874])site(x,x===390151?922101:922125,.08,()=>hall(19.6,7.5,6.2,5,1,grey))
  finish('景山五亭 · 绮望楼')

  // Shouhuang Hall (26390117). Nine-bay hall and lower side wings.
  site(390328,926516,.14,()=>{
    box('ground',paving,0,-.12,52,137,.12,139)
    box('building',stone,0,0,0,92,1.68,26)
    box('building',pale,0,0,18,31,1.68,11)
    stairs(0,30,0,11,6.6,1.68,12)
    for(const a of [-1,1]){
      rail(6*a,23,15*a,23,1.68)
      rail(15*a,23,15*a,13,1.68)
      rail(15*a,13,44*a,13,1.68)
      at(34.3*a,1.68,0,0,()=>hall(18.9,16,12,3))
      wall(a*56,-11,a*56,70)
      wall(a*56,70,a*12,70)
      wall(a*70,-27,a*70,122)
      wall(a*70,122,a*11,122)
      for(let i=0;i<8;i++) tree(a*26,0,38+i*6,6+random()*2.6)
    }
    at(0,1.68,0,0,()=>hall(53,25.7,20,9,2))
    box('road',stone,0,.04,77,7.5,.06,102)
  })
  site(390354,925882,.16,()=>hall(28.6,14,12,5,1,yellow,true))
  for (const [a,b,w,d,h,turn] of [
    [389630,925542,18,8,7,1],[391114,925588,18,8,7,1],
    [389724,925740,8,8,7,0],[390968,925780,8,8,7,0],
    [389774,926080,24,13,11,1],[390922,926102,24,13,11,1],
    [389896,926310,11,11,9,0],[390764,926332,11,11,9,0],
    [389588,926366,22,6,7,1],[391084,926404,22,6,7,1],
    [389743,926501,12,10,7,1],
  ])site(a,b,.16,()=>hall(w,d,h,3),turn*PI/2-.028)
  finish('寿皇殿')

  // White Dagoba, 35.9 m high. The southern eye door is set into the
  // inverted bowl, above a stepped, re-entrant cruciform plinth.
  function dagoba() {
    const white=0xf5f1de, shade=0xdad6c9, bronze=0x806231
    for(const [y,w,h,color] of [
      [0,18.5,.6,shade],[.6,17.8,.48,white],[1.08,16.8,.64,shade],
      [1.72,15.8,1.55,white],[3.27,16.5,.48,shade],[3.75,17.5,.64,white],
      [4.39,16.6,.46,shade],[4.85,15.8,.55,white],
    ]) {
      box('building',color,0,y,0,w,h,w*.56)
      box('building',color,0,y,0,w*.56,h,w)
      box('building',color,0,y,0,w*.83,h,w*.83)
    }
    lathe('building',white,[[5.4,7.4],[5.9,7.5],[6.25,7.2],[6.45,7.28],
      [6.9,6.83],[7.55,6.8],[9.2,7.04],[11.3,7.15],[12.8,7.04],[14,6.7],
      [15.1,6.03],[16.05,5.0],[16.7,3.81],[17.06,2.65]],40)
    box('building',bronze,0,9,7.06,1.92,2.56,.31)
    box('building',red,0,9.15,7.2,1.61,2.3,.12)
    for(const a of [-1,1]) box('building',gold,a*.69,9.22,7.26,.08,2.28,.11)
    for(let i=0;i<3;i++)box('building',gold,0,9.73+i*.42,7.28,.83,.11,.13)
    face('building',gold,[-1.12,11.54,7.23],[1.12,11.54,7.23],[0,12.61,7.03])
    lathe('building',white,[[17,2.83],[17.32,2.91],[17.65,2.48],
      [18.1,2.46],[18.42,2.84],[18.79,2.67],[19.1,2.23],[30.94,1.04]],32)
    for(let i=0;i<13;i++){
      const y=19.04+i*.91,r=2.48-.097*i
      lathe('building',white,[[y,r-.19],[y+.13,r],[y+.32,r],[y+.39,r-.27]],24,false)
    }
    lathe('roof',bronze,[[30.73,1.08],[31.14,2.32],[31.35,2.41],
      [31.7,1.23],[32.11,1.15],[32.35,1.9],[32.62,1.53],[32.93,.42]],28)
    for(const [x,,z] of circle(2.23,0,14)) at(x,30.5,z,0,()=>{
      lathe('roof',gold,[[0,.12],[.25,.07],[.67,.033]],6)
    })
    lathe('roof',ridge,[[32.9,.41],[33.46,.21],[33.84,.54],[34.18,.63],
      [34.55,.42],[34.85,.23],[35.29,.35],[35.9,.038]],14)
  }

  const [bx,bz]=xy(383022,924422)
  function islandHeight(x,z) {
    const u=x-bx,v=z-bz
    const d=Math.hypot(u/(u>0?104:136),v/(v>0?150:105))
    let h=32*(1-smooth((d-.13)/.87))
    // Southern procession: 三层殿院. The gradients between flat courts
    // are fitted to the mapped stairs 78058972, 227116618 and 227116615.
    // Piecewise linear under stair runs so the convex half of a curved
    // hill does not project through the tread surfaces.
    const hAxis=32-14.7*clamp((v-18.1)/27)-14.4*clamp((v-81.3)/47)-2.6*clamp((v-151)/18)
    if(v>0)h=mix(h,hAxis,1-smooth((Math.abs(u)-24)/25))
    return Math.max(.28,h)
  }
  const outline=island.map(p=>xy(...p))
  let previous
  const edge=[]
  for(let i=0;i<outline.length;i++) {
    const a=outline[i], b=outline[(i+1)%outline.length]
    const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/6)
    for(let k=0;k<n;k++)edge.push([mix(a[0],b[0],k/n),mix(a[1],b[1],k/n)])
    link(a,b,len=>box('ground',paving,0,-1,0,len+.18,1.39,.6))
  }
  for(let i=1;i<=27;i++){
    const ring=edge.map(([x,z])=>{
      const u=mix(bx,x,i/27),v=mix(bz,z,i/27)
      const y=mix(.28,islandHeight(u,v),smooth((27-i)/4))
      return [u,y,v]
    })
    if(previous) strip('ground',i===27?0xa39983:0x5b7344,previous,ring)
    else for(let k=0;k<ring.length;k++)face('ground',0x9d9a81,[bx,32,bz],ring[k],ring[(k+1)%ring.length])
    previous=ring
  }
  const pavilions=[[382860,923498],[383129,923504],[381618,924056],[381958,924362],
    [381540,924373],[381806,924390],[383682,923884],[383760,924440],
    [382598,923645]]
  const clear=pavilions.map(p=>[...xy(...p),7.2,7.2])
  for(const [a,b,w,d] of [
    [382286,923908,13,8],[382285,924156,14,9],[382676,923833,11,7],
    [382670,923972,10,8],[383326,923838,12,7],[383364,924859,16,9],
    [382995,924683,13,6],[382408,922782,13,7],[383646,922788,13,7],
    [382440,923088,10,7],[382203,923134,10,7],[383940,923032,9,12],
    [384078,923175,9,11],[383938,924450,6,10],
  ])clear.push([...xy(a,b),w,d])
  const inset=(x,z)=>{
    let inside=false
    for(let i=0,j=outline.length-1;i<outline.length;j=i++){
      const [a,b]=outline[i],[c,d]=outline[j]
      if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside
      const t=clamp(((x-a)*(c-a)+(z-b)*(d-b))/((c-a)**2+(d-b)**2))
      if(Math.hypot(x-mix(a,c,t),z-mix(b,d,t))<11)return false
    }
    return inside
  }
  for(let x=bx-142;x<bx+110;x+=4.6)for(let z=bz-112;z<bz+188;z+=4.6) {
    const a=x+random()*4.6,b=z+random()*4.6, u=a-bx,v=b-bz
    const axis=Math.abs(u+2.4)
    const court=v<20?19:v<40?6:v<90?25:v<119?7:v<160?25:6
    if(random()>.76||!inset(a,b)||(axis<court&&v>-18)||v< -88||
      (v< -73&&u>-52&&u<24)||(Math.abs(v)<6&&u>43)||
      clear.some(([x,z,w,d])=>Math.abs(a-x)<w&&Math.abs(b-z)<d))continue
    tree(a,islandHeight(a,b)-.21,b,6.4+random()*5.7)
  }
  for(const route of [
    [[382645,922908],[382418,923176],[382115,923620],[382258,923827]],
    [[383101,923022],[383512,923267],[383727,923562],[383803,924031],[383953,924293],[384246,924464]],
    [[382381,924154],[382542,924283],[382790,924339],[382840,924420]],
  ])path(route.map(p=>xy(...p)),islandHeight,2.2)
  site(383022,924422,32,()=>{
    box('ground',stone,0,-3,1,31,3.15,32)
    for(const a of [-1,1]) {
      rail(a*15,-14,a*15,16,.15)
      rail(a*15,16,a*7,16,.15)
    }
    rail(-15,-14,15,-14,.15)
    at(0,.15,0,0,dagoba)
  })
  site(383024,924296,32.16,()=>hall(9.5,6.5,8,3,1,0xae8834))
  site(383004,923970,17.45,()=>{
    box('ground',paving,0,-2.7,12,42,2.7,34)
    hall(20.8,11.4,10.5)
    stairs(0,-5,.07,7,27,14.6,70)
    for(const a of [-1,1]){
      wall(a*21,-4,a*21,28)
      wall(a*21,28,a*6,28)
    }
  })
  site(382996,923721,17.5,()=>{
    hall(12,7.9,8.4,3,1,green)
    stairs(0,50.5,-14.6,6,47,14.5,74)
  })
  site(382996,923224,3,()=>{
    box('ground',paving,0,-1.75,10,40,1.75,30)
    hall(17.4,11,10,5)
    for(const a of [-1,1]){
      wall(a*20,-6,a*20,23,0,2.7)
      wall(a*20,23,a*4,23,0,2.7)
    }
    stairs(0,43,-2.71,8,18,2.69,15)
  })
  for(const [a,b,w,d,h,level,turn] of [
    [382999,923005,12,7,7.2,1,0],[382850,923857,11.5,7,8,1,1],
    [383156,923858,11.5,7,8,1,1],[382286,923908,21,12.4,10,1,0],
    [382285,924156,23,13,14.7,2,0],[382676,923833,16.4,8,7,1,0],
    [382670,923972,13,9,7.4,1,0],[383326,923838,16.3,8,7,1,0],
    [383364,924859,25,12,9,1,0],[382995,924683,20,6,6,1,0],
    [382408,922782,19,8,6,1,0],[383646,922788,19,8,6,1,0],
    [382440,923088,14,9,7,1,0],[382203,923134,13,8,6,1,0],
    [383940,923032,16,10,7,1,1],[384078,923175,14,11,7,1,1],
    [383938,924450,14,4.2,5.6,1,1],
    [382791,923650,5.6,4.1,4.9,1,0],[383230,923660,5.6,4.1,4.9,1,0],
    [382856,923978,7,7.7,6.4,1,1],[383152,923981,7,7.7,6.4,1,1],
    [382872,923752,10.9,5.7,6.1,1,0],[383122,923754,10.9,5.7,6.1,1,0],
  ]) {
    const [x,z]=xy(a,b)
    site(a,b,islandHeight(x,z)+.06,()=>{
      box('ground',paving,0,-5.5,0,w*.96,5.5,d)
      hall(w,d,h,w>15?5:3,level,a===382999||a===382286?yellow:grey,a===382999)
    },turn*PI/2-.028)
  }
  for (const [a,b] of pavilions) {
    const [x,z]=xy(a,b)
    site(a,b,islandHeight(x,z)+.1,()=>{
      box('ground',paving,0,-3.4,0,7.7,3.4,7.7)
      pavilion(8.2,8.4,a===382598?6:4,2,green,gold,false)
    })
  }
  finish('琼华岛 · 永安寺 · 白塔')

  // Two-storey lake gallery, with the Yilan waterside buildings in the
  // centre. The curved alignment is inset from the island's mapped edge.
  const gallery=[
    [381586,924657],[381767,924904],[381975,925227],[382191,925336],
    [382417,925372],[382757,925400],[383051,925387],[383403,925404],
    [383563,925356],[383777,925197],[383970,924970],[384149,924710],
  ].map(p=>xy(...p))
  for(let i=1;i<gallery.length;i++)link(gallery[i-1],gallery[i],len=>{
    const count=Math.ceil(len/3.3)
    box('building',stone,0,-1.4,0,len+.6,1.94,4.3)
    for(let floor=0;floor<2;floor++){
      const y=.54+floor*3.36
      for(const a of [-1,1]){
        for(let k=0;k<=count;k++)
          box('building',red,len*(k/count-.5),y,a*1.65,.24,3.1,.24)
        box('building',teal,0,y+2.76,a*1.68,len+.36,.36,.39)
        box('wall',brick,0,y+.32,a*1.68,len+.35,.48,.18)
      }
      box('roof',grey,0,y+3.09,0,len+1.16,.3,5.6)
      if(floor===1)roof(y+3.3,len+1.1,5.6,1.31,grey,grey,4,len-.7)
    }
  })
  site(382836,925283,.38,()=>{
    box('ground',paving,0,-1.45,0,62,1.45,23)
    hall(31,14,12,7,2,grey)
    for(const a of [-1,1]) at(a*23.5,0,1,0,()=>hall(15,10,9,3,1,grey))
  })
  site(382617,925447,.34,()=>box('bridge',stone,0,-1.4,0,32,1.94,5.6))
  // Arched marble bridges. The underside of each span is open.
  function bridge(from,to,width,arches,rise) {
    link(xy(...from),xy(...to),len=>{
      function cross(x) {
        const t=x/len+.5
        const arch=Math.sqrt(Math.max(0,1-(2*((t*arches)%1)-1)**2))
        return [x,.52+rise*sin(PI*t),-1.76+(1.55+rise*sin(PI*t))*arch]
      }
      const n=arches*12
      for(let k=0;k<n;k++) {
        const [x,y,b]=cross(len*(k/n-.5))
        const [u,v,d]=cross(len*((k+1)/n-.5))
        const r=width/2
        face('bridge',stone,[x,y,-r],[x,y,r],[u,v,r],[u,v,-r])
        for(const side of [-1,1]) {
          const z=side*r
          face('bridge',pale,[x,b,z],[x,y,z],[u,v,z],[u,d,z])
          face('bridge',stone,[x,y+.15,z],[x,y+.78,z],[u,v+.78,z],[u,v+.15,z])
          box('bridge',pale,x,y-.05,z,.26,1.16,.29)
        }
      }
    })
  }
  bridge([382861,922120],[383008,922750],8.5,3,2.65)
  bridge([384247,924464],[384596,924483],5.6,1,1.89)
  finish('漪澜堂 · 长廊 · 永安桥 · 陟山桥')

  // The roughly circular 4553 m² platform of Tuancheng is five metres high.
  site(382847,921536,0,()=>{
    lathe('wall',0x817e72,[[-.4,38.5],[4.83,38],[5,38.25]],52)
    lathe('ground',paving,[[5,38.25],[5.14,38.25]],52)
    const rim=circle(38,0,70)
    for(let i=0;i<rim.length;i++){
      const [x,,z]=rim[i]
      if(Math.abs(z)<4)continue
      at(x,5.14,z,Math.atan2(z,x),()=>{
        box('wall',0x79796f,0,0,0,.77,.73,3.51)
        box('wall',0x79796f,0,.73,0,.73,.62,1.9)
      })
    }
    for(const a of [-1,1]){
      at(36.5*a,5.12,0,PI/2,()=>hall(10,7,7,3,1,grey,true))
      at(27.4*a,5.12,4,PI/2,()=>hall(21,7,7,5,1,grey))
      for(let i=0;i<5;i++)tree(a*(14+random()*4),5.1,12+random()*10,7+random()*5)
    }
    for(let i=-1;i<=1;i++)
      at(i*14,5.12,-29+2.7*i*i,.32*i,()=>hall(14.8,8,7.1,3,1,grey))
    at(0,5.14,0,0,()=>{
      box('building',stone,0,0,0,26,1,18)
      for(let i=0;i<4;i++)at(0,1,0,PI*.5*i,()=>at(0,0,8.4,0,()=>hall(11,9,9,3)))
      at(0,1,0,0,()=>hall(17,16,15,3,2))
    })
    at(0,5.14,23,0,()=>pavilion(8,7.6,4,2,grey,stone,false))
  })
  finish('团城 · 承光殿')

  // S-curved viaduct and central branch, ways 227326764 and 227326766.
  const walks=[
    [[379268,928613],[379332,928569],[379381,928550],[379435,928542],
      [379473,928526],[379499,928499],[379533,928485],[379657,928492],
      [379686,928489],[379707,928479],[379726,928433],[379738,928418],
      [379765,928408],[379847,928409],[379920,928418],[379948,928425],
      [379970,928452],[379985,928504],[380004,928514],[380158,928524],
      [380184,928536],[380195,928562],[380213,928581],[380234,928591],
      [380265,928600],[380276,928609],[380277,928667]],
    [[379847,928409],[379839,928617]],
  ]
  for(const walk of walks)for(let i=1;i<walk.length;i++)
    link(xy(...walk[i-1]),xy(...walk[i]),len=>{
      box('bridge',stone,0,.46,0,len+.72,.51,3.12)
      for(const side of [-1,1]){
        rail(-len/2,side*1.48,len/2,side*1.48,.97,'bridge')
        box('bridge',paving,-len/2,-1.8,side*1.14,.51,2.32,.51)
      }
    })
  const wulong=[[379384,928536],[379614,928492],[379854,928416],[380080,928513],[380292,928580]]
  wulong.forEach(([x,z],i)=>site(x,z,1,()=>{
    const w=i===2?14.4:11
    box('bridge',paving,0,-2.04,0,w,2.15,w)
    if(i%2===0) pavilion(w,i===2?13:10.8,4,2,green,gold,false)
    else hall(w,w*.92,8.3,3,1,green,true)
  }))
  finish('五龙亭')

  site(378632,928712,.13,()=>{
    box('ground',stone,0,0,0,56,.78,56)
    at(0,.78,0,0,()=>pavilion(37.5,26,4,2,yellow,green))
    for(let i=0;i<4;i++)at(0,0,0,PI*i/2,()=>{
      at(23,.78,23,0,()=>pavilion(8,8,4,2,yellow,green,false))
      wall(-22,25,-7,25,.78,2.1)
      wall(7,25,22,25,.78,2.1)
      at(0,.78,25,0,()=>hall(15,5,8,3,1,green,true))
    })
  })
  // Xitian Fanjing and the 25.86 × 6.65 × 1.42 m double-sided screen.
  site(382162,930838,.11,()=>{
    box('ground',paving,0,-.08,27,57,.11,77)
    hall(40,22.5,15.8,7)
    for(const a of [-1,1]) {
      at(a*25.2,.1,21.8,PI/2,()=>hall(18,8.5,7,5,1,grey))
      at(a*25.5,.1,49,0,()=>hall(11,9,8,3,1,grey))
      wall(a*28,-11,a*28,67)
      wall(a*28,67,a*11,67)
      for(let i=0;i<6;i++)tree(a*17,0,20+i*6,6.5+random()*2)
    }
  })
  site(382169,930513,.16,()=>hall(23.8,11.2,10.5))
  site(382122,930235,.16,()=>hall(24.5,8.6,9,5,1,green,true))
  site(381340,930472,.08,()=>{
    box('wall',stone,0,0,0,26,.81,1.72)
    box('wall',green,0,.81,0,25.86,.75,1.55)
    box('wall',0x376773,0,1.56,0,25.86,3.59,1.42)
    const colors=[0xbca661,0x729489,0xc78142,0xd7c4a0,gold,0xb07e42,0x719389,0xd9b465,0xb57a44]
    for(const side of [-1,1])for(let i=0;i<9;i++){
      const u=(i-4)*2.77
      box('wall',green,u+1.38,1.56,side*.72,.06,3.5,.07)
      // Glazed reliefs are suggested in silhouette at district zoom.
      for(let k=0;k<14;k++) {
        const t=k/13*PI*1.82
        box('wall',colors[i],u+.87*sin(t*1.6),2.02+k*.163,side*.77,.32,.37,.14)
      }
    }
    box('wall',green,0,5.15,0,26,.4,1.88)
    roof(5.55,26.44,2.16,.93,yellow,green,4,24.8)
  })
  finish('小西天 · 西天梵境 · 九龙壁')
}
