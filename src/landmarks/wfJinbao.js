import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {jinbaoSites as sites,jinbaoCourtyard} from './wfJinbaoBounds.js'
import {line,winding,hipped,equipment} from './wfUnion.js'
import {publicWing,gardenHip} from './wfChangAn.js'

// Dongdan North, Jinbao Street and Dongtangzi Hutong. Beijing-3,
// June and December 2025. Ground plans and building IDs from OSM.
// https://www.openstreetmap.org/way/415670001
// https://www.openstreetmap.org/way/415670002
// https://www.openstreetmap.org/way/932754737
// https://www.openstreetmap.org/way/229774177
// Heights and hidden court elevations are estimates. The hotel relief
// is represented with mouldings and stonework, not source photographs.
const roof='roof',ground='ground',wall='building',pale=0xeee3d1,ash=0xb8aa95
const stone=0xd8c7a9,slate=0x67635c,grey=0x908980,bronze=0x7c6650,glass=0xbed2d6
const iron=0x393738,green=0x597b4b,red=0x912f23,metal=0xa5aaac
const {PI,sin,cos}=Math
const circle=(x,z,r,n=20)=>Array.from({length:n},(_,i)=>[x+r*cos(2*PI*i/n),z+r*sin(2*PI*i/n)])
const edge=(s,id,k)=>line(s,sites[id][k],sites[id][(k+1)%sites[id].length],winding(sites[id]))

function letters(s){
  const a=document.createElement('canvas')
  a.width=2048;a.height=1024
  const g=a.getContext('2d')
  g.textAlign='center';g.textBaseline='middle'
  const words=['励骏酒店','LEGENDALE  HOTEL','蔡元培故居','中华圣经会旧址','中国旅游集团旅行服务有限公司','王府半岛酒店']
  for(const [i,word] of words.entries()){
    g.fillStyle=i===2||i===3?'#302d2b':i===4?'#f2f4fe':'#ebcf8b'
    g.font='bold 126px "Noto Serif CJK SC",serif'
    g.fillText(word,1024,80+i*160,2008)
  }
  const map=new T.CanvasTexture(a)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const material=new T.MeshBasicMaterial({map,alphaTest:.21,side:T.DoubleSide})
  material.addEventListener('dispose',()=>map.dispose())
  s.material('jinbaoText',material)
  return (e,i,x,t,y,w,h)=>{
    const p=(u,h)=>e.p(x+u,t,h),l=1-160*i/1024,k=l-160/1024
    const d=.5*Math.min(1,(words[i].length*(i===1?99:135)+38)/2048)
    s.face('jinbaoText',[p(-w/2,y),p(w/2,y),p(w/2,y+h),p(-w/2,y+h)],0xffffff,wall,
      [[.5-d,k+.003],[.5+d,k+.003],[.5+d,l-.003],[.5-d,l-.003]])
  }
}

// 2023-01-09 / 09002200122301091232273791C, 09002200122301091232166501C,
// 09002200122301091232099931C; 2019-01-27 / 09002200121901271441167752K.
function arcade(s,e,u,w,j){
  const {p,box,pane}=e
  const r=w*.341,h=5.64
  pane('plain',u,.24,.39,2*r+.12,h-.32,iron)
  pane('hotelGlass',u,.287,.51,2*r-.09,h-.51,0x7d968e)
  const v=(i,R,d=.374)=>p(u+R*cos(i*PI/16),d,h+R*sin(i*PI/16))
  for(let i=0;i<16;i++){
    s.face('darkGlass',[p(u,.31,h),v(i,r,.31),v(i+1,r,.31)],0x9aaeb4)
    s.face('stone',[v(i,r),v(i,r+.24),v(i+1,r+.24),v(i+1,r)],i%2?stone:pale)
    s.face('metal',[v(i,r-.064,.41),v(i,r,.41),v(i+1,r,.41),v(i+1,r-.064,.41)],iron)
  }
  box('stone',u,.409,h+r-.18,.419,.33,.54,pale)
  for(const i of [-1,0,1])box('metal',u+i*r*.541,.353,.44,.069,.138,5.19,iron)
  for(const y of [1.03,3.73,4.49,5.53])box('metal',u,.373,y,2*r,.177,.084,iron)
  if(j%3!==2){
    const top=j%5===2?0x5c2632:0x2e3640
    for(let k=0;k<6;k++){
      const q=(i,f)=>p(u+r*f,.42+1.07*sin(PI*i/12),3.64+1.16*cos(PI*i/12))
      s.face('plain',[q(k,-1),q(k,1),q(k+1,1),q(k+1,-1)],top)
    }
    box('plain',u,1.42,3.46,2*r,.17,.31,top)
  }
  const x=u-w/2
  box('stone',x,.22,.19,w*.283,.77,8.72,stone)
  for(let k=0;k<10;k++)box('granite',x,.55,.46+.494*k,w*.283+.08,.22,.455,pale)
  for(const [y,H,D] of [[.19,.41,.97],[5.22,.18,.87],[5.39,.26,1.11],[7.92,.37,.93]]){
    box('stone',x,.314,y,w*.339,D,H,pale)
  }
}

