// 西单北街 lots[70..79]。原轮廓分米转米，源高均为 4 类估值。
// 七站由边0向边2；双季亮度只用于相对明暗。坡折、材质、门窗均为推算，非实测。
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
const length=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]))

function pen(g,[,h,,,rgb,[jun,dec],mask,dm]){
  const p=[0,2,4,6].map(i=>[dm[i]/10,dm[i+1]/10])
  const light=jun.map((v,i)=>(v+dec[i])/2)
  const mean=light.reduce((a,b)=>a+b)/7
  const point=(u,v,y)=>[...mix(mix(p[0],p[1],u),mix(p[3],p[2],u),v),y]
  function face(mat,q,color,kind='building'){
    g.face(mat,q,color,kind,length(q[0],q[1]),length(q[0],q[q.length-1]))
  }
  function slope(i,q,mat='panTiles'){
    const delta=Math.round((light[i]-mean)*.47)
    face(mat,q,(rgb[0]+delta)*65536+(rgb[1]+delta)*256+rgb[2]+delta,'roof')
  }
  function wall(i,y,color,mat='hutongBrick'){
    const a=p[i],b=p[(i+1)%4]
    g.band(mat,[...a,0],[...b,0],y,color,'building',length(a,b),y)
  }
  function bar(i,l,r,y,t,color,d=.025){
    if(!(mask&(1<<i)))return
    const a=p[i],b=p[(i+1)%4],k=d/length(a,b)
    const at=s=>[a[0]+(b[0]-a[0])*s-(b[1]-a[1])*k,a[1]+(b[1]-a[1])*s+(b[0]-a[0])*k,y]
    g.band('plain',at(l),at(r),t,color,'building',length(a,b)*(r-l),t)
  }
  function pane(i,l,r,y,t,color=0x485859){
    bar(i,l,r,y,t,color)
    bar(i,(l+r)/2-.006,(l+r)/2+.006,y,t,0xbab2a1,.041)
    bar(i,l-.008,r+.008,y-.09,.1,0xc6beab,.06)
  }
  function gate(i,l,r,t,color){
    bar(i,l,r,.02,t,color)
    bar(i,(l+r)/2-.004,(l+r)/2+.004,.02,t,0x332e29,.043)
    bar(i,l-.014,r+.014,t+.02,.16,0x655444,.09)
  }
  return {h,point,face,slope,wall,bar,pane,gate}
}

function partyHall(g,row){
  // 1025 冬季第五站166，推算偏脊；边2贴邻，坡脚直接落在盲墙。
  const {h,point:P,face,slope,wall,bar,pane,gate}=pen(g,row)
  const a=P(0,0,3.86),b=P(1,0,3.86),c=P(1,1,4.24),d=P(0,1,4.24)
  const l=P(0,.61,h),r=P(1,.61,h),m=P(0,.16,4.12),n=P(1,.16,4.12)
  wall(0,3.86,0xb2aaa0);wall(2,4.24,0x968f82)
  slope(0,[a,b,n,m]);slope(2,[m,n,r,l]);slope(5,[c,d,l,r])
  for(const [i,u,v,w,x] of [[1,b,c,n,r],[3,a,d,m,l]]){
    wall(i,3.86,0xaca395)
    const foot=[v[0],v[1],3.86]
    face('hutongBrick',[u,foot,v,w],0xaca395)
    face('hutongBrick',[w,v,x],0xb4a999)
  }
  bar(0,.01,.99,3.39,.27,0x55493e)
  for(const s of [.04,.16,.28,.61,.73,.85])pane(0,s,s+.095,.84,2.25)
  gate(0,.425,.56,3.14,0x644636)
  pane(1,.26,.63,1.6,1.32);pane(3,.13,.39,1.84,1.06)
}

