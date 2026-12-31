// 1_3_-1 · gardens7/1_-1 原环 dm（均无内孔）。© OpenStreetMap contributors.
// coverage 173 linked + faceReview 22 notes + mask 142 open；取 open 中余3。
// 绿覆位4不是疑点记录。447、1215按OSM实线保守起屋；1130不动。
// 2025夏冬 ortho/1_1_-1 (1024m) 只支持分区色调，不足以量测坡度；
// 源高作最高点，坡向、屋脊、楼层、门窗及材料均为推断。所有饰面嵌在墙线内。
const footprints={
  351:[16401,-4650,16183,-4645,16185,-4549,16353,-4553,16410,-4508,16597,-4513,16594,-4626,16402,-4621],
  375:[17267,-4947,17268,-4737,17394,-4738,17392,-4948],
  387:[18487,-4882,18487,-4816,18610,-4817,18609,-4828,18608,-4882],
  435:[19045,-5082,19116,-5082,19116,-5117,19045,-5116],
  447:[18600,-5097,18600,-5028,18641,-5029,18640,-5097],
  1047:[17278,-4033,17275,-4136,16632,-4119,16635,-4016],
  1071:[18977,-3785,18964,-3847,18923,-3839,18935,-3776],
  1191:[20443,-4885,20254,-4889,20253,-4830,20442,-4827],
  1203:[19864,-4599,19752,-4596,19753,-4561,19754,-4532,19754,-4490,19867,-4493],
  1215:[19640,-4303,19482,-4299,19484,-4235,19641,-4238],
  1227:[19700,-3856,19682,-4003,19640,-3998,19657,-3851],
  1239:[19935,-3552,20025,-3499,20071,-3576,19981,-3629]
}
const rings={},geo=([x,z])=>[116.3908+x/85500,39.914-z/111034]
for(const [id,f] of Object.entries(footprints))rings[id]=Array.from({length:f.length/2},(_,i)=>[f[i*2]/10,f[i*2+1]/10])
export const bounds=Object.values(rings).map(r=>r.map(geo))
export const views={},modeled=[]
function site(id,way,name,x,z,d,yaw,target=2){
  const key='ji3b'+id
  views[key]=[name,'东城区','金宝街',...geo([x,z]),d,yaw,43,target]
  modeled.push([key,[way??'gardens7/1_-1/'+id]])
}
site(351,263035039,'折线双翼楼',1639,-458,82,32,12)
site(375,1355304178,'商业楼西侧高段',1733,-484,55,275,13)
site(387,1353276813,'本司胡同北门房',1855,-485,28,175)
site(435,null,'院北横屋',1908,-510,19,7)
site(447,1353433758,'树下窄屋',1862,-506,19,32)
site(1047,1355304181,'同福夹道长翼',1695,-408,107,208,12)
site(1071,null,'内务部街北院小屋',1895,-381,18,156)
site(1191,1353573369,'本司胡同沿街长屋',2035,-486,36,167)
site(1203,1353573343,'夹院方屋',1981,-455,30,348)
site(1215,1353573346,'连排西段',1956,-427,34,14)
site(1227,null,'内务部街斜列东厢',1967,-393,32,95)
site(1239,null,'史家胡同斜院房',2000,-356,27,35)

