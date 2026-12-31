// 1_3_-2, gardens7/1_-1 b + embedded survey.a. © OpenStreetMap contributors (ODbL).
// id, way, register metres, source (2/4 estimated; 1 not a field measurement),
// survey RGB + green, interior view anchor (x,z metres), single outer loop (dm).
// No inner rings in these 86 records. Concave setbacks are NOT roofed over.
// BJ3 June/Dec 2025: median RGB-mean at 1 m grid samples inside each loop;
// edge pairs = median inside minus outside at ±1.25 m, 17 stations per edge.
// These support massing only; no surveyed elevations, ridge or facade details.
export const faces=[
  // L; 128/119, east return +15/+20.
  [148,476128595,12.7,2,[124,124,120,1],[1562,-856],
    [15696,-8649,15536,-8656,15531,-8313,16015,-8311,16006,-8459,15705,-8466]],
  // School; 154/132, paired contrast along west kink and diagonal wing.
  [340,398697589,17.9,2,[139,140,135,0],[1566,-548],
    [15408,-5551,15401,-5656,15198,-5644,15221,-5419,15288,-5382,15300,-5225,15417,-5227,15405,-5501,15541,-5504,15545,-5462,15736,-5458,16080,-5641,16015,-5757,15724,-5567,15630,-5565,15631,-5658,15550,-5654,15545,-5551]],
  // Narrow L; 128/113, north edge -22/-89. Avoid glazing the two close edges.
  [442,1353433759,4.6,4,[126,123,119,0],[1877,-508],
    [18746,-5034,18794,-5034,18795,-5175,18656,-5176,18656,-5117,18746,-5117]],
  // Open west court; 157/115, north arm +36/+21, inner edge +47/+13.
  [517,352521260,18.2,2,[144,143,138,1],[1730,-603],
    [17393,-6408,17007,-6399,17011,-6224,17193,-6228,17201,-5842,16930,-5837,16933,-5674,17409,-5684]],
  // Low roof; 124/120, north -62/-49 and west +36/+42. No assumed ridge.
  [547,893283164,3.1,1,[138,124,115,0],[1854,-745],
    [18624,-7488,18461,-7488,18461,-7410,18624,-7410]]
]
export const modeled=faces.map(([id,way])=>['dongsiRemainder'+id,[way]])
export const views=Object.fromEntries(faces.map(([id,,,,,[x,z]],i)=>[
  modeled[i][0],['东四余院 · '+id,'东城区','东四',116.3908+x/85500,39.914-z/111034,id===340||id===517?155:92,338,53,5]
]))

// Disjoint holds, never mask. 1130 is outside this register cell.
export const retained={
  surveyCheck:[52,170,1023],
  // Green >=25: canopy/ground vs roof unresolved, not classified as trees.
  vegetation:[2,3,15,57,103,118,127,163,165,166,287,295,296,297,299,305,321,331,341,461,470,471,473,474,494,495,497,538,545,553,567,568,583,585,606,607,615,616,637,638,647,665,769,775,1024,1025,1027,1034,1036,1041,1150],
  // <30 m², no way; small serrations or strips not reliably separable from yard.
  small:[16,56,122,290,309,320,498,500,625,629,666,776,1012,1155],
  // Transport enclosure uncertain; weak edge contrast; inconsistent cross-roof profile.
  low:[20,527,593],
  // Weak or seasonally inconsistent boundaries; no independent roof subdivision.
  ambiguous:[39,54,332,370,516,520,639,1011,1013,1021]
}
