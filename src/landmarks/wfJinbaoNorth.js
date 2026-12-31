import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {northJinbao as sites,northJinbaoGround} from './wfJinbaoNorthBounds.js'
import {line,winding,equipment} from './wfUnion.js'
import {publicWing,gardenHip} from './wfChangAn.js'
import {tiled,cottage} from './wfDongdanEast.js'

// Jinbao / Dongsi South. The long diagonal facade, glass connector,
// hotel podium, office and courtyard ranges are independent components.
// https://www.openstreetmap.org/way/263039509
// https://www.openstreetmap.org/way/263039505
// https://www.openstreetmap.org/way/456620643
// Source contours OSM contributors and Beijing-3 June/December 2025.
// Unmeasured levels and rear elevations use estimates.
const roof='roof',ground='ground',wall='building',glass=0xaec4dd,metal=0x879198
const pale=0xe4d9c8,ash=0xaca9a2,stone=0xbfb5a9,brown=0x8c7467,iron=0x303033
const dark=0x49474a,red=0x99382e,green=0x566943,grey=0x85817a
const {PI,sin,cos}=Math
const disc=(x,z,r,n=24)=>Array.from({length:n},(_,i)=>[x+r*cos(i*2*PI/n),z+r*sin(i*2*PI/n)])
const edge=(s,id,i)=>{
  const r=sites[id]
  return line(s,r[i],r[(i+1)%r.length],winding(r))
}

function lettering(s){
  const c=document.createElement('canvas')
  c.width=2048;c.height=2048
  const g=c.getContext('2d')
  g.textAlign='center';g.textBaseline='middle'
  const names=['Regent','金宝大厦  J I N B A O   T O W E R','中国银行  BANK OF CHINA',
    'Park Plaza','NOVOTEL','北京和平宾馆','烟 酒 行','麦当劳','大 众 点 餐 厅','口 腔','光大银行','稻 香 村']
  names.forEach((str,i)=>{
    g.font=i===0?'italic bold 146px Georgia, serif':'bold 121px "Noto Sans CJK SC",sans-serif'
    g.fillStyle=i===0||i===2?'#27262d':i===6?'#a9272a':i===9?'#113670':'#fff6e9'
    g.fillText(str,1024,84+i*168,1993)
  })
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const m=new T.MeshBasicMaterial({map,alphaTest:.24,side:T.DoubleSide})
  m.addEventListener('dispose',()=>map.dispose())
  s.material('jinbaoNorthText',m)
  return (e,i,u,d,y,w,h)=>{
    const q=Math.min(.499,names[i].length*(i===0?104:122)/4096+.013)
    const v=1-i*168/2048
    s.face('jinbaoNorthText',[e.p(u-w/2,d,y),e.p(u+w/2,d,y),e.p(u+w/2,d,y+h),e.p(u-w/2,d,y+h)],
      0xffffff,wall,[[.5-q,v-.08],[.5+q,v-.08],[.5+q,v],[.5-q,v]])
  }
}

