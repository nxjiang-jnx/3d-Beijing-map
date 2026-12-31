import {apmShop} from './apmSurface.js'
import {michaelSites as plans} from './wfMichaelBounds.js'
import {publicWing,gardenHip} from './wfChangAn.js'
import {line,equipment} from './wfUnion.js'

// St Michael's, Dongjiaomin Xiang. The photographs show two separate
// pointed entrances, the high central relief, paired louvres and an
// octagonal lantern below each spire. No interior is modelled.
// https://commons.wikimedia.org/wiki/File:St._Michael's_Church_in_Beijing_02_2011-04.JPG
// https://commons.wikimedia.org/wiki/File:St._Michael's_Church_in_Beijing_03_2011-04.JPG
// https://commons.wikimedia.org/wiki/File:Beijing_Dongjiaominxiang_Catholic_Church.jpg
// https://commons.wikimedia.org/wiki/File:Dongjiaominxiang_Cathedral_20160825.jpg
// https://www.openstreetmap.org/way/442394488
// 2025 June / December Beijing-3. Heights, carving, render colours
// and unseen sides of the school and houses are estimates.
const {PI,sin,cos,sqrt}=Math
const grey=0x8b8985,pale=0xcac4b9,ash=0xa9a39b,dark=0x595a5d
const glass=0x9b9596,red=0x85352f,iron=0x34383a,stone=0xb5a38d
const clay=0xa85b43,green=0x607c4f,ground='ground',roof='roof',wall='wall'
const disk=(x,z,r,n=12)=>Array.from({length:n},(_,i)=>[x+r*cos((i+.5)*2*PI/n),z+r*sin((i+.5)*2*PI/n)])

