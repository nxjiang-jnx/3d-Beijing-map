// 西单北街 lots[90..99]，gardens7/-2_-1。源高均为 4.6m 估值。
// 六月/十二月为从边0到边2的七站亮度，不是高程；坡向、脊线、收边、门窗及材质均推算。
function pen(g,[,h,,,[r,green,b],[jun,dec],mask,dm]){
  const p=[0,2,4,6].map(i=>[dm[i]/10,dm[i+1]/10])
  const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
  const pt=(u,v,y)=>[...mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v),y]
  const light=jun.map((x,i)=>(x+dec[i])/2)
  const avg=light.reduce((s,x)=>s+x,0)/7
  function skin(station,q,mat='dustCover',bias=0){
    const delta=Math.round((light[station]-avg)*.64+bias)
    const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]))
    g.face(mat,q,(r*65536+green*256+b)+delta*0x010101,'roof',dist(q[0],q[1]),dist(q[0],q.at(-1)))
  }
  // One vertical wall section; top may slope along the edge.
  function wall(a,b,color=0xb7afa0){
    g.face('hutongBrick',[[a[0],a[1],0],[b[0],b[1],0],b,a],color,'building',Math.hypot(b[0]-a[0],b[1]-a[1]),Math.max(a[2],b[2]))
  }
  function trim(i,l,t,y,height,color,d=.025){
    if(!(mask&(1<<i)))return
    const a=p[i],b=p[(i+1)%4],dx=b[0]-a[0],dz=b[1]-a[1],w=Math.hypot(dx,dz)
    const pos=k=>[a[0]+dx*k-dz*d/w,a[1]+dz*k+dx*d/w,y]
    g.band('plain',pos(l),pos(t),height,color,'building',w*(t-l),height)
  }
  function pane(i,l,t,y,height){
    trim(i,l,t,y,height,0x49595c)
    trim(i,(l+t)/2-.009,(l+t)/2+.009,y,height,0xa69b88,.04)
    trim(i,l,t,y-.085,.09,0xd0c6b5,.054)
  }
  function curb(l,t,s,v,y,z,k){
    const q=[pt(l,s,y),pt(t,s,y),pt(t,v,y),pt(l,v,y)]
    q.forEach((a,i)=>g.band('plain',a,q[(i+1)%4],z-y,0x827c70,'roof'))
    skin(k,q.map(([x,w])=>[x,w,z]),'dustCover',7)
  }
  return {pt,h,skin,wall,trim,pane,curb}
}

function valley({pt,h,skin,wall,trim,pane}){
  // 718 两侧亮、中部94/87，推算内排水双反坡，槽向短边1落水。
  const a=pt(0,0,h),b=pt(1,0,h),c=pt(1,1,h-.12),d=pt(0,1,h-.12)
  const l=pt(0,.39,3.98),r=pt(1,.39,3.86),m=pt(0,.45,3.98),n=pt(1,.45,3.86)
  skin(0,[a,b,r,l]);skin(2,[l,r,n,m],'plain',-13);skin(5,[m,n,c,d])
  wall(a,b);wall(b,r);wall(r,n);wall(n,c);wall(c,d);wall(d,m);wall(m,l);wall(l,a)
  trim(0,.07,.23,0,2.86,0x514539)
  for(const x of [.31,.52,.73])pane(0,x,x+.16,.83,1.92)
  trim(1,.391,.42,0,3.8,0x736f66,.06)
  pane(3,.53,.84,1.65,1.1);pane(2,.13,.54,2.34,.64)
}

function lean({pt,h,skin,wall,trim,pane}){
  // 726 148→134 / 103→80，窄单坡，低边折出一段缓檐。
  const a=pt(0,0,h),b=pt(1,0,h),c=pt(1,1,4.13),d=pt(0,1,4.13)
  const l=pt(0,.74,4.16),r=pt(1,.74,4.16)
  skin(1,[a,b,r,l]);skin(5,[l,r,c,d]);wall(a,b);wall(b,r);wall(r,c);wall(c,d);wall(d,l);wall(l,a)
  pane(0,.09,.46,.68,2.15);trim(0,.54,.83,0,2.85,0x54473c)
  trim(0,.07,.9,2.98,.24,0x766756);pane(1,.25,.68,1.7,1.02);pane(2,.34,.69,2.14,.74)
}

