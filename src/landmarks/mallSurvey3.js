// gardens7/-2_0 height2020; © OpenStreetMap contributors. Coordinates in dm.
// Only 395 matches OSM (building=yes, 1.0). Other five are independent b
// rings, not identified POIs. None in survey.check, no shared boundary or
// overlap, no g/w intersection. Nearest network axes in order (m):
// 5.40 (力学胡同), 21.35, 8.83, 10.03, 65.47, 58.82; all outside half widths.
// survey.t is spatial, not indexed by building. No trunk centers inside.
// Colors and massing guided by both orthos; roof profiles, openings, storeys
// and trim are estimates, not measured facade details. Preserve b heights.
const sites = [
  [230,[-15553,4722,-15575,4663,-15615,4677,-15593,4737],116.37257306,39.90976723,46,130],
  [315,[-16794,4453,-16847,4451,-16848,4472,-16795,4475],116.37112656,39.90998073,42,208],
  [354,[-18131,3557,-18201,3579,-18180,3650,-18109,3628],116.36956584,39.91075454,54,148],
  [395,[-18563,2049,-19157,2031,-19172,2498,-18335,2525,-18330,2360,-18224,2363,-18207,1826,-18555,1815],116.36897835,39.91200202,205,215],
  [426,[-17416,193,-17415,100,-17507,99,-17507,192],116.37037749,39.91386859,58,102],
  [503,[-17089,44,-17164,35,-17176,139,-17101,148],116.37076199,39.91391759,63,195]
]
const rings=sites.map(([,r])=>Array.from({length:r.length/2},(_,i)=>[r[2*i]/10,-r[2*i+1]/10]))
export const bounds=rings.map(r=>r.map(([x,y])=>[116.3908+x/85500,39.914+y/111034]))
export const views=Object.fromEntries(sites.map(([id,,x,y,d,a])=>[
  `xs3b${id}`,[id===395?'洵贝勒府':`西单街巷 · ${id}`,'西城区','西单',x,y,d,a,47,id===395?12:2]
]))
export const modeled=sites.map(([id])=>[`xs3b${id}`,[id===395?920931586:`gardens7/-2_0/${id}`]])

