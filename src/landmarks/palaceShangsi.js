import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'
import {courtRoof} from './palacePharmacy.js'
import {tiledRange,serviceRoom} from './westMoatSouth.js'

// East of the Wenyuan library, west of the northern three gateways.
// © OpenStreetMap contributors, ODbL. Map ways and gardens7/0_-1 index
// numbers below. Two Beijing-3 surveys (June and December 2025, 1_0_-1).
// Open court 649255319 and short aisles 653251432–445 provide ground
// control. Roof returns are offset in both images. Keep the western
// compound clear of the pavilion at 40585915 and the library wall.
// https://www.openstreetmap.org/way/40544226
// https://www.openstreetmap.org/way/649255319
// https://www.openstreetmap.org/way/653251437
// https://www.dpm.org.cn/explore/building/236502.html
// Use map labels only. The open area is visible, individual parked cars
// and sports fittings change. Heights, stalls, timber and stone details,
// openings, short canopies and finishes under the trees are estimates.
const B='building',R='roof',W='wall',G='ground',P='road',turn=Math.PI/2
const timber=0x5e392d,red=0x8c392c,stone=0xccc4b6,brick=0x9b948c,grey=0x625f57

// Grey ridge running north–south. The porch is on the side facing the
// open space, with shorter end bays. Recess the high windows on the rear.
function longHall(g){
  const {block,drum,band}=g
  const w=21.83,d=13.017,z=.85,eave=5.762,front=-3.846,post=-5.198
  const xs=[-10.434,-6.617,-2.348,2.348,6.617,10.434]
  block('base',0,0,.048,22.18,13.039,.661,0xb0a99c,B,2.05)
  block('path',0,0,.709,22.332,13.193,.141,stone,B,1.054)
  block('base',0,.79,z,21.344,9.272,4.707,0xa49d94,W,2.082)
  block('base',0,.79,z,21.491,9.401,.694,0x837f79,W,1.89)
  for(const k of signs){
    block('base',k*10.559,-.212,z,.474,11.451,4.747,brick,W,2.36)
    block('plain',k*10.601,-.221,1.506,.455,11.476,.111,0x83827e,W)
    block('plain',k*10.733,0,5.206,.362,12.36,.183,0x6b6862,B)
  }
  block('plain',0,post,4.721,w-.56,.421,.859,timber,B)
  block('tie',0,post-.211,4.92,w-.648,.092,.438,0xb7a593,B,4.15)
  block('plain',0,front-.089,4.728,w-.559,.251,.836,0x5a3423,B)
  block('plain',0,5.461,5.084,w-.395,.22,.532,timber,B)
  for(let i=0;i<xs.length;i++){
    const x=xs[i]
    drum('base',x,post,z,.321,.292,.235,stone,B,12)
    drum('base',x,post,1.085,.274,.196,.105,brick,B,12)
    drum('column',x,post,1.19,.188,.176,3.586,0xaa8975,B,12)
    block('plain',x,post,4.636,.528,.491,.201,timber,B)
    block('plain',x,-4.509,4.935,.294,1.896,.369,timber,B)
    block('base',x,5.486,1.56,.393,.176,3.532,0x939189,W,1.11)
    if(!i)continue
    const a=xs[i-1]+.146,b=x-.146,u=(a+b)/2,width=b-a
    const door=i===3,foot=door?z+.055:1.692,glass=door?2.266:1.938
    band('door',[a,front-.092,foot],[b,front-.092,foot],4.728-foot,0x975e53,B,3)
    for(let j=0;j<4;j++){
      const l=a+j*width/4,r=l+width/4
      band('lattice',[l+.044,front-.136,glass],[r-.044,front-.136,glass],
        4.062-glass,0xd6c8b1,B)
      band('lattice',[l+.04,front-.134,4.165],[r-.04,front-.134,4.165],.427,0xc4ac93,B)
      block('plain',l,front-.151,foot,.088,.113,4.712-foot,red,B)
      if(door)block('plain',(l+r)/2,front-.138,foot+.137,r-l-.224,.068,1.054,0x743428,B)
    }
    block('plain',b,front-.151,foot,.088,.113,4.712-foot,red,B)
    block('plain',u,front-.167,4.059,width,.111,.109,red,B)
    block('plain',u,front-.177,glass-.128,width,.151,.128,red,B)
    if(door){
      for(let j=0;j<4;j++)block('slab',u,-6.763-j*.357,.101,4.419,.363,.749*(1-j/4),stone,B,1.198)
    }else{
      block('base',u,front-.069,z,width,.27,.917,0xb5afa4,W,2.05)
      block('plain',u,front-.101,1.767,width,.327,.093,stone,W)
    }
    band('plain',[a+.323,5.451,3.324],[b-.323,5.451,3.324],1.362,timber,B)
    band('lattice',[a+.391,5.463,3.396],[b-.391,5.463,3.396],1.226,0xc4b19b,B,3)
    block('plain',u,5.468,3.262,width-.483,.207,.083,grey,W)
  }
  courtRoof(g,w,d,eave,3.764,0x60605b,0x4c4d4a,.34)
}

