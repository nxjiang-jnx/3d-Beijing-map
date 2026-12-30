import * as T from 'three'
import {apmShop} from './apmSurface.js'

// Olympic Green. Coordinates within each site are [east, south, height] m.
// Sources: OpenStreetMap contributors (ODbL), ways 161298694 and 55884004,
// architecture-v1 parts and Beijing-3 June/December 2025 1_0_-10, 1_-1_-10.
// Both sites have their own surveyed grid. No imagery is baked into the model.
const {sin,cos,hypot,atan2,PI}=Math
const roof='roof',building='building',ground='ground'
const chalk=0xf4f3ec,silver=0xd5d9da,aluminium=0xb6bdc1,ash=0x737f87,iron=0x414b52
const pane=0xaabed0,blue=0x829daf,tint=0x688293
const rect=(x,z,X,Z)=>[[x,z],[X,z],[X,Z],[x,Z]]
const edges=(ring,cb)=>ring.forEach((a,i)=>cb(a,ring[(i+1)%ring.length],i))
const disk=(x,z,r,n=16)=>Array.from({length:n},(_,i)=>[x+r*cos(2*PI*i/n),z+r*sin(2*PI*i/n)])
function strip(s,id,a,b,y,w,h,c,k=roof){
  const dx=b[0]-a[0],dz=b[1]-a[1]
  s.block(id,(a[0]+b[0])/2,(a[1]+b[1])/2,y,hypot(dx,dz),w,h,c,k,atan2(dz,dx))
}

function site(ctx,x0,z0,t){
  const a=cos(t),b=sin(t)
  const s=apmShop(ctx,(x,z,h)=>[x0+a*x-b*z,h,z0+b*x+a*z])
  // The plate glass has a cool reflected sky, dark spandrels and a
  // narrow horizon. UVs describe actual glazing bays, including the returns.
  const glass=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.22,metalness:.14})
  glass.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 panel; varying vec3 positionWS;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\npanel=uv;positionWS=(modelMatrix*vec4(position,1.)).xyz;')
    shader.fragmentShader='varying vec2 panel; varying vec3 positionWS;\n'+shader.fragmentShader.replace(
      '#include <color_fragment>',`
      #include <color_fragment>
      {
      vec3 p=positionWS;
      vec3 ray=normalize(p-cameraPosition);
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      vec3 r=reflect(ray,n);
      vec2 ij=floor(panel);
      vec3 q=fract(vec3(ij.xyx)*vec3(.1031,.11369,.13787));
      q+=dot(q,q.yzx+19.19);
      float v=fract((q.x+q.y)*q.z);
      float sky=smoothstep(-.04,.18,r.y+.018*sin(r.x*33.+r.z*44.));
      float fres=pow(1.-abs(dot(ray,n)),2.);
      vec3 light=mix(vec3(.38,.37,.33),vec3(.89,1.,1.13),sky);
      vec2 aa=max(fwidth(panel),vec2(.0001));
      vec2 d=abs(fract(panel-.5)-.5);
      vec2 joint=(1.-smoothstep(vec2(.012)-aa*.55,vec2(.012)+aa*.55,d))*(1.-smoothstep(vec2(.15),vec2(.62),aa));
      diffuseColor.rgb*=light*(.89+.16*v+.27*fres)*(1.-.77*max(joint.x,joint.y));
      }
      `)
  }
  glass.customProgramCacheKey=()=>'olympic-curtain'
  s.material('curtain',glass)
  return s
}

function letter(s,name,cn,en,color){
  const canvas=document.createElement('canvas')
  canvas.width=2048
  canvas.height=256
  const g=canvas.getContext('2d')
  g.textAlign='center'
  g.fillStyle=color
  g.font='bold 178px "KaiTi","Noto Serif CJK SC",serif'
  for(let j=0;j<cn.length;j++)g.fillText(cn[j],2048*(j+.5)/cn.length,163)
  g.font='bold 68px Arial,sans-serif'
  g.fillText(en,1024,245,2020)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  s.material(name,new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.32}))
}

