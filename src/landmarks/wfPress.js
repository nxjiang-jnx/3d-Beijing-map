import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {pressPlans as sites} from './wfPressBounds.js'
import {line,winding,equipment,hipped} from './wfUnion.js'

// Commercial Press, Beijing. The most recent dated street image has
// a vertical green name, without the rooftop lettering seen in 2016.
// https://commons.wikimedia.org/wiki/File:The_Commercial_Press_headquarters_(20240417153837).jpg
// https://commons.wikimedia.org/wiki/File:Commercial_Press_in_Beijing_20160827.jpg
// https://commons.wikimedia.org/wiki/File:涵芬楼书店.JPG
// https://commons.wikimedia.org/wiki/File:涵芬楼书店及灿然书屋.JPG
// https://www.openstreetmap.org/way/793512962
// 2025 summer and winter, Beijing-3 1_1_-1 and 1_0_-1. Individual
// opening sizes and sections obscured by tree crowns are estimates.
const {PI,sin,cos}=Math
const roof='roof',ground='ground',stone=0xb1a293,pale=0xe2d8c3,cream=0xd8c9ae
const brick=0x958779,grey=0x85827c,slate=0x68655f,steel=0x8e9697,iron=0x414b47
const bronze=0xb29456,moss=0x637c49,glass=0xbfcaca,red=0x8b4539
const tiles=[0x686863,0x6b6864,0x666663,0x6d6966]
function pressSigns(s){
  const c=document.createElement('canvas')
  c.width=1024;c.height=1024
  const p=c.getContext('2d')
  p.textAlign='center'
  p.textBaseline='middle'
  p.fillStyle='#145842'
  p.font='bold 46px "Noto Serif CJK SC",serif'
  Array.from('商务印书馆').forEach((ch,j)=>p.fillText(ch,256,25+j*51,438))
  for(const [i,label,color] of [[1,'涵 芬 楼 书 店','#83622b'],[2,'商 务 印 书 馆','#165348'],
      [3,'灿 然 书 屋','#f0ddaf']]){
    p.font='bold 173px "Noto Serif CJK SC",serif'
    p.fillStyle=color
    p.fillText(label,i%2?768:256,128+256*Math.floor(i/2),498)
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  s.material('unionText',new T.MeshBasicMaterial({map,transparent:true,side:T.DoubleSide,alphaTest:.23,depthWrite:false}))
}

function bookshops(s,{box,pane,signboard}){
  // From the pavement the architrave rises slightly over the first
  // entrance. There is a separate, darker sign on the south range.
  const navy=0x253b59,oak=0x82543c
  const covers=[0xab5643,0x809892,0xd4b175,0xa48574,0xf1dcc2,0x7794ac,0x497163]
  for(let j=0;j<9;j++){
    const u=23.81+j*3.79,entry=j===2||j===3||j===6
    box('stone',u,1.41,.21,3.74,3.11,4.35,cream)
    box('granite',u-1.81,3.06,.19,.33,.46,4.02,pale)
    box('granite',u,3.05,.19,3.49,.39,.52,stone)
    pane('darkGlass',u,3.05,.71,3.41,3.04,0xc8cfbc)
    if(entry){
      for(const f of [-1,1]){
        const a=u+f*.782
        box('metal',a,3.073,.83,1.51,.13,2.67,iron)
        pane('glass',a,3.16,.97,1.36,2.42,0xd3cbb5)
        pane('metal',a,3.19,1.92,1.39,.081,bronze)
        box('metal',u+f*.147,3.24,1.44,.058,.082,.68,bronze)
        for(const x of [u+f*.031,u+f*1.55])box('metal',x,3.17,.82,.063,.093,2.78,steel)
      }
      for(let k=0;k<5;k++)box('granite',u,4.09-k*.174,.227+k*.122,3.79,2.39-k*.35,.122,0xc0b4a3,ground)
    }else{
      for(let k=0;k<3;k++){
        const h=.87+k*.51
        box('stone',u,3.19,h,3.14,.37,.068,oak)
        for(let i=0;i<10;i++){
          const x=u+(i-4.5)*.298,c=covers[(17*j+4*k+3*i)%covers.length]
          const H=.286+.021*((i+2*k+j)%5)
          box('plain',x,3.21,h+.068,.254,.086,H,c)
          pane('plain',x,3.259,h+H*.92,.163,.036,0xf3e9cd)
        }
      }
      for(const d of [-1,0,1])box('metal',u+d*.816,3.388,.7,.067,.081,2.97,iron)
    }
    box('metal',u,3.272,3.48,3.51,.2,.14,iron)
    box('anodized',u,3.46,3.77,3.79,1.13,.19,iron)
    for(let i=-1;i<=1;i++)box('lit',u+i*1.22,3.92,3.698,.18,.21,.08,0xf8d9ae)
  }
  const c=33.12
  box('stone',c,3.08,4.02,10.87,.73,1.83,pale)
  box('granite',c,3.23,5.85,11.39,.91,.25,cream)
  for(const f of [-1,1]){
    box('stone',c+f*4.98,3.28,.26,.86,.92,5.39,pale)
    for(let k=0;k<8;k++){
      const t=k/8,u=4.48*t
      box('stone',c+f*(u+.281),3.33,3.97-.4*t*t,.57,.62,.49,cream)
    }
    box('metal',c+f*4.27,4.71,.23,.074,.074,1.13,iron)
    box('metal',c+f*4.27,3.81,.57,.074,.074,.79,iron)
    box('metal',c+f*4.27,4.18,1.36,.086,1.17,.077,iron)
  }
  signboard(1,c,3.72,4.34,8.72,1.29)
  box('stone',47.46,3.19,4.02,16.14,.64,1.33,navy)
  signboard(3,47.46,3.58,4.11,8.04,1.13)
}

function busShelter(s){
  // Three separate display cabinets in the 2016 street view. The
  // centre window is a diagram, not an assertion of current bus routes.
  const e=line(s,[-6.72,-553.94],[-6.72,-535.17],-1)
  const {box,pane}=e,navyBlue=0x3b5273
  const covers=[0xc18b69,0xb6ae92,0x396078,0x8c453e,0xa06a69]
  box('anodized',e.l/2,.02,3.03,e.l,3.31,.16,steel)
  box('metal',e.l/2,1.65,2.99,e.l,.086,.19,iron)
  for(const u of [.45,4.98,7.82,12.39,14.01,18.36]){
    box('metal',u,-1.03,.22,.15,.19,2.81,iron)
    box('metal',u,-.14,2.91,.123,2.74,.16,steel)
    box('granite',u,-1.02,.21,.32,.38,.21,grey,ground)
  }
  for(const [i,u,w,tint] of [[0,2.7,4.22,0x869da1],[1,6.38,1.61,0xe0d7c3],
    [2,10.1,4.24,0x953c49],[3,16.17,4.06,0x758f89]]){
    box('metal',u,-1,.61,w,.21,2.07,iron)
    for(const f of [-1,1]){
      const t=-1+f*.137
      pane('plain',u,t,.83,w-.24,1.68,tint)
      if(i===1){
        pane('plain',u,t+f*.021,2.19,w-.29,.31,red)
        for(let j=0;j<5;j++){
          const x=u+(j-2)*.219
          pane('plain',x,t+f*.036,.94,.026,1.13,j%2?navyBlue:iron)
          for(let k=0;k<7;k++)pane('plain',x,t+f*.048,1.01+k*.159,.109,.037,red)
        }
      }else{
        for(let j=0;j<5;j++){
          const x=u+(j-2)*w*.148,y=1.04+Math.abs(2-j)*.108
          pane('plain',x,t+f*.028,y,.493,.85,covers[(i+j*5)%covers.length])
          pane('plain',x,t+f*.049,y+.58,.367,.084,pale)
        }
        pane('plain',u,t+f*.063,2.28,w-.54,.061,pale)
      }
    }
    for(const h of [.71,2.56])box('metal',u,-1,h,w+.064,.327,.074,steel)
  }
}

function printHouse(s){
  const front=line(s,[4.2,-590.4],[4.2,-533.8],-1)
  const {box,pane,signboard}=front
  const wing=21.75
  const h=20.47
  // #751 is the low shop at the western edge of #732. The archive
  // rises behind it to a six-storey northern bay and a five-storey wing.
  s.extrude('stone',sites[732],.1,h-.14,brick)
  s.cap('concrete',sites[732],h,0x938c7d)
  s.extrude('stone',sites[751],.1,h-.11,brick)
  s.cap('concrete',sites[751],h,0x938c7d)
  box('stone',wing/2,-9.43,h,wing,19.06,3.08,brick)
  box('granite',wing/2,-9.43,h+3.08,wing+.62,19.61,.52,cream,roof)
  for(const [u,w,H] of [[wing/2,wing,23.55],[(wing+front.l)/2,front.l-wing,h]]){
    box('stone',u,.23,.17,w,.61,4.42,cream)
    for(const y of [4.54,H-1.19,H-.48]){
      box('granite',u,.36,y,w+.37,.94,.29,cream)
      box('granite',u,.25,y-.27,w+.23,.69,.23,stone)
    }
    for(let j=0;j<Math.floor(w/.94);j++)
      box('granite',u-w*.5+j*.94+.51,.51,H-.89,.33,.56,.46,pale)
  }
  box('stone',10.85,.27,4.52,7.85,.91,17.41,stone)
  function window(u,y,w,H,parts){
    box('granite',u,.34,y-.18,w+.49,.96,H+.41,0x7f7265)
    pane('darkGlass',u,.86,y,w,H,0xdecfba)
    for(let j=0;j<=parts;j++)pane('metal',u+w*(j/parts-.5),.9,y,.079,H,iron)
    pane('metal',u,.91,y+H*.71,w,.093,iron)
    box('granite',u,.59,y-.23,w+.48,1.09,.18,cream)
    box('stone',u,.54,y+H,w+.41,.83,.21,stone)
  }
  for(const u of [3.77,9.06,12.61,17.94]){
    const central=u>5&&u<16
    for(let i=0;i<4;i++)window(u,5.73+i*3.54,central?2.27:2.92,2.27,central?2:3)
    if(!central)window(u,19.74,2.83,1.72,3)
  }
  window(10.85,19.44,7.34,2.32,8)
  box('stone',10.84,.84,18.83,8.15,1.14,.57,cream)
  for(let j=0;j<9;j++){
    const u=23.81+j*3.79
    for(let i=0;i<4;i++){
      window(u,5.41+i*3.47,2.14,2.13,2)
      if((j+3*i)%5===2){
        box('louver',u+.47,1.01,4.83+i*3.47,.94,.61,.61,steel)
        pane('metal',u+.47,1.34,4.92+i*3.47,.62,.39,grey)
      }
    }
  }
  bookshops(s,front)
  for(let j=0;j<5;j++)
    box('granite',10.83,3.31+j*.29,.18+j*.094,7.14-j*.25,5.88-j*.68,.094,pale,ground)
  for(const u of [3.82,17.98])window(u,1.57,3.1,1.54,3)
  for(let j=-2;j<=2;j++){
    pane('darkGlass',10.84+j*1.09,.58,.55,1.03,3.01,glass)
    box('anodized',10.84+j*1.09-.52,.63,.57,.073,.15,3.22,iron)
  }
  box('stone',10.83,.36,3.62,6.17,1.11,.67,pale)
  signboard(2,10.83,.96,3.63,5.45,.69)
  box('stone',1.09,.72,13.43,1.16,.96,6.02,cream)
  signboard(0,1.09,1.23,13.64,8.88,5.48)
  // North and rear returns wrap the service court with fewer openings.
  const r=sites[732],dir=winding(r)
  for(let i=0;i<r.length;i++){
    const e=line(s,r[i],r[(i+1)%r.length],dir)
    if(i===3||e.l<3.4)continue
    const n=Math.max(1,Math.floor(e.l/3.63))
    for(let j=0;j<n;j++)for(let k=0;k<5;k++){
      const u=e.l*(j+.5)/n,y=1.22+3.87*k
      e.pane('glass',u,.08,y,2.26,2.12,glass)
      e.pane('metal',u,.12,y,.09,2.17,iron)
      e.box('granite',u,.14,y-.21,2.53,.53,.18,cream)
    }
  }
  for(const [x,z,h] of [[15.12,-582.44,24.12],[12.35,-549.56,20.51],[42.34,-540.68,20.51]])
    equipment(s,x,z,h,2)
  // Return the narrow stone wall along the northern garden.
  s.block('stone',3.86,-600.27,.22,.44,19.66,2.61,stone,'wall')
  s.block('ceramic',3.86,-600.27,2.83,.64,19.88,.19,slate,roof)
  for(const z of [-590.64,-597.06,-603.55,-609.86])
    s.block('stone',3.86,z,.18,.83,.84,3.17,cream,'wall')
  s.block('paver',-2.61,-549.74,.16,12.27,39.13,.067,0xb7b09f,ground)
  busShelter(s)
}

export function courtyardHouse(s,x,z,w,d,h,a=0,c=slate,wall=0xa49689){
  const C=cos(a),S=sin(a)
  const p=(u,t,y)=>[x+u*C-t*S,z+t*C+u*S,y]
  s.block('stone',x,z,.17,w,d,h-.17,wall,'building',a)
  const H=Math.min(d*.24,2.36)
  for(const side of [-1,1]){
    const v=(u,t,lift=0)=>p(u,side*t*(d/2+.51),h+H*(1-t)*(.97-.27*t)+lift)
    const m=w/2+.38,N=Math.ceil(w/.44)
    for(let j=0;j<N;j++){
      const x=j*2*m/N-m,X=(j+1)*2*m/N-m
      for(let k=0;k<2;k++){
        const b=k*.5,t=b+.5
        s.face('ceramic',[v(x,b),v(x,t),v(X,t),v(X,b)],c,roof)
        s.face('ceramic',[v(x,b,.05),v(x,t,.05),v(x+.071,t,.05),v(x+.071,b,.05)],tiles[j%4],roof)
      }
      s.face('plain',[v(x,1),v(X,1),v(X,1,-.19),v(x,1,-.19)],iron,roof)
    }
    s.face('stone',[v(m*side,0),v(m*side,1),p(m*side,0,h)],wall)
    const e=line(s,p(-w/2,side*d*.5,0),p(w/2,side*d*.5,0),-side)
    const n=Math.max(1,Math.round(w/3.81)),bay=w/n
    for(let j=0;j<n;j++){
      const u=bay*(j+.5),door=side>0&&j===Math.floor(n/2)
      if(door){
        for(const d of [-1,1]){
          e.box('ceramic',u+d*.46,.18,.34,.87,.29,2.66,red)
          e.box('metal',u+d*.14,.36,1.38,.072,.084,.19,bronze)
        }
        e.box('stone',u,.33,.19,2.16,.92,.17,cream,ground)
      }else{
        e.pane('darkGlass',u,.092,1.02,bay*.68,1.76,0xe6cfbf)
        for(const j of [-1,0,1])e.pane('plain',u+j*bay*.17,.14,1.03,.067,1.73,stone)
        e.box('granite',u,.13,.81,bay*.77,.44,.18,grey)
      }
      if(side>0)e.box('ceramic',u-bay*.48,.22,.23,.17,.38,h-.29,0x774639)
    }
  }
  s.block('ceramic',x,z,h+.96*H,w+.98,.39,.29,grey,roof,a)
}

export function streetRange(s,r,h,floors,c,style=0,customSide=-1){
  const dir=winding(r)
  s.extrude('stone',r,.11,h-.13,c)
  s.cap('concrete',r,h,style===1?0x817a71:0xa39d92)
  for(let i=0;i<r.length;i++){
    const e=line(s,r[i],r[(i+1)%r.length],dir),{l,pane,box}=e
    box('stone',l/2,.04,h-.37,l,.37,.68,c,roof)
    if(l<3.18||i===customSide)continue
    const count=Math.max(1,Math.round(l/[3.54,2.98,4.14,4.38][style])),w=l/count
    const horizontal=Math.abs(r[i][0]-r[(i+1)%r.length][0])>l*.7
    const wide=horizontal&&l>16,W=w*[.63,.54,.74,.79][style]
    box('granite',l/2,.11,.18,l,.34,.74,grey)
    if(wide)box('stone',l/2,.28,h-1,l,.81,.27,cream)
    for(let j=0;j<count;j++){
      const u=w*(j+.5)
      if(wide&&style===2&&j%3===0)box('granite',w*j,.24,.17,.43,.69,h-.83,pale)
      for(let k=0;k<floors;k++){
        if(!k&&wide&&style===3){
          box('stone',u,.33,.18,w-.22,.76,3.35,slate)
          pane('glass',u,.78,.41,w-.53,2.63,glass)
          box('metal',u,.94,.46,.066,.18,2.55,steel)
          box('anodized',u,1.09,3.03,w-.2,1.31,.58,[iron,red,0x866846][j%3])
          pane('lit',u,1.78,3.37,w-.62,.062,0xf6d7a0)
          continue
        }
        if(!k&&wide&&j===Math.floor(count*.48)){
          box('granite',u,.22,.18,W+.49,.68,2.98,iron)
          pane('darkGlass',u,.62,.41,W,2.44,glass)
          box('stone',u,.86,2.93,W+1.51,1.95,.27,cream)
          continue
        }
        const pitch=(h-.84)/floors,y=1.13+k*pitch,H=Math.min(2.41,pitch-1.16)
        if(style===1&&!wide&&j%3!==1)continue
        pane('plain',u,.056,y-.09,W+.16,H+.19,slate)
        pane('glass',u,.09,y,W,H,glass)
        pane('metal',u,.118,y,.073,H,pale)
        pane('metal',u,.123,y+H*.72,W,.066,pale)
        if(style===1||style===2)box('granite',u,.15,y-.18,W+.26,.54,.15,stone)
        if(style===1&&k>0&&(j+k)%4===1)box('louver',u+.61,.38,y-.67,.87,.64,.53,steel)
      }
    }
    if(style!==1)for(let k=1;k<floors;k++)box('stone',l/2,.13,.19+k*(h-.84)/floors,l,.47,.23,cream)
  }
}

function west(s){
  streetRange(s,sites[742],10.36,3,stone)
  streetRange(s,sites[864],15.41,4,0xb6a18b,1)
  streetRange(s,sites[865],15.83,4,0xb7a189,2)
  streetRange(s,sites[866],14.94,4,0xaa9687,3)
  hipped(s,-157.83,-444.68,16.17,64.48,14.15,2.03,.004,tiles)
  hipped(s,-151.88,-431.75,15.31,51.07,9.32,1.62,.009,tiles)
  s.block('plain',-140.73,-465.26,15.77,28.41,8.19,.42,0x78867c,roof,.021)
  s.block('metal',-141.17,-465.28,16.19,24.29,5.36,.25,steel,roof,.021)
  for(const [x,z,w,d,h,a,c] of [
      [-193.93,-439.8,5.01,3.56,3.25,0,grey],[-192.47,-478.46,23.87,5.44,3.34,PI/2,slate],
      [-187.49,-497.22,23.74,4.82,3.32,-.08,0x807469],[-178.71,-489.24,10.52,6.97,3.63,PI/2-.08,grey],
      [-189.31,-513.19,23.79,4.06,3.43,-.021,slate],[-189.13,-521.7,23.92,4.14,3.06,.017,slate],
      [-165.86,-530.92,12.49,8.47,3.37,.025,grey],[-148.78,-529.26,20.16,11.91,3.91,-.045,slate],
      [-132.47,-531.76,11.19,9.55,3.17,-.046,0x73746c],[-128.94,-505.84,21.41,6.89,3.76,PI/2+.053,slate],
      [-128.54,-563.89,10.17,7.31,3.74,PI/2,0x776e68],[-146.39,-479.74,19.14,3.98,3.14,0,0x788079],
      [-185.13,-553.62,33.41,11.81,3.82,-.042,slate],[-151.34,-554.96,33.65,11.86,3.81,-.044,grey]])
    courtyardHouse(s,x,z,w,d,h,a,c)
  for(const [x,z,w,d] of [[-151.31,-484.91,45.4,12.46],[-147.42,-516.89,37.41,9.71],
      [-175.04,-537.74,47.38,8.56],[-170.92,-469.38,23.65,23.46]])
    s.block('paver',x,z,.09,w,d,.12,0xafa495,ground)
  s.extrude('stone',sites[744],.16,2.57,grey,'wall')
  s.cap('granite',sites[744],2.76,stone)
}

function playground(s,x,z,w,d,a=0){
  const C=cos(a),S=sin(a)
  const q=(u,v,h)=>[x+u*C-v*S,z+u*S+v*C,h]
  const box=(u,v,h,W,D,H,c,k=ground)=>s.block('plain',...q(u,v,h),W,D,H,c,k,a)
  box(0,0,.175,w,d,.056,0xaa6451)
  const A=w*.76,B=d*.79
  box(0,0,.236,A,B,.027,0x698983)
  for(const f of [-1,1]){
    box(f*A/2,0,.27,.12,B,.016,pale)
    box(0,f*B/2,.27,A,.12,.016,pale)
    box(0,f*(B/2-2.78),.269,A*.28,5.48,.014,0xb46752)
    box(0,f*(B/2+.77),.28,.14,.14,3.46,iron,'wall')
    box(0,f*(B/2+.15),3.21,1.83,.087,1.09,pale,'wall')
    for(let j=0;j<=5;j++)box(f*w*.49,(j/5-.5)*d,.29,.072,.072,3.16,0x536c60,'wall')
  }
  for(let j=0;j<24;j++){
    const p=(n,r)=>q(r*cos(n*PI/12),r*sin(n*PI/12),.294)
    s.face('plain',[p(j,1.66),p(j,1.79),p(j+1,1.79),p(j+1,1.66)],pale,ground)
  }
  box(0,0,.286,A,.12,.014,pale)
}
function easternCourt(s){
  // The enlarged winter image distinguishes the three one-storey
  // annexes east of the long playing field from the playing surface.
  streetRange(s,sites[343],4.46,1,0xa29a87,1)
  s.block('concrete',281.64,-550.42,4.83,14.61,31.31,.19,0x66716d,roof,.041)
  for(let j=0;j<4;j++)s.block('metal',281.66,-562.41+j*7.97,5.04,14.38,.14,.068,grey,roof,.041)
  streetRange(s,sites[344],3.78,1,cream)
  for(const x of [303.6,312.87])hipped(s,x,-553.95,4.16,26.71,9.73,1.56,PI/2,[0xbac3b3,0xbfc6ae])
  streetRange(s,sites[346],4.21,1,stone)
  hipped(s,293.47,-509.92,4.58,23.68,15.42,2.07,PI/2-.03)
  courtyardHouse(s,275.64,-504.39,20.23,10.91,3.96,.017,0x778d71)
  playground(s,105.17,-552.82,31.87,54.18)
  playground(s,188.96,-541.73,28.83,53.42)
  s.block('plain',245.24,-530.41,.13,39.15,88.83,.069,0xb26e5b,ground,.007)
  for(const z of [-552.33,-530.12,-507.91])playground(s,245.24,z,21.78,36.74,PI/2)
  streetRange(s,sites[757],14.47,4,0xb78971,1)
  hipped(s,147.62,-554.36,14.84,40.66,16.81,2.13,-.039,
    [0x9c5b45,0xac6849,0x9b553d,0xb4765b])
  streetRange(s,sites[1016],23.81,6,0xb29b81,3)
  s.block('louver',273.3,-457.46,23.88,47.59,18.56,1.68,grey,roof,-.014)
  s.block('metal',273.3,-457.46,25.56,47.93,18.92,.23,steel,roof,-.014)
  for(const x of [260.74,284.76])for(let j=-1;j<=1;j++)equipment(s,x,-457.48+j*4.36,25.82,5,-.014)
  for(const x of [242.43,307.44]){
    s.block('concrete',x,-457.36,23.91,13.61,16.92,2.16,grey,roof,-.013)
    s.block('metal',x,-457.36,26.07,13.98,17.28,.21,steel,roof,-.013)
  }
  // Single-storey sheds along the edge of the school. Keep the narrow
  // lanes between them, including the change in alignment at the north.
  for(const [x,z,w,d,h,a,c] of [
      [71.55,-546.57,39.41,16.38,3.88,PI/2+.037,0x817268],
      [74.91,-478.72,55.33,13.63,3.51,PI/2+.014,grey],
      [154.27,-480.65,19.54,7.42,3.61,.031,slate],
      [151.63,-496.51,11.27,9.13,3.79,.013,0x767c72],
      [117.98,-503.65,43.66,15.21,3.33,-.012,0xa86b56],
      [148.16,-524.93,18.71,8.13,3.58,-.028,0x9e5d45],
      [184.41,-488.38,34.42,15.74,3.85,-.007,slate],
      [205.6,-456.08,21.99,5.81,3.41,PI/2-.014,grey],
      [193.26,-448.93,8.19,5.81,3.19,.041,grey],
      [125.67,-475.01,14.63,12.79,3.67,0,0x86837f],
      [98.32,-457.68,30.08,15.34,3.63,.011,0x897b6f],
      [146.45,-451.7,61.51,17.26,3.81,-.017,slate]])
    courtyardHouse(s,x,z,w,d,h,a,c)
  for(const id of [731,761,762]){
    s.extrude('stone',sites[id],.13,3.3,stone)
    s.cap('metal',sites[id],3.48,grey)
  }
  s.block('paver',95.17,-438.52,.16,39.52,17.33,.087,0xbdb4a1,ground)
  for(let j=0;j<12;j++)s.block('plain',78.81+2.98*j,-438.51,.25,.089,13.44,.023,pale,ground)
}

export function buildWfPress(ctx){
  const s=apmShop(ctx)
  pressSigns(s)
  printHouse(s)
  west(s)
  easternCourt(s)
  const trees=[]
  for(const [x,z] of [[-4.2,-582.42],[-4.41,-570.41],[-4.63,-556.87],[-4.18,-531.28],
      [-120.41,-552.74],[-119.52,-539.23],[-121.18,-517.03],[-119.55,-493.84],
      [-181.28,-475.21],[-165.71,-488.24],[-176.37,-525.48],[86.32,-525.71],
      [125.98,-535.48],[168.85,-528.74],[200.61,-469.09],[211.18,-472.97],
      [139.66,-513.19],[162.31,-512.64],[221.37,-490.57],[213.14,-535.21],
      [224.76,-544.62],[223.47,-513.93],[271.83,-482.48],[291.68,-482.85]]){
    const r=3.54+.62*sin(x+z)
    s.block('plain',x,z,.13,r*1.08,r*1.08,.12,moss,'green')
    trees.push([...s.world(x,z,.25),5.52+r*1.23,r,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
