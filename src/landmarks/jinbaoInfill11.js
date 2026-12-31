// gardens7/1_-1 原始分米环，十面均无孔；1091 有院地疑点，1130 不动。
// 1024m 格夏冬正射只取相对明暗。源高作最高点；坡度、材质、层数和门窗均推断。
const rows=[
  [419,1353535290,'本司胡同','树下西间',23,21,[19151,-4713,19098,-4713,19099,-4675,19152,-4676]],
  [1067,636389230,'史家胡同','沿街低屋',33,10,[18098,-3409,17944,-3400,17947,-3352,18101,-3361]],
  [1079,null,'史家胡同','院北横房',32,335,[18784,-3597,18922,-3603,18920,-3645,18782,-3640]],
  [1163,null,'本司胡同','折尺院屋',39,31,[19715,-5096,19799,-5090,19793,-5006,19866,-5000,19875,-5116,19717,-5128]],
  [1175,1353573335,'本司胡同','夹院方屋',22,62,[19284,-4598,19234,-4597,19235,-4555,19285,-4556]],
  [1187,1353535297,'本司胡同','临巷连排中段',33,172,[19881,-4893,19755,-4894,19756,-4806,19881,-4805]],
  [1199,null,'本司胡同','树间窄棚',21,353,[20094,-4648,20094,-4670,20027,-4670,20027,-4649]],
  [1223,null,'内务部街','路南长屋',38,188,[19176,-4005,19356,-4015,19353,-4058,19174,-4047]],
  [1235,null,'史家胡同','南向长楼',78,14,[19310,-3438,19746,-3441,19746,-3505,19309,-3503]],
  [1247,null,'内务部街','南北向侧厢',32,290,[19936,-3733,19999,-3735,19995,-3862,19931,-3860]]
]
const geo=([x,z])=>[116.3908+x/85500,39.914-z/111034]
const rings=rows.map(([, , , , , ,r])=>Array.from({length:r.length/2},(_,i)=>[r[2*i]/10,r[2*i+1]/10]))
export const bounds=rings.map(r=>r.map(geo))
export const modeled=rows.map(([n,id])=>['ji11b'+n,[id??`gardens7/1_-1/${n}`]])
export const views=Object.fromEntries(rows.map(([n,,street,name,d,yaw],i)=>{
  const r=rings[i],center=[0,1].map(k=>r.reduce((v,p)=>v+p[k],0)/r.length)
  return ['ji11b'+n,[name,'东城区',street,...geo(center),d,yaw,40,n===1235?6:2.3]]
}))
const mix=([x,z],[X,Z],t,h)=>[x+(X-x)*t,z+(Z-z)*t,h]

