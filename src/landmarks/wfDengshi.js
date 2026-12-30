import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {dengshiWorld} from './wfDengshiBounds.js'

// West Dengshikou intersection. Two roof surveys, June and December 2025.
// The hotel atrium, west bays and northwest entrance cross-checked against
// https://www.sunworlddynastyhotel.cn/ and the public street photograph
// https://dimg04.c-ctrip.com/images/1mc5w12000sk8qedyACA3_R_960_660_R5_D.jpg
// Height, rear windows and ornamental details are estimates. Do not assign
// a hotel name to the unrelated building across Dengshikou Street (#857).
const {cos,sin,hypot,atan2,PI}=Math
const roof='roof',ground='ground',building='building'
const ivory=0xf1e9d5,cream=0xdecfb6,tan=0xc9b491,sand=0xb6a58d,beige=0xe4dbcd
const dark=0x51483f,slate=0x4f6871,blue=0x698e9e,grey=0x8f9290,brass=0xab8246
const white=0xeaecea,green=0x477665,gold=0xd4a459,red=0x993727
const rect=(x,z,X,Z)=>[[x,z],[X,z],[X,Z],[x,Z]]
const disk=(x,z,r,n=16)=>Array.from({length:n},(_,i)=>[x+r*cos(i*2*PI/n),z+r*sin(i*2*PI/n)])
const edges=(r,fn)=>r.forEach((a,i)=>fn(a,r[(i+1)%r.length],i))
function chamfer(x,z,X,Z,r){
  return [[x,z+r],[x,Z-r],[x+r,Z],[X-r,Z],[X,Z-r],[X,z+r],[X-r,z],[x+r,z]]
}
function elevation(s,[x,z],[X,Z]){
  const L=hypot(X-x,Z-z),a=(X-x)/L,b=(Z-z)/L
  const p=(u,t,h)=>[x+a*u-b*t,z+b*u+a*t,h]
  const box=(m,u,t,h,w,d,H,c,k)=>s.block(m,...p(u,t,h),w,d,H,c,k,atan2(b,a))
  const pane=(m,u,t,h,w,H,c)=>s.band(m,p(u-w/2,t,h),p(u+w/2,t,h),H,c,building,w,H)
  const window=(u,t,h,w,H,c)=>{
    pane('anodized',u,t,h-.09,w+.2,H+.19,dark)
    pane('plain',u,t+.046,h,w,H,c)
    pane('metal',u,t+.08,h,.077,H,brass)
    pane('anodized',u,t+.08,h+H*.75,w,.065,brass)
    box('stone',u,t+.12,h-.18,w+.31,.42,.19,ivory)
  }
  return {p,L,pane,box,window}
}
function signs(s){
  const canvas=document.createElement('canvas')
  canvas.width=1280
  canvas.height=256
  const g=canvas.getContext('2d')
  g.textAlign='center'
  g.fillStyle='#ffdd95'
  g.font='bold 160px "Noto Serif CJK SC",serif'
  Array.from('天伦王朝酒店').forEach((ch,i)=>g.fillText(ch,(i+.5)*1280/6,156))
  g.font='bold 67px Arial,sans-serif'
  g.fillText('SUNWORLD DYNASTY HOTEL',640,233,1250)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  s.material('name',new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.32}))
}
function plant(s,x,z,y,n,m){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const a=x+i*3.21,b=z+j*3.94
    s.block('louver',a,b,y,2.58,3.04,1.29,grey,roof)
    s.block('metal',a,b,y+1.3,2.73,3.26,.13,white,roof)
    s.cap('plain',disk(a,b,1.12),y+1.46,dark)
    for(let k=-2;k<=2;k++)s.block('anodized',a+.39*k,b,y+1.48,.08,2.14,0,grey,roof)
  }
}

