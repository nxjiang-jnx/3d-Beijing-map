import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {tiledRange,serviceRoom} from './westMoatSouth.js'
import {pitchRoof} from './palaceChaofang.js'

// 东筒子河北段、北池子大街、骑河楼街口. © OpenStreetMap contributors,
// ODbL. Ground outlines in gardens7/0_-1, bank 4845030, streets 25081384
// and 42673591. The east bank has an uninterrupted coping at x=449.4.
// Beijing-3 June and December 2025, 1_0_-1. The street imagery confirms
// tree spacing, grey brick, recessed doors and tiled wall caps only.
// https://baike.baidu.com/tashuo/browse/content?id=287cbd9a5e6f7daeaaf470c3
// https://www.sohu.com/a/277348996_184435
// https://you.ctrip.com/travels/beijing1/4009929.html
// The 17.5 to 21.6 m height samples overlap canopy, long shadows and
// several separate low ridges. Storey heights, doors, windows, roof
// colours and covered areas along the street are estimates.
const N=Math.PI,E=N/2,B='building',W='wall',R='roof',G='ground'

const ranges=[
  // East and south legs of #892 (369969388). The north leg of its west
  // side is a different property, #893. Stop the short tail at the water.
  [369969388,475.266,429.817,47.384,14.603,-E-.006,6.051,2.656,13,[1,5,8,11]],
  [369969388,460.162,413.869,14.253,14.667,N-.007,6.018,2.612,3,[1]],
  [369969388,452.684,401.825,8.346,5.611,E-.006,3.327,1.264,2,[1]],
  [419838228,455.313,431.496,16.489,8.474,E-.011,3.789,1.773,5,[1,3]],
  // U-shaped roof at #888, shallow opening at its south edge.
  [419838314,455.106,448.697,13.543,6.013,E-.045,3.351,1.286,4,[2]],
  [419838296,458.097,469.421,14.873,3.327,.013,3.386,.872,4,[1]],
  [419838296,452.621,462.729,9.117,3.781,E+.009,3.271,.893,3,[1]],
  [419838296,463.417,462.834,8.966,3.902,-E+.011,3.291,.868,3,[1]],
  [419838185,474.482,482.266,12.595,5.287,E-.048,3.394,1.161,3,[1]],
  [891,483.026,467.067,15.429,7.101,N-.041,3.418,1.474,4,[1,3]],
  [419838291,453.883,496.491,13.967,7.212,E-.047,3.518,1.363,4,[2]],
  [419838302,483.833,491.846,14.027,8.534,-E-.055,3.506,1.492,4,[1,3]],
  [419838144,466.072,499.889,9.784,3.612,-.035,3.127,.919,3,[1]],
  // #880 has two north-south gables next to the water, two transverse
  // roofs, and a short return on the street side of the inner court.
  [419838127,453.6,518.207,21.534,6.292,E-.032,3.756,1.334,6,[1,4]],
  [419838127,460.718,518.143,21.366,6.534,-E-.032,3.618,1.431,6,[2,4]],
  [419838127,475.843,507.804,21.475,8.734,N-.031,3.713,1.621,5,[1,3]],
  [419838127,473.227,518.567,16.366,9.229,-.032,3.659,1.736,5,[2]],
  [419838127,484.82,520.615,15.632,4.963,-E-.032,3.362,1.112,4,[1]],
  // #885 and #884 remain distinct. Keep the small square open to sky.
  [419838171,459.324,546.873,17.161,5.667,.005,3.406,1.28,5,[2]],
  [419838171,459.319,535.366,16.997,5.338,N+.005,3.254,1.153,4,[1]],
  [419838171,453.66,541.03,5.717,5.504,E,3.231,1.122,2,[1]],
  [419838171,465.18,541.034,5.682,5.319,-E,3.231,1.11,2,[0]],
  [419838140,478.032,544.683,15.334,4.383,.003,3.246,1.024,4,[1]],
  [419838140,483.327,537.225,9.646,4.797,-E,3.323,1.089,3,[1]],
  [419838179,512.912,528.929,14.126,5.604,E-.014,3.319,1.257,4,[2]],
  [419838196,519.073,560.726,8.847,7.748,-.021,3.491,1.537,3,[1]],
  // #276–286 opposite 骑河楼街, including the narrow gap between the
  // two distinct riverside roofs 419838133/160.
  [419838157,477.116,642.262,22.774,8.917,.002,3.886,1.707,6,[1,4]],
  [653252565,485.453,628.755,10.803,6.04,-E-.012,3.438,1.298,3,[1]],
  [419838256,476.723,616.341,22.786,7.034,N-.006,3.87,1.54,6,[1,4]],
  [419838155,482.302,603.283,12.491,7.257,-E-.041,3.386,1.382,3,[1]],
  [419838133,458.04,628.267,20.298,11.844,E+.013,4.243,2.361,5,[1,3]],
  [419838131,460.015,693.789,20.474,4.987,-.019,3.276,1.081,5,[2]],
  [419838187,461.201,686.049,20.875,4.723,N-.026,3.271,1.057,5,[1,3]],
  [419838214,456.214,673.529,9.907,6.861,-.05,3.394,1.335,3,[1]],
  [419838160,456.336,655.528,22.281,10.237,E-.028,4.192,2.225,6,[1,4]],
  [419838218,478.831,655.027,10.082,7.804,-E-.041,3.327,1.422,3,[1]],
  [419838159,475.814,669.091,21.942,9.577,.013,3.791,1.854,5,[1,3]]
]

