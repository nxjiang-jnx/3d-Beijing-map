// gardens7/1_-1 原环（均无孔），源高作最高点。974、1094 已有院地记录；1130 留原状。
// 双季正射只支持明暗分区；坡向、材料、层数、门窗及墙顶细部均为推断。
const sites=[
  [410,null,'内务部街','树下横屋',32,12,[19161,-4316,19034,-4324,19030,-4261,19157,-4253]],
  [446,1353433761,'本司胡同','窄面南门房',26,345,[18599,-5022,18598,-4933,18641,-4933,18642,-5022]],
  [1046,263035040,'同福夹道','北凹口高楼',72,80,[16308,-4155,16244,-4153,16248,-3986,16514,-3994,16509,-4168,16430,-4166,16432,-4097,16310,-4094]],
  [1070,null,'本司胡同','斜界小屋',24,202,[20477,-4576,20483,-4651,20442,-4653,20437,-4579]],
  [1166,1353535301,'本司胡同','南向院楼',43,20,[19463,-4973,19463,-4929,19610,-4931,19609,-5100,19461,-5098]],
  [1190,1353573370,'本司胡同','路南横排房',32,171,[20208,-4890,20087,-4890,20088,-4835,20208,-4835]],
  [1226,null,'内务部街','北向小院房',26,163,[19775,-4073,19712,-4074,19710,-3990,19774,-3988]],
  [1238,null,'史家胡同','斜列长厅',46,18,[19728,-3610,19756,-3519,19938,-3575,19910,-3666]],
  [1250,null,'内务部街','方院后屋',29,200,[20197,-4021,20192,-3932,20281,-3926,20287,-4016]]
]
const rings=sites.map(([, , , , , ,v])=>Array.from({length:v.length/2},(_,i)=>[v[2*i]/10,v[2*i+1]/10]))
const geo=([x,z])=>[116.3908+x/85500,39.914-z/111034]
export const bounds=rings.map(r=>r.map(geo))
export const modeled=sites.map(([id,way])=>['ji2b'+id,[way??`gardens7/1_-1/${id}`]])
export const views=Object.fromEntries(sites.map(([id,,street,name,d,yaw],i)=>{
  const r=rings[i],centre=[0,1].map(j=>r.reduce((s,p)=>s+p[j],0)/r.length)
  return ['ji2b'+id,[name,'东城区',street,...geo(centre),d,yaw,39,id===1046?12:2.5]]
}))
const mix=([x,z],[X,Z],t,h)=>[x+(X-x)*t,z+(Z-z)*t,h]
export function draw(shop){
  const roof=(m,c,...p)=>shop.face(m,p,c,'roof')
  const brick=0xaaa093,grey=0x908f87
  // Partition a single wall in its plane; spans are fractions, heights in metres.
  function wall(r,i,h,c,spans=[],base=0){
    const a=r[i],b=r[(i+1)%r.length],p=(t,y)=>mix(a,b,t,y)
    const panel=(l,u,y,t,m='hutongBrick',colour=c)=>{
      if(u>l&&t>y)shop.band(m,p(l,y),p(u,y),t-y,colour,'building',Math.hypot(a[0]-b[0],a[1]-b[1])*(u-l),t-y)
    }
    let x=0
    for(const [l,u,y,t,door] of spans){
      panel(x,l,base,h);panel(l,u,base,y);panel(l,u,t,h)
      const mid=(l+u)/2,k=(u-l)*.022
      for(const [v,w] of [[l,mid-k],[mid+k,u]])panel(v,w,y,t,door?'metal':'glass',door?0x644d40:0x4d6066)
      panel(mid-k,mid+k,y,t,'metal',0x383b39);x=u
    }
    panel(x,1,base,h)
  }
  const gable=(a,b,y,p,c)=>shop.face('hutongBrick',[[...a,y],[...b,y],p],c)
  {
    // 410: canopy 79%, winter south strip brighter. No reliable ridge or even
    // clear eave line: retain source mass with a shallow flush cap only.
    const r=rings[0]
    wall(r,0,4.42,grey);wall(r,1,4.42,grey);wall(r,3,4.42,grey)
    wall(r,2,4.42,grey,[[.09,.25,1,2.6],[.32,.44,0,2.7,1],[.59,.9,1.35,2.6]])
    shop.extrude('concrete',r,4.42,.18,0x767973,'roof')
  }
  {
    // 446: both axial centre bins peak at 141; short cross ridge.
    const r=rings[1],[a,b,c,d]=r.map(p=>[...p,3.35]),l=mix(a,b,.49,4.2),u=mix(d,c,.49,4.2)
    wall(r,0,3.35,brick,[[.21,.39,1.6,2.45]])
    wall(r,1,3.35,brick,[[.12,.47,0,2.55,1],[.56,.89,.95,2.45]])
    wall(r,2,3.35,brick);wall(r,3,3.35,brick)
    gable(a,b,3.35,l,brick);gable(c,d,3.35,u,brick)
    roof('panTiles',0x737671,a,l,u,d);roof('panTiles',0x868881,l,b,c,u)
  }
  {
    // 1046: preserve the entire north recess. Seasonal gradients disagree;
    // continuous flat slab, seven courses with a taller street lobby.
    const r=rings[2]
    for(let j=0;j<7;j++){
      const y=j?4+(j-1)*3.4:0,h=j?y+3.4:4
      ;[2,5,9,6,2,1,4,1].forEach((n,i)=>{
        const spans=Array.from({length:n},(_,k)=>{
          const entry=!j&&i===3&&(k===2||k===3),margin=i===2?.12:.21
          return [(k+margin)/n,(k+1-margin)/n,entry?0:y+.84,h-.55,entry]
        })
        wall(r,i,h,j?0xb7b1a7:0x8c8983,spans,y)
      })
    }
    shop.extrude('concrete',r,24.4,.6,0x63696a,'roof')
  }
  {
    // 1070: darker south end both seasons. Single fall along the skew parcel.
    const r=rings[3],[a,b,c,d]=r.map((p,i)=>[...p,i===1||i===2?4.6:3.78])
    wall(r,0,3.78,grey);wall(r,1,4.6,grey,[[.23,.75,0,2.8,1]])
    wall(r,2,3.78,grey,[[.17,.38,1.5,2.55],[.56,.77,1.5,2.55]]);wall(r,3,3.78,grey)
    gable(a,b,3.78,b,grey);gable(c,d,3.78,c,grey)
    roof('metal',0x81817c,a,b,c);roof('metal',0x81817c,a,c,d)
  }
  {
    // 1166: low contrast across both axes. Blind split west edge at 1167.
    const r=rings[4]
    wall(r,0,6.1,brick);wall(r,4,6.1,brick)
    for(const y of [0,3.2]){
      const h=y?6.1:3.2
      wall(r,1,h,brick,[[.06,.29,y+.75,y+2.35],[.39,.61,y?4:0,y+2.57,!y],[.71,.94,y+.75,y+2.35]],y)
      wall(r,2,h,brick,[[.13,.34,y+1,y+2.4],[.62,.83,y+1,y+2.4]],y)
      wall(r,3,h,brick,[[.12,.42,y+1.5,y+2.38],[.58,.88,y+1.5,y+2.38]],y)
    }
    shop.extrude('concrete',r,6.1,.3,0x918c84,'roof')
  }
  {
    // 1190: summer foliage, winter north/south break 158→96.
    const r=rings[5],[a,b,c,d]=r.map(p=>[...p,3.48]),l=mix(b,c,.41,4.6),u=mix(a,d,.41,4.6)
    wall(r,0,3.48,grey,[[.06,.24,1,2.46],[.31,.48,1,2.46],[.54,.68,0,2.65,1],[.75,.94,1,2.46]])
    wall(r,1,3.48,grey);wall(r,2,3.48,grey,[[.21,.39,1.55,2.4],[.61,.79,1.55,2.4]]);wall(r,3,3.48,grey)
    gable(b,c,3.48,l,grey);gable(d,a,3.48,u,grey)
    roof('panTiles',0x96968c,a,b,l,u);roof('panTiles',0x676b69,u,l,c,d)
  }
  {
    // 1226: south fifth darkens in both passes. Short rear lean-to.
    const r=rings[6],[a,b,c,d]=r.map((p,i)=>[...p,i<2?4.6:3.74]),l=mix(b,c,.74,4.6),u=mix(a,d,.74,4.6)
    wall(r,0,4.6,brick,[[.1,.52,.9,2.7],[.64,.9,0,2.8,1]])
    wall(r,1,3.74,brick);wall(r,2,3.74,grey,[[.29,.7,1.8,2.5]]);wall(r,3,3.74,brick)
    shop.face('hutongBrick',[[...r[1],3.74],c,l,b],brick)
    shop.face('hutongBrick',[d,[...r[0],3.74],a,u],brick)
    roof('concrete',0x89857e,a,b,l,u);roof('metal',0x71726d,u,l,c);roof('metal',0x71726d,u,c,d)
  }
  {
    // 1238: eastward rise in brightness in both seasons, not a clear
    // transverse ridge. Divide the long deck at the observed tonal change.
    const r=rings[7],[a,b,c,d]=r.map(p=>[...p,5.5]),l=mix(a,d,.58,5.5),u=mix(b,c,.58,5.5)
    wall(r,0,5.5,grey,[[.22,.76,2.85,4.4]])
    wall(r,1,5.5,grey,[[.05,.21,.8,3.5],[.26,.42,.8,3.5],[.47,.56,0,3.5,1],[.63,.95,1.2,4.2]])
    wall(r,2,5.5,grey,[[.14,.38,1.4,4.2],[.62,.86,1.4,4.2]])
    wall(r,3,5.5,grey,[[.1,.39,3,4.3],[.62,.89,3,4.3]])
    roof('concrete',0x807c76,a,b,u,l);roof('metal',0x99958e,l,u,c,d)
  }
  {
    // 1250: nearly square, weak winter contrast; low four-way fall inferred.
    const r=rings[8],peak=mix(r[0],r[2],.5,4.6)
    wall(r,0,3.65,brick,[[.19,.44,.98,2.58],[.56,.81,.98,2.58]])
    wall(r,1,3.65,brick,[[.32,.67,.94,2.65]]);wall(r,2,3.65,brick)
    wall(r,3,3.65,brick,[[.08,.35,1,2.6],[.41,.59,0,2.8,1],[.65,.92,1,2.6]])
    r.forEach((p,i)=>roof('panTiles',[0x88867e,0x828079,0x72726e,0x797973][i],[...p,3.65],[...r[(i+1)%4],3.65],peak))
  }
}
