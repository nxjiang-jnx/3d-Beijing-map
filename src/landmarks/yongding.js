import * as T from 'three'
import {gardenKit} from './parks.js'
import {tower} from './yongdingTower.js'

// © OpenStreetMap contributors, ODbL. https://www.openstreetmap.org/way/228041535
// Ways 33407094 and 1395125096
// establish the walk axis, also visible in BJ-3 June and December 2025.
export const yongdingBounds=[[
  [116.392744,39.8710001],[116.3927392,39.8710901],[116.392943,39.8710965],
  [116.3929407,39.8711397],[116.3930887,39.8711449],[116.3932873,39.8711504],
  [116.3932898,39.8711048],[116.3934812,39.8711108],[116.3934862,39.8710184],
  [116.3932894,39.8710122],[116.3932909,39.870984],[116.3929499,39.8709733],
  [116.3929481,39.8710066]
],
// Only the resurfaced paths, not the full plaza. The existing road layer
// otherwise raises the inlaid strip by 6.4 m (1395125096, 1483343799)
// and puts the covered transverse passage 1149712022 above the square.
[[164.9,4779.3],[230.5,4775.65],[230.5,4778.6],[198.75,4780.55],
 [204.72,4904],[202.02,4904],[196.02,4780.63],[164.9,4782.25]]
  .map(([x,z])=>[116.3908+x/85500,39.914-z/111034])]
const angle=-.0409, sides=[-1,1], stone=0xc6c2b7, brick=0x989590, white=0xe5e1d7
const {sin,cos,PI}=Math

// Running bond in wall metres. A separate batch keeps the stone foot,
// cut arch rings and painted beams free of the pattern.
function courses(mesh,cx,cz,paving=false){
  const g=mesh.geometry,{position:p,normal:n}=g.attributes
  const uv=[]
  for(let i=0;i<p.count;i++){
    const x=p.getX(i)-cx,z=p.getZ(i)-cz
    const u=x*cos(angle)+z*sin(angle),v=z*cos(angle)-x*sin(angle)
    if(paving)uv.push(u/10.4,v/10.4)
    else if(Math.abs(n.getY(i))>.7)uv.push(u/6.4,v/3.2)
    else uv.push((Math.abs(n.getX(i))>.7?v:u)/6.4,p.getY(i)/3.2)
  }
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const data=new Uint8Array(1024*512*4)
  let seed=1553
  const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const tones=Array.from({length:512},()=>paving?210+noise()*32:140+noise()*103)
  for(let y=0;y<512;y++)for(let x=0;x<1024;x++){
    const row=y>>4, u=(x+32*(row%2))%1024, i=(y*1024+x)*4
    const seam=y%16===0||u%64<2
    const l=seam?(paving?157:253):tones[row*16+(u>>6)]+noise()*13-7
    data[i]=data[i+1]=data[i+2]=l
    data[i+3]=255
  }
  const tex=new T.DataTexture(data,1024,512)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.generateMipmaps=true
  tex.magFilter=T.LinearFilter
  tex.minFilter=T.LinearMipmapLinearFilter
  tex.anisotropy=4
  tex.needsUpdate=true
  Object.assign(mesh.material,{map:tex,bumpMap:tex,bumpScale:-.018})
}

