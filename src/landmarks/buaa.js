import * as T from 'three'
import {lettering} from './buaaSigns.js'

// 学院路校区 01 主楼、02 主北、03 主中、04 主南
// https://www.buaa.edu.cn/images/xylxq20261013.jpg
// Full east elevation, 1080 x 608. Used for the bay pitch and vertical scale.
// https://www.buaa.edu.cn/__local/6/B3/FA/073CF4CD9EB639AF1ED4DA62FFC_23F9C36D_22294.jpg
// https://graduate.buaa.edu.cn/xym/images/banner01.jpg
// https://commons.wikimedia.org/wiki/File:BUAA_Old_Main_Building.jpg
// https://is.buaa.edu.cn/__local/7/51/75/083F93BCC4021DF638460549940_36FC79C5_2E664.jpg
// https://is.buaa.edu.cn/__local/6/5D/FC/485A5A3D743F8D1F05F4751221B_B3BF0FC3_29B70.jpg
// BJ-3 2025-06 / 2025-12: roof steps, trees, forecourt and east approach.
// OSM ways 265004775, 265004778, 265004776, 265004779, respectively.
// © OpenStreetMap contributors, ODbL. Preserve the four gardens6/-4_-8
// rings in decimetres, including the re-entrant corners of both courts.
const outlines=[
  [-39066,-76599,-39075,-76835,-39306,-76826,-39303,-76768,-39289,-76411,-39286,-76349,-39284,-76300,-39269,-75945,-39267,-75881,-39041,-75890,-39050,-76126,-39029,-76127,-39033,-76236,-38973,-76239,-38978,-76366,-38983,-76495,-39044,-76493,-39049,-76600],
  [-39843,-76940,-39962,-76936,-39956,-76778,-39951,-76655,-39794,-76661,-39797,-76750,-39303,-76768,-39306,-76826,-39075,-76835,-38995,-76838,-39005,-77090,-39190,-77083,-39186,-76992,-39236,-76990,-39250,-76990,-39311,-76987,-39844,-76968],
  [-39700,-76557,-39924,-76548,-39914,-76303,-39907,-76121,-39684,-76129,-39687,-76207,-39313,-76222,-39316,-76299,-39284,-76300,-39286,-76349,-39289,-76411,-39322,-76410,-39325,-76488,-39697,-76473],
  [-39774,-76014,-39927,-76008,-39921,-75856,-39916,-75731,-39801,-75736,-39800,-75704,-39266,-75725,-39209,-75727,-39201,-75727,-39143,-75730,-39139,-75629,-38949,-75637,-38959,-75893,-39041,-75890,-39267,-75881,-39269,-75945,-39770,-75925]
]
const geo=(x,z)=>[116.3908+x/85500,39.914-z/111034]
export const buaaBounds=outlines.map(r=>Array.from({length:r.length/2},(_,i)=>geo(r[i*2]/10,r[i*2+1]/10)))

// Local x points along the facade towards 主北. Local z points out towards
// the east gate. Use a shared local frame for the meshes and the tree survey.
const anchor=geo(-3897.55,-7636.6), angle=Math.PI/2+.038
const stone=0xd8caba, base=0xbfae9f, ivory=0xefe6d6, limestone=0xded6c3
const trim=0xc0ac91, edge=0xf4ebd8, dark=0x53493e, slate=0x847d70
const roof=0xa3aca4, iron=0x473d33, bronze=0x665548, shadow=0x665f54
const glass=[0x33475c,0x3d566c,0x476379,0x2d4356,0x4e6372,0x354c64]
const sides=[-1,1]

