import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {base,front,courtPath} from './palaceNingGarden.js'
import {balustrade} from './palaceCourts.js'
import {column,lintels,guardian} from './jingshanFront.js'
import {glyph} from './palaceChangyin.js'
import {paleStair,imperialDoor} from './jingshanCeremonial.js'
import {oval,tube} from './palaceInnerCourts.js'

// The three arches and two octagonal kiosks are independently modelled.
// Reference photos on Commons 200420056, 200420058 and 200420063.
// Nine roofs in plan on each pai lou. The inclination of the braces was
// estimated from the plaza view. Their presence varies with photo date.
const B='building',G='ground',R='roof',W='wall'
const {PI:pi,sin,cos}=Math
const red=0x9f3528,wood=0x682417,brick=0xb16051,gold=0xe0aa52,blue=0x234d67
const white=0xe1dacf,teal=0x2a6c59,shadow=0x64453c

// Short projecting hoods above the arches, and the nine staggered
// tops of each free-standing archway. Keep the drip edge separate.
function hood(g,x,n,h,width,d,rise){
  const f=frame(g,x,n,0)
  const top=width-d*.78
  f.block('plain',0,0,h-.253,width*.93,d*.899,.263,wood,R)
  f.block('dougong',0,0,h-.495,width*.902,d*.781,.257,0xe9d0a9,B,.46)
  for(const k of signs){
    const y=k*d*.5
    const point=(a,t,z=0)=>[a*(width+(top-width)*t)/2,y*(1-t),
      h+.183*Math.abs(a)**7*(1-t)**3+rise*t*(.63+.37*t)+z]
    const tiles=Math.round(width/.188)
    const rows=Array.from({length:5},(_,j)=>Array.from({length:2*tiles+1},(_,i)=>{
      const p=point(i/tiles-1,j*.25,(i%2)*.054)
      return [p,i/16,j/4]
    }))
    f.grid('glaze',rows,0xffe7bf,R)
    for(let i=0;i<tiles;i++){
      const l=i/tiles*2-1,r=l+2/tiles
      f.quad('plain',[point(l,0),point(r,0),point(r,0,-.146),point(l,0,-.146)],i%2?gold:0xba7132,R)
    }
    for(const s of signs){
      const a=point(s,0),b=point(s,1)
      f.face('glaze',[a,[a[0],0,a[2]],b],0xfadcac,R)
      tube(f,[[a[0]+.09*s,y+.051*k,a[2]+.152,.077],[a[0],y,a[2]+.047,.067],
        [(a[0]+b[0])/2,y/2,h+.41*rise+.097,.086],[b[0],0,b[2]+.061,.087]],gold,6)
    }
  }
  for(const k of signs)tube(f,[[k*top*.5,0,h+rise,.098],[k*top*.54,0,h+rise+.215,.105],
    [k*top*.495,0,h+rise+.319,.052]],gold,6)
  f.block('ridge',0,0,h+rise-.052,top+.095,.263,.221,0xffe2b2,R,1.218)
}

function badge(g,n,h,w,label){
  g.block('plain',0,n,h-.611,w,.121,1.222,wood,B)
  g.block('plain',0,n-.085,h-.578,w-.098,.072,1.156,gold,B)
  g.block('plain',0,n-.132,h-.499,w-.231,.065,.998,0xddd1b8,B)
  glyph(g,0,n-.169,h,w-.49,.705,[...label].reverse().join(''),0x975824)
}

