import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {signs} from './palaceSurface.js'

// 《国朝宫史》卷十一 宫殿一 外朝, transcribed at
// https://zh.wikipedia.org/wiki/午門_(北京). The text and individual
// office totals give 42 bays on each long run, plus 5 and 3 at the ends.
// The two 阙 gates are three-bay single-eave 歇山. 社左门 and 太庙神厨门
// are normally closed. https://www.dpm.org.cn/explore/building/236454.html
// https://img.dpm.org.cn/Uploads/Picture/2019/12/31/s5e0aaffe2cc85.jpg
// © OpenStreetMap contributors, ODbL. Eave extents from 638170121/124,
// marks on their gables and roof heights from the building parts, including
// 638170157/158, 638170122 and 902495219. Beijing-3 winter 2025 tiles
// 1_-1_0 and 1_0_0 show grey transverse shelters in the wing court.
// Bay proportions, panel design, openings, exact roof profiles, and the
// subdivision of the modern entrance shelters are estimates.

const B='building',R='roof',W='wall'
const red=0x9e3023,plaster=0xe4b6ac,dark=0x522921,verge=0x626361
const stone=0xded7c9,grey=0x97938b,gilt=0xd5a356,pale=0xf3dec1
const turn=Math.PI/2

// Grey tube tiles on the long runs. Tint out the gold in the shared
// glaze sample while retaining the relief and the longitudinal joints.
export function pitchRoof({block,quad,grid,band},w,d,eave,h,gold=false){
  const a=w/2,b=d/2,rise=h-eave-.21
  const trim=gold?0xd8a253:verge
  for(const k of signs){
    const p=(u,t,z=0)=>[u,k*b*(1-t),eave+rise*t*(.704+.296*t)+z]
    grid('glaze',Array.from({length:6},(_,i)=>signs.map(s=>[p(s*a,i/5),s*w/5.24,i*b/7.68])),
      gold?0xf8e2b9:0x668ce9,R)
    band('plain',p(-a,0,-.151),p(a,0,-.151),.157,trim,R)
    quad('rafter',[p(-a,0,-.151),p(a,0,-.151),p(a,1,-rise-.151),p(-a,1,-rise-.151)],
      0x937863,R,w/.328,2)
    for(const s of signs){
      const x=s*a
      for(let i=0;i<5;i++){
        const l=i/5,r=(i+1)/5
        const low=t=>[x,k*b*(1-t),eave-.151]
        quad('base',[low(l),low(r),p(x,r),p(x,l)],grey,W,.45,1.25)
        band('plain',p(x+s*.005,l,-.041),p(x+s*.005,r,-.041),.143,trim,R)
        quad('plain',[p(x,l,.102),p(x,r,.102),p(x-s*.136,r,.102),p(x-s*.136,l,.102)],trim,R)
      }
    }
  }
  block(gold?'ridge':'plain',0,0,h-.275,w+.032,.36,.275,trim,R,2.47)
}

