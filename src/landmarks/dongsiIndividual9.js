// gardens7/1_-1 · faces[90..99]. Original dm rings © OpenStreetMap contributors.
// All heights are estimates. Seasonal differences support tone only; every
// roof section, recess, floor division and finish below is inferred, not surveyed.
const mix=([x,y],[s,t],u)=>[x+(s-x)*u,y+(t-y)*u]
const at=(p,z)=>[...p,z]
const glass=0x435154, wood=0x584537

function tools(shop,[,,h,,,,,open,raw]){
  const p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  function face(color,vertices,kind='building'){
    if(vertices.length===3)shop.face('plain',vertices,color,kind)
    else shop.quad('plain',vertices,color,kind)
  }
  function band(a,b,z,t,color,kind){
    face(color,[at(a,z),at(b,z),at(b,t),at(a,t)],kind)
  }
  function course(z,t,color){
    p.forEach((a,i)=>band(a,p[(i+1)%p.length],z,t,color))
  }
  // Cut actual reveals in a single wall course. Spans are fractions along
  // the original directed edge; depth is inward in metres. Never offset outside.
  function wall(i,z,t,color,cuts=[]){
    const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1]
    const len=Math.hypot(dx,dy)
    let last=a
    if(open&(1<<i))for(const [u,v,sill,top,depth,fill=glass] of cuts){
      const l=mix(a,b,u),r=mix(a,b,v)
      const inset=([x,y])=>[x-dy*depth/len,y+dx*depth/len]
      const m=inset(l),n=inset(r)
      band(last,l,z,t,color)
      if(sill>z)band(l,r,z,sill,color)
      if(top<t)band(l,r,top,t,color)
      band(l,m,sill,top,0x716a60)
      band(m,n,sill,top,fill)
      band(n,r,sill,top,0x675f55)
      face(0xb0a99b,[l,r,n,m].map(q=>at(q,sill)))
      face(0x595349,[m,n,r,l].map(q=>at(q,top)))
      last=r
    }
    band(last,b,z,t,color)
  }
  const roof=(color,...vertices)=>face(color,vertices,'roof')
  // A single plane bounded by two cross lines, with its end cheeks.
  function plane([a,b,z],[d,c,t],base,color,end){
    roof(color,at(a,z),at(b,z),at(c,t),at(d,t))
    if(z===base&&t===base)return
    for(const [l,r,lo,hi] of [[b,c,z,t],[d,a,t,z]]){
      const q=[at(l,base),at(r,base)]
      if(hi>base)q.push(at(r,hi))
      if(lo>base)q.push(at(l,lo))
      face(end,q)
    }
  }
  // Solid roof course, also used for partial decks and upstands.
  function slab(q,z,t,color,edge){
    q.forEach((a,i)=>band(a,q[(i+1)%q.length],z,t,edge,'roof'))
    roof(color,...q.map(a=>at(a,t)))
  }
  const [a,b,c,d]=p
  const uv=(u,v)=>mix(mix(a,b,u),mix(d,c,u),v)
  const rect=(u,v,s,t)=>[uv(u,v),uv(s,v),uv(s,t),uv(u,t)]
  const line=(v,z)=>[uv(0,v),uv(1,v),z]
  return {p,h,course,wall,plane,slab,rect,line,band}
}

