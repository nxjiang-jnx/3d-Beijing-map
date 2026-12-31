// 西单北街 170–179。局部 u 沿首边，v 横跨七个采样站。阴影也会造成折线，
// 坡度、收山、门窗均为推测；h 为估计总高，不额外加脊高。
function pen(g,[,h,,,[r,g0,b],[jun,dec],mask,dm]){
  const p=[0,2,4,6].map(i=>[dm[i]/10,dm[i+1]/10])
  const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
  const pt=(u,v,y)=>[...mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v),y]
  const light=jun.map((x,i)=>(x+dec[i])/2),mean=light.reduce((a,b)=>a+b)/7
  const len=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]))
  function roof(i,q,mat='panTiles'){
    const k=Math.round((light[i]-mean)*.49)
    g.face(mat,q,(r+k)*65536+(g0+k)*256+b+k,'roof',len(q[0],q[1]),len(q[0],q.at(-1)))
  }
  function end(...q){
    g.face('hutongBrick',q,0xb2aa9b,'building',len(q[0],q[1]),len(q[0],q.at(-1)))
  }
  function band(i,l,t,y,top,c,d=.03,mat='plain'){
    if(d && !(mask&(1<<i)))return
    const a=p[i],z=p[(i+1)%4],s=len(a,z)
    const at=u=>[a[0]+(z[0]-a[0])*u-(z[1]-a[1])*d/s,a[1]+(z[1]-a[1])*u+(z[0]-a[0])*d/s,y]
    g.band(mat,at(l),at(t),top-y,c,'building',s*(t-l),top-y)
  }
  function wall(i,y,c){band(i,0,1,0,y,c,0,'hutongBrick')}
  function pane(i,l,t,y,top){
    band(i,l,t,y,top,0x43565b)
    const m=(l+t)/2
    band(i,m-.005,m+.005,y,top,0xb5afa0,.047)
    band(i,l,t,y-.09,y,0x938b7d,.065)
  }
  return {h,pt,roof,end,wall,band,pane}
}

function narrow(g,row){
  // 1102 窄进深，前四站近乎持平，后沿轻落。
  const {h,pt,roof,end,wall,band,pane}=pen(g,row),e=h-.24
  wall(0,h,0xc8c2b5);wall(1,e,0xb2ab9d);wall(2,e,0xbcb7a9);wall(3,e,0xb2ab9d)
  const a=pt(0,0,h),b=pt(1,0,h),c=pt(1,1,e),d=pt(0,1,e)
  roof(2,[a,b,c,d],'dustCover')
  end(pt(1,0,e),c,b);end(d,pt(0,0,e),a)
  band(0,.04,.25,0,2.8,0x56483c);pane(0,.31,.62,.65,2.83);pane(0,.66,.96,.65,2.83)
  band(0,0,1,3.26,3.47,0x82786a,.1);pane(2,.24,.74,2.41,3.22)
}

function brokenPitch(g,row){
  // 1222 夏季第三站骤暗，冬季衰减缓；短陡坡接长缓坡。
  const {h,pt,roof,end,wall,band,pane}=pen(g,row),e=h-1.12
  wall(0,e,0xc4bdac);wall(1,e,0xb4ac9a);wall(2,e,0xaaa492);wall(3,e,0xb4ac9a)
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const l=pt(0,.31,h),r=pt(1,.31,h),m=pt(0,.61,h-.73),n=pt(1,.61,h-.73)
  roof(0,[a,b,r,l]);roof(2,[l,r,n,m]);roof(5,[m,n,c,d])
  end(b,c,n);end(b,n,r);end(d,a,m);end(m,a,l)
  pane(0,.06,.28,.84,2.6);band(0,.36,.54,0,2.73,0x584536);pane(0,.61,.94,.84,2.6)
  pane(3,.18,.46,1.5,2.56);band(2,0,1,.04,.38,0x817c70)
}

