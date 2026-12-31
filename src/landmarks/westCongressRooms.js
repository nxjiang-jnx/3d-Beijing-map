import {frame} from './palaceCining.js'
import {block} from './westCoreRooms.js'

// Beijing-3 orthophotos and OSM outlines, metres relative to the northern
// city axis. Unknown window and cornice dimensions are estimates.
const B='building',R='roof',stone=0xe1d7c8,metal=0x887d6b
export function ranges(shop,rows,paint,roof,fall=0){
  for(const [,x,n,w,d,a,h] of rows){
    const side=Math.max(1,Math.round(w/3.568)),end=Math.max(1,Math.round(d/3.694))
    const levels=Math.max(1,Math.round((h-fall)/3.818))
    block(shop,x,n,w,d,a,h,levels,paint,roof,[side,end,side,end],[0,Math.floor((side-1)/2)],fall)
  }
}

function opening(f,x,w,z,h,gate,bow){
  const gap=Math.min(1.114,w*.286),sill=z+(gate?.045:.826),top=z+h-.518
  const left=x-gap,right=x+gap
  const bar=(a,b,l,r,c)=>f.band('plain',[a,-.119,l],[b,-.119,l],r-l,c,B)
  f.band('plain',[left,-.063,sill],[right,-.063,sill],top-sill,gate?0x503f36:0x44565e,B)
  for(const u of [left,right])bar(u-.096,u+.096,sill-.069,top+.16,stone)
  bar(x-.041,x+.041,sill,top,metal)
  bar(left,right,top-.552,top-.468,metal)
  f.block('plain',x,-.129,sill-.052,gap*2+.445,.302,.162,stone,B)
  if(!bow){
    f.block('plain',x,-.069,top,gap*2+.439,.27,.176,stone,B)
    return
  }
  const p=(i,r)=>[x-Math.cos(i*Math.PI/10)*r,-.162,top+Math.sin(i*Math.PI/10)*r*.634]
  for(let j=0;j<10;j++){
    f.face('plain',[[x,-.16,top],p(j,gap),p(j+1,gap)],0x42545b,B)
    f.quad('plain',[p(j,gap),p(j+1,gap),p(j+1,gap+.236),p(j,gap+.236)],stone,B)
  }
}

// Retain re-entrant angles, stair towers and chamfers. Optional court is
// clockwise, linked to the outer roof by a pair of coincident edges.
// A shared wall starts above the roof of its neighbour. Using the
// height of the wing itself omits a fully hidden or custom elevation.
export function wing(shop,[id,h,p],levels,paint,roof,gate=0,arched=false,court=null,shared=null){
  const eave=h-.273
  const ring=court?[...p,p[0],...court,court[0]]:p
  shop.horizontal('slab',ring,eave,roof,R,2.669)
  function elevation(p,inside){
    if(!shared||inside)shop.wall('plain',p,.102,eave-.103,paint,B)
    const area=p.reduce((s,[x,n],i)=>s+x*p[(i+1)%p.length][1]-n*p[(i+1)%p.length][0],0)
    for(let j=0;j<p.length;j++){
      const [x,n]=p[j],[u,v]=p[(j+1)%p.length]
      const len=Math.hypot(u-x,v-n)
      if(len<.058)continue
      const base=inside?0:(shared?.[j]??0)
      if(base>=eave)continue
      if(shared&&!inside){
        const z=Math.max(.102,base)
        shop.band('plain',[x,n,z],[u,v,z],eave-z,paint,B)
      }
      const a=Math.atan2(v-n,u-x)+((area<0)!==inside?Math.PI:0)
      const f=frame(shop,(x+u)*.5,(n+v)*.5,a)
      if(!base)f.block('plain',0,0,.12,len+.096,.374,.584,0x827b71,B)
      f.block('plain',0,0,eave-.224,len+.239,.529,.226,stone,B)
      f.block('plain',0,0,eave,len+.211,.365,.271,metal,R)
      if(len<2.615||(!inside&&j===gate&&id===117))continue
      const count=Math.max(1,Math.round(len/(arched?3.914:3.45)))
      const pitch=(eave-.68)/levels
      for(let l=0;l<levels;l++){
        if(base>.389+l*pitch)continue
        if(l)f.block('plain',0,-.04,.42+l*pitch,len+.098,.33,.138,stone,B)
        for(let i=0;i<count;i++)opening(f,len*(i+.5-count/2)/count,len/count,.389+l*pitch,
          pitch-(arched&&!l?.517:0),!l&&!inside&&j===gate&&i===Math.floor(count/2),arched&&!l)
      }
      if(arched&&!inside&&len>10)for(let i=0;i<=count;i++)
        f.block('plain',(i/count-.5)*(len-.514),-.111,.674,.448,.324,eave-.993,stone,B)
    }
  }
  elevation(p,false)
  if(court)elevation(court,true)
}

export function shade(shop,x,n,w,d,a,h){
  const f=frame(shop,x,n,a)
  f.block('slab',0,0,.147,w,d,.361,0xb4aea2,B)
  const cols=Math.max(1,Math.ceil(w/3.63))
  for(const side of [-1,1])for(let i=0;i<=cols;i++)
    f.block('plain',(i/cols-.5)*(w-.713),side*(d/2-.285),.508,.157,.164,h-.843,0x737877,B)
  f.block('plain',0,0,h-.335,w,d,.297,0xb7b7ad,R)
  f.block('plain',0,0,h-.038,w-.414,d-.416,.038,0xe5e2da,R)
  for(let i=1;i<cols;i++)f.block('plain',(i/cols-.5)*w,0,h,.077,d,.077,0xa5a8a1,R)
}
