// Inner enclosure of the Imperial Ancestral Temple. Keep the surrounding
// cypress grove, the road outside the west wall and the approach to Duanmen.
// The detached small square at the east is 685285686. Cut around the
// measured east 朝房 (638170124) and its two projections. The short
// northern strips lie in the tree belt along the south bank.
const c=Math.cos(.0415),s=Math.sin(.0415)
const rect=(x,n,w,h)=>[[x,n],[x+w,n],[x+w,n+h],[x,n+h]]
export const taimiaoBounds=[
  [[109.43,-411.73],[201.11,-411.56],[201.11,-412.93],[223.56,-412.97],
   [223.56,-411.68],[318.76,-412.18],[319.65,-140.23],[226.8,-139.87],
   [226.8,-137.94],[202.12,-137.91],[202.12,-139.84],[110.25,-139.42]],
  rect(349.98,-387.67,6.55,6.48),
  rect(13.51,-230.2,38.61,104.02),
  rect(65.58,-183.41,16.19,17.95),
  rect(63.41,-237.31,20.5,22.28),
  rect(63.87,-137.09,22.24,6.164),
  rect(83.1,-150.92,6.62,9.074),
  rect(87.02,-124.18,3.67,3.724),
  rect(97.83,-87.2,14.56,13.22),
  rect(236.28,-97.65,15.83,17.733),
  rect(303.72,-81.02,7.12,5.62)
].map(p=>p.map(([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]))