function balcony(s,e,u,w,y,fancy){
  const {box,pane}=e,d=fancy?1.13:.75
  box('stone',u,d/2,y,w+.18,d+.19,.167,pale)
  box('metal',u,d,y+.82,w+.06,.109,.078,iron)
  pane('metal',u,d,y+.34,w,.052,bronze)
  const count=Math.max(5,Math.ceil(w/.26))
  for(let j=0;j<count;j++)pane('metal',u+w*((j+.5)/count-.5),d,y+.151,.044,.69,iron)
  for(const f of [-1,1])box('metal',u+f*w*.5,d*.56,y+.82,.067,d-.04,.078,iron)
}

function hotelWall(s,e,h,floors,front){
  const {l,box,pane}=e
  if(l<2)return
  const n=Math.max(1,Math.round(l/(front?6.22:5.56))),w=l/n
  const step=(h-12.71)/floors
  box('stone',l/2,.107,.15,l,.29,12.12,0xb39b7c)
  for(const y of [8.57,11.76,12.14,h-.73,h-.32]){
    const top=y>h-.81
    box('stone',l/2,.36,y,l+.37,top?1.41:1.079,.26,pale,top?roof:wall)
  }
  for(let j=0;j<n;j++){
    const u=w*(j+.5),end=j===0||j===n-1
    if(front&&w>=3.2)arcade(s,e,u,w,j)
    else{
      for(const y of [1.19,4.73]){
        pane('darkGlass',u,.283,y,w*.59,2.59,glass)
        pane('metal',u,.34,y,.07,2.59,metal)
      }
    }
    pane('hotelGlass',u,.38,9.09,w*.65,2.21,glass)
    for(const f of [-1,1])pane('metal',u+f*w*.123,.409,9.09,.084,2.21,pale)
    if(front)balcony(s,e,u,w*.71,8.83,false)
    const W=w*(end?.692:.584)
    for(let k=0;k<floors;k++){
      const y=12.64+step*k
      const accent=front&&(end||j%4===2)
      const d=accent?.479:.192
      if(accent)box('stone',u,.197,y-.21,w-.084,.47,step,0xd5bf9e)
      pane('plain',u,d,y+.19,W+.26,step-.86,bronze)
      pane('hotelGlass',u,d+.053,y+.25,W+.063,step-.99,(j+k)%4?glass:0x99b4b7)
      for(const f of [-1,0,1])pane('metal',u+f*W*.266,d+.093,y+.26,.07,step-1.03,pale)
      pane('metal',u,d+.121,y+step-.17*step-.47,W+.04,.072,pale)
      box('stone',u,d+.05,y+step-.54,W+.53,.49,.151,pale)
      if(front&&(j%2===1||end||k===0))balcony(s,e,u,W+.279,y+.027,accent)
      else box('stone',u,d+.067,y-.01,W+.36,.49,.19,pale)
    }
    if(front){
      const x=w*j
      box('stone',x,.343,12.37,.47,.68,h-12.74,pale)
      for(const [y,H,D] of [[11.48,.42,.91],[12.27,.37,.88],[h-1.38,.46,.86],[h-1.03,.31,1.19]])
        box('stone',x,.412,y,D,.97,H,pale)
      for(const f of [-1,1])box('stone',x+f*.33,.427,h-1.76,.14,.79,.72,stone)
    }
  }
}

