import * as THREE from 'three'
import { material } from '../surfaces.js'

// WGS84 microdegrees relative to (116 E,39 N), as in north.js.
// © OpenStreetMap contributors, ODbL. Shore 43959847 + 172899448,
// north stair 727044822, paths 727044917/950, piers 1414634198/200.
// Survey checks: gardens6/-11_-9 and Beijing-3 202506 / 202512.
// Photographs of the paired curved roofs, retaining wall, temple and gates:
// https://commons.wikimedia.org/wiki/Category:Hanxu_Hall,_Summer_Palace,_Beijing
// https://commons.wikimedia.org/wiki/Category:Dragon_King_Temple,_Summer_Palace,_Beijing
// https://commons.wikimedia.org/wiki/Category:Paifangs_on_Nanhu_Island
// Elevations, tree heights and unmapped connecting walls are estimates.
export const nanhuShore=[
  [270764,989665],[270792,989739],[270756,989775],[270707,989803],
  [270706,989895],[270713,989942],[270765,990066],[270756,990243],
  [270717,990384],[270664,990454],[270581,990523],[270411,990603],
  [270199,990657],[270031,990668],[269752,990653],[269697,990670],
  [269465,990628],[269356,990577],[269307,990520],[269304,990429],
  [269330,990352],[269273,990247],[269283,990056],[269336,989991],
  [269351,989977],[269368,989961],[269383,989947],[269517,989825],
  [269510,989727],[269665,989717],[269663,989652],[269922,989647],
  [269923,989711],[270210,989708],[270238,989707],[270271,989707],
  [270564,989703],[270663,989665],
]

const sides=[-1,1], stone=0xc5bdab, pale=0xd8d3c6, paving=0x998f7c
const red=0xa23d33, timber=0x74302c, teal=0x235963, blue=0x27475c
const gold=0xde9d36, grey=0x555956, slate=0x747774, jade=0x3d7764
const mix=(x,y,t)=>x+(y-x)*t

// A hip-and-gable roof. The lower skirt runs out to the four flying
// corners. Above it the tiled planes turn up against the painted gables.
// Keep the paired barrel tiles continuous over a rolled juanpeng crown.
function tiledRoof({face,box},w,d,y,h,tile,roll=false){
  const edge=tile===grey?slate:tile===jade?0x629379:0xefbe58
  const half=w/2, deep=d/2, inset=Math.min(d*.2,w*.17)
  const split=.44, n=Math.ceil(w/.28)
  const rows=roll?[0,.18,split,.69,.86,.95,1]:[0,.18,split,.73,1]
  const height=t=>roll&&t>.86 ? 1-(1-t)**2*9.85 : .56*t+.44*t*t
  const width=t=>half-inset*Math.min(1,t/split)
  const point=(t,k,s,dy=0)=>{
    const lift=Math.max(0,1-(1-Math.abs(k))*half/(inset*1.4))**2
    return [width(t)*k,y+h*height(t)+Math.min(.69,d*.068)*lift*(1-t)**2+dy,s*deep*(1-t)]
  }
  function ridge(a,b,dx,dz){
    const shift=([x,y,z],k)=>[x+dx*k,y+(k===0?.21:.025),z+dz*k]
    for(const s of sides)face('roof',edge,shift(a,s),shift(a,0),shift(b,0),shift(b,s))
  }
  for(const s of sides){
    // Low relief makes individual tile runs legible in grazing light.
    for(let j=0;j<2*n;j++){
      const a=j/n-1, b=(j+1)/n-1
      const row=(t,dy=0)=>[point(t,a,s,dy+(j%2)*.058),point(t,b,s,dy+(1-j%2)*.058)]
      let [p,q]=row(0)
      const [u,v]=row(0,-.15)
      face('roof',edge,u,v,q,p)
      face('roof',timber,u,v,point(.3,b,s,-h*height(.3)-.31),point(.3,a,s,-h*height(.3)-.31))
      for(const t of rows.slice(1)){
        const [r,l]=row(t)
        face('roof',tile,p,q,l,r)
        p=r;q=l
      }
    }
    for(let i=1;i<rows.length;i++){
      const a=rows[i-1],b=rows[i]
      for(const end of sides){
        const c=point(a,s,end),e=point(b,s,end)
        ridge(c,e,.14,0)
        if(a<split)continue
        const foot=y+h*height(split)-.18
        face('roof',red,c,e,[e[0],foot,e[2]],[c[0],foot,c[2]])
      }
      if(a>=split)continue
      const side=(t,k,dy=0)=>{
        const [x,top,z]=point(t,s,1)
        return [x,mix(y+h*height(t),top,k**4)+dy,z*k]
      }
      for(let j=-5;j<5;j++){
        const k=j/5,l=(j+1)/5
        face('roof',tile,side(a,k),side(a,l),side(b,l),side(b,k))
        if(!a)face('roof',edge,side(0,k,-.16),side(0,l,-.16),side(0,l),side(0,k))
      }
    }
    if(!roll){
      box('roof',edge,s*(half-inset),y+h,0,.28,.56,.32)
      box('roof',edge,s*(half-inset-.085),y+h+.4,0,.39,.19,.29)
    }
  }
  if(!roll)box('roof',edge,0,y+h-.06,0,2*(half-inset),.3,.34)
}