// Four shared batches plus a specular pass for recessed glazing. Keep all
// coordinates local to avoid rounding off the window bars in world space.
function workshop(group,xy,trees){
  const [ox,oz]=xy(...anchor), batches=new Map(), colors=new Map(), planting=[]
  let kind='building',originX=0,originZ=0,ux=1,uz=0
  function at(x,z,dx,dz,draw){
    const old=[originX,originZ,ux,uz]
    originX=x; originZ=z; ux=dx; uz=dz
    draw()
    ;[originX,originZ,ux,uz]=old
  }
  function layer(key,draw){
    const prev=kind
    kind=key
    draw()
    kind=prev
  }
  function face(color,...pts){
    if(!batches.has(kind))batches.set(kind,{xyz:[],rgb:[],index:[]})
    if(!colors.has(color))colors.set(color,new T.Color(color))
    const {xyz,rgb,index}=batches.get(kind),start=xyz.length/3
    const {r,g,b}=colors.get(color)
    for(const [x,y,z] of pts){
      xyz.push(originX+ux*x-uz*z,y,originZ+uz*x+ux*z)
      rgb.push(r,g,b)
    }
    index.push(start,start+1,start+2)
    if(pts.length===4)index.push(start,start+2,start+3)
  }
  function panel(c,x,y,z,w,h){
    face(c,[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z])
  }
  function flat(c,x,y,z,w,d){
    face(c,[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2])
  }
  function box(c,x,y,z,w,h,d){
    const a=x-w/2,b=x+w/2,f=z+d/2,k=z-d/2,t=y+h
    panel(c,x,y,f,w,h)
    face(c,[b,y,k],[a,y,k],[a,t,k],[b,t,k])
    face(c,[a,y,k],[a,y,f],[a,t,f],[a,t,k])
    face(c,[b,y,f],[b,y,k],[b,t,k],[b,t,f])
    flat(c,x,t,z,w,d)
    if(y>.18)face(c,[a,y,k],[b,y,k],[b,y,f],[a,y,f])
  }
  function lathe(c,x,z,profile,n=10){
    for(let j=0;j<n;j++){
      const p=([y,r],i)=>[x+r*Math.cos(2*Math.PI*i/n),y,z+r*Math.sin(2*Math.PI*i/n)]
      for(let i=1;i<profile.length;i++){
        const a=profile[i-1],b=profile[i]
        face(c,p(a,j),p(b,j),p(b,j+1),p(a,j+1))
      }
    }
  }
  function tree(x,z,h,r,species){
    planting.push([ox+x*Math.cos(angle)+z*Math.sin(angle),.1,
      oz-x*Math.sin(angle)+z*Math.cos(angle),h,r,species])
  }
  function finish(){
    for(const [name,{xyz,rgb,index}] of batches){
      const glossy=name==='glass',g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
      g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
      g.setIndex(index)
      g.computeVertexNormals()
      const m=new T.Mesh(g,new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,
        roughness:glossy?.29:.88,metalness:glossy?.25:0}))
      m.position.set(ox,0,oz)
      m.rotation.y=angle
      m.userData.kind=glossy?'building':name
      m.name='北航学院路主楼 · '+name
      group.add(m)
    }
    trees?.(planting)
  }
  return {at,layer,face,flat,panel,box,lathe,tree,finish}
}

function sash(k,x,y,w,h,depth,seed,detailed){
  const {panel,box,layer,face}=k
  const z=depth, a=x-w/2,b=x+w/2
  panel(iron,x,y,z,w,h)
  layer('glass',()=>{
    panel(glass[seed%glass.length],x,y+.09,z+.018,w-.18,h-.18)
    panel(0x58748b,x,y+h*.70,z+.029,w-.18,h*.3-.09)
    if(detailed && seed%4===0)panel(0x9f9e94,x-.18*w,y+.13,z+.034,.52*w,h*.48)
  })
  for(const s of sides){
    const u=x+s*w*.18
    panel(bronze,u,y+.07,z+.052,.066,h*.66)
    const v=x+s*w/2
    face(shadow,[v,y,z],[v,y+h,z],[v,y+h,z+.24],[v,y,z+.24])
  }
  panel(iron,x,y+h*.68,z+.061,w,.086)
  face(shadow,[a,y+h,z],[b,y+h,z],[b,y+h,z+.24],[a,y+h,z+.24])
  if(detailed){
    panel(bronze,x,y+h*.20,z+.049,w,.078)
    for(const u of [a+.047,b-.047])box(iron,u,y,z+.05,.085,h,.09)
    box(trim,x,y-.114,z+.17,w+.23,.114,.46)
    box(edge,x,y-.06,z+.22,w+.18,.065,.41)
  }else k.flat(trim,x,y,z+.14,w,.29)
}

