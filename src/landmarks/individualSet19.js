// 西单北街 lots[140..149]。原环分米、边位及估高照录；双季横断面从边0到边2。
// 坡向、脊位、构造、材质和洞口均推算，树影及邻房阴影不等于屋面高差。
function pen(g,[,h,,,[r,b,c],[jun,dec],mask,dm]){
  const q=[]
  for(let i=0;i<8;i+=2)q.push([dm[i]/10,dm[i+1]/10])
  const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
  const pt=(u,v,y)=>[...mix(mix(q[0],q[1],u),mix(q[3],q[2],u),v),y]
  const edge=i=>[q[i],q[(i+1)%4]]
  function wall(i,y,color){
    const [a,b]=edge(i)
    g.band('stone',[...a,0],[...b,0],y,color,'building',Math.hypot(b[0]-a[0],b[1]-a[1]),y)
  }
  function trim(i,l,r,y,d,color,out=.028){
    if(!(mask&(1<<i)))return
    const [a,b]=edge(i),dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)
    const p=t=>[a[0]+dx*t-out*dz/len,a[1]+dz*t+out*dx/len,y]
    g.band('plain',p(l),p(r),d,color,'building',len*(r-l),d)
  }
  function pane(i,l,r,y,d,n){
    trim(i,l,r,y,d,0x48595b)
    trim(i,l-.009,r+.009,y-.09,.09,0xb4ac9c,.053)
    for(let k=1;k<n;k++){
      const m=l+(r-l)*k/n
      trim(i,m-.004,m+.004,y,d,0xb9b6aa,.046)
    }
  }
  const face=(color,...v)=>g.face('plain',v,color,'roof')
  // 两季同站等权、相对全断面均值压缩反差；非矩形斜面按对角线拆分。
  const light=jun.map((x,i)=>(x+dec[i])/2),mean=light.reduce((a,b)=>a+b)/7
  function roof(k,a,b1,c1,d){
    const color=r*65536+b*256+c+0x010101*Math.round((light[k]-mean)*.48)
    face(color,a,b1,c1)
    if(d)face(color,a,c1,d)
  }
  return {h,pt,wall,trim,pane,face,roof}
}

function shortGable(g,row){
  // 928 近檐亮，第三站后骤暗；短前坡、后坡长，山尖封灰砖。
  const {h,pt,wall,trim,pane,face,roof}=pen(g,row),e=h-1.08
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const m=pt(0,.39,h),n=pt(1,.39,h)
  wall(0,e,0xb9ac96);wall(1,e,0xa59985);wall(2,e,0x998f80);wall(3,e,0xa59985)
  roof(0,a,b,n,m);roof(5,m,n,c,d)
  face(0x928677,b,c,n);face(0x928677,d,a,m)
  trim(0,.03,.97,e-.21,.21,0x594535)
  trim(0,.09,.28,.03,2.68,0x624634);pane(0,.37,.88,.78,1.7,4)
  pane(2,.23,.64,1.55,.91,3)
}

function rearHip(g,row){
  // 930 树盖28%，冬94→184，取前窄阴坡，长脊两端不等收山。
  const {h,pt,wall,trim,pane,roof}=pen(g,row),e=h-1.31
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const m=pt(.107,.34,h),n=pt(.845,.34,h)
  wall(0,e,0xb5aba0);wall(1,e,0x968e84);wall(2,e,0xc3b7a6);wall(3,e,0x998f85)
  roof(0,a,b,n,m);roof(2,b,c,n);roof(4,n,c,d,m);roof(3,d,a,m)
  for(const l of [.045,.225,.59,.77])pane(2,l,l+.135,.68,1.94,3)
  trim(2,.423,.545,.02,2.8,0x613e2c);trim(2,.481,.487,.02,2.8,0x38291e,.05)
  trim(2,.38,.59,2.82,.18,0x79604a,.12)
  for(const l of [.08,.37,.66])pane(0,l,l+.19,1.67,.84,4)
}

