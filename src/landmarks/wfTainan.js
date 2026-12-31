import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {tainanSites as plans} from './wfTainanBounds.js'
import {line,winding,equipment} from './wfUnion.js'
import {publicWing,gardenHip} from './wfChangAn.js'

// https://www.openstreetmap.org/way/478330689
// https://www.openstreetmap.org/way/478330684
// 2025 June/December orthophotos show the clipped mall corners,
// two banks of mechanical equipment, a long skylight, the polygonal
// cap of Tainan Tower and playing fields. Window proportions and
// service elevations are estimates.
const roof='roof',ground='ground',pale=0xe1d7c6,stone=0xb9a58c,ash=0xaba396
const bronze=0x917055,iron=0x403d38,metal=0x858987,grey=0x706c67
const glass=0xa7bfcc,green=0x668051
const {PI,cos,sin}=Math
function regular(x,z,r,n=12){return Array.from({length:n},(_,i)=>[x+cos(i*2*PI/n)*r,z+sin(i*2*PI/n)*r])}
// Baidu Maps panoramas at the two sides of the intersection, viewed
// for the outlines, mullions, signage and canopy, no photo texture.
// 2023-01-04 / 09002200122301041449310997C / Xidamochang
// 2023-01-04 / 09002200122301041647126377C / Qinian Street
// 2019-01-25 / 09002200121901251452238742Q / Qinian Street
function streetGraphics(s){
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=1024
  const g=canvas.getContext('2d')
  g.fillStyle='#0b4595';g.fillRect(0,0,231,1024)
  g.fillStyle='#f5f5f0';g.fillRect(8,58,205,941)
  g.fillStyle='#1f4d91'
  g.beginPath();g.moveTo(34,154);g.lineTo(110,76);g.lineTo(190,154);g.lineTo(110,232);g.fill()
  g.fillStyle='#f7f5ee';g.fillRect(87,128,114,41)
  g.fillStyle='#204778';g.fillRect(96,138,42,21)
  g.textAlign='center';g.font='bold 108px "Noto Sans CJK SC", sans-serif';g.fillStyle='#173e71'
  for(const [i,q] of [...'中国建设银行'].entries())g.fillText(q,109,343+i*116,173)
  for(const [n,col] of ['#911420','#a04553','#2e87ad'].entries()){
    const x=248+n*258
    const gr=g.createLinearGradient(x,188,x+247,846)
    gr.addColorStop(0,n===0?'#c01b29':n===1?'#e3b0a7':'#78d7e0');gr.addColorStop(1,col)
    g.fillStyle=gr;g.fillRect(x,0,256,1024)
    if(n===0){
      g.fillStyle='#ffce40';g.font='bold 280px Arial';g.fillText('M',x+128,564,218)
      g.fillStyle='#fff';g.font='bold 49px Arial';g.fillText("McDonald's",x+128,651,232)
    }else{
      for(let j=0;j<18;j++){
        g.fillStyle=j%3?'#ffeed055':'#efdfca77'
        g.fillRect(x+(j*61)%225,(j*257)%993,23,44+(j*7)%138)
      }
      g.fillStyle='#fff7e3';g.font='bold 74px "Noto Sans CJK SC", sans-serif'
      g.fillText('新活馆',x+128,504,226)
      g.font='bold 29px Arial';g.fillText('NEW WORLD',x+128,587,216)
    }
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const mat=new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide,alphaTest:.48})
  mat.addEventListener('dispose',()=>map.dispose())
  s.material('qinianDisplay',mat)
  return function(e,u,t,y,w,h,id){
    const p=e.p,L=(id===0?2:250+(id-1)*258)/1024,R=L+(id===0?227:251)/1024
    s.face('qinianDisplay',[p(u-w/2,t,y),p(u+w/2,t,y),p(u+w/2,t,y+h),p(u-w/2,t,y+h)],0xffffff,'building',
      [[L,.004],[R,.004],[R,.996],[L,.996]])
  }
}

