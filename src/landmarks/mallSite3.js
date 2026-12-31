// gardens7/-2_0.b (© OpenStreetMap contributors), ortho and winter 1_-2_0
// (1024 m; px = [4096+x_dm/5,z_dm/5]). Median L per equal pixel count
// quarter along the indicated axis. Only tone is observed: all roof steps,
// finishes, facade divisions and entrances are inferred, not surveyed.
export const ids=Object.freeze([77,235,319,332,345,359,398,411,477])

export function replace(shop,row){
  if(!ids.includes(row[0])) return false
  const [id,h,,[r,g,b],,,clear,,raw]=row
  const p=[]
  for(let i=0;i<raw.length;i+=2) p.push([raw[i]/10,-raw[i+1]/10])
  const tone=(r<<16)|(g<<8)|b
  const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
  // Bilinear coordinates for four-sided roofs only.
  const at=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const rect=(a,b,c,d)=>[at(a,c),at(b,c),at(b,d),at(a,d)]
  const wall=(a,b,col)=>shop.wall('plain',p,a,b-a,col,'building')
  function cap(q,a,b,col,top=tone){
    shop.wall('plain',q,a,b-a,col,'roof')
    shop.horizontal('plain',q,b,top,'roof')
  }
  function band(i,a,b,z,height,col,d=.035){
    if(clear[i]!=='1') return
    const [x,y]=p[i],[X,Y]=p[(i+1)%p.length]
    const dx=X-x,dy=Y-y,s=d/Math.hypot(dx,dy)
    const pt=t=>[x+t*dx+s*dy,y+t*dy-s*dx,z]
    shop.band('plain',pt(a),pt(b),height,col,'building')
  }
  function bays(i,centres,w,z,height,col){
    for(const t of centres) band(i,t-w/2,t+w/2,z,height,col)
  }
  switch(id){
    case 77: // W-E 134 134 132 136 / 148 157 147 143
      wall(0,4.35,0x887c70)
      wall(4.35,18.92,0xd1c8b7)
      cap(p,18.92,19.45,0x696c69)
      cap(rect(.16,.84,.25,.49),19.45,h,0x727779,0x9ca2a3)
      for(const t of [.14,.5,.86]){
        band(1,t-.028,t+.028,0,3.62,0x354850)
        band(1,t-.035,t+.035,3.62,.43,0xb29974,.19)
        band(3,t-.012,t+.012,1,17,0x526774)
      }
      for(const z of [5.2,8.72,12.24,15.76]){
        for(const t of [.01,.19,.37,.55,.73,.91]){
          band(1,t,t+.078,z,1.92,0x4f6571)
          band(3,t,t+.078,z+.22,1.46,0x62747a)
          if(t<.91) band(1,t+.09,t+.167,z,1.92,0x596f78)
        }
        bays(0,[.22,.5,.78],.15,z,1.85,0x485b64)
        band(2,.32,.68,z,2.1,0x495c65)
      }
      break
    case 235: // W-E 116 119 119 140 / 141 143 150 140
      wall(0,.56,0x6b655d)
      wall(.56,4.05,0xb09e85)
      cap(p,4.05,4.32,0x575c53)
      cap(rect(.02,.24,.05,.95),4.32,h,0x78776c,0x9e9e8d)
      band(0,.07,.29,0,2.86,0x39483f)
      bays(0,[.47,.66,.85],.15,.67,2.19,0x51605a)
      band(0,.04,.96,2.91,.34,0x84583b,.16)
      band(1,.2,.8,2.31,.65,0x4d5550)
      band(3,.22,.59,.93,1.91,0x52635d)
      break
    case 319: // W-E 96 134 142 147 / 108 128 145 141
      wall(0,3.91,0x736c62)
      wall(3.91,16.63,0xc7c4b6)
      cap(p,16.63,17,0x5b605c,0x636c68)
      cap(rect(.015,.985,.012,.74),17,h,0x81857b)
      band(3,.11,.3,0,3.27,0x394d53)
      band(3,.075,.34,3.27,.45,0xb79870,.21)
      band(2,.38,.62,.8,15.05,0x4b6166)
      for(const z of [1,4.65,7.72,10.79,13.86]){
        bays(3,[.45,.58,.71,.84],.099,z,2.11,0x46626b)
        bays(1,[.12,.34,.56,.78],.155,z+.28,1.51,0x56686c)
        band(0,.15,.85,z,1.94,0x526c75)
        if(z>1) bays(3,[.14,.25],.07,z,1.6,0x576366)
      }
      break
    case 332: // N-S 193 191 95 120 / 200 187 100 115
      wall(0,3.47,0x998975)
      wall(3.47,3.94,0x594f45)
      cap(p,3.94,4.09,0x535952,0x70776f)
      cap(rect(0,1,0,.49),4.09,h,0xaaa596,0xc7c7bd)
      band(0,.12,.88,0,3.13,0x405257)
      band(0,.48,.52,0,3.13,0xb2aa96,.07)
      bays(1,[.14,.34],.14,.79,2.03,0x5c7173)
      band(3,.16,.35,0,2.46,0x584f46)
      band(2,.17,.83,2.36,.62,0x495452)
      break
    case 345: { // N-S 127 161 130 151 / 113 109 124 127
      wall(0,3.52,0x847561)
      wall(3.52,15.86,0xcbbda7)
      cap(p,15.86,16.22,0x666861)
      const elbow=mix(p[5],p[0],.62)
      cap([p[0],p[1],p[2],elbow],16.22,h,0x645e55,0x777c77)
      cap([mix(p[3],p[4],.66),p[4],p[5],mix(p[5],elbow,.34)],16.22,16.74,0x87867a,0x999a8d)
      band(0,.2,.8,0,3.06,0x384746)
      band(1,.3,.64,1.03,13.94,0x556765)
      band(4,.41,.61,0,3.28,0x34494d)
      for(const z of [4.1,7.06,10.02,12.98]){
        band(0,.18,.82,z,1.83,0x485952)
        bays(2,[.13,.27,.57,.71,.85],.1,z,1.91,0x536564)
        bays(3,[.18,.82],.14,z+.36,1.15,0x666e68)
        bays(4,[.1,.23,.36,.51,.66,.79,.92],.08,z,1.78,0x465f61)
        band(5,.09,.53,z,1.8,0x566d6d)
        band(5,.69,.9,z,1.8,0x566d6d)
      }
      break
    }
    case 359: { // 华威大厦 N-S 126 126 126 149 / 110 112 80 124
      wall(0,5.21,0x625950)
      wall(5.21,6.03,0xa99073)
      wall(6.03,23.1,0xb3aa9b)
      cap(p,23.1,23.65,0x525753)
      const across=t=>mix(p[3],p[4],t), east=t=>mix(p[0],p[5],t)
      cap([across(.7),p[4],p[5],east(.78)],23.65,h,0x79786c,0x929587)
      cap([mix(p[1],p[0],.12),mix(p[1],p[2],.87),mix(across(.19),east(.4),.86),east(.08)],23.65,24.21,0x5b6058,0x797f76)
      band(1,.06,.97,0,4.61,0x334749)
      band(2,.03,.9,0,4.61,0x334749)
      for(const i of [1,2]) band(i,.01,.99,4.61,.54,0xba9263,.24)
      bays(4,[.09,.26,.43,.6,.77,.94],.11,.48,4.08,0x465456)
      band(5,.39,.56,0,4.91,0x394e50)
      band(5,.36,.59,4.91,.71,0x876647,.2)
      for(const z of [6.64,10.66,14.68,18.7]){
        band(1,.055,.98,z,2.97,0x3b575d)
        band(2,.02,.87,z,2.97,0x3b575d)
        bays(0,[.17,.5,.83],.27,z,2.72,0x4d6466)
        bays(3,[.09,.25,.41,.59,.75,.91],.109,z+.36,2.04,0x586462)
        band(4,.035,.45,z,2.81,0x485d60)
        band(4,.55,.965,z,2.81,0x485d60)
        bays(5,[.1,.27,.68,.86],.137,z,2.69,0x435b60)
      }
      band(5,.395,.545,6.03,16.75,0x354e54)
      break
    }
    case 398: // W-E 137 138 112 113 / 134 143 110 114
      wall(0,3.39,0xbba78e)
      wall(3.39,4.91,0x827564)
      cap(p,4.91,5.11,0x494f48,0x71766d)
      cap(rect(0,.495,0,1),5.11,h,0x807e71,0x92978c)
      band(0,.06,.43,0,3.16,0x445556)
      for(const t of [.16,.26,.36]) band(0,t-.005,t+.005,0,3.16,0xb09d85,.07)
      band(0,.55,.72,0,2.88,0x3b4541)
      band(0,.51,.77,2.88,.29,0x86593c,.16)
      bays(2,[.1,.3,.5,.7,.9],.12,3.61,.84,0x4d5855)
      band(3,.19,.81,1.15,2.07,0x576664)
      break
    case 411: // W-E 140 143 145 120 / 146 152 147 101
      wall(0,.83,0x846e59)
      wall(.83,3.81,0xd1baa0)
      cap(p,3.81,4.14,0x6b5342,0x777468)
      cap(rect(0,.755,.02,.98),4.14,h,0x998c7c)
      band(0,.78,.93,0,2.68,0x51463b)
      bays(0,[.11,.28,.45,.62],.13,.85,1.88,0x536260)
      band(0,.027,.703,2.73,.48,0x955c43,.13)
      band(1,.22,.71,1.72,.98,0x585957)
      bays(2,[.41,.65,.89],.095,1.94,.94,0x646961)
      band(3,.31,.69,0,2.64,0x465655)
      break
    case 477: // N-S 146 153 137 132 / 159 107 90 122
      wall(0,3.44,0xafa997)
      cap(p,3.44,3.83,0x61665d)
      cap(rect(.012,.246,.04,.96),3.83,h,0x7f847b,0xa2a79b)
      cap(rect(.76,.98,.14,.86),3.83,4.05,0x535e57,0x81877f)
      band(3,.14,.86,0,2.96,0x415555)
      band(3,.1,.9,2.96,.26,0x74604b,.14)
      bays(0,[.14,.29,.71,.86],.093,1.29,1.45,0x536362)
      band(0,.42,.57,0,2.53,0x42504c)
      band(2,.1,.39,2.1,.74,0x52635f)
      band(2,.61,.9,2.1,.74,0x52635f)
      band(1,.33,.67,.97,1.54,0x5b6460)
      break
  }
  return true
}
