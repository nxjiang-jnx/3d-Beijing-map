// gardens7/1_-1 原分米单环（均无孔），高度取源面最高点。OSM © contributors.
// 1024m 正射 1_1_-1，1278 跨入 1_2_-1。双季只约束明暗分区；坡度、
// 构造、材质、层数和门窗均推断。1266 已记院地；1134 夏绿覆82%，冬季
// 横向边界仍不清，无 survey OSM 佐证，暂留原面。1130 不动。
const ring=(...a)=>Array.from({length:a.length/2},(_,i)=>[a[i*2]/10,a[i*2+1]/10])
const roofs={
  342:ring(15766,-5079,15493,-5068,15497,-4970,15770,-4981),
  390:ring(18449,-4816,18416,-4816,18416,-4793,18416,-4779,18610,-4780,18610,-4817,18487,-4816),
  414:ring(19271,-4413,19156,-4412,19157,-4343,19272,-4344),
  1002:ring(15820,-2772,15531,-2770,15524,-2601,15827,-2608),
  1062:ring(17169,-2874,17172,-2937,17151,-2938,17148,-2875),
  1074:ring(20412,-4766,20338,-4764,20340,-4712,20413,-4713),
  1194:ring(20156,-4643,20237,-4644,20237,-4669,20155,-4667),
  1206:ring(20002,-4512,19882,-4512,19884,-4432,20002,-4435),
  1218:ring(19754,-4532,19646,-4532,19646,-4456,19646,-4448,19754,-4447,19754,-4490),
  1242:ring(20168,-3624,20178,-3508,20241,-3514,20231,-3630),
  1278:ring(20533,-3190,20047,-3204,20044,-3081,20530,-3067)
}
const geo=([x,z])=>[116.3908+x/85500,39.914-z/111034]
export const bounds=Object.values(roofs).map(r=>r.map(geo))
export const modeled=[], views={}
function site(i,id,name,street,x,z,d,yaw,h=2){
  const key='ji6b'+i
  modeled.push([key,[id||'gardens7/1_-1/'+i]])
  views[key]=[name,'东城区',street,...geo([x,z]),d,yaw,42,h]
}
site(342,636389218,'斜列长屋','同福夹道',1563,-502,47,62)
site(390,1353276814,'夹院横屋','本司胡同',1851,-480,34,4)
site(414,1353573339,'树下暖色瓦房','内务部街',1921,-438,26,18)
site(1002,476128719,'胡同北侧梯形楼','柏树胡同',1567,-269,61,15,10)
site(1062,null,'院内窄间','金宝街',1716,-291,17,78)
site(1074,1353842732,'北向小屋','本司胡同',2038,-474,21,165)
site(1194,null,'横向浅棚','本司胡同',2020,-466,20,185)
site(1206,1353573328,'东端靠墙院房','内务部街',1994,-447,26,340)
site(1218,1353573342,'院中正房','内务部街',1970,-449,25,8)
site(1242,null,'斜向厢房','史家胡同',2020,-357,26,45)
site(1278,636389240,'街南长排房','史家胡同',2029,-314,76,166)