// Photo scale on the central block: 650 px across 47.3 m, 57 px/bay,
// 58 px/storey. The 15.3 m raster sample averages over lower roofs.
function front(k,w,levels,bays,centre){
  const {box,panel}=k, pitch=centre?4.12:(w-3.2)/(bays-1)
  const top=centre?30.35:25.48, last=7.65+(levels-2)*4.18
  box(base,0,0,-.06,w,1.28,.36)
  box(stone,0,1.28,-.06,w,5.64,.36)
  box(trim,0,6.92,0,w+.08,.17,.46)
  box(ivory,0,7.09,.01,w+.12,.33,.48)
  box(limestone,0,last-.21,-.04,w,top-last+.21,.34)
  box(edge,0,last-.4,.09,w+.29,.18,.44)
  box(trim,0,last-1.7,.07,w+.20,.15,.46)
  for(let j=0;j<10;j++){
    const y=1.32+j*.555
    panel(0xa69585,0,y,.127,w,.021)
    for(let x=-w/2+(j%2?.94:1.88);x<w/2;x+=1.88)panel(0xac9e8c,x,y,.13,.019,.55)
  }
  for(let i=0;i<bays;i++){
    const x=(i-(bays-1)/2)*pitch
    if(!centre || Math.abs(x)>6.5)sash(k,x,3.24,2.24,2.48,.147,i+3,true)
    for(let j=0;j<levels-1;j++){
      const y=7.65+j*4.18, upper=j===levels-2
      sash(k,x,y,2.36,2.59,upper?.158:-.275,i*11+j*7,true)
      if(upper)continue
      box(centre?ivory:0xa39e94,x,y+2.59,-.14,2.4,1.59,.34)
      if(centre && j<levels-3){
        panel(0xc6baa5,x,y+2.88,.041,1.98,.93)
        panel(0xe7deca,x,y+2.93,.053,1.88,.82)
      }
    }
  }
  for(let j=0;j<=bays;j++){
    const outer=j===0||j===bays
    const width=outer?(w-(bays-1)*pitch-2.36)/2:pitch-2.36
    const x=outer?Math.sign(j-.5)*(w-width)/2:(j-bays/2)*pitch
    box(limestone,x,7.4,-.038,width,last-9.08,.65)
    for(let i=0;i<7;i++)panel(0xb6a996,x,7.6+i*2.09,.295,width,.03)
    for(const s of sides)panel(edge,x+s*(width/2-.055),7.4,.302,.059,last-9.08)
    box(edge,x,top-2.73,.15,.53,.38,.46)
    if(!outer){
      panel(trim,x,last+.11,.15,width*.75,2.48)
      panel(0xe7deca,x,last+.16,.158,width*.69,2.36)
    }
  }
  for(const s of sides){
    const x=s*(centre?10.3:2*pitch)
    box(0xbcae9a,x,1,.395,.145,top-2.27,.15)
    for(let i=2;i<top-2;i+=3.6)box(0x8d8271,x,i,.396,.21,.08,.19)
  }
}

