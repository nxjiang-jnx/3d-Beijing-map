import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {newWorldSites as plans} from './wfNewWorldBounds.js'
import {line,winding,equipment} from './wfUnion.js'
import {publicWing} from './wfChangAn.js'

// https://www.openstreetmap.org/way/478339751
// https://www.openstreetmap.org/way/707995795
// https://www.openstreetmap.org/way/707995796
// NW Beijing hotel, Xinyi Jiayuan and the school. Beijing-3, 2025-06/12.
// The long hotel wing and the staggered residential bays have independent
// roof decks. Entrance and facade dimensions are estimated.
const roof='roof',ground='ground',pale=0xded6c7,stone=0xc2b19c,ash=0xab9f91
const iron=0x383839,bronze=0x90745b,metal=0x898d91,glass=0x9ab5c7,green=0x62794f
const {PI,sin,cos}=Math
function disk(x,z,r,n=40){return Array.from({length:n},(_,i)=>[x+r*cos(2*PI*i/n),z+r*sin(2*PI*i/n)])}
// https://newworldhotels.com/wp-content/uploads/2024/12/NWBJG_Exterior-酒店外观图的副本2.jpg
// https://newworldhotels.com/wp-content/uploads/2024/12/NWBJG_Residence-Club-Terrace-聚贤荟露台-1.jpg
// The northwest photograph gives the six-window projecting wings, the
// interrupted stone bands and slender light boxes at the terrace edge.
// Setbacks, pane colours and south/east elevations are estimates.
function hotelSign(s){
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=256
  const g=canvas.getContext('2d')
  g.textAlign='center';g.fillStyle='#fff9e8'
  for(const [word,x,y,size,w] of [
    ['NEW WORLD',247,83,69,474],['BEIJING HOTEL',247,142,37,475],
    ['北京新世界酒店',247,214,47,479],['NEW WORLD BEIJING HOTEL',765,79,44,490],
    ['北京新世界酒店',765,182,48,457]
  ]){
    g.font='bold '+size+'px Georgia, "Noto Serif CJK SC", serif'
    g.fillText(word,x,y,w)
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const mat=new T.MeshBasicMaterial({map,vertexColors:true,side:T.DoubleSide,alphaTest:.48})
  mat.addEventListener('dispose',()=>map.dispose())
  s.material('newWorldSign',mat)
  return function(e,u,t,y,w,d,mode=0,c=0xfff3d7){
    const p=e.p
    const v=mode===0?[0,.495,.02,1]:mode===1?[.5,1,.55,.98]:[.5,1,.09,.53]
    const [L,R,B,H]=v
    s.face('newWorldSign',[p(u-w/2,t,y),p(u+w/2,t,y),p(u+w/2,t,y+d),p(u-w/2,t,y+d)],c,'building',
      [[L,B],[R,B],[R,H],[L,H]])
  }
}

function hotel(s){
  const sign=hotelSign(s),r=plans[103],h=35.61
  const front=line(s,r[2],r[3],winding(r)),north=line(s,r[0],r[1],winding(r))
  const dark=0x4c4140,cream=0xe5d6c5,sand=0xddc6b6,slate=0x776059
  const parapet=0xc3a897
  // The south end steps down past the long west range. Its circular
  // rooflight is on the lower canopy, visible under the June shadow.
  const q=[38.75,1899.92]
  const main=[...r.slice(0,4),q],south=[q,...r.slice(3)]
  for(const [plan,H] of [[main,h],[south,8.26]]){
    s.extrude('stone',plan,.16,H-.17,sand)
    s.cap('concrete',plan,H,0xb7aa9a,roof)
    for(let i=0;i<plan.length;i++){
      const {l,box}=line(s,plan[i],plan[(i+1)%plan.length],winding(plan))
      box('stone',l/2,-.14,H,l,.36,.72,parapet,roof)
      box('metal',l/2,-.14,H+.72,l,.46,.096,metal,roof)
    }
  }
  function finish(e,u,t,y,w,H,c,pieces=2){
    e.pane('plain',u,t-.024,y-.066,w+.12,H+.132,dark)
    e.pane('hotelGlass',u,t,y,w,H,c)
    for(let j=1;j<pieces;j++)e.pane('metal',u+w*(j/pieces-.5),t+.036,y,.083,H,bronze)
    e.pane('metal',u,t+.041,y+H*.72,w,.067,bronze)
  }
  function lamp(e,u,t){
    const {box,pane}=e
    box('granite',u,t,33.48,.61,.59,3.44,cream)
    box('metal',u,t+.34,33.82,.55,.36,2.58,bronze)
    pane('lit',u,t+.542,34.09,.43,2.07,0xffdfab)
    for(let j=0;j<=4;j++)pane('metal',u,t+.565,34.1+j*.5,.54,.062,dark)
    for(const z of [-.19,0,.19])box('metal',u+z,t+.48,36.18,.087,.22,.91,bronze)
  }
  function pilaster(e,u,t,H){
    const {box,pane}=e
    box('stone',u,t,.19,.57,.68,H,cream)
    for(const y of [.27,6.91,7.46])box('stone',u,t+.01,y,.74,.74,.18,parapet)
    if(H>20)for(const y of [21.11,32.27])box('stone',u,t+.06,y,.81,.79,.24,cream)
    pane('lit',u,t+.38,7.71,.26,.11,0xffe9b2)
  }
  // The two narrower upper flanks return behind the pale stone piers.
  for(const [a,b,n,t,type] of [
    [0,23.4,6,1.36,0],[23.4,36.6,4,.32,1],[36.6,60.9,6,1.46,0],
    [60.9,77.1,4,.16,2],[77.1,95.7,5,1.17,0],[95.7,115.4,5,.23,1],
    [115.4,142.8,7,.74,3],[142.8,front.l,5,.33,2]
  ]){
    const d=(b-a)/n,u=(a+b)/2,w=b-a,{box,pane}=front
    box('stone',u,t*.5,7.12,w,t+.14,25.42,sand)
    box('stone',u,t*.5,6.91,w+.18,t+.71,.64,cream)
    box('granite',u,t,7.52,w+.11,.32,.17,slate)
    if(type!==1)box('stone',u,t+.12,21.58,w+.21,.66,.46,cream)
    box('stone',u,t+.1,32.06,w+.24,.68,.38,cream)
    box('stone',u,.09,34.89,w,.58,.61,cream)
    for(let j=0;j<n;j++){
      const m=a+d*(j+.5),wide=d-(type===0?.76:1.01)
      const entrance=(m>24.1&&m<39)||(m>95.7&&m<111.6)
      finish(front,m,.125,entrance?.34:.87,d-.41,entrance?5.77:5.24,entrance?0xb0d0d0:0x8facae,3)
      box('stone',m,.16,4.31,d,.44,.69,cream)
      box('stone',m,.15,6.07,d,.44,.86,cream)
      if(!entrance)box('granite',m,.19,.16,d,.65,.69,ash)
      if(entrance)for(const t of [-.18,.18])box('metal',m+t,.34,1.09,.066,.17,1.19,bronze)
      pilaster(front,a+j*d,.16,6.74)
      if(type!==1){
        box('anodized',m,t+.11,7.64,wide+.09,.16,13.98,type===0?0x805e52:0xac8f7b)
        box('metal',m,t+.119,22.15,wide+.09,.18,9.76,dark)
      }
      for(let k=0;k<7;k++){
        const y=k<4?7.82+k*3.44:22.25+(k-4)*3.22
        const c=[0x9da9af,0x8ca4ab,0xb3aca3,0x9ea0a4][(k+3*j+type)%4]
        const H=type===1?2.46:k>=4?2.99:2.12
        const ww=type===1?wide*.89:wide
        if(type===3)pane('louver',m,t+.272,y-.2,ww,2.87,0x636f63)
        else{
          finish(front,m,t+.24,y,ww,H,c,k>=4?3:2)
          if((k+j*3)%7<2)pane('louver',m-ww*.25,t+.26,y+H-.46,ww*.44,.41,0xbfb4a6)
        }
      }
      if(type===0||type===3){
        box('stone',a+j*d,t+.19,21.94,.65,.48,10.06,cream)
        box('granite',a+j*d,t+.24,22.02,.75,.57,.24,parapet)
        pane('lit',a+j*d,t+.57,22.21,.21,.095,0xffe8b0)
      }
      finish(front,m,.16,32.63,d-.71,2.13,0xb6c1be,3)
      lamp(front,a+j*d,.33)
    }
    for(const u of [a+.19,b-.19])box('stone',u,t*.52,7.34,.39,t+.91,24.78,cream)
  }
  // North elevation and the clipped dark corner stair. The hotel letters
  // sit in the blank stone panel between the final lights and the corner.
  for(const [i,wide,spans] of [[0,4.26,[9.53,15.16,26.44]],[1,5.89,[4.17]]]){
    const e=i?line(s,r[1],r[2],winding(r)):north
    const {box,pane,l}=e
    for(const y of [7.5,21.82,32.17])box('stone',l/2,.19,y,l+.27,.73,.37,cream)
    box('granite',l/2,.18,.16,l,.43,.57,ash)
    for(const u of spans){
      const w=i?wide:u>24?4.57:2.62
      box('anodized',u,.19,7.95,w+.17,.39,24.17,dark)
      for(let j=0;j<7;j++){
        const y=j<4?8.01+j*3.44:22.31+(j-4)*3.21
        if(i){
          pane('lit',u,.413,y+.39,w,.45,0xe6dfb5)
          for(let t=-2;t<=2;t++)pane('metal',u+t*w*.2,.44,y,.081,3.21,bronze)
        }else finish(e,u,.427,y,w,2.11,0x97a8ae,u>24?3:2)
      }
      finish(e,u,.21,.48,w,6.34,0x9bafb1,3)
      for(const t of [-1,1])pilaster(e,u+t*(w*.5+.36),.21,31.89)
    }
    for(let j=1;j<=(i?1:4);j++){
      const u=l-(j-.5)*(i?l:4.81)
      finish(e,u,.18,32.77,i?5.85:3.94,1.91,0xa4bdc7,3)
      lamp(e,u-.46*(i?l:4.81),.33)
    }
  }
  sign(north,20.43,.2,26.11,5.91,3.68)
  for(const [a,b,m] of [[7.95,17.32,1],[17.58,23.13,2],[40.87,53.33,1],[53.49,60.51,2]])
    sign(front,(a+b)*.5,a<30?1.755:1.857,6.965,b-a,.54,m,0x514331)
  // North forecourt, with a continuous return on the Qinian walk.
  north.box('paver',north.l*.5,2.62,.063,north.l,5.64,.14,0xb6a699,ground)
  const bevel=line(s,r[1],r[2],winding(r))
  bevel.box('paver',bevel.l/2,2.68,.062,bevel.l+3.83,5.56,.143,0xb6a699,ground)
  front.box('paver',front.l/2,2.71,.061,front.l+.24,5.62,.141,0xb6a699,ground)
  for(const [a,b] of [[.47,6.52],[10.1,13.09],[17.32,23.39],[29.27,30.22]]){
    north.box('stone',(a+b)/2,1.24,.204,b-a,1.63,.28,stone,'ground')
    north.box('plain',(a+b)/2,1.24,.484,b-a-.12,1.51,.66,0x576748,'green')
  }
  // Suspended entrance with split glazing, slender tension rods, bollards
  // and a ribbon of planting flanking the drop-off.
  for(const [u,w,d] of [[33.45,21.37,6.41],[102.74,17.78,5.54]]){
    const {box,pane,p}=front
    box('granite',u,d*.49,.19,w+2.77,d+.34,.18,ash,ground)
    box('anodized',u,d*.51,5.23,w,d,.31,iron,roof)
    box('metal',u,.18,5.23,w,.61,.43,bronze,roof)
    for(let j=-3;j<=3;j++){
      const v=u+j*1.89
      for(const t of [-1,1]){
        box('anodized',v+t*.92,.39,.39,.093,.27,3.03,bronze)
        box('metal',v+t*.12,.52,1.11,.053,.143,1.03,bronze)
      }
      box('anodized',v,.37,3.39,1.89,.32,.15,bronze)
      pane('hotelGlass',v,.29,.43,1.74,2.95,0xc7d2ce)
    }
    box('metal',u,d,5.12,w+.11,.27,.34,bronze,roof)
    for(let j=-3;j<=3;j++){
      const v=u+j*w*.14
      box('mirror',v,d*.51,5.56,w*.131,d*.88,.046,0x716267,roof)
      box('lit',v,d*.83,5.14,.29,.31,.122,0xffe4a2)
      box('metal',v-w*.069,d*.51,5.11,.079,d-.15,.14,bronze)
      if(j%2===0)continue
      for(const t of [-1,1]){
        const x=v+t*.093
        s.quad('metal',[p(x,.47,8.99),p(x+.082,.47,8.99),p(x+.082,d*.89,5.58),p(x,d*.89,5.58)],iron,roof)
      }
      box('metal',v,d+.23,.38,.29,.31,.77,iron)
      box('metal',v,d+.23,1.1,.32,.32,.11,bronze)
    }
  }
  for(const [a,b] of [[.7,17.81],[47.1,58.2],[76.8,89.1],[116.77,137],[147.8,157.4]]){
    front.box('stone',(a+b)/2,1.46,.14,b-a,1.53,.41,stone,'ground')
    front.box('plain',(a+b)/2,1.46,.55,b-a-.21,1.31,.73,0x536a3d,'green')
  }
  for(const [a,b,H] of [[...r.slice(3,5),8.26],[...r.slice(4,6),8.26],[...r.slice(5,7),8.26],
      [r[6],q,8.26],[q,r[0],h],[r[3],q,h]]){
    const {box,pane,l}=line(s,a,b,winding(r)),n=Math.round(l/4.61),w=l/n
    box('stone',l/2,.14,6.84,l,.53,.65,cream)
    for(let j=0;j<n;j++){
      const u=(j+.5)*w
      pane('hotelGlass',u,.19,.69,w-.71,6.02,glass)
      box('granite',u-w/2,.17,.18,.56,.56,6.51,stone)
      for(let k=0;k<8&&H>9;k++){
        const y=8.41+k*3.32
        pane(j%9?'glass':'louver',u,.13,y,w*.67,2.01,glass)
        pane('metal',u,.16,y,.093,2.03,bronze)
        pane('stone',u,.21,y-.29,w*.74,.23,cream)
      }
    }
  }
  for(const [x,z,w,d] of [[19.14,1751.12,24.61,17.07],[20.44,1792.04,17.25,30.21],
      [22.64,1830.67,16.76,14.76],[17.36,1887.26,12.75,18.16]]){
    s.block('louver',x,z,h+.03,w,d,2.92,ash,roof,-.019)
    s.block('metal',x,z,h+2.95,w+.44,d+.57,.23,pale,roof,-.019)
  }
  for(const z of [1854.69,1871.17,1887.79])equipment(s,32.84,z,h+.06,6,PI/2-.022)
  for(const z of [1765.86,1783.24,1801.11])equipment(s,8.46,z,h+.06,5,PI/2-.022)
  // The Residence Club's timber terrace and its steel shade frames.
  s.block('plain',8.85,1832.71,h+.05,10.36,24.17,.12,0x99725b,roof,-.02)
  for(let j=0;j<46;j++)s.block('plain',8.86+(j-23)*.01,1821.07+j*.51,h+.18,10.24,.033,.013,0x735143,roof,-.02)
  for(const z of [1825.64,1837.26]){
    for(const i of [-1,1])for(const k of [-1,1])
      s.block('metal',8.24+i*3.44,z+k*3.17,h+.16,.18,.18,3.19,iron,roof)
    for(const i of [-1,1])s.block('metal',8.24,z+i*3.17,h+3.33,7.18,.22,.24,iron,roof)
    for(let j=0;j<=12;j++)s.block('metal',4.69+j*.59,z,h+3.52,.13,6.89,.18,iron,roof)
  }
  for(let j=0;j<=15;j++){
    const z=1818.93+1.86*j,x=3.53+j*.04
    s.block('anodized',x,z,h+.34,.066,.085,1.21,iron,roof)
    if(j<15)s.block('glass',x,z+.93,h+.43,.059,1.82,.99,0xb3d2cc,roof)
  }
  s.block('metal',3.81,1832.88,h+1.48,.105,28.01,.116,bronze,roof,-.021)
  s.extrude('granite',disk(29.75,1908.02,4.73),8.3,.59,metal,roof)
  s.cap('glass',disk(29.75,1908.02,4.35),8.93,glass,roof)
}
function apartments(s,id,h,n){
  const r=plans[id]
  const south=id===111?3:2,north=(south+2)%4
  publicWing(s,r,h,n,pale,[south,north],1)
  const e=line(s,r[south],r[(south+1)%4],winding(r)),l=e.l,count=Math.round(l/12.86),step=l/count
  const rear=line(s,r[north],r[(north+1)%4],winding(r)),bay=rear.l/count
  for(let j=0;j<count;j++){
    const u=(j+.5)*bay
    rear.box('stone',u,.42,.2,bay*.29,.92,h-.36,id===107||id===106?ash:stone)
    rear.box('metal',u,.45,h-.18,bay*.32,1.26,.27,metal,roof)
    rear.box('granite',u,1.23,2.84,bay*.33,2.69,.22,stone)
    rear.pane('darkGlass',u,1.02,.29,2.59,2.46,glass)
    for(let k=0;k<n;k++){
      const y=1.03+k*(h-.44)/n
      if(k){
        rear.pane('darkGlass',u,.98,y-.48,1.84,1.74,glass)
        rear.pane('metal',u,1.03,y+.31,1.84,.083,pale)
      }
      for(const f of [-1,1]){
        const x=u+f*bay*.319
        rear.pane('plain',x,.09,y-.07,2.23,1.83,iron)
        rear.pane('glass',x,.131,y,2.1,1.69,glass)
        rear.pane('metal',x,.171,y,.09,1.69,metal)
        rear.pane('metal',x,.171,y+1.12,2.1,.084,pale)
        if(k&&(j+k)%3===0)rear.box('louver',x+.33,.27,y-.59,.83,.46,.52,metal)
      }
    }
  }
  for(let j=0;j<count;j++){
    const u=(j+.5)*step
    e.box('stone',u,.57,.16,step*.57,1.36,h-.22,stone)
    for(let k=0;k<n;k++){
      const y=.98+k*(h-.46)/n
      for(const [v,t,w] of [[-.38,.11,.16],[-.136,1.29,.21],[.136,1.29,.21],[.38,.11,.16]]){
        e.pane('darkGlass',u+step*v,t,y,w*step,1.91,glass)
        e.pane('metal',u+step*v,t+.063,y,.087,1.91,pale)
      }
      e.box('granite',u,1.28,y-.27,step*.59,.54,.22,pale)
    }
    e.box('metal',u,.67,h-.26,step*.61,1.91,.44,metal,roof)
    e.box('stone',u,-12.1,h+.03,step*.46,4.91,2.29,ash,roof)
    e.box('metal',u,-12.1,h+2.32,step*.48,5.21,.19,metal,roof)
  }
}
function school(s){
  publicWing(s,plans[109],16.64,4,0xba9a83)
  publicWing(s,plans[47],5.14,1,stone)
  s.block('plain',91.13,1853.08,.17,35.52,78.31,.11,0xb06854,ground,.019)
  s.block('plain',91.13,1853.08,.28,24.77,58.17,.041,0x708379,ground,.019)
  for(const f of [-1,1]){
    for(let i=0;i<5;i++){
      const r=12.77+i*1.06
      s.block('plain',91.13+f*r,1853.08,.33,.085,42.26,.047,pale,ground)
      for(let j=0;j<22;j++){
        const a=j*PI/22,b=a+PI/22
        const p=(t,R)=>[91.13+R*cos(t),1853.08+f*(21.09+R*sin(t)),.379]
        s.face('plain',[p(a,r),p(b,r),p(b,r+.11),p(a,r+.11)],pale,ground)
      }
    }
    s.block('plain',91.12+f*7.51,1853.05,.33,.093,28.21,.04,pale,ground)
    s.block('plain',91.12,1853.05+f*14.11,.33,15.13,.11,.04,pale,ground)
  }
  s.block('plain',91.12,1853.05,.33,15.13,.11,.04,pale,ground)
}
export function buildWfNewWorld(ctx){
  const s=apmShop(ctx)
  hotel(s)
  school(s)
  for(const row of [[46,28.39,9],[106,29.84,9],[107,29.13,9],[111,31.13,10]])apartments(s,...row)
  for(const id of [44,45])publicWing(s,plans[id],12.61,4,ash)
  for(const id of [48,104,105,108,110,390,391,392,393,394,395,396])s.cap('plain',plans[id],.247,green,'green')
  for(const [x,z,w,d] of [[160.21,1773.62,131.32,25.28],[162.53,1838.74,90.11,34.37],[166.73,1898.49,99.73,27.29]])
    s.block('plain',x,z,.127,w,d,.09,green,'green',.028)
  for(const [x,z] of [[229.1,1776.04],[228.41,1893.58]]){
    s.extrude('paver',disk(x,z,11.96),.129,.15,stone,ground)
    s.extrude('granite',disk(x,z,7.64),.28,.44,ash,ground)
    s.cap('plain',disk(x,z,7.21),.74,z>1800?0x546e75:green,ground)
  }
  const trees=[]
  for(const z of [1773.41,1832.91,1849.76,1899.81])for(let i=0;i<8;i++){
    const x=122.44+12.11*i
    trees.push([...s.world(x,z+3.61*sin(i),.23),9.77+sin(i),3.46,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
