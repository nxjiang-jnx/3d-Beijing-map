import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {gapPlans} from './wfGapBounds.js'

// Reference photographs (Commons file names, used only as visual evidence)
// Haoyou_Emporium_(20210601093811).jpg, Entrance_of_277_Wangfujing_St_(20210601093824).jpg
// 279-281_Wangfujing_St_(20210601093727).jpg, 283_Wangfujing_St_(20210601093703).jpg,
// 289_Wangfujing_St_(20210601093700).jpg, 王府井吴裕泰.JPG, Wangfujing_Street_20160825-2.jpg.
// Frontage widths and present tenants are approximate. The arch and older shop
// signs reflect these views. Rear building heights inferred from 2025 imagery.
const {sin,cos,PI,atan2,hypot}=Math
const roof='roof',ground='ground',building='building'
const sand=0xd5c5af,cream=0xe3d8c7,stone=0xb7a99a,blue=0x546d7d,ink=0x343239,pewter=0x9c9a94
const red=0x8e3125,wood=0x7f4d35,brass=0xbc9559,tile=0x35584b,gold=0xe1b868
const rect=(x,z,X,Z)=>[[x,z],[x,Z],[X,Z],[X,z]]
function lettering(s){
  const labels=['好友世界商场','王府井小吃街','内联升','京和鹏润工艺品','吴裕泰','东来顺饭庄','WUYUTAI','瑞蚨祥']
  const canvas=document.createElement('canvas')
  canvas.width=1536;canvas.height=1536
  const g=canvas.getContext('2d')
  g.fillStyle='#ffffff'
  g.textAlign='center'
  for(const [i,t] of labels.entries()){
    g.font='bold 160px "Noto Serif CJK SC",serif'
    for(let k=0;k<t.length;k++)g.fillText(t[k],1536*(k+.5)/t.length,192*i+150)
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  s.material('name',new T.MeshBasicMaterial({map,side:T.DoubleSide,vertexColors:true,alphaTest:.35}))
}

// Original, text-free window illustrations. Locations reflect the watch,
// confectionery and tea display boxes in the field photos, not a lease list.
function displays(s){
  const canvas=document.createElement('canvas')
  canvas.width=1536
  canvas.height=1024
  const c=canvas.getContext('2d')
  const fill=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
  const disk=(col,x,y,r)=>{
    c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()
  }
  const gradient=(...stops)=>{
    const g=c.createLinearGradient(0,20,450,510)
    stops.forEach((t,i)=>g.addColorStop(i/(stops.length-1),t))
    return g
  }
  for(let i=0;i<6;i++){
    c.save();c.translate(i%3*512,i<3?0:512)
    const a=['#5c4731','#1c4660','#5d2021','#102b28','#be9a65','#6f4434'][i]
    const b=['#251f1b','#7faec9','#b26759','#869571','#e1ceb0','#ba9877'][i]
    fill(gradient(a,b,a),0,0,512,512)
    if(i===0||i===4){
      const t=i===4?'#c0b6a5':'#af7144'
      fill(t,187,0,138,512)
      for(let j=0;j<16;j++)fill('#3a3023',191,31*j+20,129,3)
      for(const [r,col] of [[159,'#332818'],[154,'#edcd9e'],[142,t],[135,'#fbe6b6'],[131,'#302621']])
        disk(col,256,256,r)
      for(let j=0;j<60;j++)disk('#efbe88',256+115*sin(j*PI/30),256+115*cos(j*PI/30),j%5?2:6)
      c.save();c.translate(256,256);c.rotate(-.91)
      fill('#fff1cf',-4,-101,8,115)
      c.rotate(1.97);fill('#fed996',-5,-86,10,96);c.restore()
      disk('#e7b875',256,256,10)
    }else if(i===3||i===5){
      for(let j=0;j<7;j++){
        const p=9+j*72
        fill('#be9165',p,226-49*sin(j),66,145)
        fill('#663329',p,231-49*sin(j),66,134)
        fill('#e7cd97',p+14,246-49*sin(j),37,88)
        disk('#c2764b',p+32,266-49*sin(j),8)
      }
      fill('#b88865',0,414,512,5)
    }else{
      for(let j=0;j<8;j++)disk(j%2?'#ecbd79':b,22+j*63,280+127*sin(j),47)
      for(let j=0;j<4;j++)fill('#faddaa',0,453+j*6,512,2)
    }
    c.restore()
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  s.material('graphics',new T.MeshBasicMaterial({map,side:T.DoubleSide}))
  s.material('displayWindow',new T.MeshStandardMaterial({
    color:0x9cbacc,roughness:.18,metalness:.19,side:T.DoubleSide,transparent:true,opacity:.29,depthWrite:false
  }))
  // The 2021 photograph shows an idle screen. Dark glass and subtle
  // service joints read as separate panels even with the display off.
  const screen=new T.MeshStandardMaterial({side:T.DoubleSide,metalness:.32,roughness:.28})
  screen.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 screenUV;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n screenUV=uv;')
    shader.fragmentShader='varying vec2 screenUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',
      `#include <color_fragment>
      vec2 q=screenUV*vec2(16.,8.);
      float r=.2+.62*smoothstep(.1,1.1,screenUV.y+.18*screenUV.x);
      vec2 d=abs(fract(q+.5)-.5);
      float seam=1.-smoothstep(.0,.017,min(d.x,d.y));
      float glint=.3+.7*sin(screenUV.x*12.+screenUV.y*9.);
      diffuseColor.rgb*=mix(vec3(.026,.019,.018),vec3(.086,.097,.113),r)
        * (1.-.59*seam)*(.9+.08*glint);`)
  }
  s.material('idle',screen)
}
function front(s,x,d){
  // u increases southward. Both shop rows face the pedestrian street.
  const p=(u,t,y)=>[x+t*d,u,y]
  const box=(m,u,t,y,w,depth,H,c,k)=>s.block(m,...p(u,t,y),depth,w,H,c,k)
  const pane=(m,u,t,y,w,H,c,k)=>s.band(m,p(u+d*w/2,t,y),p(u-d*w/2,t,y),H,c,k)
  const name=(i,u,t,y,w,H,c=0xffffff)=>{
    const v=1-i/8
    s.face('name',[p(u+d*w/2,t,y),p(u-d*w/2,t,y),p(u-d*w/2,t,y+H),p(u+d*w/2,t,y+H)],
      c,building,[[0,v-.125],[1,v-.125],[1,v],[0,v]])
  }
  function poster(i,u,t,y,w,H){
    if(w>H*1.4){
      const c=[0x513e2d,0x264d64,0x6a2a25,0x324c40,0xc7a675,0x79513b][i]
      pane('lit',u,t,y,w,H,c)
      for(const d of [-1,1])for(let j=0;j<6;j++){
        const v=H*.57+j*.21
        if(v<w*.49)pane('anodized',u+d*v,t+.03,y,.064,H,brass)
      }
      t+=.056
      w=H
    }
    const a=i%3/3+.003,b=a+.327,v=i<3?.503:.003
    s.face('graphics',[p(u+d*w/2,t,y),p(u-d*w/2,t,y),p(u-d*w/2,t,y+H),p(u+d*w/2,t,y+H)],
      0xffffff,building,[[a,v],[b,v],[b,v+.494],[a,v+.494]])
  }
  function showcase(u,y,w,H,i){
    const depth=.94
    const c=[0xb68760,0xd6af76,0x8e6b4d,0xc79768][i%4]
    pane('plain',u,.27,y,w,H,0x4a4036)
    for(const d of [-1,1])box('anodized',u+d*(w/2-.08),.62,y,.13,.86,H,ink)
    box('granite',u,.64,y,w,.92,.38,stone)
    box('anodized',u,.64,y+H-.24,w,.91,.24,ink)
    box('lit',u,.77,y+H-.3,w-.24,.12,.072,0xf8d696)
    for(let k=0;k<3;k++){
      const v=y+.44+k*.8
      box('metal',u,.62,v,w-.24,.64,.062,brass)
      box('lit',u,.86,v-.07,w-.31,.096,.061,0xe4b575)
      const n=Math.max(3,Math.round(w/.53))
      for(let j=0;j<n;j++){
        const p=u+(j+.5-n/2)*(w-.35)/n,H=.18+.097*((k+j+i)%4)
        box('plain',p,.57,v+.08,(w-.56)/n,.31,H,(k+j+i)%3?c:0x9c4b40)
        box('lit',p,.74,v+.11,.116,.016,H-.061,0xe9c292)
      }
    }
    pane('displayWindow',u,depth+.09,y+.37,w-.21,H-.54,0xffffff)
    box('anodized',u,1.07,y+.31,.055,.1,H-.35,pewter)
  }
  function door(u,t,y,w,H,c=brass){
    box('metal',u,t,y,w,.22,H,ink)
    pane('glass',u,t+.13,y+.11,w-.28,H-.26)
    for(const i of [-1,0,1])box('anodized',u+i*(w/2-.12),t+.22,y,.11,.26,H,c)
    for(const a of [.12,H-.64])box('anodized',u,t+.21,y+a,w,.21,.11,c)
    for(const a of [-.18,.18])box('metal',u+a,t+.39,y+.84,.056,.19,.87,brass)
    box('lit',u,t+.19,y+H-.2,w-.28,.12,.09,0xffdf9d)
  }
  return {box,pane,p,name,door,poster,showcase}
}
function mass(s,r,h,c,start=0){
  s.extrude('stone',r,.1,h-.1,c)
  s.cap('concrete',r,h+.037,0xa39b91)
  for(let i=0;i<r.length;i++){
    const [x,z]=r[i],[X,Z]=r[(i+1)%r.length]
    const L=hypot(x-X,z-Z),a=atan2(Z-z,X-x)
    s.block('stone',(x+X)/2,(z+Z)/2,h+.04,L,.33,.5,stone,roof,a)
    if(!start||L<3)continue
    const n=Math.max(1,Math.round(L/4.12))
    for(let k=0;k<n;k++)for(let y=start;y<h-2.48;y+=3.75){
      const t=(k+.5)/n,u=x+t*(X-x),v=z+t*(Z-z)
      s.block('plain',u,v,y,2.37,.12,2.07,blue,building,a)
      s.block('metal',u,v,y,.07,.16,2.07,pewter,building,a)
      s.block('stone',u,v,y-.14,2.63,.42,.16,cream,building,a)
    }
  }
}
function ducts(s,x,z,h,n,m){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const u=x+i*2.49,v=z+j*3.12
    s.block('louver',u,v,h,2.02,2.87,1.27,pewter,roof)
    s.block('metal',u,v,h+1.27,2.14,2.98,.14,0xc0c0bc,roof)
    s.cap('plain',Array.from({length:10},(_,k)=>[u+.84*cos(k*PI/5),v+.84*sin(k*PI/5)]),h+1.44,ink)
  }
}