// Tile strips grow steeper towards the ridge. Eave corners lift along
// the last few bays. A separate band of brackets sits below the apron.
function eaves(s,a,b,y,d,rise,lift=1.02,c=0xb8803a){
  const {p,L,box}=elevation(s,a,b),n=Math.ceil(L/.57)
  const pt=(i,j,h=0)=>{
    const u=i/n,t=j/5
    return p(L*u,d*(1-t),y+rise*t*t+lift*Math.abs(2*u-1)**8*(1-.64*t)+h)
  }
  for(let i=0;i<n;i++){
    for(let j=0;j<5;j++){
      const a=pt(i,j),b=pt(i+1,j),q=pt(i+1,j+1),r=pt(i,j+1)
      s.face('ceramic',[a,b,q,r],i%3||c===green?c:gold,roof)
      s.face('anodized',[pt(i,j,.069),pt(i+.14,j,.069),pt(i+.14,j+1,.069),pt(i,j+1,.069)],c,roof)
    }
    s.face('plain',[pt(i,0),pt(i+1,0),pt(i+1,0,-.22),pt(i,0,-.22)],gold,roof)
    s.face('plain',[pt(i,0,-.22),pt(i+1,0,-.22),pt(i+1,5,-rise-.28),pt(i,5,-rise-.28)],green,roof)
    if(!(i%2)){
      box('plain',(i+.5)*L/n,d*.57,y-.63,.24,d*.75,.31,green,roof)
      box('lit',(i+.5)*L/n,d*.89,y-.54,.29,.13,.19,gold,roof)
    }
  }
  box('ceramic',L/2,.07,y+rise-.09,L+.33,.31,.27,c,roof)
}
function dynasty(s){
  const outer=chamfer(-8.53,-85.05,67.13,-8.45,5.4)
  const well=chamfer(5.03,-72.42,53.78,-22.38,9.21)
  const top=35.28
  s.cap('concrete',outer,top,0xd8d2c4,roof,[well])
  edges(outer,(a,b,i)=>{
    const {p,L,box,pane,window}=elevation(s,a,b)
    pane('stone',L/2,0,.09,L,top-.09,cream)
    if(i%2){
      pane('plain',L/2,.061,.27,L-.94,31.42,blue)
      for(let j=0;j<18;j++)pane('anodized',L/2,.12,.92+1.75*j,L-.87,.1,brass)
      for(const d of [-1,1]){
        box('stone',L/2+d*L*.42,.44,.2,1.54,1.12,31.52,ivory)
        box('anodized',L/2+d*L*.24,.21,.35,.17,.48,31.2,gold)
      }
      box('stone',L/2,.59,31.72,L+.74,1.41,.47,cream)
      box('anodized',L/2,.41,32.31,L+.57,1.39,.24,brass)
      // Circular crest on the chamfered corner.
      const emblem=(t,r,h)=>p(L/2+r*cos(t),.53,h+r*sin(t))
      for(let k=0;k<24;k++)for(const r of [.38,.78,1.09]){
        const t=k*PI/12,v=t+PI/12
        s.face('plain',[emblem(t,r,33.89),emblem(v,r,33.89),emblem(v,r+.09,33.89),emblem(t,r+.09,33.89)],red)
        if(r===.78)s.face('plain',[emblem(t,.38,33.89),emblem(t+.33,.77,33.89),emblem(t+.43,.77,33.89),emblem(t+.14,.38,33.89)],brass)
      }
      // Projecting folded light at the corner, separated from the piers
      // by narrow fluted strips. Its central arris catches the sky.
      for(const sign of [-1,1]){
        const q=(t,y)=>p(L/2+sign*t*1.78,1.17-t*.87,y)
        for(let j=0;j<15;j++){
          const y=5.24+1.749*j
          s.face('plain',[q(0,y),q(1,y),q(1,y+1.72),q(0,y+1.72)],sign<0?0x679ebb:0x4d8499)
          s.face('anodized',[q(0,y+1.72),q(1,y+1.72),q(1,y+1.79),q(0,y+1.79)],brass)
        }
        for(let j=0;j<5;j++)pane('anodized',L/2+sign*(2.7+j*.25),1.03,12.87,.042,18.67,tan)
      }
      box('anodized',L/2,1.18,5.21,.16,.11,26.36,gold)
      box('plain',L/2,.61,31.55,L+.28,1.54,.19,brass)
    }else{
      const w=L/7
      for(let j=0;j<7;j++){
        const u=w*(j+.5)
        box('anodized',u,.26,.18,w-.13,.66,12.04,dark)
        pane('plain',u,.65,.47,w-1.85,3.08,0x806a56)
        for(const d of [-1,1]){
          pane('lit',u+d*2.03,.72,.68,2.44,2.66,0xc8ac77)
          pane('plain',u+d*2.03,.75,.68,1.81,1.83,0x886855)
          box('anodized',u+d*1.17,.85,.51,.14,.39,3.16,brass)
        }
        pane('plain',u,.74,.45,2.04,3.14,slate)
        box('metal',u,1.19,3.71,w-1.36,1.83,.26,brass)
        pane('plain',u,.68,4.71,w-1.81,6.05,0x72a5b7)
        for(const d of [-1,0,1])pane('anodized',u+d*(w-1.81)*.25,.76,4.74,.11,5.96,brass)
        for(const y of [6.25,7.78,9.32])pane('metal',u,.8,y,w-1.87,.11,grey)
        for(let k=0;k<6;k++)for(const d of [-1,1]){
          const y=13.22+3.06*k
          window(u+d*w*.219,.083,y,2.29,1.97,(k+j)%3?slate:blue)
        }
        box('stone',u,.38,12.39,.64,1.0,18.96,ivory)
      }
      for(let j=0;j<=7;j++){
        const u=L*j/7
        box('stone',u,.64,.13,1.45,1.63,12.66,dark)
        box('stone',u,.55,12.79,1.55,1.53,18.91,ivory)
        box('lit',u,1.46,10.95,.31,.33,1.33,0xfac070)
        for(const d of [-.5,0,.5])pane('plain',u+d,1.35,13.02,.046,18.39,tan)
      }
      for(const h of [31.34,31.99,34.23])box('stone',L/2,.56,h,L+.45,1.91,.35,ivory)
      for(let j=0;j<17;j++)box('lit',(j+.5)*L/17,.11,32.89,2.63,.44,.83,0xe9c38a)
    }
    eaves(s,a,b,35.11,2.52,1.67,i%2?.55:1.15,i%2?green:0xb8803a)
    if(i%2)eaves(s,a,b,31.94,1.59,.72,.59,green)
    box('plain',L/2,-.78,top,L,.89,1.12,sand,roof)
  })
  // Roof towers on all four chamfered corners.
  for(const x of [.71,57.83])for(const z of [-75.24,-18.14]){
    const ring=chamfer(x-6.6,z-6.74,x+6.61,z+6.74,3.89)
    s.extrude('stone',ring,top,1.12,tan,roof)
    edges(ring,(a,b)=>eaves(s,a,b,36.52,1.17,.73,.29))
    s.extrude('louver',disk(x,z,3.68,8),36.45,1.02,grey,roof)
    s.cap('anodized',disk(x,z,3.91,8),37.51,0xc9b99c)
    s.cap('plain',disk(x,z,2.47,16),37.55,dark)
    for(let j=-4;j<=4;j++)s.block('anodized',x+j*.52,z,37.57,.11,4.56,.09,sand,roof)
  }
  edges(well,(a,b)=>s.band('louver',[...a,33.3],[...b,33.3],2.11,grey,roof))
  s.cap('plain',well,33.31,0xcdd3ce)
  // The central glazed grid is framed by grey sloping side lights.
  for(let j=0;j<12;j++)for(let k=0;k<12;k++){
    const x=13.36+2.69*j,z=-62.54+k*2.68
    const pts=rect(x,z,x+2.55,z+2.54).map(v=>[...v,33.41])
    for(let i=0;i<4;i++)s.face('plain',[pts[i],pts[(i+1)%4],[x+1.275,z+1.27,34.43]],[0xc5d1d6,0x929ea1,0xa3b2b8,0xdde4e4][i],roof)
  }
  for(let j=0;j<=12;j++){
    s.block('metal',29.42,-62.62+j*2.68,33.47,32.56,.14,.14,white,roof)
    s.block('metal',13.26+j*2.69,-46.55,33.47,.14,32.49,.14,white,roof)
  }
  const a=[-9.02,-79.74],b=[-3.15,-85.54],f=elevation(s,b,a)
  f.box('stone',f.L/2,2.41,4.72,10.92,6.03,1.15,dark)
  f.box('plain',f.L/2,1.51,.17,7.93,1.13,4.59,dark)
  for(let j=-2;j<=2;j++){
    const u=f.L/2+j*1.43
    f.pane('lit',u,2.12,.33,1.33,3.88,j%2?0xdba457:0xf4cd86)
    f.pane('plain',u,2.15,.47,1.21,2.49,j%2?0x886d50:0x5a4733)
    f.box('metal',u+.69,2.27,.29,.11,.31,4.38,brass)
  }
  for(let j=0;j<5;j++){
    f.box('granite',f.L/2,5.2+j*.4,.2,9.72,.56,(5-j)*.098,cream,ground)
    f.box('lit',f.L/2,2.81+j*.55,4.53,7.62,.2,.17,0xfddfa4)
  }
  for(const d of [-1,1])f.box('anodized',f.L/2+4.18*d,5.07,.17,.5,.5,4.66,brass)
  f.box('ceramic',f.L/2,5.52,4.48,8.13,.37,1.97,red)
  for(const h of [4.48,6.36])f.box('anodized',f.L/2,5.75,h,9.37,.25,.14,gold)
  s.band('name',f.p(.79,5.81,4.68),f.p(f.L-.79,5.81,4.68),1.49)
  for(const u of [.48,f.L-.48]){
    f.box('plain',u,5.73,4.49,.57,.19,1.97,green)
    for(let j=0;j<4;j++)f.box('plain',u,5.84,4.69+j*.43,.21,.064,.18,gold)
  }
  // The reception portal extends along the adjoining northern frontage.
  const t=elevation(s,[9.33,-85.11],[-4.1,-85.11])
  t.box('stone',t.L/2,2.51,.19,t.L,5.34,13.71,0x665041)
  t.box('plain',t.L/2,2.52,13.91,t.L+.47,5.69,.81,brass)
  t.box('stone',t.L/2,2.59,14.72,t.L+1.41,6.43,.57,dark)
  t.pane('lit',t.L/2,5.22,.36,t.L-1.66,4.16,0xd5ac6c)
  for(const u of [1.7,4.23,6.72,9.18,11.72])t.box('metal',u,5.32,.3,.19,.21,4.34,brass)
  eaves(s,f.p(-1,3.47,6),f.p(f.L+1,3.47,6),6.58,2.79,.99,.63,green)
  s.cap('granite',[[-23,-95],[-18,-9.1],[2,-8],[2,-87],[68,-87],[68,-95]],.18,0xc3b9af,ground)
  s.block('stone',79.67,-34.57,.12,24.71,49.76,16.15,tan)
  s.cap('plain',rect(68.1,-58.24,91.34,-25.13),16.31,0x46735a,roof)
  for(const z of [-57.72,-41.67,-25.59])s.block('plain',79.78,z,16.34,22.26,.09,0,white,roof)
  for(const x of [68.68,90.92])s.block('plain',x,-41.67,16.34,.09,32.23,0,white,roof)
  plant(s,72.14,-21.39,16.33,6,3)
}

