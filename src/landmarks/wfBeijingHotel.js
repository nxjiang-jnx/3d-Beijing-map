import * as T from 'three'
import {apmShop} from './apmSurface.js'

// East Chang'an Avenue, west to east. Coordinates are local metres on the
// south frontage. gardens7/0_0,1_0 and Beijing-3 1_0_0/1_1_0 (2025-06,
// 2025-12). Roof returns, equipment, heights and small mouldings estimated.
// https://www.grandhotelbeijing.com/hoteloverview.html
// https://www.btg.com.cn/file/2026/05/08/1778227559708.jpg
// https://www.btg.com.cn/file/2026/05/09/1778296256937.jpg
// https://www.beijinghotelnuo.com/
// https://dimg04.c-ctrip.com/images/02017120009dlfpmk0897.jpg
// https://www.chinabeijinghotel.com.cn/file/2026/04/24/1777019833174.jpg
// https://www.chinabeijinghotel.com.cn/file/2026/04/15/1776223991715.png
const {sin,cos,PI,hypot,atan2}=Math
const ivory=0xe7ddca,stone=0xd7c6ac,rose=0xc68d7d,blush=0xe6bca2,brick=0xb58474
const brown=0x725346,bronze=0xb89875,lit=0xffdb9e,grey=0x898884,dark=0x444345
const sky=0x77939e,azure=0x5c7581,teal=0x334e54,silver=0xd8d8d1
const roof='roof',ground='ground',building='building'
const circle=(x,z,r,n=16)=>Array.from({length:n},(_,i)=>[x+r*cos(i*2*PI/n),z+r*sin(i*2*PI/n)])
const rect=(x,z,X,Z)=>[[x,z],[X,z],[X,Z],[x,Z]]
function view(s,x,z,X,Z){
  const L=hypot(X-x,Z-z),a=(X-x)/L,b=(Z-z)/L
  // Rightwards as seen from outside. Positive depth projects outward.
  const p=(u,t,h)=>[x+a*u-b*t,z+b*u+a*t,h]
  const box=(m,u,t,h,w,d,H,c,k)=>s.block(m,...p(u,t,h),w,d,H,c,k,atan2(b,a))
  const face=(m,u,t,h,w,H,c,k)=>s.band(m,p(u-w/2,t,h),p(u+w/2,t,h),H,c,k,w,H)
  const window=(u,t,y,w,h,c=sky,cols=2)=>{
    face('anodized',u,t,y-.08,w+.16,h+.16,dark)
    face('plain',u,t+.036,y,w,h,c)
    face('metal',u,t+.066,y+h*.76,w,.068,bronze)
    for(let i=1;i<cols;i++)face('metal',u+w*(i/cols-.5),t+.066,y,.069,h,bronze)
    box('stone',u,t+.08,y-.16,w+.22,.33,.14,ivory)
  }
  const arch=(u,t,y,w,h,c)=>{
    const r=w/2,Y=y+h-r
    face('plain',u,t,y,w,h-r,c)
    const pt=(j,R)=>p(u+R*cos(j*PI/12),t,Y+R*sin(j*PI/12))
    for(let i=0;i<12;i++){
      s.face('plain',[p(u,t,Y),pt(i,r),pt(i+1,r)],c)
      s.face('stone',[pt(i,r),pt(i,r+.16),pt(i+1,r+.16),pt(i+1,r)],ivory)
    }
    for(const d of [-1,1])box('stone',u+d*(r+.081),t+.05,y,.165,.24,h-r,ivory)
    face('anodized',u,t+.04,Y-.03,w,.092,bronze)
    face('anodized',u,t+.04,y,.092,h,bronze)
  }
  return {L,p,box,face,window,arch}
}
function signs(s){
  const canvas=document.createElement('canvas')
  canvas.width=2048
  canvas.height=1024
  const g=canvas.getContext('2d')
  g.textAlign='center'
  for(const [i,cn,en] of [[0,'北京饭店','BEIJING HOTEL'],[1,'北京饭店诺金','BEIJING HOTEL NUO'],[2,'贵宾楼饭店','GRAND HOTEL BEIJING']]){
    g.fillStyle=i?'#f5d597':'#9e1423'
    g.font='bold 252px KaiTi, "Noto Serif CJK SC", serif'
    for(let j=0;j<cn.length;j++)g.fillText(cn[j],1536*(j+.5)/cn.length,336*i+229)
    g.font='bold 80px Arial, sans-serif'
    g.fillText(en,768,336*i+319,1470)
  }
  g.fillStyle='#81152b'
  g.font='bold 236px KaiTi, "Noto Serif CJK SC", serif'
  Array.from('北京饭店').forEach((ch,i)=>g.fillText(ch,1792,256*i+217))
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  s.material('sign',new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.34}))
}
function plaque(s,i,x,z,y,w,h){
  const l=i===3?.75:0,r=i===3?1:.75,t=i===3?1:1-i*336/1024,b=i===3?0:t-336/1024
  s.face('sign',[[x-w/2,z,y],[x+w/2,z,y],[x+w/2,z,y+h],[x-w/2,z,y+h]],0xffffff,building,[[l,b],[r,b],[r,t],[l,t]])
}
function plant(s,x,z,y,n=3,m=2){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const a=x+i*3.7,b=z+j*4.1
    s.block('louver',a,b,y,2.77,3.54,1.6,grey,roof)
    s.block('anodized',a,b,y+1.61,2.91,3.58,.13,silver,roof)
    s.cap('plain',circle(a,b,1.18),y+1.78,dark)
    for(let f=-2;f<=2;f++)s.block('metal',a+f*.39,b,y+1.8,.084,2.21,0,silver,roof)
  }
}
function rail(s,x,z,y,w,h=.83,k=building){
  s.block('anodized',x,z,y+h,w,.08,.087,bronze,k)
  const n=Math.ceil(w/.47)
  for(let j=0;j<n;j++)s.band('metal',[x+w*((j+.5)/n-.5)-.024,z,y],[x+w*((j+.5)/n-.5)+.024,z,y],h,bronze,k)
}
function trim(s,x,z,y,w,d,c=ivory){
  s.block('stone',x,z,y,w+.61,d+.61,.31,c)
  s.block('anodized',x,z,y+.31,w+.92,d+.95,.14,brown)
  s.block('stone',x,z,y+.45,w+1.21,d+1.25,.23,c)
}
function backRooms(s,x,z,X,Z,h,floors){
  s.block('stone',(x+X)/2,(z+Z)/2,.09,X-x,Z-z,h-.09,stone)
  s.cap('concrete',rect(x,z,X,Z),h+.035,0xb2aaa1)
  for(const a of [[X,z,x,z],[x,z,x,Z],[X,Z,X,z]]){
    const {face,L}=view(s,...a),n=Math.round(L/3.7)
    for(let j=0;j<n;j++)for(let k=0;k<floors;k++){
      const u=L*(j+.5)/n,y=(k+.26)*h/floors
      face('plain',u,.078,y,L*.54/n,h*.56/floors,k%2?azure:sky)
    }
  }
}

