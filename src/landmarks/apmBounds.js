// Beijing apm, 138 Wangfujing. Ground ring of OSM way 216729654
// © OpenStreetMap contributors, ODbL. The four building parts overlap
// this parent. Keep the service lane, subway entrance and east block.
const footprint=[
  [1304,364.4],[1294,106.3],[1296.7,106.2],[1298.2,131.7],
  [1310.4,131.8],[1309.7,105.9],[1342.5,105.2],[1339,.3],
  [1302.5,1.5],[1302.6,6.2],[1265.2,7.5],[1255.8,10],
  [1246.2,16.4],[1239.3,25.1],[1237,34.7],[1238.3,70.5],
  [1234.3,70.6],[1244.1,366.3]
]
export const apmBounds=[footprint.map(([x,z])=>[116.3908+x/85500,39.914-z/111034])]
