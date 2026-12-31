// gardens7/-2_0 b + survey.a，© OpenStreetMap contributors。六面均独立单环，
// 不在 check，只有84匹配 OSM (1.0, building=yes)。最近道路中心距依次
// 6.20/27.64/4.48/6.11/42.76/79.68m，均未压路；308在309折角外。
// 双季亮度为格内局部采样，树色、阴影不作切楼依据。原估高到最高点；
// 以下屋面起伏、材料、楼层、入口与窗格均为推算，不代表实测。
const rings = [
  [[-15373,-28],[-16209,-28],[-16207,44],[-16205,87],[-15373,80]],
  [[-17057,4988],[-17055,5041],[-17002,5038],[-17005,4985]],
  [[-18285,2910],[-18283,2963],[-18251,2962],[-18254,2909]],
  [[-18639,441],[-18829,353],[-18861,421],[-18670,509]],
  [[-17080,438],[-17075,324],[-17282,314],[-17288,430]],
  [[-17563,33],[-17564,-19],[-17690,-20],[-17691,31]]
].map(r=>r.map(([x,z])=>[x/10,-z/10]))
export const bounds = rings.map(r=>r.map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))
export const modeled = [
  ['xs1b84',[257209919]],
  ['xs1b308',['gardens7/-2_0/308']],
  ['xs1b351',['gardens7/-2_0/351']],
  ['xs1b388',['gardens7/-2_0/388']],
  ['xs1b422',['gardens7/-2_0/422']],
  ['xs1b495',['gardens7/-2_0/495']]
]
export const views = Object.fromEntries(modeled.map(([key],i)=>{
  const center=[0,1].map(k=>{
    const a=bounds[i].map(p=>p[k])
    return (Math.min(...a)+Math.max(...a))/2
  })
  return [key,['西单街巷 · '+key.slice(4),'西城区','西单',...center,
    [184,42,38,76,80,58][i],[345,321,52,310,336,16][i],46,[9,2,2,3,3,2][i]]]
}))