const terraces=[
  [460.437,446.536,9.616,3.692,-E-.041,3.117,0xa48170],
  [454.763,484.484,8.991,7.432,-.018,3.119,0xdacfc0],
  [469.172,526.28,8.509,4.924,-.032,3.213,0xb3a597],
  [474.634,537.257,8.385,9.784,-.009,3.211,0xccc6b7]
]

// #883, map rings 419838125 and 419838124. Both dates show a pale
// ochre return roof on the east and a darker narrow range on the west.
// The car court is a hole in the source geometry. Keep the inner eaves
// above its boundary, including the offset of the ridge at each corner.
function ringYard(shop){
  const g=frame(shop,468.468,566.543,-.004)
  const {block}=g
  block('court',0,0,.059,37.042,28.968,0,0xc9bead,G,1.131)
  for(const k of signs)for(let j=0;j<7;j++)
    block('plain',-8.668+2.621*j,-2.309+k*4.554,.079,.059,3.813,.012,0xe3d9c9,'road')
  const levels=[
    [[-18.506,-14.382],[18.494,-14.382],[18.494,14.398],[-18.506,14.398]],
    [[-14.706,-11.693],[13.993,-11.693],[13.993,9.426],[-14.706,9.426]],
    [[-10.896,-8.879],[9.498,-8.879],[9.498,4.45],[-10.896,4.45]]
  ]
  const mix=(p,q,t)=>p.map((x,i)=>x+(q[i]-x)*t)
  const e=4.442,h=6.21,roof=0xc88b7e
  for(let side=0;side<4;side++){
    const k=(side+1)%4
    for(const layer of [0,2]){
      const a=levels[layer],b=levels[1]
      const coord=(u,t,lift=0)=>[...mix(mix(a[side],a[k],u),mix(b[side],b[k],u),t),
        e+(h-e)*t*(.693+.307*t)+lift]
      const span=Math.hypot(a[side][0]-a[k][0],a[side][1]-a[k][1])
      const count=4*Math.round(span/.321),rows=[]
      for(let j=0;j<=6;j++){
        const t=j/6,row=[]
        for(let i=0;i<=count;i++)row.push([coord(i/count,t,[0,.009,.064,.009][i%4]),i/32,t*3.425])
        rows.push(row)
        if(j)g.band('plain',coord(0,t-1/6),coord(0,t),.218,0x975f4a,R)
      }
      g.grid('glaze',rows,side===3?0x8c92b5:roof,R)
      g.band('plain',coord(0,0,-.232),coord(1,0,-.232),.235,0x744b3d,R)
    }
    const ridge=levels[1]
    g.band('plain',[...ridge[side],h-.029],[...ridge[k],h-.029],.211,0x9d5f43,R)
  }
  for(const [x,n,w,d,a,count] of [[-.006,9.421,36.52,9.36,0,8],
    [-.006,-11.656,36.52,4.971,N,8],[-14.696,-2.226,13.867,7.105,E,3],
    [13.971,.027,9.36,8.493,-E,2]]){
    const f=frame(g,x,n,a),v=d/2,dx=(w-.764)/count
    f.block('base',0,0,.072,w,d,.408,0xbcb3a8,B,2.21)
    f.block('base',0,0,.48,w-.103,d-.139,e-.58,0xb5ac9f,W,2.081)
    f.block('plain',0,0,e-.273,w+.371,d+.549,.185,0x773f2b,B)
    for(let j=0;j<count;j++){
      const u=(j+.5-count/2)*dx,door=(count===3?j===1:j===2||j===5),low=door?.481:1.366
      f.block('plain',u,-v-.047,low,dx*.726,.119,3.762-low,0x394648,B)
      for(const s of [-1,0,1])
        f.block('plain',u+s*dx*.366,-v-.135,low,.086,.098,3.777-low,0x6d4433,B)
      f.block('plain',u,-v-.135,3.341,dx*.738,.106,.087,0x77513d,B)
      if(!door)f.block('base',u,-v-.054,1.258,dx*.779,.33,.118,0xc1b5a8,W)
    }
  }
  // The cars in the inner court need the east opening. Keep an upper
  // lintel below the continuous tiled roof and a clear 4.3 m entrance.
  block('base',13.971,-6.801,3.688,8.441,4.438,.543,0xb5ac9f,W,1.642)
  block('plain',13.971,-6.801,4.231,8.826,4.659,.152,0x773f2b,B)
  block('path',16.47,-6.761,.137,14.692,4.318,0,0xc9c0ae,'road',1.15)
}

