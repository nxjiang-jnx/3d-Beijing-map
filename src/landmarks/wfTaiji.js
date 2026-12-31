import {apmShop} from './apmSurface.js'
import {taijiSites as plans} from './wfTaijiBounds.js'
import {line,winding,equipment} from './wfUnion.js'
import {publicWing,gardenHip} from './wfChangAn.js'

// Taijichang Toutiao and the courts south of the Commerce Ministry.
// https://www.openstreetmap.org/way/478326367
// https://www.openstreetmap.org/way/478326369
// https://www.openstreetmap.org/way/478326338
// https://www.openstreetmap.org/way/368736547
// 2025-06/12 Beijing-3. The three clay-tiled wings, long ridge line,
// roof terrace and separate services follow orthophoto features.
// Upper-floor recesses, cladding and storey heights are approximate.
const {PI,sin,atan2}=Math
const pale=0xe1dacb,ash=0x9d9b90,brown=0xb49372,stone=0xbfb099
const putty=0xcac4b7,dark=0x484842,slate=0x635d55,tile=0x81584b
const clay=0xaf5c42,green=0x647955,metal=0x8f9a9e,glass=0xaec7d7
const roof='roof',ground='ground'

function homes(s,id,h,n,c){
  const r=plans[id],sign=winding(r)
  s.extrude('stone',r,.15,h-.18,c)
  s.cap('concrete',r,h,ash,roof)
  for(let i=0;i<r.length;i++){
    const A=r[i],B=r[(i+1)%r.length],{l,p,box,pane}=line(s,A,B,sign)
    const angle=atan2(B[1]-A[1],B[0]-A[0])
    if(l<2.04)continue
    box('granite',l/2,.06,.19,l,.36,.81,slate)
    box('metal',l/2,.11,h-.26,l+.24,.42,.52,putty,roof)
    box('metal',l/2,.07,h+.24,l+.36,.55,.12,metal,roof)
    const long=l>19
    const sunny=p(0,1,0)[1]>A[1]+.61
    const count=Math.max(1,Math.round((l-1.32)/(long?3.38:4.98)))
    const d=(l-1.32)/count,pitch=(h-.64)/n
    for(let j=0;j<count;j++){
      const u=.66+(j+.5)*d
      const loggia=long&&sunny&&j%4<2
      if(loggia){
        box('stone',u,.45,.45,d-.06,1.01,h-.76,c)
        box('metal',u,.54,h-.33,d+.12,1.19,.21,putty,roof)
      }
      for(let k=0;k<n;k++){
        const y=.99+k*pitch,w=loggia?d-.23:Math.min(1.84,d*.66)
        const T=loggia?1.03:.127,H=loggia?2.04:1.69
        if(!sunny&&long&&j%6===2&&k===0){
          pane('darkGlass',u,.19,.34,d*.73,2.42,glass)
          box('granite',u,.83,2.83,d*.93,1.86,.21,putty)
          box('granite',u,.66,.19,d*.97,1.59,.17,ash,ground)
          continue
        }
        pane('plain',u,T-.04,y-.06,w+.14,H+.14,dark)
        pane('glass',u,T,y,w,H,glass)
        pane('metal',u,T+.04,y,.074,H,loggia?pale:metal)
        pane('metal',u,T+.05,y+1.24,w,.083,putty)
        if(loggia){
          box('granite',u,T-.06,y-.34,d-.05,.35,.23,pale)
          for(const t of [-.31,.31])pane('metal',u+t*w,T+.05,y,.057,H,putty)
        }else if((j+k*2+id)%5===1)box('louver',u-.29,.24,y-.51,.82,.43,.45,metal)
      }
      if(!sunny&&long&&j%6===2){
        box('stone',u,-1.96,h+.03,d+.23,4.14,1.82,putty,roof)
        box('metal',u,-1.96,h+1.85,d+.51,4.41,.18,metal,roof)
        pane('louver',u,.16,h+.54,d*.63,.62,dark,roof)
      }
      if(sunny&&long&&j%5===1){
        const [x,z]=p(u,-2.42,0)
        s.block('metal',x,z,h+.09,1.06,1.32,.83,metal,roof,angle)
        s.block('metal',x,z,h+.91,1.21,1.45,.12,pale,roof,angle)
      }
    }
  }
}