const at=(p,h)=>[...p,h]
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
export function draw(shop){
  // Horizontal wall courses. Split the masonry itself at the openings.
  function course(a,b,y,h,c,mat='hutongBrick'){
    shop.band(mat,at(a,y),at(b,y),h,c,'building',Math.hypot(a[0]-b[0],a[1]-b[1]),h)
  }
  function wall(r,i,top,c,n=0,rows=[],door=-1,span=.56,base=0){
    const a=r[i],b=r[(i+1)%r.length],p=t=>mix(a,b,t)
    if(!n)return course(a,b,base,top-base,c)
    for(let j=0;j<n;j++){
      const l=(j+.5-span/2)/n,u=(j+.5+span/2)/n
      course(p(j/n),p(l),base,top-base,c)
      course(p(u),p((j+1)/n),base,top-base,c)
      let sill=base
      for(const [y,end] of rows){
        const entry=j===door&&sill===0,start=entry?.08:y
        course(p(l),p(u),sill,start-sill,c)
        const m=(l+u)/2
        course(p(l),p(m-.012/n),start,end-start,entry?0x594639:0x506671,entry?'metal':'glass')
        course(p(m-.012/n),p(m+.012/n),start,end-start,0x383e40,'metal')
        course(p(m+.012/n),p(u),start,end-start,entry?0x594639:0x506671,entry?'metal':'glass')
        sill=end
      }
      course(p(l),p(u),sill,top-sill,c)
    }
  }
  const roof=(c,...points)=>shop.face('metal',points,c,'roof')
  const gable=(a,b,h,peak,c)=>shop.face('hutongBrick',[at(a,h),at(b,h),peak],c)
  // 351 夏东亮西暗，冬中段仍暗。折角贯通玻璃，东西两翼分开收顶。
  {
    const r=rings[351],c=0xc0b4a0
    const rows=[[.88,3.25],[4.95,6.98],[8.86,10.89],[12.77,14.8],[16.68,18.71],[20.59,22.62]]
    for(const i of [0,1,2,4,5,6,7])wall(r,i,23.9,c,[7,3,5,0,6,3,6,0][i],rows,i===5?1:-1,i===4?.74:.53)
    wall(r,3,23.9,0x696558,2,rows,0,.88)
    shop.extrude('concrete',r,23.9,.26,0x858786,'roof')
    shop.extrude('concrete',r.slice(4,8),24.16,.24,0xa8a59e,'roof')
  }
  // 375 商业标记；三边嵌在355的10.5m裙楼内，西侧独立竖窗。两季东缘稍亮。
  {
    const r=rings[375],c=0xaba99e
    wall(r,0,21.8,c,6,[[.5,3.95],[5.3,8.3],[9.6,12.6],[13.9,16.9],[18.2,21.2]],2,.78)
    for(const i of [1,2,3]){
      wall(r,i,10.5,c)
      wall(r,i,21.8,0x817f79,i===2?7:4,[[11.4,13.7],[15,17.3],[18.6,20.9]],-1,.64,10.5)
    }
    shop.extrude('concrete',r,21.8,.3,0x727f83,'roof')
  }
  // 387 本司胡同在北，390、388侧封闭。冬季南半亮带，偏北脊。
  {
    const r=rings[387],c=0xa69d8c,h=3.61
    wall(r,0,h,c,2,[[1.4,2.46]])
    for(const i of [1,2,3])wall(r,i,h,c)
    wall(r,4,h,c,4,[[.94,2.7]],1,.66)
    const [a,b,d,e,f]=r.map(p=>at(p,h)),l=at(mix(r[0],r[1],.43),4.6),q=at(mix(r[4],r[3],.52),4.6)
    gable(r[0],r[1],h,l,c);gable(r[3],r[4],h,q,c)
    roof(0x787879,a,l,q,f);roof(0x908d87,l,b,d,e);roof(0x908d87,l,e,q)
  }
  // 435 南面夏亮、冬不稳定，短进深采用南落水。
  {
    const r=rings[435],c=0xb5ab98
    wall(r,0,3.92,c,3,[[1.01,2.66]],2);wall(r,2,4.6,c)
    for(const i of [1,3]){wall(r,i,3.92,c);gable(r[i],r[(i+1)%4],3.92,at(r[i===1?2:3],4.6),c)}
    roof(0xa39f98,...r.map((p,i)=>at(p,i<2?3.92:4.6)))
  }
  // 447 绿覆68%，冬夏都暗，无法辨脊。仅在向胡同一端留门和西侧高窗。
  {
    const r=rings[447],c=0x938b7d
    wall(r,0,4.42,c,2,[[2.26,2.94]],-1,.37);wall(r,1,4.42,c,1,[[1,2.53]],0,.41)
    wall(r,2,4.42,c);wall(r,3,4.42,c)
    shop.extrude('concrete',r,4.42,.18,0x656c68,'roof')
  }
  // 1047 两季长向均匀，长条平屋面；西端朝同福夹道，南、东贴355。
  {
    const r=rings[1047],c=0xb4ae9f,upper=[[11.2,13.52],[15.22,17.54],[19.24,21.56]]
    for(const i of [0,3]){
      wall(r,i,10.5,c);wall(r,i,23.16,c,i===0?2:18,upper,-1,.72,10.5)
    }
    wall(r,1,23.16,0x918f88,21,[[1.5,3.4],[5.8,7.7],[9,10.65],...upper],-1,.6)
    wall(r,2,23.16,c,3,[[.48,4],[5.1,8.9],...upper],1,.83)
    shop.extrude('concrete',r,23.16,.44,0x717975,'roof')
  }
  // 1071 西暗东亮跨季一致；向东单坡，北端窄门。
  {
    const r=rings[1071],c=0x91887b
    wall(r,0,3.76,c,2,[[1.22,2.62]],-1,.46);wall(r,1,3.76,c,1,[[1,2.48]],0,.32)
    wall(r,2,4.6,c);wall(r,3,3.76,c)
    gable(r[1],r[2],3.76,at(r[2],4.6),c);gable(r[3],r[0],3.76,at(r[3],4.6),c)
    roof(0x606661,...r.map((p,i)=>at(p,i<2?3.76:4.6)))
  }
  // 1191 沿本司胡同；西段两季最亮。纵脊在东侧短收山。
  {
    const r=rings[1191],h=3.45,c=0xb2a592
    wall(r,0,h,c,6,[[.87,2.73]],4,.68);wall(r,1,h,c)
    wall(r,2,h,c,5,[[1.48,2.57]]);wall(r,3,h,c,1,[[1.63,2.42]],-1,.36)
    const [a,b,d,e]=r.map(p=>at(p,h)),w=at(mix(r[1],r[2],.5),4.6),q=[2042,-485.6,4.6]
    gable(r[1],r[2],h,w,c)
    roof(0x88857f,a,b,w,q);roof(0x98948b,w,d,e,q);roof(0x71726d,q,e,a)
  }
  // 1203 西侧折点接1182、1218；夏北亮南暗，冬亮区内移，按双跨低差处理。
  {
    const r=rings[1203],c=0xaaa18e,p=mix(r[0],r[5],.59)
    wall(r,0,4.36,c,3,[[1.28,2.86]],0)
    wall(r,1,4.36,c);wall(r,2,4.36,c);wall(r,3,3.85,c);wall(r,4,3.85,c,4,[[.86,2.6]],2,.69)
    course(r[5],p,0,3.85,c);course(p,r[0],0,4.36,c)
    shop.extrude('concrete',[...r.slice(0,4),p],4.36,.24,0x888d88,'roof')
    shop.extrude('concrete',[...r.slice(3),p],3.85,.2,0x656d6e,'roof')
    course(r[3],p,4.05,.31,c)
  }
  // 1215 绿覆55%，冬北亮南暗；1216接东山墙。脊线被遮，不添加天窗。
  {
    const r=rings[1215],c=0xa59a87
    wall(r,0,3.86,c,4,[[1.78,2.53]],-1,.39);wall(r,1,3.86,c,2,[[1,2.6]],1)
    wall(r,2,4.6,c,5,[[1,2.83]],-1,.62);wall(r,3,3.86,c)
    gable(r[1],r[2],3.86,at(r[2],4.6),c);gable(r[3],r[0],3.86,at(r[3],4.6),c)
    roof(0x858276,...r.map((p,i)=>at(p,i<2?3.86:4.6)))
  }
  // 1227 西缘略亮，四米窄进深，斜向长脊与两檐平行。
  {
    const r=rings[1227],c=0xa29886,h=3.81
    wall(r,0,h,c,5,[[.96,2.56]],3,.63);wall(r,1,h,c,1,[[2,2.65]],-1,.35)
    wall(r,2,h,c,3,[[1.81,2.56]],-1,.31);wall(r,3,h,c)
    const [a,b,d,e]=r.map(p=>at(p,h)),n=at(mix(r[1],r[2],.48),4.6),s=at(mix(r[0],r[3],.48),4.6)
    gable(r[1],r[2],h,n,c);gable(r[3],r[0],h,s,c)
    roof(0x898481,a,b,n,s);roof(0x99938e,s,n,d,e)
  }
  // 1239 朝史家胡同斜置，夏西亮、冬北亮；不据阴影增设机房，推短脊四坡。
  {
    const r=rings[1239],h=3.34,c=0x998f7f
    wall(r,0,h,c,3,[[.84,2.61]],1,.71);wall(r,1,h,c,2,[[1.24,2.52]])
    wall(r,2,h,c);wall(r,3,h,c,2,[[1.72,2.4]],-1,.4)
    const [a,b,d,e]=r.map(p=>at(p,h)),l=at(mix(r[0],r[3],.5),4.6),q=at(mix(r[1],r[2],.5),4.6)
    const u=mix(l,q,.31),v=mix(l,q,.69)
    roof(0x747371,a,b,v,u);roof(0x676963,b,d,v);roof(0x80837d,d,e,u,v);roof(0x87847c,e,a,u)
  }
}
