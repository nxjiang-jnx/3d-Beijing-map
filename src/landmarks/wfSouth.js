import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {southWorld} from './wfSouthBounds.js'

// South Wangfujing. The Western site shares a basement, but the serviced
// apartments have a separate three-sided upper volume around a courtyard.
// gardens7/1_0 #4, #5, #264 and #265. Beijing-3 1_1_0 (June and December
// 2025), comparing the roof offset in opposing views before fitting plans.
// Street fronts use the photos below. Heights, rear elevations, fine
// detailing, commercial graphics and apartment fenestration are estimates.
// https://commons.wikimedia.org/wiki/File:WFJ_Xiyue_and_Beijing_Hotel_Block_A_20251002160541.jpg
// https://commons.wikimedia.org/wiki/File:Wangfujing_Street_from_Oriental_Plaza_20251002155933.jpg
// https://commons.wikimedia.org/wiki/File:201611_Wangfujing_Bookstore_exterior.jpg
// https://commons.wikimedia.org/wiki/File:Gongmei_Emporium_(20230313144940).jpg
// https://commons.wikimedia.org/wiki/File:工美大厦.jpg
// https://commons.wikimedia.org/wiki/File:Entrance_of_Gongmei_Emporium_(20220105183226).jpg
// https://www.chinabeijinghotel.com.cn/file/2026/04/24/1777019833174.jpg
const {PI,sin,cos,hypot,atan2}=Math
const roof='roof',ground='ground',building='building'
const azure=0x6f8598,sand=0xa49485,brass=0xbb935d,ivory=0xe5d5be,cream=0xd4c5ae,bronze=0x9d7551,copper=0x916653
const ash=0x74716d,dark=0x423d3b,steel=0xbdc0be
const blue=0x7392a0,sky=0x92a9b4,teal=0x547582,lit=0xf3d994,grey=0x8c8c89
const rect=(x,z,X,Z)=>[[x,z],[X,z],[X,Z],[x,Z]]
const disk=(x,z,r,n=16)=>Array.from({length:n},(_,i)=>[x+r*cos(2*PI*i/n),z+r*sin(2*PI*i/n)])
const edges=(ring,f)=>ring.forEach((a,i)=>f(a,ring[(i+1)%ring.length],i))
function signs(s){
  const cn=['王府井喜悦','王府井书店','工美大厦','北京万豪行政公寓']
  const en=['WFJ XIYUE','WANGFUJING BOOKSTORE','GONGMEI EMPORIUM','MARRIOTT EXECUTIVE APARTMENTS']
  const canvas=document.createElement('canvas')
  canvas.width=1792
  canvas.height=1024
  const g=canvas.getContext('2d')
  g.textAlign='center'
  g.fillStyle='#ffffff'
  for(let i=0;i<cn.length;i++){
    g.font='bold 163px "Noto Serif CJK SC",serif'
    for(let j=0;j<cn[i].length;j++)g.fillText(cn[i][j],1792*(j+.5)/cn[i].length,256*i+153)
    g.font='bold 64px Arial,sans-serif'
    g.fillText(en[i],896,256*i+233,1710)
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  s.material('letter',new T.MeshBasicMaterial({map,side:T.DoubleSide,vertexColors:true,alphaTest:.29}))
}
function side(s,[x,z],[X,Z]){
  const L=hypot(X-x,Z-z),a=(X-x)/L,b=(Z-z)/L
  const p=(u,t,y)=>[x+u*a-t*b,z+u*b+t*a,y]
  const box=(m,u,t,y,w,d,H,c,k)=>s.block(m,...p(u,t,y),w,d,H,c,k,atan2(b,a))
  const face=(m,u,t,y,w,H,c,k)=>s.band(m,p(u-w/2,t,y),p(u+w/2,t,y),H,c,k,w,H)
  const window=(u,t,y,w,H,c,n=2)=>{
    face('anodized',u,t,y-.11,w+.21,H+.19,dark)
    face('plain',u,t+.055,y,w,H,c)
    face('metal',u,t+.095,y+.69*H,w,.092,bronze)
    for(let i=1;i<n;i++)face('anodized',u-w/2+i*w/n,t+.095,y,.084,H,bronze)
    box('stone',u,t+.11,y-.22,w+.38,.43,.15,ivory)
  }
  const name=(i,u,t,y,w,H,c=0xffffff)=>{
    const v=1-i/4
    s.face('letter',[p(u-w/2,t,y),p(u+w/2,t,y),p(u+w/2,t,y+H),p(u-w/2,t,y+H)],c,building,[[0,v-.25],[1,v-.25],[1,v],[0,v]])
  }
  return {L,box,face,window,name,p}
}
function plant(s,x,z,y,n,m){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const a=x+i*3.52,b=z+j*4.17
    s.block('louver',a,b,y,2.91,3.45,1.58,grey,roof)
    s.block('anodized',a,b,y+1.57,3.04,3.58,.13,steel,roof)
    s.cap('plain',disk(a,b,1.23,12),y+1.73,dark)
    for(let k=-2;k<=2;k++)s.block('metal',a+.43*k,b,y+1.75,.073,2.09,0,steel,roof)
  }
}
function vaulted(s,x,z,w,d,h,r,angle=0){
  const p=(i,j,k=0)=>{
    const u=w*i,v=d*j/2
    return [x+u*cos(angle)-v*sin(angle),z+u*sin(angle)+v*cos(angle),h+r*(1-j*j)+k]
  }
  for(let j=0;j<20;j++){
    const a=j/10-1,b=a+.1
    s.face('plain',[p(-.5,a),p(.5,a),p(.5,b),p(-.5,b)],j%4===0?blue:sky,roof)
    for(let k=0;k<=16;k++){
      const u=k/16-.5
      s.face('metal',[p(u,a,.043),p(u,b,.043),p(u+.006,b,.043),p(u+.006,a,.043)],steel,roof)
    }
    for(const d of [-.5,.5])s.face('anodized',[p(d,a),p(d,b),p(d,0,-r-.17)],blue,roof)
  }
}
function retail(f,count,y,c){
  const {L,box,face}=f,w=L/count
  face('plain',L/2,.11,.25,L,y-.33,dark)
  for(let j=0;j<count;j++){
    const u=w*(j+.5)
    box('stone',j*w,.48,.27,.59,1.06,y-.29,c)
    face('plain',u,.23,.48,w-.73,y-1.65,j%3===0?blue:teal)
    if(j%3){
      face('lit',u,.29,.93,w-1.12,y-2.53,[0xd5b794,0xd6cfc1,0xc4a067,0xc69786][j%4])
      for(let i=0;i<3;i++){
        const H=1.34+((j*7+i)%4)*.41
        face('plain',u+(i-1)*w*.19,.32,.97,w*.17,H,[0x765948,0x5c6262,0x8b7064][(i+j)%3])
      }
    }
    for(const d of [-1,0,1])box('metal',u+d*(w/2-.46),.44,.27,.094,.16,y-1.51,bronze)
    box('lit',u,.26,y-.92,w-.74,.33,.124,lit)
  }
  box('anodized',L/2,.75,y-.19,L+.51,1.93,.29,bronze)
}

