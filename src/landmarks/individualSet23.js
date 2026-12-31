// 西单北街 lots[180..189]。源轮廓、估高和邻接位照录（本组四边均开放）。
// 双季七站仅作相对明暗参考；脊位、折坡、分隔、门窗及用材均为推算，非实测。
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]))
function pen(g,[,h,,,[r,v,b],[s,w],mask,dm]){
  const p=[0,2,4,6].map(i=>[dm[i]/10,dm[i+1]/10])
  const [a,c,d,f]=p
  const pt=(x,z,y)=>[...mix(mix(a,c,x),mix(f,d,x),z),y]
  const mean=i=>(s[i]+w[i])/2,avg=s.reduce((sum,_,i)=>sum+mean(i)/7,0)
  const tone=i=>r*65536+v*256+b+Math.round((mean(i)-avg)*.48)*0x010101
  function plane(q,i,mat='panTiles'){
    g.face(mat,q,tone(i),'roof',dist(q[0],q[1]),dist(q[0],q.at(-1)))
  }
  function brick(q,col){
    g.face('hutongBrick',q,col,'building',dist(q[0],q[1]),dist(q[0],q.at(-1)))
  }
  function wall(edges,e,col){
    for(const i of edges){
      const u=p[i],v=p[(i+1)%4]
      g.band('hutongBrick',[...u,0],[...v,0],e,col,'building',dist(u,v),e)
    }
  }
  function bar(i,l,t,y,height,col,depth=.025){
    if(!(mask&(1<<i)))return
    const u=p[i],v=p[(i+1)%4],k=depth/dist(u,v)
    function end(x){const [a,b]=mix(u,v,x);return [a-(v[1]-u[1])*k,b+(v[0]-u[0])*k,y]}
    g.band('plain',end(l),end(t),height,col,'building',dist(u,v)*(t-l),height)
  }
  function light(i,l,t,y,height){
    bar(i,l,t,y,height,0x51483e)
    bar(i,l+.012,t-.012,y+.07,height-.14,0x536669,.042)
    const m=(l+t)/2
    bar(i,m-.004,m+.004,y,height,0x746252,.054)
    bar(i,l,t,y-.07,.08,0xbcb5a6,.07)
  }
  function curb(x,z,u,v,y,top,i){
    const q=[pt(x,z,y),pt(u,z,y),pt(u,v,y),pt(x,v,y)]
    q.forEach((a,j)=>g.band('plain',a,q[(j+1)%4],top-y,0x87837b,'roof'))
    g.cap('dustCover',q.map(([x,z])=>[x,z]),top,tone(i),'roof')
  }
  return {pt,h,plane,brick,wall,bar,light,curb}
}

function apron(g,row){
  // 1280 夏末站骤暗、冬缓降：背坡末段压低成短披檐。
  const {pt:P,h,plane,brick,wall,bar,light}=pen(g,row)
  const e=3.19,a=P(0,0,e),b=P(1,0,e),c=P(1,1,e),d=P(0,1,e)
  const l=P(0,.43,h),r=P(1,.43,h),m=P(0,.79,3.54),n=P(1,.79,3.54)
  wall([0,1,2,3],e,0xbcb5aa)
  plane([a,b,r,l],1);plane([n,m,l,r],4);plane([c,d,m,n],5)
  brick([b,c,n],0xbcb5aa);brick([b,n,r],0xbcb5aa)
  brick([d,a,m],0xbcb5aa);brick([m,a,l],0xbcb5aa)
  bar(2,.02,.98,2.81,.23,0x645140)
  bar(2,.42,.58,.03,2.62,0x53372d)
  for(const x of [.06,.24,.6,.78])light(2,x,x+.15,.73,1.78)
  light(1,.29,.59,1.8,.84);light(0,.62,.83,1.52,1.06)
}

