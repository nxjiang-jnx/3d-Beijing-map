import {frame,roofKit} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'
import {base,range,courtPath} from './palaceNingGarden.js'
import {column,guardian,lintels,roofWall} from './jingshanFront.js'
import {hangingSign,imperialDoor,paleStair,censer,gateCeiling} from './jingshanCeremonial.js'
import {outerCourt,stelePavilion,sideHall} from './jingshanShouhuangGates.js'

// Horizontal controls © OpenStreetMap contributors, ways 26390116–19,
// 654420560/561/568–570/573, 727012759/760, 984073428. Adjusted against
// June and December 2025 orthophotos. Each roof uses its own plan centre.
// Wikimedia Commons 200420060, 200420063, 200420958, 200420960 and
// 184847981/999 give the public elevations. The rear, heights, stonework,
// inscriptions and planting are estimates. No claim of survey precision.
const B='building',G='ground',W='wall',R='roof',pi=Math.PI
const wood=0x69231b,red=0x922c23,stone=0xe0dad0,ochre=0xc99b4c,teal=0x286a60
const skew=-.0158,east=pi/2,west=-east

function instrumentBay(g,x,n,z){
  const f=frame(g,x,n,0)
  f.block('base',0,0,z,.771,.713,.15,stone,B)
  f.block('plain',0,0,z+.15,.607,.58,.96,0x7d2a21,B)
  for(const k of signs){
    f.block('plain',0,k*.316,z+.239,.493,.061,.789,0x992d21,B)
    f.block('plain',k*.311,0,z+.239,.059,.474,.789,0x992d21,B)
  }
  f.block('plain',0,0,z+1.105,.788,.79,.112,wood,B)
  f.drum('plain',0,0,z+1.216,.504,.336,.112,ochre,B,8)
  f.drum('plain',0,0,z+1.327,.069,.049,1.815,red,B,10)
  f.drum('plain',0,0,z+3.112,.146,.021,.357,ochre,B,8)
}

function carvedBeam(g,w,n,t,count){
  const pitch=w/count
  lintels(g,w,n,t,count)
  g.block('tieLower',0,n,t-1.394,w+.28,.469,.484,0xffe1ba,B,pitch)
  for(let j=0;j<count;j++){
    const x=(j+.5-count/2)*pitch
    for(const s of signs){
      const u=x+s*(pitch*.5-.077),v=n-.264
      g.quad('spandrel',[[u,v,t-1.92],[u-s*.702,v,t-1.689],
        [u-s*1.324,v,t-1.391],[u,v,t-1.391]],0xe9d6ac,B)
      g.block('cuff',u,v-.021,t-1.562,.262,.146,.488,0xece8d9,B)
    }
    g.block('plain',x,n-.228,t-1.441,pitch,.065,.044,ochre,B)
  }
}

// Twelve rises in front and on the east and west returns of the yue tai.
// The landing is continuous with the central and lateral platforms.
function platform(g){
  const z=1.94
  base(g,91.22,19.121,z)
  base(frame(g,0,.316,0),51.19,23.92,z+.006)
  base(frame(g,0,-15.852,0),37.928,8.853,z+.009)
  const rail=(p,q)=>balustrade(g,[...p,z+.012],[...q,z+.012])
  for(const k of signs){
    const end=k*45.398,tip=k*25.392
    rail([end,9.34],[tip,9.34])
    rail([end,-9.38],[end,9.34])
    for(const [a,b] of [[25.392,32.11],[36.28,45.398]])rail([a*k,-9.38],[b*k,-9.38])
    paleStair(g,k*34.195,-9.568,4.081,z,12,0,true)
    rail([tip,-9.38],[tip,-11.512])
    rail([tip,-11.512],[18.776*k,-11.512])
    const side=frame(g,18.96*k,-15.965,east*k)
    paleStair(side,0,0,4.164,z,12,0,true)
    rail([18.776*k,-11.512],[18.776*k,-13.833])
    rail([18.776*k,-18.094],[18.776*k,-20.103])
    for(const [a,b] of [[4.07,8.691],[12.713,18.776]])rail([k*a,-20.103],[k*b,-20.103])
    paleStair(g,10.704*k,-20.258,4.025,z,12,0,true)
    censer(g,k*5.328,-18.848,z+.014)
  }
  paleStair(g,0,-20.269,8.084,z,12,2.966,true)
  rail([-25.392,12.072],[25.392,12.072])
  for(const k of signs)rail([25.392*k,12.072],[25.392*k,9.34])
}

