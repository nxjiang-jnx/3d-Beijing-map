import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {signs} from './palaceSurface.js'

// 福佑寺后院. © OpenStreetMap contributors, ODbL.
// https://www.openstreetmap.org/relation/7035136 (gardens7/-1_-1/825)
// https://www.openstreetmap.org/way/650010549 and /way/650010547 (826, 891)
// https://www.openstreetmap.org/way/1021068652 (enclosing wall)
// The outer ring is way 478553701. Retain BOTH holes 478553699/700.
// June and December 2025 Beijing-3 tile 1_-1_-1 shows two transverse gold
// roofs, two pairs of shorter wings and a grey return around the north yard.
// Use the mapped ground alignment, checking individual spans and roof breaks
// in the two images. The 15.7 m raster sample cannot resolve the sections.
// No historical identification of the halls. Gable types, heights, timber
// bays, colour, joinery, steps and enclosed elevations are inferred.
const B='building',W='wall',R='roof',P='road',pi=Math.PI
const red=0x8e2a1f,wood=0x6e2e21,green=0x31564a,stone=0xcec8bb

function support({drum,block},x,n,floor,beam,large){
  const r=large?.19:.135
  drum('base',x,n,floor,1.57*r,1.44*r,.156,stone,B,9)
  drum('plain',x,n,floor+.156,1.44*r,1.13*r,.076,0xa39f95,B,9)
  drum('column',x,n,floor+.232,r,.919*r,beam-floor-.232,0xe39d8d,B,10)
  drum('cuff',x,n,beam-.227,.976*r,r,.243,0xe0d4a1,B,9)
  if(!large)return
  for(const [z,w,d,h,tint] of [[.036,.81,.73,.16,green],[.196,.297,1.02,.152,0x914734],
    [.348,1.14,.75,.18,0x29544b],[.528,.659,1.43,.21,0x525c42]])
    block('plain',x,n,beam+z,w,d,h,tint,B)
}

function opening({block,band},x,n,w,floor,top,door){
  const bottom=floor+(door?.043:.817),glass=bottom+(door?.82:.113),bar=top-.584
  const panel=(mat,a,b,z,h,tint,off)=>band(mat,[a,n-off,z],[b,n-off,z],h-z,tint,B)
  panel('plain',x-w/2,x+w/2,bottom,top,wood,.019)
  if(!door)block('base',x,n-.089,floor,w+.081,.201,bottom-floor,stone,W,1.55)
  for(let i=-2;i<2;i++){
    const l=x+i*w/4,r=l+w/4
    if(door)panel('door',l+.046,r-.046,bottom+.074,glass-.056,0xe5b195,.034)
    panel('lattice',l+.065,r-.065,glass,bar-.028,0xecd0b0,.055)
    panel('lattice',l+.059,r-.059,bar+.074,top-.079,0xe4c699,.058)
    panel('plain',l-.037,l+.037,bottom,top,red,.081)
    if(door&&(i===-1||i===0)){
      const u=x+(i===0?.126:-.126)
      panel('bronze',u-.046,u+.046,glass+.091,glass+.236,0xb6894b,.099)
    }
  }
  for(const z of [bottom-.065,glass-.061,bar-.024])
    block('plain',x,n-.07,z,w+.107,.135,.074,red,B)
}

function facade(g,w,d,floor,e,bays,large=false){
  const {block}=g
  const y=d/2-(large?1.31:.79),front=-y+(large?1.13:.464)
  const span=w-(large?3.38:.993),pitch=span/bays
  const beam=e-(large?1.472:.864)
  block('base',0,0,.041,w-.518,d-.537,floor-.184,0xb3afa5,B,1.89)
  block('slab',0,0,floor-.143,w-.357,d-.389,.143,stone,B,1.354)
  block('plaster',0,(front+y)/2,floor,span+.327,y-front,e-floor-.183,0xe1a997,W)
  block('base',0,(front+y)/2,floor,span+.382,y-front+.073,.467,stone,W,1.54)
  block('plain',0,0,e-.295,w-.537,d-.756,.14,wood,B)
  for(const k of signs){
    const n=k*y
    for(let i=0;i<=bays;i++){
      const x=pitch*(i-bays/2)
      if(k<0||large)support(g,x,n,floor,beam,large)
      if(k===1||i===bays)continue
      opening(g,x+pitch/2,front,pitch-.276,floor,beam,i===Math.floor(bays/2))
    }
    block('tie',0,n,beam,span+.447,.383,large?.56:.42,0xd9d2b0,B,pitch)
    if(large){
      block('dougong',0,n+k*.137,e-.914,span+.648,.549,.529,0xdac594,B,pitch/2)
      block('plain',0,n+k*.313,e-.385,span+.716,.761,.121,green,B)
    }
    block('plain',0,n,e-.283,span+.888,.917,.185,wood,B)
  }
  if(large)opening(frame(g,0,0,pi),0,-y-.04,pitch-.31,floor,beam,true)
}