// 2023-01-09 / 09002200122301091233053931C and
// 09002200122301091232258541C. Dark projecting window strips with
// a central stack of recessed loggias and a rooftop crown.
function regent(s,text){
  const id=1096,r=sites[id],H=52.61
  s.extrude('granite',r,.14,10.93,0xb4aa9d)
  s.extrude('metal',r,11.06,H-11.08,dark)
  s.cap('concrete',r,H,grey,roof)
  for(let i=0;i<r.length;i++){
    const e=edge(s,id,i),{l,box,pane}=e
    const front=i===2,side=i===1,n=front?22:Math.max(2,Math.round(l/3.88)),w=l/n
    box('granite',l/2,.12,.15,l,.371,.75,brown)
    box('metal',l/2,.24,H-.18,l+.31,.61,.27,dark,roof)
    for(let j=0;j<n;j++){
      const u=(j+.5)*w,middle=front&&Math.abs(j+.5-n/2)<2.85
      const D=middle?.26:front?.79:.37
      pane('hotelGlass',u,.204,.91,w-.071,4.01,0x778b99)
      box('granite',w*j,.286,.34,.467,.77,5.06,brown)
      pane('hotelGlass',u,.23,6.93,w-.21,2.19,glass)
      if(side&&j%4===1)box('stone',u,.281,1.13,w,.76,9.84,pale)
      for(let k=0;k<13;k++){
        const h=11.17+3.14*k,balcony=middle&&k<11
        const color=[0xadc4d4,0xb5cddc,0xc4d4df,0x92a7bf][(j*3+k*5)%4]
        if(middle&&k>=11)continue
        pane('hotelGlass',u,D,h,w-.049,2.99,balcony?0x8595ad:color)
        if(front||side){
          pane('metal',u,D+.036,h,w-.032,.41,0x333945)
          const x=u+w*(j%2?.281:-.281)
          pane('metal',x,D+.061,h,.085,3.06,0x36424c)
          pane('metal',u,D+.071,h+2.33,w-.03,.078,0x414c54)
          if(!balcony&&k>1&&k%4===j%5)
            pane('louver',u-.29*w,D+.1,h+.45,w*.27,1.82,0xc3c6c2)
        }
        if(balcony){
          box('metal',u,.67,h-.17,w,1.69,.31,ash)
          box('metal',u,1.48,h+.84,w,.091,.072,iron)
          pane('hotelGlass',u,1.46,h+.16,w-.083,.67,glass)
        }
      }
      box('metal',u-w/2,D*.49,10.94,.134,D+.32,41.77,0x32383e)
    }
    for(let k=0;k<14;k++)box('metal',l*.5,.45,10.98+k*3.153,l+.21,.96,.139,dark)
    if(front){
      const u=l*.5
      box('granite',u,.751,4.17,l,1.77,2.78,0xaf9c91)
      box('granite',u,.712,9.21,l,1.55,1.77,stone)
      box('metal',u,1.64,5.29,29.88,3.71,.52,dark)
      box('anodized',u,3.67,4.81,30.91,7.48,.47,0x3e4141)
      box('glass',u,3.66,5.28,30.63,7.38,.147,0x9cabb0)
      for(let j=-6;j<=6;j++)box('metal',u+j*2.21,3.59,4.73,.089,7.55,.29,iron)
      for(let j=-3;j<=3;j++)box('metal',u+j*2.54,.49,.47,.107,.168,4.36,metal)
      for(const f of [-1,1])box('granite',u+13.21*f,6.28,.27,.63,.71,4.64,brown)
      text(e,0,u,1.719,5.78,9.19,1.21)
      box('anodized',u,.68,45.39,w*6.09,1.49,7.14,0xa8a28b)
      pane('stone',u,1.44,45.84,w*5.81,6.25,0xccc7ac)
      for(let j=-7;j<=7;j++)box('metal',u+w*j*.39,1.53,45.81,.076,.17,6.33,brown)
      for(let j=0;j<3;j++){
        const [x,z]=e.p(u+17.84+j*3.44,14.71,0)
        s.extrude('metal',disc(x,z,.083,8),.22,14.72,metal)
        pane('plain',u+16.86+j*3.44,14.71,11.62,2.02,1.39,j===1?red:0x495463)
      }
    }
  }
  for(const [x,z,a] of [[616.2,-181.52,PI/2+.052],[627.23,-144.31,.813],
      [647.87,-123.28,.813],[665.41,-105.61,.813]])equipment(s,x,z,H+.05,4,a)
  // Driveway, hedges and the landscaped setback, with the north-south
  // public strip between the hotel wall and Dongsi South Street.
  s.block('paver',601.52,-124.13,.15,54.28,24.17,.072,ash,ground,.817)
  s.block('plain',578.72,-102.65,.146,50.34,20.91,.067,green,'green',.012)
  for(let k=0;k<5;k++){
    s.block('plain',580.42+4.86*k,-102.22,.216,1.46,16.72,.526,0x506843,'green',.012)
    s.block('plain',578.87,-157.33-17.99*k,.224,2.37,14.64,.556,0x4a683d,'green')
  }
  // Neighbouring conference block and dark, narrow second hotel.
  publicWing(s,sites[1095],14.53,3,stone)
  gardenHip(s,648.36,-203.73,36.18,24.51,14.56,2.91,ash,.056)
  const east=sites[1102],h=39.64
  s.extrude('anodized',east,.18,h-.23,dark)
  s.cap('concrete',east,h,ash,roof)
  for(let i=0;i<4;i++){
    const e=edge(s,1102,i),{box,pane,l}=e
    for(let k=0;k<12;k++){
      const y=.74+3.17*k
      pane('hotelGlass',l*.5,.161,y,l-.23,2.93,0x7592b1)
      box('metal',l*.5,.22,y-.29,l+.24,.57,.287,dark)
    }
    const n=Math.max(3,Math.round(l/2.82))
    for(let j=0;j<=n;j++)pane('metal',j*l/n,.19,.39,.071,h-.61,metal)
    if(i===3)text(e,3,l*.5,.39,36.37,l*.71,1.51)
  }
  equipment(s,704.78,-197.63,h+.03,7,.04)
}

