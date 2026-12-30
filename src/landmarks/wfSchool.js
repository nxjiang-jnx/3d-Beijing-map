import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {schoolPlans as plans} from './wfSchoolBounds.js'
import {line,winding,equipment} from './wfUnion.js'
import {streetRange} from './wfPress.js'

// Dengshikou Primary School and the residential lanes on both sides
// of the theatre. Roof geometry follows the June and December 2025
// Beijing-3 scenes. Heights, window spacing, door and plaque locations
// under the tree canopy are approximate. Features narrower than a few
// metres are frequently wall returns, not enclosed homes.
// https://www.openstreetmap.org/way/479455921
// https://www.openstreetmap.org/way/398697588
// https://www.openstreetmap.org/way/793512966
// https://www.openstreetmap.org/way/1009207132
// https://www.openstreetmap.org/way/1009207133
// https://www.openstreetmap.org/way/1009207134
// https://www.openstreetmap.org/way/1009207135
const {PI,sin,cos,hypot}=Math
const roof='roof',ground='ground',wall='wall'
const pale=0xe1d6c5,cream=0xd5c9b5,stone=0xbba999,grey=0x928b84,granite=0xb4aea1
const steel=0x90979b,iron=0x3e4443,coal=0x363735,glass=0xbdd0d4,red=0x873b32
const green=0x667b4f,oak=0x865342,slate=0x686766,blue=0x778d9a
const tiles=[0x6b6b6a,0x797876,0x666564,0x7e756c,0x6c6d6f,0x777372]
const bricks=[0xa59c8c,0xb3a396,0x918880,0x998c80,0xbda991,0x9d9288]
const mix=(a,b,t)=>a.map((x,i)=>x*(1-t)+b[i]*t)
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
function lettering(s){
  const c=document.createElement('canvas')
  c.width=1024;c.height=512
  const p=c.getContext('2d')
  p.font='bold 178px "Noto Serif CJK SC",serif'
  p.textBaseline='middle';p.textAlign='center'
  p.fillStyle='#e4ca88'
  p.fillText('灯 市 口 小 学',512,128,996)
  p.font='bold 142px "Noto Sans CJK SC",sans-serif'
  p.fillStyle='#2a578e'
  p.fillText('全家 FamilyMart',512,384,988)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  s.material('schoolLabels',new T.MeshBasicMaterial({map,alphaTest:.22,transparent:true,side:T.DoubleSide,depthWrite:false}))
  return (e,id,u,t,h,w,H)=>{
    const v=1-id*.5
    s.face('schoolLabels',[e.p(u-w/2,t,h),e.p(u+w/2,t,h),e.p(u+w/2,t,h+H),e.p(u-w/2,t,h+H)],0xffffff,'building',
      [[0,v-.5],[1,v-.5],[1,v],[0,v]])
  }
}