function gallery({pt,h,skin,wall,trim,pane}){
  // 728 长18m；153/102 至谷121/84 后六月回亮。偏脊瓦面接低缓后披。
  const a=pt(0,0,3.64),b=pt(1,0,3.64),c=pt(1,1,3.42),d=pt(0,1,3.42)
  const l=pt(0,.32,h),r=pt(1,.32,h),u=pt(0,.71,3.68),v=pt(1,.71,3.68)
  skin(0,[a,b,r,l],'panTiles');skin(3,[l,r,v,u],'panTiles');skin(5,[u,v,c,d])
  wall(a,b,0xc6b8a4);wall(b,r);wall(r,v);wall(v,c);wall(c,d);wall(d,u);wall(u,l);wall(l,a)
  trim(0,.01,.99,3.14,.32,0x634d3d)
  for(const x of [.03,.157,.284,.59,.717,.844])pane(0,x,x+.102,.76,2.05)
  trim(0,.437,.564,0,2.92,0x563c30);trim(0,.498,.503,0,2.92,0xb09a7a,.05)
  for(const x of [.08,.32,.56,.8])pane(2,x,x+.113,1.57,1.05)
  pane(1,.16,.45,1.2,1.68);pane(3,.29,.62,1.6,1.1)
}

function hip({pt,h,skin,wall,trim,pane}){
  // 729 近方形，163/108 到97/68；脊靠亮侧，背坡长，短脊四坡顶。
  const a=pt(0,0,3.37),b=pt(1,0,3.37),c=pt(1,1,3.37),d=pt(0,1,3.37)
  const l=pt(.29,.34,h),r=pt(.71,.34,h)
  skin(0,[a,b,r,l],'panTiles');skin(2,[b,c,r],'panTiles');skin(5,[c,d,l,r],'panTiles');skin(3,[d,a,l],'panTiles')
  wall(a,b);wall(b,c);wall(c,d);wall(d,a)
  trim(0,.37,.63,0,2.69,0x584339);trim(0,.02,.98,2.94,.29,0x786354)
  pane(0,.06,.3,.79,1.9);pane(0,.7,.94,.79,1.9)
  pane(1,.14,.39,1.24,1.44);pane(1,.55,.8,1.24,1.44);pane(3,.41,.68,1.55,1.09)
}

function lantern({pt,h,skin,wall,trim,pane,curb}){
  // 730 冬季148升至169，推算偏后连续采光带，两端留检修面。
  const a=pt(0,0,4),b=pt(1,0,4),c=pt(1,1,4),d=pt(0,1,4)
  wall(a,b,0xd2cbbf);wall(b,c);wall(c,d);wall(d,a);skin(1,[a,b,c,d])
  curb(.12,.82,.54,.79,4,4.38,4);curb(.106,.834,.52,.81,4.38,h,5)
  for(const x of [.04,.19,.34,.49,.64,.79])pane(0,x,x+.11,.77,2.39)
  trim(1,.29,.71,0,3.16,0x465255);trim(1,.23,.77,3.16,.31,0x897e70)
  pane(3,.22,.78,2.17,.84);pane(2,.07,.29,1.34,1.5);pane(2,.58,.93,1.34,1.5)
}

function corner({pt,h,skin,wall,trim,pane,curb}){
  // 733 两季几乎全平（132–139 / 83–85），共墙2、3沿线做L形压顶。
  const a=pt(0,0,4.32),b=pt(1,0,4.32),c=pt(1,1,4.32),d=pt(0,1,4.32)
  wall(a,b);wall(b,c,0xbcb2a4);wall(c,d);wall(d,a);skin(3,[a,b,c,d])
  curb(0,.047,0,1,4.32,h,2);curb(.047,1,.94,1,4.32,h,5)
  trim(1,.13,.46,0,2.97,0x514941);pane(1,.55,.84,1.31,1.51)
  pane(0,.16,.46,.78,2.15);pane(0,.51,.87,.78,2.15);trim(0,.09,.95,3.08,.17,0x827663)
}

