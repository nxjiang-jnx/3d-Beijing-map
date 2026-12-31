import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'
import {pitchRoof} from './palaceChaofang.js'
import {base,range,courtPath,steps} from './palaceNingGarden.js'
import {column,guardian,lintels,roofWall} from './jingshanFront.js'
import {yardRange,windowBay,lowCover} from './jingshanWestLodges.js'
import {imperialDoor,paleStair} from './jingshanCeremonial.js'
import {oval,tube} from './palaceInnerCourts.js'
import {glyph} from './palaceChangyin.js'
import {hedge,bed,apron,edgeWall} from './jingshanGardenBeds.js'
import {northeastGround,northeastTrees} from './jingshanEastYards.js'

// OSM 26390175/69/70 and 654418867–68. Orthophotos June/December
// 2025. East gate orientation and open central passage follow the
// geotagged Commons 52793512 / 52793523. 61774137 / 61774139 supply the
// public approach and planting at Guande. Unseen elevations, room uses,
// existing colours and sculpture are estimates. No interior shells.
const pi=Math.PI,east=pi/2,red=0x9e3528,dark=0x61251f,gilt=0xdab36e,slab=0xc6bdae
const B='building',G='ground',R='roof',W='wall'
const row=(x,n,dx,dn,count,H,r,phase,kind)=>Array.from({length:count},(_,i)=>[
  x+i*dx+.741*Math.cos(i*3.46+phase),n+i*dn+.64*Math.sin(i*2.19+phase),
  H*(1+.182*Math.sin(i*1.72+phase)),r*(1+.17*Math.cos(i*1.19+phase)),kind])
export const jingshanEastGardenTrees=[
  ...northeastTrees,
  ...row(235.79,1255.94,-.056,8.544,8,14.517,4.318,.478),
  ...row(232.296,1344.686,-.074,8.741,8,13.103,4.286,3.5),
  ...row(213.29,1259.11,.088,7.963,8,13.198,4.226,.74,'cypress'),
  ...row(225.26,1264.33,.019,8.647,6,8.722,2.348,1.41,'cypress'),
  ...row(208.853,1344.09,.077,9.56,6,10.783,4.226,.052,'cypress'),
  ...row(168.216,1344.584,8.557,-.159,5,12.113,4.068,1.551),
  ...row(193.26,1350.7,.119,7.64,6,12.572,4.279,.506),
  ...row(130.63,1347.374,.146,7.71,6,14.067,5.441,.731),
  ...row(135.67,1402.67,7.551,.066,3,8.357,2.978,1.162,'cypress'),
  ...row(179.93,1399.754,-.24,7.006,3,8.129,2.343,1.04,'cypress'),
  ...row(223.575,1405.022,.069,7.83,12,12.896,4.65,.511),
  ...row(198.42,1440.697,-.16,7.938,6,14.551,5.38,3.467),
  ...row(212.842,1445.36,-.096,7.312,6,11.921,5.463,.852),
  [188.017,1318.716,12.435,4.867],[195.543,1318.029,10.53,3.752],
  [202.086,1345.041,13.168,4.44],[181.264,1319.557,10.167,4.213],
  [229.515,1319.459,13.014,4.419],[228.407,1340.66,12.933,5.265],
  [153.927,1434.732,8.725,2.843,'cypress'],[169.173,1434.665,9.313,2.725,'cypress'],
  [175.225,1464.35,7.539,3.129],[135.517,1455.502,10.508,3.113],
  [209.864,1405.851,7.762,2.813],[202.535,1399.224,7.521,3.174]
]

// The flanking doors are shut. The middle pair stands folded into
// the passage. Draw both faces so visitors can walk through the gate.
function plank(f,x,n,b,w,h,swing=0){
  const g=frame(f,x,n,swing)
  g.block('plain',0,0,b,w,.208,h,dark,B)
  for(const s of signs){
    const u=frame(g,0,0,s<0?0:pi)
    for(let i=0;i<7;i++)u.block('plain',(i-3)*w/7,-.107,b+.012,w/7-.008,.021,h-.024,
      [0x862321,0x8c2824,0x922924,0x87271f][i%4],B)
    for(const k of signs)u.block('plain',k*(w*.5-.068),-.142,b,.117,.098,h,red,B)
    for(const z of [.122,.392,.743,.956])u.block('plain',0,-.137,b+z*h,w-.083,.077,.103,dark,B)
    const a=w/2-.162
    for(const k of signs)u.block('plain',k*a,-.126,b+.149,.021,.029,h-.29,gilt,B)
    for(const z of [.153,h-.142])u.block('plain',0,-.128,b+z,w-.319,.031,.019,gilt,B)
    u.block('bronze',a-.153,-.167,b+h*.423,.27,.05,.328,0xd3aa63,B)
    tube(u,Array.from({length:13},(_,i)=>[a-.153+.081*Math.cos(i*pi/6),-.222,
      b+h*.439+.115*Math.sin(i*pi/6),.013]),0xb28452,5)
  }
}

