// Ground outlines from gardens7, © OpenStreetMap contributors, ODbL.
// In the same east/south frame as Beijing apm. The inlay, clock tower and
// trees in the square are built with the opposite pavement in apmStreet.
export const oldStore=[ // 1_0 #186, way 258088834
  [-68.3,126.6],[-123.5,125.4],[-124.5,167.7],[-69.3,168.9]
]
export const northBlock=[ // 1_0 #173, way 1393470225
  [-120.5,-60.7],[-121.2,-33.1],[-35.4,-31],[-34.7,-60.6],[-120.5,-62.7]
]
export const yuhua=[ // 1_0 #178, way 521024099, superseded by excavation
  [-39.8,-28],[-86.9,-28.4],[-87,-21.6],[-90,-21.6],[-90.2,-5.7],
  [-72.3,-5.5],[-72.1,-17.9],[-60.2,-17.8],[-60.4,-4],[-76.3,-4.1],
  [-76.4,10.1],[-86.6,10],[-86.7,25.1],[-60.5,25.3],[-60.3,7.9],
  [-42.8,8.1],[-42.7,-6.9],[-39.9,-8.2]
]
export const taohui=[ // 1_-1 #1112, way 262848828
  [-41.5,-167.6],[-83.3,-168.4],[-84.1,-128.1],[-92.9,-128.1],
  [-93.5,-98.6],[-59.1,-97.9],[-59,-102.3],[-53.5,-104.1],[-47,-111.5],
  [-46.9,-117.4],[-42.4,-117.3]
]
// This strip is a pedestrian canopy in front of the worksite, #177.
const strip=[[-40.3,-.3],[-35.6,-7.9],[-36.8,-8.7],[-41.6,-1.1]]
const geo=([x,z])=>[
  116.3908+(1234.3+.99945*x+.03312*z)/85500,
  39.914-(70.6-.03312*x+.99945*z)/111034
]
export const wfWestBounds=[oldStore,northBlock,yuhua,strip,taohui].map(r=>r.map(geo))
// Stop short of the Dong'anmen carriageways and the eastern mall apron.
export const northWalk=[
  [-41.5,-174],[-10,-174],[-10,-90],[-93.5,-90],...taohui.slice(4)
]
export const wfWalkBounds=[northWalk.map(geo)]
