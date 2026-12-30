import * as T from 'three'
import {Batch} from './geometry.js'
import {material} from './surfaces.js'

const white=new T.Color(0xf2f0dc), yellow=new T.Color(0xe2ae4e)
const plain=new T.Color(0xffffff), edge=new T.Color(0xbdb6ad), rail=new T.Color(0x8e9698)
const dark=new T.Color(0xa5a7a9)
const steel=new T.Color(0x69747b),lens=new T.Color(0xfff8dc)
const soffit=new T.Color(0x93989c),beam=new T.Color(0xdedfdc)
const casing=new T.Color(0x313638),red=new T.Color(0xeb472f)
const amber=new T.Color(0x85682b),green=new T.Color(0x327957)
function vertex(p,lateral,dy){
  return [p.x+p.nx*lateral,p.y+dy,p.z+p.nz*lateral]
}
function strip(batch,a,b,x0,x1,h0,h1,col,course=0) {
  const l=Math.hypot(a.x-b.x,a.z-b.z)
  const offset=batch.p.length/3
  // The old cross-course UV collapsed to one texel on every vertical face.
  const u0=x0===x1?h0:x0,u1=x0===x1?h1:x1
  batch.vertex(...vertex(a,x0,h0),col,u0,course)
  batch.vertex(...vertex(a,x1,h1),col,u1,course)
  batch.vertex(...vertex(b,x1,h1),col,u1,course+l)
  batch.vertex(...vertex(b,x0,h0),col,u0,course+l)
  batch.idx.push(offset,offset+1,offset+2,offset,offset+2,offset+3)
}
function block(batch,p,cx,r,depth,low,high,color){
  // Local x runs across the carriageway. Local y is measured vertically.
  const point=(x,z,h)=>[p.x+x*p.nx-z*p.nz,p.y+h,p.z+x*p.nz+z*p.nx]
  const base=[point(cx-r,-depth,low),point(cx+r,-depth,low),point(cx+r,depth,low),point(cx-r,depth,low)]
  const top=base.map(([x,,z])=>[x,p.y+high,z])
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    batch.quad(base[i],base[j],top[j],top[i],color,i%2?2*depth:2*r,high-low)
  }
  batch.quad(...top,color,2*r,2*depth)
  batch.quad(...base,color,2*r,2*depth)
}
// Guomao's south approach shows a projecting concrete slab, longitudinal
// girders, crossheads and braced single-arm lamps. Proportions and spacing
// are inferred, not measured. Source photograph:
// https://commons.wikimedia.org/wiki/File:South_section_of_Guomao_Bridge_in_Shuangjing_(20210311172313).jpg
// Keep every longitudinal element inside network.py's deck depth envelope.
function girders(width) {
  const n=Math.max(2,Math.round(width/2.6))
  return Array.from({length:n},(_,i)=>width*((i+.5)/n-.5))
}
function span(batch,a,b,half,depth,centres,course){
  const slab=centres ? .28 : depth
  strip(batch,a,b,-half,half,-slab,-slab,centres?soffit:dark,course)
  for(const sign of [-1,1]){
    const u=sign*half
    strip(batch,a,b,u,u,-slab,.025,plain,course)
  }
  if(!centres)return
  for(const x of centres){
    // Closed bottom flange, sloping webs and a continuous slab above.
    strip(batch,a,b,x-.36,x+.36,-depth,-depth,soffit,course)
    for(const s of [-1,1]){
      const u=x+s*.36
      strip(batch,a,b,u,u,-depth,-depth+.15,beam,course)
      strip(batch,a,b,u,x+s*.22,-depth+.15,-depth+.27,dark,course)
      strip(batch,a,b,x+s*.22,x+s*.29,-depth+.27,-slab,beam,course)
    }
  }
}
function pierBands(batch,p,r) {
  // Short hazard wraps on the column corners, as visible in Shuangjing.
  // Inset the longitudinal ends so the wrap never extends past the shaft.
  for(let face=0;face<4;face++){
    for(const sign of [-1,1]){
      const corner={...p,x:p.x-p.nz*(r+.008),z:p.z+p.nx*(r+.008)}
      const pt=(x,y)=>vertex(corner,sign*(r-x),y-p.y)
      for(let i=0;i<4;i++){
        const a=i*.138,b=a+.138,c=i%2?yellow:casing
        batch.quad(pt(a,1.14),pt(b,1.14),pt(b+.18,1.74),pt(a+.18,1.74),c)
      }
    }
    p={...p,nx:-p.nz,nz:p.nx}
  }
}
function support(concrete,metal,p,width,depth,centres) {
  if(p.y<depth+.58)return
  const r=Math.min(.94,width*.115),cap=Math.min(width*.35,4)
  const n=1/Math.max(.01,Math.hypot(p.nx,p.nz))
  const q={...p,nx:p.nx*n,nz:p.nz*n}
  if(centres && p.y>depth+2.6){
    // Cap and bearing pads stay inside the crosshead exclusion radius used
    // by the server's pier placement. Keep the audited shaft footprint.
    const end=cap+.22,seat=-depth-.11
    block(concrete,q,0,r,r,-p.y,seat-.94,plain)
    pierBands(metal,q,r)
    block(concrete,q,0,r*1.3,r*1.3,-p.y,-p.y+.38,edge)
    const left={...q,x:q.x+q.nz*.91,z:q.z-q.nx*.91}
    const right={...q,x:q.x-q.nz*.91,z:q.z+q.nx*.91}
    block(concrete,q,0,r,.91,seat-1.08,seat,beam)
    for(const s of [-1,1]){
      const u=r*s,v=end*s
      strip(concrete,left,right,u,v,seat,seat,edge)
      strip(concrete,left,right,u,v,seat-1.08,seat-.48,dark)
      strip(concrete,left,right,v,v,seat-.48,seat,plain)
      for(const face of [left,right]){
        concrete.quad(vertex(face,u,seat),vertex(face,v,seat),
          vertex(face,v,seat-.48),vertex(face,u,seat-1.08),plain,end-r,1.08)
      }
    }
    for(const x of centres){
      // On wide decks also provide a transverse diaphragm to carry the
      // outer girders back onto the narrower cap.
      if(Math.abs(x)<end+.36)
        block(metal,q,Math.sign(x)*Math.min(end-.29,Math.abs(x)),.28,.42,seat,-depth+.07,steel)
    }
    block(concrete,q,0,width/2-.68,.4,-depth+.012,-.26,beam)
    return
  }
  block(concrete,q,0,r,r,-p.y,-depth-.43,plain)
  block(concrete,q,0,cap,Math.min(.98,r+.1),-depth-.54,-depth+.04,edge)
  if(p.y>depth+2.1){
    block(concrete,q,0,r*1.3,r*1.3,-p.y,-p.y+.38,edge)
    block(concrete,q,0,r*1.45,r,-depth-.85,-depth-.54,plain)
  }
}
function lamp(batch,p,side){
  // Vertical pole, upper arm and lower diagonal brace. The foot sits on
  // the parapet. The outreach points inward over the carriageway.
  block(batch,p,side,.15,.16,.51,1.23,steel)
  block(batch,p,side,.082,.082,1.2,9.28,rail)
  const left={...p,x:p.x+.065*p.nz,z:p.z-.065*p.nx}
  const right={...p,x:p.x-.065*p.nz,z:p.z+.065*p.nx}
  for(const [run,start,rise] of [[2.8,9.08,.4],[1.74,8.43,.9]]){
    const x=side+run,h=start+rise
    for(const off of [-.055,.055])strip(batch,left,right,side,x,start+off,h+off,rail)
    for(const face of [left,right])
      batch.quad(vertex(face,side,start-.055),vertex(face,x,h-.055),
        vertex(face,x,h+.055),vertex(face,side,start+.055),rail)
  }
  block(batch,p,side+3.16,.58,.23,9.39,9.56,steel)
  block(batch,p,side+3.2,.49,.18,9.34,9.4,lens)
}
function steps(batch,a,b,half,course){
  // Only v6+ highway=steps uses this section. The first and last riser
  // meet the original landing elevations, including on descending flights.
  const n=Math.ceil(Math.abs(b.y-a.y)/.17),rise=(b.y-a.y)/n
  const run=Math.hypot(a.x-b.x,a.z-b.z)/n
  let p=a
  for(let k=0;k<n;k++){
    const q=between(a,b,(k+1)/n)
    const h=Math.max(0,rise)
    strip(batch,p,{...q,y:p.y},-half,half,h,h,beam,course+k*run)
    const face=rise>0?p:q
    batch.quad(vertex(face,-half,0),vertex(face,half,0),
      vertex(face,half,Math.abs(rise)),vertex(face,-half,Math.abs(rise)),edge,2*half,Math.abs(rise))
    for(const s of [-half,half]){
      const start=vertex(p,s,0),finish=vertex(q,s,0)
      const corner=vertex(face,s,Math.abs(rise)),offset=batch.p.length/3
      batch.vertex(...start,edge,0,0)
      batch.vertex(...finish,edge,run,rise)
      batch.vertex(...corner,edge,rise>0?0:run,h)
      batch.idx.push(offset,offset+1,offset+2)
    }
    p=q
  }
}
function signal(batch,a,b,half,one,dir,id,inside){
  // OSM provides traffic_signals nodes. Arms and fixtures are schematic.
  const out=one?half-.3:0
  strip(batch,a,b,-dir*(half-.3),dir*out,.076,.076,white)
  const side=-dir*(half+.51),arm=-dir*half*.59
  if(inside(a,b,side,0,id,.17,5.1))return
  const under=[side,(side+arm)/2,arm].some(u=>inside(a,b,u,0,id,1.2,7.7))
  const head=under?side:arm, y=under?3.04:5.59
  block(batch,a,side,.095,.095,0,under?y-.48:y+.36,rail)
  if(!under)block(batch,a,(head+side)/2,Math.abs(head-side)/2+.24,.075,y+.02,y+.17,rail)
  block(batch,a,head,.29,.15,y-.69,y+.68,casing)
  for(const [h,c] of [[y+.41,red],[y,amber],[y-.41,green]]){
    const p={...a,x:a.x+a.nz*dir*.16,z:a.z-a.nx*dir*.16}
    const start=batch.p.length/3
    batch.vertex(...vertex(p,head,h),c)
    for(let j=0;j<=12;j++){
      const theta=j*Math.PI/6
      batch.vertex(...vertex(p,head+.145*Math.cos(theta),h+.145*Math.sin(theta)),c)
      if(j)batch.idx.push(start,start+j,start+j+1)
    }
  }
}

