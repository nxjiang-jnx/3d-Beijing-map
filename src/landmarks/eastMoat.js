import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {tiledRange,serviceRoom} from './westMoatSouth.js'

// 东华门外, east and west banks of the east arm of 筒子河.
// © OpenStreetMap contributors, ODbL. June & December 2025 Beijing-3,
// 1_0_-1 and 1_0_0. Indices without map IDs are image-only footprints.
// https://www.dpm.org.cn/explore/building/236502.html
// https://commons.wikimedia.org/wiki/File:East_Glorious_Gate_(Forbidden_City)2022.jpg
// https://commons.wikimedia.org/wiki/File:East_Glorious_Gate_2015_August.jpg
// Compare the gap in the long ridge, the two planted courts and the tree
// line on the south sidewalk. The high canopy conceals several street roofs.
// Their eaves, pitches, passages, bay counts, colours and heights are fitted.
const B='building',W='wall',R='roof',N=Math.PI,E=N/2
const ranges=[
  // The roof next to the water terminates in a separate transversal gable.
  [42740565,391.75,158.78,12.73,8.71,.003,3.57,1.96,3,[1]],
  [42740564,390.09,240.26,149.67,12.09,-E-.0029,4.84,2.52,41,[2,8,13,18,24,31,38]],
  // 0_-1/974 lies on the northern continuation, clearly exposed in summer.
  [974,390.45,340.14,48.13,10.47,-E-.0031,4.38,2.19,13,[1,6,11]],
  // 0_-1/793. Four returns with a planted centre, and two parallel ridges
  // south of it. Do not extrude the entire 34.77 x 49.35 m parcel to 18.9 m.
  [419838319,480.76,243.51,33.84,7.31,-E,4.24,1.68,11,[1,5,8]],
  [419838319,454.06,239.71,24.99,8.02,E,4.19,1.81,7,[1,4]],
  [419838319,466.38,256.41,20.96,7.95,0,4.36,1.78,5,[2]],
  [419838319,467.49,222.46,34.68,7.68,N,4.18,1.52,9,[2,6]],
  [419838319,465.43,214.84,29.23,6.93,-.002,3.89,1.49,8,[1,4,6]],
  [419838327,459.13,355.16,18.81,8.94,-.01,3.87,1.87,5,[2]],
  [799,459.96,383.32,20.14,9.62,-.012,4.09,1.83,5,[1,3]],
  [798,483.79,387.13,18.78,10.18,-.009,4.28,2.05,5,[1,3]],
  // Small court at the bridgehead, north of the public street.
  [649454407,459.79,158.44,17.43,5.69,-.017,3.49,1.19,5,[1,3]],
  [649454407,453.69,164.89,6.59,5.05,E-.006,3.29,1.01,2,[1]],
  [649454407,465.89,164.81,6.62,4.83,-E-.017,3.31,1.06,2,[0]],
  [1539,481.11,167,17.16,7.18,-E-.012,3.65,1.46,5,[1,3]],
  // South of the bridge. 419838199 is the small restaurant on the lane.
  [25,459.03,100.77,20.77,9.04,E-.006,4.04,1.89,5,[1,3]],
  [419838199,481.88,78.34,13.69,8.24,E-.023,4.05,1.71,4,[1,2]],
  // The two mapped western gables extend through the surveyed bank line
  // of 4845030. Move only these two roofs inland to clear the coping.
  [419838156,456.85,84.36,12.51,6.88,.014,3.58,1.48,3,[1]],
  [419838212,456.53,77,12.39,4.35,-.007,3.12,.93,3,[1]],
  [419838299,457.02,69.71,11.56,4.61,-.036,3.29,1.09,3,[1]],
  [419838154,459.93,62.08,13.11,5.42,-.055,3.52,1.19,3,[1]],
  [419838311,458.84,54.41,15.84,5.71,-.023,3.38,1.24,4,[1,2]]
]

// Four single-pitched sides of the square court roof on 0_-1/796. Each
// end shares a diagonal with its neighbour. The centre remains open to sky.
function courtyard(shop){
  const f=frame(shop,466.57,277.65,-.019)
  const {block}=f
  block('court',0,0,.076,19.14,27.42,0,0xcebdad,'ground',1.36)
  for(let i=0;i<4;i++){
    const g=frame(f,0,0,i*Math.PI/2)
    const width=i%2?8.65:8.94,depth=i%2?8.94:8.65
    const half=width-(i%2?5.79:.37)
    g.block('base',0,-depth+2.91,.088,half*2,5.45,4.38,0xaca398,W,2.52)
    g.block('plain',0,-depth+5.66,4.146,(width-5.38)*2,.19,.33,0x594438,B)
    for(let j=-1;j<=1;j++){
      const x=j*1.89,y=5.67-depth
      g.band('door',[x-.78,y,j?1.19:.38],[x+.78,y,j?1.19:.38],j?2.89:3.7,0xbda994,B)
      g.band('lattice',[x-.71,y+.02,1.46],[x+.71,y+.02,1.46],2.47,0xbab8aa,B,2)
    }
    for(const s of signs){
      const rows=[],strips=4*Math.round(width*2/.349),relief=[0,.012,.068,.012]
      for(let j=0;j<=5;j++){
        const t=j/5,run=3.11*(1+s*(1-t)),row=[]
        for(let k=0;k<=strips;k++){
          row.push([[(width-run)*(k*2/strips-1),-depth+run,4.56+1.35*t*(.71+.29*t)+relief[k%4]],k/32,t*3.39])
        }
        rows.push(row)
      }
      g.grid('clay',rows,0x6a675f,R)
      const run=s===1?6.22:0
      g.band('plain',[-width+run,-depth+run,4.56],[width-run,-depth+run,4.56],-.21,0x5f5048,R)
    }
    g.block('plain',0,3.11-depth,5.875,2*(width-3.11)+.17,.29,.21,0x7d796d,R)
  }
  tiledRange(f,[419838273,0,11.26,18.56,4.81,0,3.62,1,5,[2]])
  tiledRange(f,[419838273,0,-11.27,18.56,4.86,N,3.66,1.01,5,[2]])
}

