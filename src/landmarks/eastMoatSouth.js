import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {signs} from './palaceSurface.js'
import {tiledRange,serviceRoom} from './westMoatSouth.js'

// 东筒子河东南角与南池子大街西侧. © OpenStreetMap contributors, ODbL.
// https://www.openstreetmap.org/way/4845030 (bank)
// https://www.openstreetmap.org/way/127843743 (street)
// https://www.openstreetmap.org/way/625784922 (three-sided range)
// https://www.openstreetmap.org/way/650009907 (central walk through south gate)
// Street photographs used for the roadside walls, trunks and shop windows,
// not for identifying individual premises or the rear courtyard:
// https://www.sohu.com/a/685741281_121724817
// https://www.douban.com/note/811792368/
// Compare gardens7/0_0 against BJ-3 June and December 2025 tile 1_0_0.
// Use map edges for ground control. Both dates show separate short ridges,
// roofs of different colour and open courts within the tall raster polygons.
// Small numbers are image footprint indices. Heights, partly concealed roofs,
// window positions, wall details and trees are interpretive.
const B='building',W='wall',R='roof',stone=0xbeb7a9,N=Math.PI,E=N/2

const ranges=[
  [415,483.63,44.8,15.03,5.99,E-.042,3.28,1.24,4,[1]],
  [414,470.74,36.62,17.69,3.97,-.032,3.22,.96,5,[2]],
  [413,458.93,30.02,12.4,7.72,.166,3.39,1.46,3,[1]],
  [412,457.32,15.42,10.44,7.25,N-.046,3.45,1.35,3,[1]],
  [411,467.61,21.59,10.33,3.69,-.027,3.11,.83,3,[1]],
  [419838321,472.76,13.49,14.45,5.66,N-.007,3.38,1.28,4,[1,3]],
  // 402 is a courtyard with a thin transverse ridge and short returns.
  [419838136,455.39,-56.29,17.21,5.17,E-.025,3.43,1.16,4,[1]],
  [419838136,468.25,-62.17,19.77,5.91,N-.025,3.54,1.36,5,[2]],
  [403,470.12,-70.99,17.88,4.58,-.023,3.17,1.01,5,[1,3]],
  [419838174,468.54,-78.82,17.02,7.49,-.014,3.51,1.62,5,[2]],
  [419838139,469.96,-89.97,15.39,8.53,N+.003,3.66,1.83,5,[1,3]],
  [584628767,471.74,-112.29,22.52,9.02,-.007,4.22,1.88,5,[1,3]],
  [584628767,467.03,-122.31,12.93,10.15,N-.006,4.01,2.16,3,[1]],
  [584628768,470.87,-138.61,15.65,11.52,-.032,4.11,2.12,5,[2]],
  [726,475.29,-149.53,14.36,8.71,N-.018,3.58,1.77,3,[1]],
  // The southwest of 584628769 is tree-covered in both seasons.
  [584628769,472.43,-159.22,17.47,9.18,-.024,3.96,1.84,5,[2]],
  [584628769,477.24,-169.26,9.62,7.11,-E-.027,3.52,1.52,3,[1]],
  [331760821,467.56,-180.83,21.12,3.68,-.015,3.16,.86,6,[2]],
  [331760720,472.69,-186.14,14.46,4.21,N-.016,3.18,.91,4,[2]],
  [331760867,473.49,-192.46,14.88,3.98,-.021,3.11,.87,4,[1]],
  [331760838,473.4,-196.98,14.92,4.32,N-.021,3.29,.93,4,[2]],
  [331760752,473.12,-202.52,14.82,3.46,-.021,3.08,.84,4,[1]],
  [331760740,473.08,-206.95,14.76,4.91,N-.021,3.35,1.09,4,[1,3]],
  [331760881,474,-212.62,10.01,3.86,-.018,3.07,.92,3,[1]],
  [331760767,470.41,-219.44,18.87,7.51,N-.023,3.54,1.58,5,[2]],
  [331760703,470.72,-231.45,14.07,8.17,-E-.014,3.67,1.68,4,[2]],
  [331760817,460.39,-235.32,8.79,6.54,-.018,3.36,1.39,3,[1]],
  [331760763,467.93,-244.2,20.76,6.77,N-.017,3.45,1.35,5,[2]],
  [625784923,422.44,-151.38,18.36,10.56,-.041,4.39,2.37,5,[2]],
  [650009906,421.64,-185.07,15.37,9.38,-.011,4.15,2.27,5,[2]],
  // Across 59167928: #751, 752, 756, 757. Do not extend the
  // service range through the lane; its returns face one another.
  [331760824,469.53,-267.78,19.16,5.34,N-.006,3.28,1.13,5,[1,3]],
  [331760741,447.14,-267.13,10.93,6.06,N-.031,3.36,1.26,3,[1]],
  [331760773,395.29,-261.27,7.84,4.63,-.006,3.11,.982,2,[1]],
  [331760692,395.34,-269.44,7.83,5.25,N-.006,3.19,1.116,2,[0]]
]

