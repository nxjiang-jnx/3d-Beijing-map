import {apmShop} from './apmSurface.js'
import {shuaiSites as plans} from './wfShuaiSouthBounds.js'
import {line} from './wfUnion.js'
import {courtyardHouse} from './wfPress.js'
import {publicWing,gardenHip} from './wfChangAn.js'

// Nankoudai Hutong and Dongdan Santiao, on the north edge of 1_2_1.
// https://www.openstreetmap.org/way/297690068
// https://www.openstreetmap.org/way/258088910
// https://www.openstreetmap.org/way/258088865
// https://www.openstreetmap.org/way/258088810
// https://www.openstreetmap.org/way/1498597366
// Summer and winter Beijing-3, 2025. Brightening the shadow between
// Oriental Plaza and Dongdan Santiao reveals a small green tiled range
// east of a pale rectangular canopy. The raw 23-30 m samples on this
// edge of the two tall podiums are inconsistent with the roof spans.
// Openings, heights and the portions under foliage are estimates.
const roof='roof',ground='ground',wall='wall',grey=0x8b837a
const stone=0xb2a594,pale=0xd9d0bf,slate=0x626263,brick=0x945847
const green=0x6d8056,steel=0x8d979b,iron=0x413e37,blue=0x547b70

function screen(s,a,b){
  const {l,box}=line(s,a,b)
  const N=Math.ceil(l/4.07)
  box('stone',l/2,0,.18,l,.39,2.37,grey,wall)
  box('ceramic',l/2,0,2.55,l+.31,.63,.17,slate,roof)
  box('granite',l/2,0,.19,l,.54,.61,slate,wall)
  for(let i=0;i<=N;i++){
    box('stone',l*i/N,0,.17,.46,.57,2.41,stone,wall)
    box('ceramic',l*i/N,0,2.62,.63,.71,.22,slate,roof)
  }
}

function west(s){
  courtyardHouse(s,-208.61,441.22,21.67,10.49,3.48,.032,slate)
  courtyardHouse(s,-184.21,438.54,16.92,8.54,3.72,Math.PI/2+.049,0x78736b)
  courtyardHouse(s,-177.39,439.08,6.74,3.78,3.14,Math.PI/2+.047,slate)
  courtyardHouse(s,-167.11,438.91,18.75,9.98,3.47,Math.PI/2+.031,slate)
  s.cap('plain',plans[262],.233,green,'green')
  publicWing(s,plans[261],7.34,2,0xb59882)
  gardenHip(s,-132.39,445.24,23.21,12.14,7.38,2.17,brick,.039)
  gardenHip(s,-127.35,438.81,13.93,7.38,7.39,1.17,0xbf715b,.042)
  publicWing(s,plans[260],7.75,2,0x9d9084)
  gardenHip(s,-109.54,443.23,31.14,17.79,7.78,2.39,slate,Math.PI/2+.034)
  screen(s,[-221.68,447.11],[-194.14,448.16])
  screen(s,[-189.81,448.35],[-147.84,450.08])
  const e=line(s,[-194.24,448.16],[-189.71,448.35],-1)
  for(const f of [-1,1]){
    e.box('granite',2.21+f*1.97,0,.17,.49,.87,3.14,grey,wall)
    e.box('ceramic',2.21+f*.91,.09,.32,1.72,.28,2.59,brick,wall)
    e.box('metal',2.21+f*.21,.27,1.38,.14,.1,.18,0xb69358,wall)
  }
  e.box('ceramic',2.21,0,2.85,4.75,1.08,.46,brick,wall)
  gardenHip(s,-191.97,448.22,5.56,2.57,3.34,.82,slate,.043)
  for(const [x,z,w,d,a] of [[-129.02,449.96,42.15,3.93,.052],[-192.34,441.11,3.79,17.76,.04],
      [-198.57,450.68,57.32,2.54,.031]])
    s.block('paver',x,z,.116,w,d,.089,0xb1a793,ground,a)
}

function east(s){
  // The light roof stops inside the garden at #283. A glass return
  // and slender metal posts keep the underside open at either end.
  const base=line(s,[203.91,488.69],[235.69,489.12])
  for(let j=0;j<=8;j++){
    const u=.23+j*3.91
    for(const v of [-1.29,-14.49])base.box('metal',u,v,.26,.27,.28,4.39,steel)
    base.box('metal',u,-7.96,4.51,.27,16.15,.29,steel,roof)
    if(j<8)base.box('plain',u+1.95,-7.98,4.79,3.86,16.13,.087,pale,roof)
  }
  for(let t=0;t<=5;t++)base.box('metal',15.93,-t*3.19,4.88,31.62,.17,.096,steel,roof)
  base.box('paver',15.88,-7.93,.144,33.41,17.86,.132,stone,ground)
  base.pane('glass',15.81,-14.58,.36,30.89,3.93,0xb8c9c4)
  // #284 has separate north and south eaves and a shorter connector.
  const r=[[263.48,488.06],[282.26,488.21],[282.14,499.61],[276.62,499.51],
    [276.18,518.97],[262.33,518.73],[262.89,498.53]]
  s.extrude('stone',r,.15,5.86,stone)
  gardenHip(s,272.44,493.42,21.63,13.87,6.13,2.49,blue,.012)
  gardenHip(s,269.47,509.18,22.05,15.85,6.14,2.89,blue,Math.PI/2+.026)
  for(const i of [0,1,3,4,5]){
    const e=line(s,r[i],r[(i+1)%r.length]),N=Math.round(e.l/3.36)
    for(let j=0;j<N;j++){
      const u=(j+.5)*e.l/N
      e.box('ceramic',u-e.l/N*.5,.21,.28,.31,.34,5.82,brick)
      e.pane('plain',u,.097,.74,2.39,4.38,iron)
      e.pane('darkGlass',u,.15,.97,2.14,3.97,0xb9c9c2)
      for(const t of [-1,0,1])e.pane('metal',u+.52*t,.21,.83,.091,4.11,brick)
      for(const t of [1.28,3.92,4.59])e.pane('ceramic',u,.21,t,2.22,.088,brick)
      e.box('ceramic',u,.39,5.41,e.l/N,.76,.42,blue)
    }
  }
  screen(s,[195.46,484.36],[231.61,484.82])
  screen(s,[238.57,484.92],[278.28,485.44])
  s.block('paver',236.19,504.47,.109,6.36,46.64,.083,0xb2a895,ground,.016)
  s.block('plain',248.92,502.97,.126,18.16,27.46,.092,green,'green')
  // #277 on the far side of the street is a small wing in the alley.
  courtyardHouse(s,85.87,447.14,10.86,9.48,3.27,.021,grey)
  // #27 lies in the planted triangular bed north of East Chang'an.
  s.cap('plain',plans[27],.233,green,'green')
}

export function buildWfShuaiSouth(ctx){
  const s=apmShop(ctx)
  west(s)
  east(s)
  const trees=[]
  for(const [x,z] of [[-218.68,443.59],[-193.86,434.19],[-185.48,450.62],[-156.79,443.82],
      [-150.72,446.29],[-143.17,453.98],[81.11,454.54],[199.99,488.09],[220.84,487.11],
      [245.12,491.93],[252.45,502.72],[244.47,512.27],[284.33,503.94],[289.27,494.13],
      [285.59,517.48],[54.84,682.48]]){
    const r=3.54+.79*Math.sin(x+z)
    trees.push([...s.world(x,z,.23),3.16+1.91*r,r,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
