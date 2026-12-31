// 西单北街 lots[160..169]。原环、露面位、RGB 与六月/十二月横断亮度取自源行。
// 总高为源估值；坡向、分脊、台阶、材料、门窗与细部均为推算，并非实测。
// u 沿首边，v 向对边，落差从估算最高点向下量。只共享点、面及门窗构件。
function pen(g,[,h,,,[r,b,c],[jun,dec],mask,dm]){
  const p=[0,2,4,6].map(i=>[dm[i]/10,dm[i+1]/10])
  const lerp=(a,b,t)=>a+(b-a)*t
  const pt=(u,v,drop=0)=>[0,1].map(i=>lerp(lerp(p[0][i],p[1][i],u),lerp(p[3][i],p[2][i],u),v)).concat(h-drop)
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])
  const mean=a=>a.reduce((s,x)=>s+x,0)/a.length
  const light=jun.map((x,i)=>(x+dec[i])/2)
  function roof(q,i,mat='dustCover',bias=0){
    const k=Math.round((light[i]-mean(light))*.65+bias)
    g.face(mat,q,r*65536+b*256+c+k*0x010101,'roof',dist(q[0],q[1]),dist(q[0],q.at(-1)))
  }
  function wall(a,b,color,base=0,mat='hutongBrick'){
    const foot=([x,z])=>[x,z,base]
    g.face(mat,[foot(a),foot(b),b,a],color,'building',dist(foot(a),foot(b)),Math.max(a[2],b[2])-base)
  }
  function bar(i,l,t,y,height,color,d=.024){
    if(!(mask&(1<<i)))return
    const [x,z]=p[i],[u,v]=p[(i+1)%4],dx=u-x,dz=v-z,len=Math.hypot(dx,dz)
    const at=s=>[x+s*dx-d*dz/len,z+s*dz+d*dx/len,y]
    g.band('plain',at(l),at(t),height,color,'building',len*(t-l),height)
  }
  function pane(i,l,t,y=1,height=1.65,n=2){
    bar(i,l,t,y,height,0x445456)
    bar(i,l,t,y-.09,.09,0xbdb6a8,.06)
    for(let j=1;j<n;j++){
      const x=lerp(l,t,j/n)
      bar(i,x-.004,x+.004,y,height,0xa39784,.045)
    }
  }
  return {pt,roof,wall,bar,pane,h}
}

function rearLift(g,row){
  // 1014 夏近匀、冬79→99，推算后缘抬高的单坡，四面独立。
  const {pt:P,roof,wall,bar,pane}=pen(g,row)
  const a=P(0,0,.56),b=P(1,0,.56),c=P(1,1),d=P(0,1)
  const l=P(0,.25,.42),r=P(1,.25,.42)
  wall(a,b,0xa89c89);wall(b,c,0xb5ada0);wall(c,d,0xb5ada0);wall(d,a,0xa89c89)
  roof([a,b,r,l],0);roof([l,r,c,d],4)
  bar(0,.07,.28,0,2.64,0x513e33);pane(0,.37,.89,.92,1.8,3)
  bar(0,.03,.95,3.53,.17,0x564d40);pane(1,.26,.63);pane(2,.11,.4,1.73,1);pane(3,.62,.88)
}

function endStep(g,row){
  // 1018 边1贴邻。双季中段116/127，推算短端低台接中部高屋面。
  const {pt:P,roof,wall,pane,bar,h}=pen(g,row)
  const a=P(0,0,.72),b=P(.29,0,.72),c=P(.29,1,.72),d=P(0,1,.72)
  const e=P(.29,0),f=P(1,0),k=P(1,1),m=P(.29,1)
  wall(a,b,0x938c80);wall(c,d,0x938c80);wall(d,a,0x938c80);roof([a,b,c,d],0)
  wall(e,f,0xbcb4a5);wall(f,k,0x999388);wall(k,m,0xbcb4a5);wall(m,e,0x91877b,h-.72)
  roof([e,f,k,m],3)
  bar(0,.055,.237,0,2.48,0x503d31);bar(0,.04,.26,2.48,.2,0x79624b,.09)
  pane(0,.36,.59);pane(0,.68,.94);pane(2,.12,.54,1.54,1.1,4);pane(3,.24,.64,2.16,.63)
}