function residences(s){
  const ring=[[-223.7,258.6],[-223.7,266.7],[-231,266.7],[-230.7,351.4],[-222.8,351.3],[-222.8,360.4],
    [-148.1,360.1],[-148.2,334.5],[-204.1,334.8],[-204.4,280.6],[-149.6,280.5],[-149.6,258.3]]
  s.extrude('stone',ring,.1,29.82,cream)
  s.cap('concrete',ring,29.96,0xcac2b6)
  edges(ring,(a,b,i)=>{
    const f=side(s,a,b),{L,window,box,face}=f,n=Math.max(1,Math.round(L/4.06))
    face('plain',L/2,.08,.32,L,5.31,teal)
    for(let j=0;j<n;j++){
      const u=L*(j+.5)/n,w=L/n
      for(let k=0;k<7;k++)window(u,.084,6.41+k*3.24,w*.62,2.29,(k+j)%3?teal:blue)
      if(j%2===0)box('stone',j*w,.28,.31,.37,.87,28.95,ivory)
    }
    for(const y of [5.66,27.97,29.25])box('stone',L/2,.21,y,L+.38,.91,.39,ivory)
    box('anodized',L/2,.13,29.81,L+.62,1.13,.36,ash,roof)
    if(i===2){
      box('stone',43,1.82,4.7,16.91,5.34,.89,ivory)
      box('plain',43,4.41,4.96,16.26,.4,1.68,dark)
      f.name(3,43,4.68,5.03,14.71,1.5)
      for(const d of [-1,1])box('stone',43+d*6.84,3.58,.21,.91,.81,4.62,ivory)
    }
  })
  // West barrel light and rectangular roof court framed by two wings.
  s.block('concrete',-176.71,307.56,.11,55.21,55.08,7.94,0xb0a79d)
  s.block('granite',-176.71,307.56,8.05,53.94,53.9,.14,0xbbb2a9,ground)
  for(let i=-3;i<=3;i++){
    s.block('plain',-176.71+i*6.71,307.56,8.22,.14,51.88,0,0x998f86,ground)
    s.block('plain',-176.71,307.56+i*6.71,8.22,51.88,.14,0,0x998f86,ground)
  }
  vaulted(s,-217.25,307.48,41.39,19.18,30.08,2.76,PI/2)
  for(const Z of [269.48,345.8]){
    s.block('concrete',-186.93,Z,29.97,53.04,14.28,2.06,0xbeb6ae,roof)
    for(let i=0;i<11;i++)s.block('anodized',-210.33+i*4.75,Z,32.05,.12,14.2,.19,steel,roof)
  }
  plant(s,-225.77,268,29.96,3,3)
  plant(s,-225.87,335.74,29.96,3,3)
}

