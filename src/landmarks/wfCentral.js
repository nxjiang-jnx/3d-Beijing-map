import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {wfWorld} from './wfCentralBounds.js'
import {wfGarden} from './wfGarden.js'

// WF CENTRAL, Wangfujing Street. Building orientation and the roof breaks
// follow OSM 476128760 and BJ-3 ortho 1_0_0 / 1_1_0, June + December 2025.
// The two upper hotel floors, reflective north gallery, south notch, eastern
// chamfers and western road crossing are visible from multiple viewpoints.
// Levels, cladding modules and merchandise are inferred. No photos embedded.
// https://www.kpf.com/project/wf-central
// https://www.wongtung.com/en/projects/wf-central/
// https://image.luxe.co/wp-content/uploads/2024/09/WFC-2024-approved-new-photo_nightfall.jpg
// https://www.can.hk/wp-content/uploads/2024/01/13.jpg
// https://insideretail.asia/wp-content/uploads/2020/09/WF-CENTRAL.jpg
// https://www.sohodd.com/wp-content/uploads/2018/12/9-Yan-Ji-You-WF-Central-China-by-Karv-One-.jpg
// https://media-cdn.tripadvisor.com/media/photo-s/17/6a/28/eb/the-green-at-wf-central.jpg
const building='building',roof='roof'
const ink=0x272424,gun=0x383636,bronze=0x655040,brass=0xb18b60,gold=0xe8c786
const cream=0xf3e1b9,sand=0xd3b798,ivory=0xefe2cf,steel=0x858784,glass=0xb8cdd3
const {sin,cos,PI,round,hypot,atan2}=Math
// Both rings run clockwise in map coordinates. The bridge has its own
// soffit and roof. There is no footprint at road level under the span.
const east=[[1046.3,271.4],[1055.1,266.4],[1195.6,264.2],[1202.1,270.5],
  [1202.7,326.6],[1197.6,331.7],[1190.4,332],[1189.9,333.3],[1195.4,339],
  [1195.4,347.8],[1191.4,351.8],[1115.6,352.3],[1112.9,345.4],[1098.2,345],
  [1093.6,354.1],[1071.1,355],[1067.4,350.5],[1059.6,350.5],[1056.9,356],
  [1028,355.5],[1023.4,350.9],[1033,325.8],[1036.7,308.4]]
const west=[[947.7,277.9],[951.8,272.8],[1012.6,268.6],[1017.4,272.7],
  [1006,309.8],[1002.3,329.4],[997.3,350],[993.1,354.1],[976.2,354.1],
  [973.9,348.2],[980.3,326.7],[988.1,327.6],[987.2,306.6],[965.2,308.9],[957.8,303.4]]
const bridge=[[1005.7,309.8],[1037.1,308.4],[1033.5,325.8],[1001.9,329.4]]
const terrace=[[1051,274.1],[1057,269.5],[1194,267.3],[1199.1,273],[1199.7,322.8],
  [1194.1,327.6],[1163,320.1],[1163,301.8],[1114,302.6],[1114.8,326.5],
  [1157.8,333.6],[1158.4,347.1],[1045.5,349.7],[1040.3,344.8],[1043.5,322.6]]
const hotel=[[1062.8,271.8],[1192.1,269.3],[1192.8,320.4],[1167,315.4],
  [1166.6,291.4],[1108.9,292.2],[1109.6,329.3],[1134.2,333.6],[1135,345.1],
  [1047,346.7],[1052,323.7],[1057.2,323.4]]
