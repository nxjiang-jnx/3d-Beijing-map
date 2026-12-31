// 西单北街 lots[110..119]。四角照原分米环，源高均为估值；以下坡折、
// 屋面做法及门窗均推算。双季站位从边0向边2，阴影和树冠不作实测高差。
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
function pen(g,[,h,,,[r,gc,b],[jun,dec],mask,q]){
  const corners=[0,2,4,6].map(i=>[q[i]/10,q[i+1]/10])
  const [A,B,C,D]=corners
  // u 沿首边，v 跨进深，落差自最高点往下量（米）
  const pt=(u,v,drop=0)=>[...mix(mix(A,B,u),mix(D,C,u),v),h-drop]
  const tone=i=>jun[i]*.58+dec[i]*.42
  const avg=jun.reduce((s,_,i)=>s+tone(i),0)/7
  function roof(station,points,mat='panTiles',bias=0){
    const k=Math.round((tone(station)-avg)*.56+bias)
    const len=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]))
    g.face(mat,points,r*65536+gc*256+b+k*0x010101,'roof',len(points[0],points[1]),len(points[0],points.at(-1)))
  }
  function wall(a,b,color=0xb5ada0){
    g.face('hutongBrick',[[a[0],a[1],0],[b[0],b[1],0],b,a],color,'building',Math.hypot(a[0]-b[0],a[1]-b[1]),Math.max(a[2],b[2]))
  }
  function strip(i,l,t,y,height,color,d=.028){
    if(!(mask&(1<<i)))return
    const a=corners[i],b=corners[(i+1)%4],x=b[0]-a[0],z=b[1]-a[1],len=Math.hypot(x,z)
    const pos=u=>[a[0]+u*x-z*d/len,a[1]+u*z+x*d/len,y]
    g.band('plain',pos(l),pos(t),height,color,'building',len*(t-l),height)
  }
  function light(i,l,t,y,height){
    strip(i,l,t,y,height,0x435359)
    const m=(l+t)/2
    strip(i,m-.004,m+.004,y,height,0xb7b09e,.045)
    strip(i,l,t,y-.09,.09,0x928b7d,.055)
  }
  return {pt,roof,wall,strip,light}
}