function joy(s){
  const r=[[-149.5,258.4],[-148.2,360.2],[-51.4,359.6],[-51.4,353.3],[-43.5,353.3],
    [-44.2,263.6],[-52.1,263.7],[-52.1,256.5]]
  const h=32.8
  s.extrude('stone',r,.1,h-.1,0xb49983)
  s.cap('concrete',r,h+.03,0xc6baaa)
  edges(r,(a,b,i)=>{
    const f=side(s,a,b),{L,box,face,window,name}=f
    const n=Math.max(1,Math.round(L/6.41)),w=L/n
    retail(f,n,6.88,copper)
    if(i===4){
      // Post-2024 street face. A suspended screen stands in front of
      // the middle bays, beneath the three unbroken blue glass ribbons.
      face('darkGlass',L/2,.15,6.76,L,25.97,0xd0d0d0)
      for(let j=0;j<n;j++){
        const u=w*(j+.5),screen=j>=5&&j<12
        for(let k=0;k<3;k++){
          const y=22.87+k*3.31
          face('plain',u,.29,y,w-.12,2.86,[0x366488,0x326589,0x437aa2][(j+k)%3])
          for(let m=-3;m<=3;m++)face('anodized',u+m*.86,.34,y,.059,2.91,0x223745)
        }
        if(screen){
          face('plain',u,.34,9.44,w,13.19,0x393934)
          for(let k=-9;k<=9;k++){
            box('anodized',u+k*.32,.62,9.48,.113,.43,13.22,k%2?0xd6c49d:0xbeb194)
          }
          for(let k=0;k<=4;k++)box('anodized',u,.77,9.43+3.28*k,w,.36,.14,steel)
        }else{
          for(let k=-3;k<=3;k++)box('metal',u+k*.88,.53,9.37,.12,.63,13.47,0x322b27)
        }
        box('anodized',u,.65,5.44,w,1.47,3.91,0x343636)
        face('plain',u,1.42,5.63,w-.12,3.59,[0x9f9283,0xbec3be,0x8d9fa5,0xb8b6a0][j%4])
        for(const v of [-1,0,1])face('metal',u+v*1.62,1.46,5.66,.067,3.54,steel)
        box('ceramic',w*j,.5,9.3,.4,1.39,23.52,copper)
      }
      const u=2.5*w
      box('metal',u,.89,9.31,3.31*w,1.38,12.61,0x2f3134)
      face('lit',u,1.62,9.58,w*3.22,12.02,0x566f9a)
      // Abstract display colours, without reproducing a tenant campaign.
      for(let k=0;k<25;k++){
        const v=1.81*sin(k*.29)+1.31*cos(k*.47)
        face('lit',u+(k-12)*.81,1.65,9.62,.81,5.24+v,0x39455f)
        face('lit',u+(k-12)*.81,1.68,9.62,.81,3.91+v,0xb88157)
      }
      name(0,u,1.74,15.31,13.97,3.73)
      box('metal',u,1.43,5.14,3.43*w,3.76,.61,dark)
      for(let k=-4;k<=4;k++)box('metal',u+k*2.24,1.58,.31,.23,.59,4.91,bronze)
      name(0,1.83*w,.57,29.43,12.31,2.64,0xf7f5ee)
    }else{
      for(let j=0;j<n;j++){
        const u=w*(j+.5)
        for(let k=0;k<5;k++)window(u,.114,7.59+k*4.44,w*.72,3.13,j%3?teal:blue,3)
        box('stone',w*j,.33,6.74,.83,1.14,24.3,copper)
      }
    }
    if(i!==4)for(const y of [28.97,31.29,32.34])box('stone',L/2,.27,y,L+.71,1.27,.52,0xa58570)
    box('metal',L/2,-.16,h,L,.49,.82,grey,roof)
  })
  for(const [x,z,w,d,H] of [[-130,305,21,59,2.21],[-96,264,62,9.27,1.58],[-86,305,41.21,27.44,1.74],[-94,347,93,9.58,1.72]]){
    s.block('louver',x,z,h+.072,w,d,H,sand,roof)
    s.block('concrete',x,z,h+H+.08,w+.25,d+.29,.21,0xd1c6b8,roof)
  }
  vaulted(s,-95.53,307.48,25.71,15.82,h+2.1,2.51)
  for(const v of [-1,1])plant(s,-133.18,304+v*32,h+2.57,4,2)
  plant(s,-59.8,268,h+.13,3,18)
  plant(s,-108,273,h+.11,8,2)
  for(const d of [-1,1])for(let i=0;i<8;i++){
    s.block('metal',-120.8,307.48+18*d+i*1.47,h+2.57,12.92,.37,.48,steel,roof)
  }
  s.cap('granite',[[-60,244],[-34,244],[-34,371],[-61,371],[-62,357],[-46,357],[-46,257],[-60,257]],.224,0xbcb7ab,ground)
}

