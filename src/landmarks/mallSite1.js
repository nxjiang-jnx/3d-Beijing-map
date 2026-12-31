// gardens7 -2_0.b indices. Decimetres -> image pixels ((x+20480)/5,y/5),
// workshop metres (x/10,-y/10). Comments give summer/winter edge thirds
// (RGB mean, 0.5–1.5 m inside). Shade is not proof of a material or level.
// Only 392 has an OSM name. All elevations, roof seams and entries inferred.
export const ids = [45,231,317,330,343,357,392,408,429,502]

export function replace(shop,row) {
  const [id,h,,,,,clear,,raw] = row
  if (!ids.includes(id)) return false
  const p = []
  for (let i=0;i<raw.length;i+=2) p.push([raw[i]/10,-raw[i+1]/10])
  const wall = (z,top,color,kind='building') => shop.wall('plain',p,z,top-z,color,kind)
  const mix = (a,b,t) => a.map((x,i)=>x+(b[i]-x)*t)
  // A single roof panel between two cuts across the original quadrilateral.
  function panel(a,b,color,start=0) {
    const [A,B,C,D] = p.map((_,i)=>p[(start+i)%4])
    shop.horizontal('plain',[mix(A,D,a),mix(B,C,a),mix(B,C,b),mix(A,D,b)],h,color,'roof')
  }
  // Along-edge distances in metres, measured in stored winding order.
  function strip(i,l,r,z,top,color,d=.035) {
    if (clear[i]!=='1') return
    const [x,n]=p[i], [X,N]=p[(i+1)%p.length]
    const len=Math.hypot(X-x,N-n), u=(X-x)/len, v=(N-n)/len
    const at=t=>[x+t*u+d*v,n+t*v-d*u,z]
    shop.band('plain',at(l),at(r),top-z,color,'building')
  }
  const glass=0x425358, iron=0x494644, stone=0xcac1ad
  switch (id) {
    case 45: // e1 169/170/119 vs 158/164/128; darker southern apron
      wall(0,.48,0x81786f)
      wall(.48,4.5,0xc9b59f)
      wall(4.5,5.94,0xdacbb6)
      wall(5.94,h,0x856f60,'roof')
      panel(0,.69,0xb6aa9c)
      panel(.69,.75,0x998e80)
      panel(.75,1,0x8d8378)
      for (const t of [1,6,11,16,26,31,36,41]) {
        strip(2,t,t+3.9,.65,3.85,glass)
        strip(2,t,t+3.9,4.82,5.58,0x697576)
      }
      strip(2,20.6,25.4,0,4.1,iron)
      strip(2,22.89,23.11,0,4.1,stone,.08)
      strip(2,19.8,26.2,4.1,4.48,0x805541,.26)
      for (const t of [1,5.2,9.4,13.6]) strip(1,t,t+2.7,1,3.7,glass)
      for (let t=2;t<44;t+=4) strip(0,t,t+1.6,3.2,4.1,glass)
      break
    case 231: // e1 winter 76/115/170, summer almost even
      wall(0,3.65,0xb6ac98)
      wall(3.65,h,0x697372,'roof')
      panel(0,.36,0x778283)
      panel(.36,1,0x939d99)
      strip(0,.38,2.05,0,2.82,0x493f35)
      strip(0,2.52,5.93,.87,2.82,glass)
      strip(0,.24,6.05,2.82,3.04,0x715d49,.16)
      strip(3,1.4,4.7,2.2,3.17,0x526864)
      break
    case 317: // e0 117/126/130 vs 147/164/173, e2 darker east
      wall(0,3.9,0x968b79)
      wall(3.9,14.96,0xcec3af)
      wall(14.96,h,0x737d76,'roof')
      panel(0,.28,0x889892)
      panel(.28,.81,0x617a70)
      panel(.81,1,0x566d65)
      for (const i of [0,2]) {
        for (let j=0;j<24;j++) {
          const t=1.1+4.25*j
          for (const z of [4.8,8.35,11.9]) strip(i,t,t+2.8,z,z+2.07,glass)
          if (i===2 && [3,11,19].includes(j)) {
            strip(i,t-.3,t+3.1,0,3.1,iron)
            strip(i,t-.65,t+3.45,3.1,3.42,stone,.21)
            strip(i,t+1,t+1.8,3.9,14.96,0x75695c,.09)
          } else strip(i,t,t+2.3,1,2.88,glass)
        }
      }
      for (const i of [1,3]) strip(i,4.8,6.6,2.2,13.8,0x66706b)
      break
    case 330: // e1 winter 65/65/68, shadow extends over south end
      wall(0,.72,0x726d64)
      wall(.72,4.18,0xb5a694)
      wall(4.18,h,0x4c514e,'roof')
      panel(0,.63,0x707772,3)
      panel(.63,1,0x555d58,3)
      strip(1,.54,4.94,.55,3.35,glass)
      for (const x of [2,3.5]) strip(1,x,x+.11,.55,3.35,stone,.06)
      strip(1,5.52,7.83,0,3.35,iron)
      strip(1,.29,8.11,3.35,3.74,0x785337,.19)
      for (const t of [1.7,5.8]) strip(2,t,t+2.95,1.4,3.04,glass)
      break
    case 343: // e1 summer 147/183/129; winter north end stays dark
      wall(0,3.24,0xaca595)
      wall(3.24,4.39,0xccc3b0)
      wall(4.39,h,0x646963,'roof')
      panel(0,.34,0x89958d)
      panel(.34,.66,0x9fa69c)
      panel(.66,1,0x727d77)
      strip(0,1.35,5.97,0,3.08,0x60584e)
      strip(0,3.57,3.74,0,3.08,0x998b77,.07)
      for (const t of [.9,4.3,7.7,11.1]) strip(1,t,t+2.64,1.66,2.96,glass)
      strip(3,2.4,13.8,3.43,4.01,0x526261)
      break
    case 357: // e1 186/157/84 vs 71/66/67: strong seasonal shade
      wall(0,4.54,0x776e60)
      wall(4.54,21.75,0xbeb5a6)
      wall(21.75,22.92,0x928d81)
      wall(22.92,h,0x555e5b,'roof')
      panel(0,.32,0x949b91)
      panel(.32,.65,0x77847d)
      panel(.65,1,0x596662)
      for (const i of [0,1,2,3]) {
        for (const x of [1.2,5.25,9.3,13.35]) {
          strip(i,x,x+2.95,4.54,21.75,0x877f73)
          for (const z of [5.15,8.55,11.95,15.35,18.75]) strip(i,x,x+2.95,z,z+2.42,0x394e53,.06)
          if (i!==1) strip(i,x,x+2.95,.48,3.75,glass)
        }
      }
      strip(1,3.85,14.22,0,4,0x364448)
      for (const t of [6.3,8.95,11.6]) strip(1,t,t+.21,0,4,stone,.11)
      strip(1,3.25,14.82,4,4.45,0xb5a185,.32)
      break
    case 392: { // Galeries Lafayette. West e9 67/65/89 vs 73/74/89.
      wall(0,6.1,0x574e46)
      wall(6.1,27.9,0xcec6b6)
      wall(27.9,29.42,0xb4aa99)
      wall(29.42,h,0x716c64,'roof')
      shop.horizontal('plain',p,h,0x909288,'roof')
      // Fold the screen around both chamfers; leave the stepped service side solid.
      for (const [i,L,count] of [[9,83,16],[8,4.71,1],[7,4.23,1],[6,112.9,20],[0,79.6,14]]) {
        const step=L/count
        strip(i,.04,L-.04,5.6,6.1,0x998165,.2)
        for (let j=0;j<count;j++) {
          const x=j*step
          const gate=(i===9 && [6,7,8].includes(j)) || (i===6 && [16,17].includes(j)) || (i===0 && j===4)
          strip(i,x+.2,x+step-.2,gate?0:.44,5.46,gate?0x243238:glass)
          strip(i,x+step/2-.07,x+step/2+.07,0,5.46,0x968673,.08)
          if (gate) strip(i,x,x+step,5,5.57,0xc1a37c,.42)
          if (i>=7 || (i===6 && j>=14) || (i===0 && j<4)) {
            strip(i,x+.06,x+step-.06,6.1,27.9,0x423e3b)
            for (const f of [.12,.38,.64,.9]) strip(i,x+step*f-.11,x+step*f+.11,6.1,27.9,0x736354,.15)
          } else {
            strip(i,x+.09,x+.23,6.1,27.9,0xa59a89)
            strip(i,x+.33,x+step-.33,24.3,26.9,glass)
          }
        }
      }
      for (const x of [7,15,23,44,52]) strip(5,x,x+5.6,0,4.75,0x655e55)
      strip(4,2,28,3.3,4.8,glass)
      break
    }
    case 408: // e2 233/188/105 vs 210/152/98
      wall(0,4.3,0xcbb099)
      wall(4.3,5.14,0x996e56)
      wall(5.14,h,0x866859,'roof')
      panel(0,.29,0x9f897a,3)
      panel(.29,.72,0xc8ac98,3)
      panel(.72,1,0xd8c7b3,3)
      strip(3,4.67,10.08,0,3.77,0x433d38)
      strip(3,7.27,7.49,0,3.77,0xaa8969,.08)
      strip(3,4,10.75,3.78,4.26,0x765040,.24)
      for (const x of [.84,10.96]) strip(3,x,x+3,.92,3.38,glass)
      for (const x of [1,5.33,9.66]) strip(0,x,x+3.18,1.25,3.72,glass)
      break
    case 429: // e1 89/88/74 vs 101/128/81; narrow strip
      wall(0,3.51,0x898575)
      wall(3.51,h,0x515e56,'roof')
      panel(0,.33,0x505f56)
      panel(.33,1,0x576e61)
      strip(1,.41,2.45,0,2.86,iron)
      strip(1,2.76,9.62,.92,2.86,0x354749)
      for (const t of [5.02,7.31]) strip(1,t,t+.1,.92,2.86,stone,.07)
      strip(1,.1,9.94,2.86,3.48,0x655446,.14)
      strip(2,.66,3,1.4,2.68,glass)
      break
    case 502: // e1 129/105/- vs 115/88/-; north beyond tile, e0 shared
      wall(0,.36,0x787367)
      wall(.36,4.34,0xb4af9e)
      wall(4.34,h,0x59605c,'roof')
      panel(0,.16,0x999d91)
      panel(.16,1,0x707a72)
      strip(3,10.9,13.45,0,2.98,0x54463a)
      strip(3,10.55,13.8,2.98,3.23,0x877353,.17)
      for (const t of [1.23,4.22,7.21]) strip(3,t,t+1.97,1.12,2.96,glass)
      strip(1,2.4,7.45,2.14,3.31,0x596760)
      break
  }
  return true
}
