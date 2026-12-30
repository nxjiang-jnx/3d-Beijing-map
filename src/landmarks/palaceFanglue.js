import {frame} from './palaceCining.js'
import {roof} from './palaceXianruo.js'
import {signs} from './palaceSurface.js'

// 武英殿北区现状及内金水河西岸院落。方略馆是旧地名，不能据此复原清代建筑。
// https://www.dpm.org.cn/classify_detail/236625.html (2017, 1295 m², 工字型)
// https://www.dpm.org.cn/lemmas/242719.html
// https://www.dpm.org.cn/classify_detail/180962.html (southern neighbour)
// © OpenStreetMap contributors, ODbL. https://www.openstreetmap.org/way/40586556
// https://www.openstreetmap.org/way/40586551 and the adjacent ways below.
// Both BJ-3 2025 dates, tile 1_-1_-1. Register the roof edges locally to
// the rear hall of Wuying and the two long roofs west of the channel.
// The grey pitches, central projection, short link and separate western
// run replace an older set of footprints. Heights, bays, colours, tiles,
// openings, covered edges and paving are estimates. No historical plaque.

const B='building',W='wall',R='roof',G='ground',P='road',pi=Math.PI
const brick=0x959491,cap=0x595956,stone=0xd4cfc3,wood=0x60342a

function opening({block,band},x,n,w,z,h,entry){
  const sill=entry?z+.064:z+.767,bar=h-.47
  const panel=(a,b,y,t,dx,col,mat='plain')=>band(mat,[a,n-dx,y],[b,n-dx,y],t-y,col,B)
  const l=x-w/2,r=x+w/2
  panel(l,r,sill,h,.014,wood)
  if(!entry)block('plain',x,n-.074,sill-.076,w+.13,.227,.103,0x777571,B)
  for(let i=0;i<4;i++){
    const a=l+i*w/4,b=a+w/4
    const door=entry&&(i===1||i===2),low=door?sill+.758:entry?sill+.97:sill+.078
    if(entry)panel(a+.044,b-.044,sill+.072,low-.067,.04,door?0xb78f78:0x613629,door?'door':'plain')
    panel(a+.052,b-.052,low,bar-.037,.042,0x43494a)
    panel(a+.05,b-.05,bar+.064,h-.066,.054,0xd8bc9f,'lattice')
    panel(a-.032,a+.033,sill,h,.096,0x753427)
    for(let j=1;j<4;j++){
      const y=low+(bar-low)*j/4
      panel(a,b,y-.016,y+.016,.072,wood)
    }
    panel((a+b)/2-.018,(a+b)/2+.018,low,bar,.076,wood)
    if(door){
      const u=x+(i===1?-.099:.099)
      panel(u-.019,u+.019,z+.991,z+1.285,.103,0xb1a382)
    }
  }
  block('plain',x,n-.09,bar-.034,w,.107,.093,wood,B)
}

// Gabled ranges. The eave line and the enclosed wall have distinct
// footprints. The middle section of the south range extends forward.
function range(g,w,d,bays,entries,e,rise,main=false){
  const {block,drum,quad}=g
  const z=main?.538:.389,front=d/2-(main?.907:.674)
  const pitch=(w-.787)/bays,beam=e-.793
  block('base',0,0,.082,w-.112,d-.404,z-.207,brick,B,2.68)
  block('slab',0,0,z-.125,w-.076,d-.306,.125,stone,B,1.24)
  block('base',0,0,z,w-.373,front*2,e-z-.151,0xa09e9a,W,2.76)
  block('plain',0,0,e-.329,w-.18,d-.765,.169,wood,B)
  for(const s of signs){
    const x=s*(w/2-.176)
    block('base',x,0,z,.319,2*front+.29,e-z-.176,brick,W,2.13)
    block('plain',x,0,e-.503,.341,2*front+.398,.143,cap,W)
    block('plain',x,0,e-.36,.345,2*front+.504,.159,0x787672,W)
    if(main)for(let j=1;j<=12;j++){
      const p=(v,h)=>[x+s*.161,v,z+j*.237+h]
      quad('plain',[p(-front,0),p(front,0),p(front,.013),p(-front,.013)],0x63625e,W)
    }
  }
  block('plain',0,-front-.087,beam,w-.324,.235,.278,wood,B)
  block('tie',0,-front-.097,beam+.278,w-.344,.296,.296,0xb6b7ac,B,pitch)
  for(let i=0;i<=bays;i++){
    const x=(i-bays/2)*pitch
    if(main){
      drum('base',x,-front-.16,z,.201,.173,.132,stone,B,10)
      drum('column',x,-front-.16,z+.132,.125,.121,beam-z-.132,0xab7669,B,10)
      drum('cuff',x,-front-.16,beam-.144,.125,.125,.189,0xb5a48b,B,10)
    }else block('plain',x,-front-.061,z,.126,.143,beam-z,wood,B)
    if(i===bays)continue
    const u=x+pitch/2,entry=entries.includes(i)
    opening(g,u,-front,pitch*(entry?.878:.743),z,beam,entry)
    if(entry){
      const steps=main?3:2
      for(let j=0;j<steps;j++){
        const n=-d/2+.153-(steps-j-.5)*.341
        block('base',u,n,.085,pitch*.815,.341,.027+(z-.112)*(j+1)/steps,stone,B,1.77)
      }
    }
  }
  roof(g,0,0,w,d,e,rise,'grey')
  block('plain',0,0,e+rise-.052,w+.054,.298,.199,cap,R)
  block('plain',0,0,e+rise+.147,w+.112,.34,.079,0x777874,R)
}

