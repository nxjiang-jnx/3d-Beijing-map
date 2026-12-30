import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {capitalPlans as plans} from './wfCapitalBounds.js'
import {line,winding,equipment} from './wfUnion.js'
import {streetRange,courtyardHouse} from './wfPress.js'

// 首都剧场 and the theatres of Beijing People's Art Theatre.
// https://www.openstreetmap.org/way/263035029
// https://www.openstreetmap.org/way/1009204372
// https://www.openstreetmap.org/way/1009204373
// https://commons.wikimedia.org/wiki/File:Capital_Theatre_(20200924180151).jpg
// https://commons.wikimedia.org/wiki/File:Beijing_(November_2016)_-_315.jpg
// https://commons.wikimedia.org/wiki/File:北京首都剧场.jpg
// 2025-06 and 2025-12 Beijing-3, tile 1_1_-1. The three stepped hall
// roofs and northern link are visible in both views. Facade proportions
// follow the exterior photographs. Side elevations, ornaments, heights
// and areas behind trees are reconstructed approximately.
const {PI,sin,cos}=Math
const roof='roof',ground='ground',wall='building'
const pale=0xe0d2bb,stone=0xb5a590,cream=0xd4c2a5,sand=0xc6ae90,grey=0x999997
const slate=0x6e6963,granite=0xbcb3a1,glass=0xbac6c9,iron=0x3d4344,metal=0x939999
const wood=0x854c35,red=0xae392e,green=0x64794d,coal=0x373630,bronze=0x906e46
function titles(s){
  const c=document.createElement('canvas')
  c.width=c.height=2048
  const p=c.getContext('2d')
  p.textBaseline='middle';p.textAlign='center'
  const labels=['首  都  剧  场','北京人民艺术剧院','售   票   厅','北京国际戏剧中心',
    '北京金茂万丽酒店','R','金茂']
  labels.forEach((t,i)=>{
    p.font='bold '+(i===0?218:183)+'px "Noto Serif CJK SC",serif'
    p.fillStyle=!i?'#bd2735':i===1?'#2e2826':'#f2ead7'
    p.fillText(t,1024,i*256+128,i===0?1731:1960)
  })
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  s.material('theatreText',new T.MeshBasicMaterial({map,transparent:true,side:T.DoubleSide,alphaTest:.2,depthWrite:false}))
  return (e,i,u,t,h,w,H,sign=-1)=>{
    const a=sign*w/2,v=1-i/8
    s.face('theatreText',[e.p(u+a,t,h),e.p(u-a,t,h),e.p(u-a,t,h+H),e.p(u+a,t,h+H)],0xffffff,wall,
      [[0,v-.125],[1,v-.125],[1,v],[0,v]])
  }
}

