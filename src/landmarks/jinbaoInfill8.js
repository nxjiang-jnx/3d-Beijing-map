// gardens7/1_-1 原始分米外环（本组均无内孔）。高度取源记录最高点。
// 202506/12 1024m 格内分带采样；阴影、树冠及投影差使坡度、材质、门窗均属推断。
// 380 绿量高但 OSM 全吻合且夹在两共墙之间；1244 无 OSM、绿量44%，
// 两期都无法分清树下独立檐线，留原面。1124、1280 为复核院地，不动1130。
const ring=(...a)=>Array.from({length:a.length/2},(_,i)=>[a[i*2]/10,a[i*2+1]/10])
const plans=[
 [380,1353433786,'夹院西厢',ring(17914,-4620,17767,-4618,17768,-4530,17915,-4531),270],
 [428,1353276810,'本司胡同南排',ring(18895,-4895,18692,-4892,18693,-4830,18855,-4832,18896,-4833),174],
 [1004,1575024137,'柏树胡同深院长棚',ring(15811,-3067,15995,-3067,15995,-3104,15811,-3103),10],
 [1064,636389231,'院北低排房',ring(18268,-3649,18268,-3725,17937,-3722,17938,-3647),5],
 [1076,null,'内务部街斜院小屋',ring(18963,-3934,18953,-3997,18912,-3990,18922,-3927),85],
 [1136,1353573372,'本司胡同北排',ring(20246,-4990,20051,-4992,20050,-4922,20246,-4921),355],
 [1172,1353573365,'纵院厢房',ring(19553,-4820,19488,-4821,19486,-4724,19551,-4723),255],
 [1184,null,'暖色顶小房',ring(19680,-4696,19732,-4695,19733,-4737,19680,-4738),18],
 [1196,null,'斜巷窄屋',ring(20267,-4643,20250,-4586,20278,-4577,20296,-4634),335],
 [1208,1353842729,'内院南座',ring(20448,-4451,20248,-4451,20247,-4399,20448,-4398),160],
 [1220,1353573341,'内务部街方院房',ring(19700,-4436,19604,-4438,19602,-4343,19698,-4341),42]
]
const geo=([x,z])=>[116.3908+x/85500,39.914-z/111034]
export const bounds=plans.map(p=>p[3].map(geo))
export const modeled=plans.map(([id,osm])=>['ji8b'+id,[osm??`gardens7/1_-1/${id}`]])
export const views=Object.fromEntries(plans.map(([id,,label,r,yaw])=>{
 const centre=[0,1].map(k=>r.reduce((sum,p)=>sum+p[k],0)/r.length)
 const radius=Math.max(...r.map(([x,z])=>Math.hypot(x-centre[0],z-centre[1])))
 return ['ji8b'+id,[label,'东城区','金宝街',...geo(centre),14+2.45*radius,yaw,40,2]]
}))
const at=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
export function draw(shop){
 const [court,lane,shed,row,skew,north,wing,red,slim,hall,square]=plans.map(p=>p[3])
 // 顺时针墙段。洞口以沿边米数指定，门窗退进，山尖另补。
 function wall(a,b,h,c,holes=[]){
  const dx=b[0]-a[0],dz=b[1]-a[1],w=Math.hypot(dx,dz)
  const p=(u,y,d=0)=>[a[0]+(dx*u+dz*d)/w,a[1]+(dz*u-dx*d)/w,y]
  const brick=(l,r,y,t)=>shop.band('hutongBrick',p(l,y),p(r,y),t-y,c,'building',r-l,t-y)
  let last=0
  for(const [l,r,y,t] of holes){
   brick(last,l,0,h);brick(l,r,0,y);brick(l,r,t,h)
   const corners=[[l,y],[r,y],[r,t],[l,t]]
   corners.forEach(([u,v],i)=>{
    const [x,z]=corners[(i+1)%4]
    shop.face('concrete',[p(u,v),p(x,z),p(x,z,.13),p(u,v,.13)],0x998e80)
   })
   shop.band(y<.3?'metal':'glass',p(l,y,.13),p(r,y,.13),t-y,y<.3?0x66493c:0x485c61)
   if(r-l>1.35)shop.band('metal',p((l+r)/2-.04,y,.11),p((l+r)/2+.04,y,.11),t-y,0x393834)
   last=r
  }
  brick(last,w,0,h)
 }
 const walls=(r,h,c,open)=>r.forEach((a,i)=>wall(a,r[(i+1)%r.length],h,c,open[i]))
 const up=(p,h)=>[...p,h]
 const panel=(points,c,m='concrete')=>shop.face(m,points,c,'roof')
 const gable=(a,b,h,r,c)=>shop.face('hutongBrick',[up(a,h),up(b,h),r],c)
 // 383、377 共墙封闭；夏冬南段稍亮，暗顶低起脊，东西两端入院。
 {
  const [a,b,c,d]=court.map(p=>up(p,3.53)),l=up(at(court[1],court[2],.45),4.2),r=up(at(court[0],court[3],.45),4.2)
  walls(court,3.53,0x968f83,{1:[[1,2.5,1,2.45],[4,5.35,.09,2.6],[6,7.7,1,2.45]],3:[[3,5.4,1.48,2.6]]})
  gable(b.slice(0,2),c.slice(0,2),3.53,l,0x968f83);gable(court[3],court[0],3.53,r,0x968f83)
  panel([a,b,l,r],0x515957);panel([r,l,c,d],0x636961)
 }
 // 本司胡同侧开门；西接388、东南接425。东段更亮，保留南沿折点。
 {
  walls(lane,3.64,0xa4998a,{0:[[1,3,1.26,2.48],[4.1,5.6,.12,2.73],[8,10,1.26,2.48],[13,15,1.26,2.48],[17,19,1.26,2.48]],2:[[2,4,1,2.6],[6,8,1,2.6],[12,14,.1,2.6]]})
  const [a,b,c,d,e]=lane.map(p=>up(p,3.64)),l=up(at(lane[1],lane[2],.51),4.6),r=up(at(lane[0],lane[4],.51),4.6)
  gable(lane[1],lane[2],3.64,l,0xa4998a);gable(lane[4],lane[0],3.64,r,0xa4998a)
  panel([a,b,l,r],0x676966);panel([l,c,d],0x797870);panel([l,d,r],0x797870);panel([r,d,e],0x918c80)
 }
 // 1004 OSM 仅0.14匹配，仍用其编号而不借其轮廓。两季西端较暗，分段平盖。
 {
  walls(shed,4.38,0xaaa59c,{0:[[.65,3.3,.08,3],[4.4,7.4,.08,3],[9,12,2.2,3.25],[13,17,2.2,3.25]],1:[[1,2.5,2,3]]})
  const [a,b,c,d]=shed,l=at(a,b,.25),r=at(d,c,.25)
  shop.extrude('concrete',[a,l,r,d],4.38,.22,0x737474,'roof')
  shop.extrude('metal',[l,b,c,r],4.38,.22,0x9b9c92,'roof')
 }
 // 1064 仅3.1米，东西亮度不均、脊线不明；矮檐连续平板，南面三组开间。
 {
  const bays=[0,11,22].flatMap(x=>[[x+1,x+3,.88,2.22],[x+4,x+5.3,.08,2.4],[x+6,x+9.7,.88,2.22]])
  walls(row,2.91,0xa0998d,{3:bays,0:[[2,5,1.6,2.35]],2:[[1,2.4,.1,2.35]]})
  shop.extrude('concrete',row,2.91,.19,0x797b74,'roof')
 }
 // 1076 冬季沿长边中部高亮，短脊四坡。
 {
  walls(skew,3.68,0x948c7e,{0:[[.7,2,.1,2.55],[3,5.4,1,2.4]],3:[[1,3,1.5,2.5]]})
  const [a,b,c,d]=skew.map(p=>up(p,3.68))
  const ridge=f=>up(at(at(skew[0],skew[1],f),at(skew[3],skew[2],f),.5),4.6)
  const l=ridge(.32),t=ridge(.68)
  panel([a,b,t,l],0x72746e);panel([b,c,t],0x565e59);panel([c,d,l,t],0x696b65);panel([d,a,l],0x818076)
 }
 // 北排冬季北缘亮，中南暗，按偏脊处理；1133一侧无窗。
 {
  walls(north,3.22,0xac9988,{2:[[1,3,1,2.4],[4,6,1,2.4],[7.8,10.3,.08,2.72],[12,14,1,2.4],[16,18,1,2.4]],1:[[2,4,1.5,2.45]]})
  const [a,b,c,d]=north.map(p=>up(p,3.22)),l=up(at(north[1],north[2],.39),4.2),r=up(at(north[0],north[3],.39),4.2)
  panel([a,b,l,r],0x94847c);panel([r,l,c,d],0x776b65)
  gable(north[1],north[2],3.22,l,0xac9988);gable(north[3],north[0],3.22,r,0xac9988)
 }
 // 1172 夏季均匀，冬季东暗，单向落水。
 {
  const [a,b,c,d]=wing
  walls(wing,4,0x918b83,{1:[[.9,2.4,.1,2.6],[3.5,5.6,1,2.6],[6.7,8.7,1,2.6]],2:[[2,4,1.65,2.65]]})
  gable(a,b,4,up(b,4.6),0x918b83);gable(c,d,4,up(c,4.6),0x918b83);shop.band('hutongBrick',up(b,4),up(c,4),.6,0x918b83)
  panel([up(a,4),up(b,4.6),up(c,4.6),up(d,4)],0x77766e,'metal')
 }
 // 1184 夏季明显暖红，两期南北明暗反转；推测低双坡。
 {
  walls(red,3.95,0xb3a295,{0:[[.55,1.8,.1,2.5],[2.3,4.65,1.02,2.5]]})
  const [a,b,c,d]=red.map(p=>up(p,3.95)),l=up(at(red[0],red[3],.54),4.6),r=up(at(red[1],red[2],.54),4.6)
  panel([a,b,r,l],0xa67c70,'metal');panel([l,r,c,d],0x895f57,'metal')
  gable(red[1],red[2],3.95,r,0xb3a295);gable(red[3],red[0],3.95,l,0xb3a295)
 }
 // 1196 两期均暗，斜置窄体仅短边门及侧高窗，脊向无据。
 walls(slim,4.45,0x878780,{1:[[.5,2.36,.08,2.8]],2:[[2,4.9,2.3,3.12]]})
 shop.extrude('metal',slim,4.45,.15,0x566665,'roof')
 // 1208 东端及冬季北边亮，北高南低，东头宽门。
 {
  const [a,b,c,d]=hall
  walls(hall,3.87,0xa69989,{0:[[.8,4.2,.1,2.9],[6,8.8,1,2.5],[10,12.8,1,2.5],[14,15.3,.1,2.5],[16.6,19,1,2.5]],3:[[1,3.9,1.65,2.6]]})
  shop.band('hutongBrick',up(a,3.87),up(b,3.87),.73,0xa69989)
  gable(b,c,3.87,up(b,4.6),0xa69989);gable(d,a,3.87,up(a,4.6),0xa69989)
  const A=up(a,4.6),B=up(b,4.6),C=up(c,3.87),D=up(d,3.87),l=at(A,B,.21),r=at(D,C,.21)
  panel([A,l,r,D],0x948e80,'metal');panel([l,B,C,r],0x726f69,'metal')
 }
 // 1220 西南受暗影，近方形取四面收顶。
 walls(square,3.57,0x9a9489,{2:[[.9,2.9,1,2.4],[4,5.6,.12,2.72],[6.7,8.7,1,2.4]],3:[[2.1,4.3,1.2,2.45],[5.4,7.6,1.2,2.45]]})
 square.forEach((p,i)=>panel([up(p,3.57),up(square[(i+1)%4],3.57),[1965.1,-438.95,4.6]],[0x636863,0x71726b,0x818078,0x767b70][i]))
}
