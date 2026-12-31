// 西单北街 gardens7/-2_-1。源环、邻接位、估高及双季亮度沿用 lots。
// 以下层数、材质、开口、退台与坡向均为推算；deck 分位数只控制反差，不定位构件。
const mix=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t]
const up=(p,y)=>[...p,y]
function rect([a,b,c,d],l,r,s,t){
  const pt=(u,v)=>mix(mix(a,b,u),mix(d,c,u),v)
  return [pt(l,s),pt(r,s),pt(r,t),pt(l,t)]
}
function pen(g,[,h,,,[red,green,blue],[jun,dec],mask,ring]){
  const p=[]
  for(let i=0;i<ring.length;i+=2)p.push([ring[i]/10,ring[i+1]/10])
  const spread=a=>Math.max(...a)-Math.min(...a)
  const tint=k=>(red<<16)+(green<<8)+blue+0x010101*Math.round(k*(spread(jun)+spread(dec))/4)
  function wall(a,b,y,top,col,mat='stone',kind='building'){
    g.band(mat,up(a,y),up(b,y),top-y,col,kind,Math.hypot(a[0]-b[0],a[1]-b[1]),top-y)
  }
  function edges(list,top,col,mat){
    for(const i of list)wall(p[i],p[(i+1)%p.length],0,top,col,mat)
  }
  function block(q,y,top,k,side){
    q.forEach((a,i)=>wall(a,q[(i+1)%q.length],y,top,side,'plain','roof'))
    g.cap('dustCover',q,top,tint(k),'roof')
  }
  function line(i,l,r,y,dy,col,d=.025){
    if(!(mask&(1<<i)))return
    const a=p[i],b=p[(i+1)%p.length],x=b[0]-a[0],z=b[1]-a[1],s=d/Math.hypot(x,z)
    const pt=t=>[a[0]+x*t-z*s,a[1]+z*t+x*s]
    wall(pt(l),pt(r),y,y+dy,col,'plain')
  }
  function bays(i,l,r,n,levels,dy,ratio,col=0x506268){
    const step=(r-l)/n,w=step*ratio/2
    for(const y of levels)for(let j=0;j<n;j++){
      const m=l+(j+.5)*step
      line(i,m-w,m+w,y,dy,col)
      line(i,m-.012*step,m+.012*step,y,dy,0xb7b4a7,.044)
      line(i,m-w,m+w,y-.09,.09,0xd3cdbf,.058)
    }
  }
  return {p,h,wall,edges,block,line,bays,tint}
}

function blueCorner(g,row){
  // 1265 中位131/136。折边2贴邻；入口上方竖窗对应高出屋面的梯间。
  const {p,h,edges,block,bays,line}=pen(g,row)
  edges([0,1,2,3,4],h-1.4,0xb8c1c2)
  block(p,h-1.4,h-1.06,0,0x596c77)
  const q=[p[0],p[1],p[2],p[4]]
  block(rect(q,.61,.78,.04,.48),h-1.06,h,.86,0x8b9799)
  block(rect(q,.08,.54,.72,.84),h-1.06,h-.78,-.66,0x626d71)
  const floors=[.86,4.2,7.35,10.5,13.65]
  bays(0,.015,.59,5,floors,1.76,.72)
  bays(0,.8,.99,2,floors,1.76,.65)
  line(0,.637,.754,0,15.6,0x3f565f)
  for(const y of floors)line(0,.63,.76,y+1.93,.23,0x89999f,.064)
  bays(1,.12,.88,3,floors,1.62,.56)
  bays(3,.08,.95,4,floors,1.51,.59)
  bays(4,.2,.63,2,floors.slice(1),1.4,.51)
}

function elbow(g,row){
  // 556 中位112/106，依背侧3.2m折口分高低两段。
  const {p:[a,b,c,d,e,f],h,wall,edges,block,line,bays}=pen(g,row)
  const m=mix(a,b,.535),west=[a,m,e,f],east=[m,b,c,d,e]
  wall(a,m,0,h-1.45,0xb2ad9e);wall(m,b,0,h-.32,0xc7c2b3)
  edges([1,2,3],h-.32,0xc7c2b3);edges([4,5],h-1.45,0xb2ad9e)
  wall(e,m,h-1.12,h-.32,0xb7b1a4)
  block(west,h-1.45,h-1.12,-.65,0x77766c)
  block(east,h-.32,h,.28,0x8e9188)
  block(rect(west,.52,.91,.38,.72),h-1.12,h-.44,.72,0x8b8d83)
  bays(0,.02,.51,7,[.8,3.89,6.94,9.99],1.55,.56)
  bays(0,.56,.98,5,[4.48,7.68,10.88],1.77,.69)
  line(0,.58,.94,.18,2.92,0x485955);line(0,.55,.97,3.1,.48,0x776657,.09)
  bays(1,.08,.93,4,[1,4.48,7.68,10.88],1.55,.46)
  bays(2,.08,.94,6,[1,4.48,7.68,10.88],1.6,.54)
  bays(4,.03,.98,8,[1,4,7,10],1.43,.48);bays(5,.33,.67,2,[2,5,8],1.16,.52)
}

