// 西单北街 lots[130..139]。原环分米，源高均为 4 类估值；以它约束最高点。
// 以首边为 u，向对边为 v。双季七站仅作相对明暗依据；分坡、脊位、
// 檐口、材料和开间均为推算，季节性阴影不直接解读为建筑高差。
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])
function draft(g,[,h,,,[r,gc,b],[jun,dec],mask,dm]){
  function pt(u,v,y){
    const axis=i=>((1-v)*((1-u)*dm[i]+u*dm[i+2])+v*((1-u)*dm[i+6]+u*dm[i+4]))/10
    return [axis(0),axis(1),y]
  }
  const corner=[[0,0],[1,0],[1,1],[0,1]]
  const mean=jun.map((x,i)=>(x+dec[i])/2),avg=mean.reduce((s,x)=>s+x,0)/7
  function tone(i,k=0){
    const shift=Math.round(.46*(mean[i]-avg)+k)
    return r*65536+gc*256+b+shift*0x010101
  }
  function face(q,color,mat='panTiles',kind='roof'){
    g.face(mat,q,color,kind,dist(q[0],q[1]),dist(q[0],q[q.length-1]))
  }
  const brick=(q,c)=>face(q,c,'hutongBrick','building')
  function wall(i,y,color,mat='hutongBrick'){
    const a=pt(...corner[i],0),b=pt(...corner[(i+1)%4],0)
    g.band(mat,a,b,y,color,'building',dist(a,b),y)
  }
  function band(i,l,r,y,height,color,d=.03){
    if(!(mask&(1<<i)))return
    const a=pt(...corner[i],y),b=pt(...corner[(i+1)%4],y)
    const dx=b[0]-a[0],dz=b[1]-a[1],s=d/dist(a,b)
    const p=t=>[a[0]+t*dx-s*dz,a[1]+t*dz+s*dx,y]
    g.band('plain',p(l),p(r),height,color,'building',(r-l)*dist(a,b),height)
  }
  function light(i,l,r,y,height,n=2){
    band(i,l,r,y,height,0x465557)
    band(i,l,r,y-.08,.09,0xb6ad99,.052)
    for(let j=1;j<n;j++){
      const t=l+(r-l)*j/n
      band(i,t-.005,t+.005,y,height,0x978979,.05)
    }
  }
  function plate(l,r,s,t,y,z,color,trim){
    const ring=[[l,s],[r,s],[r,t],[l,t]].map(([u,v])=>pt(u,v,y))
    ring.forEach((a,i)=>g.band('plain',a,ring[(i+1)%4],z-y,trim,'roof'))
    g.cap('dustCover',ring.map(([x,z])=>[x,z]),z,color,'roof')
  }
  return {h,pt,tone,face,brick,wall,band,light,plate}
}

function pavilion(g,row){
  // 856 近正方，树冠13%，六月平缓、十二月渐亮；四面收尖。
  const {h,pt,tone,face,wall,band,light}=draft(g,row),e=3.22
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e),peak=pt(.51,.49,h)
  for(const i of [0,1,2,3]){
    wall(i,e,0xb2aaa0)
    band(i,.01,.99,2.92,.26,0x594f44)
  }
  face([a,b,peak],tone(3));face([b,c,peak],tone(6,6))
  face([c,d,peak],tone(4,-7));face([d,a,peak],tone(0))
  band(0,.38,.62,.02,2.62,0x544133)
  light(0,.07,.32,.84,1.78);light(0,.68,.93,.84,1.78)
  light(1,.24,.76,1.2,1.36,4);light(3,.36,.64,1.55,.9)
}

function lantern(g,row){
  // 859 双季起伏小，平顶留中央短采光带。
  const {h,tone,wall,plate,band,light}=draft(g,row)
  for(const i of [0,1,2,3])wall(i,3.65,0xc6bcae,'stone')
  plate(0,1,0,1,3.65,3.9,tone(4),0x928879)
  plate(.21,.75,.34,.61,3.9,4.08,tone(2),0x716c62)
  plate(.23,.73,.36,.59,4.08,h-.11,0x869293,0x53676a)
  plate(.21,.75,.34,.61,h-.11,h,tone(1,12),0xbdb8ab)
  band(3,.11,.45,.03,2.91,0x50493e);light(3,.55,.87,.78,2.07)
  for(const l of [.08,.39,.7])light(0,l,l+.22,.96,1.83,3)
  light(2,.19,.76,2.24,.74,6)
}

