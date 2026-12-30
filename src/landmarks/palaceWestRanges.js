import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

// 永康右门外西群房. © OpenStreetMap contributors, ways 40543886–93.
// https://zh.wikipedia.org/wiki/慈宁宫花园 (west rows and connecting rooms)
// https://www.dpm.org.cn/explore/building/236536.html (adjacent garden)
// The two signed ridge offsets use cross sections from both 2025 surveys
// in checks/roof-fit-gardens7/0_-1_-1.json. Centred elsewhere. Wall heights,
// openings and the spacing of roof battens are estimates.
const B='building',R='roof',brick=0xbb887c,wood=0x752d22

function range(g,w,d,bays,doors,ridge=0,link=false){
  const {block,quad,band,face}=g
  const e=link?3.05:4.12,rise=d*(link?.177:.218),peak=e+rise
  const depth=d/2-.73,W=w-.28
  block('base',0,0,.09,w,d-.83,.32,0xb8b3a8,B,1.87)
  block('plaster',0,0,.41,W,2*depth,e-.44,brick,'wall')
  block('base',0,0,.41,W+.055,depth*2+.072,.45,0x999289,B,2.3)
  const pitch=(W-.34)/bays
  for(let i=0;i<bays;i++){
    const x=pitch*(i+.5-bays/2),isDoor=doors.includes(i),bottom=isDoor?.42:1.19
    const span=pitch*(isDoor?.74:.8),h=e-.79-bottom
    if(isDoor)block('base',x,-depth-.75,.088,span+.38,.78,.168,0xd8d0bd,B,1.53)
    const leaves=isDoor?2:4
    for(let j=0;j<leaves;j++){
      const left=x+span*(j/leaves-.5),right=left+span/leaves
      const y=bottom+(isDoor?.66:0)
      band('door',[left,-depth-.061,bottom],[right,-depth-.061,bottom],h,0xcea89b,B)
      band('lattice',[left+.052,-depth-.082,y],[right-.052,-depth-.082,y],h-y+bottom-.08,0xe4d5c7,B)
      block('plain',left,-depth-.096,bottom,.073,.094,h,wood,B)
    }
    block('plain',x,-depth-.13,bottom,span+.11,.16,.11,wood,B)
    block('column',x-pitch/2,-depth-.11,.41,.22,.28,e-.74,0xc98b7b,B)
  }
  block('column',pitch*bays/2,-depth-.11,.41,.22,.28,e-.74,0xc98b7b,B)
  for(const k of signs){
    block('tie',0,k*(depth+.098),e-.76,W,.27,.55,0xcdb799,B,pitch)
    block('plain',0,k*(depth+.15),e-.25,W,.75,.26,wood,B)
    const edge=k*(w/2-.112)
    face('plaster',[[edge,-depth,e-.1],[edge,depth,e-.1],[edge,ridge,peak]],brick,'wall')
    for(const s of signs){
      const pt=(q,z)=>[edge+q,s*d/2,z]
      quad('plain',[pt(-.1,e-.04),pt(.1,e-.04),[edge+.1,ridge,peak+.1],[edge-.1,ridge,peak+.1]],0xdb9a38,R)
    }
    const p=(u,t,off=0)=>[u*w/2,k*d/2*(1-t)+ridge*t,e+rise*t*(.67+.33*t)+off]
    for(let j=0;j<5;j++){
      const t=j/5,T=(j+1)/5
      quad('glaze',[p(-1,t),p(1,t),p(1,T),p(-1,T)],0xf0dfbb,R,w/2.7,.475,0,.475*j)
      for(const side of signs)quad('plain',[p(side,t),p(side,T),p(side,T,-.22),p(side,t,-.22)],0x824329,R)
    }
    quad('plain',[p(-1,0),p(1,0),p(1,0,-.2),p(-1,0,-.2)],0x8b3d21,R)
    for(let j=0,N=Math.round(w/.34);j<N;j++){
      const a=2*(j+.19)/N-1,b=2*(j+.81)/N-1
      quad('endTile',[p(a,0,-.163),p(b,0,-.163),p(b,0,.037),p(a,0,.037)],0xffdf9b,R)
    }
  }
  block('ridge',0,ridge,peak-.05,w+.09,.29,.285,0xecc486,R,2.9)
}

export function buildWestRanges(shop,ways){
  const ids=[]
  for(const [id,w,d,turn,bays,doors,offset] of [
    [40543886,17.71,10.03,1.558,5,[2],-.32],
    [40543887,35.89,10.08,1.549,9,[2,6],0],
    [40543889,38.01,9.68,1.544,9,[2,6],-.61],
    [40543888,38.34,8.67,1.552,9,[2,6],0],
    [40543890,38.12,10.21,-1.582,9,[2,6],0],
    [40543891,38.45,10.51,-1.589,9,[2,6],0],
    [40543892,38.77,9.61,-1.58,9,[2,6],0],
  ]){
    const q=ways.get(id)
    if(!q)continue
    range(frame(shop,q.x,q.n,turn),w,d,bays,doors,offset)
    ids.push(id)
  }
  // Two contiguous roof runs leave the inside corner of the south L open.
  if(ways.has(40543893)){
    range(frame(shop,-291.25,389.38,-1.576),17.12,9.81,5,[1])
    range(frame(shop,-274.46,385.27,Math.PI-.004),23.81,9.15,7,[2,5])
    ids.push(40543893)
  }
  for(const [x,n,w,k] of [[-309,417.12,1.87,1],[-309,455.47,2.87,1],[-309,498.5,7.14,1],
    [-291.55,481.43,5.09,-1],[-292,439,2.94,-1],[-292.1,398.45,1.13,-1]])
    range(frame(shop,x,n,k*Math.PI/2-.016),w,6.18,w>4?2:1,[],0,true)
  shop.block('path',-300.58,459.9,.127,3.56,124.4,0,0xd5c9b9,'road',1.02)
  return ids
}
