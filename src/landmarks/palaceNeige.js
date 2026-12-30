import {frame} from './palaceCining.js'
import {pitchRoof} from './palaceChaofang.js'
import {steps} from './palaceZhaiYuqing.js'
import {signs} from './palaceSurface.js'

// 内阁大堂、内阁大库与銮驾库。© OpenStreetMap contributors, ODbL.
// Ground footprints 40478517–30, 40585917, barrier 42681350, footbridge
// 649454405 and river 685378549. Compare summer/winter BJ-3 2025 1_0_0.
// Palace Museum catalogue and photographs, building descriptions:
// https://www.dpm.org.cn/explore/building/236523.html  3-3-3 bays, 4+4 ears
// https://www.dpm.org.cn/explore/building/236579.html  brick and iron openings
// https://www.dpm.org.cn/explore/building/236525.html  10+5 bays, 2 floors
// https://img.dpm.org.cn/Uploads/Picture/dc/8036.jpg  front screen and gate
// https://img.dpm.org.cn/Uploads/Picture/dc/8037.jpg  rear of east store
// https://k.sina.cn/article_1893892941_70e2834d02001ntrg.html
// 北京日报, 2024-11-12, 内阁大库外景: stone door surrounds, high windows,
// panelled shutters and exposed masonry. The photo is historical.
// https://baike.baidu.com/item/内阁大库  gable ends viewed from the wall
// https://you.ctrip.com/sight/beijing1/69132771.html  south entrance
// Use mapped heights where present. Other heights, openings, brackets,
// roof details, the planting and surfaces hidden by trees are estimates.
const B='building',W='wall',R='roof',G='ground',P='road'
const stone=0xbeb5a6,pale=0xd8d0be,brick=0x9d9688,dark=0x493b32,red=0x8e3024
const gold=0xd7a050,turn=Math.PI/2

// The full stone sample contains a sloping plinth and a carved upper
// band. Repeat only its plain central courses across flat brick walls.
function courses(g,p,q,w,z,h,c){
  const rows=Math.max(1,Math.round(h/.614))
  for(let j=0;j<rows;j++){
    const y=z+h*j/rows,t=z+h*(j+1)/rows
    g.quad('base',[[...p,y],[...q,y],[...q,t],[...p,t]],c,W,w/4.938,.363,j*.418,.108)
  }
}

// Hard gable. At the ridge the brickwork rises between two glazed cappings.
// Unlike a hip, the lower slopes have the same length as the ridge.
function gable(g,w,d,e,h){
  const a=w/2,b=d/2,rise=h-e-.484
  const rolls=Math.round(w/.356),pitch=w/rolls
  for(const k of signs){
    const pt=(x,t,lift=0)=>[x,k*b*(1-t),e+rise*t*(.616+.384*t)+lift]
    const rows=[]
    for(let j=0;j<=8;j++){
      const t=j/8,row=[]
      for(let i=0;i<=rolls*4;i++){
        const r=i/4,x=r*pitch-a
        row.push([pt(x,t,[0,.008,.078,.008][i%4]),r/8,Math.hypot(b*t,pt(x,t)[2]-e)/1.74])
      }
      rows.push(row)
      if(!j)continue
      const u=t-.125
      for(const s of signs){
        const x=s*(a-.23),edge=s*(a-.079)
        const low=v=>[x,k*b*(1-v),e-.221]
        const vertices=[low(u),low(t),pt(x,t),pt(x,u)]
        g.face('base',vertices,brick,W,vertices.map(([,y,z])=>[y/5,.109+(z-e+.221)*.365/rise]))
        g.band('ridge',pt(edge,u,-.122),pt(edge,t,-.122),.341,0xffdf9a,R)
        g.quad('plain',[pt(edge-.077,u,.216),pt(edge+.077,u,.216),
          pt(edge+.077,t,.216),pt(edge-.077,t,.216)],gold,R)
        g.band('plain',pt(x+s*.018,u,-.327),pt(x+s*.018,t,-.327),.263,0xba762e,R)
      }
    }
    g.grid('glaze',rows,0xffecc3,R)
    g.band('plain',pt(-a,0,-.206),pt(a,0,-.206),.208,0x925124,R)
    g.quad('rafter',[pt(-a,0,-.206),pt(a,0,-.206),pt(a,.152,-.206),pt(-a,.152,-.206)],
      0xba9778,R,rolls,1.29)
    for(let i=0;i<rolls;i++){
      const x=(i+.5)*pitch-a
      g.quad('endTile',[pt(x-.114,0,-.154),pt(x+.114,0,-.154),
        pt(x+.114,-.008,.109),pt(x-.114,-.008,.109)],0xfbdcb1,R)
    }
    g.block('ridge',k*(a-.219),0,h-.166,.418,.486,.616,0xf2d399,R)
  }
  g.block('ridge',0,0,h-.554,w-.129,.438,.486,0xfce1a8,R,2.696)
  g.block('plain',0,0,h-.068,w-.144,.488,.068,gold,R)
}