// https://commons.wikimedia.org/wiki/File:永定门_2024-10-11.jpg
// https://commons.wikimedia.org/wiki/File:永定门_-_Yongding_Gate_-_2012.05_-_panoramio.jpg
// Model the battered faces up to the spring line, then each radial course.
// The north service vaults are blind, the large central one spans the platform.
function masonry({face,box,at,lathe}){
  const back=y=>-9.2+.105*y, front=y=>9.2-.105*y, edge=y=>17.75-.197*y
  const wing=y=>3.6-.11*y, end=y=>31.85-.125*y
  function panel(a,b,top,h2=top){
    // Wind each battered panel outwards, including the mirrored wings.
    // Otherwise the sun's normal offset shadows half of the same wall.
    const [x,,z]=a(0),[u,,v]=b(0)
    if((u-x)*z-(v-z)*x<0){
      panel(b,a,h2,top)
      return
    }
    for(const [lo,hi,c] of [[0,.48,0xb0aba0],[.48,1.15,stone],[1.15,top,brick]]){
      const h=hi===top?h2:hi
      face(c===brick?'wall':'building',c,a(lo),b(lo),b(h),a(hi))
    }
  }
  function arch(x,r,spring,dir,plane,top,stop,small=false){
    const p=(u,y,d=0)=>[x+u,y,plane(y)+dir*d]
    const arc=(i,d=0)=>{
      const t=i*PI/32
      return [-(r+d)*cos(t),spring+(r+d)*sin(t)]
    }
    const depth=(a,b)=>{
      let c=a,d=b
      for(const [f,col] of [[.14,0x555250],[.38,0x383635],[1,0x211f1e]]){
        const move=([u,y,z])=>[u,y,z+(stop-z)*f]
        const A=move(a),B=move(b)
        face('wall',col,c,d,B,A)
        c=A;d=B
      }
    }
    for(const s of sides)depth(p(s*r,0),p(s*r,spring))
    for(let i=0;i<32;i++){
      const a=arc(i),b=arc(i+1)
      depth(p(...a),p(...b))
      const outer=[p(...a),p(...b),p(b[0],top),p(a[0],top)]
      face('wall',brick,...(dir===1?outer:outer.reverse()))
      const bands=small?[0,.21]:[0,.11,.41,.51,.82,.9]
      for(let j=1;j<bands.length;j++){
        const point=(k,d)=>p(...arc(k,bands[d]),.024+j*.006)
        face('building',j%2?0xb7a895:[0x948578,0xa39382,0xb3a392][i%3],
          point(i,j-1),point(i+1,j-1),point(i+1,j),point(i,j))
      }
      if(dir===1||small){
        const door=([u,y])=>[x+u,y,stop]
        face('building',0x241e1e,door(a),door(b),door([b[0],0]),door([a[0],0]))
      }
    }
    if(small||dir<0)return
    box('building',0x786042,x,0,stop+.03,.066,spring+r,.056)
    for(const sign of sides)for(let j=0;j<9;j++)for(let i=0;i<9;i++){
      const u=sign*(.16+i*.274), y=.4+j*.513
      if(y>spring+Math.sqrt(r*r-u*u)-.08)continue
      box('building',0xdab061,u,y,stop+.047,.091,.094,.084)
    }
  }
  const level=9.44
  for(const s of sides){
    const side=(xf,zf)=>y=>[s*xf(y),y,zf(y)]
    const fixed=x=>()=>x
    for(const plane of [back,front])panel(side(fixed(2.59),plane),side(edge,plane),level)
    panel(side(edge,wing),side(edge,front),level)
    const knee=fixed(22.3)
    for(const z of [back,wing]){
      panel(side(edge,z),side(knee,z),level,7.13)
      if(z===wing)panel(side(knee,z),side(end,z),7.13)
      else{
        panel(side(knee,z),side(fixed(23.25),z),7.13)
        panel(side(fixed(25.29),z),side(end,z),7.13)
      }
    }
    arch(s*24.27,1.02,2.13,-1,back,7.13,-4.1,true)
    panel(side(end,back),side(end,wing),7.13)
    const cross=(xf,h)=>[side(xf,back)(h),side(xf,wing)(h)]
    const a=cross(edge,level),b=cross(knee,7.13),c=cross(end,7.13)
    face('wall',0x827e77,a[0],a[1],b[1],b[0])
    face('building',0x98948d,b[0],b[1],c[1],c[0])
    for(const z of [back,wing]){
      const p=side(edge,z)(level),q=side(knee,z)(7.13)
      const lift=([x,y,z])=>[x,y+.26,z]
      face('wall',brick,p,q,lift(q),lift(p))
      box('wall',brick,s*26.65,7.12,z(7.13),8.8,.4,.52)
    }
    for(let i=0;i<3;i++){
      box('wall',brick,s*(26.28+1.93*i),7.47,2.81,1.65,.71,.65)
      box('building',0x48423e,s*(26.28+1.93*i),6.61,2.94,.17,.29,.06)
    }
    for(const x of [22.3,26.3])for(let j=0;j<5;j++){
      const y=1.4+j*1.03
      box('building',stone,s*(x-.15*j),y,wing(y),.84,.45,.065)
    }
  }
  arch(0,2.59,2.97,1,front,level,5.58)
  arch(0,2.59,2.97,-1,back,level,5.58)
  box('building',0x837970,0,9.37,0,31.86,.1,16.42)
  for(const s of sides){
    box('wall',brick,0,9.4,8*s,31.9,.82,.48)
    box('building',stone,0,9.04,8.27*s,32.02,.135,.15)
    box('building',0xb6ada0,0,10.2,8*s,32,.12,.57)
    box('wall',brick,15.68*s,9.4,0,.48,.82,16)
    box('building',0xb6ada0,15.68*s,10.2,0,.57,.12,16.45)
  }
  box('building',0x948878,0,7.78,8.39,2.63,1.14,.24)
  box('building',0xd8ccb4,0,7.87,8.52,2.41,.94,.06)
  // White stone lions, carved stools and a low balustrade on each side.
  // https://commons.wikimedia.org/wiki/File:永定门石狮子_-_panoramio.jpg
  for(const s of sides)at(s*9.05,0,11.44,0,()=>{
    for(const [y,h,w] of [[0,.23,1.95],[.23,.15,1.7],[.38,.48,1.48],[.86,.18,1.77]])
      box('building',white,0,y,0,w,h,w+.3)
    function round(x,y,z,r,h,tone=white){
      at(x,y,z,0,()=>lathe('building',tone,[[0,.46*r],[h*.24,r*.91],[h*.6,r],[h*.87,r*.75],[h,.32*r]],8))
    }
    round(0,1.04,-.15,.7,1.58)
    round(0,2.41,.17,.61,1.12)
    round(0,2.6,.62,.39,.53)
    round(0,2.95,.95,.135,.144,0xb2ac9e)
    round(0,2.13,.55,.16,.28,0xc1b7a4)
    box('building',0x948d80,0,2.77,.981,.39,.06,.048)
    for(const j of sides){
      round(j*.24,3.04,.72,.08,.12,0x8d877a)
      round(j*.26,3.17,.6,.156,.13)
      for(let i=0;i<6;i++){
        const a=(i+.5)*PI/7
        round(j*.58*sin(a),2.94+.48*cos(a),.13,.146,.22,0xd2cdbf)
      }
      for(let k=-1;k<=1;k++)round(j*.41+k*.122,1.04,.765,.073,.157)
      round(j*.42,1.03,.41,.185,1.17)
      round(j*.41,1.04,.59,.239,.31)
      round(j*.47,3.07,.06,.19,.34)
      round(j*.46,1.04,-.45,.37,.86)
      box('building',white,1.63*j,.16,0,.14,.42,3.22)
      for(const k of [-1,0,1])box('building',white,1.63*j,.06,k*1.58,.23,.92,.23)
    }
    box('building',white,0,.14,1.58,3.26,.46,.16)
  })
}