function pailou(shop,x,n,angle,frontText,rearText){
  const g=frame(shop,x,n,angle),axes=[-8.1,-3.256,3.256,8.1]
  for(const X of axes){
    const z=Math.abs(X)<4?8.174:7.437
    column(g,X,0,.19,z,.266)
    for(const k of signs){
      g.block('slab',X,k*.463,.162,1.221,1.312,.344,0xd6cfc3,B)
      g.block('base',X,k*.406,.499,1.067,1.062,1.184,0xc5bcb0,B)
      g.block('slab',X,k*.452,1.663,1.18,1.166,.137,white,B)
      g.block('panel',X,k*.407,1.79,1.074,1.094,.494,white,B)
      for(const s of signs){
        oval(g,X+s*.302,k*.677,2.351,.173,.257,.183,white,0,8)
        oval(g,X+s*.314,k*.731,2.511,.128,.181,.141,white,0,8)
      }
      const t=Math.abs(X)<4?2.758:3.036
      g.block('slab',X,k*t,.158,.644,.743,.212,white,B)
      tube(g,[[X,k*t,.358,.185],[X,k*.281,z-1.46,.146]],0xb94731,10)
      tube(g,[[X,k*.414,z-1.799,.156],[X,k*.261,z-1.392,.164]],0x60271f,9)
    }
  }
  // Four separate column pairs in the photographic elevation support
  // three wide bays. The two intermediate pairs of roofs sit lower.
  for(let i=0;i<3;i++){
    const width=axes[i+1]-axes[i],centre=(axes[i+1]+axes[i])/2
    const f=frame(g,centre,0,0),rise=i===1?.592:0,under=5.31+rise
    f.block('tieLower',0,0,under,width,.547,.604,0xc9dfdc,B,width)
    f.block('tie',0,0,under+.604,width,.582,.529,0xe6ddc5,B,width/2)
    f.block('plain',0,0,under-.069,width,.59,.104,blue,B)
    const size=i===1?3.902:2.517
    f.block('plain',0,0,under+1.106,size,.482,1.713,blue,B)
    f.block('tie',0,0,under+2.578,size+.331,.554,.417,0xf0e3c7,B,size+.331)
    for(const k of signs){
      f.block('plain',k*size/2,0,under+1.065,.158,.508,1.731,0x77442c,B)
      f.block('plain',k*(size/2+.188),0,under+1.044,.199,.55,1.009,teal,B)
      f.block('dougong',k*(size+.139)/2,0,under+.762,.367,.656,.419,0xe4d7b6,B)
      const face=frame(f,0,0,k>0?0:pi)
      for(const s of signs){
        const u=s*(width*.5-.031)
        face.quad('spandrel',[[u,-.294,under-.703],[u-.884*s,-.294,under-.17],
          [u-1.264*s,-.294,under],[u,-.294,under]],0xe3d7b4,B)
      }
      if(i===1)badge(face,-.289,under+1.845,size-.265,k>0?frontText:rearText)
      else{
        face.block('plain',0,-.27,under+1.354,size-.348,.071,.959,gold,B)
        face.block('bronze',0,-.321,under+1.42,size-.517,.094,.789,0xc69852,B)
      }
    }
    hood(f,0,0,under+3.441,size+1.318,2.074,.671)
  }
  for(const k of signs){
    hood(g,3.25*k,0,8.376,2.518,1.78,.548)
    hood(g,8.11*k,0,7.613,2.056,1.57,.469)
    hood(g,5.631*k,0,7.938,2.121,1.357,.336)
  }
}

