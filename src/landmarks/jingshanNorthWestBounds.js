import {jingshanGeo} from './jingshanFrontBounds.js'

// Metres in the palace frame. Leave the carriageway, the two footways
// beside it and the bulk of the wooded slope outside the yard polygons.
const rings=[
  [[-242.36,1215.32],[-197.94,1215.32],[-199.18,1270.1],[-196.31,1307.6],
    [-187.37,1316.66],[-186.35,1338.9],[-196.85,1345.3],[-197.83,1372.21],
    [-207.92,1372.21],[-208.961,1350.07],[-239.825,1350.07]],
  [[-266.52,1198.23],[-256.71,1198.23],[-255.38,1286.09],[-263.82,1286.09]]
]
export const jingshanNorthWestBounds=rings.map(loop=>loop.map(jingshanGeo))