const terraces=[
  [482.99,19.55,13.39,5.18,-.016,3.02,0xb6b0a6], // 409
  [477.38,9.21,5.23,2.17,-.007,2.97,0xa8a193], // 410 east jog
  // 419838194 has three differently coloured strips on both dates.
  [455.86,-21.52,13.63,5.02,E-.021,3.39,0xb8b4ae],
  [461.96,-21.73,13.68,6.64,E-.021,3.52,0xb08570],
  [471.5,-21.95,11.53,13.58,-.021,4.01,0xccc9c3],
  // 400 / 419838287: the pale edge south of 401 remains in winter.
  // Keep this strip only, leaving the shaded forecourt open to the lane.
  [474.51,-32.11,8.94,2.36,-.028,2.69,0xc0b8aa],
  [466.23,-50.22,14.38,4.38,-.025,3.02,0xb6a495], // 402 north return
  [476.07,-53.54,10.33,4.5,-E-.027,3.17,0xb5846b],
  [453.95,-100.09,12.91,3.42,-.011,2.72,0x938d86], // 407, 730, 732
  [457.91,-106.57,7.91,4.26,-E,2.68,0xa7a29d],
  [449.77,-106.56,7.93,4.31,E,2.69,0x8c8c8c],
  [453.15,-114.52,11.47,4.86,N-.034,2.81,0x807d7a], // 731 under canopy
  [459.53,-189.15,8.48,7.12,E-.015,3.19,0xb6aa9b],
  [459.27,-203.45,16.1,7.56,E-.017,3.6,0xb2a594],
  [486.16,-195.87,18.53,4.23,-E-.021,3.27,0xb9afa1],
  // Three wings of 625784922 surround a separate central roof.
  [419.85,-133.94,68.51,9.06,-.014,3.99,0x938c86],
  [391.56,-151.88,25.43,11.63,E-.009,3.94,0x938f88],
  [450.37,-149.02,19.17,7.47,-E-.011,3.93,0x938f88]
]

// The west and east wings have four visible hips. A break in each long
// ridge separates the two roofs. Each tile ends against the sloping hip.
function gallery(shop,x,n,w,d,a,h,rise){
  const f=frame(shop,x,n,a),{block,band,grid}=f
  const half=w/2,depth=d/2,at=t=>h+rise*t*(.71+.29*t),run=depth*.81
  block('base',0,0,.093,w-.89,d-1.32,.45,stone,B,2.6)
  block('base',0,0,.543,w-1.11,d-1.58,h-.62,0xb2a99d,W,2.72)
  for(const k of signs){
    const count=Math.round(w/3.69),pitch=(w-1.49)/count
    const v=k*(depth-.824),tops=Math.max(1,Math.floor((h-.52)/3.04))
    for(let j=0;j<count;j++){
      const u=(j+.5-count/2)*pitch
      for(let i=0;i<tops;i++){
        const door=i===0&&k===-1&&j===Math.floor(count/2)
        const sill=.551+i*(h-.58)/tops+(door?0:.598),y=(i+1)*(h-.58)/tops+.153
        band(door?'door':'plain',[u-1.07,v+.069*k,sill],[u+1.07,v+.069*k,sill],y-sill,
          door?0xb79680:0x414d50,B,2)
        band('lattice',[u-.99,v+.089*k,sill+.32],[u+.99,v+.089*k,sill+.32],y-sill-.46,0xb8a890,B,2)
        for(const e of [-1,0,1])block('plain',u+1.063*e,v+.11*k,sill,.078,.09,y-sill,0x755548,B)
        block('plain',u,v+.131*k,sill-.077,2.39,.26,.11,0xd2c6b4,B)
      }
    }
    block('plain',0,k*(depth-.43),h-.37,w-.45,.63,.28,0x695b51,B)
    for(const cross of [false,true]){
      const width=cross?depth:half,strips=4*Math.round(2*width/.332),rows=[]
      for(let j=0;j<=7;j++){
        const t=j/7,edge=cross?width*(1-t):width-run*t,row=[]
        for(let i=0;i<=strips;i++){
          const u=Math.max(-edge,Math.min(edge,width*(2*i/strips-1)))
          const z=at(t)+(Math.abs(u)<edge?[0,.013,.072,.013][i%4]:0)
          const q=cross?[k*(half-run*t),u,z]:[u,k*depth*(1-t),z]
          row.push([q,(u+width)/2.656,t*Math.hypot(cross?run:depth,rise)])
        }
        rows.push(row)
      }
      grid('clay',rows,0x646462,R)
      const p=(u,z)=>cross?[k*half,u,z]:[u,k*depth,z]
      band('plain',p(-width,h),p(width,h),-.184,0x574f49,R)
    }
    for(const s of signs){
      const rows=[]
      for(let i=0;i<=7;i++){
        const t=i/7
        rows.push([-.154,0,.154].map((v,j)=>[[k*(half-run*t+v),s*(depth*(1-t)-v),at(t)+(j===1?.188:.025)],j/2,t]))
      }
      grid('plain',rows,0x7d776c,R)
    }
  }
  block('plain',0,0,h+rise-.045,w-2*run+.23,.32,.292,0x746d66,R)
}

