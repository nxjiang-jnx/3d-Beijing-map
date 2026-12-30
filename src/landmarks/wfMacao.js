import * as T from 'three'
import {apmShop} from './apmSurface.js'

// 8 Wangfujing East Street. 1_0/166 is the T-shaped upper building in
// 1_0/167, not an additional block rising through the hotel. Beijing-3
// 1_1_0 (2025-06, 2025-12) shows the chamfered south wing, pool light,
// east terrace, patterned plaza and the link across the middle roof.
// http://www.hilton.com.cn/zh-cn/hotel/beijing/hilton-beijing-wangfujing-BJSWFHI/index.html
// https://hilton-wangfujing.beijing-hotels-china.com/en/
// https://www.draemp.gov.mo/
// The hotel has nine levels on OSM. The Liaison Office address uses 16F.
// Floor numbering across the complex, heights and internal returns remain
// uncertain. Fit the fenestration to the exterior view, not postal numbers.
const roof='roof',wall='building',ground='ground'
const {sin,cos,atan2,hypot,PI}=Math
const limestone=0xd9cbb9,warm=0xc6b39d,cornice=0xe8dbc3,frame=0x675948
const bronze=0x957559,umber=0x64564e,graphite=0x393941,slate=0x766e68
const brass=0xc6ae85,glass=0xb4d4e1,red=0xa53c2b,steel=0xb9bab3
const base=15.6,top=40.8
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
const round=(x,z,r,n=16)=>Array.from({length:n},(_,j)=>[x+cos(j*2*PI/n)*r,z+sin(j*2*PI/n)*r])
const loop=(ring,fn)=>ring.forEach((a,i)=>fn(a,ring[(i+1)%ring.length],i))
const chamfer=(x,z,w,d,r)=>[
  [x+r,z],[x+w-r,z],[x+w,z+r],[x+w,z+d-r],
  [x+w-r,z+d],[x+r,z+d],[x,z+d-r],[x,z+r]
]

// Align both the plaza and building to the surveyed north facade.
function local(shop){
  const c=.999658,s=.02615
  const p=([x,z,h])=>[130.91+c*x-s*z,-61.4+s*x+c*z,h]
  return {
    block:(m,x,z,h,w,d,y,col,k,a=0)=>shop.block(m,...p([x,z,h]),w,d,y,col,k,a+.026153),
    face:(m,r,...args)=>shop.face(m,r.map(p),...args),
    band:(m,a,b,...args)=>shop.band(m,p(a),p(b),...args),
    slab:(m,r,...args)=>shop.extrude(m,r.map(v=>p(v).slice(0,2)),...args),
    cap:(m,r,...args)=>shop.cap(m,r.map(v=>p(v).slice(0,2)),...args)
  }
}

function elevation(s,[x,z],[X,Z]){
  const l=hypot(X-x,Z-z),a=(X-x)/l,b=(Z-z)/l
  const p=(u,t,h)=>[x+u*a+t*b,z+u*b-t*a,h]
  const box=(m,u,t,h,w,d,y,c,k)=>s.block(m,...p(u,t,h),w,d,y,c,k,atan2(b,a))
  const pane=(m,u,t,h,w,y,c,k)=>s.band(m,p(u-w/2,t,h),p(u+w/2,t,h),y,c,k,w,y)
  function title(i,u,t,h,w,y){
    const v=1-i*.25
    s.face('mcSigns',[p(u-w/2,t,h),p(u+w/2,t,h),p(u+w/2,t,h+y),p(u-w/2,t,h+y)],
      0xffffff,wall,[[1,v-.25],[0,v-.25],[0,v],[1,v]])
  }
  return {l,box,pane,title}
}