function school(s,title){
  const r=plans[890],H=15.73
  s.extrude('stone',r,.14,H-.16,0xbda48d)
  s.cap('concrete',r,H,0xa8998a)
  const dir=winding(r)
  for(let i=0;i<r.length;i++){
    const e=line(s,r[i],r[(i+1)%r.length],dir)
    const {l,box,pane}=e,n=Math.max(2,Math.round(l/4.57)),pitch=l/n
    box('granite',l*.5,.13,.22,l,.53,1.06,grey)
    for(const y of [4.02,7.71,11.39,15.09]){
      box('granite',l*.5,.21,y,l+.18,.69,.27,cream)
      pane('ceramic',l*.5,.34,y-.28,l,.19,0x865241)
    }
    for(let j=0;j<n;j++){
      const u=(j+.5)*pitch
      box('stone',j*pitch,.29,.33,.59,.78,H-.57,pale)
      for(let k=0;k<4;k++){
        const y=1.39+3.68*k
        pane('plain',u,.17,y-.11,pitch-.66,2.37,iron)
        pane('glass',u,.23,y,pitch-.89,2.17,(j+2*k)%4?0xbccfd7:0xd5c9b5)
        for(const f of [-1,0,1])pane('metal',u+f*(pitch-.87)*.25,.28,y,.093,2.15,pale)
        pane('metal',u,.31,y+1.59,pitch-.88,.093,pale)
        box('granite',u,.28,y-.18,pitch-.54,.67,.16,cream)
      }
    }
  }
  const e=line(s,r[7],r[0],-1),{box,pane}=e
  const u=35.63
  box('granite',u,.42,.21,10.17,1.23,4.21,slate)
  for(let j=-3;j<=3;j++){
    pane('darkGlass',u+j*1.24,1.12,.52,1.14,3.32,glass)
    pane('metal',u+j*1.24,1.18,2.94,1.18,.071,steel)
    box('metal',u+j*1.24-.57,1.19,.54,.091,.11,3.24,steel)
    if(Math.abs(j)<3)box('metal',u+j*1.24+.43,1.29,1.38,.068,.091,.82,steel)
  }
  for(let k=0;k<3;k++)box('granite',u,1.68-.21*k,.22+.103*k,11.71-k*.24,3.88-.61*k,.103,granite,ground)
  box('stone',u,1.98,4.12,12.39,4.34,.48,pale)
  box('ceramic',u,4.11,4.19,12.58,.33,1.72,red)
  title(e,0,u,4.32,4.34,8.52,1.41)
  for(const f of [-1,1])box('stone',u+f*5.28,3.51,.24,.47,.47,3.91,cream)
  // Distinctive red barrel roof with five small, evenly spaced cowls.
  const p=(t,v,h=0)=>e.p(t,-8.98+v*9.83,H+2.29*(1-v*v)+h)
  for(let i=0;i<81;i++){
    const a=i*.91-.64,b=a+.91
    for(let k=-4;k<4;k++){
      const v=k/4,V=v+.25
      s.face('metal',[p(a,v),p(b,v),p(b,V),p(a,V)],i%2?0xa45d55:0xaa6358,roof)
      s.face('metal',[p(a,v,.044),p(a+.054,v,.044),p(a+.054,V,.044),p(a,V,.044)],0x834b42,roof)
      if(!i||i===80){
        const t=i?b:a
        s.face('stone',[p(t,v),p(t,V),e.p(t,-8.98+V*9.83,H-.14),e.p(t,-8.98+v*9.83,H-.14)],stone,roof)
      }
    }
  }
  for(let j=0;j<5;j++){
    const t=11.81+j*11.98
    box('metal',t,-6.22,H+1.87,2.78,3.12,.77,pale,roof)
    pane('louver',t,-4.57,H+1.94,2.38,.61,slate,roof)
    for(const f of [-1,1])s.face('anodized',[e.p(t,-8.16,H+3.44),e.p(t,-4.34,H+3.44),
      e.p(t+f*1.61,-4.34,H+2.61),e.p(t+f*1.61,-8.16,H+2.61)],cream,roof)
  }
  equipment(s,266.17,-683.87,H+.13,2)
  // Southern blue-roofed block across the lane. The long upper roof
  // is inset from the perimeter ranges on three sides.
  streetRange(s,plans[839],15.64,4,0xc5b69e,2)
  s.block('stone',270.87,-597.26,15.93,64.18,27.91,2.68,stone,roof)
  s.block('anodized',270.87,-597.26,18.61,64.68,28.41,.31,0x99aab5,roof)
  for(let i=0;i<47;i++)s.block('metal',239.31+i*1.37,-597.27,18.92,.076,28.23,.082,blue,roof)
  for(const f of [-1,1]){
    s.block('metal',270.87,-597.26+14.13*f,18.89,64.76,.21,.48,blue,roof)
    s.block('metal',270.87+f*32.31,-597.26,18.91,.23,28.41,.47,blue,roof)
  }
  equipment(s,280.88,-575.12,15.94,2)
  streetRange(s,plans[835],13.89,4,0xb6aa94,0)
  s.block('concrete',169.74,-580.47,14.23,45.67,11.38,.89,0x9f9483,roof)
  equipment(s,188.61,-581.02,15.15,2)
}