function bentEave(g,row){
  // 931 两季峰值靠前，夏末段仅88；后坡折缓接低檐，一端作两开间。
  const {h,pt,wall,trim,pane,face,roof}=pen(g,row),e=h-1.19,z=e-.28
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,z),d=pt(0,1,z)
  const m=pt(0,.43,h),n=pt(1,.43,h),s=pt(0,.78,e),t=pt(1,.78,e)
  wall(0,e,0xada594);wall(1,z,0x938a7b);wall(2,z,0x898477);wall(3,z,0x938a7b)
  roof(1,a,b,n,m);roof(4,m,n,t,s);roof(5,s,t,c,d)
  const x=pt(1,0,z),y=pt(0,0,z)
  face(0x948978,x,c,t);face(0x948978,x,t,b);face(0x948978,b,t,n)
  face(0x948978,d,y,s);face(0x948978,s,y,a);face(0x948978,s,a,m)
  for(const l of [.055,.295,.535])pane(0,l,l+.175,.87,1.71,4)
  trim(0,.776,.925,.03,2.77,0x594432);trim(0,.02,.98,2.94,.24,0x69523d)
  pane(1,.15,.41,1.18,1.27,2);pane(1,.57,.83,1.18,1.27,2)
}

function clippedEnd(g,row){
  // 937 冬季中部暗，末站双季160；一端截脊，亮侧设高窗。
  const {h,pt,wall,trim,pane,face,roof}=pen(g,row),e=h-.97
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const m=pt(0,.66,h),n=pt(.79,.66,h)
  wall(0,e,0x9c9486);wall(1,e,0xb1a48f);wall(2,e,0xbdb19d);wall(3,e,0xa39a8b)
  roof(1,a,b,n,m);roof(6,m,n,c,d);roof(3,b,c,n);face(0x968e82,d,a,m)
  pane(2,.1,.9,2.13,.76,7);trim(2,.08,.92,3,.13,0x716152,.065)
  trim(1,.25,.71,.04,2.65,0x604c39);pane(1,.25,.71,2.7,.43,3)
  pane(0,.16,.45,1.06,1.56,3)
}

function raisedStrip(g,row){
  // 938 前四站冬季近乎持平，末两站118/170；推算后缘高起的错坡采光带。
  const {h,pt,wall,trim,pane,face,roof}=pen(g,row),e=h-1.34
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const l=pt(0,.71,e+.63),r=pt(1,.71,e+.63),m=pt(0,.71,h),n=pt(1,.71,h)
  wall(0,e,0x928b80);wall(1,e,0xaba090);wall(2,e,0xc2b49e);wall(3,e,0xaba090)
  roof(2,a,b,r,l);roof(6,m,n,c,d)
  face(0x596766,l,r,n);face(0x596766,l,n,m)
  face(0x9e9382,b,c,r);face(0x9e9382,r,c,n)
  face(0x9e9382,d,a,l);face(0x9e9382,d,l,m)
  trim(2,.067,.234,.02,2.49,0x654834)
  pane(2,.31,.56,.74,1.82,3);pane(2,.64,.916,.74,1.82,3)
  trim(2,.04,.96,2.76,.22,0x68513f);pane(3,.36,.67,1.55,.9,2)
}

function partyLean(g,row){
  // 940 低反差，微坡向边2排水，边3贴邻封实；端面宽门。
  const {h,pt,wall,trim,pane,face,roof}=pen(g,row),e=h-.36
  wall(0,h,0xa6a499);wall(1,e,0x978f80);wall(2,e,0x908e84);wall(3,e,0x88857e)
  const a=pt(0,0,h),b=pt(1,0,h),c=pt(1,1,e),d=pt(0,1,e)
  roof(1,a,b,c,d);face(0x978f80,pt(1,0,e),c,b);face(0x88857e,d,pt(0,0,e),a)
  trim(1,.15,.85,.03,3.14,0x535956)
  for(let y=.32;y<3.12;y+=.32)trim(1,.15,.85,y,.034,0x777b75,.046)
  pane(0,.09,.51,2.58,.83,5);pane(0,.57,.91,2.58,.83,4)
  trim(2,.01,.99,e-.18,.18,0x585f5a)
}

function curb(g,row){
  // 957 双季均平，边3共墙；平盖上仅临院两边起反沿。
  const {h,pt,wall,trim,pane,face,roof}=pen(g,row),e=h-.24
  wall(0,e,0xc3bbaa);wall(1,e,0xb3ac9d);wall(2,e,0xa7a196);wall(3,e,0x99978e)
  roof(3,pt(0,0,e),pt(1,0,e),pt(1,1,e),pt(0,1,e))
  const a=pt(0,0,h),b=pt(1,0,h),c=pt(1,1,h),m=pt(0,.05,h),n=pt(.976,.05,h),s=pt(.976,1,h)
  const base=p=>[p[0],p[1],e]
  for(const [x,y] of [[a,b],[b,c],[c,s],[s,n],[n,m],[m,a]]){
    face(0xa09b8e,base(x),base(y),y);face(0xa09b8e,base(x),y,x)
  }
  roof(2,a,b,n,m);roof(5,b,c,s,n)
  trim(0,.44,.59,.03,2.97,0x594734);pane(0,.44,.59,3.06,.46,2)
  pane(0,.065,.37,.83,2.14,3);pane(0,.654,.942,.83,2.14,3)
  pane(1,.29,.69,1.42,1.39,2)
}