function halfHip(g,row){
  // 1223 首站双季均亮，第四站回亮；一端收山，另一端直山墙。
  const {h,pt,roof,end,wall,band,pane}=pen(g,row),e=h-1.34
  wall(0,e,0xd0caba);wall(1,e,0xb8b2a7);wall(2,e,0xb9b5ac);wall(3,e,0xc5bfb0)
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const l=pt(0,.46,h),r=pt(.76,.46,h)
  roof(0,[a,b,r,l]);roof(3,[b,c,r]);roof(5,[c,d,l,r]);end(d,a,l)
  band(3,.35,.63,0,2.76,0x473b33);pane(3,.08,.27,1,2.47);pane(3,.72,.9,1,2.47)
  for(const x of [.05,.29,.53,.77])pane(0,x,x+.17,.88,2.64)
  pane(1,.37,.62,1.86,2.67)
}

function clippedCorner(g,row){
  // 1249 首站双季偏暗，浅坡沿前角斜切。
  const {h,pt,roof,wall,band,pane}=pen(g,row),e=h-.42
  wall(0,e,0xaca99c);wall(1,e,0xb5b2a7);wall(2,e,0xbcb9ae);wall(3,e,0xaaa99c)
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e),k=pt(.29,.36,h)
  roof(0,[a,b,k],'dustCover');roof(2,[b,c,k],'dustCover')
  roof(5,[c,d,k],'dustCover');roof(1,[d,a,k],'dustCover')
  band(1,.09,.38,0,3,0x54534b);pane(1,.49,.9,1.22,2.85)
  pane(2,.07,.34,1,2.78);pane(2,.4,.69,1,2.78);band(2,.78,.93,0,2.52,0x514438)
  band(0,0,1,3.7,3.89,0x75796f)
}

function skewHip(g,row){
  // 1251 第三站后转暗，冬季尾端最低；短脊两端收进不等。
  const {h,pt,roof,wall,band,pane}=pen(g,row),e=h-1.06
  wall(0,e,0xc8c2b2);wall(1,e,0xbcb4a6);wall(2,e,0xb1ac9f);wall(3,e,0xb8afa1)
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const l=pt(.16,.33,h),r=pt(.71,.33,h)
  roof(0,[a,b,r,l]);roof(3,[b,c,r]);roof(6,[c,d,l,r]);roof(1,[d,a,l])
  pane(0,.07,.24,.97,2.72);pane(0,.29,.46,.97,2.72);band(0,.61,.91,0,2.87,0x654b3d)
  band(0,.753,.767,0,2.87,0x96765d,.05);pane(1,.31,.73,1.26,2.56)
  pane(2,.15,.34,2,2.74);pane(2,.62,.81,2,2.74)
}

function redRidge(g,row){
  // 1255 红瓦，夏季 150→113→70，冬季仅弱分界；留窄平脊。
  const {h,pt,roof,end,wall,band,pane}=pen(g,row),e=h-1.5
  wall(0,e,0xcab69e);wall(1,e,0xb69e88);wall(2,e,0xb4a28e);wall(3,e,0xc3ab94)
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const l=pt(0,.47,h),r=pt(1,.47,h),m=pt(0,.51,h),n=pt(1,.51,h)
  roof(2,[a,b,r,l]);roof(3,[l,r,n,m],'plain');roof(5,[m,n,c,d])
  end(b,c,n,r);end(d,a,l,m)
  for(const x of [.04,.22,.62,.8])pane(0,x,x+.15,.61,2.46)
  band(0,.41,.59,0,2.65,0x673d31);band(0,0,1,2.78,2.97,0x744537)
  pane(1,.12,.36,1.05,2.37);pane(1,.64,.88,1.05,2.37);pane(3,.3,.7,1.61,2.42)
}

function shallowValley(g,row){
  // 1258 三、六站小幅回亮，中间浅内沟。
  const {h,pt,roof,end,wall,band,pane}=pen(g,row),e=h-.23
  wall(0,h,0xbab5a6);wall(1,e,0xada99f);wall(2,h,0xc0bcaf);wall(3,e,0xb2ada1)
  const a=pt(0,0,h),b=pt(1,0,h),c=pt(1,1,h),d=pt(0,1,h)
  const l=pt(0,.58,e),r=pt(1,.58,e)
  roof(2,[a,b,r,l],'dustCover');roof(5,[l,r,c,d],'dustCover')
  end(pt(1,0,e),r,b);end(r,pt(1,1,e),c);end(pt(0,1,e),l,d);end(l,pt(0,0,e),a)
  band(2,.06,.22,0,2.88,0x564e43);pane(2,.27,.55,.84,2.91);pane(2,.6,.94,.84,2.91)
  band(2,.03,.97,3.11,3.29,0x797a70,.11);pane(3,.19,.41,1.8,2.86);pane(0,.5,.85,2.29,3.1)
}

