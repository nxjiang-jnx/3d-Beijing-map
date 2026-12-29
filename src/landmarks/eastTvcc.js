import {mix,rect,lift} from './eastEnvelope.js'

// https://www.openstreetmap.org/way/116944495 covers the podium as well
// as the tower. Its two levels describe neither the hotel nor its crown.
// https://www.skyscrapercenter.com/building/tvcc/3418 gives 159 m and 31 F.
// https://www.oma.com/projects/cctv-television-cultural-centre
// Longitudinal and transverse sections (7eec5ff4, 75790794), aerial view
// looking north (2022e1b4) and the ribbed west wall (c34409cf).
// Back-project the June roof about 36 m west. The asymmetric eaves
// track the ground corners of the two-season mosaic. Window recesses,
// canopy and the unobserved north returns are estimates from photographs.
export function tvcc(building){
  const m=building('中央电视台电视文化中心',159,-179,635,-.164,[3418,'tvcc',31])
  const metal=0xb8bdc0, trim=0xd9dcdb, shadow=0x4b5158, rail=0x75818a
  const sides=[-1,1]
  // Outside/inside coordinates in the west-east section, followed by the
  // south and north limits. The skin wraps over an actual open roof slot.
  const fin=.36, peak=159-fin*3.7/Math.hypot(3.5,3.7)
  const folds=[
    [-125,0,-120,0,-40,40],[-111,13.4,-108,11.4,-40,40],
    [-85,32.4,-84,28.4,-39,38],[-37,22.8,-33.7,19.1,-35.8,33.8],
    [-21.4,76.6,-17.9,75.8,-29.9,29.5],[-21.4,peak,-17.9,peak-3.7,-28,28.6],
    [21.3,154.1,17.8,151.1,-28,28.6],[21.3,62,17.8,61,-28.3,28.8],
    [51.8,0,47.8,0,-28.8,29.4]
  ]
  const point=([x,z,u,h,s,n],f,inner=false)=>[inner?u:x,s+(n-s)*f,inner?h:z]
  for(let j=1;j<folds.length;j++){
    const p=folds[j-1],q=folds[j],roof=j<=3||j===6
    const kind=roof?'roof':'metal'
    m.face(kind,0x899097,[point(p,0),point(q,0),point(q,1),point(p,1)])
    m.face(kind,shadow,[point(p,0,true),point(p,1,true),point(q,1,true),point(q,0,true)])
    for(const f of [0,1]){
      m.face(kind,metal,[point(p,f),point(p,f,true),point(q,f,true),point(q,f)])
      m.beam(point(p,f),point(q,f),.45,.38,trim,kind,[0,1,0])
    }
    // The metal fins run up the side wall and continue across the top.
    // Explicit four-sided folds keep the shadow lines visible at an angle.
    for(let i=0;i<52;i++){
      const profile=section=>{
        const [x,z,u,h]=section
        const offset=Math.hypot(x-u,z-h)
        return [[.1,0],[.15,fin],[.7,fin],[.77,0]].map(([edge,d])=>{
          const [a,b,c]=point(section,(i+edge)/52)
          return [a+(x-u)*d/offset,b,c+(z-h)*d/offset]
        })
      }
      const a=profile(p),b=profile(q)
      for(let l=0;l<3;l++)m.face(kind,l===1?metal:rail,[a[l],a[l+1],b[l+1],b[l]])
    }
  }
  // Glass infill under each fold, stopping at the broad sides of the
  // hotel. This leaves the void between the mechanical deck and the cap.
  for(const [i,j] of [[0,1],[1,2],[2,3],[3,4],[7,8]]){
    const a=folds[i],b=folds[j]
    for(const f of [.037,.963]){
      const p=point(a,f,true),q=point(b,f,true)
      const down=([x,n])=>[x,n,0],u=(q[0]-p[0])/1.76
      const side=[down(p),down(q),q,p]
      const uv=[0,0,u,0,u,q[2]/4,0,p[2]/4]
      if(!p[2]){side.pop();uv.splice(-2)}
      if(!q[2]){side.splice(1,1);uv.splice(2,2)}
      m.face('glass',0x293844,side,uv)
      const bays=Math.max(1,Math.round(u/2))
      for(let k=1;k<bays;k++){
        const v=mix(p,q,k/bays)
        m.beam(down(v),v,.17,.23,rail)
      }
    }
  }
  const zTop=137.5,step=4.01
  for(const s of sides){
    // Seven projecting vertical stacks of hotel windows. The south
    // stacks stair back towards the roof at different rates.
    const levels=[0,9.18,...Array.from({length:32},(_,i)=>13.19+i*step)]
    for(let j=0;j<7;j++){
      const x=(j-3)*5.1
      const depth=z=>s<0?26.6+(6-j)*.15+Math.max(0,(112-z)*.116-j*.81):26.3+.19*(j%2)
      const at=(a,n,z)=>[x+a,s*n,z]
      for(let k=1;k<levels.length;k++){
        const z=levels[k-1],h=levels[k],n=depth(z),colour=j%2?0x213240:0x263747
        const a=at(-2.51,n,z),b=at(2.51,n,z),c=at(2.51,n,h),d=at(-2.51,n,h)
        m.glass([a,b,c,d],colour,2*j,k-1,2*j+2,k)
        for(const w of [-2.51,2.51]){
          m.face('metal',0x2e383e,[at(w,n,z),at(w,23,z),at(w,23,h),at(w,n,h)])
        }
        const next=k===levels.length-1?23:depth(h)
        if(next!==n)m.face('metal',shadow,[d,c,at(2.51,next,h),at(-2.51,next,h)])
        m.beam(d,c,.15,.14,k%2?rail:shadow)
        m.beam(a,d,.18,.24,rail)
        m.beam(b,c,.18,.24,rail)
      }
    }
  }
  m.box(0,0,0,35.7,46,zTop,0x283642)
  m.cap(lift(rect(35.7,52.8),zTop+.03),shadow)
  for(let j=0;j<=12;j++)m.beam([-17.8,4*j-24,zTop+.1],[17.8,4*j-24,zTop+.1],.15,.2,rail,'roof')
  // The two projecting forecourt canopies step out from the theatre
  // and the adjacent entrance. Dimensions follow OMA's southern photo.
  m.solid([[-102,-34],[-21,-33],[-17,-41],[-99,-47]],12.2,1.1,shadow,'roof')
  m.solid([[-12,-32],[39,-25],[40,-35],[-8,-42]],8.3,.73,rail,'roof')
  m.wrap(rect(17,9,33,-28),0,14.6,0x52636b,1.67,3.65)
  m.box(33,-28,14.6,17,9,.39,metal,'roof')
  // Forecourt edges and the east lawn are in unrotated survey metres.
  const local=([x,n])=>[(x+179)*Math.cos(.164)-(n-635)*Math.sin(.164),
    (x+179)*Math.sin(.164)+(n-635)*Math.cos(.164)]
  m.solid([[-318,590],[-94,590],[-78,604],[-65,660],[-95,684],[-295,718],[-318,702]].map(local),
    .021,.046,0xb6b4ae,'ground')
  m.solid([[-106,617],[-76,617],[-70,639],[-100,639]].map(local),.067,.25,0x657652,'green')
  m.finish()
}
