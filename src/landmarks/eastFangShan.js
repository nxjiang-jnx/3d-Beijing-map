import {northCourt} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {gardenHall,stoneStairs} from './eastNorthTemple.js'

// 仿膳与北岸水榭. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://k.sina.com.cn/article_7032852263_p1a330cf2700100jirj.html
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const rows=[
  [95,-820.51,1978.52,8.504,4.115,4.715,3.304,1.018,2,[1]],
  [112,-737.711,1935.5,7.155,2.936,4.985,3.119,0.768,2,[1]],
  [119,-822.301,1919.741,8.005,4.293,-0.041,3.119,1.056,2,[1]],
  [119,-824.78,1926.293,7.815,2.512,4.671,2.804],
  [122,-805.354,1890.015,6.502,5.431,4.74,3.119,1.297,2,[1]],
  [125,-739.99,1962.54,47.14,45.68,0.114,0]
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
  [96,-808.1,1977.355,19.463,11,0.009,5.24,3.014,3,"grey","garden",""],
  [120,-807.006,1921.111,19.978,11.545,0.047,5.338,3.149,5,"grey","garden",""],
  [121,-822.9,1902.943,10.583,8.615,1.566,4.813,2.423,3,"grey","garden",""],
  [123,-788.874,1902.753,10.828,8.745,1.611,4.836,2.455,3,"grey","garden",""],
  [124,-790.625,1937.722,11.099,7.915,1.573,4.688,2.249,3,"grey","garden",""],
  [126,-772.041,1969.466,18.744,8.208,1.688,4.74,2.322,3,"grey","garden",""],
  [127,-807.74,1952.215,18.165,9.524,0.029,4.976,2.648,3,"grey","garden",""],
  [128,-822.93,1937.142,11.728,6.615,1.572,4.455,1.927,3,"grey","garden",""]
]
export const eastFangShanTrees=[
  [-765,1954,9.89,3.34],
  [-770,1987,8.61,3.04],
  [-751,1990,8.62,3.57],
  [-733,1993,9.2,3.62],
  [-716,1987,8.57,3.47],
  [-797,1968,9.43,3.15],
  [-791,1951,8.29,3.83],
  [-812,1938,11.3,4.62],
  [-805,1908,8.48,3.83],
  [-797,1884,8.82,3.43]
]
function fangShan(shop){
  const f=frame(shop,-740.015,1962.716,.114)
  // The source polygon encloses a lower southern wing and a raised
  // northern dining room. Preserve the indentation by the west path.
  gardenHall(f,-2.018,11.956,42.182,18.266,-.002,7.152,4.18,7,'grey','red','仿膳')
  gardenHall(f,3.274,-4.356,26.884,10.493,0,4.244,2.673,5,'grey','garden')
  gardenHall(f,-15.226,-4.63,13.121,8.725,Math.PI/2,4.118,2.094,3,'grey','garden')
  gardenHall(f,5.377,-16.101,11.967,9.786,0,4.619,2.934,3,'grey','red')
  for(const i of [-1,1])gardenHall(f,i*17.931,-10.495,7.978,5.423,Math.PI/2,4.054,1.783,3,'grey','open')
  stoneStairs(f,5.416,-21.094,4.038,.537)
}
export function buildEastFangShan(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const [, ...hall] of halls)gardenHall(shop,...hall)
  fangShan(shop)
}