// Concave tile planes with turned-up corners. Individual cover tiles are
// narrow, raised strips. The bargeboards under the eaves are a separate band.
function shelter(s,x,z,h,w,d,H,c=tile){
  const n=Math.ceil(w/.29)
  for(const side of [-1,1]){
    const p=(u,v,dy=0)=>[x+side*d*.5*(1-v),z+w*(u-.5)*(1-.19*v),h+H*v*v+.43*(2*u-1)**8+dy]
    for(let i=0;i<n;i++){
      const a=i/n,b=(i+1)/n
      for(let j=0;j<4;j++){
        const e=j/4,f=(j+1)/4
        s.face('ceramic',[p(a,e),p(a,f),p(b,f),p(b,e)],c,roof)
        s.face('ceramic',[p(a,e,.064),p(a,f,.064),p(a+.31/n,f,.064),p(a+.31/n,e,.064)],0x607968,roof)
      }
      s.face('plain',[p(a,0),p(b,0),p(b,0,-.21),p(a,0,-.21)],brass,roof)
    }
  }
  s.block('ceramic',x,z,h+H,.39,w*.87,.29,c,roof)
  s.block('anodized',x,z,h-.22,d-.29,w-.35,.19,wood,roof)
}
function paifang(s){
  const x=-54.65,z=394.36,f=front(s,x,1)
  for(const d of [-1,1]){
    const v=z+d*4.41
    f.box('granite',v,0,.24,1.51,1.67,1.43,stone)
    for(const h of [.41,1.34,1.66])f.box('stone',v,0,h,1.76,1.84,.18,cream)
    f.box('ceramic',v,0,1.83,.55,.61,6.87,red)
  }
  for(const y of [5.61,7.42]){
    f.box('stone',z,0,y,9.39,.69,.57,0x336870)
    for(const d of [-1,1])f.pane('lit',z,.36,y+.27+d*.23,9.29,.052,gold)
  }
  f.box('anodized',z,.03,6.19,8.21,.44,1.23,0x27435a)
  f.name(1,z,.31,6.25,6.43,1.11,gold)
  for(const [v,y,w] of [[z,10.36,7.51],[z-3.93,8.19,3.52],[z+3.93,8.19,3.52]]){
    f.box('stone',v,0,7.91,w-.86,.58,y-7.9,0x356672)
    for(let j=-3;j<=3;j++){
      f.box('ceramic',v+j*w*.113,0,y-.77,.16,1.11,.73,red)
      f.box('metal',v+j*w*.113,0,y-.43,.32,1.62,.23,brass)
    }
    shelter(s,x,v,y,w,2.43,1.06)
  }
  for(let i=-5;i<=5;i++){
    const v=z+i*.46
    f.box('plain',v,.38,8.26,.18,.24,.79+.21*cos(i),0x4b96aa)
  }
}
function haoyou(s){
  const h=21.07
  mass(s,gapPlans[229],13.53,sand,3.27)
  mass(s,gapPlans[236],15.37,0xb5a695,2.39)
  mass(s,gapPlans[237],h,cream)
  // Rear skylight, lower than the shopfront. Its north and south walls
  // abut the returns of the U-shaped footprint.
  mass(s,rect(-91,336.63,-65.91,373.16),8.3,stone)
  for(let j=0;j<3;j++){
    const z=339.67+6.59*j
    s.block('glass',-77.64,z,8.91,22.5,6.33,.57,0xdddddd,roof)
    for(let i=0;i<=10;i++)s.block('metal',-88.73+2.21*i,z,9.5,.11,6.28,.14,pewter,roof)
  }
  ducts(s,-85,377.51,h+.07,5,2)
  ducts(s,-73,326.01,h+.08,4,2)
  // The lane beneath the gate exposes a stone return on the south.
  for(let i=0;i<7;i++){
    const x=-58.34-i*4.38
    for(let k=0;k<4;k++){
      const y=6.24+3.7*k
      s.block('glass',x,387.22,y,2.31,.72,2.29,0xf3f4f5)
      s.block('stone',x,387.33,y-.13,2.69,.94,.15,sand)
      s.block('metal',x,387.61,y,.08,.09,2.32,pewter)
    }
  }
  // A slightly splayed east wall. The cornice and the central screen
  // project beyond individual five-storey window bays.
  const f=front(s,-56.07,1),{box,pane,door}=f,u=354.76
  box('stone',u,-.43,.29,64.11,1.04,h-.29,0xe5d5c0)
  for(let i=-8;i<=8;i++){
    const v=u+i*3.73,w=Math.abs(i)===7?2.89:1.63
    for(const y of [6.24,9.94,13.62,17.27]){
      pane('plain',v,.18,y,w+.24,2.33,ink)
      pane('glass',v,.22,y+.11,w,2.12)
      box('anodized',v,.27,y+1.73,w,.17,.075,pewter)
      box('stone',v,.26,y-.18,w+.41,.47,.16,sand)
      if(w>2)box('metal',v,.31,y,.096,.14,2.22,pewter)
    }
    if(Math.abs(i)<=1||i===-7||i===6)door(v,.18,.95,3.13,3.45,Math.abs(i)<=1?red:brass)
    else f.showcase(v,.95,3.13,3.42,i+8)
    box('stone',v+1.86,.55,.92,.56,1.28,3.63,cream)
    if(i%3===0)box('stone',v+1.86,.26,.89,.51,.89,h-1.16,cream)
    if(Math.abs(i)>=3){
      box('anodized',v,.44,4.52,3.61,.79,3.84,ink)
      f.poster([3,1,0,2,5,4][(i+8)%6],v,.89,4.68,3.43,3.53)
      box('anodized',v,.71,4.44,3.73,1.49,.14,ink)
      box('lit',v,1.28,4.38,3.38,.19,.056,0xfdd99a)
    }
  }
  for(const y of [16.91,19.99,20.46,21.04])box('stone',u,.24,y,64.42,1.03,.23,sand)
  box('metal',u,1.21,4.25,17.23,2.52,12.58,0x514b4a)
  pane('idle',u,2.52,5.12,16.72,8.47,0xffffff)
  for(const d of [-1,1]){
    box('anodized',u+d*8.28,1.33,.92,.67,2.6,3.61,0x544e4b)
    f.poster(d<0?1:2,u+d*8.28,2.68,1.21,.51,2.97)
    for(let k=0;k<4;k++)box('ceramic',u+d*(1.39+k*1.87),.97,.91,.19,.31,3.54,red)
  }
  for(let k=-3;k<=3;k++)box('lit',u+2.37*k,2.18,4.19,1.61,.18,.09,0xffe8b3)
  pane('anodized',u,2.54,13.84,16.74,2.81,0x858580)
  f.name(0,u,2.61,14.06,14.32,2.33,0xab2020)
  f.name(0,u,2.61,4.31,5.14,.68,0xea624c)
  for(let j=0;j<6;j++)box('granite',u,1.09+j*.4,.22,63.92,.42,.136*(6-j),0x956856,ground)
  paifang(s)
}