function shortHip(g,row){
  // 1281 两季反差小，近方形，短正脊四坡。
  const {pt:P,h,plane,wall,bar,light}=pen(g,row)
  const e=3.12,a=P(0,0,e),b=P(1,0,e),c=P(1,1,e),d=P(0,1,e)
  const l=P(.34,.5,h),r=P(.67,.5,h)
  wall([0,2],e,0xaba49a);wall([1,3],e,0xb9afa2)
  plane([a,b,r,l],2);plane([b,c,r],0);plane([c,d,l,r],4);plane([d,a,l],6)
  bar(3,.12,.36,.04,2.47,0x4f4135);bar(3,.08,.4,2.52,.17,0x775447)
  light(3,.48,.68,.86,1.59);light(3,.73,.93,.86,1.59)
  for(const x of [.1,.4,.7])light(0,x,x+.17,1.04,1.32)
  light(2,.22,.37,1.72,.71);light(1,.49,.81,1.6,.82)
}

function clipped(g,row){
  // 1296 前三站偏暗，后段两季同亮；一头收山、一头直山。
  const {pt:P,h,plane,brick,wall,bar,light}=pen(g,row)
  const e=3.31,a=P(0,0,e),b=P(1,0,e),c=P(1,1,e),d=P(0,1,e)
  const l=P(0,.55,h),r=P(.78,.55,h)
  wall([0,1,2,3],e,0xc1b9ac)
  plane([a,b,r,l],1);plane([b,c,r],3);plane([c,d,l,r],5)
  brick([d,a,l],0xc1b9ac)
  bar(0,.68,.84,.02,2.72,0x563f32);bar(0,.754,.765,.03,2.69,0x302d29,.05)
  for(const x of [.07,.27,.47])light(0,x,x+.16,.68,2.03)
  bar(0,.045,.94,2.79,.16,0x694a39)
  light(3,.42,.65,2.63,.87);light(2,.18,.38,1.58,1.02);light(2,.64,.84,1.58,1.02)
}

function point(g,row){
  // 1297 首两站显亮，四米小间偏心攒尖。
  const {pt:P,h,plane,wall,bar,light}=pen(g,row)
  const e=3.54,t=P(.46,.41,h),a=P(0,0,e),b=P(1,0,e),c=P(1,1,e),d=P(0,1,e)
  wall([0,1,2,3],e,0xd1cabb)
  plane([a,b,t],0);plane([b,c,t],2);plane([c,d,t],6);plane([d,a,t],4)
  bar(3,.32,.68,.04,2.59,0x594334);light(3,.32,.68,2.71,.46)
  for(const x of [.09,.56])light(0,x,x+.35,1.14,1.68)
  bar(0,.04,.96,3.17,.21,0x716453);light(2,.22,.78,1.93,.71)
}

function capRidge(g,row){
  // 1311 暖色，尾端同步转暗；窄平脊压两侧不等坡。
  const {pt:P,h,plane,brick,wall,bar,light}=pen(g,row)
  const e=3.42,a=P(0,0,e),b=P(1,0,e),c=P(1,1,e),d=P(0,1,e)
  const l=P(0,.55,h),r=P(1,.55,h),m=P(0,.63,h),n=P(1,.63,h)
  wall([0,1,2,3],e,0xbbab99)
  plane([a,b,r,l],1);plane([l,r,n,m],3,'plain');plane([c,d,m,n],6)
  brick([b,c,n,r],0xbbab99);brick([d,a,l,m],0xbbab99)
  bar(3,.11,.39,.04,2.61,0x6c3c30);light(3,.5,.9,.78,1.87)
  light(0,.1,.35,.95,1.74);light(0,.4,.65,.95,1.74);light(0,.7,.89,1.82,.87)
  bar(0,.06,.93,2.32,.07,0x714937,.065);light(1,.46,.7,2.8,.58)
}

function lantern(g,row){
  // 87 夏中段亮，冬亮段后移；方形四坡围小平顶。
  const {pt:P,h,plane,wall,bar,light,curb}=pen(g,row)
  const e=2.97,a=P(0,0,e),b=P(1,0,e),c=P(1,1,e),d=P(0,1,e)
  const y=h-.32,l=P(.32,.36,y),r=P(.68,.36,y),n=P(.68,.72,y),m=P(.32,.72,y)
  wall([0,1,2,3],e,0xa8a399)
  plane([a,b,r,l],0);plane([b,c,n,r],2);plane([c,d,m,n],5);plane([d,a,l,m],6)
  curb(.32,.36,.68,.72,y,h,4)
  bar(0,.39,.61,.02,2.38,0x493e35);bar(0,.35,.65,2.43,.22,0x785c47)
  light(0,.09,.32,.66,1.78);light(0,.68,.91,.66,1.78)
  for(const i of [1,3])for(const x of [.16,.59])light(i,x,x+.25,1.23,1.02)
}