function office(s,text){
  // Jinbao Tower / 09002200122301091232124461C. South-facing glass
  // crown, projecting canopy and the inset bank corner.
  const r=sites[288],h=42.47
  s.extrude('granite',r,.17,10.73,brown)
  s.extrude('anodized',r,10.91,h-10.96,iron)
  s.cap('concrete',r,h,ash,roof)
  for(let i=0;i<4;i++){
    const e=edge(s,288,i),{l,box,pane}=e
    const n=Math.max(2,Math.round(l/4.09)),w=l/n
    for(let j=0;j<n;j++){
      const u=(j+.5)*w
      pane('hotelGlass',u,.206,.47,w-.23,4.73,0x96abb2)
      box('granite',w*j,.324,.27,.479,.84,8.93,stone)
      pane('hotelGlass',u,.213,8.06,w-.09,2.14,glass)
      for(let k=0;k<10;k++){
        const y=10.99+3.11*k
        pane('hotelGlass',u,.527,y,w-.038,3.076,0xaec7da)
        pane('anodized',u,.581,y,w,.123,iron)
        if(j%4===1)pane('metal',u,.59,y,.078,3.11,dark)
      }
      box('anodized',w*j,.429,10.8,.053,.416,31.36,dark)
    }
    for(let k=0;k<11;k++)box('metal',l*.5,.54,10.87+k*3.113,l+.26,.43,.14,dark)
    box('granite',l*.5,.39,5.07,l+.21,.84,2.99,brown)
    if(i===2){
      box('anodized',l*.294,2.64,4.39,24.81,5.96,.57,dark)
      box('glass',l*.294,2.64,4.96,24.39,5.72,.134,glass)
      text(e,1,l*.318,.855,5.91,23.27,1.37)
      box('stone',l*.801,.658,4.96,19.81,.79,1.32,pale)
      text(e,2,l*.801,1.081,5.11,17.78,.993)
    }
  }
  for(const z of [-134.22,-127.56,-100.49])equipment(s,732.78,z,h+.06,9,.021)
  s.block('concrete',731.8,-116.19,h+.031,32.32,12.63,3.02,stone,roof,.023)
  s.block('metal',731.8,-116.19,h+3.052,32.94,13.2,.28,ash,roof,.023)
  // Open under the glazed link (09002200122301091232192281C).
  const bridge=(k,z,off=0)=>[679.72+20.54*k/18,z,8.03+1.93*sin(PI*k/18)+off]
  for(let k=0;k<18;k++){
    const q=(a,b,t)=>[bridge(k,a,t),bridge(k+1,a,t),bridge(k+1,b,t),bridge(k,b,t)]
    s.face('hotelGlass',q(-93.74,-116.91,0),glass,roof)
    for(let n=0;n<8;n++)s.face('metal',q(-93.69-3.27*n,-93.94-3.27*n,.107),iron,roof)
  }
  for(let k=0;k<=18;k++){
    const [x,z,y]=bridge(k,-105.22)
    s.block('metal',x,z,y,.113,23.39,.128,dark,roof)
  }
  s.block('granite',690.17,-126.28,4.2,20.19,7.61,4.28,stone,'bridge')
  s.block('glass',690.17,-122.43,5.03,19.3,.11,2.68,glass,'bridge')
  s.block('metal',690.17,-126.28,8.48,20.49,7.91,.22,iron,roof)
  s.block('paver',689.51,-105.22,.17,18.43,33.21,.09,ash,ground)
}