// The 1970s east block stands behind a low podium with a sweeping
// south edge. Fourteen balcony rows, two short flanking loggias and
// a glazed recessed top storey are visible in the operator's photograph.
function eastBlock(s){
  const x=309.8,w=110.8,z=126.85,d=33.88,h=11.75,step=3.37,top=h+14*step
  const west=x-w/2,east=x+w/2
  backRooms(s,247.78,76.01,272.58,117.76,20.35,5)
  backRooms(s,348.72,77.18,372.28,118.28,20.47,5)
  backRooms(s,299,85.76,324.21,100.21,25.1,6)
  backRooms(s,303.21,77.2,329.43,84.23,12.39,3)
  s.block('stone',x,107.83,.14,124.12,21.86,13.3,stone)
  const rim=u=>145.09-.0031*u*u
  const apron=[[247.63,117.04],[372.12,117.04]]
  for(let i=0;i<=32;i++){
    const u=62.2*(1-i/16)
    apron.push([x+u,rim(u)])
    if(i===0)continue
    const [a,b]=apron.slice(-2).reverse()
    const {L,face,box}=view(s,...a,...b)
    face('plain',L/2,.08,.48,L*.78,8.34,azure)
    box('stone',.03,.24,.36,.68,.86,8.83,ivory)
    box('anodized',L/2,.27,9.47,L+.09,1.42,.39,grey)
    face('plain',L/2,.19,9.98,L,1.72,0x78969d)
    box('anodized',L/2,.24,11.71,L+.06,.32,.13,silver)
  }
  s.extrude('stone',apron,.07,9.62,stone)
  s.cap('plain',apron,9.73,0x7e969b)
  s.block('stone',x,z-d/2,h-2.05,w,d,top-h+2.05,0xd3b59b)
  const front=view(s,west,z,east,z),L=front.L
  const main=80.6,n=16,bay=main/n
  for(let j=0;j<14;j++){
    const y=h+j*step
    for(let i=0;i<n;i++){
      const u=L/2-main/2+(i+.5)*bay
      front.face('anodized',u,.075,y+.12,bay-.19,step-.2,brown)
      front.window(u,.14,y+.51,bay-.81,2.5,[teal,azure,sky,azure][(j*17+i*11)%4],3)
    }
    for(const side of [-1,1]){
      const a=L/2+side*44.18
      front.window(a,.15,y+.53,6.13,2.35,azure,4)
      front.box('stone',a,.82,y,7.8,2.34,.32,stone)
      front.box('plain',a,1.95,y+.31,7.78,.14,.45,ivory)
      rail(s,a+west,z+1.98,y+.72,7.58,.42)
      for(const t of [49.34,52.55])front.window(L/2+side*t,.09,y+.84,1.73,1.77,azure)
    }
    front.box('stone',L/2,1.31,y,main,2.82,.32,stone)
    front.face('plain',L/2,2.74,y+.05,main,.44,ivory)
    front.box('anodized',L/2,2.67,y+.55,main,.14,.14,bronze)
    rail(s,x,z+2.69,y+.64,main,.46)
    for(const a of [[east,z,east,z-d],[west,z-d,west,z]]){
      const f=view(s,...a)
      f.box('stone',f.L/2,.88,y,f.L,1.89,.3,ivory)
      for(let i=0;i<8;i++){
        const u=f.L*(i+.5)/8
        f.window(u,.071,y+.42,f.L/8-.72,2.48,azure,2)
      }
      f.box('anodized',f.L/2,1.68,y+1.04,f.L,.15,.12,bronze)
    }
    for(let i=0;i<24;i++){
      const u=west+2.42+i*4.61
      s.band('plain',[u-1.46,z-d-.11,y+.55],[u+1.46,z-d-.11,y+.55],2.21,i%3?azure:sky)
    }
  }
  for(let i=0;i<=n;i++)front.box('stone',L/2-main/2+i*bay,1.29,h,.37,2.97,top-h,stone)
  for(const a of [west,east])for(let i=0;i<=8;i++)s.block('stone',a+(a===east?.95:-.95),z-i*d/8,h,2.01,.29,top-h,stone)
  trim(s,x,z-d/2+1.05,top,w+3,d+4)
  s.block('plain',x,z-d/2,top+.68,w-4,d-2,4.43,teal)
  for(let i=0;i<23;i++){
    const u=x-51.56+i*4.69
    s.block('stone',u,z-.83,top+.62,.94,2.61,4.21,stone)
    s.block('metal',u,z-1.91,top+2.51,4.69,.16,.1,bronze)
  }
  trim(s,x,z-d/2,top+4.76,w-1,d+1)
  s.block('concrete',x,z-d/2-2.1,top+5.44,w-8,d-12,.44,0xaba098,roof)
  plant(s,x-8,z-34,top+5.44,5,2)
  // The columned entrance and sign sit forward of the lower glass roof.
  for(let i=0;i<7;i++){
    const u=x-13.41+i*4.47
    s.block('stone',u,153.05,.37,1.22,1.57,10.72,stone)
    s.block('stone',u,153.05,.37,1.7,1.97,.76,ivory)
  }
  s.block('stone',x,146,10.62,29.35,17.48,1.95,stone)
  trim(s,x,146,12.57,30.1,17.98)
  s.block('plain',x,146,13.26,28.44,16.63,.16,grey,roof)
  for(const dir of [-1,1])s.block('anodized',x+dir*7,149.3,13.3,.15,.14,3.8,grey)
  plaque(s,0,x,149.49,13.24,18.91,4.21)
  plaque(s,3,east-1.06,z+.26,39.09,2.05,13.57)
  s.cap('granite',rect(246.4,132.05,376.72,171.4),.221,0xbfb4a8,ground)
  for(let i=0;i<6;i++)s.block('granite',x,154.31+i*.43,.24,31.11,.69,(6-i)*.16,ivory,ground)
}