// Recessed grilles and lower panels behind the public colonnade. Leave
// the back wall solid along the garden and temple boundaries.
function gallery(g,w,d,n,k){
  const {block,drum,band}=g
  const pitch=(w-.52)/n,post=d/2-.93,wall=post-1.27,back=post+.42
  const y=k*(wall-back)/2,depth=wall+back,base=.551
  block('base',0,0,.018,w,d-.188,.424,grey,B,2.492)
  block('path',0,0,.442,w,d,.109,stone,B,1.174)
  block('plaster',0,y,base,w,depth,4.322,plaster,W)
  block('base',0,y-k*.04,base,w+.013,depth+.063,.862,grey,W,2.24)
  block('plain',0,k*post,4.179,w,.274,.119,dark,B)
  block('tie',0,k*post,4.298,w,.274,.338,0xb6ad95,B,pitch)
  block('plain',0,k*post,4.636,w,.426,.23,0x72362a,B)
  block('plain',0,-k*back,4.627,w,.364,.239,dark,B)
  for(let i=0;i<=n;i++){
    const x=(i-n/2)*pitch
    drum('base',x,k*post,base,.232,.214,.196,stone,B,8)
    drum('column',x,k*post,base+.196,.153,.147,3.489,0xcd9381,B,10)
    block('cuff',x,k*post,4.221,.421,.379,.138,pale,B)
    if(i===n)break
    const a=x+.076,b=x+pitch-.076,step=(b-a)/4
    const door=n===42?i%6===2:i===Math.floor(n/2)
    const panel=(m,l,r,z,h,v,c,t=1)=>band(m,[l,k*(wall+v),z],[r,k*(wall+v),z],h,c,B,t)
    panel('plain',a-.076,b+.076,base,3.96,.013,dark)
    panel('plain',a,b,base+.064,3.813,.027,red)
    panel('lattice',a+.042,b-.042,3.568,.781,.041,0xbfa48a,7)
    if(door){
      for(let j=0;j<3;j++)block('slab',x+pitch/2,k*(d/2+.17+j*.34),.024,
        pitch-.692,.34,.52-j*.171,stone,B,1.26)
    }else{
      panel('base',a,b,base,.932,.054,grey,2)
      panel('plain',a-.033,b+.033,base+.918,.139,.083,red)
    }
    for(let j=0;j<4;j++){
      const u=a+j*step
      panel('lattice',u+.056,u+step-.056,1.704,1.714,.053,0xe1c4a8,2)
      if(door){
        panel('plain',u+.062,u+step-.062,base+.16,.835,.054,0x79231c)
        panel('plain',u+.087,u+step-.087,1.502,.022,.072,gilt)
      }
      if(j)panel('plain',u-.044,u+.044,door?base+.065:1.596,door?3.804:2.82,.079,red)
    }
  }
  pitchRoof(g,w,d,5,8)
}

function leaves({block,quad},k,a,h,open){
  const w=a-.092
  // The leaves of the two public gates swing into the depth of the jamb.
  // Keep the stud rows on the same face for either position.
  for(const s of signs){
    const x=s*(open?a-.093:a/2),y=open?-k*w/2:0
    block('plain',x,y,.173,open?.17:a,open?w:.17,h-.203,red,B)
    const point=(u,z,d)=>open?[x-s*d,y+k*u,z]:[x+s*u,y+k*d,z]
    const n=open?9:7
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){
      const u=w*((i+.5)/n-.5),z=.376+(h-.62)*(j+.5)/n
      const p=(a,b)=>point(u+a*.065,z+b*.065,.094)
      quad('plain',[p(-1,0),p(0,1),p(1,0),p(0,-1)],gilt,B)
    }
    for(const z of [.463,h*.506,h-.331])quad('plain',[point(-w/2,z,-.094),
      point(w/2,z,-.094),point(w/2,z+.148,-.094),point(-w/2,z+.148,-.094)],dark,B)
  }
}