function halfHip(g,row){
  // 765 冬96→158，脊起于贴墙端3，露山端收为斜面。
  const {pt,roof,wall,light,strip}=pen(g,row)
  const a=pt(0,0,1.14),b=pt(1,0,1.14),c=pt(1,1,1.14),d=pt(0,1,1.14)
  const l=pt(0,.49),r=pt(.85,.49)
  wall(a,b);wall(b,c);wall(c,d);wall(d,l,0x958f87);wall(l,a,0x958f87)
  roof(2,[a,b,r,l]);roof(4,[b,c,r],'panTiles',-6);roof(5,[c,d,l,r])
  strip(0,.41,.56,.02,2.85,0x593e31)
  for(const x of [.055,.235,.615,.795])light(0,x,x+.145,.79,1.92)
  strip(0,.01,.99,3.04,.21,0x594c40)
  light(1,.31,.67,1.82,.88);light(2,.18,.32,1.6,1.07)
}
function brokenBack(g,row){
  // 768 夏末段156→125、冬132→81，后坡折短披。
  const {pt,roof,wall,light,strip}=pen(g,row)
  const a=pt(0,0,.84),b=pt(1,0,.84),c=pt(1,1,1.22),d=pt(0,1,1.22)
  const l=pt(0,.44),r=pt(1,.44),s=pt(0,.74,.89),t=pt(1,.74,.89)
  wall(a,b);wall(b,r);wall(r,t);wall(t,c);wall(c,d,0x978f81);wall(d,s);wall(s,l);wall(l,a)
  roof(1,[a,b,r,l]);roof(4,[l,r,t,s]);roof(6,[s,t,c,d],'dustCover',-4)
  strip(3,.42,.8,0,2.65,0x655344)
  for(const x of [.06,.29,.52,.75])light(0,x,x+.18,1.05,1.74)
  light(2,.56,.87,2.11,.66);light(1,.24,.49,1.47,1.1)
}
function shortHip(g,row){
  // 771 两季首站最亮，17%树冠；偏前短脊，四面落水。
  const {pt,roof,wall,light,strip}=pen(g,row)
  const a=pt(0,0,.96),b=pt(1,0,.96),c=pt(1,1,.96),d=pt(0,1,.96)
  const l=pt(.19,.37),r=pt(.79,.37)
  wall(a,b,0xc5beb0);wall(b,c);wall(c,d);wall(d,a)
  roof(0,[a,b,r,l]);roof(3,[b,c,r]);roof(5,[c,d,l,r]);roof(2,[d,a,l])
  strip(0,.075,.26,0,2.99,0x543629);strip(0,.16,.17,0,2.99,0x32251f,.05)
  light(0,.33,.58,.68,2.08);light(0,.66,.91,.68,2.08)
  light(1,.19,.54,1.2,1.46);light(3,.29,.57,1.87,.75);light(2,.4,.58,1.59,1.13)
}
function broadCrest(g,row){
  // 773 冬83→162→189，按窄平脊分出两坡。
  const {pt,roof,wall,light,strip}=pen(g,row)
  const a=pt(0,0,1.32),b=pt(1,0,1.32),c=pt(1,1,1.19),d=pt(0,1,1.19)
  const l=pt(0,.426),r=pt(1,.426),s=pt(0,.463),t=pt(1,.463)
  wall(a,b);wall(b,r);wall(r,t);wall(t,c);wall(c,d,0xc5baa6);wall(d,s);wall(s,l);wall(l,a)
  roof(1,[a,b,r,l]);roof(3,[l,r,t,s],'plain',-34);roof(4,[s,t,c,d])
  for(const x of [.04,.225,.61,.795])light(2,x,x+.16,.59,2.15)
  strip(2,.433,.567,0,2.81,0x693f2c)
  for(const x of [.015,.205,.395,.585,.775,.97])strip(2,x,x+.015,0,3.2,0x654738,.061)
  light(0,.11,.22,1.97,.67);light(0,.76,.87,1.97,.67)
  light(1,.39,.55,2.72,.55);strip(3,.37,.59,0,2.48,0x62554c)
}
function shallowCrown(g,row){
  // 775 双季中前部略亮，低拱三段平缓排水；3封墙。
  const {pt,roof,wall,light,strip}=pen(g,row)
  const a=pt(0,0,.29),b=pt(1,0,.29),c=pt(1,1,.23),d=pt(0,1,.23)
  const l=pt(0,.29),r=pt(1,.29),s=pt(0,.68,.06),t=pt(1,.68,.06)
  wall(a,b,0xc5c1b9);wall(b,r);wall(r,t);wall(t,c);wall(c,d);wall(d,s);wall(s,l);wall(l,a)
  roof(0,[a,b,r,l],'dustCover');roof(2,[l,r,t,s],'dustCover');roof(5,[s,t,c,d],'dustCover')
  strip(1,.22,.78,0,3.23,0x5e605a);strip(1,.49,.51,0,3.23,0x393f3d,.058)
  light(0,.09,.45,1.21,1.89);light(0,.55,.91,1.21,1.89)
  strip(0,.02,.98,3.68,.34,0x887f73);light(2,.08,.33,2.43,.74)
}
function longPitch(g,row){
  // 776 冬74→145，亮带靠后。1贴邻，长前坡末端加缓檐。
  const {pt,roof,wall,light,strip}=pen(g,row)
  const a=pt(0,0,1.19),b=pt(1,0,1.19),c=pt(1,1,.91),d=pt(0,1,.91)
  const e=pt(0,.18,1.07),f=pt(1,.18,1.07),l=pt(0,.647),r=pt(1,.647)
  wall(a,b,0x9c988d);wall(b,f);wall(f,r);wall(r,c);wall(c,d);wall(d,l);wall(l,e);wall(e,a)
  roof(0,[a,b,f,e],'panTiles',-7);roof(3,[e,f,r,l]);roof(5,[c,d,l,r])
  for(const x of [.07,.21,.35,.67,.81])light(2,x,x+.114,.97,1.81)
  strip(2,.489,.641,0,2.92,0x554034);strip(2,.47,.66,2.92,.2,0x382f28,.087)
  light(3,.19,.48,1.19,1.62);light(0,.28,.53,2.15,.6)
}
function clippedGable(g,row){
  // 777 冬缓升夏末站跳亮，后坡短；两山头只削上半角。
  const {pt,roof,wall,light,strip}=pen(g,row)
  const a=pt(0,0,1.23),b=pt(1,0,1.23),c=pt(1,1,1.23),d=pt(0,1,1.23)
  const e=pt(0,.31,.615),f=pt(1,.31,.615),s=pt(0,.81,.615),t=pt(1,.81,.615)
  const l=pt(.095,.62),r=pt(.905,.62)
  wall(a,b);wall(b,f);wall(f,t);wall(t,c);wall(c,d);wall(d,s);wall(s,e);wall(e,a)
  roof(1,[a,b,f,e]);roof(3,[e,f,r,l]);roof(5,[l,r,t,s]);roof(6,[s,t,c,d]);roof(4,[f,t,r]);roof(2,[s,e,l])
  strip(2,.69,.92,0,2.64,0x584639);light(2,.09,.31,.77,1.88);light(2,.37,.59,.77,1.88)
  light(0,.35,.66,1.73,1.02);light(3,.35,.63,1.36,1.25);light(1,.22,.48,1.88,.78)
}
function narrowLean(g,row){
  // 778 仅深3m，夏150→130，单坡末缘下折。
  const {pt,roof,wall,light,strip}=pen(g,row)
  const a=pt(0,0),b=pt(1,0),c=pt(1,1,.57),d=pt(0,1,.57)
  const l=pt(0,.79,.26),r=pt(1,.79,.26)
  wall(a,b,0xc9b9a7);wall(b,r);wall(r,c);wall(c,d);wall(d,l);wall(l,a)
  roof(2,[a,b,r,l],'dustCover');roof(6,[l,r,c,d],'plain',-10)
  strip(0,.03,.97,3.48,.58,0x79624d)
  for(const x of [.05,.54]){strip(0,x,x+.136,0,3.01,0x564134);light(0,x+.158,x+.406,.38,2.64)}
  light(1,.2,.8,2.61,.63);strip(3,.32,.76,0,2.58,0x685245);light(2,.42,.74,2.46,.77)
}
function darkCourt(g,row){
  // 779 两季均暗、中间最低，推算内排水浅谷；1、2不开口。
  const {pt,roof,wall,light,strip}=pen(g,row)
  const a=pt(0,0,.08),b=pt(1,0,.08),c=pt(1,1),d=pt(0,1)
  const l=pt(0,.43,.38),r=pt(1,.43,.38),s=pt(0,.49,.38),t=pt(1,.49,.38)
  wall(a,b,0x938f85);wall(b,r);wall(r,t);wall(t,c);wall(c,d);wall(d,s);wall(s,l);wall(l,a)
  roof(0,[a,b,r,l],'dustCover');roof(3,[l,r,t,s],'plain',-16);roof(6,[s,t,c,d],'dustCover')
  strip(0,.08,.31,0,3.35,0x49504d)
  for(let j=1;j<11;j++)strip(0,.08,.31,j*.3,.042,0x303737,.046)
  light(0,.43,.62,1.44,1.74);light(0,.7,.89,1.44,1.74)
  strip(3,.14,.38,0,2.76,0x57483e);light(3,.5,.82,1.23,1.57)
}
function splitDeck(g,row){
  // 783 两季反差小，沿末站暗带降一级；首边与右端均贴邻。
  const {pt,roof,wall,light,strip}=pen(g,row)
  const a=pt(0,0,.13),b=pt(1,0,.13),c=pt(1,1,.52),d=pt(0,1,.52)
  const l=pt(0,.776),r=pt(1,.776),s=pt(0,.776,.39),t=pt(1,.776,.39)
  wall(a,b);wall(b,t);wall(t,c);wall(c,d,0xb8b3a6);wall(d,s);wall(s,a)
  g.face('hutongBrick',[b,t,r],0xb5ada0,'building',4,.39)
  g.face('hutongBrick',[s,a,l],0xb5ada0,'building',4,.39)
  roof(2,[a,b,r,l],'dustCover');roof(5,[t,s,l,r],'plain',-21);roof(6,[s,t,c,d],'dustCover')
  strip(2,.315,.45,0,2.87,0x604737);strip(2,.29,.475,2.88,.21,0x493933,.09)
  light(2,.056,.25,.94,1.91);light(2,.52,.688,.94,1.91);light(2,.75,.918,.94,1.91)
  strip(2,.01,.99,3.49,.26,0x847b6c);light(3,.32,.75,1.78,1.28)
}

const designs=new Map([
  [765,halfHip],[768,brokenBack],[771,shortHip],[773,broadCrest],[775,shallowCrown],
  [776,longPitch],[777,clippedGable],[778,narrowLean],[779,darkCourt],[783,splitDeck]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