// The historic middle wing has seven equal upper-floor bays on each
// side of the central axis, two projecting pavilions and an open arcade.
function middle(s){
  const x=123.67,z=137.88,W=63.11,d=20.17,top=34.36
  s.block('stone',x,z-d/2,.06,W,d,top-.06,rose)
  const front=view(s,x-W/2,z,x+W/2,z)
  const w=W/16
  for(let i=0;i<16;i++){
    const u=w*(i+.5),tower=i<2||i>13
    const depth=tower?1.04:.085
    if(tower)front.box('stone',u,.48,.14,w,.99,top+.56,brick)
    for(let j=0;j<4;j++){
      const y=8.73+j*4.04
      front.window(u,depth+.056,y,1.57,2.6,j%2?azure:teal)
      if(!tower||j%2){
        front.box('stone',u,depth+.38,y-.24,2.45,.93,.22,ivory)
        rail(s,x-W/2+u,z+depth+.8,y-.04,2.29,.7)
      }
    }
    front.window(u,depth+.051,25.18,1.65,2.1,teal)
    if(!tower){
      front.arch(u,depth+.08,29.04,2.56,4.29,teal)
      front.box('stone',u-w*.5,.23,28.06,.44,.55,6.01,ivory)
    }
    front.arch(u,depth+.08,1.12,2.53,5.39,azure)
  }
  for(const h of [7.16,23.94,27.74,33.76])trim(s,x,z-d/2+.36,h,W,d+.89)
  s.cap('concrete',rect(x-W/2,z-d,x+W/2,z),top+.09,0xbbb3aa)
  for(const side of [-1,1]){
    const u=x+side*W*7/16
    s.block('stone',u,z-7.41,28.38,8.83,17.07,6.44,rose)
    const t=view(s,u-4.41,z+1.16,u+4.41,z+1.16)
    t.arch(4.41,.08,29.08,3.73,4.39,teal)
    for(const j of [-1,1]){
      t.arch(4.41+j*3.45,.1,29.28,1.14,3.69,azure)
      s.block('stone',u+j*3.91,z+.99,28.26,.52,.63,6.68,ivory)
    }
    trim(s,u,z-7.43,34.78,9.61,17.79)
    s.block('plain',u,z-7.43,35.46,8.39,16.31,.38,grey,roof)
    // Shallow domes over the corner loggias.
    for(let i=0;i<8;i++){
      const a=i/8,b=(i+1)/8
      const pt=(q,j)=>[u+2.5*cos(q*PI/2)*cos(j*PI/12),z-3+2.5*cos(q*PI/2)*sin(j*PI/12),35.85+1.17*sin(q*PI/2)]
      for(let j=0;j<24;j++){
        const verts=[pt(a,j),pt(a,j+1),pt(b,j+1)]
        if(i<7)verts.push(pt(b,j))
        s.face('anodized',verts,silver,roof)
      }
    }
    for(const k of [-1,1])s.extrude('stone',circle(u+k*4.09,z+.91,.28,8),35.46,1.27,ivory,roof)
  }
  for(const u of [-9.3,-5.6,-1.86,1.86,5.6,9.3]){
    s.block('stone',x+u,z+6.23,.85,.97,1.06,10.82,ivory)
    for(const h of [.82,10.88])s.block('stone',x+u,z+6.23,h,1.39,1.39,.71,stone)
  }
  s.block('stone',x,z+3.61,11.49,20.84,7.3,1.39,stone)
  trim(s,x,z+3.61,12.81,20.99,7.36)
  s.block('plain',x,z+7.41,11.62,15.14,.22,1.61,brown)
  plaque(s,1,x,z+7.59,11.67,9.31,1.51)
  for(let i=-2;i<=2;i++)front.window(W*.5+i*3.74,1.21,1.02,2.97,3.98,teal,2)
  s.block('plain',x,z+14.32,.231,12.76,10.22,0,0x456d59,ground)
  s.extrude('granite',circle(x,z+19.92,3.48,32),.19,.71,stone,ground)
  s.cap('plain',circle(x,z+19.92,2.91,32),.96,azure,'water')
  for(let i=0;i<7;i++)s.block('granite',x,z+6.98+i*.44,.19,21.9,.74,.165*(7-i),stone,ground)
  // Tennis court on the rear podium, aligned to the visible north block.
  backRooms(s,90.43,74.16,160.51,117.72,17.11,4)
  s.block('plain',x,95.15,17.21,52.7,29.28,.067,0x95786c,roof)
  s.block('plain',x,95.15,17.3,32.94,15.12,0,0x527b73,roof)
  for(const u of [-16.47,-8.71,8.71,16.47])s.block('plain',x+u,95.15,17.33,.11,15.12,0,ivory,roof)
  for(const v of [-7.56,-5.65,0,5.65,7.56])s.block('plain',x,95.15+v,17.34,32.95,.113,0,ivory,roof)
  s.block('anodized',x,95.15,17.33,.09,16.58,1.18,grey,roof)
  for(const u of [-27.15,27.15])plant(s,x+u,77.91,17.19,1,9)
}

