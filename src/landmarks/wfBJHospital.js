import {apmShop} from './apmSurface.js'
import {hospitalSites as plans} from './wfBJHospitalBounds.js'
import {line,winding,equipment} from './wfUnion.js'
import {publicWing,gardenHip} from './wfChangAn.js'

// West side of Beijing Hospital. The main signed entrance is farther
// east than these blocks. No signage is transferred to the west wings.
// https://www.openstreetmap.org/way/478314180
// https://www.openstreetmap.org/way/478314175
// https://commons.wikimedia.org/wiki/File:Beijing_Hospital_(20250830152002).jpg
// https://commons.wikimedia.org/wiki/File:北京医院_-_panoramio.jpg
// https://commons.wikimedia.org/wiki/File:北京医院门诊部_-_panoramio.jpg
// Beijing-3 June/December 2025. OSM storey counts and independent
// orthophoto roof groups inform the main masses. Elevations, lifts,
// vents, glazing and canopies are estimates, without interior details.
const {PI,sin}=Math
const roof='roof',ground='ground'
const pearl=0xe4e1d9,ivory=0xd2cbbd,ash=0x9d9c99,stone=0xb6a692
const red=0xa34c38,bronze=0x957054,iron=0x383a3b,steel=0xa1a8ab
const blue=0x557997,glass=0xb0c5cd,green=0x617954
function windows(s,id,h,n,c){
  const r=plans[id],sign=winding(r)
  s.extrude('stone',r,.16,h-.19,c)
  s.cap('concrete',r,h,id===285||id===224?0xb99883:ash,roof)
  for(let i=0;i<r.length;i++){
    const A=r[i],B=r[(i+1)%r.length],e=line(s,A,B,sign),{l,box,pane}=e
    box('granite',l/2,.13,.17,l,.39,1.27,ash)
    box('metal',l/2,.11,h-.3,l+.23,.5,.71,pearl,roof)
    box('metal',l/2,.17,h+.41,l+.29,.56,.12,steel,roof)
    if(l<2.21)continue
    const bays=Math.max(1,Math.round((l-1.18)/3.81)),d=(l-1.18)/bays,pitch=(h-4.57)/(n-1)
    for(let k=0;k<n;k++){
      const y=k===0?.55:4.89+(k-1)*pitch
      const H=k?Math.min(2.17,pitch-.62):3.14
      if(k)box('metal',l/2,.063,y-.59,l,.29,.16,steel)
      if(k&&l>20&&id===285)pane('metal',l/2,.072,y-.3,l-.68,H+.47,blue)
      for(let j=0;j<bays;j++){
        const u=.59+d*(j+.5),riser=!(j%6)&&l>18
        if(!k&&riser)box('stone',u-d*.5,.17,.22,.41,.67,h-.53,pearl)
        const w=k?Math.min(d*(id===285?.89:.69),3.31):d-.32
        pane('plain',u,.113,y-.067,w+.16,H+.14,iron)
        pane(k?'glass':'darkGlass',u,.154,y,w,H,glass)
        for(const f of [-1,1])pane('metal',u+w*f*.214,.201,y,.071,H,steel)
        pane('metal',u,.208,y+.68*H,w,.071,pearl)
        if(k){
          box('granite',u,.15,y-.13,w+.29,.41,.169,ivory)
          if(id!==285&&(j+2*k)%7===1)box('louver',u+.18,.34,y-.72,.94,.49,.57,steel)
        }
      }
    }
  }
}
function skylight(s,x,z,h,w,d,angle){
  s.block('granite',x,z,h,w+.55,d+.55,.39,ivory,roof,angle)
  s.block('darkGlass',x,z,h+.39,w,d,.28,glass,roof,angle)
  const k=Math.round(w/2.46)
  for(let j=0;j<=k;j++){
    const u=w*(j/k-.5)
    s.block('metal',x+u*Math.cos(angle),z+u*sin(angle),h+.67,.14,d+.16,.15,pearl,roof,angle)
  }
  s.block('metal',x,z,h+.68,w,.17,.19,steel,roof,angle)
}
function canopy(s,x,z,w,d,y,a){
  s.block('metal',x,z,y,w,d,.26,steel,roof,a)
  s.block('glass',x,z,y+.26,w-.38,d-.37,.16,glass,roof,a)
  for(let i=-3;i<=3;i++){
    const u=i*(w-.61)/6
    s.block('metal',x+u*Math.cos(a),z+u*sin(a),y+.42,.11,d,.14,pearl,roof,a)
  }
  for(const f of [-1,1]){
    const u=f*(w/2-1.16),v=d*.5-.57
    s.block('granite',x+u*Math.cos(a)-v*sin(a),z+u*sin(a)+v*Math.cos(a),.16,.42,.42,y-.16,ivory,'building',a)
  }
}
function north(s){
  const H=20.39,a=-.039
  windows(s,285,H,5,pearl)
  s.block('concrete',286.49,1153.59,H+.05,23.38,32.77,.41,ivory,roof,a)
  for(const [x,z] of [[198.41,1151.78],[246.78,1149.91]]){
    skylight(s,x,z,H+.05,15.68,8.41,a)
    for(const f of [-1,1]){
      skylight(s,x+f*14.41,z-f*.56,H+.06,9.29,9.59,a)
      s.block('louver',x+f*15.94,z-11.35-f*.61,H+.08,7.84,4.15,1.59,ivory,roof,a)
      s.block('metal',x+f*15.94,z-11.35-f*.61,H+1.67,8.03,4.48,.23,stone,roof,a)
    }
    for(let i=-2;i<=2;i++)s.block('metal',x+6.43*i,z+10.33-.257*i,H+.08,.89,1.37,.83,steel,roof,a)
  }
  canopy(s,254.16,1172.44,24.52,6.94,4.25,a)
  for(const [x,z,w,d] of [[229.49,1178.42,119.23,8.88],[185.25,1185.61,16.61,6.41]])
    s.block('paver',x,z,.145,w,d,.073,stone,ground,a)
}
function mainCourt(s){
  const H=24.31
  windows(s,224,H,6,ivory)
  // Distinct west roof well and east service deck.
  for(const [x,z,w,d] of [[201.63,1232.48,28.55,8.57],[201.61,1274.41,28.47,6.31],
      [179.41,1253.66,9.22,20.54],[224.42,1253.63,9.08,20.16]]){
    s.block('louver',x,z,H+.03,w,d,2.13,ash,roof,.012)
    s.block('metal',x,z,H+2.16,w+.35,d+.38,.32,pearl,roof,.012)
  }
  skylight(s,203.52,1251.64,H+.05,11.78,6.43,.012)
  for(const [x,z,w,d] of [[247.91,1261.02,31.42,15.83],[287.39,1242.68,36.65,17.59]]){
    s.block('concrete',x,z,H+.06,w,d,.45,stone,roof,.011)
    for(const f of [-1,1]){
      s.block('louver',x,z+f*.44*d,H+.51,w,.77,1.52,ash,roof,.011)
      equipment(s,x,z+f*2.81,H+.56,6,.012)
    }
  }
  for(const x of [179.61,224.32])equipment(s,x,1253.58,H+2.51,5,PI/2)
  canopy(s,202.4,1281.56,14.47,6.19,4.19,.012)
  publicWing(s,plans[275],26.15,7,ivory)
  equipment(s,184.71,1199.48,26.23,3)
  for(const [x,z,w,d,a] of [[203.06,1307.94,20.44,58.63,0],[262.26,1281.72,90.71,7.36,.012],
      [227.86,1214.74,72.77,8.44,0],[230.71,1331.27,69.99,6.66,.012]])
    s.block('paver',x,z,.136,w,d,.079,0xb8ad9d,ground,a)
}
function south(s){
  for(const [id,h,n,c] of [[189,18.66,5,pearl],[196,28.24,9,ivory],[197,15.79,5,ivory],
      [263,12.63,4,pearl],[264,12.63,4,ivory],[269,12.63,4,ash]])windows(s,id,h,n,c)
  for(const [id,h,n,c] of [[142,12.58,4,ash],[195,5.13,1,stone],[198,16.17,5,stone],
      [217,18.87,5,stone],[219,15.62,5,ash],[220,18.38,5,stone],[221,16.77,5,ash],
      [222,19.57,6,stone],[223,4.21,1,stone]])publicWing(s,plans[id],h,n,c,[],1)
  gardenHip(s,162.68,1368.84,14.35,8.09,5.18,1.79,red,.159)
  gardenHip(s,126.23,1412.87,16.82,12.26,4.27,2.04,bronze,.237)
  s.block('stone',211.76,1363.96,28.29,10.55,12.77,1.28,pearl,roof,.044)
  gardenHip(s,211.76,1363.96,13.39,11.13,29.62,2.46,red,PI/2+.044)
  skylight(s,182.17,1306.74,18.73,33.73,7.21,PI/2-.009)
  for(const [x,z,h,n,a=0] of [[195.61,1336.21,18.75,4],[244.72,1369.42,12.68,5,.043],
      [206.66,1396.59,16.24,5,.139],[169.63,1408.72,12.63,3,.091],
      [192.33,1445.66,15.68,4,.061],[101.79,1431.41,19.64,4,PI/2+.12]])
    equipment(s,x,z,h,n,a)
  s.cap('paver',plans[188],.241,ivory,ground)
}
export function buildWfBJHospital(ctx){
  const s=apmShop(ctx)
  north(s)
  mainCourt(s)
  south(s)
  const trees=[]
  for(const [x,z] of [[213.72,1187.61],[228.51,1189.21],[207.46,1204.73],[214.39,1219.39],
      [178.12,1217.36],[252.77,1239.39],[241.36,1236.86],[246.72,1288.47],[259.73,1288.17],
      [232.36,1320.71],[242.57,1318.41],[253.69,1317.31],[218.94,1339.35],[174.19,1346.49],
      [162.43,1351.53],[149.93,1363.45],[158.67,1379.78],[137.68,1398.49],[161.01,1428.73],
      [175.74,1431.17],[189.41,1432.36],[221.95,1432.78],[211.38,1458.66]]){
    const r=3.61+.79*sin(z-x)
    trees.push([...s.world(x,z,.22),3.58+r*1.96,r,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