function gate(g,w,d,k,large){
  const {block,drum,quad,band}=g
  const a=large?3.841:2.398,b=w/2-(large?3.22:2.31),v=d/2-2.42
  const h=large?5.908:4.285,eave=large?8.06:6.232,top=large?12.62:9.323
  const span=b-a,axes=[-b,-a,a,b]
  block('path',0,0,.042,w,d+.57,.114,stone,'road',1.43)
  block('slab',0,0,.156,2*a,.688,.022,0xf4e7d7,'road',1.34)
  block('plain',0,0,h,2*b+.236,2*v+.241,eave-h+.142,dark,B)
  quad('plain',[[-b,-v,h],[b,-v,h],[b,v,h],[-b,v,h]],dark,B)
  for(const s of signs){
    // Flank walls return under the abutting grey roofs.
    block('plaster',s*(a+w/2)/2,0,.156,w/2-a,1.053,h-.156,plaster,W)
    block('base',s*(a+w/2)/2,0,.156,w/2-a,1.152,.747,grey,W,2.23)
    block('plaster',s*b,0,.156,.63,v*2,h-.156,plaster,W)
    block('base',s*b,0,.156,.741,v*2,.842,grey,W,2.21)
    block('plain',s*a,0,.156,.293,1.289,h-.156,red,B)
    block('plain',s*b,0,h,1.55,v*2+.541,eave-h+.098,dark,B)
    block('plain',0,s*v,h-.079,b*2+.746,.531,.254,red,B)
    block('tieLower',0,s*v,h+.175,b*2+.712,.532,.393,pale,B,2*a)
    block('tie',0,s*v,h+.568,b*2+.681,.578,.479,pale,B,2*a)
    block('dougong',0,s*(v+.273),h+1.047,b*2+.788,.706,eave-h-1.257,
      0xd8d4b8,B,span/5)
    block('tie',0,s*(v+1.118),eave-.504,b*2+2.524,.514,.37,0xcfc6a3,B,span)
    for(const x of axes){
      drum('base',x,s*v,.156,.389,.355,.244,stone,B,12)
      drum('column',x,s*v,.4,.267,.238,h-.435,0xd39c83,B,12)
      block('cuff',x,s*v,h-.038,.609,.644,.264,pale,B)
    }
    for(let i=0;i<3;i++){
      const l=axes[i],r=axes[i+1],count=large?5:3
      for(let j=0;j<count+(i===2?1:0);j++){
        const x=l+(r-l)*j/count
        block('plain',x,s*(v+.395),h+.87,.257,1.275,.21,0x486357,B)
        block('cuff',x,s*(v+.906),h+1.077,.328,.42,.244,0xa1bb9b,B)
        block('plain',x,s*(v+.752),eave-.657,.193,1.642,.171,0x35574d,B)
      }
    }
    // A dark, framed tablet. No invented calligraphic inscription.
    const width=large?3.072:2.303
    block('plain',0,s*(v+.706),h+.124,width*.715,.948,.687,dark,B)
    block('plain',0,s*(v+1.212),h+.124,width,.142,.85,0x5b3021,B)
    band('plain',[-width*.47,s*(v+1.292),h+.196],[width*.47,s*(v+1.292),h+.196],.706,gilt,B)
    band('plain',[-width*.453,s*(v+1.301),h+.234],[width*.453,s*(v+1.301),h+.234],.629,0x253846,B)
  }
  leaves(g,k,a-.143,h,large)
  palaceRoof(g,0,0,w,d,eave,top-eave,2*b,0,0,false,true)
}

function link(g,w,d){
  const {block}=g
  block('base',0,0,.04,w,d-.158,.843,grey,W,2.42)
  block('plaster',0,0,.883,w,d-.21,5.012,plaster,W)
  pitchRoof(g,w,d,6,7,true)
}

// Both facades follow their own surveyed azimuth. At the south end the
// short red returns meet the north face of 端门 in the adjacent square.
function range(shop,west){
  const k=west?-1:1,a=turn-(west?.00673:.00965)
  const x0=west?-61.28:56.495,n0=west?-340.575:-341.285
  const d=west?9.44:8.18
  const points=west?[n0,-318.93,-301.1,-128.98,-98.94,-85.72]
    :[n0,-319.51,-301.69,-129.10,-100.18,-86.435]
  const at=(x,n)=>frame(shop,x,n,a)
  for(let i=0;i<5;i++){
    const n=(points[i]+points[i+1])/2,w=(points[i+1]-points[i])/Math.sin(a)
    const x=x0+(n-n0)/Math.tan(a)
    if(i%2===0)gallery(at(x,n),w,d,[5,0,42,0,3][i],k)
    else if(i===3)gate(at(west?-59.71:58.57,n),w,west?14.07:13.78,k,true)
    else gate(at(west?-61.03:57.08,n),w,west?13.45:13.51,k,false)
  }
  if(west)link(at(-57.08,-348.42),15.83,1.24)
  else link(at(58.73,-349),15.55,3.37)
}