function mechanical(s,x,z,h,n,m,dx=3.3,dz=4.1){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const a=x+i*dx,b=z+j*dz
    s.block('louver',a,b,h,2.45,3.18,1.38,ash,roof)
    s.block('metal',a,b,h+1.38,2.58,3.29,.13,silver,roof)
    s.cap('plain',disk(a,b,1,12),h+1.53,iron,roof)
    for(const u of [-.69,-.46,-.23,0,.23,.46,.69])
      s.block('metal',a+u,b,h+1.56,.052,1.94,0,aluminium,roof)
  }
}

// Phase I only. RMJM's two southeast views establish the eave, glass
// corner, faceted sill, exposed blades, side louvres and narrow fascia.
// https://rmjm.com/portfolio/china-national-convention-centre/
// Parts 1459448117–21, 1460560739, 1460578626. Interpolate the 42, 35,
// 30 m control levels continuously along the bent edge. Its plan bows
// inward independently of the section, as measured in both orthophotos.
const hallLength=400.9
const arch=z=>((2*z-hallLength)/hallLength)**2
const rimX=z=>135.2+10.2*arch(z)
const wallX=z=>rimX(z)-6.4
const riseAt=z=>30.25+11.75*arch(z)

function foyer(s){
  // The 64 primary blades stand forward of the segmented glass line.
  // Join the high roof strips to the service roof, leaving a true opening
  // over the independent raised conference chamber in the south wing.
  const n=64,bay=hallLength/n
  const grid=Array.from({length:n+1},(_,i)=>bay*i)
  const cuts=[...grid,42.8,235.6,265,283.2,378.1].sort((a,b)=>a-b)
  for(let i=1;i<cuts.length;i++){
    const a=cuts[i-1],b=cuts[i],m=(a+b)/2
    const left=m<42.8?0:m<265?108.45:-3.5
    const section=(l,r)=>{
      const p=(x,z,h=0)=>[typeof x==='number'?x:x(z),z,riseAt(z)+h]
      s.face('plain',[p(l,a),p(l,b),p(r,b),p(r,a)],chalk,roof)
      s.face('metal',[p(l,a,-.92),p(r,a,-.92),p(r,b,-.92),p(l,b,-.92)],silver,roof)
      for(const x of [l,r]){
        const fascia=x===rimX
        s.face('anodized',[p(x,a,-.92),p(x,b,-.92),p(x,b),p(x,a)],fascia?chalk:aluminium,roof)
      }
    }
    if(m>=283.2&&m<=378.1){section(left,9.6);section(92.8,rimX)}
    else section(left,rimX)
    const la=riseAt(a),lb=riseAt(b)
    const glass=(h,k,t,count,shade)=>{
      const q=(z,y)=>[wallX(z),z,y]
      s.face('curtain',[q(a,h),q(b,h),q(b,k??lb-.89),q(a,k??la-.89)],shade,building,
        [[a*4/bay,t],[b*4/bay,t],[b*4/bay,t+count],[a*4/bay,t+count]])
    }
    glass(.14,4.25,0,2,tint)
    glass(5.47,undefined,0,Math.round((riseAt(m)-6.3)/1.83),pane)
    const sill=[[0,4.15],[.46,4.27],[.87,4.55],[1.04,5.1],[1.04,5.5],[0,5.54]]
    for(let j=1;j<sill.length;j++){
      const pt=(z,[x,h])=>[wallX(z)+x,z,h]
      s.face('anodized',[pt(a,sill[j-1]),pt(b,sill[j-1]),pt(b,sill[j]),pt(a,sill[j])],aluminium)
    }
    const lower=m<42.8?0:m<235.6?22.5:m<265?14.85:0
    // Outer return on the west. The large meeting room interrupts the
    // roof on the inside only. Keep a narrow wrapped band at its foot.
    const outer=(z,h)=>[left,z,h]
    s.face('anodized',[outer(a,lower),outer(b,lower),outer(b,lb-.91),outer(a,la-.91)],aluminium)
    if(left<108){
      for(const y of [1.2,8.2,14.7,21.4])
        s.band('curtain',[left-.12,a,y],[left-.12,b,y],4.4,tint,building,(b-a)*.55,2)
    }
  }
  for(let i=1;i<n;i++){
    const z=grid[i],x=wallX(z),h=riseAt(z)
    s.block('anodized',x+.5,z,5.38,1.32,.38,h-6.25,silver)
    s.block('metal',x+1.16,z,5.38,.07,.44,h-6.25,ash)
    s.block('metal',x+.13,z,.16,.35,.26,4.07,iron)
    // The roof seam follows the main bays and continues over the end returns.
    const left=z<42.8?0:z<265?108.45:z<283.2||z>378.1?-3.5:92.8
    s.block('plain',(left+rimX(z))/2,z,h+.027,rimX(z)-left,.075,0,aluminium,roof)
  }
  for(const z of [0,hallLength]){
    const outward=z===0?-1:1,left=z===0?0:-3.5,X=wallX(z)
    const wall=(m,x,X,y,h,d,c,n=1)=>s.band(m,[x,z+d*outward,y],[X,z+d*outward,y],h,c,building,(X-x)/2.18,n)
    wall('curtain',left,X,.12,4.18,0,tint,2)
    wall('curtain',X-17.6,X,4.28,36.81,0,pane,20)
    wall('anodized',left,X-17.6,4.28,36.82,0,silver)
    wall('curtain',left,X-17.6,5.98,6.26,.09,blue,4)
    wall('louver',left,X-17.6,24.3,16.81,.09,iron)
    wall('plain',left,rimX(z),41.08,.92,0,chalk)
    for(let j=0;j<14;j++)wall('metal',left,X-17.6,24.6+j*1.15,.22,.35,silver)
    for(let j=0;j<7;j++)wall('metal',left,X-17.6,12.7+j*1.64,.076,.24,ash)
    for(let x=left+.1;x<=X-17.6;x+=3.21)s.block('metal',x,z+outward*.14,12.36,.071,.2,11.94,ash)
    s.block('anodized',X-17.65,z+outward*.21,4.26,.71,.87,36.87,silver)
    // Slight projecting canopy beyond the glass end wall.
    s.block('anodized',(rimX(z)+left)/2,z+outward*1.08,41.12,rimX(z)-left,2.15,.87,chalk,roof)
  }
}