const height=21.76
const edges=(ring,fn)=>ring.forEach((a,i)=>fn(a,ring[(i+1)%ring.length],i))
function finishes(shop){
  // Dark, smoked bronze, with the stepped profile of the opposite frontage.
  const mirror=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.19,metalness:.18})
  mirror.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 worldWF;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nworldWF=(modelMatrix*vec4(position,1.)).xyz;')
    s.fragmentShader='varying vec3 worldWF;\n'+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 wfNormal=normalize(cross(dFdx(worldWF),dFdy(worldWF)));
      vec3 wfRay=reflect(normalize(worldWF-cameraPosition),wfNormal);
      vec3 wfHit=worldWF+wfRay*39./max(.25,max(abs(wfRay.x),abs(wfRay.z)));
      vec2 wfUv=vec2(abs(wfNormal.x)>.55?wfHit.z:wfHit.x,wfHit.y);
      vec2 cell=abs(fract(wfUv/vec2(3.65,4.55))-.5);
      float light=step(.34,max(cell.x,cell.y));
      vec3 street=mix(vec3(.05,.12,.15),vec3(.24,.15,.085),light);
      float boundary=wfRay.x>.5?(wfHit.z<281.?40.:24.):21.;
      vec3 sky=mix(vec3(.46,.61,.68),vec3(.13,.32,.49),clamp(wfRay.y,0.,1.));
      vec3 reflected=mix(street,sky,smoothstep(boundary-.18,boundary+.18,wfHit.y));
      reflected=mix(vec3(.17,.13,.105),reflected,smoothstep(-.2,.15,wfHit.y));
      diffuseColor.rgb*=vec3(.044,.066,.085)+reflected*.68;
    `)
  }
  mirror.customProgramCacheKey=()=>'wf-smoke'
  shop.material('wfMirror',mirror)
  shop.material('wfDoor',new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,
    transparent:true,opacity:.186,depthWrite:false,roughness:.11,metalness:.27}))
  const backlit=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.68,metalness:.09})
  backlit.onBeforeCompile=s=>{
    s.vertexShader='varying vec2 wfCoord;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nwfCoord=uv;')
    s.fragmentShader='varying vec2 wfCoord;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
      vec2 xy=wfCoord;
      vec2 aa=fwidth(xy);
      vec2 edge=abs(fract(xy-.5)-.5);
      vec2 seam=(1.-smoothstep(vec2(.003)-aa*.5,vec2(.003)+aa*.5,edge))*(1.-smoothstep(.1,.5,aa));
      float tint=fract(sin(dot(floor(xy),vec2(39.59,13.79)))*3748.140);
      float grain=sin(xy.x*42.+sin(xy.y*47.))*sin(xy.y*92.);
      diffuseColor.rgb*=vec3(.96+.074*tint+.016*grain)*(1.-.27*max(seam.x,seam.y));
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.72,.48,.19)*(.18+exp(-xy.y*1.03));
    `)
  }
  backlit.customProgramCacheKey=()=>'wf-limestone'
  shop.material('wfPanel',backlit)
  // Each tenancy gets its own light-box treatment. The lower rows hold
  // transparent signs, generated from type and the open C medallion.
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=1536
  const c=canvas.getContext('2d')
  const rect=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
  const ramp=(x,y,w,h,colors)=>{
    const g=c.createLinearGradient(x,y,x+w,y+h)
    colors.forEach((t,i)=>g.addColorStop(i/(colors.length-1),t))
    return g
  }
  let seed=172
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<6;i++){
    c.save();c.translate(i%3*512,Math.floor(i/3)*512)
    c.beginPath();c.rect(0,0,512,512);c.clip()
    if(i===0){
      // The watch-house screen graduates from opal white to amber and
      // black enamel. Transom bars span the individual enamel cells.
      rect('#544743',0,0,512,512)
      for(let r=0;r<19;r++)for(let n=0;n<26;n++){
        const x=n*20,y=r*27,t=rand()
        const hue=r/19<.34+t*.46?'#f8f2db':['#91561e','#dfbd6e','#352c20','#704311'][n*r%4]
        rect(ramp(x,y,17,4,[hue,'#fff7dc',hue]),x+1,y+1,18,25)
        rect(hue,x+3,y+3,15,20)
      }
    }else if(i===1){
      rect('#6b5841',0,0,512,512)
      for(let n=0;n<56;n++){
        c.beginPath();c.moveTo(n*10,500)
        c.bezierCurveTo(195,330,n*14,120,290+240*cos(n),0)
        c.lineWidth=2+rand()*4;c.strokeStyle=n%2?'#f9e2b2':'#c9a36e';c.stroke()
      }
    }else if(i===2){
      rect('#ab906c',0,0,512,512)
      for(let j=-1;j<24;j++)for(let n=-1;n<24;n++){
        c.save();c.translate(n*23,j*23);c.rotate(PI/4)
        rect(rand()>.34?'#dbc99f':'#544539',-8,-8,16,16)
        rect('#fff4d4',-5,-5,10,10);c.restore()
      }
    }else if(i===3){
      rect(ramp(0,0,390,512,['#416778','#273339','#324955','#1c2329']),0,0,512,512)
      c.save();c.translate(256,256);c.rotate(-.39)
      rect(ramp(-66,0,132,0,['#473526','#ba9e71','#544436']),-66,-410,132,820)
      for(let j=-18;j<18;j++)rect('#171819',-66,j*27,132,2.5)
      for(const [r,col] of [[171,'#c3ab7b'],[163,'#482f22'],[159,'#f3e3b4'],[148,'#18242f']]){
        c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,PI*2);c.fill()
      }
      for(let j=0;j<60;j++){c.rotate(PI/30);rect('#f3dbab',-2,119,j%5?2:7,j%5?6:21)}
      c.rotate(-1.05);rect('#d5bf92',-3,-105,6,116);c.rotate(2.05);rect('#fff1cc',-4,-119,8,127);c.restore()
    }else{
      const bright=i===4,trim=bright?'#815f42':'#1b191c',light=bright?'#fff3c9':'#bcc4c8'
      rect(ramp(0,0,0,512,[trim,light,'#e1d3c2',trim,'#e2c5a3']),0,0,512,512)
      for(let j=0;j<6;j++){
        const x=86*j
        rect(trim,x,67,5,380)
        for(let n=0;n<4;n++){
          const y=144+69*n
          rect(trim,x,y,86,5);rect(light,x+6,y+5,79,4)
          for(let k=0;k<5;k++)rect([trim,'#cead8e','#63574b','#fff6da'][Math.floor(rand()*4)],x+k*15+9,y-20-rand()*23,12,21)
        }
        for(let n=0;n<3;n++)rect('#fff8ec',x+8+27*n,32,8,5)
      }
      rect(ramp(0,0,480,160,['#46577295','#dccfb736','#607b8886']),0,0,512,512)
    }
    c.restore()
  }
  const signs=new Map()
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const mat=shop.material('wfArt',new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide,alphaTest:.45,toneMapped:false}))
  mat.addEventListener('dispose',()=>map.dispose())
  return (key,pts,color=0xffffff)=>{
    let x,y,w=512,h=512
    if(typeof key==='string'){
      if(!signs.has(key)){
        const i=signs.size
        if(i>=24)throw Error('WF Central lettering atlas full')
        signs.set(key,i)
        c.fillStyle='white';c.textAlign='center';c.textBaseline='middle'
        c.font='bold 51px Georgia,"Noto Sans CJK SC",serif'
        c.fillText(key,(i%3)*512+256,1056+Math.floor(i/3)*64,496)
      }
      const i=signs.get(key)
      x=i%3*512;y=1024+Math.floor(i/3)*64;h=64
    }else{x=key%3*512;y=Math.floor(key/3)*512}
    const uv=(u,v)=>[(x+2+u*(w-4))/1536,1-(y+2+(1-v)*(h-4))/1536]
    shop.quad('wfArt',pts,color,building,[uv(1,0),uv(0,0),uv(0,1),uv(1,1)])
  }
}