function gateBeam(f,n,w,count,y){
  const bay=w/count
  lintels(f,w,n,y,count)
  for(let j=0;j<count;j++){
    const x=(j+.5-count/2)*bay
    f.block('tieLower',x,n,y-1.188,bay,.514,.295,0xdce3c0,B,bay)
    f.block('plain',x,n-.264,y-1.214,bay,.076,.031,gilt,B)
    for(const s of signs){
      const u=x+s*(bay/2-.198),k=n-.278
      f.quad('spandrel',[[u,k,y-1.796],[u-s*.662,k,y-1.47],
        [u-s*.898,k,y-1.211],[u,k,y-1.211]],0xdacdb4,B)
      f.block('plain',u,n,y-1.362,.295,.62,.18,0x1d575a,B)
    }
  }
}

function eastGate(shop){
  const g=frame(shop,213.628,1329.473,east-.025)
  const z=.307,h=4.804,p=4.986
  base(g,17.412,9.115,z)
  for(const k of signs){
    const f=frame(g,0,0,k===1?0:pi)
    steps(f,0,-4.566,14.024,z)
    for(let i=0;i<4;i++)column(f,(i-1.5)*p,-3.892,z,h,.249)
    gateBeam(f,-3.892,p*3,3,h+.289)
    f.block('plain',0,-.353,3.625,15.378,.44,.413,dark,B)
    f.block('tieLower',0,-.383,4.035,15.414,.563,.837,0xd8ccaa,B,p)
    f.block('base',8.022,0,z,.791,7.665,.46,0xa59b91,W,1.84)
    f.block('plaster',8.022,0,z+.452,.753,7.553,h-.412,0xac4938,W)
    for(const u of [.5,1.5])column(f,p*u,0,z,h,.263)
    for(const s of signs)plank(f,p+s*1.174,0,z+.054,2.327,3.244)
    plank(f,p/2-.229,1.074,z+.054,2.189,3.241,pi/2-.063)
    for(let i=0;i<4;i++){
      const x=(i-1.5)*p
      f.block('tieLower',x,-1.958,4.01,.475,3.454,.481,0xd8d2bd,B,2)
      f.block('tie',x,-1.958,4.486,.538,3.58,.565,0xd7d8bd,B,2)
    }
  }
  g.block('rafter',0,0,4.992,16.397,8.882,.547,0x92785b,R,.341)
  g.quad('plain',[[-7.86,-4.007,4.925],[7.86,-4.007,4.925],
    [7.86,4.007,4.925],[-7.86,4.007,4.925]],0x2c403a,R)
  palaceRoof(g,0,0,19.27,11.876,5.528,3.666,12.237,0,1,false,true)
  for(const k of signs){
    guardian(frame(g,4.618*k,-8.209,.07*k),k)
    g.block('slab',4.618*k,-8.182,.126,2.347,2.424,.047,0xb3a895,G,1.52)
    roofWall(shop,[214.04,1329.464+8.143*k],[215.137,1329.464+19.37*k])
    // Low rails across the tree-pits, each with its own capped posts.
    const f=frame(g,k*10.766,-14.802,.026)
    f.block('base',0,0,.136,6.945,3.171,.38,0xb7afa4,G,1.02)
    f.block('grass',0,0,.49,6.412,2.732,.051,0x8f9356,G)
    for(let i=-6;i<=6;i++){
      f.drum('plain',i*.539,-1.51,.462,.038,.044,.433,0x534834,W,7)
      oval(f,i*.539,-1.51,.89,.053,.051,.076,0x84694c,0,7)
      if(i===6)continue
      tube(f,Array.from({length:7},(_,j)=>[(i+j/6)*.539,-1.51,.74-.14*Math.sin(pi*j/6),.016]),0x463e32,4)
    }
  }
}

