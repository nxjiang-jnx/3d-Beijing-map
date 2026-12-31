// 西单北街 lots[100..109]。轮廓、露面位、RGB 沿用源数据，4.6 m 均为源估高。
// 双季亮度仅约束色差；以下坡向、分跨、屋面构造、材质及门窗位置均推算，非实测。
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
const length=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
function pen(g,[,h,,,[r,gc,b],seasons,mask,dm]){
  const p=[0,2,4,6].map(i=>[dm[i]/10,dm[i+1]/10])
  const [A,B,C,D]=p
  const pt=(u,v,y)=>[...mix(mix(A,B,u),mix(D,C,u),v),y]
  const range=seasons.reduce((sum,s)=>sum+Math.max(...s)-Math.min(...s),0)/2
  const tint=k=>r*65536+gc*256+b+Math.round(k*range)*0x010101
  function face(q,col,mat,kind){
    g.face(mat,q,col,kind,length(q[0],q[1]),length(q[0],q.at(-1)))
  }
  const roof=(q,k=0,mat='panTiles')=>face(q,tint(k),mat,'roof')
  const end=(q,col=0xaaa295)=>face(q,col,'hutongBrick','building')
  function wall(i,y,col,mat='hutongBrick'){
    const a=p[i],b=p[(i+1)%4]
    g.band(mat,[...a,0],[...b,0],y,col,'building',length(a,b),y)
  }
  function line(i,l,r,y,t,col,d=.025){
    if(!(mask&(1<<i)))return
    const a=p[i],b=p[(i+1)%4],s=d/length(a,b)
    const point=u=>{const [x,z]=mix(a,b,u);return [x-(b[1]-a[1])*s,z+(b[0]-a[0])*s,y]}
    g.band('plain',point(l),point(r),t,col,'building')
  }
  function sash(i,l,r,y,t,n,col=0x475558){
    line(i,l,r,y,t,col)
    for(let j=0;j<=n;j++){
      const m=l+(r-l)*j/n,w=.033/length(p[i],p[(i+1)%4])
      line(i,m-w,m+w,y,t,0x796656,.045)
    }
    line(i,l,r,y-.09,.09,0xb5ad9e,.063)
  }
  return {h,pt,wall,line,sash,end,roof}
}

// 740 双季几乎等亮，浅坡整面红顶，2、3 为贴邻边。
function redSheet(g,row){
  const {h,pt,wall,line,sash,end,roof}=pen(g,row)
  wall(0,4.18,0xb9aa9a);wall(1,4.18,0xa39787);wall(2,h,0x958c82);wall(3,4.18,0x958c82)
  const a=pt(0,0,4.18),b=pt(1,0,4.18),c=pt(1,1,h),d=pt(0,1,h)
  end([b,pt(1,1,4.18),c]);end([pt(0,1,4.18),a,d])
  roof([a,b,c,d],0,'dustCover')
  line(0,.01,.99,3.88,.22,0x664941,.08)
  sash(0,.06,.39,.88,2.28,5);sash(0,.65,.94,.88,2.28,4)
  line(0,.435,.605,.02,3.14,0x533832);line(0,.515,.525,.02,3.14,0x362827,.05)
  sash(1,.23,.76,2.08,.83,3)
}

// 741 冬季暗部加深，斜方小间推算为偏心攒尖。
function pointRoof(g,row){
  const {h,pt,wall,line,sash,roof}=pen(g,row)
  const e=3.23,a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e),m=pt(.46,.55,h)
  wall(0,e,0xc4b7a4);wall(1,e,0xb3a897);wall(2,e,0xafa69b);wall(3,e,0xbdb3a5)
  roof([a,b,m],.18);roof([b,c,m],-.28);roof([c,d,m],-.11);roof([d,a,m],.12)
  line(0,.12,.39,0,2.66,0x61463b);sash(0,.49,.9,.78,1.88,4)
  sash(1,.32,.69,1.4,1.13,2);sash(2,.14,.86,2.07,.57,6);sash(3,.18,.48,1.1,1.5,2)
}

