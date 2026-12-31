import {apmShop} from './apmSurface.js'
import {qinianWestSites as plans} from './wfQinianWestBounds.js'
import {line,equipment} from './wfUnion.js'
import {publicWing,gardenHip} from './wfChangAn.js'
import {lanePlots,laneWall,courtHouse,alleyWires} from './wfHutong.js'

// https://www.openstreetmap.org/way/1431673187
// https://www.openstreetmap.org/way/1431673181
// https://www.openstreetmap.org/way/59216979
// Tongrentang TCM Hospital, Fuhong Tongle Hutong and Daijia Hutong.
// Gardens7, 2025-06/12. The white outpatient hall is lower than the
// three enclosing blocks. Roof and gable colours are approximated from
// the orthoimage. Floor levels and tree-obscured houses need ground checks.
const pale=0xe2dacc,stone=0xbbac93,brick=0xa47d66,dark=0x4b4845,ash=0xaca294
const glass=0xabc1ce,steel=0x8a9292,tile=0x68625d,roof='roof',ground='ground'
const plots=[
  [2,4.6,0x6a6866,0],  [3,4.6,0x8f8d8b,0],  [4,4.6,0x757371,1],  [23,4.6,0x898785,0],
  [24,0,0x647a4e,3],  [28,4.6,0x6c6a68,0],  [30,0,0x647a4e,3],  [31,0,0x647a4e,3],
  [34,4.6,0x6e6c6a,0],  [35,4.6,0x6d6b69,0],  [36,0,0x647a4e,3],  [37,4.6,0x63615f,0],
  [38,0,0x647a4e,3],  [49,0,0xafa495,4],  [50,0,0xafa495,4],  [51,4.6,0x6e6c6a,0],
  [52,0,0x647a4e,3],  [53,5.5,0x605e5c,0],  [54,0,0xafa495,4],  [55,0,0xafa495,4],
  [56,0,0xafa495,4],  [57,4.6,0x63615f,0],  [58,4.6,0x666462,0],  [59,4.6,0x797775,0],
  [60,4.6,0x6d6b69,0],  [61,0,0x647a4e,3],  [62,0,0x647a4e,3],  [63,4.6,0x757371,0],
  [64,5.5,0x6e6c6a,0],  [65,0,0x647a4e,3],  [66,4.6,0x8f8d8b,0],  [67,0,0xafa495,4],
  [68,0,0x647a4e,3],  [69,0,0x647a4e,3],  [70,0,0x647a4e,3],  [71,0,0x647a4e,3],
  [72,0,0x647a4e,3],  [73,4.6,0x6c6a68,0],  [74,5.5,0x767472,1],  [75,0,0x647a4e,3],
  [76,0,0x647a4e,3],  [78,4.6,0x777573,0],  [79,5.5,0x7b7977,0],  [80,4.6,0x8f8d8b,0],
  [81,4.6,0x868482,0],  [82,4.6,0x7c7a78,0],  [84,4.6,0x7a7876,0],  [85,4.6,0x777573,0],
  [86,4.6,0x6c6a68,0],  [87,4.6,0x686664,0],  [88,4.6,0x62605e,0],  [91,0,0x647a4e,3],
  [92,0,0x647a4e,3],  [97,0,0x647a4e,3],  [132,0,0x647a4e,3],  [133,5.5,0x767472,1],
  [134,4.2,0x696765,0],  [135,5.5,0x817f7d,0],  [136,0,0x647a4e,3],  [137,0,0xafa495,4],
  [139,0,0x647a4e,3],  [274,4.6,0x5e5c5a,0],  [276,5.5,0x8f8d8b,1],  [509,4.6,0x73716f,0],
  [522,4.2,0x686664,0],  [523,4.6,0x676563,0],  [524,4.6,0x706e6c,0],  [534,4.6,0x7a7876,0]
]

