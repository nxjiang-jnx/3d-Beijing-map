// 西单北街 lots[150..159]。源面按分米还原；高度均为来源4估值。
// 双季条带只约束相对亮度，阴影亦可致折变。脊线、坡度、收边、门窗及用材均为推算。
function pen(g,[,h,,,[red,green,blue],[jun,dec],mask,dm]){
  const p=[0,2,4,6].map(i=>[dm[i]/10,dm[i+1]/10])
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
  // u 沿首边，v 沿双季采样方向，落差自最高点向下计。
  const pt=(u,v,drop=0)=>[...mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v),h-drop]
  const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]))
  const ground=([x,z])=>[x,z,0]
  function wall(a,b,color,mat='hutongBrick'){
    g.face(mat,[ground(a),ground(b),b,a],color,'building',dist(ground(a),ground(b)),(a[2]+b[2])/2)
  }
  const light=jun.map((x,i)=>(x+dec[i])/2)
  const mean=light.reduce((a,b)=>a+b)/7
  function roof(q,station,mat='panTiles',bias=0){
    const k=Math.round((light[station]-mean)*.58+bias)
    const rgb=red*65536+green*256+blue+k*0x010101
    g.face(mat,q,rgb,'roof',dist(q[0],q[1]),dist(q[0],q[q.length-1]))
  }
  function bar(i,l,r,y,t,color,d=.028){
    if(!(mask&(1<<i)))return
    const a=p[i],b=p[(i+1)%4],len=dist(a,b)
    const pos=s=>[a[0]+(b[0]-a[0])*s-(b[1]-a[1])*d/len,a[1]+(b[1]-a[1])*s+(b[0]-a[0])*d/len,y]
    g.band('plain',pos(l),pos(r),t,color,'building',len*(r-l),t)
  }
  function pane(i,l,r,y,t){
    bar(i,l,r,y,t,0x465657)
    bar(i,l,r,y-.09,.1,0xb6ac98,.06)
    const m=(l+r)/2
    bar(i,m-.028*(r-l),m+.028*(r-l),y,t,0x948976,.05)
  }
  return {pt,wall,roof,bar,pane}
}