function southGallery(g,row){
  // 918 中位129/79，冬暗不作坡证；长廊上退成三层窄条，端部留晒台。
  const {p,h,edges,block,bays,line,wall,tint}=pen(g,row)
  edges([0,1,2,3],3.46,0xa49a87)
  block(p,3.46,3.78,-.8,0x827765)
  const q=rect(p,.063,.89,.115,.955)
  q.forEach((a,i)=>wall(a,q[(i+1)%4],3.78,h-.27,0xccc6b9))
  for(const y of [4.48,7.11,9.74])for(let j=0;j<16;j++){
    for(const i of [0,2]){
      const a=q[i],b=q[i+1],s=i===0?-.029:.029
      const pt=t=>{const [x,z]=mix(a,b,(j+t)/16);return [x,z+s]}
      wall(pt(.17),pt(.83),y,y+1.47,tint(-1.55),'plain')
    }
  }
  block(q,h-.27,h,.26,0x98968c)
  bays(0,.012,.988,17,[.34],2.68,.84);bays(2,.04,.96,14,[1.18],1.63,.58)
  line(1,.27,.69,0,2.86,0x534b40);bays(3,.13,.84,3,[.74],1.91,.68)
}

function pairedEnds(g,row){
  // 987 中位139/89，夏季亮差53。两侧高帽夹低跨，正中双门。
  const {p,h,edges,block,bays,line}=pen(g,row)
  edges([0,2],h-1.23,0xc5c2b7);edges([1,3],h-1.23,0xa59786)
  block(p,h-1.23,h-.93,-.43,0x77736b)
  block(rect(p,0,.19,0,1),h-.93,h,.95,0xb1ada2)
  block(rect(p,.81,1,0,1),h-.93,h,.78,0xb1ada2)
  block(rect(p,.19,.81,.82,.94),h-.93,h-.54,-.97,0x656461)
  for(const [l,r] of [[.01,.19],[.81,.99]]){
    line(0,l,r,0,10.56,0x937964,.012)
    bays(0,l,r,2,[.94,4.43,7.88],1.95,.53)
  }
  bays(0,.21,.79,6,[4.29,7.74],2.1,.78)
  for(const l of [.21,.56])bays(0,l,l+.23,2,[.61],2.38,.76)
  line(0,.45,.55,0,3.06,0x394a4b);line(0,.496,.504,0,3.06,0xae9981,.06)
  bays(2,.04,.96,11,[1,4.5,7.95],1.64,.56)
  for(const i of [1,3])bays(i,.32,.68,2,[2.1,5.55,9],1.13,.49)
}

function longComb(g,row){
  // 988 中位141/102，长78m、夏亮差72。三处楼梯横跨纵向矮脊。
  const {p,h,edges,block,bays,line}=pen(g,row)
  edges([0,1,2,3],h-1.16,0xcac1ae)
  block(p,h-1.16,h-.89,-.3,0x9a9386)
  for(const [l,r] of [[.02,.14],[.197,.471],[.529,.803],[.86,.98]]){
    block(rect(p,l,r,.37,.57),h-.89,h-.53,.84,0x918d84)
    bays(0,l,r,l<.03||l>.85?3:7,[.91,4.21,7.51],1.84,.64)
  }
  for(const m of [.168,.5,.832]){
    block(rect(p,m-.028,m+.028,.12,.89),h-.89,h,1.04,0xa39e93)
    line(0,m-.022,m+.022,0,9.92,0x817563,.012)
    line(0,m-.016,m+.016,0,2.62,0x473e33,.049)
    bays(0,m-.019,m+.019,2,[3.33,6.64],2.21,.55)
  }
  for(const y of [3.27,6.57,9.87])line(2,.006,.994,y,.15,0x958978)
  bays(2,.016,.984,26,[1.14,4.44,7.74],1.48,.54)
  bays(1,.14,.86,2,[1,4.3,7.6],1.73,.5);line(3,.27,.55,0,2.73,0x655c4d)
}

function openCourt(g,row){
  // 749 中位112/99。按内凹4、5分界，薄连廊接两座进深不同的厢房。
  const {p:[a,b,c,d,e,f,j,k],h,wall,edges,block,bays,line}=pen(g,row)
  const u=mix(a,b,.425),v=mix(a,b,.675)
  wall(a,u,0,h-1.32,0xbcb19d);wall(u,v,0,5.95,0x988b78);wall(v,b,0,h-.31,0xc4bbaa)
  edges([1,2,3],h-.31,0xc4bbaa);edges([4],5.95,0x988b78);edges([5,6,7],h-1.32,0xbcb19d)
  wall(e,v,6.23,h-.31,0xc4bbaa);wall(u,f,6.23,h-1.32,0xbcb19d)
  block([v,b,c,d,e],h-.31,h,.58,0x878377)
  block([u,v,e,f],5.95,6.23,-.87,0x655d51)
  block([a,u,f,j,k],h-1.32,h-1,-.1,0x8a8274)
  block(rect([a,u,j,k],.14,.42,.19,.72),h-1,h-.33,.72,0x9e998e)
  bays(0,.015,.41,5,[.81,3.64,6.47],1.57,.65);bays(0,.69,.99,4,[1,4.2,7.4],1.74,.6)
  line(0,.47,.62,0,2.74,0x554c42);bays(0,.44,.66,4,[3.6],1.72,.77)
  bays(1,.03,.97,7,[1,4.2,7.4],1.6,.53);bays(2,.09,.91,3,[1,4.2,7.4],1.6,.54)
  bays(3,.06,.93,5,[.84,4,7.2],1.87,.72);bays(4,.07,.93,4,[.52,3.44],2.02,.83)
  bays(5,.11,.91,2,[.76,3.56,6.36],1.67,.61);bays(6,.05,.95,5,[.76,3.56,6.36],1.67,.61)
  bays(7,.3,.68,2,[2,4.85],1.44,.54)
}

