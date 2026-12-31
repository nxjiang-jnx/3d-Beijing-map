import {jingshanGeo} from './jingshanFrontBounds.js'

// Follow the eastern garden wall rather than erasing the street beyond it.
// Only the two footprints at the mountain path are cleared on the hillside.
export const jingshanEastGardenBounds=[
  [[78.6,1452.89],[131.1,1452.31],[131.2,1396.67],[126.2,1396.56],
    [126.66,1345.44],[160.21,1318.05],[198.27,1253.12],[240.17,1253.57],
    [240.18,1314.85],[235.65,1316.08],[237.18,1369.18],[232.4,1371.02],
    [233.45,1582.55],[223.34,1582.78],[223.77,1597.76],[79.17,1598.61]],
  [[105.748,1294.692],[109.655,1283.362],[116.61,1274.66],[130.56,1279.21],
    [127.186,1292.885],[118.176,1297.745]]
].map(loop=>loop.map(jingshanGeo))