function playground(s){
  s.block('paver',266.03,-637.47,.141,74.26,29.59,.076,0xc5b997,ground)
  for(let i=0;i<5;i++)s.block('granite',231.12+i*4.05,-637.46,.224,.21,29.49,.024,cream,ground)
  s.block('plain',275.71,-636.89,.224,50.72,28.82,.074,0x608783,ground)
  const mark=(x,z,w,d)=>s.block('plain',x,z,.302,w,d,.038,0xece2cb,ground)
  function circle(x,z,r){
    const p=(i,a)=>[x+cos(i*PI/16)*a,z+sin(i*PI/16)*a,.349]
    for(let i=0;i<32;i++)s.face('plain',[p(i,r),p(i+1,r),p(i+1,r-.084),p(i,r-.084)],pale,ground)
  }
  for(let k=0;k<3;k++){
    const x=259.48+k*16.18,z=-637.11
    mark(x,z,14.68,.091)
    circle(x,z,1.78)
    for(const f of [-1,1]){
      mark(x+7.32*f,z,.082,26.94)
      mark(x,z+13.43*f,14.63,.081)
      const Z=z+f*8.18
      s.block('plain',x,z+f*10.81,.299,4.78,5.16,.021,0xb47763,ground)
      circle(x,Z,1.84)
      mark(x,Z,4.89,.093)
      for(const j of [-1,1])mark(x+j*2.42,z+10.84*f,.085,5.38)
      s.block('anodized',x,z+f*13.88,.31,.18,.21,3.15,0x357663,wall)
      s.block('metal',x,z+f*13.17,3.36,.166,1.63,.14,steel,wall)
      s.block('plain',x,z+f*12.39,3.07,1.82,.093,1.13,pale,wall)
      s.block('ceramic',x,z+f*12.11,3.31,.48,.47,.066,red,wall)
    }
  }
  for(let i=0;i<=20;i++){
    const x=228.24+3.77*i
    if(i<3||i>4)s.block('metal',x,-621.81,.21,.11,.12,2.43,iron,wall)
  }
  for(const [x,w] of [[232.17,8.13],[275.19,56.46]]){
    for(const y of [.33,1.52,2.43])s.block('metal',x,-621.83,y,w,.084,.069,iron,wall)
    for(let i=0;i<Math.floor(w/.26);i++)s.block('metal',x-w/2+.26*i,-621.83,.33,.044,.043,2.12,iron,wall)
  }
}

function house(s,r,id){
  // Use each measured quadrilateral directly. In particular the
  // diagonal cottages either side of the service alley are not boxes
  // aligned with the avenue. Both ends of the ridge are independent.
  const long=dist(r[0],r[1])+dist(r[2],r[3])>dist(r[1],r[2])+dist(r[3],r[0])
  const q=long?r:[r[1],r[2],r[3],r[0]]
  const [a,b,c,d]=q,sign=winding(q)
  const A=mix(a,d,.5),B=mix(b,c,.5)
  const L=dist(A,B),D=(dist(a,d)+dist(b,c))*.5
  const h=3.16+(id%6)*.104,R=Math.min(1.91,.228*D)
  const tint=tiles[id%tiles.length],brick=bricks[id%bricks.length],timber=id%3?0x774539:0x685b4c
  s.extrude('stone',q,.16,h-.16,brick)
  const e=line(s,A,B)
  e.box('ceramic',L/2,0,h+R-.09,L+.73,.29,.31,tint,roof)
  for(const [x,y,m] of [[a,d,A],[b,c,B]]){
    s.face('stone',[[...x,h],[...m,h+R],[...y,h]],brick)
    const gate=line(s,x,y,x===a?-sign:sign)
    gate.box('granite',gate.l/2,.043,.17,gate.l,.19,.49,grey)
    gate.box('granite',gate.l/2,.062,h-.28,gate.l+.12,.21,.2,stone)
    if(D>4.3&&id%3===0){
      gate.pane('louver',gate.l*.5,.146,h-.53,.76,.37,iron)
      gate.box('granite',gate.l*.5,.18,h-.66,.94,.31,.1,grey)
    }
  }
  for(const [X,Y,f] of [[a,b,1],[d,c,-1]]){
    const rafter=(u,t,dh=0)=>{
      const P=mix(A,B,u),Q=mix(X,Y,u)
      return [...mix(P,Q,t),h+R*(1-t)*(1-.19*t)+dh]
    }
    const n=Math.ceil(L/.52)
    for(let j=0;j<n;j++){
      const u=j/n,v=(j+1)/n
      for(let i=0;i<2;i++){
        const t=i*.55,T=t+.55
        s.face('ceramic',[rafter(u,t),rafter(v,t),rafter(v,T),rafter(u,T)],tint,roof)
        s.face('ceramic',[rafter(u,t,.042),rafter(u+.14/n,t,.042),rafter(u+.14/n,T,.042),rafter(u,T,.042)],
          tiles[(id+j)%6],roof)
      }
    }
    s.face('ceramic',[rafter(0,1.1),rafter(1,1.1),rafter(1,1.1,-.18),rafter(0,1.1,-.18)],slate,roof)
    const side=line(s,X,Y,sign*f),{l,pane,box}=side
    const count=Math.max(1,Math.round(l/3.6)),pitch=l/count
    const street=side.p(l*.5,1,0)[1]>=side.p(l*.5,0,0)[1]
    box('stone',l*.5,.057,.19,l,.23,.49,grey)
    box('ceramic',l*.5,.073,h-.37,l,.31,.19,timber)
    for(let j=0;j<count;j++){
      const u=(j+.5)*pitch,opening=street&&j===Math.floor((count-1)*.5)
      if(opening){
        const w=Math.min(pitch*.7,1.79)
        box('granite',u,.089,.27,w+.41,.31,2.52,stone)
        for(const d of [-1,1]){
          box('ceramic',u+d*w*.25,.22,.41,w*.47,.12,2.11,timber)
          box('metal',u+d*.12,.322,1.31,.057,.068,.23,0xad884a)
          box('stone',u+d*(w*.5+.13),.19,.26,.17,.37,2.47,cream)
        }
        box('granite',u,.37,.17,w+.43,.86,.24,grey,ground)
        if(id%2)box('ceramic',u,.24,2.63,w+.64,.57,.17,slate,roof)
      }else{
        if(!street&&(j+id)%3===0)continue
        const W=pitch*.69
        pane('plain',u,.071,.87,W+.21,1.82,iron)
        pane('darkGlass',u,.119,.98,W,1.61,0xd4cabe)
        for(const k of [-1,0,1])pane('metal',u+k*W*.247,.166,.98,.061,1.62,timber)
        pane('metal',u,.18,2.09,W,.078,timber)
        box('granite',u,.161,.79,W+.31,.38,.16,stone)
        if(id%4===1)for(const y of [1.19,1.41,1.63])pane('metal',u,.23,y,W+.17,.041,iron)
      }
      if(street)box('ceramic',j*pitch+.16,.12,.19,.16,.28,h-.41,timber)
    }
  }
}

