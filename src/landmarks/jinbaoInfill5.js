// gardens7/1_-1 原分米环（均无内孔）；编号只取同包 survey.a。© OpenStreetMap contributors
// 965 已记院地，1130 不动。1061、1217 夏绿覆50%、69%，冬与邻树连片；1277 西侧
// 明暗与树带相续，两季均难确认完整折角屋盖，三者保留源面。1024m 格 1_1_-1 双季
// 正射仅约束明暗分段。最高点取源高，墙材、坡向、檐高、层数和门窗均为估算。
const sites=[
  [377,1353433785,'夹院西口',4.6,272,[17915,-4531,17768,-4530,17768,-4451,17836,-4452,17934,-4452,17934,-4531]],
  [389,null,'本司胡同小间',4.6,20,[18682,-4742,18725,-4745,18723,-4776,18679,-4772]],
  [413,null,'内务部街斜院',4.6,346,[19277,-4333,19175,-4306,19202,-4204,19305,-4231]],
  [425,1353433765,'本司胡同联厢',4.6,105,[18855,-4832,18854,-4768,18896,-4768,18896,-4833]],
  [1001,476128716,'柏树胡同高楼',20.7,142,[15469,-2822,15318,-2824,15325,-2626,15474,-2624]],
  [1073,null,'内务部街窄厢',4.6,78,[18703,-3751,18752,-3753,18748,-3857,18700,-3855]],
  [1133,1353573371,'本司胡同东排',4.2,172,[20478,-4988,20246,-4990,20246,-4921,20478,-4919]],
  [1169,1353433753,'本司胡同西梢间',4.2,197,[19363,-4974,19303,-4973,19303,-4929,19363,-4930]],
  [1193,null,'院内浅瓦房',4.6,12,[20180,-4751,20117,-4742,20124,-4700,20187,-4709]],
  [1229,null,'纵院长厢',4.6,284,[19800,-3718,19796,-3908,19732,-3907,19736,-3717]],
  [1241,null,'史家胡同方院楼',5.5,338,[20255,-3497,20382,-3501,20378,-3628,20251,-3624]],
  [1253,null,'东院灰屋',4.6,37,[20416,-3805,20410,-3868,20346,-3863,20352,-3799]]
]
const rings=sites.map(([,,,,,r])=>Array.from({length:r.length/2},(_,i)=>[r[2*i]/10,r[2*i+1]/10]))
const geo=([x,z])=>[116.3908+x/85500,39.914-z/111034]
export const bounds=rings.map(r=>r.map(geo))
export const modeled=sites.map(([i,id])=>['ji5b'+i,[id??`gardens7/1_-1/${i}`]])
export const views=Object.fromEntries(sites.map(([i,,label,h,yaw],k)=>{
  const r=rings[k],mid=[0,1].map(j=>r.reduce((n,p)=>n+p[j],0)/r.length)
  const radius=Math.max(...r.map(([x,z])=>Math.hypot(x-mid[0],z-mid[1])))
  return ['ji5b'+i,['金宝街·'+label,'东城区','金宝街',...geo(mid),14+radius*2.8+h,yaw,41,h*.48]]
}))