function exhibition(s){
  // 25 m exhibition hall with a recessed plant spine on its west.
  const outline=[[-9.7,25.2],[-.05,25.2],[-.05,42.8],[108.45,42.8],[108.45,235.6],[-9.7,235.6]]
  s.extrude('anodized',outline,.09,22.41,aluminium)
  s.block('plain',49.25,133.7,22.51,96.5,181.8,2.49,chalk,roof)
  s.block('louver',103.01,139.1,22.5,10.89,192.4,.56,ash,roof)
  s.block('anodized',100.04,139.1,23.06,2.56,192.4,.94,silver,roof)
  for(const z of [79,127,175]){
    const section=[[z,25],[z+.38,26.52],[z+12.6,25]]
    for(let i=0;i<2;i++){
      const pt=(x,j)=>[x,...section[j]]
      s.face(i?'plain':'curtain',[pt(5,i),pt(5,i+1),pt(91,i+1),pt(91,i)],i?0xeae8e2:blue,roof,1,48)
    }
    for(const x of [5,91])s.face('metal',section.map(([d,h])=>[x,d,h]),silver,roof)
    for(let x=6;x<91;x+=4.25)s.block('anodized',x,z+.13,25,.12,.53,1.55,silver,roof)
  }
  for(let i=1;i<19;i++)s.block('plain',1+i*5,133.7,25.016,.058,181.58,0,silver,roof)
  for(let i=0;i<9;i++){
    const z=40.2+i*22.1
    mechanical(s,-6.45,z,22.52,2,4,4)
    for(const h of [1,10.8,16.8])s.band('curtain',[-9.82,z-.3,h],[-9.82,z+15.8,h],h===1?6.4:3.74,blue,building,8,3)
    s.block('anodized',-10.7,z+7.77,7.52,2.37,16.75,.46,silver)
  }
  // Cross-site connection at the break between exhibition and conference.
  s.block('stone',49.38,250.28,.12,118.14,29.31,14.66,0xb5aaa0)
  s.block('concrete',-6.6,327.12,.15,6.2,124.35,14.8,aluminium)
  s.block('granite',49.4,250.33,14.83,118.17,29.36,.16,0xcbc0af,roof)
  s.block('curtain',92.28,242.47,15,8.72,13.56,1.8,pane,roof)
  for(const x of [-9.47,107.8])s.block('anodized',x,250.31,14.99,.27,29.58,1.2,silver,roof)
  // The bridge to the hotel exits the parcel westward. End at the
  // footprint limit so its continuation remains the separate city way.
  s.band('curtain',[-9.79,371,6.3],[-9.79,381,6.3],5.33,tint,building,6,3)
  // Close the high returns at the two ends of the break.
  for(const z of [42.8,265]){
    const x=z<50?0:-3.5
    s.band('louver',[x,z,14.78],[108.48,z,14.78],riseAt(z)-14.79,ash)
  }
  s.block('anodized',51.2,330.65,21.5,83.23,94.94,16.48,aluminium)
  s.block('plain',51.2,330.65,37.98,82.57,94.37,.16,chalk,roof)
  for(let i=0;i<14;i++){
    const x=11.3+6.14*i
    for(const z of [283.07,378.21]){
      s.block('louver',x,z,34.09,5.58,.3,3.64,ash,roof)
      s.block('metal',x,z,37.65,5.87,.41,.28,chalk,roof)
    }
    s.block('plain',x,330.65,38.17,.057,94.1,0,silver,roof)
  }
}