// x and z are the centre of a wing. The exposed elevations are specified
// separately so no windows pass through the adjoining wings.
function volume(k,x,z,w,d,h,tint,ornate=false){
  const {box,layer}=k
  box(tint,x,0,z,w,h-.58,d)
  box(base,x,.05,z,w+.12,1.14,d+.12)
  layer('roof',()=>{
    box(trim,x,h-.8,z,w+.45,.26,d+.45)
    box(dark,x,h-.54,z,w+1.15,.23,d+1.15)
    box(edge,x,h-.31,z,w+1.63,.31,d+1.63)
    box(roof,x,h,z,w+.65,.055,d+.65)
    for(const s of sides){
      box(limestone,x,h,z+s*(d/2+.45),w+1.15,.36,.24)
      box(limestone,x+s*(w/2+.45),h,z,.24,.36,d+.65)
    }
    if(!ornate)return
    box(0x9f8c70,x,h-1.27,z,w+.66,.32,d+.66)
    box(0x6b5a46,x,h-1.02,z,w+1.61,.25,d+1.61)
    box(0xeedec2,x,h-.44,z,w+2.66,.27,d+2.66)
    box(0x857665,x,h-.17,z,w+2.88,.18,d+2.88)
    for(let i=0;i<w/.40;i++)box(0xd9c9a9,x-w/2+.2+i*.40,h-.78,z+d/2+.7,.20,.35,.88)
  })
}

function elevation(k,x,z,dx,dz,w,floors,bays,first=2.05,step=3.74){
  k.at(x,z,dx,dz,()=>{
    const pitch=(w-1.1)/bays
    for(let j=0;j<floors;j++)for(let i=0;i<bays;i++){
      const u=(i-(bays-1)/2)*pitch
      sash(k,u,first+j*step,Math.min(2.26,.62*pitch),2.22,.03,i+3*j,false)
    }
    k.box(trim,0,first+2.54,.046,w,.13,.29)
    k.box(ivory,0,first+2.67,.08,w,.16,.34)
  })
}

function wings(k){
  const {at,box,layer}=k
  volume(k,0,-18.89,47.34,24.44,30.35,limestone,true)
  at(0,-6.35,1,0,()=>front(k,47.34,6,11,true))
  for(const s of sides){
    const x=s*35.50
    volume(k,x,-19.82,23.66,22.56,25.48,0xd3c8b4,true)
    at(x,-8.22,1,0,()=>front(k,23.66,5,6,false))
    elevation(k,s*23.67,-18.89,0,-s,24.2,1,6,26.1)
    elevation(k,s*23.4,-31.13,-1,0,35.38,5,9,2.36,4.14)
    elevation(k,s*13.93,-31.14,-1,0,18.6,1,5,25.46)
    const north=s>0, end=north?72.46:73.0, side=north?63.4:62.97
    const inner=north?41.42:40.95, reach=north?18.73:19.14
    const h=north?18.26:18.15, mid=s*(end+47.3)/2
    volume(k,mid,-(reach+.15)/2,end-47.3,reach-.15,h,0xd6c9b7)
    elevation(k,mid,-.15,1,0,end-47.3,4,6)
    elevation(k,s*end,-(reach+.15)/2,0,-s,reach-.15,4,4)
    elevation(k,s*47.3,-4.2,0,s,7.85,4,2)
    elevation(k,s*(side+end)/2,-reach,-1,0,end-side,4,2)
    const back=north?80.64:81.09, outer=north?60.7:59.88, wing=north?32.59:32.14
    // 主北 and 主南 each wrap around a planted court. Main cross bar,
    // stepped end beside the avenue, return against the rear service lane.
    volume(k,s*(inner+side)/2,-(31.11+84.65)/2,side-inner,53.54,h+.24,0xd4c8b5)
    volume(k,s*(47.31+side)/2,-(reach+31.11)/2,side-47.31,31.11-reach,h-.15,0xd4c8b5)
    volume(k,s*(outer+wing)/2,-(back+96.4)/2,outer-wing,96.4-back,h-.76,0xded1bb)
    elevation(k,s*side,-58,0,-s,52.7,4,14)
    elevation(k,s*inner,-(31.11+back)/2,0,s,back-31.11,4,13)
    elevation(k,s*(outer+wing)/2,-96.4,-1,0,outer-wing,4,7)
    elevation(k,s*wing,-(back+96.4)/2,0,s,96.4-back,4,4)
    elevation(k,s*outer,-90.52,0,-s,11.75,4,3)
    layer('roof',()=>{
      box(0x8d918c,s*56.4,h+.3,-69,1.05,.68,16)
      for(const v of [-78,-73,-61,-42])box(0x717269,s*58.3,h+.31,v,1.24,.78,1.75)
      box(0xbcc1b8,s*8,30.41,-25.96,12.4,.41,.63)
      box(0x777d78,s*8.2,30.41,-25.3,1.8,1.04,1.6)
    })
  }
  // 主中 has a dark T-shaped roof and a short, narrow link to the main block.
  volume(k,.15,-32.74,11.06,3.32,13.6,base)
  volume(k,.16,-53.01,26.6,37.44,14.8,0xc5b5a0)
  volume(k,.42,-82.88,42.77,22.36,15.68,0xcbbca7)
  for(const s of sides){
    elevation(k,.16+s*13.30,-53.01,0,-s,37.2,3,9)
    elevation(k,.42+s*21.385,-82.88,0,-s,22.2,3,5)
  }
  elevation(k,.42,-94.06,-1,0,42.45,3,11)
  layer('roof',()=>{
    box(0x696967,.16,14.86,-53.01,26.74,.06,37.25)
    box(0x706e68,.42,15.74,-82.88,42.89,.06,22.44)
    for(const s of sides)for(let i=0;i<4;i++){
      box(0xabab9d,s*(5.8+i*1.72),15.81,-89.1,1.23,1.15,3.6)
      box(0x444745,s*(5.8+i*1.72),16.96,-89.1,.92,.04,2.58)
    }
    box(0xb9b8ab,-10.1,14.94,-56.26,5.8,1.92,16.3)
    box(0x838583,-10.1,16.86,-56.26,5.23,.08,15.66)
  })
}

