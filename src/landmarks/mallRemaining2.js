// 西单 1_-4_0，gardens7/-2_0，© OpenStreetMap contributors (ODbL)。
// 九面均无内环、无名称。50/362/418 仅 building=yes，314 无标签。
// 两季按 (4096+x_dm/5,z_dm/5) 核对；高度取源估值作上限。阴影遮挡下的
// 女儿墙、分层、门窗和屋顶高差均为推断，不把色斑当作确定的设备或院孔。
// 留在底图：226、426 绿地标记且两季植被占优；306 另有道路复核，窄条无清晰屋缘；
// 354 冬季整体暗区且夏季西南边缘不明；386 夏季亮带跨南界，冬季缺对应屋面，
// 无法确认独立的 26.3m 高楼。以上均不占用 modeled 或 bounds。
const outlines = [
  [[-15681,1555],[-16262,1557],[-16260,2073],[-15738,2071],[-15738,1935],[-16134,1936],[-16135,1693],[-15680,1692]],
  [[-16751,4609],[-16656,4605],[-16659,4541],[-16754,4546]],
  [[-20424,2800],[-20400,3496],[-20129,3487],[-20154,2790]],
  [[-16560,1093],[-16952,1084],[-16963,1561],[-16858,1564],[-16851,1247],[-16564,1254]]
].map(ring=>ring.map(([x,z])=>[x/10,-z/10]))
export const bounds=outlines.map(p=>p.map(([x,n])=>[116.3908+x/85500,39.914+n/111034]))

export const views={
  "xm2b50":["西单东开院 · 50","西城区","西单",116.37214,39.912366,131,104,49,8],
  "xm2b314":["西单街巷 · 314","西城区","西单",116.371262,39.909879,48,193,45,2],
  "xm2b362":["西单西街区 · 362","西城区","西单",116.367085,39.911169,152,118,46,11],
  "xm2b418":["西单折角楼 · 418","西城区","西单",116.371161,39.912829,101,139,51,3]
}
export const modeled=[
  ["xm2b50",[255793576]],
  ["xm2b314",["gardens7/-2_0/314"]],
  ["xm2b362",[261813702]],
  ["xm2b418",[521039240]]
]