export function draw(shop){
  // Edge numbers follow the unrotated source. Wall fields replace (never overlay) masonry.
  function tools(id,base,brick){
    const k=sites.findIndex(s=>s[0]===id),r=rings[k],top=sites[k][3]
    function p(i,t=0,y=top){
      const a=r[i],b=r[(i+1)%r.length]
      return [...a.map((x,j)=>x+(b[j]-x)*t),y]
    }
    function wall(i,openings=[],lo=0,hi=base){
      const length=Math.hypot(...r[i].map((x,j)=>x-r[(i+1)%r.length][j]))
      function strip(l,u,b,h,m='hutongBrick',c=brick){
        if(u>l&&h>b)shop.band(m,p(i,l,b),p(i,u,b),h-b,c,'building',length*(u-l),h-b)
      }
      let x=0
      for(const [l,u,s=1,h=2.55] of openings){
        strip(x,l,lo,hi);strip(l,u,lo,lo+s);strip(l,u,lo+h,hi)
        const mid=(l+u)/2,d=.035/length
        strip(l,mid-d,lo+s,lo+h,s?'glass':'metal',s?0x53646a:0x715545)
        strip(mid-d,mid+d,lo+s,lo+h,'metal',0x393f40)
        strip(mid+d,u,lo+s,lo+h,s?'glass':'metal',s?0x617277:0x634a3c)
        x=u
      }
      strip(x,1,lo,hi)
    }
    function cap(...line){
      for(let i=1;i<line.length;i++){
        const a=line[i-1],b=line[i],v=[[a[0],a[1],base],[b[0],b[1],base]]
        if(b[2]>base)v.push(b)
        if(a[2]>base)v.push(a)
        if(v.length>2)shop.face('hutongBrick',v,brick,'building')
      }
    }
    const roof=(color,...v)=>shop.face('metal',v,color,'roof')
    return {p,wall,cap,roof}
  }
  // 377: 380 north, 378 east and south. Both seasons dark at the west end.
  {
    const {p,wall,cap,roof}=tools(377,3.48,0xb0a699)
    wall(0);wall(1,[[.09,.32],[.4,.61,0,2.8],[.69,.91]]);wall(2);wall(3);wall(4);wall(5)
    const a=p(0,0,3.8),b=p(1,0,3.48),c=p(2,0,3.48),d=p(3),e=p(4,0,3.8),f=p(5,0,3.8),g=p(0,.54)
    roof(0x575f58,g,b,c,d);roof(0x85887e,g,d,e,a);roof(0x797e74,a,e,f)
    cap(a,g,b,c,d,e,f,a)
  }
  // 389: bright eastern strip, short bevel on the south.
  {
    const {p,wall,cap,roof}=tools(389,3.6,0x9d968a)
    wall(0,[[.1,.41,0],[.5,.9]]);wall(1,[[.29,.7,1.75]]);wall(2);wall(3)
    const a=p(0,0,3.6),b=p(1,0,3.6),c=p(2),d=p(3,0,4.18),m=p(0,.72,3.6)
    roof(0x696861,a,m,c,d);roof(0x89887e,m,b,c);cap(b,c,d,a)
  }
  // 413: persistent north/south contrast. Short hip over the south-facing entrance.
  {
    const {p,wall,cap,roof}=tools(413,3.22,0xb9afa2)
    wall(0,[[.18,.37,1.7],[.63,.82,1.7]]);wall(1,[[.21,.49],[.6,.83]])
    wall(2,[[.08,.31],[.4,.6,0,2.86],[.69,.92]]);wall(3,[[.3,.67]])
    const a=p(0,0,3.22),b=p(1,0,3.22),c=p(2,0,3.22),d=p(3,0,3.22),l=p(1,.4),t=[1926,-427.4,4.6]
    roof(0x989893,a,b,l,t);roof(0x767570,l,c,d,t);roof(0x878682,t,d,a);cap(b,l,c)
  }
  // 425 between 426 and 428. Drain towards the west lane.
  {
    const {p,wall,cap,roof}=tools(425,3.92,0xb5ab9a)
    wall(0,[[.2,.51,1.35]]);wall(1);wall(2,[[.08,.37,0,2.73],[.46,.88]]);wall(3)
    const a=p(0,0,3.92),b=p(1,0,3.92),c=p(2),d=p(3),l=p(0,.63,3.92),m=p(2,.37)
    roof(0x888782,a,l,m,d);roof(0x97948e,l,b,c,m);cap(b,c,m,d,a)
  }
  // 1001: six estimated levels. Dark east edge; inset central service head.
  {
    const {p,wall,roof}=tools(1001,19.2,0xbfbcb1)
    wall(0,[[.08,.42,.58,2.94],[.55,.92,.58,2.94]],0,3.7)
    wall(1,[[.12,.24,0,2.8],[.5,.65],[.7,.85]],0,3.7)
    wall(2,[[.08,.28,.45,3],[.35,.65,0,3.18],[.72,.92,.45,3]],0,3.7)
    wall(3,[[.1,.35,.65,3],[.4,.65,.65,3],[.73,.9,0,2.9]],0,3.7)
    for(let j=0;j<5;j++){
      const y=3.7+j*3.1,h=3.7+(j+1)*3.1
      wall(0,[[.08,.24],[.29,.45],[.55,.71],[.76,.92]],y,h)
      wall(1,[[.14,.23,1.4],[.49,.64],[.7,.85]],y,h)
      wall(2,[[.06,.22],[.26,.42],[.46,.54,.64],[.58,.74],[.78,.94]],y,h)
      wall(3,[[.07,.2],[.24,.37],[.41,.54],[.58,.71],[.75,.88]],y,h)
    }
    const a=p(0,0,19.2),b=p(1,0,19.2),c=p(2,0,19.2),d=p(3,0,19.2),n=p(0,.2,19.2),s=p(2,.8,19.2)
    roof(0x737c79,n,b,c,s);roof(0x545f60,a,n,s,d)
    shop.extrude('metal',[[1538,-276],[1538,-268],[1542,-268],[1542,-276]],19.2,1.5,0x88908e,'roof')
  }
  // 1073: narrow, more uniform than its surroundings; brighter east slope.
  {
    const {p,wall,cap,roof}=tools(1073,3.68,0xaba598)
    wall(0);wall(1,[[.07,.28],[.36,.52,0],[.65,.91]]);wall(2,[[.32,.68,1.5]]);wall(3)
    const a=p(0,0,3.68),b=p(1,0,3.95),c=p(2,0,3.95),d=p(3,0,3.68),s=p(0,.62),n=p(2,.38)
    roof(0x626c63,a,s,n,d);roof(0x808477,s,b,c,n);cap(a,s,b,c,n,d)
  }
  // 1133: west party wall 1136. Winter bright strip at north road front.
  {
    const {p,wall,cap,roof}=tools(1133,3.21,0xb1a597)
    wall(0,[[.04,.16],[.2,.28,0,2.72],[.32,.46],[.5,.64],[.7,.79,0],[.83,.96]])
    wall(1);wall(2,[[.18,.34,1.54],[.65,.83,1.54]]);wall(3,[[.26,.62]])
    const a=p(0,0,3.53),b=p(1,0,3.53),c=p(2,0,3.21),d=p(3,0,3.21),l=p(1,.26),r=p(3,.74),u=p(1,.7,3.59),v=p(3,.3,3.59)
    roof(0xa39e93,a,b,l,r);roof(0x706e68,l,u,v,r);roof(0x827d76,u,c,d,v);cap(d,v,r,a,b,l,u,c)
  }
  // 1169: east abuts 1167. Slightly raised southern lip.
  {
    const {p,wall,cap,roof}=tools(1169,3.75,0xa9a396)
    wall(0,[[.1,.52,.65,2.85],[.6,.91,0,2.85]]);wall(1,[[.35,.7,1.35]]);wall(2);wall(3)
    const a=p(0,0,4.04),b=p(1,0,4.04),c=p(2),d=p(3),l=p(1,.69,3.75),r=p(3,.31,3.75)
    roof(0x777c78,a,b,l,r);roof(0x93948b,l,c,d,r);cap(a,b,l,c,d,r,a)
  }
  // 1193: light northern plane, darker west return.
  {
    const {p,wall,cap,roof}=tools(1193,3.49,0xc2b4a1)
    wall(0,[[.22,.51,1.6]]);wall(1);wall(2,[[.1,.37],[.45,.69,0,2.8],[.75,.93]]);wall(3)
    const a=p(0,0,3.49),b=p(1,0,3.49),c=p(2,0,3.49),d=p(3,0,3.49),e=p(3,.6),w=[2013.5,-472.8,4.6]
    roof(0xb6a395,a,b,w,e);roof(0x877e73,b,c,w);roof(0x978b80,c,d,e,w);cap(d,e,a)
  }
  // 1229: long west frontage, shallow east-offset valley.
  {
    const {p,wall,cap,roof}=tools(1229,4.02,0xa59e92)
    wall(0,[[.24,.38,1.62],[.62,.76,1.62]]);wall(1);wall(3,[[.22,.58]])
    wall(2,[[.05,.17],[.21,.32,0,2.77],[.36,.5],[.55,.68],[.72,.82,0],[.85,.96]])
    const a=p(0,0,4.33),b=p(1,0,4.33),c=p(2),d=p(3),n=p(1,.35,4.02),s=p(3,.65,4.02)
    roof(0x686d69,a,b,n,s);roof(0x7c7e77,n,c,d,s);cap(a,b,n,c,d,s,a)
  }
  // 1241: centre lighter than both ends in winter; short transverse ridge.
  {
    const {p,wall,roof}=tools(1241,3.94,0xb9aa98)
    wall(0,[[.07,.24,.83,2.9],[.29,.42],[.46,.63,0,3.05],[.7,.93,.83,2.9]])
    wall(1,[[.2,.37],[.59,.79]]);wall(2,[[.14,.29,1.94,2.98],[.68,.86,1.94,2.98]]);wall(3,[[.31,.5,0],[.6,.82]])
    const a=p(0,0,3.94),b=p(1,0,3.94),c=p(2,0,3.94),d=p(3,0,3.94),w=[2028.8,-357,5.5],e=[2034.6,-357.2,5.5]
    roof(0x686964,a,b,e,w);roof(0x76756d,b,c,e);roof(0x928e84,c,d,w,e);roof(0x73736c,d,a,w)
  }
  // 1253: weak summer gradient; single shallow fall to north.
  {
    const {p,wall,cap,roof}=tools(1253,4.05,0xb4aa9b)
    wall(0,[[.26,.53,0,2.83],[.62,.87]]);wall(1);wall(2);wall(3,[[.12,.38],[.49,.85]])
    const a=p(0),b=p(1,0,4.05),c=p(2,0,4.05),d=p(3)
    roof(0x83827c,a,b,c,d);cap(c,d,a,b)
  }
}
