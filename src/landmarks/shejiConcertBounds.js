// Palace metres. Keep the existing east and south altar enclosure, the
// east entrance and the two lines of 朝房. Separate masks preserve the
// existing trees and footways between the music hall and the teahouse.
const c=Math.cos(.0415),s=Math.sin(.0415)
const rect=(x,n,w,h)=>[[x,n],[x+w,n],[x+w,n+h],[x,n+h]]
export const concertBounds=[
  [[-176.34,-290.64],[-115.82,-290.64],[-116.3,-375.69],
    [-152.61,-375.69],[-152.61,-360.1],[-159.14,-355.4],
    [-181.69,-334.88],[-181.69,-320.52],[-172.45,-316.31]],
  // The southwest apron is light paving in both orthophotos. Suppress
  // duplicate crown samples right across the concert hall approach.
  [[-185.16,-332.58],[-165.48,-338.93],[-152.23,-350.46],
    [-153.51,-359.24],[-175.18,-359.02],[-184.13,-359.81],
    [-191.57,-358.33],[-191.27,-355.37],[-185.28,-352.72]],
  rect(-158.61,-407.33,38.47,31.57),
  // The two old tree clusters in front of the tea house each contain
  // several adjacent crown samples. Replace them with four trunks, away
  // from the central stone, the stair and the north / south path.
  rect(-112.64,-431.26,28.57,37.78),
  rect(-105.2,-356.43,17.72,22.2),
  rect(-78.15,-387.28,15.38,9.76),
  rect(-79.65,-419.06,14.17,10.42)
].map(p=>p.map(([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]))