function shallowHip(g,row){
  // 1019 夏117~120，冬末段升至86；低缓四坡，边3封实。
  const {pt:P,roof,wall,pane,bar}=pen(g,row)
  const a=P(0,0,.48),b=P(1,0,.48),c=P(1,1,.48),d=P(0,1,.48),l=P(.14,.6),r=P(.83,.6)
  wall(a,b,0xafa694);wall(b,c,0xafa694);wall(c,d,0x9e998e);wall(d,a,0x928b80)
  roof([a,b,r,l],1,'panTiles');roof([b,c,r],3,'panTiles',-5)
  roof([c,d,l,r],6,'panTiles');roof([d,a,l],2,'panTiles',3)
  for(const x of [.04,.235,.65,.83])pane(0,x,x+.137,.74,2.06)
  bar(0,.446,.588,0,2.89,0x644738);bar(0,.515,.521,0,2.89,0x312620,.05)
  bar(0,0,1,3.43,.23,0x675846);pane(1,.35,.67,1.88,.82);pane(2,.2,.48,1.6,1.14,4)
}

function offsetGable(g,row){
  // 1021 边0共墙，冬109→201、夏中后131；推算偏脊及较亮的院侧长坡。
  const {pt:P,roof,wall,pane,bar}=pen(g,row)
  const a=P(0,0,.59),b=P(1,0,.59),c=P(1,1,.89),d=P(0,1,.89),l=P(0,.37),r=P(1,.37)
  wall(a,b,0x999187);wall(b,r,0xb4aa9a);wall(r,c,0xb4aa9a)
  wall(c,d,0xc1b6a5);wall(d,l,0xaea596);wall(l,a,0xaea596)
  roof([a,b,r,l],1,'panTiles');roof([c,d,l,r],5,'panTiles')
  for(const x of [.033,.202,.372,.69,.85])pane(2,x,x+.119,.8,1.94,3)
  bar(2,.537,.646,0,2.86,0x633d2b);bar(2,.01,.99,3.1,.27,0x69533e)
  pane(1,.28,.65,1.24,1.47);pane(3,.54,.8,2.53,.58)
}

function clerestory(g,row){
  // 1022 首边不露，132/85 至153/137，推算暗侧短披接高侧采光带。
  const {pt:P,roof,wall,pane,bar,h}=pen(g,row)
  const a=P(0,0,1.21),b=P(1,0,1.21),l=P(0,.32,.91),r=P(1,.32,.91)
  const m=P(0,.32),n=P(1,.32),c=P(1,1,.53),d=P(0,1,.53)
  wall(a,b,0x948e85);wall(b,r,0xb9b1a4);wall(l,a,0xb9b1a4);roof([a,b,r,l],0)
  wall(m,n,0x566667,h-.91,'plain');wall(n,c,0xc4bcb0);wall(c,d,0xc4bcb0);wall(d,m,0xc4bcb0)
  roof([m,n,c,d],4);bar(1,.49,.78,0,2.75,0x5b4736)
  pane(2,.065,.432,.58,2.37,4);pane(2,.543,.912,.58,2.37,4)
  bar(2,.04,.94,2.27,.1,0x8d806a,.05);pane(3,.1,.52,1.68,.98,3)
}

function ribbon(g,row){
  // 1023 夏102→124、冬中部回落，推算低平长屋面与偏后窄天窗。
  const {pt:P,roof,wall,pane,bar,h}=pen(g,row)
  const a=P(0,0,.42),b=P(1,0,.42),c=P(1,1,.42),d=P(0,1,.42)
  wall(a,b,0xaea391);wall(b,c,0x968e83);wall(c,d,0xaea391);wall(d,a,0x968e83)
  const l=P(0,.34,.42),r=P(1,.34,.42)
  roof([a,b,r,l],0);roof([l,r,c,d],6)
  const e=P(.16,.48,.19),f=P(.78,.48,.19),k=P(.78,.71),m=P(.16,.71)
  wall(e,f,0x747974,h-.42);wall(f,k,0x888782,h-.42);wall(k,m,0x888782,h-.42);wall(m,e,0x888782,h-.42)
  roof([e,f,k,m],3,'plain',-14)
  for(const x of [.04,.38,.714]){
    bar(0,x,x+.084,0,2.55,0x564536);pane(0,x+.1,x+.244,1,1.55,3)
  }
  pane(1,.22,.77,2.1,.84);pane(2,.09,.38);pane(2,.6,.91);pane(3,.31,.69)
}

