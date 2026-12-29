import {masonry} from './drumMasonry.js'
import {roof,frieze} from './drumRoof.js'
import {plane,signs,interpolate} from './palaceSurface.js'
import {cityBase,arrowBase,railing} from './qianmenMasonry.js'

// Plans © OpenStreetMap contributors, ODbL, ways 25109960 and 439956436.
// Compared to app/data/ortho/1_0_1. The reference photographs are identified
// by Commons page ID (https://commons.wikimedia.org/?curid=…). The Beijing
// municipal heritage sign in 69292689 gives 43.65 m including the finials.
// Roof heights between the decks and the ridges, sill spacing, exposed beam
// depths and the screened faces are estimates from those photographs.
const red=0x942e28, blue=0x203c60, gold=0xeac371, marble=0xebe6d9, grey=0x88827c

function panel(shop,pt,key,col,l,r,b,y,h,count=1){
  shop.face(key,col,[pt(l,b,y),pt(r,b,y),pt(r,b,y+h),pt(l,b,y+h)],
    [[0,0],[count,0],[count,1],[0,1]])
}

// Swept grey barrel tiles, green glazed borders, deep red bargeboards.
// The gilded scrolls sit on the vertical gable panel above the short hip.
function covering(shop,w,d,y,W,D,rise){
  const {face,grid}=shop
  roof({...shop,
    face(key,col,p,uv){
      if(col!==0x513329)return face(key,col===0xebe1c7?0x862f21:col,p,uv)
      // On these eaves the soffit stays above the painted bracket face.
      const [a,b,c,d]=p
      c[2]=d[2]=y-.4
      face(key,0x38221d,p)
      const low=(p,q,t)=>{
        const v=interpolate(p,q,t)
        v[2]-=.033
        return v
      }
      face(key,0x803f27,[low(a,b,.24),low(a,b,.76),low(d,c,.76),low(d,c,.24)])
    },
    grid:(key,col,r,c,fn)=>grid(key,key==='tile'?0x646665:col,r,c,fn)
  },w,d,y,W,D,rise)
  if(D)return
  for(const k of [1,3]){
    const pt=plane(0,0,k)
    const h=y+rise*.318,b=W/2+.086
    for(const s of signs)for(let j=0;j<6;j++){
      const scale=rise*.102*(1-j*.079)
      const a0=[1,1,2,1,2,3][j]
      const height=[.364,.203,.189,.062,.061,.052][j]
      grid('glaze',gold,1,24,(i,v)=>{
        const a=i*Math.PI/8,r=scale*(.19+.81*i/24)+.079*v
        return [pt(s*((a0-.5)*.094*d+r*Math.cos(a)),b,h+rise*height+r*Math.sin(a)),i,v]
      })
    }
  }
}