function entrances(s){
  s.cap('tarmac',rect(130,239.6,165.1,256.8),.188,0x797a78,ground)
  s.cap('plain',[[152,261],[165,261],[165,269],[160,269],[160,304],[152,304]],.25,0x5d8055,'green')
  s.cap('granite',rect(130,257.1,151.95,308.2),.195,0xc4bfb8,ground)
  letter(s,'cncc','国家会议中心','CHINA NATIONAL CONVENTION CENTER','#fefdf5')
  const signs=(z,h,w)=>{
    const a=z+w/2,b=z-w/2
    const point=(v,y)=>[wallX(v)+1.5,v,y]
    s.face('cncc',[point(a,h),point(b,h),point(b,h+w*.125),point(a,h+w*.125)])
  }
  signs(334,6.6,43)
  for(const [z,d] of [[62,16],[110,16],[158,16],[205,17],[242,22],[326,35]]){
    const x=wallX(z)
    s.cap('granite',rect(x-1,z-d/2,164,z+d/2),.21,0xbdb8b0,ground)
    for(const v of [-1,1])s.block('plain',(x+164)/2,z+v*(d/2-.5),.25,164-x,.37,0,ash,ground)
    s.block('anodized',x+3.42,z,4.18,8.29,d,.34,aluminium)
    s.block('plain',x+3.45,z,4.53,8.22,d,.19,silver)
    const n=Math.round(d/3.5),w=(d-.7)/n
    for(let j=0;j<n;j++){
      const v=z+w*(j-(n-1)/2)
      s.block('curtain',x+.26,v,.26,1.18,w-.2,3.83,blue)
      for(const u of [-.48,0,.48])s.block('metal',x+.87,v+w*u,.28,.12,.098,3.86,aluminium)
      s.block('metal',x+.87,v,3.43,.18,w,.11,silver)
    }
    for(const v of [-1,1])s.extrude('anodized',disk(x+6.4,z+v*(d/2-1),.21,12),.21,4.07,silver)
  }
  for(let i=0;i<16;i++){
    const z=293+i*4.4,x=wallX(z)+14.6,h=13+1.7*(1-(2*i/15-1)**2)
    s.extrude('metal',disk(x,z,.099,8),.19,h,silver)
    s.block('stone',x,z,.19,.75,.75,.65,aluminium,ground)
  }
}