function shallowValley(g,row){
  // 961 冬季中后段偏亮，尾站转暗；低坡内沟偏后，推算山墙落水。
  const {h,pt,wall,trim,pane,face,roof}=pen(g,row),e=h-.31
  const a=pt(0,0,h),b=pt(1,0,h),c=pt(1,1,h-.08),d=pt(0,1,h-.08)
  const m=pt(0,.62,e),n=pt(1,.62,e)
  wall(0,h,0xb7b3a3);wall(1,e,0xaba595);wall(2,h-.08,0xa59e8e);wall(3,e,0xaba595)
  roof(3,a,b,n,m);roof(6,m,n,c,d)
  face(0xaba595,pt(1,0,e),n,b);face(0xaba595,n,pt(1,1,e),c)
  face(0xaba595,pt(0,1,e),m,d);face(0xaba595,m,pt(0,0,e),a)
  trim(1,.604,.636,.08,e-.08,0x656962,.073);pane(1,.12,.46,1.4,1.48,3)
  trim(0,.07,.22,.04,3.09,0x59412e);pane(0,.295,.912,.89,2.23,7)
  trim(0,.055,.936,3.33,.2,0x766650,.1)
  for(const l of [.1,.41,.72])pane(2,l,l+.17,1.7,1.2,2)
}

function paleDeck(g,row){
  // 975 首站128/92，第三站后均约205；窄暗斜檐接大面积亮平顶。
  const {h,pt,wall,trim,pane,face,roof}=pen(g,row),e=h-.87
  const a=pt(0,0,e),b=pt(1,0,e),m=pt(0,.28,h),n=pt(1,.28,h)
  const c=pt(1,1,h),d=pt(0,1,h)
  wall(0,e,0xbcb3a1);wall(1,e,0xc4beae);wall(2,h,0xd1cbbc);wall(3,e,0xc4beae)
  roof(0,a,b,n,m);roof(4,m,n,c,d)
  face(0xc4beae,b,pt(1,1,e),c);face(0xc4beae,b,c,n)
  face(0xc4beae,pt(0,1,e),a,d);face(0xc4beae,d,a,m)
  trim(0,.02,.98,3.39,.23,0x675446);pane(0,.075,.59,.55,2.47,4)
  trim(0,.655,.912,.03,3,0x464c49);pane(0,.68,.885,1,1.82,2)
  pane(3,.15,.49,1.05,1.93,3);pane(2,.18,.82,2.73,.72,5)
}

function broadHip(g,row){
  // 977 近方环，两季前段超过200、后段显暗；推算前亮后暗的短脊四坡。
  const {h,pt,wall,trim,pane,roof}=pen(g,row),e=h-1.49
  const a=pt(0,0,e),b=pt(1,0,e),c=pt(1,1,e),d=pt(0,1,e)
  const m=pt(.36,.48,h),n=pt(.64,.48,h)
  wall(0,e,0xd6c9b3);wall(1,e,0xbbaf9f);wall(2,e,0xb2a798);wall(3,e,0xc3b6a3)
  roof(2,a,b,n,m);roof(3,b,c,n);roof(5,n,c,d,m);roof(4,d,a,m)
  for(const i of [0,1,2,3])trim(i,.012,.988,e-.22,.22,0x74533d)
  trim(0,.388,.612,.03,2.68,0x694032);trim(0,.496,.504,.03,2.68,0x39271f,.052)
  for(const l of [.056,.68])pane(0,l,l+.264,.63,1.97,4)
  for(const l of [.12,.58])pane(3,l,l+.3,.9,1.61,3)
  pane(1,.29,.71,1.33,1.22,5);pane(2,.35,.65,1.7,.78,4)
}

const designs=new Map([
  [928,shortGable],[930,rearHip],[931,bentEave],[937,clippedEnd],[938,raisedStrip],
  [940,partyLean],[957,curb],[961,shallowValley],[975,paleDeck],[977,broadHip]
])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
