import {northCourt,northBlock,laneGate} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {gardenHall} from './eastNorthTemple.js'
import {brickScreen} from './eastStreetWorkshop.js'
import {glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'

// 美后肆时市民文化中心. © OpenStreetMap contributors, ODbL.
// gardens7/1_-2. Beijing-3, June and December 2025. Street references:
// https://weibo.com/ttarticle/p/show?id=2309405073341802479921
// https://map.baidu.com/?panotype=street&panoid=09002200121901241347029432K
// https://map.baidu.com/?panotype=street&panoid=09002200121707091425142222M
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',G='ground',W='wall',R='roof'
const rows=[
  [841,1171.215,1847.37,18.695,3.915,0.054,3.304,0.976,5,[2]],
  [842,1146.883,1844.732,3.799,3.408,1.53,3.304,0.868,1,[0]],
  [843,1135.61,1827.48,47.41,42.04,-0.018,0]
]
const secondary=[
  [1150.606,1850.016,21.315,4.747,-0.041,3.588,1.149,6,[1,4]]
]
const walls=[
  [1140.093,1847.984,1139.571,1835.24,2.592]
]
const pads=[

]
const beds=[

]
const blocks=[
  [840,1175.582,1821.72,26.425,12.899,0,2,7.551,0,7]
]
export const eastMeiHouHallTrees=[
  [1109,1823,9.1,3.285],
  [1145,1840,8.1,2.924],
  [1160,1835,8.7,3.141]
]
// Grey courtyard and low entrance in front of the glazed cultural centre.
// Split the L at its inner corner, leaving the east pocket open.
function cultureHouse(shop){
  const f=frame(shop,1135.61,1827.48,-.018)
  f.block('slab',0,0,.066,46.804,41.614,.061,0xb9b3a3,G,1.382)
  const wing=frame(f,-9.819,13.609,-Math.PI/2)
  wing.block('plain',0,0,.143,13.471,24.469,12.811,0xb8b7ac,W)
  wing.block('plain',0,0,12.954,13.954,24.822,.383,0xc1c0b4,R)
  for(const k of signs){
    for(let i=0;i<4;i++){
      const z=.397+i*3.024
      wing.block('plain',k*6.836,0,z,.399,24.409,2.581,0x71858a,B)
      wing.block('plain',0,k*12.295,z,13.423,.191,2.536,0x87969b,B)
      for(let j=-5;j<=5;j++)wing.block('plain',k*7.002,j*2.309,z,.251,.152,2.749,0xceccc2,B)
      for(let j=-3;j<=3;j++)wing.block('plain',j*2.143,k*12.406,z,.121,.214,2.775,0xd4cdc3,B)
    }
  }
  gardenHall(f,-.741,1.627,40.66,8.649,0,4.332,2.29,9,'grey','garden')
  gardenHall(f,16.286,-8.489,10.761,8.271,Math.PI/2,3.991,2.091,3,'grey','garden')
  gardenHall(f,-14.783,-8.482,10.74,7.447,-Math.PI/2,3.832,1.848,3,'grey','garden')
  gardenHall(f,.945,-17.294,36.123,6.487,0,4.26,1.911,9,'grey','garden')
  // The outer name wall faces Meishuguan Houjie.
  const west=frame(f,-22.909,-1.081,-Math.PI/2)
  west.block('base',2.193,0,.096,17.283,.492,1.812,0x777673,W,1.318)
  west.block('plain',2.193,0,1.908,17.344,.588,.139,0x575855,W)
  glyph(west,2.143,-.304,1.154,12.26,.784,'美后肆时景山市民文化中心',0xeee6d3)
  laneGate(shop,1112.419,1838.33,-1.589)
  brickScreen(shop,1112.14,1840.524,1112.34,1846.76,2.438)
  brickScreen(shop,1112.79,1814.315,1112.71,1807.15,2.417)
}
export function buildEastMeiHouHall(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=[0xbcb4ad,0xbbaf9f,0xc7b9a7,0xac9e91,0xc7beb2][i%5]
    const roof=[0x666668,0x706f6b,0x716f6e,0x777874][i%4]
    northBlock(shop,r,wall,roof)
  }
  cultureHouse(shop)
}