function southReturn(shop){
  // Both high sides of #892 have room for a transom. Retain the solid
  // end wall and separate the lower doors from the upper lattice.
  for(const [,x,n,w,d,a,, ,bays] of ranges.slice(0,2)){
    const f=frame(shop,x,n,a),wall=d/2-.49,dx=(w-.68)/bays
    f.block('plain',0,-wall-.144,3.164,w-.27,.149,.197,0x644e41,B)
    for(let j=0;j<bays;j++){
      const u=(j+.5-bays/2)*dx
      f.block('base',u,wall+.112,3.466,1.85,.211,1.684,0xc4bdac,B,1.623)
      f.block('plain',u,wall+.231,3.598,1.578,.114,1.416,0x485053,B)
      for(const s of [-1,0,1])f.block('plain',u+s*.776,wall+.31,3.574,.075,.087,1.46,0xcec7b8,B)
    }
  }
}

// Brick walls with a rendered plinth, recessed red-brown doors and lamps
// on the piers. Leave both traffic lanes in the city street layer.
export function streetWall(shop,x,n,length,openings){
  const g=frame(shop,x,n,E-.002)
  function section(start,end){
    const w=end-start
    if(w<.02)return
    const x=(start+end)/2
    g.block('base',x,0,.072,w,.47,.741,0x84827a,W,2.1)
    g.block('base',x,0,.813,w,.407,1.841,0x9c9c92,W,2.634)
    g.block('plain',x,0,2.654,w,.594,.135,0x605e58,W)
    g.block('plain',x,0,2.789,w,.336,.158,0x69645b,R)
    if(w<9)return
    const count=Math.floor(w/5.6)
    for(let j=0;j<count;j++){
      const u=start+(j+.5)*w/count
      g.block('plain',u,-.219,1.896,.722,.044,.494,0x302d2a,B)
      g.block('lattice',u,-.248,1.937,.666,.044,.421,0xb0a59c,B)
      g.block('plain',u,-.288,1.842,.838,.237,.067,0x737165,B)
    }
  }
  let start=-length/2
  for(const u of openings){
    section(start,u-1.827)
    const f=frame(g,u,0,0)
    f.block('path',0,0,.091,3.658,2.438,.152,0xb9b1a5,'road',1.182)
    for(const k of signs){
      f.block('base',k*1.466,0,.201,.736,1.624,2.853,0x97958f,W,1.593)
      f.block('plain',k*.55,.306,.243,1.089,.169,2.549,0x763828,B)
      f.block('bronze',k*.166,.168,1.496,.138,.129,.168,0xc49b66,B)
      f.block('plain',k*1.487,-.846,2.195,.196,.16,.365,0xc7ad81,B)
    }
    f.block('plain',0,0,2.761,2.435,1.414,.321,0x624330,B)
    pitchRoof(f,4.091,2.326,3.102,3.863)
    start=u+1.827
  }
  section(start,length/2)
}

