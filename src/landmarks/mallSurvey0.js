// gardens7/-2_0, height2020; road data © OpenStreetMap contributors.
// All six survey.a OSM matches null. No shared walls or polygon overlaps.
// Leave 306 in the base layer: survey.check, [84,102,91,72]. Its 33.8 x 3.2 m
// strip comes within 2.93 m of 横二条 (217107637, width 7.5 m): 26.86 m²
// inside pavement. Summer/winter green strip, no clear independent east edge.
// The five disjoint rings and heights below are from b, not image tracings.
// Steps, finishes, storeys and all openings are inferred, not surveyed.
const rings = [
  [[-15894,3747],[-15935,3759],[-15926,3789],[-15886,3777]],
  [[-18056,3288],[-18115,3274],[-18122,3303],[-18063,3317]],
  [[-18990,440],[-18930,448],[-18922,389],[-18981,380]],
  [[-17443,1355],[-17591,1354],[-17592,1417],[-17444,1419]],
  [[-17910,249],[-17904,172],[-18319,140],[-18324,216]]
].map(r=>r.map(([x,z])=>[x/10,-z/10]))
export const bounds = rings.map(r=>r.map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))
export const views = {
  xs0b47:['西单街巷 · 47','西城区','西单',116.37219147,39.91060649,48,302,44,3],
  xs0b337:['西单街巷 · 337','西城区','西单',116.36964327,39.91103199,54,338,48,3],
  xs0b387:['西单街巷 · 387','西城区','西单',116.36862941,39.91362687,59,321,45,3],
  xs0b414:['西单街巷 · 414','西城区','西单',116.37031192,39.91275151,73,26,49,3],
  xs0b492:['西单街巷 · 492','西城区','西单',116.36961431,39.91382503,128,345,42,10]
}
export const modeled = [47,337,387,414,492].map(i=>[`xs0b${i}`,[`gardens7/-2_0/${i}`]])