// 742 两季末段较亮，靠封闭边 1 设高窗折顶，窗带向 3。
function monitor(g,row){
  const {h,pt,wall,line,sash,end,roof}=pen(g,row)
  const e=3.14,a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const l=pt(.62,0,3.76),r=pt(.62,1,3.76),u=pt(.62,0,h),v=pt(.62,1,h)
  wall(0,e,0xa8a195);wall(1,e,0x938e86);wall(2,e,0xb1aa9c);wall(3,e,0xc1b7a8)
  roof([a,l,r,d],-.22);roof([u,b,c,v],.29)
  end([a,pt(.62,0,e),l]);end([pt(.62,0,e),b,u]);end([c,pt(.62,1,e),v]);end([pt(.62,1,e),d,r])
  g.face('plain',[r,l,u,v],0x617074,'building')
  sash(3,.07,.93,1.03,1.54,7);line(0,.16,.42,0,2.62,0x524438)
  sash(0,.59,.89,1.56,1.03,2);sash(2,.21,.71,1.88,.68,4)
}

// 746 深灰宽院厅，短正脊与四面收坡，两季均有暗瓦带。
function hipHall(g,row){
  const {h,pt,wall,line,sash,roof}=pen(g,row)
  const e=3.34,a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const l=pt(.28,.48,h),r=pt(.72,.48,h)
  wall(0,e,0xb1a593);wall(1,e,0x958e83);wall(2,e,0x9b9489);wall(3,e,0xa69f90)
  roof([a,b,r,l],.16);roof([b,c,r],-.13);roof([c,d,l,r],-.27);roof([d,a,l],.05)
  for(const x of [.045,.235,.425,.575,.765,.955])line(0,x-.011,x+.011,.05,3.24,0x604538,.074)
  for(const x of [.059,.249,.589,.779])sash(0,x,x+.162,.65,2.08,4,0x454b47)
  line(0,.436,.564,0,2.76,0x50352b);line(0,.02,.98,2.86,.29,0x614737,.085)
  for(const x of [.1,.42,.74])sash(2,x,x+.16,1.34,1.19,3)
  sash(1,.16,.53,1.88,.77,5);sash(3,.42,.85,1.12,1.54,5)
}

// 755 冬季明暗跨度大，沿深度分两跨，低跨压向共墙 0；3 也不开口。
function twinSpan(g,row){
  const {h,pt,wall,line,sash,end,roof}=pen(g,row)
  const e=3.12
  wall(0,e,0xa09082);wall(1,e,0xbfa998);wall(2,e,0xc9b8a5);wall(3,e,0x9f9388)
  const ribs=[[0,e],[.19,4.02],[.4,e],[.71,h],[1,e]].map(([v,y])=>[pt(0,v,y),pt(1,v,y)])
  for(const [i,k] of [-.26,-.12,.23,.06].entries()){
    const [a,b]=ribs[i],[d,c]=ribs[i+1]
    roof([a,b,c,d],k)
  }
  for(const i of [0,2]){
    end([ribs[i][1],ribs[i+2][1],ribs[i+1][1]])
    end([ribs[i+2][0],ribs[i][0],ribs[i+1][0]])
  }
  sash(1,.09,.32,1.67,.89,3);line(1,.53,.77,0,2.68,0x664337)
  for(const x of [.06,.37,.68]){sash(2,x,x+.25,.71,1.97,4);line(2,x,x+.25,2.22,.075,0x674a3b,.05)}
}

// 756 两季亮暗渐变，偏脊双坡；2 留实墙。
function offsetRidge(g,row){
  const {h,pt,wall,line,sash,end,roof}=pen(g,row)
  const a=pt(0,0,3.22),b=pt(1,0,3.22),c=pt(1,1,3.62),d=pt(0,1,3.62)
  const l=pt(0,.64,h),r=pt(1,.64,h)
  wall(0,3.22,0xc6b19b);wall(1,3.22,0xb5a393);wall(2,3.62,0xa59688);wall(3,3.22,0xb5a393)
  roof([a,b,r,l],.13);roof([c,d,l,r],-.26)
  end([b,pt(1,1,3.22),c,r]);end([pt(0,1,3.22),a,l,d])
  sash(0,.09,.55,.8,1.92,4);line(0,.61,.88,0,2.72,0x674032)
  line(0,.055,.925,2.78,.21,0x755240,.09)
  sash(1,.5,.78,2.35,.86,2);sash(3,.14,.34,1.52,1.17,2);sash(3,.49,.69,1.52,1.17,2)
}

