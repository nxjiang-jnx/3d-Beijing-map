import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {guardianPlans as plans} from './wfGuardianBounds.js'
import {line,winding,equipment,hipped} from './wfUnion.js'
import {streetRange} from './wfPress.js'

// Guardian Art Center, the Prime Hotel, and the south-west exits
// of National Art Museum station. June / December 2025 Beijing-3.
// https://www.openstreetmap.org/way/476128577
// https://commons.wikimedia.org/wiki/File:Guardian_Art_Center_(20200924181520).jpg
// https://commons.wikimedia.org/wiki/File:Guardian_Art_Center_(20210601102040).jpg
// https://commons.wikimedia.org/wiki/File:嘉德藝術中心.jpg
// https://commons.wikimedia.org/wiki/File:Prime_Hotel_Beijing_(20200924170716).jpg
// https://commons.wikimedia.org/wiki/File:北京华侨大厦_(2).jpg
// https://commons.wikimedia.org/wiki/File:北京华侨大厦.jpg
// The elevations and courtyard dimensions are inferred from the photos.
// The perforation density and panel colours deliberately vary. Individual
// stone openings, mechanical equipment and window sizes are estimates.
const {PI,sin,cos}=Math
const roof='roof',ground='ground',wall='wall'
const pale=0xe1dad0,stone=0xb6ac9c,cream=0xd6ccba,granite=0xb8b2a7
const grey=0x9d9891,steel=0x959b9c,iron=0x464746,slate=0x696865
const blue=0x3f626f,glass=0xbed1dd,green=0x607952,coal=0x302f30
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
function nameplates(s){
  const c=document.createElement('canvas')
  c.width=2048;c.height=1024
  const p=c.getContext('2d')
  p.textAlign='center';p.textBaseline='middle'
  const labels=['嘉 德 艺 术 中 心','中 国 美 术 馆   D1','中 国 美 术 馆   D2','中 国 美 术 馆   A']
  p.fillStyle='#f6f1e2'
  p.font='bold 182px "Noto Serif CJK SC",serif'
  labels.forEach((v,i)=>p.fillText(v,1024,128+i*256,1931))
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  s.material('guardianTitle',new T.MeshBasicMaterial({map,alphaTest:.14,transparent:true,depthWrite:false,side:T.DoubleSide}))
  return (e,i,u,t,h,w,H)=>{
    const v=1-i*.25
    s.face('guardianTitle',[e.p(u-w/2,t,h),e.p(u+w/2,t,h),e.p(u+w/2,t,h+H),e.p(u-w/2,t,h+H)],
      0xffffff,'building',[[0,v-.25],[1,v-.25],[1,v],[0,v]])
  }
}

function facades(s){
  // Use metres for the UVs. Joint widths and circular openings stay
  // the same size as the projecting and recessed blocks change depth.
  const stoneMat=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.86,metalness:.07})
  stoneMat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 stoneUv;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nstoneUv=uv;')
    shader.fragmentShader='varying vec2 stoneUv;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 p=vec2(stoneUv.x+stoneUv.y,stoneUv.y-stoneUv.x);
      vec2 seam=abs(fract(p*.807)-.5);
      float grout=smoothstep(.478,.499,max(seam.x,seam.y));
      vec2 grid=p*1.614;
      vec2 uvDif=fract(grid)-.5;
      vec2 k=floor(grid);
      float cloud=.48+.22*sin(k.x*.23+k.y*.41)+.18*cos(k.y*.47-k.x*.19);
      float variation=fract(sin(dot(k,vec2(3.23,7.57)))*2193.);
      float spot=clamp(cloud*.45+variation*.24-.202,0.,.31);
      float dt=max(0.012,fwidth(length(uvDif))*.52);
      float shade=smoothstep(spot-dt,spot+dt,length(uvDif));
      vec3 stoneTint=vec3(.172,.16,.15)*(.87+.18*variation-.31*grout);
      diffuseColor.rgb*=mix(vec3(.013,.015,.017),stoneTint,shade);
    `)
  }
  stoneMat.customProgramCacheKey=()=>'guardian-stone-v1'
  s.material('guardianStone',stoneMat)
  const mat=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.35,metalness:.11})
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 tileUv;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\ntileUv=uv;')
    shader.fragmentShader='varying vec2 tileUv;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 coord=tileUv/vec2(1.87,.885);
      coord.x+=.5*mod(floor(coord.y),2.);
      vec2 cell=floor(coord);
      float val=fract(sin(dot(cell,vec2(3.46,8.66)))*9323.);
      vec2 uvDist=abs(fract(coord)-.5);
      vec2 aaw=clamp(fwidth(coord)*.38,.004,.14);
      vec2 seam=smoothstep(vec2(.483,.477)-aaw,vec2(.483,.477)+aaw,uvDist);
      float rib=clamp(max(seam.x,seam.y),0.,1.);
      vec3 tint=mix(vec3(.251,.321,.401),vec3(.423,.512,.62),clamp(tileUv.y*.052,0.,1.));
      tint*=.90+.16*val+.054*sin(tileUv.x*.38+tileUv.y*.71);
      diffuseColor.rgb*=mix(tint,vec3(.041,.054,.076),rib);
    `)
  }
  mat.customProgramCacheKey=()=>'guardian-glass-v1'
  s.material('guardianGlass',mat)
}