function cupola(s,x,z,h,r){
  const levels=[[0,1.05],[.23,1.11],[.41,1.04],[1.21,.96],[2.24,.75],[3.11,.36],[3.34,.14]]
  for(let k=0;k<levels.length-1;k++){
    const p=(j,k,b=0)=>{
      const [v,f]=levels[k],a=PI*j/12
      return [x+r*(f+b)*cos(a),z+r*(f+b)*sin(a),h+v]
    }
    for(let j=0;j<24;j++){
      s.face('metal',[p(j,k),p(j+1,k),p(j+1,k+1),p(j,k+1)],k<2?stone:0x52545b,roof)
      if(k>1&&j%2===0)
        s.face('metal',[p(j,k,.015),p(j+.17,k,.015),p(j+.17,k+1,.015),p(j,k+1,.015)],metal,roof)
    }
  }
  s.extrude('metal',circle(x,z,.24),h+3.23,.79,bronze,roof)
}

function legendale(s,text){
  for(const id of [216,478]){
    const footprint=sites[id],h=id===216?39.71:38.88
    const r=id===216?[...footprint.slice(0,8),...footprint.slice(10)]:footprint
    s.extrude('stone',r,.15,h-.19,0xd4c2a4)
    s.cap('metal',r,h,slate,roof)
    for(let i=0;i<r.length;i++){
      const front=id===216?[0,1,2,3].includes(i):i===0||i===1||i===5
      hotelWall(s,line(s,r[i],r[(i+1)%r.length],winding(r)),h,8,front)
    }
    // The southern return is six storeys against the lane, distinct
    // from the taller tower fronting the avenue.
    if(id===216){
      const south=footprint.slice(7,11)
      s.extrude('stone',south,.16,25.37,stone)
      s.cap('metal',south,25.56,slate,roof)
      for(let j=0;j<3;j++)hotelWall(s,edge(s,id,7+j),25.56,4,j<2)
      for(const x of [624.13,638.42])cupola(s,x,78.92,25.61,2.83)
    }
    for(const p of (id===216?[[651.65,-38.84],[678.3,-37.71],[609.51,2.41],
      [645.61,24.84],[668.3,5.2]]:[[693.95,-31.31],[761.46,-29.66],[760.76,6.28]]))cupola(s,...p,h+.047,3.28)
  }
  // The projecting corner piers terminate in dark, rounded caps.
  for(const [x,z,h] of [[650.43,-41.28,39.71],[607.82,.55,39.71],[691.94,-33.23,38.88],[764.11,-31.71,38.88]]){
    s.extrude('stone',circle(x,z,2.24),8.32,h-8.33,pale)
    for(let k=0;k<8;k++){
      const y=12.83+k*(h-12.77)/8
      s.extrude('hotelGlass',circle(x,z,2.33),y+.12,1.96,glass)
      s.extrude('stone',circle(x,z,2.51),y-.18,.24,pale)
      for(let j=0;j<10;j++){
        const a=2*PI*j/10
        s.block('metal',x+2.32*cos(a),z+2.32*sin(a),y+.14,.107,.129,1.94,stone,wall,a)
      }
    }
  }
  // Vaulted glazed porte-cochere on the diagonal front.
  const e=edge(s,216,2),{l,box,pane,p}=e,u=l*.5
  box('granite',u,6.11,.19,34.73,13.51,.31,ash,ground)
  for(const f of [-1,1]){
    box('stone',u+f*13.96,6.47,.49,1.26,12.89,4.75,stone)
    for(let k=0;k<6;k++){
      const x=u+f*(12.04-k*1.97)
      box('stone',x,12.26,.46,.22,.53,4.36,pale)
      box('metal',x,12.32,4.82,.25,.68,.45,iron)
    }
  }
  for(let k=0;k<28;k++){
    const v=(j,t,off=0)=>p(u+14.61*cos(j*PI/28),t,5.02+3.65*sin(j*PI/28)+off)
    s.face('hotelGlass',[v(k,0),v(k+1,0),v(k+1,12.72),v(k,12.72)],0xa6ada1,roof)
    for(const d of [1.69,4.37,7.05,9.73,12.41])
      s.face('metal',[v(k,d,.09),v(k+1,d,.09),v(k+1,d+.23,.09),v(k,d+.23,.09)],iron,roof)
    s.face('metal',[v(k,12.76),v(k+1,12.76),v(k+1,12.76,-.29),v(k,12.76,-.29)],bronze)
  }
  box('stone',u,12.72,4.79,16.62,.74,1.32,pale)
  pane('plain',u,13.126,4.871,16.17,1.138,0x5a4032)
  text(e,1,u,13.19,4.975,14.85,.94)
  text(e,0,u,13.17,6.24,6.21,1.34)
  for(const x of [697.26,712.85,728.47,744.17]){
    equipment(s,x,-24.28,38.94,4,.022)
    equipment(s,x,-18.68,38.94,4,.022)
  }
  s.block('metal',641.21,-6.57,39.81,26.31,15.92,1.92,ash,roof,-.763)
  s.block('glass',641.21,-6.57,41.75,25.16,14.81,.39,glass,roof,-.763)
  for(let i=0;i<=9;i++)s.block('metal',632.86+1.859*i,1.41-i*1.777,42.18,.13,15.01,.176,metal,roof,-.763)
}