function office(g,w,d){
  const {block,band}=g,h=d<5?3.812:4.982
  block('slab',0,0,.024,w,d,.302,stone,B,1.442)
  block('plaster',0,.152,.326,w-.26,d-1.307,2.532,plaster,W)
  block('plain',0,0,2.858,w-.211,d-.631,.13,dark,B)
  const pitch=(w-.512)/3,v=d/2-.487
  for(let i=0;i<4;i++){
    const x=(i-1.5)*pitch
    block('column',x,-v,.326,.191,.194,2.543,0xc69685,B)
    if(i===3)break
    const panel=(m,a,b,z,H,r,c,n=1)=>band(m,[x+a,-v+r,z],[x+b,-v+r,z],H,c,B,n)
    panel('plain',.069,pitch-.069,.326,2.342,.251,red)
    panel('lattice',.216,pitch-.216,i===1?.983:1.133,1.338,.225,0xd9bd9e,6)
    for(let j=1;j<4;j++)panel('plain',j*pitch/4-.038,j*pitch/4+.038,.334,2.266,.209,red)
    if(i===1)block('slab',0,-d/2-.228,.023,pitch-.425,.456,.147,stone,B,1.34)
  }
  block('tie',0,-v,2.638,w-.174,.262,.223,0xc1b089,B,pitch)
  pitchRoof(g,w,d,3,h,true)
}

// The 2019 museum photograph shows open inspection lanes across the
// bases of the wings. The two 2025 roof strips extend farther back than
// the older mapped front eaves. Keep the side arches at n=-31.5 clear.
function entrance(g,w){
  const {block,quad}=g
  const a=w/2,pitch=(w-.77)/7
  for(const [y,b,h] of [[-3.12,6.075,3.92],[10.061,7.18,3.68]]){
    for(const s of signs){
      const p=(u,k,z)=>[u,y+s*b*k,h+z]
      quad('glaze',[p(-a,1,0),p(a,1,0),p(a,0,.838),p(-a,0,.838)],0x526dba,R,w/2.41,3)
      quad('plain',[p(-a,1,-.21),p(a,1,-.21),p(a,1,0),p(-a,1,0)],dark,R)
      quad('plain',[p(-a,1,-.21),p(a,1,-.21),p(a,0,.628),p(-a,0,.628)],0x614132,R)
      for(const x of [-a,a])quad('plain',[p(x,1,-.21),p(x,1,0),p(x,0,.838),p(x,0,.628)],verge,R)
      const v=y+s*(b-.664)
      block('plain',0,v,h-.437,w-.392,.278,.324,dark,B)
      for(let j=0;j<=7;j++){
        const x=(j-3.5)*pitch
        block('plain',x,v,.097,.175,.175,h-.532,0x882c23,B)
        block('base',x,v,.087,.255,.247,.279,grey,B)
      }
    }
    block('plain',0,y,h+.778,w,.222,.141,verge,R)
  }
  // Waist-high rails along the lanes terminate before the transverse aisle.
  for(let i=-3;i<=3;i++){
    const x=i*pitch
    for(const y of [-10.44,-7.62,-4.8])block('plain',x,y,.087,.067,.067,.914,grey,B)
    for(const z of [.32,.946])block('plain',x,-7.62,z,.067,5.69,.056,stone,B)
  }
}

export function buildChaofang(shop,ways){
  const ids=[]
  // The small office and two returns occur in the city survey but not
  // the clipped palace extract. Attach them to their respective ranges.
  if(ways.has(638170121)){
    range(shop,true)
    office(frame(shop,-51.48,-169.94,turn-.00673),11.1,4.7)
    ids.push(638170121,642595800,638170716)
  }
  if(ways.has(638170124)){
    range(shop,false)
    ids.push(638170124,638170728)
  }
  for(const [id,w,d] of [[638156248,11.93,5.15],[638156236,11.6,5.6],
    [685292441,22.54,0],[685292442,22.14,0]]){
    const q=ways.get(id)
    if(!q)continue
    if(d)office(frame(shop,q.x,q.n,.002),w,d)
    else entrance(frame(shop,q.x+(id===685292441?.327:0),q.n,-.018),w)
    ids.push(id)
  }
  return ids
}