function valley(g,row){
  // 861 第三、四站低谷 63/102、105/98；两侧向偏心天沟落坡。
  const {h,pt,tone,face,brick,wall,band,light}=draft(g,row),e=3.71
  const a=pt(0,0,4.38),b=pt(1,0,h),c=pt(1,1,h),d=pt(0,1,4.38)
  const l=pt(.39,0,e),r=pt(.39,1,e)
  wall(0,e,0xbdae9c);wall(2,e,0xbdae9c);wall(1,h,0xb3a38e);wall(3,4.38,0xab9e8f)
  brick([pt(0,0,e),l,a],0xbdae9c);brick([l,pt(1,0,e),b],0xbdae9c)
  brick([pt(1,1,e),r,c],0xbdae9c);brick([r,pt(0,1,e),d],0xbdae9c)
  face([a,l,r,d],tone(0),'plain');face([l,b,c,r],tone(6),'plain')
  band(0,.375,.405,0,e,tone(2));band(0,.12,.31,.02,2.83,0x5d4b37)
  light(0,.5,.92,.86,2.16,5);light(1,.18,.48,2.15,1.1);light(2,.21,.49,1.43,1.37,3)
}

function ribbon(g,row){
  // 862 深仅约3.2米，冬末段较暗；长条单坡，后沿低。
  const {h,pt,tone,face,brick,wall,band,light}=draft(g,row),e=3.88
  wall(0,h,0xbab1a4);wall(2,e,0xa69f91);wall(1,e,0xaba499);wall(3,e,0xaba499)
  brick([pt(1,0,e),pt(1,1,e),pt(1,0,h)],0xaba499)
  brick([pt(0,1,e),pt(0,0,e),pt(0,0,h)],0xaba499)
  const f=u=>pt(u,0,h),back=u=>pt(u,1,e)
  for(const [s,t,i] of [[0,.31,0],[.31,.74,2],[.74,1,5]])face([f(s),f(t),back(t),back(s)],tone(i),'plain')
  band(0,.005,.995,3.62,.22,0x746754)
  for(const t of [.04,.27,.51]){band(0,t,t+.082,.02,2.95,0x53493f);light(0,t+.094,t+.196,1,1.94)}
  light(0,.78,.95,2.17,.8,4);light(3,.21,.79,1.36,1.32)
}

function parapet(g,row){
  // 869 夏166–181冬74–82，整体季差大但各季内部均匀；低平面与三边压顶。
  const {h,tone,wall,plate,band,light}=draft(g,row)
  for(const i of [0,1,2,3])wall(i,3.98,0xcabdad,'stone')
  plate(0,1,0,1,3.98,4.19,tone(3),0xa7927e)
  plate(0,1,0,.055,4.19,h,tone(4,9),0xd2c6b3)
  plate(0,.021,.055,1,4.19,4.44,tone(0),0xbdb09d)
  plate(.979,1,.055,1,4.19,4.44,tone(6),0xbdb09d)
  light(0,.044,.405,.49,2.61,4);light(0,.595,.956,.49,2.61,4)
  band(0,.427,.573,0,3.1,0x43494a);band(0,.02,.98,3.2,.53,0x846b56)
  light(1,.2,.8,1.13,1.95,3);light(2,.14,.86,2.65,.59,7)
}

function inset(g,row){
  // 875 树冠13%，六月64→100、冬季近乎平坦；暗色平台，亮端偏置小间。
  const {h,tone,plate,wall,light,band}=draft(g,row)
  for(const i of [0,1,2,3])wall(i,3.18,0x948d80)
  plate(0,1,0,1,3.18,3.43,tone(1),0x686860)
  plate(.53,.96,.43,.96,3.43,4.41,tone(4),0x978f80)
  plate(.51,.98,.41,.98,4.41,h,tone(6,7),0x716f65)
  plate(.09,.16,.14,.78,3.43,3.58,tone(0),0x554f48)
  band(1,.12,.55,.01,2.74,0x494a43);band(1,.329,.341,.01,2.74,0x292c29,.05)
  light(1,.63,.91,1.25,1.36);light(0,.32,.86,1.8,.83,5)
  light(3,.12,.34,1.12,1.41);light(3,.51,.73,1.12,1.41)
}