// Seven inner bays and two narrow side bays. The gallery is open around
// an inset vermilion body. Commons 27730972, 52277164, 158612254, 175659448.
function gallery(shop,w,d,y,h,upper){
  const {block,post,grid}=shop
  const depth=upper?2.12:2.48
  block('plaster',0xb57676,0,0,y,w-2*depth,d-2*depth,h)
  for(let i=0;i<4;i++){
    const pt=plane(0,0,i),length=i%2?d:w,outer=(i%2?w:d)/2,b=outer-depth
    const stations=i%2?[-1,-.71,-.263,.263,.71,1]:[-1,-.818,-.595,-.376,-.147,.147,.376,.595,.818,1]
    for(const t of stations.slice(0,-1)){
      const [x,n]=pt(t*length/2,outer)
      const r=upper?.276:.392
      post(x,n,y,r*1.33,.24,0xa39988,r*1.22)
      post(x,n,y+.24,r,h-.21,red,r*.91)
      post(x,n,y+h-.32,r*.98,.32,blue)
    }
    const span=i%2?3.88:5.24
    const door=(u,width,leaves)=>{
      const l=u-width/2,r=u+width/2
      panel(shop,pt,'timber',0x491f19,l,r,b+.03,y,h)
      for(let f=0;f<leaves;f++){
        const x=l+f*width/leaves
        panel(shop,pt,'door',upper?0xcca8aa:0xd0ad99,x+.055,x+width/leaves-.055,b+.061,y+.12,h-.25)
        panel(shop,pt,'timber',red,x-.034,x+.034,b+.084,y+.04,h-.13)
      }
      panel(shop,pt,'timber',red,l-.14,r+.14,b+.096,y+h-.34,.184)
      for(const s of signs){
        const [x,n]=pt(u+s*width/2,b+.17)
        post(x,n,y,.13,h,0x73251d)
      }
    }
    door(0,span,i%2?4:6)
    if(upper&&!(i%2))for(const s of signs)door(s*5.7,4.22,4)
    if(!upper)continue
    const [x,n]=pt(-length/2-.2,outer+.28),[X,N]=pt(length/2+.2,outer+.28)
    railing(shop,x,n,X,N,y,y,true)
    // The apron under the gallery has a continuous interlocking wave motif.
    const count=Math.round(length/1.33)
    for(const sign of signs)grid('timber',sign===1?gold:0x61a5a6,1,count*12,(a,t)=>{
      const f=a/(count*12),wave=Math.sin(f*count*Math.PI*2)
      return [pt(length*(f-.5),outer+.41,y-.66+.275*sign*wave+t*.098),f,t]
    })
    for(const v of [-1.05,-.19])panel(shop,pt,'timber',gold,-length/2,length/2,outer+.405,y+v,.058)
  }
}

function gatehouse(shop){
  const {block,post}=shop
  cityBase(shop)
  block('stone',0xb9b2a6,0,0,14.7,43.2,21.5,.31)
  gallery(shop,41.63,19.61,15.01,4.08,false)
  frieze(shop,41.87,19.85,19.09,2.56,4)
  covering(shop,49.8,26.45,21.8,40.2,17.07,1.72)
  frieze(shop,40.75,17.9,23,2.05,3)
  block('timber',0x8e3328,0,0,25.05,41.27,19.12,1.18)
  gallery(shop,40.5,18.36,26.23,3.23,true)
  frieze(shop,40.7,18.5,29.46,2.29,3)
  covering(shop,45.75,23.8,31.88,34.36,13.9,1.79)
  for(const k of signs)for(const j of signs)post(k*20.73,j*9.55,26.19,.132,5.86,red)
  frieze(shop,35.01,14.48,33.31,3.56,4)
  block('timber',red,0,-7.86,33.44,2.07,.32,2.8)
  block('timber',gold,0,-8.04,33.63,1.8,.06,2.49)
  block('timber',blue,0,-8.09,33.71,1.63,.06,2.33)
  covering(shop,42.41,20.57,37,29.5,0,4.2)
}

// The arc above each of the two lowest ranks is a hollow curved hood, with
// a continuous stone string course between adjacent heads (Commons 178141291).
function hood(shop,pt,x,b,y,step){
  const {face,grid}=shop
  panel(shop,pt,'timber',marble,x-step/2,x+step/2,b+.31,y-.1,.24)
  for(const d of [0,.18]){
    const p=(j,r,a)=>pt(x+Math.cos(j*Math.PI/14)*r,b+a,y+Math.sin(j*Math.PI/14)*r*.79)
    grid('timber',d?marble:0xaaa192,1,14,(i,t)=>[p(i,.67+d,.02+.35*t),i/14,t])
    if(d)for(let j=0;j<14;j++)face('timber',marble,[p(j,.67,.37),p(j+1,.67,.37),p(j+1,.85,.37),p(j,.85,.37)])
  }
}