function mainHall(shop){
  const g=frame(shop,8.868,1570.644,skew)
  platform(g)
  const z=1.954,pitch=5.148,w=pitch*9
  g.block('plaster',0,0,z,w-.346,15.285,6.792,0xbf755f,W)
  for(const k of signs){
    const f=frame(g,0,0,k===1?0:pi)
    // Open porch and setting-back of the door leaf. The painted beam
    // carries two separate tiers below the brackets in the photographs.
    for(let i=0;i<=9;i++){
      const x=(i-4.5)*pitch
      column(f,x,-10.037,z,8.132,.36)
      f.block('tieLower',x,-8.531,7.022,.462,3.22,.784,0xddd6ad,B,1.92)
      if(i===9)continue
      const mid=x+pitch*.5
      imperialDoor(f,mid,-7.708,z+.07,pitch-.286,4.438,6,k===1&&(i===3||i===5))
      f.block('lattice',mid,-7.805,6.458,pitch-.216,.163,.644,0xbe8469,B,.872)
      f.block('plain',mid,-7.834,7.117,pitch-.214,.182,.079,wood,B)
    }
    carvedBeam(f,w,-10.037,8.057,9)
    const side=frame(g,0,0,k*east)
    for(const u of [-3.34,3.34])column(side,u,-w/2,z,8.093,.343)
    carvedBeam(side,20.074,-w/2,8.057,3)
    side.block('base',0,-w/2+.132,z,15.335,.353,.702,0xb3a79a,W,1.812)
  }
  g.block('rafter',0,0,8.513,47.88,21.736,.336,0x95745f,R,2.141)
  g.block('plain',0,0,8.848,48.39,22.72,.198,wood,R)
  palaceRoof(g,0,0,51.447,25.571,9.002,2.689,43.289,17.815,1)
  g.block('plain',0,0,10.914,43.442,17.887,3.16,0x602419,B)
  for(const k of signs){
    for(const [turn,span,n,count] of [[k>0?0:pi,43.438,-8.969,9],[k*east,17.954,-21.742,3]]){
      const a=frame(g,0,0,turn)
      a.block('tie',0,n,11.417,span,.32,.665,0xf3e5c7,B,span/count)
      a.block('dougong',0,n,12.073,span,.421,1.212,0xf2e6d8,B,span/count*.216)
      for(let i=0;i<=count*4;i++){
        const x=(i/(count*4)-.5)*span
        for(let j=0;j<4;j++){
          const h=12.109+j*.269
          a.block('plain',x,n,h,.294+.126*j,.787+.286*j,.143,j%2?0x253f55:teal,B)
          a.block('cuff',x,n-.411-.136*j,h,.166,.189,.157,0xf2ddae,B)
        }
      }
    }
  }
  g.block('rafter',0,0,13.346,44.649,19.22,.532,0xb6906d,R,1.736)
  g.block('plain',0,0,13.867,45.021,19.648,.282,wood,R)
  palaceRoof(g,0,0,47.294,21.635,14.104,6.593,25.087,0,1)
  hangingSign(g,-9.962,12.606,2.174,'壽皇殿')
  // The two three-bay pavilions are separate roof masses under the
  // skirt of the centre hall. Front and rear verandas wrap each wing.
  for(const [x,n,w,d] of [[-35.266,.924,19.762,15.563],[35.385,.941,19.453,16.686]]){
    const f=frame(g,x,n,0)
    f.block('plaster',0,0,z,w-2.812,d-6.107,5.766,0xbd7961,W)
    for(const k of signs){
      const a=frame(f,0,0,k>0?0:pi)
      const y=-(d-3.561)/2
      for(let i=0;i<=3;i++){
        column(a,(i-1.5)*5.43,y,z,7.209,.292)
        if(i<3)imperialDoor(a,(i-1)*5.43,-(d-6.06)/2,z+.062,5.109,3.963,6)
      }
      lintels(a,16.29,y,7.091,3)
      const b=frame(f,0,0,k*east)
      lintels(b,-2*y,-8.146,7.091,3)
    }
    f.block('rafter',0,0,7.524,w-1.703,d-1.885,.323,0xa87764,R,1.92)
    palaceRoof(roofKit(f,.752),0,0,w,d,7.834,4.777,w-d*.661,0,1,false,true)
  }
}