function westFront(s,title){
  const front=line(s,[21.8,-772.4],[21.8,-730.4],-1)
  const {p,box,pane}=front
  // Five bays, the outer two glazed to the sill. Only the three centre
  // bays open to the steps. Four paired standards support the letters.
  box('stone',21,-10.12,.15,42,20.24,15.78,cream)
  box('concrete',21,-10.12,15.93,42.13,20.53,.24,grey,roof)
  for(const [y,h,w,d,c] of [[1.81,.37,42,.71,sand],[11.36,.43,42,.77,stone],
    [11.79,.21,42,1.06,pale],[14.69,.32,42,.81,sand],[15.01,.29,42,.97,pale],
    [15.31,.53,42,1.14,stone],[15.84,.37,42.31,1.55,pale]])box('stone',21,.16,y,w,d,h,c)
  function rosette(u,t,y,w){
    const r=w*.46
    for(let k=0;k<8;k++){
      const v=(a,d)=>[u+r*d*cos(a),y+r*d*sin(a)]
      const pt=(a,d)=>{const [b,c]=v(a,d);return p(b,t,c)}
      const a=k*PI/4
      s.face('stone',[pt(a,.14),pt(a-.31,.55),pt(a,1),pt(a+.31,.55)],pale)
    }
    box('stone',u,t,y-w*.091,w*.182,.083,w*.182,pale)
  }
  function attic(u,t,W){
    box('stone',u,t,12.04,W,.21,2.43,sand)
    box('granite',u,t+.07,12.19,W-.18,.18,2.16,stone)
    for(const f of [-1,1])for(const j of [-1,0,1])rosette(u+W*.204*f,t+.17,13.26+j*.643,.64)
    for(const f of [-1,1])rosette(u,t+.17,13.26+f*.329,.61)
  }
  function upperWindow(u,t){
    pane('plain',u,t,12.03,2.11,2.56,coal)
    pane('darkGlass',u,t+.03,12.11,1.91,2.14,0xc8bbb1)
    pane('metal',u,t+.08,12.11,.079,2.19,iron)
    box('granite',u,t+.08,12,2.22,.31,.13,pale)
  }
  for(let i=-2;i<=2;i++){
    const u=21+i*4.07
    pane('plain',u,.19,2.51,3.54,7.94,coal)
    for(let k=0;k<3;k++){
      const y=2.97+k*2.42,entry=!k&&Math.abs(i)<2
      if(entry){
        box('stone',u,.41,1.96,3.31,.48,3.65,pale)
        box('granite',u,.51,1.98,2.82,.54,3.37,stone)
        for(const f of [-1,1]){
          box('ceramic',u+f*.558,.77,2.04,1.084,.15,2.96,wood)
          for(let j=0;j<3;j++)pane('darkGlass',u+f*.558,.86,2.26+.917*j,.828,.72,0xc0a387)
          box('metal',u+f*.115,.912,3.29,.052,.13,.63,bronze)
        }
        box('stone',u,.59,5.51,3.56,.82,.19,pale)
        rosette(u,1.035,5.74,.63)
        continue
      }
      pane('glass',u,.265,y,2.91,2.03,0xb4aaa1)
      for(let j=-1;j<=1;j++)pane('metal',u+j*.69,.302,y,.068,2.03,iron)
      pane('metal',u,.308,y+1.31,2.95,.091,coal)
      for(const b of [-.31,.26])box('stone',u,.47,y+2.04+b,3.52,.36,.137,cream)
    }
    for(const f of [-1,1])box('stone',u+f*1.224,.38,Math.abs(i)<2?5.66:2.45,.158,.39,Math.abs(i)<2?4.9:8.11,pale)
    upperWindow(u,.31)
    attic(u-2.035,.18,1.93)
  }
  attic(31.17,.18,1.93)
  for(let j=0;j<6;j++){
    const u=10.825+j*4.07
    box('stone',u,.39,1.97,.74,1.03,9.43,pale)
    box('granite',u,.52,2,.93,1.09,.34,stone)
    for(let k=0;k<4;k++)box('stone',u,.57,10.04+k*.24,.85+k*.39,1.08,.229,cream)
    box('stone',u,.53,11.03,.85,1.12,.78,pale)
    rosette(u,1.115,11.44,.49)
  }
  for(const f of [-1,1]){
    const u=21+f*15.63
    box('stone',u,.62,.13,10.74,1.91,15.83,cream)
    box('stone',u,.76,1.9,6.94,1.81,9.84,sand)
    box('stone',u,1.69,2.23,6.39,.19,8.96,cream)
    for(const delta of [-1,1])box('stone',u+3.31*delta,1.81,2.04,.156,.19,9.48,pale)
    for(const y of [2.03,11.44,11.73,14.64,15.18,15.72,16.01])
      box('stone',u,.73,y,11.04,2.33,.19,pale)
    upperWindow(u,1.63)
    for(const delta of [-1,1]){
      attic(u+delta*3.12,1.63,3.96)
      const v=u+delta*4.71
      box('stone',v,1.4,16.14,.33,.46,.83,cream,roof)
      rosette(v,1.75,16.7,.54)
    }
    box('stone',u,1.17,16.19,9.78,.47,.48,cream,roof)
    box('granite',u,4.37,.13,8.74,5.89,1.73,stone)
    box('granite',u,4.35,1.86,8.92,6.21,.19,pale)
    const turn=(y,h,r,col)=>{
      const disc=Array.from({length:12},(_,j)=>p(u+r*cos(j*PI/6),5.65+r*sin(j*PI/6),0).slice(0,2))
      s.extrude('granite',disc,y,h,col)
    }
    for(const [y,h,r,c] of [[2.05,.38,1.07,stone],[2.43,.35,.91,pale],[2.78,.15,1.025,cream],
      [2.93,5.57,.372,pale],[8.5,.31,.47,stone],[8.81,.31,.52,pale],[9.12,.5,.415,stone],
      [9.62,.18,.61,pale],[9.8,.16,.42,stone],[9.96,.25,.132,cream]])turn(y,h,r,c)
    for(const j of [-1,1]){
      rosette(u+j*.86,5.68,7.57,.93)
      box('stone',u+.67*j,5.66,7.17,.81,.19,.24,cream)
    }
  }
  for(let k=0;k<12;k++)box('granite',21,3.91-k*.193,.237+k*.15,22.89,6.83-k*.391,.15,0xb1a99d,ground)
  for(let j=0;j<4;j++)for(const f of [-1,1])box('metal',14.58+4.28*j+.61*f,.17,16.15,.074,.087,2.53,iron,roof)
  box('stone',21,.47,16.19,4.02,.57,.88,cream,roof)
  rosette(21,.81,16.72,1.03)
  box('metal',21,-1.35,16.14,.065,.063,5.44,metal,roof)
  title(front,0,21,.38,16.87,19.27,2.84)
  box('paver',21,12.18,.147,43.44,27.15,.089,0xaba393,ground)
  box('granite',21,24.87,.24,27.67,3.77,.37,granite,ground)
  box('plain',21,24.88,.61,27.06,3.37,.74,green,'green')
  box('granite',19.56,24.31,1.23,10.87,1.29,1.59,grey,wall)
  title(front,1,19.56,25.02,1.37,10.26,1.15)
  for(let i=0;i<62;i++)box('metal',7.43+i*.444,26.23,.67,.043,.041,.81,iron,'wall')
  box('metal',21,26.23,1.48,27.41,.07,.069,iron,'wall')
}

