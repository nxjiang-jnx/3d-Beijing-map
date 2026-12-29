import {close,dist,edge,ellipse,lift,mix,rect,rounded} from './westMeshes.js'

// Reference photographs (viewed only)
// https://commons.wikimedia.org/?curid=78488495  A, corner and crown
// https://commons.wikimedia.org/?curid=148523435 B, west face and podium
// https://commons.wikimedia.org/?curid=69758933  B, south face at pavement
// https://www.skyscrapercenter.com/building/china-world-tower/379
// https://www.skyscrapercenter.com/building/china-world-trade-center-phase-3b/14251
const pale=0xd4d9d6, steel=0x8b9da1, dark=0x293d48, stone=0xd6d2c8
const both=[-1,1]
function wallAxes(plan,fn){
  close(plan,(a,b,i)=>{
    const L=dist(a,b)
    fn(edge(a,b),L,[(b[1]-a[1])/L,(a[0]-b[0])/L,0],i)
  })
}

// Roof markings are geometry, including the triangular outline seen in the
// Beijing-3 orthophoto. The works and rails are below the pad, never above it.
export function pad(m,x,n,y,r){
  m.block(ellipse(x,n,r+.82,r+.82,40),y-1.25,y-.14,steel,'frame')
  m.block(ellipse(x,n,r,r,40),y-.15,y,0x657d88,'roof')
  const line=(u,v,w=.19,col=0xe4e2ce)=>m.beam([...u,y+.016],[...v,y+.016],w,.026,col,'roof')
  const ring=ellipse(x,n,r*.87,r*.87,40)
  close(ring,(a,b)=>line(a,b,.21,0xd8c273))
  const d=.32*r
  close([[x-d,n-.57*d],[x+d,n-.57*d],[x,n+1.14*d]],(a,b)=>line(a,b,.32,0xf8df99))
  for(const s of both)line([x+s*.2*d,n-.32*d],[x+s*.2*d,n+.25*d],.4)
  line([x-.2*d,n],[x+.2*d,n],.37)
}

