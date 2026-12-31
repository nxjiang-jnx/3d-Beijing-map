// 西单北街 lots[80..89]。轮廓与外露边取源环，4.6m 均为源估高。
// 双季剖面仅约束屋面明暗与反差；分坡、脊位、退台、材质和门窗均为推算，非实测。
const mix=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t]
function pen(g,[,h,,,[r,b,c],[jun,dec],mask,dm]){
  const p=[0,2,4,6].map(i=>[dm[i]/10,dm[i+1]/10])
  const pt=(s,t,y)=>[...mix(mix(p[0],p[1],s),mix(p[3],p[2],s),t),y]
  const mean=a=>a.reduce((s,v)=>s+v,0)/a.length
  const range=a=>Math.max(...a)-Math.min(...a)
  const bias=((mean(jun)+mean(dec))/2-mean([r,b,c]))*.33
  const contrast=5+(range(jun)+range(dec))*.19
  const tone=k=>r*65536+b*256+c+Math.round(bias+contrast*k)*0x010101
  const roof=(k,...q)=>g.face('dustCover',q,tone(k),'roof')
  const cheek=(...q)=>g.face('plain',q,0xa59b88,'building')
  function wall(i,y,color,mat='hutongBrick'){
    const a=p[i],b=p[(i+1)%4]
    g.band(mat,[...a,0],[...b,0],y,color,'building',Math.hypot(b[0]-a[0],b[1]-a[1]),y)
  }
  function mark(i,l,r,y,dy,color,d=.03){
    if(!(mask&(1<<i)))return
    const a=p[i],b=p[(i+1)%4],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)
    const end=t=>[a[0]+dx*t-d*dz/len,a[1]+dz*t+d*dx/len,y]
    g.band('plain',end(l),end(r),dy,color,'building',len*(r-l),dy)
  }
  function light(i,l,r,y,dy){
    mark(i,l,r,y,dy,0x46595c)
    mark(i,l,r,y-.09,.09,0xc4beb1,.065)
    const mid=(l+r)/2
    mark(i,mid-.009,mid+.009,y,dy,0x988d79,.05)
  }
  function block(l,r,s,t,y,top,k){
    const q=[pt(l,s,y),pt(r,s,y),pt(r,t,y),pt(l,t,y)]
    q.forEach((a,i)=>{
      const b=q[(i+1)%4]
      g.band('plain',a,b,top-y,tone(k-.8),'roof',Math.hypot(a[0]-b[0],a[1]-b[1]),top-y)
    })
    g.cap('dustCover',q.map(([x,z])=>[x,z]),top,tone(k),'roof')
  }
  return {pt,h,roof,cheek,wall,mark,light,block}
}

function grayCourt(g,row){
  // 682 两季各自平缓，冬季整体暗；低平顶，前后压檐不同高。
  const {wall,mark,light,block,h}=pen(g,row),e=h-.36
  for(const i of [0,1,2,3])wall(i,e,0xb8b3a7)
  block(0,1,0,1,e,h-.21,0)
  block(0,1,0,.055,h-.21,h,.32)
  block(.02,.98,.96,1,h-.21,h-.07,-.3)
  mark(0,.06,.26,0,2.87,0x614637)
  mark(0,.04,.28,2.87,.16,0x49392d,.13)
  light(0,.34,.59,.84,1.93);light(0,.67,.92,.84,1.93)
  light(1,.29,.68,1.48,1.31);light(3,.13,.38,1.72,.98)
  for(const x of [.15,.43,.71])light(2,x,x+.14,2,.77)
}

function paleHip(g,row){
  // 694 夏冬均由高亮转暗，推算长明坡、短暗坡与收山。
  const {pt,h,roof,wall,light,mark}=pen(g,row),e=h-1.06
  for(const i of [0,1,2,3])wall(i,e,0xd5cbb7,'stone')
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const u=pt(.19,.67,h),v=pt(.81,.67,h)
  roof(.76,a,b,v,u);roof(.18,b,c,v);roof(-1.25,c,d,u,v);roof(-.45,d,a,u)
  mark(2,.39,.61,0,2.89,0x663f31)
  for(const x of [.05,.66]){light(2,x,x+.29,.7,2.11);mark(2,x,x+.29,2.26,.08,0xb8a991,.06)}
  mark(2,0,1,3.14,.23,0x714e38)
  light(0,.2,.39,1.6,1);light(0,.61,.8,1.6,1)
  light(1,.6,.85,1.2,1.5);light(3,.15,.4,1.2,1.5)
}

