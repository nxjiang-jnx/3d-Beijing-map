// 西单北街 lots[120..129]。原环、估高及露面位沿用源表；横断面由边0向边2。
// 六月/十二月亮度也受阴影影响，以下折线、坡向、屋面构造、用材及开间均为推算。
const mix=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t]
const dist=([x,z],[u,v])=>Math.hypot(x-u,z-v)
function pen(g,[,h,,,[r,b,c],[june,dec],mask,dm]){
  const p=[]
  for(let i=0;i<8;i+=2)p.push([dm[i]/10,dm[i+1]/10])
  const [a,b1,d,e]=p
  const pt=(u,v,y)=>[...mix(mix(a,b1,u),mix(e,d,u),v),y]
  const light=i=>(june[i]+dec[i])/2
  const mean=june.reduce((s,_,i)=>s+light(i),0)/7
  function plane(i,q,mat='panTiles'){
    const colour=r*65536+b*256+c+Math.round((light(i)-mean)*.65)*0x010101
    g.face(mat,q,colour,'roof',dist(q[0],q[1]),dist(q[1],q[2]))
  }
  function brick(x,y,col=0xb1a99b){
    g.face('hutongBrick',[[x[0],x[1],0],[y[0],y[1],0],y,x],col,'building',dist(x,y),(x[2]+y[2])/2)
  }
  function trim(i,l,r,y,t,col,d=.025){
    if(!(mask&(1<<i)))return
    const a=p[i],b=p[(i+1)%4],w=dist(a,b)
    const at=f=>{const [x,z]=mix(a,b,f);return [x-(b[1]-a[1])*d/w,z+(b[0]-a[0])*d/w,y]}
    g.band('plain',at(l),at(r),t,col,'building',(r-l)*w,t)
  }
  function pane(i,l,r,y,t){
    trim(i,l,r,y,t,0x45565b)
    const m=(l+r)/2
    trim(i,m-.004,m+.004,y,t,0x978e7f,.042)
    trim(i,l,r,y-.085,.09,0xc6bdac,.06)
  }
  return {h,pt,plane,brick,trim,pane}
}

function sideLean(g,row){
  // 791 冬季104→138，低侧廊接高脊；边3贴邻，山墙封实。
  const {h,pt,plane,brick,trim,pane}=pen(g,row)
  const a=pt(0,0,2.94),b=pt(1,0,2.94),c=pt(1,1,3.31),d=pt(0,1,3.31)
  const l=pt(0,.31,3.42),r=pt(1,.31,3.42),m=pt(0,.6,h),n=pt(1,.6,h)
  plane(0,[a,b,r,l],'dustCover');plane(3,[l,r,n,m]);plane(5,[c,d,m,n])
  brick(a,b,0xa39784);brick(b,r);brick(r,n);brick(n,c);brick(c,d);brick(d,m);brick(m,l);brick(l,a)
  for(const x of [.05,.28,.73])pane(0,x,x+.18,.84,1.56)
  trim(0,.51,.65,0,2.49,0x543a2b);trim(0,.01,.99,2.68,.2,0x625547)
  pane(1,.46,.74,1.74,.81);pane(2,.19,.42,1.42,1.09)
}

function shortHip(g,row){
  // 795 冬季两缘148/126、中部86，夏季后坡偏暗，推算短脊四坡。
  const {h,pt,plane,brick,trim,pane}=pen(g,row)
  const a=pt(0,0,3.24),b=pt(1,0,3.24),c=pt(1,1,3.24),d=pt(0,1,3.24)
  const l=pt(.18,.46,h),r=pt(.84,.46,h)
  plane(1,[a,b,r,l]);plane(3,[b,c,r]);plane(5,[c,d,l,r]);plane(4,[d,a,l])
  brick(a,b);brick(b,c,0x998e80);brick(c,d);brick(d,a,0x998e80)
  trim(0,.425,.575,0,2.7,0x623e32);trim(0,.39,.61,2.72,.17,0x53382e,.1)
  for(const x of [.06,.645]){pane(0,x,x+.295,.59,1.95);trim(0,x,x+.295,2,.07,0x866d55,.05)}
  pane(1,.27,.68,1.1,1.42);pane(3,.36,.68,1.9,.61);pane(2,.38,.62,1.58,.9)
}