// The two outer moat bridges meet the gate plazas at grade. OSM layer=1
// orders the deck above the water. The network's 6.4 m flyover clearance
// propagates through the adjoining junctions, including both service lanes.
// Correct just those connected profiles, before both junction and mesh work.
const gateApproaches=new Set([
  189612873,1031650603,43534201,9779352,30802296,173229517,178749684,
  588327418,1031650606,1031650607,43534249,148100042,588327412,
  1359799715,1359799716,1359799717,1359799718,1359799719,1359799720,
  25081384,127843743,1011023638
])
function gateProfile(record){
  const [props,v,detail]=record
  if(!gateApproaches.has(props[8]))return record
  let corrected
  for(let i=0;i<v.length;i+=3){
    const x=v[i]/10,z=v[i+1]/10
    if(v[i+2]>0 && ((x>=-525&&x<=-360&&z>=-10&&z<=130)||
      (x>=386&&x<=545&&z>=-35&&z<=95))){
      corrected??=v.slice()
      corrected[i+2]=0
    }
  }
  return corrected?[props,corrected,detail]:record
}

// © OpenStreetMap contributors, ways 1031650602 / 1031650605, and stone
// guard rails 1031650608–11. Both sidewalks in the east share the road deck.
// Corner positions in world metres. Stone sections and heights are estimates.
function moatDeck(batch,east){
  const [x,z,u,v,depth]=east?[407.74,8.75,460.90,7.11,43.76]:[-438.51,44.40,-383.22,42.17,42.05]
  const length=Math.hypot(u-x,v-z),nx=(z-v)/length,nz=(u-x)/length
  const a={x,z,y:.074,nx,nz},b={...a,x:u,z:v}
  strip(batch,a,b,0,depth,0,0,edge)
  for(const s of [0,depth]){
    strip(batch,a,b,s,s,-.36,.13,edge)
    const count=Math.round(length/2.7)
    for(let i=0;i<=count;i++)block(batch,between(a,b,i/count),s,.143,.14,0,.91,beam)
    for(const y of [0,.48,.75]){
      strip(batch,a,b,s-.104,s+.104,y+.125,y+.125,beam)
      for(const k of [-.104,.104])strip(batch,a,b,s+k,s+k,y,y+.125,edge)
    }
  }
}