// The higher west range is 331760840 (#736). The east pair are two
// independently mapped roofs, 331760667 / 331760875 (#737 / #747).
// Fit the two visible hip breaks to the ground outlines. The roof edges
// in both images are displaced north relative to the street centrelines.
const wings=[
  [393.84,-201.79,21.23,17.68,E-.018,10.35,3.86],
  [393.38,-226.76,27.88,17.83,E-.018,10.39,3.91],
  [443.01,-205.51,28.41,15.13,-E-.011,8.11,3.27],
  [442.21,-231.28,17.56,14.77,-E-.018,7.94,2.87]
]

function redWall(shop,x,n,u,v){
  const g=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
  const w=Math.hypot(u-x,v-n)+.036
  g.block('base',0,0,.076,w,.898,.682,0xaba496,W,1.726)
  g.block('plaster',0,0,.758,w,.781,3.269,0xe7a18b,W)
  g.block('plain',0,0,4.027,w,.915,.191,0x69615a,W)
  g.block('base',0,0,4.218,w,1.023,.23,0xb5aa96,W,1.874)
  for(const k of signs){
    const half=w/2
    g.band('plain',[-half,.615*k,4.431],[half,.615*k,4.431],.162,0xb27a38,R)
    g.quad('glaze',[[-half,.663*k,4.584],[half,.663*k,4.584],
      [half,0,4.944],[-half,0,4.944]],0xffecd5,R,w/2.62,.451)
  }
  g.block('ridge',0,0,4.878,w,.283,.216,0xf8dcaa,R,1.86)
}

// 649463139. Leave both ends open over the full 2.1 m width of
// 650009907. Use the small ochre roof at the break in the south wall,
// with side doors folded against the masonry, rather than a closed cube.
function southGate(shop){
  const g=frame(shop,421.17,-239.78,-.007)
  const {block,drum}=g
  block('slab',0,0,.114,7.585,8.526,.034,stone,'road',1.196)
  for(const k of signs){
    block('base',k*2.481,0,.148,1.941,6.432,.735,0xbab3a3,W,1.547)
    block('plaster',k*2.481,0,.883,1.846,6.271,3.609,0xe7a795,W)
    block('plain',k*1.544,0,.148,.18,5.896,3.893,0x762d22,B)
    block('door',k*1.401,.581,.187,.128,1.613,3.815,0xb3785f,B)
    block('plain',k*1.461,-.262,.192,.242,.201,3.853,0x763222,B)
    for(const s of signs){
      drum('base',k*1.575,s*3.249,.148,.238,.259,.204,stone,B,12)
      drum('column',k*1.575,s*3.249,.352,.174,.148,3.683,0xbb765d,B,12)
      block('plain',k*1.398,s*3.239,.148,.103,.152,3.986,0x752921,B)
    }
    block('plain',0,k*3.208,4.02,6.927,.389,.258,0x7d2f24,B)
    block('tie',0,k*3.255,4.278,7.019,.432,.329,0xe8cd9a,B,1.78)
    block('plain',0,k*3.399,4.609,7.216,.568,.151,0x8b422b,B)
    for(let j=-4;j<=4;j++)block('plain',j*.799,k*3.263,4.778,.312,.764,.186,0x803622,B)
  }
  block('plain',0,0,4.027,3.132,6.061,.396,0x643628,B)
  block('plain',0,0,4.427,6.772,6.461,.511,0x713729,B)
  palaceRoof(g,0,0,8.332,8.318,5.027,1.769,3.637,0)
}

