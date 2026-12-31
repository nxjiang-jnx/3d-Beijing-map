// 西单北街 lots[190..199]。原环、总高、邻接位沿用源数据；屋面折线、材质和开口均推算。
// u 沿首边，v 横跨到对边。两季七站亮度只作相对调色，不把冬季高光当作实测高度。
function pen(g,[,h,,,[r,b,c],[jun,dec],mask,dm],e,brick){
  const p=Array.from({length:4},(_,i)=>[dm[2*i]/10,dm[2*i+1]/10])
  const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
  const pt=(u,v,y=e)=>[...mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v),y]
  const len=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]))
  const base=r*65536+b*256+c,light=jun.map((x,i)=>(x+dec[i])/2)
  const mean=light.reduce((a,b)=>a+b)/7
  function roof(station,q,mat='panTiles'){
    const color=base+0x010101*Math.round(.68*(light[station]-mean))
    g.face(mat,q,color,'roof',len(q[0],q[1]),len(q[0],q.at(-1)))
  }
  function end(...q){g.face('hutongBrick',q,brick,'building',len(q[0],q[1]),h-e)}
  function band(i,l,r,y,height,color,d=.032){
    if(d && !(mask & (1<<i)))return
    const a=p[i],b=p[(i+1)%4],s=d/len(a,b)
    const pos=t=>{const [x,z]=mix(a,b,t);return [x-(b[1]-a[1])*s,z+(b[0]-a[0])*s,y]}
    g.band(d?'plain':'hutongBrick',pos(l),pos(r),height,color,'building',(r-l)*len(a,b),height)
  }
  for(let i=0;i<4;i++)band(i,0,1,0,e,brick,0)
  function lights(i,l,r,n,y,height,f=.58){
    const w=(r-l)/n
    for(let j=0;j<n;j++){
      const m=l+w*(j+.5),a=m-w*f/2,b=m+w*f/2
      band(i,a,b,y,height,0x485b5d)
      band(i,m-.012*w,m+.012*w,y,height,0xbdb6a6,.05)
      band(i,a,b,y-.07,.08,0xaaa597,.061)
    }
  }
  function door(i,l,r){
    band(i,l,r,.03,2.09,0x534336)
    band(i,(l+r)/2-.001,(l+r)/2+.001,.03,2.09,0x291f18,.052)
    band(i,l-.008,r+.008,2.12,.11,0x837568,.09)
  }
  return {h,pt,roof,end,band,lights,door}
}