// China Science and Technology Museum. The official west and southwest
// views show a much lower crown than the white cantilever. The generic
// 20 m body and 40 m dome in the part records would invert that relation.
// Fit the visible sphere segment and eave to the diameter, December
// shadow and west elevation. All heights are estimates.
// https://www.cstm.org.cn/cgzn/cggk/index.html
// https://www.cstm.org.cn/cms_files/filemanager/842192284/video/202412/5B79CC5C2CFFCB88051B5247931BE928.mp4
const eave=44.8,porcelain=0xf2ede3,jade=0x609983,emerald=0x3f796a
function theatre(s){
  const x=-51.7,z=134.3,h=10.2,r=20.55
  const centre=s.world(x,z,h)
  // Keep the triangular stainless-steel skin readable at street distance
  // while using smooth sphere normals for the overall reflection.
  const mat=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})
  mat.onBeforeCompile=shader=>{
    shader.uniforms.domeCentre={value:new T.Vector3(...centre)}
    shader.vertexShader='varying vec3 delta; varying vec2 facets; uniform vec3 domeCentre;\n'+
      shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      delta=position-domeCentre;
      facets=uv;
      `)
    shader.fragmentShader='varying vec3 delta; varying vec2 facets; uniform vec3 domeCentre;\n'+
      shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      {
      vec3 n=normalize(delta);
      vec3 r=reflect(normalize(delta+domeCentre-cameraPosition),n);
      float sky=smoothstep(-.1,.1,r.y+.025*sin(r.x*36.));
      float sun=pow(max(0.,dot(r,normalize(vec3(.37,.78,.52)))),24.);
      vec3 light=mix(vec3(.14,.16,.17),vec3(.76,.81,.9)-r.y*vec3(.50,.48,.46),sky);
      vec3 edges=vec3(facets,1.-facets.x-facets.y);
      vec3 aa=max(vec3(.0001),fwidth(edges));
      vec3 joints=(1.-smoothstep(vec3(.004),vec3(.004)+aa*.7,edges))*(1.-smoothstep(vec3(.11),vec3(.38),aa));
      diffuseColor.rgb*=(light+.54*sun)*(1.-.31*max(joints.x,max(joints.y,joints.z)));
      }
      `)
  }
  mat.customProgramCacheKey=()=>'cstm-dome'
  s.material('dome',mat)
  const latitude=Math.asin((.76-h)/r),rows=33,n=110
  const p=(i,j)=>{
    const a=latitude+(PI/2-latitude)*j/rows,t=2*PI*(i+.5*(j%2))/n
    return [x+r*cos(a)*cos(t),z+r*cos(a)*sin(t),h+r*sin(a)]
  }
  const v=[[0,0],[1,0],[0,1]]
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
    const k=i+j%2
    const shade=[0xf2f3f5,0xffffff,0xe2e5e8,0xeff0ee,0xe9eae9]
    s.face('dome',[p(i,j),p(i+1,j),p(k,j+1)],shade[(i*7+j*3)%5],roof,v)
    if(j<rows-1)s.face('dome',[p(i,j),p(k,j+1),p(k-1,j+1)],shade[(i*4+j*3)%5],roof,v)
  }
  s.extrude('anodized',disk(x,z,18.35,80),.12,.7,ash)
  // The low service link passes behind the sphere. Its western end is
  // one full storey below the glass cube attached to the main galleries.
  const link=[[-71.6,157.55],[-45.8,157.55],[-45.8,143.1],[-31.5,143.1],
    [-31.5,128.6],[-9.4,128.6],[-9.4,153.3],[3.5,153.3],[3.5,162.6],
    [-22.9,162.6],[-22.9,168],[-71.6,168]]
  s.extrude('stone',link,.08,6.54,porcelain)
  s.cap('concrete',link,6.69,0xd2cabb)
  s.band('curtain',[-71.5,168.06,.35],[-23.1,168.06,.35],4.2,jade,building,23,3)
  edges(link,(a,b)=>strip(s,'stone',a,b,6.64,.32,.51,porcelain))
  s.cap('plain',rect(-75,112.8,-30.4,157.5),.145,0x54774a,'green')
}

