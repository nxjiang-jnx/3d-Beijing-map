import * as T from 'three'
import {elevation} from './apmStreet.js'
import {oldStore,northBlock,taohui,northWalk} from './wfWestBounds.js'

// Opposite Beijing apm, continuing to the north side of Dong'anmen St.
// Geometry in metres in apmSurface's frame. Photographs inform shape and
// proportions only. The artwork is drawn here, with no imported imagery.
const {PI,cos,sin}=Math,tau=PI*2,roof='roof',ground='ground'
const dark=0x2f2b2c,brass=0xaf8152,cream=0xe8dfd1,iron=0x736d66
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
const loop=(x,z,r,n=12)=>Array.from({length:n},(_,i)=>[x+r*cos(i*tau/n),z+r*sin(i*tau/n)])
const edges=(a,cb)=>a.forEach((p,i)=>cb(p,a[(i+1)%a.length],i))
function lettering(k){
  const canvas=document.createElement('canvas'),N=1024
  canvas.width=canvas.height=N
  const g=canvas.getContext('2d'),cells={}
  function cell(id,x,y,w,h,draw){
    g.save();g.translate(x,y)
    g.beginPath();g.rect(0,0,w,h);g.clip()
    draw(w,h)
    g.restore()
    const l=(x+1)/N,r=(x+w-1)/N,b=1-(y+h-1)/N,t=1-(y+1)/N
    cells[id]=[[l,b],[r,b],[r,t],[l,t]]
  }
  function text(msg,x,y,size,w,c,family='sans-serif'){
    g.textAlign='center';g.textBaseline='middle'
    g.font='bold '+size+'px "Noto Sans CJK SC", "Microsoft YaHei", '+family
    g.fillStyle=c;g.fillText(msg,x,y,w)
  }
  function circle(x,y,r,c){
    g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=c;g.fill()
  }
  cell('old',0,0,1024,160,(w,h)=>{
    for(const [j,s] of [...'北京市百货大楼'].entries()){
      const u=(j+.5)*w/7
      text(s,u+4,84,121,133,'#7c4320','serif')
      text(s,u,79,121,133,'#f3cf72','serif')
    }
  })
  cell('mall',0,160,640,160,()=>{
    for(const [i,x] of [69,271,406,543].entries())text('淘汇新天'[i],x,58,91,108,'#faf9ed')
    text('SPOT on WFJ',394,127,39,400,'#c42126')
    g.fillStyle='#ee1e29';g.beginPath()
    for(const [x,y] of [[179,7],[229,7],[182,59],[220,59],[113,152],[166,81],[123,81]])g.lineTo(x,y)
    g.closePath();g.fill()
  })
  cell('roof',0,320,640,90,()=>text('王 府 1 号 餐 饮 集 团',320,44,70,614,'#fff7dd'))
  cell('shop',640,160,384,108,()=>text('FIYTA',192,52,86,333,'#ae3732','serif'))
  cell('site',640,268,384,142,()=>{
    text('文 明 施 工',192,45,49,330,'#38535b')
    text('安 全 生 产',192,105,41,320,'#38535b')
  })
  for(let j=0;j<2;j++)cell('poster'+j,j*205,410,205,614,(w,h)=>{
    const bg=g.createLinearGradient(0,0,w,h)
    bg.addColorStop(0,j?'#68aada':'#8fc7d3');bg.addColorStop(1,'#daebe4')
    g.fillStyle=bg;g.fillRect(0,0,w,h)
    for(let i=0;i<8;i++){
      const y=70+i*59,x=96+sin(i*2+j)*80
      for(let n=0;n<7;n++)circle(x+24*cos(n*tau/7),y+24*sin(n*tau/7),16,
        ['#e1514d','#fff5d6','#faab55'][(i+j)%3])
      circle(x,y,16,'#ffec9a')
    }
    for(let i=0;i<3;i++)circle(50+71*i,613,86-i*9,['#439356','#6cb452','#2f844a'][i])
    text('北京',102,211,58,150,'#fffcea')
  })
  for(let j=0;j<2;j++)cell('screen'+j,410,410+j*307,614,307,(w,h)=>{
    const bg=g.createLinearGradient(0,0,w,h)
    bg.addColorStop(0,j?'#4b2530':'#263544');bg.addColorStop(1,j?'#a64f38':'#91775b')
    g.fillStyle=bg;g.fillRect(0,0,w,h)
    for(let n=0;n<8;n++){
      g.beginPath();g.arc(w*.75,h*.44,66+10*n,-.7+n*.1,4+n*.15)
      g.strokeStyle=n%2?'#c5a572':'#e8dec6';g.lineWidth=n%2?2:4;g.stroke()
    }
    circle(w*.75,h*.44,47,'#d9c492')
    text('金 街',154,137,55,214,'#ebdeca','serif')
    text('W A N G F U J I N G',154,189,17,216,'#e4c499')
  })
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  k.material('wfLetters',new T.MeshStandardMaterial({map,side:T.DoubleSide,alphaTest:.28,vertexColors:true}))
  return (id,a,b,H)=>{
    const high=([x,z,h])=>[x,z,h+H]
    k.face('wfLetters',[a,b,high(b),high(a)],0xffffff,'building',cells[id])
  }
}