function boundary(shop,x,n,w,angle=0,h=2.77){
  const {block,quad}=frame(shop,x,n,angle)
  block('base',0,0,.079,w,.453,h-.079,0x928c82,W,2.57)
  block('plain',0,0,h,w,.559,.129,cap,W)
  for(const s of signs)quad('plain',[[-w/2,.339*s,h+.12],[w/2,.339*s,h+.12],
    [w/2,0,h+.294],[-w/2,0,h+.294]],0x666765,R)
}

function east(shop){
  // Long ranges ~75 m, offset ~11.7 m on centre. The link visibly
  // crosses the narrow light strip between them on both image dates.
  const g=frame(shop,-218.65,263.66,-.0099)
  const {block}=g
  block('court',0,-4.97,.103,81.95,36.11,0,0xd1c9bd,G,.51)
  range(frame(g,0,5.87,0),75.16,9.73,19,[3,15],4.11,2.12,true)
  for(const s of signs){
    range(frame(g,s*25.46,-5.87,0),24.18,9.86,6,[2],4.07,2.19,true)
  }
  range(frame(g,0,-6.65,0),26.67,11.43,7,[3],4.33,2.51,true)
  // The masonry link terminates at the walls. Its shallow transverse
  // roof sits above both eaves, before the two main ridges.
  block('base',0,0,.086,15.72,3.91,4.219,brick,W,2.13)
  roof(g,0,0,16.41,6.08,4.84,1.51,'grey')
  block('plain',0,0,6.305,16.51,.326,.216,cap,R)
  block('plain',0,0,4.301,15.96,3.94,.314,wood,B)
  for(const s of signs){
    block('path',s*22.94,.024,.119,29.77,1.59,0,0xb9b3a7,P,1.23)
    block('path',s*39.12,-1.54,.12,2.39,25.03,0,stone,P,1.23)
  }
  block('path',0,-14.35,.122,79.42,2.91,0,0xe0dcd0,P,1.23)
  block('path',0,-17.03,.124,3.05,5.19,0,stone,P,1.03)
  // Only a short north-south return survives in the south-east yard.
  range(frame(g,17.48,-15.88,pi/2),7.77,5.88,2,[0],3.06,1.32)
  range(frame(g,-55.09,5.48,0),25.36,9.26,7,[2,5],3.78,2.07)
  block('court',-55.04,1.68,.106,30.84,22.86,0,0xc6bfb3,G,.51)
  block('path',-54.55,-.76,.117,28.59,2.04,0,stone,P,1.11)
  block('path',-45.06,-7.92,.115,2.39,14.73,0,stone,P,1.09)
  boundary(shop,-233.52,276.9,118.59,.016,3.64)
  boundary(shop,-217.05,239.16,73.78,-.0198,3.34)
}

function west(shop,ways){
  const site=frame(shop,-298.73,217.36,-.011)
  const {block}=site
  block('court',0,0,.103,33.12,31.76,0,0xc9c1b7,G,.49)
  for(const [id,turn,bays,entries,h,rise] of [
    [40586551,-.01655,8,[2,5],3.57,1.65],[40586552,pi-.0098,9,[4],3.44,1.44],
    [40586553,pi/2-.014,3,[1],3.24,1.28],[40586554,-pi/2-.014,3,[1],3.26,1.39]
  ]){
    const a=ways.get(id)
    if(!a)continue
    const [p,q,r]=a.p,u=Math.hypot(p[0]-q[0],p[1]-q[1]),v=Math.hypot(r[0]-q[0],r[1]-q[1])
    range(frame(shop,a.x,a.n,turn),Math.max(u,v),Math.min(u,v),bays,entries,h,rise)
  }
  for(const s of signs){
    block('path',0,s*5.63,.118,19.87,1.89,0,stone,P,1.04)
    block('path',s*8.41,0,.121,1.61,10.18,0,stone,P,1.04)
  }
  block('path',0,0,.12,2.16,10.87,0,0xd3cbbd,P,1.08)
  // North of this court the short dark run is much farther west than
  // the 2009 trace. Keep the bright eastern strip by the channel open.
  range(frame(shop,-315.12,244.09,-.0098),22.98,6.25,6,[1,4],3.32,1.47)
  boundary(shop,-313.71,239.33,27.41,-.013)
  boundary(shop,-314.54,231.11,15.83,pi/2-.013)
  block('court',-9.11,19.13,.107,38.54,6.46,0,0xc9c2b6,G,.51)
}