// Local zero is the paved forecourt. The verandas are open between
// the round columns and the deeply inset lattice doors.
function hall(kit,w,d,bays,eave,rise,tile=grey,roll=false){
  const {at,box,face,lathe,stairs}=kit
  const detailed=tile===gold||roll
  const tw=w-2.3,td=d-2.14,bay=tw/bays,foot=.52
  const recessed=td/2-Math.min(1.25,td*.18)
  const col=Math.min(.23,bay*.063)
  box('building',stone,0,0,0,tw+1.32,foot,td+1.24)
  box('building',0x786f62,0,foot,0,tw-.22,eave-foot,2*recessed)
  box('building',teal,0,eave-.53,0,tw+.93,.68,td+.9)
  function column(x,z){
    at(x,foot,z,0,()=>{
      lathe('building',red,[[0,col],[eave-foot-.48,col*.91]],8,false)
      lathe('building',pale,[[0,col*1.72],[.23,col*1.43]],8)
      box('building',jade,0,eave-foot-1,0,col*3,.23,col*2.6)
      box('building',teal,0,eave-foot-.77,0,col*4.8,.27,col*3.3)
      if(detailed){
        box('building',0xb28d54,0,eave-foot-1.05,0,col*2.4,.07,col*2.3)
        box('building',blue,0,eave-foot-.77,0,col*2.1,.42,col*4.17)
      }
    })
  }
  for(const s of sides){
    const z=s*td/2
    for(let i=0;i<=bays;i++)column(i*bay-tw/2,z)
    if(d>7)column(tw*s/2,0)
    box('building',blue,0,eave-.82,z,tw+.46,.39,.46)
    box('building',0xc89e54,0,eave-.72,z,tw+.47,.053,.5)
    for(let i=0;i<bays;i++){
      const x=(i+.5)*bay-tw/2
      const plane=(dx,y,width,height,tone,offset)=>
        face('building',tone,...[[-1,0],[1,0],[1,1],[-1,1]].map(([a,b])=>
          [x+dx+a*width/2,y+b*height,s*(recessed+offset)]))
      const first=foot+(i===(bays-1)/2?.04:.66), high=eave-.56
      plane(0,first,bay-.07,high-first,timber,.024)
      plane(0,1.65,bay-.35,high-1.81,0x362d29,.045)
      for(let j=-2;j<=2;j++)plane(j*(bay-.36)/4,1.61,.065,high-1.7,red,.074)
      plane(0,high-.49,bay-.18,.095,red,.086)
      plane(0,1.62,bay-.28,.085,red,.086)
      if(!detailed)continue
      // Latticework is recessed behind the door rails. Each diagonal
      // terminates at the edge of its own light, including the corners.
      const u=(bay-.36)/2, lo=1.7, hi=high-.52
      for(const dir of sides)for(let j=lo-u;j<hi+u;j+=.21){
        const a=Math.max(lo,j-u),b=Math.min(hi,j+u)
        if(b-a<.02)continue
        const bar=(v,r)=>[x+dir*(v-j)+r,v,s*(recessed+.063)]
        face('building',0x804a3a,bar(a,-.017),bar(a,.017),bar(b,.017),bar(b,-.017))
      }
      // Painted tie beams with small alternating medallions.
      for(let j=-3;j<=3;j++){
        const point=(dx,dy)=>[x+bay*j/8+dx,eave-.594+dy,z+s*.275]
        face('building',j%2?jade:0x568684,point(-.17,0),point(0,.1),point(.17,0),point(0,-.1))
      }
      for(let j=0;j<10;j++)plane(bay*(j/10-.45),eave-.32,.11,.1,pale,
        td/2-recessed+.49)
    }
    if(detailed){
      box('building',timber,0,eave-1.12,z+s*.38,bay*.78,.8,.18)
      box('building',gold,0,eave-1.08,z+s*.44,bay*.74,.72,.17)
      box('building',0x1c3747,0,eave-1.03,z+s*.51,bay*.71,.62,.12)
    }
  }
  if(!roll&&tile!==gold)stairs(0,td/2+1.63,0,bay,1.05,foot,3)
  tiledRoof(kit,w,d,eave,rise,tile,roll)
}