function rearFall(g,row){
  // 1271 前两站略亮，后五站平稳；后部低平台。
  const {h,pt,roof,end,wall,band,pane}=pen(g,row),e=h-.31
  wall(0,h,0xbcb6a9);wall(1,e,0xb7b2a6);wall(2,e,0xaaa699);wall(3,e,0xb9b4aa)
  const a=pt(0,0,h),b=pt(1,0,h),l=pt(0,.41,e),r=pt(1,.41,e)
  roof(1,[a,b,r,l],'dustCover');roof(4,[l,r,pt(1,1,e),pt(0,1,e)],'dustCover')
  end(pt(1,0,e),r,b);end(l,pt(0,0,e),a)
  band(3,.11,.51,0,3.19,0x50534e);band(3,.3,.32,0,3.19,0xa19d91,.06)
  pane(3,.6,.91,1.32,2.89);pane(0,.09,.41,1.23,2.97);pane(0,.59,.91,1.23,2.97)
  band(0,0,1,.02,.49,0x807d74)
}

function cutGables(g,row){
  // 1273 前三站双季持续亮，第四站转暗；两端截短上部山尖。
  const {h,pt,roof,end,wall,band,pane}=pen(g,row),e=h-1.26
  wall(0,e,0xd2cec2);wall(1,e,0xbeb9ae);wall(2,e,0xb4b0a5);wall(3,e,0xc7c2b6)
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const l=pt(.1,.44,h),r=pt(.9,.44,h)
  const u=pt(0,.22,e+.63),v=pt(1,.22,e+.63),w=pt(1,.72,e+.63),x=pt(0,.72,e+.63)
  roof(0,[a,b,v,u]);roof(2,[u,v,r,l]);roof(3,[v,w,r]);roof(3,[x,u,l])
  roof(4,[l,r,w,x]);roof(6,[x,w,c,d]);end(b,c,w,v);end(d,a,u,x)
  band(0,.08,.24,0,2.71,0x5b493d);pane(0,.32,.59,.77,2.61);pane(0,.65,.92,.77,2.61)
  pane(3,.38,.62,2.59,3.34);pane(2,.14,.42,1.3,2.57);band(2,.66,.84,0,2.55,0x504b42)
}

function lowCrown(g,row){
  // 1274 夏季前沿略亮，冬季中段回升；宽平顶四周短坡。
  const {h,pt,roof,wall,band,pane}=pen(g,row),e=h-.29
  wall(0,e,0xc2bdb1);wall(1,e,0xb7b4ac);wall(2,e,0xaeaca2);wall(3,e,0xb8b3a5)
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const u=pt(.12,.2,h),v=pt(.91,.2,h),w=pt(.91,.76,h),x=pt(.12,.76,h)
  roof(0,[a,b,v,u],'dustCover');roof(1,[b,c,w,v],'dustCover');roof(5,[c,d,x,w],'dustCover')
  roof(4,[d,a,u,x],'dustCover');roof(3,[u,v,w,x],'dustCover')
  for(const t of [.06,.38,.7])pane(2,t,t+.24,.98,2.86)
  band(1,.43,.62,0,2.94,0x52493f);pane(1,.09,.33,1.13,2.74);pane(1,.72,.91,1.13,2.74)
  band(1,.36,.69,3,3.19,0x89877e,.12);pane(0,.13,.39,2.18,3.07)
}

const designs=new Map([
  [1102,narrow],[1222,brokenPitch],[1223,halfHip],[1249,clippedCorner],[1251,skewHip],
  [1255,redRidge],[1258,shallowValley],[1271,rearFall],[1273,cutGables],[1274,lowCrown]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