function narrow(g,row){
  // 979 两端贴邻；冬季100→185，向末侧加宽亮坡，脊顶窄平压瓦。
  const {pt,wall,roof,bar,pane}=pen(g,row)
  const a=pt(0,0,.89),b=pt(1,0,.89),c=pt(1,1,.72),d=pt(0,1,.72)
  const l=pt(0,.39),r=pt(1,.39),s=pt(1,.43),t=pt(0,.43)
  wall(a,b,0xb3a997);wall(c,d,0xc8bcab)
  for(const [x,y] of [[b,r],[r,s],[s,c],[d,t],[t,l],[l,a]])wall(x,y,0x928c81)
  roof([a,b,r,l],1);roof([l,r,s,t],3,'plain',-23);roof([c,d,t,s],5)
  for(const x of [.04,.205,.37,.685,.85])pane(2,x,x+.111,.81,1.91)
  bar(2,.503,.65,0,2.84,0x594436);bar(2,.015,.985,3.1,.23,0x645449)
  for(const x of [.13,.46,.79])pane(0,x,x+.08,2.03,.69)
}
function shortHip(g,row){
  // 982 首边共墙，夏季近均匀、冬季后段强亮；一端收山，另一端半长斜脊。
  const {pt,wall,roof,bar,pane}=pen(g,row)
  const a=pt(0,0,1.14),b=pt(1,0,1.14),c=pt(1,1,1.14),d=pt(0,1,1.14)
  const l=pt(0,.53),r=pt(.76,.53)
  wall(a,b,0x928b7d);wall(b,c,0xada293);wall(c,d,0xbfb39d);wall(d,l,0xa79c88);wall(l,a,0xa79c88)
  roof([a,b,r,l],1);roof([b,c,r],3);roof([c,d,l,r],5)
  pane(1,.29,.71,1.33,1.22);pane(3,.12,.38,1.61,1);pane(3,.62,.88,1.61,1)
  bar(2,.09,.28,0,2.69,0x503930);pane(2,.35,.59,.79,1.87);pane(2,.65,.9,.79,1.87)
  bar(2,.065,.925,2.73,.19,0x625449)
}
function shaded(g,row){
  // 985 树冠21%，夏152→99而冬差小；边2相邻，低檐附坡接主坡。
  const {pt,wall,roof,bar,pane}=pen(g,row)
  const a=pt(0,0,.84),b=pt(1,0,.84),c=pt(1,1,1.12),d=pt(0,1,1.12)
  const l=pt(0,.44),r=pt(1,.44),s=pt(1,.77,.81),t=pt(0,.77,.81)
  wall(a,b,0xc5b69f);wall(c,d,0x8f8577)
  for(const [x,y] of [[b,r],[r,s],[d,t],[t,l],[l,a],[s,c]])wall(x,y,0xab9d87)
  roof([a,b,r,l],1);roof([l,r,s,t],4);roof([t,s,c,d],6,'dustCover',-6)
  for(const x of [.045,.237,.57,.762]){
    pane(0,x,x+.161,.71,2.07);bar(0,x,x+.161,2.24,.075,0x594737,.052)
  }
  bar(0,.427,.541,0,2.85,0x573b30);bar(0,.02,.98,3.17,.2,0x514537)
  pane(1,.23,.49,1.65,.94);pane(3,.42,.8,1.26,1.36)
}
function kiosk(g,row){
  // 996 两季均亮，小进深单向微落水，前部薄挑眉。
  const {pt,wall,roof,bar,pane}=pen(g,row)
  const a=pt(0,0),b=pt(1,0),c=pt(1,1,.19),d=pt(0,1,.19)
  wall(a,b,0xd2ccbf,'stone');wall(b,c,0xbcb7ad);wall(c,d,0xbfb9af);wall(d,a,0xc3bcad)
  roof([a,b,c,d],2,'dustCover')
  roof([pt(.035,0,1.22),pt(.035,-.11,1.31),pt(.96,-.11,1.31),pt(.96,0,1.22)],4,'plain',-26)
  pane(0,.07,.62,.48,2.44);bar(0,.69,.93,0,2.94,0x394547);bar(0,.04,.96,3.44,.72,0x928476)
  pane(1,.18,.72,1.4,1.47);pane(2,.39,.81,2.33,.66);pane(3,.26,.68,1.73,1.13)
}
function bevel(g,row){
  // 997 双季缓升，窄背坡接宽浅坡，两个山尖均削成小斜面。
  const {pt,wall,roof,bar,pane}=pen(g,row)
  const a=pt(0,0,.66),b=pt(1,0,.66),c=pt(1,1,.66),d=pt(0,1,.66)
  const l=pt(.09,.32),r=pt(.86,.32)
  wall(a,b,0xb9afa5);wall(b,c,0xc6bcab);wall(c,d,0xd1c6b5);wall(d,a,0xb5aba0)
  roof([a,b,r,l],0);roof([b,c,r],2);roof([c,d,l,r],5);roof([d,a,l],3)
  pane(0,.14,.39,1.94,.93);pane(0,.62,.87,1.94,.93);pane(1,.35,.68,1.23,1.57)
  pane(2,.055,.34,.69,2.14);pane(2,.66,.945,.69,2.14);bar(2,.385,.615,0,2.91,0x654638)
  bar(2,.365,.635,2.96,.21,0x917758);pane(3,.19,.78,1.07,1.75)
}
function lantern(g,row){
  // 998 近方形，中心夏179冬112反转，不判实测脊；四坡围偏心平顶。
  const {pt,wall,roof,bar,pane}=pen(g,row)
  const a=pt(0,0,1.21),b=pt(1,0,1.21),c=pt(1,1,1.21),d=pt(0,1,1.21)
  const l=pt(.28,.34),r=pt(.72,.34),s=pt(.72,.57),t=pt(.28,.57)
  wall(a,b,0xb4a995);wall(b,c,0xada491);wall(c,d,0xbdb19e);wall(d,a,0xb4aa99)
  roof([a,b,r,l],0);roof([b,c,s,r],4);roof([c,d,t,s],6);roof([d,a,l,t],2);roof([l,r,s,t],3,'dustCover')
  for(const i of [1,3])for(const x of [.08,.398,.716])pane(i,x,x+.197,1.12,1.45)
  bar(0,.33,.67,0,2.81,0x603f32);bar(0,.493,.507,0,2.81,0x31231c,.05)
  pane(0,.06,.26,.88,1.83);pane(0,.74,.94,.88,1.83);bar(0,.02,.98,2.91,.23,0x665044)
  pane(2,.135,.43,1.53,1.07);pane(2,.57,.865,1.53,1.07)
}
function split(g,row){
  // 1001 夏季第二带极暗，冬末带亮；低前披与高后坡之间推算竖向高窗。
  const {pt,wall,roof,bar,pane}=pen(g,row)
  const a=pt(0,0,1.31),b=pt(1,0,1.31),c=pt(1,1,.62),d=pt(0,1,.62)
  const l=pt(0,.36),r=pt(1,.36),m=pt(0,.36,.91),n=pt(1,.36,.91)
  wall(a,b,0xa59d8e);wall(b,n,0xa59d8e);wall(r,c,0xbfb39d);wall(c,d,0xcabda7);wall(d,l,0xbfb39d);wall(m,a,0xa59d8e)
  roof([a,b,n,m],1,'dustCover');roof([c,d,l,r],5)
  for(const [u,v,color] of [[0,.1,0x776956],[.1,.46,0x526363],[.46,.54,0x776956],[.54,.9,0x526363],[.9,1,0x776956]])
    g.band('plain',pt(u,.36,.91),pt(v,.36,.91),.91,color,'building',7.86*(v-u),.91)
  pane(0,.1,.47,1.17,1.34);bar(0,.64,.87,0,2.65,0x514438);pane(1,.49,.87,.98,1.92)
  pane(3,.2,.48,1.2,1.49);for(const x of [.06,.36,.66])pane(2,x,x+.25,.67,2.37)
}
function terrace(g,row){
  // 1005 共墙0，树冠25%，夏平冬缓升；长屋两端低台，中间抬高。
  const {pt,wall,roof,bar,pane}=pen(g,row)
  for(const [u,v,drop,k] of [[0,.21,.64,-6],[.21,.86,0,0],[.86,1,.38,4]]){
    const a=pt(u,0,drop+.13),b=pt(v,0,drop+.13),c=pt(v,1,drop),d=pt(u,1,drop)
    wall(a,b,0x948c7f);wall(c,d,0xb8ad94);roof([a,b,c,d],3,'dustCover',k)
    if(!u)wall(d,a,0xada28b)
    if(v===1)wall(b,c,0xa89c88)
  }
  for(const [u,v,delta] of [[1,0,.64],[0,1,.38]]){
    const x=u===1?.21:.86
    g.band('plain',pt(x,u,delta+.13*(1-u)),pt(x,v,delta+.13*(1-v)),delta,0x887f70,'roof',5,delta)
  }
  bar(2,.025,.118,0,2.78,0x534639);bar(2,.822,.958,0,2.97,0x695545)
  for(const x of [.17,.29,.41,.53,.65])pane(2,x,x+.087,1.02,1.69)
  bar(2,.14,.79,3.19,.33,0x827360);pane(1,.24,.77,1.74,1.14);pane(3,.23,.51,1.79,.93)
}
function apron(g,row){
  // 1007 边2贴邻，两季首带明显暗；短平檐过渡至折坡，后沿高墙。
  const {pt,wall,roof,bar,pane}=pen(g,row)
  const a=pt(0,0,1.18),b=pt(1,0,1.18),c=pt(1,1,.54),d=pt(0,1,.54)
  const l=pt(0,.19,1.05),r=pt(1,.19,1.05),s=pt(1,.69),t=pt(0,.69)
  wall(a,b,0xb9ad99);wall(c,d,0xa09583)
  for(const [x,y] of [[b,r],[r,s],[s,c],[d,t],[t,l],[l,a]])wall(x,y,0xb1a692)
  roof([a,b,r,l],0,'dustCover');roof([l,r,s,t],3);roof([c,d,t,s],5)
  for(const x of [.025,.515]){
    bar(0,x,x+.113,0,2.73,0x523d32);pane(0,x+.137,x+.281,.68,2.01);pane(0,x+.299,x+.443,.68,2.01)
    bar(0,x,x+.443,2.8,.26,0x665345)
  }
  pane(1,.38,.65,1.83,1.08);pane(3,.14,.32,2.1,.77);pane(3,.47,.65,2.1,.77)
}
function curb(g,row){
  // 1009 侧1共墙，双季高亮低反差，三侧窄压顶，末侧敞排。
  const {pt,wall,roof,bar,pane}=pen(g,row)
  const a=pt(0,0),b=pt(1,0),c=pt(1,1),d=pt(0,1)
  const l=pt(.021,.045),r=pt(.979,.045),s=pt(.979,1),t=pt(.021,1)
  const m=pt(.021,.045,.25),n=pt(.979,.045,.25),o=pt(.979,1,.25),p=pt(.021,1,.25)
  wall(a,b,0xd4cabe,'stone');wall(b,c,0xb5ada4);wall(c,s,0xc7bdb1);wall(o,p,0xc7bdb1);wall(t,d,0xc7bdb1);wall(d,a,0xc8c0b5)
  roof([a,b,r,l],0,'plain',8);roof([b,c,s,r],3,'plain',8);roof([t,d,a,l],3,'plain',8)
  roof([m,n,o,p],4,'dustCover');roof([n,m,l,r],1,'plain',-17);roof([o,n,r,s],2,'plain',-17);roof([m,p,t,l],2,'plain',-17)
  pane(0,.044,.32,.42,2.56);pane(0,.35,.624,.42,2.56);bar(0,.68,.945,0,3.04,0x414849)
  bar(0,.02,.98,3.14,.68,0x978373);pane(3,.084,.52,.86,2.1)
  for(const x of [.09,.305,.52,.735])pane(2,x,x+.16,1.87,1.09)
}

const designs=new Map([[979,narrow],[982,shortHip],[985,shaded],[996,kiosk],[997,bevel],
  [998,lantern],[1001,split],[1005,terrace],[1007,apron],[1009,curb]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