// 2019-01-27 / 09002200121901271150232372Q. The hotel entrance has
// three bays with the central archway higher than its two side roofs.
function peninsula(s,text){
  const r=sites[151],h=43.27
  publicWing(s,r,h,13,0xe9ddcf,[0,12,13,14,15])
  for(const [x,z,w,d] of [[398.85,-35.19,27.38,22.83],[457.8,-34.15,25.61,23.97]]){
    s.block('plain',x,z,h-.32,w,d,1.93,red,roof,.026)
    gardenHip(s,x,z,w+2.16,d+2.52,h+1.59,1.71,0x424e48,.026)
  }
  for(const id of [0,12,13,14,15]){
    const {box,pane,l}=edge(s,151,id)
    const n=Math.max(1,Math.round(l/4.89)),w=l/n
    box('granite',l/2,.12,.26,l,.42,2.21,stone)
    const high=id===14
    if(high){
      box('stone',l/2,.24,8.23,l,.77,34.81,0xe7dfd5)
      box('plain',l*.5,.46,24.41,l,.55,19.18,0x89382f)
      gardenHip(s,429.23,-20.43,44.92,29.53,43.47,1.58,0x4c6453,.023)
      box('granite',l*.5,3.54,.21,l+1.86,8.52,.32,ash,ground)
      pane('hotelGlass',l*.5,.81,.53,l-1.1,7.74,glass)
      box('anodized',l*.5,5.62,5.81,24.12,11.37,1.19,bronze)
      for(const x of [-9,-3,3,9])box('stone',l*.5+x,9.56,.51,.47,.58,5.37,bronze)
    }
    for(let j=0;j<n;j++){
      const u=(j+.5)*w
      for(let k=0;k<11;k++){
        const y=8.96+3.07*k,d=high?.76:.39
        const W=w*(high?.81:.58)
        pane('hotelGlass',u,d,y,W,1.84,0xd3ecfd)
        for(const f of [-1,0,1])pane('metal',u+f*W*.23,d+.04,y,.064,1.85,stone)
        box('stone',u,d-.053,y-.214,W+.33,.36,.211,high&&k>=5?red:pale)
        if(high&&k>4)box('stone',u-w*.5,d-.06,y-.61,.41,.59,3.08,0x792e28)
      }
      if(!high){
        pane('hotelGlass',u,.41,2.71,w*.53,3.12,glass)
        box('stone',u,.37,40.68,w,.62,2.72,red)
      }
    }
  }
  const e=line(s,[442.68,-57.34],[417.32,-58.18],-1)
  const {p,box,l}=e,u=l*.5
  box('paver',u,-6.46,.148,28.77,22.11,.113,0x988e82,ground)
  for(const f of [-1,1]){
    box('granite',u+f*12.73,-6.24,.243,.223,20.17,.171,ash,ground)
    for(const z of [-12.21,-8.45,-4.69,-.93,2.83]){
      box('granite',u+f*11.04,z,.261,.397,.42,.66,slate,ground)
      box('metal',u+f*11.04,z,.919,.452,.47,.117,bronze,ground)
    }
  }
  for(const x of [1.09,7.77,l-7.77,l-1.09]){
    const [X,Z]=p(x,0,0)
    s.extrude('plain',circle(X,Z,.43),.34,7.75,0x952e26)
    box('granite',x,0,.19,1.78,1.93,1.52,pale)
    box('stone',x,0,1.71,1.52,1.78,.4,pale)
  }
  for(const f of [-1,0,1]){
    const w=f?7.58:11.74,x=u+f*8.54,y=f?6.13:8.07
    box('plain',x,0,y-1.26,w,.688,1.33,0x2c645c)
    for(const offset of [-.17,.29])box('plain',x,0,y+offset,w+.24,1.12,.248,0x1f3e50)
    for(let k=-4;k<=4;k++){
      box('stone',x+k*w*.103,.18,y-.27,.316,1.346,.34,0xa59e74)
      box('metal',x+k*w*.103,.13,y-.49,.27,.94,.23,0x416474)
    }
    const [X,Z]=p(x,0,0)
    hipped(s,X,Z,y+.93,w+.66,3.92,1.12,.032)
  }
  box('plain',u,.479,6.78,9.01,.41,1.52,0x952e25)
  text(e,5,u,.717,6.89,7.82,1.27)
  equipment(s,401.73,9.14,h+.04,4,.033)
}

