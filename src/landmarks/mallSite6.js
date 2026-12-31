// gardens7/-2_0 b[id]: single rings, name fields null. 2048px / 1024m:
// pixel=(4096+rawX/5, rawY/5); workshop=(rawX/10,-rawY/10).
// 轮廓内双季中位数与 lots 相差 <=4。下记边内1.5m分段均值(夏/冬)。
// 屋面分界、高差、层数、立面材质、门窗位置均为推断，不认定用途。
export const ids=Object.freeze([181,309,323,338,350,383,402,419,496])
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)

export function replace(shop,row){
  const [id,h,,[r,g,b],,,clear,,raw]=row
  if(!ids.includes(id))return false
  const p=[]
  for(let i=0;i<raw.length;i+=2)p.push([raw[i]/10,-raw[i+1]/10])
  const slate=r*65536+g*256+b
  const at=(i,t)=>mix(p[i],p[(i+1)%p.length],t)
  const wall=(q,z,top,c)=>shop.wall('plain',q,z,top-z,c,'building')
  const lid=(q,z,c=slate)=>shop.horizontal('plain',q,z,c,'roof')
  const plane=(q,c)=>shop.quad('plain',q,c,'roof')
  const up=(q,z)=>[...q,z]
  // Fractions follow the original edge, offsets in metres outwards.
  function strip(i,l,r,z,top,c,d=.035){
    if(clear[i]!=='1')return
    const [x,y]=p[i], [a,b]=p[(i+1)%p.length],len=Math.hypot(a-x,b-y)
    const pt=t=>[x+t*(a-x)+d*(b-y)/len,y+t*(b-y)-d*(a-x)/len,z]
    shop.band('plain',pt(l),pt(r),top-z,c,'building')
  }
  function lights(i,l,r,count,levels,width,height,c){
    const step=(r-l)/count
    for(const z of levels)for(let j=0;j<count;j++){
      const t=l+(j+.5)*step
      strip(i,t-step*width/2,t+step*width/2,z,z+height,c)
    }
  }
  switch(id){
    case 181:{ // north 148/102..122/114; two darker southern fingers
      const e=at(3,.44),w=at(5,.58)
      const spine=[w,p[0],p[1],e,p[4],p[5]]
      const west=[w,p[6],p[7],p[0]],east=[p[1],p[2],p[3],e]
      wall(p,0,4.1,0x897b6e);wall(spine,4.1,h,0xc7bca9);lid(spine,h,0x88908b)
      wall(west,4.1,15.2,0xb1a593);lid(west,15.2)
      wall(east,4.1,14.8,0xaea595);lid(east,14.8,0x505f61)
      strip(5,.29,.46,0,3.3,0x25353c);strip(5,.24,.51,3.3,3.75,0xd2c6b3,.24)
      lights(5,0,1,6,[5,8.4,11.9],.58,2,0x42545a)
      lights(4,.04,.96,5,[1,5,8.5,12],.72,2.25,0x55666a)
      lights(3,0,1,5,[1.2,5.2,8.6,12],.51,1.85,0x48565b)
      for(const i of [2,6])lights(i,0,1,2,[.8,4.7,8.1,11.5],.78,2.5,0x384a50)
      break
    }
    case 309:{ // edge 0: bright 7/9 (166/181..169/190), west 111/113,106/62
      const a=at(0,7/9),d=at(6,.118),rail=[p[0],a,d,p[7]],heel=[a,...p.slice(1,7),d]
      wall(p,0,4.45,0xb09c86);wall(heel,4.45,8.42,0x998978);lid(heel,8.42)
      wall(rail,4.45,h-.04,0xd0c6b4);lid(rail,h-.04,0xaab2ac)
      for(const f of [.21,.48,.8]){
        const seam=[mix(p[0],p[7],f),mix(a,d,f),mix(a,d,f+.018),mix(p[0],p[7],f+.018)]
        wall(seam,h-.04,h,0x818e89);lid(seam,h,0x818e89)
      }
      strip(0,.01,.77,4,4.44,0x6f6257)
      lights(0,0,.77,15,[.65,5.25],.84,2.65,0x435251)
      strip(0,.8,.86,0,3.5,0x2b393b);strip(0,.787,.874,3.5,4.12,0x774936,.21)
      lights(0,.87,1,3,[1,5.3],.57,1.9,0x594f47)
      lights(6,.12,1,18,[1.3,5.7],.63,1.62,0x556164)
      lights(4,0,1,4,[.9,5],.48,2.3,0x524c46)
      lights(7,.1,.9,3,[.6,5],.91,3,0x364b50)
      break
    }
    case 323:{ // north stem 155/160,159/164; south 116/74,131/73,106/119
      const a=at(5,.67),stem=[p[0],p[1],p[2],a,p[6],p[7]],foot=[...p.slice(2,6),a]
      wall(p,0,4.7,0x8a6656);wall(foot,4.7,17.65,0xc99f83);lid(foot,17.65,0x937563)
      wall(stem,4.7,h,0xdbc4aa);lid(stem,h)
      strip(2,.34,.68,0,4,0x312f30);strip(2,.27,.76,4,4.4,0xd5b798,.32)
      lights(2,.02,.98,3,[5.5,8.6,11.7,14.8],.78,2.1,0x514943)
      lights(4,.02,.98,7,[.7,5.45,8.6,11.75,14.9],.64,2.2,0x554e49)
      for(const f of [.16,.43,.57,.84])strip(4,f,f+.012,.2,17.4,0xe0c9b0,.13)
      lights(1,0,1,5,[1,5.6,9,12.4,15.8],.46,2.12,0x584e48)
      lights(5,.03,.97,6,[1,5.6,8.8,12,15.2],.73,1.9,0x4c5150)
      strip(0,.37,.63,.8,17.6,0x4c4844);lights(7,0,1,3,[5.8,9.2,12.6,16],.65,1.8,0x565654)
      break
    }
    case 338:{ // east 160/92 -> 153/138: off-centre transverse ridge
      const a=at(0,.6),b=at(2,.4),z=4.18
      wall(p,0,z,0xb9a58e)
      plane([up(p[0],z),up(a,h),up(b,h),up(p[3],z)],slate)
      plane([up(a,h),up(p[1],z),up(p[2],z),up(b,h)],0x82867c)
      for(const [i,q] of [[0,a],[2,b]])shop.face('plain',[up(p[i],z),up(p[i+1],z),up(q,h)],0xa18d77,'building')
      strip(2,.14,.36,0,3.24,0x3d3d37);strip(2,.105,.395,3.24,3.6,0x835843,.16)
      lights(2,.39,.98,2,[.62],.84,2.62,0x4f5955);lights(1,.04,.96,4,[1.14],.68,1.94,0x465452)
      lights(3,0,1,3,[1.84],.56,1.08,0x626561)
      break
    }
    case 350:{ // edge 3 east to west 140/122,116/103,73/83
      const a=at(3,.68),b=at(1,.32),end=[a,p[0],p[1],b],hall=[a,b,p[2],p[3]]
      wall(end,0,4.36,0x8e7966);lid(end,4.36,0x59635f)
      wall(hall,0,3.78,0xc6b599);wall(hall,3.78,h,0x978978);lid(hall,h)
      strip(3,.74,.89,0,3.28,0x323c3a);strip(3,.81,.82,0,3.28,0xc9b593,.08)
      lights(3,.015,.67,5,[.45],.87,2.95,0x485952);lights(3,.02,.66,10,[4.08],.76,.86,0x5a6862)
      strip(2,.12,.88,.75,3.45,0x444e4c);lights(0,0,1,2,[1.2],.58,1.65,0x544d45)
      break
    }
    case 383:{ // west 161/132,160/164, east 86/116,123/131: single fall
      wall(p,0,4.35,0xc3b29e)
      const top=p.map((q,i)=>up(q,i===0||i===3?h:4.35))
      plane(top,slate);strip(3,0,1,4.35,h,0x897d71,0)
      for(const i of [0,2])shop.face('plain',[up(p[i],4.35),up(p[i+1],4.35),top[i===0?0:3]],0xad9986,'building')
      strip(3,.55,.76,0,3.56,0x423931);strip(3,.52,.79,3.56,3.92,0x885239,.19)
      lights(3,.025,.53,3,[.88],.75,2.46,0x4a504e);lights(3,.79,1,1,[.88],.64,2.46,0x4a504e)
      lights(0,0,1,3,[1.37],.54,1.76,0x625b54);lights(1,0,1,5,[2.48],.72,.97,0x696965)
      break
    }
    case 402:{ // south 156/146,98/107,158/148,...85/73,162/114,71/93
      const a=at(4,.025),b=at(4,.98),bar=[a,b,p[10],p[11]]
      const west=[...p.slice(0,5),a,p[11]],east=[b,...p.slice(5,11)]
      wall(p,0,3.7,0x887969);wall(west,3.7,h,0xbfae99);lid(west,h,0x788680)
      wall(east,3.7,13.45,0xafa392);lid(east,13.45,0x55635f)
      wall(bar,3.7,12.9,0xc7bfaf);lid(bar,12.9)
      for(const [l,r,n] of [[.03,.24,4],[.25,.45,5],[.55,.74,4],[.75,.97,5]]){
        lights(4,l,r,n,[.68,4.38,7.32,10.26],.7,1.95,0x465653)
        strip(4,l,r,3.36,3.67,0x726253,.12)
      }
      strip(4,.464,.536,0,3.32,0x273636);strip(4,.45,.55,3.32,3.83,0xb69b78,.31)
      lights(4,.46,.54,2,[4.1,7.05,10],.9,2.54,0x39484b)
      lights(10,.02,.98,21,[1.32,4.8,7.74,10.68],.52,1.44,0x5d6360)
      for(const i of [0,2,6,8])lights(i,.04,.96,3,[.85,4.55,7.6,10.65],.63,2,0x505855)
      lights(7,0,1,5,[1,4.5,7.6,10.7],.76,1.8,0x404e4d)
      break
    }
    case 419:{ // south 182/83,179/111: pale apron below smaller square crown
      const q=p.map((v,i)=>mix(v,p[(i+2)%4],.15))
      wall(p,0,3.74,0xd0bfa7);lid(p,3.74,0xaaa99a)
      wall(q,3.74,h,0x68645b);lid(q,h)
      strip(0,.33,.67,0,3.07,0x303e3b);strip(0,.21,.79,3.07,3.52,0x775842,.26)
      lights(0,0,.32,2,[.51],.78,2.43,0x52584e);lights(0,.68,1,2,[.51],.78,2.43,0x52584e)
      lights(3,.07,.93,3,[.67],.86,2.38,0x49554e);lights(1,.1,.9,2,[1.48],.62,1.26,0x666661)
      break
    }
    case 496:{ // south 197/123 -> 145/144; stepped west storefront
      const a=at(1,.52),b=at(3,.48),west=[a,p[2],p[3],b],east=[p[0],p[1],a,b]
      wall(west,0,3.94,0xc3b299);lid(west,3.94,0x9aa29c)
      wall(east,0,h,0xa49988);lid(east,h)
      strip(3,.08,.235,0,2.86,0x41423a);strip(3,.04,.45,2.86,3.32,0x795641,.17)
      lights(3,.245,.46,2,[.65],.82,2,0x4b5752);lights(3,.5,.99,3,[.32],.91,3.02,0x40575b)
      strip(0,.08,.92,3.49,4.09,0x405255);lights(1,.05,.95,5,[1.86],.56,.94,0x656963)
    }
  }
  return true
}
