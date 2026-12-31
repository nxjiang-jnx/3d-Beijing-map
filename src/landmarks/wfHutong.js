import * as T from 'three'
import {line,winding} from './wfUnion.js'

// Narrow tiled lots along Damo Chang and Caochang. Ridges follow the
// minimum-area rectangle of the actual ring, including skew local lanes.
// Split triangles at the ridge rather than placing a rectangular top
// over a notched plan. This keeps shared courtyards and throughways open.
const roof='roof',ground='ground',slate=0x575757,wood=0x663f32,brick=0x8b847c
const ash=0xab9e8c,pale=0xbeb5a7
const {abs,max,min,hypot,cos,sin,atan2}=Math
function axis(r){
  let area=Infinity,a=0,v=0,D=0
  for(let i=0;i<r.length;i++){
    const [x,z]=r[i],[X,Z]=r[(i+1)%r.length]
    const theta=atan2(Z-z,X-x),c=cos(theta),b=sin(theta)
    const U=r.map(([x,z])=>x*c+z*b),V=r.map(([x,z])=>z*c-x*b)
    const w=max(...U)-min(...U),d=max(...V)-min(...V)
    if(w*d>=area)continue
    area=w*d
    if(w>=d){a=theta;D=d;v=(max(...V)+min(...V))/2}
    else{a=theta+Math.PI/2;D=w;v=-(max(...U)+min(...U))/2}
  }
  return {c:cos(a),b:sin(a),v,D,a}
}
function tiledRoof(s,r,y,H,c){
  const {b,c:C,v,D}=axis(r)
  if(D<.67){s.cap('ceramic',r,y+.04,c,roof);return}
  const z=([x,Z])=>Z*C-x*b-v
  const p=a=>[a[0],a[1],y+max(0,1-2*abs(z(a))/D)*H]
  const uv=a=>[a[0]*C+a[1]*b,abs(z(a))*hypot(1,2*H/D)]
  const split=(a,b)=>{
    const t=z(a)/(z(a)-z(b))
    return [a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]
  }
  const tris=T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,z)),[])
  for(const ids of tris){
    for(const sign of [-1,1]){
      const poly=[]
      for(let j=0;j<3;j++){
        const a=r[ids[j]],b=r[ids[(j+1)%3]]
        if(sign*z(a)>=0)poly.push(a)
        if(z(a)*z(b)<0)poly.push(split(a,b))
      }
      if(poly.length<3)continue
      s.face('panTiles',poly.map(p),c,roof,poly.map(uv))
    }
  }
  const cuts=[]
  for(let i=0;i<r.length;i++){
    const a=r[i],d=r[(i+1)%r.length]
    const cross=z(a)*z(d)<0
    const pieces=cross?[a,split(a,d),d]:[a,d]
    if(cross)cuts.push(pieces[1])
    for(let j=1;j<pieces.length;j++){
      const A=pieces[j-1],B=pieces[j],u=p(A),w=p(B)
      if(max(u[2],w[2])-y>.011)s.face('hutongBrick',[[...A,y-.03],[...B,y-.03],w,u],brick)
      const e=line(s,A,B)
      if(e.l<.13)continue
      if(abs(u[2]-w[2])<.018){
        const q=winding(r)
        e.box('ceramic',e.l*.5,-.051*q,u[2]-.14,e.l+.07,.42,.23,c,roof)
        e.pane('plain',e.l*.5,.178*q,u[2]-.15,e.l+.01,.11,0x433933,roof)
      }else{
        const edge=(p,h)=>[p[0],p[1],p[2]+h]
        s.quad('ceramic',[u,w,edge(w,.16),edge(u,.16)],slate,roof)
        const t=.105*winding(r)
        s.quad('stone',[edge(u,.16),edge(w,.16),e.p(e.l,t,w[2]+.16),e.p(0,t,u[2]+.16)],0x858079,roof)
      }
    }
  }
  cuts.sort((p,q)=>(p[0]-q[0])*C+(p[1]-q[1])*b)
  for(let i=1;i<cuts.length;i+=2){
    const e=line(s,cuts[i-1],cuts[i])
    if(e.l>.07){
      e.box('ceramic',e.l/2,0,y+H-.13,e.l+.16,.31,.29,slate,roof)
      e.box('plain',e.l/2,0,y+H+.16,e.l+.23,.19,.086,0x85847f,roof)
      if(e.l>10)for(const x of [.17,e.l-.17])e.box('ceramic',x,0,y+H+.16,.54,.22,.17,slate,roof)
    }
  }
}
// Street walls connect mapped outbuildings. Gate offsets are measured
// along the lane, with a two-leaf opening and an independent pantile cap.
export function laneWall(s,a,b,gate=0,h=2.47,colour=0x9a9690){
  const {p,l,box,pane}=line(s,a,b)
  if(l<.16)return
  function wall(A,B){
    const u=(A+B)/2,w=B-A
    if(w<.11)return
    box('hutongBrick',u,0,.16,w,.34,h-.31,colour,'wall')
    box('granite',u,0,.14,w,.41,.39,slate,'wall')
    box('stone',u,0,h-.15,w,.48,.12,0xaaa198,'wall')
    box('ceramic',u,0,h-.03,w,.57,.14,slate,roof)
    for(let x=A+4;x<B-.44;x+=4.3)box('hutongBrick',x,0,.47,.42,.52,h-.56,brick,'wall')
  }
  if(!gate||l<3.6){wall(0,l);return}
  if(gate<0){
    const u=max(.92,min(l-.92,-gate))
    wall(0,u-.71);wall(u+.71,l)
    box('plain',u,0,.2,1.43,.19,2.26,0x49332c,'wall')
    for(let j=-4;j<=4;j++)box('plain',u+j*.148,0,.27,.143,.23,2.1,j%2?0x644438:0x715041,'wall')
    for(const t of [-1,1]){
      box('hutongBrick',u+t*.819,0,.21,.27,.47,2.37,colour,'wall')
      pane('metal',u+t*.41,.123*t,1.15,.061,.18,0x927752,'wall')
      pane('plain',u+.98*t,.29*t,1.96,.31,.18,0x294a6d,'wall')
    }
    box('plain',u,0,2.39,1.9,.46,.18,wood,'wall')
    box('ceramic',u,0,2.57,2.09,.76,.16,slate,'roof')
    return
  }
  const u=max(1.63,min(l-1.63,gate))
  wall(0,u-1.18);wall(u+1.18,l)
  box('plain',u,0,.19,2.03,.27,2.35,0x44291f,'wall')
  box('granite',u,0,.16,2.93,1.06,.16,0x958c7c,ground)
  for(const t of [-1,1]){
    box('hutongBrick',u+t*1.17,0,.18,.53,.71,2.58,brick,'wall')
    box('granite',u+t*1.17,0,.17,.61,.79,.49,0x786f62,'wall')
    box('plain',u+t*.43,0,.31,.84,.36,2.08,0x823c2b,'wall')
    for(const q of [-1,1]){
      for(const y of [.49,1.66,2.19])pane('plain',u+t*.43,.195*q,y,.815,.074,0x562820,'wall')
      pane('metal',u+t*.16,.21*q,1.18,.11,.16,0xcaa368,'wall')
      pane('stone',u+t*1.17,.374*q,1.75,.37,.26,0x355475,'wall')
    }
  }
  box('plain',u,0,2.39,2.87,.74,.39,wood,'wall')
  for(const t of [-1,1]){
    const A=u-1.72,B=u+1.72
    const pts=[p(A,0,3.25),p(B,0,3.25),p(B,t*.91,2.87),p(A,t*.91,2.87)]
    s.quad('panTiles',pts,slate,roof,3.44,.98)
    box('ceramic',u,t*.91,2.74,3.48,.19,.18,0x544f48,roof)
    for(let i=-4;i<=4;i++)box('plain',u+i*.33,t*.6,2.64,.136,.51,.13,0x754030,'wall')
    pane('plain',u,t*.396,2.44,.93,.26,0x382d2a,'wall')
    s.face('hutongBrick',[p(u+t*1.72,-.91,2.84),p(u+t*1.72,.91,2.84),p(u+t*1.72,0,3.25)],brick,'wall')
  }
  box('ceramic',u,0,3.16,3.65,.25,.26,slate,roof)
}