// The former Beijing Department Store on the west side of the square.
// Municipal views from both ends of the same facade show the shorter
// flanks, three triple-window bays alternating with two banners, the
// recessed top gallery and a dark granite base with medallions.
// https://www.beijing.gov.cn/tsbj/sys/zwm/202108/W020210823365805378116.jpg
// https://www.beijing.gov.cn/tsbj/sys/zwm/202108/W020210823365805575468.jpg
// https://www.sina.cn/news/detail/5313721086772294.html
// The three raised central bays, triple lights and gilded medallions
// are visible along the entrance axis in Baidu Maps 2013-08-24,
// 0100220000130824130408018J5, 0100220000130824130405834J5,
// 0100220000130824130415257J5 and 0100220000130824130428299J5.
// Use the permanent masonry details, not the 2013 display campaigns.
function oldDepartment(k,art){
  const clay=0xc7856c,peach=0xd4977c,brick=0xb17463,darkRed=0x7c483f
  const f=elevation(k,art,oldStore[3],oldStore[0])
  const {L,piece,panel,sign,point}=f,u=L/2,pitch=6.09
  k.extrude('stone',oldStore,.01,18.64,clay)
  k.cap('tarmac',oldStore,18.66,0xc08065)
  // The central pavilion projects into the plaza and rises one floor
  // above the two side aisles. Use the actual surveyed facade bearing.
  piece('stone',u,.01,-3.32,5*pitch,22.41,10.4,clay)
  piece('granite',u,.15,1.01,L,.38,2.31,dark)
  function windows(g,centre,d,n,dx,rows){
    for(let i=0;i<n;i++){
      const x=centre+(i-(n-1)/2)*dx
      for(let j=0;j<rows;j++){
        const y=5.71+j*3.34,w=dx-.47
        g.panel('plain',x,y-.06,d+.042,w+.23,2.24,darkRed)
        g.panel('glass',x,y,d+.083,w,2.06,[0xb7ffd8,0xa5edce,0xb5efd3][(i+j)%3])
        g.panel('plain',x,y+1.61,d+.092,w-.046,.39,(i+j)%3?0x54847a:0x688d7e)
        g.piece('metal',x,y-.01,d+.117,w,.068,.103,iron)
        g.piece('metal',x,y,d+.126,.053,2.05,.072,dark)
        g.piece('metal',x,y+1.55,d+.119,w,.053,.079,dark)
        g.piece('stone',x,y-.17,d+.163,w+.31,.13,.36,peach)
        if(j<rows-1){
          g.panel('stone',x,y+2.25,d+.051,w-.13,.69,brick)
          g.panel('stone',x,y+2.51,d+.079,.25,.25,peach)
        }
      }
    }
  }
  for(let i=-3;i<=3;i++){
    const side=Math.abs(i)===3,w=side?L/2-2.5*pitch:pitch
    const x=side?u+Math.sign(i)*(L/2-w/2):u+i*pitch,d=side?0:1.88
    for(const s of [-1,1]){
      piece('stone',x+s*(w/2-.28),4.75,d+.201,.48,side?13.9:17.43,.59,peach)
      piece('stone',x+s*(w/2-.57),4.91,d+.126,.134,13.5,.32,brick)
    }
    if(Math.abs(i)===2){
      piece('metal',x,5.33,d+.12,w-1.03,13.19,.29,brass)
      sign('poster'+(i<0?0:1),x,5.48,d+.292,w-1.25,12.94)
    }else windows(f,x,d,side?2:3,side?1.96:1.58,4)
    if(!side){
      panel('glass',x,19.38,d+.055,w-1.03,1.78,0xc8f1da)
      for(let j=-1;j<=1;j++)piece('metal',x+j*1.23,19.35,d+.128,.105,1.83,.175,dark)
      if(Math.abs(i)<2){
        piece('stone',x,19.27,d+.39,w,.51,.84,clay)
        for(let j=-5;j<=5;j++)piece('stone',x+j*.45,19.78,d+.63,.14,.43,.17,peach)
        piece('stone',x,20.18,d+.62,w,.136,.34,peach)
        // Shallow segmented arches recess behind the crown moulding.
        const q=(n,h,t)=>point(x+(n/6-1)*2.51,20.94+.37*sin(PI*n/12)+h,d+t)
        for(let j=0;j<12;j++){
          k.face('stone',[q(j,0,.73),q(j+1,0,.73),q(j+1,.22,.73),q(j,.22,.73)],peach)
          k.face('stone',[q(j,0,.73),q(j+1,0,.73),q(j+1,0,.09),q(j,0,.09)],darkRed)
          k.face('plain',[point(x+(j/6-1)*2.51,20.31,d+.19),point(x+((j+1)/6-1)*2.51,20.31,d+.19),q(j+1,0,.19),q(j,0,.19)],0x68453a)
        }
        piece('stone',x,21.22,d+.81,.31,.36,.24,peach)
        for(const b of [-1,1])piece('stone',x+b*2.47,20.26,d+.36,.26,.73,.76,peach)
      }
    }
    // Door portals, illuminated transoms, canopy returns, granite pilasters.
    panel('glass',x,.46,d+.085,w,4.03,0xf7efdd)
    for(let j=0;j<4;j++){
      const X=x+(j-1.5)*w*.214
      if(!side&&Math.abs(i)<2){
        piece('anodized',X,.52,d+.211,w*.208,.36,.09,0x903527)
        piece('anodized',X,2.61,d+.211,w*.208,.23,.09,0x903527)
        piece('metal',X+(j%2?-.37:.37),1.17,d+.279,.041,.82,.072,brass)
        piece('metal',X,1.24,d+.21,w*.209,.071,.08,brass)
      }else{
        piece('lit',X,.81,d+.16,w*.181,1.85,.08,0xffdfae)
        piece('granite',X,.79,d+.23,w*.18,.33,.21,0x97836e)
        piece('ceramic',X,1.11,d+.248,w*.108,.69,.17,(j+i)%2?0x976850:0x6d423c)
        for(const s of [-1,1])piece('metal',X+.14*s,1.8,d+.247,.044,.187,.048,brass)
        piece('metal',X,1.97,d+.247,.31,.05,.048,brass)
      }
    }
    for(let j=0;j<5;j++){
      const X=x+(j-2)*w*.214
      piece('metal',X,.49,d+.19,.079,3.14,.173,dark)
      if(j<4)piece('lit',X+w*.107,2.97,d+.154,w*.182,.43,.141,0xf4c497)
    }
    for(const s of [-1,1])piece('granite',x+s*(w*.5-.36),.41,d+.345,.64,4.27,.71,dark)
    piece('granite',x,3.58,d+.274,w,1.09,.57,dark)
    for(let j=0;j<6;j++){
      const a=x+.215*w*(j-2.5)*.69
      const disk=Array.from({length:12},(_,q)=>point(a+.308*cos(q*tau/12),4.103+.355*sin(q*tau/12),d+.571))
      k.face('metal',disk,0xd3a053)
      for(let q=0;q<12;q++){
        const pos=(i,r,h)=>point(a+r*cos(i*tau/12),4.103+r*1.14*sin(i*tau/12),d+.571+h)
        k.face('metal',[pos(q,.309,0),pos(q+1,.309,0),pos(q+1,.227,.051),pos(q,.227,.051)],0xe9c77f)
        k.face('metal',[pos(q,.227,.051),pos(q+1,.227,.051),pos(q+1,.19,.01),pos(q,.19,.01)],0x896237)
      }
      piece('anodized',a,4.02,d+.609,.14,.17,.076,0xf2cb7a)
    }
    piece('metal',x,4.56,d+.86,w,.24,2.07,brass)
    piece('stone',x,4.75,d+.97,w,.32,2.28,cream)
  }
  for(const [h,W,D,H,c] of [[18.5,31.67,.86,.35,brick],[18.85,31.38,.95,.19,peach],
    [21.45,31.6,.89,.33,brick],[21.74,31.86,1.22,.34,peach],[22.08,32.18,1.39,.29,brick],
    [22.37,32.34,1.51,.13,peach]])piece('stone',u,h,1.89,W,H,D,c)
  for(let j=-8;j<=8;j++)piece('metal',u+j*1.184,5.05,3.41,.062,2.18,.084,brass)
  sign('old',u,5.174,3.546,20.93,2.44)
  for(let j=-5;j<=5;j++){
    piece('metal',u+j*2.24,4.37,3.17,.096,.21,1.08,0x735742)
    piece('lit',u+j*2.24,4.44,3.73,.42,.12,.21,0xffde99)
  }
  // The flush stone forecourt is interrupted only by the paired chains.
  for(const d of [-1,1])for(let j=0;j<6;j++){
    const x=u+d*(3.91+j*.21),t=5.22+3.92*j
    piece('metal',x,.17,t,.104,.87,.104,dark)
    piece('metal',x,.95,t,.147,.13,.147,brass)
    piece('granite',x,.168,t,.31,.09,.31,iron,ground)
    if(j===5)continue
    const chain=(v,h)=>point(x+d*.21*v,.91-.27*sin(PI*v)+h,t+3.92*v)
    for(let n=0;n<8;n++)k.face('metal',[chain(n/8,0),chain((n+1)/8,0),chain((n+1)/8,.033),chain(n/8,.033)],dark)
  }
  piece('metal',u,22.35,-.67,.079,6.33,.079,iron,roof)
  for(let i=0;i<3;i++){
    const g=elevation(k,art,oldStore[i],oldStore[i+1])
    const n=Math.floor(g.L/5.97)
    for(let j=0;j<n;j++){
      const a=g.L*(j+.5)/n,w=g.L/n
      windows(g,a,0,3,1.62,4)
      g.panel('darkGlass',a,.39,.046,w-.29,3.71,0xfbe4ca)
      for(const s of [-1,0,1])g.piece('metal',a+s*w*.29,.46,.17,.087,3.59,.105,dark)
      g.piece('stone',a-w*.5,.13,.14,.47,18.49,.59,peach)
    }
    g.piece('granite',g.L/2,3.88,.37,g.L,.59,.85,dark)
    g.piece('stone',g.L/2,4.47,.71,g.L,.27,1.53,cream)
    g.piece('stone',g.L/2,18.16,.21,g.L,.64,.68,peach)
  }
  // Raised warm-coloured central roof with two straight ridges, corroborated
  // by the opposite apparent offsets in the registered summer/winter views.
  for(const s of [-1,1]){
    k.face('ceramic',[[-120.3,147+s*12,19.06],[-77.35,147.86+s*12,19.06],
      [-77.35,147.86,21.56],[-120.3,147,21.56]],0xc28d73,roof)
    for(const [x,z] of [[-120.3,147],[-77.35,147.86]])
      k.face('stone',[[x,z,18.65],[x,z+s*12,18.65],[x,z+s*12,19.06],[x,z,21.56]],clay,roof)
    k.block('metal',-98.83,147.43+s*12,18.66,43.05,.19,.46,brick,roof,.02)
  }
  k.block('ceramic',-98.83,147.43,21.49,43.22,.49,.27,clay,roof,.02)
  for(const [x,z] of [[-94,130.22],[-98,130.14],[-116,162.57]]){
    k.block('louver',x,z,18.66,3.11,2.44,1.49,iron,roof)
    k.cap('metal',loop(x,z,.91),20.17,dark,roof)
  }
}