function archiveDoor(g,x,n,m){
  const w=m?2.933:2.341,top=m?4.261:3.791
  const c=m?0x8c3125:0x463f38
  for(const k of signs){
    g.block('base',x+k*(w/2+.191),n,.509,.394,.486,top-.509,pale,W,1.57)
    g.block('plain',x+k*w/4,n-.066,.551,w/2-.041,.209,top-.554,c,B)
    g.block('bronze',x+k*.151,n-.189,1.722,.13,.068,.234,0xb49362,B)
    for(const z of [1.18,top-.641])
      g.block('plain',x+k*(w/2-.239),n-.191,z,.419,.071,.112,0x4a433a,B)
  }
  g.block('base',x,n,top,w+.794,.572,.533,stone,W,1.52)
  g.block('plain',x,n-.213,top+.166,w-.267,.264,.282,dark,B)
  g.block('base',x,n-.072,top+.533,w+1.211,.801,.192,pale,W,1.31)
  g.block('base',x,n-.232,.11,w+.876,.947,.428,pale,B,1.176)
  steps(g,x,n-.702,w+.674,.538,2,.36)
}

function shutter(g,x,n,e,w){
  const low=.244*e+.8,top=e-1.246,width=Math.min(1.657,w*.398)
  g.block('plain',x,n-.064,low,width+.214,.211,top-low,0x4e4337,B)
  for(let j=-3;j<4;j++)g.block('plain',x+j*width*.134,n-.188,low+.154,.042,.06,top-low-.271,0x2d302f,B)
  for(const k of signs){
    const at=x+k*(width*.75+.121)
    g.block('plain',at,n-.118,low,width*.47,.174,top-low,0x574e45,B)
    for(const j of [-1,0,1])g.block('plain',at,n-.216,(low+top)/2+j*(top-low)*.401,
      width*.48,.066,.091,0x433934,B)
  }
  g.block('base',x,n-.233,low-.162,width+.46,.492,.162,pale,B,1.338)
}

// The southern ranges face the narrow internal court. Roof heights of
// 40478517/18/20/21/24 are recorded individually, including the 2 m step
// between 红本库 and 实录库. Do not bridge the lane between southern roofs.
function store(g,w,d,h,bays,doors,carriage=false){
  const e=h-6,n=-d/2+.916,dx=(w-.903)/bays
  g.block('base',0,0,.093,w-.422,d-1.078,.791,brick,W,2.258)
  const a=w/2-.232,c=carriage?0x868a89:0x999893
  for(const k of signs){
    courses(g,[-a,k*n],[a,k*n],w-.464,.884,e-1.036,c)
    courses(g,[k*a,n],[k*a,-n],-2*n,.884,e-1.036,c)
  }
  g.block('plain',0,0,e-.291,w-.209,d-.222,.134,dark,B)
  for(const k of signs){
    const f=frame(g,0,0,k===1?Math.PI:0)
    f.block('base',0,n-.071,e-.993,w-.33,.48,.372,stone,W,2.117)
    f.block('base',0,n-.093,e-.621,w-.289,.679,.295,brick,W,2.133)
    for(let j=0;j<bays;j++){
      const x=(j+.5-bays/2)*dx
      const door=k<0&&doors.includes(j)
      if(door)archiveDoor(f,x,n,carriage)
      if(carriage){
        for(const z of door?[5.593]:[2.493,5.593]){
          f.block('plain',x,n-.042,z,.806,.116,1.819,0x3b3932,B)
          f.block('plain',x,n-.116,z+.122,.572,.058,1.577,0x1b201f,B)
          f.block('base',x,n-.065,z-.115,1.073,.263,.119,stone,B)
        }
      }else if(!door&&(k<0||j%2===0))shutter(f,x,n,e,dx)
    }
  }
  gable(g,w,d,e,h)
}