function westEntry(s){
  letter(s,'cstm','中国科学技术馆','CHINA SCIENCE AND TECHNOLOGY MUSEUM','#9f8d72')
  const white=(a,b,y,Y,x=-11.94)=>s.block('stone',(x+1.4)/2,(a+b)/2,y,1.4-x,b-a,Y-y,porcelain)
  const glass=(x,a,b,y,h,c=jade)=>s.band('curtain',[x,a,y],[x,b,y],h,c,building,(b-a)/1.56,h/1.61)
  // White lintel, closed north pier and deeply inset west entrance.
  white(30.9,45.3,.1,27.42)
  white(30.9,105.2,27.42,eave)
  glass(-7.86,45.28,105.28,.13,27.35,jade)
  s.block('anodized',-3.65,75.2,27.13,9.43,59.83,.32,ash)
  for(let i=0;i<=23;i++){
    const z=45.38+59.64*i/23
    s.block('anodized',-8.5,z,.18,1.52,.22,27.19,silver)
    s.block('plain',-9.29,z,.23,.11,.19,27.13,chalk)
  }
  for(const u of [55.65,70.8,86.49,98.84]){
    s.block('curtain',-10.31,u,.25,4.96,9.5,4.88,emerald)
    for(const v of [-4.5,-3,-1.5,0,1.5,3,4.5])s.block('metal',-12.85,u+v,.21,.14,.14,4.87,silver)
    s.block('anodized',-11.37,u,5.07,8.2,9.59,.45,silver)
  }
  s.block('anodized',-10.89,50.93,11.25,6.42,11.73,7.39,iron)
  s.band('plain',[-14.14,45.46,11.71],[-14.14,56.45,11.71],6.47,0x454346)
  s.band('cstm',[-12.04,52.95,31.01],[-12.04,76.17,31.01],5.99)
  // Faceted green emblem alongside the bilingual inscription.
  const mark=(points,c)=>s.face('plain',points.map(([z,y])=>[-12.08,z+44.17,y+33.13]),c)
  mark([[0,1.38],[3.59,-.39],[3.59,-1.35],[0,.42]],0x42ac72)
  mark([[3.59,-.39],[7.18,1.38],[7.18,.42],[3.59,-1.35]],0x329464)
  mark([[0,1.38],[3.59,3.16],[3.59,2.26],[1.85,1.38]],aluminium)
  mark([[3.59,3.16],[7.18,1.38],[6.24,.91],[3.59,2.26]],silver)
  mark([[2.66,1.36],[3.59,1.84],[5.84,.72],[4.9,.26]],0x42ac72)
  for(const z of [30.94,45.3,77.12,105.14])s.block('plain',-11.99,z,z===30.94?.24:27.5,.06,.105,z===30.94?44.52:17.25,ash)
  // The green cube wraps around the sphere. Its checkerboard of opaque
  // and transparent panels is interrupted by a suspended glass gallery.
  glass(-11.92,105.2,128.6,.09,eave-.17,emerald)
  s.band('curtain',[-11.91,128.58,.09],[.2,128.58,.09],eave-.17,jade,building,8,28)
  s.block('curtain',-5.84,116.9,eave-.17,12.09,23.4,.17,emerald,roof)
  glass(-.13,128.58,162.6,.09,eave-.09,jade)
  s.band('curtain',[-.1,162.77,.12],[17.62,162.77,.12],eave-.12,emerald,building,11,28)
  for(const [x,a,b] of [[-12.01,105.31,128.5],[-.23,128.6,162.48]]){
    for(let j=0;j<27;j++)for(let k=0;k<20;k++){
      const z=a+k*1.59
      if(z+1.57<b&&(j*53+k*37+j*k*7)%31<5)glass(x,z,z+1.55,1.2+j*1.56,1.51,(j+k)%2?0x93b499:0x60948c)
    }
    s.block('anodized',x-.21,(a+b)/2,30.79,.94,b-a,.62,aluminium)
    glass(x-.67,a,b,31.45,1.16,jade)
  }
  s.cap('granite',[[-83,51],[-27,51],[-27,46],[-5,46],[-5,110],[-29,110],[-29,101],[-83,101]],.184,0xc8c3ba,ground)
  for(let j=0;j<7;j++)s.block('granite',-13.7-j*.68,76.7,.2,1.4,52.4,(7-j)*.123,0xd7d2c8,ground)
  for(let j=0;j<8;j++)s.block('plain',-55,53+j*6.71,.214,54.5,.17,0,0x948f86,ground)
  s.extrude('metal',disk(-26.8,74.8,.14,12),.17,21.46,aluminium)
}