// The courtyard side has low sill windows, the back either a high vent
// or an uninterrupted party wall. Select patterns by roof, depth and
// bearing. Street-facing exceptions are specified with the plot.
export function courtHouse(s,r,height,tile,kind=0,front=-1){
  const h=max(3.26,height),rise=kind===1?0:min(1.64,h*.257),y=h-rise
  const sign=winding(r),g=axis(r),warm=tile===0x945644
  const tone=warm?0xad8f7a:kind===1?0xa59f97:g.D<5.41?0x858684:0xa09991
  s.extrude(kind===1?'stone':'hutongBrick',r,.15,y-.18,kind===2?ash:tone)
  if(rise)tiledRoof(s,r,y,rise,tile)
  else{
    s.cap('metal',r,h,tile,roof)
    for(let j=0;j<r.length;j++){
      const e=line(s,r[j],r[(j+1)%r.length])
      e.box('metal',e.l*.5,0,h-.19,e.l,.21,.22,0x919493,roof)
    }
  }
  let main=-1,best=0
  const edges=r.map((p,i)=>{
    const e=line(s,p,r[(i+1)%r.length],sign),z=e.p(0,1,0)[1]-p[1]
    const score=e.l*(1+.36*z)
    if(score>best){best=score;main=i}
    return e
  })
  if(front>=0&&edges[front]?.l>2.4)main=front
  const ashlar=g.D>6.3||kind===2,narrow=g.D<4.86
  if(front===-2)main=-1
  for(const [i,e] of edges.entries()){
    const {box,pane,l}=e
    if(l<1.79)continue
    const k=max(1,Math.round(l/(ashlar?3.62:3.12))),d=l/k
    const timber=kind===1?0xb4b5ac:ashlar?0x613428:narrow?0x464945:0x875641
    box('granite',l/2,.06,.16,l,.21,.35,slate)
    if(i!==main){
      const end=l<g.D*1.29,transom=!end&&!narrow&&l>6.4
      if(end&&l>3.1){
        pane('plain',l*.5,.095,y-.57,.71,.26,0x45413d)
        for(const t of [-1,0,1])pane('stone',l*.5+t*.16,.121,y-.57,.055,.26,ash)
      }else if(transom)for(let j=0;j<k;j++){
        if((j+1)%3===0&&kind!==1)continue
        const u=(j+.52)*d,w=ashlar?1.27:.97,H=ashlar?.84:.51,Y=y-H-.47
        pane('plain',u,.068,Y-.07,w+.19,H+.15,timber)
        pane('glass',u,.122,Y,w,H,0xb6c6c7)
        for(const t of [-1,0,1])pane('plain',u+w*t*.25,.139,Y,.043,H,timber)
        pane('plain',u,.144,Y+H*.62,w,.047,timber)
        pane('granite',u,.15,Y-.15,w+.26,.12,pale)
      }
      if(l>6.4&&!end)box('stone',l/2,.071,y-.43,l,.14,.088,ash)
      continue
    }
    const levels=y>5.63?2:1,pitch=(y-.34)/levels
    const entry=k===2&&ashlar?0:Math.floor(k/2)
    for(let j=0;j<k;j++){
      const u=(j+.5)*d
      if(kind!==1&&l>5.2)box('plain',u-.5*d,.11,.47,.19,.26,y-.57,timber)
      for(let f=0;f<levels;f++){
        if(j===entry&&!f){
          const w=min(1.77,d*.72),H=min(2.31,y-.55)
          pane('plain',u,.08,.21,w+.19,H+.28,0x423632)
          for(const t of [-1,1]){
            pane('plain',u+t*w*.257,.114,.23,w*.49,H-.06,timber)
            pane('plain',u+t*w*.257,.137,.47,w*.37,.55,ashlar?0x85422c:0x6a4e3b)
            if(ashlar||kind){
              pane('glass',u+t*w*.257,.147,1.21,w*.36,H-1.12,0xc7ceca)
              for(const m of [-1,0,1])pane('plain',u+t*w*.257+m*w*.098,.157,1.21,.045,H-1.12,timber)
            }
            pane('metal',u+t*.11,.166,1.09,.073,.16,0xb5996d)
          }
          box('stone',u,.28,.17,w+.37,.65,.12,pale,ground)
          box('ceramic',u,.24,H+.28,w+.53,.69,.17,tile,roof)
        }else{
          const w=min(d*(narrow?.51:.78),ashlar?2.77:2.18)
          const Y=(ashlar?.72:narrow?1.29:.93)+f*pitch,H=min(pitch-Y+f*pitch-.41,ashlar?2.02:1.61)
          const bars=ashlar?6:kind===1?2:4
          pane('plain',u,.074,Y-.11,w+.18,H+.22,timber)
          pane('glass',u,.114,Y,w,H,kind?0xbed9dc:0xacc4bf)
          for(let b=1;b<bars;b++)pane('plain',u+w*(b/bars-.5),.152,Y,b*2===bars?.094:.05,H,timber)
          for(const t of ashlar?[.42,.7,.85]:[.71])pane('plain',u,.161,Y+H*t,w,.061,timber)
          box('granite',u,.133,Y-.18,w+.24,.32,.13,pale)
          if(ashlar&&w>2.1)for(const t of [-1,1])pane('plain',u+t*(w/2+.11),.17,Y-.06,.095,H+.12,timber)
        }
      }
    }
  }
}
export function lanePlots(s,plans,rows,fronts={}){
  for(const [id,h,c,kind] of rows){
    const r=plans[id]
    if(kind===3)s.cap('plain',r,.229,c,'green')
    else if(kind===4)s.cap('paver',r,.218,c,ground)
    else if(kind===5)s.cap('dustCover',r,.258,0x658781,ground)
    else courtHouse(s,r,h,c,kind,fronts[id])
  }
}

// Service wires follow the alley poles. A shallow catenary gives the wires
// their own parallax without placing them on the wall surface.
export function alleyWires(s,points){
  for(let j=0;j<points.length;j++){
    const [x,z,h]=points[j]
    s.block('concrete',x,z,.16,.24,.25,h,0x847e72,'wall')
    for(const y of [h-1.23,h-.53]){
      s.block('metal',x,z,y,.36,1.51,.11,0x585751,'wall')
      for(const d of [-.62,0,.62])s.block('stone',x,z+d,y+.11,.11,.12,.17,0xb3b2a6,'wall')
    }
    if(!j)continue
    const [X,Z,H]=points[j-1]
    for(const [d,y] of [[-.62,-.26],[0,-.26],[.62,-.26],[.48,-.96]]){
      const p=(i,u=0)=>[X+(x-X)*i/10,Z+(z-Z)*i/10+d+u,H+(h-H)*i/10+y-.031*i*(10-i)]
      for(let i=0;i<10;i++){
        s.band('plain',p(i),p(i+1),.042,0x282727,'wall')
        s.quad('plain',[p(i),p(i+1),p(i+1,.041),p(i,.041)],0x282727,'wall')
      }
    }
  }
}