// The mapped Yuhua footprint and its inferred six floors predate this
// worksite. June shows an open lot, while December shows the membrane and
// truss lines. The street photograph confirms the white pneumatic cover.
// https://www.bjdch.gov.cn/ywdt/dcyw/202412/t20241211_3963350.html
// http://news.e23.cn/caijing/2026-03-04/2026030400238.html
// http://i2023.danews.cc/upload/doc/20260206/6985adb101a52/media/image1_sm.jpeg
function site(k,art){
  k.extrude('concrete',[[-88,-28.7],[-39.1,-28.7],[-39.1,7.89],[-86.8,7.89]],
    .02,.128,0xb0aea4,ground)
  // Thick base rim, closely spaced double welds over a low half barrel.
  const white=0xebebea,ice=0xd4dce2
  const pt=(u,v,r=1)=>{
    const t=(v-.5)*PI,fade=Math.sqrt(1-.92*u**6)
    return [-63.5+u*20.85,-10.58+16.54*fade*sin(t)*r,2.19+12.92*fade*cos(t)*r]
  }
  const end=(p,h)=>[p[0],p[1],h]
  for(let i=0;i<20;i++){
    const a=i/10-1,b=a+.1
    for(let j=0;j<24;j++){
      const p=j/24,q=(j+1)/24
      k.face('plain',[pt(a,p),pt(b,p),pt(b,q),pt(a,q)],i%2?white:0xe7e9ec,roof)
      if(i%2===0)k.face('plain',[pt(a,p,1.004),pt(a+.006,p,1.004),
        pt(a+.006,q,1.004),pt(a,q,1.004)],ice,roof)
      if(i===0)for(const side of [-1,1]){
        const A=pt(side,p),B=pt(side,q)
        k.face('plain',[end(A,.13),end(B,.13),B,A],ice)
        if(j%3===2)k.band('metal',end(A,.2),[A[0],A[1]+.1,.2],A[2]-.2,0xa6bac0)
      }
    }
    for(const t of [0,1]){
      const A=pt(a,t),B=pt(b,t)
      k.band('ceramic',end(A,.132),end(B,.132),2.08,ice)
    }
  }
  for(let i=0;i<10;i++){
    const z=-26.45+i*3.56
    k.block('plain',-39.48,z,.154,.2,3.54,2.76,0xe6e5df)
    k.block('metal',-39.31,z,.28,.17,3.57,.31,0x558c89)
    k.block('metal',-39.34,z+1.77,.14,.26,.081,2.93,iron)
    k.block('metal',-39.41,z,2.88,.34,3.57,.14,0x749a97)
    if(i%3===0)art('site',[-39.34,z+1.41,1.02],[-39.34,z-1.41,1.02],1.46)
  }
  // A short protected footway in front of the enclosure. Its precise
  // connection to the temporary gate cannot be resolved in the imagery.
  k.block('metal',-37.18,.42,3.21,3.34,14.87,.19,0xdcdedb,roof)
  for(const side of [-1,1])for(let i=0;i<=5;i++){
    const x=-37.18+side*1.52,z=-6.89+i*2.91
    k.block('metal',x,z,.15,.096,.096,3.12,0x4c615c)
    k.block('metal',x,z+1.31,3.03,.101,2.91,.198,0x37695f)
  }
  for(const [x,z,w,d] of [[-79,16,13,8],[-65.4,17.13,7.3,12.6]]){
    k.block('concrete',x,z,.06,w,d,3.71,0xaea89e)
    k.block('metal',x,z,3.77,w+.29,d+.23,.28,0x7e898c,roof)
    for(let j=0;j<3;j++)k.block('darkGlass',x+(j-1)*w*.323,z+d/2,1.17,1.64,.13,1.53,0xcac9bc)
  }
}