// Lower bays and the Golden Hall occupy different levels of the same
// footprint. Do not extrude the hall through the historic frontage.
function links(s){
  const z=138.83
  for(const [x,X,h,n] of [[60.04,92.11,28.73,7],[155.22,204.8,28.23,11],[204.8,247.48,27.85,10]]){
    const L=X-x,c=(x+X)/2
    s.block('stone',c,z-10.6,.08,L,21.2,h-.08,x<100?brick:blush)
    const f=view(s,x,z,X,z)
    for(let i=0;i<n;i++){
      const u=L*(i+.5)/n
      for(let j=0;j<5;j++)f.window(u,.092,7.81+3.87*j,1.74,2.26,j%3===1?sky:azure)
      f.arch(u,.13,.71,2.68,5.47,azure)
    }
    for(const y of [6.13,17.94,25.74,h-.44])trim(s,c,z-10.6,y,L-.19,21.26,ivory)
    for(const side of [-1,1]){
      const u=c+side*(L/2-3.15)
      s.block('stone',u,z+.35,.24,6.24,1.59,h,rose)
      for(let j=0;j<5;j++)for(const x0 of [-1.29,1.29])f.window(u-x+x0,1.22,7.82+j*3.87,1.49,2.23,teal)
      s.block('stone',u,z+1.81,13.97,6.37,1.78,.42,ivory)
      rail(s,u,z+2.62,14.41,6.33)
    }
    s.cap('concrete',rect(x,z-21.2,X,z),h+.33,0xaba597)
  }
  backRooms(s,160.54,74.91,247.57,117.49,23.55,6)
  s.block('louver',204.1,85.57,23.6,84.49,17.05,3.18,grey,roof)
  s.block('plain',204.1,85.57,26.8,85,17.5,.23,0x9d9b98,roof)
  for(let j=0;j<13;j++)s.block('metal',164.91+j*6.52,85.58,27.03,.14,17.31,.22,silver,roof)
  // Shallow arched skylight over the hall.
  for(let j=0;j<20;j++){
    const q=(u,x)=>[x,94.32+23.18*u,23.67+2.64*sin(PI*u)]
    const a=j/20,b=(j+1)/20
    s.face('plain',[q(a,161),q(a,247),q(b,247),q(b,161)],j%4===0?0x78959b:0x8fa4a6,roof)
    for(let i=0;i<=20;i++){
      const x=161+i*4.29
      const p=(v,x)=>{const pt=q(v,x);pt[2]+=.08;return pt}
      s.face('anodized',[p(a,x),p(b,x),p(b,x+.09),p(a,x+.09)],silver,roof)
    }
  }
  plant(s,199.8,121.41,28.55,2,3)
  s.block('stone',227,131.21,28.19,31.2,9.62,1.94,ivory,roof)
}