function campus(s,title){
  westFront(s,title)
  // A lower perimeter wraps the successive lobby, auditorium and fly
  // tower. The stepped metal roofs are set back from this perimeter.
  s.block('stone',90.94,-751.18,.13,97.98,42.14,12.05,sand)
  for(const [x,z,w,d,h] of [[55.13,-751.99,25.79,38.67,16.8],[83.03,-751.82,27.31,35.14,19.91],
    [109.41,-751.99,22.32,36.81,17.45],[127.64,-751.66,19.38,40.43,23.94]]){
    s.block('stone',x,z,12.05,w,d,h-12.05,stone)
    s.block('concrete',x,z,h,w+.55,d+.58,.32,0x9c978e,roof)
    for(const f of [-1,1]){
      s.block('stone',x,z+f*d*.5,h+.22,w+.81,.36,.54,cream,roof)
      s.block('stone',x+f*w*.5,z,h+.27,.39,d+.62,.48,cream,roof)
      for(let i=-2;i<=2;i++)
        s.block('granite',x+w*i*.191,z+f*d*.5,12.18,.54,.69,h-12.21,cream)
    }
  }
  equipment(s,57.24,-766.17,17.18,4)
  equipment(s,58.18,-736.71,17.18,3)
  for(const f of [-1,1]){
    const e=line(s,[22,-751.18+f*21.13],[139.63,-751.18+f*21.13],-f)
    e.box('granite',58.83,.14,.19,117.66,.47,1.41,stone)
    for(const y of [5.09,11.73])e.box('stone',58.83,.18,y,117.94,.76,.39,pale)
    for(let i=0;i<25;i++){
      const u=2.37+4.7*i
      e.box('stone',u-2.18,.17,1.51,.41,.57,10.16,pale)
      for(let k=0;k<3;k++){
        const y=2.31+3.08*k
        e.pane('plain',u,.18,y-.11,2.41,2.41,slate)
        e.pane('glass',u,.22,y,2.23,2.18,glass)
        e.pane('metal',u,.24,y,.098,2.19,iron)
        e.pane('metal',u,.253,y+1.58,2.26,.091,iron)
        e.box('granite',u,.24,y-.22,2.55,.64,.18,pale)
      }
    }
  }
  // The Beijing International Theatre Center shares a single long
  // north range (#693 / #861) with a projecting return on Wangfujing.
  for(const [x,z,w,d,h] of [[100.91,-780.82,200.34,13.93,13.57],
    [195.78,-733.72,10.6,79.11,14.1],[168,-731.48,45.21,74.29,12.14]]){
    s.block('stone',x,z,.14,w,d,h-.14,0xb6a593)
    s.block('stone',x,z,h,w+.46,d+.44,.46,cream,roof)
    for(const f of [-1,1])s.block('granite',x,z+d*.5*f,h+.4,w+.36,.38,.52,pale,roof)
  }
  for(const [a,b,sign] of [[[.75,-787.79],[201.2,-787.79],1],[[201.12,-786.66],[201.12,-694.53],1],
      [[.74,-787.76],[.74,-774.07],-1],[[145.37,-694.27],[201.16,-694.27],-1]]){
    const {l,box,pane}=line(s,a,b,sign)
    box('granite',l*.5,.18,.28,l,.42,.94,slate)
    const n=Math.round(l/3.41),step=l/n
    for(let j=0;j<n;j++){
      const u=(j+.5)*step
      box('stone',j*step,.29,.23,.38,.74,13.04,pale)
      for(let k=0;k<3;k++){
        const y=1.03+k*4.11
        pane('darkGlass',u,.28,y,step-.38,3.37,0xb4babc)
        for(const f of [-1,1])pane('metal',u+step*.144*f,.34,y,.064,3.33,metal)
        pane('metal',u,.36,y+2.42,step-.37,.085,iron)
      }
    }
    box('stone',l*.5,.18,12.94,l+.32,.84,.46,pale)
  }
  const face=line(s,[145.39,-694.25],[201.17,-694.25],-1)
  const ret=line(s,[145.31,-768.63],[145.31,-694.39],-1)
  for(let i=0;i<20;i++){
    const u=(i+.5)*3.69
    ret.box('stone',u-1.8,.29,.27,.45,.59,11.78,pale)
    for(let k=0;k<3;k++){
      const y=1.16+k*3.84
      ret.pane('glass',u,.29,y,3.27,3.14,glass)
      for(const d of [-1,1])ret.pane('metal',u+d*.56,.36,y,.093,3.11,metal)
      ret.pane('metal',u,.39,y+2.33,3.31,.094,metal)
    }
  }
  face.box('anodized',23.97,2.04,4.67,24.1,4.26,.46,bronze)
  face.box('granite',23.97,4.11,4.81,24.42,.38,1.53,slate)
  title(face,3,23.97,4.35,4.94,14.88,1.25)
  for(const [x,z,w,d,h] of [[167.63,-751.81,33.03,16.61,17.11],[167.53,-730.88,33.38,22.08,19.67],
    [168.57,-707.44,32.04,17.87,17.11]]){
    s.block('stone',x,z,12.6,w,d,h-12.6,0x958e80)
    s.block('metal',x,z,h,w+.42,d+.39,.29,0xaeadab,roof)
    for(let i=0;i<14;i++)s.block('metal',x+(i-6.5)*2.36,z,h+.29,.072,d,.11,metal,roof)
  }
  equipment(s,187.16,-743.04,12.67,8,PI/2)
  equipment(s,149.04,-733.07,12.67,6,PI/2)
  for(let j=0;j<12;j++)s.block('stone',151.84+3.36*j,-772.11,13.21,.32,7.43,.48,cream,roof)
  s.block('stone',5.94,-725.64,.16,12.98,6.21,3.97,stone)
  s.block('anodized',5.94,-725.64,4.13,13.66,6.92,.39,slate,roof)
  const tickets=line(s,[-.62,-728.74],[-.62,-722.59],-1)
  for(let j=0;j<3;j++){
    tickets.pane('darkGlass',1.06+2*j,.11,1.22,1.76,1.38,glass)
    tickets.box('granite',1.06+2*j,.18,1.12,1.87,.53,.12,pale)
  }
  tickets.box('granite',3.07,.22,2.76,6.42,.63,1.36,slate)
  title(tickets,2,3.07,.58,2.91,4.43,1.02)
  // A small isolated candidate at the south lamp standard lies on
  // paving. The photos show no enclosed volume at #694.
  s.cap('paver',plans[694],.251,granite,ground)
  s.block('paver',9.54,-768.03,.236,18.39,9.31,.036,granite,ground)
}