function tainan(s,art){
  const r=plans[125],h=34.21
  const podium=12.4,cream=0xd5cdbf,clad=0xa7a39e,steel=0x5d6266
  const x=-65.72,z=1686.11
  const foot=[...r.slice(0,5),[-69.2,1699.3],[-69.4,1687.4],[-53.97,1688.4],...r.slice(8)]
  s.extrude('stone',foot,.17,podium-.19,clad)
  // The sign sits across the re-entrant corner between two blank returns.
  const bevel=[[-67.6,1699.45],[-67.72,1691.92],[-60.21,1684.67],[-53.86,1684.78]]
  const upper=[...r.slice(0,5),...bevel,...r.slice(8)]
  s.extrude('stone',upper,podium,h-podium-.026,cream)
  s.cap('concrete',upper,h,ash,roof)
  const shell=line(s,bevel[1],bevel[2],winding(upper))
  shell.box('stone',shell.l/2,.44,podium,shell.l,1.29,h-podium,cream)
  shell.box('anodized',shell.l/2,1.12,13.95,5.29,.68,18.89,0x1d467f)
  art(shell,shell.l*.5,1.475,14.1,5.07,18.51,0)
  for(const k of [0,2]){
    const {pane,l,box}=line(s,bevel[k],bevel[k+1],winding(upper))
    for(let j=0;j<6;j++)for(const u of [l*.27,l*.72]){
      pane('plain',u,.08,13.24+3.32*j,1.76,1.38,iron)
      pane('glass',u,.121,13.31+3.32*j,1.61,1.23,glass)
      pane('metal',u,.17,13.31+3.32*j,.061,1.23,steel)
    }
    box('stone',.27,.14,12.11,.54,.51,21.56,pale)
  }
  for(let i=0;i<r.length;i++){
    if(i>=5&&i<=7)continue
    const {l,pane,box}=line(s,r[i],r[(i+1)%r.length],winding(r))
    const front=i===9||i===4,end=i===4?6.4:0,len=l-end
    const n=Math.max(1,Math.round(len/(front?7.91:6.27))),d=len/n
    box('granite',len/2,.18,.17,len,.43,.78,grey)
    box('granite',len/2,.36,11.88,len+.4,1.11,.67,0x74716e)
    box('metal',len/2,.49,12.51,len+.32,1.07,.21,steel)
    box('stone',len/2,.22,30.57,len,.61,.33,pale)
    box('anodized',len/2,.33,30.9,len,.84,.17,steel)
    box('stone',len/2,.22,h-.31,len+.46,.71,.58,pale,roof)
    for(let j=0;j<n;j++){
      const u=(j+.5)*d,open=front&&j>0&&j<n-1
      box('granite',j*d+.23,.49,.36,.87,1.16,11.59,0x807b72)
      box('granite',j*d+.24,.61,10.13,1.29,1.46,1.68,grey)
      for(let f=0;f<3;f++){
        const y=f===0?.81:4.9+(f-1)*3.48,H=f===0?3.34:1.81
        pane('anodized',u,.19,y-.09,d-1,H+.22,steel)
        pane('hotelGlass',u,.29,y,d-1.19,H,0xc6cfce)
        for(let q=-2;q<=2;q++)pane('metal',u+q*(d-1.2)/6,.33,y,.077,H,steel)
        box('granite',u,.24,y+H+.04,d-.42,.64,.24,grey)
      }
      for(let q=0;q<2;q++){
        const v=u+d*(q-.5)*.48
        if(open){
          box('anodized',v,.15,12.83,d*.36,.3,17.61,steel)
          pane('mirror',v,.33,12.92,d*.337,17.44,0xb6d2e3)
          for(let k=1;k<=11;k++)pane('metal',v,.363,12.9+k*1.44,d*.34,.071,steel)
          pane('metal',v,.369,12.91,.092,17.45,steel)
          box('stone',v-.227*d,.28,12.64,d*.116,.63,17.89,cream)
          box('granite',v-.228*d,.31,12.77,d*.15,.72,.72,ash)
        }else if(!front)for(let k=0;k<5;k++){
          const y=13.31+k*3.43
          pane('glass',v,.153,y,d*.3,1.94,glass)
          pane('metal',v,.22,y,.087,1.94,steel)
        }
        if(!front||open||i===9&&j===0){
          pane('mirror',v,.15,31.4,d*.317,2.19,0xc2d2d6)
          pane('metal',v,.19,31.4,.093,2.19,metal)
        }
      }
    }
  }
  // Two open levels beneath the rounded corner, separated by a deep
  // spandrel. The piers carry a projecting half-drum and raised crown.
  const arc=(i,R,y)=>[x+R*cos((i*6+4)*PI/180),z+R*sin((i*6+4)*PI/180),y]
  for(let j=0;j<16;j++){
    for(const [y,H,radius,col] of [[.22,4.16,8.4,0x566268],[4.38,1.51,13.81,clad],
        [5.89,3.52,9.1,0x595f67],[9.41,2.67,14.05,clad],[12.08,.3,14.15,steel]]){
      s.band(radius<10?'darkGlass':'granite',arc(j,radius,y),arc(j+1,radius,y),H,col)
      if(radius>10)for(const t of [y,y+H])s.quad('granite',
        [arc(j,5.03,t),arc(j+1,5.03,t),arc(j+1,radius,t),arc(j,radius,t)],grey)
    }
    if(j%4===0){
      const [X,Z]=arc(j,12.83,0)
      s.block('granite',X,Z,.17,1.22,1.32,9.39,clad,'building',(j*6+4)*PI/180)
    }
  }
  const drum=regular(x,z,9.41,10)
  s.extrude('stone',drum,34.17,3.24,cream,roof)
  for(let i=0;i<10;i++){
    const {l,pane,box}=line(s,drum[i],drum[(i+1)%10])
    pane('darkGlass',l*.5,.14,35.54,l*.62,.87,glass,roof)
    pane('metal',l*.5,.18,35.54,.083,.89,metal,roof)
    box('stone',l*.5,.21,37.14,l+.24,.56,.35,pale,roof)
    for(let j=0;j<3;j++)pane('plain',l*.5,.064,34.43+.92*j,l,.043,ash,roof)
    const p=j=>[x+9.68*cos(j*PI/5),z+9.68*sin(j*PI/5),37.51]
    s.face('ceramic',[p(i),p(i+1),[x,z,39.51]],i%2?grey:metal,roof)
  }
  s.extrude('metal',regular(x,z,4.39,10),38.57,.99,steel,roof)
  for(const [x,z,w,d] of [[-69.01,1637.22,32.79,16.67],[-79.13,1660.6,19.24,6.73]]){
    s.block('louver',x,z,h+.04,w,d,2.24,ash,roof)
    s.block('metal',x,z,h+2.28,w+.53,d+.48,.36,metal,roof)
  }
  equipment(s,-83.23,1674.19,h+.07,5)
  s.block('granite',-44.93,1671.27,5.61,9.27,16.83,1.09,grey,roof)
  for(const t of [-1,1])s.block('granite',-42.7,1671.27+t*6.51,.17,.96,.97,5.46,ash)
  s.block('paver',-44.28,1654.09,.11,10.71,58.12,.096,ash,ground,-.017)
  for(const [a,b] of [[[-99.6,1701.4],[-66.3,1702.6]],[[-66.3,1702.6],[-52.4,1698]],
    [[-52.4,1698],[-45.9,1686.8]],[[-45.9,1686.8],[-43.9,1680.2]]]){
    const e=line(s,a,b)
    e.box('plain',e.l/2,0,.16,e.l,1.31,.89,0x626637,'green')
    e.box('metal',e.l/2,0,1.86,e.l,.11,.089,metal,'wall')
    const n=Math.ceil(e.l/.33)
    for(let j=0;j<n;j++)e.pane('metal',e.l*j/n,0,1.04,.053,.83,metal,'wall')
  }
}
function mall(s,art){
  const r=plans[112],h=13.73,H=32.61
  s.extrude('stone',r,.16,h-.19,stone)
  s.cap('concrete',r,h,ash,roof)
  for(let i=0;i<r.length;i++){
    const e=line(s,r[i],r[(i+1)%r.length],winding(r)),{box,pane,l}=e
    const chamfer=[2,4,13,15].includes(i)
    const n=Math.max(1,Math.round(l/(chamfer?4.31:6.69))),d=l/n
    box('metal',l/2,.31,h-.64,l+.98,1.03,.81,grey,roof)
    box('granite',l/2,.21,.26,l,.59,.84,grey)
    for(const y of [4.91,9.17])box('anodized',l/2,.23,y,l+.13,.68,.31,bronze)
    for(let j=0;j<n;j++){
      const u=(j+.5)*d
      pane('hotelGlass',u,.14,.28,d-.09,4.23,glass)
      box('metal',u,.23,3.53,d,.41,.11,iron)
      for(let k=-1;k<=1;k++)pane('metal',u+k*d*.25,.24,.31,.086,4.17,metal)
      box('granite',u-d*.5,.25,.24,.29,.62,4.67,ash)
      if(i===3||i===4){
        box('anodized',u,.25,3.58,d,.45,1.23,0x6a1e1b)
        if(i===4&&j===1)art(e,u,.54,.58,d-.16,4.07,1)
        else pane('plain',u,.19,.28,d-.26,1.09,0x952920)
      }
      for(let k=0;k<2;k++){
        const y=k*4.17+5.22,grid=(j+k)%3===1&&!chamfer
        box('anodized',u,.13,y,d-.062,.42,3.93,grid?0x9c968a:0xc58f91)
        if(grid)for(let q=-3;q<=3;q++)box('stone',u+d*q/7.3,.35,y,d*.06,.27,3.89,pale)
      }
      if(i>=3&&i<=5&&j%4===1&&!chamfer){
        box('granite',u,.48,5.09,d+.18,.31,4.23,0x6c5d59)
        art(e,u,.659,5.24,d-.19,3.92,j%8===1?3:2)
      }
    }
    if(chamfer){
      box('metal',l/2,1.91,5.31,l+1.42,4.62,.34,metal,roof)
      box('glass',l/2,1.91,5.65,l+1.27,4.48,.14,glass,roof)
      box('paver',l/2,1.61,.18,l+1.1,4.26,.19,ash,ground)
    }
  }
  // High north range and flanking towers frame the central roof well.
  const upper=[[162.6,1632.4],[26.27,1628.22],[15.24,1638.32],[10.97,1681.9],[24.92,1694.18],
    [45.82,1694.49],[46.65,1657.68],[141.26,1660.46],[140.48,1696.51],
    [155.62,1697.32],[169.65,1685.83],[170.75,1644.96]]
  s.extrude('stone',upper,h+.02,H-h,0xd3b99e)
  s.cap('concrete',upper,H+.034,ash,roof)
  for(let i=0;i<upper.length;i++){
    const {box,pane,l}=line(s,upper[i],upper[(i+1)%upper.length],winding(upper))
    const n=Math.max(2,Math.round(l/5.05)),d=l/n
    box('stone',l/2,.14,H-.58,l+.27,.54,.69,pale,roof)
    box('metal',l/2,.31,H+.11,l+.54,.67,.19,bronze,roof)
    for(let j=0;j<n;j++){
      const u=(j+.5)*d
      for(let k=0;k<6;k++){
        const y=h+k*2.98+.46,tower=i===3||i===9
        const curtain=tower||i===2&&j>1&&j<n-2&&k>=Math.min(j-1,n-2-j,4)
        const w=curtain?d-.08:d-.74,height=curtain?2.94:1.78
        pane('curtain',u,.16,y,w,height,(j+k)%4?0xa2e0df:0x9ed4d4)
        for(const q of [-1,0,1])pane('anodized',u+w*q/4,.21,y,.065,height,bronze)
        if(!curtain)box('stone',u,.14,y-.15,d-.64,.43,.16,pale)
        else pane('metal',u,.22,y+1.81,w,.068,bronze)
      }
      if(i!==3&&i!==9&&!(i===2&&j>1&&j<n-1))
        box('stone',d*j,.21,h+.12,.39,.56,H-h-.38,pale)
    }
  }
  for(const [x,z,w,d,a] of [[86.24,1642.15,81.13,20.47,.031],
      [31.42,1667.52,37.66,14.22,PI/2+.074],[157.66,1663.19,31.39,12.28,PI/2+.022]]){
    s.block('louver',x,z,H+.06,w,d,2.42,grey,roof,a)
    s.block('metal',x,z,H+2.48,w+.32,d+.31,.43,stone,roof,a)
  }
  s.block('glass',85.91,1635.14,H+2.95,80.76,5.49,.53,glass,roof,.03)
  for(let i=0;i<28;i++)s.block('metal',46.01+i*2.95,1633.94+i*.089,H+3.49,.17,5.51,.17,metal,roof,.03)
  for(const x of [49.41,63.13,111.03,127.62])equipment(s,x,1666.87,h+.08,6,.021)
  for(const x of [53.12,133.81])s.extrude('louver',regular(x,1667.31,4.53),h+.07,3.64,grey,roof)
}
function grounds(s){
  // East playing field and the narrow parking apron west of the tower.
  s.block('plain',238.92,1660.9,.16,36.77,56.83,.12,0xa56853,ground,.012)
  for(let j=0;j<2;j++){
    const x=230.51+j*16.61
    for(const f of [-1,1]){
      s.block('plain',x+f*7.38,1660.91,.28,.11,28.17,.051,pale,ground)
      s.block('plain',x,1660.91+f*14.08,.28,14.84,.11,.051,pale,ground)
    }
    s.block('plain',x,1660.91,.28,14.78,.11,.051,pale,ground)
  }
  for(const id of [113,114,115,116,121,124,128,130,366,374])s.cap('paver',plans[id],.224,ash,ground)
  for(const id of [120,123,126,143,250,371,372])s.cap('plain',plans[id],.234,green,'green')
}
export function buildWfTainan(ctx){
  const s=apmShop(ctx)
  const art=streetGraphics(s)
  tainan(s,art);mall(s,art);grounds(s)
  for(const [id,h,n,c] of [[83,11.32,3,ash],[117,28.29,9,stone],[118,28.29,9,pale],[119,18.43,6,pale],
    [122,18.91,6,ash],[127,25.23,8,stone],[129,8.49,2,stone],[131,23.71,7,ash],[140,22.08,7,pale],
    [141,13.82,4,stone],[246,4.53,1,ash],[247,8.07,2,stone],[248,7.14,2,pale],[249,4.05,1,stone],
    [251,12.74,4,ash],[252,18.13,5,stone],[367,5.98,1,ash],[373,4.01,1,ash],[375,9.91,3,stone]])
    publicWing(s,plans[id],h,n,c,[],[117,118,119,127,131,140].includes(id)?1:0)
  for(const row of [[-104.62,1480.47,65.01,12.77,13.91,2.41,grey],[65.81,1477.91,36.91,16.54,8.13,3.52,0x5e6d82,.066],
    [-7.13,1476.61,19.73,15.61,7.2,3.12,0xad5d42,.152],[9.71,1491.74,52.99,6.71,4.14,1.51,grey,.012],
    [58.44,1491.8,44.33,6.94,4.61,1.54,grey,.006],[180.43,1485.16,80.89,17.81,18.21,3.11,grey,-.021]])gardenHip(s,...row)
  for(const [x,z,h,n] of [[158.47,1590.59,28.36,6],[46.05,1582.29,28.36,5],[-65.84,1584.69,18.95,4],
    [-145.19,1646.41,25.27,5],[-150.74,1689.94,23.79,6],[-167.37,1589.18,22.13,6]])equipment(s,x,z,h,n)
  ctx.trees([[-190.91,1666.52],[-152.85,1658.61],[-121.62,1623.91],[-108.91,1641.61],[-110.77,1693.58],
    [11.68,1615.71],[71.39,1615.89],[109.88,1606.23],[178.61,1638.44],[191.78,1663.59],[196.99,1688.42],
    [36.08,1480.11],[-40.67,1483.41],[134.25,1487.35]].map(([x,z])=>[...s.world(x,z,.21),10.06,3.89,'broadleaf']))
  s.finish()
}
