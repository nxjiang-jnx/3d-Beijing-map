// gardens7/-2_-1 源面号。除 743 外高度均为估计。deck 注记是六月/十二月
// 亮度四分位数（无方位信息），low 为横断面。体量分段、微坡、开口均推算，
// 并非实测楼层或商户。十面均单环；不凸包化，不在共墙开窗。
const mix=([x,z],[u,v],t)=>[x+(u-x)*t,z+(v-z)*t]
const at=(p,h)=>[...p,h]
const glass=0x50636a, dark=0x394952, trim=0xb9b3a6

// Only planar primitives. Cut the wall into strips around flush glazing rather
// than offsetting decals into neighbouring lots. Coordinates are edge fractions.
function tools(g,[,h,,form,[r,b,c],,mask,dm]){
  const p=[]
  for(let i=0;i<dm.length;i+=2)p.push([dm[i]/10,dm[i+1]/10])
  const tint=d=>(r+d)*65536+(b+d)*256+c+d
  const cuts=p.map(()=>[])
  function pane(i,l,r,y,height,col=glass){
    if(mask&(1<<i))cuts[i].push([l,r,y,y+height,col])
  }
  function windows(i,l,r,n,levels,width=.64,height=1.55,col=glass){
    const step=(r-l)/n
    for(const y of levels)for(let j=0;j<n;j++){
      const x=l+(j+.5)*step,w=step*width/2
      pane(i,x-w,x-.009*step,y,height,col)
      pane(i,x+.009*step,x+w,y,height,col)
    }
  }
  function wall(i,top,paint){
    const a=p[i],b=p[(i+1)%p.length],len=Math.hypot(a[0]-b[0],a[1]-b[1])
    const levels=[...new Set([0,top,...cuts[i].flatMap(q=>q.slice(2,4))])].sort((x,y)=>x-y)
    const rows=cuts[i].sort(([x],[y])=>x-y)
    for(let k=1;k<levels.length;k++){
      const y=levels[k-1],dy=levels[k]-y
      let x=0
      function to(end,color,mat='plain'){
        if(end>x)g.band(mat,at(mix(a,b,x),y),at(mix(a,b,end),y),dy,color,'building',len*(end-x),dy)
        x=end
      }
      const masonry=end=>to(end,paint,form==='low'?'hutongBrick':'stone')
      for(const [l,r,bot,t,col] of rows)if(bot<=y&&y<t){masonry(l);to(r,col)}
      masonry(1)
    }
  }
  // One polygonal course, optionally with a void occupied by a higher tier.
  function course(ring,y,top,d,holes=[],joins={}){
    g.cap('dustCover',ring,top,tint(d),'roof',holes)
    ring.forEach((a,i)=>{
      const base=joins[i]??y
      if(top>base)g.band('plain',at(a,base),at(ring[(i+1)%ring.length],base),top-base,tint(d-19),'roof')
    })
  }
  return {p,h,wall,pane,windows,course,tint}
}

function squareTower({p,h,wall,pane,windows,course}){
  // 743 139/144/154 · 136/145/156：近同色，内收整层顶冠，南面通高门厅。
  const crown=p.map((a,i)=>mix(a,p[(i+2)%4],.08))
  course(p,h-.48,h-.48,0,[crown]);course(crown,h-.48,h,4)
  const upper=[4.65,7.58,10.51,13.44,16.37]
  for(const i of [0,2]){
    windows(i,.02,.98,7,[1.1,...upper],.71,1.68)
    wall(i,h-.48,0xcec3b5)
  }
  windows(3,.03,.97,6,[1.1,...upper],.55)
  wall(3,h-.48,0xc6bcaf)
  for(const l of [.03,.66])windows(1,l,l+.31,2,[.85,...upper],.77,1.72)
  windows(1,.34,.66,3,upper,.93,2.16,dark)
  pane(1,.35,.65,.08,3.09,dark);pane(1,.32,.68,3.22,.38,trim)
  wall(1,h-.48,0xd8cdbc)
}

function diagonalGallery({p:[a,b,c,d],h,wall,pane,windows,course}){
  // 978 148/188/209 · 109/164/206：宽亮度分布，斜街长台两端错高。
  const l=mix(a,b,.25),m=mix(d,c,.25),s=mix(a,b,.79),t=mix(d,c,.79)
  course([a,l,m,d],h-1.06,h-.46,-18,[],{1:h})
  course([l,s,t,m],h-1.06,h,19,[],{3:h-.46});course([s,b,c,t],h-1.06,h-1.06,-36)
  const floors=[4.38,7.53,10.68]
  windows(2,.02,.98,12,floors,.87,1.96)
  for(const l of [.03,.26,.49])windows(2,l,l+.22,2,[.4],.94,2.88,dark)
  pane(2,.74,.84,.04,3.25,dark);pane(2,.85,.96,.45,2.79)
  pane(2,.02,.98,3.36,.29,0x918578)
  windows(0,.03,.97,10,[1,...floors],.52)
  for(const i of [1,3])windows(i,.09,.91,3,[1,...floors],.68,1.83)
  for(const i of [0,1,2,3])wall(i,h-1.06,0xd8d5ce)
}