// https://commons.wikimedia.org/wiki/File:Renaissance_Beijing_Wangfujing_Hotel_(20210601101451).jpg
// https://commons.wikimedia.org/wiki/File:Renaissance_Beijing_Wangfujing_Hotel_(20200924180056).jpg
// https://www.openstreetmap.org/way/262848811
// https://www.openstreetmap.org/way/822705065
// #700 is the glazed podium with a full-depth drop-off. #701 follows
// the angled guest-room wings behind it. The green and silver parts
// of the roof are distinct in summer and winter.
function renaissance(s,title){
  const front=line(s,[-48.43,-685.22],[-48.43,-747.72],-1)
  const {box,pane}=front
  const H=20.18,h=30.41
  const base=plans[700].map(([x,z])=>[Math.min(x,-76.37),z])
  s.extrude('stone',base,.14,6.69,stone)
  s.extrude('stone',plans[700],6.83,H-6.83,cream)
  s.cap('concrete',plans[700],H+.03,0xaea69b,roof)
  s.extrude('stone',plans[701],.14,h-.19,0xc4bba9)
  s.cap('concrete',plans[701],h,0xa7a094,roof)
  for(const f of [-1,1]){
    const u=31.23+f*20.75
    box('stone',u,-14.07,.14,20.89,28.16,6.72,cream)
    for(let i=0;i<8;i++){
      const v=u+(i-3.5)*2.56
      pane('darkGlass',v,.16,.64,2.28,3.81,0xe8cdaf)
      box('granite',v-1.28,.11,.18,.27,.46,4.48,granite)
      pane('metal',v,.23,3.37,2.3,.084,iron)
      pane('lit',v,.26,4.22,2.31,.093,0xffdaa1)
    }
    box('stone',u,.16,4.58,20.82,.46,1.91,pale)
    box('anodized',u,.22,6.41,21.14,.67,.34,bronze)
    for(let i=0;i<4;i++)box('granite',31.23+f*10.52,-2.36-i*3.72,.26,.77,.59,6.57,pale)
  }
  box('stone',31.22,-20.73,.11,20.94,12.85,6.76,coal)
  box('paver',31.22,-3.66,.14,20.87,21.33,.14,0xc2bba8,ground)
  for(let j=-6;j<=6;j++){
    const u=31.22+j*1.51
    pane('darkGlass',u,-14.21,.43,1.43,5.48,0xe5d0b8)
    box('metal',u,-7.14,6.49,.23,14.42,.41,bronze)
    box('lit',u,-7.14,6.46,.084,14.41,.046,0xffedbd)
  }
  for(let j=-6;j<=6;j++){
    const u=31.22+1.51*j
    box('anodized',u-.73,-14.11,.31,.121,.29,5.91,metal)
    pane('metal',u,-14.06,2.67,1.52,.081,bronze)
    pane('metal',u,-14.03,4.22,1.53,.097,metal)
    if(j%2===0)pane('lit',u,-14.01,4.63,.49,.108,0xffdea0)
    if(Math.abs(j)<3){
      pane('glass',u,-13.99,.41,1.39,2.16,0xdaceb1)
      box('metal',u+.57,-13.86,1.06,.071,.12,.76,bronze)
    }
  }
  box('metal',31.22,-13.46,3.36,10.26,1.83,.29,bronze)
  box('lit',31.22,-12.56,3.36,9.96,.11,.077,0xffe5bb)
  for(const f of [-1,1]){
    box('granite',31.22+f*7.26,-11.72,.31,1.67,1.43,.68,slate)
    box('plain',31.22+f*7.26,-11.72,.99,1.52,1.31,1.12,green,'green')
  }
  box('granite',31.22,4.37,.28,7.28,1.44,1.31,slate)
  title(front,4,31.22,5.16,.53,6.74,.91)
  const facade=line(s,[-48.71,-685.24],[-48.08,-747.61],-1)
  for(let j=0;j<39;j++){
    const u=(j+.5)*1.599
    facade.pane('glass',u,.61,7.08,1.603,13.06,[0xd0e3ec,0xc3dbe6,0xb6cbd8][j%3])
    facade.box('anodized',j*1.599,.69,7.01,.089,.31,13.45,metal)
    for(const k of [-1,1])facade.pane('metal',u+k*.49,.66,7.47,.034,8.83,0x8d9b9f)
  }
  for(const y of [6.83,7.39,9.31,14.07,16.55,18.46,20.12])
    facade.box('metal',31.23,.69,y,62.72,.23,.108,0xa6b2b2)
  facade.box('anodized',31.21,.49,6.66,62.81,.73,.42,bronze)
  facade.pane('lit',31.21,.91,6.74,62.67,.123,0xf0cc8a)
  // Projecting vertical fins on the north and south returns.
  for(const [a,b] of [[[-48.1,-747.6],[-76.5,-747.8]],[[-78.1,-685.4],[-48.6,-685.1]]]){
    const e=line(s,a,b,-1),pitch=e.l/12
    for(let i=0;i<12;i++){
      const u=pitch*(i+.5)
      e.box('stone',i*pitch,.28,.33,.22,.51,H-.31,pale)
      for(let j=0;j<4;j++){
        const y=1.23+j*4.69
        e.pane('darkGlass',u,.26,y,pitch-.31,3.71,glass)
        e.pane('metal',u,.31,y+2.72,pitch-.24,.09,metal)
      }
    }
    for(const y of [5.63,10.11,14.83,19.82])e.box('metal',e.l/2,.28,y,e.l,.46,.23,metal)
  }
  box('paver',31.22,6.03,.133,26.02,12.47,.104,0xb1a799,ground)
  for(const f of [-1,1]){
    box('granite',31.22+f*16.66,5.14,.19,5.63,3.46,.42,granite,ground)
    box('plain',31.22+f*16.66,5.14,.61,5.31,3.18,.68,green,'green')
    for(let j=0;j<3;j++)box('metal',31.22+f*(7.94+j*1.74),4.72,.23,.13,.13,.98,iron,'wall')
  }
  for(const t of [10.86,51.71])box('plain',t,-14.72,H+.08,12.89,20.43,.18,0x758858,'green')
  box('plain',31.25,-14.72,H+.09,27.23,20.43,.18,0x6f8757,'green')
  for(const u of [3.66,17.24,31.33,45.45,58.67])box('paver',u,-14.72,H+.27,.54,21.61,.079,granite,roof)
  for(const u of [3.85,57.44])equipment(s,-61.41,-685.22-u,H+.34,5)
  for(const f of [-1,1])box('stone',31.23,-15.13+f*11.13,H+.06,62.44,.51,.72,cream,roof)
  const r=plans[701],dir=winding(r)
  for(let i=0;i<r.length;i++){
    const e=line(s,r[i],r[(i+1)%r.length],dir)
    const {l,pane,box}=e
    if(l<3.21)continue
    const n=Math.round(l/3.27),pitch=l/n
    box('stone',l*.5,.14,h-.31,l+.17,.44,.97,pale,roof)
    box('metal',l*.5,.13,h+.66,l+.31,.47,.19,metal,roof)
    for(let j=0;j<n;j++){
      const u=(j+.5)*pitch
      if(i>5&&e.l<20)continue
      for(let k=i>=6?5:0;k<8;k++){
        const y=1.13+3.59*k
        pane('metal',u,.094,y-.34,pitch-.064,3.48,slate)
        pane('glass',u,.17,y,pitch-.22,2.49,0xb9d2e5)
        pane('metal',u,.21,y,.079,2.55,iron)
        pane('metal',u,.23,y+.61,pitch-.19,.074,iron)
        pane('anodized',u,.19,y+2.51,pitch-.09,.39,0x896f64)
      }
      box('metal',j*pitch,.21,.16,.123,.57,h-.48,iron)
      if(j%3===0)box('metal',j*pitch+.29,.22,.25,.097,.48,h-.67,bronze)
    }
    if(i===9)box('stone',l*.5,.47,20.24,l+.41,1.03,10.12,pale)
  }
  for(const f of [-1,1]){
    const z=-716.62+f*30.08
    s.block('stone',-79.71,z,19.79,4.36,5.62,10.66,pale)
    const e=line(s,[-77.44,z+2.81],[-77.44,z-2.81],-1)
    title(e,f>0?6:5,2.81,.11,26.71,f>0?17.7:22.84,2.21)
    equipment(s,-101.83,-716.38+f*16.63,h+.11,6,f>0?.78:-.78)
  }
  // The vestigial triangle on the west side has a lower roof deck.
  for(const f of [-1,1]){
    s.block('metal',-89.78,-716.13+f*6.95,H+.13,7.29,.48,.46,metal,roof)
    for(let j=0;j<5;j++){
      s.block('granite',-90.02,-716.13+f*(7.54+j*.44),H+.025,7.87,.41,.83-.146*j,granite,roof)
    }
  }
  s.block('stone',-90.02,-716.13,H+.12,6.61,12.52,1.48,stone,roof)
  s.block('glass',-90.02,-716.13,H+1.6,6.84,12.73,.46,0xc8e0eb,roof)
}