function entrance(k){
  const {box,layer,panel,lathe,at}=k
  box(base,0,.12,-1.43,33.2,1.64,9.4)
  box(0xd5c8b6,0,1.76,-1.46,33.45,.19,9.56)
  for(let i=-1;i<=1;i++){
    const x=4.12*i
    box(bronze,x,1.95,-6.01,2.66,5.25,.25)
    for(const s of sides){
      box(iron,x+s*.62,2,-5.78,1.19,2.87,.16)
      panel(0x263038,x+s*.62,2.64,-5.68,1,2.04)
      box(trim,x+s*.16,3.03,-5.60,.052,.66,.09)
    }
    panel(0x282b2c,x,5.12,-5.85,2.32,1.74)
  }
  for(let i=-2.5;i<=2.5;i++){
    box(stone,i*4.12,1.95,-.25,1.02,7.63,1.17)
    box(trim,i*4.12,1.96,-.25,1.09,.13,1.24)
    for(let j=1;j<10;j++)panel(0xb3a290,i*4.12,1.95+j*.55,.344,1.02,.024)
  }
  box(stone,0,7.6,-2.91,21.65,2.23,6.47)
  for(let j=1;j<4;j++)panel(0xac9985,0,7.6+j*.52,.341,21.6,.029)
  layer('roof',()=>{
    for(const [y,w,h,d,c] of [[9.45,22.36,.94,7.74,stone],[10.39,22.79,.26,8,trim],
      [10.65,23.6,.32,8.32,dark],[10.97,24,.13,8.81,edge],[11.1,24.51,.15,9.1,slate]]){
      box(c,0,y,-2.92,w,h,d)
    }
    for(let i=-31;i<=31;i++)box(trim,i*.37,10.71,1.19,.19,.25,.43)
  })
  function stair(width){
    for(let i=0;i<11;i++){
      box(0xc9bead,0,.124,i*.335+.1675,width,1.826-i*.166,.335)
      box(0xe1d8c9,0,1.906-i*.166,(i+1)*.335,width,.044,.048)
    }
    for(const s of sides){
      const x=s*(width/2+.175)
      for(let j=0;j<3;j++){
        const z=j*1.84,y=1.95-j*.91
        box(0xc1b29e,x,.08,z,.41,y+.89,.41)
        lathe(0xe2d4be,x,z,[[y+.85,.2],[y+1.02,.215],[y+1.16,.14],[y+1.2,.01]])
      }
      for(const h of [0,.75])for(const t of [-.14,.14]){
        const p=x+t
        k.face(stone,[p,1.95+h,0],[p,.13+h,3.68],[p,.34+h,3.68],[p,2.16+h,0])
        if(t>0)k.face(ivory,[p,2.16+h,0],[p,.34+h,3.68],[p-.28,.34+h,3.68],[p-.28,2.16+h,0])
      }
      for(let i=1;i<10;i++)box(stone,x,1.96-i*.182,i*.368,.15,.85,.14)
    }
  }
  at(0,3.32,1,0,()=>stair(22.96))
  for(const s of sides){
    at(16.72*s,-2,0,-s,()=>stair(4.7))
    for(let i=0;i<4;i++){
      const x=(11.67+i*1.61)*s
      box(stone,x,1.95,3.26,.32,1,.33)
      lathe(ivory,x,3.26,[[2.95,.17],[3.07,.203],[3.2,.09],[3.21,.01]])
    }
    for(const y of [2,2.64])box(stone,s*14.1,y,3.26,4.86,.19,.23)
    for(let i=0;i<10;i++)box(base,s*(11.9+i*.46),2.18,3.26,.13,.5,.14)
  }
  lettering(k)
}

