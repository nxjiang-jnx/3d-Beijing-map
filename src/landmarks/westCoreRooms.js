import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {floorBlock} from './beichiziNorth.js'
import {tiledRange,serviceRoom} from './westMoatSouth.js'
import {pitchRoof} from './palaceChaofang.js'
import {glyph} from './palaceChangyin.js'
const B='building',R='roof'

export function inscription(g,n,z,w,h,str){
  g.block('plain',0,n,z,w,.178,h,0x5a3619,B)
  g.block('plain',0,n-.096,z+.052,w-.118,.058,h-.105,0xecbb64,B)
  g.block('plain',0,n-.138,z+.092,w-.204,.039,h-.188,0x244177,B)
  glyph(g,0,n-.173,z+h*.507,w-.318,h-.247,[...str].reverse().join(''))
}

export function field(g,col){
  return {...g,grid:(m,p,c,k)=>m==='glaze'?g.grid('liuli',p,col,R):g.grid(m,p,c,k)}
}

export function stoneRail(g,w,z,slots=5){
  const step=w/slots
  g.block('panel',0,0,z,w,.188,.646,0xdfd8cc,B,step)
  g.block('slab',0,0,z+.635,w+.095,.238,.136,0xdfd8cc,B,step)
  for(let j=0;j<=slots;j++){
    const m=step*(j-slots/2)
    g.block('post',m,0,z,.224,.222,1.067,0xe6dfd1,B)
    g.drum('plain',m,0,z+1.067,.108,.057,.19,0xddd5ca,B,8)
  }
}

// The grey masonry is scaled by physical course height. This avoids
// stretching one photograph across an entire blind end of a house.
function masonry(shop,tone){
  return {...shop,wall:(m,p,z,h,c,k,...args)=>{
    if(m!=='base'||h<1.086)return shop.wall(m,p,z,h,c,k,...args)
    for(let i=0;i<p.length;i++){
      const [x,n]=p[i],[X,Y]=p[(i+1)%p.length]
      shop.quad('path',[[x,n,z],[X,Y,z],[X,Y,z+h],[x,n,z+h]],tone,k,Math.hypot(X-x,Y-n)/.374,h/.113,0,z/.113)
    }
  }}
}
export function cottages(g,rows,flat=[]){
  for(const [i,x,n,w,d,a,H] of rows){
    const f=masonry(g,[0xb7b6b3,0xb9b8af,0xafb2ab,0xabaeab][i%4])
    if(flat.includes(i)){serviceRoom(f,x,n,w,d,a,H-.292,0xbfb9a6);continue}
    const bays=Math.min(11,Math.max(1,Math.round((w-.328)/(d>8?3.92:3.226))))
    const doors=bays>=6?[1,bays-2]:[Math.floor((bays-1)/2)]
    const rise=Math.min(H*.348,d*(.171+.012*(i%5)))
    tiledRange(f,[i,x,n,w,d,a,H-rise,rise,bays,doors])
  }
}

// Use the observed number and position of roof returns, and vary floor
// spacing and roof profile by block. Window proportions remain inferred.
export function hip(g,w,d,h,rise,col){
  const eave=h-rise,a=w/2+.318,b=d/2+.321,r=Math.max(.207,a-b*.836)
  const west=[-r,0,h],east=[r,0,h]
  g.block('plain',0,0,eave-.162,2*a,2*b,.183,0x5e5d57,R)
  for(const s of signs){
    const left=[-a,s*b,eave],right=[a,s*b,eave]
    g.quad('liuli',[left,right,east,west],col,R,w/2.613,d/3.8)
    g.face('liuli',[[s*a,-b,eave],[s*a,b,eave],[s*r,0,h]],col,R,[[0,0],[d/2.613,0],[d/5.226,d/4.2]])
    for(const t of signs){
      const edge=[t*a,s*b,eave-.033],end=[t*r,0,h-.033]
      g.band('plain',edge,end,.163,0x686760,R)
    }
  }
  g.block('plain',0,0,h-.088,r*2+.342,.35,.243,0x61605e,R)
}

export function block(shop,x,n,w,d,a,h,levels,paint,roof,counts,entry,profile=0,plant=null,detail=null){
  const frameColour=paint>0xc0c0c0?0x7a7771:0xe2dfd6
  const shell=profile?h-profile-.479:h-.474
  const glazing=Math.min(.731,.568+.013*counts[0])
  floorBlock(shop,[0,x,n,w,d,a,shell,levels,roof],
    ['plain',paint,...(detail??[frameColour,0x434f55,.814,.645,glazing]),counts,entry],plant)
  const f=frame(shop,x,n,a)
  if(profile)hip(f,w,d,h,profile,roof)
  for(let j=1;j<levels;j++)f.block('plain',0,0,.262+j*(shell-.452)/levels,w+.132,d+.147,.102,0xa29b90,B)
  return f
}

export function hedge(g,x,n,w,d,a=0){
  const f=frame(g,x,n,a)
  f.block('base',0,0,.092,w,d,.251,0x979383,'ground',1.573)
  f.block('grass',0,0,.343,w-.093,d-.094,.389,0xb4bb91,'green')
}

export function courtWall(g,x,n,w,a,gate=null,H=2.649){
  const f=frame(g,x,n,a)
  function section(l,r){
    f.block('plain',(l+r)/2,0,.102,r-l,.42,H-.304,0x878584,'wall')
    for(const s of signs)f.quad('path',[[l,s*.213,.106],[r,s*.213,.106],[r,s*.213,H-.195],[l,s*.213,H-.195]],
      0xb7b8b4,'wall',(r-l)/.379,(H-.301)/.103)
    f.block('plain',(l+r)/2,0,H-.202,r-l,.501,.201,0x696863,'wall')
    f.block('plain',(l+r)/2,0,H,r-l,.659,.118,0x51514f,R)
  }
  if(gate==null){section(-w/2,w/2);return}
  section(-w/2,gate-1.346)
  section(gate+1.346,w/2)
  const u=frame(f,gate,0,0)
  for(const s of signs){
    u.block('base',1.337*s,0,.083,.424,1.071,2.82,0xb1aa9e,'wall')
    u.block('plain',.563*s,0,.231,1.108,.16,2.374,0x6a3529,B)
    u.block('bronze',.188*s,-.129,1.438,.114,.098,.169,0x664c30,B)
  }
  u.block('plain',0,0,2.605,2.759,.611,.306,0x54433a,B)
  pitchRoof(u,3.874,2.614,2.921,3.837)
}