// Across Dengshikou the roof signatures differ strongly. The west
// building wraps a recessed court with a chamfer on the south junction.
// The east rectangle has a centered array of small pyramidal rooflights.
function intersection(s){
  const century=[[-110.8,-158.3],[-111.5,-126.1],[-62.1,-127.3],[-52.5,-136.6],
    [-50.4,-215.1],[-110.7,-215.3],[-111.1,-199.5],[-100.1,-191],[-100.2,-167.2],[-107.2,-158]]
  const court=rect(-93.62,-201.81,-73.48,-166.06)
  const opposite=[[-6.6,-191.6],[-7.4,-127.6],[43.4,-127],[44.3,-190.9]]
  for(const [r,y,material] of [[century,24.8,beige],[opposite,22.71,cream]]){
    const west=r===century
    s.cap('concrete',r,y,west?0xc2b8aa:0xa4a4a2,roof,west?[court]:[])
    edges(r,(a,b,i)=>{
      const {L,window,box,pane}=elevation(s,a,b)
      const n=Math.max(1,Math.round(L/4.08)),w=L/n
      pane('stone',L/2,0,.08,L,y-.08,material)
      pane('plain',L/2,.079,.39,L-.42,4.51,slate)
      if(west&&i===2){
        box('anodized',L/2,1.59,4.26,L,4.76,.55,brass)
        for(const u of [1.03,L-1.03])box('stone',u,3.11,.22,.66,.65,4.08,beige)
      }
      if(!west&&i===0){
        box('stone',L/2,.64,5.06,L+.12,2.09,.73,tan)
        box('metal',L/2,1.74,5.43,L+.34,.39,.22,brass)
      }
      for(let j=0;j<n;j++){
        const u=w*(j+.5)
        box('stone',j*w,.24,.13,.62,.71,y-.65,ivory)
        for(let k=0;k<5;k++){
          const step=(y-5.74)/5
          window(u,.069,5.48+step*k,w*(west?.68:.77),step*.65,(i+j+k)%4?slate:blue)
        }
        for(const d of [-.22,0,.22])pane('anodized',u+d*w,.126,.42,.12,4.52,brass)
      }
      box('stone',L/2,.35,4.86,L+.27,1.12,.47,tan)
      box('stone',L/2,.33,y-.47,L+.46,1.49,.48,ivory)
      box('anodized',L/2,-.12,y,L,.52,.74,grey,roof)
    })
  }
  s.cap('plain',court,6.17,0x7e736a)
  edges(court,(a,b)=>{
    const {L,box,pane}=elevation(s,a,b)
    pane('plain',L/2,0,6.12,L,18.83,slate)
    for(let i=0;i<5;i++)box('stone',L/2,0,6.31+3.75*i,L,.41,.39,cream)
  })
  const tier=chamfer(-106.8,-160.8,-56.63,-131.9,5.3)
  s.extrude('louver',tier,24.81,2.41,sand,roof)
  s.cap('concrete',tier,27.26,0xccc0ac)
  s.block('concrete',-83.41,-144.13,27.33,25.2,10.39,2.43,cream,roof)
  plant(s,-101.41,-211.33,24.82,8,2)
  plant(s,-64.66,-195.38,24.82,3,9)
  plant(s,31.64,-182.16,22.74,3,7)
  s.block('stone',11.78,-183.17,22.74,28.06,11.63,2.07,cream,roof)
  s.block('louver',13.24,-133.35,22.74,25.27,9.06,1.6,grey,roof)
  s.block('anodized',13.24,-133.35,24.34,25.55,9.31,.24,white,roof)
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
    const x=4.42+i*3.41,z=-171.68+j*3.53
    const pts=rect(x,z,x+3.27,z+3.39).map(v=>[...v,22.79])
    for(let k=0;k<4;k++)s.face('plain',[pts[k],pts[(k+1)%4],[x+1.63,z+1.69,24.23]],[slate,blue,grey,white][k],roof)
  }
}

export function buildWfDengshi(ctx){
  const s=apmShop(ctx,dengshiWorld)
  signs(s)
  dynasty(s)
  intersection(s)
  s.finish()
}
