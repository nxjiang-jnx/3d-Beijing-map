// Strip on the land side of the moat and the two rooms flanking the bridge.
// Leave the existing deck, access roads, the long north range (n >= 166),
// and the shared boundary with 468870459 and 468870457 untouched.
const c=Math.cos(.0415),s=Math.sin(.0415)
export const southMoatBounds=[
  [[-396.2,154.6],[-382.8,154.6],[-382.8,163.8],[-396.2,163.8]],
  [[-393.6,98.2],[-380.3,98.2],[-380.3,107.6],[-393.6,107.6]],
  [[-485,149],[-447,149],[-447,199],[-485,199]],
  [[-486,108.9],[-486,40],[-485,40],[-485,-17],[-479.82,-17.2],
   [-479.52,-43.77],[-466.97,-43.63],[-467.07,-35.37],[-458.08,-35.27],
   [-446,-35.2],[-446,108.9]]
].map(ring=>ring.map(([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]))