function stele(g){
  const {block,drum,band}=g
  block('base',0,0,.061,7.94,8.019,.551,0xa9a599,B,1.822)
  block('path',0,0,.612,8.163,8.237,.169,0xe2d8c7,B,1.191)
  for(const k of signs){
    for(const s of signs){
      const x=k*3.015,n=s*3.098
      drum('base',x,n,.781,.313,.28,.188,stone,B,12)
      drum('column',x,n,.969,.231,.196,3.521,0xde977b,B,14)
      block('plain',x,n,4.331,.647,.613,.246,red,B)
      block('dougong',x,n,4.575,.76,.736,.467,0xddc79c,B)
    }
    const f=frame(g,0,0,k*turn)
    f.block('tie',0,-3.015,4.181,6.529,.424,.409,0xc9bba5,B,3.17)
    f.block('dougong',0,-3.015,4.59,6.557,.568,.473,0xb9b099,B,.93)
    block('tie',0,k*3.098,4.18,6.396,.385,.409,0xc9bba5,B,3.01)
    block('dougong',0,k*3.098,4.589,6.563,.571,.474,0xc8bba2,B,.937)
    for(let j=0;j<4;j++)
      block('slab',0,k*(4.275+.316*j),.092,2.745,.321,.689*(1-j/4),stone,B,1.33)
  }
  block('plain',0,0,5.063,7.283,7.375,.307,0x6a3824,B)
  g.quad('rafter',[[-3.666,-3.683,5.061],[3.666,-3.683,5.061],
    [3.666,3.683,5.061],[-3.666,3.683,5.061]],0x956e4d,R,21,4)
  palaceRoof(g,0,0,9.05,9.394,5.39,2.775,0,0,1,true)
  // Recessed stone face without an invented inscription.
  block('base',0,0,.781,2.671,1.666,.326,0x9e9a90,B)
  block('panel',0,0,1.107,2.323,1.293,.29,0xb1ae9f,B)
  block('slab',0,0,1.397,1.594,.665,2.124,0xb9b4a5,B,2.64)
  for(const k of signs){
    band('slab',[-.669,k*.337,1.516],[.669,k*.337,1.516],1.912,0x96948b,B)
    for(const s of signs){
      block('slab',s*.689,k*.355,1.482,.071,.061,1.982,0xc6c1b4,B,1.02)
      block('plain',s*.639,k*.349,1.549,.016,.022,1.853,0x898578,B)
    }
    for(const z of [1.482,3.393])block('slab',0,k*.351,z,1.338,.059,.071,0xc4beaf,B,1.03)
  }
  block('slab',0,0,1.363,1.963,.973,.13,0xc2bdae,B,1.6)
  block('slab',0,0,3.455,1.815,.781,.096,0xb9b1a2,B,1.6)
  block('panel',0,0,3.521,1.931,.818,.373,0xc4bfae,B)
  block('base',0,0,3.894,1.828,.776,.141,0xada898,B)
}