function arch(g,x,r,spring,closed){
  const f=frame(g,x,0,0),d=1.146,roof=7.18,count=24
  const rim=(a,n,z=0)=>[r*cos(a),n,spring+r*sin(a)+z]
  for(const k of signs){
    f.quad('lime',[[k*r,-d,.124],[k*r,d,.124],[k*r,d,spring],[k*r,-d,spring]],0x936358,W,1,1)
  }
  for(let i=0;i<count;i++){
    const a=pi*i/count,b=pi*(i+1)/count
    f.quad('plaster',[rim(a,-d),rim(b,-d),rim(b,d),rim(a,d)],0x9c6354,W,.124,.28)
    for(const k of signs){
      const p=rim(a,k*d),q=rim(b,k*d)
      f.quad('plaster',[p,q,[q[0],k*d,roof],[p[0],k*d,roof]],brick,W,.021,.347)
    }
    if(closed)f.face('plain',[[0,-.152,spring],rim(a,-.152),rim(b,-.152)],wood,B)
  }
  for(const k of signs){
    const a=frame(f,0,0,k>0?0:pi),z=closed?5.889:5.492
    a.block('plain',0,-d-.115,z-.806,4.283,.316,.312,teal,B)
    a.block('plain',0,-d-.196,z-.938,4.391,.184,.098,gold,B)
    a.block('dougong',0,-d-.297,z-.49,4.497,.572,.436,0xead687,B,.436)
    hood(a,0,-d-.51,z,4.937,1.633,.524)
  }
  if(!closed)return
  f.block('plain',0,-.048,.119,r*2,.208,spring-.11,0x972e1f,B)
  for(const k of signs){
    for(let i=0;i<9;i++){
      const u=k*r*(i+.5)/9,top=spring+Math.sqrt(r*r-u*u)
      f.block('plain',u,-.176,.153,r/9-.005,.09,top-.168,i%3?0x9a2a1c:0x8f2619,B)
      for(let j=0;j<9;j++){
        const y=.664+j*.349
        if(y<top-.073)oval(f,u,-.236,y,.037,.028,.037,gold,0,6)
      }
    }
    f.block('bronze',r*.499*k,-.241,.172,r*.993,.056,.437,0xe9bf76,B)
    oval(f,.182*k,-.245,1.964,.106,.031,.116,gold,0,8)
    const line=Array.from({length:13},(_,j)=>[.182*k+.091*cos(j*pi/6),-.291,1.859+.098*sin(j*pi/6),.015])
    tube(f,line,gold,6)
  }
}

function outerGate(shop){
  const g=frame(shop,7.212,1454.866,-.016)
  const half=69.73
  for(const k of signs){
    for(const [l,r] of [[1.501,4.245],[6.761,half]]){
      const w=r-l,x=k*(r+l)/2
      g.block('base',x,0,.093,w,2.731,.492,0xc3bba9,W,1.824)
      g.block('slab',x,0,.581,w,2.573,.346,white,W,1.631)
      g.block('plaster',x,0,.923,w,2.292,6.257,brick,W)
    }
    guardian(frame(g,k*10.916,-4.771,0),k)
    for(const x of [2.963,9.011]){
      g.block('dougong',k*x,-1.407,3.965,1.735,.633,.539,0xce9044,B,.38)
      hood(g,k*x,-1.476,4.787,1.912,1.351,.431)
    }
    const e=frame(g,0,0,k===1?0:pi)
    e.block('plain',0,-1.218,7.137,2*half,.366,.139,0xb67637,W)
    e.block('plain',0,-1.281,7.271,2*half,.436,.127,0xe7b752,W)
    e.block('plain',0,-1.497,7.395,2*half,.24,.134,0x756047,W)
    const pitch=.187,steps=Math.ceil(2*half/pitch)
    const runs=Array.from({length:4},(_,j)=>{
      const t=j/3
      return Array.from({length:steps*2+1},(_,i)=>[[-half+half*i/steps,-1.663*(1-t),7.477+.577*t+.072*(i%2)],i/16,t])
    })
    e.grid('glaze',runs,0xf8cc81,R)
  }
  g.block('ridge',0,0,8.012,2*half,.363,.271,0xeabc77,R,1.714)
  g.block('plain',0,0,7.179,2*half,2.366,.326,wood,W)
  arch(g,0,1.501,2.175,true)
  for(const k of signs)arch(g,5.503*k,1.258,2.053,false)
}

