// Zhongshan Park west side. © OpenStreetMap contributors, ODbL.
// Palace metres, east / north. Keep the adjoining ranges in nanStreet
// intact, as well as the public carriageway, hutongs and service driveway.
const c=Math.cos(.0415),s=Math.sin(.0415)
const geo=([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]
const rect=(l,b,r,t)=>[[l,b],[r,b],[r,t],[l,t]]
export const westGardenBounds=[
  rect(-477.14,-84.58,-460.89,-76.51), // #367, 650008856
  rect(-476.85,-130.57,-465.3,-85.74), // #371, 650008858
  rect(-442.11,-104.26,-435.29,-85.27), // #370, tree cover
  rect(-445.89,-136.19,-437.86,-116.08), // #373, tree cover
  rect(-473.56,-148.26,-465.59,-134.72), // #372, perimeter
  // #380–383, gate enclosure. This ends before the public path.
  [[-476.21,-156.27],[-470.49,-156.27],[-470.49,-153.85],[-458.89,-153.85],
   [-458.89,-157.85],[-450.15,-157.85],[-450.15,-181.1],[-471.45,-181.1],
   [-471.45,-171.26],[-476.21,-171.26]],
  rect(-470.24,-203.29,-462.24,-185.99), // #384
  rect(-470.09,-218.41,-460.02,-209.08), // #385
  rect(-470.42,-259.91,-460.29,-242.76), // #386
  // #374, 687596274: visible lawn and regular tree rows, not a roof.
  rect(-380.46,-198.23,-356.12,-174.22),
  rect(-403.68,-284.85,-387.59,-276.67), // #392, 650009396
  rect(-405.05,-228.44,-391.83,-210.11), // #379
  rect(-370.47,-257.24,-365.48,-252.3), // #393
  rect(-179.32,-204.38,-168.25,-198.02), // #172
  rect(-72.28,-204.13,-65.39,-193.23), // #165
  rect(-49.02,-166.34,-44.48,-160.93), // #248
].map(p=>p.map(geo))