export function draw(shop){
  const [court,lane,long,elbow]=outlines
  const wall=(p,z,h,c)=>shop.wall('plain',p,z,h,c,'building')
  const cap=(p,z,c)=>shop.horizontal('plain',p,z,c,'roof')
  function step(p,z,top,c){
    shop.wall('plain',p,z,top-z,c,'roof')
    cap(p,top,c)
  }
  // Fractional edge stations; outward relief in metres, below measured clearances.
  function panel(p,i,a,b,z,h,c,d=.035){
    const [x,y]=p[i],[u,v]=p[(i+1)%p.length],dx=u-x,dy=v-y,k=d/Math.hypot(dx,dy)
    const end=t=>[x+t*dx+dy*k,y+t*dy-dx*k,z]
    shop.band('plain',end(a),end(b),h,c,'building')
  }
  const mix=(a,b,t)=>a.map((x,i)=>x+t*(b[i]-x))
  function patch([a,b,c,d],l,r,s,t){
    const at=(u,v)=>mix(mix(a,b,u),mix(d,c,u),v)
    return [at(l,s),at(r,s),at(r,t),at(l,t)]
  }

  // 50：双季北、南两条亮带，中段明显暗。沿八点凹轮廓收顶，东口不架连廊。
  wall(court,0,3.6,0x90877a)
  wall(court,3.6,12.96,0xd1c6b3)
  step(court,16.56,16.85,0x777e78)
  const north=[court[0],court[1],mix(court[1],court[2],.265),court[7]]
  const south=[mix(court[1],court[2],.735),court[2],court[3],court[4]]
  step(patch(north,.055,.78,.13,.87),16.85,17.4,0x96978c)
  step(patch(south,.09,.92,.27,.89),16.85,17.18,0x959186)
  step([[-1624,-171],[-1624,-191],[-1617,-191],[-1617,-171]],16.85,17.1,0x696e6d)
  for(const [i,count] of [[0,16],[1,14],[2,14],[3,3],[4,11],[5,6],[6,12],[7,3]]){
    panel(court,i,0,1,3.35,.25,0xb7ab98,.09)
    for(let bay=0;bay<count;bay++){
      for(const z of [4.48,7.68,10.88,14.08])
        panel(court,i,(bay+.22)/count,(bay+.78)/count,z,1.61,0x526162)
      if(i!==5) panel(court,i,(bay+.17)/count,(bay+.83)/count,.76,2.08,0x414d50)
    }
  }
  panel(court,5,.31,.69,0,3.12,0x374448)
  panel(court,5,.25,.75,3.12,.2,0xdcd2bc,.15)

  // 314：夏季灰面东侧截断，冬季北部亮边、南部深影。小屋偏脊双坡为推断。
  wall(lane,0,3.94,0xb1a391)
  const [a,b,c,d]=lane, west=mix(a,d,.57),east=mix(b,c,.57)
  const low=p=>[...p,3.94],high=p=>[...p,4.6]
  shop.quad('plain',[low(a),low(b),high(east),high(west)],0x888582,'roof')
  shop.quad('plain',[high(west),high(east),low(c),low(d)],0x979693,'roof')
  shop.face('plain',[low(b),low(c),high(east)],0xb1a391,'building')
  shop.face('plain',[low(d),low(a),high(west)],0xb1a391,'building')
  panel(lane,0,.09,.29,0,2.62,0x54463d)
  panel(lane,0,.42,.65,.95,1.63,0x475556)
  panel(lane,0,.69,.92,.95,1.63,0x475556)
  panel(lane,0,0,1,3.71,.21,0x69625c,.11)
  panel(lane,1,.24,.69,2.22,.77,0x596468)

  // 362：近南北向长楼，两季东带偏亮，西侧较暗；中南段暗斑不凿院。
  wall(long,0,4.15,0x776b61)
  wall(long,4.15,17.95,0xc6aa96)
  step(long,22.1,22.46,0x827570)
  step(patch(long,.075,.61,.55,.91),22.46,23.7,0xa1968f)
  step(patch(long,.627,.938,.69,.92),22.46,23.09,0x9b8c82)
  step(patch(long,.17,.84,.12,.3),22.46,22.87,0x736d68)
  for(const z of [5.04,8.54,12.04,15.54,19.04]){
    for(let j=0;j<18;j++){
      panel(long,0,(j+.23)/18,(j+.77)/18,z,1.84,0x555b5b)
      if(j!==8 && j!==9) panel(long,2,(j+.09)/18,(j+.91)/18,z,2.13,0x465962)
    }
    for(const i of [1,3]){
      panel(long,i,.13,.38,z,1.67,0x51595b)
      panel(long,i,.62,.87,z,1.67,0x51595b)
    }
  }
  panel(long,2,.45,.55,0,21.93,0x394953)
  for(const z of [4,7.5,11,14.5,18,21.5]) panel(long,2,.443,.557,z,.23,0xb9ae9f,.09)
  for(const i of [0,2]){
    for(const t of [.032,.137,.242,.347,.56,.665,.77,.875])
      panel(long,i,t,t+.092,.46,3.13,0x394548)
    panel(long,i,0,1,3.81,.31,0xd7c4ab,.12)
  }
  panel(long,0,.465,.535,0,3.59,0x4f4039)

  // 418：浅色北横翼折向西南，内侧冬季变暗。保留东南缺口，分段起浅台。
  wall(elbow,0,.51,0x817768)
  wall(elbow,.51,5.24,0xd4c9b9)
  step(elbow,5.75,5.97,0xa4998f)
  const bend=mix(elbow[1],elbow[2],.337)
  step(patch([elbow[0],elbow[1],bend,elbow[5]],.022,.967,.08,.86),5.97,6.3,0xbcb1a4)
  step(patch([bend,elbow[2],elbow[3],elbow[4]],.015,.97,.12,.83),5.97,6.19,0xb2a79d)
  for(const i of [0,1,3,4]){
    panel(elbow,i,.014,.986,4.86,.43,0xa7937d,.08)
    const n=({0:10,1:12,3:7,4:6})[i]
    for(let j=0;j<n;j++){
      const door=(i===3 && j===2)||(i===4 && j===4)
      panel(elbow,i,(j+.12)/n,(j+.88)/n,door?0:1.05,door?3.91:2.86,door?0x50473e:0x677274)
    }
  }
  panel(elbow,2,.18,.82,2.84,1.03,0x595d57)
  panel(elbow,5,.17,.45,.9,3.28,0x505b5c)
  panel(elbow,5,.52,.8,.9,3.28,0x505b5c)
}