const drawings={
  // 67 · 10.6 × 8.5, −6/−13. Soft dark return, broad rolled crown.
  67({h,wall,course,line,plane}){
    course(0,.27,0x615e55)
    wall(0,.27,3.22,0x998e7f,[[.11,.29,.86,2.44,.12],[.36,.55,.27,2.66,.45,wood],[.68,.9,.86,2.44,.12]])
    wall(1,.27,3.22,0x908779,[[.41,.59,2.18,2.76,.1]])
    wall(2,.27,3.22,0x908779,[[.22,.38,1.52,2.46,.13],[.62,.78,1.52,2.46,.13]])
    wall(3,.27,3.22,0x998e7f)
    const l=line(.46,h-.1),r=line(.49,h-.1),peak=line(.475,h)
    plane(line(0,3.22),l,3.22,0x7b7e79,0x938a7c)
    plane(l,peak,3.22,0x969589,0x938a7c)
    plane(peak,r,3.22,0x696b61,0x938a7c)
    plane(r,line(1,3.22),3.22,0x71746f,0x938a7c)
  },
  // 68 · 26 m gallery only 2.3 m deep, +21/+21. Two level strips,
  // brighter raised court lip over alternating deep bays and narrow lights.
  68({h,p,wall,rect,slab}){
    wall(0,0,4.23,0x91887c,[[.07,.27,2.91,3.57,.09],[.69,.92,2.91,3.57,.09]])
    wall(1,0,4.23,0x857b70)
    wall(2,0,4.23,0xb4a894,[[.024,.15,.06,3.17,.53,wood],[.17,.23,1,3.17,.2],
      [.267,.422,.06,3.17,.48,wood],[.45,.54,1,3.17,.2],[.58,.73,.06,3.17,.48,wood],
      [.76,.82,1,3.17,.2],[.851,.967,.06,3.17,.53,wood]])
    wall(3,0,4.23,0x857b70,[[.28,.72,.04,2.36,.23,wood]])
    slab(p,4.23,4.44,0x75716c,0x615951)
    slab(rect(0,.58,1,1),4.44,h,0x8a8681,0xa19a90)
  },
  // 69 · compact 7.5 m range, +29/+2. Weak winter separation; plain
  // folded gable with no raised cap, paired leaves and a side fanlight.
  69({h,wall,plane,line,course}){
    wall(0,0,3.31,0x948f84,[[.09,.3,.94,2.48,.15],[.41,.54,.04,2.8,.32,wood],[.55,.68,.04,2.8,.32,wood],[.75,.91,.94,2.48,.15]])
    wall(1,0,3.31,0x817d74,[[.34,.67,2.33,2.92,.11]])
    wall(2,0,3.31,0x898579)
    wall(3,0,3.31,0x817d74)
    course(3.31,3.46,0x514d46)
    plane(line(0,3.46),line(.53,h),3.46,0x616565,0x827d72)
    plane(line(.53,h),line(1,3.46),3.46,0x6d7171,0x827d72)
  },
  // 70 · −6/+15 reversal: no directional pitch. Tall hall with a
  // recessed shutter, separate man-door and two low monitor caps.
  70({p,h,wall,course,slab,rect}){
    wall(0,0,4.87,0xaaa398,[[.08,.39,.03,4.11,.54,0x5e6260],[.5,.61,.08,2.45,.28,wood],[.69,.93,2.33,3.88,.16]])
    wall(1,0,4.87,0xa69f94,[[.12,.42,3.1,4.34,.14],[.56,.86,3.1,4.34,.14]])
    wall(2,0,4.87,0x958f85)
    wall(3,0,4.87,0x999388,[[.33,.75,3.36,4.34,.16]])
    course(4.87,5.09,0x827e78)
    slab(p,5.09,5.24,0x7b7b79,0xb4afa7)
    for(const u of [.21,.59])slab(rect(u,.22,u+.18,.77),5.24,h,0x90918d,0x485558)
  },
  // 71 · 12.6 m, +5/−25. Four floors, west stair slit and recessed
  // entrance below stacked pairs. Winter shading may be vegetation; level rim.
  71({h,p,wall,course,slab,rect}){
    for(let k=0;k<4;k++){
      const z=k*3.05,t=z+2.89
      const lights=[.06,.18,.32,.59,.72,.85].map(u=>[u,u+.082,z+.83,z+2.41,.17])
      wall(0,z,t,0xb3aea0,lights)
      wall(1,z,t,0x958e81,[[.22,.32,z+.49,z+2.64,.22],[.36,.46,z+.49,z+2.64,.22]])
      const front=lights.slice()
      front.splice(3,0,k?[.45,.54,z+.83,z+2.41,.17]:[.43,.56,.08,2.78,.82,wood])
      wall(2,z,t,0xc3b8a4,front)
      wall(3,z,t,0xa39c90,[[.54,.76,z+1.18,z+2.35,.14]])
      course(t,z+3.05,0x847f75)
    }
    slab(p,12.2,12.36,0x777972,0xaca89f)
    for(const q of [rect(0,0,1,.02),rect(0,.98,1,1),rect(0,.02,.009,.98),rect(.991,.02,1,.98)])
      slab(q,12.36,h,0xa5a396,0x696c64)
  },
  // 75 · 1.9 m wide, −19/−32. Shallow service row, dark rear gutter
  // beside a pale flat sheet. Unequal stores open only onto edge zero.
  75({h,p,wall,course,rect,slab}){
    wall(0,0,3.84,0xa79f8c,[[.042,.21,.02,3.09,.26,0x65645d],[.24,.33,.02,2.37,.19,wood],
      [.402,.64,.02,3.09,.26,0x65645d],[.7,.79,1.38,2.52,.08],[.83,.964,.02,2.66,.2,wood]])
    wall(1,0,3.84,0x898577)
    wall(2,0,3.84,0x968f80,[[.21,.37,2.85,3.41,.07],[.73,.91,2.85,3.41,.07]])
    wall(3,0,3.84,0x898577)
    course(3.84,4.31,0x716f63)
    slab(p,4.31,4.45,0x77796d,0x999785)
    slab(rect(0,0,1,.67),4.45,h,0x929486,0xaca998)
    slab(rect(0,.94,1,1),4.45,4.54,0x838579,0x626456)
  },
  // 79 · −7/−21, 31.7 m three-storey bar. Edge 1 adjoins 78:
  // blind all the way up. Offset entry stack and staggered roof headhouse.
  79({h,p,wall,course,rect,slab}){
    wall(1,0,9.61,0x918e84)
    for(const z of [0,3.29,6.45]){
      const t=z===0?3.29:z+3.16
      wall(0,z,t,0xaca699,[.05,.23,.41,.59,.77].map(u=>[u,u+.126,z+1.26,z+2.53,.13]))
      wall(3,z,t,0x9b9588,[[.34,.61,z+.85,z+2.48,.16]])
      const bays=[.055,.163,.271,.379,.487,.735,.843].map(u=>[u,u+.076,z+.78,z+2.56,.23])
      bays.splice(5,0,z?[.616,.682,z+.39,z+2.76,.36]:[.59,.708,.05,2.94,.94,0x384443])
      wall(2,z,t,0xbdb3a1,bays)
    }
    course(9.61,9.75,0x635e56)
    slab(p,9.75,9.91,0x70716e,0xaaa598)
    slab(rect(0,0,1,.43),9.91,10,0x7d7d7a,0x61625d)
    slab(rect(.29,.47,.43,.88),9.91,h,0x898982,0x65655d)
  },
  // 78 · no seasonal samples. Preserve concave elbow D; split on AD,
  // not a bounding rectangle. No opening on shared BC. Lower return wing.
  78({h,p,wall,slab}){
    const [a,b,c,d,e,f]=p
    wall(0,0,5.18,0xaba598,[[.06,.2,1.08,3.73,.23],[.24,.38,1.08,3.73,.23],[.49,.7,.05,3.86,.71,wood],[.77,.94,2.31,3.73,.16]])
    wall(1,0,5.18,0x918c83)
    wall(2,0,5.18,0x9c978b,[[.19,.52,2.89,4.22,.17]])
    wall(3,0,4.72,0x948e82,[[.31,.64,.05,2.49,.33,wood]])
    wall(4,0,4.72,0xa59e90,[[.18,.34,1.4,2.89,.14],[.51,.67,1.4,2.89,.14]])
    wall(5,0,4.72,0xa59e90,[[.12,.36,2.43,3.65,.18],[.59,.91,2.43,3.65,.18]])
    slab([a,d,e,f],4.72,5.18,0x81807c,0x69665e)
    slab([a,b,c,d],5.18,h,0x858380,0xb0aca3)
  },
  // 77 · −2/+54, winter-only evidence. Broken eave slope on the
  // brighter side rather than a measured ridge shift. Twin gate courts.
  77({h,wall,course,line,plane}){
    wall(0,0,3.18,0xa09480,[[.038,.126,.79,2.31,.12],[.16,.307,.03,2.81,.63,wood],[.346,.46,.79,2.31,.12],
      [.55,.65,.91,2.31,.12],[.69,.82,.03,2.81,.51,wood],[.86,.961,.91,2.31,.12]])
    wall(1,0,3.18,0x817c70)
    wall(2,0,3.18,0x908a7c,[[.09,.24,1.91,2.62,.13],[.46,.54,1.91,2.62,.13],[.78,.92,1.91,2.62,.13]])
    wall(3,0,3.18,0x817c70,[[.4,.6,1.72,2.51,.14]])
    course(3.18,3.32,0x574f43)
    const crest=line(.5,h),knee=line(.82,3.61)
    plane(line(0,3.32),crest,3.32,0x686962,0x898275)
    plane(crest,knee,3.32,0x787a73,0x898275)
    plane(knee,line(1,3.32),3.32,0x83847b,0x898275)
  },
  // 76 · 10 × 2.2 m, −1/+23. Flat kiosk, modest light end flashing;
  // one long recessed counter with a separate narrow entrance.
  76({h,p,wall,course,slab,rect}){
    wall(0,0,3.69,0xafa793,[[.055,.18,.06,2.64,.31,wood],[.245,.724,1.03,2.75,.38,0x374545],[.81,.94,1.54,2.75,.11]])
    wall(1,0,3.69,0x968d7f,[[.23,.78,2.23,3.04,.09]])
    wall(2,0,3.69,0x978f82)
    wall(3,0,3.69,0x968d7f)
    course(3.69,4.22,0x70685e)
    slab(p,4.22,4.46,0x797b76,0x9b978b)
    slab(rect(0,.8,1,1),4.46,h,0x898b85,0x656862)
    slab(rect(.03,.04,.97,.135),4.46,4.54,0x82847f,0x716f67)
  }
}

export const ids=[67,68,69,70,71,75,79,78,77,76]
export function replace(shop,row){
  if(!ids.includes(row[0]))return false
  drawings[row[0]](tools(shop,row))
  return true
}
