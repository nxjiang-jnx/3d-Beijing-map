import * as T from 'three'
import {apmShop} from './apmSurface.js'

// East Chang'an Avenue 1. Positions in metres on the shared boulevard
// grid. Fit ground returns to gardens7 and estimate roof offsets using
// the two opposing Beijing-3 views of 1_1_0 (June and December 2025).
// https://www.orientalplaza.com/Menu/view/id/6.html
// The operator's 2025 plan puts Pacific Heights in the hotel east wing.
// https://www.orientalplaza.com/upfile/202502/67aad1fe82cc9.png
// https://www.orientalplaza.com/upfile/201707/596447dcb34a7.jpg
// https://www.orientalplaza.com/upfile/202212/6397c4a68d654.png
// https://www.orientalplaza.com/upfile/201702/589be4a6bebc2.jpg
// https://www.orientalplaza.com/upfile/202011/5fbb3343e3976.jpg
// Crown, floor heights, openings and machine layouts are photo estimates.
const {sin,cos,hypot,atan2,PI}=Math
const stone=0xd9c4a5,pale=0xe6d7bc,sand=0xcab897,granite=0xb8aa96,charcoal=0x46403c
const aluminium=0xc6c8c6,brass=0xb99561,silver=0xd2d3ce,grey=0x858989,blue=0xa4c8e8,dark=0x799cba
const roof='roof',building='building',ground='ground'
const rect=(x,z,X,Z)=>[[x,z],[X,z],[X,Z],[x,Z]]
const sample=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n))
const arc=(x,z,r,a,b,n=24)=>sample(n,t=>[x+r*cos(a+(b-a)*t),z+r*sin(a+(b-a)*t)])
const disk=(x,z,r,n=24)=>arc(x,z,r,0,2*PI,n).slice(0,-1)
const edges=(r,f)=>r.forEach((a,i)=>f(a,r[(i+1)%r.length],i))
const wallTop=55.8,deck=6.66
const west=81,east=406.3,mid=243.6,axis=70.2
function frontage(s,[x,z],[X,Z],wind=1){
  const L=hypot(X-x,Z-z),a=(X-x)/L,b=(Z-z)/L
  const p=(u,t,h)=>[x+u*a+t*b*wind,z+u*b-t*a*wind,h]
  const box=(m,u,t,h,w,d,H,c,k)=>s.block(m,...p(u,t,h),w,d,H,c,k,atan2(b,a))
  const face=(m,u,t,h,w,H,c,n=1,v=1,k=building)=>s.band(m,p(u-w/2,t,h),p(u+w/2,t,h),H,c,k,n,v)
  return {L,p,box,face}
}
function material(s){
  // Neighbouring stone piers and the horizon appear in the blue curtain
  // wall. Continuous glass mullions are aligned to each individual bay.
  const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:.24,roughness:.18})
  m.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 plazaWorld; varying vec2 facade;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>','#include <begin_vertex>\nplazaWorld=position;facade=uv;')
    shader.fragmentShader='varying vec3 plazaWorld; varying vec2 facade;\n'+shader.fragmentShader.replace(
      '#include <color_fragment>',`
        #include <color_fragment>
        {
          vec3 v=normalize(plazaWorld-cameraPosition);
          vec3 n=normalize(cross(dFdx(plazaWorld),dFdy(plazaWorld)));
          vec3 r=reflect(v,n);
          float k=pow(max(0.,1.-abs(dot(v,n))),2.);
          vec2 ij=floor(facade);
          vec3 q=fract(ij.xyx*vec3(.1031,.1127,.1169));
          q+=dot(q,q.zxy+31.17);
          float f=fract((q.x+q.y)*q.z);
          float street=smoothstep(-.05,.24,r.y+.06*cos(27.*r.x+13.*r.z));
          vec3 refl=mix(vec3(.23,.24,.26),vec3(.24,.5,.84),street);
          float pelmet=smoothstep(.12,.22,fract(facade.y));
          vec2 aa=max(vec2(.0001),fwidth(facade));
          vec2 d=abs(fract(facade-.5)-.5);
          vec2 seam=(1.-smoothstep(vec2(.016,.009)-aa*.45,vec2(.016,.009)+aa*.45,d))*(1.-smoothstep(vec2(.19),vec2(.58),aa));
          diffuseColor.rgb*=refl*(.75+.32*f+.45*k)*(.64+.36*pelmet);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.53,.54,.52),max(seam.x,seam.y)*.89);
        }
      `)
  }
  m.customProgramCacheKey=()=>'oriental-glass'
  s.material('pane',m)
  const canvas=document.createElement('canvas')
  canvas.width=1536
  canvas.height=768
  const g=canvas.getContext('2d')
  const rows=[['东方新天地','THE MALLS AT ORIENTAL PLAZA'],['北京东方君悦大酒店','GRAND HYATT BEIJING'],['东方广场','ORIENTAL PLAZA']]
  g.textAlign='center'
  g.fillStyle='#fff4d9'
  rows.forEach(([cn,en],i)=>{
    g.font='bold 164px "Noto Serif CJK SC", serif'
    for(let j=0;j<cn.length;j++)g.fillText(cn[j],1536*(j+.5)/cn.length,i*256+159)
    g.font='bold 59px Arial, sans-serif'
    g.fillText(en,768,i*256+233,1460)
  })
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  s.material('letters',new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.29}))
}
function title(s,i,[x,z],[X,Z],y,h){
  const v=1-i/3
  s.face('letters',[[x,z,y],[X,Z,y],[X,Z,y+h],[x,z,y+h]],0xffffff,building,[[0,v-1/3],[1,v-1/3],[1,v],[0,v]])
}