function lanes(s){
  const large=new Set([333,679,713,718,730,733,809,835,839,890])
  const gardens=new Set([668,671,675,677,680,685,716,717,721,785,805,808,822,828,833,836,882])
  const walls=new Set([654,686,711,728,804,813,826,827,869,873,887,888,1103,1104])
  const returns={
    651:[[191.13,-667.91,6.87,4.95]],656:[[204.25,-715.53,5.37,20.69]],
    763:[[89.78,-584.68,6.67,15.55],[97.45,-579.74,8.21,5.71]],
    816:[[68.11,-628.83,7.13,15.61],[76.57,-623.33,9.53,4.81]],
    824:[[124.34,-621.1,21.04,5.76],[117.16,-627.24,4.01,6.03]],
    825:[[125.62,-635.72,4.01,14.39],[129.51,-640.02,3.21,6.11],[132.77,-635.69,3.13,14.39]],
    830:[[142.94,-607.68,16.01,5.91]],
    831:[[166.98,-602.76,19.04,6.07],[172.84,-608.52,7.92,5.26]],
    880:[[269.64,-742.09,5.54,3.43],[273.96,-737.18,2.42,9.21]],
    891:[[231.85,-644.53,3.71,15.37],[234.97,-639.56,1.81,6.16]],
    1008:[[199.32,-669.68,5.05,15.93]]
  }
  for(const [key,r] of Object.entries(plans)){
    const id=Number(key)
    if(large.has(id))continue
    if(gardens.has(id)){
      s.extrude('plain',r,.16,.31,green,'green')
      const sign=winding(r)
      for(let i=0;i<r.length;i++){
        const e=line(s,r[i],r[(i+1)%r.length],sign)
        e.box('granite',e.l/2,0,.17,e.l,.17,.36,grey,ground)
        if(e.l>4.5)e.box('plain',e.l/2,-.39,.46,e.l-.71,.47,.51,0x516846,'green')
      }
    }else if(walls.has(id)){
      const sides=r.map((a,i)=>line(s,a,r[(i+1)%r.length],winding(r)))
      const e=sides.reduce((a,b)=>a.l>b.l?a:b)
      e.box('stone',e.l*.5,-.59,.13,e.l,.46,2.09,grey,wall)
      e.box('ceramic',e.l*.5,-.59,2.22,e.l+.16,.72,.19,slate,roof)
      for(const x of [.27,e.l-.27])e.box('stone',x,-.59,.15,.62,.66,2.37,stone,wall)
    }else if(returns[id]){
      for(const t of returns[id])house(s,rect(...t),id)
    }else{
      if(r.length!==4)throw Error('Missing roof plan '+id)
      house(s,r,id)
    }
  }
  for(const [id,h,n,c,k] of [[333,12.64,3,stone,2],[679,10.66,3,0xa7998a,0],
    [713,12.59,3,0xa28e79,1],[718,12.84,3,0xb4a695,0],[730,12.71,3,0xa79487,3],
    [809,11.52,3,0xab998b,2]])streetRange(s,plans[id],h,n,c,k)
  for(const [x,z,y,n] of [[53.09,-706.68,12.96,3],[109.41,-681.74,11.03,2],[47.48,-601.68,13.24,2],
    [304.16,-796.46,11.94,4],[314.21,-685.71,13.04,2]])equipment(s,x,z,y,n)
  for(const [x,z,w,d] of [[37.12,-686.44,28.76,33.21],[62.19,-660.18,34.17,57.84],
    [107.43,-668.34,44.64,73.72],[146.12,-659.32,32.27,57.18],[87.35,-611.97,48.53,28.87],
    [192.23,-658.31,56.13,58.18],[225.13,-747.21,43.12,81.64],[270.33,-749.37,41.16,81.17],
    [303.36,-746.63,23.23,78.74],[243.21,-709.11,76.61,21.72]]){
    s.block('paver',x,z,.107,w,d,.038,0x9d9384,ground)
  }
  for(const [x,z,w,d] of [[83.91,-614.78,159.42,3.37],[178.39,-649.14,3.24,59.68],
    [90.81,-638.07,58.74,1.71],[29.67,-705.19,4.53,37.29],[190.42,-688.47,92.89,3.62],
    [288.41,-747.23,3.67,94.88],[236.12,-738.22,3.53,94.28],[312.74,-678.11,25.98,2.48]])
    s.block('paver',x,z,.147,w,d,.048,0xb2a694,ground)
  for(const [x,z,w,d] of [[89.62,-674.72,12.44,.43],[152.2,-660.17,17.48,.39],
    [137.23,-642.73,.44,22.61],[144.29,-629.79,19.62,.46],[187.34,-681.9,18.96,.46],
    [154.78,-688.01,24.18,.43],[204.46,-763.38,.39,41.29],[245.74,-761.42,.42,26.84],
    [282.46,-752.32,.51,42.21],[218.82,-754.58,22.05,.42],[254.03,-735.81,18.42,.43]]){
    s.block('stone',x,z,.18,w,d,1.91,grey,wall)
    s.block('ceramic',x,z,2.09,w+.18,d+.21,.14,slate,roof)
  }
}

