// OSM way 476128760, © OpenStreetMap contributors, ODbL.
// Retain the two notches at the crossing under the enclosed bridge.
const footprint=[
  [1017.4,268.2],[947.7,272.8],[957.8,303.4],[965.2,308.9],[987.2,306.6],
  [988.1,327.6],[980.3,326.7],[973.9,348.2],[976.2,354.1],[993.1,354.1],
  [997.3,350],[1002.3,329.4],[1033,325.8],[1023.4,350.9],[1028,355.5],
  [1056.9,356],[1059.6,350.5],[1067.4,350.5],[1071.1,355],[1093.6,354.1],
  [1098.2,345],[1112.9,345.4],[1115.6,352.3],[1195.4,351.8],[1194.5,334],
  [1202.7,332.6],[1202.1,264.2],[1055.1,266.4],[1046.3,271.4],[1036.7,308.4],[1006,309.8]
]
// Green at WF Central and the retained hutong courtyard. The 0_0 source
// has two nearly 22 m high blocks (291/292) occupying the grass and
// garden. 290, 293 and 294 intersect the low west range and tree belts.
const green=[[882,268],[948,265.4],[965,307.5],[987.8,306.9],
  [988.5,327.7],[980.8,327.3],[973.8,352.4],[895,353.7],[883,336.2]]
export const wfCentralBounds=[footprint,green].map(ring=>ring.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))
export const wfWorld=(x,z,h=0)=>[x,h,z]
