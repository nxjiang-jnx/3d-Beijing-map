// © OpenStreetMap contributors, ODbL. Keep the street, canal and park paths
// outside these masks. The renderer tests the mean of the outer ring vertices.
const c=Math.cos(.0415),s=Math.sin(.0415)
const geo=([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]
const rect=(a,b,u,v)=>[[a,b],[u,b],[u,v],[a,v]]
export const nanStreetBounds=[
  rect(-516.32,163.72,-510.61,166.59), // #326, divided into open shelters
  rect(-518,175,-507,203),
  [[-518,107],[-505,107],[-499,-92],[-509,-92],[-514,66],[-518,66]],
  [[-510,-132],[-495,-132],[-493,-258],[-514,-258],[-515,-174],[-510,-174]],
  // The irregular adjoining range stops at 650006877. Keep the southern
  // recess open and do not mask the uncertain narrow roof of 650008856.
  [[-480,-43.78],[-466.97,-43.63],[-467.07,-35.37],[-458.08,-35.27],[-447,-38],
    [-446.5,-86],[-459,-86],[-459,-54.6],[-475.8,-54.6]],
  rect(-477.5,-73.7,-460,-62),rect(-465,-106.4,-448.7,-89),
  rect(-481,-325,-416,-269),
].map(poly=>poly.map(geo))