function compound(shop){
  const {block}=shop
  for(const row of wings)gallery(shop,...row)
  // Do not cover the northern footpath 1351821010 or the beginning of
  // 687037634 (#577), a separate wall continuing to the south.
  for(const line of [
    [384.03,-241.45,384.83,-127.74],[384.83,-127.74,455.11,-128.51],
    [455.11,-128.51,454.58,-173.81],[454.51,-177.79,454.06,-241.53],
    [384.02,-241.45,418.18,-241.52],[424.18,-241.52,454.06,-241.53]
  ])redWall(shop,...line)
  southGate(shop)
  block('court',419.56,-184.68,.059,69.52,112.47,0,0xb6ab9c,'ground',1.264)
  block('path',419.04,-213.72,.084,31.74,46.71,0,0xe1d5c1,'road',1.138)
  block('path',421.1,-212.93,.09,3.354,45.705,0,0xf2e3c9,'road',1.058)
  for(const [x,n,w,d] of [[422.12,-169.41,16.98,19.07],[404.97,-159.06,10.66,37.94],
    [437.87,-154.97,10.91,29.34],[407.53,-202.14,4.25,22.09],[431.79,-201.38,4.21,21.77]]){
    block('slab',x,n,.093,w+.386,d+.394,.119,stone,'ground',1.712)
    block('grass',x,n,.212,w,d,0,0xf5f4e8,'green')
  }
  block('path',443.23,-175.88,.089,24.38,3.68,0,0xd3cbbb,'road',1.091)
  // #763–766 match the shadows along the edge of the parking bays and
  // low planted islands. Preserve the through route on 685106011.
  block('court',372.26,-139.11,.053,21.17,14.83,0,0xc2bcae,'ground',1.318)
  for(const [x,n,w,d] of [[379.78,-128.9,4.93,17.09],[366.72,-128.15,4.76,11.12]]){
    block('base',x,n,.068,w,d,.134,stone,'ground',1.56)
    block('grass',x,n,.202,w-.457,d-.46,0,0xf7f6ef,'green')
  }
}

// Select a single trunk for close groups of survey.t samples around the
// same crown. The eastern row beyond x=490.74 stays in the city layer.
const vergeTrees=[
  [486.27,32.23,10.87,3.96],[488.43,12.12,11.64,3.96],
  [487.61,-7.86,9.96,3.39],[487.23,-16.85,10.82,3.68],
  [486.9,-24.85,9.55,3.25],[486.28,-47.83,11.64,3.96],
  [485.57,-56.82,11.64,3.96],[485.24,-64.81,9.55,3.25],
  [484.24,-74.1,10.76,3.81],[483.41,-84.75,11.38,3.96], // 405
  [483.91,-96.78,9.55,3.25],[487.58,-104.94,9.84,3.96],
  [487.91,-120.97,10.09,3.96],[485.58,-128.88,9.58,3.96],
  [485.25,-136.87,9.58,3.96],[487.92,-144.99,10.35,3.96],
  [487.58,-152.99,10.35,3.96],[486.25,-160.94,10.09,3.96],
  [485.92,-168.93,10.09,3.96],[485.59,-176.92,10.09,3.96],
  [485.22,-209.94,10.35,3.96],[487.93,-217.05,11.12,3.96],
  [485.6,-224.97,10.61,3.96],[487.26,-233.04,11.12,3.96]
]

export const eastMoatSouthTrees=[
  ...vergeTrees,
  [477.9,-.45,11.89,3.96],[463.18,-3.83,10.1,3.68], // 408
  [455.55,-32.55,12.15,3.96],[463.55,-32.88,11.38,3.96],
  [454.26,-39.51,11.89,3.96],[463.26,-39.88,11.38,3.96],
  [453.94,-71.52,12.15,3.96],[453.48,-82.51,12.15,3.96],
  [453.27,-90.51,11.3,3.68],[456.97,-218.68,9.2,3.11],
  [374.51,-128.27,9.98,3.25],[379.84,-136.04,7.56,2.73],
  [410.54,-142.8,8.86,3.21],[434,-142.75,7.81,2.68],
  [441.96,-143.08,9.84,3.96],[402.91,-143.46,11.12,3.96],
  [402.66,-150.46,11.12,3.96],[436.63,-150.87,11.38,3.96],
  [410.36,-156.78,7.37,2.82],[402.33,-157.45,11.12,3.96],
  [418.19,-161.11,9.58,3.96],[426.18,-161.45,11.64,3.96],
  [401.99,-165.45,11.12,3.96],[409.99,-165.78,10.35,3.96],
  [438.96,-166.98,12.15,3.96],[450.35,-167.56,10.09,3.96],
  [405.66,-173.6,12.15,3.96],[417.65,-174.1,8.54,3.53],
  [425.64,-174.43,9.15,3.11],[440.17,-186.05,9.15,3.68],
  [408.03,-188.72,8.29,3.25],[430.85,-193.67,8.5,3.25],
  [408.33,-229.76,7.56,2.82],[429.86,-237.58,9.91,3.61],
  [406.83,-237.47,9.83,3.58],
  [401.93,-249.52,9.53,3.84],[409.94,-249.19,10.21,4.18],
  [405.67,-262.36,8.67,3.13]
]