// Taijichang, west elevations. Street sources are visual references.
// 2023-01-04 Baidu Maps 09002200122301041630035601C and
// 09002200122301041630024351C show the red gate and one low ridge
// where the public height fallback for plot 245 suggested four floors.
// Roof slopes, painted finishes and heights behind the walls are estimates.
function headLane(s){
  const wall='wall',grey=0x80776c,wood=0x77362b
  s.extrude('hutongBrick',plans[245],.14,3.38,grey)
  gardenHip(s,-11.61,979.62,23.62,10.66,3.59,1.52,slate,PI/2-.016)
  function stretch(a,b){
    const {l,box,p}=line(s,a,b,-1)
    box('hutongBrick',l/2,0,.14,l,.43,3.04,grey,wall)
    box('granite',l/2,.02,.12,l,.53,.29,0x675e55,wall)
    box('hutongBrick',l/2,0,3.18,l,.66,.17,grey,wall)
    box('ceramic',l/2,0,3.35,l,.81,.14,slate,roof)
    for(const d of [-1,1])s.face('panTiles',[p(0,0,3.75),p(l,0,3.75),p(l,.53*d,3.43),p(0,.53*d,3.43)],0x6b645c,roof,l,.61)
    box('ceramic',l/2,0,3.71,l,.17,.13,slate,roof)
  }
  const at=z=>[-18.74+(z-968)*.009,z]
  stretch(at(957.9),at(984.35))
  stretch(at(987.61),at(998.33))
  stretch(at(998.33),[.8,997.95])
  const {box,pane,p}=line(s,at(984.35),at(987.61),-1)
  const x=1.63
  box('granite',x,.34,.16,3.45,1.02,.21,ash,ground)
  box('plain',x,.24,.35,3.35,.22,2.88,0x3c211a,wall)
  for(const d of [-1,1]){
    box('plain',x+d*.72,.39,.35,1.412,.12,2.81,0x8b2b21,wall)
    box('plain',x+d*1.55,.36,.36,.24,.43,2.9,wood,wall)
    pane('metal',x+d*.14,.482,1.41,.087,.22,0x9b7344,wall)
    box('plain',x+d*1.59,.48,3.16,.34,.77,.47,wood,wall)
    s.face('panTiles',[p(-.62,0,4.41),p(3.89,0,4.41),p(3.89,d*1.09,3.76),p(-.62,d*1.09,3.76)],0x6a5d51,roof,4.51,1.27)
  }
  box('plain',x,.37,3.17,3.99,.69,.51,wood,wall)
  box('ceramic',x,0,4.38,4.57,.23,.16,slate,roof)
  for(let i=-7;i<=7;i++)box('plain',x+i*.284,.62,3.63,.16,.91,.14,0x682f28,wall)
}
// The yellow two-storey return has open upper loggias, a balustrade and
// a wrought iron fence. 2016-01-26 09002200011601261403269872K and
// 2019-01-25 09002200121901251322323292Q.
function sideCourt(s){
  const cream=0xe8d9bc
  for(const [x,z,w,H] of [[-6.78,1013.4,7.55,9.75],[-6.44,1067.66,8.71,8.09]]){
    const {box,pane}=line(s,[x,z-w/2],[x,z+w/2],-1)
    const m=w/2
    box('stone',m,.29,.18,w,.61,H-.21,cream)
    for(const y of [.73,H*.51]){
      box('plain',m,.62,y,w-.83,.19,H*.39,0x54483a)
      for(let i=-1;i<=1;i++){
        pane('darkGlass',m+i*(w-.94)/3,.76,y+.08,(w-1.27)/3,H*.35,0x949b93)
        for(const t of [-.33,.33])pane('metal',m+i*(w-.94)/3+t,.8,y+.08,.066,H*.35,putty)
      }
      for(let i=0;i<=4;i++)box('stone',.34+i*(w-.68)/4,1.21,y,.48,.59,H*.4,cream)
    }
    box('granite',m,.96,H*.485,w+.09,1.52,.3,cream)
    for(let j=0;j<=24;j++)box('stone',.22+j*(w-.44)/24,1.35,H*.5,.107,.14,.89,cream)
    box('stone',m,1.34,H*.5+.85,w,.29,.15,pale)
    box('stone',m,.92,H*.89,w+.43,1.86,H*.11,cream)
    box('granite',m,1.06,H-.16,w+.76,2.03,.26,pale)
  }
  for(const [a,b,fence] of [[1008.37,1028.9,false],[1037.41,1052.7,false],[1052.7,1079.2,true]]){
    const {l,box}=line(s,[-13.17,a],[-12.97,b],-1)
    box('hutongBrick',l/2,0,.12,l,.43,fence?1.18:3.51,0x898985,'wall')
    if(fence){
      for(let i=.11;i<l;i+=.243)box('metal',i,0,1.28,.044,.058,2.44,0x343130,'wall')
      for(const h of [1.43,3.28,3.46])box('metal',l/2,0,h,l,.084,.059,dark,'wall')
      for(let i=.14;i<l;i+=5.19)box('hutongBrick',i,0,.14,.49,.62,3.72,ash,'wall')
    }else box('granite',l/2,0,3.64,l,.69,.18,slate,'wall')
  }
}
// The long upper gallery along Taijichang Ertiao has paired arched
// windows above a banded grey wall. The painted cornice turns the corner.
// 2023-01-04 09002200122301041602411241C, 09002200122301041602338741C,
// 09002200122301041602491711C. West side and tiled boundary wall:
// 2019-01-25 09002200121901251321132342Q, 09002200121901251321091962Q,
// 09002200121901251321062902Q and 09002200121901251321033372Q.
function secondLane(s){
  const r=plans[211],wall='wall',red=0x79433b
  publicWing(s,r,8.17,2,ash,[0,1])
  for(const i of [0,1]){
    const e=line(s,r[i],r[i+1],winding(r)),{l,p,pane,box}=e
    box('hutongBrick',l/2,.11,4.59,l,.27,3.44,0x9f8e7f)
    box('plain',l/2,.44,7.93,l+.11,.92,.35,red)
    for(const y of [7.81,8.27])box('metal',l/2,.72,y,l+.14,.46,.092,red)
    const n=Math.round(l/5.84)
    for(let j=0;j<n;j++)for(const t of [-1,1]){
      const u=(j+.5)*l/n+t*.85,w=.696
      box('hutongBrick',u,.38,5.44,1.61,.39,.19,0x806a5c)
      pane('plain',u,.38,5.57,1.42,1.57,0x4d3432)
      pane('stone',u,.399,5.59,1.29,.43,0xa7a79b)
      for(const side of [-1,1])pane('glass',u+side*.32,.408,6.09,.542,.972,glass)
      const point=(k,d=0)=>p(u+(w+d)*(k/4-1),.42,7.1+.23*sin(PI*k/8)+d)
      for(let k=0;k<8;k++){
        s.face('plain',[point(k),point(k+1),point(k+1,.12),point(k,.12)],0x584136)
        s.face('darkGlass',[p(u+w*(k/4-1),.4,7.06),p(u+w*((k+1)/4-1),.4,7.06),point(k+1),point(k)],glass)
      }
    }
  }
  function boundary(a,b,vents=false,sign=-1){
    const {l,pane,box,p}=line(s,a,b,sign)
    box('plain',l/2,0,.14,l,.44,4.53,0x9c9da1,wall)
    box('granite',l/2,0,.14,l,.51,.67,0x727373,wall)
    for(let j=0;j<6;j++)box('plain',l/2,0,.87+.658*j,l,.47,.048,0x535256,wall)
    box('hutongBrick',l/2,0,4.66,l,.59,.26,0x848080,wall)
    for(let j=.25;j<l;j+=.36)box('ceramic',j,0,4.61,.154,.66,.24,0x6f6964,roof)
    for(const d of [-1,1])s.face('panTiles',[p(0,0,5.21),p(l,0,5.21),p(l,d*.53,4.87),p(0,d*.53,4.87)],0x71675c,roof,l,.62)
    box('ceramic',l/2,0,5.19,l,.2,.15,slate,roof)
    if(vents)for(let i=2;i<l;i+=4.28){
      box('stone',i,.26,2.38,1.16,.16,1.01,0xbdb8b0,wall)
      pane('plain',i,.36,2.47,.94,.78,0x343133,wall)
      for(let j=-2;j<=2;j++)pane('metal',i+j*.156,.385,2.47,.037,.78,slate,wall)
    }
  }
  boundary([-10.2,1090.47],[142.26,1087.47],false,1)
  boundary([-10.2,1090.47],[-12.48,1092.88])
  boundary([-12.48,1092.88],[-12.33,1110.11])
  boundary([-12.33,1114.87],[-11.33,1197.16],true)
  s.block('metal',-12.28,1112.46,.17,.24,4.81,3.95,0x66696d,wall)
  for(let i=0;i<11;i++){
    const z=1099.3+i*8.71,x=-14.01+.012*(z-1100)
    if(i===1||i===2)continue
    s.block('plain',x,z,.27,.98,7.77,.82,0x596c42,'green')
  }
}