// Local s follows the clockwise polygon (left in an elevation), d points out.
function bay(shop,art,[x,z],[X,Z]){
  const length=hypot(X-x,Z-z),angle=atan2(Z-z,X-x),a=cos(angle),b=sin(angle)
  const point=(s,d,h)=>[x+a*s+b*d,z+b*s-a*d,h]
  function box(mat,s,d,y,w,t,h,c,kind=building){
    const [x,z]=point(s,d,y)
    shop.block(mat,x,z,y,w,t,h,c,kind,angle)
  }
  function panel(s,d,y,w,h){
    const l=s-w/2,r=s+w/2
    return [point(l,d,y),point(r,d,y),point(r,d,y+h),point(l,d,y+h)]
  }
  function sheet(mat,s,d,y,w,h,c,kind=building){
    shop.quad(mat,panel(s,d,y,w,h),c,kind,w/1.32,h/1.06)
  }
  const sign=(key,s,d,y,w,h,c)=>art(key,panel(s,d,y,w,h),c)
  function panes(s,w,y,h,d,n,col=glass,rows=2){
    sheet('wfMirror',s,d,y,w,h,col)
    for(let j=0;j<=n;j++)box('metal',s+w*(j/n-.5),d+.05,y,.071,.132,h,bronze)
    for(let j=0;j<=rows;j++)box('metal',s,d+.046,y+j*h/rows,w,.126,.077,ink)
  }
  function logo(s,d,y,r){
    for(let i=0;i<30;i++){
      const arc=(m,r,f=0)=>{
        const t=.72+m*(2*PI-1.44)/30
        return point(s-cos(t)*r,d+f,y+sin(t)*r)
      }
      shop.quad('lit',[arc(i,r),arc(i+1,r),arc(i+1,r*.67),arc(i,r*.67)],gold)
      shop.quad('metal',[arc(i,r,-.09),arc(i+1,r,-.09),arc(i+1,r),arc(i,r)],brass)
      if(i%2===0)shop.quad('metal',[arc(i,r*.95,.02),arc(i+.37,r*.95,.02),arc(i+.58,r*.74,.02),arc(i+.22,r*.74,.02)],brass)
    }
    box('lit',s-r*.78,d,y+.16*r,.12*r,.087,.72*r,gold)
  }
  function portals(s,w,mode){
    const main=mode==='jewel',lawn=mode==='lawn'
    const count=lawn?3:main?3:2
    const clear=w-(main?1.17:.36),pitch=clear/count
    const d=main?1.96:.61
    // Several planes of smoked glass, concentric luminous rings in the
    // north vestibule, and the brass-edged outer frames and push bars.
    box('metal',s,d*.21,.13,w,.42*d,4.27,ink)
    sheet('wfMirror',s,d*.44,.28,w-.18,4.02,0x7c99b0)
    for(let i=0;i<count;i++){
      const x=s+pitch*(i+.5-count/2)
      for(const k of [-1,1]){
        box('anodized',x+k*pitch/2,d-.11,.28,.073,.271,3.88,steel)
        box('metal',x+k*pitch*.228,d-.14,.286,.038,.069,3.42,gun)
        box('metal',x+k*.091,d+.15,.85,.047,.059,1.48,main?steel:brass)
        for(const h of [.935,2.236])box('metal',x+k*.091,d+.08,h,.047,.192,.044,steel)
      }
      for(const h of [.317,3.697])box('metal',x,d,h,pitch,.071,.103,steel)
      box('metal',x,d,.314,.033,.058,3.46,steel)
      if(main){
        for(let j=0;j<2;j++)for(let l=0;l<32;l++){
          const p=(u,r)=>point(x+cos(u*PI/16)*pitch*r,1.29-j*.308+sin(u*PI/16)*.262,3.069+j*.531+sin(u*PI/16)*.125)
          shop.quad('lit',[p(l,.434),p(l+1,.434),p(l+1,.382),p(l,.382)],j?0x95ddff:0x58adff)
        }
        for(const k of [-1,1]){
          const ray=(u,a)=>point(x+k*pitch*(.049+.398*u)+a,1.013+u*.396,.353+u*2.561)
          shop.quad('lit',[ray(0,0),ray(1,0),ray(1,.033),ray(0,.033)],0x91c3ee)
          box('lit',x+k*pitch*.41,1.37,.326,.033,.038,3.483,0xa0caff)
        }
      }else if(lawn){
        // Revolving drums sit below the long uninterrupted glass wall.
        for(let j=0;j<18;j++){
          const p=(u,h)=>point(x+1.797*cos(u*PI/18),d+1.794*sin(u*PI/18),h)
          shop.band('anodized',p(j,3.245),p(j+1,3.245),.32,steel)
          shop.band('metal',p(j,.264),p(j+1,.264),.089,ink)
          if(j<5||j>=13)shop.band('wfMirror',p(j,.351),p(j+1,.351),2.894,0x7997a7)
          if(j%4===1)shop.band('metal',p(j,.29),p(j+.23,.29),2.97,gun)
        }
      }
    }
    sheet('wfDoor',s,d+.036,.32,clear,3.784,0xbae2f4)
    for(let k=0;k<2;k++)box('granite',s,d+.136+k*.292,.132,w+.09,.642,.154-k*.069,ivory)
    box('metal',s,d,4.196,w+.113,.285,.165,gun)
    for(const k of [-1,1])box('metal',s+k*(w+clear)/4,d,.246,(w-clear)/2,.467,4.16,gun)
    const name=main?'王府中環   WF CENTRAL':'王府中環  WF CENTRAL'
    sign(name,s,d+.37,3.678,clear*.975,.747,main?0xfff2d5:cream)
    if(!main)box('metal',s,d+.836,4.411,w,2.37,.188,gun)
  }
  function casework(s,w,key,num){
    if(key==='entry'){
      portals(s,w,'jewel')
      // Ten folded panels per course, each with four distinct faces.
      box('metal',s,.631,4.31,w,1.353,8.064,ink)
      for(let i=0;i<10;i++)for(let j=0;j<6;j++){
        const a=s+w*(i/10-.5),b=a+w/10,y=4.384+1.333*j
        const p=point(a,1.401,y),q=point(b,1.401,y+1.32),peak=point(a+.017,1.934,y+.049)
        const u=point(a,1.401,y+1.32),v=point(b,1.401,y)
        shop.face('anodized',[u,q,peak],0xcaccce)
        shop.face('wfPanel',[q,v,peak],0xeadabc)
        shop.face('metal',[v,p,peak],steel)
        shop.face('metal',[p,u,peak],0xbfc6ca)
      }
      logo(s-w*.408,2.009,11.373,.766)
      return
    }
    const n=Math.max(2,round(w/1.88))
    box('metal',s,.59,.1,w,1.28,12.51,ink)
    sign(num%2?4:5,s,1.25,.28,w-.12,4.13)
    for(let j=0;j<=n;j++)box('metal',s+w*(j/n-.5),1.53,.22,.068,.44,4.21,bronze)
    for(const side of [-1,1]){
      box('metal',s+side*w*.497,1.54,.1,.1,.55,12.25,gun)
      box('metal',s+side*.17,1.82,1.19,.066,.18,1.05,brass)
    }
    box('anodized',s,1.57,4.24,w,.68,.24,ink)
    box('metal',s,1.57,.16,w,.66,.13,steel)
    const type=key==='watch'||key==='opal'?0:key==='Cartier'?1:key==='lace'?2:key==='IWC'?3:undefined
    if(type!==undefined){
      sign(type,s,1.69,4.5,w-.2,7.85)
      if(key==='watch'){
        sign('Jaeger-LeCoultre',s,1.74,9.48,w*.84,1.14,0x3c2319)
        sign('积 家',s,1.74,10.68,w*.65,.94,0x493227)
      }else if(type===1)sign('Cartier',s,1.76,7.42,w*1.45,1.68)
      else if(type===3)sign('IWC',s,1.76,11.11,w*1.32,1.02)
    }else if(key==='black'){
      sheet('louver',s,1.52,4.53,w,7.91,gun)
      sign('UNDER ARMOUR',s,1.66,10.68,w*.9,.75)
      for(let j=0;j<2;j++)for(let l=0;l<20;l++){
        const arc=(n,f)=>point(s+(n/20-.5)*w*.74,1.72,6.88+(1-2*j)*(sin(n*PI/20)*1.48-1.05+f))
        shop.quad('lit',[arc(l,0),arc(l+1,0),arc(l+1,.7),arc(l,.7)],ivory)
      }
    }else{
      panes(s,w-.09,4.43,7.92,1.62,n,glass,2)
      box('metal',s,1.73,4.44,w,.25,.92,ink)
      if(key)sign(key,s,1.91,4.49,w*.86,.86,cream)
    }
  }
  function store(s,w,key,index,up=height){
    casework(s,w-.92,key,index)
    box('metal',s,.93,12.38,w,1.92,.97,ink)
    sheet('louver',s,1.92,12.52,w-.72,.78,gun)
    sheet('wfPanel',s,1.75,13.38,w-.21,up-13.52,sand)
    box('lit',s,1.81,13.42,w-.33,.069,.079,0xffdda0)
    box('metal',s,.94,up-.19,w,1.97,.29,gun)
    for(const d of [-1,1]){
      const x=s+d*w*.5
      box('metal',x,1.02,.08,.45,2.09,up,ink)
      sheet('wfPanel',x,2.081,.85,.39,up-1,0xa7896c)
    }
    const x=s-w/2
    box('metal',x,2.35,4.15,.61,.97,1.84,ink)
    logo(x,2.87,5.25,.22)
  }
  function offices(count,y,h,levels,trim=true){
    const w=length/count
    for(let i=0;i<count;i++){
      const s=w*(i+.5)
      for(let j=0;j<levels;j++){
        const t=y+j*h/levels,dy=h/levels
        panes(s,w-.19,t+.16,dy-.53,.13,Math.max(2,round(w/2.44)),j%2?0xa7b3bc:0xc2c0be,j?2:1)
        box('anodized',s,.21,t,w,.56,.54,gun)
      }
      if(trim){
        box('metal',s-w/2,.27,y,.54,.72,h,ink)
        sheet('wfPanel',s-w/2,.66,y,.43,h,sand)
      }
    }
    box('metal',length/2,.18,y+h-.11,length,.68,.23,gun)
  }
  return {length,point,box,panel,sheet,sign,panes,logo,store,offices,portals}
}
function shopping(shop,front){
  for(const ring of [east,west]){
    const main=ring===east
    shop.extrude('metal',ring,.04,height-.04,gun)
    shop.cap('concrete',ring,height+.02,0xbfb6aa)
    edges(ring,(a,b,i)=>{
      const {length:L,box,sheet,store,offices,panes,sign,portals}=front(a,b)
      if(main&&i===1){
        // A recessed hotel arrival between two tall stone frames.
        const n=12,w=L/n
        for(let j=0;j<n;j++){
          const s=(j+.5)*w
          if(j>=4&&j<8){
            panes(s,w,.24,15.8,.36,5,0xe8c8b7,3)
            sheet('wfPanel',s,.78,16.04,w,5.61,sand)
            for(const x of [s-w/2,s+w/2])box('anodized',x,.52,.16,.4,1.18,21.6,ink)
          }else store(s,w,[null,'IWC',null,'entry',null,null,null,null,'Cartier',null,'lace','opal'][j],j)
        }
        box('metal',L/2,2.54,5.45,4*w,5.16,.43,gun)
        box('lit',L/2,5.15,5.49,4*w-.13,.065,.055,gold)
        sign('MANDARIN ORIENTAL',L/2,1.14,16.92,15.51,1.39,0x473527)
        for(let i=0;i<15;i++){
          const p=(t,r)=>front(a,b).point(L/2+cos(t*PI/15)*r,1.13,18.7+sin(t*PI/15)*r)
          shop.face('lit',[p(i,.12),p(i,2.07),p(i+.83,2.07)],gold)
        }
      }else if(main&&i===3){
        const widths=[11,8,9.5,9.5,8.6,L-46.6]
        let start=0
        widths.forEach((w,j)=>{
          store(start+w/2,w,['opal','IWC','entry','Cartier','black','lace'][j],j)
          start+=w
        })
      }else if(main&&[2,4,8,9].includes(i))store(L/2,L,i===2?'watch':'lace',i)
      else if(main&&[5,6,7].includes(i)){
        offices(1,i===5?4.38:.1,height-(i===5?4.38:.1),i===5?3:4,false)
        if(i===5){
          portals(L/2,L,'east')
        }
      }else if(!main&&i===11){
        panes(L/2,L,.21,height-.21,.18,10,0xacc2d0,13)
        portals(L/2,L-.7,'lawn')
      }else if(!main&&i>=8){
        const n=Math.max(1,round(L/6.69)),pitch=L/n
        for(let j=0;j<n;j++){
          const s=(j+.5)*pitch
          box('metal',s,.263,.17,pitch,.634,21.55,ink)
          for(const h of [.27,4.54,8.42,14.02,18.28]){
            const high=h===8.42?4.43:h===18.28?3.42:3.91
            panes(s,pitch-1.22,h,high,.643,3,h===.27?0xb2aba1:0xa69d98,h===.27?1:2)
          }
          for(const h of [12.91,17.361])sheet('wfPanel',s,.861,h,pitch-1.245,.832,0xe2cdb2)
          box('metal',s-pitch/2,.69,.17,1.125,.593,17.899,ink)
          sheet('wfPanel',s-pitch/2,1.031,.964,.815,17.07,0xecd6b5)
          box('metal',s-pitch/2,.592,18.049,.13,.265,3.731,gun)
          if(i>=13){
            box('anodized',s,1.187,4.072,pitch,1.237,.174,0xab6b4d)
            box('lit',s,1.714,4.04,pitch-.175,.052,.062,0xffba78)
          }
        }
      }else if((main&&i===10)||(!main&&[0,1,2,3,5,6,7].includes(i))){
        const n=Math.max(1,round(L/10.3))
        for(let j=0;j<n;j++)store((j+.5)*L/n,L/n,j%4===0?'lace':null,j)
      }else offices(Math.max(1,round(L/7.1)),.1,height-.1,4)
      box('metal',L/2,-.06,height,L,.3,.53,gun,roof)
    })
  }
  shop.extrude('metal',bridge,8.88,11.37,gun,'bridge')
  shop.cap('plain',bridge,20.29,0x617958)
  edges(bridge,(a,b,i)=>{
    if(i%2)return
    const {length:L,box,panes}=front(a,b)
    panes(L/2,L,9.45,7.82,.18,14,glass,2)
    box('louver',L/2,.18,17.27,L,.28,3.05,gun,'bridge')
    for(let j=0;j<=14;j++)box('metal',j*L/14,.4,9.01,.117,.16,11.6,ink,'bridge')
    for(let j=0;j<10;j++)box('lit',L*(j+.5)/10,-1.12,8.78,.34,.34,.14,0xffe6ab,'bridge')
  })
}

