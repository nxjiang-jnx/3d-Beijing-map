// © OpenStreetMap contributors, ODbL. 457743832 and 476128734.
// The second feature is a pair of courtyards across Xitangzi Hutong.
const tower=[[1426.2,-47.9],[1426.1,-41],[1484.5,-40.8],[1484.6,-85.1],[1419.7,-85.3],[1419.5,-47.9]]
const courtyard=[[1511.5,-126.3],[1449.3,-126.6],[1446.8,-100.5],[1512.4,-101.9]]
// Paved drop-off between the bronze canopy and the lane. Clear the
// detected tree crowns crossing this drive, retaining the roadside row.
const drive=[[1422.76,-44.3],[1484.68,-43.96],[1484.65,-28.48],[1422.68,-28.82]]
export const wfWaldorfBounds=[tower,courtyard,drive].map(ring=>ring.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))
export const waldorfWorld=(x,z,h=0)=>[1455.3+.999994*x-.003425*z,h,-40.9+.003425*x+.999994*z]