const streetTrees=[
  [492.31,399.31,10.2,4.27],[492.61,407.88,10.37,4.43],
  [493.46,418.03,11.47,4.61],[493.06,430.41,10.88,4.78],
  [493.47,439.78,11.46,4.89],[492.77,448.73,10.67,4.62],
  [492.79,457.34,11.38,4.69],[492.92,468.11,10.46,4.13],
  [492.83,479.83,11.41,4.64],[493.28,491.71,10.68,4.31],
  [492.63,499.92,11.26,4.37],[492.29,511.66,12.08,4.77],
  [492.96,521.77,11.18,4.61],[492.38,531.74,10.97,4.5],
  [493.07,543.66,10.71,4.21],[492.42,552.93,11.55,4.47],
  [493.07,565.11,10.93,4.286],[492.37,576.94,11.24,4.36],
  [491.88,598.83,10.89,4.159],[492.53,610.18,11.52,4.69],
  [492.48,621.21,10.847,4.61],[492.63,633.53,11.62,4.493],
  [492.19,642.57,12.14,4.811],[492.41,655.08,11.7,4.732],
  [492.65,664.41,11.82,4.26],[492.31,673.71,10.63,4.139]
]
export const eastMoatNorthTrees=[
  ...streetTrees,[460.76,399.87,9.78,3.822],[464.02,435.84,7.61,2.472],
  [469.32,460.51,8.843,3.667],[465.03,482.87,9.541,3.492],
  [470.04,493.52,8.63,3.317],[476.71,528.281,7.34,2.183],
  [467.58,602.79,8.736,3.374],[461.59,605.42,9.61,3.632],
  [468.36,653.886,8.247,3.927],[472.05,659.34,7.63,2.54]
]

export function buildEastMoatNorth(shop){
  const {block}=shop
  for(const [x,n,w,d] of [[470.661,489.605,41.674,183.842],[470.229,638.833,40.786,82.768],
    [461.116,688.569,22.18,17.418]])block('court',x,n,.046,w,d,0,0xbeb5a4,G,1.173)
  for(const row of ranges)tiledRange(shop,row)
  for(const row of terraces)serviceRoom(shop,...row)
  southReturn(shop)
  ringYard(shop)
  streetWall(shop,489.467,426.261,55.827,[-15.181,.328,18.824])
  streetWall(shop,489.713,508.989,66.77,[-8.144,16.058])
  streetWall(shop,489.735,553.901,7.269,[])
  streetWall(shop,489.735,571.674,18.574,[6.09])
  streetWall(shop,489.627,636.217,78.527,[-26.732,-8.328,14.331,30.177])
  for(const [x,n] of streetTrees){
    block('base',x,n,.062,1.997,1.997,.114,0xb6ab9b,G,1.457)
    block('plain',x,n,.176,1.717,1.717,.015,0x665640,'green')
  }
  for(const [x,n,w,d] of [[464.027,435.84,5.09,8.463],[465.03,482.87,6.893,8.43],
    [466.278,604.018,14.483,7.874],[468.146,655.493,10.07,12.774]]){
    block('grass',x,n,.096,w,d,0,0xf7f5ed,'green')
  }
  for(const [x,n,w,d] of [[450.291,427.688,.382,40.17],[450.276,475.682,.413,7.464],
    [460.801,455.845,20.913,.313],[474.359,472.841,26.834,.327],
    [471.039,503.106,35.878,.31],[469.536,531.062,38.915,.306],
    [450.433,609.574,.398,22.635],[463.738,680.534,24.738,.33]]){
    block('base',x,n,.058,w,d,1.872,0x949287,W,2.371)
    block('plain',x,n,1.93,w+.183,d+.173,.19,0x716d66,R)
  }
}