// 760 夏亮冬暗但各季内部均匀，方形平顶加内收薄盖。
function insetCap(g,row){
  const {h,pt,wall,line,sash,roof}=pen(g,row)
  const e=4.17,a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const i=pt(.09,.09,h),j=pt(.91,.09,h),k=pt(.91,.91,h),l=pt(.09,.91,h)
  wall(0,e,0xc0bdb3,'stone');wall(1,e,0xb4b2aa,'stone');wall(2,e,0xa6a69f);wall(3,e,0xb6b5ae)
  roof([a,b,j,i],-.46,'plain');roof([b,c,k,j],-.34,'plain');roof([c,d,l,k],-.52,'plain');roof([d,a,i,l],-.2,'plain')
  roof([i,j,k,l],.14,'dustCover')
  sash(0,.12,.88,.61,2.54,5,0x536672);sash(1,.08,.42,.61,2.54,2)
  line(1,.53,.84,0,3.15,0x39474d);line(1,.49,.88,3.18,.16,0x847e73,.12)
  sash(2,.2,.79,2.43,.69,4);sash(3,.32,.71,1.24,1.8,3)
}

// 761 长条房冬季后段较暗；短边 1 靠邻，脊只在 3 端收山。
function halfHip(g,row){
  const {h,pt,wall,line,sash,end,roof}=pen(g,row)
  const e=3.38,a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const l=pt(.16,.52,h),r=pt(1,.52,h)
  wall(0,e,0xc0b099);wall(1,e,0x968d7e);wall(2,e,0xa69f91);wall(3,e,0xb2a894)
  roof([a,b,r,l],.26);roof([c,d,l,r],-.21);roof([d,a,l],-.06);end([b,c,r])
  for(const x of [.045,.365,.685]){
    line(0,x,x+.092,0,2.7,0x5b4332);sash(0,x+.119,x+.267,.95,1.75,3)
    line(0,x-.01,x+.276,2.76,.15,0x73624e,.08)
  }
  for(const x of [.09,.32,.58,.81])sash(2,x,x+.106,1.78,.96,2)
  sash(3,.28,.72,1.08,1.51,3)
}

// 763 两季中段微亮，长屋面推算为中央起高的三段折板。
function broadBack(g,row){
  const {h,pt,wall,line,sash,end,roof}=pen(g,row)
  const e=3.92,a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const l=pt(0,.28,h),r=pt(1,.28,h),u=pt(1,.73,h),v=pt(0,.73,h)
  wall(0,e,0xb5a591);wall(1,e,0xaea08d);wall(2,e,0xc0b39f);wall(3,e,0xa89e8f)
  roof([a,b,r,l],-.23,'dustCover');roof([l,r,u,v],.41,'dustCover');roof([c,d,v,u],-.18,'dustCover')
  end([b,c,u,r]);end([d,a,l,v])
  sash(0,.05,.39,1.94,1.05,7);sash(0,.56,.94,1.94,1.05,8)
  for(const x of [.04,.28,.52]){sash(2,x,x+.206,.55,2.51,5);line(2,x,x+.206,2.51,.08,0x685744,.05)}
  line(2,.77,.955,0,3.06,0x53493b);line(2,.86,.865,0,3.06,0x322e27,.04)
  line(2,.024,.97,3.13,.42,0x78624e,.09);sash(1,.17,.46,1.61,1.45,2);sash(3,.25,.8,2.18,.8,4)
}

// 764 夏季亮面连续，冬季较均匀；推算窄平顶，沿长边做两道压顶。
function coping(g,row){
  const {h,pt,wall,line,sash,roof}=pen(g,row)
  const e=4.29
  wall(0,e,0xc9c1b4,'stone');wall(1,e,0xb9b1a3);wall(2,e,0xb5aea3);wall(3,e,0xafa799)
  roof([pt(0,.055,e),pt(1,.055,e),pt(1,.945,e),pt(0,.945,e)],0,'dustCover')
  for(const v of [0,.945]){
    const q=[[0,v],[1,v],[1,v+.055],[0,v+.055]]
    roof(q.map(([x,z])=>pt(x,z,h)),.45,'plain')
    q.forEach(([x,z],i)=>{
      const [u,w]=q[(i+1)%4]
      roof([pt(x,z,e),pt(u,w,e),pt(u,w,h),pt(x,z,h)],-.38,'plain')
    })
  }
  line(0,.055,.267,0,3.22,0x48433e);sash(0,.31,.94,.48,2.74,8)
  line(0,.035,.965,3.31,.51,0x82786a,.066);line(0,.035,.965,3.82,.09,0xd1c9b6,.085)
  sash(1,.15,.81,.98,2.21,3);line(3,.34,.69,0,2.65,0x625143)
  for(const x of [.08,.26,.61,.79])sash(2,x,x+.13,1.43,1.54,2)
}

const designs=new Map([[740,redSheet],[741,pointRoof],[742,monitor],[746,hipHall],[755,twinSpan],
  [756,offsetRidge],[760,insetCap],[761,halfHip],[763,broadBack],[764,coping]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