const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
export function draw(shop){
  const wall=(p,z,h,c)=>shop.wall('plain',p,z,h,c,'building')
  const deck=(p,z,c)=>shop.horizontal('plain',p,z,c,'roof')
  const slope=(c,...q)=>shop.face('plain',q,c,'roof')
  function strip(p,i,u,v,z,h,c,d=.035){
    const a=p[i],b=p[(i+1)%p.length],x=b[0]-a[0],y=b[1]-a[1],s=d/Math.hypot(x,y)
    const at=t=>[a[0]+x*t+y*s,a[1]+y*t-x*s,z]
    shop.band('plain',at(u),at(v),h,c,'building')
  }
  {
    // 230: separate by 2.3 m from both 231/232. Strong summer SE break
    // (125 vs 77), winter muted. Short-end entrance, longitudinal ridge.
    const p=rings[0], [a,b,c,d]=p.map(q=>[...q,3.74])
    wall(p,0,.46,0x756964);wall(p,.46,3.11,0xb59e8d);wall(p,3.57,.17,0x735e54)
    const n=[...mix(p[1],p[2],.5),4.6],s=[...mix(p[0],p[3],.5),4.6]
    slope(0x9a8f86,a,b,n,s);slope(0x807871,c,d,s,n)
    shop.face('plain',[b,c,n],0xac9381,'building');shop.face('plain',[d,a,s],0xb59e8d,'building')
    strip(p,3,.35,.66,0,2.45,0x584337)
    for(const t of [.11,.58])strip(p,0,t,t+.27,1.04,1.57,0x4b5758)
  }
  {
    // 315: isolated narrow strip, weak long edges both seasons. Keep the
    // 2.1–2.2 m depth; single fall with high north light, no annex.
    const p=rings[1], [a,b,c,d]=p.map(q=>[...q,4.04])
    wall(p,0,3.84,0xa9afa7);wall(p,3.84,.2,0x566362)
    const A=[...p[0],4.6],B=[...p[1],4.6]
    slope(0x798888,A,B,c,d)
    for(const q of [[a,b,B,A],[b,c,B],[d,a,A]])shop.face('plain',q,0x89938c,'building')
    strip(p,0,.08,.92,2.94,.55,0x43585b);strip(p,2,.08,.43,0,2.78,0x666d69)
    for(const t of [.54,.75])strip(p,2,t,t+.16,1.36,1.27,0x45595c)
  }
  {
    // 354: 0.3 m gap to 353. Winter uniformly dark; summer cool grey.
    // Keep the close side blind, with a shallow four-way cap.
    const p=rings[2],peak=[...mix(p[0],p[2],.5),4.6]
    wall(p,0,.68,0x676768);wall(p,.68,2.83,0xb4aea4);wall(p,3.51,.21,0x56585b)
    ;[0x72767d,0x636871,0x888b90,0x7a818a].forEach((c,i)=>slope(c,[...p[i],3.72],[...p[(i+1)%4],3.72],peak))
    strip(p,2,.38,.62,0,2.63,0x503d36)
    for(const u of [.08,.68]){
      strip(p,2,u,u+.24,.96,1.64,0x505f66)
      strip(p,2,u+.11,u+.13,.96,1.64,0xb6a996,.06)
    }
  }
  {
    // 395: retain the exact double return, including the NE extension.
    // Mixed cover (survey 42); 24.1 is the database estimate, not evidence
    // for a historic reconstruction. Lower dark S belt, raised bright W
    // strip and central patch (ortho px 354–374 / 444–464), all one mass.
    const p=rings[3]
    wall(p,0,1.2,0x726e65);wall(p,1.2,19.5,0xaba799);wall(p,20.7,.5,0x696c66);deck(p,21.2,0x626c66)
    const at=(u,v)=>[p[1][0]+u+.032*v,p[1][1]-.032*u+v]
    function step(q,h,c){
      const r=q.map(([u,v])=>at(u,v))
      wall(r,21.2,h,0x878a80);deck(r,21.2+h,c)
    }
    step([[2,-6],[2,-17],[34,-17],[34,-9],[22,-9],[22,-6]],1.56,0x898d84)
    step([[40,-18],[40,-29],[57,-29],[57,-18]],2.9,0x93938a)
    step([[62,20],[62,9],[79,9],[79,4],[90,4],[90,20]],1.05,0x79827a)
    for(const [i,count] of [[0,13],[1,10],[2,19],[3,3],[4,2],[5,12],[6,7],[7,5]]){
      for(const z of [1.45,5.62,9.44,13.26,17.08]){
        for(let k=0;k<count;k++){
          if(i===2 && z<2 && k>=8 && k<=10)continue
          strip(p,i,(k+.2)/count,(k+.8)/count,z,z<2?2.31:1.97,i===1?0x475253:0x505d5b)
        }
        if(i===1||i===2||i===5)strip(p,i,.008,.992,z+2.4,.19,0xc8bfac,.09)
      }
    }
    strip(p,2,.424,.576,0,4,0x3e4948)
    for(const t of [.46,.53])strip(p,2,t,t+.01,0,4,0x978573,.09)
    strip(p,2,.408,.592,4,.46,0x746659,.16)
  }
  {
    // 426: survey green 73, planting covers only 3.7%; 1.1 m to 425.
    // North edge brighter in both seasons. Inferred stepped north monitor.
    const p=rings[4], at=(u,v)=>mix(mix(p[2],p[1],u),mix(p[3],p[0],u),v)
    wall(p,0,3.52,0x999a89);wall(p,3.52,.25,0x565f58);deck(p,3.77,0x646c63)
    const q=[at(.88,.37),at(.88,.08),at(.13,.08),at(.13,.37)]
    wall(q,3.77,.83,0x81887e);deck(q,4.6,0x95998c);strip(q,1,.06,.94,3.9,.45,0x47575a)
    strip(p,0,.13,.36,0,2.7,0x554d41)
    for(const t of [.47,.7])strip(p,0,t,t+.18,1.1,1.65,0x45585a)
    strip(p,3,.16,.83,1.72,.85,0x52615c)
  }
  {
    // 503: green 100; no mapped green polygon or trunk, 4.2% planting.
    // Obscured, so muted hip, short ridge and sparse recessed-looking bays.
    const p=rings[5], [a,b,c,d]=p.map(q=>[...q,3.43])
    const n=[...mix(mix(p[0],p[1],.5),mix(p[3],p[2],.5),.32),4.6]
    const s=[...mix(mix(p[0],p[1],.5),mix(p[3],p[2],.5),.68),4.6]
    wall(p,0,.55,0x676a61);wall(p,.55,2.69,0xaaa795);wall(p,3.24,.19,0x534f44)
    slope(0x747d74,a,b,n);slope(0x59655d,b,c,s,n);slope(0x69766a,c,d,s);slope(0x606e65,d,a,n,s)
    strip(p,2,.12,.34,0,2.44,0x504139);strip(p,2,.49,.88,.93,1.54,0x455653)
    for(const u of [.09,.38,.67]){
      strip(p,1,u,u+.2,.88,1.68,0x485855);strip(p,1,u-.02,u+.22,.77,.11,0xc5b8a0,.08)
    }
  }
}
