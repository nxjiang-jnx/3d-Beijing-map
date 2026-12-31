import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {legationSites as plans,capitalAtrium} from './wfLegationBounds.js'
import {line,winding,equipment} from './wfUnion.js'
import {publicWing,gardenHip} from './wfChangAn.js'

// Former French Legation and the west half of Dongjiaomin Xiang.
// https://commons.wikimedia.org/wiki/File:15_Dongjiaomin_Alley_(Former_French_Embassy_in_China)_20240527.jpg
// https://www.openstreetmap.org/way/368736548
// https://www.openstreetmap.org/way/478326330
// https://www.openstreetmap.org/way/1456261874
// Beijing-3 June and December 2025. The gate, walled garden and
// south-facing main range are separate. Widths are read from the
// source polygons. Heights, decorative carving and structural bays
// are estimated, especially where tree crowns hide the buildings.
const {PI,cos,sin}=Math
const ash=0xa8a097,pale=0xddd4c5,stone=0xb7a893,grey=0x888582,dark=0x545759
const slate=0x716862,green=0x647953,brick=0x923e36,iron=0x383c3c
const steel=0x979da2,glass=0xc0c9c9,ground='ground',roof='roof',wall='wall'
function disk(x,z,r,n=16){
  return Array.from({length:n},(_,i)=>[x+r*cos(i*2*PI/n),z+r*sin(i*2*PI/n)])
}
function lion(s,x,z,f){
  s.block('granite',x,z,.18,1.33,1.22,.54,grey,wall)
  s.block('stone',x,z,.72,1.47,1.32,.14,stone,wall)
  for(const [t,h,r,d] of [[-.21,.86,.416,.39],[-.08,1.24,.34,.22],[.14,1.44,.36,.37],[.34,1.51,.22,.15]])
    s.extrude('stone',disk(x,z+t,r,10),h,d,grey,wall)
  for(const t of [-1,1]){
    s.block('stone',x+.22*t,z+.34,.85,.17,.21,.58,grey,wall)
    s.block('stone',x+.22*t,z+.43,.86,.24,.28,.14,stone,wall)
    s.block('stone',x+.15*t,z+.49,1.65,.07,.081,.061,dark,wall)
    s.block('stone',x+.24*t,z+.07,1.77,.15,.18,.17,grey,wall)
  }
  s.extrude('stone',disk(x+f*.41,z+.35,.154),.88,.23,ash,wall)
}