export function outerCourt(shop){
  const g=frame(shop,6.328,1428.514,-.0186)
  g.block('court',0,.545,.153,40.947,51.832,0,0xc6c0b5,G,1.204)
  g.block('path',0,.741,.177,2.034,53.893,0,0xf3eee4,G,1.144)
  courtPath(shop,[5.328,1405.6],[4.847,1384.46],4.832,.169)
  courtPath(shop,[4.847,1384.46],[5.236,1362.38],4.314,.167)
  for(const k of signs)courtPath(shop,[5.725,1402.31],[5.993+k*23.841,1402.16-k*.664],4.691,.172)
  courtPath(g,[-20.631,.885],[21.739,.885],2.024,.165)
  for(const k of signs){
    g.block('slab',k*12.26,23.51,.157,13.368,5.793,0,0xafa597,G,1.137)
    const a=frame(g,10.936*k,21.138,0)
    for(let i=0;i<12;i++){
      const x=-1.966+i*.356
      a.drum('plain',x,-2.132,.167,.032,.032,.834,shadow,B,6)
    }
    for(const z of [.287,.946])a.block('plain',-.011,-2.132,z,4.241,.058,.067,shadow,B)
  }
  outerGate(shop)
  pailou(shop,5.332,1404.884,-.0245,'顯承無斁','昭格惟馨')
  pailou(shop,-11.915,1429.28,-pi/2-.017,'世德作求','舊典時式')
  pailou(shop,25.278,1428.661,pi/2-.017,'繼序其皇','紹聞祗遹')
}

// Octagonal double eaves. Interpolate between the centres and corners
// of each of the eight facets. The corners rise independently of the rib.
function canopy(g,r,inner,z,height,peak){
  for(let j=0;j<8;j++){
    const a=frame(g,0,0,j*pi/4)
    const point=(s,t,up=0)=>{
      const rad=r*(1-t)+inner*t
      return [s*rad*.38268343,-rad*.92387953,z+height*(.538*t+.462*t*t)+
        Math.abs(s)**5*.592*(1-t)**2+up]
    }
    const count=20
    const rows=Array.from({length:7},(_,v)=>Array.from({length:count*3+1},(_,i)=>
      [point(i*2/(count*3)-1,v/6,i%3?.061:0),i/24,v/3]))
    a.grid('glaze',rows,0xf9dea8,R)
    for(let i=0;i<count;i++){
      const l=i*2/count-1,u=l+2/count
      a.quad('plain',[point(l,0),point(u,0),point(u,0,-.19),point(l,0,-.19)],wood,R)
      a.quad('rafter',[point(l,0,-.19),point(u,0,-.19),point(u,.47,-.23),point(l,.47,-.23)],0xad835d,R)
      a.quad('rafterEnd',[point(l,0,-.34),point(u,0,-.34),point(u,0,-.189),point(l,0,-.189)],0xf7ce9b,R)
    }
    const rib=Array.from({length:9},(_,i)=>[...point(1,i/8,.094),.114])
    tube(a,rib,0xd69642,7)
    tube(a,[[...point(1,.112,.089),.12],[...point(1,0,.137),.153],
      [...point(1,-.036,.252),.085]],0xffc573,7)
    for(let m=0;m<3;m++){
      const p=point(1,.138+m*.108,.285)
      oval(a,...p,.068,.151,.153,0xe6a34b,.41,7)
    }
  }
  if(peak){
    const h=z+height
    for(const [u,l,b,v] of [[-.114,.433,.41,.185],[.068,.41,.218,.222],[.284,.218,.361,.263],
      [.538,.361,.273,.191],[.714,.273,.112,.193],[.9,.112,.011,.21]])
      g.drum('plain',0,0,h+u,l,b,v,0xe5a33e,R,12)
  }
}