function halberdGate(shop){
  const g=frame(shop,8.073,1500.086,-.0188),z=1.371
  base(g,27.819,14.942,z)
  for(const k of signs){
    const f=frame(g,0,0,k===1?0:pi)
    for(const x of [-11.162,-6.906,-2.301,2.301,6.906,11.162]){
      column(f,x,-5.339,z,6.972,.286)
      f.block('tieLower',x,-2.51,5.968,.512,5.66,.731,0xf5e6d6,B,2.66)
    }
    for(const s of signs){
      column(f,s*11.162,-1.79,z,6.962,.271)
      if(k>0)f.block('plaster',s*11.254,0,z,.861,7.352,5.53,0xb85d4d,W)
    }
    carvedBeam(f,22.324,-5.339,6.909,5)
    lintels(frame(g,0,0,k*east),10.721,-11.198,6.905,3)
    for(const x of [-6.964,0,6.964])paleStair(f,x,-7.473,x===0?5.201:3.947,z,8,x===0?1.715:0,true)
    for(const s of signs){
      for(const [u,v] of [[2.696,4.915],[8.992,13.676]])
        balustrade(f,[s*u,-7.271,z],[s*v,-7.271,z])
    }
    balustrade(f,[-13.681,-7.271,z],[-13.681,7.271,z])
    g.block('plain',k*8.661,0,z,.213,.491,5.567,wood,B)
    for(let j=0;j<3;j++)instrumentBay(g,k*(8.531+j*.917),-1.202,z)
    guardian(frame(g,11.839*k,-9.692,0),k)
  }
  // Three usable openings and two open outer bays. Closed door leaves
  // and lifted studs appear on both elevations. The painted ceiling
  // stops inside the column line so there is no floating soffit.
  for(let i=-1;i<=1;i++){
    const f=frame(g,i*4.607,-.91,0)
    for(const k of signs){
      f.block('plain',k*2.081,0,z,.46,.572,5.575,wood,B)
      f.block('plain',k*2.088,-.312,z,.037,.021,4.591,ochre,B)
    }
    f.block('plain',0,0,5.923,4.648,.555,1.133,red,B)
    f.block('plain',0,-.287,5.871,4.566,.098,.092,ochre,B)
    for(const u of [-1.522,-.482,.482,1.522]){
      f.block('plain',u,-.411,6.059,.207,.337,.216,wood,B)
      f.block('plain',u,-.597,6.048,.214,.045,.215,0x1a5078,B)
    }
    for(const k of signs){
      const door=frame(f,0,0,k>0?0:pi)
      for(let q=0;q<2;q++){
        const a=(q-.5)*1.864
        if(i===0&&k===1&&q===1){
          // The right-hand leaf is ajar, leaving a dark reveal.
          const leaf=frame(f,1.847+Math.cos(1.259)*-.936,.581,-1.259)
          leaf.block('plain',0,0,z,1.831,.158,4.561,red,B)
          continue
        }
        if(i===0&&k===-1&&q===0)continue
        door.block('plain',a,k>0?-.067:-.093,z,1.836,.139,4.559,red,B)
        for(let j=0;j<9;j++){
          const s=z+.274+j*.498
          for(let b=0;b<9;b++){
            const x=a+(b-4)*.203
            door.block('plain',x,-.179,s,.057,.046,.056,ochre,B)
          }
        }
        door.block('bronze',a,-.165,z+.035,1.838,.05,.441,0xe1b66e,B)
      }
    }
  }
  gateCeiling(g,0,-2.946,7.364,12,5,.826)
  g.block('rafter',0,0,7.374,24.554,12.722,.388,0xad7c59,R,1.974)
  palaceRoof(roofKit(g,.814),0,0,27.896,15.53,7.753,4.557,16.121,0,1,false,true)
  hangingSign(g,-1.697,6.517,1.386,'壽皇門')
  for(const k of signs){
    const a=frame(shop,8.175+29.817*k,1500.679-.455*k,-.0151)
    range(a,5.371,3.221,1,{open:true,H:3.529,stair:false,z:.338,cover:'none'})
    palaceRoof(a,0,0,5.781,3.846,3.831,1.147,2.833,0)
    for(const j of signs)a.block('plaster',1.571*j,0,.196,.706,2.264,3.32,0xb55540,W)
  }
}