// Low structure on the south side of Dong'anmen, OSM way 1393470225.
// The west portion is obscured by trees. The offset of the roof edge is
// much smaller than for the neighbouring mall in both 2025 images. The
// south end of the signed watch frontage is visible beside the air dome.
// Floor heights and the service displays along Dong'anmen are inferred.
// https://m.lianjia.com/news/hui/xiaoqu/1111027377516.html
function corner(k,art){
  const ivory=0xd9d5cb,pearl=0xece8df,steel=0x747a81
  k.extrude('stone',northBlock,.02,8.89,ivory)
  k.cap('tarmac',northBlock,8.92,0x807c73)
  const east=elevation(k,art,northBlock[2],northBlock[3])
  const {L,panel,sign,piece}=east
  const span=L/5
  for(let j=0;j<5;j++){
    const u=(j+.5)*span
    panel('glass',u,.39,.049,span-.3,3.65,0xe6f0f2)
    for(const d of [-1.8,-.61,.61,1.8])piece('metal',u+d,.43,.096,.08,3.51,.108,steel)
    piece('granite',u,.13,.13,span,.32,.42,iron)
    piece('stone',j*span,.32,.217,.55,8.79,.59,pearl)
    piece('metal',u,3.39,.34,span,.84,.73,j===0?0xa3322f:0x484b4f)
    piece('stone',u,4.24,.17,span-.12,4.32,.48,ivory)
    if(j===2||j===4){
      panel('darkGlass',u,4.81,.46,span-.92,2.78,0xdad5cc)
      for(let a=-2;a<=2;a++)piece('metal',u+a*.853,4.8,.51,.078,2.85,.18,steel)
    }else{
      piece('metal',u,4.65,.45,span-.68,3.48,.24,cream)
      if(!j)sign('shop',u,5.69,.591,4.32,1.32)
      else sign('screen'+(j===1?0:1),u,4.78,.593,span-.96,3.25)
    }
  }
  piece('metal',L/2,4.21,.7,L+.34,.12,1.63,steel)
  piece('stone',L/2,8.65,.44,L+.29,.43,1.13,pearl)
  // Follow the shallow cant of both long elevations rather than the
  // cardinal grid. The smaller projecting cabinets vary by exposure.
  for(const [a,b,facing] of [[3,4,true],[1,2,false]]){
    const g=elevation(k,art,northBlock[a],northBlock[b])
    const span=g.L/14
    for(let j=0;j<14;j++){
      const u=(j+.5)*span
      g.piece('stone',u-span*.5,.1,.18,.41,8.91,.58,ivory)
      if(facing||j<7){
        g.panel('darkGlass',u,.46,.063,span-.51,3.68,0xe1ede9)
        for(let p=-1;p<=1;p++)g.piece('metal',u+1.35*p,.47,.162,.071,3.68,.124,dark)
        g.piece('metal',u,3.79,.28,span-.34,.88,.62,[0x473632,0x5e5148,0x8b382f][j%3])
        g.piece('metal',u,4.68,.56,span,.14,1.36,steel)
      }else g.piece('louver',u,.29,.15,2.42,3.21,.31,steel)
      for(let p=0;p<3;p++)g.panel('glass',u+1.48*(p-1),5.4,.053,1.32,2.12,0xb3bfbd)
      g.piece('stone',u,8.56,.18,span,.49,.57,pearl)
    }
  }
  for(const [x,z,w,d,H] of [[-49,-41,17.6,14.8,2.8],[-67,-45,13.1,11.6,2.11],
    [-103,-50,22.72,9.41,2.73],[-93,-37,9.68,7.82,1.62]]){
    k.block('concrete',x,z,8.92,w,d,H,0xb1b3ae,roof)
    k.block('metal',x,z,8.92+H,w+.23,d+.21,.17,0x999f9f,roof)
  }
  for(let i=0;i<7;i++){
    const x=-91+2.71*i
    k.block('louver',x,-44.2,8.93,2.43,4.57,1.83,0xadc4c3,roof)
    for(let j=0;j<2;j++)k.cap('metal',loop(x,-45.33+j*2.25,.94),10.78,steel,roof)
  }
  k.extrude('paver',[[-120.5,-69.3],[-34.61,-68],[-34.7,-60.6],[-120.5,-62.7]],.014,.139,0xc7beb1,ground)
}