// The two rows of plane trees and the central median come from the city
// survey. Only the framing evergreens and small trees are added here.
function court(k){
  const {box,flat,lathe,tree,layer}=k
  layer('ground',()=>{
    box(0x9d968a,0,.01,17.64,41.4,.118,42.72)
    for(let i=-3;i<=3;i++)for(let j=0;j<8;j++){
      flat([0xbfb5a8,0xc5bbac,0xbdb5a8][(i+3+j)%3],i*5.86,.136,5.34*j-1.05,5.78,5.27)
    }
    for(const s of sides){
      flat(0x918779,s*.21,.154,22.65,.21,31.74)
      flat(0xb3aa9c,s*9.16,.123,87.48,3.35,97)
    }
  })
  for(const s of sides){
    layer('green',()=>{
      box(0x687345,s*33,.025,14.6,24.55,.087,45.6)
      box(0x53613c,s*18.65,.1,6,3.5,.72,1.46)
    })
    tree(s*24,1,19.5,4.3,'fir')
    tree(s*30,6.9,15,3.45,'pine')
    tree(s*17.67,1.59,7.45,2.22,'small')
    const x=s*22,z=7.45
    lathe(iron,x,z,[[.05,.23],[.64,.2],[.83,.11],[6.63,.075],[6.87,.184]])
    for(let i=0;i<5;i++){
      const a=i*Math.PI/2,u=i===4?0:.68*Math.cos(a),v=i===4?0:.68*Math.sin(a),y=i===4?7.35:6.82
      box(iron,x+u*.5,6.56,z+v*.5,Math.abs(u)+.075,.075,Math.abs(v)+.075)
      box(iron,x+u,6.6,z+v,.09,y-6.51,.09)
      lathe(0xf9f0d5,x+u,z+v,[[y,.075],[y+.15,.21],[y+.32,.195],[y+.42,.018]])
    }
  }
}

export function buildBUAA({group,xy,trees}){
  const k=workshop(group,xy,trees)
  wings(k)
  entrance(k)
  court(k)
  k.finish()
}
