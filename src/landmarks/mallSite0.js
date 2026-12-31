// gardens7/-2_0 (© OpenStreetMap contributors). 1024 m tile 1_-2_0:
// pixel = [4096 + x_dm/5, z_dm/5], workshop = [x_dm/10, -z_dm/10].
// June/December L samples below are evidence for tonal divisions only.
// All setbacks, roof relief, openings, entries and finish choices are inferred;
// source heights (including estimates) are kept as upper limits.
export const ids = [0,228,312,328,342,356,391,405,424,500]

export function replace(shop,row){
  const [id,h,,[r,g,b],,,clear,,raw]=row
  if(!ids.includes(id)) return false
  const p=[]
  for(let i=0;i<raw.length;i+=2) p.push([raw[i]/10,-raw[i+1]/10])
  const tone=(r<<16)|(g<<8)|b
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
  // u follows edge 0; v follows the reverse of edge 3 on quadrilaterals.
  const at=(u,v)=>mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v)
  const patch=(a,b,c,d)=>[at(a,c),at(b,c),at(b,d),at(a,d)]
  const skin=(a,b,col,q=p)=>shop.wall('plain',q,a,b-a,col,'building')
  const slab=(q,a,b,col,top=col)=>{
    shop.wall('plain',q,a,b-a,col,'roof')
    shop.horizontal('plain',q,b,top,'roof')
  }
  // Fractional stations along the original edge, offsets in metres outward.
  function strip(i,a,b,z,height,col,d=.03){
    if(clear[i]!=='1') return
    const A=p[i],B=p[(i+1)%p.length],x=B[0]-A[0],y=B[1]-A[1],s=d/Math.hypot(x,y)
    const point=t=>[A[0]+x*t+y*s,A[1]+y*t-x*s,z]
    shop.band('plain',point(a),point(b),height,col,'building')
  }
  const lights=(edge,centres,width,z,height,col,d=.03)=>{
    for(const t of centres) strip(edge,t-width/2,t+width/2,z,height,col,d)
  }
  switch(id){
    case 0: // middle third 150/160, southern third 148/92
      skin(0,.48,0x756e65)
      skin(.48,h-.56,0xb5a48e)
      slab(p,h-.56,h-.38,0x61584d,tone)
      slab(patch(.33,.66,.02,.98),h-.38,h,0x85847b,0xa3a69c)
      strip(0,.12,.26,0,2.73,0x433e36)
      strip(0,.09,.31,2.73,.24,0x795038,.14)
      lights(0,[.42,.62,.82],.15,.83,1.89,0x465453)
      lights(2,[.18,.36,.75],.1,1.72,.92,0x586464)
      strip(1,.17,.84,2.38,.56,0x505956)
      break
    case 228: // west/north corner 123/130 vs east/north 79/92
      skin(0,3.13,0x9e9281)
      skin(3.13,h-.64,0x766755)
      slab(p,h-.64,h-.45,0x454c49,tone)
      slab(patch(.57,.98,.37,.97),h-.45,h,0x74786b,0x828d82)
      strip(1,.46,.88,0,2.95,0x394340)
      strip(1,.66,.68,0,2.95,0xa3957e,.07)
      strip(1,.1,.37,1.15,1.8,0x525b56)
      lights(2,[.17,.39,.61,.83],.109,2.18,.79,0x373f3c)
      strip(0,.19,.63,1.03,1.36,0x545c56)
      break
    case 312: // north 133/179, south 152/103: seasonal reversal
      skin(0,3.48,0x998e80)
      skin(3.48,h-.72,0xd7cfba)
      slab(p,h-.72,h-.49,0x777d7c,tone)
      slab(patch(.035,.965,.05,.63),h-.49,h,0x788687,0x9ca7a8)
      strip(2,.055,.218,0,3.09,0x364b54)
      strip(2,.041,.24,3.09,.34,0x815842,.21)
      lights(2,[.33,.44,.55,.71,.82,.93],.073,.69,2.15,0x495d65)
      for(const z of [4.15,6.95]){
        lights(2,[.09,.18,.32,.41,.54,.63,.77,.86,.94],.057,z,1.63,0x536872)
        lights(0,[.1,.26,.42,.58,.74,.9],.109,z+.28,1.14,0x626e71)
      }
      strip(3,.32,.52,.7,7.08,0x485d62)
      lights(1,[.23,.77],.18,4.15,3.29,0x5b6565)
      break
    case 328: { // U plan, west/link/east 190/183, 210/228, 192/193
      skin(0,1.03,0x958a7f)
      skin(1.03,h-.95,0xdacdbb)
      slab(p,h-.95,h-.56,0xaa9d8f,tone)
      const west=mix(p[2],p[3],.246),east=mix(p[2],p[3],.783)
      slab([p[7],west,east,p[6]],h-.56,h,0xbdb6a9,0xdedbd0)
      strip(2,.417,.568,0,3.56,0x415151)
      lights(2,[.457,.526],.007,0,3.56,0xc1b4a0,.08)
      strip(2,.394,.594,3.56,.46,0x836448,.18)
      for(const z of [1.1,4.97]){
        lights(2,[.056,.143,.23,.317,.681,.768,.855,.942],.055,z,2.32,0x546569)
        for(const edge of [1,3]) lights(edge,[.1,.26,.42,.58,.74,.9],.096,z,2.57,0x526064)
        for(const edge of [0,4]) lights(edge,[.2,.5,.8],.19,z,.98,0x616964)
      }
      strip(2,.407,.578,4.97,2.32,0x596e73)
      strip(6,.16,.84,4.32,1.59,0x64716e)
      break
    }
    case 342: // transverse midline 166/157 to 122/86
      skin(0,.67,0x70635a)
      skin(.67,h-.83,0xc6b599)
      slab(p,h-.83,h-.61,0x65584b,tone)
      slab(patch(.04,.96,.03,.55),h-.61,h-.27,0x89867a,0x989e94)
      slab(patch(.13,.87,.08,.31),h-.27,h,0xa5a99b)
      strip(2,.32,.58,0,2.64,0x59453b)
      lights(2,[.16,.78],.15,1,1.65,0x535f59)
      strip(2,.11,.88,2.79,.18,0x875b42,.11)
      lights(1,[.16,.3,.6,.74,.88],.09,1.13,1.48,0x495450)
      lights(3,[.28,.71],.24,1.76,.85,0x5a625b)
      break
    case 356: // 广州驻京办信息处. North 180/74, south 72/73; no strong winter divide.
      skin(0,3.18,0xa6907b)
      skin(3.18,3.47,0x83634e)
      skin(3.47,h-.68,0xccbdab)
      slab(p,h-.68,h-.44,0x816e60,tone)
      slab(patch(.09,.91,.09,.91),h-.44,h,0x515c56,0x677369)
      strip(2,.59,.76,0,3.15,0x37494d)
      strip(2,.67,.68,0,3.15,0xbeab90,.07)
      strip(2,.54,.81,3.15,.31,0x604c40,.24)
      lights(2,[.09,.22,.35,.48,.89],.083,.88,1.81,0x525f60)
      for(const z of [1,3.92,6.74]){
        lights(0,[.08,.18,.28,.43,.57,.72,.82,.92],.061,z,1.52,0x526263)
        lights(1,[.11,.31,.51,.71,.89],.112,z,1.41,0x546162)
        lights(3,[.16,.3,.7,.84],.086,z,1.69,0x505e60)
        if(z>3) lights(2,[.09,.22,.35,.48,.61,.74,.87],.072,z,1.67,0x465960)
      }
      strip(3,.45,.55,1.1,6.87,0x465253)
      break
    case 391: // 北京西单国际大厦. West 119/98, middle 149/149, east 186/148.
      skin(0,4.94,0x817d74)
      skin(4.94,5.46,0x575556)
      skin(5.46,h-1.65,0xc5c2b8)
      slab(p,h-1.65,h-1.25,0x767f81,0x787b76)
      slab(patch(.025,.975,.31,.97),h-1.25,h-.61,0x94938a,tone)
      slab(patch(.08,.75,.67,.93),h-.61,h,0xaaa99e,0xb3b2a7)
      strip(2,.35,.56,0,4.7,0x273e48)
      lights(2,[.39,.435,.48,.525],.006,0,4.7,0xada491,.08)
      strip(2,.32,.59,4.64,.43,0x645948,.27)
      lights(2,[.06,.15,.24,.66,.75,.84,.93],.073,.42,3.93,0x344e59)
      for(const edge of [1,3]) lights(edge,[.11,.31,.5,.69,.89],.166,.55,3.71,0x384e56)
      for(const z of [6.1,9.36,12.62,15.88,19.14,22.4]){
        for(const edge of [1,3]){
          strip(edge,.04,.96,z,2.21,0x465d66)
          lights(edge,[.17,.3,.43,.57,.7,.83],.019,z,2.21,0x999d99,.065)
        }
        lights(0,[.08,.2,.32,.44,.56,.68,.8,.92],.074,z,1.93,0x536367)
        lights(2,[.06,.15,.24,.33,.42,.51,.6,.69,.78,.87,.95],.078,z,2.44,0x3a5664)
      }
      lights(2,[.285,.555,.825],.011,5.47,19.65,0x8f9696,.1)
      break
    case 405: // north west 60/72; only north and west clear
      skin(0,2.94,0x988d7c)
      skin(2.94,h-.49,0x706b60)
      slab(p,h-.49,h-.26,0x404d48,tone)
      slab(patch(.03,.97,.03,.65),h-.26,h,0x687974)
      strip(3,.19,.69,0,2.47,0x433e35)
      strip(3,.13,.76,2.47,.16,0xb1a58d,.09)
      lights(2,[.16,.39,.62],.17,1.46,1.08,0x3f5050)
      break
    case 424: // east 69/106 vs centre 128/147
      skin(0,4.11,0x8b8275)
      skin(4.11,h-1.1,0xc4bcae)
      slab(p,h-1.1,h-.81,0x656864,0x626e69)
      slab(patch(.02,.98,.29,.99),h-.81,h,0x87877f,tone)
      strip(2,.14,.31,0,3.51,0x33484b)
      strip(2,.11,.36,3.51,.25,0x675548,.17)
      lights(2,[.52,.7,.88],.133,.64,2.48,0x4a6064)
      strip(2,.17,.278,4.12,9.28,0x4f6164)
      for(const z of [4.91,8.09,11.27]){
        lights(2,[.46,.59,.72,.85],.093,z,1.95,0x42565b)
        lights(0,[.16,.41,.66,.86],.137,z+.48,1.18,0x616c6b)
        strip(3,.09,.91,z,1.94,0x455a60)
        lights(1,[.27,.73],.24,z,1.65,0x536366)
      }
      break
    case 500: // eastern run 113/91 to 143/122, west centre winter 163
      skin(0,.31,0x635e52)
      skin(.31,h-.9,0xad9c84)
      slab(p,h-.9,h-.62,0x564a41,tone)
      slab(patch(.36,.96,.04,.94),h-.62,h-.3,0x788176)
      slab(patch(.68,.96,.04,.45),h-.3,h,0x899387)
      strip(1,.11,.37,0,2.58,0x584339)
      strip(1,.47,.91,.72,1.86,0x424f4d)
      strip(1,.07,.94,2.58,.34,0x77543d,.13)
      lights(0,[.24,.48,.72],.16,.95,1.54,0x4c5a58)
      strip(2,.21,.64,2.18,.65,0x525a54)
      break
  }
  return true
}