function westernStreet(s,title){
  const r=plans[733]
  s.extrude('stone',r,.18,4.73,grey)
  s.cap('concrete',r,4.95,0x928b81,roof)
  const e=line(s,r[1],r[2],-1),{l,box,pane}=e
  for(let j=0;j<8;j++){
    const u=(j+.5)*l/8,w=l/8
    box('anodized',u,.13,.29,w-.15,.39,3.13,iron)
    pane('glass',u,.35,.51,w-.31,2.72,glass)
    pane('metal',u,.42,2.69,w-.32,.097,steel)
    if(j===3||j===4){
      box('metal',u,.42,.31,.084,.12,2.54,steel)
      for(const f of [-1,1])box('metal',u+f*.17,.57,1.19,.062,.084,.59,pale)
    }else for(let k=0;k<3;k++){
      box('metal',u,.48,.61+k*.42,w-.43,.16,.057,steel)
      for(let i=0;i<6;i++){
        const v=u+(i-2.5)*.283
        pane('plain',v,.57,.68+k*.42,.231,.26,[0xc9926c,0xddd1a5,0x918665,0x7c9e99][(i+k+j)%4])
      }
    }
  }
  box('anodized',l*.5,.52,3.22,l+.29,1.21,1.39,pale)
  for(const [y,c] of [[4.39,0x338457],[3.21,0x335584]])box('metal',l*.5,1.14,y,l+.27,.091,.216,c)
  title(e,1,l*.5,1.22,3.43,7.88,.94)
  box('granite',l*.5,.81,.15,l+.47,1.89,.19,granite,ground)
  for(const [a,b] of [[r[0],r[1]],[r[2],r[3]],[r[3],r[0]]]){
    const e=line(s,a,b,winding(r))
    e.box('stone',e.l/2,.11,.27,e.l,.33,.68,stone)
    e.box('anodized',e.l/2,.16,4.27,e.l,.45,.36,steel)
    const n=Math.floor(e.l/3.11)
    for(let i=0;i<n;i++){
      const u=(i+.5)*e.l/n
      e.pane('darkGlass',u,.18,1.29,1.98,1.81,glass)
      e.pane('metal',u,.23,1.29,.11,1.79,iron)
      e.pane('metal',u,.25,2.48,2.04,.11,iron)
      e.box('stone',u,.24,1.09,2.33,.52,.19,cream)
    }
  }
  // A separate low L-shaped range west of #713 is visible in both
  // acquisitions. Its exact street facade is obscured by mature trees.
  const west=[[-3.5,-720.11],[19.66,-719.84],[19.33,-707.74],[10.53,-707.81],
    [10.34,-693.14],[-3.77,-693.16]]
  streetRange(s,west,8.08,2,0xa48d7b,0)
  house(s,rect(4.88,-685.63,16.19,8.04),715)
  house(s,rect(47.21,-692.83,13.61,6.94),719)
  house(s,rect(64.43,-692.51,12.78,6.62),721)
  // Courtyard gate on the north side of the lane to the school.
  for(const f of [-1,1]){
    s.block('stone',156.31+f*1.83,-630.17,.21,.64,.69,2.64,grey,wall)
    s.block('ceramic',156.31+f*.79,-630.17,.29,1.48,.29,2.48,red,wall)
    s.block('metal',156.31+f*.24,-629.97,1.36,.19,.087,.14,0xb6904b,wall)
  }
  for(const [x,z,w,d] of [[162.38,-630.18,8.51,.48],[166.71,-634.72,.48,9.58],
    [175.51,-678.11,12.41,.41],[179.16,-672.91,.43,9.85],[94.22,-690.32,11.37,.44],
    [285.75,-709.96,.46,19.26],[264.51,-752.84,.39,14.61],[274.45,-771.74,14.49,.38],
    [232.46,-755.71,.48,20.21],[253.19,-733.22,13.48,.39],[212.71,-742.78,11.07,.43]]){
    s.block('stone',x,z,.19,w,d,2.06,grey,wall)
    s.block('ceramic',x,z,2.25,w+.17,d+.18,.18,slate,roof)
  }
  for(let j=-4;j<=4;j++)s.block('ceramic',156.31+.42*j,-629.61,2.92,.14,.43,.23,tiles[2],roof)
  for(const f of [-1,1]){
    s.block('granite',156.31+1.83*f,-630.01,.21,.76,.93,.51,stone,wall)
    s.block('granite',156.31+1.83*f,-630.01,2.55,.77,.91,.18,pale,wall)
    s.block('ceramic',156.31+.11*f,-629.94,.36,.081,.08,2.29,oak,wall)
  }
  s.block('ceramic',156.31,-630.17,2.77,4.54,1.37,.33,slate,roof)
  s.block('ceramic',156.31,-630.17,3.1,4.86,.51,.26,tiles[2],roof)
  s.block('granite',156.31,-629.51,.19,4.24,1.24,.11,stone,ground)
}

