// gardens7/-2_0.b (© OpenStreetMap contributors), ortho/{,winter/}1_-2_0.
// 像素 (4096+x/5,y/5)。注释为面内按像素数五等分的夏/冬 L 均值，默认西→东。
// 源轮廓及总高（含估高）不变；阴影不能证明高差，分层、屋面、门窗及材质均为推断。
export const ids = [177,305,322,336,348,382,401,415,494]

export function replace(shop,row){
  const [id,h,,[r,g,b],,,clear,,raw]=row
  if(!ids.includes(id)) return false
  const p=[], tone=(r<<16)|(g<<8)|b
  for(let i=0;i<raw.length;i+=2) p.push([raw[i]/10,-raw[i+1]/10])
  const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
  // 广州大厦只在北面四边形内插值，南侧折线完整保留。
  const at=(u,v)=>mix(mix(p[0],p[1],u),mix(p[p.length-1],p[2],u),v)
  const rect=(a,b,c,d)=>[at(a,c),at(b,c),at(b,d),at(a,d)]
  const wall=(lo,hi,color)=>shop.wall('plain',p,lo,hi-lo,color,'building')
  function cap(q,lo,hi,side,top=tone){
    shop.wall('plain',q,lo,hi-lo,side,'roof')
    shop.horizontal('plain',q,hi,top,'roof')
  }
  function band(i,a,b,z,height,color,offset=.035){
    if(clear[i]!=='1') return
    const A=p[i], B=p[(i+1)%p.length], dx=B[0]-A[0], dy=B[1]-A[1]
    const k=offset/Math.hypot(dx,dy)
    const pt=t=>[A[0]+dx*t+dy*k,A[1]+dy*t-dx*k,z]
    shop.band('plain',pt(a),pt(b),height,color,'building')
  }
  function panes(i,centers,w,z,height,color){
    for(const c of centers) band(i,c-w/2,c+w/2,z,height,color)
  }
  switch(id){
    case 177: // 135/78 135/75 135/80 123/80 121/80
      wall(0,.38,0x625e54)
      wall(.38,h-.41,0xb1a794)
      cap(p,h-.41,h-.24,0x394e4c)
      cap(rect(.04,.61,.06,.94),h-.24,h,0x596a65,0x738480)
      band(0,.66,.92,0,2.75,0x324341)
      panes(0,[.2,.45],.21,.72,2.03,0x516463)
      band(0,.06,.95,2.8,.29,0x854e3d,.12)
      band(3,.16,.78,1.9,.85,0x495952)
      break
    case 305: { // 广州大厦 146/129 176/131 145/124 160/148 173/146；南端157/112
      wall(0,.65,0x605851)
      wall(.65,4.9,0x958876)
      wall(4.9,5.35,0x635d56)
      wall(5.35,21.95,0xd0c5af)
      wall(21.95,23.06,0x918775)
      cap(p,23.06,23.4,0x625f58)
      cap(rect(.045,.21,.08,.67),23.4,24.09,0x817f78,0xb4b1a5)
      cap(rect(.605,.82,.11,.81),23.4,24.36,0x867f70,0xb5b2a8)
      cap(rect(.37,.56,.32,.59),23.4,h-.14,0x645f57,0x898577)
      for(const u of [.4,.46,.52]) cap(rect(u,u+.019,.36,.55),h-.14,h,0x686660,0x777469)
      band(5,.09,.91,0,4.12,0x30434b)
      band(5,.03,.97,4.13,.47,0xb59263,.25)
      for(const t of [.34,.66]) band(5,t-.012,t+.012,0,4.12,0xcdbea1,.08)
      for(const i of [2,3,4,6,7]) band(i,.09,.91,.76,3.19,0x45575a)
      for(const i of [0,1,8]){
        for(let j=0;j<10;j++) band(i,.023+j*.098,.095+j*.098,.87,3.12,0x495953)
      }
      for(let floor=0;floor<5;floor++){
        const z=6.03+3.29*floor
        for(const i of [0,1,8]){
          for(let j=0;j<14;j++){
            const t=.032+j*.067
            band(i,t,t+.045,z,1.92,0x4b5c62)
          }
          band(i,.021,.971,z+1.93,.13,0x948d80)
        }
        for(const i of [2,3,6,7]) panes(i,[.28,.72],.31,z,2.04,0x495961)
        panes(4,[.11,.3,.5,.7,.89],.133,z,2.04,0x54656a)
        band(5,.06,.94,z-.15,2.31,0x394d54)
      }
      for(const t of [.23,.41,.59,.77]) band(5,t-.013,t+.013,5.35,16.6,0xc2b397,.09)
      break
    }
    case 322: // 北→南 131/101 128/115 129/118 128/126 149/158
      wall(0,3.27,0xb8a68d)
      wall(3.27,4.91,0x886e5c)
      cap(p,4.91,5.07,0x69574b)
      cap(rect(.03,.97,.805,.99),5.07,h,0xa39481,0xb6ae9f)
      for(const t of [.12,.32,.52,.72]){
        band(1,t-.076,t+.076,.49,2.47,0x4f5653)
        band(1,t-.009,t+.009,.49,2.47,0xae9a7e,.06)
      }
      band(1,.82,.963,0,3.24,0x413f39)
      band(2,.12,.88,3.57,.85,0x5d6460)
      panes(3,[.16,.38,.6,.82],.136,2.1,1.02,0x525c59)
      break
    case 336: // 92/73 112/92 159/119 135/84 161/111
      wall(0,3.66,0xaba392)
      cap(p,3.66,4.07,0x535f55,0x56665f)
      cap(rect(.06,.94,.03,.21),4.07,h,0x71786d,0x989d91)
      cap(rect(.08,.92,.4,.61),4.07,4.43,0x74796b,0x98998b)
      band(3,.42,.581,0,2.95,0x38433d)
      panes(3,[.115,.29,.71,.885],.129,.86,2.09,0x52625c)
      band(3,.394,.613,2.95,.39,0x955b40,.17)
      band(0,.18,.82,1.16,1.79,0x596760)
      break
    case 348: // 134/111 139/116 139/112 142/116 161/131
      wall(0,.73,0x79746a)
      wall(.73,4.09,0xc1b8a7)
      cap(p,4.09,4.29,0x595e58)
      cap(rect(.025,.975,.81,.99),4.29,h,0x808379,0xa7a99c)
      band(1,.049,.234,0,3.36,0x59625f)
      band(1,.266,.451,0,3.36,0x4f5856)
      panes(1,[.55,.67,.79],.085,1.4,1.96,0x475554)
      band(1,.873,.96,0,2.63,0x514639)
      band(2,.14,.86,2.68,.68,0x586967)
      break
    case 382: // 150/66 99/70 126/65 156/67 76/60；冬季整体暗，不拆分屋面
      wall(0,2.92,0x958c77)
      wall(2.92,4.28,0x6f6553)
      cap(p,4.28,h,0x374a44)
      band(1,.09,.71,.61,2.04,0x374e49)
      band(1,.39,.42,.61,2.04,0xb5a786,.07)
      band(1,.06,.74,2.65,.19,0x435950,.16)
      band(2,.25,.69,0,2.57,0x383e37)
      panes(3,[.27,.73],.24,1.89,.74,0x495852)
      break
    case 401: // 104/95 102/92 132/101 128/107 129/111
      wall(0,3.22,0xb1ac98)
      wall(3.22,4.01,0x706654)
      cap(p,4.01,4.19,0x404c43)
      cap(rect(.05,.95,.42,.98),4.19,h,0x637165,0x808b7d)
      band(1,.075,.332,0,2.87,0x45463b)
      band(1,.414,.935,.73,2.14,0x3b514c)
      band(1,.66,.69,.73,2.14,0xbab29d,.08)
      panes(2,[.19,.48,.77],.205,.73,2.14,0x50605a)
      band(3,.11,.61,2.18,.69,0x535f57)
      break
    case 415: // 126/109 110/111 96/105 90/99 94/103
      wall(0,4.08,0xa59883)
      wall(4.08,4.52,0x564f47)
      wall(4.52,8.51,0xc1b49d)
      cap(p,8.51,8.82,0x485349)
      cap(rect(.64,.98,.04,.96),8.82,h,0x6b776c,0x808779)
      cap(rect(.08,.56,.32,.54),8.82,9.15,0x495952,0x596860)
      band(2,.069,.24,0,3.47,0x374847)
      band(2,.05,.26,3.47,.41,0x836143,.22)
      for(let j=0;j<7;j++){
        const t=.29+.098*j
        band(2,t,t+.081,.47,3.0,0x455856)
        band(0,t-.24,t-.18,1.26,2.21,0x58645e)
      }
      for(const i of [0,2]){
        for(let j=0;j<12;j++) band(i,.03+.08*j,.087+.08*j,5.32,2.31,0x485853)
        band(i,.016,.984,5.15,.17,0x817b6c,.09)
      }
      panes(1,[.21,.5,.79],.17,5.32,2.31,0x526763)
      band(3,.38,.65,0,3.28,0x545347)
      break
    case 494: // 131/113 126/117 133/120 134/120 132/119；连续屋面
      wall(0,.5,0x655d53)
      wall(.5,3.92,0xb9b09b)
      wall(3.92,4.27,0x77786c)
      cap(p,4.27,h,0x43544e)
      for(const t of [.14,.5,.86]){
        band(3,t-.096,t+.096,.62,2.37,0x425753)
        band(3,t-.006,t+.006,.62,2.37,0xb2ae9a,.075)
      }
      panes(3,[.32,.68],.103,0,2.99,0x51493f)
      band(3,.025,.975,3.05,.42,0x785341,.13)
      panes(1,[.16,.39,.61,.84],.12,2.12,.87,0x54635e)
      break
  }
  return true
}
