// gardens7/1_-1 原分米环（14 面均无孔）。© OpenStreetMap contributors.
// mask 164 未关联 - 22 条 fieldNote = 142；本余数组排除 1264，1130 不动。
// 1024m 格夏/冬正射按原面分段取样，1132 跨东格。仅明暗与色调作参考，
// 季节阴影、树冠和投影位移不支持量脊高；坡形、材质、层数和门窗均为推断。
const sites=[
 [352,null,'同福夹道西长屋',43,91,15983,-4597,16047,-4598,16040,-4783,15977,-4781],
 [376,1355304180,'西向商业翼楼',62,267,17274,-4363,17275,-4136,17385,-4139,17384,-4364],
 [388,1353276811,'本司胡同夹屋',26,179,18692,-4892,18609,-4891,18608,-4882,18609,-4828,18693,-4830],
 [400,1353433780,'内务部街北院正房',31,8,18317,-4420,18203,-4419,18204,-4314,18318,-4315],
 [424,null,'本司胡同南窄棚',20,355,18943,-4776,19019,-4779,19018,-4797,18942,-4793],
 [448,1353433762,'本司胡同北沿小屋',24,3,18462,-5003,18378,-5003,18378,-4927,18462,-4927],
 [1060,null,'树下方屋（源面推定）',29,186,17905,-3087,17982,-3089,17981,-3189,17904,-3187],
 [1072,null,'内务部街斜院',28,188,18819,-3900,18806,-3796,18881,-3787,18893,-3891],
 [1132,null,'本司胡同东长房',46,11,20526,-5085,20304,-5080,20305,-5016,20527,-5021],
 [1168,null,'本司胡同北深院',37,356,19297,-4982,19445,-4986,19442,-5092,19294,-5088],
 [1180,1353573366,'本司胡同浅瓦房',28,174,19623,-4713,19516,-4713,19517,-4635,19623,-4636],
 [1192,1353842733,'东院折边小屋',21,198,20293,-4763,20225,-4762,20225,-4712,20255,-4711,20293,-4711],
 [1204,null,'内务部街北斜长屋',38,9,19830,-4359,19987,-4379,19980,-4432,19823,-4411],
 [1228,null,'内务部街南窄厢',24,122,19559,-3896,19604,-3897,19601,-3989,19558,-3989]
]
const geo=([x,z])=>[116.3908+x/85500,39.914-z/111034]
const rings={}
export const bounds=[],views={},modeled=[]
for(const [i,way,name,range,yaw,...dm] of sites){
  const key='ji4b'+i,r=rings[i]=Array.from({length:dm.length/2},(_,j)=>[dm[j*2]/10,dm[j*2+1]/10])
  bounds.push(r.map(geo))
  const centre=[0,1].map(k=>r.reduce((v,p)=>v+p[k],0)/r.length)
  views[key]=[name,'东城区','金宝街',...geo(centre),range,yaw,42,i===376?10:2]
  modeled.push([key,[way??`gardens7/1_-1/${i}`]])
}
const at=(a,b,t,h)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,h]
const up=(a,h)=>[a[0],a[1],h]
export function draw(shop){
  const tile=(colour,...points)=>shop.face('concrete',points,colour,'roof')
  const sheet=(colour,...points)=>shop.face('metal',points,colour,'roof')
  const end=(a,b,p,c)=>shop.face('hutongBrick',[a,b,p],c,'building')
  // 单墙按开口边界切分，窗洞向顺时针环内退；空白边不贴附构件。
  function wall(a,b,c,holes=[]){
    const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),h=Math.min(a[2],b[2])
    const p=(t,y,d=0)=>[a[0]+dx*t+dz*d/len,a[1]+dz*t-dx*d/len,y]
    const brick=(l,r,y,v)=>{if(v>y&&r>l)shop.band('hutongBrick',p(l,y),p(r,y),v-y,c,'building',(r-l)*len,v-y)}
    let x=0
    for(const [l,r,...levels] of holes){
      brick(x,l,0,h);let base=0
      for(let j=0;j<levels.length;j+=2){
        const y=levels[j],v=levels[j+1]
        brick(l,r,base,y)
        const frame=[[l,y],[r,y],[r,v],[l,v]]
        frame.forEach(([u,w],k)=>{
          const [t,z]=frame[(k+1)%4]
          shop.face('concrete',[p(u,w),p(t,z),p(t,z,.13),p(u,w,.13)],0xb4aa98,'building')
        })
        shop.band(y?'glass':'metal',p(l,y,.13),p(r,y,.13),v-y,y?0x4e6265:0x644735,'building',(r-l)*len,v-y)
        base=v
      }
      brick(l,r,base,h);x=r
    }
    brick(x,1,0,h)
    if(a[2]!==b[2])end(up(a,h),up(b,h),a[2]>h?a:b,c)
  }
  // 352 西暗东亮，两季一致；夹道侧分两组门窗，偏西纵脊。
  {
    const [a,b,c,d]=rings[352].map(p=>up(p,3.53)),s=at(a,b,.38,4.6),n=at(d,c,.38,4.6),k=0x958c7d
    wall(a,b,k,[[.38,.7,1.55,2.55]]);end(a,b,s,k)
    wall(b,c,k,[[.05,.16,1,2.5],[.2,.28,0,2.7],[.34,.45,1,2.5],[.59,.73,1.2,2.5],[.8,.9,0,2.6]])
    wall(c,d,k);end(c,d,n,k);wall(d,a,k)
    tile(0x626661,a,s,n,d);tile(0x797a70,s,b,c,n)
  }
  // 376 商业标注；355 包住三边。西壁六层，东侧较亮的平顶分带。
  {
    const [a,b,c,d]=rings[376].map(p=>up(p,21.1)),k=0xaaa69d
    const upper=[4.6,6.54,7.9,9.84,11.2,13.14,14.5,16.44,17.8,19.74]
    wall(a,b,k,[[.04,.16,.55,3.4,...upper],[.19,.31,.55,3.4,...upper],[.38,.6,0,3.6,...upper],[.67,.79,.55,3.4,...upper],[.82,.96,.55,3.4,...upper]])
    wall(b,c,k);wall(c,d,k);wall(d,a,k)
    const n=at(a,d,.71,21.1),s=at(b,c,.71,21.1)
    sheet(0x536260,a,b,s,n);tile(0x777e78,n,s,c,d)
  }
  // 388 两山贴邻，保留西北短折；西亮东暗，浅坡朝院。
  {
    const [a,b,c,d,e]=rings[388].map((p,i)=>up(p,[4.6,4.6,4.5,3.9,3.9][i])),k=0xa49886
    wall(a,b,k,[[.13,.32,0,2.72],[.47,.88,1.22,2.83]]);wall(b,c,k);wall(c,d,k)
    wall(d,e,k,[[.2,.42,1.6,2.5],[.56,.78,1.6,2.5]]);wall(e,a,k)
    const n=at(b,a,.42,4.6),s=at(d,e,.42,3.9)
    tile(0x80817a,b,c,n);tile(0x80817a,c,d,s);tile(0x80817a,c,s,n);tile(0x585f5b,n,s,e,a)
  }
  // 400 北贴398，西中段较亮；四坡短纵脊。
  {
    const [a,b,c,d]=rings[400].map(p=>up(p,3.42)),k=0xb1a393
    wall(a,b,k);wall(b,c,k);wall(c,d,k,[[.08,.29,1,2.56],[.39,.56,0,2.72],[.65,.93,1,2.56]])
    wall(d,a,k,[[.32,.46,1.8,2.63],[.54,.68,1.8,2.63]])
    const n=[1825.1,-439.3,4.6],s=[1825.15,-434.2,4.6]
    tile(0x847e78,a,b,n);tile(0x938a81,b,c,s,n);tile(0x87817b,c,d,s);tile(0x787571,d,a,n,s)
  }
  // 424 仅约1.75m宽，冬夏南北梯度相反，不能断定脊线；按窄平棚。
  {
    const [a,b,c,d]=rings[424].map(p=>up(p,4.6)),k=0x928c81
    wall(a,b,k,[[.08,.42,0,3.05],[.48,.92,0,3.05]]);wall(b,c,k);wall(c,d,k);wall(d,a,k)
    sheet(0x737773,a,b,c,d)
  }
  // 448 西邻449，本司胡同南向双扇门；北缘明暗反转，推断短后坡。
  {
    const [a,b,c,d]=rings[448].map(p=>up(p,3.26)),k=0x9c9385
    const l=at(b,c,.32,4.2),r=at(a,d,.32,4.2)
    wall(a,b,k);wall(b,c,k);end(b,c,l,k)
    wall(c,d,k,[[.08,.27,0,2.75],[.28,.47,0,2.75],[.61,.89,.87,2.45]])
    wall(d,a,k,[[.17,.31,1.5,2.4]]);end(d,a,r,k)
    tile(0x696f70,a,b,l,r);tile(0x82817b,l,c,d,r)
  }
  // 1060 survey 遮挡100%，夏绿冬暗且无OSM，独立屋面无法确认。
  // 只按登记方形体量与源高平封，不从树影推门窗、坡顶或用途。
  {
    const [a,b,c,d]=rings[1060].map(p=>up(p,4.2)),k=0x89877d
    wall(a,b,k);wall(b,c,k);wall(c,d,k);wall(d,a,k);tile(0x656966,a,b,c,d)
  }
  // 1072 斜轴，南三成两季均暗；北部缓坡接南短披。
  {
    const [a,b,c,d]=rings[1072].map(p=>up(p,3.7)),k=0xa39b8b
    const l=at(a,b,.68,4.6),r=at(d,c,.68,4.6)
    wall(a,b,k,[[.2,.48,1.3,2.6]]);end(a,b,l,k);wall(b,c,k)
    wall(c,d,k,[[.59,.78,1,2.6]]);end(c,d,r,k);wall(d,a,k,[[.13,.32,0,2.57],[.41,.8,.97,2.48]])
    tile(0x818078,a,l,r,d);sheet(0x585d57,l,b,c,r)
  }
  // 1132 长条东西向，冬季东端偏暗。西段高脊，东端收为斜山。
  {
    const [a,b,c,d]=rings[1132].map(p=>up(p,4.04)),k=0xb4a99a
    const l=at(b,c,.52,5.5),r=[2049.1,-505.1,5.5]
    wall(a,b,k,[[.18,.32,2.2,3.3],[.62,.82,2.2,3.3]]);wall(b,c,k);end(b,c,l,k)
    wall(c,d,k,[[.04,.16,1,2.9],[.19,.3,1,2.9],[.36,.45,0,3.22],[.5,.63,1,2.9],[.67,.8,1,2.9],[.86,.95,0,2.64]])
    wall(d,a,k);tile(0x787975,a,b,l,r);tile(0x88837c,l,c,d,r);tile(0x686e6b,d,a,r)
  }
  // 1168 树影54%，南缘较亮，推断朝胡同宽前坡，东西留实墙。
  {
    const [a,b,c,d]=rings[1168].map(p=>up(p,3.96)),k=0x9a9081
    wall(a,b,k,[[.07,.22,.9,2.8],[.24,.39,.9,2.8],[.45,.55,0,3.1],[.61,.76,.9,2.8],[.78,.93,.9,2.8]])
    wall(b,c,k);wall(c,d,k,[[.41,.59,2.45,3.34]]);wall(d,a,k)
    const l=[1931.5,-504.9,5.5],r=[1942.4,-505.2,5.5]
    tile(0x787e77,a,b,r,l);tile(0x646d69,b,c,r);tile(0x565e5b,c,d,l,r);tile(0x606762,d,a,l)
  }
  // 1180 南贴1181，夏季南半亮、冬季北侧亮，横脊位置推断。
  {
    const [a,b,c,d]=rings[1180].map(p=>up(p,3.45)),k=0xb7aa9a
    const l=at(b,c,.49,4.6),r=at(a,d,.49,4.6)
    wall(a,b,k,[[.08,.23,1.05,2.47],[.28,.43,1.05,2.47],[.51,.66,1.05,2.47],[.75,.9,0,2.68]])
    wall(b,c,k,[[.28,.62,1.44,2.55]]);end(b,c,l,k);wall(c,d,k);wall(d,a,k);end(d,a,r,k)
    tile(0x89867e,a,b,l,r);tile(0xa39b90,l,c,d,r)
  }
  // 1192 南折边东段贴1195；两季西亮，中部暗，沿折点分板。
  {
    const [a,b,c,d,e]=rings[1192].map((p,i)=>up(p,i<2?4.6:4.03)),k=0xa69a8a
    const n=at(b,a,.44,4.6)
    wall(a,b,k,[[.14,.55,1.13,2.42]]);wall(b,c,k,[[.34,.67,0,2.54]])
    wall(c,d,k);wall(d,e,k);wall(e,a,k)
    sheet(0x969387,b,c,d,n);sheet(0x777773,n,d,e,a)
  }
  // 1204 顺斜巷，冬夏东西梯度互换，未见稳定分栋线；连续低折顶。
  {
    const [a,b,c,d]=rings[1204].map(p=>up(p,3.83)),k=0x978e80
    const l=at(a,d,.55,4.6),r=at(b,c,.55,4.6)
    wall(a,b,k,[[.05,.17,0,2.72],[.23,.44,1.16,2.6],[.49,.7,1.16,2.6],[.79,.94,0,2.72]])
    wall(b,c,k);end(b,c,r,k);wall(c,d,k,[[.26,.38,2.24,3.07],[.62,.74,2.24,3.07]])
    wall(d,a,k);end(d,a,l,k);sheet(0x797b76,a,b,r,l);sheet(0x696e69,l,r,c,d)
  }
  // 1228 两季中间偏东较亮，纵向双坡，北短边入户。
  {
    const [a,b,c,d]=rings[1228].map(p=>up(p,3.72)),k=0x9d9689
    const s=at(a,b,.59,4.6),n=at(d,c,.59,4.6)
    wall(a,b,k);end(a,b,s,k);wall(b,c,k,[[.12,.32,1.18,2.6],[.42,.62,1.18,2.6],[.72,.88,1.18,2.6]])
    wall(c,d,k,[[.3,.65,0,2.6]]);end(c,d,n,k);wall(d,a,k,[[.4,.6,2,2.8]])
    tile(0x717675,a,s,n,d);tile(0x838581,s,b,c,n)
  }
}
