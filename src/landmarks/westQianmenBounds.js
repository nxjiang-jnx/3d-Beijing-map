const c=Math.cos(.0415),s=Math.sin(.0415)
const geo=([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]
// Building returns only. Retain public streets, rail tracks and trees.
const areas=[
  [[-583.7969,-1333.0521],[-470,-1337.779],[-470,-1322],[-452,-1322],[-452,-1338.526],[439.3214,-1375.5359],[418.0795,-1887.0951],[-605.0388,-1844.6113],[-586.889,-1407.52],[-560,-1407.52],[-560,-1393.105],[-586.29,-1393.105]]
]
export const westQianmenBounds=areas.map(ring=>ring.map(geo))
// Only the paved tram corridor, shop windows and north station forecourt.
// Do not hide hutong trees, the roadside plane trees or bus shelters.
export const westQianmenGardenBounds=[
  [[-22,-1708],[-21,-1737],[-22,-1773],[-22,-1848],[4,-1848],[5,-1761],[12,-1748],[11,-1708]],
  [[165,-1534],[182,-1534],[182,-1576],[165,-1576]]
].map(ring=>ring.map(geo))
