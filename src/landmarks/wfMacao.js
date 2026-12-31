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
    const v=1-i*.125
    s.face('mcSigns',[p(u-w/2,t,h),p(u+w/2,t,h),p(u+w/2,t,h+y),p(u-w/2,t,h+y)],
      0xffffff,wall,[[1,v-.125],[0,v-.125],[0,v],[1,v]])
  }
  return {l,box,pane,title,p}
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
        pane('hotelGlass',u,.087,y,width,H,c)
        pane('metal',u,.11,y+.81,width,.093,frame)
        for(const f of [-1,1]){
          pane('anodized',u+width*f*.25,.108,y,.081,H,bronze)
          if((j+3*k+i)%7===2)pane('louver',u+width*f*.37,.122,y+.91,width*.21,H-1,0x9b9890)
        }
        box('granite',u,.16,y-.32,w-.26,.42,.19,k%2?warm:slate)
        if(i!==0&&i!==6&&(k===0||k===3)&&n>=5&&j%4===1){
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
  canvas.height=1024
  const c=canvas.getContext('2d')
  c.textBaseline='middle'
  c.textAlign='center'
  const signs=['Hilton','澳 門 中 心','MACAU CENTER','Hilton Beijing Wangfujing',
    'THE WOODS','中健健身集团','茗 茶','STEAK HOUSE']
  signs.forEach((name,i)=>{
    c.fillStyle=i===4?'#433b35':i===3?'#fffcea':'#edc36e'
    c.font='bold '+(i===3?73:96)+'px Georgia, "Noto Sans CJK SC", serif'
    c.fillText(name,512,64+i*128,974)
  })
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
  shops(s,block)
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

// Baidu Maps 2023-01-09, 09002200122301091140277621C and
// 09002200122301091140317591C. The dark sign lintel and recessed
// lobby run behind four fluted piers. The screen spans the centre bay.
// The gilded ribbon is an approximation of the publicly visible outline.
const porphyry=0x5d514d,shadow=0x342e2c,fascia=0x786b68,ink=0x242326
function northLobby(s,front){
  const {box,pane,title,l}=front,u=l/2,pitch=8.91
  for(let i=-1;i<=1;i++){
    const X=u+i*pitch
    box('granite',X,1.68,7.52,pitch,3.44,.64,porphyry)
    pane('darkGlass',X,.167,.27,pitch-.2,7.39,0xa5a19b)
    for(let j=-3;j<=3;j++){
      const x=X+j*1.12
      box('anodized',x,.225,.24,.082,.14,7.21,frame)
      if(j<3&&Math.abs(j+.5)<1.7){
        box('metal',x+.56,.26,.21,1.09,.23,.28,bronze)
        box('metal',x+.56,.26,3.04,1.088,.2,.14,bronze)
        box('metal',x+(j%2?.93:.19),.413,.96,.045,.084,1.43,brass)
      }
    }
    for(const y of [3.19,4.81,6.03])box('metal',X,.24,y,pitch-.48,.17,.123,bronze)
    box('anodized',X,1.79,7.33,pitch-.38,3.16,.18,ink)
    for(let j=-3;j<=3;j++)for(let k=0;k<2;k++)
      box('lit',X+j*.92,1.09+k*1.44,7.28,.178,.175,.059,0xffdfad)
  }
  for(const j of [-1.5,-.5,.5,1.5]){
    const x=u+j*pitch
    box('granite',x,1.76,.19,1.43,3.61,7.52,porphyry)
    box('granite',x,2.01,.12,1.69,3.44,.52,fascia)
    for(let n=-5;n<=5;n++)box('stone',x+n*.106,3.583,.71,.064,.124,6.27,fascia)
    for(const [y,w] of [[.62,1.54],[6.95,1.52],[7.17,1.65],[7.39,1.85]])
      box('granite',x,1.96,y,w,3.53,.17,fascia)
    box('metal',x,3.71,2.71,.12,.31,.47,ink)
    box('lit',x,3.91,2.86,.22,.18,.39,0xd8c8a9)
  }
  for(const y of [7.49,8.04])box('stone',u,1.78,y,pitch*3+2.08,3.95,.22,fascia)
  box('granite',u,3.77,7.28,8.82,.19,1.32,shadow)
  title(1,u,3.88,7.47,5.59,.91)
  box('anodized',u,3.38,8.61,8.32,1.2,4.99,ink)
  pane('plain',u,3.992,8.78,7.99,4.64,0x12141b)
  for(const q of [-1,1])for(const j of [0,1]){
    const x=u+q*(6.56+j*4.49)
    pane('hotelGlass',x,3.53,8.22,4.22,5.42,0xbbd3df)
    for(const v of [-1,1]){
      box('anodized',x+v*1.27,3.61,8.24,.114,.15,5.39,shadow)
      box('granite',x+v*1.96,2.13,8.16,.27,3.14,5.67,porphyry)
    }
    for(const y of [9.67,11.41,12.07])box('metal',x,3.653,y,4.18,.075,.073,frame)
  }
  box('granite',u,1.86,13.63,pitch*3+1.65,3.91,.29,fascia)
  box('anodized',u,1.81,13.92,pitch*3+1.94,4.23,.15,shadow)
  box('hotelGlass',u,1.75,14.07,pitch*3+1.24,3.68,1.32,glass)
  for(let j=-5;j<=5;j++)box('granite',u+j*2.6,3.68,14.08,.43,.37,1.42,porphyry)
  box('stone',u,1.88,15.39,pitch*3+1.98,4.16,.31,fascia,roof)
  const X=18.2,Z=-4.46
  s.slab('granite',round(X,Z,2.13,36),.15,.41,ink,ground)
  s.slab('granite',round(X,Z,1.89,36),.56,.13,shadow,ground)
  for(const k of [0,1]){
    // A pair of faceted, twisting ribbons with raised polished ribs.
    const p=(j,w,r)=>{
      const t=j/33,a=t*PI*1.64+.58+k*PI
      const taper=.12+.88*sin(PI*t)
      const x=1.09*sin(a)+w*.49*taper*cos(a*.7)
      const z=.71*cos(a)+.1*w+r
      return [X+x,Z+z,.68+4.63*t+.15*w*taper]
    }
    for(let j=0;j<33;j++)for(let t=-4;t<4;t++){
      const q=(i,w)=>p(i,w/4,w%2?.066:0)
      s.face('metal',[q(j,t),q(j+1,t),q(j+1,t+1),q(j,t+1)],t%2?0xe7b04f:0xfad578)
    }
  }
}

// South porte-cochère and east glazing, 2017-07-11 panoramas
// 09002200121707111128206912M, 09002200121707111128161102M and
// 09002200121707111128052052M. The ramp screen wraps the chamfer.
function hotelEntrance(s,{l,box,pane,title}){
  const u=l*.572
  box('granite',u,1.47,.14,16.68,2.99,.93,shadow,ground)
  for(let j=0;j<6;j++)
    box('granite',u,5.06-.382*j,.15,11.5-.14*j,.42,.151*(j+1),shadow,ground)
  for(const d of [-1,1]){
    const a=u+d*6.76
    box('granite',a,3.79,.19,2.01,2.58,1.19,shadow)
    box('metal',a,4.23,1.37,1.9,1.63,.15,brass)
    for(let k=-3;k<=3;k++){
      box('plain',a+.22*k,4.23,1.51,.24,1.39,.33+.056*cos(k),0x55623d,'green')
      box('lit',a+.22*k,4.73,1.82,.16,.19,.062,k%2?0xc95a4c:0xe6b954,'green')
    }
    for(const t of [-1,1])box('stone',u+d*2.76,t*.26+.54,1.07,.46,.33,3.49,limestone)
  }
  box('anodized',u,.48,1.07,8.04,.82,3.73,ink)
  for(let i=0;i<6;i++){
    const x=u+(i-2.5)*1.19
    pane('darkGlass',x,.902,1.1,1.116,3.17,glass)
    box('anodized',x,.92,3.68,1.19,.14,.097,bronze)
    box('metal',x+(i%2?-.45:.45),1.006,1.87,.053,.085,1.31,brass)
  }
  // Cantilever with two bright fascia courses, deep grid and downlights.
  box('metal',u,3.74,5.61,21.68,7.49,.36,ink)
  for(const y of [5.42,5.94]){
    const h=y<5.7?.381:.167
    box('anodized',u,7.49,y,21.81,.17,h,steel)
    for(const d of [-1,1])box('anodized',u+d*10.86,3.75,y,.14,7.36,h,steel)
  }
  for(let j=0;j<=14;j++)box('metal',u+(j-7)*1.52,3.77,5.34,.154,7.43,.31,ink)
  for(let j=0;j<=5;j++)box('metal',u,.11+j*1.463,5.32,21.33,.171,.29,ink)
  for(let j=0;j<14;j++)for(let k=0;k<5;k++){
    const x=u+(j-6.5)*1.52,t=.83+k*1.46
    box('stone',x,t,5.59,1.36,1.27,.029,0x887969)
    box('lit',x,t,5.54,.115,.117,.06,0xffefdc)
  }
  title(3,u,7.64,5.44,10.69,.64)
  for(const [a,b] of [[[45.12,115.12],[61.53,115.12]],
    [[61.53,115.12],[67.79,108.56]],[[67.79,108.56],[67.79,86.2]]]){
    const side=elevation(s,a,b),n=Math.round(side.l/1.68)
    side.box('granite',side.l/2,.54,.13,side.l,1.48,.56,ink)
    side.box('glass',side.l/2,.54,3.48,side.l,1.48,.129,glass)
    for(let j=0;j<n;j++){
      const w=side.l/n,x=(j+.5)*w
      side.pane('darkGlass',x,1.29,.69,w-.03,2.82,0xa6bab7)
      side.box('anodized',j*w,1.36,.68,.072,.073,2.81,steel)
      side.box('metal',j*w,.66,3.61,.059,1.52,.065,steel)
    }
    for(const y of [.92,3.34])side.box('metal',side.l/2,1.37,y,side.l,.07,.059,steel)
  }
}

// Street-facing podium. The two low shop windows on the north-east
// return have canvas awnings, while the neighbouring shop signs sit in
// recessed panels. Baidu Maps 2023-01-09, 09002200122301091250300861C
// and 09002200122301091250337431C. Shop tenants may have changed.
function shops(s,ring){
  s.slab('stone',ring,.05,base-.1,porphyry)
  s.cap('concrete',ring,base,0xb2ada1)
  loop(ring,(a,b,i)=>{
    const f=elevation(s,a,b),{l,box,pane,title,p}=f
    const n=i===4?6:i===0?8:Math.max(1,Math.round(l/5.77)),w=l/n
    for(let j=0;j<n;j++){
      const u=(j+.5)*w
      if(i===0&&Math.abs(u-l/2)<13.6)continue
      const awning=i===3||i===2||i===4&&j<=1
      const entrance=i===4&&j===3
      const sign=i===4&&j>1
      const dark=i>=6&&i<=11
      const plinth=i===4?.78:.21
      box('stone',u,.063,.11,w,.31,plinth-.098,shadow)
      pane('darkGlass',u,.227,plinth,w-.29,4.16-plinth,dark?0x747d82:glass)
      for(let k=-2;k<=2;k++){
        const x=u+k*(w-.42)/5
        box('metal',x,.291,plinth,.082,.097,4.24-plinth,awning?0x345646:ink)
        if(awning)box('stone',x,.278,plinth,.87,.072,.78,0xb3b0a7)
      }
      box('metal',u,.314,3.28,w-.22,.12,.095,bronze)
      if(sign){
        box('anodized',u,.21,3.76,w-.42,.31,2.72,ink)
        title(entrance?5:j===2?6:7,u,.396,4.41,w-.98,.87)
      }else{
        pane('hotelGlass',u,.193,4.21,w-.56,2.12,dark?0xd8d3c8:0xc6c7c5)
        if(awning){
          s.face('plain',[p(u-w*.43,1.56,3.66),p(u+w*.43,1.56,3.66),
            p(u+w*.43,.33,4.62),p(u-w*.43,.33,4.62)],0xf0eee2)
          box('stone',u,1.58,3.45,w*.86,.099,.22,0xe6e3d9)
          title(4,u,1.645,3.48,w*.51,.148)
        }
      }
      const H=5.46
      pane('hotelGlass',u,.125,7.01,w-.46,H,0xbccbd6)
      for(const d of [-1,1]){
        box('granite',u+d*w*.312,.267,7.01,.29,.46,H,shadow)
        box('anodized',u+d*w*.175,.16,7.01,.071,.098,H,frame)
      }
      for(const y of [8.69,9.27,10.15])pane('metal',u,.226,y,w-.46,.091,shadow)
      pane('hotelGlass',u,.128,13.18,w-1.01,1.85,0xc0cfd4)
      box('anodized',u,.176,13.18,.08,.1,1.86,frame)
      box('granite',j*w,.24,.11,.64,.63,base-.21,porphyry)
      for(const y of [3.23,5.61,8.38,11.14,14.08])pane('stone',j*w,.572,y,.63,.22,shadow)
    }
    for(const y of [6.49,12.55,15.07]){
      box('granite',l/2,.23,y,l+.21,.67,.29,fascia)
      box('anodized',l/2,.31,y+.29,l+.36,.83,.12,porphyry)
    }
    if(i===0)northLobby(s,f)
    if(i===10)hotelEntrance(s,f)
    if(i===4){
      box('granite',l/2,3.76,.128,l,6.89,.621,porphyry,ground)
      box('stone',l/2,3.83,.752,l,7.03,.029,0xb6b0a2,ground)
      for(let j=0;j<4;j++)box('granite',5.02,8.47-.31*j,.14,7.19,.325,.151*(j+1),fascia,ground)
    }
  })
}