function tradeA(m){
  const x=-54.25,n=108.3
  // Each corner folds back twice. The floor edges alternate in and out as
  // the main silhouette narrows, producing the rippled reflection of IIIA.
  const plan=(z,offset=0)=>{
    const f=z/330
    const a=26.3-7.8*f+offset,b=29-10.1*f+offset,g=2.45-.63*f
    const p=[]
    for(let k=0;k<4;k++){
      const s=k===0||k===3?1:-1,t=k<2?1:-1
      const a0=[[a,b-g],[a-1.16,b-g],[a-1.16,b-1.15],[a-g,b-1.15],[a-g,b]]
      for(const [u,v] of (s===t?a0:a0.reverse()))p.push([x+s*u,n+t*v])
    }
    return lift(p,z)
  }
  const start=plan(0)
  m.curtain(start,plan(10.8),0,0x304958,dark,.045,1.48)
  m.fins(start,plan(10.8),5.65,.42,.68,steel,dark)
  for(const s of both){
    m.box(x+s*30,n,6.4,12.8,25,.5,0x6b8088,'alloy')
    for(let i=-6;i<=6;i++)m.box(x+s*30,n+1.93*i,6.9,12.8,.13,.16,pale,'alloy')
    for(const v of both)m.box(x+s*34,n+v*10.8,0,.42,.42,6.45,steel,'alloy')
  }
  const heights=[0,10.8]
  for(let i=1;i<=72;i++)heights.push(10.8+301*i/72)
  heights.push(316.1)
  let a=plan(10.8)
  for(let k=2;k<heights.length;k++){
    const z=heights[k],b=plan(z,(k%2?1:-1)*.074)
    const mechanical=(k>=25&&k<=27)||(k>=50&&k<=52)||k>=72
    const hotel=k>=54
    const tint=mechanical?0x354850:hotel?0x647b8c:k%2?0x506879:0x5b7482
    m.curtain(a,b,k,tint,mechanical?0x33424b:0x475866,mechanical?.42:hotel?.23:.16,1.48)
    // The CTBUH description gives the actual 600 mm glass fin projection.
    // Maintain the same bay count across all floors of a tapered facade.
    close(a,(u,v,i)=>{
      if(dist(u,v)<5)return
      const j=(i+1)%a.length,N=Math.abs(u[0]-v[0])>1?28:32
      const p=edge(u,v),q=edge(b[i],b[j]),l=dist(u,v),r=dist(b[i],b[j])
      for(let f=0;f<=N;f++){
        const d=f/N,e=f===0||f===N,w=e?.33:.089
        const lo=(ds=0,t=.6)=>p(d*l+ds,u[2],t)
        const hi=(ds=0,t=.6)=>q(d*r+ds,z,t)
        m.face('alloy',e?0xd3d5ce:0x8a9ca3,lo(-w),lo(w),hi(w),hi(-w))
        for(const s of both)m.face('alloy',e?steel:0x3f5665,lo(w*s,0),lo(w*s),hi(w*s),hi(w*s,0))
        if(mechanical&&f<N){
          const at=(k,h)=>k?p((d+.5/N)*l,u[2],h):q((d+.5/N)*r,z,h)
          m.face('alloy',0x93a1a1,at(1,0),at(1,.85),at(0,.85),at(0,0))
        }
      }
    })
    a=b
  }
  m.cap(a,0x56666b)
  // Open framed crown with paired posts, vertical ribs, diagonals, catwalks
  // and an inset mechanical penthouse underneath the circular helipad.
  m.box(x,n,316,28.8,29.6,11.8,dark,'roof')
  const crown=rect(x,n,36.2,37.1)
  wallAxes(crown,(at,L,axis)=>{
    const step=(L-3.6)/12
    const rail=(a,b,w,d,col=pale)=>m.beam(a,b,w,d,col,'frame',axis)
    for(const z of [298,304.4,310.8,317.2,323.4,329])
      rail(at(.2,z,.17),at(L-.2,z,.17),.45,.48,steel)
    for(let k=0;k<=12;k++){
      const s=1.8+k*step
      for(const r of [-.3,.3])
        rail(at(s+r,296.1,1.74),at(s+r,329.72,.96),.25,.96,r<0?pale:steel)
      if(k===12)continue
      for(let h=0;h<5;h++){
        const z=298+6.2*h
        rail(at(s,z,.43),at(s+step,z+6.2,.43),.15,.24,0xa6b4b8)
        rail(at(s+step,z,.43),at(s,z+6.2,.43),.15,.24,steel)
      }
    }
    for(const d of [.28,L-.28])rail(at(d,297,1.55),at(d,329.4,.22),.56,.61)
  })
  pad(m,x,n,329.96,13.95)
  m.finish('国贸三期 A 座 · 国贸大酒店',330,[379,'china-world-tower',74])
}