function cornerOffices(s,text){
  const r=sites[388],h=32.61
  publicWing(s,r,h,10,0xb3b3b1,[0,5])
  for(const id of [0,5]){
    const e=edge(s,388,id),{box,pane,l}=e
    const n=Math.ceil(l/4.28),w=l/n
    box('stone',l*.5,.192,.27,l,.55,1.02,slate)
    for(let k=0;k<10;k++){
      const y=.64+k*3.17
      pane('hotelGlass',l*.5,.593,y,l,3.03,0xa9c3ce)
      box('anodized',l*.5,.697,y,l+.29,.52,.23,metal)
      box('anodized',l*.5,.62,y+2.37,l+.17,.31,.098,metal)
      for(let j=0;j<n;j++){
        pane('metal',j*w+w*.5,.794,y,.072,3.07,iron)
        box('metal',j*w,.76,y,.278,.701,3.19,metal)
      }
    }
    for(const y of [4.38,11.82,31.87])box('anodized',l*.5,.711,y,l,.79,.346,ash)
    if(id===0){
      box('plain',l*.5+.71,1.19,3.81,22.46,.79,1.62,0x413932)
      text(e,4,l*.5,1.661,4.04,19.71,1.08)
    }
  }
  // Glazed corner and recessed cylindrical display between floors 4–9.
  const x=515.71,z=-28.78
  s.extrude('hotelGlass',circle(x,z,7.02,40),.27,32.96,glass)
  for(let i=0;i<=10;i++)s.extrude('metal',circle(x,z,7.18,40),.66+3.15*i,.27,metal,wall)
  s.extrude('metal',circle(x,z,7.43,40),12.49,16.37,0xc2b9aa)
  s.extrude('stone',circle(x,z,7.77,40),32.54,1.12,pale,roof)
  for(let i=0;i<7;i++)equipment(s,494.06,-26.73+i*6.18,32.63,2,.026)
  s.block('glass',506.92,-5.69,32.72,12.99,33.76,.64,0xc9cac7,roof,.032)
  for(let i=0;i<21;i++)s.block('metal',506.92,-21.64+i*1.58,33.41,13.09,.126,.18,metal,roof,.032)
}