function shadedBar({p,h,wall,pane,windows,course}){
  // 993 72/104/134 · 74/85/125：暗色平顶，树影不解释成天井。东端共墙。
  const [a,b,c,d]=p,u=mix(a,b,.68),v=mix(d,c,.68)
  const box=[u,mix(u,b,.72),mix(v,c,.72),v].map((q,i,arr)=>mix(q,arr[3-i],i<2?.16:.38))
  course(p,h-.81,h-.81,-6,[box]);course(box,h-.81,h,21)
  const ys=[3.79,6.67,9.55]
  windows(2,.025,.29,2,ys,.69);windows(2,.31,.98,5,[.82,...ys],.68)
  pane(2,.073,.215,.06,2.46,0x493e33);pane(2,.07,.22,2.57,.28,dark)
  windows(0,.04,.96,8,[1,...ys],.54,1.44)
  windows(1,.28,.72,2,[1.45,4.33,7.21,10.09],.48,1.18,dark)
  for(const i of [0,1,2,3])wall(i,h-.81,0xb7b3a9)
}

function steppedFront({p,h,wall,pane,windows,course}){
  // 1282 108/145/151 · 126/154/185：保留南面两处退角，中央凸段高。
  const [a,b,c,d,e,f,j,k]=p,l=mix(a,b,.848),r=mix(a,b,.124)
  course([l,b,c,d],h-.68,h-.68,-16);course([r,l,d,e,f,j],h-.68,h,13,[],{5:h-.31})
  course([a,r,j,k],h-.68,h-.31,0,[],{1:h})
  const ys=[3.74,6.52,9.3]
  windows(0,.02,.98,12,[.86,...ys],.57,1.45)
  windows(4,.02,.98,8,ys,.78,1.68)
  for(const l of [.02,.6])windows(4,l,l+.38,3,[.62],.77,1.97)
  for(const l of [.415,.505])pane(4,l,l+.08,.06,2.66,dark)
  for(const i of [2,6])windows(i,.12,.88,1,[1,...ys],.72)
  for(const i of [1,7])windows(i,.06,.94,3,[1,...ys],.46)
  for(const i of [0,1,2,3,4,5,6,7])wall(i,h-.68,i===4?0xd6cbb6:0xbfbcb1)
}

function longTerrace({p,h,wall,pane,windows,course}){
  // 709 119/133/146 · 87/121/145：冬季暗尾；沿长向留后侧低带。
  const [a,b,c,d]=p,l=mix(a,d,.71),r=mix(b,c,.71)
  course([a,b,r,l],h-.43,h,6);course([l,r,c,d],h-.43,h-.43,-15)
  const ys=[3.72,6.48,9.24]
  for(const x of [.015,.355,.695]){
    windows(0,x,x+.29,4,ys,.73,1.6)
    windows(0,x,x+.29,3,[.68],.83,1.92)
  }
  for(const x of [.305,.645]){
    pane(0,x,x+.05,.05,2.47,dark)
    for(const y of ys)pane(0,x+.012,x+.038,y-.28,2.08,dark)
  }
  windows(2,.02,.98,15,[.9,...ys],.58,1.43)
  for(const i of [1,3])windows(i,.12,.88,2,[.9,...ys],.54)
  for(const i of [0,1,2,3])wall(i,h-.43,0xd1cbbc)
}

function throughWing({p,h,wall,pane,windows,course}){
  // 916 140/148/150 · 119/143/151：连续浅灰顶，两短边封闭，南接915。
  const [a,b,c,d]=p,l=mix(a,b,.14),r=mix(d,c,.14),u=mix(a,b,.88),v=mix(d,c,.88)
  course([a,l,r,d],h-.28,h,1);course([l,u,v,r],h-.28,h-.28,0)
  course([u,b,c,v],h-.28,h,3)
  windows(0,.04,.96,8,[4.32,7.8],.69,2.1)
  windows(0,.04,.68,5,[.95],.59,1.89)
  pane(0,.71,.81,.05,2.83,dark);pane(0,.82,.94,1.48,1.4)
  for(const y of [1.28,4.76,8.24])for(const l of [.04,.54])windows(2,l,l+.42,5,[y],.85,1.38)
  for(const i of [0,1,2,3])wall(i,h-.28,0xc5c3b8)
}