// The 130 m bookstore parcel contains two distinct roof systems.
// Preserve the narrow division between the stepped street wing and
// the mechanical block with its longitudinal ridge light.
function book(s){
  const x=7.42,z=252.98,X=137.63,Z=288.46,split=61.12,h=37.8
  s.block('stone',(x+split)/2,(z+Z)/2,.09,split-x,Z-z,h-.09,cream)
  s.block('stone',(X+split)/2,(z+Z)/2,.14,X-split,Z-z,h-2.24,0xc0ae91)
  const f=side(s,[x,z],[x,Z]),u=f.L/2
  // Eight bays, with a convex centre and two display panels flanking
  // the entrance. The original photo does not determine today's posters.
  const bay=f.L/8
  f.face('plain',u,.08,.36,f.L,4.99,0x3b3837)
  for(let k=-3;k<=3;k++){
    f.face('glass',u+1.47*k,.19,.56,1.36,4.54)
    f.box('metal',u+1.47*k-.73,.32,.55,.1,.17,4.59,steel)
    f.box('anodized',u+1.47*k,.39,.71,1.35,.21,.35,ash)
  }
  for(let k=0;k<8;k++){
    const a=bay*(k+.5)
    for(const [y,H] of [[5.19,25.61],[31.61,5.41]]){
      f.face('plain',a,.09,y,bay-.88,H,0x99afb4)
      for(let i=-1;i<=1;i++)f.face('metal',a+i*.9,.17,y,.034,H,0x797977)
      for(let i=1;i<H/.97;i++)f.face('metal',a,.18,y+i*.97,bay-.87,.04,0x707673)
    }
  }
  f.box('stone',u,.35,4.95,13.88,.78,26.29,0xb9aa97)
  for(let i=0;i<20;i++){
    const arc=(theta,y)=>f.p(u+14.8*sin(theta),.87+14.8*(cos(theta)-cos(.45)),y)
    const a=(i-10)*.045,b=a+.045,A=arc(a,5.3),B=arc(b,5.3)
    s.band('glass',A,B,25.51,0xfafafa)
    s.band('metal',[A[0]-.033,A[1],A[2]],[A[0]-.033,A[1]+.053,A[2]],25.57,steel)
    for(let j=0;j<26;j++){
      const C=arc(a,5.31+j*.996),D=arc(b,5.31+j*.996)
      s.band('anodized',[C[0]-.037,C[1],C[2]],[D[0]-.037,D[1],D[2]],.054,steel)
    }
  }
  for(const d of [-1,1]){
    const v=u+d*12.23
    f.box('metal',v,.32,5.61,10.1,.67,17.92,ash)
    f.face('lit',v,.68,5.81,9.78,17.52,0xc2d2d2)
    for(let i=0;i<21;i++){
      const q=1.63*Math.sin(.26*i)+1.1*Math.sin(.61*i)
      f.face('lit',v+(i-10)*.46,.73,5.88,.47,5.33+q,0x4f7387)
      f.face('lit',v+(i-10)*.46,.76,5.89,.47,4.25+q,0x395261)
    }
    for(let j=0;j<5;j++)f.face('lit',v,.76,19.87-j*.51,5.34-j*.55,.177,0xb35c4b)
    f.box('stone',v,.24,.22,11.21,.64,5.38,cream)
    f.face('glass',v,.59,.83,7.95,3.65)
    f.box('stone',u+5.85*d,1.17,.29,1.15,2.58,5.14,cream)
  }
  f.box('anodized',u,1.82,5.05,13.52,2.34,.37,steel)
  f.box('plain',u,2.54,5.45,14.2,.34,3.93,0xabc0c4)
  f.name(1,u,2.76,5.61,13.99,3.57,0xa3221d)
  for(let j=0;j<6;j++)
    f.box('granite',u,.84+j*.49,.17,13.22,.52,(6-j)*.11,cream,ground)
  for(const [a,b,top] of [[[x,Z],[split,Z],h],[[split,Z],[X,Z],h-2.1],[[X,Z],[X,z],h-2.1],
    [[X,z],[split,z],h-2.1],[[split,z],[x,z],h]]){
    const e=side(s,a,b),n=Math.round(e.L/4.74),w=e.L/n
    for(let i=0;i<n;i++){
      const v=(i+.5)*w
      for(let j=0;j<7;j++)e.window(v,.077,5.76+j*3.74,w*.68,2.39,i%3?teal:blue,3)
      if(i%2===0)e.box('stone',v-w/2,.25,.49,.58,.66,top-1.29,ivory)
    }
    for(const y of [4.52,top-2.74,top-.61])e.box('stone',e.L/2,.41,y,e.L,.98,.44,ivory)
    e.face('plain',e.L/2,.08,.34,e.L-.12,4.05,azure)
  }
  s.cap('concrete',rect(x,z,split,Z),h+.04,0xb0a594)
  s.cap('concrete',rect(split,z,X,Z),h-2.06,0xbab4a6)
  const frame=[[8.14,253.37],[59.11,253.37],[59.11,287.8],[8.14,287.8],[8.14,279.53],
    [48.74,279.53],[48.74,261.69],[8.14,261.69]]
  s.extrude('louver',frame,h+.09,1.93,0x776e66,roof)
  s.cap('plain',frame,h+2.07,0x665f56)
  for(let j=0;j<4;j++){
    const q=266.31+j*3.28
    s.block('metal',20.24,q,h+.12,14.86,1.76,.78,grey,roof)
    s.block('anodized',35.1,q,h+.12,12.25,1.72,.73,steel,roof)
  }
  s.block('louver',92.91,270.49,h-2.01,52.18,20.44,2.72,grey,roof)
  s.block('plain',92.91,270.49,h+.74,52.31,20.6,.14,cream,roof)
  vaulted(s,96.73,270.19,31.26,8.72,h+.91,2.01)
  plant(s,122.03,257.44,h-2,4,7)
  for(const y of [255.88,285.47])plant(s,65.41,y,h-2.02,14,1)
  s.cap('granite',rect(-11.93,247.21,9.82,291.07),.21,0xbcb9b2,ground)
}