// Recessed timber entrances and grey brick between parcels. Leave gaps
// at the cross lanes and the approach to the compound, with the kerb and
// both traffic lanes of 127843743 supplied by streets.js.
function lanes(shop){
  const {block}=shop
  for(const [x,n,w,d] of [[470.48,26.26,38.84,47.89],[470.39,-40.73,38.96,53.69],
    [474.49,-81.9,30.76,26.94],[468.68,-112.86,42.46,30.11],
    [472.92,-187.88,33.73,119.38]]){
    block('court',x,n,.052,w,d,0,0xc4bbad,'ground',1.37)
  }
  block('grass',463.08,-36.79,.07,21.92,15.32,0,0xf9f7ed,'green')
  block('grass',454.48,-82.34,.069,9.41,29.02,0,0xf7f6ec,'green')
  // Neither image has a persistent ridge at raster #753 or #754.
  // The north bank is green right up to the bend of the gate path.
  block('grass',406.79,-249.67,.058,19.85,7.33,0,0xf8f7ed,'green')
  block('grass',405.67,-262.36,.063,6.33,5.3,0,0xfffcf3,'green')
  block('court',395.31,-265.57,.053,8.537,14.233,0,0xc6bead,'ground',1.176)
  block('court',460.41,-267.29,.054,38.04,7.31,0,0xd1c9bd,'ground',1.181)
  for(const [x,n] of vergeTrees){
    block('base',x,n,.056,1.927,1.927,.115,0xb6ac9b,'ground',1.447)
    block('plain',x,n,.171,1.629,1.629,.018,0x706049,'green')
  }
  for(const [x,n,w,d,h] of [
    [450.84,27.83,.342,46.17,1.44],[450.91,-40.51,.347,53.61,1.52],
    [461.2,-14.27,20.6,.341,1.96],[461.35,-46.76,20.82,.341,1.91],
    [459.41,-82.96,.363,28.36,1.86],[451.39,-97.82,8.38,.308,1.97],
    [480.77,-35.03,.382,36.21,2.27],[480.19,-77.8,.398,30.81,2.34],
    [483.52,-113.91,.381,15.31,2.29],[483.16,-151.68,.364,38.95,2.46],
    [481.52,-194.7,.378,32.93,2.37],[481.2,-230.76,.385,32.77,2.21]
  ]){
    block('base',x,n,.057,w,d,h,0x9e9990,W,2.27)
    block('plain',x,n,h+.057,w+.14,d+.14,.135,0x65635c,R)
    block('plain',x,n,h+.192,w+.27,d+.27,.083,0x767570,R)
  }
  for(const [x,n] of [[480.77,-43.61],[480.19,-67.78],[483.52,-111.58],
    [483.16,-139.66],[483.16,-163],[481.52,-187.42],[481.2,-236.93]]){
    const f=frame(shop,x,n,E)
    f.block('base',0,-.223,.074,3.674,.31,.224,stone,'road')
    f.block('door',0,-.238,.298,2.11,.124,2.162,0x9e654f,B)
    for(const k of signs)f.block('plain',1.147*k,-.36,.297,.211,.268,2.28,0x644537,B)
    f.block('plain',0,-.34,2.46,2.673,.419,.233,0x58392d,B)
    for(const k of signs)f.quad('clay',[[-1.627,.804*k,2.65],[1.627,.804*k,2.65],
      [1.627,0,3.039],[-1.627,0,3.039]],0x72716a,R,1.32,.883)
    f.block('plain',0,0,3.021,3.47,.241,.117,0x5e5e5b,R)
  }
}

export function buildEastMoatSouth(shop){
  for(const row of ranges)tiledRange(shop,row)
  for(const row of terraces)serviceRoom(shop,...row)
  compound(shop)
  lanes(shop)
  // These outlines also occur in palace.json.gz, outside the current
  // palaceBounds. Keep their IDs for callers using a broader perimeter.
  return [419838136,419838139,419838174,419838194,419838287,419838321,584628767]
}