function section(pts,detail){
  const out=[]
  for(let k=0;k<pts.length;k+=3) {
    const x=pts[k]*.1,z=pts[k+1]*.1,y=pts[k+2]*.01+.09
    const prev=out.at(-1)
    if(!prev || Math.hypot(x-prev.x,z-prev.z)>.02)out.push({x,y,z})
  }
  const normal=(a,b)=>{
    const d=Math.hypot(b.x-a.x,b.z-a.z)
    return [(b.z-a.z)/d,(a.x-b.x)/d]
  }
  if(out.length<2)return []
  const before=detail?.prev,after=detail?.next
  const neighbor=p=>({x:p[0]*.1,z:p[1]*.1})
  out.forEach((p,k)=>{
    const [x,z]=k?normal(out[k-1],p):before?normal(neighbor(before),p):normal(p,out[1])
    const [u,v]=k<out.length-1?normal(p,out[k+1]):after?normal(p,neighbor(after)):[x,z]
    const m=1/Math.max(.88,1+x*u+z*v)
    p.nx=(x+u)*m;p.nz=(z+v)*m
  })
  return out
}
const between=(a,b,t)=>({
  x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t,
  nx:a.nx+(b.nx-a.nx)*t,nz:a.nz+(b.nz-a.nz)*t
})