function stoneWall(s,a,b,wind=1,top=wallTop){
  const {L,box,face}=frontage(s,a,b,wind)
  const n=Math.max(2,Math.round((L-2)/4.03)),w=(L-1.72)/n,step=(top-13.85)/10
  face('stone',L/2,0,deck,L,top-deck,stone)
  face('pane',L/2,.078,deck+.05,L-.23,5.24,dark,n*3,2)
  box('stone',L/2,.21,11.96,L+.18,.58,.76,pale)
  for(let j=0;j<n;j++){
    const u=.86+(j+.5)*w,width=w*.731
    const shade=[blue,0x9dbce0,0xadd2ea,0xb5cfe4][j%4]
    for(let f=0;f<10;f++){
      const y=12.95+f*step
      const H=f===9?step-1.09:step-.74
      face('anodized',u,.037,y-.11,width+.22,H+.23,charcoal)
      face('pane',u,.073,y,width,H,shade,3,1)
    }
    if(j%3===0)box('stone',u-w/2,.12,12.7,.66,.41,top-12.7,pale)
  }
  for(const u of [.44,L-.44]){
    box('stone',u,.11,deck,.86,.61,top-deck,stone)
    box('metal',u,.22,deck,.96,.93,.43,brass)
  }
  for(const y of [13.05+step*2,13.05+step*8])
    box('stone',L/2,.19,y-.46,L,.65,.27,sand)
  box('stone',L/2,.24,top-.87,L,.78,.68,pale)
}
function crown(s,a,b,wind=1,top=wallTop){
  const {L,box}=frontage(s,a,b,wind)
  box('anodized',L/2,.55,top-.21,L+.32,1.69,.27,grey,roof)
  box('lit',L/2,1.39,top+.04,L+.28,2.06,.24,0xf2dfa8,roof)
  box('anodized',L/2,2.16,top+.31,L+.34,.91,.57,silver,roof)
  box('plain',L/2,.98,top+.88,L+.41,3.69,.18,0xe7e3d6,roof)
  box('stone',L/2,-.68,top,.49+L,.46,1.21,pale,roof)
}
function glassArc(s,line,y,H,c=blue,n=1){
  for(let i=1;i<line.length;i++){
    const a=line[i-1],b=line[i]
    s.band('pane',[...a,y],[...b,y],H,c,building,n,Math.round(H/4.05))
    const {box,L}=frontage(s,a,b)
    box('anodized',0,0,y,.094,.16,H,silver)
    box('metal',L/2,0,y+H-.62,L+.05,.3,.54,silver)
  }
}

function machine(s,x,z,y,theta=0){
  s.block('louver',x,z,y,3.4,4.44,2.1,grey,roof,theta)
  s.block('anodized',x,z,y+2.1,3.57,4.61,.14,silver,roof,theta)
  s.cap('plain',disk(x,z,1.41,12),y+2.27,charcoal)
  for(let i=-2;i<=2;i++)s.block('metal',x+i*.51,z,y+2.29,.081,2.79,0,grey,roof)
}