// Peace Hotel. 2023-01-09, 2019-01-27, frames 09002200122301091233483361C,
// 09002200121901271150298312Q and 09002200121901271150247372Q.
// At the southwest corner the original wing stands clear of the tower.
function peace(s,text){
  const main=sites[1126],tower=sites[1127],h=59.9
  s.extrude('granite',main,.13,6.11,0xd8c4aa)
  s.cap('concrete',main,6.28,ash,roof)
  const old=[main[13],main[14],main[15],main[16],main[17]]
  s.extrude('stone',old,6.27,20.17,pale)
  s.cap('concrete',old,26.51,ash,roof)
  for(let i=0;i<old.length;i++){
    const {l,box,pane}=line(s,old[i],old[(i+1)%old.length],winding(old))
    const n=Math.round(l/3.43),w=l/n
    box('granite',l/2,.16,25.91,l+.56,.54,.69,pale)
    for(let j=0;j<n;j++){
      const u=w*(j+.5)
      for(let k=0;k<8;k++){
        const y=1.17+k*3.12
        pane('metal',u,.11,y,w*.53,1.97,iron)
        pane('hotelGlass',u,.14,y+.08,w*.48,1.81,glass)
        pane('stone',u,.17,y+.09,.091,1.79,pale)
        box('stone',u,.12,y-.18,w*.57,.381,.18,stone)
      }
    }
  }
  equipment(s,293.75,-133.65,26.58,7,.043)
  const front=edge(s,1126,3),{l,box,pane}=front
  box('granite',l*.5,.21,4.79,l+.41,.74,1.61,dark)
  for(let j=0;j<16;j++){
    const u=l*(j+.5)/16
    pane('hotelGlass',u,.32,.54,l/16-.084,4.16,0x92a8b6)
    box('anodized',u-l/32,.41,.41,.121,.34,4.33,iron)
    pane('metal',u,.55,3.42,l/16,.109,metal)
    pane('metal',u,.39,5.01,.86,.91,iron)
  }
  box('granite',l*.5,.28,6.13,l+.38,.68,1.97,pale)
  box('metal',l*.5,.45,8.03,l+.46,.91,.18,metal,roof)
  text(front,4,8.82,.647,6.37,12.44,1.44)
  text(front,5,30.21,.651,6.28,13.69,1.61)
  box('anodized',l*.443,3.28,4.34,14.16,6.93,.48,0x473a34)
  box('hotelGlass',l*.443,3.28,4.83,13.74,6.46,.13,glass)
  for(const d of [-1,1])box('granite',l*.443+d*6.24,5.45,.17,.42,.61,4.23,stone)
  for(let j=-2;j<=2;j++)box('metal',l*.443+1.41*j,.58,.49,.094,.181,2.99,0xc4ad83)
  s.extrude('anodized',tower,6.28,h-6.34,0x584e41)
  s.cap('concrete',tower,h,ash,roof)
  for(let i=0;i<4;i++){
    const {l,pane,box}=edge(s,1127,i),n=i%2?9:16,w=l/n
    for(let j=0;j<n;j++){
      const u=(j+.5)*w
      box('anodized',w*j,.31,6.22,.154,.68,h-6.15,0xc8b793)
      for(let k=0;k<16;k++){
        const y=6.54+k*3.31
        pane('hotelGlass',u,.37,y,w-.12,3.22,[0x86a5ab,0x9bb6b6,0x89a3a9][(j+k*2)%3])
        pane('anodized',u,.41,y,w-.13,.51,0x687d80)
        pane('metal',u,.44,y+2.29,w-.13,.087,brown)
      }
    }
    box('anodized',l*.5,.217,h-.27,l+.41,.87,.51,0xc1b592,roof)
  }
  equipment(s,373.86,-133.4,h+.04,4,.052)
  equipment(s,372.52,-104.8,h+.04,4,.052)
  publicWing(s,sites[1122],3.58,1,stone,[],1)
  s.block('paver',346.91,-90.41,.149,159.92,7.91,.049,ash,ground,.047)
  for(let j=0;j<21;j++)s.block('plain',267.17+2.57*j,-112.81+.086*j,.196,.096,5.18,.044,pale,ground,.037)
}


