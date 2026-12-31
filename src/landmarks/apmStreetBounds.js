// Metres in the apm frame. Ground-level rings from gardens7 1_0,
// © OpenStreetMap contributors. Kept separate from the pedestrian surface
// since a vegetation exclusion must never remove adjoining buildings.
export const muslimPlan=[ // 180, https://www.openstreetmap.org/way/784165274
  [-36.1,42.6],[-36.3,8.1],[-42.8,8.1],[-60.3,7.9],
  [-60.5,25.3],[-60,39.8],[-56.1,39.8],[-56.1,42.8]
]
export const storePlan=[ // 179, https://www.openstreetmap.org/way/1393470224
  [-38.6,52.1],[-94.7,52.6],[-94.1,107.9],[-38.2,107.5]
]
// Two detections without a corresponding OSM building ID. The 2025 June
// image shows a 井 paving inlay at 191 and a tree at 226. Neither has a
// lasting roof in December. The seasonal kiosks are not permanent buildings.
const inlay=[[-49.5,140.1],[-38.9,139.6],[-39.5,129],[-50.1,129.6]]
const pit=[[-14.2,232.4],[-8.7,232.4],[-8.2,217.6],[-13.6,217.6]]
const geo=([x,z])=>[
  116.3908+(1234.3+.99945*x+.03312*z)/85500,
  39.914-(70.6-.03312*x+.99945*z)/111034
]
// Caichang Hutong, OSM way 59174493, first segment of gardens7/1_0.
// Its centreline continues to the pedestrian axis. End the raised kerbs
// at the mouth of the lane instead of running them over the plaza.
export const caichang=[[-58.915,42.82],[-36.16,42.68],[-36.16,47.14],[-58.915,47.28]]
export const apmStreetBounds=[muslimPlan,storePlan,inlay,pit,caichang].map(r=>r.map(geo))

// The pavement turns around the Apple Store and stops at the mouths
// of Caichang, Daruanfu, Datianshuijing and Shuaifuyuan hutongs.
export const walkPlan=[
  [-34.7,-68],[33,-68],[33,-62],[23.5,-59.85],[13.69,-53.78],
  [6.5,-45.31],[3.89,-35.79],[4,0],[0,0],[0,298.8],
  [-34,298.8],[-34,283.3],[-40.3,260.8],[-38.6,192.4],
  [-34.7,185],[-34.7,172.2],[-68.8,169],[-68.3,126.6],
  [-38.2,107.5],[-38.6,52.1],[-36.1,48],[-36.1,42.6],
  [-36.3,8.1],[-39,8.1],[-39,-27.9],[-35.4,-31]
]
export const apmWalkBounds=[walkPlan.map(geo)]