const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
const up=(p,h)=>[...p,h]
export function draw(shop){
  const panel=(c,...points)=>shop.face('metal',points,c,'roof')
  const brick=(c,...points)=>shop.face('hutongBrick',points,c)
  // Each cut: along-wall start/end (fractions), sill/head in metres. Inset only.
  function wall(a,b,h,c,cuts=[]){
    const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)
    const pt=(t,y,r=0)=>[a[0]+dx*t+dz*r/len,a[1]+dz*t-dx*r/len,y]
    function fill(l,r,y,H){if(r>l&&H>y)shop.band('hutongBrick',pt(l,y),pt(r,y),H-y,c,'building',len*(r-l),H-y)}
    let end=0
    for(const [l,r,s,t] of cuts){
      fill(end,l,0,h);fill(l,r,0,s);fill(l,r,t,h)
      const corners=[[l,s],[r,s],[r,t],[l,t]]
      corners.forEach(([u,v],i)=>{
        const [x,y]=corners[(i+1)%4]
        shop.face('concrete',[pt(u,v),pt(x,y),pt(x,y,.1),pt(u,v,.1)],0x88827a)
      })
      shop.band(s?'glass':'metal',pt(l,s,.1),pt(r,s,.1),t-s,s?0x526368:0x51463e)
      end=r
    }
    fill(end,1,0,h)
  }
  { // 342: June centre-south bright strip, less distinct in winter; shallow offset crown.
    const [a,b,c,d]=roofs[342], col=0xaaa79d
    wall(a,b,2.66,col,[[.08,.36,1.68,2.28],[.45,.88,1.68,2.28]])
    wall(b,c,2.66,col);wall(d,a,2.66,col,[[.29,.67,0,2.34]])
    wall(c,d,2.66,col,Array.from({length:8},(_,i)=>[(i+.16)/8,(i+.84)/8,i===6?0:.83,2.24]))
    const w=up(mix(b,c,.58),3.1),e=up(mix(a,d,.58),3.1)
    brick(col,up(b,2.66),up(c,2.66),w);brick(col,up(d,2.66),up(a,2.66),e)
    panel(0x747c79,up(a,2.66),up(b,2.66),w,e);panel(0x939893,e,w,up(c,2.66),up(d,2.66))
  }
  { // 390: flat N/S summer profile; dark centre between lighter ends. 386/387 blind.
    const r=roofs[390], col=0x999387
    r.forEach((p,i)=>wall(p,r[(i+1)%7],4.38,col,i===3?[[.06,.17,1,2.8],[.22,.31,0,2.65],[.39,.6,1.45,2.85],[.69,.91,1.45,2.85]]:[]))
    shop.extrude('concrete',r,4.38,.12,0x656f6b,'roof')
    const [a,b,,d,e,f]=r
    shop.extrude('metal',[a,b,d,mix(d,e,3.3/19.4)],4.5,.1,0x828884,'roof')
    shop.extrude('metal',[mix(d,e,.86),e,f,mix(f,r[6],.21)],4.5,.07,0x7b827e,'roof')
  }
  { // 414: summer canopy, warm winter return with strongest band to north. Short hip.
    const [a,b,c,d]=roofs[414], col=0xa99b88
    wall(a,b,3.33,col);wall(b,c,3.33,col,[[.27,.47,1.54,2.51]])
    wall(c,d,3.33,col,[[.09,.33,.74,2.61],[.42,.57,0,2.73],[.66,.91,.74,2.61]])
    wall(d,a,3.33,col)
    const [A,B,C,D]=roofs[414].map(p=>up(p,3.33)), w=mix(B,C,.41),e=mix(A,D,.41)
    const l=up(mix(w,e,.16).slice(0,2),4.6),r=up(mix(w,e,.84).slice(0,2),4.6)
    panel(0x947967,A,B,l,r);panel(0xa48974,B,C,l);panel(0xb09781,C,D,r,l);panel(0x967864,D,A,r)
  }
  { // 1002: OSM overlap .74, retain source taper. June bright transverse band,
    // winter shifted south: low central roof step only, not a second tower.
    const r=roofs[1002], [a,b,c,d]=r
    r.forEach((p,i)=>{
      const q=r[(i+1)%4], n=[9,4,10,5][i]
      for(let j=0;j<6;j++){
        const base=j?3.8+(j-1)*3:0, top=j?base+3:3.8
        for(let k=0;k<n;k++){
          const lobby=!j&&i===2&&(k===4||k===5), side=i%2
          const point=(u,y,depth=0)=>{
            const [x,z]=mix(p,q,(k+u)/n),dx=q[0]-p[0],dz=q[1]-p[1],L=Math.hypot(dx,dz)
            return [x+dz*depth/L,z-dx*depth/L,y]
          }
          const band=(m,l,r,y,h,c,t=0)=>shop.band(m,point(l,y,t),point(r,y,t),h-y,c)
          const l=lobby?.04:side?.29:.15, sill=base+(lobby?0:.82), head=top-.51
          band('concrete',0,l,base,top,0xbcb7ac);band('concrete',1-l,1,base,top,0xbcb7ac)
          if(!lobby)band('concrete',l,1-l,base,sill,0xaaa79d)
          band('concrete',l,1-l,head,top,0xd1cabe)
          band('glass',l,1-l,sill,head,0x536568,.12)
          for(const u of [l,1-l])shop.face('metal',[point(u,sill),point(u,head),point(u,head,.12),point(u,sill,.12)],0x736f68)
          for(const y of [sill,head])shop.face('concrete',[point(l,y),point(1-l,y),point(1-l,y,.12),point(l,y,.12)],0xada99e)
        }
      }
    })
    shop.extrude('concrete',r,18.8,.42,0x838882,'roof')
    const cross=t=>[mix(a,d,t),mix(b,c,t)]
    const [e,w]=cross(.39),[f,v]=cross(.64)
    shop.extrude('metal',[mix(e,w,.06),mix(e,w,.94),mix(f,v,.94),mix(f,v,.06)],19.22,.68,0xb4b6ab,'roof')
  }
  { // 1062: only four pixels across, no resolved ridge. East-facing service door.
    const r=roofs[1062]
    r.forEach((p,i)=>wall(p,r[(i+1)%4],4.32,0x928f87,i===0?[[.11,.31,0,2.25],[.51,.88,2.67,3.34]]:[]))
    shop.extrude('metal',r,4.32,.28,0x6b7676,'roof')
  }
  { // 1074: southern edge shared with 1195; summer southward increase, winter dark middle.
    const [a,b,c,d]=roofs[1074], col=0xb3a798
    wall(a,b,3.62,col,[[.11,.36,1,2.52],[.48,.68,0,2.55],[.77,.92,1,2.52]])
    wall(b,c,3.62,col);wall(c,d,3.62,col);wall(d,a,3.62,col)
    const w=up(mix(b,c,.47),4.6),e=up(mix(a,d,.47),4.6)
    brick(col,up(b,3.62),up(c,3.62),w);brick(col,up(d,3.62),up(a,3.62),e)
    panel(0x777471,up(a,3.62),up(b,3.62),w,e);panel(0x99918a,w,up(c,3.62),up(d,3.62),e)
  }
  { // 1194: both seasons brighter east and north. Two flush-ended sheet runs.
    const [a,b,c,d]=roofs[1194], col=0xb1ada3
    wall(a,b,4.02,col);wall(b,c,4.02,col);wall(c,d,4.6,col,[[.09,.43,1.4,3.1],[.57,.8,0,2.46]]);wall(d,a,4.02,col)
    const A=up(a,4.02),B=up(b,4.02),C=up(c,4.6),D=up(d,4.6)
    brick(col,B,up(c,4.02),C);brick(col,up(d,4.02),A,D)
    const s=mix(A,B,.35),n=mix(D,C,.35)
    panel(0x858984,A,s,n,D);panel(0xb3b6af,s,B,C,n)
  }
  { // 1206: north strip lighter in both seasons; 1198 north and 1205 east blind.
    const [a,b,c,d]=roofs[1206], col=0x999487
    wall(a,b,4.6,col);wall(b,c,3.55,col);wall(d,a,3.55,col)
    wall(c,d,3.55,col,[[.07,.21,0,2.49],[.31,.55,.9,2.63],[.65,.92,.9,2.63]])
    const A=up(a,4.6),B=up(b,4.6),C=up(c,3.55),D=up(d,3.55)
    const w=up(mix(b,c,.3),4.48),e=up(mix(a,d,.3),4.48)
    brick(col,up(b,3.55),C,w,B);brick(col,D,up(a,3.55),A,e)
    panel(0x858a80,A,B,w,e);panel(0x686f68,w,C,D,e)
  }
  { // 1218: alternating E-W strips; break on 1203 endpoint. 1219 west blind.
    const [a,b,c,d,e,f]=roofs[1218], col=0xb6a998
    wall(a,b,3.5,col);wall(b,c,3.5,col);wall(c,d,3.5,col);wall(e,f,3.5,col);wall(f,a,3.5,col)
    wall(d,e,3.5,col,[[.06,.22,.72,2.61],[.26,.42,.72,2.61],[.49,.64,0,2.72],[.71,.93,.72,2.61]])
    const W=up(mix(b,c,42/76),4.6),E=up(f,4.6),A=up(a,3.5),B=up(b,3.5),D=up(d,3.5),F=up(f,3.5)
    brick(col,B,D,W);brick(col,up(e,3.5),F,E);brick(col,F,A,E)
    const l=mix(B,W,.55),r=mix(A,E,.55)
    panel(0x99998c,A,B,l,r);panel(0x777971,r,l,W,E);panel(0x929085,W,D,up(e,3.5),E)
  }
  { // 1242: 83% green in summer; winter west 143 vs east 108, weak N/S variation.
    // Low-confidence N-S ridge, no claim for tile detail under trees.
    const [a,b,c,d]=roofs[1242], col=0xa99d8c
    wall(a,b,3.68,col,[[.13,.29,1.19,2.57],[.38,.54,1.19,2.57],[.66,.81,0,2.55]])
    wall(b,c,3.68,col,[[.31,.66,1.04,2.68]]);wall(c,d,3.68,col);wall(d,a,3.68,col)
    const n=up(mix(a,d,.43),4.6),s=up(mix(b,c,.43),4.6)
    brick(col,up(b,3.68),up(c,3.68),s);brick(col,up(d,3.68),up(a,3.68),n)
    panel(0x918f80,up(a,3.68),up(b,3.68),s,n);panel(0x74766b,n,s,up(c,3.68),up(d,3.68))
  }
  { // 1278: weak cross-section, eastern summer highlight not repeated in winter.
    // Keep one low deck across grid seam, with narrow transverse standing joints.
    const r=roofs[1278], [a,b,c,d]=r,col=0xb3aa99
    wall(a,b,2.91,col,Array.from({length:12},(_,j)=>[(j+.12)/12,(j+.83)/12,[1,5,9].includes(j)?0:1.21,2.43]))
    wall(b,c,2.91,col,[[.27,.69,0,2.6]])
    wall(c,d,2.91,col,Array.from({length:6},(_,j)=>[(j+.13)/6,(j+.74)/6,1.64,2.32]))
    wall(d,a,2.91,col,[[.15,.39,1,2.21],[.61,.85,1,2.21]])
    shop.extrude('metal',r,2.91,.13,0x8a887d,'roof')
    for(let j=1;j<12;j++){
      const t=j/12
      shop.extrude('metal',[mix(a,b,t),mix(a,b,t+.002),mix(d,c,t+.002),mix(d,c,t)],3.04,.06,0x737366,'roof')
    }
  }
}