function hipCourt(g,row){
  // 1292 两季第二站均亮，第四站转暗，推算短脊四坡，树影侧少开窗。
  const {h,point:P,slope,wall,bar,pane,gate}=pen(g,row)
  const e=3.68,a=P(0,0,e),b=P(1,0,e),c=P(1,1,e),d=P(0,1,e)
  const l=P(.24,.42,h),r=P(.71,.42,h)
  slope(1,[a,b,r,l]);slope(3,[b,c,r]);slope(5,[c,d,l,r]);slope(4,[d,a,l])
  for(const i of [0,1,2,3]){
    wall(i,e,0xbcb5a4);bar(i,0,1,3.36,.25,0x50453b)
  }
  gate(0,.12,.32,2.88,0x623f33)
  for(const s of [.41,.59,.77])pane(0,s,s+.14,.74,2.14)
  pane(1,.18,.42,1.33,1.43);pane(1,.57,.81,1.33,1.43)
  pane(2,.35,.62,2.12,.8);gate(3,.55,.7,2.43,0x575348)
}

function lantern(g,row){
  // 1295 前五站亮度接近，末端两季下跌；推算宽平顶、窄后披。
  const {h,point:P,face,slope,wall,bar,pane,gate}=pen(g,row)
  const e=3.98,a=P(0,0,e),b=P(1,0,e),c=P(1,1,e),d=P(0,1,e)
  const l=P(0,.23,h),r=P(1,.23,h),s=P(1,.68,h),t=P(0,.68,h)
  slope(0,[a,b,r,l]);slope(3,[l,r,s,t],'dustCover');slope(6,[c,d,t,s])
  face('stone',[b,c,s,r],0xc1bcb2);face('stone',[d,a,l,t],0xc1bcb2)
  for(const i of [0,1,2,3])wall(i,e,0xcac4b8,'stone')
  for(const i of [1,3])bar(i,.37,.59,4.19,.56,0x566064)
  for(const s of [.04,.195,.35,.505,.66])pane(0,s,s+.123,.59,2.62,0x45545e)
  gate(0,.83,.95,3.21,0x484743);bar(0,.02,.98,3.54,.19,0x817972)
  for(const s of [.1,.31,.52,.73])pane(2,s,s+.14,1.63,1.42)
  gate(1,.36,.64,2.73,0x625345);pane(3,.2,.48,1.31,1.52)
}

function splitShed(g,row){
  // 1298 首两站夏202冬206，第三站后冬季骤降；推算错层采光带。
  const {h,point:P,face,slope,wall,bar,pane,gate}=pen(g,row)
  const e=3.72,a=P(0,0,e),b=P(1,0,e),c=P(1,1,e),d=P(0,1,e)
  const l=P(0,.38,h),r=P(1,.38,h),m=P(0,.38,4.54),n=P(1,.38,4.54)
  slope(1,[a,b,r,l],'dustCover');slope(5,[c,d,m,n])
  face('plain',[m,n,r,l],0x495c62)
  for(const u of [.04,.19,.34,.49,.64,.79,.94]){
    face('plain',[P(u,.381,4.54),P(u+.012,.381,4.54),P(u+.012,.381,h),P(u,.381,h)],0xd2cfc2)
  }
  for(const i of [0,1,2,3])wall(i,e,0xbebbb2,'stone')
  for(const [u,x,y,z,w] of [[0,a,d,l,m],[1,b,c,r,n]]){
    const f=P(u,.38,e)
    face('stone',[x,f,z],0xcac6b9);face('stone',[f,y,w],0xb1aba2)
  }
  gate(2,.34,.66,3.06,0x626561)
  pane(2,.06,.26,1.19,1.77);pane(2,.74,.94,1.19,1.77)
  for(const i of [1,3])for(const s of [.09,.39,.69])pane(i,s,s+.2,1.72,1.18)
  bar(0,.08,.92,2.1,.79,0x516067)
  for(const s of [.28,.5,.72])bar(0,s,s+.012,2.1,.79,0xc6bfb2,.048)
}

