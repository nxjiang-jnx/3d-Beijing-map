// © OpenStreetMap contributors. Tight Ls around ways 42740554 and 42740573.
// Keep the paving, trees and moat approaches outside the replacement.
const c=Math.cos(.0415),s=Math.sin(.0415)
export const turretHouseBounds=[
  [[-392.47,974.89],[-392.62,956.75],[-382.01,956.66],[-381.94,965.89],[-372.97,965.81],[-372.90,974.73]],
  [[396.41,983.35],[396.57,965.20],[385.96,965.10],[385.89,974.34],[376.91,974.26],[376.83,983.18]]
].map(ring=>ring.map(([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]))
