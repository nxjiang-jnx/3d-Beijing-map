import {northCourt} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {gardenHall,templeRoof,veranda,stoneStairs} from './eastNorthTemple.js'
import {brickScreen} from './eastStreetWorkshop.js'
import {glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'

// 西天梵境大慈真如宝殿. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://new.qq.com/rain/a/20221207A0386H00
// https://www.sina.cn/news/detail/4782930590958470.html
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',G='ground'
const rows=[
  [55,-648.325,2056.59,16.409,4.615,4.712,3.304,1.124,4,[2]],
  [56,-668.81,2079.08,39.03,22.46,-0.016,0],
  [57,-699.794,2080.301,6.2,4.904,4.73,3.119,1.186,2,[1]]
]
const secondary=[

]
const walls=[

]
const pads=[

]
const beds=[

]
const halls=[
  [58,-695.74,2057.079,19.6,7.715,1.559,4.652,2.199,3,"green","garden",""]
]
export const eastDaCiTrees=[
  [-682,2063,7.1,2.84],
  [-656.2,2063.1,8.7,3.37],
  [-686,2052,11.2,4.02],
  [-653,2051,8.2,3.04],
  [-689,2094,7.64,3.37],
  [-660,2096,9.27,3.69]
]
// Daci is a five-bay Ming timber hall. The exposed column lines are
// unpainted nanmu. Reference for the lack of polychrome and two hip roofs:
// https://www.sina.cn/news/detail/4782930590958470.html
function daCi(shop){
  const f=frame(shop,-668.805,2079.085,-.016)
  f.block('base',0,0,.071,38.282,21.853,1.328,0xc9c1b3,B,1.735)
  f.block('base',0,0,1.399,38.621,22.074,.232,0xe3ddcf,B,1.777)
  veranda(f,34.835,18.155,1.631,8.461,5,'brown')
  templeRoof(f,38.73,22.151,8.461,2.247,'black',29.764,13.425)
  f.block('eastTimber',0,0,9.754,29.411,13.188,2.846,0x5b3930,B,1.318)
  for(const k of signs){
    for(let i=0;i<=5;i++)f.drum('plain',(i-2.5)*5.771,k*6.531,10.441,.255,.229,1.792,0x523626,B,12)
    for(const h of [10.749,11.964,12.347]){
      f.block('plain',0,k*6.767,h,29.411,.414,.161,0x774c32,B)
      f.block('plain',k*14.411,0,h,.441,13.581,.161,0x774c32,B)
    }
  }
  templeRoof(f,33.221,17.409,12.567,4.034,'black',17.832)
  f.block('plain',0,-9.696,6.376,5.182,.258,1.104,0x35291e,B)
  glyph(f,0,-9.874,6.932,4.597,.721,'大慈真如宝殿',0xd5a951)
  f.block('base',0,-13.338,.068,17.842,4.675,1.563,0xccc4b8,B,1.771)
  stoneStairs(f,0,-15.664,9.167,1.621)
  for(const k of signs){
    for(let i=0;i<5;i++){
      const u=k*(4.711+i*1.025)
      f.block('base',u,-15.625,1.631,.238,.249,1.071,0xddd7ca,B,1.297)
      if(i<4)f.block('base',u+k*.511,-15.625,1.786,.862,.162,.598,0xc9c3b9,B,1.112)
      f.drum('base',u,-15.625,2.701,.154,.097,.162,0xdad6cb,B,8)
    }
    for(const z of [1.86,2.382])f.block('plain',k*6.765,-15.627,z,4.258,.229,.115,0xe0d9ca,B)
  }
}
export function buildEastDaCi(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const [, ...hall] of halls)gardenHall(shop,...hall)
  daCi(shop)
  shop.block('slab',-669.021,2052.306,.082,40.883,14.674,0,0xb7ac99,G,1.674)
  brickScreen(shop,-689.723,2067.11,-690.217,2045.678,2.972)
  brickScreen(shop,-647.655,2067.38,-647.979,2046.271,2.972)
}