function brightDeck(g,row){
  // 796 两季首站116/112，内段达190；暗披檐、亮色缓坡与宽平脊。
  const {h,pt,plane,brick,trim,pane}=pen(g,row)
  const a=pt(0,0,3.05),b=pt(1,0,3.05),c=pt(1,1,3.54),d=pt(0,1,3.54)
  const l=pt(0,.24,3.39),r=pt(1,.24,3.39),m=pt(0,.45,h),n=pt(1,.45,h)
  const u=pt(0,.68,h),v=pt(1,.68,h)
  plane(0,[a,b,r,l]);plane(2,[l,r,n,m],'dustCover');plane(4,[m,n,v,u],'dustCover');plane(5,[c,d,u,v],'dustCover')
  brick(a,b);brick(b,r);brick(r,n);brick(n,v);brick(v,c);brick(c,d,0xc4bfb4);brick(d,u);brick(u,m);brick(m,l);brick(l,a)
  for(const x of [.03,.19,.35,.68,.84])pane(0,x,x+.125,.52,2.03)
  trim(0,.51,.64,0,2.66,0x463e34);trim(0,.015,.985,2.77,.16,0x785f48)
  for(const x of [.1,.39,.68])pane(2,x,x+.18,1.68,.96)
  pane(1,.35,.59,2,.64);trim(3,.18,.48,0,2.38,0x66594b)
}

function skewGable(g,row){
  // 799 夏季109→161，冬季整体暗；脊线微斜，边0短陡坡。
  const {h,pt,plane,brick,trim,pane}=pen(g,row)
  const a=pt(0,0,3.14),b=pt(1,0,3.14),c=pt(1,1,3.38),d=pt(0,1,3.38)
  const l=pt(0,.36,h),r=pt(1,.41,h)
  plane(1,[a,b,r,l]);plane(5,[c,d,l,r]);brick(a,b,0x978f83);brick(b,r);brick(r,c);brick(c,d);brick(d,l);brick(l,a)
  pane(0,.12,.29,1.83,.66);pane(0,.68,.83,1.83,.66)
  trim(2,.07,.24,0,2.79,0x593c2d);trim(2,.15,.16,0,2.79,0x352b22,.045)
  pane(2,.31,.6,.72,1.99);pane(2,.65,.94,.72,1.99);pane(3,.27,.51,2.66,.64)
  trim(1,.04,.96,.07,.39,0x746c62)
}

function stepLight(g,row){
  // 804 冬季108→151→165，推算错层高窗。边2邻墙不设洞口。
  const {h,pt,plane,brick,trim,pane}=pen(g,row)
  const a=pt(0,0,3.09),b=pt(1,0,3.09),c=pt(1,1,3.56),d=pt(0,1,3.56)
  const l=pt(0,.56,3.83),r=pt(1,.56,3.83),m=pt(0,.56,h),n=pt(1,.56,h)
  plane(2,[a,b,r,l]);plane(6,[c,d,m,n],'dustCover')
  g.face('plain',[l,r,n,m],0x586365,'building')
  brick(a,b);brick(b,r);brick(n,c);brick(c,d);brick(d,m);brick(l,a)
  for(const x of [.05,.23,.41,.59])pane(0,x,x+.145,.93,1.63)
  trim(0,.79,.94,0,2.6,0x594737);trim(0,.75,.97,2.64,.19,0x705342,.12)
  pane(1,.62,.88,1.39,1.15);pane(3,.45,.82,1.53,.98)
}

function insetLid(g,row){
  // 805 双季起伏小，低平顶，中央略亮，推算内收盖板。
  const {h,pt,plane,brick,trim,pane}=pen(g,row)
  const a=pt(0,0,4.22),b=pt(1,0,4.22),c=pt(1,1,4.22),d=pt(0,1,4.22)
  const l=pt(.08,.17,h),r=pt(.92,.17,h),s=pt(.92,.82,h),t=pt(.08,.82,h)
  plane(0,[a,b,r,l],'dustCover');plane(2,[b,c,s,r],'dustCover');plane(6,[c,d,t,s],'dustCover')
  plane(3,[d,a,l,t],'dustCover');plane(4,[l,r,s,t],'dustCover')
  brick(a,b,0xa19e94);brick(b,c);brick(c,d);brick(d,a)
  trim(0,.08,.42,0,3.08,0x52524b);pane(0,.08,.42,3.22,.55);pane(0,.53,.91,1.01,2.18)
  trim(0,.01,.99,3.89,.21,0x706e66);pane(2,.18,.38,2.34,.82);pane(2,.61,.81,2.34,.82)
  trim(3,.34,.63,0,2.44,0x614e3b);pane(1,.28,.7,2.51,.71)
}