function crossing(shop,way){
  const [a,b]=way.p
  const w=Math.hypot(a[0]-b[0],a[1]-b[1])
  const {block}=frame(shop,way.x,way.n,Math.atan2(b[1]-a[1],b[0]-a[0]))
  block('base',0,0,.08,w,3.53,.172,brick,'bridge',1.58)
  block('slab',0,0,.252,w,3.56,.096,stone,'bridge',.83)
  for(const s of signs){
    block('base',0,s*1.69,.348,w,.216,.148,brick,'bridge',1.36)
    block('plain',0,s*1.69,.952,w,.135,.106,stone,'bridge')
    for(let j=0;j<=6;j++)block('base',(j/6-.5)*(w-.23),s*1.69,.493,.173,.171,.633,stone,'bridge')
  }
}

// The two unnamed footprints north of the west court were mapped together:
// https://www.openstreetmap.org/changeset/65025829
// https://www.openstreetmap.org/way/650787467 and /way/650787466.
// https://www.dpm.org.cn/explore/building/236576.html describes the former
// school; the present service roofs cannot be identified with its halls.
// The two BJ-3 dates show a narrow grey northern ridge, then much lighter
// planes with a step in the NE corner, a short return on the west and
// a separate thin southern run. The low pitches and seams are estimates.
function lowRun(g,w,d,h){
  const {block,quad,band}=g
  const a=w/2,b=d/2
  block('base',0,0,.081,w-.185,d-.196,.269,brick,B,1.67)
  block('base',0,0,.35,w-.336,d-.34,h-.35,0xb1aca1,W,2.54)
  block('plain',0,0,h-.13,w,d,.142,0x777775,R)
  const p=(x,s)=>[x,s*b,h+.014+(s+1)*.097]
  quad('plain',[p(-a,-1),p(a,-1),p(a,1),p(-a,1)],0xb0aca3,R)
  for(const k of signs){
    const x=k*a
    quad('plain',[[x,-b,h],[x,b,h],p(x,1),p(x,-1)],0x7c7b76,R)
    block('plain',0,k*b,h,w+.051,.083,k<0?.078:.258,0x8d8981,R)
  }
  const runs=Math.round(w/1.26)
  for(let i=1;i<runs;i++){
    const x=w*(i/runs-.5)
    band('plain',p(x,-1),p(x,1),.037,0x878681,R)
  }
  const count=Math.max(2,Math.round(w/3.28)),pitch=(w-.56)/count
  for(let i=0;i<count;i++){
    const x=pitch*(i+.5-count/2),entry=i===Math.floor(count/2)
    const sill=entry?.35:1.27,top=h-.394
    block('plain',x,-b+.114,sill,pitch*.647,.137,top-sill,wood,B)
    for(const s of signs){
      const u=x+s*pitch*.161
      band('plain',[u-pitch*.134,-b+.037,1.34],[u+pitch*.134,-b+.037,1.34],top-1.431,0x485052,B)
    }
    if(entry)block('base',x,-b-.163,.092,pitch*.711,.528,.142,stone,B)
  }
}

function westService(shop,ways,ids){
  // The two 2025 surveys show a small hardstand directly west of the
  // channel. Car positions change. Only the ground and bay edges persist.
  const lot=frame(shop,-318.58,303.41,-.015)
  lot.block('slab',0,0,.096,18.86,29.61,0,0xc5bfb4,G,3.24)
  for(const side of signs){
    for(let i=-5;i<=5;i++){
      const n=i*2.57
      lot.block('plain',side*6.81,n,.113,4.84,.073,0,0xd8d3bd,P)
    }
  }
  const long=ways.get(650787466)
  if(long){
    range(frame(shop,long.x,long.n,-.016),25.29,5.57,7,[1,5],3.17,1.33)
    ids.push(long.id)
  }
  const a=ways.get(650787467)
  if(!a)return
  const g=frame(shop,a.x,a.n,-.025)
  g.block('court',0,1.87,.105,23.38,26.79,0,0xbfb9b0,G,.51)
  lowRun(frame(g,1.15,-2.11,0),15.76,5.48,3.16)
  lowRun(frame(g,-1.52,3.04,0),10.44,4.79,2.98)
  lowRun(frame(g,1.05,-8.08,0),18.27,4.97,2.91)
  lowRun(frame(g,-9.62,-.85,pi/2),16.68,3.44,2.81)
  g.block('path',.9,8.38,.119,19.65,1.96,0,stone,P,1.26)
  g.block('path',10.62,-.32,.121,1.35,20.73,0,stone,P,1.07)
  ids.push(a.id)
}

export function buildFanglue(shop,ways){
  const ids=[]
  if(ways.has(40586556)){
    east(shop)
    ids.push(40542462,40542463,40542464,40542465,40586556,40586557,40586558)
  }
  if(ways.has(40586551)){
    west(shop,ways)
    ids.push(40586551,40586552,40586553,40586554,40586555)
  }
  if(ids.length&&ways.has(41645237))crossing(shop,ways.get(41645237))
  westService(shop,ways,ids)
  return ids.filter(id=>ways.has(id))
}