const shoreY=1.03, courtY=1.12, summit=8.4

// Paired openwork holes in each of the white stone railing panels.
// The opening, sill and cap all follow the stair slope.
function stairRail({face,box},length,count,rise){
  const width=length/count
  const base=t=>summit-rise*t/length
  for(let i=0;i<count;i++){
    for(const f of [.25,.75]){
      const mid=(i+f)*width
      const sample=(j,outer)=>{
        const t=j*Math.PI/4,u=Math.cos(t),v=Math.sin(t)
        const x=mid+(outer?Math.sign(Math.round(u))*width/4:u*.14)
        return [x,base(x)+.49+(outer?Math.sign(Math.round(v))*.48:v*.16),0]
      }
      for(let j=0;j<8;j++)face('wall',pale,sample(j,true),sample(j+1,true),sample(j+1,false),sample(j,false))
    }
    const x=i*width
    box('wall',pale,x,base(x),0,.19,1.11,.22)
  }
  box('wall',pale,length,base(length),0,.19,1.11,.22)
  for(const z of [-.098,.098])face('wall',pale,[0,base(0)+.86,z],[0,base(0)+.98,z],
    [length,base(length)+.98,z],[length,base(length)+.86,z])
  face('wall',pale,[0,base(0)+.98,-.098],[0,base(0)+.98,.098],
    [length,base(length)+.98,.098],[length,base(length)+.98,-.098])
}