function tradeB(m){
  const x=134.55,n=168.68
  const outline=(z,dr=0)=>{
    const t=z/264
    return lift(rounded(x,n,54.8-16.4*t+dr*2,57.3-18.5*t+dr*2,7.35-.86*t+dr,7),z)
  }
  // Looking west from IIIA, 20 distinct canted glass rims are visible,
  // with fewer storeys per stack towards the hotel. 59 levels above grade.
  const stacks=[3,4,4,4,4,4,3,3,3,3,3,3,2,2,2,2,2,2,2,2,2]
  let y=0,floor=0
  for(let k=0;k<stacks.length;k++){
    const count=stacks[k],top=k===0?18.9:18.9+(floor+count-3)*(264-18.9)/56
    const bottom=outline(y,-.55),upper=outline(top,.48)
    let lo=bottom
    for(let i=0;i<count;i++){
      const hi=upper.map((v,j)=>mix(bottom[j],v,(i+1)/count))
      const service=floor===16||floor===17||floor===36||floor===58
      m.curtain(lo,hi,floor++,service?0x3c5961:y<105?0x547983:0x6a93a0,
        service?0x51666b:0x577e89,service?.34:.14,1.53)
      lo=hi
    }
    m.fins(bottom,upper,1.66,.12,.23,0xb4c7c8,0x455e67,1.25)
    // The structural column grid changes from eight to five per side.
    close(bottom,(a,b,i)=>{
      if(dist(a,b)<12)return
      const j=(i+1)%bottom.length
      const p=edge(a,b),q=edge(upper[i],upper[j]),L=dist(a,b),U=dist(upper[i],upper[j])
      const cols=top<=130?8:5
      for(let f=0;f<cols;f++){
        const t=(f+.34)/(cols-.32)
        m.face('alloy',top<125?0x8ba0a4:0x68858c,p(L*t-.26,y,.05),
          p(L*t+.26,y,.05),q(U*t+.26,top,.05),q(U*t-.26,top,.05))
      }
    })
    const lip=outline(top,.64)
    m.shell(outline(top-.47,.64),lip,pale,'alloy')
    m.shell(lip,outline(top+.28,-.49),0xbfcdd0,'alloy')
    y=top
  }
  m.cap(outline(y),0x527377)
  const core=rounded(x,n,33.8,34.7,4.6,5)
  m.storeys(core,264,294.5,6,0x406461,0x29494e,.14,1.9)
  m.cap(lift(core,294.5),0x77908d)
  // Three V bays per elevation with the centre of the screen recessed.
  // The main structure has deep paired flanges and a cut-out corner.
  const crown=rect(x,n,36.7,37.2)
  wallAxes(crown,(at,L,axis)=>{
    const step=(L-9.2)/3
    const bar=(p,q,w,d,col)=>m.beam(p,q,w,d,col,'frame',axis)
    bar(at(4.6,295.02,1),at(L-4.6,295.02,1),.6,.6,pale)
    for(let k=0;k<3;k++){
      const s=4.6+step*k
      for(const side of both){
        const c=s+step/2, a=c+side*step/2
        const lo=at(c,264.45,1),hi=at(a,295,1)
        m.face('skylight',0x426765,at(c,264.4,.33),at(a,295,.33),at(c,295,-.51))
        bar(at(a,264.6,-.36),at(c,279.6,-.02),.37,.63,steel)
        bar(lo,hi,1.32,1.28,pale)
        bar(at(c,264.45,1.69),at(a,295,1.69),.25,.13,0x617078)
      }
    }
    for(const s of both){
      const u=s<0?4.6:L-4.6
      bar(at(u+4.1*s,264.55,-1.6),at(u,295,1),1.27,1.04,0xb0bdbd)
    }
  })
  pad(m,x,n,295.56,14.65)
  // Emblem beside the upper south curtain, in raised concentric metal strips.
  const face=edge([x-18,n-20.42],[x+18,n-20.42])
  const logo=(u,v)=>face(26.2+u,264.25+v,.25)
  for(const r of [1.9,2.45]){
    const ring=ellipse(0,0,r,r,28).map(p=>logo(...p))
    close(ring,(a,b)=>m.beam(a,b,.32,.26,0x942c35,'alloy',[0,1,0]))
  }
  for(const s of both)m.beam(logo(s*1.25,.6),logo(0,-.88),.48,.23,0x9b1d32)
  m.finish('国贸三期 B 座 · 新国贸饭店',295.6,[14251,'china-world-trade-center-phase-3b',59])
}

