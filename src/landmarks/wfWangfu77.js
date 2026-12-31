import {apmShop} from './apmSurface.js'
import {wangfuRing as outline,wangfuCourts as courts} from './wfWangfu77Bounds.js'
import {line,winding,equipment} from './wfUnion.js'

// 王府77 opposite The Commercial Press. The parcel is landuse only.
// https://www.openstreetmap.org/way/636389190
// https://www.openstreetmap.org/node/11376997817
// Beijing-3 summer and winter 2025: two light courts, three raised
// mechanical enclosures, and set-backs on the east and west. Samples
// from height2020/1_-1 #672 and #673 are 23.2 and 23.6 m on the west.
// The dated street view shows a construction fence. Do not infer
// a current shop name from the 2021 street scene.
// https://commons.wikimedia.org/wiki/File:9524905_at_Dengshixikou_(20210601100811).jpg
// Heights, cladding, bay spacing and openings behind trees are estimates.
const pale=0xecebe8,stone=0xd6d4cf,grey=0x918d85,slate=0x646668
const iron=0x302e30,glass=0xacced6,steel=0x969da2,bronze=0x826c54
// https://commons.wikimedia.org/wiki/File:77_Wangfujing_St_(20210601100156).jpg
// The six-bay sections carry a recessed dark gallery and a glazed
// overhanging upper storey. The height samples describe the west wing.
const ground='ground',roof='roof',green=0x627c53
const h=23.46,pitch=3.62
function glazedBay(e,u,w,j,indoor){
  const {box,pane}=e,y=5.04+j*pitch
  pane('plain',u,.108,y,w,3.23,iron)
  pane('glass',u,.19,y+.37,w-.23,2.57,indoor?0xc8bbab:glass)
  for(const t of [-1,1])box('metal',u+t*w*.167,.243,y+.31,.064,.17,2.71,bronze)
  pane('metal',u,.29,y+2.31,w-.19,.081,bronze)
  box('granite',u,.24,y+.13,w+.09,.56,.17,grey)
  box('metal',u,.21,y+3.04,w+.19,.47,.14,iron)
}

function avenue(e,main){
  const {l,box,pane}=e,N=6,d=l/N
  box('granite',l/2,.26,.16,l,.59,.37,grey)
  box('metal',l/2,.18,4.41,l,.57,.51,bronze)
  box('stone',l/2,.39,22.78,l+.69,1.21,.72,pale)
  box('metal',l/2,.43,23.48,l+.8,1.35,.2,bronze,roof)
  for(let i=0;i<N;i++){
    const u=(i+.5)*d
    if(main){
      for(let j=0;j<5;j++){
        const y=5.31+j*pitch
        pane('plain',u,.14,y,d*.74,2.7,iron)
        pane('glass',u,.19,y+.11,d*.67,2.45,0xaabac5)
        for(const t of [-1,1])pane('metal',u+t*d*.187,.24,y+.11,.078,2.51,iron)
        box('metal',u,.24,y-.064,d*.77,.47,.14,iron)
      }
    }else{
      pane('plain',u,.11,4.86,d,17.96,iron)
      pane('glass',u,.19,4.92,d-.19,17.81,glass)
      for(let j=0;j<5;j++)pane('metal',u,.23,5.2+j*pitch,d,.18,iron)
    }
    if(main)box('stone',i*d+.06,.1,4.9,.72,.25,18.01,stone)
    box('granite',i*d+.06,.44,.19,.72,1.22,4.44,grey)
    pane('plain',u,.15,.34,d-.46,4.02,iron)
    for(let k=-1;k<2;k++){
      pane('darkGlass',u+k*(d-.57)/3,.21,.51,(d-.63)/3-.049,3.53,glass)
      pane('metal',u+k*(d-.57)/3,.26,3.16,(d-.57)/3,.082,steel)
    }
    if(main){
      box('metal',u,.73,3.79,d-.23,1.61,.19,bronze)
    }
  }
  box('stone',l-.11,.28,.22,.42,.83,22.51,stone)
  if(!main)for(let i=0;i<=N;i++)box('metal',i*d,.51,5.12,.11,.92,17.41,iron)
  const depth=main?11.87:10.31
  box('metal',l/2,-depth/2-.79,h+.23,l-.25,depth,3.64,iron)
  box('metal',l/2,-depth/2+.39,h+3.87,l+.12,depth+1.72,2.57,iron)
  for(const y of [h+3.67,h+6.36])box('metal',l/2,-depth/2+.73,y,l+.88,depth+2.69,.28,iron,roof)
  for(let j=0;j<6;j++){
    const u=(j+.5)*d
    pane('glass',u,-.72,h+.47,d-.47,3.01,glass)
    pane('glass',u,1.34,h+4.08,d-.16,2.05,glass)
    for(const t of [-1,1])pane('metal',u+t*d/6,1.39,h+4.07,.079,2.08,iron)
    if(main){
      box('metal',u-d/2+.11,-.42,h+.23,.39,.74,3.57,iron)
      for(let k=0;k<4;k++)
        box('metal',u-d/2+.11,-.14+.19*k,h+2.37+.31*k,.32+.04*k,.49+.45*k,.34,iron)
    }
  }
  for(const f of [-1,1]){
    const u=f<0?-.14:l+.14
    for(let k=0;k<4;k++){
      const v=1.14-(k+.5)*(depth+1.34)/4
      box('glass',u,v,h+4.07,.13,(depth+.88)/4,2.04,glass)
      box('metal',u,v,h+4.06,.18,.084,2.06,iron)
    }
  }
}
function entrance(e){
  const {l,box,pane}=e,u=l*.5
  box('granite',u,1.08,.21,11.93,2.29,4.18,iron)
  for(let j=-3;j<=3;j++){
    const k=u+j*1.61
    pane('glass',k,2.31,.34,1.54,3.82,glass)
    box('metal',k+.77,2.39,.36,.081,.19,3.83,bronze)
    if(j> -2&&j<2)box('metal',k+.46,2.47,1.42,.084,.16,.83,pale)
  }
  box('metal',u,2.39,3.26,11.32,.14,.17,steel)
  box('metal',u,2.66,4.16,13.72,5.39,.28,bronze)
  box('glass',u,3.48,4.45,13.39,3.53,.1,glass)
  for(let i=-4;i<=4;i++)box('metal',u+i*1.68,3.48,4.53,.089,3.72,.16,steel)
  for(const f of [-1,1]){
    box('stone',u+f*6.17,1.89,.28,.77,3.93,4.16,grey)
    box('lit',u+f*6.17,3.91,.69,.23,.12,3.08,0xf2d39e)
    box('metal',u+f*6.17,4.83,.19,.29,.37,4.01,bronze)
  }
  for(let k=0;k<3;k++)box('granite',u,3.01,.155+.056*k,14.17-k*.43,6.19-k*.42,.059,grey,ground)
}