// Street views, 2023-01-08, Baidu Maps 09002200122301081526118401C,
// 09002200122301081556254741C and 09002200122301081556280991C.
// The east fence is white infill between grey brick posts. The corner
// plinth and the set-back flagpoles are separate from the dark galleries.
function artCenter(s,label){
  const x=-67.37,z=-971.87,w=57.38,d=71.86,H=31.51,podium=15.58
  const top=rect(x,z,w,d),voidRing=rect(-68.87,-972.4,35.91,48.44)
  s.block('granite',x,z,.13,w+1.41,d+1.26,.39,grey,ground)
  s.block('darkGlass',x,z,.52,w-10.48,d-10.39,podium-.47,0xccd1cc)
  s.extrude('anodized',top,podium,H-podium,iron,'building',[voidRing])
  s.cap('concrete',top,H+.076,0xb9b3aa,roof,[voidRing])
  for(const ring of [top,voidRing])for(let i=0;i<4;i++){
    const out=ring===top,sign=out?1:-1
    const e=line(s,ring[i],ring[(i+1)%4],sign)
    e.pane('guardianGlass',e.l*.5,.062,podium,e.l+.047,H-podium,0xffffff)
    e.box('metal',e.l*.5,.027,H,e.l+.21,.22,.29,steel,roof)
    e.box('metal',e.l*.5,.019,podium-.24,e.l+.39,.34,.27,coal)
    if(!out)continue
    // Each face has a different pattern of projecting stone rooms.
    // East and north corners step back to the plaza. On the south
    // side a low exposed brick range reaches the entrance passage.
    const widths=[[10,7,14,8,11,7],[9,14,11,8,15,13],[11,9,8,20,9],[16,7,13,12,15,9]][i]
    const scale=e.l/widths.reduce((a,b)=>a+b,0)
    let start=0
    widths.forEach((v,j)=>{
      const L=v*scale,u=start+L/2
      for(let k=0;k<3;k++){
        const y=.51+4.49*k
        if((i===1&&j===2&&k<2)||(i===2&&j===0&&!k)||(i===0&&!j&&k===2))continue
        const depth=[.23,1.91,3.55,.27,1.08,3.92][(2*j+3*k+i)%6]
        const t=-depth
        e.box('granite',u,(t-6.4)*.5,y,L-.04,6.4+t,4.45,slate)
        e.pane('guardianStone',u,t+.029,y,L-.054,4.44,0xffffff)
        for(const f of [-1,1]){
          const U=u+f*(L*.5-.013)
          s.band('guardianStone',e.p(U,-5.91,y),e.p(U,t,y),4.44,0xffffff,'building',5.91+t,4.44)
        }
        if(k===1&&(i+j)%3===0){
          e.pane('louver',u,t+.072,y+.78,L*.53,2.37,iron)
          for(let b=-2;b<=2;b++)e.pane('metal',u,t+.11,y+1.93+.39*b,L*.53,.056,steel)
        }
      }
      start+=L
    })
    if(i===1){
      e.box('granite',28.36,-4.27,.52,10.97,2.27,8.71,iron)
      for(let j=-3;j<=3;j++){
        const u=28.36+1.46*j
        e.pane('glass',u,-3.07,.74,1.37,6.33,glass)
        e.box('metal',u-.69,-3.02,.61,.084,.21,6.34,steel)
        e.pane('metal',u,-2.97,3.72,1.49,.16,iron)
        if(Math.abs(j)<=2)e.box('metal',u+.54,-2.91,1.32,.068,.1,1.04,steel)
      }
      e.box('anodized',28.36,-2.48,3.94,10.33,1.79,.19,iron)
      e.box('lit',28.36,-1.59,3.92,9.64,.07,.052,0xf9dfa9)
      e.box('anodized',27.68,-1.12,6.85,15.33,1.88,4.44,coal)
      // The photographs show changing exhibitions on this screen.
      // Retain the venue name without duplicating a dated advertisement.
      const front=line(s,top[2],top[1],-1)
      label(front,0,d-27.68,-.087,7.74,13.57,2.63)
      for(let j=0;j<4;j++)e.box('granite',28.4,1.04-.46*j,.13+.103*j,13.92,8.27-j*1.01,.103,granite,ground)
    }
  }
  // The top floor encircles a sunken rectangular garden and plant
  // room. The roof of the lower exhibition volume cuts into the void.
  s.block('plain',-68.87,-972.4,podium+.06,35.89,48.41,.14,0x476048,'green')
  s.block('concrete',-73.43,-971.39,podium+.21,26.24,16.64,6.87,slate,roof)
  s.block('granite',-73.43,-971.39,podium+7.08,26.41,16.93,.33,stone,roof)
  s.block('concrete',-83.16,-948.63,H+.17,18.68,19.07,2.32,grey,roof)
  equipment(s,-83.43,-941.29,H+2.52,5)
  equipment(s,-84.07,-946.74,H+2.52,5)
  equipment(s,-84.32,-952.18,H+2.52,4)
  equipment(s,-91.88,-990.27,H+.36,4,PI/2)
  for(const [X,Z] of [[-45.13,-945.39],[-44.17,-998.01]]){
    s.block('metal',X,Z,H+.13,6.43,11.43,1.69,steel,roof)
    s.block('louver',X,Z,H+1.82,6.59,11.76,.29,iron,roof)
  }
  const fence=line(s,[-34.71,-968.51],[-34.94,-941.13],-1)
  const bay=fence.l/8
  fence.box('hutongBrick',fence.l/2,0,.18,fence.l,.52,2.57,grey,wall)
  fence.box('ceramic',fence.l/2,0,2.76,fence.l+.27,.79,.23,slate,roof)
  for(let i=0;i<=8;i++){
    const u=i*bay
    fence.box('hutongBrick',u,0,.19,.48,.77,2.71,0x7b7975,wall)
    fence.box('granite',u,0,2.89,.77,.87,.14,grey,wall)
    if(i===8)continue
    fence.box('stone',u+bay/2,-.251,.46,bay-.56,.08,1.32,0xe5dfd2,wall)
    for(let j=-2;j<=2;j++)fence.box('stone',u+bay/2+j*.499,-.249,2.01,.34,.078,.54,pale,wall)
  }
  const fore=line(s,[-92.44,-1012.26],[-45.65,-1012.26])
  fore.box('granite',fore.l/2,-1.74,.19,fore.l,3.77,.39,0x696767,ground)
  for(let i=0;i<3;i++){
    const u=21.42+i*3.39
    fore.box('metal',u,-1.46,.52,.114,.114,12.68,steel)
    fore.box('anodized',u,-1.46,13.21,.167,.167,.24,cream)
    fore.box('metal',u,-1.46,.58,.28,.28,.41,iron)
  }
  // Recessed corner loggia. Break the horizontal blocks with letterbox
  // openings and the deep black soffit beneath the glass overhang.
  const edge=line(s,[-39.06,-1007.08],[-39.06,-985.39])
  edge.box('plain',edge.l/2,-1.77,13.96,edge.l,4.03,.49,0x2c2d30)
  for(let j=0;j<3;j++){
    const u=4.07+j*6.14
    edge.box('granite',u,-.78,.27,4.77,1.68,.64,0x555554,ground)
    edge.box('plain',u,-.69,.91,4.29,1.44,.72,0x465338,'green')
  }
  for(const [X,Z,W,D] of [[-59.23,-1010.79,40.48,3.69],[-35.57,-997.21,3.59,15.62],[-35.68,-954.48,2.12,22.37]]){
    s.block('granite',X,Z,.17,W,D,.33,grey,ground)
    s.block('plain',X,Z,.5,W-.61,D-.53,.63,green,'green')
  }
}