function north(s){
  for(const row of [[527,15.78,5,stone],[528,15.78,5,brown],[529,17.47,5,putty],
    [532,13.75,4,stone],[550,16.03,5,ash],[555,16.91,5,stone],[565,18.16,5,putty],
    [566,17.56,5,stone],[567,15.78,5,brown],[589,15.78,5,putty],[525,12.59,4,putty]])homes(s,...row)
  for(const [id,h,n,c] of [[32,25.93,8,stone],[526,25.66,8,pale],[569,23.52,7,putty],
      [587,26.26,8,stone],[588,19.87,6,putty],[533,9.13,2,pale],
      [535,9.81,2,stone],[537,4.66,1,putty],[538,9.33,2,stone]])
    publicWing(s,plans[id],h,n,c,[],id===588?1:0)
  for(const row of [[45.23,1031.33,30.44,22.19,9.21,3.58,tile,-.018],
      [61.63,1037.13,13.35,11.14,9.26,2.39,tile,-.018],[9.06,1013.29,32.28,9.21,9.86,2.32,tile,-.018],
      [11.68,974.79,32.91,18.75,4.74,2.34,slate,PI/2+.017],
      [52.76,974.83,21.23,20.58,9.41,3.19,slate,-.009]])gardenHip(s,...row)
  for(const [x,z,h,n,a=0] of [[244.61,1093.22,26.31,4],[248.19,1058.58,23.57,5],
      [218.78,1085.49,25.69,3],[193.34,1087.14,25.97,3],[155.28,1065.17,19.91,3],
      [114.97,974.21,16.11,4,PI/2],[250.76,964.88,18.23,5]])equipment(s,x,z,h,n,a)
  for(const [x,z,w,d] of [[179.86,1087.77,12.64,5.66],[210.33,1085.38,9.71,4.95]]){
    s.block('granite',x,z,26.33,w,d,.42,putty,roof,-.052)
    s.block('glass',x,z,26.75,w-.58,d-.58,.16,glass,roof,-.052)
  }
}
function southernCourt(s){
  for(const [id,h,n,c] of [[199,4.04,1,putty],[200,21.37,6,pale],[201,24.84,7,stone],
    [202,19.31,5,pale],[203,14.71,4,stone],[204,15.64,4,putty],[207,13.24,3,putty],
    [208,12.72,3,stone],[209,4.18,1,ash],[210,16.79,5,stone],
    [212,14.79,4,putty],[213,8.16,2,stone]])publicWing(s,plans[id],h,n,c,[],id===200?1:0)
  for(const row of [
    [8.87,1169.9,23.38,9.97,4.09,1.62,slate,PI/2-.07],
    [135.16,1145.68,16.55,15.26,19.4,3.37,clay,-.06],
    [80.11,1164.12,38.16,15.91,14.8,3.41,clay,-.044],
    [34.31,1190.33,29.68,12.04,15.69,2.01,slate,-.036],
    [26.61,1150.84,16.71,15.41,13.33,3.22,slate,-.072],
    [48.79,1123.87,50.97,12.61,12.8,2.48,slate,-.036],
    [5.18,1133.61,28.17,12.63,4.23,1.87,slate,PI/2-.041],
    [106.61,1122.51,52.61,11.89,16.86,2.53,slate,-.036],
    [67.69,1096.72,149.78,12.99,8.31,1.66,slate,-.021],
    [1.61,1101.59,20.59,17.19,8.32,1.79,slate,PI/2-.021],
    [20.19,1067.49,16.14,12.36,8.22,2.13,tile,-.011],
    [6.07,1065.82,29.71,15.36,8.32,3.17,tile,PI/2],
    [45.92,1065.66,41.58,24.69,8.31,3.53,tile,-.012]])gardenHip(s,...row)
  {
    const e=line(s,[63.12,1172.34],[97.97,1170.92],-1)
    for(let j=0;j<8;j++)e.box('stone',2.1+j*4.38,.26,.31,.58,.97,14.53,pale)
    e.box('granite',17.38,.74,4.21,10.44,2.07,.26,brown)
    e.box('granite',17.38,.91,.17,11.24,2.34,.21,ash,ground)
  }
  // Two service roofs and the long, ribbed translucent roof over the north end.
  s.block('metal',155.82,1117.84,24.89,13.89,42.83,.33,pale,roof,-.009)
  s.block('darkGlass',155.82,1117.84,25.22,12.46,41.13,.16,glass,roof,-.009)
  for(let i=0;i<15;i++)s.block('metal',155.69+i*.023,1097.52+i*2.89,25.38,12.56,.16,.17,metal,roof,-.009)
  equipment(s,156.63,1162.57,24.91,4,PI/2)
  equipment(s,98.03,1068.96,14.85,5)
  for(let i=0;i<6;i++){
    const x=102.08+i*8.32,z=1204.27-i*.47
    s.block('concrete',x,z,21.42,2.58,2.75,.51,putty,roof,-.059)
    s.block('louver',x,z,21.93,1.94,2.16,.36,dark,roof,-.059)
  }
}
export function buildWfTaiji(ctx){
  const s=apmShop(ctx)
  north(s)
  southernCourt(s)
  headLane(s)
  sideCourt(s)
  secondLane(s)
  for(const id of [33,205,206,531,536,539,554])s.cap('plain',plans[id],.241,green,'green')
  for(const [x,z,w,d,a=0] of [[29.21,1003.17,71.04,4.82],[22.21,1047.89,42.71,4.87],
    [104.94,1040.3,6.18,25.46],[170.36,1015.72,86.75,4.18,-.034],[224.76,997.95,81.43,4.19,-.027],
    [70.21,1082.74,150.13,10.82,-.018],[46.01,1155.43,5.1,48.91,-.043],
    [80.33,1177.83,34.28,7.66,-.041],[80.41,1187.84,9.64,13.19,-.029]])
    s.block('paver',x,z,.128,w,d,.078,0xb8a992,ground,a)
  const trees=[]
  for(const [x,z] of [[30.69,996.83],[81.17,963.55],[91.81,964.59],[28.34,978.54],[53.31,955.19],
      [19.34,1032.15],[72.11,1001.41],[116.79,1044.73],[148.63,1039.17],[165.4,1048.76],
      [194.27,1046.78],[210.61,1049.63],[222.21,1041.66],[11.63,1113.76],[22.41,1175.51],
      [116.47,1149.65],[113.72,1169.54],[125.31,1184.51],[58.34,1184.77],[66.12,1144.67]]){
    const R=3.67+.91*sin(x+z)
    trees.push([...s.world(x,z,.22),R*1.98+3.33,R,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