// Four separately oriented L-shaped crowns enclose each courtyard. The
// outboard curved volume terminates below the chamfered stone tower.
function cornerTower(s,cx,dx,dz,innerRound){
  const wind=dx*dz
  const map=([x,z])=>[cx+dx*x,axis+dz*z]
  const p=(x,z)=>map([x,z])
  const ring=[[9.4,37],[28.5,37],[37,28.5],[37,9.2],[63.7,9.2],[63.7,35.2],[35.2,63.7],[9.4,63.7]].map(map)
  edges(ring,(a,b,i)=>{
    if(i===5){
      const {L,face,box}=frontage(s,a,b,wind)
      face('stone',L/2,0,deck,L,wallTop-deck,stone)
      face('pane',L/2,.09,12.8,28.03,41.6,dark,16,10)
      for(let u=0;u<=16;u++)box('anodized',L/2+(u-8)*1.74,.16,12.8,.14,.34,41.6,silver)
    }else stoneWall(s,a,b,wind)
    crown(s,a,b,wind)
  })
  s.cap('concrete',ring,wallTop,0xc5b9a7)
  const drum=arc(49.25,49.25,16.46,-PI*.25,PI*.75,32).map(map)
  const drumTop=wallTop-6.06
  glassArc(s,drum,.1,drumTop-.1,0x99bbcf,1)
  s.cap('concrete',drum,drumTop,granite)
  for(let i=1;i<drum.length;i++){
    const {L,box}=frontage(s,drum[i-1],drum[i],wind)
    box('anodized',L/2,.25,drumTop,L+.2,1.14,.41,silver,roof)
  }
  if(innerRound){
    // The four garden-facing rounded bays are on the outer pairs only.
    const curve=arc(38.6,38.6,27,-PI,-PI/2,24).map(map)
    glassArc(s,curve,deck,wallTop-deck-4.6,blue)
    const cap=[...curve,p(38.6,38.6)]
    s.cap('concrete',cap,wallTop-4.6,granite)
    edges(cap,(a,b,i)=>{
      if(i>=curve.length-1)return
      const {L,box}=frontage(s,a,b)
      box('metal',L/2,0,wallTop-4.6,L+.27,.63,.4,silver,roof)
    })
  }
  // Inboard penthouse and service strips follow the individual roof.
  const penthouse=[[14,43],[32,43],[43,32],[43,14],[52,14],[52,35],[35,52],[14,52]].map(map)
  s.extrude('louver',penthouse,wallTop,2.04,0xb0a89b,roof)
  s.cap('concrete',penthouse,wallTop+2.075,0xd3cabb)
  for(let i=0;i<5;i++)for(const [x,z] of [[14.3+4.45*i,59.25],[59.25,14.3+4.45*i]])
    machine(s,...p(x,z),wallTop)
  for(let i=0;i<6;i++)machine(s,...p(35.1+4.33*i,56.95-4.33*i),wallTop,wind*PI/4)
}

