import {balustrade} from './palaceCourts.js'
import {imperialHall} from './palaceRoofs.js'

// 故宫博物院《交泰殿》后三宫条载台高 2 m。《乾清宫》列月台、四座香炉和甬路。
// https://www.dpm.org.cn/explore/building/236467.html
// https://www.dpm.org.cn/explore/building/236472.html
// https://zh.wikipedia.org/wiki/交泰殿  两侧各两排五间小房，东西对出踏跺。
// The stair landings and breaks in the parapet follow the individual way
// footprints in palace.json. Projecting edges and riser counts are estimated.
const deck=2
const light=0xe9e2d7

export function innerDeck(shop,ways,roof){
  const {block,quad,drum,band,horizontal,wall}=shop
  const omit=[638981206,638981215,638981227,638981228,638981253,638981254,
    639012159,639012166,639012152,639012153]
  function base(p){
    wall('base',p,0,deck-.19,0xded6c9,'building',3)
    wall('slab',p,deck-.19,.19,light,'building',1.4)
    horizontal('path',p,deck,light,'building',1.4,1.13)
  }
  const rail=(x,n,u,v)=>balustrade(shop,[x,n,deck],[u,v,deck])
  const apron=[[-22,672.25],[24.7,672.25],[24.7,692],[30,692],[30,700.6],
    [27.85,700.6],[27.85,727.9],[-24,727.9],[-24,700.6],[-26.5,700.6],
    [-26.5,692],[-22,692]]
  base(apron)
  // Narrow middle span. The back walls of the low rooms are outside it.
  base([[-10.65,727.9],[14.05,727.9],[14.72,762.45],[27.83,762.45],
    [27.83,788.45],[24.35,788.45],[24.35,790.95],[-20.1,790.95],
    [-20.1,788.45],[-22.41,788.45],[-22.41,762.45],[-10.03,762.45]])
  const screen=(x,n,u,v)=>{
    const w=Math.abs(x-u)+.24,d=Math.abs(n-v)+.24
    for(const [mat,z,h,col,add] of [['base',0,.18,light,0],['panel',.18,.72,0xc7974c,0],
      ['ridge',.9,.13,0xffdb96,.16]]){
      block(mat,(x+u)/2,(n+v)/2,deck+z,w+add,d+add,h,col,'wall',1.12)
    }
  }
  for(const [x,n,u,v] of [[-10.5,728,-10.5,743],[-10.1,748,-10.1,762.45],
    [14.23,728,14.23,743.25],[14.54,748.24,14.54,762.45],
    [-22.3,762.55,-10.1,762.55],[14.54,762.55,27.7,762.55],
    [-20,790.81,-4.1,790.81],[7.1,790.81,24.25,790.81]])screen(x,n,u,v)
  function flight(x,n,u,v,width,rails=true){
    const run=Math.hypot(u-x,v-n),a=(u-x)/run,b=(v-n)/run,count=12
    const point=(i,k,y)=>[x+(u-x)*i/count+b*k*width/2,n+(v-n)*i/count-a*k*width/2,y]
    for(let i=0;i<count;i++){
      const h=.12+(deck-.12)*(i+1)/count
      const [X,N]=point(i+.5,0,h)
      const w=Math.abs(a)*run/count+Math.abs(b)*width,d=Math.abs(b)*run/count+Math.abs(a)*width
      block('base',X,N,0,w,d,h-.065,0xd8cfc2,'building',1.7)
      block('slab',X,N,h-.065,w,d,.065,light,'building',1.24)
    }
    if(rails)for(const k of [-1,1])balustrade(shop,point(0,k,.15),point(count,k,deck))
  }
  // Qianqing: south stairs 638981290/291 and transverse flights 292/293.
  flight(-7.55,663.52,-7.55,672.25,4.75)
  flight(10.02,663.15,10.02,672.25,4.74)
  flight(-30.08,682.78,-22,682.78,4.64)
  flight(30.86,682.36,24.7,682.36,4.21)
  for(const [l,r] of [[-22,-9.925],[-5.175,-2.64],[5.74,7.65],[12.39,24.7]])rail(l,672.25,r,672.25)
  for(const [x,n,d] of [[-22,682.78,2.32],[24.7,682.36,2.105]]){
    rail(x,672.25,x,n-d)
    rail(x,n+d,x,692)
  }
  // 638807607 and 638807694 describe the same elevated walk.
  for(const k of [-1,1]){
    const a=[.61+k*4.19,617.4,1.5],b=[1.55+k*4.19,672.25,deck]
    quad('base',[[a[0],a[1],0],[b[0],b[1],0],b,a],light,'building',8)
    balustrade(shop,a,b)
  }
  quad('path',[[-3.58,617.4,1.5],[4.8,617.4,1.5],[5.74,672.25,deck],
    [-2.64,672.25,deck]],light,'building',6,49)
  for(const x of [-16,-5,8.1,19.1]){
    drum('base',x,684.8,deck,.82,.78,.25,light,'building',8)
    for(const [h,r,R,d] of [[.25,.55,.36,.3],[.55,.36,.71,.52],[1.07,.72,.66,.12],
      [1.19,.63,.19,.44],[1.63,.16,.08,.2]])drum('bronze',x,684.8,deck+h,r,R,d,0xf4c467,'building',12)
  }
  // Jiaotai side access and Kunning north stair.
  flight(-19.9,745.54,-10.33,745.54,4.61,false)
  flight(22.95,745.73,14.4,745.73,4.71,false)
  flight(1.48,801.42,1.48,790.95,11.23,false)
  for(const x of [-.38,3.34])balustrade(shop,[x,801.42,.14],[x,790.95,deck])
  for(const id of omit.slice(0,4)){
    const q=ways.get(id)
    if(!q)continue
    const k=Math.sign(q.x),w=q.w-.26,d=q.d-.45,front=q.x+k*(w/2+.02)
    block('base',q.x,q.n,.09,w+.18,d+.18,.27,light,'building',1.4)
    block('plaster',q.x,q.n,.36,w,d,1.96,0xd49d92,'building')
    for(let i=0;i<=5;i++){
      const n=q.n+d*(i/5-.5)
      drum('column',front,n,.34,.095,.086,1.98,0xbf7b65,'building',8)
      if(i===5)continue
      const z=i===2?.36:.96
      band(i===2?'door':'lattice',[front,n+.14,z],[front,n+d/5-.14,z],
        2.08-z,0xd0a898,'building',i===2?2:3)
    }
    block('tie',front,q.n,2.08,.26,d+.26,.27,0xede3cc,'building',2.8)
    roof(q.x,q.n,w+.61,d+.36,2.43,.96,0xc28232)
    block('ridge',q.x,q.n,3.35,.2,d-w*.68,.19,0xf7cc85,'roof',1.2)
  }
  // The two U-shaped enclosures around the side halls have open courts.
  // Their bounding rectangles would introduce spurious roofs over the halls.
  for(const id of omit.slice(4)){
    const q=ways.get(id)
    if(!q)continue
    const h=Number(q.t.height)
    wall('plaster',q.p,0,h-.18,0xd19f93,'wall')
    wall('tie',q.p,h-.18,.22,0xe2cfae,'wall',2.6)
    horizontal('glaze',q.p,h+.04,0xe3c593,'roof',1.3)
  }
  imperialHall(shop,1.92,707.58,52,28,deck,21.15,'qianqing')
  imperialHall(shop,1.7,744.75,22,22,deck,13,'jiaotai')
  imperialHall(shop,2.72,776.81,50,24,deck,16.4,'kunning')
  return omit
}