function wings(shop){
  sideHall(frame(shop,-40.44,1524.085,east-.016),24.28,13.51,10.606)
  sideHall(frame(shop,57.73,1522.54,west-.016),24.27,14.25,11.062)
  stelePavilion(frame(shop,-28.94,1549.21,skew))
  stelePavilion(frame(shop,45.31,1548.51,skew))
  // Freestanding well pavilion and sacrifice pavilion. The stone
  // railing is on the platform, outside the square of columns.
  for(const [x,n,k] of [[-46.273,1486.596,1],[60.062,1486.57,-1]]){
    const a=frame(shop,x,n,east*k+skew)
    base(a,7.793,7.86,.832)
    for(const s of signs){
      for(const t of signs)column(a,3.05*s,3.05*t,.835,4.106,.228)
      for(const angle of [s*east,s>0?0:pi])lintels(frame(a,0,0,angle),6.1,-3.054,4.053,3)
      balustrade(a,[s*3.741,-3.741,.836],[s*3.741,3.741,.836])
      balustrade(a,[s*3.741,-3.741,.836],[s*1.038,-3.741,.836])
    }
    balustrade(a,[3.741,3.741,.836],[-3.741,3.741,.836])
    paleStair(a,0,-3.939,2.053,.832,5)
    if(k>0){
      a.drum('slab',0,0,.834,1.209,1.202,.343,stone,B,10)
      a.drum('base',0,0,1.171,.642,.708,.514,stone,B,10)
      a.drum('plain',0,0,1.686,.492,.491,.02,0x4a4441,B,10)
    }
    a.block('rafter',0,0,4.466,7.083,7.073,.237,0xb18467,R,2)
    palaceRoof(a,0,0,8.203,8.163,4.683,2.412,.12,0,0,true)
  }
  for(const [x,n,k,w,d,height,count] of [
    [-55.17,1556.5,1,22.375,5.461,4.081,7],[72.93,1555.52,-1,22.566,5.657,4.084,7],
    [-55.31,1464.906,1,18.59,7.927,4.247,5],[71.75,1464.81,-1,18.638,8.09,4.311,5]
  ]){
    const a=frame(shop,x,n,k*east+skew)
    range(a,w,d,count,{z:.38,H:height-.38,cover:'none',doors:count===7?[1,3,5]:[1,3]})
    palaceRoof(a,0,0,w,d,height,d*.281,w-d+.22,0)
  }
  // Narrow north-west enclosure adjoining Yanqing Hall. The orthophoto
  // shows a rectangular inset in the west roof, not another golden hip.
  const a=frame(shop,-41.27,1570.97,skew)
  a.block('lime',0,0,.12,9.958,12.312,3.755,0x9d9687,W)
  a.block('slab',0,0,3.816,10.411,12.712,.354,0x8b857e,R,2.122)
  a.block('plain',0,0,4.17,9.887,12.169,.043,0x646465,R)
  for(const k of signs){
    a.block('plain',k*5.044,0,4.174,.212,12.51,.282,0x867b69,R)
    a.block('plain',0,k*6.21,4.174,10.341,.233,.282,0x8b816f,R)
  }
  a.block('plain',0,.38,4.205,2.191,2.492,.416,0x494745,R)
  a.block('slab',0,.38,4.62,2.371,2.682,.132,0x7c766e,R)
}

function precinct(shop){
  const g=frame(shop,8.157,1500.035,skew)
  g.block('court',0,18.763,.129,139.224,127.635,0,0xcfcac2,G,1.143)
  g.block('path',0,-24.349,.148,20.413,41.423,0,0xd1c9be,G,1.356)
  for(const k of signs)g.block('slab',k*3.114,18.882,.155,.477,127.401,0,stone,G,1.402)
  for(const [a,b] of [[-50.031,-32.561],[-27.234,-12.29],[12.29,27.234],[32.561,49.644]])
    roofWall(g,[a,.311],[b,.311])
  for(const k of signs){
    for(const [p,q] of [
      [[k*69.38,-45.243],[k*69.38,83.528]],[[0,83.528],[k*69.38,83.528]],
      [[k*56.836,.318],[k*56.836,83.222]],[[k*49.523,.311],[k*56.836,.318]],
      [[k*49.523,.311],[k*49.523,11.938]],[[k*56.861,37.24],[k*69.199,37.24]]
    ])roofWall(g,p,q)
    courtPath(g,[k*6.31,24.65],[k*40.36,24.65],3.381,.155)
    courtPath(g,[k*37.51,42.861],[k*37.51,11.015],2.875,.16)
    courtPath(g,[k*28.393,49.92],[k*29.391,26.13],1.331,.162)
    g.block('path',k*21.636,53.229,.157,18.82,12.832,0,0xccc5bb,G,1.456)
  }
  courtPath(g,[0,-7.471],[0,-45.273],2.01,.164)
  courtPath(g,[0,7.481],[0,48.86],2.368,.16)
  for(const [x,y,r] of [[-23.69,9.687,2.71],[22.144,9.74,2.922]]){
    const f=frame(g,x,y,skew)
    f.block('slab',0,0,.169,r,r,.318,stone,B)
    f.block('plain',0,0,.484,r*.82,r*.82,1.172,0xad692d,B)
    f.block('plain',0,-r*.42,.688,r*.56,.051,.654,0x352b27,B)
    palaceRoof(f,0,0,r*1.072,r*1.08,1.661,.602,.069,0,0,true)
  }
}