function steps({block,quad},n,width,floor,count){
  const t=.34,run=count*t
  for(let i=0;i<count;i++){
    const z=floor-(floor-.108)*i/count
    block('base',0,n-(i+.5)*t,.064,width,t,z-.064,stone,B,1.41)
    block('plain',0,n-(i+1)*t,z-.044,width+.04,.062,.044,0xe3dac9,B)
  }
  for(const k of signs){
    const a=k*width/2,b=a+k*.201
    const edge=(x,j)=>[x,n-run*j,floor+.094-(floor-.108)*j]
    quad('slab',[edge(a,0),edge(b,0),edge(b,1),edge(a,1)],0xe5dece,B,1,run)
    quad('base',[[b,n,.053],[b,n-run,.053],edge(b,1),edge(b,0)],stone,B,1.47)
  }
}

function hall(g,w,d,e,rise,floor,terrace){
  facade(g,w,d,floor,e,5,true)
  const start=-d/2+.206,width=w*.694
  g.block('base',0,start-terrace/2,.045,width,terrace,floor-.203,0xb0afa4,B,1.81)
  g.block('slab',0,start-terrace/2,floor-.158,width+.097,terrace+.046,.158,stone,B,1.38)
  steps(g,start-terrace,terrace>2?5.84:4.45,floor,Math.round(floor/.166))
  steps(frame(g,0,0,pi),start,3.73,floor,Math.round(floor/.166))
  palaceRoof(g,0,0,w,d,e,rise,w-d*.428,0,0,false,true)
}

function sideRoom(g,w,d,e,rise){
  const {block,grid,band,quad}=g
  facade(g,w,d,.435,e,3)
  steps(g,-d/2+.197,2.156,.435,2)
  const a=w/2,b=d/2,tiles=Math.round(w/.311)
  for(const k of signs){
    block('plaster',k*(a-.146),0,.435,.27,d-1.04,e-.551,0xd89b8c,W)
    const at=(x,t,z=0)=>[x,k*b*(1-t),e+rise*t*(.61+.39*t)+z]
    const rows=[]
    for(let j=0;j<=6;j++){
      const t=j/6
      rows.push(signs.map(s=>[at(k*a*s,t),s*k*tiles/16,t*b/1.81]))
      if(!j)continue
      for(const side of signs){
        const x=side*a,l=(j-1)/6,foot=u=>[x,k*b*(1-u),e-.186]
        quad('base',[foot(l),foot(t),at(x,t),at(x,l)],0xa69b88,W)
        band('plain',at(x,l,-.069),at(x,t,-.069),.178,0xb07a39,R)
        quad('plain',[at(x,l,.109),at(x,t,.109),at(x-side*.184,t,.109),
          at(x-side*.184,l,.109)],0xe7ab4f,R)
      }
    }
    grid('glaze',rows,0xfae4c2,R)
    band('rafterEnd',at(-a,0,-.198),at(a,0,-.198),.203,0xe3bc93,R,tiles)
    quad('rafter',[at(-a,0,-.198),at(a,0,-.198),at(a,.334,-.198-.275*rise),
      at(-a,.334,-.198-.275*rise)],0xb99269,R,tiles)
    for(let i=0;i<tiles;i++){
      const x=w*((i+.5)/tiles-.5)
      band('endTile',at(x-.093,0,-.132),at(x+.093,0,-.132),.189,0xffdfa2,R)
    }
  }
  block('ridge',0,0,e+rise-.058,w+.089,.336,.279,0xecc887,R,2.97)
}

// Lower rooms frame the second hole in 7035136. The cross range is
// interrupted by a short, deeper middle section visible on both dates.
function greyRoom({block,band,face,grid},w,d,bays,e,rise){
  const a=w/2,b=d/2,y=b-.474,pitch=(w-.48)/bays
  block('base',0,0,.047,w-.16,d-.638,.321,stone,B,1.73)
  block('base',0,0,.368,w-.263,2*y,e-.489,0xa5a199,W,2.11)
  block('plain',0,-y-.064,e-.593,w-.276,.213,.346,wood,B)
  for(let j=0;j<bays;j++){
    const door=j===Math.floor(bays/2),x=pitch*(j+.5-bays/2),l=pitch*.383
    const z=door?.382:.96
    band('door',[x-l,-y-.035,z],[x+l,-y-.035,z],e-.613-z,0xb78d7e,B,2)
    band('lattice',[x-l+.075,-y-.052,1.182],[x+l-.075,-y-.052,1.182],
      e-1.875,0xbcb3a7,B,3)
    block('plain',x,-y-.07,z,l*2+.083,.151,.084,wood,B)
    if(door)block('base',x,-b-.13,.056,Math.min(w-.21,1.92),.549,.168,stone,B)
  }
  const tiles=2*Math.round(w/.336)
  for(const k of signs){
    const rows=[]
    for(let j=0;j<=4;j++){
      const t=j/4
      rows.push(Array.from({length:tiles+1},(_,i)=>[
        [w*k*(i/tiles-.5),k*b*(1-t),e+rise*t*(.747+.253*t)+(i%2)*.039],i/16,t]))
    }
    grid('plain',rows,0x61635e,R)
    band('plain',[-a,k*b,e-.173],[a,k*b,e-.173],.212,0x514e49,R)
    face('base',[[k*a,-b,e-.178],[k*a,b,e-.178],[k*a,0,e+rise]],0x928d85,W)
    for(const s of signs)band('plain',[k*a,b*s,e-.18],[k*a,0,e+rise-.2],.247,0x64655f,R)
  }
  block('plain',0,0,e+rise-.05,w+.05,.282,.193,0x797973,R)
}