function hanxu(kit){
  const {face,box,at,stairs,random,strip}=kit
  // The waterside stair folds back in two flights flanking the red
  // arched door beneath the hall. See Drachentempel_Neuer_Sommerpalast_Peking.jpg.
  const z=-15.37
  box('wall',0x857c70,0,shoreY,0,26.6,summit-shoreY,15)
  box('wall',0x84796b,0,shoreY,-9.64,18.32,summit-shoreY,6)
  box('ground',stone,0,summit-.16,0,26.95,.16,15.28)
  box('ground',stone,0,summit-.16,-9.59,18.52,.16,6.33)
  box('wall',0x928c7f,0,shoreY,-13.89,4.85,summit-shoreY,2.96)
  box('ground',stone,0,summit-.19,-13.89,4.94,.19,3.03)
  at(-2.43,0,z,0,()=>stairRail(kit,4.86,3,0))
  for(const s of sides){
    // Both end stairs pierce the terrace at the same height.
    at(s*2.42,shoreY,-14.11,-s*Math.PI/2,()=>{
      const h=summit-shoreY
      // Only expose treads and risers. The sloping masonry below
      // closes the sides without any coincident stair box faces.
      for(let j=0;j<38;j++){
        const a=j*10.4/38,b=(j+1)*10.4/38,y=h*(1-j/38)
        face('road',stone,[-1.27,y,a],[1.27,y,a],[1.27,y,b],[-1.27,y,b])
        face('road',stone,[-1.27,y,b],[1.27,y,b],[1.27,y-h/38,b],[-1.27,y-h/38,b])
      }
      for(const u of [-1.27,1.27]){
        face('wall',0x908878,[u,0,0],[u,-.21,10.4],[u,h-.21,0])
        face('wall',stone,[u,h-.21,0],[u,-.21,10.4],[u,0,10.4],[u,h,0])
        at(u,-shoreY,0,Math.PI/2,()=>stairRail(kit,10.4,8,h))
      }
    })
    box('building',pale,s*1.34,shoreY,z-.075,.43,2.86,.23)
    box('building',pale,s*2.42,shoreY,z-.08,.31,4.77,.24)
    at(s*2.6,0,-12.56,s<0?Math.PI:0,()=>stairRail(kit,6.36,4,0))
  }
  box('building',red,0,shoreY,z-.025,2.26,2.88,.09)
  box('building',stone,0,6.5,z-.06,2.23,.84,.15)
  box('building',0xafa99b,0,6.57,z-.14,2.07,.7,.042)
  box('building',timber,0,shoreY,z-.091,.036,3.93,.04)
  box('wall',stone,0,shoreY,z-.18,3.41,.19,.45)
  const arch=(i,r)=>[Math.cos(i*Math.PI/16)*r,shoreY+2.86+Math.sin(i*Math.PI/16)*r,z-.13]
  for(let j=0;j<16;j++){
    face('building',red,arch(j,1.14),arch(j+1,1.14),[0,shoreY+2.86,z-.13])
    face('building',pale,arch(j,1.13),arch(j+1,1.13),arch(j+1,1.56),arch(j,1.56))
  }
  // Continuous rockwork under the exposed sides of the north terrace.
  // Stagger the stone courses and keep the south stair clear.
  for(const s of sides){
    const boulder=(x,y,z,r)=>{
      const spin=random()*Math.PI
      const dx=random()*.65-.325,dz=random()*.65-.325
      const ring=(h,k)=>Array.from({length:6},(_,j)=>{
        const t=spin+j*Math.PI/3, a=k*r*(.8+.45*random())
        return [x+a*Math.cos(t)+h*dx,y+r*(h+.44*random()),z+a*Math.sin(t)+h*dz]
      })
      const foot=ring(-1.13,.9),waist=ring(-.14,1.12),top=ring(.39,.5+random()*.42)
      strip('ground',random()<.5?0x766550:0x6e604f,foot,waist)
      strip('ground',random()<.5?0x918567:0x887662,waist,top)
      face('ground',random()<.5?0xa49579:0x9b8d7b,...top)
    }
    for(let i=0;i<6;i++){
      const rock=(x,z)=>boulder(s*(x+.81*random()),1.06+1.19*i+.48*random(),z+.84*random(),1.18+.66*random())
      for(let j=0;j<11;j++)rock(19.7-i*1.22,-10+1.8*j)
      for(let j=0;j<10;j++)rock(3.9+1.52*j,-11.51)
      for(let j=0;j<8;j++)rock(5.6+1.58*j,17-i*1.94)
    }
  }
  // South approach follows OSM steps 727044822, from the cross path.
  box('wall',0x84796b,-1.92,shoreY,8.85,9,summit-shoreY,3.55)
  stairs(-1.92,22.66,courtY,8.4,12.18,summit-courtY,38)
  for(const x of [-6.15,2.31]){
    face('wall',pale,[x,courtY,22.66],[x,courtY+.39,22.66],[x,summit+.39,10.48],[x,summit,10.48])
  }
  // 627822201 is a single footprint with a narrower lakeside projection.
  at(0,summit,0,0,()=>hall(kit,24.56,11.65,7,5.12,2.78,grey,true))
  at(.28,summit,-8.38,0,()=>hall(kit,16.75,6.7,5,5.12,2.39,grey,true))
}