function office(g,w,d,h,bays,goldTile){
  const e=h-.369*d,n=-d/2+.653,dx=(w-.597)/bays
  g.block('slab',0,0,.071,w-.217,d-.214,.346,stone,B,1.471)
  g.block('plaster',0,0,.417,w-.204,-2*n,e-.52,0xe3ada3,W)
  g.block('base',0,0,.414,w-.164,-2*n+.062,.812,0x958e81,W,1.583)
  g.block('tie',0,n-.164,e-.648,w-.153,.453,.426,0xdac4ab,B,dx)
  for(let j=0;j<bays;j++){
    const x=(j+.5-bays/2)*dx,door=j===Math.floor(bays/2),sill=door?.417:1.228
    g.block('door',x,n-.106,sill,dx-.252,.175,e-sill-.658,0xbe8d73,B,1.062)
    g.block('lattice',x,n-.207,1.68,dx-.487,.054,e-2.508,0xba9d85,B,.768)
    for(const k of [-1,0,1])g.block('plain',x+k*dx*.434,n-.266,sill,
      .092,.095,e-sill-.642,red,B)
    if(door)steps(g,x,-d/2+.109,Math.min(2.948,dx-.191),.417,2)
    else g.block('plain',x,n-.123,1.214,dx-.179,.407,.105,stone,B)
  }
  pitchRoof(g,w,d,e,h,goldTile)
}

function sideWall(shop,x,n,u,v){
  const g=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x)),w=Math.hypot(u-x,v-n)+.053
  g.block('base',0,0,.077,w,.894,.832,brick,W,1.706)
  g.block('plaster',0,0,.909,w,.815,2.691,0xeeb5a4,W)
  pitchRoof(g,w,1.067,3.622,4.128)
}

function southDoor(g){
  g.block('slab',0,0,.109,4.227,2.258,.136,stone,P,1.134)
  for(const k of signs){
    g.block('base',k*1.625,0,.238,.931,1.854,1.14,0x87847e,W)
    g.block('plaster',k*1.625,0,1.378,.798,1.721,2.582,0xebaea1,W)
    for(let j=0;j<2;j++){
      const x=k*(.302+j*.598)
      g.block('plain',x,.276,.245,.589,.156,3.235,red,B)
      g.block('door',x,.184,.444,.493,.062,2.911,0xa2715a,B)
    }
    g.block('plain',k*1.129,.166,.247,.24,.396,3.428,0x732c24,B)
    g.drum('column',k*1.416,-1.011,2.643,.154,.148,1.329,0xefae8b,B,10)
    g.drum('plain',k*1.416,-1.011,2.411,.045,.178,.232,0xc19656,B,10)
  }
  g.block('plain',0,0,3.48,3.072,1.104,.432,0x69271e,B)
  g.block('base',0,0,3.912,4.207,1.976,.373,brick,W,2.31)
  pitchRoof(g,4.622,2.338,4.304,5.192)
}

function cabinet(g){
  const {block,drum}=g,e=6.719,w=16.391,d=14.867,dx=4.981,n=-5.277
  block('base',0,0,.109,16.001,13.672,.737,stone,B,1.893)
  block('slab',0,0,.846,16.141,13.783,.176,pale,B,1.261)
  block('plaster',0,.483,1.022,w-.473,11.476,e-1.153,0xeab2a1,W)
  block('plain',0,0,e-.311,w-.293,d-.399,.165,dark,B)
  block('tie',0,-6.192,e-.931,w-.516,.461,.573,0xe5ccad,B,dx)
  block('plain',0,-6.202,e-.358,w-.327,.625,.183,0x4d2720,B)
  for(let j=0;j<4;j++){
    const x=dx*(j-1.5)
    drum('base',x,-6.272,1.022,.331,.273,.217,pale,B,12)
    drum('column',x,-6.272,1.239,.239,.219,e-2.083,0xe09378,B,12)
    if(j===3)continue
    const m=x+dx/2
    block('plain',m,n,1.022,dx-.134,.206,4.771,0x53271f,B)
    for(let k=0;k<6;k++){
      const u=m+(k-2.5)*.742
      block('door',u,n-.136,1.038,.693,.077,1.381,0xce8c73,B)
      block('lattice',u,n-.146,2.422,.674,.076,2.612,0xc3907c,B)
      block('lattice',u,n-.151,5.108,.688,.081,.545,0xc98e70,B)
      block('plain',u+.358,n-.218,1.022,.079,.095,4.711,red,B)
    }
    for(const z of [1.167,2.391,5.063,5.688])block('plain',m,n-.227,z,4.581,.113,.08,red,B)
  }
  gable(g,w,d,e,11.731)
  steps(g,0,-6.886,4.232,1.022,5,.381)
}

