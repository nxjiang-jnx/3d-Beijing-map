// gardens7/-2_0, © OpenStreetMap contributors. Six unassigned multiples of 8;
// all single rings. Keep the original mesh (no bounds or registration) for:
// 232: untagged 4.6 m estimate, winter edge contrasts <=1, no corresponding
//      four-sided break in summer; a separate roof is uncertain.
// 384: untagged 4.6 m estimate, summer south break only, winter nearly uniform
//      across both long edges; cannot distinguish a building from paving.
// Ortho samples (summer/winter): [4096+x_dm/5,z_dm/5]. Heights are estimates;
// relief, obscured edges, floors, openings and finishes below are inferred.
const rings = [
  [[-15330,668],[-15640,654],[-15647,790],[-15337,805]],
  [[-15571,4399],[-15508,4393],[-15514,4319],[-15578,4325]],
  [[-18217,3126],[-18281,3127],[-18279,3275],[-18215,3274]],
  [[-19237,2018],[-19525,2025],[-19502,3008],[-19483,3792],[-18361,3768],[-18369,3136],[-19216,3153]]
].map(r=>r.map(([x,z])=>[x/10,-z/10]))

export const bounds = rings.map(r=>r.map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))
export const views = {
  xm0b80:['西单街巷 · 80','西城区','西单',116.37268502,39.91334321,107,334,46,9],
  xm0b224:['西单街巷 · 224','西城区','西单',116.37262133,39.91007426,61,321,49,3],
  xm0b352:['西单街巷 · 352','西城区','西单',116.36945731,39.91111755,72,298,47,3],
  xm0b360:['西单商场','西城区','西单',116.36850076,39.91112746,365,34,49,15]
}
export const modeled = [
  ['xm0b80',[257210433]],
  ['xm0b224',['gardens7/-2_0/224']],
  ['xm0b352',['gardens7/-2_0/352']],
  ['xm0b360',[521039235]]
]

