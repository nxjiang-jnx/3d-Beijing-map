import {jingshanGeo} from './jingshanFrontBounds.js'

// The plaza to the south has two distinct lateral arches. The gardens
// to either side of the plaza remain outside the paved enclosure.
export const jingshanShouhuangBounds=[
  [[-63.289,1453.568],[-15.046,1452.719],[-16.652,1399.688],
    [-3.114,1399.157],[-3.293,1382.783],[12.043,1382.819],[12.28,1398.462],
    [28.965,1398.177],[29.93,1451.137],[77.911,1450.861],
    [79.882,1583.713],[-60.703,1586.149]]
].map(loop=>loop.map(jingshanGeo))