function courtyard(shop,add){
  const {block}=shop
  add(40478527,-.005,cabinet)
  // Front wings (#832/835) have yellow-tiled north-south ridges. The
  // abutting short eaves and the long north range are grey in both surveys.
  add(40478525,-turn-.013,g=>office(g,11.453,12.613,9.416,3,true),166.76,36.815)
  add(40478526,turn-.005,g=>office(g,18.177,12.762,9.739,3,true))
  add(40478528,-.005,g=>office(g,16.207,7.517,6.159,4,false))
  add(40478530,-.005,g=>office(g,16.001,7.533,6.233,4,false))
  add(40478529,-.015,g=>office(g,35.253,7.476,6.721,9,false))
  add(40478523,-.013,g=>office(g,18.024,14.434,10.675,3,true))
  block('court',149.344,41.427,.117,47.938,50.063,0,0xbdb4a5,G,.719)
  block('path',149.711,30.916,.133,4.197,18.92,0,0xdcd2be,P,1.128)
  // The white spot at #830 changes with the parked vehicles. Preserve
  // the opening in front of the stair. No roof on the old small polygon.
  for(const [x,n,w,d] of [[128.77,25.269,6.124,7.257],[143.71,34.22,2.814,3.31],
    [156.338,38.723,1.801,2.098],[117.98,44.176,10.441,37.681]]){
    block('base',x,n,.112,w,d,.137,stone,G,1.578)
    block('grass',x,n,.249,w-.38,d-.38,0,0xfffaef,'green')
  }
  for(const p of [[125.39,10.87,125.06,30.732],[125.06,30.732,125.097,49.104],
    [125.149,57.022,126.52,61.06],[126.52,61.06,128.82,63.73],
    [128.82,63.73,131.53,65.37],[131.53,65.37,136.1,66.76],
    [125.291,21.781,147.56,21.5],[151.68,21.45,154.76,21.409],
    [171.484,66.241,270.297,65.792]])sideWall(shop,...p)
  southDoor(frame(shop,149.627,21.47,-.013))
  // The inner screen seen in 8036.jpg is separated from the outer
  // entrance by a small forecourt. Two low returns meet the ear rooms.
  for(const k of signs){
    const x=149.633+k*8.237
    for(const [u,n,w,d] of [[149.633+5.167*k,31.404,6.107,.487],
      [x,33.131,.486,3.86],[x,40.377,.486,4.021]]){
      const f=frame(shop,u,n,w>d?0:turn)
      const span=Math.max(w,d)
      f.block('base',0,0,.116,span,.591,.619,brick,W,1.328)
      f.block('plain',0,0,.735,span,.497,1.903,0xd1c9b8,W)
      pitchRoof(f,span,.951,2.643,3.122)
    }
  }
  southDoor(frame(shop,149.633,31.404,-.012))
}

function archives(shop,add){
  add(40478520,-.005,g=>store(g,49.723,14.827,14,11,[2,8]))
  add(40478521,-.005,g=>store(g,48.623,14.817,16,11,[2,8]))
  add(40478524,Math.PI-.013,g=>store(g,47.129,14.654,15,11,[2,8]))
  add(40478519,Math.PI+.003,g=>store(g,27.712,13.916,15.711,7,[1,5]))
  add(40478517,Math.PI+.001,g=>store(g,46.632,14.133,15,10,[1,4,8],true))
  add(40478518,-turn,g=>store(g,24.547,14.922,15,5,[1,3],true))
  // #429: green-grey strip in the south forecourt without a clearly
  // separated ridge. Keep the exterior steps of 40478521 accessible.
  add(40478522,-.005,g=>{
    g.block('slab',0,0,.117,28.307,7.461,.105,0xaaa297,G,1.168)
    g.block('court',0,0,.222,27.997,7.224,0,0x9d9b81,G,1.289)
  })
  shop.block('court',221.375,36.814,.113,96.426,45.907,0,0xb2a99b,G,.858)
  shop.block('path',230.439,28.154,.127,5.124,26.206,0,0xd8cdbd,P,1.072)
  shop.block('path',199.163,35.791,.131,51.485,3.821,0,0xd2cabe,P,1.098)
}