function crossWing({p,h,wall,pane,windows,course}){
  // 915 102/141/153 · 91/118/143：树冠21%，不按暗斑挖孔；3号边与916重合。
  const [a,b,c,d,e,f]=p,l=mix(a,b,.53),r=mix(a,b,.884)
  course([a,l,e,f],h-.77,h-.42,-8,[],{1:h});course([l,r,d,e],h-.77,h,10,[],{3:h-.42})
  course([r,b,c,d],h-.77,h-.77,-11)
  const ys=[4.15,7.28]
  windows(0,.02,.51,5,[.93,...ys],.69,1.85)
  windows(0,.54,.88,4,ys,.93,2.03,dark)
  pane(0,.55,.62,.48,2.36);pane(0,.63,.77,.07,2.78,dark);pane(0,.78,.87,.48,2.36)
  windows(0,.89,.99,1,[1,...ys],.48)
  windows(4,.04,.96,5,[1,...ys]);windows(2,.09,.91,1,ys)
  for(const i of [1,5])windows(i,.05,.95,3,[1,...ys],.55,1.76)
  for(const i of [0,1,2,3,4,5])wall(i,h-.77,0xc9c6b9)
}

function laneHook({p,h,wall,pane,windows,course}){
  // 824 119/131/147 · 116/128/141：两季稳定，L形北臂低一截，不填内角。
  const [a,b,c,d,e,f]=p,j=mix(b,c,.505)
  course([a,b,j,e,f],h-.92,h,4);course([j,c,d,e],h-.92,h-.92,-9)
  windows(0,.02,.98,9,[3.58,6.08],.66,1.48)
  windows(0,.03,.7,5,[.56],.81,1.86)
  pane(0,.735,.83,.06,2.51,dark);pane(0,.85,.97,.77,1.64)
  windows(1,.04,.47,3,[.89,3.56,6.14],.55,1.37)
  windows(1,.54,.97,2,[1.1,4.69],.68,1.93)
  pane(2,.28,.72,.05,3.12,0x655c50);windows(2,.07,.93,2,[4.72])
  windows(3,.05,.95,3,[1.1,4.69]);windows(4,.03,.97,7,[1,3.55,6.1],.54,1.35)
  windows(5,.15,.85,2,[3.55,6.1])
  for(const i of [0,1,2,3,4,5])wall(i,h-.92,0xcac2b3)
}

function shallowCrest({p,h,wall,pane,windows,tint},g){
  // 507 夏142→148→124，冬91→106→80；偏心缓折，南墙无开口。
  const [a,b,c,d]=p,l=mix(a,d,.61),r=mix(b,c,.61),y=h-.31
  windows(0,.04,.96,5,[1.14],.65,1.92);pane(0,.07,.93,3.57,.52,dark)
  pane(2,.11,.27,.06,2.74,0x524337);windows(2,.32,.97,3,[.83],.77,2.02)
  windows(3,.08,.92,3,[2.55],.66,1.21)
  for(const i of [0,1,2,3])wall(i,y,0xb6aea0)
  for(const [u,v,s,t,delta] of [[a,b,r,l,3],[c,d,l,r,-8]])
    g.face('dustCover',[at(u,y),at(v,y),at(s,h),at(t,h)],tint(delta),'roof',15,5)
  for(const [u,v,m] of [[b,c,r],[d,a,l]])g.face('plain',[at(u,y),at(v,y),at(m,h)],trim,'building')
}

function warmHall({p,h,wall,pane,windows,tint},g){
  // 754 夏131–126近均匀，冬84–110；暖色低坡四向排水，短平顶芯。
  const y=h-.24,core=p.map((a,i)=>mix(a,p[(i+2)%4],.34))
  windows(3,.04,.32,1,[.84],.79,2.13);windows(3,.58,.98,2,[.84],.85,2.13)
  for(const x of [.325,.445])pane(3,x,x+.115,.04,2.94,0x503b32)
  windows(3,.04,.96,5,[3.18],.89,.68,dark)
  windows(1,.06,.94,4,[1.53],.56,1.36)
  for(const i of [0,2])windows(i,.07,.93,3,[2.71],.73,1.04)
  for(let i=0;i<4;i++){
    wall(i,y,0xcab39b)
    const j=(i+1)%4
    g.face('dustCover',[at(p[i],y),at(p[j],y),at(core[j],h),at(core[i],h)],tint(i%2?1:-2),'roof',12,4)
  }
  g.cap('dustCover',core,h,tint(0),'roof')
}

const buildings=new Map([[743,squareTower],[978,diagonalGallery],[993,shadedBar],[1282,steppedFront],
  [709,longTerrace],[916,throughWing],[915,crossWing],[824,laneHook],[507,shallowCrest],[754,warmHall]])
export const ids=[...buildings.keys()]
export function replace(shop,row){
  const draw=buildings.get(row[0])
  if(!draw)return false
  draw(tools(shop,row),shop)
  return true
}