function paired({pt,h,skin,wall,trim,pane,curb}){
  // 734 红褐长条，双季后段略亮（156/158），两段错长盖板共用低基面。
  const a=pt(0,0,4.21),b=pt(1,0,4.21),c=pt(1,1,4.21),d=pt(0,1,4.21)
  wall(a,b,0xbf9984);wall(b,c);wall(c,d);wall(d,a);skin(1,[a,b,c,d])
  curb(.018,.594,.09,.96,4.21,h,5);curb(.613,.978,.23,.96,4.21,4.49,4)
  for(const x of [.036,.219,.402])pane(0,x,x+.15,.49,2.55)
  trim(0,.634,.76,0,3,0x59433a);pane(0,.793,.953,1.04,1.97)
  trim(0,.015,.59,3.25,.4,0x854e40);pane(1,.18,.63,1.18,1.78)
  for(const x of [.1,.35,.6,.85])pane(2,x,x+.084,2.19,.82)
}

function apron({pt,h,skin,wall,trim,pane}){
  // 735 冬季第三站113、后段145；低前披接抬高后平台，落差处封板。
  const a=pt(0,0,3.74),b=pt(1,0,3.74),c=pt(1,1,4.48),d=pt(0,1,4.48)
  const l=pt(0,.43,4.02),r=pt(1,.43,4.02),u=pt(0,.43,h),v=pt(1,.43,h)
  skin(2,[a,b,r,l]);skin(3,[l,r,v,u],'plain',-24);skin(4,[u,v,c,d])
  wall(a,b,0xc29782);wall(b,r);wall(v,c);wall(c,d);wall(d,u);wall(l,a)
  trim(0,.09,.49,0,2.98,0x60483d);pane(0,.57,.89,1.05,1.83)
  pane(1,.56,.89,1.15,1.91);pane(2,.17,.4,1.29,1.6);pane(2,.59,.82,1.29,1.6);pane(3,.12,.48,2.37,.73)
}

function rails({pt,h,skin,wall,trim,pane,curb}){
  // 736 121/98→130/114，向0边微降，靠2边分道压条；3边贴邻不开洞。
  const a=pt(0,0,4.09),b=pt(1,0,4.09),c=pt(1,1,4.4),d=pt(0,1,4.4)
  const l=pt(0,.55,4.4),r=pt(1,.55,4.4)
  wall(a,b);wall(b,r);wall(r,c);wall(c,d);wall(d,l);wall(l,a)
  skin(1,[a,b,r,l]);skin(5,[l,r,c,d])
  for(const u of [.08,.28,.48,.68,.88])curb(u,u+.025,.56,.98,4.4,h,6)
  trim(0,.69,.91,0,3.03,0x454541);pane(0,.08,.32,1.19,1.69);pane(0,.37,.61,1.19,1.69)
  pane(1,.32,.66,1.68,1.24);pane(2,.13,.51,2.17,.82)
}

function monitor({pt,h,skin,wall,trim,pane}){
  // 737 第4至5站146→177 / 107→165。推算纵向高侧窗及亮后坡。
  const a=pt(0,0,3.93),b=pt(1,0,3.93),c=pt(1,1,3.76),d=pt(0,1,3.76)
  const l=pt(0,.55,3.52),r=pt(1,.55,3.52),u=pt(0,.55,h),v=pt(1,.55,h)
  skin(2,[a,b,r,l]);skin(6,[u,v,c,d],'panTiles')
  for(let i=0;i<8;i++){
    const x=i/8,t=x+.11
    skin(3,[pt(x,.55,3.52),pt(t,.55,3.52),pt(t,.55,h),pt(x,.55,h)],'plain',-57)
    skin(3,[pt(t,.55,3.52),pt(x+.125,.55,3.52),pt(x+.125,.55,h),pt(t,.55,h)],'plain',5)
  }
  wall(a,b);wall(b,r);wall(v,c);wall(c,d,0xd1c5b3);wall(d,u);wall(l,a)
  trim(2,.43,.57,0,2.96,0x584738);trim(2,.38,.62,3,.27,0x8e7963)
  for(const x of [.04,.17,.3,.6,.73,.86])pane(2,x,x+.097,.87,1.98)
  pane(3,.13,.37,1.1,1.58);pane(1,.16,.46,1.43,1.13)
  for(const x of [.11,.35,.59,.83])pane(0,x,x+.09,2.03,.9)
}

const designs=new Map([
  [718,valley],[726,lean],[728,gallery],[729,hip],[730,lantern],
  [733,corner],[734,paired],[735,apron],[736,rails],[737,monitor]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(pen(shop,row))
  return true
}