function fence(shop,[x,n],[a,b]){
  const w=Math.hypot(a-x,b-n),angle=Math.atan2(b-n,a-x)
  const {block}=frame(shop,(x+a)/2,(n+b)/2,angle)
  block('base',0,0,.021,w,.62,.629,0x858381,W,2.01)
  block('plaster',0,0,.65,w,.53,2.56,0xedb5a7,W)
  block('plain',0,0,3.21,w,.88,.19,green,R)
  block('plain',0,0,3.4,w,.44,.17,0x314439,R)
}

// Crown locations follow the two courtyards. Trunk positions and sizes
// are estimates. Keep the axial flights and both eave lines clear.
export const fuyouRearTrees=[
  [-472.36,714.71,7.82,3.49],[-462.09,714.28,7.27,3.38],
  [-480.65,728.1,8.12,3.26],[-473.79,727.13,8.18,3.17],
  [-460.18,726.93,8.35,3.37],[-452.8,727.02,7.82,3.03],
  [-481.57,739.92,9.11,2.63],[-452,740.89,8.14,2.57],
  [-472.98,754.92,7.18,2.67],[-459.87,754.43,6.99,2.54],
  [-473.41,778.76,8.31,3.61],[-466.87,779.25,9.56,3.66],
  [-459.31,778.54,7.67,3.58]
]

export function buildFuyouRear(shop){
  const {block,horizontal}=shop
  const fenceLine=[[-485.4,710.8],[-484.9,748.47],[-484.23,759.66],
    [-482.72,791.36],[-447.54,791.08],[-449.24,763.36],[-449.42,748.52],
    [-449.1,723.48],[-449.4,712.02],[-449.63,710.9]]
  for(let i=1;i<fenceLine.length;i++)fence(shop,fenceLine[i-1],fenceLine[i])
  horizontal('court',fenceLine,.079,0xc4bcaa,'ground',.574,.479)
  for(const [x,n,w,d] of [[-466.84,721.5,3.36,21.68],[-466.47,754.07,2.88,11.96],
    [-466.42,778.85,2.16,14.61]]){
    block('path',x,n,.104,w,d,0,0xded6c6,P,1.216)
  }
  for(const [x,n,w] of [[-466.87,718.08,23.28],[-466.56,753.96,21.73],
    [-466.12,778.35,25.21]])block('path',x,n,.118,w,2.34,0,stone,P,1.34)

  // The principal north-south axis shifts slightly east at the second hall.
  hall(frame(shop,-466.81,740.12,-.024),22.94,15.96,7.013,4.016,1.065,2.43)
  hall(frame(shop,-466.36,765.52,-.022),20.14,12.061,6.216,3.371,.83,1.45)
  for(const [x,n,a,w,d,e,rise] of [
    [-480.746,718.232,1.545,11.32,8.04,4.311,1.89],
    [-453.197,717.84,-1.596,11.24,7.26,4.23,1.78],
    [-480.49,754.071,1.521,10.704,7.231,4.137,1.737],
    [-453.12,753.822,-1.577,10.401,6.956,4.144,1.72]
  ])sideRoom(frame(shop,x,n,a),w,d,e,rise)

  greyRoom(frame(shop,-480.977,777.091,1.525),27.362,3.857,9,3.282,.917)
  greyRoom(frame(shop,-451.095,776.889,-1.632),27.029,4.537,9,3.31,1.098)
  // The southern stubs step inward at the rear hall's two gables.
  greyRoom(frame(shop,-477.992,766.72,pi-.019),2.273,5.805,1,2.965,.697)
  greyRoom(frame(shop,-455.138,766.39,pi-.019),1.802,5.744,1,2.937,.711)
  greyRoom(frame(shop,-475.266,788.423,-.018),6.034,5.073,2,3.219,1.128)
  greyRoom(frame(shop,-466.727,787.455,-.018),10.913,6.752,3,3.423,1.357)
  greyRoom(frame(shop,-457.118,788.168,-.018),8.013,5.012,2,3.206,1.112)
}
