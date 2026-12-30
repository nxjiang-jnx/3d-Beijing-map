// Inner enclosure of the Imperial Ancestral Temple. Keep the surrounding
// cypress grove, the road outside the west wall and the approach to Duanmen.
// The detached small square at the east is 685285686.
const c=Math.cos(.0415),s=Math.sin(.0415)
export const taimiaoBounds=[
  [[109.43,-411.73],[201.11,-411.56],[201.11,-412.93],[223.56,-412.97],
   [223.56,-411.68],[318.76,-412.18],[319.65,-140.23],[226.8,-139.87],
   [226.8,-137.94],[202.12,-137.91],[202.12,-139.84],[110.25,-139.42]],
  [[349.98,-387.67],[356.53,-387.67],[356.53,-381.19],[349.98,-381.19]]
].map(p=>p.map(([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]))