function bibleHall(s,text){
  const r=sites[134],h=8.95
  s.extrude('hutongBrick',r,.17,h-.21,0x807a70)
  s.cap('concrete',r,h,slate,roof)
  for(let i=0;i<4;i++){
    const e=edge(s,134,i),{l,box,pane}=e
    const n=i%2?3:5,w=l/n
    for(let j=0;j<n;j++){
      const u=w*(j+.5)
      for(let f=0;f<2;f++){
        const y=1.14+f*3.89
        const W=w*(i===2?.69:.53)
        pane('darkGlass',u,.106,y,W,2.36,glass)
        for(let k=-3;k<=3;k++)pane('metal',u+W*k/7,.197,y,.057,2.36,iron)
        for(let k=0;k<4;k++)pane('metal',u,.191,y+.29+k*.55,W,.055,iron)
        box('stone',u,.15,y-.148,W+.19,.42,.16,stone)
        if(i===1&&j===1)box('louver',u,.47,y-.71,1.12,.59,.557,metal)
      }
      box('granite',w*j,.216,.27,.38,.58,h-.61,ash)
    }
    box('stone',l*.5,.24,h-.34,l+.49,.63,.34,bronze)
    if(i===2){
      box('plain',l*.5,.22,.24,3.27,.45,4.42,iron)
      box('stone',l*.5,.49,4.71,4.81,1.33,.59,pale)
      text(e,3,l*.5,1.19,4.73,3.91,.52)
    }
  }
  hipped(s,522.67,58.83,h,25.12,15.93,3.67,PI/2+.027,[0x59584e,0x635f54,0x675f5b,0x655c57])
  const e=line(s,[531.14,75.22],[531.89,43.42],-1)
  for(let i=0;i<126;i++)e.box('metal',i*.25,0,.25,.049,.059,2.24,0x344d40,'wall')
  for(let i=0;i<10;i++)e.box('stone',i*3.46,0,.17,.29,.31,2.66,slate,'wall')
  for(const y of [.43,1.81,2.19])e.box('metal',15.88,0,y,31.76,.11,.085,0x344d40,'wall')
}