function paifang(kit){
  const {box,at,lathe,face}=kit
  // Three bays, taller centre, paired diagonal timber braces.
  for(const x of [-4.48,-2.05,2.05,4.48]){
    const h=Math.abs(x)<3?7.25:6.2
    at(x,0,0,0,()=>{
      lathe('building',red,[[0,.235],[h,.235]],8)
      box('building',stone,0,0,0,.76,1.53,.87)
      box('building',pale,0,1.22,0,.91,.21,1.09)
      for(const s of sides){
        box('building',stone,0,0,s*2.64,.52,.34,.58)
        face('building',red,[-.1,h-.66,0],[.1,h-.66,0],[.1,.34,s*2.64],[-.1,.34,s*2.64])
      }
    })
  }
  for(const x of [-3.3,0,3.3])at(x,0,0,0,()=>{
    const w=x?2.45:4.16,y=x?5.57:6.47
    box('building',teal,0,y-1.93,0,w,1.69,.38)
    for(const k of [.34,1.03,1.91])box('building',gold,0,y-k,0,w,.071,.41)
    box('building',blue,0,y-1.79,0,w*.63,.65,.47)
    tiledRoof(kit,w+.57,1.72,y-.24,.64,jade)
  })
}

function precinct(kit){
  const {box,at,stairs,wall,finish}=kit
  // Gold-glazed shrine (43977786), grey rear range (43977775),
  // 727044824 east wing and 43977785 gatehouse.
  for(const [x,z,w,d,bays,eave,rise,angle,tile] of [
    [13.51,34,17.93,9.77,5,4.36,2.49],
    [16.59,44.97,11.71,9.77,3,4.55,2.56,0,gold],
    [38.74,45.36,22.13,10.09,7,4.04,2.21,Math.PI/2],
    [35.69,61.52,14.41,6.22,5,3.41,2.03],
  ])at(x,courtY,z,angle??0,()=>hall(kit,w,d,bays,eave,rise,tile))
  stairs(16.59,51.44,courtY,4,1.58,.52,4)
  wall(6,36,6,63,courtY,2.67)
  wall(6,63,27.98,63,courtY,2.67)
  wall(27.98,63,27.98,37,courtY,2.67)
  // The central glazed door and the two smaller side doors in the
  // front wall are visible in Temple_of_Timely_Rains_and_Extensive_Moisture_(20201222153617).jpg.
  at(16.59,courtY,63,0,()=>{
    box('building',stone,0,0,0,4.26,3.9,1.42)
    box('building',0xab712e,0,1.74,0,4.31,2.37,1.62)
    box('building',timber,0,.49,0,2.19,2.95,1.78)
    box('building',gold,0,3.72,0,2.36,.38,1.7)
    tiledRoof(kit,5.71,3.32,4.08,1.34,gold)
    stairs(0,2.43,0,2.8,1.61,.49,4)
    for(const s of sides)box('building',timber,s*5.78,.05,0,1.66,2.48,.97)
  })
  at(35.24,courtY,76.43,Math.PI/2,()=>paifang(kit))
  finish('颐和园 · 南湖岛 · 龙王庙 · 广润灵雨祠')

  // Jianyuantang (43977787), north and waterfront ranges (43977776,
  // 43977784), 727044823 and the small western annex, gardens6 index 23.
  for(const [x,z,w,d,bays,eave,rise] of [
    [-18.78,59.8,18.12,10.19,5,4.54,2.55],
    [-19.15,33.46,17.87,10.53,5,4.21,2.5],
    [-24.62,86.78,18.38,9.25,5,4.15,2.36],
    [-40.78,35.03,11.36,7.64,3,3.43,1.85],
    [-47.32,27.96,11.74,3.32,5,2.92,1.05],
  ])at(x,courtY,z,0,()=>hall(kit,w,d,bays,eave,rise))
  for(const x of [-34,-4]){
    wall(x,34,x,44.72,courtY,2.43)
    wall(x,48.68,x,x===-34?84:58,courtY,2.43)
  }
  wall(-34,84,-29,84,courtY,2.43)
  wall(-16,84,6,84,courtY,2.43)
  at(0,courtY,60.1,0,()=>paifang(kit))
  finish('颐和园 · 南湖岛 · 鉴远堂及配房')
}

