import {frame} from './palaceCining.js'
import {laneSurvey,returns,shadedCourts} from './westStageLanes.js'

// Grey bonded brick, folded eaves, replacements with sheet roofs, and
// small timber doors follow public views of 东绒线胡同. No interiors.
// https://xinwen.bjd.com.cn/content/s6a4b177ae4b03fa51a80f0ee.html
// https://zh.wikipedia.org/wiki/东绒线胡同
// https://www.sohu.com/a/773710621_121124760
const B='building',R='roof',W='wall',N=Math.PI
const timber=0x634437,stone=0x99938b
function windowBay(f,x,n,w,z,h,entry,light){
  const floor=z+(entry?.121:.839),high=z+h-.417
  const width=Math.min(w*.712,entry?1.922:2.638)
  const y=n-.041,c=light?0xe2dcd1:timber
  f.band(entry?'door':'plain',[x-width/2,y,floor],[x+width/2,y,floor],high-floor,entry?0x975f45:0x45545b,B)
  if(!light&&!entry)f.band('lattice',[x-width/2,y-.019,floor+.148],[x+width/2,y-.019,floor+.148],high-floor-.261,0xa5907c,B,2)
  for(const k of [-1,0,1]){
    const u=x+width*.5*k
    f.band('plain',[u-.046,y-.041,floor],[u+.046,y-.041,floor],high-floor,c,B)
  }
  for(const v of [floor-.07,high-.332,high])f.band('plain',[x-width/2-.07,y-.07,v],[x+width/2+.07,y-.07,v],.093,c,B)
  if(entry){
    f.block('slab',x,y-.233,.087,width+.218,.574,.171,0xb5aea3,B)
    if(light)f.block('plain',x,y-.274,high+.031,width+.278,.611,.106,stone,B)
  }
}

export function dwelling(shop,[id,x,n,w,d,a,H,profile,tileTint]){
  const f=frame(shop,x,n,a),pitch=profile>0&&profile!==4
  const lift=pitch?Math.min(d*(profile===3?.179:.215),H*.324):.284
  const eave=H-lift,A=w/2-.126,D=d/2-(pitch?.314:.122)
  const paint=profile===3?0xc2aa91:profile===4?0xd4cbba:id%2?0xa4a6a3:0xb6b4ae
  f.block('base',0,0,.054,A*2,D*2,.367,stone,W,1.531)
  for(const k of [-1,1]){
    const wall=(p,q)=>f.quad('path',[[...p,.421],[...q,.421],[...q,eave],[...p,eave]],
      paint,W,Math.hypot(p[0]-q[0],p[1]-q[1])/.383,(eave-.421)/.115)
    wall([-A,k*D],[A,k*D])
    wall([k*A,-D],[k*A,D])
    f.band('plain',[-A,k*(D+.012),eave-.251],[A,k*(D+.012),eave-.251],.251,pitch?timber:stone,W)
  }
  const count=Math.max(1,Math.round(w/(pitch?3.499:3.051)))
  const gate=count>4?1:Math.floor((count-1)/2)
  for(let j=0;j<count;j++)windowBay(f,(j+.5-count*.5)*2*A/count,-D,2*A/count,.125,eave-.237,j===gate,!pitch)
  if(!pitch){
    f.block('slab',0,0,eave,w,d,.148,profile===4?0xe3ddd1:0xbcb9af,R,2.547)
    for(const k of [-1,1])f.block('plain',k*(w/2-.066),0,eave+.148,.128,d,.136,0xa09a8f,R)
    f.block('plain',0,d/2-.072,eave+.148,w-.262,.131,.136,0xa09a8f,R)
    return
  }
  const tint=tileTint??(profile===3?0xad7154:profile===1?0x5c6061:0x787772)
  for(const k of [-1,1]){
    const roofPoint=(s,t)=>[s*w/2,k*d/2*(1-t),eave+lift*(.713*t+.287*t*t)]
    for(let j=0;j<3;j++){
      const t=j/3,u=(j+1)/3
      f.quad('liuli',[roofPoint(-1,t),roofPoint(1,t),roofPoint(1,u),roofPoint(-1,u)],tint,R,w/2.613,d/5.047,0,t*d/1.682)
    }
    f.face('plain',[[k*A,-d/2,eave],[k*A,d/2,eave],[k*A,0,H]],0x8c8b85,W)
    f.band('plain',[-w/2,k*d/2,eave-.132],[w/2,k*d/2,eave-.132],.154,0x504f4a,R)
    for(const edge of [-1,1])f.band('plain',roofPoint(edge,0),roofPoint(edge,1),.096,tint,R)
  }
  f.block('plain',0,0,H-.071,w+.204,.238,.169,0x5e5e57,R)
}

export function folded(shop,[id,H,levels,ring]){
  let area=0
  for(let j=0;j<ring.length;j++){
    const [x,n]=ring[j],[u,v]=ring[(j+1)%ring.length]
    area+=x*v-n*u
  }
  const eave=H-.241
  shop.wall('base',ring,.066,eave-.066,id%2?0xbab5aa:0xacaaa4,W,2.117)
  shop.horizontal('slab',ring,eave,id===623?0xa4a19a:0xbebbae,R,2.668)
  let longest=0,door=0
  const edges=ring.map(([x,n],j)=>{
    const [u,v]=ring[(j+1)%ring.length],len=Math.hypot(u-x,v-n)
    if(len>longest){longest=len;door=j}
    return [(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x)+(area>0?0:N),len]
  })
  for(const [j,[x,n,a,len]] of edges.entries()){
    if(len<.05)continue
    const f=frame(shop,x,n,a)
    f.block('plain',0,.022,eave-.139,len+.069,.219,.382,0x9e998d,R)
    if(len<2.232)continue
    const count=Math.max(1,Math.round(len/3.129))
    for(let s=0;s<levels;s++)for(let i=0;i<count;i++)
      windowBay(f,(i+.5-count/2)*len/count,0,len/count,.126+s*(eave-.196)/levels,
        (eave-.19)/levels,!s&&j===door&&i===Math.floor(count/2),true)
  }
}

export function hutong(shop){
  for(const row of laneSurvey)dwelling(shop,row)
  for(const row of returns)folded(shop,row)
  const trees=[]
  for(const [id,x,n,w,d,a] of shadedCourts){
    if(id===1086)continue // Inside the paved southern basketball sideline.
    const g=frame(shop,x,n,a)
    g.block('grass',0,0,.128,w,d,0,0xc4d4ab,'green')
    const count=w>12?2:1
    for(let j=0;j<count;j++){
      const t=(j+.5-count/2)*w/count
      trees.push([x+t*Math.cos(a),n+t*Math.sin(a),8.171+id%6*.521,Math.min(5.074,d*.716)])
    }
  }
  return trees
}