export function buildWfSchool(ctx){
  const s=apmShop(ctx),title=lettering(s)
  school(s,title)
  playground(s)
  lanes(s)
  westernStreet(s,title)
  const trees=[]
  for(const [x,z] of [[-1.23,-669.76],[21.09,-687.21],[49.43,-681.24],[65.12,-675.56],
    [31.08,-655.17],[73.54,-648.14],[82.31,-681.63],[94.69,-700.22],[145.87,-644.46],
    [132.41,-668.32],[171.76,-638.84],[168.54,-664.27],[185.57,-642.41],[190.26,-635.58],
    [196.78,-632.14],[181.58,-664.12],[188.67,-671.85],[222.71,-679.86],[236.11,-676.86],
    [231.84,-778.31],[245.29,-749.62],[249.13,-759.37],[262.27,-767.41],[255.85,-743.66],
    [281.83,-730.61],[287.88,-692.15],[241.81,-742.46],[209.77,-754.12],[318.27,-706.93],
    [253.48,-699.08],[301.27,-770.16],[302.31,-730.21],[79.43,-591.64],[112.29,-588.93]]){
    const r=3.43+.51*sin(x*.31+z*.27)
    trees.push([...s.world(x,z,.23),2.3*r+1.59,r,'broadleaf'])
  }
  for(const id of [668,675,677,685,716,721,785,805,808,833,836]){
    const r=plans[id]
    const [x,z]=r.reduce(([x,z],[X,Z])=>[x+X/r.length,z+Z/r.length],[0,0])
    trees.push([...s.world(x,z,.45),6.27,2.69,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