function clinic(s){
  for(const [id,h,n,c,skip] of [[26,5.48,1,stone],[329,5.47,1,stone],
    [90,18.26,5,ash],[93,18.04,5,pale,[2]],[94,21.91,6,stone,[1]],[96,19.01,5,pale,[1]]])
    publicWing(s,plans[id],h,n,c,skip,1)
  const e=line(s,plans[93][2],plans[93][3],-1)
  for(let j=0;j<11;j++){
    const d=e.l/11,u=(j+.5)*d
    for(let k=0;k<5;k++){
      const y=1.26+k*3.41
      e.pane('plain',u,.11,y-.09,2.86,2.13,dark)
      e.pane('glass',u,.17,y,2.67,1.94,glass)
      for(const f of [-1,1])e.pane('metal',u+f*.67,.22,y,.087,1.95,pale)
      e.box('granite',u,.19,y-.21,3.31,.48,.16,stone)
    }
    e.box('granite',u-d/2,.16,.31,.32,.44,17.32,ash)
  }
  s.block('metal',-235.26,1790.38,3.87,10.27,4.27,.37,steel,roof,.013)
  publicWing(s,plans[95],7.72,2,pale,[0,2,3])
  s.block('metal',-230.33,1758.14,7.79,31.34,15.67,.61,pale,roof,.011)
  for(let j=0;j<10;j++)s.block('glass',-243.8+3*j,1758.14,8.4,2.73,11.77,.12,glass,roof,.011)
  for(const [x,z,h,n,a=0] of [[-236.12,1774.51,18.08,5],[-207.13,1773.27,21.98,4,Math.PI/2],
      [-221.14,1744.71,19.05,5],[-228.87,1813.41,18.31,5]])equipment(s,x,z,h,n,a)
  s.block('paver',-230.61,1796.47,.136,59.28,14.09,.071,stone,ground,.016)
  for(const [x,z,a] of [[-262.91,1736.17,Math.PI/2],[-244.99,1728.02,0]])
    gardenHip(s,x,z,a?18.33:23.91,a?12.74:8.74,5.53,1.94,tile,a)
}
export function buildWfQinianWest(ctx){
  const s=apmShop(ctx)
  lanePlots(s,plans,plots,{51:0,57:2,58:2,59:1,66:2})
  // Baidu Maps 09002200121707081443194932Q, 2017-07-08. Narrow
  // timber doors, patched brick sheds and a covered gable at the bend.
  alleyWires(s,[[-94.4,1941.5,6.47],[-94.9,1958.9,6.91],[-95.6,1971.9,6.69]])
  const facade=line(s,[-93.4,1940.4],[-95.4,1971.1])
  facade.box('hutongBrick',8.08,.16,.21,10.78,.26,3.04,0x995f4b)
  facade.box('metal',8.08,.21,3.19,11.16,.87,.14,0x868785,roof)
  for(const u of [6.31,10.83]){
    facade.box('stone',u,.31,1.03,2.51,.31,1.44,0x5c5049)
    facade.pane('glass',u,.482,1.14,2.24,1.21,0xaec2c3)
    for(let j=-2;j<=2;j++)facade.pane('plain',u+j*.41,.536,1.14,.043,1.21,0x5e4034)
    facade.box('granite',u,.34,.91,2.71,.51,.17,ash)
  }
  // Leaf-off view at the north mouth of Daijia. Thin roofs along the
  // lane and the narrow white lean-to are largely hidden by June foliage.
  for(const [a,b,g] of [
    [[-139.8,1938.2],[-105.2,1939.2],-23.1],[[-105.2,1939.2],[-93.4,1940.4],4.3],
    [[-93.4,1940.4],[-95.4,1971.1],-18.7],[[-95.4,1971.1],[-118.3,1970.8],0],
    [[-126.1,1940.5],[-126.4,1973.2],14.1],[[-141.4,1939.1],[-141.9,1971.7],0],
    [[-84.9,1938.7],[-68.3,1938.6],11.8],[[-84.9,1938.7],[-86.3,1971.7],-18.7],
    [[-67.8,1946.6],[-68.6,1970.9],11.9],[[-63.4,1940.7],[-42.8,1941.8],13.6],
    [[-47.8,1959.8],[-62.4,1959.1],6.4],[[-53.3,1961],[-54.6,1969.7],0]
  ])laneWall(s,a,b,g)
  for(const [r,h,c,k,front] of [
    [[[-139.7,1941.2],[-133.1,1941.4],[-133.5,1954.2],[-140.1,1954]],4.18,0x706e6d,0,1],
    [[[-124.7,1950.1],[-118.8,1950.3],[-119.3,1969.3],[-125.2,1969.1]],3.98,0xa8adab,1,1],
    [[[-105.7,1941.2],[-94.8,1941.9],[-95.2,1951],[-106.3,1950.5]],4.39,0x716e67,0,2],
    [[[-84.2,1940.2],[-74.1,1940.7],[-74.7,1950.9],[-84.7,1950.3]],4.69,0xb2afa6,0,2],
    [[[-83.9,1961.7],[-72.2,1961.4],[-72.1,1969.8],[-83.8,1970.1]],4.32,0x807f7c,0,0]
  ])courtHouse(s,r,h,c,k,front)
  s.cap('paver',[[-92.9,1938.8],[-85.4,1939],[-86.8,1973.4],[-94.9,1972.8]],.205,0x9e9990,ground)
  clinic(s)
  publicWing(s,plans[138],12.28,3,brick)
  publicWing(s,plans[277],15.74,5,stone,[],1)
  publicWing(s,plans[77],8.74,2,stone)
  publicWing(s,plans[530],8.16,2,ash)
  gardenHip(s,-228.71,1892.17,33.31,7.77,8.82,2.04,tile,Math.PI/2+.021)
  gardenHip(s,-254.13,1908.41,26.42,16.98,8.21,2.72,tile,Math.PI/2+.044)
  equipment(s,-241.83,1592.22,15.78,4)
  ctx.trees([[-191.91,1735.92],[-192.52,1785.62],[-193.18,1799.14],[-194.09,1822.93],[-194.68,1848.63],
    [-208.47,1876.54],[-215.11,1909.62],[-166.78,1915.12],[-228.66,1658.04],[-245.41,1679.53],
    [-212.36,1694.78],[-203.74,1708.33],[-100.4,1956.12],[-108.1,1965.44],[-86.01,1940.92],[-74.39,1956.7],[-65.12,1948.77],[-139.17,1946.31]]
    .map(([x,z])=>[...s.world(x,z,.21),10.89,4.07,'broadleaf']))
  s.finish()
}