// The short centre pavilion has an open pale balustrade. Compare
// 09002200122301081526150131C (2023) and 09002200121707101406440572M
// (2017). The two projecting end wings remain separate.
function primeHotel(s){
  // The front rises to two end pavilions, each four paired windows
  // across. Their upper hip turns at right angles to the main roofs.
  const x=35.34,z=-969.17,w=51.73,d=76.25,base=9.81,H=35.14
  const tiles=[0x36545a,0x3d6062,0x345454,0x416567]
  const west=line(s,[9.47,z-d/2],[9.47,z+d/2],-1)
  const {box,pane}=west
  s.block('stone',x,z,.14,w,d,base-.14,cream)
  s.block('granite',x,z,base,w+.71,d+.6,.33,stone,roof)
  for(const [a,b] of [[[9.47,-1007.29],[9.47,-931.04]],[[9.47,-931.04],[61.24,-931.04]],
      [[61.24,-931.04],[61.24,-1007.29]],[[61.24,-1007.29],[9.47,-1007.29]]]){
    const e=line(s,a,b,-1)
    const n=Math.round(e.l/3.02),pitch=e.l/n
    for(let j=0;j<n;j++){
      const u=(j+.5)*pitch
      e.box('granite',j*pitch,.14,.16,.35,.59,6.56,pale)
      e.pane('darkGlass',u,.21,.61,pitch-.31,5.16,glass)
      e.pane('metal',u,.26,.66,.081,5.13,iron)
      e.pane('metal',u,.29,3.94,pitch-.16,.091,iron)
      e.pane('darkGlass',u,.25,7.52,pitch-.137,1.18,glass)
    }
    for(const y of [5.79,7.11,8.82])e.box('stone',e.l/2,.26,y,e.l+.61,.67,.26,pale)
    for(let k=0;k<4;k++)e.box('ceramic',e.l/2,.36-.17*k,9.28+k*.18,e.l+1.27,1.59-.11*k,.21,tiles[k],roof)
  }
  function windowRow(e,n,floors,y0,step){
    const pitch=e.l/n,W=Math.min(2.43,pitch*.67)
    for(let j=0;j<n;j++){
      const u=(j+.5)*pitch
      for(let k=0;k<floors;k++){
        const y=y0+k*step
        e.pane('plain',u,.081,y-.128,W+.24,1.98,slate)
        e.pane('darkGlass',u,.121,y,W,1.74,(j+3*k)%5?0xd1dce1:0xd8c6b1)
        for(const f of [-1,1])e.pane('metal',u+W*f*.173,.159,y,.071,1.74,0x42484b)
        e.box('granite',u,.14,y-.192,W+.37,.49,.11,cream)
      }
    }
    for(let k=0;k<floors;k++)e.pane('granite',e.l*.5,.06,y0-.58+k*step,e.l,.064,stone)
  }
  for(const f of [-1,1]){
    const Z=z+f*29.14,b=17.97,l=48.52
    s.block('stone',x,Z,base+.32,l,b,H-base-.32,pale)
    for(const side of [-1,1]){
      const e=line(s,[x-l/2,Z+side*b/2],[x+l/2,Z+side*b/2],-side)
      windowRow(e,13,7,11.29,3.37)
      e.box('granite',l/2,.34,34.06,l+.66,.97,.51,cream)
      const end=line(s,[x+side*l/2,Z-b/2],[x+side*l/2,Z+b/2],side)
      windowRow(end,4,7,11.27,3.37)
      end.box('stone',b*.5,.21,33.93,b+.68,.94,.48,cream)
    }
    hipped(s,x,Z,H,50.23,20.16,2.91,0,tiles)
    // A short upper range forms the second roof over the street.
    s.block('stone',16.71,Z,H+.27,10.46,15.68,3.09,pale)
    const short=line(s,[11.48,Z-7.84],[11.48,Z+7.84],-1)
    windowRow(short,4,1,35.83,2.94)
    hipped(s,16.71,Z,H+3.36,18.63,12.84,2.27,PI/2,tiles)
    equipment(s,42.61,Z,H+2.84,4)
  }
  s.block('stone',53.43,z,base+.32,13.31,40.31,23.55,cream)
  const back=line(s,[60.12,z-20.14],[60.12,z+20.14],1)
  const inner=line(s,[46.74,z-20.14],[46.74,z+20.14],-1)
  for(const e of [back,inner])windowRow(e,11,7,11.07,3.21)
  hipped(s,53.43,z,33.83,43.61,15.83,2.39,PI/2,tiles)
  equipment(s,54.83,z,36.17,7,PI/2)
  box('stone',38.12,-6.67,base+.32,40.37,12.75,8.11,pale)
  for(let j=-6;j<=6;j++){
    const u=38.12+2.45*j
    for(const y of [10.74,14.68]){
      pane('plain',u,-.22,y,2.26,2.37,iron)
      pane('glass',u,-.15,y+.096,2.09,2.15,glass)
      pane('metal',u,-.092,y+.096,.081,2.17,iron)
    }
    box('stone',u-1.19,.04,14.01,.21,.65,3.47,pale)
    box('stone',u,.98,14.08,.23,.27,1.23,pale)
  }
  box('stone',38.12,.43,13.84,33.67,1.65,.42,cream)
  for(const y of [14.52,15.18])box('stone',38.12,.98,y,32.42,.24,.13,pale)
  box('stone',38.12,1.2,13.45,34.07,3.59,.61,pale)
  for(const y of [14.04,15.06])box('granite',38.12,2.81,y,33.21,.27,.21,0xf1eadd)
  for(let j=-13;j<=13;j++){
    const u=38.12+j*1.26
    box('stone',u,2.81,14.18,.21,.26,.93,pale)
    box('stone',u,2.81,15.19,.28,.32,.27,0xf2ede3)
    if(j<13)for(let k=1;k<4;k++)box('stone',u+k*.315,2.81,14.19,.098,.11,.89,pale)
  }
  hipped(s,15.79,z,18.26,36.16,14.18,2.47,PI/2,tiles)
  s.block('glass',32.01,z,10.18,15.71,21.61,.87,glass,roof)
  for(let i=-4;i<=4;i++)s.block('metal',32.01,z+2.38*i,11.06,15.87,.13,.15,steel,roof)
  for(const f of [-1,1])s.block('metal',32.01+f*7.97,z,10.13,.27,21.87,1.24,steel,roof)
  for(let i=-2;i<=2;i++){
    const u=38.12+2.89*i
    box('granite',u,.13,.57,2.77,.74,4.65,iron)
    pane('glass',u,.56,.7,2.58,4.29,glass)
    for(const f of [-1,1])box('metal',u+f*.226,.64,1.67,.086,.19,.94,steel)
    box('metal',u,.65,.7,.094,.14,4.18,steel)
    pane('metal',u,.74,3.33,2.79,.094,steel)
  }
  box('granite',38.12,3.56,5.87,32.94,7.82,.87,grey)
  box('stone',38.12,7.44,5.68,32.98,.38,1.37,cream)
  box('anodized',38.12,7.67,6.96,33.27,.23,.16,iron)
  for(let j=-3;j<=3;j++){
    const u=38.12+j*4.08
    if(j){
      box('granite',u,3.41,.19,.84,.85,5.72,stone)
      box('lit',u,3.88,1.18,.28,.09,3.44,0xf9dda7)
      box('metal',u,5.49,4.71,.043,.046,1.17,iron)
      const light=Array.from({length:12},(_,j)=>west.p(u+.34*cos(j*PI/6),5.49+.34*sin(j*PI/6),0).slice(0,2))
      s.extrude('ceramic',light,4.32,.72,0xa42d23)
      box('metal',u,5.49,4.23,.29,.29,.091,0xb6954b)
      box('metal',u,5.49,5.04,.29,.29,.091,0xb6954b)
    }
  }
  for(let i=0;i<3;i++)box('granite',38.12,3.71-i*.34,.16+.13*i,27.96-i*.54,7.79-i*.64,.13,granite,ground)
  for(const f of [-1,1]){
    box('granite',38.12+f*22.47,3.66,.21,12.41,4.17,.34,grey,ground)
    box('plain',38.12+f*22.47,3.66,.55,11.91,3.71,.86,green,'green')
    for(let i=-2;i<=2;i++)box('metal',38.12+f*16.31+i*1.16,7.84,.2,.129,.14,.82,iron,wall)
  }
}