export function stelePavilion(g){
  const z=1.52
  const t=frame(g,0,0,pi/8)
  t.drum('base',0,0,.117,5.729,5.68,1.238,0xc6bfb2,B,8)
  t.drum('slab',0,0,1.351,5.78,5.81,.17,white,B,8)
  paleStair(g,0,-5.302,2.87,z,9,0,true)
  for(let i=0;i<8;i++){
    const f=frame(g,0,0,i*pi/4)
    column(f,-1.699,-4.106,z,5.649,.209)
    lintels(f,3.408,-4.106,5.429,1)
    if(i)balustrade(f,[-2.142,-5.165,z],[2.142,-5.165,z])
    else for(const s of signs)balustrade(f,[1.435*s,-5.165,z],[2.142*s,-5.165,z])
    if(i%2===0)imperialDoor(f,0,-3.142,z+.04,2.576,3.331,4,i===0)
    else f.block('plaster',0,-3.063,z,2.647,.163,3.946,brick,W)
    f.block('plain',0,-3.297,7.136,2.801,.294,1.813,wood,B)
    f.block('lattice',0,-3.451,7.304,2.652,.094,.673,0xbc8765,B,.658)
    lintels(f,2.821,-3.419,8.536,1)
  }
  t.drum('rafter',0,0,5.899,4.626,4.631,.271,0xb48069,R,8)
  canopy(g,5.947,3.442,6.142,1.587,false)
  t.drum('rafter',0,0,8.995,3.943,3.948,.282,0xbb8267,R,8)
  canopy(g,4.876,.086,9.213,2.938,true)
  // A slab standing in the doorway rather than a solid red infill.
  g.block('base',0,.22,z,1.499,1.062,.801,0xaa9b88,B)
  g.block('slab',0,.22,z+.799,1.303,.524,3.079,0x827563,B)
  oval(g,0,.22,z+3.827,.652,.261,.518,0x887a6c)
}

export function sideHall(g,w,d,top){
  const h=6.543,z=.966
  base(g,w-.511,d-.729,z)
  // The front screens sit 1.73 m behind the columns. Keep the masonry
  // farther back than their sills on both elevations.
  g.block('plaster',0,.576,z,w-2.309,d-5.584,h-z,brick,W)
  for(const k of signs){
    const f=frame(g,0,0,k>0?0:pi)
    if(k>0)front(f,w-2.709,d-2.866,z,h-z,5,[0,1,2,3,4],{setback:1.73})
    else front(f,w-2.709,d-2.866,z,h-z,5,[2],{setback:.588})
    f.block('plain',0,-d*.5+.908,h-.579,w-1.829,.636,.356,wood,B)
    for(const x of [-1,1])f.block('plain',x*(w*.5-1.311),0,z,.286,d-3.411,h-z,wood,B)
  }
  for(const t of [-1,0,1])paleStair(g,t*(w-2.709)/5,-(d-.728)/2,3.021,z,6)
  // A suspended gable has a continuous ridge and open verge. A hip
  // would shorten this ridge by nearly half the width of each hall.
  for(const k of signs){
    const p=(x,t,r=0)=>[x,k*d*(1-t)/2,h+(top-h)*t*(.67+.33*t)+r]
    const count=Math.floor(w/.279)
    g.grid('glaze',Array.from({length:9},(_,j)=>Array.from({length:count*3+1},(_,i)=>
      [p(w*(i/(count*3)-.5),j/8,(i%3)*.039),i/24,j/2])),0xffefdb,R)
    g.block('rafter',0,k*(d/2-.816),h-.314,w,1.674,.236,0x9e7257,R,1.848)
    for(const s of signs){
      for(let i=0;i<8;i++){
        const l=i/8,r=(i+1)/8,x=s*w/2,y=x-1.214*s
        g.quad('plaster',[p(y,l,-(p(y,l)[2]-h)-.322),p(y,r,-(p(y,r)[2]-h)-.322),p(y,r),p(y,l)],brick,W)
        g.band('plain',p(x,l,-.151),p(x,r,-.151),.261,wood,R)
        g.quad('plain',[p(x,l,.101),p(x,r,.101),p(x-.201*s,r,.101),p(x-.201*s,l,.101)],gold,R)
      }
    }
  }
  g.block('ridge',0,0,top-.044,w+.14,.555,.541,0xffeac3,R,2.735)
  for(const k of signs){
    tube(g,[[k*(w/2-.269),0,top+.288,.259],[k*(w/2+.086),0,top+.711,.222],
      [k*(w/2-.185),0,top+1.036,.109]],gold,8)
  }
}