function arch(s,e,u,d,h,w,rise,col=dark,trim=ash){
  const a=(v,r,t)=>e.p(u+v*w*r*.5,d+t,h+rise*r*sqrt(Math.max(0,1-Math.abs(v))))
  for(let i=-10;i<10;i++){
    const l=i/10,b=l+.1
    s.face('plain',[e.p(u,d,h),a(l,1,0),a(b,1,0)],col,'building')
    for(const [r,R,t,c] of [[1,1.13,.045,trim],[1.13,1.21,.12,grey],[1.21,1.28,.17,trim]])
      s.face('stone',[a(l,r,t),a(b,r,t),a(b,R,t),a(l,R,t)],c,'building')
  }
}
function steeple(s,x,z){
  s.block('stone',x,z,.18,4.31,5.12,14.28,grey)
  for(const [y,w,c] of [[.21,4.69,ash],[6.68,4.56,ash],[12.92,4.41,grey],[14.37,4.67,pale],[14.73,4.51,grey]])
    s.block('granite',x,z,y,w,w+.92,.29,c)
  const edge=disk(x,z,2.16,8)
  s.extrude('stone',edge,14.84,5.39,ash)
  s.extrude('granite',disk(x,z,2.31,8),20.19,.34,grey)
  for(let i=0;i<8;i++){
    const a=edge[i],b=edge[(i+1)%8],e=line(s,a,b)
    e.pane('louver',e.l/2,.036,15.61,.69,3.09,iron)
    arch(s,e,e.l/2,.06,18.68,.69,.77,iron,grey)
    e.box('granite',.02,.14,15.04,.19,.31,5.49,grey)
    const at=(q,t)=>[q[0]+(x-q[0])*t,q[1]+(z-q[1])*t,20.45+6.16*t]
    s.face('stone',[at(a,0),at(b,0),at(a,1)],i%2?ash:grey,roof)
    for(let j=1;j<10;j++)s.block('stone',...at(a,j*.092),.21,.2,.16,pale,roof)
    if(!(i%2)){
      s.block('stone',a[0],a[1],19.58,.36,.37,1.95,grey)
      s.block('granite',a[0],a[1],21.51,.23,.23,.49,pale,roof)
    }
  }
  s.block('metal',x,z,26.52,.11,.11,1.24,iron,roof)
  s.block('metal',x,z,27.24,.73,.12,.12,iron,roof)
  const e=line(s,[x-2.16,z+2.57],[x+2.16,z+2.57],-1)
  for(const f of [-1,1]){
    const u=2.16+f*.57
    e.pane('louver',u,.16,7.51,.89,2.17,red)
    arch(s,e,u,.18,9.68,.89,.82,iron,ash)
    e.box('stone',2.16+1.79*f,.21,.44,.48,.57,14.53,ash)
    for(let j=0;j<25;j++)e.box('granite',2.16+1.81*f,.55,6.95+.3*j,.24,.19,.17,pale)
  }
  arch(s,e,2.16,.11,10.22,2.17,1.83,grey,ash)
  for(let i=0;i<6;i++)arch(s,e,.46+i*.68,.14,13.58,.49,.49,iron,ash)
  e.pane('plain',2.16,.09,3.43,.97,1.64,dark)
  arch(s,e,2.16,.16,5.07,.97,.99,dark,pale)
  e.box('granite',2.16,.31,3.23,1.19,.49,.24,ash)
  e.box('stone',2.16,.41,3.47,.43,.26,1.07,pale)
  e.box('stone',2.16,.41,4.54,.27,.23,.29,pale)
}
function portal(s){
  const e=line(s,[-.8,1329.91],[13.7,1329.91],-1),u=e.l/2
  for(const f of [-1,1]){
    const v=u+1.34*f
    for(const t of [-1,1]){
      e.box('ceramic',v+t*.523,.27,.87,1.038,.23,3.41,red)
      for(const y of [1.18,2.26,3.81])e.box('ceramic',v+t*.523,.41,y,.94,.12,.11,0x692c2a)
      e.box('metal',v+t*.12,.45,2.13,.065,.11,.48,iron)
      e.box('stone',v+t*1.13,.26,.78,.22,.53,3.63,ash)
    }
    arch(s,e,v,.34,4.29,2.16,1.76,0x503334,ash)
    for(let i=-3;i<=3;i++){
      const a=i*.245,H=1.65*sqrt(1-Math.abs(a))
      e.pane('metal',v+a,.51,4.33,.057,H,red)
    }
    e.pane('darkGlass',u+f*.68,.18,8.32,1.16,1.42,glass)
    arch(s,e,u+f*.68,.19,9.74,1.18,.97,0x534748,ash)
    e.box('stone',u+f*1.72,.29,7.91,.28,.43,4.09,ash)
    for(let j=0;j<12;j++)
      e.box('granite',v+1.36*f*(1-j/12),.59,4.33+j*.214,.19,.17,.19,pale)
  }
  arch(s,e,u,.13,10.31,3.31,2.13,grey,ash)
  arch(s,e,u,.13,14.18,4.76,2.64,grey,ash)
  for(let i=-4;i<=4;i++)arch(s,e,u+.57*i,.22,13.76,.39,.48,iron,pale)
  e.box('granite',u,.41,1.01,.42,.67,6.79,grey)
  for(const y of [1.19,4.14,6.69,7.49,7.75])e.box('granite',u,.51,y,.71,.82,.15,ash)
  // Door trumeau and carved winged figure.
  for(const [y,r,H] of [[7.91,.27,.13],[8.04,.19,.84],[8.89,.23,.21],[9.12,.16,.27]])
    s.extrude('stone',disk(6.45,1330.72,r),y,H,pale)
  for(const f of [-1,1]){
    const p=(x,y)=>e.p(u+f*x,.81,y)
    s.face('stone',[p(.16,8.71),p(.18,9.03),p(.64,9.33),p(.94,9.45),p(.77,9.08)],pale,wall)
  }
  for(let j=0;j<5;j++)e.box('granite',u,2.58-j*.21,.15+j*.142,6.91-j*.21,5.27-j*.42,.15,pale,ground)
}
function chapel(s){
  const r=plans[173]
  s.extrude('stone',r,.18,12.34,grey)
  s.cap('ceramic',r,12.53,dark,roof)
  for(const f of [-1,1]){
    const x=6.45+f*7.33
    s.face('ceramic',[[x,1285.62,12.47],[x,1329.91,12.47],[6.45,1329.91,17.77],[6.45,1280.38,17.77]],dark,roof)
    const e=line(s,[x,1285.78],[x,1326.23],f)
    for(let i=0;i<7;i++){
      const v=3.12+i*5.53
      e.pane('darkGlass',v,.47,3.16,2.01,5.39,glass)
      arch(s,e,v,.51,8.55,2.01,2.18,iron,pale)
      e.pane('metal',v,.59,3.17,.11,6.72,iron)
      e.box('stone',v-2.75,.48,.18,.63,1.08,12.54,ash)
      e.box('granite',v-2.75,.56,.18,.92,1.31,1.19,dark)
    }
    steeple(s,6.45+f*5.07,1327.94)
  }
  s.block('ceramic',6.45,1305.4,17.68,.45,49.57,.29,ash,roof)
  s.face('stone',[[-.81,1329.91,12.47],[13.71,1329.91,12.47],[6.45,1329.91,17.77]],grey,'building')
  portal(s)
  for(const [x,X] of [[-12.24,9.17],[13.16,20.29]]){
    const e=line(s,[x,1340.31],[X,1340.31],-1),n=Math.floor(e.l/.67)
    e.box('stone',e.l/2,0,.18,e.l,.48,1.72,grey,wall)
    e.box('granite',e.l/2,0,2.92,e.l,.61,.26,ash,wall)
    for(let i=0;i<n;i++){
      const v=(i+.5)*e.l/n
      e.box('stone',v,0,1.89,.28,.49,1.04,grey,wall)
      arch(s,e,v,.28,2.47,.27,.34,dark,grey)
    }
    for(const v of [.29,e.l-.29]){
      e.box('stone',v,0,.18,.91,.81,4.19,grey,wall)
      e.box('granite',v,0,4.37,1.12,1.02,.26,pale,wall)
    }
  }
}
function nearby(s){
  for(const [id,h,n,c] of [[161,9.84,2,grey],[167,15.78,5,stone],[170,16.31,5,stone],
    [171,9.88,3,ash],[172,6.84,2,grey],[175,4.47,1,ash],[176,16.32,5,stone],[177,9.83,3,pale],
    [178,4.28,1,ash],[181,4.37,1,grey],[182,15.73,4,stone],[183,4.63,1,grey],
    [185,20.67,6,stone],[186,21.84,6,ash],[190,5.13,1,pale],[192,16.73,5,ash],
    [194,11.42,3,stone],[225,8.97,2,pale],[226,6.29,1,0xe4c7a8],[227,8.47,2,stone],
    [228,8.58,2,stone],[243,8.71,2,pale]])publicWing(s,plans[id],h,n,c,[],id%3===0?1:0)
  for(const row of [
    [-7.21,1302.53,54.73,11.18,9.86,3.18,dark,PI/2+.01],[16.92,1324.98,31.92,7.32,6.88,2.66,dark,PI/2+.02],
    [27.26,1264.15,23.64,10.43,4.51,1.69,grey,.059],[159.11,1302.24,30.33,13.34,5.17,2.71,clay,PI/2-.03],
    [78.82,1384.46,32.49,17.09,9.01,3.81,clay,.176],[36.77,1390.94,36.61,15.19,6.31,3.08,clay,.175],
    [-6.21,1418.38,18.78,13.98,8.51,2.96,clay,PI/2+.19],[-8.45,1446.77,29.63,12.86,8.61,2.67,clay,PI/2+.06],
    [79.76,1427.1,19.94,15.89,8.74,3.59,clay,.17]])gardenHip(s,...row)
  for(const [x,z,h,n] of [[48.61,1346.19,15.83,4],[88.49,1315.31,16.36,4],[115.93,1248.61,20.71,5],
      [55.52,1247.89,15.78,3]])equipment(s,x,z,h,n)
  for(const id of [168,169,174,179,180,184,187,191,193,242])s.cap('plain',plans[id],.245,green,'green')
  for(const [x,z,w,d,a] of [[7.21,1335.03,13.29,10.92,0],[50.85,1407.19,66.3,12.1,.174],
      [35.72,1428.36,6.11,44.36,.18],[54.63,1276.91,31.19,24.15,-.027]])
    s.block('paver',x,z,.113,w,d,.082,0xb5aa97,ground,a)
}
export function buildWfMichael(ctx){
  const s=apmShop(ctx)
  chapel(s);nearby(s)
  const trees=[]
  for(const [x,z] of [[-4.63,1335.41],[16.68,1344.81],[26.21,1282.86],[90.11,1211.69],[86.01,1234.13],
      [157.51,1276.33],[181.62,1217.54],[132.94,1294.64],[106.44,1358.01],[71.19,1461.49],
      [26.86,1369.65],[48.69,1374.61],[91.15,1347.27],[43.29,1428.64],[59.27,1447.93],
      [25.71,1434.47],[14.32,1456.72],[121.69,1276.84],[12.97,1278.71],[89.13,1332.64]]){
    const R=3.72+.79*sin(x+z)
    trees.push([...s.world(x,z,.22),R*1.9+4.14,R,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