// Red keys, green paint and a lighter centre circle in both images. The
// old 649255320 polygon follows the northern paint / tree shadow and is
// not extruded into a second building. Plan dimensions follow 649255319.
function ballCourt(g){
  const {block,quad}=g,line=0xe2dfce,pink=0xb06f60
  block('plain',0,0,.094,17.39,24.857,.067,0x4f7362,G)
  block('plain',0,0,.161,14.112,22.354,.012,0x618878,G)
  const stripe=(x,n,w,d,h=.192)=>block('plain',x,n,h,w,d,0,line,G)
  function circle(n,r,w,from=0,to=2*Math.PI,height=.197,c=line){
    const pt=(i,v)=>[Math.cos(from+(to-from)*i/48)*v,n+Math.sin(from+(to-from)*i/48)*v,height]
    for(let i=0;i<48;i++){
      if(r>w)quad('plain',[pt(i,r-w),pt(i,r),pt(i+1,r),pt(i+1,r-w)],c,G)
      else g.face('plain',[[0,n,height],pt(i,r),pt(i+1,r)],c,G)
    }
  }
  stripe(0,0,14.2,.075)
  circle(0,1.673,2,0,2*Math.PI,.183,pink)
  circle(0,1.694,.072)
  for(const k of signs){
    stripe(0,k*11.17,14.172,.077)
    stripe(k*7.056,0,.081,22.344)
    block('plain',0,k*8.898,.177,4.426,4.503,0,pink,G)
    stripe(0,k*6.627,4.51,.082)
    for(const s of signs)stripe(s*2.213,k*8.895,.079,4.523)
    circle(k*6.63,1.662,.067)
    const a=k===1?Math.PI:0
    circle(k*9.488,6.105,.065,a,a+Math.PI)
    for(const s of signs)stripe(s*6.076,k*10.33,.064,1.694)
    block('plain',0,k*11.86,.162,.628,.72,.24,0x516960,B)
    block('plain',0,k*11.86,.402,.177,.175,2.906,0x416456,B)
    block('plain',0,k*10.924,3.191,.162,1.951,.132,0x416456,B)
    block('plain',0,k*9.963,2.868,1.778,.09,1.035,0xd5d9c7,B)
    block('plain',0,k*9.887,3.062,.63,.081,.427,0x925047,B)
    block('plain',0,k*9.839,3.114,.53,.044,.323,0xd5d9c7,B)
    block('plain',0,k*9.767,3.031,.247,.34,.048,0xad4933,B)
    const ring=(i,v)=>[Math.cos(i*Math.PI/9)*v,k*9.478+Math.sin(i*Math.PI/9)*v,3.05]
    for(let i=0;i<18;i++)quad('plain',[ring(i,.204),ring(i,.24),ring(i+1,.24),
      ring(i+1,.204)],0xbf482f,B)
  }
}

// The return of 642566537 changes width next to the pavilion. Keep the
// two small transverse ridges of 653251438 separate. A narrow roof is
// visible at the south end of 40544227. Its open northern yard contains
// irregular pale objects in both surveys, so do not span it with a roof.
const ranges=[
  [653251438,247.12,294.468,13.889,8.292,Math.PI-.017,3.97,1.819,4,[1,2]],
  [653251438,247.01,284.998,13.828,8.525,-.017,4.021,1.859,4,[1,2]],
  [40544227,233.03,281.392,11.819,5.322,-.018,3.259,1.013,3,[1]],
  [40544228,241.05,274.94,28.525,7.078,-.024,3.813,1.477,8,[1,4,6]],
  [40544229,246.39,265.735,16.855,5.626,-.017,3.349,1.264,5,[2]],
  [40544230,228.147,257.413,18.11,7.025,turn-.018,3.849,1.601,5,[1,3]],
  [40544231,245.185,248.287,16.023,5.155,Math.PI-.021,3.317,1.105,4,[1,2]],
  [40544232,262.95,250.804,10.816,6.039,Math.PI-.023,3.789,1.41,3,[1]],
  [642566537,221.87,274.309,10.492,5.59,turn-.019,3.623,1.276,3,[1]],
  [642566537,220.41,258.181,21.309,3.586,turn-.025,3.379,.814,6,[1,4]],
  [649255318,210.08,289.631,18.994,7.459,Math.PI-.009,3.644,1.473,5,[1,3]],
  [649255318,209.89,283.694,18.844,4.044,-.008,3.155,.855,5,[2]]
]
export const shangsiTrees=[
  [202.26,334.47,7.44,3.086],[208.96,334.85,7.865,3.698],[214.51,335.18,6.528,3.071],
  [207.89,279.12,7.97,3.04],[213.56,278.803,8.16,3.566],[205.9,268.69,7.285,3.391],
  [203.374,259.724,6.722,3.173],[210.861,249.607,7.932,3.521],
  [238.116,256.872,6.136,3.054],[249.023,257.521,7.527,3.255],
  [261.438,258.179,7.719,3.536],[245.267,336.443,7.785,3.741],[252.28,334.57,7.81,3.829]
]

export function buildShangsi(shop,ways){
  const q=ways.get(40544226)
  if(!q)return []
  const ids=new Set([q.id,649255320])
  longHall(frame(shop,q.x,q.n,-turn-.017))
  const marker=ways.get(40585915)
  if(marker){
    stele(frame(shop,marker.x,marker.n,-.017))
    ids.add(marker.id)
  }
  ballCourt(frame(shop,207.91,306.406,-.011))
  for(const row of ranges){
    if(!ways.has(row[0]))continue
    tiledRange(shop,row)
    ids.add(row[0])
  }
  // Low covered rectangle immediately west of the dogleg, #1037.
  serviceRoom(shop,242.57,308.961,10.993,5.811,-.018,3.079,0x868889)
  shop.block('court',223.086,316.951,.115,6.074,66.553,.018,0xc3b9ae,P,1.163)
  shop.block('path',211.59,262.79,.118,3.56,34.638,.028,stone,P,1.187)
  shop.block('court',232.966,290.783,.112,11.713,12.717,.016,0xada293,G,1.064)
  return ids
}