// Grand Hyatt, Pacific Heights and the C2 and C1 offices. The full
// horseshoe is three buildings around the hotel drop-off. Keep the two
// passages to the side courts and the open south stair in the model.
function centre(s){
  const top=wallTop+.09
  const curve=(r,a,b,n)=>arc(mid,axis,r,a,b,n)
  const concave=curve(41.8,-PI+.245,-.245,56)
  const y0=wallTop-1.08
  const hotel=[[173.3,11.5],[313.9,11.5],[313.9,60.04],...concave.slice().reverse(),[173.3,60.04]]
  s.cap('concrete',hotel,y0,granite)
  edges(hotel,(a,b,i)=>{
    if(i>=3&&i<59)return
    stoneWall(s,a,b,1,y0)
    crown(s,a,b,1,y0)
  })
  glassArc(s,concave,deck,y0-deck,0xc4e2fd,2)
  // Flared curved cornice and lower service roof behind the glass.
  const outer=curve(61.3,-PI+.19,-.19,56)
  const inner=curve(39.42,-PI+.19,-.19,56)
  const light=[...outer,...inner.slice().reverse()]
  s.extrude('metal',light,y0,.37,silver,roof)
  s.cap('plain',light,y0+.41,granite)
  const cowl=[...curve(57.91,-PI+.25,-.25,48),...curve(47.62,-.25,-PI+.25,48)]
  s.extrude('louver',cowl,y0+.43,.4,grey,roof)
  s.cap('plain',cowl,y0+.85,0xb7afab)
  for(const r of [outer,inner])for(let i=1;i<r.length;i++){
    const {box,L}=frontage(s,r[i-1],r[i])
    box('anodized',L/2,0,y0+.39,L+.19,.76,.81,pale,roof)
  }
  for(let i=0;i<21;i++){
    const a=-PI+.36+(PI-.72)*i/20
    machine(s,mid+51.94*cos(a),axis+51.94*sin(a),y0+.87,a)
  }
  for(const d of [-1,1]){
    const side=(u,z)=>[mid+d*u,z]
    const pts=(r,a,b)=>arc(0,axis,r,a,b,22).map(([u,z])=>side(u,z))
    const glass=pts(40.62,.196,1.059)
    const line=[side(70,78.13),side(70,135.08),side(31.8,135.08),...glass.slice().reverse()]
    const wind=d
    s.cap('concrete',line,top,granite)
    edges(line,(a,b,i)=>{
      if(i>2&&i<line.length-1)return
      stoneWall(s,a,b,wind,top)
      crown(s,a,b,wind,top)
      if(i===2){
        const {L,box,face}=frontage(s,a,b,wind),u=L*.63
        box('anodized',u,1.18,12.1,L*.58,2.72,24.91,grey)
        face('pane',u,2.64,12.24,L*.57,24.63,0x95bfdf,11,6)
        for(let k=-4;k<=4;k++)box('metal',u+k*1.74,2.71,12.27,.09,.15,24.56,silver)
        box('plain',u,1.69,11.91,L*.58,3.51,.38,pale)
        box('anodized',u,2.2,6.35,L*.65,5.21,.35,silver)
        box('metal',u,4.58,6.39,L*.61,.21,.67,grey)
        for(const v of [-6,6])box('anodized',u+v,1.67,6.66,1.42,1.42,5.57,silver)
      }
    })
    glassArc(s,glass,deck,top-deck,0xc2deee)
    const ledge=[...pts(39.08,.18,1.078),...pts(61.4,1.078,.18)]
    s.extrude('anodized',ledge,top,.46,pale,roof)
    s.cap('plain',ledge,top+.48,0xb9afa0)
    for(let i=0;i<7;i++){
      const a=.24+i*.12
      machine(s,...side(50*cos(a),axis+50*sin(a)),top+.5,d*a)
      machine(s,...side(65.9,86.41+i*6.27),top)
    }
    for(let i=0;i<3;i++)for(let j=0;j<5;j++)machine(s,...side(64.4-i*4.41,16.31+j*5.3),y0)
  }
  // Grand Hyatt canopy and signage in the deep circular forecourt.
  s.block('pane',mid,29.64,deck,26.9,7.3,6.88,dark)
  s.block('anodized',mid,35.44,12.92,27.52,14.66,.67,silver)
  s.block('plain',mid,42.75,12.72,27.56,.26,2.81,silver)
  s.block('plain',mid,42.9,12.88,21.55,.26,2.51,0x726452)
  title(s,1,[mid-8.56,43.09],[mid+8.56,43.09],13,2.26)
  for(let i=-4;i<=4;i++){
    const x=mid+i*2.67
    s.block('pane',x,33.38,deck,2.56,.39,6.18,blue)
    s.block('anodized',x+1.3,33.73,deck,.14,.21,6.18,silver)
    s.block('metal',x,33.8,deck+4.4,2.6,.16,.16,brass)
  }
  s.cap('granite',disk(mid,axis,38.9,70),deck+.127,0xcabfae,ground)
  s.extrude('stone',disk(mid,axis,7.62,48),deck+.13,.54,pale,ground)
  s.cap('plain',disk(mid,axis,7.04,48),deck+.7,0x688787,'water')
  s.extrude('anodized',disk(mid,axis,2.87),deck+.74,.81,silver,ground)
  // Wide curved stair rises to the landscaped deck. The width increases
  // towards Chang'an. Split each tread into sectors around the hotel centre.
  const stair=(r,a=.309)=>curve(r,PI/2-a,PI/2+a,22)
  const steps=39
  for(let i=0;i<steps;i++){
    const r=68.3-i*.59,y=.24+i*(deck-.16)/steps
    const a=stair(r),b=stair(r-.61)
    for(let j=1;j<a.length;j++){
      const p=(r,k)=>[...r[k],y+.195]
      s.face('plain',[p(a,j-1),p(a,j),p(b,j),p(b,j-1)],i%3?0xb2a694:0xc5bba7,ground)
      s.band('plain',[...a[j-1],y],[...a[j],y],.195,0x88796d,ground)
    }
    for(const dir of [-1,1]){
      const x=mid+dir*(r*sin(.309)+1.16),z=axis+r*cos(.309)
      s.block('stone',x,z,.19,3.43,.79,y+.25,pale,ground,-dir*.309)
      if(i%2===0){
        s.block('anodized',x,z,y+.47,.94,.94,.72,grey,ground)
        s.extrude('plain',disk(x,z,.63,9),y+1.12,.65,0x638044,'green')
      }
    }
  }
  for(const d of [-1,1])for(let j=0;j<3;j++)
    s.extrude('anodized',disk(mid+d*(14.1+j*3.33),104-j*.6,.097,10),deck+.06,18.8-j,silver)
}

