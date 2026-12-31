import {northCourt} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {gardenHall,templeRoof,veranda,stoneStairs} from './eastNorthTemple.js'
import {brickScreen} from './eastStreetWorkshop.js'
import {pitchRoof} from './palaceChaofang.js'
import {glyph} from './palaceChangyin.js'
import {signs} from './palaceSurface.js'

// 万佛楼遗址与宝积楼. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://www.meipian.cn/5707r82h
// https://www.meipian.cn/58sa6zio
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',W='wall'
const rows=[
  [117,-840.285,1902.375,5.727,3.103,4.737,3.119,0.804,2,[1]],
  [130,-851.696,1963.693,73.189,1.579,4.709,2.762],
  [136,-908.37,1918.415,14.225,5.6,0.007,3.304,1.333,4,[2]],
  [137,-900.11,1913.918,5.2,2.391,-0.041,2.798],
  [139,-920.735,1908.893,7.215,4.189,0.004,3.119,1.034,2,[1]],
  [145,-959.231,1892.395,6.14,1.847,0.162,2.774]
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
  [116,-846.145,1897.41,14.766,6.931,1.616,4.512,2.005,3,"grey","garden",""],
  [118,-853.354,1919.629,26.196,8.989,0.031,4.88,2.515,5,"grey","garden",""],
  [118,-845.783,1910.847,11.608,8.259,0.031,4.749,2.334,3,"grey","garden",""],
  [129,-845.225,1941.31,20.009,6.515,1.574,4.437,1.902,5,"grey","garden",""],
  [131,-910.44,1937.59,21.82,10.726,1.579,6.281,2.946,5,"green","red",""],
  [132,-862.29,1938.915,19.068,10.628,1.597,5.173,2.922,3,"grey","garden",""],
  [133,-886.015,1917.085,19.973,10.899,-0.002,5.222,2.989,5,"grey","garden",""],
  [134,-861.17,1900.69,13.297,10.316,1.559,5.118,2.844,3,"grey","garden",""],
  [135,-908.23,1900.275,14.299,10.415,1.563,5.135,2.869,3,"grey","garden",""],
  [138,-933.58,1923.71,7.668,6.799,0.009,4.488,1.972,1,"grey","open",""],
  [140,-921.5,1898.09,11.81,6.019,1.594,4.348,1.779,3,"grey","garden",""],
  [141,-943.858,1949.81,22.053,11.542,1.606,5.657,2.996,5,"green","red","宝积楼"],
  [142,-919.62,1959.765,9.634,6.916,1.58,4.509,2.001,3,"grey","garden",""]
]
export const eastBaoJiTrees=[
  [-896,1957,8.74,3.11],
  [-888,1951,9.72,3.82],
  [-880,1959,8.43,3.37],
  [-875,1945,10.18,3.84],
  [-915,1974,8.63,3.74],
  [-880,1984,8.92,3.51],
  [-842,1979,8.26,3.66],
  [-846,1993,9.32,3.11],
  [-826,1960,10.11,4.07],
  [-837.238,1948.414,7.619,3.024],
  [-881,1931,11.3,3.91]
]
// The front of Baoji faces east. The lower three bays are full-height
// doors, flanked by two sill windows. All five upper bays are windows.
function baoJi(shop,x,n,w,d,a,e,rise){
  const f=frame(shop,x,n,a),base=.846,pitch=3.851,red=0x8b281d,gold=0xcb9042
  f.block('base',0,0,.087,w-.506,d-.342,base-.087,0xc6b9a9,B,1.517)
  f.block('plain',0,0,base,w-1.741,d-3.844,5.749,red,W)
  veranda(f,pitch*5,d-2.145,base,e,5,'red',true)
  stoneStairs(f,0,-d/2+.172,11.704,base)
  templeRoof(f,w,d,e,1.573,'green',w-2.787,d-4.276)
  const upper=e+1.351,high=upper+4.01
  f.block('plain',0,0,upper-.644,w-2.598,d-4.024,4.654,red,W)
  for(let l=0;l<2;l++){
    const h=l?upper:base,b=(l?d-4.024:d-3.844)/2,p=l?3.735:pitch
    for(const k of signs){
      const g=frame(f,0,k*b,k>0?Math.PI:0)
      if(l){
        g.block('plain',0,0,h,w-2.314,.376,.418,0xa03a22,B)
        g.block('eastFrieze',0,0,h+3.046,w-2.075,.386,.932,0xf2eddb,B,p)
        for(const v of [3.133,3.749])g.block('plain',0,-.221,h+v,w-2.014,.131,.077,0x997739,B)
      }
      for(let j=-2;j<=2;j++){
        const u=j*p,sill=l?.62:Math.abs(j)===2?1.172:.062
        const y=h+sill,H=(l?2.893:3.749)-sill,leaf=(p-.388)/4
        if(sill>1)g.block('base',u,-.052,h,p-.049,.277,sill,0x938574,B,1.374)
        g.block('plain',u,-.091,y,p-.245,.203,H,0x4f201b,B)
        for(let i=0;i<4;i++){
          const t=u+(i-1.5)*leaf,full=sill<.2
          if(full)g.block('door',t,-.23,y,leaf-.042,.113,1.373,0x8d3025,B,.923)
          g.block('lattice',t,-.228,y+(full?1.373:0),leaf-.048,.13,H-(full?1.373:0),0x933729,B,.744)
          for(const q of signs){
            g.block('plain',t+q*(leaf/2-.068),-.324,y,.044,.046,H,gold,B)
            for(const z of [y+.247,y+H-.289])g.block('plain',t+q*.137,-.327,z,.22,.045,.064,gold,B)
          }
          const handle=y+(full?1.447:H*.5)
          g.block('plain',t+.254,-.331,handle-.186,.097,.055,.396,0xe0ad52,B)
        }
        for(const z of [y,y+H])g.block('plain',u,-.314,z,p-.279,.113,.081,gold,B)
        if(l)g.block('plain',u-p*.5,-.128,h,.196,.454,3.523,0xaa3326,B)
      }
      if(l){
        g.block('plain',0,-.401,h+2.727,2.491,.216,.912,0x411d1f,B)
        glyph(g,0,-.526,h+3.181,2.132,.551,'樓積寶',0xeac068)
      }
    }
  }
  pitchRoof(f,w-.587,d-1.531,high,high+rise)
}
export function buildEastBaoJi(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const [id,...hall] of halls){
    if(id===141)baoJi(shop,...hall)
    else gardenHall(shop,...hall)
  }
  brickScreen(shop,-934.47,1931.845,-916.63,1932.189,2.618)
  brickScreen(shop,-934.71,1963.283,-915.64,1962.49,2.618)
}