function lowShops(s){
  // 279-281 has a continuous sign. The shops further south have their
  // own narrow stone portals. Preserve the recessed yard at the rear.
  mass(s,gapPlans[247],10.58,0xa4988a,2.48)
  const f=front(s,-38.76,1)
  // The 277 gate photo also shows the side of the adjacent 279 shop:
  // recessed doors below a box sign continuing around the corner.
  for(let i=0;i<3;i++){
    const x=-41.35-i*4.42
    s.block('anodized',x,400.41,.34,4.34,.53,4.23,0x51483f)
    s.block('glass',x,400.07,.53,4.11,.18,3.79,0xe3dfd5)
    for(const d of [-1,0,1])s.block('metal',x+d*1.96,399.91,.48,.11,.18,3.91,pewter)
    s.block('stone',x-2.2,400.21,.29,.31,.86,8.17,sand)
  }
  s.block('anodized',-45.2,400.17,4.52,13.27,1.27,.28,wood)
  s.block('lit',-45.2,399.79,4.86,12.83,.3,3.44,0x9e4233)
  s.block('stone',-45.2,400.03,8.34,13.39,1.01,.38,cream)
  for(let j=0;j<9;j++)s.block('lit',-39.87-j*1.31,399.61,5.51,.91,.07,1.82+.32*cos(j),j%2?0x9f5f40:0xe5b76d)
  const lots=[400.59,416.56,424.67,433.26,441.12,448.91,461.98]
  for(let i=0;i<lots.length-1;i++){
    const a=lots[i],b=lots[i+1],v=(a+b)/2,w=b-a-.12
    const h=[8.76,9.24,9.29,8.96,8.91,8.07][i],m=[0x287d79,0x763438,0x34557d,0xb29f91,0x70655e,0x414140][i]
    const x=i===5?-64.05:-69.46
    mass(s,rect(x,a+.05,-38.76,b-.05),h,0xaea397)
    for(const d of [-1,1])f.box('stone',v+d*(w/2-.17),.39,.23,.34,1.07,h-.22,cream)
    f.box('stone',v,.33,h-.35,w,.93,.46,cream)
    f.pane('anodized',v,.14,.27,w-.71,h-.69,m)
    const count=i===0?4:i===5?3:2
    for(let j=0;j<count;j++){
      const span=(w-.78)/count
      const p=a+.39+span*(j+.5)
      if(j===(i%count))f.door(p,.21,.24,span-.16,3.47,0xc4bdb0)
      else f.showcase(p,.24,span-.22,3.45,i+j)
    }
    f.box('metal',v,.31,5.28,w-.71,.53,.14,brass)
    f.pane('lit',v,.23,5.49,w-.96,h-6.06,[0xa04233,0x71614b,0x574235,0xc5ab80,0x6d5965,0x656a6d][i])
    if(i>0){
      const u=v+(i%2?-.41:.41)
      for(const d of [-1,1])f.box('metal',v,.34,5.66+(d===1?h-6.43:0),w-.94,.19,.075,brass)
      if(i===1||i===4){
        f.poster(i===1?3:4,u,.31,5.73,h-6.58,h-6.58)
      }else{
        for(let j=0;j<3;j++){
          const a=u+(j-1)*1.79
          for(let k=0;k<8;k++){
            const t=k*PI/4
            f.box('anodized',a+.61*cos(t),.34,6.75+.61*sin(t),.29,.14,.28,j===1?cream:brass)
          }
          f.box('lit',a,.32,6.54,.44,.19,.62,i===2?0xc1aa77:0x85704d)
        }
      }
    }
    if(i===2||i===3)f.name(i===2?3:2,v,.25,3.94,i===2?6.25:3.5,1.08,i===2?cream:red)
    if(i===0)for(let j=-5;j<=5;j++)f.box('lit',v+j*1.23,.33,5.79,.87,.13,1.42+.43*sin(j),j%2?brass:0xcc8767)
    if(i===1||i===4)ducts(s,-55,a+1.87,h+.13,2,2)
    for(let k=0;k<3;k++)s.block('metal',-41.59-k*2.8,v,h+.14,.08,w-.34,.08,pewter,roof)
  }
}
function tea(s){
  mass(s,gapPlans[241],9.61,cream)
  mass(s,gapPlans[242],10.95,0xb4a593)
  mass(s,gapPlans[243],9.84,cream)
  mass(s,gapPlans[221],10.02,0x938779,2.09)
  for(const [x,z,w,d,h] of [[9,324,18,11,9.71],[21,347,21,18,9.73],[16,376,15,11,11.08],[51,334,10,13,10.14]]){
    s.block('louver',x,z,h,w,d,1.05,pewter,roof)
    s.block('plain',x,z,h+1.06,w+.21,d+.14,.13,0xb2a99e,roof)
  }
  ducts(s,28,321.21,9.71,4,4)
  ducts(s,3,346.13,9.73,2,4)
  ducts(s,27.12,370.33,11.09,3,3)
  const f=front(s,-7.66,-1),{box,pane,door,name}=f
  const bays=[314.76,325.28,333.86,345.62,355.78,365.24,374.65,385.27]
  for(let i=0;i<bays.length-1;i++){
    const a=bays[i],b=bays[i+1],v=(a+b)*.5,w=b-a-.14
    const c=[0x686250,0x553f35,0x665849,0x827362,0xb38466,0x934437,0x805e49][i]
    box('stone',v,-.06,.28,w,.42,10.21,cream)
    pane('plain',v,.21,.32,w-.18,9.76,c)
    for(const d of [-1,1]){
      box('stone',v+d*(w/2-.12),.33,.3,.28,.84,10.31,sand)
      if(d===(i%2?1:-1))door(v+d*w*.224,.29,.33,w*.41,3.47)
      else f.showcase(v+d*w*.224,.33,w*.41,3.47,i)
    }
    box('anodized',v,.38,10.12,w,1.11,.26,pewter,roof)
    if(i===2){
      pane('stone',v,.34,3.98,w-.58,6.13,0x675d4e)
      name(4,v,.41,6.59,8.59,2.69,0x265d38)
      box('anodized',v,.44,4.86,5.4,.36,1.31,0x252420)
      name(6,v,.67,5.11,4.67,.82)
      shelter(s,-8.67,v,3.99,6.01,2.13,.62,0x514a40)
    }else if(i===4){
      for(let j=-4;j<=4;j++)box('metal',v+j*.82,.36,4.52,.08,.14,3.68,brass)
      box('metal',v,.32,3.94,6.81,.59,1.61,0x432d27)
      name(7,v,.68,4.08,4.67,1.28,0xbf4b34)
    }else{
      f.poster([2,0,5,3,2,4,1][i],v,.31,5.66,w-.49,4.08)
      box('anodized',v,.48,3.99,w-.41,.71,1.43,c)
    }
  }
  // Donglaishun entrance at 198. The historical photograph shows a
  // recessed lower door, a projecting tile hood and three upper eaves.
  const v=396.62
  box('stone',v,-.83,.24,10.95,1.78,9.67,cream)
  for(const d of [-1,1]){
    door(v+d*3.36,.17,.23,2.37,3.09,wood)
    box('ceramic',v+d*1.86,.61,.29,.32,.39,3.88,red)
    shelter(s,-8.07,v+d*3.63,3.27,3.41,1.86,.64)
    shelter(s,-7.78,v+d*3.81,8.85,3.18,1.47,.73)
  }
  door(v,.19,.27,3.16,3.55,red)
  shelter(s,-8.56,v,3.82,4.82,2.58,1.09,0xa87d3c)
  shelter(s,-8.17,v,9.58,5.39,1.98,.97)
  name(5,v,.18,5.62,8.86,2.21,red)
}