function blindBack(g,row){
  // 830 中位137/101。背墙2贴邻；浅进深二层，沿前檐设连续高侧窗。
  const {p,h,edges,block,wall,line,bays}=pen(g,row)
  edges([0,1,2,3],7.28,0xc6bdaa,'hutongBrick')
  block(p,7.28,7.57,-.49,0x837b6c)
  const q=rect(p,.043,.954,.12,.53)
  q.forEach((a,i)=>wall(a,q[(i+1)%4],7.57,h-.17,i===0?0x536264:0xaba596,'plain'))
  const bar=t=>{const [x,z]=mix(q[0],q[1],t);return [x,z+.021]}
  for(let i=1;i<18;i++)wall(bar(i/18-.002),bar(i/18+.002),7.57,h-.17,0xbab39e,'plain','roof')
  block(q,h-.17,h,.97,0x9d988a)
  bays(0,.02,.98,14,[4.42],1.97,.68)
  for(const l of [.03,.36,.69]){
    line(0,l,l+.075,0,3.12,0x5b4a39);bays(0,l+.081,l+.28,3,[.73],2.32,.78)
  }
  line(0,.01,.99,3.55,.24,0x876e55)
  bays(1,.21,.79,2,[1.26,4.87],1.41,.62);line(3,.39,.67,0,2.63,0x544637)
}

function lowShed(g,row){
  // 522 两季无稳定对坡，夏季后半偏暗，推算低坡单向排水。
  const {p:[a,b,c,d],h,edges,line,bays,tint}=pen(g,row)
  const e=h-.43
  edges([0,1,2,3],e,0xb3a58d,'hutongBrick')
  g.band('plain',up(a,e),up(b,e),h-e,0x827b69,'building',18.4,h-e)
  for(const tri of [[up(b,e),up(c,e),up(b,h)],[up(d,e),up(a,e),up(a,h)]])g.face('plain',tri,0x938974,'building')
  for(const [s,t,k] of [[0,.57,.53],[.57,.89,-.12],[.89,1,-.71]]){
    const point=(x,y,r)=>up(mix(x,y,r),h-(h-e)*r)
    g.face('plain',[point(a,d,s),point(b,c,s),point(b,c,t),point(a,d,t)],tint(k),'roof')
  }
  line(0,.07,.31,0,3.64,0x564e42);line(0,.187,.195,0,3.64,0x322f2a,.05)
  bays(0,.36,.96,4,[1.08],2.16,.74);bays(1,.12,.9,3,[2.62],1.21,.65)
  bays(2,.05,.94,6,[2.94],1.08,.71);line(3,.47,.67,0,2.65,0x675644)
}

function brightPitch(g,row){
  // 836 首末站199→136、217→98，约四成处转暗；偏脊及脊瓦推算。
  const {p:[a,b,c,d],h,edges,bays,line,tint}=pen(g,row)
  const e=h-1.63,l=mix(a,d,.405),r=mix(b,c,.405)
  edges([0,1,2,3],e,0xa69b88,'hutongBrick')
  g.face('plain',[up(a,e),up(b,e),up(r,h),up(l,h)],tint(.88),'roof')
  g.face('plain',[up(l,h),up(r,h),up(c,e),up(d,e)],tint(-.59),'roof')
  for(const [x,y,m] of [[b,c,r],[d,a,l]])g.face('hutongBrick',[up(x,e),up(y,e),up(m,h)],0xa69b88,'building',9.9,1.63)
  line(0,.018,.982,3.48,.28,0x604936)
  bays(0,.02,.61,5,[.78],2.32,.79,0x464f4c);bays(0,.78,.98,2,[.78],2.32,.79,0x464f4c)
  line(0,.629,.763,0,3.11,0x603d2c);line(0,.692,.7,0,3.11,0x35271c,.055)
  bays(2,.08,.92,6,[1.71],1.24,.47);bays(3,.21,.51,1,[2.12],.94,.57)
}

const designs=new Map([
  [1265,blueCorner],[556,elbow],[918,southGallery],[987,pairedEnds],[988,longComb],
  [749,openCourt],[830,blindBack],[522,lowShed],[836,brightPitch]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