function entrySquare(g){
  apron(g,188.084,1331.792,43.192,18.455)
  apron(g,224.677,1329.485,21.876,14.79,.136)
  courtPath(g,[155.316,1330.995],[234.113,1329.194],5.46,.149)
  courtPath(g,[204.37,1319.79],[202.18,1278.563],5.182)
  courtPath(g,[170.164,1325.78],[199.94,1278.74],5.492,.146)
  courtPath(g,[185.481,1305.929],[207.513,1305.188],6.64,.154)
  courtPath(g,[161.269,1324.947],[162.141,1413.194],4.146,.168)
  for(const u of [135.444,187.607])courtPath(g,[u,1343.169],[u+.346,1398.418],2.88,.156)
  for(const v of [1349.266,1369.89,1389.571])courtPath(g,[135.521,v],[187.94,v-.557],2.442,.148)
  for(const s of signs)for(let i=0;i<2;i++){
    const x=161.815+s*12.749,n=1359.531+i*19.992
    const f=frame(g,x,n,i?-.012:-.009)
    apron(f,0,0,21.708,17.871,.145)
    for(const k of signs){
      bed(f,4.757*k,4.067,8.141,6.491,.903+.045*i)
      bed(f,4.757*k,-4.067,8.141,6.471,.892+(s+k)*.033,i===0&&k===s?1:0)
    }
  }
  for(const k of signs){
    hedge(g,161.775+k*2.816,1370.16,38.14,1.021,1.021,east-.006)
    hedge(g,161.841+k*2.867,1399.11,15.53,.956,.816,east-.005)
  }
  hedge(g,188.42,1319.35,21.286,.816,.76,-.021)
  hedge(g,192.68,1309.626,13.004,.716,.784,-.024)
  hedge(g,199.45,1314.82,10.966,.833,.734,east)
  hedge(g,181.821,1314.29,12.513,.776,.724,-1.04)
  g.quad('grass',[[178.721,1319.561,.173],[185.195,1309.614,.173],
    [199.482,1309.483,.173],[199.498,1319.386,.173]],0x769347,G)

  // A light kiosk north of the entrance. The long strip to its south
  // contains the wall, a walk and a thin shaded canopy, not a tower.
  for(const [a,b] of [[[215.137,1310.094],[215.806,1278.664]],
    [[215.806,1278.664],[216.514,1249.57]],[[215.137,1348.834],[216.538,1387.491]],
    [[216.538,1387.491],[231.66,1387.308]],[[231.66,1387.308],[232.345,1413.596]]])roofWall(g,a,b)
  apron(g,225.645,1357.364,17.107,17.213,.127)
  lowCover(g,226.44,1360.175,7.144,9.661,3.248,0x8b8880,.382,3)
  const f=frame(g,220.119,1359.384,east-.017)
  f.block('lime',0,0,.131,13.841,3.614,3.145,0xc49b7a,W)
  for(let i=-2;i<=2;i++){
    windowBay(f,i*2.557,-1.853,1.028,2.174,1.484,0x652820,false)
    f.block('slab',i*2.557,-2.036,.947,2.28,.545,.118,slab,B)
  }
  pitchRoof(f,14.552,4.348,3.262,4.392,false)
  courtPath(g,[229.83,1316.791],[229.909,1251.84],2.156,.146)
  courtPath(g,[220.873,1317.921],[220.912,1250.39],2.13,.149)
  courtPath(g,[219.971,1256.067],[231.812,1255.741],2.095,.153)
  for(let i=0;i<6;i++)bed(g,225.347,1262.768+i*7.914,5.228,6.438,.665,1)
  // Modest cap at the turn, visible only in leaf-off imagery.
  const shade=frame(g,230.819,1310.612,-.026)
  for(const s of signs)for(let k=-1;k<=1;k++)
    shade.drum('plain',4.698*k,s*1.294,.153,.07,.067,2.762,0x5b5346,B,8)
  pitchRoof(shade,10.789,3.532,2.902,3.294,false)
  hedge(g,211.983,1305.812,10.214,3.759,1.06,east+.096)
}