function gate(s,[x,z],[a,b]){
  const L=hypot(a-x,b-z),ux=(a-x)/L,uz=(b-z)/L
  const theta=atan2(uz,ux)
  const p=(u,d,y)=>[x+u*ux-uz*d,z+u*uz+ux*d,y]
  const slab=(m,u,d,y,w,D,H,c)=>s.block(m,...p(u,d,y),w,D,H,c,building,theta)
  const r=L/2,h=10.9
  // Semicircular glazed retail arch beneath a taller pair of stone towers.
  for(const sign of [-1,1]){
    const u=r+sign*(r-.95)
    slab('anodized',u,0,.14,1.86,2.54,h,silver)
    slab('pane',u,1.34,.32,1.47,.14,h-.41,blue)
    for(let i=1;i<=5;i++)slab('metal',u,1.43,i*1.89,1.54,.14,.095,silver)
  }
  slab('pane',r,-.42,.17,L-3.6,1.1,h-.09,0x9fbadb)
  const q=(a,i,d=1.28)=>p(r+(r-i)*cos(a),d,h+(r-i)*sin(a))
  for(let i=0;i<24;i++){
    const a=PI*i/24,b=PI*(i+1)/24
    s.face('anodized',[q(a,0),q(b,0),q(b,1.84),q(a,1.84)],silver)
    s.face('pane',[q(a,.22,1.31),q(b,.22,1.31),q(b,1.67,1.31),q(a,1.67,1.31)],blue)
    s.face('metal',[q(a,0,-2.14),q(b,0,-2.14),q(b,0),q(a,0)],aluminium)
    s.face('pane',[p(r,.21,h),q(a,1.8,.21),q(b,1.8,.21)],dark,building,[[4,0],[4+4*cos(a),3*sin(a)],[4+4*cos(b),3*sin(b)]])
    s.face('anodized',[q(a,1.8,-2.14),q(b,1.8,-2.14),q(b,1.8),q(a,1.8)],grey)
  }
  slab('anodized',r,1.01,5.42,L-3.54,.81,4.19,0x8b604c)
  title(s,0,p(2.34,1.44,0),p(L-2.34,1.44,0),5.93,3.07)
  for(let i=1;i<7;i++)slab('metal',1.81+(L-3.62)*i/7,.55,.17,.12,1.13,5.32,silver)
  slab('metal',r,1.49,5.07,L-3.27,4.69,.38,silver)
}