// North wing under III B and the long ice rink roof. The longitudinal ridge
// breaks into alternating triangular glazed facets in the 2025 mosaic.
function mall(m){
  const core=[[108,-8],[154,-8],[156,28],[158,139],[106,139]]
  m.storeys(core,0,15.7,3,0x38565b,0x84999b,.18,2)
  m.block(core,15.7,29.55,stone,'stone',steel,'roof')
  m.block([[91,-7],[110,-7],[109,49],[91,46]],0,24.4,stone,'stone',steel,'roof')
  const west=[[106.4,-5],[106.4,138]]
  const side=edge(...west.reverse())
  for(let i=0;i<144;i++)m.beam(side(i,18),side(i,29.6),.17,.66,steel)
  // White metal storefronts and glazed upper dining galleries facing the ring road.
  m.storeys(rect(154,67,9.7,142),16,29,2,0x426571,steel,.18,1.76)
  for(const z of [6.3,15.5,22.8,29.4])m.box(155.7,66,z,10.3,144,.62,pale,'alloy')
  for(let i=0;i<7;i++){
    const n=5.5+i*20
    if(i%3!==1)m.box(158.7,n,6.58,1.28,15,12.4,0xdeddd7)
    m.box(159.25,n-9.3,0,.92,.94,28.8,steel,'alloy')
  }
  m.block(rect(130,72.6,39,137),29.4,31.1,pale,'frame')
  for(let i=0;i<9;i++){
    const x=111.5+i*4.17
    for(let j=0;j<8;j++){
      const n=5.5+16.86*j
      const corners=lift(rect(x+2.085,n+8.43,4.17,16.86),31.12)
      const peak=[x+2.085,n+8.43,32.78]
      close(corners,(a,b,k)=>{
        m.face('skylight',k%2?0x9db9c4:0xcfdee2,a,b,peak)
        m.beam(a,peak,.082,.11,pale,'frame')
      })
      for(const k of [0,3])m.beam(corners[k],corners[(k+1)%4],.12,.13,pale,'frame')
    }
  }
  const gallery=[[-10.5,121.7],[90.8,97.9],[94.8,144.8],[-10.5,144]]
  m.storeys(gallery,0,31,6,0x57757b,0x657b83,.19,1.9)
  m.block(gallery,31,45.4,stone,'stone',0xb6b4aa,'roof')
  const at=edge(gallery[0],gallery[1])
  for(let k=0;k<=65;k++){
    const s=1.59*k
    m.beam(at(s,32,.3),at(s,47.6,.3),.24,.61,0xbcb9ac)
    m.beam(at(s,47.6,.3),[at(s,0)[0],144.1,47.6],.24,.42,0xbcb9ac,'frame')
  }
  m.box(41.4,140,45.5,100,5.8,4.5,steel,'frame')
  m.storeys(rect(91.5,189.3,31.6,18.8),0,15.3,3,0x476872,dark,.12)
  m.box(91.4,189.3,15,33,19.4,.64,pale,'frame')
  m.storeys(rect(101.5,139,24,11),0,22.3,4,0x5b737a,steel)
  m.box(101.5,139,22.3,24.5,11.5,.4,pale,'roof')

  // Hotel meeting rooms, service terrace and glazed entrance canopy.
  const banquet=[[-84.6,145.4],[-25.2,144.6],[-24.4,201],[-50.8,201.4],[-50.9,188.7],[-84,189.2]]
  m.storeys(banquet,0,13,2,0x4e6974,stone,.26)
  m.block(banquet,13,26.4,stone,'stone',0xb5b3a8,'roof')
  m.box(-52,167,26.4,41,29,2.1,0x899593,'frame')
  for(let i=0;i<15;i++)m.box(-69+i*2.48,166,28.5,.43,26,1.3,steel,'frame')
  const banquetE=rect(7.4,193,41.5,54.5)
  m.storeys(banquetE,0,8,1,0x385462,steel)
  m.block(banquetE,8,24,0xc6bfb1,'stone',0xa9b4b6,'roof')
  m.box(7,191,24,25,27,5,steel,'frame')
  for(let i=0;i<7;i++)m.box(-4.8+i*3.86,191,29,2.92,21,.5,0x707b80,'roof')
  m.box(-19,168,6.3,22,32,.5,0x63808a,'skylight')
  m.finish('国贸商城 · 北区')
}

export function trade(m){
  tradeA(m)
  tradeB(m)
  mall(m)
}