function hotel(s,ring,bays,h,signEdge=-1){
  s.slab('stone',ring,base,h-base-.08,warm)
  s.cap('concrete',ring,h,0xb5b1aa)
  loop(ring,(a,b,i)=>{
    const {l,box,pane,title}=elevation(s,a,b),n=bays[i],w=(l-.72)/n,level=(h-base-1.64)/6
    for(let j=0;j<n;j++){
      const u=.36+w*(j+.5)
      const c=[0xb8d9e7,0xa9bccb,0xe1ecf1,0xc3d8e5][(i+j)%4]
      for(let k=0;k<6;k++){
        const y=base+k*level+.42
        const width=w-.67,H=level-.65
        pane('anodized',u,.064,y-.13,width+.22,H+.23,frame)
        pane('glass',u,.087,y,width,H,c)
        pane('metal',u,.11,y+.81,width,.093,frame)
        for(const f of [-1,1]){
          pane('anodized',u+width*f*.25,.108,y,.081,H,bronze)
          if((j+3*k+i)%7===2)pane('louver',u+width*f*.37,.122,y+.91,width*.21,H-1,0x9b9890)
        }
        box('granite',u,.16,y-.32,w-.26,.42,.19,k%2?warm:slate)
        if((k===0||k===3)&&n>=5&&j%4===1){
          box('stone',u,.43,y-.32,w-.35,1.04,.21,cornice)
          pane('glass',u,.89,y-.12,w-.51,.9,glass)
          box('anodized',u,.89,y+.78,w-.51,.082,.091,bronze)
        }
      }
    }
    for(let j=0;j<=n;j++){
      const u=.36+j*w
      const accent=j%4===0||j===n
      const w0=accent?.72:.42
      box('stone',u,.24,base+.07,w0,accent?.63:.42,h-base-1.13,accent?cornice:limestone)
      if(accent){
        box('granite',u,.42,base+.29,w0+.21,.84,.8,warm)
        box('stone',u,.45,h-2.26,w0+.28,.98,.83,cornice)
        box('anodized',u,.59,base+1.09,.11,.15,h-base-3.38,brass)
      }
    }
    for(const k of [2,4]){
      const y=base+level*k
      box('stone',l/2,.26,y-.17,l+.39,.83,.32,cornice)
      box('metal',l/2,.62,y+.14,l+.48,.16,.14,brass)
    }
    box('stone',l/2,.14,h-1.58,l+.28,.46,.92,cornice,roof)
    box('anodized',l/2,.38,h-.68,l+.49,.96,.22,bronze,roof)
    box('granite',l/2,.49,h-.46,l+.68,1.49,.53,limestone,roof)
    box('anodized',l/2,.3,h+.07,l+.69,1.75,.23,slate,roof)
    box('stone',l/2,-.23,h,l,.47,.61,warm,roof)
    if(i===signEdge){
      box('metal',l*.5,.61,h-1.63,Math.min(15,l),.39,1.47,umber)
      title(0,l*.5,.84,h-1.59,Math.min(10,l*.83),1.32)
    }
  })
}

function lettering(shop){
  const canvas=document.createElement('canvas')
  canvas.width=1024
  canvas.height=512
  const c=canvas.getContext('2d')
  c.fillStyle='#ffe8b8'
  c.textBaseline='middle'
  c.textAlign='center'
  c.font='bold 114px Georgia, serif'
  c.fillText('Hilton',512,64)
  c.font='bold 86px "Noto Sans CJK SC", sans-serif'
  c.fillText('澳 門 中 心',512,192)
  c.font='bold 84px Georgia, serif'
  c.fillText('MACAU CENTER',512,320,977)
  c.font='bold 82px "Noto Sans CJK SC", sans-serif'
  c.fillText('王府井希尔顿酒店',512,448,974)
  const map=new T.CanvasTexture(canvas)
  map.anisotropy=4
  map.colorSpace=T.SRGBColorSpace
  const m=new T.MeshBasicMaterial({map,alphaTest:.18,transparent:true,side:T.DoubleSide,depthWrite:false})
  m.name='澳门中心 · 门楣字'
  shop.material('mcSigns',m)
}

export function buildWfMacao(ctx){
  const shop=apmShop(ctx),s=local(shop)
  lettering(shop)
  const block=[[.3,4],[36.1,4],[48.56,15.9],[55.6,15.9],[60.8,21.1],
    [60.8,58.1],[55.37,63.53],[55.37,80.2],[67.7,86.2],[67.7,108.5],
    [61.5,115.1],[6.8,115.1],[.3,108.6]]
  shops(s,block,{0:[17.9,14,6,1],4:[19.5,13,5.2,2],8:[10.3,13.8,5.9,0],10:[31.6,14.2,3.7,3]})
  const plan=[[11.4,5.5],[35.7,5.5],[35.7,44.1],[40.6,44.1],[40.6,86.2],
    [61.8,86.2],[67.4,91.8],[67.4,108.1],[61.8,113.7],[7,113.7],[1.45,108.15],
    [1.45,89.2],[6.65,84],[6.65,43.85],[11.4,43.85]]
  hotel(s,plan,[5,8,1,9,4,2,4,2,12,2,4,2,9,1,8],top,6)
  roofs(s)
  plaza(s)
  shop.finish()
}

