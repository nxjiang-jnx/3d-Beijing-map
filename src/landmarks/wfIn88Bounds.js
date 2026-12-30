// Wangfujing 88. OSM 476128739, © OpenStreetMap contributors (ODbL).
// Use the full ground survey for exclusion, keeping the hutongs to the
// east separate from the department store's lower service annex.
const ring=[[57.5,-225.62],[6.1,-226.32],[9.16,-219.02],[7.08,-213.78],
  [8.96,-210.02],[9.99,-204.98],[7.28,-201.67],[8.93,-200.01],
  [8.14,-197.24],[8.9,-193.11],[7.71,-190.45],[12.26,-182.69],
  [9.24,-176.19],[10.91,-169.33],[14.07,-161.92],[12.91,-153.96],
  [14.84,-136.68],[9.77,-128.85],[8.1,-120.5],[19.42,-109.12],
  [29.97,-110.37],[44.32,-111.69],[72.54,-105.76],[96.32,-101.77],
  [98.46,-117.9],[94.49,-146.15],[58.89,-149.63],[53.69,-152.81]]

// Both 2025 Beijing-3 images show the enclosed works and paved strip
// south of Dongtang in place of the older footprints 476128741/740 and
// transient candidates gardens7/1_-1/899,900,902. Stop at the church.
const works=[[-15,-274],[46.6,-273.3],[46.6,-261.5],[104.3,-260.6],
  [104,-242.2],[61,-242.4],[45,-236.6],[-15,-236.6]]
const geo=([x,z])=>[116.3908+(1234.3+.99945*x+.03312*z)/85500,
  39.914-(70.6-.03312*x+.99945*z)/111034]
export const wfIn88Bounds=[ring.map(geo),works.map(geo)]
