import {disc,helipad,lift,mix,tau} from './eastEnvelope.js'

// OMA, https://www.oma.com/projects/cctv-headquarters (axonometric and
// overhang). Commons 144582345 shows the underside and the viewing ports.
// OSM 547523486/7, 548126516/7 give the vertical breaks. The plan narrows
// in BOTH axes as the legs lean towards one another, by ~6 degrees each.
export function cctv(building,ctx){
  // Centre between the SW and NE ground corners of OSM 547523487/6.
  const m=building('中央电视台总部大楼',234,-173.9,423.3,-.003,[1068,'cctv-headquarters',54])
  const base=46.45, soffit=161, slope=Math.tan(Math.PI/30)
  const high=81-234*slope
  const slopeZ=(x,n)=>234-.16*(x+high)-.057*(high-n)
  const steel=0x313f47, tint=0x8d9da8, aluminium=0xb1bec5
  const axis=(i,z)=>{
    const outside=81-slope*z
    return [-outside,-outside+40,outside-60,outside][i]
  }
  const at=([i,j],z)=>[axis(i,z),axis(j,z),z]
  // One inclined roof plane. Solve against each of the inclined wall edges.
  function top(p){
    const grade=([x,n])=>slopeZ(x,n)
    const h=grade(at(p,0)), r=grade(at(p,1))-h
    return at(p,h/(1-r))
  }
  function panel(p,q,z,h){
    const a=at(p,z),b=at(q,z),c=h?at(q,h):top(q),d=h?at(p,h):top(p)
    const horizontal=a[1]===b[1]?0:1
    const width=Math.abs(b[horizontal]-a[horizontal])
    const nx=(b[1]-a[1])/width,nn=-(b[0]-a[0])/width
    const floor=4.25
    const span=(c[horizontal]-d[horizontal])/(b[horizontal]-a[horizontal])
    const bays=width/1.46
    m.face('glass',tint,[a,b,c,d],[0,z/floor,bays,z/floor,bays*span,c[2]/floor,0,d[2]/floor])
    // Clip each member against the true trapezoid, including the rake at
    // the roof, so no diagonal continues into the central opening.
    const points=[a,b,c,d]
    const offset=([x,n,z],o)=>[x+nx*o,n+nn*o,z]
    // OMA south-west aerial (739285bc) and western elevation (9b04948b).
    // The two sets of diagonals form a tight patch at the re-entrant
    // corner. Trim the secondary bars at crossings instead of stopping
    // them at arbitrary seams between the podium, legs and bridge.
    const pitch=7.55
    const u=p=>p[horizontal]-axis(2,soffit)
    const v=p=>(p[2]-soffit)*.94
    for(const direction of [1,-1]){
      const intercept=p=>u(p)-direction*v(p)
      const corners=points.map(intercept)
      for(let i=Math.ceil(Math.min(...corners)/pitch);i*pitch<Math.max(...corners);i++){
        const line=i*pitch, ends=[]
        for(let k=0;k<4;k++){
          const next=(k+1)%4
          if((corners[k]>line)===(corners[next]>line))continue
          ends.push(mix(points[k],points[next],(line-corners[k])/(corners[next]-corners[k])))
        }
        if(ends.length!==2)continue
        const cross=p=>(u(p)+direction*v(p))/pitch
        if(cross(ends[0])>cross(ends[1]))ends.reverse()
        const a0=cross(ends[0]),a1=cross(ends[1])
        if(a1-a0<.01)continue
        let from=a0,to=a1
        if(i%2){
          // The west/south faces wrap round both sides of the same joint.
          if(Math.abs(i)>5||p[1-horizontal]>1)continue
          const reach=7-Math.abs(i)
          from=Math.max(from,-reach)
          to=Math.min(to,reach)
        }else if(i%4){
          // Sparse at the two free corners. Intermediate diamonds extend
          // a few bays past the leg to bridge transition.
          const limit=i-direction*10
          if(direction>0)to=Math.min(to,Math.max(6,limit))
          else from=Math.max(from,Math.min(-6,limit))
          if(Math.abs(i)>8&&direction*i<0)continue
        }
        if(to<=from)continue
        const cut=t=>mix(ends[0],ends[1],(t-a0)/(a1-a0))
        const left=cut(from),right=cut(to)
        // Discard corner slivers shorter than the width of the brace.
        if(Math.abs(left[2]-right[2])<.65)continue
        // Leave room for the depth of the diagonal below the roof flashing.
        const joint=(a,b)=>{
          const rise=Math.abs(a[2]-b[2])
          if(h||a[2]<slopeZ(a[0],a[1])-.01)return offset(a,.22)
          return offset(mix(a,b,Math.min(.45,.41/Math.max(.001,rise))),.22)
        }
        m.beam(joint(left,right),joint(right,left),i%2?.69:.82,.33,steel,'metal',[nx,nn,0])
      }
    }
    // Recessed louvres within the vertical mullions. Interpolate each
    // end independently to follow the inclined edges right up to the cap.
    for(const y of [91.5,178.75]){
      if(y<=z||y+4.25>=Math.min(c[2],d[2]))continue
      const line=h=>[mix(a,d,(h-z)/(d[2]-z)),mix(b,c,(h-z)/(c[2]-z))]
      const [l,r]=line(y),[L,R]=line(y+4.25)
      m.face('metal',0x586671,[l,r,R,L].map(p=>offset(p,.03)))
      for(let j=1;j<=5;j++){
        const [l,r]=line(y+4.25*j/6)
        m.beam(offset(l,.058),offset(r,.058),.12,.06,aluminium,'metal',[nx,nn,0])
      }
    }
    for(let j=1;j<width/2.86;j++){
      const u=j*2.86/width
      const A=mix(a,b,u),B=mix(d,c,u)
      m.beam(offset(A,.046),offset(B,.046),.107,.11,aluminium,'metal',[nx,nn,0])
    }
    const inset=([x,n,y])=>[x,n,y-.25]
    m.beam(offset(a,.1),offset(h?d:inset(d),.1),.45,.3,0x435967,'metal',[nx,nn,0])
    if(!h||h===base)m.beam(inset(c),inset(d),.59,.49,aluminium)
  }
  function sides(path,from,to){
    for(let i=1;i<path.length;i++)panel(path[i-1],path[i],from,to)
  }
  const A=[0,0],B=[3,0],C=[3,1],D=[1,1],E=[1,3],F=[0,3]
  const G=[0,2],H=[1,2],I=[2,1],J=[2,0],K=[2,2],L=[3,3]
  // The two legs are continuous. Only the infill wings stop at the podium
  // and resume above the cantilever, leaving the negative space unobstructed.
  sides([F,G],0)
  sides([G,H],0,soffit)
  sides([H,E],base)
  sides([E,F],0)
  sides([J,B,C],0)
  sides([C,I],base)
  sides([I,J],0,soffit)
  sides([C,L,E],0,base)
  sides([I,K,H],0,base)
  sides([G,A,J],soffit)
  sides([I,D,H],soffit)
  const roof=[A,B,C,D,E,F].map(top)
  m.cap(roof,0x87949b)
  m.cap([E,L,C,I,K,H].map(p=>at(p,base)),0x76838a)
  m.cap([G,A,J,I,D,H].map(p=>at(p,soffit)),0x46565e,'metal')
  // Raised crossed trusses and mechanical yard on the south wing.
  const point=(x,n,d)=>[x,n,slopeZ(x,n)+d]
  for(let j=0;j<=8;j++){
    const x=j*8-33
    for(const n of [-55,-22])if(j<8)m.beam(point(x,n,1.1),point(x+8,n,1.1),.5,.6,aluminium,'roof')
    m.beam(point(x,-55,1.1),point(x,-22,1.1),.5,.6,aluminium,'roof')
    if(j===8)continue
    for(let l=0;l<3;l++){
      const n=l*11-55,z=slopeZ(x+4,n+5.5)+1.18
      m.box(x+4,n+5.5,z-1.6,6,8,1.6,0x49595e,'roof')
      m.solid(disc(x+4,n+5.5,2.4,12),z,.35,0x303d40,'roof')
      for(const k of [0,1])m.beam(point(x+8*k,n,1.9),point(x+8-8*k,n+11,1.9),.36,.46,0xd1d3d1,'roof')
    }
  }
  const sec=axis(0,soffit)
  for(let i=0;i<5;i++)for(const k of [0,1]){
    const u=sec+i*18,v=sec+18*k,w=sec+18*(1-k)
    for(let j=0;j<2;j++){
      const a=v+j*18,b=w+j*18
      m.beam([u,a,soffit-.16],[u+18,b,soffit-.16],.89,.42,steel)
      m.beam([a,u,soffit-.16],[b,u+18,soffit-.16],.89,.42,steel)
    }
  }
  for(const [x,n,r] of [[-55,-51,3.9],[-54,-39,2.8],[-43,-53,1.54],[-28,-53,1.9],[-52,-13,1.56]]){
    m.solid(disc(x,n,r,24),160.24,.78,steel)
    m.cap(lift(disc(x,n,r*.84,24),160.21),0x18292f,'metal')
  }
  // The landing deck is horizontal over the sloping north-west roof.
  m.solid(disc(-37,36,14),226.6,6.9,0x606e72,'roof')
  helipad(m,-37,36,233.5,14.5)
  for(const [x,n] of [[-17,26],[-4,26],[7,26],[20,26],[31,26],[39,67],[54,67],[68,67],[66,42],[66,30],[28,8],[28,-8]]){
    const r=x>35?3.64:3.1
    m.box(x,n,base,1.12,1.12,4.2,steel,'roof')
    const bowl=(s,z)=>Array.from({length:20},(_,i)=>{
      const t=tau*i/20
      return [x+r*s*Math.cos(t),n+r*s*.78*Math.sin(t),base+3.3+z+r*s*.61*Math.sin(t)]
    })
    m.ring(bowl(.12,.06),bowl(1,1.4),0xe9e7df,'roof')
    m.beam([x,n,base+3.4],[x,n-2,base+6.6],.23,.23,aluminium,'roof')
  }
  // Southwest forecourt. Vertices trace lawn islands and the raised apron
  // visible between the two towers in the summer nadir mosaic.
  const lawn=[
    [[-115,-135],[-85,-135],[-80,-96],[-102,-85],[-115,-117]],
    [[-79,-135],[-45,-135],[-50,-104],[-75,-98]],
    [[-40,-135],[-21,-135],[-13,-111],[-43,-103]],
    [[-113,-108],[-106,-81],[-115,-71]],
    [[-99,-80],[-81,-92],[-70,-69],[-95,-48]],
    [[-75,-95],[-49,-99],[-62,-72]],
    [[-43,-97],[-18,-103],[-10,-84],[-35,-75]],
    [[-95,-41],[-67,-61],[-57,-40],[-89,-33]],
    [[-65,-23],[-31,-23],[-18,-36],[-49,-38]],
    [[-117,12],[-86,12],[-86,43],[-117,43]],
    [[-117,46],[-86,46],[-86,81],[-117,81]]
  ]
  m.box(-15,-27,.07,230,227,.28,0xbcbcb5,'ground')
  for(const [i,p] of lawn.entries()){
    m.solid(p,.35,.19,i%2?0x667659:0x596b51,'green')
  }
  for(let i=0;i<5;i++){
    m.box(-65+12*i,-47,.35,8.8,4.25,.42,0x4a5d63,'ground')
    m.box(-65+12*i,-47,.77,.23,4.25,.07,0xb2b7b7,'ground')
  }
  for(const n of [32,61]){
    const p=lift([[-115,n-5],[-96,n-5],[-96,n+5],[-115,n+5]],.55)
    for(let i=0;i<4;i++)m.face('metal',i%2?0x8ba1ac:0x647983,[p[i],p[(i+1)%4],[-105,n,4.4]])
  }
  m.solid(disc(-28,-75,5.5,24),.35,.58,0xc5c4bf,'ground')
  m.solid(disc(-28,-75,4.7,24),.93,.16,0x5a704c,'green')
  // The axis of the four roof lights is visible between TVCC and the
  // headquarters in both mosaics. Keep the diagonal walks between them.
  m.box(-13,100,.025,222,26,.18,0xbcbcb5,'ground')
  for(const p of [
    [[-120,113],[-67,113],[-87,141],[-120,141]],
    [[-59,113],[-27,113],[-45,141],[-78,141]],
    [[-19,113],[-1,113],[37,141],[-38,141]],
    [[10,113],[85,113],[85,138],[80,141],[48,141]]
  ])m.solid(p,.03,.22,0x62794d,'green')
  for(const x of [-108,-55,1,54]){
    m.box(x,121,.25,8.4,14.8,1.08,0xa7a8a2,'stone')
    m.box(x,121,1.33,7.6,14.1,.23,0x455962,'roof')
    for(let j=-3;j<=3;j++)m.box(x,121+2*j,1.56,7.7,.15,.12,aluminium,'roof')
  }
  // Small rows of trees trace the light-well courts and diagonal paths
  // in the OMA looking-down photo (70d84511). Avoid planting on the roofs.
  const [east,south]=ctx.xy(116.46-173.9/85500,39.91+423.3/111034)
  const trees=[]
  for(const [a,b,count] of [
    [[-111,-129],[-104,-91],6],[[-81,-129],[-48,-129],6],
    [[-73,-105],[-55,-106],4],[[-92,-55],[-76,-63],4],
    [[-70,-76],[-53,-91],4],[[-112,-48],[-112,-74],5],
    [[-12,-115],[1,-126],3],[[-115,120],[-115,137],4]
  ])for(let j=0;j<count;j++){
    const [x,n]=mix(a,b,j/(count-1))
    trees.push([east+x,.35,south-n,4.7+.58*Math.sin(x),1.85])
  }
  ctx.trees(trees)
  m.finish()
}