// Use the viewer's existing PBR stone, granite and grass. Project along
// each flat face's dominant normal so that the vertical courses remain
// level on the quay. Break up the coursing only on the rough rock faces.
function surface(mesh,cx,cz){
  const {kind}=mesh.userData
  if(!['ground','road','green','bridge','wall'].includes(kind))return
  if(kind==='wall'&&!/涵虚堂|湖岸/.test(mesh.name))return
  const rocks=kind==='ground'&&mesh.name.includes('涵虚堂')
  const name=kind==='green'?'grass':rocks||kind==='wall'?'stone':'granite'
  const source=material(name)
  if(!source)return
  const {position:pos,normal}=mesh.geometry.attributes
  const uv=new Float32Array(pos.count*2)
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i)-cx,y=pos.getY(i),z=pos.getZ(i)-cz
    const nx=Math.abs(normal.getX(i)),ny=Math.abs(normal.getY(i)),nz=Math.abs(normal.getZ(i))
    let u=nx>nz&&nx>ny?z:x, v=ny>nx&&ny>nz?z:y
    if(rocks){
      u+=.34*Math.sin(z*3.19+x*2.17)
      v+=.38*Math.cos(x*2.27+y*1.63)
    }
    uv[2*i]=u*(rocks?.78:1)
    uv[2*i+1]=v*(kind==='wall'?1.61:1)
  }
  mesh.geometry.setAttribute('uv',new THREE.BufferAttribute(uv,2))
  mesh.material=source.clone()
  mesh.material.color.setRGB(...(name==='granite'?[5.1,6.07,7.57]
    :name==='stone'?[7.45,9.25,11.34]:[3.48,3.58,3.72]))
}