function dongsiSouth(s,text){
  for(const [id,h,n,t] of [[1098,23.61,6,0],[1099,23.61,6,0],
    [1093,26.7,7,1],[1090,25.15,7,2],[1088,24.13,6,3],[1087,22.3,5,4]]){
    const r=sites[id]
    s.extrude('granite',r,.15,h-.186,t===1?dark:t===2?0xdbc7aa:stone)
    s.cap('concrete',r,h,grey,roof)
    for(let i=0;i<r.length;i++){
      if((id===1098&&i===1)||(id===1099&&i===2))continue
      const e=edge(s,id,i),{l,box,pane}=e
      if(l<1.64)continue
      const count=Math.max(1,Math.round(l/4.54)),w=l/count,retail=i===r.length-1
      const base=t===3?8.56:5.23,dy=(h-base-.53)/(n-1)
      box('granite',l*.5,.17,h-.53,l+.39,.66,.43,pale)
      box('metal',l*.5,.21,h-.17,l+.58,.86,.27,ash,roof)
      box('granite',l*.5,.15,.17,l,.56,.39,brown)
      for(let j=0;j<count;j++){
        const u=(j+.5)*w
        pane('hotelGlass',u,.14,.52,w-.084,3.41,0x718898)
        box('granite',w*j,.23,.19,t===1?.183:.47,.69,4.97,t===3?dark:pale)
        pane('metal',u,.29,.49,.118,3.42,iron)
        box('metal',u,.37,3.86,w,.94,1.33,t===2?pale:t===4?0x393437:0x544641)
        if(t===3){
          pane('hotelGlass',u,.57,5.19,w-.11,2.98,0x789db5)
          pane('anodized',u,.61,5.34,.108,2.76,pale)
          box('louver',u-.84,.88,5.22,.91,.54,.66,metal)
        }
        for(let k=0;k<n-1;k++){
          const y=base+k*dy
          const D=t===1?.64:t===2&&j%3===1?.94:.18
          const W=t===2?w*.67:t===4?w*.73:w-.122
          const H=dy*(t===1?.982:t===3||t===4?.86:.659)
          if(t===2&&j%3===1)box('stone',u,.44,y-.106,W+.24,1.24,dy-.17,0xd2bc9d)
          pane('hotelGlass',u,D+.171,y+.22,W,H,t===3?0x62adc1:glass)
          pane('anodized',u,D+.217,y+.22,.082,H,t===2?pale:dark)
          if(t>0){
            pane('metal',u,D+.236,y+.21+.76*H,W,.076,t===2?pale:dark)
            box('metal',u,D,y+.02,W+.12,.582,.19,t===1?dark:stone)
          }
          if(t===2){
            for(const f of [-1,1])pane('metal',u+W*.29*f,D+.218,y+.23,.079,H,pale)
            if((j+2*k)%4===2)box('louver',u+.69,D+.44,y-.34,.89,.512,.52,metal)
          }
        }
        if(!t||t===4)box('stone',j*w,.19,5.14,t===4?.86:.37,.677,h-5.51,pale)
        if(t===1)box('metal',j*w,.78,5.15,.13,.31,h-5.57,metal)
      }
      if(retail&&t===2)text(e,9,l*.461,.898,4.06,3.14,.98)
      if(retail&&t===3){
        box('metal',l*.5,.59,3.79,l+.84,1.36,1.44,dark)
        text(e,8,l*.481,1.294,4.01,9.17,1.08)
        box('metal',l*.5,.567,8.08,l+.79,1.29,.47,iron)
      }
      if(retail&&t===4){
        box('metal',l*.439,.479,3.56,7.44,.931,1.59,iron)
        text(e,7,l*.439,.956,3.77,4.61,1.11)
      }
    }
    if(t)equipment(s,...({1093:[509.4,-170.52],1090:[511.19,-201.7],
      1088:[508.78,-250.23],1087:[507.82,-281.13]})[id],h+.07,3,.051)
  }
  publicWing(s,sites[1092],4.13,1,ash)
  publicWing(s,sites[1129],4.58,1,stone,[3])
  const e=edge(s,1129,3)
  e.pane('hotelGlass',e.l/2,.25,.43,e.l-.25,2.84,glass)
  e.box('metal',e.l/2,.27,3.07,e.l+.15,.89,1.46,pale)
  text(e,6,e.l/2,.739,3.23,6.53,1.21)
  cottage(s,sites[1131],3.14,.91)
  // The long strip at Dongsi South is planted right of way.
  // A height attached to OSM 121375743 would block the whole frontage.
  s.block('paver',567.68,-208.14,.207,4.97,181.48,.071,ash,ground)
  s.block('paver',575.15,-244.27,.205,6.14,106.08,.063,grey,ground)
  for(let j=0;j<33;j++)
    s.block('plain',575.53,-295.65+3.07*j,.273,5.19,.116,.036,pale,ground)
}