function street(s){
  const area=[[-38.6,299],[-7.61,299],[-7.71,404],[-10.12,462.73],
    [-38.73,462.73],[-38.73,399.81],[-55.89,399.81],[-55.89,317.21],[-38.6,317.21]]
  s.cap('paver',area,.228,0xc6b6a7,ground)
  for(let z=308;z<460;z+=9.2){
    s.block('granite',-23.6,z,.242,28.11,.24,0,stone,ground)
    if(z>388)continue
    for(const x of [-41,-14]){
      s.block('granite',x,z,.24,1.46,3.09,.68,0xab9683,ground)
      s.block('plain',x,z,.94,1.41,3.02,.19,0x6b754a,'green')
      for(let j=-2;j<=2;j++)s.block('ceramic',x,z+.53*j,1.13,.87,.23,.12,j%2?0xac5f49:0xb89b50,'green')
    }
  }
  for(const [x,z] of [[-33,321],[-19,337],[-33,353],[-19,368],[-33,388],[-17,420],[-32,441]]){
    s.block('anodized',x,z,.23,.27,.27,.84,ink,ground)
    s.block('metal',x,z,1.03,.143,.143,3.41,ink,ground)
    s.block('anodized',x,z,4.38,1.11,1.11,.24,ink,ground)
    s.block('lit',x,z,4.58,.96,.96,.16,0xffedcc,ground)
  }
}
export function buildWfGap(ctx){
  const s=apmShop(ctx)
  lettering(s)
  displays(s)
  street(s)
  haoyou(s)
  lowShops(s)
  tea(s)
  s.finish()
}