function mall(s){
  // The retail floor connects all eleven mapped upper outlines. A
  // cut-out at the central staircase exposes the full run to grade.
  const site=[[7,8],[18,2],[152,2],[171,9],[314,9],[336,1],[465,1],[476,9],
    [476,124],[465,138.44],[mid+24,138.44],[mid+13.4,112.44],[mid-13.4,112.44],
    [mid-24,138.44],[19,138.44],[7,125]]
  s.extrude('anodized',site,.09,deck-.09,charcoal)
  s.cap('granite',site,deck+.035,0xc6beb2,ground)
  edges(site,(a,b,i)=>{
    if(i===10||i===11||i===12)return
    const {L,box,face}=frontage(s,a,b)
    const n=Math.max(1,Math.round(L/6.84))
    face('pane',L/2,.085,.41,L,4.82,blue,n*4,2)
    for(let j=0;j<n;j++){
      const u=L*(j+.5)/n
      box('stone',j*L/n,.36,.19,.74,1.08,6.51,pale)
      face('lit',u,.18,5.29,L/n-.86,.16,0xf1dcac)
      const w=L/n-.88
      if(w>2.1){
        const c=[0x7c6453,0xe4c79d,0x927772,0x6a7d83,0xc6b598][(j*7+i)%5]
        face('plain',u,.13,.38,w,4.7,0x272525)
        face('pane',u,.19,.45,w-.18,3.95,0x91afc3,3,2)
        face('lit',u,.23,4.59,w*.61,.32,c)
        if(j%4!==2){
          face('plain',u,.24,.58,w*.78,3.52,c)
          face('lit',u,.28,.72,w*.71,3.19,j%3?0xddb884:0xc0beb2)
          for(const k of [-1,0,1]){
            const H=1.35+((i+j+k+14)%4)*.41
            face('plain',u+k*w*.23,.32,.77,w*.19,H,j%3?0x725948:0x566473)
          }
        }
        for(const k of [-1,0,1])box('metal',u+k*w*.49,.38,.36,.094,.21,4.95,j%2?brass:silver)
        box('anodized',u,.61,5.91,w+.44,1.38,.19,grey)
      }
    }
    box('stone',L/2,.48,6.13,L+.03,1.55,.62,stone)
  })
  for(const cx of [west,east]){
    for(const d of [-1,1])for(const k of [-1,1])cornerTower(s,cx,d,k,cx===west?d<0:d>0)
    s.cap('concrete',disk(cx,axis,25.48,56),deck+.064,0x807b78,ground)
    s.extrude('granite',disk(cx,axis,14.8,56),deck+.067,.49,stone,ground)
    s.cap('plain',disk(cx,axis,14.17,56),deck+.578,0x5e7345,'green')
    for(let i=0;i<23;i++){
      const t=i*2*PI/23
      s.extrude('plain',disk(cx+11.48*cos(t),axis+11.48*sin(t),1.65,10),deck+.59,1.4+.28*cos(i),i%2?0x455f38:0x6a8047,'green')
    }
    s.extrude('anodized',disk(cx,axis,4.1),deck+.62,1.24,silver,ground)
    const glass=(r,h,t)=>[cx+r*cos(t),axis+r*sin(t),h]
    for(let i=0;i<24;i++){
      const a=2*PI*i/24,b=a+2*PI/24
      s.face('metal',[glass(4.07,deck+1.85,a),glass(4.07,deck+1.85,b),glass(0,deck+7.02,a)],silver)
    }
    gate(s,[cx-8.95,139.07],[cx+8.95,139.07])
    // The transversely glazed links connect each pair of upper malls.
    for(const d of [-1,1]){
      const x=cx+d*51.09
      s.block('pane',x,axis,deck,22.68,19.8,4.72,blue)
      s.block('anodized',x,axis,deck+4.72,22.77,19.93,.43,grey,roof)
      for(let i=0;i<10;i++)s.block('pane',x,axis-8.55+i*1.9,deck+5.17,20.92,1.76,.14,blue,roof)
    }
  }
  gate(s,[6.14,axis-8.95],[6.14,axis+8.95])
  gate(s,[476.86,axis+8.95],[476.86,axis-8.95])
}

function plaza(s){
  s.cap('granite',rect(3.9,138.6,478.4,156.3),.158,0xcabeb3,ground)
  s.cap('granite',[[mid-25,156],[mid+25,156],[mid+40,192],[mid-40,192]],.17,0xd4cab9,ground)
  for(const d of [-1,1]){
    const x=mid+d*13.05,z=173.09
    s.extrude('granite',disk(x,z,8.4,48),.19,.65,grey,ground)
    s.cap('plain',disk(x,z,7.89,48),.89,0x5893a9,'water')
    s.extrude('plain',disk(x,z,1.27,18),.93,6.44,0xcfeaf3,'water')
    s.extrude('plain',disk(x,z,1.58,18),7.35,.34,0xe2f4f8,'water')
    for(let j=0;j<21;j++){
      const t=j*2*PI/21
      const point=(u,v)=>[x+(1.23+6.26*u)*cos(v),z+(1.23+6.26*u)*sin(v),.9+6.64*(1-u*u)]
      for(let f=0;f<7;f++){
        const a=f/7,b=(f+1)/7
        s.face('lit',[point(a,t),point(a,t+.058),point(b,t+.058),point(b,t)],0xffffff,'water')
      }
    }
    const a=d===1?279:2,b=d===1?467:205
    s.cap('plain',[[a,157.5],[b,157.5],[b-7,164.5],[a+2,164.5]],.17,0x6d884c,'green')
    s.cap('granite',rect(a+12,165.1,b-17,173.8),.165,0xd2c7b2,ground)
  }
}

export function buildWfOriental(ctx){
  const c=cos(.033),a=sin(.033)
  const s=apmShop(ctx,(x,z,y)=>[1250+x*c+z*a,y,594-x*a+z*c])
  material(s)
  mall(s)
  centre(s)
  plaza(s)
  s.finish()
}