function partyWing(g,row){
  // 695 边2贴邻不设洞；中段两季较亮，长条平屋面两端落阶。
  const {h,block,wall,light,mark}=pen(g,row),e=h-.65
  wall(2,e,0xa8a396);wall(0,e,0xc2bcab);wall(1,e,0xbcb39f);wall(3,e,0xbcb39f)
  block(0,1,0,1,e,e+.13,-.54)
  block(.23,.79,0,1,e+.13,h,.75)
  block(0,.23,.87,1,e+.13,h-.28,0)
  block(.79,1,.87,1,e+.13,h-.28,0)
  for(const x of [.034,.14,.31,.45,.59,.83])light(0,x,x+.079,1,1.63)
  for(const x of [.232,.708])mark(0,x,x+.066,0,2.8,0x584739)
  mark(0,.22,.79,3.12,.18,0x837666,.09)
  light(1,.22,.78,1.43,1.32);light(3,.17,.54,2.1,.65)
}

function valley(g,row){
  // 699 中部两季低谷；推算浅内折，两边檐口不等高。
  const {pt,h,wall,roof,cheek,mark,light}=pen(g,row),e=h-.81
  wall(0,h-.19,0xafa797);wall(2,h,0xbdb5a1)
  wall(1,e,0xb2aa99);wall(3,e,0xb2aa99)
  const a=pt(0,0,h-.19),b=pt(1,0,h-.19),c=pt(1,1,h),d=pt(0,1,h)
  const u=pt(0,.43,e),v=pt(1,.43,e)
  roof(-.48,a,b,v,u);roof(.82,u,v,c,d)
  cheek(pt(1,0,e),v,b);cheek(v,pt(1,1,e),c)
  cheek(pt(0,1,e),u,d);cheek(u,pt(0,0,e),a)
  mark(0,.57,.92,0,2.93,0x604636);mark(0,.74,.75,0,2.93,0x342d25,.06)
  light(0,.09,.47,.78,2.13);light(3,.27,.68,1.46,1.27)
  light(2,.15,.84,2.28,.64);mark(1,.08,.92,.05,.41,0x817969)
}

function rim(g,row){
  // 702 两季平稳，末端微亮，三面薄压顶，短端开口排水。
  const {h,wall,block,light,mark}=pen(g,row),e=h-.39
  for(const i of [0,1,2,3])wall(i,e,0xc2bbae,'stone')
  block(0,1,0,1,e,h-.24,-.18)
  block(0,1,.94,1,h-.24,h,.79)
  block(0,1,0,.05,h-.24,h-.09,.1)
  block(0,.028,.05,.94,h-.24,h-.05,.45)
  mark(1,.19,.81,0,3.02,0x655748);mark(1,.19,.81,2.42,.42,0x48595b,.05)
  for(const x of [.09,.38,.67])light(0,x,x+.21,1.13,1.78)
  light(2,.13,.37,1.9,.92);light(2,.64,.88,1.9,.92)
  light(3,.29,.71,1.17,1.68)
}

function narrowShed(g,row){
  // 703 夏季近恒亮，冬末稍暗，推算向后缓降的单坡。
  const {pt,h,roof,cheek,wall,mark,light}=pen(g,row),e=h-.46
  wall(0,h,0xc7bfb1);wall(1,e,0xadab9f);wall(2,e,0xadab9f);wall(3,e,0xadab9f)
  const a=pt(0,0,h),b=pt(1,0,h),c=pt(1,1,e),d=pt(0,1,e)
  roof(0,a,b,c,d);cheek(pt(1,0,e),c,b);cheek(d,pt(0,0,e),a)
  mark(0,0,1,3.25,.48,0x827569)
  for(const x of [.045,.31])light(0,x,x+.23,.5,2.51)
  mark(0,.59,.78,0,3.01,0x574336);light(0,.81,.95,1.04,1.97)
  light(1,.26,.74,2.24,.74);light(2,.35,.67,2.49,.53)
  mark(3,.07,.93,.02,.62,0x89867e)
}