// East elevation in frame 0100220000130824164747768J5. The curved
// glass at pavement level sits below the arched window and its rose.
function hall(s){
  const id=1082,h=24.33,blue=0x6484bd
  publicWing(s,sites[id],h,6,0xe2d8c7,[5,9])
  const e=edge(s,id,5),{l,pane,p,box}=e,u=l/2
  const arch=(center,r,y,t,w,col)=>{
    for(let k=0;k<24;k++){
      const a=k*PI/24,b=(k+1)*PI/24
      const q=(f,R)=>p(center+R*cos(f),t,y+R*sin(f))
      s.face('stone',[q(a,r),q(b,r),q(b,r+w),q(a,r+w)],col)
    }
  }
  box('granite',u,.41,5.92,l+.57,1.17,.51,pale)
  box('granite',u,.29,22.13,l+.96,1.06,.72,pale)
  box('stone',u,.391,23.91,l+1.18,1.19,.56,pale,roof)
  for(let j=-5;j<=5;j++)if(j){
    const x=u+Math.sign(j)*(7.29+(Math.abs(j)-1)*3.63)
    box('stone',x-1.65,.31,5.96,.56,.79,16.29,pale)
    pane('anodized',x,.29,6.61,2.49,14.63,dark)
    for(let k=0;k<4;k++){
      const y=6.93+3.55*k
      pane('hotelGlass',x,.351,y,2.34,2.85,blue)
      pane('metal',x,.41,y,.11,2.93,iron)
      pane('metal',x,.419,y+1.97,2.27,.116,iron)
    }
    box('granite',x,.32,17.01,3.63,.89,.46,stone)
    box('granite',x,.26,5.77,3.63,.79,.38,stone)
  }
  box('stone',u,.63,6.27,10.17,1.51,18.16,pale)
  box('stone',u,.77,24.39,11.27,1.87,.47,stone,roof)
  pane('darkGlass',u,1.42,6.47,7.56,10.64,blue)
  for(let k=0;k<22;k++){
    const at=a=>p(u+3.78*cos(a),1.42,17.11+3.78*sin(a))
    s.face('darkGlass',[p(u,1.42,17.11),at(k*PI/22),at((k+1)*PI/22)],blue)
  }
  arch(u,3.79,17.11,1.48,.41,stone)
  arch(u,3.54,17.11,1.49,.26,iron)
  for(let i=-3;i<=3;i++)pane('metal',u+i*1.14,1.49,6.48,.091,10.65,iron)
  for(let i=0;i<7;i++)pane('metal',u,1.52,6.87+1.57*i,7.51,.12,iron)
  for(let j=0;j<24;j++){
    const q=(k,d)=>p(u+d*cos(k*PI/12),1.58,17.53+d*sin(k*PI/12))
    s.face('metal',[q(j,2.31),q(j+1,2.31),q(j+1,2.53),q(j,2.53)],iron)
    s.face('metal',[q(j,.64),q(j+.47,.64),q(j+.18,2.34),q(j,2.34)],iron)
  }
  // Glass vault on the street, with sixteen steel ribs.
  for(let j=0;j<=16;j++)for(let k=0;k<12;k++){
    const q=(x,y,off)=>p(x,.43+(4.93+off)*cos(y*PI/24),.28+(5.49+off)*sin(y*PI/24))
    const panel=(x,w,d)=>[q(x,k,d),q(x+w,k,d),q(x+w,k+1,d),q(x,k+1,d)]
    if(j<16)s.face('hotelGlass',panel(2.82+2.59*j,2.59,0),0x638196)
    s.face('metal',panel(2.73+2.59*j,.174,.052),iron)
  }
  const north=edge(s,id,9),c=north.l/2
  north.box('granite',c,1.52,.23,27.79,3.31,19.43,pale)
  for(let j=-3;j<=3;j++){
    const x=c+3.66*j
    north.pane('darkGlass',x,3.23,.34,3.29,16.29,blue)
    for(let k=0;k<4;k++)north.pane('metal',x,3.37,3.99+k*3.99,3.24,.22,iron)
    north.pane('metal',x,3.39,.43,.14,16.16,iron)
  }
  for(let j=-4;j<4;j++){
    const x=c+3.66*(j+.5),[a,b]=north.p(x,4.14,0)
    s.extrude('stone',disc(a,b,.58,14),.29,16.39,pale)
    for(const y of [.2,15.97,16.44])north.box('stone',x,4.13,y,1.52,1.49,.48,stone)
  }
  north.box('stone',c,3.03,16.91,28.37,4.44,.71,pale)
  north.box('metal',c,5.86,4.98,23.16,8.32,.57,iron)
  north.box('hotelGlass',c,5.86,5.57,22.82,8.02,.17,glass)
  for(const z of [-341.29,-325.51])equipment(s,651.38,z,h+.07,9,.017)
  // Light conference ranges with continuous windows above the stone plinth.
  for(const [index,H,skip] of [[1084,15.84,[0,6]],[1085,25.21,[2,4]]]){
    publicWing(s,sites[index],H,index===1084?4:6,pale,skip)
    for(const i of skip){
      const {l,box,pane}=edge(s,index,i)
      const n=Math.round(l/3.04)
      for(let k=0;k<(index===1084?2:4);k++){
        const y=H-3.49-3.37*k
        pane('hotelGlass',l*.5,.21,y,l-.49,2.83,0xa7c1d9)
        box('stone',l*.5,.14,y-.441,l+.36,.71,.46,pale)
        for(let j=1;j<n;j++)pane('metal',l*j/n,.31,y,.096,2.87,pale)
      }
      for(let j=0;j<n;j+=2)pane('hotelGlass',(j+.52)*l/n,.209,5.88,2.13,1.08,glass)
      box('stone',l*.5,.16,H-.54,l+.61,.69,.59,stone,roof)
    }
  }
}