function gate(s){
  const x=-102.51,z=1329.41,r=1.84,cy=3.62
  const e=line(s,[x-4.58,z],[x+4.58,z],-1),u=e.l/2
  const p=(t,R,d)=>e.p(u+R*cos(t),d,cy+R*.87*sin(t))
  for(let i=0;i<28;i++){
    const t=i*PI/28,T=t+PI/28
    const a=(t,d)=>e.p(u+r*cos(t),d,6.88)
    s.face('stone',[p(t,r,0),p(T,r,0),a(T,0),a(t,0)],grey,wall)
    s.face('stone',[p(T,r,-2.81),p(t,r,-2.81),a(t,-2.81),a(T,-2.81)],grey,wall)
    s.face('stone',[p(t,r,0),p(t,r,-2.81),p(T,r,-2.81),p(T,r,0)],stone,wall)
    s.face('ceramic',[p(t,r,-.32),p(T,r,-.32),e.p(u,-.32,cy)],brick,wall)
    for(const [R,d,c] of [[r,.14,dark],[r+.13,.21,grey],[r+.26,.29,pale]])
      s.face('granite',[p(t,R,d),p(T,R,d),p(T,R+.137,d),p(t,R+.137,d)],c,wall)
  }
  for(const f of [-1,1]){
    const U=u+f*3.21
    e.box('stone',U,-1.405,.15,2.74,2.81,6.73,grey,wall)
    e.box('granite',U,.02,.16,2.74,.47,.81,ash,wall)
    e.box('granite',U,.12,3.54,2.76,.61,.26,stone,wall)
    e.box('stone',u+f*4.28,.18,.29,.48,.47,6.78,grey,wall)
    e.box('ceramic',u+f*1.72,-.52,.24,.22,.57,3.41,brick,wall)
    s.extrude('granite',disk(x+2.27*f,z+.13,.27),.76,2.87,stone,wall)
    e.box('metal',U,.24,2.19,.31,.47,.82,iron,wall)
    e.box('lit',U,.49,2.27,.19,.07,.57,pale,wall)
    lion(s,x+f*5.67,z+1.06,f)
    const a=x+f*4.59,X=f>0?-43.18:-161.45,L=Math.abs(X-a)
    e.box('stone',u+f*(4.59+L*.5),-1.87,.17,L,.44,2.63,stone,wall)
    e.box('ceramic',u+f*(4.59+L*.5),-1.87,2.8,L+.16,.82,.32,slate,roof)
    for(let j=0;j<L/2;j++)e.box('stone',u+f*(4.67+j*2),-1.65,2.41,.19,.31,.43,grey,wall)
  }
  e.box('granite',u,-1.32,6.11,9.36,3.25,.41,dark,wall)
  e.box('stone',u,-1.32,6.54,9.68,3.59,.23,ash,wall)
  e.box('concrete',u,-1.33,6.89,9.47,3.28,.25,grey,roof)
  for(let j=-6;j<=6;j++){
    e.box('metal',u+j*.27,.38,.21,.039,.077,1.16,steel,wall)
    if(j<6)for(const f of [-1,1]){
      const U=u+j*.27+.135
      s.face('metal',[e.p(U-.135,.41,.82-f*.34),e.p(U+.135,.41,.82+f*.34),
        e.p(U+.135,.41,.89+f*.34),e.p(U-.135,.41,.89-f*.34)],iron,wall)
    }
  }
  s.extrude('stone',plans[163],.18,2.76,grey)
  s.cap('metal',plans[163],2.97,slate,roof)
  s.extrude('stone',plans[164],.17,2.81,grey)
  s.cap('ceramic',plans[164],3.01,slate,roof)
  s.block('paver',x,1331.71,.14,16.91,8.41,.086,0xada391,ground)
}
function estate(s){
  publicWing(s,plans[229],10.59,2,pale)
  for(const row of [
    [-103.09,1165.12,80.33,25.02,10.64,4.53,stone,-.023],
    [-131.73,1145.93,23.29,16.47,10.67,3.94,stone,PI/2-.014],
    [-72.17,1143.51,22.87,15.93,10.7,3.17,stone,PI/2-.021],
    [-102.58,1176.81,25.71,16.49,10.76,4.61,stone,-.019]])gardenHip(s,...row)
  for(const f of [-1,1]){
    const x=-102.54+f*11.28
    for(let k=0;k<3;k++)s.extrude('granite',disk(x-f*3.91*k,1185.83,.44),.42,9.98,stone)
  }
  for(let i=0;i<6;i++)s.block('granite',-102.59,1187.29-.21*i,.16+i*.115,25.79-i*.49,5.61-i*.42,.12,stone,ground)
  s.block('plain',-103.03,1255.76,.132,59.68,135.54,.074,green,'green')
  s.block('paver',-102.47,1256.34,.209,5.16,143.41,.048,0xb7a898,ground)
  s.block('paver',-102.52,1214.88,.206,62.27,4.18,.046,0xb5a490,ground)
  s.extrude('granite',disk(-102.49,1214.91,7.83,36),.225,.11,stone,ground)
  s.extrude('stone',disk(-102.49,1214.91,4.87,36),.335,.61,grey,ground)
  s.cap('plain',disk(-102.49,1214.91,4.53,36),.96,green,'green')
  gate(s)
}
// A has three radial wings and a high hexagonal core. In the winter
// image their caps move about 22 m relative to the June image, while
// the podium moves only a few metres. A's 14th and 16th floors are
// documented by the hotel's own room guide. Roof elevations are estimates.
// http://www.capitalhotel.com.cn/about/index.html
// http://www.capitalhotel.com.cn/rooms/index.html
// http://www.capitalhotel.com.cn/img/img6.jpg
// https://commons.wikimedia.org/wiki/File:Capital_Hotel_(20200907145737).jpg
function hotelSign(s,e){
  const canvas=document.createElement('canvas')
  canvas.width=512;canvas.height=2048
  const g=canvas.getContext('2d')
  g.textAlign='center';g.textBaseline='middle'
  g.fillStyle='#41492b'
  g.font='bold 317px "Noto Sans CJK SC",sans-serif'
  for(const [i,v] of Array.from('首都宾馆').entries())g.fillText(v,312,253+511*i,358)
  g.fillStyle='#28282a'
  g.font='bold 103px Georgia,serif'
  for(const [i,v] of Array.from('CAPITAL HOTEL').entries())g.fillText(v,78,119+i*153,133)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const material=new T.MeshBasicMaterial({map,transparent:true,alphaTest:.16,side:T.DoubleSide,depthWrite:false})
  material.name='首都宾馆 A 座'
  s.material('capitalName',material)
  const u=e.l/2,p=(v,h,d=.29)=>e.p(u+v,d,h)
  s.face('capitalName',[p(2.78,36.18),p(-2.78,36.18),p(-2.78,53.66),p(2.78,53.66)],
    0xffffff,'building',[[0,0],[1,0],[1,1],[0,1]])
  for(const r of [2.09,1.33]){
    const hex=Array.from({length:6},(_,i)=>p(r*sin(i*PI/3),56.77+r*cos(i*PI/3),r>2?.29:.31))
    s.face('metal',hex,r>2?0x9b995b:0x626b59,'building')
  }
}
function guestFloors(s,r,base,n,panels,nameEdge=-1){
  const pitch=3.24,h=base+n*pitch+1.37
  const skin=0xd2d1cd,seal=0x505863,sign=winding(r)
  s.extrude('metal',r,base,h-base-.04,skin)
  s.cap('metal',r,h,0x918f89,roof)
  for(let i=0;i<r.length;i++){
    const e=line(s,r[i],r[(i+1)%r.length],sign),{l,box,pane}=e
    box('metal',l/2,.09,h-.37,l+.27,.39,.63,skin,roof)
    if(panels.includes(i)){
      for(const f of [-1,1])pane('darkGlass',l/2+f*l*.414,.131,base+.06,l*.172,h-base-.54,glass)
      for(const f of [-1,1])pane('metal',l/2+f*l*.14,.126,base+.07,.047,h-base-.53,seal)
      if(i===nameEdge)hotelSign(s,e)
    }else{
      const bays=Math.max(1,Math.round(l/1.84))
      for(let k=0;k<n;k++){
        const y=base+.52+pitch*k
        pane('plain',l/2,.053,y,l,1.82,iron)
        pane('darkGlass',l/2,.111,y+.121,l-.13,1.58,0x8d9eb3)
        for(let j=1;j<bays;j++)pane('metal',l*j/bays,.14,y+.09,.069,1.64,seal)
        if(k<n-1)pane('metal',l/2,.092,y+2.54,l,.042,0x8b8d91)
      }
    }
    for(let j=1;j<l/3.49;j++)pane('metal',j*3.49,.038,base+.03,.045,h-base-.5,grey)
  }
  return h
}
function capTower(s,x,z,h,R,tall){
  const grey=0xbebeb9
  if(tall){
    s.extrude('metal',disk(x,z,R+.61,6),h+.03,6.17,grey)
    for(let i=0;i<6;i++){
      const r=disk(x,z,R+.61,6),e=line(s,r[i],r[(i+1)%6])
      e.pane('darkGlass',e.l*.5,.06,h+.12,1.71,6.04,glass)
    }
    h+=6.2
  }
  s.extrude('louver',disk(x,z,R-.63,6),h+.01,2.19,iron,roof)
  s.extrude('metal',disk(x,z,R,6),h+2.2,4.21,grey,roof)
  s.extrude('metal',disk(x,z,R+.06,6),h+6.41,.27,pale,roof)
  for(let i=0;i<6;i++){
    const r=disk(x,z,R,6),e=line(s,r[i],r[(i+1)%6])
    for(const f of [-1,0,1])e.pane('metal',e.l*(.5+.29*f),.048,h+2.25,.047,4.11,slate,roof)
    s.face('metal',[[...r[i],h+6.73],[...r[(i+1)%6],h+6.73],[x,z,h+7.31]],i%2?grey:pale,roof)
  }
  s.block('metal',x,z,h+7.22,.16,.16,tall?2.88:.86,steel,roof)
}
function hotel(s){
  const r=plans[586],h=10.31
  s.extrude('stone',r,.16,h-.18,0xa28e7e,'building',[capitalAtrium])
  s.cap('concrete',r,h,slate,roof,[capitalAtrium])
  for(const a of [r,capitalAtrium]){
    const sign=winding(a)*(a===r?1:-1)
    for(let i=0;i<a.length;i++){
      const e=line(s,a[i],a[(i+1)%a.length],sign),{l,box,pane}=e
      box('metal',l/2,.18,h-.62,l+.58,1.18,.84,pale,roof)
      pane('darkGlass',l/2,.091,.76,l-.04,7.72,glass)
      box('metal',l/2,.18,4.86,l,.59,.32,steel)
      const n=Math.max(1,Math.round(l/3.25))
      for(let j=0;j<n;j++)box('granite',(j+.5)*l/n,.19,.23,.33,.54,9.52,stone)
    }
  }
  const A=[[-304.94,1379.12],[-315.72,1363.29],[-310.62,1353.14],[-299.62,1352.42],
    [-289.04,1369.81],[-267.59,1369.14],[-260.32,1381.73],[-266.23,1393.23],
    [-286.58,1393.69],[-298.1,1420.65],[-305.13,1421.69],[-316.19,1400.37]]
  const B=[[-234.51,1459.82],[-229.22,1451.01],[-164.12,1449.81],
    [-156.69,1457.31],[-160.87,1466.26],[-229.7,1468.91]]
  const a=guestFloors(s,A,h+.01,15,[1,2,5,6,9,10],9)
  const b=guestFloors(s,B,h+.02,10,[0,2,3,5])
  for(const [x,z,R,t] of [[-292.46,1381.78,7.36,true],[-268.16,1381.16,7.01,false],
      [-305.59,1408.31,7.34,false]])capTower(s,x,z,a,R,t)
  capTower(s,-202.41,1459.87,b,8.24,false)
  // Small hexagonal pavilion and roof plant at the north of the garden.
  const upper=[[-249.04,1367.21],[-246.21,1361.21],[-184.13,1359.72],[-176.88,1370.54],
    [-182.33,1382.43],[-196.83,1382.93],[-200.44,1378.27],[-244.16,1379.18]]
  const c=guestFloors(s,upper,h+.018,3,[0,2,3,5])
  capTower(s,-186.82,1371.04,c,6.8,false)
  for(const x of [-239.12,-216.82,-206.23])equipment(s,x,1369.83,c+.07,3)
  const tennis=[[-220.03,1433.33],[-213.49,1421.63],[-183.77,1420.16],
    [-178.94,1427.4],[-166.19,1448.32],[-228.34,1449.25]]
  s.cap('plain',tennis,h+.08,0x557165,roof)
  for(let j=0;j<tennis.length;j++){
    const e=line(s,tennis[j],tennis[(j+1)%tennis.length])
    e.box('metal',e.l/2,0,h+.07,e.l,.34,.59,ash,roof)
    for(let k=0;k<Math.ceil(e.l/5);k++)e.box('metal',k*5,0,h+.66,.091,.092,2.41,steel,roof)
  }
  for(const f of [-1,1]){
    s.block('plain',-199.99+f*12.26,1435.81,h+.16,.13,11.61,.045,pale,roof)
    s.block('plain',-199.99,1435.81+f*5.79,h+.16,24.59,.13,.045,pale,roof)
  }
  s.block('metal',-199.99,1435.81,h+.14,.08,12.28,.91,grey,roof)
  // Courtyard planting occupies the OSM hole. No podium crosses it.
  s.cap('plain',capitalAtrium,.231,green,'green')
  const pond=[[-217.51,1398.71],[-214.61,1392.23],[-208.61,1391.32],[-204.57,1397.91],
    [-196.11,1400.72],[-199.87,1406.51],[-209.11,1404.73]]
  s.cap('plain',pond,.281,0x507477,ground)
  s.block('paver',-206.83,1399.43,.37,15.87,1.41,.32,stone,ground,-1.17)
  gardenHip(s,-197.71,1412.31,6.41,6.21,3.51,1.79,slate)
  for(const f of [-1,1])for(const t of [-1,1])s.block('stone',-197.71+f*2.51,1412.31+t*2.42,.23,.26,.26,3.31,stone)
  // Square pyramids form the roof lantern over the lobby.
  s.block('granite',-272.21,1405.79,h+.04,24.18,13.71,.51,stone,roof,-.017)
  for(let i=0;i<9;i++)for(let j=0;j<5;j++){
    const x=-282.62+2.6*i+.047*j,z=1400.67+2.59*j-.046*i
    for(let k=0;k<4;k++){
      const p=t=>[x+1.26*(t===1||t===2?1:-1),z+1.26*(t>=2?1:-1),h+.56]
      s.face('glass',[p(k),p((k+1)%4),[x,z,h+1.51]],k%2?0xabc2c3:0x879fa6,roof)
    }
  }
  const e=line(s,r[12],r[13],winding(r))
  e.box('metal',e.l/2,2.77,7.49,26.44,6.88,1.82,0xe6ddce,roof)
  e.box('metal',e.l/2,2.14,9.31,25.17,5.81,.52,ash,roof)
  e.box('metal',e.l/2,2.74,7.19,26.27,6.79,.3,iron,roof)
  for(const f of [-1,1])e.box('granite',e.l/2+f*10.66,4.17,.28,1.37,1.41,6.94,stone)
  e.box('metal',e.l/2,.88,.26,14.31,1.33,5.23,stone)
  for(let i=-3;i<=3;i++)e.pane('darkGlass',e.l/2+i*1.95,1.601,.36,1.81,4.92,glass)
  e.box('paver',e.l/2,5.99,.17,29.68,14.31,.123,ash,ground)
  s.block('paver',-273.51,1458.77,.127,17.51,26.2,.126,stone,ground)
  s.block('paver',-273.57,1445.16,.13,11.39,7.71,.109,stone,ground)
  // Forecourt continues beyond the owning cell. gardens7/0_1 #271
  // is the central paved island, 1_1 #278 is the small eastern apron.
  s.block('granite',-272.97,1460.51,.26,12.46,14.02,.19,grey,ground)
  s.block('paver',-272.97,1460.51,.45,9.28,10.72,.13,stone,ground)
  s.block('granite',-272.97,1460.51,.58,3.34,3.53,.82,pale,ground)
  for(let i=0;i<3;i++){
    const a=i*2*PI/3,A=a+2*PI/3
    const p=t=>[-272.97+1.51*cos(t),1460.51+1.51*sin(t),1.4]
    s.face('metal',[p(a),p(A),[-272.97,1460.51,4.36]],i?steel:pale,wall)
  }
  for(const f of [-1,1]){
    s.block('plain',-273.51+f*10.25,1457.58,.157,3.02,24.65,.25,green,'green')
    s.block('granite',-273.51+f*10.25,1457.58,.137,3.71,25.13,.16,ash,ground)
  }
  s.block('paver',-243.71,1465.27,.145,9.48,18.01,.086,ash,ground,-.061)
  s.block('plain',-249.04,1465.58,.15,1.17,18.93,.39,green,'green',-.06)
  s.block('plain',-243.91,1455.56,.16,11.33,1.12,.39,green,'green',-.06)
}
function surrounding(s){
  const greenIds=[146,157,165,166,214,215,216,218,233,241,244,281,282,284,286]
  const hips=new Set([148,149,150,151,152,153,154,155,156,158,159,160,162,230,231,232,239,279,280,283,287])
  const heights={144:18.89,145:14.73,147:11.04,148:10.62,149:10.72,150:10.73,151:10.16,152:9.77,
    153:10.28,154:9.76,155:11.21,156:9.46,158:9.12,159:8.39,160:8.27,162:9.56,230:5.81,
    231:10.34,232:4.03,234:17.56,235:22.29,236:9.87,237:18.73,238:13.98,239:4.36,240:13.71,
    279:4.43,280:9.91,283:13.87,287:10.39}
  for(const id of greenIds)s.cap('plain',plans[id],.229,green,'green')
  for(const [key,h] of Object.entries(heights)){
    const id=+key,r=plans[id]
    publicWing(s,r,h,Math.max(1,Math.round(h/(hips.has(id)?4.16:3.51))),id>230?0xc1b29f:stone,[],id%3===1?1:0)
    if(hips.has(id)){
      const xs=r.map(p=>p[0]),zs=r.map(p=>p[1])
      const x=Math.min(...xs),X=Math.max(...xs),z=Math.min(...zs),Z=Math.max(...zs)
      const w=X-x,d=Z-z
      const angle=id===230?-.161:id===151?PI/2+.008:w>d?0:PI/2
      gardenHip(s,(x+X)/2,(z+Z)/2,Math.max(w,d)+.51,Math.min(w,d)+.32,h+.07,
        Math.min(3.56,Math.min(w,d)*.19),id===239?0x566476:id<156?slate:0x857c6e,angle)
    }
  }
  for(const [x,z,h,n,a=0] of [[-80.88,1036.52,22.32,4],[-81.41,995.49,22.33,5,PI/2],
      [-115.36,1037.24,17.6,3,PI/2],[-115.22,1090.13,22.34,4],[-158.43,1036.19,18.76,4],
      [-170.56,964.72,14.03,4],[-87.13,1439.36,18.98,6]])equipment(s,x,z,h,n,a)
  for(const [x,z,w,d] of [[-170.29,1067.27,48.38,14.94],[-113.78,1065.78,22.08,8.97],
    [-137.16,1008.05,78.98,6.74],[-53.34,1051.63,5.21,77.23],[-206.11,1238.24,61.73,4.74]])
    s.block('paver',x,z,.16,w,d,.069,0xad9f8a,ground)
}

export function buildWfLegation(ctx){
  const s=apmShop(ctx)
  estate(s)
  hotel(s)
  surrounding(s)
  const trees=[]
  for(const [x,z] of [[-123,1202],[-79,1194],[-124,1228],[-114,1221],[-122,1242],[-77,1233],
    [-80,1254],[-87,1239],[-119,1256],[-124,1272],[-90,1265],[-79,1279],[-123,1288],
    [-112,1297],[-124,1312],[-91,1308],[-76,1319],[-72,1293],[-63,1340],[-85,1368],
    [-106,1391],[-151,1339],[-188,1332],[-141,1214],[-152,1196],[-171,1159],[-218,1149],
    [-203,1110],[-212,1178],[-224,1108],[-239,1269],[-173,1203],[-177,997],[-159,993],
    [-137,968],[-97,969],[-121,1359],[-49,1014],[-43,986],[-46,1133],[-47,1191],
    [-221.83,1394.56],[-215.31,1389.46],[-210.41,1410.56],[-201.41,1393.61],[-189.45,1407.23]]){
    const r=3.64+1.78*(1+sin(x-z))*.5
    trees.push([...s.world(x,z,.22),2.94+r*1.98,r,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