export function buildYongding({group,xy}){
  const kit=gardenKit({group,xy})
  const [x,z]=xy(116.393101,39.871069)
  const start=group.children.length
  kit.at(x,0,z,angle,()=>{
    masonry(kit)
    tower(kit)
    for(const s of sides){
      const length=s>0?129:52, mid=s*(length/2+9)
      kit.box('ground',0xa29b90,0,0,mid,65,.13,length)
      kit.box('ground',0xc6beae,0,.13,mid,2.48,.03,length)
      for(const j of sides){
        kit.box('ground',0x56726c,j*1.26,.13,mid,.1,.04,length)
        kit.box('ground',stone,j*2.94,.13,mid,.25,.04,length)
      }
      for(let i=0;i<length;i+=1.5)
        kit.box('ground',0x988f81,0,.16,s*(9+i),2.46,.012,.025)
    }
    kit.box('ground',0x8d8780,0,0,0,65,.12,18)
  })
  kit.finish('永定门')
  for(const m of group.children.slice(start)){
    if(m.userData.kind==='wall')courses(m,x,z)
    if(m.userData.kind==='ground')courses(m,x,z,true)
  }
  plaques(group,x,z)
}

function plaques(group,x,z){
  if(typeof document==='undefined')return
  for(const vertical of [false,true]){
    const canvas=document.createElement('canvas')
    canvas.width=vertical?192:576
    canvas.height=vertical?576:192
    const ctx=canvas.getContext('2d')
    ctx.fillStyle=vertical?'#132d64':'#dacfb7'
    ctx.fillRect(0,0,canvas.width,canvas.height)
    ctx.fillStyle=vertical?'#ffd481':'#796c59'
    ctx.font='bold 155px KaiTi,STKaiti,serif'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    Array.from('永定門').forEach((c,i)=>ctx.fillText(c,vertical?96:480-i*192,vertical?96+i*192:96))
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    const m=new T.Mesh(new T.PlaneGeometry(vertical?.91:2.26,vertical?1.43:.82),new T.MeshStandardMaterial({map}))
    const depth=vertical?5.74:8.56
    m.position.set(x-sin(angle)*depth,vertical?21.42:8.34,z+cos(angle)*depth)
    m.rotation.y=-angle
    m.userData.kind='building'
    m.name='永定门 · '+(vertical?'楼匾':'石额')
    group.add(m)
  }
}