// Dongtangzi Hutong. The old residence is a low courtyard, not the
// 18.6 m prism in the source. Locate the street screen, side wings,
// tiled gate and two courts individually. 09002200121901271313509252Q.
function caiCourt(s,text){
  const a=.033
  const e=line(s,[567.32,79.02],[613.13,80.53],-1)
  const {p,box,pane}=e
  const colors=[0x66625b,0x757069,0x72716b]
  box('paver',22.51,-15.76,.14,45.44,31.51,.091,slate,ground)
  for(const [u,v,w,d,h] of [[35.3,-28.16,14.71,5.17,3.93],[35.7,-15.86,13.97,4.87,3.69],
    [34.96,-2.69,17.02,4.79,3.01],[11.39,-27.91,20.18,5.7,3.29],
    [12.61,-5.42,19.88,6.49,3.14],[3.34,-16.32,5.21,13.11,3.21],
    [21.68,-16.48,3.78,11.76,3.61],[28.32,-21.06,3.67,9.11,3.14],
    [41.79,-21.06,3.87,9.26,3.14],[41.49,-9.83,4.36,10.17,3.02]]){
    const [x,z]=p(u,v,0)
    box('hutongBrick',u,v,.18,w,d,h-.19,0x9c958a)
    const rot=w>d?a:PI/2+a
    const W=Math.max(w,d),D=Math.min(w,d)
    gardenHip(s,x,z,W+.51,D+.78,h,1.47,colors[0],rot)
    for(let j=0;j<Math.round(w/2.23);j++){
      const U=u-w/2+1.2+2.23*j
      if(U>u+w/2-.51)continue
      pane('darkGlass',U,v+d/2+.09,1.18,1.231,1.22,0x8b9794)
      for(let k=-2;k<=2;k++)pane('plain',U+k*.224,v+d/2+.144,1.18,.054,1.24,0x63443a)
      for(const y of [1.16,1.47,2.09,2.39])pane('plain',U,v+d/2+.146,y,1.26,.056,0x633d2d)
    }
  }
  for(const [u,w] of [[14.64,29.01],[40.56,10.31]]){
    box('hutongBrick',u,.39,.19,w,.61,2.39,grey,'wall')
    box('granite',u,.47,.21,w,.74,.638,slate,'wall')
    box('plain',u,.479,2.53,w,.86,.248,red,'wall')
    box('ceramic',u,.43,2.78,w,1.26,.144,slate,roof)
  }
  const u=32.33
  box('plain',u,.52,.391,5.98,.418,2.94,0x341c13)
  for(const f of [-1,1]){
    box('plain',u+f*1.07,.83,.44,2.06,.22,2.82,red)
    box('metal',u+f*.287,.99,1.69,.148,.17,.237,bronze)
    const [x,z]=p(u+f*2.71,1.33,0)
    s.extrude('plain',circle(x,z,.164,12),.59,2.98,red)
    box('granite',u+f*2.71,1.33,.18,.56,.59,.44,slate)
  }
  for(let k=0;k<3;k++)box('granite',u,1.99-.37*k,.19+k*.124,5.37,.46,.124,ash,ground)
  box('plain',u,1.31,3.31,6.64,.41,.51,0x234f45)
  box('plain',u,1.42,3.71,6.96,.51,.22,red)
  box('stone',u,1.64,3.23,2.48,.19,.593,0xb0a173)
  text(e,2,u,1.751,3.31,2.28,.46)
  function tileStrip(mid,w,v,h,D,H,n){
    const point=(k,t,b=0)=>p(mid+w*(k/n-.5),v-D*t,h+H*(.48*t+.52*t*t)+b)
    for(let k=0;k<n;k++){
      const ends=(t,r,q=0,b=0)=>[point(k,t,b),point(k+q,t,b),point(k+q,r,b),point(k,r,b)]
      for(let j=0;j<4;j++){
        const t=j*.25,r=t+.25
        s.face('ceramic',ends(t,r,1),colors[k%3],roof)
        s.face('ceramic',ends(t,r,.33,.059),0x8b8880,roof)
      }
      const lip=point(k,0)
      s.block('ceramic',...lip,w/n*.65,.194,.117,colors[(k+1)%3],roof,a)
    }
  }
  tileStrip(u,7.13,2.13,3.93,3.56,1.29,42)
  tileStrip(u,7.13,-4.99,3.93,-3.56,1.29,42)
  box('ceramic',u,-1.43,5.21,7.28,.24,.28,slate,roof)
  for(const [mid,w] of [[14.63,29.19],[40.54,10.53]])
    tileStrip(mid,w,1.24,2.83,3.36,.82,Math.round(w/.216))
}

function grounds(s){
  // Service yards and the reflecting pool on the garden side.
  for(const id of [128,131,136,170,171,203,204,212,213,389,390,441,464,465,474,476,477]){
    const lawn=[204,212,213,441,476,477].includes(id)
    s.cap('plain',sites[id],.187,lawn?green:ash,lawn?'green':ground)
  }
  s.block('plain',669.03,55.04,.141,48.97,46.31,.073,green,'green',.028)
  s.extrude('stone',circle(665.96,37.96,6.96,32),.22,.41,pale,ground)
  s.extrude('glass',circle(665.96,37.96,6.36,32),.63,.079,0x6e9c97,ground)
  s.extrude('stone',circle(665.96,37.96,1.06,16),.71,.91,pale)
  for(let k=0;k<9;k++)s.block('paver',652.11+k*3.02,47.66-k*2.59,.263,3.99,2.31,.081,ash,ground,-.71)
  const e=line(s,[644.12,81.12],[675.18,82.12],-1)
  for(let j=0;j<127;j++)e.box('metal',j*.244,0,.241,.041,.087,2.44,iron,'wall')
  for(const y of [.479,2.13,2.41])e.box('metal',15.44,0,y,31.17,.133,.061,bronze,'wall')
  for(let i=0;i<5;i++){
    e.box('stone',i*7.77,0,.19,.59,.57,2.83,stone,'wall')
    e.box('stone',i*7.77,0,3.02,.88,.86,.24,pale,'wall')
    e.box('stone',i*7.77,0,3.26,.43,.42,.38,pale,'wall')
  }
}

