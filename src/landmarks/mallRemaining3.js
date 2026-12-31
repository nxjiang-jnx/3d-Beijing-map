// 西单 1_-4_0 · gardens7/-2_0 © OpenStreetMap contributors (ODbL)
// 81 unassigned, 12 in residue 3; all twelve have one outer ring, no holes.
// Keep base mesh only (index: estimated metres / source code):
// 315:4.6/4 long sides indistinct both dates; 387:4.6/4 June stripe but
// winter L nearly constant 65–71; 427:4.6/4 three pixels wide, one edge only.
// 395:24.1/2 洵贝勒府 (920931586) flag 4: mixed small roofs/open patches,
// not evidence for a single 5055 m² mass. 499:4.6/4 flag 4: canopy at tile seam.
// Ortho summer/winter 1_-2_0 at (4096+x_dm/5,z_dm/5). Use tonal breaks,
// not displaced roof outlines. Heights are estimates, not floor surveys.
// All openings, occluded surfaces, roof relief and material choices inferred.
const rings = [
  [-16032,624,-16268,612,-16276,754,-16039,767], // 43 yes 22.5/2
  [-15719,4567,-15778,4589,-15756,4649,-15696,4626], // 227 4.6/4
  [-16956,4521,-17379,4540,-17374,4645,-16951,4627], // 307 18.3/2
  [-17934,2854,-18092,2847,-18089,2773,-17952,2779,-17949,2716,-18139,2707,-18148,2898,-17936,2907], // 347 13.6/2
  [-20508,3540,-20574,3541,-20572,3759,-20097,3756,-20098,3617,-20507,3620], // 363 yes 28.8/2
  [-18956,135,-18948,79,-19076,60,-19076,31,-19172,31,-19172,66,-19177,103], // 379 4.2/3
  [-18050,1838,-18031,1964,-17968,1954,-17987,1829] // 403 4.6/4
].map(raw=>Array.from({length:raw.length/2},(_,i)=>[raw[2*i]/10,-raw[2*i+1]/10]))

export const bounds = rings.map(p=>p.map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))
export const views = {
  xm3b43:['西单街巷 · 43','西城区','西单',116.3719069,39.9133792,98,325,46,10],
  xm3b227:['西单街巷 · 227','西城区','西单',116.3723938,39.90985001,52,340,52,3],
  xm3b307:['西单街巷 · 307','西城区','西单',116.37072433,39.90987226,122,345,44,9],
  xm3b347:['西单街巷 · 347','西城区','西单',116.36961287,39.9114715,93,294,54,6],
  xm3b363:['西单街巷 · 363','西城区','西单',116.36699883,39.9106857,145,322,48,13],
  xm3b379:['西单街巷 · 379','西城区','西单',116.36849591,39.91392453,74,350,48,3],
  xm3b403:['西单街巷 · 403','西城区','西单',116.36973684,39.91229214,62,304,50,3]
}
export const modeled = [
  ['xm3b43',[257210431]],
  ['xm3b227',['gardens7/-2_0/227']],
  ['xm3b307',['gardens7/-2_0/307']],
  ['xm3b347',['gardens7/-2_0/347']],
  ['xm3b363',[920931588]],
  ['xm3b379',['gardens7/-2_0/379']],
  ['xm3b403',['gardens7/-2_0/403']]
]

const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
function patch([a,b,c,d],u,v,s,t){
  const at=(x,y)=>mix(mix(a,b,x),mix(d,c,x),y)
  return [at(u,s),at(v,s),at(v,t),at(u,t)]
}

