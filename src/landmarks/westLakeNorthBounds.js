const c=Math.cos(.0415),s=Math.sin(.0415)
const geo=([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]
// The existing parkBounds mask continues to cover the island itself.
const areas=[
  [[-999,1233],[-933,1236],[-934,1272],[-955,1302],[-977,1303],[-998,1268]],
  [[-476,1403],[-465,1403],[-465,1414],[-476,1414]],
  [[-754,1231],[-525,1231],[-525,1411],[-548,1481],[-710,1484],[-760,1392]]
]
export const westLakeNorthBounds=areas.map(p=>p.map(geo))
