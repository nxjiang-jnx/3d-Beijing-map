import * as T from 'three'
import {apmShop} from './apmSurface.js'

// Wangfujing Yintai in88, Beijing. OSM 476128739 and both Beijing-3
// 1_1_-1 orthophotos, June and December 2025. The wall is a continuous
// double skin. Roof displacement reverses between the acquisitions.
// https://www.china-yintai.com/zh-CN/business/commercial-group/in77
// The developer's photograph 2021-外立面-1 shows the two-level boutique
// fronts, five luminous bands, corner lettering and the glazed breaks.
// Store names are dated to that view. Elevations and yard-side details
// are reconstructed to scale from exterior evidence, not surveyed.
const wall='building',roof='roof',ground='ground',green='green'
const {sin,cos,PI,hypot,atan2}=Math
const dark=0x303237,frame=0x525959,steel=0x919994,al=0xc8cac2,cream=0xe2d8bf
const podium=11.45,height=34.6,pitch=(height-podium)/5
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
const circle=(x,z,r,n=12)=>Array.from({length:n},(_,i)=>[x+r*cos(2*PI*i/n),z+r*sin(2*PI*i/n)])
const bearing=([x,z],[X,Z])=>atan2(Z-z,X-x)
const distance=([x,z],[X,Z])=>hypot(x-X,z-Z)
const mid=(a,b,t=.5)=>a.map((v,i)=>v+(b[i]-v)*t)

// Track distance along the wave so all mullions, panels and sign glyphs
// follow the same curve, including the oblique southwestern entry.
const controls=[[54.88,-224.7],[47.4,-224.37],[39,-226.1],[29.8,-224.5],
  [19.3,-226.62],[12.3,-225.51],[6.75,-225.3],[4.9,-222.62],
  [6.17,-209.5],[4.91,-201.18],[6.12,-192.44],[5.3,-183.27],
  [7.44,-174.43],[10.35,-168.86],[9.48,-158.6],[11.37,-148.6],
  [9.52,-141.2],[10.28,-135.7],[8.85,-128.58],[8.93,-123.7],
  [13.7,-116.9],[20.5,-111.67],[27.83,-111.58],[37.82,-113.47],
  [48.7,-111.49],[56.84,-112.65],[62.2,-112.17],[65.03,-114.8],
  [63.68,-119.48],[65.12,-129.66],[64.4,-147.33]]