function courts(s){
  // Parallel residential ranges have uninterrupted roof ridges. Preserve
  // changes in alignment across the east and west courtyards.
  const flats=new Map([[950,22.6],[960,23.12],[967,18.6],[968,19],[969,19.2],
    [984,17.5],[988,18.5],[989,18.4],[992,17.11],[993,17.8],[994,18.8],[996,18],
    [1257,25.11]])
  for(const [id,h] of flats){
    const r=sites[id],n=Math.round(h/3.11)
    publicWing(s,r,h,n,id===984?0xc4ab92:0xd6c3ae,[],1)
    if([968,969,989,994,996].includes(id)){
      tiled(s,r,h+.146,2.28,id===994||id===996?0x985b49:0x8c4936)
    }
    if(id===984)equipment(s,399.82,-251.32,h+.081,4,.036)
    for(let i=0;i<r.length;i++){
      const {l,box,pane,p}=edge(s,id,i)
      if(l<26.38||p(l,0,0)[0]-p(0,0,0)[0]<20)continue
      const count=Math.floor(l/8.67)
      for(let j=0;j<count;j++){
        const u=(j+.5)*l/count,W=3.68
        box('stone',u,.63,.46,W,1.59,h-.54,stone)
        for(let k=0;k<n;k++){
          const y=1.01+k*(h-.68)/n
          pane('hotelGlass',u,1.45,y,W-.26,1.89,glass)
          for(let a=-1;a<=1;a++)pane('metal',u+a*.81,1.48,y,.082,1.91,pale)
          pane('metal',u,1.51,y+1.34,W-.26,.087,pale)
          box('stone',u,1.48,y-.27,W+.18,.29,.24,pale)
          if((k+j)%4===1)box('louver',u+2.51,.33,y-.51,.87,.57,.54,metal)
        }
      }
    }
  }
  publicWing(s,sites[289],4.11,1,stone)
  publicWing(s,sites[995],5.47,1,ash)
  publicWing(s,sites[1086],4.49,1,ash)
  cottage(s,sites[1100],3.68,1.68,stone)
  for(const id of [952,953,954,955,956,957,958,959,961,962,963,964,966,970,971,
    975,976,977,978,979,980,981,982,983,985,986,987,990,1059,1101,1106,1108,1123,
    1125,1128,1254,1256,1259,1262,1263,1265,1268,1269,1271,1274,1276,1281,1282]){
    if(id===964||id===1125){
      s.extrude('hutongBrick',sites[id],.21,1.96,grey,'wall')
      s.cap('ceramic',sites[id],2.22,dark,roof)
    }else cottage(s,sites[id],3.11+id%5*.135,.91+id%4*.178,id%3?grey:ash)
  }
}

export function buildWfJinbaoNorth(ctx){
  const s=apmShop(ctx),text=lettering(s)
  for(const id of northJinbaoGround){
    const lawn=![973,1083,1091,1251,1270,1275].includes(id)
    s.cap('plain',sites[id],.197,lawn?green:ash,lawn?'green':ground)
  }
  regent(s,text)
  office(s,text)
  peace(s,text)
  dongsiSouth(s,text)
  hall(s)
  courts(s)
  s.finish()
}
