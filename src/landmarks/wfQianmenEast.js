import {apmShop} from './apmSurface.js'
import {qianmenEastSites as plans} from './wfQianmenEastBounds.js'
import {line,equipment,winding} from './wfUnion.js'
import {publicWing,gardenHip} from './wfChangAn.js'

// https://www.openstreetmap.org/way/477732082
// https://www.openstreetmap.org/way/478555219
// https://www.openstreetmap.org/way/962574353
// Zhengyi Road junction, Qianmen East Street and Chongwenmen Xiheyan.
// Beijing-3, summer/winter 2025. The two adjoining school courts
// and the school wings follow the photograph, not a generic campus.
// Window depths, door locations and rooftop facilities are estimates.
const pale=0xe1d9ca,stone=0xc2b49f,ash=0x978e81,tile=0x676260,brick=0xa48069
const dark=0x3d3935,glass=0x9ab4c8,metal=0x869197,green=0x698355,roof='roof',ground='ground'
function eastAvenue(s,id,h,n,c){
  const r=plans[id],sign=winding(r)
  s.extrude('stone',r,.17,h-.21,c)
  s.cap('concrete',r,h,0x9d978d,roof)
  for(let i=0;i<r.length;i++){
    const {l,box,pane,p}=line(s,r[i],r[(i+1)%r.length],sign)
    if(l<.76)continue
    const frontage=l>=20&&p(0,1,0)[1]<r[i][1]-.72
    const bays=Math.max(1,Math.round(l/(frontage?4.16:3.44))),d=l/bays,step=(h-4.3)/(n-1)
    box('granite',l/2,.12,.22,l,.46,.79,tile)
    box('metal',l/2,.15,h-.26,l+.47,.68,.56,pale,roof)
    if(frontage)box('granite',l/2,.29,4.19,l+.48,1.07,.41,pale)
    for(let j=0;j<bays;j++){
      const u=(j+.5)*d,core=l>25&&j%8===3
      if(frontage){
        pane('darkGlass',u,.098,.69,d-.29,3.41,glass)
        box('stone',u-.5*d,.22,.55,.39,.72,3.63,ash)
        pane('metal',u,.14,.69,.11,3.42,metal)
        if(core)box('granite',u,.87,3.44,d+.47,2.41,.23,stone)
      }else pane('glass',u,.098,1.05,d*.73,2.31,glass)
      if(core)box('stone',u,.36,4.61,d-.14,.91,h-4.99,pale)
      for(let k=0;k<n-1;k++){
        const y=4.89+k*step,t=core?.91:.111,w=d*(core?.48:.71)
        pane('plain',u,t-.042,y-.079,w+.14,2.13,dark)
        pane('glass',u,t,y,w,1.99,glass)
        pane('metal',u,t+.04,y,.085,1.99,metal)
        pane('metal',u,t+.04,y+1.41,w,.076,pale)
        if(frontage&&k%2===0)box('stone',u,t+.021,y-.17,w+.39,.51,.19,pale)
      }
    }
  }
}
function schools(s){
  publicWing(s,plans[279],14.92,4,brick)
  publicWing(s,plans[290],13.63,4,stone)
  publicWing(s,plans[291],10.05,3,ash)
  publicWing(s,plans[586],14.62,4,stone)
  for(const [x,z] of [[-362.04,1635.16],[-343.38,1635.11]]){
    s.block('plain',x,z,.137,18.63,32.44,.11,0xac6759,ground)
    s.block('plain',x,z,.247,15.01,28.04,.057,0x778e84,ground)
    for(const f of [-1,1]){
      s.block('plain',x+f*7.52,z,.304,.11,28.21,.043,pale,ground)
      s.block('plain',x,z+f*14.03,.304,15.12,.11,.043,pale,ground)
      s.block('plain',x,z+f*10.83,.304,5.38,6.11,.051,0xb2705d,ground)
      s.block('metal',x,z+f*14.57,.16,.26,.26,3.74,metal)
      s.block('plain',x,z+f*13.91,3.14,1.81,.16,1.03,pale)
    }
    s.block('plain',x,z,.304,15.04,.11,.045,pale,ground)
    const p=(j,r)=>[x+r*Math.cos(j*Math.PI/14),z+r*Math.sin(j*Math.PI/14),.361]
    for(let j=0;j<28;j++)s.face('plain',[p(j,2.01),p(j+1,2.01),p(j+1,2.14),p(j,2.14)],pale,ground)
  }
  equipment(s,-397.18,1638.84,14.97,4)
  equipment(s,-714.12,1640.21,14.66,4)
}
export function buildWfQianmenEast(ctx){
  const s=apmShop(ctx)
  schools(s)
  for(const row of [[274,28.31,9,pale],[277,28.31,9,stone],[570,29.89,9,pale],[571,25.57,8,stone],
      [572,23.74,7,brick],[573,22.17,7,stone],[574,20.84,6,pale],[569,21.14,6,stone]])eastAvenue(s,...row)
  for(const [id,h,n,c] of [[253,13.69,4,pale],[254,15.79,5,stone],[255,15.79,5,stone],
      [258,21.73,6,pale],[565,17.62,5,ash],[566,18.91,6,stone],[567,9.71,3,stone],
      [583,4.51,1,ash],[587,4.33,1,stone],[588,4.56,1,stone],[828,13.66,4,brick],
      [829,5.13,1,pale],[831,15.32,4,stone],[832,12.48,3,ash]])publicWing(s,plans[id],h,n,c,[],1)
  for(const row of [[-751.57,1483.62,26.96,23.73,13.72,3.87,tile,Math.PI/2],
      [-702.11,1462.73,60.41,18.57,15.41,3.41,tile,Math.PI/2-.019],
      [-719.21,1442.49,34.17,11.21,12.55,2.63,tile,Math.PI/2],
      [-725.07,1477.91,27.92,8.92,5.21,1.76,0xc0b5a7,Math.PI/2]])gardenHip(s,...row)
  for(const [x,z,h,n] of [[-391.73,1586.42,28.36,5],[-514.29,1595.11,29.97,5],
      [-583.46,1589.89,25.66,5],[-621.81,1590.47,25.66,4],[-706.92,1593.93,22.26,4],
      [-751.83,1602.11,20.92,4],[-608.61,1640.29,17.68,4],[-414.11,1469.76,21.81,3],
      [-391.79,1469.65,21.81,3],[-494.48,1657.19,21.2,4]])equipment(s,x,z,h,n)
  for(const [x,z,w,d,h] of [[-400.12,1454.21,34.66,12.3,21.76],[-519.61,1645.49,58.28,17.26,21.19],
      [-559.91,1655.49,18.36,13.02,21.21],[-670.73,1602.98,17.51,5.79,23.79]]){
    s.block('louver',x,z,h,w,d,1.49,ash,roof)
    s.block('metal',x,z,h+1.49,w+.51,d+.46,.29,pale,roof)
  }
  for(const id of [252,256,257,272,275,276,281,564,584,585,830,833])s.cap('plain',plans[id],.234,green,'green')
  for(const id of [278,280,288,289])s.cap('paver',plans[id],.223,ash,ground)
  ctx.trees([[-325.61,1497.19],[-363.14,1498.41],[-403.9,1497.06],[-581.81,1492.66],
    [-671.31,1494.06],[-684.31,1501.93],[-557.19,1606.41],[-599.15,1606.97],[-639.22,1614.63],
    [-433.73,1654.28],[-383.91,1656.81],[-354.07,1658.64],[-308.13,1657.12]]
    .map(([x,z])=>[...s.world(x,z,.2),10.27,3.79,'broadleaf']))
  s.finish()
}