// OSM 267374515 and 267374516. There is an open light well between
// the two research wings. Across the street the former volume #242
// is an uncovered parking area and construction ground in both images.
function research(s){
  streetRange(s,plans[244],23.82,7,0xb8a68f,0)
  streetRange(s,plans[245],24.27,7,0xb7ad9d,1)
  const e=line(s,plans[245][14],plans[245][0],-1)
  const {l,box,pane}=e
  for(let j=0;j<19;j++){
    const u=(j+.5)*l/19
    for(let k=0;k<7;k++){
      const y=1.13+3.34*k
      box('granite',u,.26,y-.23,2.61,.57,.2,stone)
      pane('darkGlass',u,.34,y,2.31,1.97,0xd4d4c8)
      for(const f of [-1,1])pane('metal',u+f*.39,.39,y,.079,1.97,pale)
      pane('metal',u,.42,y+.58,2.31,.084,pale)
    }
    box('stone',j*l/19,.23,.19,.37,.67,23.39,cream)
  }
  box('granite',32.06,.59,.17,11.31,1.36,4.28,iron)
  for(let j=-3;j<=3;j++)pane('glass',32.06+j*1.44,1.34,.33,1.29,3.48,glass)
  box('anodized',32.06,2.26,4.13,13.81,4.86,.53,slate)
  for(const f of [-1,1])box('granite',32.06+f*5.77,4.23,.18,.54,.61,4.13,pale)
  for(const [x,z,h,n,a] of [[-49.76,-874.12,24.69,6,PI/2],[-77.12,-905.13,24.7,6,0],
    [-83.11,-854.89,24.14,5,0],[-76.81,-887.51,24.66,3,0]])equipment(s,x,z,h,n,a)
  for(const [x,z,w,d] of [[-81.37,-872.46,24.79,15.43],[-63.91,-894.94,13.72,10.35]]){
    s.block('paver',x,z,.16,w,d,.08,0xab9c87,ground)
    s.block('plain',x,z,.24,w-4.67,d-4.21,.52,green,'green')
  }
  s.cap('concrete',plans[242],.144,0xa1998d,ground)
  s.cap('plain',[[38.44,-899.73],[82.05,-899.03],[82.03,-864.66],[58.51,-863.53],
    [56.91,-853.97],[28.48,-854.27],[29.01,-876.47]],.186,0x748c7e,ground)
  for(const id of [236,237,238,239]){
    s.extrude('metal',plans[id],.18,2.95,0xb2aca0)
    s.cap('anodized',plans[id],3.18,0x858684,roof)
    const r=plans[id],sign=winding(r)
    for(let i=0;i<r.length;i++){
      const a=r[i],b=r[(i+1)%r.length]
      if(Math.hypot(a[0]-b[0],a[1]-b[1])<7)continue
      const e=line(s,a,b,sign),n=Math.round(e.l/2.68),pitch=e.l/n
      for(let i=0;i<n;i++){
        const u=(i+.5)*pitch
        e.box('metal',i*pitch,.071,.23,.146,.21,2.87,steel)
        if(i===1){
          e.box('metal',u,.12,.23,1.35,.29,2.4,iron)
          e.pane('glass',u,.33,1.46,.87,.83,glass)
        }else{
          e.pane('darkGlass',u,.11,1.29,1.37,1.18,glass)
          e.pane('metal',u,.17,1.29,.072,1.21,steel)
          e.box('metal',u,.14,1.17,1.64,.42,.11,steel)
        }
      }
      e.box('anodized',e.l*.5,.12,2.94,e.l+.23,.49,.21,0x4e6f81)
    }
  }
  for(const id of [240,241]){
    s.cap('plain',plans[id],.24,green,'green')
    const [a,b,c]=plans[id],e=line(s,b,c)
    e.box('metal',e.l*.5,.08,.18,e.l,.27,2.41,0x7b8782,wall)
    for(let i=0;i<=Math.round(e.l/2.42);i++)e.box('anodized',2.42*i,.06,.21,.14,.39,2.56,iron,wall)
  }
  for(let i=0;i<12;i++)for(const x of [6.68,25.33]){
    const z=-897.56+i*3.19
    s.block('plain',x,z,.17,5.39,.082,.031,pale,ground)
    if((i+Math.floor(x))%4===1)continue
    const colour=[0x918f88,0x52616a,0xbfb9ac,0x434547][(i+Math.round(x))%4]
    s.block('anodized',x,z+1.56,.52,4.28,1.74,.61,colour,'building')
    s.block('darkGlass',x,z+1.56,1.13,2.36,1.59,.54,glass,'building')
    s.block('metal',x,z+1.56,1.67,2.14,1.64,.083,colour,'building')
    for(const f of [-1,1])for(const v of [-1,1])s.block('plain',x+v*1.38,z+1.56+f*.76,.16,.63,.27,.72,coal)
  }
  for(let j=0;j<9;j++)s.block('metal',62.62,-894.77+j*.47,.24,13.27,.35,.21,0x825342)
  for(const [x,z,w,d] of [[48.36,-868.54,15.07,10.36],[68.41,-876.36,17.91,9.36],[46.71,-883.37,12.14,9.91]]){
    s.block('plain',x,z,.201,w,d,.37,0x658377,ground)
    s.block('plain',x,z,.571,w-2.24,d-2.23,.49,0x738e81,ground)
    for(let i=-2;i<=2;i++)s.block('plain',x+w*.179*i,z,1.062,.074,d-2.36,.046,0x597369,ground)
  }
}