// Ridged tile caps around the front pavilion and the narrow open
// equipment wells. The two projecting tiers are distinct roof meshes.
function hip(s,x,z,y,w,d,rise,c){
  const base=rect(x-w/2,z-d/2,x+w/2,z+d/2)
  const top=rect(x-w*.127,z-d*.117,x+w*.127,z+d*.117)
  for(let i=0;i<4;i++){
    const j=(i+1)%4,n=Math.ceil(hypot(base[i][0]-base[j][0],base[i][1]-base[j][1])/.51)
    const p=(u,v,h=0)=>{
      const q=k=>(1-v)*(base[i][k]*(1-u)+base[j][k]*u)+v*(top[i][k]*(1-u)+top[j][k]*u)
      return [q(0),q(1),y+rise*v*v+.84*(2*u-1)**8*(1-v)+h]
    }
    for(let k=0;k<n;k++){
      const a=k/n,b=(k+1)/n
      for(let l=0;l<5;l++){
        const u=l/5,v=(l+1)/5
        s.face('ceramic',[p(a,u),p(a,v),p(b,v),p(b,u)],k%3?c:0x564c42,roof)
      }
      s.face('anodized',[p(a,0),p(b,0),p(b,0,-.23),p(a,0,-.23)],brass,roof)
      s.face('plain',[p(a,0,-.23),p(b,0,-.23),p(b,1,-rise-.35),p(a,1,-rise-.35)],0x596454,roof)
    }
  }
  s.cap('ceramic',top,y+rise+.02,c)
}
function arts(s){
  const r=[[-1.06,178.89],[-1,233.72],[35.31,233.72],[35.31,227.36],[55.08,227.36],[55,178.73]]
  const h=37.8
  s.extrude('stone',r,.13,h-.13,0xe6dbca)
  s.cap('concrete',r,h+.04,0xb6aba0)
  edges(r,(a,b,i)=>{
    const f=side(s,a,b),{L,box,face}=f,n=Math.max(1,Math.round(L/4.62)),w=L/n
    const u=L/2
    retail(f,n,5.17,dark)
    for(let j=0;j<n;j++){
      const v=(j+.5)*w
      for(let k=0;k<3;k++){
        if(i===0&&j>=4&&j<=7&&k===0)continue
        const y=6.41+k*4.3
        face('plain',v,.075,y,w*.74,2.52,0x35474b)
        face('glass',v,.113,y+.11,w*.71,2.31)
        for(const e of [-1,1])face('metal',v+e*w*.112,.18,y,.065,2.52,dark)
      }
    }
    // Four rows of six slim punched openings on either side of the tower.
    for(const d of [-1,1])for(let j=0;j<Math.max(1,Math.round(L/9.15));j++){
      const v=u+d*(.195*L+j*3.17)
      if(v<1||v>L-1)continue
      for(let k=0;k<4;k++){
        const y=19.7+k*4.28,H=k>1?2.05:2.66
        face('plain',v,.06,y,1.84,H,0x3b4140)
        face('glass',v,.14,y+.09,1.63,H-.17)
        face('metal',v,.18,y,.084,H,steel)
      }
    }
    box('anodized',u,.14,h,L+.22,.58,.48,grey,roof)
    if(i===0){
      for(const d of [-1,1])for(let j=0;j<4;j++){
        const v=u+d*w*(2+j)
        box('anodized',v,.34,9.18,.93,1.08,9.43,0x594440)
        box('lit',v,.94,9.68,.63,.28,7.14,0xe4cfa2)
        box('lit',v,1.02,17.31,.68,.41,1.02,0xf2ddbe)
      }
      for(const [width,y,H,t] of [[11.51,17.97,4.31,1.34],[12.93,22.18,15.59,2.96]]){
        const pts=[[u-width/2-1.87,.1],[u-width/2,t],[u+width/2,t],[u+width/2+1.87,.1]]
        for(let j=0;j<3;j++){
          const [U,T]=pts[j],[V,W]=pts[j+1]
          const a=f.p(U,T,y),b=f.p(V,W,y)
          const count=j===1?8:2
          s.band('plain',a,b,H,j===1?0x4d7778:0x79a392)
          for(let k=j===0?0:1;k<=count;k++){
            const t=k/count
            box('anodized',U+(V-U)*t,T+(W-T)*t+.05,y,(k===0||k===count) ? .24 : .079,.19,H,steel)
          }
          for(let k=0;k<=Math.floor(H/1.36);k++){
            const h=y+k*1.36
            s.band('metal',f.p(U,T+.09,h),f.p(V,W+.09,h),.09,steel)
          }
        }
        box('anodized',u,t/2,y-.27,width+.15,t+.25,.29,0x635747)
      }
      f.name(2,u,.46,5.54,15.83,3.78,0x986c29)
      box('metal',u,1.23,4.54,20.73,3.24,.56,brass)
      box('plain',u,2.93,4.22,20.51,.23,.94,0x396183)
      for(let j=-4;j<=4;j++)box('metal',u+2.18*j,.98,.31,.15,.84,3.96,brass)
      for(let j=0;j<4;j++)box('granite',u,1.56+j*.41,.17,19.78,.43,(4-j)*.14,0x97846f,ground)
    }else if(i===1){
      box('anodized',11.78,.51,13.85,22.08,1.14,15.81,0x343330)
      face('plain',11.78,1.13,14.22,21.51,15.11,0x393b3d)
      box('anodized',11.78,.34,9.08,21.87,.92,4.11,0x272e38)
    }
  })
  // Three stacked eaves over the faceted glass crown. Narrow tile caps
  // are distinct from the mechanical wells further east.
  for(let i=0;i<3;i++){
    const y=h+.49+i*2.55
    s.block('stone',5.24,206.18,y-.43,12.26-i*1.27,14.21-i*1.21,2.42,0x564940,roof)
    hip(s,5.24,206.18,y+.64,19.23-i*2.36,21.52-i*2.51,2.75,0x413d37)
  }
  s.block('metal',5.24,206.18,h+8.61,1.24,1.24,1.24,bronze,roof)
  for(const z of [184.94,227.45])hip(s,8.06,z,h+.65,17.82,11.89,1.63,0x45413a)
  const centre=rect(18.81,181.78,37.32,225.03)
  const wells=[rect(21.09,185.39,25.76,222.43),rect(28.38,185.39,33.06,222.43)]
  s.extrude('stone',centre,h+.08,3.15,cream,roof,wells)
  for(const r of wells){
    s.cap('plain',r,h+.1,dark)
    plant(s,r[0][0]+2.07,188.01,h+.16,1,8)
  }
  s.block('louver',44.96,202.78,h+.08,11.97,26.35,1.38,grey,roof)
  s.block('plain',44.96,202.78,h+1.49,12.2,26.66,.16,0xe8e8de,roof)
  s.cap('granite',rect(-18,177.26,3.35,236.54),.21,0xbeb9b1,ground)
}

export function buildWfSouth(ctx){
  const s=apmShop(ctx,southWorld)
  signs(s)
  residences(s)
  joy(s)
  book(s)
  arts(s)
  s.finish()
}