export const jingshanShouhuangTrees=[
  [-46,1538.54,8.73,2.65],[-43.15,1544,9.25,2.992],[-41.91,1556.14,10.82,3.103],
  [-40.34,1506.81,11.43,3.676],[-34.829,1508.426,13.054,4.327],[-28.947,1506.631,10.821,3.814],
  [-23.526,1508.644,11.85,3.846],[-16.151,1509.03,13.891,4.41],[-9.64,1507.106,10.426,3.511],
  [27.431,1506.33,13.536,4.219],[33.85,1508.012,11.401,3.754],[40.48,1506.218,13.239,3.496],
  [45.664,1506.076,12.981,3.848],[49.168,1504.492,12.536,3.967],
  [-23.52,1537.382,12.304,4.624],[-16.739,1534.122,13.246,4.43],[-9.181,1535.392,11.562,3.797],
  [2.186,1535.314,13.725,4.029],[-.22,1526.561,12.449,4.049],[-5.441,1523.28,10.534,3.62],
  [1.519,1519.163,12.811,3.762],[14.001,1518.968,11.148,3.336],[19.022,1520.591,11.533,3.354],
  [16.912,1526.98,13.591,4.14],[14.332,1535.637,12.991,4.18],[21.92,1536.033,13.678,4.154],
  [29.811,1535.88,12.468,4.241],[36.09,1534.26,12.93,4.525],[43.9,1536.219,12.781,4.423],
  [51.128,1539.324,11.391,4.012],[56.402,1543.28,12.141,3.732],[58.219,1554.963,12.657,3.881],
  [-17.54,1496.53,12.04,4.451],[-12.738,1492.61,11.874,4.122],[-8.943,1499.804,11.93,4.323],
  [25.57,1493.22,15.26,4.801],[31.238,1491.881,12.36,4.31],[34.386,1496.94,13.84,4.379],
  [-13.729,1483.264,13.364,4.237],[-17.682,1476.929,14.731,4.848],[-9.539,1475.706,14.38,4.638],
  [-24.678,1470.148,13.642,4.497],[-18.555,1466.74,12.884,4.412],[-7.241,1467.924,14.029,4.298],
  [22.946,1478.851,14.712,4.112],[27.612,1483.282,13.085,4.262],[27.912,1472.862,14.186,4.726],
  [38.476,1474.815,11.476,4.134],[31.986,1467.992,13.067,4.058],[23.035,1467.311,12.771,4.328],
  [42.163,1459.092,13.335,3.82],[51.522,1465.971,12.48,4.206],[56.221,1459.673,13.96,4.177],
  [-39.318,1459.181,11.86,4.137],[-28.428,1457.761,13.07,4.184],[-16.153,1458.341,11.615,4.029],
  [61.164,1497.867,9.371,3.165],[69.291,1490.097,12.114,4.093],[71.909,1482.619,12.793,3.932],
  [-4.511,1393.541,12.431,3.117],[15.557,1393.842,14.588,3.983],
  [15.395,1409.354,10.512,3.441],[21.428,1408.227,11.941,3.412]
].map(([x,n,h,r])=>[x,n,h,r,'cypress'])

export function buildJingshanShouhuang(shop){
  precinct(shop)
  mainHall(shop)
  halberdGate(shop)
  wings(shop)
  outerCourt(shop)
}