// Secondary door at the foot of the long walk. There are two gates along
// this sight line. The nearer one sits in the garden wall, with the roof
// of the five-bay hall visible above it.
function guandeGate(g){
  const f=frame(g,160.981,1393.87,-.014)
  const b=.269
  base(f,5.952,3.767,b)
  for(const k of signs){
    const q=frame(f,0,0,k>0?0:pi)
    column(q,-1.719,-1.015,b,3.327,.179)
    column(q,1.719,-1.015,b,3.327,.179)
    q.block('tie',0,-1.033,3.146,3.815,.283,.407,0xf4e0c6,B)
    q.block('dougong',0,-1.033,3.542,4.708,.471,.369,0xd8c8b0,B,.624)
    q.block('plaster',k*0+2.259,0,b,1.038,1.961,3.439,0xae4935,W)
    plank(f,k*.846,0,b+.037,1.688,2.847)
    steps(q,0,-1.89,4.311,b)
  }
  f.block('rafter',0,0,3.657,5.455,2.894,.312,0xb59377,R,.438)
  palaceRoof(f,0,0,6.608,4.196,3.903,1.54,4.172,0,1,false,true)
  for(const k of signs)roofWall(g,[160.99+2.629*k,1393.879],[160.99+26.338*k,1393.879-k*.261])
  for(const [p,q,H] of [
    [[134.631,1394.139],[134.577,1416.383],3.681],[[187.349,1393.649],[187.619,1415.751],3.728],
    [[134.591,1416.424],[152.666,1416.081],3.713],[[171.34,1415.886],[189.392,1415.694],3.74],
    [[134.582,1416.383],[134.168,1472.186],3.823],[[189.37,1415.694],[189.04,1471.39],3.916],
    [[134.222,1472.214],[189.039,1471.458],3.901],
    [[134.576,1446.28],[148.589,1446.111],2.672],[[175.277,1448.624],[189.128,1448.411],2.774],
    [[181.446,1400.851],[181.674,1413.94],1.435]
  ])edgeWall(g,p,q,H)
  apron(g,161.704,1404.754,51.717,20.671,.14)
  for(const k of signs){
    bed(g,161.199+k*8.554,1404.007,9.224,12.737,.726,k<0?1:0)
    bed(g,161.236+k*18.043,1403.483,6.783,11.829,.561,1)
  }
  const a=frame(g,161.831,1416.026,-.014)
  base(a,19.497,8.636,.582)
  a.block('plaster',0,0,.579,18.715,2.512,4.036,0xa14433,W)
  for(const k of signs){
    const f=frame(a,0,0,k>0?0:pi)
    for(let j=-2;j<=2;j++){
      const x=j*3.593
      if(j===0)for(const s of signs)plank(f,s*.817,-1.351,.591,1.62,3.308)
      else imperialDoor(f,x,-1.377,.595,3.223,3.326,4)
      if(!j)steps(f,0,-4.344,4.041,.589)
    }
    for(let j=0;j<6;j++)column(f,(j-2.5)*3.593,-3.288,.588,4.779,.177)
    gateBeam(f,-3.288,17.965,5,5.101)
    f.block('base',9.566,0,.551,.54,7.51,.289,slab,B)
    f.block('plaster',9.566,0,.811,.524,7.462,4.882,0xa04838,W)
  }
  a.block('rafter',0,0,5.171,19.566,8.348,.466,0xd4b290,R,.413)
  pitchRoof(a,20.227,9.213,5.656,8.635,true)
  for(const k of signs){
    a.block('ridge',k*9.832,0,8.536,.391,.417,.517,0xe1b25c,R)
    for(let i=0;i<=4;i++)a.drum('plain',k*(9.84-i*.098),0,8.849+i*.078,
      .207-i*.03,.201-i*.03,.11,0xd8a54d,R,9)
  }
}