function museum(s){
  // The negative spaces between the galleries remain open wells even
  // from an oblique view. Inner return heights are derived from shadows.
  const plan=[[29,0],[150.48,0],[150.48,162.64],[116,162.64],[116,156.25],[83.96,156.25],
    [83.96,162.64],[0,162.64],[0,30.9],[29,30.9]]
  const wells=[rect(32,13.2,55.8,38.2),[[97.6,13],[135.9,13],[135.9,50.2],[97.6,50.2]],
    rect(31.4,134.4,46.2,145.2),rect(97.83,135.56,124.33,147.69),rect(84,13.5,93.37,23.7)]
  edges(plan,(a,b)=>s.band('stone',[...a,.06],[...b,.06],eave-.06,porcelain))
  s.cap('concrete',plan,eave+.03,0xded7ca,roof,wells)
  for(let i=0;i<wells.length;i++){
    const r=wells[i],h=[25.3,12.4,31.7,24.1,32.1][i]
    s.cap('concrete',r,h,0x777975)
    edges(r,(a,b)=>{
      s.band('curtain',[...a,h],[...b,h],eave-h-.75,emerald,building,hypot(a[0]-b[0],a[1]-b[1])/2,6)
      s.band('stone',[...a,eave-.75],[...b,eave-.75],.79,porcelain)
      strip(s,'stone',a,b,eave,.48,.53,chalk)
    })
  }
  // Recessed steps at the northwest corner, with the top blade bridging
  // a darker ribbon of windows. A low entrance sits below the cantilever.
  s.block('stone',14.5,15.45,.13,29,30.9,26.36,porcelain)
  s.block('stone',14.5,21.4,26.49,29,19,4.99,porcelain)
  s.block('curtain',17,21.5,31.48,23.92,18.8,5.44,emerald)
  s.block('stone',14.5,15.43,36.9,29.03,30.9,eave-36.9,porcelain)
  s.block('stone',5.86,17.05,26.49,11.75,10.12,10.53,porcelain)
  s.block('curtain',19.4,-.11,.26,16.53,.68,5.56,tint)
  s.block('metal',19.48,-1.94,5.6,17.39,4.48,.55,silver)
  // South wall. Folded white screens cast a sequence of tall and short
  // shadows at the transition between the green corner and east galleries.
  const step=(x,X,y,Y,t,c=porcelain)=>s.block('stone',(x+X)/2,162.65+t/2,y,X-x,t,Y-y,c)
  const glass=(x,X,y,h,z=162.79)=>s.band('curtain',[x,z,y],[X,z,y],h,emerald,building,(X-x)*.63,h*.5)
  glass(17.58,83.82,.11,42.49)
  step(17.6,35.2,12.33,eave,1.4)
  step(35.23,56.7,25.8,eave,1.47)
  step(35.23,56.7,.14,25.72,.47)
  step(56.82,79.16,14.41,eave,.56)
  step(56.82,79.16,.14,14.28,1.1)
  step(79.21,83.94,14.41,eave,1.43)
  step(116,134.4,.12,24.17,.59)
  step(116,134.4,24.27,eave,1.49)
  step(134.48,150.43,10.82,eave,.77)
  glass(84,116,.22,24,156.34)
  s.block('stone',100,159.48,24.15,31.97,6.49,eave-24.15,porcelain)
  s.block('anodized',100,160.73,8.54,33.34,11.75,.54,silver)
  for(let x=85;x<116;x+=3.75)s.block('metal',x,156.58,.15,.19,.61,23.98,silver)
  // Repeated glazed reveals along the east wall and the service elevation.
  for(const [z,Z,h,H] of [[2,39,.23,8.7],[40.2,49,.21,27],[50,92,24.25,6.65],[94,128,4.5,6.6],[134,148,.23,12.59]]){
    s.band('curtain',[150.57,z,h],[150.57,Z,h],H,jade,building,(Z-z)/1.64,H/1.71)
    s.block('anodized',150.96,(z+Z)*.5,h+H,.98,Z-z,.21,silver)
    for(let v=z+.6;v<Z;v+=3.1)s.block('stone',150.91,v,h,.87,.3,H,porcelain)
  }
  for(const [x,X,h] of [[31,57,13.4],[57,96,25.59],[97,136,13.4],[136,149,34.9]])
    s.band('curtain',[x,-.09,h],[X,-.09,h],6.64,emerald,building,(X-x)/1.78,4)
  for(const i of [1,2,3]){
    for(let x=35;x<142;x+=6)s.block('plain',x,-.05,i*9.8,.052,.18,9.72,aluminium)
  }
  roofscape(s)
  westEntry(s)
  theatre(s)
}