// A separated shell and reveal on all four sides of every embrasure. No
// backing block crosses the apertures. Each is just over half a metre deep.
function arrowWall(shop,side,width,b,y,end,rows){
  const {face}=shop,pt=plane(0,0,side),l=-width/2,r=width/2
  const wall=(left,right,base,top)=>{
    if(right>left&&top>base)
      face('brick',grey,[pt(left,b,base),pt(right,b,base),pt(right,b,top),pt(left,b,top)])
  }
  let previous=y
  for(const [z,count,step,shade,offset=0] of rows){
    const top=z+1.37
    wall(l,r,previous,z)
    let prev=l
    for(let i=0;i<count;i++){
      const x=offset+step*(i-(count-1)/2)
      const left=x-.624,right=x+.624
      wall(prev,left,z,top)
      const loop=[[left,z],[right,z],[right,top],[left,top]]
      for(let j=0;j<4;j++){
        const p=(k,v)=>pt(loop[k%4][0],b+v,loop[k%4][1])
        face('brick',j?0x4b4543:0x817870,[p(j,0),p(j+1,0),p(j+1,-.66),p(j,-.66)])
      }
      panel(shop,pt,'timber',0x1c1717,left,right,b-.66,z,1.37)
      panel(shop,pt,'timber',0x43342b,x-.032,x+.032,b-.63,z,1.37)
      panel(shop,pt,'timber',0x622720,left-.16,right+.16,b+.038,top-.04,.126)
      if(shade)hood(shop,pt,x,b,top+.09,step)
      prev=right
    }
    wall(prev,r,z,top)
    previous=top
  }
  wall(l,r,previous,end)
}

function watchtower(shop,at){
  const {block}=shop
  arrowBase(shop)
  at(-2,1044)
  // 94 embrasures. South 4 × 13. Each return has 4 × 4 plus five
  // in the rear wing (2, 2, 1), visible in Commons 346469.
  for(const i of [0,1,3]){
    const side=i!==0,count=side?4:13,step=side?2.24:2.475
    arrowWall(shop,i,side?14.56:39.3,side?19.65:7.28,12,21.79,
      [[12.74,count,step,true],[15.95,count,step,true],[19.16,count,step,false]])
    arrowWall(shop,i,side?12.3:36.5,side?18.25:6.15,22.35,26.11,[[24.19,count,step,false]])
  }
  arrowWall(shop,2,39.3,7.28,12,21.79,[])
  arrowWall(shop,2,36.5,6.15,22.35,26.11,[])
  frieze(shop,38.35,14.1,21.79,1.21,2)
  covering(shop,44.22,19.22,23.16,36.24,12.09,.99)
  frieze(shop,35.12,11.78,26.11,2.53,4)
  covering(shop,41.03,17.82,28.76,28.57,0,4.79)
  // North baosha and the upper central shutter (Commons 42906355).
  at(-2,1031.37)
  for(const side of [1,3])arrowWall(shop,side,10.7,15.26,12,22.94,
    [[12.74,2,2.23,true],[15.95,2,2.23,true],[19.16,1,2.23,false]])
  const north=plane(0,0,2)
  arrowWall(shop,2,30.52,5.35,12,22.94,[])
  for(const k of signs){
    const x=7.65*k
    block('timber',red,x,5.46,12,3.85,.27,4.04)
    panel(shop,north,'door',0xb5836f,x-1.62,x+1.62,5.62,12.1,3.63,4)
  }
  panel(shop,north,'door',0xa88a76,-1.3,1.3,5.44,20.35,2.52,4)
  frieze(shop,30.45,10.48,22.94,1.61,2)
  covering(shop,34.95,15.2,24.68,24.2,0,2.78)
}

