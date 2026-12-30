// Macau Center ground parcel. Its hotel is wholly inside the same block.
// OpenStreetMap contributors, ways 986528990 and 368736558 (ODbL).
// The small separate polygon south of the lane is the planted island
// seen in both 2025 Beijing-3 views, gardens7/1_0/199.
export const wfMacaoBounds=[
  [[1435,4.4],[1363.1,4.9],[1363.9,122.2],[1435.8,121.7],[1435.7,106.5],[1435.7,103]],
  [[1369.1,150.5],[1411.4,150.5],[1411.5,142.3],[1369.2,142.3]]
].map(ring=>ring.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))