const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
export function draw(shop){
  const wall=(p,z,h,c)=>shop.wall('plain',p,z,h,c,'building')
  function cap(p,z,top,side,c){
    shop.wall('plain',p,z,top-z,side,'roof')
    shop.horizontal('plain',p,top,c,'roof')
  }
  function face(p,i,u,v,z,h,c,d=.035){
    const a=p[i],b=p[(i+1)%4],x=b[0]-a[0],y=b[1]-a[1],s=d/Math.hypot(x,y)
    const at=t=>[a[0]+x*t+y*s,a[1]+y*t-x*s,z]
    shop.band('plain',at(u),at(v),h,c,'building')
  }
  {
    // 47: east edge L 75→125 / 69→105, brighter SE in both seasons.
    // Small offset raised corner over a blue-grey collar, clear of xm6b646.
    const p=rings[0],a=mix(p[0],p[1],.39),b=mix(p[3],p[2],.39)
    wall(p,0,.49,0x656560)
    wall(p,.49,3.33,0xaea99e)
    cap(p,3.82,4.04,0x495963,0x657984)
    cap([mix(p[0],p[3],.42),mix(a,b,.42),b,p[3]],4.04,4.6,0x809297,0xa2afb1)
    face(p,3,.18,.55,0,2.42,0x394952)
    face(p,2,.11,.65,1.16,1.27,0x485c64)
    face(p,2,.08,.68,1.04,.12,0xd9cdbb,.08)
    face(p,0,.45,.83,2.43,.52,0x53646b)
  }
  {
    // 337: north break in summer (176→146), weak in winter; keep 1.46 m
    // gap to 339. Long shallow raised north strip and paired south shutters.
    const p=rings[1],a=mix(p[0],p[3],.35),b=mix(p[1],p[2],.35)
    wall(p,0,3.91,0xb49c8c)
    cap(p,3.91,4.13,0x796861,0x857b7d)
    cap([p[0],p[1],b,a],4.13,4.6,0x998986,0xb8acab)
    for(const u of [.07,.53]){
      face(p,2,u,u+.4,.08,2.74,0x666766)
      for(const z of [.7,1.38,2.06])face(p,2,u,u+.4,z,.06,0x91928d,.06)
    }
    face(p,2,.035,.965,2.86,.23,0xd4c4b7,.1)
    face(p,3,.24,.68,1.73,.82,0x565a5b)
  }
  {
    // 387: summer south half 161–177 vs 129–140 north; winter nearly
    // uniform. Keep the west wall blind opposite 389 (0.55 m gap).
    const p=rings[2],a=mix(p[0],p[3],.53),b=mix(p[1],p[2],.53)
    wall(p,0,.65,0x897e72)
    wall(p,.65,3.18,0xd0c7b5)
    cap(p,3.83,4.08,0x797b7c,0x87898c)
    cap([p[0],p[1],b,a],4.08,4.6,0xb0a99c,0xbdbbb6)
    face(p,0,.37,.63,0,2.68,0x524b44)
    for(const u of [.07,.72])face(p,0,u,u+.21,1.02,1.66,0x536369)
    face(p,0,.29,.71,2.72,.22,0x918373,.13)
    for(const u of [.12,.41,.7])face(p,1,u,u+.17,1.54,1.14,0x56636a)
    face(p,2,.26,.74,2.41,.51,0x637175)
  }
  {
    // 414: survey green 70, winter east edge 69→80; distinct from
    // iw0394 and iw0415. Low western run with a narrow east end return.
    const p=rings[3],a=mix(p[0],p[1],.22),b=mix(p[3],p[2],.22)
    wall(p,0,.32,0x65635a)
    wall(p,.32,3.47,0xb9b2a0)
    cap(p,3.79,4.21,0x635f54,0x797f71)
    cap([p[0],a,b,p[3]],4.21,4.6,0x787666,0x939486)
    face(p,2,.79,.94,0,2.91,0x494c46)
    face(p,3,.22,.81,1.65,1.21,0x50615c)
    for(const u of [.045,.28,.515]){
      face(p,2,u,u+.17,.91,1.82,0x495957)
      face(p,2,u+.08,u+.09,.91,1.82,0xc1bba8,.06)
      face(p,0,1-u-.17,1-u,2.16,.63,0x616b63)
    }
    face(p,2,.02,.73,2.78,.18,0xe0d6bf,.12)
    face(p,1,.38,.6,0,2.35,0x695b4e)
  }
  {
    // 492: 41.6 m bar, survey green 70. Both seasons lighter at east
    // than centre in the south half. Five levels inferred from 19.4 m;
    // no west projection into the 0.49 m interval to 473.
    const p=rings[4],at=(u,v)=>mix(mix(p[3],p[0],u),mix(p[2],p[1],u),v)
    wall(p,0,4.1,0x897c70)
    wall(p,4.1,13.94,0xc6b9a5)
    cap(p,18.04,18.48,0x736f65,0x737972)
    cap([at(.79,.12),at(.96,.12),at(.96,.84),at(.79,.84)],18.48,19.4,0x918879,0xaaa99b)
    for(const z of [1.05,4.95,8.4,11.85,15.3]){
      for(let j=0;j<12;j++){
        const t=.023+j*.08
        if(j===9)continue
        face(p,3,t,t+.052,z,1.82,0x465964)
        face(p,1,1-t-.04,1-t,z+.29,1.29,0x556065)
      }
      face(p,3,.014,.727,z+1.86,.19,0xe6d9c1,.09)
      face(p,0,.32,.72,z+.25,1.44,0x526067)
    }
    face(p,3,.735,.805,0,3.23,0x353e42)
    face(p,3,.716,.825,3.28,.33,0xd1c4ae,.16)
    face(p,3,.75,.79,4.16,13.46,0x596b74)
    for(const z of [6,9.45,12.9,16.35])face(p,1,.21,.25,z,1.15,0x434f54)
  }
}