// https://commons.wikimedia.org/wiki/File:Exit_A_of_National_Art_Museum_Station_(20181230143335).jpg
// https://commons.wikimedia.org/wiki/File:Exit_D_of_National_Art_Museum_Station_(20190628181305).jpg
// https://commons.wikimedia.org/wiki/File:Exit_D_lift_of_National_Art_Museum_Station_(20211026143230).jpg
function station(s,label){
  // #214 follows the underground Line 8 platform. Keep the street
  // above it open. The south entrances use dark diamond stonework.
  // A has a pale lintel, bronze screens and a raised station name.
  const mat=new T.MeshStandardMaterial({roughness:.82,side:T.DoubleSide})
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 exitUv;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nexitUv=uv;')
    shader.fragmentShader='varying vec2 exitUv;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 p=vec2(exitUv.x+exitUv.y,exitUv.x-exitUv.y);
      vec2 joints=abs(fract(p*.781)-.5);
      float edge=smoothstep(.482,.498,max(joints.x,joints.y));
      float grain=.97+.05*sin(exitUv.x*3.1+exitUv.y*.44);
      diffuseColor.rgb*=vec3(.244,.229,.216)*(grain-.65*edge);
    `)
  }
  mat.customProgramCacheKey=()=>'meishuguan-exit-v1'
  s.material('exitStone',mat)
  s.cap('paver',plans[220],.226,granite,ground)
  s.cap('paver',[[-123.74,-1059.9],[-108.27,-1059.42],[-95.79,-1047.56],
    [-100.37,-1034.33],[-122.31,-1033.66]],.134,0xb0a697,ground)
  for(const [id,i,k] of [[218,1,2],[219,2,2],[285,3,1]]){
    const r=plans[id],sign=winding(r),a=r[k],b=r[(k+1)%4],south=id!==285
    const e=line(s,a,b,sign),w=e.l,d=Math.hypot(a[0]-r[(k+3)%4][0],a[1]-r[(k+3)%4][1])
    const {box,pane}=e,H=south?4.19:3.98
    const finish=south?'exitStone':'stone'
    box('stone',w*.5,-d*.5,.14,w,d,H-.14,south?slate:stone)
    box('concrete',w*.5,-d*.5,H,w+.21,d+.19,.18,south?grey:stone,roof)
    for(const f of [-1,1]){
      const u=w*(.5+f*.502)
      if(south)s.band('exitStone',e.p(u,-d,.15),e.p(u,0,.15),H-.06,0xffffff,'building',d,H)
      else{
        for(let j=0;j<9;j++){
          const z=-(j+.5)*d/9
          box('darkGlass',u,z,1.23,.18,d/9-.26,2.35,glass)
          for(const k of [-1,0,1])box('metal',u,z+k*.52,1.16,.26,.083,2.59,0x674e40)
        }
      }
    }
    pane(finish,w*.5,.024,.16,w,H,south?0xffffff:cream)
    box('plain',w*.5,.063,.77,w-1.19,.12,1.91,coal)
    pane('darkGlass',w*.5,.134,.78,w-1.38,1.84,glass)
    for(const f of [-1,1]){
      box('metal',w*.5+f*(w*.5-.62),.18,.78,.139,.28,1.95,iron)
      pane('metal',w*.5+f*(w*.5-.37),.18,1.33,.31,.63,blue)
      pane('metal',w*.5+f*.46,.16,.83,.072,1.78,steel)
    }
    box('anodized',w*.5,.11,2.61,w-.92,.53,.59,0x1d3953)
    const face=line(s,sign<0?a:b,sign<0?b:a,-1)
    label(face,i,w*.5,.41,2.67,w-1.06,.47)
    for(let j=0;j<5;j++)box('granite',w*.5,1.17-j*.193,.14+.13*j,w-.19-j*.139,2.35-j*.38,.13,granite,ground)
    if(south){
      box('granite',w*.5,.23,3.2,w+.17,.61,1.01,slate)
      pane('exitStone',w*.5,.57,3.2,w+.19,1.03,0xffffff)
    }else{
      box('metal',w*.5,.45,3.69,w+1.07,1.23,.18,0x624739)
      box('stone',w*.5,.47,3.87,w+1.23,1.46,.36,pale)
      box('metal',w*.5,.17,4.21,w-.39,.41,.98,0x133452)
      label(face,3,w*.5,.41,4.31,w-.58,.79)
    }
  }
  // D lift with a return ramp next to the stair landing. Approximate
  // placement in the small white square west of the D1 stair roof.
  const lift=line(s,[-116.32,-1044.25],[-121.10,-1044.25],-1)
  const {box,pane,p}=lift
  box('granite',2.39,-2.59,.14,4.78,5.19,4.81,slate)
  pane('exitStone',2.39,.043,.17,4.79,4.81,0xffffff)
  for(const u of [-.026,4.806])s.band('exitStone',p(u,-5.17,.17),p(u,0,.17),4.81,0xffffff,'building',5.17,4.81)
  box('metal',2.39,.14,.72,2.19,.36,2.63,iron)
  for(const f of [-1,1])pane('metal',2.39+.46*f,.34,.78,.89,2.33,steel)
  box('metal',2.39,.33,3.21,2.52,.36,.47,0x193446)
  pane('lit',2.39,.51,3.34,1.82,.075,0xd2ddd7)
  box('granite',2.39,1.29,.14,4.62,2.59,.64,granite,ground)
  for(let i=0;i<4;i++)box('granite',2.39,3.64-.16*i,.14+.16*i,2.03,1.72-.29*i,.16,granite,ground)
  for(const f of [-1,1]){
    const z=1.41+f*.83
    for(let j=0;j<=6;j++)box('metal',.89-j*1.1,z,.78-j*.098,.061,.069,1.01,steel,wall)
    for(const y of [1.18,1.78])s.face('metal',[p(.89,z-.046,y),p(.89,z+.046,y),p(-5.72,z+.046,y-.588),p(-5.72,z-.046,y-.588)],steel,wall)
  }
  s.face('granite',[p(.91,.51,.78),p(.91,2.31,.78),p(-5.72,2.31,.19),p(-5.72,.51,.19)],stone,ground)
  for(let i=0;i<2;i++)box('metal',2.39+(i-.5)*2.24,2.43,1.58,.063,2.51,.063,steel,wall)
}

export function buildWfGuardian(ctx){
  const s=apmShop(ctx),label=nameplates(s)
  facades(s)
  artCenter(s,label)
  primeHotel(s)
  research(s)
  station(s,label)
  const trees=[]
  for(const [x,z] of [[-62.14,-1017.84],[-72.39,-1025.64],[-84.74,-1024.15],[-95.16,-1036.19],
    [-101.59,-1012.39],[-117.39,-1034.73],[-33.38,-949.77],[14.11,-1019.38],
    [24.81,-1021.64],[47.82,-1020.18],[66.29,-996.32],[-83.08,-871.91],[-74.38,-872.66],
    [-38.58,-889.65],[-38.71,-869.57],[-37.11,-860.28],[6.41,-848.07],
    [31.84,-853.48],[48.29,-853.64],[74.43,-880.11],[61.12,-861.86],[71.82,-896.61]]){
    const r=3.48+.68*sin(x*.45+z*.21)
    trees.push([...s.world(x,z,.24),r*2+2.87,r,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