function paired(g,row){
  // 710 长约20米，冬中后部低谷；推算两段错脊，接缝补山墙。
  const {pt:P,h,plane,brick,wall,bar,light}=pen(g,row)
  const e=3.23,a=P(0,0,e),b=P(1,0,e),c=P(1,1,e),d=P(0,1,e)
  const u=P(.58,0,e),v=P(.58,1,e),l=P(0,.48,h),m=P(.58,.48,h)
  const n=P(.58,.48,h-.31),r=P(1,.48,h-.31)
  wall([0,1,2,3],e,0xb8b2a7)
  plane([a,u,m,l],0);plane([v,d,l,m],2);plane([u,b,r,n],5);plane([c,v,n,r],3)
  brick([d,a,l],0xb8b2a7);brick([b,c,r],0xb8b2a7)
  brick([u,n,m],0x99948c);brick([n,v,m],0x99948c)
  for(const x of [.04,.146,.36,.466,.62,.883])light(0,x,x+.08,.77,1.85)
  bar(0,.256,.33,.03,2.66,0x563e33);bar(0,.734,.85,.02,2.65,0x4a4641)
  for(const x of [.02,.58])bar(0,x,x+.009,.02,3.16,0x847669)
  for(const x of [.1,.31,.51,.7,.86])light(2,x,x+.07,1.71,.86)
  light(3,.33,.67,2.51,.58)
}

function narrow(g,row){
  // 832 双季平亮；窄净面，沿长边单侧压边。
  const {h,wall,bar,light,curb}=pen(g,row)
  wall([0,1,2,3],3.86,0xd3c8bb)
  curb(0,0,1,1,3.86,4.06,3);curb(.02,.92,.98,.99,4.06,h,4)
  bar(1,.2,.8,.03,2.81,0x575149);light(1,.2,.8,2.91,.55)
  light(0,.14,.42,1.13,2.01);light(0,.53,.81,1.13,2.01)
  bar(0,.025,.975,3.52,.14,0x978875);light(2,.55,.85,2.21,.75)
}

function offset(g,row){
  // 1252 冬中央局部抬亮，偏置凸台配短横坎。
  const {h,wall,bar,light,curb}=pen(g,row)
  wall([0,2],3.45,0xa59f95);wall([1,3],3.45,0xb7b0a4)
  curb(0,0,1,1,3.45,3.68,1);curb(.24,.33,.63,.56,3.68,h,3)
  curb(.72,.19,.8,.81,3.68,3.86,6)
  bar(3,.61,.84,.02,2.84,0x51443a);bar(3,.58,.87,2.9,.19,0x796250)
  light(3,.08,.29,.79,1.97);light(3,.33,.54,.79,1.97)
  for(const x of [.09,.31,.53,.75])light(2,x,x+.14,1.21,1.31)
  light(0,.18,.5,1.64,.97);light(1,.38,.6,1.89,.67)
}

function channel(g,row){
  // 521 夏后段稍亮，冬中段变暗；低长屋两片平盖留横向浅槽。
  const {h,wall,bar,light,curb}=pen(g,row)
  wall([0,1,2,3],2.76,0xb3ada1)
  curb(0,0,1,1,2.76,2.88,3);curb(0,0,.51,1,2.88,3.02,0);curb(.54,0,1,1,2.88,h,5)
  bar(1,.09,.36,.02,2.45,0x57564f)
  for(const y of [.47,.83,1.19,1.55,1.91,2.27])bar(1,.09,.36,y,.025,0x78766b,.045)
  light(1,.47,.67,.86,1.46);light(1,.71,.91,.86,1.46)
  bar(2,.31,.4,.02,2.38,0x58493b)
  for(const x of [.06,.18,.56,.7,.84])light(2,x,x+.093,1.04,1.24)
  for(const x of [.12,.42,.74])light(0,x,x+.13,1.73,.56)
}

const designs=new Map([
  [1280,apron],[1281,shortHip],[1296,clipped],[1297,point],[1311,capRidge],
  [87,lantern],[710,paired],[832,narrow],[1252,offset],[521,channel]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