function twinPeak(g,row){
  // 46 夏季第二、六站双峰，冬季内侧偏暗；推算并列两跨内沟。
  const {h,point:P,face,slope,wall,bar,pane,gate}=pen(g,row)
  const e=3.48
  for(const i of [0,1,2,3])wall(i,e,0xada293)
  for(const [v,w,k,y,i,j] of [[0,.48,.22,h,1,2],[.48,1,.76,h-.16,4,5]]){
    const a=P(0,v,e),b=P(1,v,e),c=P(1,w,e),d=P(0,w,e),l=P(0,k,y),r=P(1,k,y)
    slope(i,[a,b,r,l]);slope(j,[c,d,l,r])
    face('hutongBrick',[b,c,r],0xb7ac9b);face('hutongBrick',[d,a,l],0xb7ac9b)
  }
  gate(1,.08,.39,2.59,0x543a30);pane(1,.59,.89,1.08,1.61)
  for(const s of [.06,.31,.56,.81])pane(2,s,s+.133,.82,1.89)
  bar(2,.02,.98,2.97,.24,0x684b3e)
  pane(0,.12,.32,1.76,.92);pane(0,.64,.84,1.76,.92)
  for(const s of [.12,.62])pane(3,s,s+.23,1.6,1.08)
}

function leanTo(g,row){
  // 253 仅4.2米进深，夏季近匀，冬135→108，推算单坡高侧气窗。
  const {h,point:P,face,slope,wall,bar,pane,gate}=pen(g,row)
  const e=3.69,a=P(0,0,h),b=P(1,0,h),c=P(1,1,e),d=P(0,1,e)
  wall(0,h,0xaaa69c);wall(2,e,0x999387)
  wall(1,e,0xa59e92);wall(3,e,0xa59e92)
  face('hutongBrick',[P(1,0,e),c,b],0xa59e92)
  face('hutongBrick',[d,P(0,0,e),a],0xa59e92)
  const m=P(0,.54,h-(h-e)*.54),n=P(1,.54,h-(h-e)*.54)
  slope(1,[a,b,n,m],'dustCover');slope(5,[m,n,c,d],'dustCover')
  for(const s of [.11,.39,.67])bar(0,s,s+.21,3.42,.62,0x444f4d)
  gate(0,.36,.63,2.61,0x605042);pane(1,.21,.7,1.26,1.35)
  pane(2,.19,.43,1.91,.82);pane(3,.44,.73,1.63,1.08)
}

function cutHip(g,row){
  // 501 夏季中段跳亮，冬季末端最亮；推算一端收山、后坡较宽。
  const {h,point:P,face,slope,wall,bar,pane,gate}=pen(g,row)
  const e=3.16,a=P(0,0,e),b=P(1,0,e),c=P(1,1,e),d=P(0,1,e)
  const l=P(.32,.41,h),r=P(1,.41,h)
  slope(1,[a,b,r,l]);slope(6,[c,d,l,r]);slope(3,[d,a,l])
  face('hutongBrick',[b,c,r],0xc5bcaa)
  for(const i of [0,1,2,3])wall(i,e,0xb8ad99)
  gate(0,.07,.28,2.54,0x673f32);bar(0,.02,.98,2.85,.18,0x564a40)
  for(const s of [.36,.56,.76])pane(0,s,s+.164,.7,1.81)
  pane(1,.35,.49,3.29,.41);pane(1,.16,.67,1.07,1.34)
  pane(2,.22,.43,1.58,.95);pane(2,.58,.79,1.58,.95)
  gate(3,.56,.75,2.26,0x5d5448)
}

function gardenRange(g,row){
  // 563 树冠24%，两季后段暗，推算前长缓坡接后短陡坡，端部另落低披。
  const {h,point:P,face,slope,wall,bar,pane,gate}=pen(g,row)
  const e=3.29,a=P(0,0,e),b=P(.77,0,e),c=P(.77,1,e),d=P(0,1,e)
  const l=P(0,.62,h),r=P(.77,.62,h)
  slope(1,[a,b,r,l]);slope(6,[c,d,l,r])
  face('hutongBrick',[d,a,l],0x928d80);face('hutongBrick',[b,c,r],0x928d80)
  const x=P(1,0,2.87),y=P(1,1,2.87)
  slope(4,[b,x,y,c],'dustCover')
  wall(1,2.87,0x928c7f);wall(3,e,0x9e9889)
  for(const [u,v,w] of [[a,b,x],[d,c,y]]){
    face('hutongBrick',[[u[0],u[1],0],[v[0],v[1],0],v,u],0xa59b89)
    face('hutongBrick',[[v[0],v[1],0],[w[0],w[1],0],w,v],0x8e887e)
  }
  gate(0,.81,.96,2.36,0x545042);gate(0,.06,.18,2.56,0x654938)
  for(const s of [.23,.41,.59])pane(0,s,s+.134,.73,1.84)
  bar(0,.015,.76,2.86,.21,0x564839);pane(1,.24,.72,1.46,.68)
  pane(3,.24,.57,1.12,1.31);pane(2,.54,.73,1.83,.79)
}