function secondary(e,inner,seed){
  const {l,box,pane}=e,N=Math.max(1,Math.round(l/3.51)),d=l/N
  box('stone',l/2,.17,22.86,l+.45,.74,.52,pale)
  box('granite',l/2,.22,.17,l,.52,.87,grey)
  box('granite',l/2,.14,4.51,l,.52,.38,stone)
  for(let i=0;i<N;i++){
    const u=(i+.5)*d
    if(!inner&&(seed+i)%5===1){
      box('stone',u,.119,1.07,d-.21,.41,21.72,grey)
      for(let k=0;k<5;k++)pane('louver',u,.37,6.05+k*pitch,d*.66,1.48,iron)
    }else{
      for(let j=0;j<5;j++)glazedBay(e,u,d*(inner?.87:.68),j,inner)
      pane('plain',u,.17,.97,d*.74,3.31,iron)
      pane('glass',u,.21,1.12,d*.67,2.97,glass)
      pane('metal',u,.29,1.12,.089,2.97,bronze)
      if(inner||i%3===2)box('stone',i*d,.23,1.08,.39,.61,21.63,pale)
    }
  }
}

function plant(s,x,z,n){
  s.block('stone',x,z,h,31.81,12.19,2.36,stone,roof,.008)
  s.block('metal',x,z,h+2.35,32.28,12.55,.19,steel,roof,.008)
  for(const f of [-1,1]){
    s.block('louver',x,z+f*6.11,h+.28,30.08,.33,1.72,iron,roof,.008)
    s.block('louver',x+f*15.92,z,h+.28,.31,11.07,1.72,iron,roof,.008)
    s.block('metal',x,z+f*6.09,h+2.54,31.82,.16,.98,steel,roof,.008)
  }
  equipment(s,x+3.73,z-1.89,h+2.54,n,.008)
  equipment(s,x-3.12,z+1.71,h+2.54,n-1,.008)
  s.block('louver',x-12.24,z-1.92,h+2.54,4.86,6.49,1.21,grey,roof,.008)
}
export function buildWfWangfu77(ctx){
  const s=apmShop(ctx)
  s.extrude('stone',outline,.16,h-.17,stone,'building',courts)
  s.cap('concrete',outline,h,0x8c8c8a,roof,courts)
  for(const r of [outline,...courts]){
    const inner=r!==outline,sign=winding(r)*(inner?-1:1)
    for(let i=0;i<r.length;i++){
      const e=line(s,r[i],r[(i+1)%r.length],sign)
      e.box('stone',e.l/2,-.21,h,e.l,.47,.54,grey,roof)
      e.box('metal',e.l/2,-.21,h+.54,e.l+.13,.59,.11,steel,roof)
      if(e.l<4.8)continue
      if(!inner&&[1,3,5,7,9].includes(i)){
        avenue(e,i!==3&&i!==7)
        if(i===5)entrance(e)
      }else secondary(e,inner,i)
    }
  }
  plant(s,-70.32,-647.34,7)
  plant(s,-70.82,-606.48,6)
  plant(s,-71.14,-562.67,7)
  for(const [x,z] of [[-68.77,-626.85],[-69.22,-584.07]]){
    s.block('paver',x,z,.14,20.55,18.87,.09,0xb5a894,ground,.008)
    s.block('granite',x,z,.23,12.27,8.93,.47,grey,ground)
    s.block('plain',x,z,.7,11.94,8.61,.13,green,'green')
  }
  s.block('paver',-40.32,-605.91,.088,7.39,116.57,.107,0xa39888,ground,.008)
  s.block('paver',-35.36,-606.11,.117,7.61,16.81,.121,0xb5a794,ground,.008)
  for(const z of [-648.09,-629.45,-581.19,-568.31]){
    s.block('granite',-39.74,z,.18,1.72,6.18,.46,stone,ground)
    s.block('plain',-39.74,z,.64,1.52,5.95,.48,green,'green')
  }
  for(const z of [-614.46,-612.54,-598.49,-596.57]){
    s.block('metal',-37.79,z,.18,.21,.19,.92,bronze,'wall')
    s.block('lit',-37.79,z,.98,.23,.21,.12,pale,'wall')
  }
  const trees=[]
  for(const [x,z] of [[-71.81,-626.98],[-66.37,-583.86],[-39.71,-647.48],
      [-39.35,-630.27],[-39.81,-581.64],[-39.76,-568.58]]){
    const r=x< -45?3.39:2.47
    trees.push([...s.world(x,z,.22),3.61+r*1.78,r,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