function rearLantern(g,row){
  // 706 双季末端抬亮，长平顶后侧推算窄高窗带。
  const {h,wall,block,mark,light}=pen(g,row),e=h-.83
  for(const i of [0,1,2,3])wall(i,e,0xb0ada3)
  block(0,1,0,1,e,e+.18,-.32)
  block(.085,.935,.68,.94,e+.18,h-.12,-1.38)
  block(.074,.946,.65,.97,h-.12,h,1.12)
  for(const x of [.026,.118,.302,.394,.486,.578,.769,.861])light(0,x,x+.068,.9,1.87)
  for(const x of [.205,.67]){
    mark(0,x,x+.082,0,2.79,0x674535)
    mark(0,x-.012,x+.094,2.79,.16,0x514538,.17)
  }
  for(const x of [.09,.29,.49,.69])light(2,x,x+.13,2.15,.63)
  light(1,.34,.71,1.51,1.13);light(3,.2,.8,1.51,1.13)
}

function offsetRidge(g,row){
  // 707 夏季亮暗分界显著，冬季差异小；窄长偏脊，暗坡近檐再折。
  const {pt,h,wall,cheek,roof,light,mark}=pen(g,row),e=h-.98
  for(const i of [0,1,2,3])wall(i,e,0xafa99a)
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const u=pt(0,.58,h),v=pt(1,.58,h),s=pt(0,.88,e+.17),t=pt(1,.88,e+.17)
  roof(1,a,b,v,u);roof(-.58,u,v,t,s);roof(-1.11,s,t,c,d)
  // 内折山墙按折点剖分，避免三角面越出坡线。
  const m=pt(1,.58,e),n=pt(0,.58,e)
  cheek(b,m,v);cheek(m,c,t);cheek(m,t,v)
  cheek(d,n,s);cheek(s,n,u);cheek(n,a,u)
  mark(0,0,1,3.04,.26,0x564839)
  for(const x of [.025,.345,.665]){
    mark(0,x,x+.074,0,2.73,0x694534)
    light(0,x+.09,x+.183,.79,1.92);light(0,x+.196,x+.29,.79,1.92)
  }
  for(const x of [.13,.4,.67])light(2,x,x+.19,1.91,.81)
  light(1,.28,.72,1.74,.95);light(3,.28,.72,1.74,.95)
}

function pyramid(g,row){
  // 708 两季后段升亮，方院小屋推算偏心攒尖。
  const {pt,h,wall,roof,mark,light}=pen(g,row),e=h-1.26
  for(const i of [0,1,2,3])wall(i,e,0xbdb3a2)
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e),v=pt(.56,.39,h)
  roof(-.89,a,b,v);roof(-.22,b,c,v);roof(1.13,c,d,v);roof(.16,d,a,v)
  mark(0,.37,.63,0,2.69,0x674032)
  light(0,.065,.31,.88,1.79);light(0,.69,.935,.88,1.79)
  for(const i of [1,3]){light(i,.16,.4,1.21,1.36);light(i,.6,.84,1.21,1.36)}
  mark(2,.05,.95,.01,.43,0x8c8477)
}

function diagonalCourt(g,row){
  // 717 夏升冬降，压低色差；推算斜置小院平顶带 L 形高边。
  const {h,wall,block,light,mark}=pen(g,row),e=h-.56
  wall(0,e,0xaba797);wall(1,e,0xa49e92);wall(2,e,0xb9b2a3);wall(3,e,0xa49e92)
  block(0,1,0,1,e,e+.16,-.14)
  block(0,.29,0,1,e+.16,h,.35)
  block(.29,1,0,.21,e+.16,h,.35)
  mark(2,.08,.32,0,2.77,0x513c32)
  light(2,.4,.64,.73,2.04);light(2,.69,.93,.73,2.04)
  mark(2,.37,.96,2.87,.13,0x756654,.12)
  light(0,.34,.6,1.87,.97);light(1,.15,.55,1.46,1.29)
  mark(3,.08,.92,.04,.47,0x81776a)
}

const designs=new Map([
  [682,grayCourt],[694,paleHip],[695,partyWing],[699,valley],[702,rim],
  [703,narrowShed],[706,rearLantern],[707,offsetRidge],[708,pyramid],[717,diagonalCourt]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
