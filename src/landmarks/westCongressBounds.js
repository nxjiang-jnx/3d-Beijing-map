const c=Math.cos(.0415),s=Math.sin(.0415)
const geo=([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]
// Replace building footprints in 0_-1_2 and 0_0_2, including four
// landmarks already detailed in square.js. Preserve streets and trees.
const areas=[
  [[-562.555,-821.493],[460.5633,-863.9768],[439.3214,-1375.5359],[-452,-1338.526],[-452,-1322],[-470,-1322],[-470,-1337.779],[-583.7969,-1333.0521]]
]
export const westCongressBounds=areas.map(ring=>ring.map(geo))