function rimCourt(g,row){
  // 564 夏138–145，冬向边2渐亮；推算浅坡排水，三面压顶，边0敞口。
  const {h,point:P,face,slope,wall,bar,pane,gate}=pen(g,row)
  const e=4.12,a=P(0,0,e),b=P(1,0,e),c=P(1,1,4.32),d=P(0,1,4.32)
  wall(0,e,0xb7a18d);wall(1,e,0xb29a86);wall(2,4.32,0xb29a86);wall(3,e,0xb29a86)
  face('hutongBrick',[b,P(1,1,e),c],0xb29a86)
  face('hutongBrick',[P(0,1,e),a,d],0xb29a86)
  const l=P(0,.5,4.22),r=P(1,.5,4.22)
  slope(1,[a,b,r,l],'dustCover');slope(5,[l,r,c,d],'dustCover')
  for(const [u,v,x,y] of [[b,c,P(.98,.96,h),P(.98,0,h)],[c,d,P(.02,.96,h),P(.98,.96,h)],[d,a,P(.02,0,h),P(.02,.96,h)]]){
    const top=u=>[u[0],u[1],h]
    face('plain',[u,v,top(v),top(u)],0x997666,'roof')
    face('plain',[top(u),top(v),x,y],0xb18975,'roof')
    const inner=q=>[q[0],q[1],e]
    face('plain',[inner(x),inner(y),y,x],0x906e60,'roof')
  }
  for(const u of [0,1]){
    const v=u===0?.02:.98
    face('plain',[P(u,0,e),P(v,0,e),P(v,0,h),P(u,0,h)],0x997666,'roof')
  }
  gate(0,.39,.61,2.87,0x664235)
  for(const s of [.055,.665])pane(0,s,s+.28,.59,2.26)
  bar(0,.03,.97,3.08,.44,0x785040);bar(0,0,1,3.8,.18,0x917161,.08)
  pane(3,.16,.56,1.4,1.48);pane(1,.36,.74,1.81,1.12)
  bar(2,.21,.79,2.53,.55,0x646760)
}

function crown(g,row){
  // 681 前三站亮、第四站冬107；推算偏心攒尖，亮面分两段起坡。
  const {h,point:P,slope,wall,bar,pane,gate}=pen(g,row)
  const e=3.21,a=P(0,0,e),b=P(1,0,e),c=P(1,1,e),d=P(0,1,e)
  const peak=P(.54,.43,h),l=P(.17,.135,3.5),r=P(.855,.135,3.5)
  slope(0,[a,b,r,l]);slope(2,[l,r,peak]);slope(3,[b,c,peak]);slope(5,[c,d,peak]);slope(4,[d,a,peak])
  // 两个折角补面。
  slope(1,[b,peak,r]);slope(1,[a,l,peak])
  for(const i of [0,1,2,3]){
    wall(i,e,0xb4ab99);bar(i,0,1,2.94,.23,0x57483a)
  }
  gate(2,.4,.6,2.64,0x6b392c)
  for(const s of [.05,.215,.645,.81])pane(2,s,s+.14,.78,1.84)
  for(const i of [1,3]){
    pane(i,.12,.38,1.04,1.48);pane(i,.62,.88,1.04,1.48)
    bar(i,.48,.52,.05,2.9,0x745444)
  }
  pane(0,.31,.69,1.63,.94)
}

const designs=new Map([
  [1025,partyHall],[1292,hipCourt],[1295,lantern],[1298,splitShed],[46,twinPeak],
  [253,leanTo],[501,cutHip],[563,gardenRange],[564,rimCourt],[681,crown]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