function brokenPitch(g,row){
  // 1037 中后冬91/97，尾站149/187，推算折坡带短陡后檐。
  const {pt:P,roof,wall,pane,bar}=pen(g,row)
  const a=P(0,0,.95),b=P(1,0,.95),c=P(1,1,.84),d=P(0,1,.84)
  const l=P(0,.39),r=P(1,.39),m=P(0,.74,.26),n=P(1,.74,.26)
  roof([a,b,r,l],1,'panTiles');roof([l,r,n,m],4,'panTiles',-6);roof([m,n,c,d],6,'panTiles')
  wall(a,b,0xa39987);wall(b,r,0xb5ab9d);wall(r,n,0xb5ab9d);wall(n,c,0xb5ab9d)
  wall(c,d,0xafa699);wall(d,m,0xaba194);wall(m,l,0xaba194);wall(l,a,0xaba194)
  pane(0,.09,.39,.85,1.93,3);pane(0,.6,.9,.85,1.93,3);bar(0,.432,.562,0,2.8,0x533729)
  pane(1,.18,.42);pane(1,.57,.81);pane(2,.33,.66,1.7,1.2,3);bar(3,.31,.54,0,2.5,0x665041)
}

function lantern(g,row){
  // 1040 小方屋，夏增冬减，推算近等亮的截顶攒尖。
  const {pt:P,roof,wall,pane,bar}=pen(g,row)
  const a=P(0,0,.73),b=P(1,0,.73),c=P(1,1,.73),d=P(0,1,.73)
  const e=P(.36,.31),f=P(.64,.31),k=P(.64,.6),m=P(.36,.6)
  wall(a,b,0xbeb6a6);wall(b,c,0xa99e90);wall(c,d,0xa99e90);wall(d,a,0xbeb6a6)
  roof([a,b,f,e],1,'panTiles');roof([b,c,k,f],3,'panTiles',-7);roof([c,d,m,k],5,'panTiles')
  roof([d,a,e,m],2,'panTiles',4);roof([e,f,k,m],3)
  bar(0,.32,.68,0,2.72,0x513f33);pane(0,.32,.68,2.79,.43,3)
  pane(1,.21,.78,1.05,1.59,3);pane(2,.35,.65,2.17,.76);pane(3,.18,.74,1.05,1.59,3)
}

function cornerRoom(g,row){
  // 1096 树冠10%，双季后段134/80、139/99，推算后角较高，余部L形平顶。
  const {pt:P,roof,wall,pane,bar,h}=pen(g,row)
  const a=P(0,0,.64),b=P(1,0,.64),r=P(1,.54,.64),l=P(0,.54,.64)
  const m=P(.57,.54,.64),n=P(.57,1,.64),d=P(0,1,.64)
  roof([a,b,r,l],2);roof([l,m,n,d],5)
  wall(a,b,0xb4ac99);wall(b,r,0x9f9687);wall(n,d,0xb4ac99);wall(d,a,0x9f9687)
  const e=P(.57,.54),f=P(1,.54),c=P(1,1),k=P(.57,1)
  wall(e,f,0x998f82,h-.64);wall(f,c,0xbeb4a2);wall(c,k,0xbeb4a2);wall(k,e,0x988e81,h-.64)
  roof([e,f,c,k],5,'dustCover',5)
  pane(0,.06,.31);pane(0,.41,.65);bar(0,.76,.918,0,2.63,0x624c39)
  pane(1,.61,.92,1.44,1.5);pane(2,.11,.32);pane(2,.54,.89,1.95,.79,4);pane(3,.14,.45)
}

function twinFold(g,row){
  // 1099 前中部115/108，后缘161/144；推算双披谷沟及偏高后脊。
  const {pt:P,roof,wall,pane,bar}=pen(g,row)
  const a=P(0,0,.33),b=P(1,0,.33),l=P(0,.43,.78),r=P(1,.43,.78)
  const m=P(0,.75),n=P(1,.75),c=P(1,1,.41),d=P(0,1,.41)
  wall(a,b,0xafa794);wall(b,r,0xa49a89);wall(r,n,0xa49a89);wall(n,c,0xa49a89)
  wall(c,d,0xbeb39e);wall(d,m,0xb1a692);wall(m,l,0xb1a692);wall(l,a,0xb1a692)
  roof([a,b,r,l],2);roof([l,r,n,m],4,'panTiles');roof([m,n,c,d],6,'panTiles')
  pane(0,.09,.45,1.41,1.39,3);pane(0,.57,.89,1.41,1.39,3);pane(1,.23,.69,1.98,.88)
  bar(2,.103,.348,0,2.81,0x5a4030);bar(2,.07,.39,2.82,.22,0x70553e,.1)
  pane(2,.46,.92,.77,2.04,4);pane(3,.1,.39);pane(3,.63,.89)
}

const designs=new Map([
  [1014,rearLift],[1018,endStep],[1019,shallowHip],[1021,offsetGable],[1022,clerestory],
  [1023,ribbon],[1037,brokenPitch],[1040,lantern],[1096,cornerRoom],[1099,twinFold]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