function lowCourt(g,row){
  // 523 冬季近乎均匀，夏季第四至第五站变暗；低平顶，偏置短机台。
  const {pt:P,roof,end,lights,door,band,h}=pen(g,row,2.79,0xbcb4a4)
  const a=P(.13,.56),b=P(.41,.56),c=P(.41,.81),d=P(.13,.81)
  const up=([x,z])=>[x,z,h]
  roof(4,[P(0,0),P(1,0),P(1,1),P(0,1)],'dustCover')
  for(const [x,y] of [[a,b],[b,c],[c,d],[d,a]])end(x,y,up(y),up(x))
  roof(2,[a,b,c,d].map(up),'dustCover')
  door(0,.17,.31); lights(0,.36,.97,3,.79,1.43,.72)
  lights(1,.1,.91,2,1.36,.83); lights(2,.08,.94,4,1.51,.61)
  band(3,.07,.92,.05,.35,0x837f72)
}
function halfHip(g,row){
  // 840 两季亮端都在首站，折点偏前，一端收山。
  const {pt:P,h,roof,end,lights,door}=pen(g,row,2.36,0xc6bcab)
  const a=P(0,0),b=P(1,0),c=P(1,1),d=P(0,1),m=P(.18,.35,h),n=P(1,.35,h)
  roof(0,[a,b,n,m]); roof(5,[c,d,m,n]); roof(2,[d,a,m]); end(b,c,n)
  lights(0,.01,.39,3,.73,1.32,.76); door(0,.43,.55); lights(0,.6,.99,3,.73,1.32,.76)
  lights(2,.05,.95,6,1.39,.64); lights(3,.18,.82,2,.91,1.13)
}
function longCrest(g,row){
  // 889 第四站后持续转亮，长条双坡中留窄平脊。
  const {pt:P,h,roof,end,lights,door,band}=pen(g,row,2.42,0xb8b4aa)
  const a=P(0,.51,h),b=P(1,.51,h),c=P(1,.57,h),d=P(0,.57,h)
  roof(2,[P(0,0),P(1,0),b,a]); roof(4,[a,b,c,d],'plain'); roof(6,[P(1,1),P(0,1),d,c])
  end(P(1,0),P(1,1),c,b); end(P(0,1),P(0,0),a,d)
  for(const x of [.025,.35,.675]){
    door(2,x,x+.04); lights(2,x+.055,x+.3,5,.78,1.33,.66)
    band(2,x,x+.3,2.26,.09,0x756757,.08)
  }
  lights(0,.03,.97,19,1.52,.61); lights(1,.2,.8,2,1.1,.96)
}
function pointedRun(g,row){
  // 890 第三、四站间提亮，窄端和宽端收脊距离不同。
  const {pt:P,h,roof,lights,door,band}=pen(g,row,2.39,0xc4bcae)
  const a=P(0,0),b=P(1,0),c=P(1,1),d=P(0,1),l=P(.075,.42,h),r=P(.88,.42,h)
  roof(1,[a,b,r,l]); roof(4,[b,c,r]); roof(5,[c,d,l,r]); roof(2,[d,a,l])
  lights(0,.02,.95,13,1.24,.86); door(1,.31,.66)
  lights(2,.02,.42,6,.72,1.45,.71); door(2,.45,.53); lights(2,.56,.98,7,.72,1.45,.71)
  for(const x of [.43,.54])band(2,x,x+.008,0,2.38,0x827665,.067)
}
function reversePitch(g,row){
  // 912 首边侧亮，中央过渡；推算后坡靠檐处变缓。
  const {pt:P,h,roof,end,lights,door}=pen(g,row,2.33,0xbdb6a8)
  const l=P(0,.5,h),r=P(1,.5,h),s=P(1,.77,2.52),t=P(0,.77,2.52)
  roof(1,[P(0,0),P(1,0),r,l]); roof(4,[l,r,s,t]); roof(6,[t,s,P(1,1),P(0,1)])
  end(P(1,0),P(1,1),s); end(P(1,0),s,r); end(P(0,1),P(0,0),t); end(t,P(0,0),l)
  door(0,.09,.147); lights(0,.17,.83,12,.86,1.19,.63); door(0,.85,.91)
  lights(2,.04,.96,15,1.44,.61); lights(3,.15,.85,3,.74,1.28)
}
function splitSpine(g,row){
  // 914 中段低、末三站亮；两个屋段以横向低缝分水。
  const {pt:P,h,roof,end,lights,door,band}=pen(g,row,2.41,0xbeb8ab)
  const l=P(0,.55,h),m=P(.415,.55,h),n=P(.515,.55,h),r=P(1,.55,h)
  const a=P(.465,0),b=P(.465,1)
  roof(2,[P(0,0),a,m,l]); roof(5,[b,P(0,1),l,m]); roof(3,[a,b,m])
  roof(1,[a,P(1,0),r,n]); roof(6,[P(1,1),b,n,r]); roof(3,[b,a,n])
  end(P(0,1),P(0,0),l); end(P(1,0),P(1,1),r)
  lights(0,.015,.44,9,.97,1.19); lights(0,.49,.99,10,.97,1.19)
  band(0,.46,.47,0,2.41,0x73746e); door(2,.51,.558)
  lights(2,.02,.49,8,.75,1.36,.73); lights(2,.58,.98,7,.75,1.36,.73); door(3,.2,.4)
}
function shortPavilion(g,row){
  // 955 首末站冬季压暗，四坡围合小平顶。
  const {pt:P,h,roof,lights,door}=pen(g,row,2.37,0xb6ac9d)
  const a=P(.26,.39,h),b=P(.74,.39,h),c=P(.74,.62,h),d=P(.26,.62,h)
  roof(0,[P(0,0),P(1,0),b,a]); roof(1,[P(1,0),P(1,1),c,b]); roof(5,[P(1,1),P(0,1),d,c]); roof(3,[P(0,1),P(0,0),a,d]); roof(4,[a,b,c,d],'dustCover')
  door(3,.38,.62); lights(3,.02,.34,1,.56,1.55,.81); lights(3,.66,.98,1,.56,1.55,.81)
  lights(0,.06,.94,4,1,1.09); lights(2,.08,.92,3,.67,1.41,.77)
}
function obliqueTwin(g,row){
  // 981 斜梯形，中间暗槽后短暂回亮，推算不等跨双脊。
  const {pt:P,h,roof,end,lights,door}=pen(g,row,2.35,0xb29e88)
  const a=P(0,.24,h),b=P(1,.24,h),c=P(1,.48),d=P(0,.48),l=P(0,.67,2.92),r=P(1,.67,2.92)
  roof(0,[P(0,0),P(1,0),b,a]); roof(2,[a,b,c,d]); roof(4,[d,c,r,l]); roof(6,[l,r,P(1,1),P(0,1)])
  end(P(1,0),c,b); end(c,P(1,1),r); end(P(0,1),d,l); end(d,P(0,0),a)
  door(1,.12,.32); door(1,.61,.79); lights(0,.03,.97,8,.83,1.24,.69)
  lights(2,.12,.82,6,1.27,.74); lights(3,.1,.92,4,1.52,.52)
}
function broadFold(g,row){
  // 1284 冬季 161→101，亮坡延伸至半跨；3 为共墙，山面封实。
  const {pt:P,h,roof,end,lights,door,band}=pen(g,row,2.45,0xa9aaa0)
  const a=P(0,.31,2.86),b=P(1,.31,2.86),l=P(0,.55,h),r=P(1,.55,h),t=P(.82,1)
  roof(0,[P(0,0),P(1,0),b,a],'plain'); roof(2,[a,b,r,l],'plain')
  roof(5,[l,r,t,P(0,1)]); roof(6,[r,P(1,1),t])
  end(P(1,0),P(1,1),r,b); end(P(0,1),P(0,0),a,l)
  lights(0,.03,.65,7,1.18,.91,.74); door(0,.71,.87); band(0,.7,.88,2.27,.11,0x5c625d)
  lights(1,.08,.9,5,.84,1.23); lights(2,.05,.96,10,1.53,.58)
}
function recessedBack(g,row){
  // 1286 两短边邻接；冬季亮度逐段下降，宽前坡接后部低平附跨。
  const {pt:P,h,roof,end,lights,door,band}=pen(g,row,2.38,0xa6aaa0)
  const l=P(0,.42,h),r=P(1,.42,h),a=P(0,.76,2.57),b=P(1,.76,2.57),c=P(1,1,2.57),d=P(0,1,2.57)
  roof(1,[P(0,0),P(1,0),r,l],'plain'); roof(4,[l,r,b,a]); roof(6,[a,b,c,d],'dustCover')
  end(P(1,0),P(1,.76),b,r); end(P(1,.76),P(1,1),c,b); end(P(1,1),P(0,1),d,c)
  end(P(0,1),P(0,.76),a,d); end(P(0,.76),P(0,0),l,a)
  for(const x of [.04,.37,.7]){
    door(0,x,x+.12); lights(0,x+.13,x+.265,2,1.09,.98,.75)
    band(0,x-.01,x+.13,2.24,.09,0x646a62,.08)
  }
  lights(2,.03,.43,5,1.47,.62); lights(2,.57,.97,5,1.47,.62); door(2,.46,.54)
}

const designs=new Map([
  [523,lowCourt],[840,halfHip],[889,longCrest],[890,pointedRun],[912,reversePitch],
  [914,splitSpine],[955,shortPavilion],[981,obliqueTwin],[1284,broadFold],[1286,recessedBack]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