function guandeHall(shop){
  apron(shop,161.761,1445.255,54.182,52.191,.127)
  courtPath(shop,[161.806,1417.517],[161.477,1442.378],5.276,.145)
  for(const k of signs){
    courtPath(shop,[161.538+k*12.117,1420.644],[161.549+k*12.485,1442.458],2.279,.147)
    bed(shop,161.538+k*7.204,1427.142,6.947,9.993,.61,1)
    bed(shop,161.601+k*8.998,1466.857,5.868,5.986,.574,1)
  }
  const f=frame(shop,161.518,1446.694,-.0153),p=4.287,b=1.137
  base(f,24.349,13.761,b)
  base(frame(f,0,-7.783,0),14.231,2.69,b+.006)
  paleStair(f,0,-9.123,5.826,b,6,0,true)
  for(const s of signs)paleStair(f,9.251*s,-6.878,3.627,b,6)
  f.block('plaster',0,0,b,21.44,8.032,5.303,0xa64134,W)
  for(const k of signs){
    const g=frame(f,0,0,k>0?0:pi)
    for(let i=0;i<=5;i++){
      const x=(i-2.5)*p
      column(g,x,-5.724,b,6.53,.248)
      g.block('tieLower',x,-4.94,5.774,.366,1.713,.549,0xe0cabd,B)
      if(i===5)break
      const mid=x+p/2
      if(i===0||i===4){
        g.block('base',mid,-4.122,b,4.286,.341,.946,0xbeb39e,B,1.27)
        imperialDoor(g,mid,-4.255,b+.916,p-.265,3.389,6)
      }else imperialDoor(g,mid,-4.25,b,p-.206,4.296,6,k===1&&i===2)
    }
    gateBeam(g,-5.724,p*5,5,6.871)
    g.block('tie',0,-4.17,5.467,21.721,.487,.638,0xf0d7b0,B,p)
    const side=frame(f,0,0,k*east)
    for(const t of [-1,1])column(side,t*1.909,-10.717,b,6.53,.255)
    gateBeam(side,-10.717,11.448,3,6.861)
  }
  f.block('rafter',0,0,6.875,22.939,12.969,.704,0xc6a27e,R,.356)
  f.block('plain',0,-6.109,5.514,2.356,.197,.986,dark,B)
  f.block('plain',0,-6.216,5.573,2.241,.055,.867,0x143994,B)
  glyph(f,0,-6.263,6.014,2.029,.59,'殿德觀',0xfcd477)
  palaceRoof(f,0,0,25.879,16.116,7.551,4.836,16.073,0,1,false,true)
  // Short east and west lodges have separate axes. Retain the visible
  // cross-walk and the open court to the north.
  for(const [x,n,a,w,d,h,rise] of [
    [144.162,1428.503,east-.016,11.858,8.651,3.882,2.6],
    [180.041,1427.837,-east-.01,11.886,8.764,3.982,2.511],
    [139.512,1453.743,-.015,10.894,7.864,3.667,1.934],
    [182.429,1440.784,-east-.017,10.448,6.497,3.65,1.809]
  ])range(frame(shop,x,n,a),w,d,3,{H:h,rise,cover:'gable',doors:[1],setback:1.03})
  yardRange(shop,138.124,1419.217,-.018,7.631,4.141,2.942,4.117,3,1,0x565859,0x9b8170)
  edgeWall(shop,[135.377,1465.725],[135.359,1471.611],2.851)
  courtPath(shop,[144.805,1460.713],[178.382,1460.218],2.337,.144)
  courtPath(shop,[161.551,1451.921],[161.991,1471.668],4.96,.153)
  // In both epochs the centre behind the hall is a surfaced open
  // forecourt with two smaller tree pits. Preserve access.
  apron(shop,161.813,1486.499,51.298,27.946,.142)
  edgeWall(shop,[135.613,1472.159],[135.927,1499.731],3.565)
  edgeWall(shop,[187.168,1471.652],[187.503,1499.059],3.698)
  edgeWall(shop,[135.927,1499.731],[187.498,1499.059],3.58)
  for(const k of signs)bed(shop,161.441+k*18.355,1485.16,10.035,19.425,.695,1)
  yardRange(shop,162.836,1495.916,-.013,14.427,7.596,3.594,5.481,5,2,0x626567,0x957c69)
}

function shrine(g){
  const a=frame(g,205.761,1414.581,-.013)
  apron(a,0,0,26.044,40.12,.146)
  for(const k of signs){
    edgeWall(a,[k*13.052,-20.119],[k*13.052,20.103],3.052)
    edgeWall(a,[k*13.052,-20.119],[k*1.986,-20.119],3.159)
    edgeWall(a,[k*5.137,-2.519],[k*13.052,-2.519],2.983)
  }
  edgeWall(a,[-13.052,20.103],[13.052,20.103],3.151)
  courtPath(a,[0,-20.691],[0,10.811],2.083,.176)
  range(frame(a,-.096,-2.593,0),10.524,9.629,3,
    {H:3.854,rise:2.764,cover:'gable',setback:1.34,doors:[1],clear:true})
  const f=frame(a,.008,12.057,0)
  range(f,10.24,6.277,3,{H:3.537,rise:1.889,cover:'none',doors:[1]})
  palaceRoof(f,0,0,10.256,6.27,4.126,2.179,6.946,0,1,false,true)
  for(const [x,n,s,w,d] of [[-9.759,-13.214,1,10.533,6.551],[9.614,-13.232,-1,10.364,6.488],
    [10.019,14.766,-1,11.817,6.242]])
    yardRange(a,x,n,s*east,w,d,3.062,4.722,3,1,0x66675e,0xb99075,0x852819)
  for(const k of signs)bed(a,4.913*k,4.264,5.884,7.598,.552,1)
}

export function buildJingshanEastGarden(shop){
  entrySquare(shop)
  eastGate(shop)
  guandeGate(shop)
  guandeHall(shop)
  shrine(shop)
  northeastGround(shop)
}