// Long, thin courses and pale, broken mortar lines are visible in the
// gatehouse close-up 69292689. Preserve the relief of the masonry texture.
function brickwork(mesh){
  const mat=mesh.material
  if(!mat.map)return
  const {uv}=mesh.geometry.attributes
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.57,uv.getY(i)*1.27)
  const base=mat.onBeforeCompile
  mat.customProgramCacheKey=()=>'qianmen-brick'
  mat.onBeforeCompile=(shader,renderer)=>{
    base.call(mat,shader,renderer)
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      {
      vec2 xy=vMapUv*vec2(5.35,9.6);
      vec2 scale=fwidth(xy);
      xy.x+=.5*mod(floor(xy.y),2.);
      vec2 edge=abs(fract(xy)-.5);
      float mortar=max(smoothstep(.468,.49,edge.x),smoothstep(.414,.49,edge.y));
      float grain=texture2D(map,vec2(.024,.093)*vMapUv).r;
      float wear=texture2D(map,vMapUv.yx*.133).g;
      float stone=fract(52.982*fract(dot(floor(xy),vec2(.06711,.00584))));
      float fade=1.-smoothstep(.35,1.1,max(scale.x,scale.y));
      diffuseColor.rgb*=.81+.54*grain+.86*wear
        +fade*(.35*(stone-.5)+mortar*(.37+.51*grain));
      }
    `)
  }
}

function plaque(kit){
  if(typeof document==='undefined')return
  const board=document.createElement('canvas')
  board.width=320
  board.height=480
  const brush=board.getContext('2d')
  if(!brush)return
  brush.fillStyle='#142d54'
  brush.fillRect(0,0,320,480)
  brush.fillStyle=brush.strokeStyle='#f3c46f'
  brush.textBaseline='middle'
  brush.textAlign='center'
  brush.font='bold 134px "KaiTi","Noto Serif CJK SC",serif'
  for(const [i,letter] of [...'正陽門'].entries())brush.fillText(letter,160,92+150*i)
  for(const dx of [6,10])brush.strokeRect(dx,dx,320-2*dx,480-2*dx)
  kit.attachPanel(board,0,34.87,910,1.6,2.29,0)
}

export function buildQianmenTowers(ctx,kit,origin,axis){
  const [ox,oz]=ctx.xy(...origin),c=Math.cos(axis),s=Math.sin(axis)
  const shop=masonry({...ctx,group:{add(mesh){
    const key=mesh.name.split(' · ').at(-1)
    mesh.name='正阳门 · '+key
    if(key==='wall'||key==='brick')brickwork(mesh)
    ctx.group.add(mesh)
  }}})
  const originalFace=shop.face
  shop.face=(key,col,p,uv)=>originalFace(key,key==='tie'?0xa8d7ff:key==='dougong'?0xc6deff:col,p,uv)
  const at=(x,z)=>shop.frame(ox+c*x+s*z,oz+c*z-s*x,axis)
  at(0,901.8)
  gatehouse(shop)
  plaque(kit)
  for(const k of signs){
    shop.block('stone',0xccbeaa,k*24.25,-19.23,.1,34.75,4.78,.23)
    kit.box(k*24.25,.33,921.03,34.34,.067,4.36,0x4d683b,'green')
    for(const x of [9.2,14.25,19.3,24.35,29.4,34.45,39.5]){
      const z=921.1
      ctx.trees?.([[ox+c*x*k+s*z,.38,oz+c*z-s*x*k,10.39+.46*Math.cos(x),1.83,'cypress']])
    }
  }
  at(-2,1037)
  watchtower(shop,at)
  kit.inscription('門陽正',-2,9.62,1053.92,3.5,1.17,0,'#988b72','#dbd2be')
  // The 2025 southern view (178141291) shows movable barriers and a clear
  // walk below the tablet. Leave the middle of this approach open.
  at(-2,1063.4)
  shop.block('paving',0xc3bdb0,0,0,.093,8.3,17.86,0)
  for(const k of signs){
    for(let j=0;j<=36;j++)shop.post(k*3.52,j*.29-5,.1,.034,1.08,0xb9b6ac)
    for(const y of [.19,1.11])shop.block('timber',0xc1bdb2,k*3.52,.22,y,.12,10.58,.091)
  }
  shop.finish()
}