function eastYard(shop,add){
  const {block}=shop
  // The covered edge at #434 is open to the south. Light colour and
  // parking rows are visible in both seasons, posts and pitch inferred.
  const g=frame(shop,308.951,78.231,-.031)
  for(const k of signs){
    const a=k*3.108
    g.quad('plain',[[-14.778,a,3.333],[14.778,a,3.333],
      [14.778,0,3.705],[-14.778,0,3.705]],0xa6a7a6,R)
    g.block('plain',0,a,3.172,29.562,.134,.181,0x747776,R)
    for(let i=-3;i<=3;i++){
      const x=i*4.827
      g.block('plain',x,k*2.418,.109,.114,.154,3.14,0x555a5b,B)
      g.band('plain',[x,a,3.187],[x,0,3.566],.132,0x565f61,R)
    }
  }
  // North gate rooms. Only the west end is visible in the summer image.
  add(40585917,.014,g=>office(g,26.537,7.981,5.464,6,false))
  block('court',327.206,58.847,.106,59.415,49.732,0,0xc1baaf,G,1.164)
  block('court',340.439,89.54,.109,26.587,12.061,0,0xc4bcac,G,1.305)
  for(let j=0;j<12;j++)for(const n of [43.463,54.631,65.302,76.578]){
    block('plain',298.546+2.403*j,n,.122,.069,4.713,.01,0xe3ddce,P)
  }
  for(const [x,n,w,d] of [[283.57,31.353,7.074,9.72],[314.478,35.083,13.016,3.214],
    [303.045,35.741,6.256,4.854],[299.982,57.292,3.139,3.211]]){
    block('grass',x,n,.141,w,d,0,0xfff6ec,'green')
  }
  // Bridge and approach 649454405 / 944276187 over the small S-bend
  // of 685378549. The existing stone banks are 0.47 m high.
  const bridge=frame(shop,291.512,52.924,-.299)
  bridge.block('base',0,0,.457,2.596,3.243,.243,pale,'bridge',1.265)
  for(const k of signs){
    bridge.quad('path',[[-1.294,k*1.621,.7],[1.294,k*1.621,.7],
      [1.294,k*3.179,.146],[-1.294,k*3.179,.146]],pale,'bridge',2.118,1.263)
    bridge.block('plain',k*1.221,0,.7,.153,3.243,.257,stone,'bridge')
  }
  for(const [x,n,u,v] of [[292.44,55.839,295.122,68.147],[295.122,68.147,326.41,67.08],
    [326.41,67.08,326.918,101.467],[326.918,101.467,359.53,101.71]]){
    const f=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
    f.block('path',0,0,.143,Math.hypot(u-x,v-n),2.132,0,0xe5ddcb,P,1.129)
  }
}

export const neigeTrees=[
  [117.89,26.44,11.471,4.342],[116.71,35.14,12.6,4.789],
  [118.46,44.168,11.637,4.39],[118.17,53.944,13.167,4.872],
  [118.82,63.812,9.392,3.426],[128.64,25.717,10.759,4.211],
  [137.68,24.242,9.268,3.811],[143.718,34.206,7.062,2.422],
  [156.347,38.723,7.047,2.476],[174.926,37.585,9.22,3.269],
  [182.992,37.416,10.71,3.629],[191.341,37.237,10.221,3.579],
  [200.031,37.241,10.236,3.513],[208.047,37.098,10.611,3.613],
  [216.318,37.053,9.521,3.461],[275.681,47.329,12.654,4.702],
  [281.145,31.578,10.887,4.124],[285.391,21.006,10.029,3.401],
  [290.798,64.344,10.87,4.21],[287.702,71.692,12.19,4.805],
  [291.55,79.16,11.33,4.15],[300.017,57.288,8.42,3.373],
  [302.449,35.731,10.634,3.965],[311.226,35.173,9.868,3.383],
  [318.186,35.07,9.993,3.678],[343.145,34.755,10.136,3.889],
  [343.318,100.214,13.271,5.111],[351.537,99.725,12.848,4.987],
  [352.118,83.94,11.839,4.22],[352.333,75.201,11.655,4.78],
  [352.521,66.834,13.022,4.73],[352.873,57.1,12.943,4.97]
]

export function buildNeige(shop,ways){
  const ids=[]
  function add(id,angle,draw,x,n){
    const q=ways.get(id)
    if(!q)return
    draw(frame(shop,x??q.x,n??q.n,angle))
    ids.push(id)
  }
  courtyard(shop,add)
  archives(shop,add)
  eastYard(shop,add)
  return ids
}
