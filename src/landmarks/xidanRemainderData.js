// 1_-4_-1 / gardens7, tile -2_-1. OSM contributors (ODbL).
// index, register metres, source (4 estimated; 1 retained, not field verified),
// survey.a RGB and summer green %, original b[i][3][0] in dm, supported edges:
// [zero-based start vertex, June, December]. 2025 ortho 1_-2_-1, 0.5 m/px.
// Median inside minus outside mean RGB, paired at .65/1/1.35 m over middle
// 70% of edge. Same sign, |median| >=13 and >=62% agree by >=7 both dates.
// Evidence for location, NOT eaves, pitch or facade measurements. No overlaps
// with other b rings in this tile. 823 & 1293 also have 1.0 OSM matches.
export const lots=[
  [823,6.3,1,[161,158,152,7],[-18429,-5138,-18561,-5139,-18563,-4991,-18431,-4990],[[2,91,62],[3,43,27]]],
  [10,4.6,4,[168,167,164,0],[-19517,-3851,-19358,-3849,-19358,-3891,-19517,-3893],[[0,49,51],[2,22,40]]],
  [724,4.6,4,[174,186,183,0],[-18790,-3858,-18726,-3857,-18725,-3899,-18789,-3900],[[0,34,44],[3,135,71]]],
  [1293,3.1,1,[174,158,166,0],[-19605,-801,-19746,-799,-19744,-620,-19663,-621,-19664,-722,-19513,-724,-19515,-885,-19606,-884],[[1,23,27],[2,61,48],[6,84,35]]]
]
// 10: bright narrow strip between parallel edges. 724: bright compact roof,
// interior median 234/196. 1293: both ends supported, preserve both recesses.
// Leave 992/1306 checks, green flags and 1130 alone. 1268: hole edge 0
// reverses contrast (-31/+45 toward hole); do not cap or replace the court.
// 525/526: deeply indented, dark winter wings. 833: notch edges inconclusive.
export const views={
  xdRem823:['西单北大街 · 北段 823','西城区','西单北大街',116.36916725,39.91856122,58,18,46,4],
  xdRem10:['西单北大街 · 长屋 10','西城区','西单北大街',116.36806608,39.91748632,46,8,51,3],
  xdRem724:['西单北大街 · 小屋 724','西城区','西单北大街',116.3688614,39.91749307,32,22,48,3],
  xdRem1293:['西单北大街 · 南段 1293','西城区','西单北大街',116.3678386,39.91468177,78,16,55,2]
}
export const modeled=[
  ['xdRem823',[521057790]],
  ['xdRem10',['gardens7/-2_-1/10']],
  ['xdRem724',['gardens7/-2_-1/724']],
  ['xdRem1293',[521058004]]
]