export function buildNanhu(kit,group){
  const {xy,at,face,box,link,rail,tree,finish}=kit
  const [cx,cz]=xy(270084,990485)
  const first=group.children.length
  const local=([a,b])=>{
    const [x,z]=xy(a,b)
    return [x-cx,z-cz]
  }
  const ring=nanhuShore.map(local)
  at(cx,0,cz,0,()=>{
    const patch=(points,y,kind,color)=>{
      const contour=points.map(p=>new THREE.Vector2(...p))
      for(const tri of THREE.ShapeUtils.triangulateShape(contour,[]))
        face(kind,color,...tri.map(i=>[points[i][0],y,points[i][1]]))
    }
    const foot=i=>[ring[i][0],shoreY,ring[i][1]]
    patch(ring,shoreY,'ground',paving)
    ring.forEach(([x,z],i)=>{
      const next=(i+1)%ring.length,[u,v]=ring[next]
      face('wall',0x938a78,foot(i),foot(next),[u,-.33,v],[x,-.33,z])
      link([x,z],[u,v],len=>box('ground',stone,0,shoreY-.21,0,len+.04,.27,.55))
      if(i>=3&&i<=10||i>=14&&i<=21)rail(x,z,u,v,shoreY)
    })
    rail(...ring[11],5,-19.57,shoreY)
    rail(-5,-19.57,...ring[14],shoreY)

    // Piers, cross-island path and the two orthogonal courtyard systems.
    box('ground',stone,0,-.15,-20.55,6.2,1.15,4.9)
    box('ground',stone,-65.87,-.16,58.14,12.64,1.12,3.1)
    box('ground',stone,6.14,-.16,92.45,31.39,1.12,2.96)
    box('ground',stone,13.18,-.16,87.96,5.46,1.12,6.42)
    const plot=(x,z,w,d,kind,tone)=>box(kind,tone,x,shoreY,z,w,courtY-shoreY+(kind==='green'?.02:0),d)
    plot(-18.61,55.46,31.18,57.53,'ground',0xb4ac9d)
    plot(-24.61,86.69,19.82,9.85,'ground',paving)
    plot(24.7,46.15,40.63,36.15,'ground',0xafaa9b)
    plot(-43.14,33.26,22.79,15.84,'ground',paving)
    // Inset planting follows the curving embankment. Leave a continuous
    // walk on the quay and the central landing behind the temple.
    for(const points of [
      [[-58,-7],[-49,-12],[-33,-15],[-20,-13],[-20,7],[-11,19],[-12,20],
        [-43,20],[-56,23],[-54,40],[-64,42],[-65,25],[-60,15],[-62,-2]],
      [[16,-12],[28,-10],[40,-2],[46,5],[50,13],[54,28],[53,45],
        [49,57],[46,55],[46,28],[39,23],[9,22],[15,11]],
      [[-51,50],[-37,50],[-37,78],[-46,77],[-46,71],[-54,62]],
      [[-32,36],[-29,36],[-27,40],[-12,40],[-10,45],[-32,45]],
      [[-8,33],[2,29],[4,40],[3,44],[-8,44]],
    ])patch(points,courtY+.024,'green',0x68734a)
    for(const [x,z,w,d] of [
      [-23.4,51.26,10.1,4.6],[-11.96,72.11,10.68,11.36],[5.4,74.36,9.71,10.68],
      [23.5,70.8,8.87,9.51],[42.7,68.71,8.55,5.79],[-28.1,72.12,7.5,11.21],
      [10.3,56.7,5.2,7.3],[22.68,56.7,5.2,7.3],
    ])plot(x,z,w,d,'green',0x68734a)
    const path=points=>{
      for(let i=1;i<points.length;i++)
        link(points[i-1],points[i],len=>box('road',stone,0,courtY-.044,0,len+.58,.081,3.44))
    }
    path([[-43.8,22.63],[-1.92,22.76]])
    path([[-60.18,46.63],[0,46.83],[0,64.7],[12.1,69.75],[19.56,75.72],[49.81,78.54],[55.99,84.21]])
    path([[13.18,85.53],[16.59,79.43],[16.59,65.54]])
    path([[-34,25.36],[-34,44.72]])
    path([[-56.1,58.28],[-56.1,46.63]])
    finish('颐和园 · 南湖岛 · 湖岸及码头')

    hanxu(kit)
    finish('颐和园 · 南湖岛 · 涵虚堂')
    precinct(kit)

    // Thin the closely spaced survey detections into crown centres.
    // Keep the stair and the waterside elevation of Hanxu Hall clear.
    for(const [x,z,h] of [
      [-34,-11.5,12],[-29,-9,10],[-40,-4,11],[-49,2,13],[-38,3,13],
      [-26,4,10],[-54,11,13],[-40,12,12],[-29,16,11],[-53,19,11],
      [-44,21,10],[-32,21,11],[-21,21,10],[-14,17,9],
      [-39,-9,14],[-45,-8,12],[-24,-8,11],[-53,-6,13],[-49,10,11],
      [-59,2,11],[-57,18,14],[-34,16,13],[-31,9,13],[-41,6,12],
      [24,-5,12],[29,2,13],[42,4,13],[34,10,12],[46,12,11],
      [24,13,11],[14,17,9],[29,18,11],[40,19,12],[50,21,10],
      [20,18,14],[31,-6,12],[37,-2,14],[23,3,12],[29,10,13],[46,24,14],
      [-60,28,12],[-58,36,12],[-54,43,12],[-41,42,9],[-32,39,8],
      [-31,44,10],[-31,53,8],[-10,42,12],[-4.5,38,14],[.2,34,10],
      [2,43,13],[3,54,13],[51.1,29,12],[50.5,37,10],[49.65,46,13],
      [49.46,54,11],[49.3,60,12],[-53,56,12],[-44,51,11],[-46,61,9],
      [-36.9,65,10],[-31,70,9],[-27,76,10],[-12.6,73,11],[-7,69,10],
      [-42,69,11],[-28,69,9],[-23,43,7],[10.1,54.6,7],[23.4,54.9,7],
      [4.8,70.7,11],[6,81.28,8],[23,68,12],[26,80,11],[40,69,11],[41,82.6,9],
    ])tree(x,courtY,z,h)
  })
  for(const mesh of group.children.slice(first))surface(mesh,cx,cz)
  const bridge=group.children.find(m=>m.name==='颐和园 · 十七孔桥 · 廓如亭 · bridge')
  if(bridge)surface(bridge,cx,cz)
}