function alignment(){
  const n=controls.length-1
  const spline=new T.CatmullRomCurve3(controls.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal')
  spline.arcLengthDivisions=n*20
  const l=spline.getLength()
  function point(s,offset=0,h=0){
    const t=Math.max(0,Math.min(1,s/l)),r=spline.getPointAt(t),v=spline.getTangentAt(t)
    return [r.x-offset*v.z,r.z+offset*v.x,h]
  }
  function nearest(x,z){
    let best=Infinity,out=0
    for(let j=0;j<=l*5;j++){
      const d=distance([x,z],point(j/5))
      if(d<best){best=d;out=j*.2}
    }
    return out
  }
  return {l,point,nearest}
}

function materials(shop){
  // Gradient frit on a reflective back pane. Meter-space dots become
  // a smooth partial cover when their projected spacing is sub-pixel.
  const mat=new T.MeshStandardMaterial({roughness:.32,metalness:.13,side:T.DoubleSide,vertexColors:true})
  mat.name='王府井银泰 · 渐变釉点夹层玻璃'
  mat.onBeforeCompile=s=>{
    const varying='varying vec2 inCoord; varying vec3 inWorld;\n'
    s.vertexShader=varying+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\ninCoord=uv; inWorld=(modelMatrix*vec4(position,1.)).xyz;')
    s.fragmentShader=varying+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      {
        vec3 n=normalize(cross(dFdx(inWorld),dFdy(inWorld)));
        vec3 view=normalize(inWorld-cameraPosition);
        vec3 reflected=reflect(view,n);
        float edge=pow(1.-abs(dot(view,n)),3.);
        vec3 tint=mix(vec3(.065,.105,.141),vec3(.20,.34,.46),smoothstep(-.1,.4,reflected.y));
        float s=reflected.x*1.8+reflected.z;
        float line= .06+.13*sin(4.*s)+.12*step(.48,fract(s*2.5));
        float light=smoothstep(line-.018,line+.018,reflected.y);
        tint*=.69+.31*light;
        tint+= .049*vec3(.81,.87,.92)*smoothstep(.68,.75,sin(s*33.))*(1.-light);
        vec2 d=fract(inCoord*vec2(18.,85.))-.5;
        float fade=smoothstep(.3,.98,fwidth(inCoord.x)*18.);
        float dots=mix(1.-smoothstep(.28,.41,length(d)),.48,fade);
        float veil=.13+.41*pow(1.-inCoord.y,1.45)+.13*dots;
        vec3 pearl=vec3(.65,.71,.72);
        vec3 c=mix(tint,pearl,veil)+edge*.102;
        c+=vec3(.12,.103,.081)*exp(-abs(inCoord.y-.08)*9.);
        diffuseColor.rgb*=c;
      }
    `)
  }
  mat.customProgramCacheKey=()=>'in88-frit-2'
  shop.material('inFrit',mat)
  const canvas=document.createElement('canvas')
  canvas.width=2048;canvas.height=2048
  const c=canvas.getContext('2d')
  c.textAlign='center'
  c.textBaseline='middle'
  function label(s,x,y,font,size,maxWidth){
    c.font=font
    c.fillStyle='#fff'
    c.fillText(s,x,y+size*.027,maxWidth)
  }
  // Channel letters and a perforated monogram, no photo maps.
  label('in',515,483,'bold 945px Georgia, serif',945,967)
  c.globalCompositeOperation='destination-out'
  c.fillStyle='#000'
  for(let k=0;k<128;k++){
    c.fillRect(k*8,0,2.4,1024)
    c.fillRect(0,k*8,1024,2.4)
  }
  c.globalCompositeOperation='source-over'
  label('银 泰',1536,360,'bold 302px "Noto Sans CJK SC", sans-serif',302,904)
  label('Y I N T A I',1536,688,'bold 143px Arial, sans-serif',143,859)
  const labels=['P R A D A','MIU MIU','TIFFANY & CO.','in88']
  for(let j=0;j<4;j++)label(labels[j],1024,1152+256*j,'bold 182px Georgia, serif',182,1910)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  const signs=new T.MeshBasicMaterial({map,side:T.DoubleSide,vertexColors:true,transparent:true,depthWrite:false,alphaTest:.13})
  signs.name='王府井银泰 · 发光字与矩阵灯'
  shop.material('inSigns',signs)
  const display=document.createElement('canvas')
  display.width=1024
  display.height=640
  const g=display.getContext('2d')
  for(let i=0;i<4;i++){
    g.save()
    g.translate(i*256,0)
    const wash=g.createLinearGradient(0,0,0,640)
    wash.addColorStop(0,'#fdf5da')
    wash.addColorStop(.36,['#d8a687','#adccce','#e7bfa3','#c98c83'][i])
    wash.addColorStop(1,'#4a3a39')
    g.fillStyle=wash
    g.fillRect(0,0,256,640)
    for(let k=0;k<3;k++){
      const x=21+((i+k)%3)*79,y=235+102*k
      g.fillStyle='#dcc5a6'
      g.fillRect(x+28,y+10,4,594-y)
      g.fillStyle='#f8e8cc'
      g.fillRect(x-4,y,68,12)
      const colour=['#4c2b25','#914d35','#e9d999','#374043'][(i+k)%4]
      g.strokeStyle=colour
      g.lineWidth=4
      g.beginPath()
      g.arc(x+30,y-35,15,Math.PI,Math.PI*2)
      g.stroke()
      g.fillStyle=colour
      g.fillRect(x,y-36,60,34)
      g.fillStyle='#e3c28e'
      g.fillRect(x+25,y-22,10,5)
    }
    g.fillStyle='#b9a488'
    g.fillRect(12,587,232,53)
    g.fillStyle='rgba(255,255,255,.15)'
    g.beginPath()
    g.moveTo(5,20);g.lineTo(71,20);g.lineTo(216,603);g.lineTo(160,603);g.fill()
    g.restore()
  }
  const posters=new T.CanvasTexture(display)
  posters.colorSpace=T.SRGBColorSpace
  posters.anisotropy=4
  const window=new T.MeshBasicMaterial({map:posters,side:T.DoubleSide})
  window.name='王府井银泰 · 橱窗陈列'
  shop.material('inCases',window)
}

function curtain(shop,curve){
  const {l,point:p,nearest}=curve
  const N=Math.round(l/2.23),step=l/N
  const edge=Array.from({length:N+1},(_,j)=>p(j*step,0).slice(0,2))
  const shell=[...edge,[54.32,-149.68],[54.32,-161.6]]
  shop.extrude('metal',shell,.1,height-.3,0x414951)
  shop.cap('concrete',shell,height-.16,0xb6b1aa)
  const shopLine=(m,a,b,r,base,top,c,k=wall,uv)=>
    shop.quad(m,[p(a,r,base),p(b,r,base),p(b,r,top),p(a,r,top)],c,k,uv)
  const ledge=(a,b,base,inner,outer,c,k=wall)=>shop.quad('anodized',
    [p(a,inner,base),p(b,inner,base),p(b,outer,base),p(a,outer,base)],c,k)
  const buttress=(s,base,top,r,d,w,col)=>{
    const a=p(s-.1,r),b=p(s+.1,r),[x,z]=p(s,r)
    shop.block('anodized',x,z,base,w,d,top-base,col,wall,bearing(a,b))
  }
  const break1=nearest(5,-187),break2=nearest(9,-157)
  const north=nearest(5,-222),corner=nearest(11,-120),end=nearest(65,-114)
  for(let i=0;i<N;i++){
    const a=i*step,b=(i+1)*step
    const slot=Math.abs(a-break1)<2.3||Math.abs(a-break2)<1.15
    const r=slot?.21:1.04
    for(let j=0;j<5;j++){
      const h=podium+j*pitch
      const tint=[0xf0f5f8,0xfafafa,0xe7eff0,0xf3f5f5][(i+j*3)%4]
      const uv=[[a,0],[b,0],[b,1],[a,1]]
      shopLine(slot?'glass':'inFrit',a,b,r,h+.28,h+pitch,slot?0xb9e4ed:tint,wall,uv)
      shopLine('anodized',a,b,r+.028,h,h+.28,frame)
      shopLine('lit',a,b,r+.036,h+.29,h+.35,0xdcd3b7)
      ledge(a,b,h,r-.14,r+.09,steel)
      if(!slot)shopLine('anodized',a,b,r+.012,h+pitch-.39,h+pitch-.35,steel)
    }
    buttress(a,podium,height,r,.128,.086,frame)
    if((i>0)&&slot!==(Math.abs(a-step-break1)<2.3||Math.abs(a-step-break2)<1.15))
      buttress(a,podium,height,.53,1.24,.23,steel)
    ledge(a,b,podium,-.1,r+.17,dark)
    shopLine('metal',a,b,r+.17,podium-.29,podium+.07,dark)
    ledge(a,b,height,-.08,r+.12,al,roof)
    shopLine('anodized',a,b,r+.06,height-.12,height+.21,al,roof)
    shopLine('stone',a,b,-.003,height-.24,height+.19,cream,roof)
    // A louvred, undulating plant screen set back from the glass edge.
    const screen=(s)=>height+1.05+.61*cos(s*.23)+.36*sin(s*.38)+
      1.38*Math.exp(-((s-corner)**2)/100)
    const band=(m,offset,H,c)=>shop.quad(m,[p(a,-2.05,screen(a)+offset),p(b,-2.05,screen(b)+offset),
      p(b,-2.05,screen(b)+offset+H),p(a,-2.05,screen(a)+offset+H)],c,roof)
    shop.quad('louver',[p(a,-2.05,height-.21),p(b,-2.05,height-.21),p(b,-2.05,screen(b)),p(a,-2.05,screen(a))],
      a>north+12&&a<corner-20?0xad6761:0x938e8a,roof)
    band('metal',0,.12,al)
  }

  function sign(id,s,w,h,y,c,r){
    const n=Math.ceil(w/.83)
    const [U,V,W,H]=id===0?[0,.5,.5,.5]:id===1?[.5,.5,.5,.5]:[0,(5-id)*.125,1,.125]
    for(let j=0;j<n;j++){
      const u=j/n,v=(j+1)/n
      shopLine('inSigns',s+(u-.5)*w,s+(v-.5)*w,r,y,y+h,c,wall,
        [[U+u*W,V],[U+v*W,V],[U+v*W,V+H],[U+u*W,V+H]])
    }
  }
  sign(0,corner-1.5,17.9,19.2,12.4,0xa5e1fa,1.21)
  sign(1,corner-3.4,8.13,5.2,height-.63,0xeffaff,1.28)
  for(const offset of [-4.5,-2.5,-.45])buttress(corner+offset,height,height+2.61,.72,.11,.1,steel)

  function bay(a,b,col,mat,mode,brand){
    const n=Math.max(2,Math.round((b-a)/1.85)),w=(b-a)/n
    for(let j=0;j<n;j++){
      const s=a+j*w,t=s+w,r=mode==='door'?.17:.72
      shopLine('granite',s,t,r,.13,.52,0x77736a)
      shopLine(mode==='door'?'glass':'darkGlass',s,t,r,.52,5.38,0xc5d7d0)
      if(mode==='door'){
        shopLine('glass',s,t,r,5.38,11.18,0xc3d4d8)
        shopLine('metal',s,t,r+.06,3.31,3.47,steel)
        if(j%2)buttress(s+.11,.98,2.26,r+.08,.17,.047,al)
        ledge(s,t,5.51,0,3.57,al)
        shopLine('metal',s,t,3.56,5.51,5.8,frame)
        buttress(s,5.36,5.53,1.78,3.53,.13,frame)
      }else{
        shopLine(mat,s,t,r,5.38,podium-.25,col)
        if(mode==='rib')for(let k=1;k<6;k++)
          shopLine('anodized',s+w*k/6,s+w*k/6+.058,r+.046,5.38,podium-.25,0xb8aaa0)
        if(mode==='gold')shopLine('lit',s,t,r+.036,5.41,5.51,0xfde3b5)
      }
      buttress(s,.13,podium-.28,r+.075,.21,.085,mode==='gold'?0x9b8269:frame)
      shopLine('anodized',s,t,r+.115,5.22,5.37,frame)
      // Recessed showcases retain their own curved sill and poster bays.
      if(mode!=='door'&&j%4!==3){
        shopLine('anodized',s+.07,t-.07,r+.068,.65,5.04,0x3b3533)
        const u=((j+Math.round(a))%4)*.25
        shopLine('inCases',s+.18,t-.18,r+.112,.79,4.92,0xffffff,wall,
          [[u+.003,0],[u+.247,0],[u+.247,1],[u+.003,1]])
      }
    }
    buttress(a,.12,podium,.23,1.43,.29,dark)
    if(brand!==undefined){
      const count=Math.max(1,Math.round((b-a)/15))
      for(let j=0;j<count;j++)sign(brand,a+(b-a)*(j+.5)/count,Math.min(9.4,(b-a)/count*.82),
        brand===5?2.32:1.39,7.41,mode==='gold'?0x201e1c:0xfff4d5,.92)
    }
  }
  bay(0,north,0x8f8d8b,'granite','rib')
  bay(north,north+9,0x825743,'metal','warm')
  bay(north+9,break1-6,0x9a7155,'metal','warm')
  bay(break1-6,break1+6,steel,'glass','door',5)
  bay(break1+6,break2-8,0x62babb,'anodized','blue',4)
  bay(break2-8,corner-14,0xb2a49c,'anodized','rib',3)
  bay(corner-14,corner+16,0xd8bc93,'lit','gold',2)
  bay(corner+16,corner+24,steel,'glass','door',5)
  bay(corner+24,end,0xc2b19a,'anodized','rib')
  bay(end,l,0x918c85,'granite','rib')
}

function serviceWing(shop){
  const h=10.94
  const plan=[[62,-147.15],[94.49,-146.15],[98.46,-117.9],[96.32,-101.77],
    [72.54,-105.76],[44.32,-111.69],[58,-121]]
  shop.extrude('granite',plan,.1,h-.1,0xa29a92)
  shop.cap('concrete',plan,h+.03,0xb9b6ad)
  function wallRun(a,b,H,n,publicSide=false){
    const l=distance(a,b),w=l/n,angle=bearing(a,b)
    function box(m,t,o,h,width,d,y,c,k=wall){
      const [x,z]=mid(a,b,t)
      shop.block(m,x+o*sin(angle),z-o*cos(angle),h,width,d,y,c,k,angle)
    }
    box('granite',.5,.03,.1,l,.23,.5,frame)
    for(let j=0;j<n;j++){
      const t=(j+.5)/n
      box('anodized',t,.088,.61,w-.47,.24,4.02,dark)
      box(publicSide?'glass':'louver',t,.24,.72,w-.69,.18,3.84,publicSide?0xdeded4:steel)
      box('metal',t,.65,4.66,w-.12,1.38,.16,frame)
      for(let k=0;k<(H>20?6:1);k++){
        const y=6+k*4.43
        box(k%3===1?'louver':'darkGlass',t,.15,y,w-.87,.2,2.71,k%3===1?steel:0xc6dadb)
        for(let m=-1;m<=1;m++)box('metal',t+m*.22/n,.28,y,.086,.11,2.78,steel)
      }
      box('stone',j/n,.13,.66,.44,.45,H-1,0xb9b5b0)
    }
    for(let y=5.31;y<H-.6;y+=4.43)box('stone',.5,.03,y,l,.4,.45,0xaba6a1)
    box('concrete',.5,.01,H-.33,l,.42,.92,al,roof)
    box('metal',.5,.01,H+.59,l,.55,.11,steel,roof)
  }
  for(let j=0;j<4;j++)wallRun(plan[j],plan[j+1],h,[5,5,3,4][j],j>=2)
  wallRun([54.88,-224.7],[54.32,-161.6],height,10)
  wallRun([54.32,-161.6],[54.32,-149.68],height,2)
  wallRun([54.32,-149.68],[64.4,-147.33],height,2)
  for(let k=0;k<3;k++){
    const z=-134.2+k*5.87
    shop.block('louver',81.38,z,h+.04,19.85,4.77,2.15,steel,roof,.052)
    shop.block('metal',81.38,z,h+2.19,20.21,4.91,.24,0xe3e1d7,roof,.052)
    for(let j=0;j<9;j++)shop.block('anodized',73+j*2.1,z+(j-4)*.107,h+2.43,.083,4.91,.062,al,roof,.052)
  }
}

function pavement(shop){
  const apron=[[-10,-238],[57,-238],[57,-227],[3,-227],[4,-206],[14,-153],
    [22,-126],[35,-115],[69,-113],[69,-103],[5,-102],[-10,-110]]
  shop.cap('paver',apron,.135,0xb6a99c,ground)
  shop.cap('paver',[[-25,-277],[-10,-277],[-10,-174],[-25,-174]],.126,0x9d8278,ground)
  for(const x of [-24.55,-10.48])
    shop.block('granite',x,-225.52,.126,.37,103,.024,0x928980,ground)
  for(const x of [-8.7,-7.65,-2.78])
    shop.block('granite',x,-175,.135,.22,122,.029,0x8b7973,ground)
  for(const z of [-218.7,-207,-191.1,-175.4,-164.45,-145,-134]){
    shop.block('granite',-6.34,z,.137,2.55,2.68,.22,0x908780,ground)
    shop.block('plain',-6.34,z,.357,2.14,2.31,.08,0x697650,green)
    shop.block('granite',-6.34,z+2.39,.137,2.64,.52,.48,steel,ground)
    for(let k=0;k<4;k++)shop.block('plain',-6.34,z+2.19+.13*k,.617,2.71,.105,.079,0x895f48,ground)
  }
  for(const [x,z] of [[-3,-204],[-3,-171],[-3,-133],[29,-106.6]]){
    shop.extrude('metal',circle(x,z,.15,8),.13,7.03,frame,ground)
    shop.block('metal',x,z,7.16,1.62,.29,.14,frame,ground)
    for(const f of [-1,1])shop.extrude('lit',circle(x+.71*f,z,.23,8),7.3,.69,0xe9e2d2,ground)
  }
  for(let i=0;i<12;i++)shop.extrude('metal',circle(10.72+2.4*i,-104.84,.14,8),.135,.89,steel,ground)

  // The paired shafts and site enclosure show up on the summer image.
  // Winter shadow obscures the floor, so the depth is deliberately omitted.
  const site=[[-14.6,-277],[41.6,-276.8],[46,-269.3],[83.7,-269.3],[83.7,-248.2],
    [62,-248.2],[40.1,-242],[-14.6,-242]]
  shop.cap('concrete',site,.112,0xb3a697,ground)
  for(let i=0;i<site.length;i++){
    const a=site[i],b=site[(i+1)%site.length]
    const [x,z]=mid(a,b)
    shop.block('metal',x,z,.11,distance(a,b),.19,2.15,0x7c8d86,'wall',bearing(a,b))
    shop.block('metal',x,z,2.26,distance(a,b),.32,.12,steel,'wall',bearing(a,b))
  }
  for(const x of [8.81,29.77]){
    shop.block('concrete',x,-252.6,.12,11.31,8.94,.32,0x9f988c,ground)
    shop.block('metal',x,-252.6,.44,9.56,7.28,.08,0x565a58,ground)
    for(let k=0;k<6;k++)
      shop.block('metal',x-4.5+k*1.8,-252.6,.52,.18,7.44,.135,0x827e70,ground)
  }
}

function equipment(shop){
  const h=height-.16
  function cabin(x,z,w,d,H){
    shop.block('concrete',x,z,h,w,d,H,0xbab4ad,roof)
    shop.block('concrete',x,z,h+H,w+.15,d+.15,.16,0xb6b2ab,roof)
    for(const f of [-1,1]){
      shop.block('louver',x,z+f*d*.5,h+.28,w-.8,.15,H-.46,steel,roof)
      shop.block('granite',x+f*w*.5,z,h+H+.16,.17,d,.35,al,roof)
    }
  }
  cabin(30.27,-188.2,27.44,42.64,2.93)
  cabin(45.86,-163.4,8.08,13.12,2.25)
  cabin(28,-214.1,17.48,6.68,1.89)
  cabin(30,-149.8,14.88,8.94,3.23)
  cabin(54.48,-141.47,12.83,6.98,2.43)
  for(const side of [-1,1])
    shop.block('metal',30.27,-188.2+side*16.9,h+3.1,27.46,.32,.15,al,roof)
  function fans(x,z,n){
    shop.block('louver',x,z,h,3.62,n*3.5,1.72,steel,roof)
    for(let j=0;j<n;j++){
      const Z=z+(j-(n-1)/2)*3.5
      shop.block('anodized',x,Z,h+1.72,3.52,3.37,.12,al,roof)
      shop.extrude('metal',circle(x,Z,1.41),h+1.84,.12,dark,roof)
      for(let k=0;k<4;k++)shop.block('metal',x,Z,h+1.96,2.29,.16,.06,steel,roof,k*PI/4)
      shop.extrude('anodized',circle(x,Z,.31),h+2.02,.09,al,roof)
    }
    shop.block('anodized',x+1.94,z,h+.69,.25,n*3.5,.22,al,roof)
  }
  fans(49.21,-191.8,10)
  fans(45.7,-216.8,3)
  fans(42.62,-130.6,5)
  fans(21.11,-138.19,3)
  fans(36,-159.5,3)
  fans(56.23,-128.4,4)
  // Rounded rectangular skylight just inside the southern curtain.
  const light=[]
  for(let j=0;j<4;j++)for(let k=0;k<=5;k++){
    const a=(j+k/5)*PI*.5
    light.push([32.28+(j===0||j===3?2.84:-2.84)+2.29*cos(a),
      -127.73+(j<2?4.96:-4.96)+2.29*sin(a)])
  }
  shop.extrude('anodized',light,h,.74,0xe2e3df,roof)
  const center=[32.28,-127.73]
  for(let j=0;j<light.length;j++){
    const a=light[j],b=light[(j+1)%light.length]
    shop.face('glass',[[...a,h+.74],[...b,h+.74],[...center,h+1.89]],0xe1f4f7,roof)
    shop.face('anodized',[[...a,h+.78],[...mid(a,b,.045),h+.78],[...center,h+1.93]],al,roof)
  }
}

export function buildWfIn88(ctx){
  const shop=apmShop(ctx)
  materials(shop)
  curtain(shop,alignment())
  serviceWing(shop)
  equipment(shop)
  pavement(shop)
  shop.finish()
}