function roofs(shop,front){
  const block=(mat,x,z,y,w,d,h,c,a=0)=>shop.block(mat,x,z,y,w,d,h,c,roof,a)
  const hotelTop=36.88
  // The fifth-storey terrace sits inside the parapet around both street
  // fronts, with the fan-fold hotel glazing set back one more storey.
  shop.extrude('metal',terrace,height,5.62,ink)
  shop.cap('concrete',terrace,27.41,0xbab6ac)
  edges(terrace,(a,b)=>{
    const {length:L,offices,box}=front(a,b)
    offices(Math.max(1,round(L/6.8)),height,5.62,1,false)
    box('metal',L/2,.11,27.46,L,.16,.18,ink,roof)
    box('metal',L/2,.11,28.41,L,.12,.086,steel,roof)
    const n=Math.ceil(L/2.18)
    for(let i=0;i<=n;i++)box('metal',i*L/n,.11,27.56,.069,.086,.92,steel,roof)
  })
  shop.extrude('metal',hotel,27.36,hotelTop-27.36,ink,roof)
  shop.cap('concrete',hotel,hotelTop+.02,0xaca79e)
  edges(hotel,(a,b,i)=>{
    const {length:L,box,point,offices,logo,sign}=front(a,b)
    if(i===0){
      const n=22,w=L/n
      for(let j=0;j<n;j++){
        const u=j*w,v=u+w
        const face=front(point(u,.16,0),point(v,1.97,0))
        face.offices(1,27.44,9.54,2,false)
        shop.band('metal',point(v,.12,27.39),point(v,2.19,27.39),9.63,bronze,roof)
        shop.face('metal',[point(u,-.12,36.99),point(v,2.17,36.99),point(v,-.12,36.99)],gun,roof)
      }
      box('metal',L-8.74,2.41,27.48,16.11,.74,9.48,ink)
      box('stone',L-8.74,2.84,27.63,15.85,.26,9.12,0x997962)
      box('metal',L-8.74,3.04,27.9,8.16,.22,8.66,ink)
      logo(L-8.74,3.34,33.27,2.76)
      sign('王府中環',L-8.74,3.26,29.39,11.41,1.33,cream)
      sign('WF CENTRAL',L-8.74,3.26,28.39,6.45,.95,cream)
    }else offices(Math.max(1,round(L/6.2)),27.36,9.52,2,false)
    box('anodized',L/2,-.12,36.9,L,.27,.49,0xc8c3bf,roof)
  })
  // Long glass atrium behind the street corner and the narrower entrance
  // slot cutting through to the Wangfujing facade.
  function light(a,b,c,d,h,n,rows){
    const at=(s,t)=>[0,1].map(i=>(1-t)*(a[i]*(1-s)+b[i]*s)+t*(d[i]*(1-s)+c[i]*s))
      .concat(h+1.15*sin(PI*t))
    for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
      const p=(u,v)=>at((i+u)/n,(j+v)/rows)
      shop.quad('wfMirror',[p(0,0),p(1,0),p(1,1),p(0,1)],glass,roof)
      for(const q of [p(1,0),p(0,1)])shop.band('metal',p(0,0),q,.13,steel,roof)
    }
    for(const s of [0,1])for(let i=0;i<rows;i++){
      const p=at(s,i/rows),q=at(s,(i+1)/rows)
      shop.quad('wfMirror',[p,q,[q[0],q[1],h-.5],[p[0],p[1],h-.5]],glass,roof)
    }
    for(const t of [0,1])shop.band('metal',at(0,t),at(1,t),.23,steel,roof)
  }
  light([1114,302],[1164,301],[1164,332],[1114,325],22.18,22,12)
  light([1164,320.6],[1191,327.1],[1190.5,337.3],[1164,332],22.18,14,6)
  // Restaurant tables and planters along the Wangfujing parapet.
  for(let j=0;j<13;j++){
    const z=275+j*3.76
    block('metal',1200.76,z,21.76,.13,.13,.9,ink)
    block('stone',1200.76,z,22.63,1.15,1.13,.09,0xd4c9b4)
    for(const s of [-1,1]){
      block('metal',1200.76,z+s*.98,21.77,.61,.54,.57,bronze)
      block('plain',1200.76,z+s*1.22,22.29,.64,.11,.67,j%4?ivory:0x8e3029)
    }
  }
  for(let i=0;i<10;i++){
    const x=1113.2+i*5.4
    for(const z of [294.3,299.2]){
      block('stone',x,z,21.76,2.41,1.18,.64,0xae997d)
      block('plain',x,z,22.38,2.22,1.01,.59,0x52623c)
    }
    block('metal',x,296.8,21.76,.15,.15,.91,brass)
    block('stone',x,296.8,22.68,1.59,1.64,.11,ivory)
  }
  // Sawtooth mechanical wells, ventilation screens and inset skylights.
  for(const [x,z,w,d,n] of [[1139,280.3,45,13.2,5],[1180.2,293.7,17.6,38.7,6],
    [1079,337.8,19.78,5.71,3],[1069.21,276.7,19.19,4.3,2]]){
    block('metal',x,z,hotelTop+.13,w+.5,d+.5,.35,gun)
    for(let j=0;j<n;j++){
      const y=z-d/2+d*(j+.5)/n
      block('louver',x,y,hotelTop+.55,w,d/n-.24,.27,0x777e7e)
      block('metal',x,y+d/(2*n),hotelTop+.44,w,.09,.54,steel)
    }
    for(let i=0;i<w;i+=2.47)block('anodized',x-w/2+i,z,hotelTop+.86,.07,d,.06,0xb5b3ab)
  }
  for(const [x,z,w,d] of [[1083,307,21,27],[1100,288,12,17],[1054,336,9,9],[1181,291,4,13]]){
    block('concrete',x,z,hotelTop+.05,w,d,1.45,0xb7ad9a)
    for(let i=0;i<4;i++)block('louver',x-w*.36+i*w*.24,z,hotelTop+1.53,w*.17,d*.62,.42,0x575951)
  }
  for(const [x,z,w,d] of [[981.61,290.66,50.26,25.76],[990.01,335.39,12.41,29.2]]){
    block('concrete',x,z,21.81,w,d,.27,0xc8c1ac)
    for(let j=0;j<7;j++)block(j%3?'metal':'louver',x+w*(j-3)*.133,z,22.08,1.19,d*(.48+.31*(j%2)),.46,j%2?0xa7a79a:0x777163)
  }
}
function street(shop){
  const p=(ring,h,col,mat='paver')=>shop.cap(mat,ring,h,col,'ground')
  // Ground stops short of the surviving courtyards to the west. Keep
  // the N–S service road open at the base of the elevated passage.
  p([[943,266],[1019,264],[1016,277],[952,281],[960,302],[970,309],
    [986,306],[986,330],[963,331],[957,306]],.14,0xb5b0a4)
  p([[1021,352],[1047,255],[1209,252],[1208,357],[1021,357]],.13,0xbdb6a7)
  for(let j=0;j<9;j++){
    const z=272.6+j*8.93
    shop.block('metal',1207.37,z,.16,.13,.21,.94,ink,'ground')
    shop.block('lit',1207.37,z,1.1,.15,.23,.11,cream,'ground')
  }
}
export function buildWfCentral(ctx){
  const shop=apmShop(ctx,wfWorld),art=finishes(shop)
  const front=(a,b)=>bay(shop,art,a,b)
  shopping(shop,front)
  roofs(shop,front)
  street(shop)
  wfGarden(shop,ctx)
  shop.finish()
}