function northernInns(s){
  // https://www.openstreetmap.org/way/262848810
  // https://www.openstreetmap.org/way/799368356
  // https://www.openstreetmap.org/way/369487971
  // https://www.openstreetmap.org/way/369487973
  for(const [id,h,n,c,k] of [[692,21.77,6,0xb4a598,2],[243,18.42,5,0xb69381,1],
    [691,16.29,4,0xaca397,0],[697,24.72,7,0xb8ac9f,1]])
    streetRange(s,plans[id],h,n,c,k)
  // https://commons.wikimedia.org/wiki/File:Lanhai_Building_(20210601101856).jpg
  // #695 is the former Regal Hotel. The dated exterior identifies
  // Lanhai Building and shows eight office rows over a glazed lobby.
  const r=plans[695],H=34.25
  s.extrude('stone',r,.13,H-.19,pale)
  s.cap('concrete',r,H,0xab9f8c,roof)
  for(let i=0;i<4;i++){
    const e=line(s,r[i],r[(i+1)%4],winding(r))
    const {l,box,pane}=e,n=i%2?12:10,step=l/n
    box('granite',l/2,.12,.23,l,.49,.64,grey)
    box('stone',l/2,.18,7.76,l+.36,.74,.32,cream)
    box('stone',l/2,.09,H-.24,l+.21,.5,.54,pale,roof)
    for(let j=0;j<n;j++){
      const u=(j+.5)*step,W=j&&j<n-1?step*.64:step*.42
      pane('darkGlass',u,.13,.88,step-.19,6.82,glass)
      box('granite',j*step,.21,.72,.24,.52,7.04,stone)
      pane('metal',u,.25,4.13,step-.21,.11,iron)
      for(let k=0;k<8;k++){
        const y=8.51+k*3.11
        pane('plain',u,.09,y-.11,W+.21,2.29,0x645f5b)
        pane('glass',u,.15,y,W,2.07,0xd6e3ee)
        pane('metal',u,.21,y+1.67,W,.06,iron)
        pane('metal',u+W*.28,.23,y,.067,2.09,iron)
        box('granite',u,.22,y-.217,W+.62,.61,.14,cream)
        for(const f of [-1,1])box('stone',u+W*.51*f,.16,y,.18,.51,2.22,pale)
      }
      box('stone',j*step,.12,7.98,.29,.41,25.37,pale)
    }
    for(let k=0;k<8;k++)pane('granite',l*.5,.258,8.13+k*3.11,l,.078,stone)
    if(i===3){
      box('granite',l*.5,1.44,.25,l,3.12,.76,grey,ground)
      box('metal',l*.48,1.16,4.3,23.21,2.81,.29,0x725441)
      for(let k=0;k<18;k++)box('metal',5.54+.62*k,2.53,1,.16,.21,3.63,0x6b503f)
      for(let k=0;k<5;k++)box('granite',20.47,3.82-.24*k,.19+.16*k,8.34,2.41-.37*k,.16,pale,ground)
      for(const f of [-1,1]){
        box('granite',22+f*12.76,4.34,.18,8.92,1.93,.56,grey,ground)
        box('plain',22+f*12.76,4.34,.74,8.51,1.57,.79,green,'green')
      }
    }
  }
  s.block('plain',-69.43,-781.18,H+.13,21.78,11.65,.14,green,'green')
  s.block('stone',-68.77,-799.69,H+.08,26.21,11.58,2.29,stone,roof)
  s.block('concrete',-68.77,-799.69,H+2.39,26.82,12.03,.29,grey,roof)
  for(const [x,z,h,n,a] of [[-72.53,-799.42,H+2.71,5,0],[-109.77,-784.26,24.87,3,PI/2],
    [8.52,-811.75,22.14,5,PI/2],[132.88,-800.29,16.67,5,0]])equipment(s,x,z,h,n,a)
  for(const [x,z] of [[39.01,-820.01],[79.18,-814.36]]){
    for(const f of [-1,1])s.face('ceramic',[[x-20.31,z,21.22],[x+20.31,z,21.22],
      [x+20.31,z+6.29*f,18.72],[x-20.31,z+6.29*f,18.72]],0x985b4c,roof)
    s.block('ceramic',x,z,21.13,40.79,.44,.27,0x75483d,roof)
  }
  courtyardHouse(s,-134.36,-751.71,19.28,5.16,3.66,.03,0x787372)
  courtyardHouse(s,-147.25,-741.88,10.25,7.92,3.61,PI/2,0x716c69)
  // The canopy at #696 covers the garden between the two hotel wings.
  s.cap('plain',plans[696],.23,green,'green')
}

export function buildWfCapital(ctx){
  const s=apmShop(ctx),title=titles(s)
  campus(s,title)
  renaissance(s,title)
  northernInns(s)
  const trees=[]
  for(const [x,z] of [[-40.97,-698.04],[-40.82,-735.49],[-45.01,-742.82],[-44.52,-768.47],
    [-41.36,-802.64],[-43.42,-814.06],[-132.76,-794.17],[-127.89,-810.36],[-124.41,-788.41],
    [29.11,-724.94],[64.73,-720.27],[77.24,-724.74],[105.08,-791.87],[44.81,-805.69],
    [34.19,-810.28],[79.71,-804.26],[87.22,-804.65],[95.41,-803.14],[136.71,-712.09]]){
    const r=3.38+.42*sin(x)
    trees.push([...s.world(x,z,.22),2*r+3.17,r,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