// The gold-panelled shopping centre at the northwest corner, with the
// curved glass drum above its diagonal entrance. Upper wings and posters:
// http://www.orange100.cn/Place/supDetail/id/213
// https://image.orange100.cn/upload/201611/1479357150163.png
// The roof lantern and parapet steps are visible in both 2025 BJ-3 views.
// Advertising and rooftop letters refer to the photographed configuration.
function mall(k,art){
  const gold=0xc7ac71,honey=0xb49c68,bright=0xe1cc9d,smoke=0x423d32,glass=0xcbd9db
  // The upper floors bridge the small indent at street level.
  const rim=[...taohui.slice(0,6),taohui[10]]
  k.extrude('darkGlass',taohui,.02,4.76,glass)
  k.extrude('anodized',rim,4.78,20.29,gold)
  k.cap('concrete',rim,25.09,0xcdad85,roof)
  edges(taohui,(a,b,i)=>{
    const {piece,L,panel}=elevation(k,art,a,b)
    const n=Math.max(1,Math.round(L/1.43))
    for(let j=0;j<n;j++){
      const x=L*j/n
      piece('metal',x,.17,.11,.086,4.66,.21,smoke)
      if(i===7||i===8)piece('metal',x+.36,.98,.14,.048,.79,.16,brass)
    }
    piece('metal',L/2,3.19,.111,L,.11,.24,smoke)
    if(i===10||i===4){
      for(let j=0;j<7;j++){
        const u=(j+.5)*L/7
        panel('ceramic',u,.46,.136,L/7-.23,1.11,0xb14f37)
        piece('metal',u,3.89,.28,L/7-.16,.71,.74,smoke)
      }
    }
  })
  edges(rim,(a,b,i)=>{
    const {piece,panel,sign,L}=elevation(k,art,a,b),u=L/2
    const corner=i===5,main=i===4||i===6,H=corner?10.3:20.19
    const n=Math.round(L/1.57)
    for(let j=0;j<n;j++){
      const x=(j+.5)*L/n
      piece('metal',L*j/n,4.78,.063,.043,H,.134,smoke)
      if(j%3===1)panel('anodized',x,4.84,.033,L/n-.074,H-.1,honey)
      for(const h of [6.41,11.54,15.91,20.01,23.29]){
        const y=h+(j%4)*.37
        if(y<H+4.6)panel('plain',x,y,.088,L/n-.023,.056,smoke)
      }
    }
    piece('metal',u,4.75,.18,L+.19,.28,.48,smoke)
    if(main||corner){
      const w=corner?L-.71:L*.61,t=corner?8.54:6.17
      const c=corner?u:i===6?w/2+2:L-w/2-2
      piece('anodized',c,5.51,.39,w,t,.75,smoke)
      piece('metal',c,5.6,.84,w-.18,t-.18,.23,bright)
      sign('screen'+(i===6?1:0),c,5.8,.978,w-.63,t-.58)
      if(!corner)for(let j=0;j<3;j++)
        piece('anodized',i===6?L-2-j*3.13:2+j*3.13,4.79,.125,1.12,20.2,.35,bright)
    }else{
      const n=Math.floor(L/5)
      for(let row=0;row<4;row++)for(let j=0;j<n;j++){
        const x=(j+.5)*L/n
        panel(row===1?'louver':'darkGlass',x,6.17+row*4.68,.129,3.36,2.19,row===1?iron:0xc1c8cb)
        if(row!==1)piece('metal',x,6.14+row*4.68,.17,.088,2.24,.086,iron)
      }
    }
    piece('metal',u,25.05,.087,L+.12,.32,.41,bright,roof)
  })
  const front=elevation(k,art,rim[5],rim[6]),mid=front.L/2
  front.piece('anodized',mid,14.02,.38,front.L,1.53,.89,gold)
  front.piece('metal',mid,4.28,.66,front.L,.23,1.51,smoke)
  front.sign('mall',mid,2.69,-2.18,7.06,1.41)
  const p=(t,h,d=0)=>front.point(mid+9.64*sin(t),h,.31+9.64*(cos(t)-cos(.946))+d)
  for(let i=0;i<18;i++){
    const a=-.946+i*1.892/18,b=a+1.892/18
    for(let j=0;j<6;j++){
      const y=15.3+j*1.64
      k.band('glass',p(a,y),p(b,y),1.66,i%3===1?glass:0xbfd2db)
      k.band('metal',p(a,y,.056),p(b,y,.056),.057,smoke)
    }
    k.band('metal',p(a,15.3,.077),p(a+.007,15.3,.077),10.18,smoke)
    k.band('metal',p(a,25.08,.067),p(b,25.08,.067),.32,smoke)
    k.face('anodized',[p(a,25.1),p(b,25.1),front.point(mid,25.1,-.04)],honey,roof)
    k.face('anodized',[p(a,15.3),p(b,15.3),front.point(mid,15.3,-.04)],honey)
  }
  for(let i=-6;i<=6;i++){
    const [x,z]=front.point(mid+i*1.11,25,1.39)
    k.block('metal',x,z,25,.074,.075,1.78,iron,roof)
  }
  for(const h of [25.19,26.51])front.piece('metal',mid,h,1.39,13.64,.062,.11,iron,roof)
  front.sign('roof',mid,25.16,1.52,13.26,1.62)
  front.sign('mall',mid,14.69,4.5,10.64,3.74)
  for(const i of [-1,0,1])front.piece('metal',mid+i*3.1,15.82,3.85,.13,.13,1.12,smoke)
  // At the chamfer the entrance is recessed below the display and the
  // rolled glass corner. Keep the three doors inside the stone returns.
  for(let i=0;i<3;i++){
    const u=mid+(i-1)*2.35
    front.piece('lit',u,4.18,-.42,2.29,.087,.14,0xffe3aa)
    front.piece('anodized',u-1.13,.22,-2.15,.083,2.36,.19,smoke)
    front.piece('anodized',u,.26,-2.15,.063,2.22,.17,bright)
    for(const d of [-1,1])front.piece('metal',u+.15*d,1.03,-2.01,.046,1.03,.11,brass)
  }
  // https://commons.wikimedia.org/wiki/File:Wangfujing_North_Crossroads_at_night_20160827.jpg
  // Glazed ridge over the long north-south atrium, with mechanical bays
  // to the east and west. The stepped south roof apron stays open.
  const vault=(j,z,d=0)=>{
    const a=j*Math.PI/18-Math.PI/2
    return [-63.5+8.53*sin(a),z,25.72+2.13*cos(a)+d]
  }
  for(let j=0;j<18;j++){
    k.face('plain',[vault(j,-156),vault(j,-122.3),vault(j+1,-122.3),vault(j+1,-156)],j%2?0x94a4a7:0x849498,roof)
    k.face('metal',[vault(j,-156,.05),vault(j,-122.3,.05),vault(j+.074,-122.3,.05),vault(j+.074,-156,.05)],cream,roof)
    for(let i=0;i<=15;i++){
      const z=-156+2.24*i
      k.face('metal',[vault(j,z,.11),vault(j,z+.13,.11),vault(j+1,z+.13,.11),vault(j+1,z,.11)],cream,roof)
    }
    for(const z of [-156,-122.3])
      k.face('plain',[vault(j,z),vault(j+1,z),[-63.5,z,25.1]],0x849598,roof)
  }
  for(const s of [-1,1]){
    k.block('metal',-63.5+s*8.53,-139.15,25.09,.29,33.8,.76,iron,roof)
    for(let j=0;j<6;j++){
      const x=-63.5+s*13.63,z=-153.5+j*5.39
      k.block('louver',x,z,25.1,5.29,3.85,1.38,iron,roof)
      for(const v of [-1,1])k.cap('metal',loop(x+v*1.21,z,1.02),26.505,dark,roof)
    }
  }
  for(const i of [-1,0,1]){
    const x=-62.8+i*4.22
    k.block('louver',x,-162.5,25.1,4.03,4.29,1.88,iron,roof)
    k.cap('metal',loop(x,-162.5,1.56,18),27,smoke,roof)
  }
}

function footway(k,ctx){
  k.extrude('paver',northWalk,.006,.148,0xccc4b8,ground)
  k.cap('granite',rect(-21.7,-132,12.5,83.93),.161,0xbb9987,ground)
  for(let j=0;j<10;j++){
    const z=-169+8.2*j
    k.block('granite',-25.67,z,.168,30.88,.196,0,0xac9885,ground)
  }
  const trees=[]
  for(const z of [-165,-158,-150,-138,-126]){
    k.block('metal',-33.7,z,.15,1.96,1.96,.094,iron)
    k.block('plain',-33.7,z,.248,1.7,1.7,0,0x584836,ground)
    trees.push([...k.world(-33.7,z,.19),7.87,2.39,'broadleaf'])
  }
  ctx.trees(trees)
  for(let i=0;i<10;i++){
    const x=-37.3+i*2.91
    k.block('metal',x,-92.42,.15,.147,.147,.89,iron)
    k.block('metal',x,-92.42,.83,.168,.168,.089,cream)
  }
}

export function buildWfWest(shop,ctx){
  const art=lettering(shop)
  oldDepartment(shop,art)
  site(shop,art)
  corner(shop,art)
  mall(shop,art)
  footway(shop,ctx)
}