export function buildWfJinbao(ctx){
  const s=apmShop(ctx),text=letters(s)
  legendale(s,text)
  peninsula(s,text)
  cornerOffices(s,text)
  bibleHall(s,text)
  caiCourt(s,text)
  grounds(s)
  // Number 114 surrounds an open court. Its eastern return meets
  // the enclosed link at the west side of the main hotel.
  s.extrude('hutongBrick',sites[114],.18,8.34,grey,wall,[jinbaoCourtyard])
  s.cap('concrete',sites[114],8.54,slate,roof,[jinbaoCourtyard])
  for(const [x,z,w,d,a] of [[350.69,-51.31,30.99,8.61,.018],[350.62,-30.87,29.68,8.26,-.041],
    [340.66,-41.12,12.93,9.49,PI/2-.028],[360.92,-41.2,13.21,10.98,PI/2-.01]])
    gardenHip(s,x,z,w,d,8.57,1.759,slate,a)
  for(let k=0;k<4;k++){
    const {l,pane,box}=edge(s,114,k)
    const n=Math.round(l/3.32)
    for(let j=0;j<n;j++){
      const u=(j+.5)*l/n
      for(const y of [1.37,5.45]){
        pane('darkGlass',u,.09,y,1.73,1.93,glass)
        pane('metal',u,.17,y,.079,1.95,iron)
        box('stone',u,.19,y-.18,1.94,.47,.21,ash)
      }
    }
  }
  for(const [id,h,n,c] of [[115,4.53,1,ash],[118,4.58,1,grey],[123,13.43,3,0xb98467],
      [130,7.87,2,ash],[132,17.76,5,grey],[133,12.26,3,0xb38677],[135,7.07,2,ash],
      [139,17.46,5,0xbe9877],[141,5.14,1,stone],[145,9.46,2,ash],[146,10.81,3,slate],
      [147,4.53,1,grey],[148,7.64,2,slate],[149,9.47,2,ash],[150,4.31,1,grey],
      [168,16.72,5,0xc3afa1],[169,5.42,1,grey],[205,9.47,2,slate],[211,8.11,2,ash],
      [442,4.46,1,grey],[475,16.14,5,0xb67962],[481,8.46,2,ash]])
    publicWing(s,sites[id],h,n,c,[],1)
  for(const [x,z,h,w,d,a,col] of [[314.57,56.1,13.45,53.67,11.41,.022,0xa56243],
    [293.94,64.91,13.46,13.9,11.24,PI/2,0xa0644c],[331.67,65.22,13.46,13.4,9.54,PI/2,0xa0644c],
    [364.56,66.26,7.89,33.93,9.14,.012,slate],[460.57,67.27,12.29,41.37,9.47,.018,0x964134],
    [445.48,58.51,12.28,15.65,11.61,PI/2-.023,0xa25344],[476.06,59.47,12.28,16.39,11.34,PI/2+.013,0xa25344],
    [346.09,13.41,10.83,46.74,18.27,.027,slate],[315.83,-44.64,9.49,21.24,20.11,.012,slate]])
    gardenHip(s,x,z,w,d,h,1.91,col,a)
  for(const x of [570.14,585.19,600.17,615.21,630.26,645.31])equipment(s,x,116.23+.044*(x-570),16.78,2,.045)
  s.finish()
}