function roofscape(s){
  const h=eave+.07
  const rim=(x,z,X,Z,y)=>edges(rect(x,z,X,Z),(a,b)=>strip(s,'stone',a,b,y,.47,.52,chalk))
  const lantern=(x,z,X,Z,y)=>{
    s.block('anodized',(x+X)/2,(z+Z)/2,y,X-x+.24,Z-z+.24,.45,ash,roof)
    s.face('curtain',rect(x,z,X,Z).map(v=>[...v,y+.52]),0xc4d7de,roof,(X-x)/1.41,(Z-z)/1.41)
    for(let i=x+.26;i<X;i+=4.26)s.block('anodized',i,(z+Z)/2,y+.535,.16,Z-z,.12,silver,roof)
    rim(x,z,X,Z,y+.06)
  }
  const top=h+3.85
  s.block('stone',68.6,76.09,h,47.19,52.28,3.85,porcelain,roof)
  rim(45,49.95,92.2,102.23,top)
  // Irregular arrangement on the raised central light court, separate
  // from the long south rooflight, not a repeated checkerboard texture.
  for(const a of [[47.5,53,56.2,61],[60.3,52,72.9,62],[74.2,52,83,61],[47.5,65.4,56.7,96.3],
    [60.1,64.4,83.3,72.54],[60.1,72.98,69.88,76.17],[60.1,79.75,69,88.4],
    [71.8,77.2,80.1,86.15],[82.1,80.82,90.16,91.32]])lantern(...a,top+.018)
  lantern(51.4,105,85.7,118.3,h)
  for(const [x,z,w,d,H] of [[101,82.6,16.2,14.4,4.3],[103.1,112,14.8,7.75,2.55],
    [11.77,112,27.3,8.8,1.27],[70.6,9,24,8.8,2.16],[137.2,136.1,24.54,13.35,2.3]]){
    s.block('louver',x,z,h,w,d,H,aluminium,roof)
    s.block('plain',x,z,h+H,w+.19,d+.19,.19,0xede8db,roof)
  }
  mechanical(s,8.6,44.2,h,5,5)
  mechanical(s,35.54,3.4,h,5,2)
  mechanical(s,139.65,5.55,h,3,10)
  mechanical(s,112,55,h,3,7)
  mechanical(s,85.52,129.39,h,3,4)
  for(const [x,z,X,Z] of [[6,46,30,64],[108.8,52,122.7,85.7],[.7,4,26,14]]){
    const r=rect(x,z,X,Z)
    edges(r,(a,b)=>strip(s,'metal',a,b,h+.3,.8,.69,silver))
  }
  for(let i=0;i<6;i++){
    const z=47.55+i*2.75
    s.block('metal',14,z,h+1.71,15.81,.51,.51,silver,roof)
  }
}

export function buildConference(ctx){
  const centre=site(ctx,-667.6,-9590.2,-.0409)
  foyer(centre)
  exhibition(centre)
  entrances(centre)
  centre.finish()
}

export function buildScience(ctx){
  const science=site(ctx,75.7,-10138.4,-.0332)
  museum(science)
  science.finish()
}