function roofs(s){
  // A lower transverse volume closes the northeast corner of the T.
  const annex=[[35.74,20.6],[53.4,20.6],[57.8,25],[57.8,45],[40.65,45],[40.65,43.99],[35.74,43.99]]
  s.slab('stone',annex,base,15.37,warm)
  loop(annex.slice(0,5),(a,b,i)=>{
    if(i>3)return
    const {l,pane,box}=elevation(s,a,b)
    const n=Math.max(1,Math.round(l/4.3))
    for(let j=0;j<n;j++){
      const u=l*(j+.5)/n
      box('stone',u-l/n*.5,.23,base,.46,.52,15.51,limestone)
      for(let k=0;k<4;k++){
        const y=base+.41+3.7*k
        pane('glass',u,.08,y,l/n-.53,2.84,glass)
        pane('metal',u,.11,y,.096,2.84,bronze)
        box('stone',u,.19,y-.31,l/n,.48,.26,cornice)
      }
    }
    box('stone',l/2,.21,30.65,l,.81,.61,cornice,roof)
  })
  s.block('concrete',47.83,33,30.97,16.82,19.8,.55,0xc7c6bf,roof)
  s.block('glass',49.21,51.31,base,7.52,11.06,1.29,0xd3e7ed,roof)
  for(let j=0;j<7;j++)s.block('metal',45.54+1.22*j,51.31,base+1.29,.084,11.1,.19,steel,roof)
  for(let j=0;j<6;j++)s.block('metal',49.21,45.87+2.16*j,base+1.32,7.69,.096,.18,steel,roof)
  const terrace=chamfer(3.99,87.94,60.79,23.32,5.15)
  s.slab('stone',terrace,top,1.68,warm,roof)
  s.cap('concrete',terrace,top+1.69,0xb0aaa1)
  loop(terrace,(a,b,i)=>{
    const {l,box}=elevation(s,a,b)
    box('anodized',l/2,.28,top+.03,l+.21,.78,.58,slate,roof)
    box('stone',l/2,.18,top+.61,l+.41,.89,.71,cornice,roof)
    box('metal',l/2,.43,top+1.32,l+.59,1.21,.49,i<5?red:umber,roof)
    box('metal',l/2,-.37,top+1.81,l,.13,.45,frame,roof)
  })
  function plant(x,z,h,w,d,H){
    s.block('concrete',x,z,h,w,d,H,0xb9b0a5,roof)
    s.block('granite',x,z,h+H,w+.35,d+.35,.13,0xc6c2ba,roof)
    for(const i of [-1,1])s.block('louver',x+i*w/2,z,h+.26,.18,d*.83,H-.58,slate,roof)
  }
  function units(x,z,h,n,dx,dz){
    for(let i=0;i<n;i++){
      const X=x+dx*i,Z=z+dz*i
      s.block('louver',X,Z,h,3.86,3.69,1.42,steel,roof)
      s.block('metal',X,Z,h+1.42,3.94,3.71,.15,0xe0ded2,roof)
      s.slab('metal',round(X,Z,1.33),h+1.57,.14,graphite,roof)
      for(let t=0;t<4;t++)s.block('metal',X,Z,h+1.71,2.51,.2,.06,steel,roof,t*PI/4)
    }
  }
  plant(23.64,28.59,top,20.95,27.57,2.83)
  plant(30.88,62.44,top,11.4,40.74,2.43)
  plant(15.62,51.61,top,10.3,11.9,2.58)
  units(12.65,62.52,top,5,0,4.36)
  units(18.25,62.52,top,5,0,4.36)
  units(15.99,92.29,top+1.69,5,4.33,0)
  plant(19.48,100.69,top+1.69,13.62,8.75,2.36)
  for(let j=0;j<5;j++)s.slab('metal',round(31+j*5.4,100.15,.75),top+1.69,.75,slate,roof)
  s.cap('plain',rect(47.9,70.62,13.33,18.83),base+.04,0x71835b,'green')
}