function halfHip(g,row){
  // 881 起段两季皆暗，末站196/175；首端斜收，另一端直山墙。
  const {h,pt,tone,wall,face,brick,light,band}=draft(g,row),e=3.36
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const l=pt(.237,.52,h),r=pt(1,.52,h)
  for(const i of [0,1,2,3])wall(i,e,0xc3b8a7)
  face([d,a,l],tone(1));face([a,b,r,l],tone(4));face([c,d,l,r],tone(6))
  brick([b,c,r],0xb0a693)
  band(0,.01,.99,3,.27,0x695543);band(0,.292,.41,.02,2.74,0x664431)
  light(0,.055,.23,.94,1.79,3)
  for(const t of [.46,.64,.82]){light(0,t,t+.133,.67,2.06,3);band(0,t,t+.133,2.24,.08,0x675341,.07)}
  light(1,.36,.68,1.5,1.18);light(2,.08,.45,1.93,.81,5)
}

function twin(g,row){
  // 886 边0邻接887，冬季176→89突降；亮窄跨、暗宽跨并排，端面封山。
  const {h,pt,tone,wall,face,brick,light,band}=draft(g,row),e=3.28
  for(const i of [0,1,2,3])wall(i,e,0xaaa396)
  const front=u=>pt(u,0,e),back=u=>pt(u,1,e)
  for(const [s,m,t,y,i,j] of [[0,.16,.33,4.18,0,1],[.33,.65,1,h,3,5]]){
    const a=pt(m,0,y),b=pt(m,1,y)
    face([front(s),a,b,back(s)],tone(i));face([a,front(t),back(t),b],tone(j))
    brick([front(s),front(t),a],0xaaa396);brick([back(t),back(s),b],0xaaa396)
  }
  band(2,.715,.946,.01,2.89,0x635745);band(2,.826,.835,.01,2.89,0x302e29,.06)
  for(const l of [.053,.267,.481])light(2,l,l+.147,.89,1.86,3)
  light(1,.17,.78,2.04,.71,5);light(3,.24,.58,1.26,1.33,3)
}

function splitPitch(g,row){
  // 887 长边0、2均封闭；末两站同步增亮，短端改作浅坡前室。
  const {h,pt,tone,wall,face,brick,band,light}=draft(g,row),e=3.31
  for(const i of [0,1,2,3])wall(i,e,0xa89d8b)
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const l=pt(0,.44,h),r=pt(.76,.44,h),s=pt(.76,0,e),t=pt(.76,1,e),m=pt(1,.44,3.86)
  face([a,s,r,l],tone(2));face([t,d,l,r],tone(0))
  // 三角分片避免下降的脊产生非共面四边形。
  face([s,b,m],tone(6));face([s,m,r],tone(5));face([c,t,r],tone(5));face([c,r,m],tone(6))
  brick([d,a,l],0xa89d8b);brick([b,c,m],0xa89d8b)
  band(1,.29,.69,0,2.8,0x523e30);band(1,.484,.496,0,2.8,0x2f271e,.05)
  light(1,.055,.232,1.1,1.63);light(1,.753,.93,1.1,1.63)
  light(3,.15,.43,1.67,1.03);light(3,.57,.85,1.67,1.03)
}

function crown(g,row){
  // 925 冬季前五站近90、末站167；偏脊短平顶，末端亮斜面。
  const {h,pt,tone,wall,face,light,band}=draft(g,row),e=3.47
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const l=pt(.24,.34,h),r=pt(.81,.34,h),s=pt(.81,.56,h),t=pt(.24,.56,h)
  for(const i of [0,1,2,3])wall(i,e,0xb8ac98)
  face([a,b,r,l],tone(2));face([b,c,s,r],tone(6));face([c,d,t,s],tone(4))
  face([d,a,l,t],tone(1));face([l,r,s,t],tone(5),'plain')
  band(2,.1,.294,.02,2.89,0x594634);light(2,.36,.9,.81,2.09,5)
  band(2,.06,.94,2.97,.23,0x745b46);light(0,.13,.34,1.59,1.12);light(0,.64,.85,1.59,1.12)
  light(1,.22,.74,1.04,1.76,4)
}

const designs=new Map([
  [856,pavilion],[859,lantern],[861,valley],[862,ribbon],[869,parapet],
  [875,inset],[881,halfHip],[886,twin],[887,splitPitch],[925,crown]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
