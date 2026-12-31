import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {dentalPlans as sites} from './wfDentalBounds.js'
import {line,winding,equipment} from './wfUnion.js'

// Beijing-3 June and December 2025, 1_1_-1 and 1_0_-1, OSM contributors.
// https://www.openstreetmap.org/way/476128749
// https://www.openstreetmap.org/way/476128750
// https://commons.wikimedia.org/wiki/File:Beijing_Lisheng_Sports_Store_20251002142710.jpg
// The opposite mall and the adjoining pavement are in wfWest.js.
// The photo shows the Lisheng corner. Shop graphics are illustrative. Heights,
// hidden elevations and the current stage of construction are not surveyed.
const {PI,cos,sin}=Math
const roof='roof',ground='ground',building='building'
const stone=0xb1a492,pale=0xd8d2c6,cream=0xe3dbc5,bronze=0xa58a64
const slate=0x676664,metal=0xb7bdb9,frame=0x434c50,ash=0x999796
const blue=0x81b4d2
function labels(s){
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=1024
  const c=canvas.getContext('2d')
  c.textAlign='center'
  c.textBaseline='middle'
  for(const [i,tone,label] of [[0,'#e3bd79','利生体育商厦'],[1,'#e3bd79','北　京'],
      [4,'#b52720','北京口腔医院'],[5,'#303333','中国银行  BANK OF CHINA']]){
    c.fillStyle=tone
    c.font='bold 174px "Noto Sans CJK SC",sans-serif'
    c.fillText(label,256+(i%2)*512,128+256*Math.floor(i/2),495)
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  s.material('unionText',new T.MeshBasicMaterial({side:T.DoubleSide,map,transparent:true,alphaTest:.2,depthWrite:false}))
}

// These coloured panels share a geometric design, not a representation
// of the current tenants or advertising campaigns.
function panel(s,{pane,box,p},u,w,y,h,k){
  const palette=[[0x673740,0xc66e52,0xffcd9a],[0x203657,0x41578c,0xa5bdd2],
    [0xbb6446,0xe7a676,0x553434],[0x435651,0x83977c,0xe9d0a3],[0x774461,0xdf827f,0xe7c995]][k%5]
  box('anodized',u,.72,y,w+.28,.57,h+.23,frame)
  pane('lit',u,1.04,y+.11,w,h,palette[0])
  const q=(a,b,t=0)=>p(u+w*a,1.066+t,y+.11+h*b)
  const style=k%3
  if(style===0){
    s.face('lit',[q(-.49,.08),q(.29,.08),q(.43,.93),q(-.22,.93)],palette[1])
    s.face('lit',[q(-.46,.66,.02),q(.07,.27,.02),q(.39,.36,.02),q(-.21,.88,.02)],palette[2])
  }else if(style===1){
    for(let i=0;i<20;i++){
      const disk=j=>q(-.16+.23*cos(j*PI/10),.52+.39*sin(j*PI/10),.02)
      s.face('lit',[disk(i),disk(i+1),q(-.16,.52,.02)],palette[2])
    }
    for(let i=0;i<3;i++)pane('lit',u+w*(.08+i*.092),1.09,y+.19*h,w*.062,h*(.29+.09*i),palette[1])
  }else{
    for(let i=0;i<6;i++){
      const a=-.485+i*.143
      s.face('lit',[q(a,.14),q(a+.084,.14),q(a+.226,.92),q(a+.143,.92)],i%2?palette[2]:palette[1])
    }
  }
  for(let j=0;j<3;j++)pane('plain',u+w*.27,1.11,y+h*(.69+j*.081),w*(.24-.031*j),h*.034,cream)
}

function shops(e,n){
  const {l,box,pane}=e,w=l/n
  for(let j=0;j<n;j++){
    const u=(j+.5)*w
    box('stone',u-w*.5,.32,.18,.47,.74,4.73,stone)
    pane('glass',u,.17,.26,w-.19,4.24,0xe0d5bc)
    for(const k of [-1,0,1])box('anodized',u+k*w*.26,.32,.28,.09,.24,4.09,metal)
    pane('lit',u,.33,3.13,w-.44,.096,0xffd594)
    box('granite',u,.61,.17,w-.23,1.44,.19,ash,ground)
    if(j%3===0)for(const d of [-1,1])box('metal',u+d*.17,.5,1.15,.055,.12,1.29,bronze)
    else for(const d of [-1,1]){
      pane('plain',u+d*w*.25,.37,.59,w*.29,1.91,d>0?0x956546:0x846e57)
      pane('lit',u+d*w*.25,.41,2.35,w*.26,.07,0xffedd2)
    }
  }
  box('metal',l*.5,.89,4.12,l+.21,2.04,.38,frame)
  box('lit',l*.5,1.94,4.17,l,.11,.11,0xffd494)
}

// The east front has three distinct levels of shopfronts, poster
// cases and the taller central curtain wall with offset metal lettering.
// Baidu Maps 09002200121707101512046962M (2017-07-10) and
// 09002200121901271311124282K (2019-01-27). The 2025 photograph
// takes precedence for the foreground corner and its roofline.
function lisheng(s){
  const r=[...sites[907].slice(0,-1),[-44.81,-194.53],[-40.97,-198.58]],h=29.12
  s.extrude('stone',r,.11,h-.11,0xbfaead)
  s.cap('concrete',r,h+.05,ash)
  const C=[-44.81,-198.58]
  for(let i=0;i<r.length;i++){
    const f=line(s,r[i],r[(i+1)%r.length],winding(r))
    const {pane,box,l,signboard}=f,street=i===3||i===5
    if(i===4)continue
    const count=Math.max(2,Math.round(l/5.58)),w=l/count
    if(street){
      shops(f,Math.round(l/4.35))
      const n=i===5?3:5
      for(let j=0;j<n;j++)panel(s,f,(j+.5)*l/n,l/n-.38,4.79,3.79,j+i+1)
      box('granite',l/2,.14,9.14,l,.56,.28,pale)
    }
    for(let j=0;j<count;j++){
      const u=(j+.5)*w
      if(i===5&&u<1.54||i===3&&u>l-1.54)continue
      for(let k=street?2:0;k<8;k++){
        const y=street?9.37+(k-2)*3.16:1.29+k*3.33
        if(i===5&&u>9&&u<l-8&&k<6)continue
        const W=w*(k===2?.59:.54)
        pane('plain',u,.048,y-.079,W+.17,1.79,slate)
        pane('glass',u,.082,y,W,1.61,0xc1cbe0)
        for(const d of [-1,1])pane('metal',u+d*W*.159,.12,y,.063,1.61,metal)
        if(k===2&&j%2===1)box('louver',u+.66,.38,y-.61,1.08,.76,.61,metal)
      }
    }
    if(i===5){
      const mid=l*.53
      box('anodized',mid,.13,8.99,17.84,.32,11.92,frame)
      // Corner mullions and the bevelled copper rim stand proud of the
      // brickwork. Narrow punched openings remain at both ends.
      for(const t of [-1,1]){
        box('anodized',mid+t*8.82,.44,8.93,.29,.84,12.14,0x5d4b42)
        box('metal',mid+t*8.68,.82,9.04,.094,.16,11.92,0xd0b68c)
        box('stone',mid+t*9.34,.24,8.93,.69,.59,12.1,0xb38472)
      }
      for(const y of [8.95,20.83]){
        box('metal',mid,.41,y,17.94,.94,.167,0x6a5249)
        box('lit',mid,.92,y+.044,17.81,.057,.056,0xffe0a6)
      }
      for(let k=0;k<6;k++){
        const y=9.14+k*3.16
        for(const t of [-1,1]){
          const W=t<0?mid-9.69:l-mid-9.69
          box('stone',mid+t*(9.69+W/2),.064,y,W,.27,.118,0xa27766)
        }
      }
      for(let j=-3;j<=3;j++){
        const a=mid+j*2.06
        box('metal',a,1.32,8.47,.087,1.54,.099,frame)
        box('metal',a,2.12,8.53,.46,.26,.21,slate)
        box('lit',a,1.965,8.57,.37,.065,.11,0xffe6ba)
      }
      pane('glass',mid,.34,9.19,17.41,11.43,0x8abbea)
      for(let j=-5;j<=5;j++)pane('metal',mid+j*1.49,.39,9.23,.089,11.33,frame)
      for(let j=1;j<5;j++)pane('metal',mid,.41,9.2+j*2.28,17.3,.079,frame)
      signboard(0,mid,.55,12.67,14.68,3.02)
      signboard(1,mid,.54,15.91,6.84,2.74)
    }
    box('granite',l/2,.16,h-.41,l,.64,.5,pale)
    box('anodized',l/2,-.69,h+.12,l,1.32,.68,frame,roof)
    box('glass',l/2,-.69,h+.8,l,1.28,1.19,blue,roof)
  }
  const angle=line(s,r[4],r[5],-1)
  shops(angle,2)
  panel(s,angle,angle.l/2,angle.l-.12,4.79,3.79,1)
  // A slender rounded glass stair breaks through the corner roofline.
  const p=(j,r,y)=>[C[0]+cos(PI*j/28)*r,C[1]+sin(PI*j/28)*r,y]
  for(let i=0;i<14;i++){
    s.band('glass',p(i,5.37,8.86),p(i+1,5.37,8.86),22.03,0x739ccd)
    s.band('anodized',p(i,5.39,8.86),p(i+.15,5.39,8.86),22.03,frame)
    for(let j=0;j<8;j++)s.band('anodized',p(i,5.41,8.91+3.1*j),p(i+1,5.41,8.91+3.1*j),.085,frame)
    s.face('metal',[p(i,5.39,30.91),p(i+1,5.39,30.91),[...C,30.91]],ash,roof)
  }
  s.block('concrete',-80.14,-215.77,29.19,13.54,17.31,3.13,ash,roof,-.016)
  s.block('stone',-80.14,-215.77,32.32,13.99,17.88,.16,pale,roof,-.016)
  for(let j=0;j<3;j++)equipment(s,-58.97,-226.6+j*3.55,29.27,4,-.016)
  equipment(s,-90.46,-207.44,29.29,3,PI/2)
}

function wings(s){
  for(const [id,h,n,c] of [[909,17.68,5,0xbdb6a8],[270,6.02,1,ash],
      [912,20.51,6,0xac9886],[1109,23.13,6,0xc3b8a8],[126,18.97,5,0xb2a18e],
      [267,17.63,5,0xaaa69b],[910,4.12,1,ash],[911,3.27,1,cream]]){
    const r=sites[id]
    s.extrude('stone',r,.08,h-.09,c)
    s.cap('concrete',r,h,id===126||id===267?0x66656a:id===911?0x607d90:0xb0aaa0)
    for(let i=0;i<r.length;i++){
      const {l,box,pane,signboard}=line(s,r[i],r[(i+1)%r.length],winding(r))
      const hospital=id===909,bank=id===1109,front=hospital&&i===6||bank&&i===2
      const count=Math.max(1,Math.round(l/(hospital?3.15:bank?4.47:3.54))),w=l/count
      box('stone',l*.5,.11,h-.18,l,.43,.64,c,roof)
      if(l<2.51)continue
      box('granite',l*.5,.07,.18,l,.22,.72,ash)
      for(let k=0;k<n;k++){
        const y=1.23+k*(h-.72)/n,H=Math.min((h-.56)/n-1.38,2.69)
        if(k&&(hospital||bank||id===912))box('stone',l/2,.14,y-.87,l,.4,.27,pale)
        for(let j=0;j<count;j++){
          const u=(j+.5)*w,W=w*(bank?.78:hospital?.73:.59)
          if(!k&&front&&Math.abs(u-l*.5)<5.9)continue
          pane('plain',u,.077,y-.11,W+.14,H+.22,frame)
          pane('glass',u,.106,y,W,H,(k+j)%5?0xc6d4d9:0xe1ccb6)
          pane('anodized',u,.15,y,.065,H,metal)
          pane('anodized',u,.17,y+.69*H,W,.084,metal)
          box('granite',u,.08,y-.19,W+.22,.48,.13,bank?stone:pale)
          if(k>0&&!bank&&!hospital&&(j+2*k)%5===0)
            box('louver',u+.45,.36,y-.62,.93,.67,.53,metal)
          if(bank&&k===0)box('granite',j*w,.32,.27,.53,.72,h-.34,cream)
        }
      }
      if(front){
        const u=l*.5
        box('granite',u,.43,.17,12.11,1.26,3.78,slate)
        for(let j=-3;j<=3;j++)pane('glass',u+1.62*j,1.11,.36,1.54,3.18,blue)
        for(let j=0;j<3;j++)box('granite',u,1.83,.18+j*.11,13.26-j*.29,3.72-j*.63,.11,pale,ground)
        box('anodized',u,2.06,3.57,14.46,4.31,.52,bank?bronze:metal)
        box('stone',u,4.12,3.64,14.62,.36,1.57,pale)
        signboard(hospital?4:5,u,4.35,3.71,11.43,1.51)
        for(const t of [-1,1])box('stone',u+t*6.21,3.43,.29,.55,.58,3.33,pale)
      }
    }
  }
  s.block('concrete',-153.94,-215.31,17.76,8.68,12.27,2.67,ash,roof)
  s.block('granite',-153.94,-215.31,20.43,8.91,12.63,.18,pale,roof)
  equipment(s,-154.12,-231.62,17.8,2)
  s.block('plain',-122.75,-112.07,23.14,11.76,7.65,.89,0x748895,roof)
  for(let i=-3;i<=3;i++)s.block('metal',-122.75+1.63*i,-112.07,24.04,.093,7.74,.14,metal,roof)
  equipment(s,-137.56,-115.3,23.22,3,PI/2)
  equipment(s,-108.17,-122,23.22,2)
  s.block('concrete',-122.64,-166.62,20.52,14.84,6.1,2.46,ash,roof,.053)
  s.block('anodized',-122.64,-166.62,22.98,15.23,6.27,.16,metal,roof,.053)
  for(const [x,z,w,d,h,c,a] of [[-203.74,-101.18,32.34,6.78,4.6,0xa44f32,.021],
      [-204.11,-108.89,31.48,6.04,4.12,slate,.021],[-205.42,-119.15,27.12,7.8,4.19,ash,.021],
      [-170.12,-130.36,25.01,7.12,4.24,0x8e918e,.009],[-165.11,-101.23,24.03,12.19,5.71,0xc6cac0,.021],
      [-165.69,-113.72,22.74,8.46,4.86,0xb4b1a5,.021]]){
    s.block('stone',x,z,.21,w,d,h-.21,stone,building,a)
    const e=line(s,[x-w/2,z+d/2-w*a/2],[x+w/2,z+d/2+w*a/2],-1)
    const n=Math.round(w/3.47)
    for(let j=0;j<n;j++){
      const u=(j+.5)*w/n
      e.box('anodized',u,.12,.24,w/n-.24,.31,3.08,frame)
      e.pane('glass',u,.32,.49,w/n-.41,2.53,0xf4e8cd)
      e.box('ceramic',u,.4,3.29,w/n-.19,.46,.66,j%2?0x734637:0x694a3f)
      e.pane('lit',u,.66,3.56,w/n-.56,.094,0xffda9b)
    }
    for(const t of [-1,1]){
      const p=(j,k)=>[x+j,z+a*j+t*k*(d*.5+.53),h+1.29*(1-k)]
      const u=w/2+.32
      s.face('ceramic',[p(-u,0),p(u,0),p(u,1),p(-u,1)],c,roof)
      s.face('stone',[p(t*u,0),p(t*u,1),[x+t*u,z+a*t*u,h]],ash)
      for(let j=-u;j<u-.2;j+=.41)
        s.face('ceramic',[p(j,0),p(j+.086,0),p(j+.086,.99),p(j,.99)].map(([X,Z,Y])=>[X,Z,Y+.053]),c===slate?ash:metal,roof)
    }
    s.block('ceramic',x,z,h+1.27,w+1.09,.36,.17,c,roof,a)
  }
  for(const id of [268,269,908]){
    s.extrude('stone',sites[id],.19,2.79,ash)
    s.cap('anodized',sites[id],3.03,slate)
  }
  // Thin surveyed strip against #126. The north edge belongs to a
  // planting bed, and is too narrow for an enclosed building.
  s.cap('plain',sites[266],.26,0x69765b,'green')
  s.block('paver',-144.69,-189.17,.137,38.31,7.39,.033,0xb7aa9b,ground)
}

function crane(s,x,z,h,a){
  const orange=0xdf9a35,steel=0x625345,c=cos(a),d=sin(a)
  const pt=(u,v,t)=>[x+u*c-v*d,z+u*d+v*c,h+t]
  const box=(u,v,t,w,D,H,col)=>s.block('anodized',...pt(u,v,t),w,D,H,col,building,a)
  const bar=(A,B,w,col)=>{
    const [X,Z,Y]=A,[U,V,W]=B
    s.face('anodized',[[X+w,Z,Y],[X-w,Z,Y],[U-w,V,W],[U+w,V,W]],col)
    s.face('anodized',[[X,Z+w,Y],[X,Z-w,Y],[U,V-w,W],[U,V+w,W]],col)
  }
  s.block('concrete',x,z,.32,5.1,5.1,.98,ash)
  for(const k of [-1,1])for(const t of [-1,1]){
    box(k*.91,t*.91,-h+1,.18,.18,h-.94,orange)
    for(let y=1;y<h-2;y+=2.4){
      bar(pt(k*.91,t*.91,y-h),pt(-k*.91,t*.91,y-h+2.4),.067,orange)
      bar(pt(k*.91,t*.91,y-h),pt(k*.91,-t*.91,y-h+2.4),.067,orange)
    }
  }
  box(0,0,-.25,4.24,4.61,.46,steel)
  box(1.48,1.48,.19,1.76,1.39,1.97,pale)
  s.block('darkGlass',...pt(1.54,1.51,.94),1.77,1.47,.94,blue,building,a)
  box(-9,0,.15,17.98,2.84,.82,orange)
  box(-15.94,0,-1.43,4.1,2.31,2.14,ash)
  for(const t of [-1,1]){
    box(26,1.03*t,.15,52.21,.19,.18,orange)
    bar(pt(t*2,0,.17),pt(0,0,7.15),.11,orange)
    bar(pt(0,0,7.15),pt(t>0?41:-16,0,.86),.054,steel)
    for(let i=0;i<26;i++){
      bar(pt(i*2,t,0),pt(i*2+1,0,1.49),.073,orange)
      bar(pt(i*2+1,0,1.49),pt(i*2+2,t,0),.073,orange)
    }
  }
  box(26,0,1.44,52,.18,.15,orange)
  box(32,0,-8,.071,.071,8.21,steel)
  box(32,0,-8.42,.36,.44,.77,orange)
}

function worksite(s){
  // Construction was already visible in June 2025. Preserve the
  // enclosing hoarding, the central works and the strip on the west.
  // The renderer has a continuous city ground plane, so the below-grade
  // excavation uses a dark base beneath positive-height retaining walls.
  const outer=[[-194.88,-402.12],[-41.54,-397.63],[-43.19,-250.83],[-143.27,-252.72],
    [-146.31,-256.91],[-194.69,-258.22]]
  s.cap('concrete',outer,.202,0xbba994,ground)
  for(let i=0;i<outer.length;i++){
    const {l,box}=line(s,outer[i],outer[(i+1)%outer.length])
    box('metal',l*.5,0,.22,l,.28,3.11,0x64827c,'wall')
    box('anodized',l*.5,0,3.33,l,.43,.15,cream,'wall')
    for(let j=0;j<l;j+=4.27)box('metal',j,0,.22,.13,.42,3.24,metal,'wall')
  }
  s.block('plain',-118.32,-329.29,.23,68.84,87.12,.18,0x544c41,ground,.019)
  for(const [x,z,w,d] of [[-117.83,-374.11,76.54,6.21],[-151.49,-328.95,4.65,87.75],
      [-85.27,-327.61,4.93,88.43],[-119.26,-286.48,71.59,5.97]]){
    s.block('concrete',x,z,.42,w,d,1.18,ash,ground,.019)
    s.block('concrete',x,z,1.6,w*.98,d*.97,.16,cream,ground,.019)
  }
  for(const [x,z,w,d,h] of [[-137.41,-351.51,14.76,21.58,4.16],[-114.65,-316.47,21.37,32.28,5.57],
      [-121.25,-357.47,18.16,10.92,3.66],[-179.86,-327.27,9.56,67.68,2.61]]){
    s.block('concrete',x,z,.42,w,d,h,ash,building,.019)
    s.block('stone',x,z,h+.42,w+.24,d+.25,.21,stone,roof,.019)
    for(let j=0;j<Math.floor(w/5);j++)for(let k=0;k<Math.floor(d/5);k++)
      s.block('concrete',x+2.61+5*j-w*.5,z+2.61+5*k-d*.5,h+.63,.81,.81,1.52,ash)
  }
  for(let i=0;i<14;i++)
    s.block('concrete',-139.42,-340.25+i*2.81,.43,17.43,.73,.92,metal)
  for(let i=0;i<12;i++)for(const x of [-167,-69,-56]){
    const z=-387.22+10.49*i
    s.block('granite',x,z,.23,2.67,2.71,.63,ash,ground)
    s.block('concrete',x,z,.86,1.44,1.46,.46,stone,ground)
  }
  // East and north access tracks, stacks of shoring and staging cabins.
  for(const [x,z,w,d] of [[-50.61,-326.17,8.54,126.28],[-121.19,-389.12,126.56,6.81],[-186.13,-321.84,6.42,107.31]])
    s.block('concrete',x,z,.22,w,d,.053,0x968979,ground)
  for(let j=0;j<7;j++){
    s.block('metal',-137.9+9.71*j,-391.48,.31,9.37,4.58,2.73,0x9fabaf)
    s.block('anodized',-137.9+9.71*j,-391.48,3.04,9.59,4.84,.16,0x718ea1,roof)
    s.block('glass',-137.9+9.71*j,-389.14,1.32,6.67,.17,1.22,blue)
  }
  for(let i=0;i<4;i++)for(let j=0;j<8;j++)
    s.block('anodized',-137.7+i*15.06,-270.34+j*.43,.22,11.47,.37,.41,0x8f5f44)
  crane(s,-96.22,-372.68,38.16,.861)
  crane(s,-106.84,-310.54,30.29,.839)
}

export function buildWfDental(ctx){
  const s=apmShop(ctx)
  labels(s)
  wings(s)
  lisheng(s)
  worksite(s)
  const trees=[]
  for(const [x,z,h,r] of [[-139.17,-236.31,10.04,4.68],[-132.45,-228.06,8.7,4.11],[-138.01,-208.89,10.35,4.28],
    [-135.13,-197.71,9.64,3.96],[-164.36,-182.13,8.63,3.53],[-178.63,-155.26,8.84,4.34],
    [-197.03,-156.48,7.22,3.73],[-158.66,-129.45,6.92,3.24],[-149.47,-88.1,8.89,4.27]]){
    s.block('plain',x,z,.17,r*1.34,r*1.26,.071,0x64794e,'green')
    trees.push([...s.world(x,z,.24),h,r,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