// A shared OSM node marks the centreline merge. At shallow angles a ramp's
// paved width overlaps its neighbour well beyond that node. Suppress rails
// and edge markings where another carriageway occupies the same 3D space.
function deckIndex(records){
  const buckets=new Map()
  const cell=x=>Math.floor(x/24)
  for(const [props,v] of records){
    if(!props[1]||props[4])continue
    const r=props[0]*.5
    for(let i=3;i<v.length;i+=3){
      const x=v[i-3]*.1,z=v[i-2]*.1,y=v[i-1]*.01+.09
      const u=v[i]*.1,w=v[i+1]*.1,dx=u-x,dz=w-z,dy=(v[i+2]-v[i-1])*.01
      const len2=dx*dx+dz*dz
      if(len2<.001)continue
      const seg={x,y,z,dx,dy,dz,len2,r2:(r-.04)**2,id:props[8]}
      for(let i=cell(Math.min(x,u)-r);i<=cell(Math.max(x,u)+r);i++){
        for(let j=cell(Math.min(z,w)-r);j<=cell(Math.max(z,w)+r);j++){
          const key=i*32768+j
          if(!buckets.has(key))buckets.set(key,[])
          buckets.get(key).push(seg)
        }
      }
    }
  }
  return (a,b,side,t,id,low=-1.2,high=1.2)=>{
    const x=a.x+side*a.nx+(b.x-a.x+side*(b.nx-a.nx))*t
    const z=a.z+side*a.nz+(b.z-a.z+side*(b.nz-a.nz))*t
    const y=a.y+(b.y-a.y)*t
    const list=buckets.get(cell(x)*32768+cell(z))
    if(!list)return false
    for(const s of list){
      if(s.id===id)continue
      const dx=x-s.x,dz=z-s.z
      const u=Math.max(0,Math.min(1,(dx*s.dx+dz*s.dz)/s.len2))
      const rise=s.y+u*s.dy-y
      if(rise>low && rise<high && (dx-u*s.dx)**2+(dz-u*s.dz)**2<s.r2)return true
    }
    return false
  }
}
function exposed(a,b,L,side,id,inside){
  const n=Math.ceil(L/1.4),ranges=[]
  let begin=0,covered=inside(a,b,side,0,id)
  for(let i=1;i<=n;i++){
    const hidden=inside(a,b,side,i/n,id)
    if(hidden===covered)continue
    let lo=(i-1)/n,hi=i/n
    for(let j=0;j<4;j++){
      const mid=(lo+hi)/2
      if(inside(a,b,side,mid,id)===covered)lo=mid
      else hi=mid
    }
    const t=(lo+hi)/2
    if(covered)begin=t
    else if((t-begin)*L>.08)ranges.push([begin*L,t*L])
    covered=hidden
  }
  if(!covered && (1-begin)*L>.08)ranges.push([begin*L,L])
  return ranges
}
export function streetGeometry(group,records,excluded){
  const road=new Batch(),concrete=new Batch(),paint=new Batch(),walk=new Batch(),bridge=new Batch()
  const hardware=new Batch()
  if(records.some(([props])=>gateApproaches.has(props[8])))records=records.map(gateProfile)
  const inside=deckIndex(records)
  for(const [props,values,detail] of records){
    const [width,lanes,one,isBridge,tunnel,main,link,name,osmId,,,markings,kind]=props
    // The Outer Golden Water bridges and the southern pedestrian approaches
    // are rebuilt by the gate model, including their true shallow deck profiles.
    if(tunnel || name==='外金水桥' || [637831966,637830320,637831969,637831967,
      477732141,477732143,535550676,29241124,637830324,
      // Shenwu's full-width pedestrian deck and its short approach paths.
      42501520,638741719,641254886].includes(osmId))continue
    if(osmId===189612873||osmId===588327418)moatDeck(concrete,osmId===588327418)
    const chain=section(values,detail)
    const half=width/2
    const depth=isBridge&&width>=6?1.12:.48
    const centres=isBridge&&main&&lanes&&width>=7 ? girders(width) : null
    const junctions=new Map(detail?.j)
    let course=detail?.offset??0
    for(let i=1;i<chain.length;i++){
      const a=chain[i-1],b=chain[i]
      const L=Math.hypot(a.x-b.x,a.z-b.z)
      const elevated=Math.max(a.y,b.y)>.26
      if(!main && excluded((a.x+b.x)/2,(a.z+b.z)/2)){course+=L;continue}
      if(markings && !lanes && !elevated){
        // Crossing ways supply the direction and location. Stripe widths and
        // intervals are visual estimates for marked OSM crossings only.
        for(let t=-course%.96;t<L;t+=.96){
          if(t+.46<=0)continue
          strip(paint,between(a,b,Math.max(t,0)/L),between(a,b,Math.min(t+.46,L)/L),
            -half,half,.073,.073,white)
        }
        course+=L
        continue
      }
      const batch=elevated?bridge:lanes?road:walk
      const y=lanes?.025:0
      const start=batch.idx.length/3
      if(kind==='steps' && Math.abs(b.y-a.y)>.04){
        const first=concrete.idx.length/3
        // Stop treads at the inside of the parapet. Extending the side
        // triangles to the exterior puts them on top of the outer wall.
        steps(concrete,a,b,half-(elevated?Math.min(.32,width*.1):0),course)
        for(let j=first;j<concrete.idx.length/3;j++)concrete.ids[j]=props
      }else{
        strip(batch,a,b,-half,half,y,y,plain,course)
        batch.ids[start]=batch.ids[start+1]=props
      }
      const trim=Math.max(half+1.5,link?5:3.8)
      const from=!elevated && junctions.has(i-1)?Math.min(L,trim):0
      const to=!elevated && junctions.has(i)?Math.max(0,L-trim):L
      const first=from?between(a,b,from/L):a,last=to<L?between(a,b,to/L):b
      // Keep lane lines, parapets and raised sidewalks out of junctions.
      if(!elevated && width>2.6 && to-from>.65){
        if(junctions.get(i))signal(paint,last,between(a,b,(to-.46)/L),half,one,1,osmId,inside)
        if(!one && junctions.get(i-1))signal(paint,first,between(a,b,(from+.46)/L),half,one,-1,osmId,inside)
      }
      if (to>from && lanes>0 && (main||elevated||lanes>=2)){
        for(let k=0;k<=lanes;k++){
          if(elevated && (k===0 || k===lanes))continue
          const mid=-half+k*width/lanes
          const margin=k===0?.3:k===lanes?-.3:0
          const center=!one && 2*k===lanes
          if(k===0||k===lanes){
            for(const [lo,hi] of exposed(a,b,L,mid+margin,osmId,inside)){
              const start=Math.max(from,lo),end=Math.min(to,hi)
              if(end-start<.08)continue
              strip(paint,between(a,b,start/L),between(a,b,end/L),
                mid+margin-.075,mid+margin+.075,.066,.066,white)
            }
          }else if(center){
            strip(paint,first,last,mid-.075,mid+.075,.066,.066,yellow)
          }else{
            for(let t=-course%9;t<L;t+=9){
              if(t+4<=from||t>=to)continue
              strip(paint,between(a,b,Math.max(from,t)/L),between(a,b,Math.min(t+4,to)/L),
                mid-.075,mid+.075,.066,.066,white)
            }
          }
        }
      }
      if(elevated){
        span(concrete,a,b,half,depth,centres,course)
        for(const s of [-1,1]){
          const u=s*half
          const ranges=lanes?exposed(a,b,L,u,osmId,inside):[[0,L]]
          for(const [start,end] of ranges){
            const left=start?between(a,b,start/L):a,right=end<L?between(a,b,end/L):b
            const face=u-s*Math.min(.32,width*.1)
            strip(concrete,left,right,u,u,.025,.52,plain,course+start)
            strip(concrete,left,right,u,face,.52,.52,plain,course+start)
            strip(concrete,left,right,face,face,.52,.025,edge,course+start)
            if(lanes && width>2.2)strip(paint,left,right,u-s*.54-.075,u-s*.54+.075,.066,.066,white)
            strip(hardware,left,right,u,u,.84,1.,rail)
            strip(hardware,left,right,u,u-s*.13,1.,1.,edge)
            strip(hardware,left,right,u-s*.13,u-s*.13,1.,.84,steel)
            for(let t=-course%3.6;t<end;t+=3.6){
              if(t<start)continue
              strip(hardware,between(a,b,t/L),between(a,b,Math.min(end,t+.12)/L),u,u,.52,.92,rail)
            }
            if(centres && one && !link && s<0){
              for(let t=16-course%34;t<end;t+=34){
                if(t<start)continue
                const side=u+.16
                if([side,side+1.1,side+2.4,side+3.72].some(x=>
                  inside(a,b,x,t/L,osmId,-.35,11)))continue
                lamp(hardware,between(a,b,t/L),side)
              }
            }
          }
        }
        if(detail){
          for(const [end,t] of detail.p??[])if(end===i)support(concrete,hardware,between(a,b,t),width,depth,centres)
        }else{
          for(let t=15-course%30;t<L;t+=30)if(t>=0)support(concrete,hardware,between(a,b,t/L),width,depth,centres)
        }
      }else if(lanes>0&&!link&&to>from){
        for(const sign of [-1,1]){
          const r=sign*half
          const u=sign*(half+(main?1.8:.34))
          // Do not run a kerb or a raised sidewalk across side-street mouths.
          for(const [lo,hi] of exposed(a,b,L,(r+u)/2,osmId,inside)){
            const start=Math.max(from,lo),end=Math.min(to,hi)
            if(end-start<.08)continue
            const left=start?between(a,b,start/L):a,right=end<L?between(a,b,end/L):b
            strip(walk,left,right,r,u,.16,.16,plain,course+start)
            strip(concrete,left,right,r,r,0,.16,edge,course+start)
          }
        }
      }
      course+=L
    }
  }
  road.end(group,'road',material('asphalt'))
  bridge.end(group,'bridge',material('asphalt'))
  concrete.end(group,'bridge',material('concrete'))
  hardware.end(group,'bridge')
  walk.end(group,'road',material('stone'))
  paint.end(group,'road')
}