const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
const up=(a,h)=>[...a,h]
export function draw(shop){
  const wall=(r,z,h,c)=>shop.wall('plain',r,z,h,c,'building')
  const face=(r,c)=>shop.face('plain',r,c,'roof')
  const deck=(r,z,c)=>shop.horizontal('plain',r,z,c,'roof')
  function panel(r,i,u,v,z,h,c,d=.04){
    const a=r[i],b=r[(i+1)%r.length],x=b[0]-a[0],y=b[1]-a[1],s=d/Math.hypot(x,y)
    const at=t=>[a[0]+t*x+s*y,a[1]+t*y-s*x,z]
    shop.band('plain',at(u),at(v),h,c,'building')
  }
  {
    // 84 北2.8m越图；南沿冬约70，中段148/121。保留西侧折点，
    // 长条连续檐口内做退台，南墙分三段，中部留通高入口。
    const p=rings[0]
    wall(p,0,.8,0x776e66)
    wall(p,.8,16.6,0xc4b9a9)
    wall(p,17.4,.38,0x978c7e)
    deck(p,17.78,0x727a76)
    const at=(u,v)=>mix(mix(p[1],p[0],u),mix(p[3],p[4],u),v)
    const step=[at(.16,.17),at(.16,.68),at(.67,.68),at(.67,.49),at(.89,.49),at(.89,.17)]
    wall(step,17.78,.82,0x898781)
    deck(step,18.6,0xb6b7af)
    for(const z of [1,4.6,8,11.4,14.8]){
      for(let j=0;j<24;j++){
        const t=.019+j*.0404
        if(z>1||j<11||j>12)panel(p,3,t,t+.028,z,1.84,0x485e65)
        panel(p,0,t,t+.023,z+.22,1.48,0x526163)
      }
      for(const t of [.012,.335,.658])panel(p,3,t,t+.315,z+1.88,.16,0xe1d7bf,.09)
      panel(p,4,.36,.62,z,2.22,0x5b6562)
      panel(p,1,.18,.56,z+.7,.95,0x6b7370)
    }
    panel(p,3,.458,.542,0,3.4,0x374c51)
    panel(p,3,.45,.55,3.4,.28,0x776354,.17)
  }
  {
    // 308 约5.3m见方，夏西亮东暗(128→82)，冬63–68。低四坡短脊。
    const p=rings[1],q=p.map(a=>up(a,3.64))
    wall(p,0,.44,0x746858)
    wall(p,.44,3.2,0xb7a18c)
    const a=up(mix(mix(p[0],p[1],.38),mix(p[3],p[2],.38),.47),4.6)
    const b=up(mix(mix(p[0],p[1],.62),mix(p[3],p[2],.62),.47),4.6)
    face([q[0],q[1],b,a],0x958c83)
    face([q[1],q[2],b],0x81776d)
    face([q[2],q[3],a,b],0x656361)
    face([q[3],q[0],a],0x776f69)
    panel(p,1,.13,.39,0,2.45,0x5d4535)
    panel(p,1,.52,.87,1.21,1.2,0x506065)
    panel(p,0,.19,.8,2.39,.49,0x626568)
  }
  {
    // 351 双季斜暗纹跨边，冬西北119、东南145；不沿暗纹开洞。
    const p=rings[2],q=p.map((a,i)=>up(a,i===0||i===3?4.6:3.88))
    wall(p,0,3.7,0xaa9c91)
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      face([up(p[i],3.7),up(p[j],3.7),q[j],q[i]],0x807569)
    }
    face([q[0],q[1],q[2]],0xaaa59a)
    face([q[0],q[2],q[3]],0xa9a498)
    panel(p,2,.08,.4,0,2.55,0x574e46)
    for(const z of [2.72,2.94,3.16])panel(p,2,.46,.89,z,.12,0x4a5554)
    panel(p,1,.21,.79,1.52,.96,0x546568)
  }
  {
    // 388 西北暗、东南亮(夏72→138)，冬61→71。沿斜长边分高低平顶。
    const p=rings[3],a=mix(p[0],p[1],.42),b=mix(p[3],p[2],.42)
    wall(p,0,4.67,0xb2a393)
    deck([a,p[1],p[2],b],4.67,0x737977)
    const high=[p[0],a,b,p[3]]
    wall(high,4.67,.83,0x978875)
    deck(high,5.5,0xb9b6a9)
    for(const t of [.055,.21,.365,.52])panel(p,2,t,t+.104,1.65,1.68,0x4b5d60)
    panel(p,2,.68,.89,0,3.44,0x69584b)
    panel(p,3,.14,.85,3.6,.72,0x556467)
    panel(p,0,.49,.94,2.56,.64,0x66706f)
  }
  {
    // 422 survey绿84，南中151/155，北中72/95。东西向偏北脊、两端收山。
    const p=rings[4],q=p.map(a=>up(a,4.78))
    wall(p,0,.7,0x72695f)
    wall(p,.7,3.86,0xc7b79c)
    wall(p,4.56,.22,0x68544b)
    const east=mix(p[0],p[1],.57),west=mix(p[3],p[2],.57)
    const a=up(mix(east,west,.15),6.4),b=up(mix(east,west,.85),6.4)
    face([q[0],q[1],a],0x837e74)
    face([q[1],q[2],b,a],0x707574)
    face([q[2],q[3],b],0x797872)
    face([q[3],q[0],a,b],0x9f9888)
    for(const t of [.04,.218,.638,.816]){
      panel(p,3,t,t+.14,1,2.26,0x47595b)
      panel(p,3,t+.066,t+.074,1,2.26,0x8d7052,.07)
      panel(p,1,t,t+.12,2.15,1.04,0x616965)
    }
    panel(p,3,.422,.572,0,3.3,0x654438)
    panel(p,3,.39,.61,3.33,.34,0x87694d,.13)
    panel(p,0,.29,.66,1.5,1.75,0x526162)
  }
  {
    // 495 北越图2m，西南127/126；距已建494净2.2m，不连檐。
    const p=rings[5],q=p.map(a=>up(a,3.57))
    wall(p,0,3.57,0xb5ab98)
    const a=up(mix(p[0],p[1],.48),4.6),b=up(mix(p[3],p[2],.48),4.6)
    face([q[0],q[1],a],0xa79a87)
    face([q[1],q[2],b,a],0x737975)
    face([q[2],q[3],b],0xa79a87)
    face([q[3],q[0],a,b],0x918c7e)
    panel(p,3,.08,.24,0,2.51,0x594838)
    for(const t of [.31,.54,.77])panel(p,3,t,t+.16,1.03,1.49,0x506263)
    panel(p,2,.24,.66,2.05,.64,0x666861)
  }
}