function plaza(s){
  const groundRing=[[0,-8],[70,-8],[70,117],[0,117]]
  s.cap('paver',groundRing,.13,0xe4d8c4,ground)
  // Light and dark stone waves on the Jinyu Hutong forecourt.
  for(let j=0;j<28;j++)for(let i=0;i<68;i++){
    const x=i+1.1,z=-6.08+j*2.39
    if((x<34&&z>3)||(x<48&&z>15)||(x<60&&z>20))continue
    const v=(a,d)=>[a,z+.84*sin(.76*a)+d,.15]
    s.face('granite',[v(x,0),v(x+1,0),v(x+1,.68),v(x,.68)],0x92867e,ground)
  }
  s.block('granite',46.5,-2.64,.15,12.1,4.32,.52,slate,ground)
  s.block('glass',46.5,-2.64,.67,11.6,4.05,.92,0xbad3cf,ground)
  for(let i=0;i<7;i++)s.block('anodized',41.1+1.8*i,-2.64,1.59,.069,4.07,.1,steel,ground)
  const median=chamfer(4.81,137.15,42.3,8.23,3.31)
  s.slab('granite',median,.1,.22,steel,ground)
  s.cap('plain',chamfer(5.19,137.53,41.54,7.47,2.91),.33,0x657755,'green')
  for(const f of [-1,1])s.block('stone',25.96,141.19+f*1.77,.34,27.3,.26,.51,limestone,ground)
  s.block('granite',25.96,141.19,.34,27.1,3.28,.18,0x728184,ground)
}

function shops(s,ring,entries){
  s.slab('granite',ring,.05,base-.1,umber)
  s.cap('concrete',ring,base,0xb2ada1)
  loop(ring,(a,b,i)=>{
    const {l,box,pane,title}=elevation(s,a,b),n=Math.max(1,Math.round(l/5.04)),w=l/n
    const entry=entries[i]
    for(let j=0;j<n;j++){
      const u=(j+.5)*w
      for(let f=0;f<3;f++){
        const y=.33+f*5.06
        pane('anodized',u,.044,y,w-.31,4.53,graphite)
        pane(f===0?'glass':'darkGlass',u,.072,y+.18,w-.59,4.14,glass)
        for(const t of [-1,0,1])pane('metal',u+(w-.5)*t/4,.104,y+.18,.082,4.22,bronze)
        pane('anodized',u,.127,y+3.34,w-.51,.096,brass)
        if(f>0&&j%3===1)pane('louver',u,.12,y+.14,w-.62,.87,frame)
      }
      box('granite',j*w,.17,.1,.49,.53,base-.33,slate)
      if(j%2===0)box('lit',j*w,.47,3.42,.13,.08,1.21,0xf6d599)
    }
    for(let j=1;j<4;j++){
      const y=j*5.04
      box('granite',l/2,.23,y-.24,l+.28,.67,.39,slate)
      box('anodized',l/2,.35,y+.15,l+.48,.88,.13,brass)
    }
    if(entry){
      const [u,W,d,id]=entry
      box('metal',u,.37,.16,W,.72,5.07,frame)
      const count=Math.max(4,Math.round(W/1.73))
      for(let j=0;j<count;j++){
        const t=u+((j+.5)/count-.5)*W
        pane('glass',t,.743,.24,W/count-.13,3.87,glass)
        box('metal',t+.27,.81,1.09,.08,.14,1.29,brass)
      }
      box('anodized',u,d/2,4.61,W+1.47,d,.38,bronze)
      box('glass',u,d/2,4.99,W+1.32,d,.12,glass)
      box('metal',u,d,4.5,W+1.53,.29,.96,frame)
      for(const f of [-1,1]){
        box('granite',u+f*W*.45,d-.6,.18,.57,.58,4.43,slate)
        box('lit',u+f*W*.45,d-.27,.92,.12,.096,3.18,0xffcf94)
      }
      for(let k=-4;k<=4;k++)box('lit',u+k*W*.11,d*.54,4.55,.076,d*.74,.07,0xffebcc)
      title(id,u,d+.18,4.54,Math.min(W*.78,8.55),.87)
    }
  })
}