export function draw(shop){
  const roof=(material,color,...points)=>shop.face(material,points,color,'roof')
  // Clockwise edge; openings [start,end,sill,head] in metres. All reveals face inward.
  function wall(a,b,color,holes=[],base=0){
    const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),H=Math.min(a[2],b[2])
    const p=(u,y,d=0)=>[a[0]+(dx*u+dz*d)/L,a[1]+(dz*u-dx*d)/L,y+base]
    const fill=(l,r,y,h)=>{if(r>l&&h>y)shop.band('hutongBrick',p(l,y),p(r,y),h-y,color,'building',r-l,h-y)}
    let edge=0
    for(const [l,r,sill,head] of holes){
      fill(edge,l,0,H);fill(l,r,0,sill);fill(l,r,head,H)
      const corners=[[l,sill],[r,sill],[r,head],[l,head]]
      corners.forEach(([u,y],k)=>{
        const [v,h]=corners[(k+1)%4]
        shop.face('concrete',[p(u,y),p(v,h),p(v,h,.13),p(u,y,.13)],0xa39c90)
      })
      const door=sill<.2,m=(l+r)/2
      shop.band(door?'metal':'glass',p(l,sill,.13),p(r,sill,.13),head-sill,door?0x56483e:0x465961)
      shop.band('metal',p(m-.03,sill,.11),p(m+.03,sill,.11),head-sill,0x32383a)
      edge=r
    }
    fill(edge,L,0,H)
    if(a[2]!==b[2])shop.face('hutongBrick',[p(0,H),p(L,H),a[2]>H?a:b],color)
  }
  {
    // 419 夏季冠层占优，冬北亮；与418共东墙，平顶收边，不据树影起脊。
    const r=rings[0], [a,b,c,d]=r.map(p=>[...p,4.4])
    wall(a,b,0x898780);wall(b,c,0x979385,[[1,2.4,1.5,2.5]])
    wall(c,d,0x999286,[[.55,1.7,.08,2.45],[2.4,4.6,1,2.4]]);wall(d,a,0x83817d)
    shop.extrude('concrete',r,4.4,.2,0x797b75,'roof')
  }
  {
    // 1067 夏北暗南亮；南侧距30766211约4.4m，浅单坡、错位双门。
    const [a,b,c,d]=rings[1].map((p,i)=>[...p,i<2?3.1:2.81])
    wall(a,b,0xa39d92,[[3,5,1.9,2.53],[10,12,1.9,2.53]])
    wall(b,c,0xa39d92);wall(d,a,0xa39d92)
    wall(c,d,0xb5aa98,[[.7,3,.8,2.32],[3.3,4.6,.06,2.4],[5.4,8,.8,2.32],[9,10.7,.06,2.4],[11.2,14.6,.8,2.32]])
    roof('metal',0x918d84,a,b,c,d)
  }
  {
    // 1079 夏季中段较亮，冬季亮区东移。沿长轴做偏脊，两端封山。
    const [a,b,c,d]=rings[2].map(p=>[...p,3.76]),w=mix(d,a,.39,4.6),e=mix(b,c,.61,4.6)
    wall(a,b,0xb1a797,[[1,3,1,2.65],[4,6,1,2.65],[7,8.5,.09,2.7],[9.3,12.7,1,2.65]])
    wall(b,e,0x999388);wall(e,c,0x999388);wall(c,d,0x998e80)
    wall(d,w,0xa49a8b);wall(w,a,0xa49a8b,[[.55,1.8,1.45,2.5]])
    roof('metal',0x898781,a,b,e,w);roof('metal',0x787771,w,e,c,d)
  }
  {
    // 1163 两季北臂偏亮；从内角向东北角分水，西南缺口保持通空。
    const [a,b,c,d,e,f]=rings[3].map((p,i)=>[...p,[4.12,4.6,3.95,3.95,4.6,4.12][i]])
    wall(a,b,0xa49b8d,[[.9,2.5,1,2.6],[3.6,5,.1,2.75],[5.8,7.5,1,2.6]])
    wall(b,c,0xada798,[[1.5,3.8,1.1,2.6],[5,6.5,.08,2.6]])
    wall(c,d,0xada798,[[1,2.6,1.2,2.8],[4,6.3,1.2,2.8]])
    wall(d,e,0x918e87);wall(e,f,0x938f87);wall(f,a,0x938f87)
    roof('concrete',0x93918c,a,b,e,f);roof('metal',0x817f7d,b,c,d,e)
  }
  {
    // 1175 冬季中暗、北缘亮，夏季近匀；小尺度四面收坡，入口向西避1176。
    const [a,b,c,d]=rings[4].map(p=>[...p,3.87]),peak=mix(a,c,.53,4.6)
    wall(a,b,0x979487);wall(b,c,0xaaa191,[[.48,1.7,.1,2.5],[2.1,3.6,1.1,2.45]])
    wall(c,d,0x999589,[[1.6,3.2,1.75,2.55]]);wall(d,a,0x999589)
    roof('concrete',0x83847f,a,b,peak);roof('concrete',0x787974,b,c,peak)
    roof('concrete',0x797a76,c,d,peak);roof('concrete',0x747571,d,a,peak)
  }
  {
    // 1187 两季由北往南渐亮。东西紧接1186、1188，坡面止于界线。
    const [a,b,c,d]=rings[5].map(p=>[...p,3.69]),w=mix(b,c,.34,4.6),e=mix(a,d,.34,4.6)
    wall(a,b,0x91897d,[[1.2,3.3,1.5,2.52],[5,7.6,.08,2.86],[9.3,11.4,1.5,2.52]])
    wall(b,w,0x827f79);wall(w,c,0x827f79);wall(d,e,0x827f79);wall(e,a,0x827f79)
    wall(c,d,0xa09a8c,[[.8,3.5,.94,2.69],[4.2,6.8,.94,2.69],[7.6,9,.08,2.7],[9.6,11.9,.94,2.69]])
    roof('metal',0x626965,a,b,w,e);roof('metal',0x777b76,e,w,c,d)
  }
  {
    // 1199 树影遮蔽，不能确认脊线；仅按源窄环作无挑檐轻盖。
    const [a,b,c,d]=rings[6].map((p,i)=>[...p,i===0||i===3?4.28:4.6])
    wall(a,b,0x848680);wall(b,c,0x848680);wall(c,d,0x848680)
    wall(d,a,0x8e908a,[[.5,3,.06,3.12],[3.55,6.1,.06,3.12]])
    roof('metal',0x686e6a,a,b,c,d)
  }
  {
    // 1223 夏中段暗、冬西端亮；路北侧视角。连续平盖分三段，不将阴影凿空。
    const [a,b,c,d]=rings[7].map(p=>[...p,4.6]),s=mix(a,b,.4,4.6),t=mix(a,b,.62,4.6),u=mix(d,c,.4,4.6),v=mix(d,c,.62,4.6)
    wall(a,b,0x9e998f,[[1,4.5,1,2.6],[6.3,8,.08,2.75],[10.2,12,1,2.6],[13.5,16,1,2.6]])
    wall(b,c,0x918b82);wall(d,a,0x918b82)
    wall(c,d,0xaaa496,[[.9,3.7,1.4,2.75],[5,7,1.4,2.75],[7.7,10.1,.08,3],[11,13,1.4,2.75],[14,17,1.4,2.75]])
    roof('metal',0x7a807a,a,s,u,d);roof('metal',0x696e6a,s,t,v,u);roof('metal',0x82867e,t,b,c,v)
  }
  {
    // 1235 两季东部约七成处偏亮；北距1236仅1.1m，南面双梯间分隔四层窗带。
    const r=rings[8],[a,b,c,d]=r.map(p=>[...p,13.02])
    for(let j=0;j<4;j++){
      const holes=[],height=j===3?3.42:3.2
      for(let i=0;i<14;i++){
        const x=.61+i*3.1,stair=i===3||i===10,door=stair&&j===0
        holes.push([x,x+(door?2:stair?1.05:1.92),door?.08:stair?.55:1,door?2.78:2.56])
      }
      wall(mix(a,b,0,height),mix(a,b,1,height),j?0xb3aea3:0x948d81,holes,j*3.2)
    }
    wall(b,c,0xa49e95,[[2,4,8.1,9.1]]);wall(c,d,0x99958d);wall(d,a,0xa49e95)
    shop.extrude('concrete',r,13.02,.24,0x7b807b,'roof')
    shop.extrude('metal',[mix(a,b,.67),mix(a,b,.8),mix(d,c,.8),mix(d,c,.67)].map(([x,z])=>[x,z]),13.26,.04,0x969991,'roof')
  }
  {
    // 1247 西暗东亮在两季均见，纵向长坡向东，南端开门。
    const [a,b,c,d]=rings[9].map((p,i)=>[...p,i===0||i===3?4.6:3.83])
    wall(a,b,0x969283,[[.8,2.6,.1,2.7],[3.4,5.4,1.25,2.55]])
    wall(b,c,0x99958b,[[1,2.8,1,2.55],[3.9,5.8,1,2.55],[7,8.9,1,2.55],[10,11.8,1,2.55]])
    wall(c,d,0x84817a);wall(d,a,0x84817a,[[4,6,2.3,3.1]])
    roof('metal',0x71746f,a,b,c,d)
  }
}