function grand(s){
  const x=44.75,z=149.18,L=30.77
  const m=96.88
  s.block('stone',x,94.25,.1,L,109.71,29.42,brick)
  const front=view(s,x-L/2,z,x+L/2,z)
  for(const [a,b] of [[29.36,39.39],[60.14,149.09]]){
    const end=b<100?149.1:39.39,f=view(s,a,b,a,end)
    for(let i=0;i<16;i++){
      const u=(i+.5)*f.L/16
      for(let j=0;j<6;j++){
        const y=6.61+j*3.74
        f.window(u,.09,y,4.96,2.48,j%2?azure:teal,4)
        f.box('stone',u,.44,y-.37,5.51,1.14,.34,ivory)
        f.face('metal',u,.92,y+.26,5.4,.075,brown)
      }
      f.box('stone',u-f.L/32,.38,5.36,.94,1.02,24.11,brick)
      f.box('lit',u,.22,28.77,5.38,.48,.55,lit)
    }
  }
  for(let i=0;i<3;i++){
    const u=(i+.5)*L/3
    for(let j=0;j<6;j++){
      const y=6.65+j*3.71
      front.window(u,.09,y,7.6,2.41,azure,5)
      front.box('stone',u,.48,y-.44,8.07,1.23,.39,ivory)
      rail(s,x+u-L/2,z+1.05,y-.08,7.95,.62)
    }
  }
  trim(s,x,94.25,29.47,L+1.36,110.1)
  s.block('concrete',x,94.25,30.16,L-2.2,107.55,.23,0xb8b3ac,roof)
  for(const v of [51.33,137.33]){
    s.block('stone',x,v,30.38,24.14,19.58,4.41,brick)
    trim(s,x,v,34.68,26.29,21.85)
    s.block('plain',x,v,35.35,23.48,19.1,.47,brown,roof)
    for(const u of [-1,1]){
      s.band('plain',[x+u*12.15,v-6.1,31.24],[x+u*12.15,v+6.1,31.24],2.93,azure)
      s.band('plain',[x-7.95,v+u*9.87,31.21],[x+7.95,v+u*9.87,31.21],2.92,azure)
    }
  }
  plant(s,40.23,65.7,30.4,3,15)
  s.block('stone',75.65,106.14,.11,30.96,62.58,20.43,stone)
  s.extrude('stone',[[61,51.6],[79,51.6],[94.4,74.1],[61,74.1]],.11,18.36,stone)
  // Twin rounded light roofs over the lower connecting volume.
  for(const v of [-1,1]){
    for(let j=0;j<20;j++){
      const p=(u,Z)=>[75.54+7.45*cos(PI*u),Z,20.59+3.99*sin(PI*u)]
      const a=j/20,b=(j+1)/20
      s.face('metal',[p(a,m),p(b,m),p(b,m+19*v),p(a,m+19*v)],silver,roof)
    }
  }
  s.block('stone',x,z+2.28,5.22,25.17,14.31,1.37,stone)
  trim(s,x,z+2.28,6.54,25.43,14.41)
  for(const d of [-1,1])s.block('stone',x+d*10.78,z+7.93,.29,1.38,1.46,5.05,stone)
  front.face('plain',L/2,.16,.33,L-2,4.91,teal)
  s.block('anodized',x,158.62,5.45,16.38,.22,1.08,brown)
  plaque(s,2,x,158.77,5.55,11.97,.93)
  s.cap('granite',rect(16.42,148.32,64.2,170.99),.208,0xc8baaa,ground)
  for(const [a,b] of [[16.72,32.7],[56.77,67.5]]){
    const u=(a+b)/2,w=b-a
    s.block('stone',u,165.14,.21,w,1.29,.72,stone)
    s.block('plain',u,165.14,.93,w,.86,2.81,0xa9402e)
    s.block('stone',u,165.14,3.74,w,1.1,.26,ivory)
    for(const d of [-1,1]){
      s.face('ceramic',[[a,165.14,4.57],[b,165.14,4.57],[b,165.14+d*.96,3.93],[a,165.14+d*.96,3.93]],0xc58e33,roof)
    }
  }
  archway(s,x,165.14)
}

