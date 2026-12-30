// Oriental Plaza podium on the 1_1_0 June and December orthophotos.
// Covers gardens7/1_0 towers 12, 21, 23, 25, 26, 64, 91, 92, 94, 95,
// 100 and overlapping small fixtures 20, 22, 93. The bookshop and
// detached entrances along East Chang'an Avenue are outside this ring.
export const wfOrientalBounds=[
  [[4,9],[11,3],[154,3],[166,7],[318,7],[334,-2],[474,-2],[481,5],
    [481,123],[474,141.9],[334,141.9],[318,138.1],[166,138.1],
    [151,141],[21,141],[5,123]]
].map(ring=>ring.map(([x,z])=>{
  const c=Math.cos(.033),s=Math.sin(.033)
  return [116.3908+(1250+c*x+s*z)/85500,39.914-(594-s*x+c*z)/111034]
}))