const lerp = (a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
export function draw(shop){
  const wall=(p,z,h,c)=>shop.wall('plain',p,z,h,c,'building')
  const deck=(p,z,c)=>shop.horizontal('plain',p,z,c,'roof')
  function lift(p,z,top,side,cap){
    shop.wall('plain',p,z,top-z,side,'roof')
    deck(p,top,cap)
  }
  // Edge fractions; positive offset faces out of the CCW footprint.
  function panel(p,i,u,v,z,h,c,d=.035){
    const a=p[i],b=p[(i+1)%p.length],x=b[0]-a[0],y=b[1]-a[1],s=d/Math.hypot(x,y)
    const at=t=>[a[0]+t*x+s*y,a[1]+t*y-s*x,z]
    shop.band('plain',at(u),at(v),h,c,'building')
  }
  {
    // 80, building=yes. Bright northern third (L 134/164); the summer
    // southeast light patch disappears in winter, so no extra pavilion.
    const p=rings[0]
    const at=(u,v)=>lerp(lerp(p[1],p[0],u),lerp(p[2],p[3],u),v)
    wall(p,0,1,0x766e64)
    wall(p,1,16.9,0xc1b6a5)
    lift(p,17.9,18.2,0x847e73,0x687c76)
    lift([at(.04,.32),at(.73,.32),at(.73,.24),at(.96,.24),at(.96,.04),at(.04,.04)],18.2,19.3,0x898c87,0xb3b6ac)
    for(const z of [1.2,4.9,8.4,11.9,15.4]){
      for(const t of [.06,.16,.26,.36,.46,.56,.66,.76,.86]){
        if(z>2 || t!==.46)panel(p,2,t,t+.072,z,1.85,0x465761)
        panel(p,0,t,t+.06,z+.2,1.47,0x526062)
      }
      panel(p,1,.19,.34,z,.94,0x525657)
      panel(p,3,.42,.72,z,1.8,0x485d65)
      panel(p,2,.02,.98,z+1.9,.19,0xe1d6c4,.1)
    }
    panel(p,2,.45,.545,0,2.87,0x433f39)
  }
  {
    // 224, unlabelled. Both seasons show the same displaced bright cap
    // (north L 194/190); keep the surveyed base, not the image offset.
    const p=rings[1],a=lerp(p[0],p[3],.68),b=lerp(p[1],p[2],.68)
    wall(p,0,3.72,0xb49e8c)
    deck([p[0],p[1],b,a],3.91,0x998a82)
    for(const [x,y] of [[a,p[0]],[p[0],p[1]],[p[1],b]])
      shop.band('plain',[...x,3.72],[...y,3.72],.19,0x695850,'roof')
    deck([a,b,p[2],p[3]],4.6,0xcac2b7)
    for(const [x,y] of [[a,b],[b,p[2]],[p[2],p[3]],[p[3],a]]){
      const start=x===a?3.91:3.72
      shop.band('plain',[...x,start],[...y,start],4.6-start,0x87766a,'roof')
    }
    panel(p,0,.12,.36,0,2.5,0x60473b)
    panel(p,0,.45,.89,.82,1.68,0x4d5857)
    panel(p,1,.16,.81,2.25,.61,0x62696a)
  }
  {
    // 352, unlabelled. South and east breaks in both seasons, narrow
    // winter central dark run. Infer a shallow valley, not a yard.
    const p=rings[2],a=lerp(p[0],p[1],.44),b=lerp(p[3],p[2],.44)
    wall(p,0,4.12,0xaaa395)
    const A=[...a,4.12],B=[...b,4.12],top=p.map(q=>[...q,4.6])
    const plane=(q,c)=>shop.face('plain',q,c,'roof')
    plane([top[0],A,B,top[3]],0x777775)
    plane([A,top[1],top[2],B],0x898782)
    for(const i of [1,3])panel(p,i,0,1,4.12,.48,0x655c53,0)
    for(const [i,m] of [[0,A],[2,B]]){
      plane([[...p[i],4.12],m,top[i]],0x73685f)
      plane([m,[...p[i+1],4.12],top[i+1]],0x73685f)
    }
    for(const t of [.08,.31,.54])panel(p,3,t,t+.17,1.36,1.42,0x435051)
    panel(p,3,.79,.91,0,2.78,0x5c4d41)
    panel(p,2,.15,.84,.12,2.96,0x746e64)
  }
  {
    // 360, commercial. Preserve the west alignment kink and the full NE
    // recess. Summer has a light elbow and darker east end; winter confirms
    // two light stretches on the north arm, but shadows obscure the return.
    const p=rings[3]
    wall(p,0,.55,0x625853)
    wall(p,.55,5.15,0x948477)
    wall(p,5.7,18.9,0xc3b7a4)
    wall(p,24.6,1,0x89786b)
    deck(p,25.6,0x88837b)
    // Metres east and south from NW in the skew axes of the original lot.
    const pt=(u,v)=>[-1952.5+u+.0235*v,-202.5-v+.022*u]
    const rect=(l,r,n,s)=>[pt(l,s),pt(r,s),pt(r,n),pt(l,n)]
    lift(rect(3,26,4,30),25.6,27.15,0x776f67,0x9a948f)
    lift(rect(11,25,9,23),27.15,28.3,0x8e8479,0xb1aba4)
    lift(rect(9,27,33,60),25.6,27.4,0xa29686,0xc2bbb1)
    lift(rect(13,26,63,73),25.6,26.75,0x776f63,0x958d83)
    lift([pt(11,169),pt(67,169),pt(67,118),pt(27,118),pt(27,76),pt(11,76)],25.6,27.6,0xada394,0xc9c4b8)
    lift(rect(69,109,116,172),25.6,26.2,0x746963,0x918985)
    for(const v of [124,139,154]){
      lift(rect(77,88,v,v+9),26.2,27.8,0x645d57,0x7b7874)
      lift(rect(91,102,v+2,v+9),26.2,27.2,0x777368,0xb2aea6)
    }
    // Street display bays and deep upper sign panels, no invented text.
    for(const [i,count] of [[1,12],[2,9],[3,14]]){
      for(let j=0;j<count;j++){
        const l=(j+.06)/count,r=(j+.94)/count
        const entry=(i===1&&j===6)||(i===2&&j===7)||(i===3&&j===4)
        panel(p,i,l,r,entry?0:.55,entry?4.7:4.15,entry?0x283d43:0x465558)
        panel(p,i,l,r,6.5,14.9,0xab9987)
        panel(p,i,l+.015,r-.015,7.2,13.4,0x786960,.08)
        if(entry)panel(p,i,l,r,4.7,.87,0xac4939,.42)
      }
      panel(p,i,0,1,5.7,.48,0xdecfb4,.12)
      panel(p,i,0,1,22,1.57,0x624b42)
    }
    for(const i of [0,4,5,6]){
      for(const z of [2,7,11,15,19,23])panel(p,i,.08,.92,z,1.16,0x576263)
      const bays=[6,0,0,0,12,17,22][i]
      for(let j=1;j<bays;j++)panel(p,i,(j-.07)/bays,(j+.07)/bays,1,23.6,0xd1c5b3,.09)
    }
  }
}
