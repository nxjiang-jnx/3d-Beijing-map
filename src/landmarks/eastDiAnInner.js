import {northCourt,northBlock} from './eastJingShanDetail.js'
import {frame} from './palaceCining.js'
import {templeRoof} from './eastNorthTemple.js'
import {signs} from './palaceSurface.js'

// 地安门内大街南段. © OpenStreetMap contributors, ODbL.
// gardens7/-1_-2. Beijing-3, June and December 2025. Street references:
// https://m.thepaper.cn/newsDetail_forward_7818152
// https://map.baidu.com/?panotype=street&panoid=09002200122212281020169981C
// https://map.baidu.com/?panotype=street&panoid=09002200122104230956375547C
// https://map.baidu.com/?panotype=street&panoid=09002200122212281020180291C
// https://map.baidu.com/?panotype=street&panoid=09002200122212281020110441C
// Secondary roof lines, architectural details, eaves and hidden sides
// are estimates. Coordinates in metres in the palace frame.
const B='building',W='wall',R='roof'
const rows=[
  [103,-130.276,1741.469,3.478,3.284,4.714,2.837]
]
const secondary=[

]
const walls=[

]
const pads=[

]
const beds=[

]
const blocks=[
  [62,45.942,1743.435,190.788,16.34,1.561,5,18.37,1.631,51],
  [62,59.024,1742.025,74.232,9.103,1.561,5,18.542,1.147,20],
  [62,65.736,1829.816,20.844,17.649,-0.01,5,18.37,1.631,6],
  [62,63.344,1654.749,19.412,13.72,-0.01,5,18.37,1.631,5],
  [70,-161.8,1744.09,33.719,19.815,1.57,3,10.821,1.631,9],
  [102,-113.61,1772.571,120.569,10.79,-0.02,4,12.817,1.36,32],
  [103,-114.642,1736.588,27.214,13.225,0.002,4,13.1,0,7],
  [103,-133.004,1736.385,8.762,5.899,0.002,4,12.769,0.932,2],
  [103,-109.135,1745.107,16.161,3.01,0.002,4,12.931,0.476,4],
  [105,-22.491,1742.683,191.128,15.351,1.562,5,18.37,1.631,51],
  [105,-34.645,1741.923,75.072,8.195,1.562,5,18.582,1.033,20],
  [105,-40.029,1829.804,20.502,17.199,-0.009,5,18.37,1.631,5],
  [105,-41.089,1655.278,19.564,16,-0.009,5,18.37,1.631,5],
  [111,-192.74,1761.14,65.429,11.915,1.561,3,9.267,1.501,17]
]
export const eastDiAnInnerTrees=[
  [-5,1736,8.8,3.177]
]

export function buildEastDiAnInner(shop){
  northCourt(shop,rows,secondary,walls,pads,beds)
  for(const r of blocks){
    const [i]=r
    const wall=i===62?0xe1dfd5:i===105?0xd6d0be:[0xbcb4ad,0xbbaf9f,0xc7b9a7,0xac9e91,0xc7beb2][i%5]
    const roof=i===62||i===105||i===102||i===111||i===70?0x46695f:[0x666668,0x706f6b,0x716f6e,0x777874][i%4]
    northBlock(shop,r,wall,roof)
  }
  // The long white residential wings either side of the avenue
  // have higher end bays, projecting balconies and green tile caps.
  for(const [x,n,angle,side]of [[45.942,1743.435,1.561,1],[-22.491,1742.683,1.562,-1]]){
    const g=frame(shop,x,n,angle)
    for(const k of signs){
      const end=frame(g,k*85.966,0,0)
      end.block('plain',0,0,18.111,14.117,12.822,2.877,0xc6beb1,B)
      templeRoof(end,17.321,15.661,20.993,2.291,'green',8.088,0,false,true)
      for(let i=-2;i<=2;i++)end.block('plain',i*2.566,side*6.47,19.163,1.432,.251,1.257,0x4b5759,B)
    }
    const v=side*8.179
    for(let j=-8;j<=8;j++){
      const u=j*8.618
      for(let t=1;t<=4;t++){
        const z=.476+t*3.517
        g.block('plain',u,v+side*.357,z,6.687,1.348,.221,0xc2bcb3,B)
        g.block('plain',u,v+side*.917,z+.195,6.611,.153,.767,0xbab5ae,B)
        for(let m=-3;m<=3;m++)g.block('plain',u+m*1.055,v+side*.916,z+.797,.063,.117,.467,0x575b59,B)
        g.block('plain',u,v+side*.916,z+1.223,6.651,.126,.082,0x525650,B)
      }
    }
    if(side<0){
      // The western wing faces a dark open fence and mature street trees.
      for(const u of [-50.317,51.07]){
        g.block('base',u,side*15.116,.068,84.354,.361,.437,0x8d857a,W,1.214)
        for(const z of [.519,1.616])g.block('plain',u,side*15.116,z,84.389,.102,.082,0x3c433e,W)
        for(let i=-72;i<=72;i++)
          g.block('plain',u+i*.58,side*15.116,.446,.056,.076,1.368,0x3f4742,W)
      }
      continue
    }
    g.block('base',0,side*15.116,.068,186.727,.368,2.475,0xd1cabc,W,1.692)
    for(let t=-18;t<=18;t++)g.block('plain',t*5.044,side*15.116,.13,.369,.427,2.622,0x616665,W)
    g.block('plain',0,side*15.116,2.543,186.765,.572,.155,0x46534f,R)
  }
}