function halfHip(g,row){
  // 806 第四站后双季同降，推算边2暗长坡，边1收山、边3直山。
  const {h,pt,plane,brick,trim,pane}=pen(g,row)
  const a=pt(0,0,3.32),b=pt(1,0,3.32),c=pt(1,1,3.15),d=pt(0,1,3.15)
  const l=pt(0,.51,h),r=pt(.8,.51,h),s=pt(1,.51,3.91)
  plane(2,[a,b,r,l]);plane(5,[c,d,l,r]);plane(3,[b,s,r]);plane(4,[s,c,r])
  brick(a,b);brick(b,s);brick(s,c);brick(c,d,0x968e83);brick(d,l);brick(l,a)
  trim(1,.34,.68,0,2.69,0x593d2f);pane(1,.34,.68,2.8,.46)
  pane(0,.08,.45,.87,1.92);pane(0,.55,.92,.87,1.92);trim(0,.035,.965,2.94,.2,0x605044)
  pane(2,.16,.36,1.64,.9);pane(3,.37,.62,1.15,1.57)
}

function brokenPitch(g,row){
  // 810 冬季92→127，夏季仅小幅升亮；近边0缓折后抬高，后坡短。
  const {h,pt,plane,brick,trim,pane}=pen(g,row)
  const a=pt(0,0,3.21),b=pt(1,0,3.21),c=pt(1,1,3.29),d=pt(0,1,3.29)
  const l=pt(0,.43,3.75),r=pt(1,.43,3.75),m=pt(0,.64,h),n=pt(1,.64,h)
  plane(1,[a,b,r,l]);plane(3,[l,r,n,m]);plane(5,[c,d,m,n])
  brick(a,b);brick(b,r);brick(r,n);brick(n,c);brick(c,d,0xc0b4a1);brick(d,m);brick(m,l);brick(l,a)
  trim(2,.35,.49,0,2.52,0x5d4938);pane(2,.06,.29,.68,1.87)
  for(const x of [.54,.75])pane(2,x,x+.18,.68,1.87)
  trim(2,.04,.96,2.7,.22,0x6d5541);pane(0,.31,.62,1.87,.75)
  pane(3,.19,.47,2.11,.68);trim(1,.16,.43,0,2.22,0x685947)
}

function edgeCurb(g,row){
  // 819 前四站稳定，末站149/141；低顶仅边2起亮沿。
  const {h,pt,plane,brick,trim,pane}=pen(g,row)
  const a=pt(0,0,4.15),b=pt(1,0,4.15),c=pt(1,1,h),d=pt(0,1,h)
  const l=pt(0,.85,4.15),r=pt(1,.85,4.15),m=pt(0,.85,h),n=pt(1,.85,h)
  plane(2,[a,b,r,l],'dustCover');plane(6,[m,n,c,d],'dustCover')
  g.face('plain',[l,r,n,m],0x969388,'roof')
  brick(a,b);brick(b,r);brick(n,c);brick(c,d,0xbebbb1);brick(d,m);brick(l,a)
  trim(3,.25,.72,0,3.07,0x48453e);trim(3,.22,.75,3.14,.22,0x807265,.095)
  pane(0,.09,.33,1.19,1.81);pane(0,.49,.89,1.19,1.81);pane(1,.29,.68,2.57,.73)
  for(const x of [.09,.39,.69])pane(2,x,x+.2,2.78,.76)
}

function paleGallery(g,row){
  // 827 长约19米；首两站192/189、183/180，随后转灰。亮廊接暗顶，边2封闭。
  const {h,pt,plane,brick,trim,pane}=pen(g,row)
  const a=pt(0,0,3.18),b=pt(1,0,3.18),c=pt(1,1,3.27),d=pt(0,1,3.27)
  const l=pt(0,.32,3.58),r=pt(1,.32,3.58),u=pt(0,.32,3.9),v=pt(1,.32,3.9)
  const m=pt(.1,.61,h),n=pt(.94,.61,h)
  plane(0,[a,b,r,l],'dustCover');g.face('plain',[l,r,v,u],0x817d73,'building')
  plane(2,[u,v,n,m]);plane(4,[v,c,n]);plane(5,[c,d,m,n]);plane(3,[d,u,m])
  brick(a,b,0xc9c2b3);brick(b,r);brick(v,c);brick(c,d);brick(d,u);brick(l,a)
  for(const x of [.025,.15,.275,.525,.65,.775])pane(0,x,x+.103,.73,1.96)
  for(const x of [.4,.894])trim(0,x,x+.086,0,2.72,0x574032)
  trim(0,.008,.992,2.82,.23,0x674f3e,.08);pane(1,.49,.81,1.12,1.67);pane(3,.17,.43,1.63,1.08)
}

const designs=new Map([
  [791,sideLean],[795,shortHip],[796,brightDeck],[799,skewGable],[804,stepLight],
  [805,insetLid],[806,halfHip],[810,brokenPitch],[819,edgeCurb],[827,paleGallery]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