const bridgeTrees=[
  [402.76,121.82,8.77,3.65],[411.11,121.68,9.47,4.08],
  [426.81,121.57,8.82,3.93],[435.44,121.42,9.34,3.97],
  [444.37,121.4,8.54,3.82],[441.91,145.58,9.83,4.21]
]
export const eastMoatTrees=[
  ...bridgeTrees,[465.39,241.47,10.86,5.11],[460.14,247.43,7.62,2.74],
  [461.22,180.34,7.8,3.53],[457.19,171.48,7.65,3.41],[488.39,179.67,8.19,3.59],
  [472.53,90.77,9.12,4.24],[469.69,76.13,8.24,3.34],[485.63,105.28,8.95,3.86],
  [487.97,91.9,8.34,3.24],[473.27,65.7,6.9,2.97]
]

function approach(shop){
  const {block}=shop
  // OSM deck 1031650605 and both continuous stone rails are in streets.js.
  // The road is at .115 m on a .074 m deck. Preserve the entire traffic lane.
  for(const [x,n] of bridgeTrees){
    block('base',x,n,.077,2.03,2.03,.137,0xbab5a8,'bridge',1.15)
    block('plain',x,n,.214,1.73,1.73,.017,0x665c46,'green')
  }
  for(const [x,n,w,d] of [[421.53,148.68,38.1,8.52],[414.24,114.44,23.4,3.86]]){
    const f=frame(shop,x,n,-.011)
    f.block('path',0,0,.083,w,d,0,0xc9bdad,'bridge',1.28)
  }
  // Narrow dark bollards on the north half of the approach.
  for(let j=0;j<12;j++){
    const x=397.45+2.14*j,n=140.13-j*.021
    shop.drum('plain',x,n,.08,.082,.064,.79,0x453d38,'road',8)
    shop.drum('plain',x,n,.69,.073,.072,.076,0xeadac3,'road',8)
  }
}

export function buildEastMoat(shop){
  for(const row of ranges)tiledRange(shop,row)
  courtyard(shop)
  approach(shop)
  serviceRoom(shop,473.56,184.58,13.66,7.43,-E+.026,3.61,0xbe8775) // 419838268
  serviceRoom(shop,483.03,186.89,6.11,2.04,-E+.022,2.94,0x968e87) // 1575020317
  serviceRoom(shop,462.94,195.99,10.64,7.83,-.337,3.32,0xb4afa6)
  serviceRoom(shop,475.39,199.47,9.72,5.45,.012,3.08,0xbab2ab)
  serviceRoom(shop,486.5,199.17,10.28,5.62,.006,3.21,0xa2a198)
  serviceRoom(shop,460.52,347.24,9.79,6.64,-.011,3.29,0xa9a196)
  serviceRoom(shop,452.47,345.89,8.36,5.71,E-.009,3.46,0xb7ada4)
  serviceRoom(shop,469.17,110.95,8.86,4.44,-.292,3.07,0xa2a39e)
  serviceRoom(shop,485.02,66.16,12.17,8.72,.027,3.28,0xa1998d)
  const {block}=shop
  for(const [x,n,w,d] of [[390.22,260.2,12.36,207.89],[469.6,179.48,41.13,47.2],
    [467.33,235.8,34.52,49.36],[459.24,350.7,19.08,18.53],
    [470.86,86.96,41.04,50.92],[459.14,56.27,17.82,10.22]]){
    block('court',x,n,.052,w,d,0,0xc9bdae,'ground',1.37)
  }
  for(const [x,n,w,d] of [[449.72,236.12,.31,49.31],[449.96,179.47,.33,47.24],
    [450.37,99.68,.328,21.28],[468.23,203.03,36.47,.341],[468.45,210.51,37.48,.35]]){
    block('base',x,n,.054,w,d,1.78,0x9f9e99,W,2.81)
    block('plain',x,n,1.834,w+.18,d+.18,.167,0x66645f,R)
  }
}