export function draw(shop){
  const wall=(p,z,h,c)=>shop.wall('plain',p,z,h,c,'building')
  const cap=(p,z,h,c,top)=>{
    shop.wall('plain',p,z,h,c,'roof')
    shop.horizontal('plain',p,z+h,top,'roof')
  }
  function panel(p,i,a,b,z,h,c,d=.035){
    const A=p[i],B=p[(i+1)%p.length],x=B[0]-A[0],y=B[1]-A[1],k=d/Math.hypot(x,y)
    const at=t=>[A[0]+x*t+y*k,A[1]+y*t-x*k,z]
    shop.band('plain',at(a),at(b),h,c,'building')
  }
  { // 43: northern light field (L129/178), southeast return, dark SW.
    const p=rings[0]
    wall(p,0,3.8,0x827c71)
    wall(p,3.8,17.4,0xbab4a6)
    cap(p,21.2,.42,0x686158,0x707c7c)
    cap(patch(p,.09,.95,.06,.48),21.62,.58,0x848a88,0x9ba59f)
    cap(patch(p,.06,.31,.51,.83),21.62,.88,0x727e80,0x8f9999)
    panel(p,2,.64,.81,0,3.22,0x334950)
    panel(p,2,.56,.89,3.22,.31,0xd4cabe,.16)
    panel(p,3,.34,.53,1,18.9,0x51676e)
    for(const z of [4.65,8.1,11.55,15,18.45]){
      for(const a of [.055,.21,.365,.52,.675,.83])panel(p,2,a,a+.108,z,1.91,0x465e68)
      panel(p,3,.61,.88,z,1.65,0x4b6167)
      panel(p,0,.08,.44,z,1.54,0x5a6b70)
      panel(p,0,.55,.92,z,1.54,0x5a6b70)
      panel(p,1,.39,.59,z+.32,1.28,0x5a6265)
    }
  }
  { // 227: rotated square, winter NE L85 to SW 178; off-centre fold.
    const p=rings[1], [a,b,c,d]=p
    wall(p,0,.44,0x696056)
    wall(p,.44,3.29,0xb39e86)
    const A=[...a,3.73],B=[...b,3.73],C=[...c,3.73],D=[...d,3.73]
    const l=[...mix(b,c,.59),4.6],r=[...mix(a,d,.59),4.6]
    shop.quad('plain',[A,B,l,r],0x727777,'roof')
    shop.quad('plain',[r,l,C,D],0x97938a,'roof')
    shop.face('plain',[B,C,l],0xa39984,'building')
    shop.face('plain',[D,A,r],0xa39984,'building')
    panel(p,2,.13,.37,0,2.46,0x614a3e)
    panel(p,2,.49,.88,.81,1.59,0x43585b)
    panel(p,3,.28,.66,1.72,.81,0x635d55)
  }
  { // 307: long pale northern lip, central terrace, darker east end.
    const p=rings[2]
    wall(p,0,16.95,0xbba899)
    cap(p,16.95,.37,0x88726a,0x998780)
    cap(patch(p,.19,.92,.04,.16),17.32,.24,0x95847a,0xb5afa1)
    for(const a of [.172,.47,.769]){
      cap(patch(p,a,a+.084,.24,.59),17.32,.98,0x827773,0xb4a89b)
      panel(p,0,a,a+.084,.1,16.7,0x99887e)
      panel(p,0,a+.017,a+.067,0,2.45,0x504744,.07)
    }
    for(let k=0;k<6;k++){
      const z=.78+k*2.81
      for(const a of [.05,.143,.236,.36,.453,.546,.67,.763,.856]){
        panel(p,2,a,a+.069,z,1.61,0x515d60)
        panel(p,2,a-.006,a+.075,z-.16,.16,0xdfc8b1,.09)
      }
      for(const a of [.04,.107,.28,.37,.59,.68,.88])panel(p,0,a,a+.046,z+.23,1.37,0x50595b)
      panel(p,1,.52,.68,z,1.55,0x625956)
    }
  }
  { // 347: keep eastern recess open. West return L142/132, south edge 117/89.
    const p=rings[3]
    wall(p,0,.65,0x68655e)
    wall(p,.65,11.62,0xb7ac98)
    cap(p,12.27,.33,0x726860,0x777875)
    cap([[-1813,-271.6],[-1813.76,-289],[-1810.36,-289.1],[-1809.62,-271.8]],12.6,1,0x92877b,0xa09b90)
    cap(patch([p[2],p[3],p[4],p[5]],.12,.91,.1,.8),12.6,.47,0x867f72,0x948e86)
    cap(patch([p[6],p[7],p[0],p[1]],.34,.9,.15,.85),12.6,.28,0x635f59,0x88837c)
    panel(p,1,.24,.7,0,2.69,0x594639)
    for(const z of [.87,3.92,6.97,10.02]){
      for(const a of [.1,.34,.58,.82])panel(p,6,a,a+.115,z,1.59,0x505958)
      for(const a of [.07,.38,.69]){
        panel(p,5,a,a+.21,z+.26,1.33,0x536261)
        panel(p,2,a,a+.18,z,1.6,0x615f57)
      }
      panel(p,0,.09,.87,z+.24,1.31,0x586467)
      panel(p,4,.13,.55,z,1.67,0x555954)
      panel(p,7,.23,.74,z,1.48,0x574f47)
    }
  }
  { // 363: west stub beyond x=-2048 has no pixels in this ortho tile;
    // retain mapped L, infer that return. Main bright run L178/187.
    const p=rings[4]
    wall(p,0,4.17,0x706f6c)
    wall(p,4.17,22.73,0xc2c2b9)
    cap(p,26.9,.52,0x808587,0x939da2)
    cap([[-2049.7,-362.7],[-2049.6,-370.4],[-2014,-370.1],[-2014,-362.5]],27.42,.86,0x99a3a8,0xbac0bf)
    cap([[-2056,-355],[-2056,-374],[-2052,-374],[-2052,-355]],27.42,1.38,0x848d92,0x9da3a4)
    panel(p,2,.06,.94,.55,2.98,0x425660)
    panel(p,2,.7,.84,0,3.59,0x32454e,.09)
    panel(p,2,.65,.88,3.59,.33,0xb2b1a6,.17)
    panel(p,1,.16,.33,1,24.8,0x516471)
    for(const z of [4.96,8.16,11.36,14.56,17.76,20.96,24.16]){
      for(const a of [.05,.28,.51,.74]){
        panel(p,2,a,a+.194,z,1.93,0x526672)
        for(const d of [.048,.097,.146])panel(p,2,a+d,a+d+.004,z,1.93,0xbebfbc,.06)
      }
      panel(p,3,.12,.37,z,1.91,0x4f6370)
      panel(p,3,.46,.88,z,1.91,0x4f6370)
      for(const a of [.06,.22,.38,.54,.7,.86])panel(p,4,a,a+.092,z+.1,1.75,0x586b75)
    }
  }
  { // 379: oblique south eave, brighter north-west step in winter.
    const p=rings[5]
    wall(p,0,.32,0x53534d)
    wall(p,.32,3.21,0xa69580)
    cap(p,3.53,.26,0x655954,0x88827b)
    cap([[-1916.8,-3.6],[-1916.8,-8.6],[-1908.1,-9.78],[-1908.1,-3.6]],3.79,.41,0x777165,0x99958a)
    cap(patch([p[0],p[1],p[2],mix(p[0],p[6],.58)],.12,.88,.09,.92),3.79,.19,0x615958,0x918983)
    panel(p,6,.08,.28,.77,1.6,0x4d5856)
    panel(p,6,.34,.44,0,2.56,0x534235)
    panel(p,6,.51,.93,.46,2.04,0x535d5e)
    panel(p,6,.31,.95,2.57,.47,0x7e493b,.12)
    panel(p,3,.13,.45,1.45,.94,0x5b5a54)
    panel(p,0,.21,.52,.94,1.53,0x414c50)
  }
  { // 403: bright north bay (L180/184), transverse dark break, narrow light seam.
    const p=rings[6]
    wall(p,0,3.56,0xb1a494)
    cap(p,3.56,.24,0x615c54,0x726d66)
    cap(patch(p,.02,.37,.035,.965),3.8,.8,0x939389,0xb7b5a9)
    cap(patch(p,.45,.95,.06,.94),3.8,.36,0x7b7569,0x898577)
    cap(patch(p,.49,.55,.08,.92),4.16,.14,0x77756f,0xbcb6a6)
    panel(p,0,.06,.31,.75,1.96,0x505e63)
    panel(p,0,.44,.59,0,2.45,0x644938)
    panel(p,0,.66,.88,1.25,1.2,0x545855)
    panel(p,1,.2,.83,1.02,1.36,0x424f55)
    panel(p,2,.17,.58,2.03,.65,0x595653)
  }
}