// Four red posts and three upturned roof groups at the hotel entrance.
function archway(s,x,z){
  const red=0x9a3627,paint=0x256955,navy=0x254684,gold=0xe8b757,tile=0xb66c2b
  for(const u of [-12.11,-5.21,5.21,12.11]){
    const y=Math.abs(u)<8?11.33:9.76
    s.block('stone',x+u,z,.15,1.61,1.73,1.32,ivory)
    s.extrude('stone',circle(x+u,z,.87,12),1.44,.39,ivory)
    s.extrude('plain',circle(x+u,z,.45,16),1.79,y-1.79,red)
    for(const d of [.28,.64,2.16])s.extrude('plain',circle(x+u,z,.53),y-d,.16,paint)
  }
  function cap(u,h,w,d){
    for(let j=0;j<20;j++)for(const sign of [1,-1]){
      const p=(i,v,t=0)=>[u+w*(i-.5),z+sign*v*d/2,h+1.17*(1-v)**2+1.15*(2*i-1)**6*(.62+.38*v)+t]
      const a=j/20,b=(j+1)/20
      for(let i=0;i<4;i++){
        const m=i/4,n=m+.25
        s.face('plain',[p(a,m),p(b,m),p(b,n),p(a,n)],j%2?tile:0xcd8537,roof)
      }
      s.face('plain',[p(a,1),p(b,1),p(b,1,-.22),p(a,1,-.22)],gold,roof)
      s.face('plain',[p(a,1,-.22),p(b,1,-.22),p(b,0,-1.41),p(a,0,-1.41)],red,roof)
      if(j%2===0)s.block('anodized',u+w*(a-.5),z+sign*d*.4,h-.35,.17,.66,.18,paint,roof)
    }
  }
  for(const sign of [-1,0,1]){
    const u=x+sign*8.65,w=sign?6.91:10.42,h=sign?9.1:10.62
    s.block('plain',u,z,h-2.89,w,.69,2.97,red)
    for(const y of [h-.45,h-2.61]){
      s.block('plain',u,z,y,w+.6,.94,.45,paint)
      s.block('plain',u,z,y+.17,w+.65,.99,.096,gold)
    }
    for(const t of [-1,1]){
      s.block('plain',u,z+t*.39,h-2.01,w-.99,.23,1.48,navy)
      for(let i=-2;i<=2;i++){
        const r=sign?.31:.47,a=u+i*w/6.7
        s.face('plain',[[a-r,z+t*.53,h-1.28],[a,z+t*.53,h-.97],[a+r,z+t*.53,h-1.28],[a,z+t*.53,h-1.59]],gold)
      }
    }
    cap(u,h,w+2.81,3.22)
    for(let j=0;j<9;j++){
      const a=u+w*(j/8-.5)
      s.block('plain',a,z,h-.06,.24,2.71,.26,paint,roof)
      s.block('plain',a,z,h-.31,.19,2.23,.25,red,roof)
    }
    if(sign)cap(u+sign*2.61,h-2.46,4.3,2.43)
    else for(const dir of [-1,1])cap(u+dir*5.21,h-.67,3.78,3.88)
  }
}
export function buildWfBeijingHotel(ctx){
  const a=cos(.035),b=sin(.035)
  const s=apmShop(ctx,(x,z,y)=>[825+a*x+b*z,y,617-b*x+a*z])
  signs(s)
  s.cap('granite',rect(28.64,136.52,247.53,167.86),.181,0xbeb4a7,ground)
  grand(s)
  middle(s)
  links(s)
  eastBlock(s)
  s.finish()
}
