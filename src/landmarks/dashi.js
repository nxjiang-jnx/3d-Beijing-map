import {masonry} from './drumMasonry.js'

// 大石碑胡同, OSM way 30766727. The frame follows the two legs at the bend.
// BJ-3 June/December 2025 show the break in the street alignment. The doors,
// high fanlights and tile courses are estimates from KartaView 1175255/1498
// and 1175305/1050. Retain surveyed buildings on both sides of the lane.
const grey=0x908984, plinth=0x66635f, coping=0x746e68
const tile=0x6d6967, dark=0x453e38, lacquer=0x72251c, granite=0xadaba4
const path=[[-221.3,-2726.8],[-170,-2698.3],[-156.8,-2684.4],[-149.1,-2674.2]]
const gap=2.58, thickness=.34

function entrance(shop,s,x,h,ornate){
  const {block,face,grid}=shop
  const n=s*gap
  const b=(key,col,u,v,y,w,d,t)=>block(key,col,x+u,n+s*v,y,w,d,t)
  // Threshold, recessed twin leaves, timber lintel, jambs and two drum stones.
  b('stone',granite,0,-.04,.06,2.08,.84,.2)
  b('stone',0xa3a19a,0,-.09,.26,1.84,.58,.09)
  b('timber',dark,0,.32,.35,1.57,.09,2.19)
  for(const k of [-1,1]){
    b('brick',grey,k*.92,.14,.29,.26,.6,h-.29)
    b('stone',granite,k*.92,.08,.15,.32,.76,.36)
    b('timber',lacquer,k*.747,.016,.34,.117,.33,2.09)
    b('door',0x6e3024,k*.346,.17,.34,.683,.092,2.02)
    for(let i=1;i<=4;i++)b('timber',0x51261d,k*i*.136,.122,.35,.009,.012,2.01)
    b('timber',0x352f2a,k*.115,.109,1.23,.125,.035,.172)
    grid('timber',0x88724a,6,16,(i,j)=>{
      const a=i*Math.PI/8,v=j*Math.PI/3,r=.071+.011*Math.cos(v)
      return [[x+k*.115+r*Math.cos(a),n+s*(.07+.011*Math.sin(v)),1.232+r*Math.sin(a)],i/16,j/6]
    })
    for(const y of [.62,1.93])b('timber',0x372f28,k*.58,.115,y,.19,.024,.052)
  }
  b('timber',lacquer,0,.085,2.34,1.63,.46,.19)
  b('brick',grey,0,.15,2.53,1.59,.49,Math.max(.06,h-2.53))
  if(!ornate)return
  // A raised gable on each end of the gate. The narrow roof has its own
  // ridge running back into the courtyard, perpendicular to the street.
  const rise=.54, eave=h+.11
  for(const k of [-1,1]){
    const point=(u,v,y)=>[x+k*u,n+s*v,y]
    const surface=(u,v,lift=0)=>point(u,v,eave+rise*(1-u/1.25)+lift)
    face('brick',coping,[point(0,-.18,h),point(1.05,-.18,h),surface(1.05,-.18),surface(0,-.18)])
    face('tile',tile,[surface(0,-.37),surface(1.25,-.37),surface(1.25,1.1),surface(0,1.1)])
    for(let j=0;j<=8;j++){
      const v=-.37+j*.18
      grid('glaze',j?tile:coping,6,1,(i,q)=>{
        const a=q*Math.PI/6
        return [surface(i*1.25,v+.071*Math.cos(a),.085*Math.sin(a)),i,q/6]
      })
    }
    face('brick',grey,[surface(0,-.34,-.12),surface(1.25,-.34,-.12),surface(1.25,-.34),surface(0,-.34)])
  }
  b('brick',coping,0,.4,eave+rise,.2,1.66,.12)
}

function wall(shop,s,a,b,h,windows=[]){
  const {block,grid}=shop
  const n=gap*s, length=b-a, mid=(a+b)/2
  if(length<.035)return
  function solid(x0,x1,lo,hi){
    if(x1<=x0||hi<=lo)return
    block('wall',grey,(x0+x1)/2,n+s*thickness/2,lo,x1-x0,thickness,hi-lo)
  }
  block('brick',plinth,mid,n+s*.14,0,length,.44,.46)
  // Real punched openings with top-hung bars and a stone sill.
  let left=a
  for(const x of windows){
    if(x-.57<left||x+.57>b)continue
    const y=h-1.13
    solid(left,x-.57,.46,h)
    solid(x-.57,x+.57,.46,y)
    solid(x-.57,x+.57,y+.76,h)
    block('timber',0x253234,x,n+s*.2,y,1.14,.06,.76)
    for(const u of [-.55,0,.55])block('timber',dark,x+u,n+s*.042,y,.056,.12,.76)
    for(let k=-4;k<=4;k++)block('timber',0x393b37,x+k*.118,n-s*.096,y,.021,.025,.76)
    for(const z of [y,y+.7])block('timber',dark,x,n-s*.031,z,1.19,.16,.055)
    block('stone',granite,x,n,y-.079,1.23,.36,.079)
    left=x+.57
  }
  solid(left,b,.46,h)
  for(const [dy,d,t,col] of [[-.22,.417,.074,coping],[-.14,.51,.084,plinth],[-.056,.62,.085,grey]]){
    block('brick',col,mid,n+s*.14,h+dy,length,d,t)
  }
  // Separate concave pans and overlapping clay edges. Keep both courses away
  // from the lane centre. Tile joints follow the change in wall direction.
  const count=Math.ceil(length/.188)
  for(let i=0;i<count;i++){
    const pitch=length/count, x=a+(i+.5)*pitch
    const col=[0x655f5b,0x736e67,0x696865,0x767069][i%4]
    for(const k of [-1,1]){
      grid('glaze',col,6,1,(j,q)=>{
        const u=q/6,v=(u-.5)*pitch
        return [[x+v,n+s*(.15+k*(.40-.4*j)),h+.052+j*.157+.051*(2*u-1)**2],j,u]
      })
      grid('glaze',tile,5,1,(j,q)=>{
        const t=q*Math.PI/5
        return [[x+pitch*.5+.033*Math.cos(t),n+s*(.15+k*(.42-.42*j)),h+.097+.153*j+.033*Math.sin(t)],j,q/5]
      })
    }
  }
  block('brick',coping,mid,n+s*.15,h+.19,length,.185,.103)
}

function leg(shop,start,end,first,last){
  const [x,z]=path[start],[X,Z]=path[end]
  shop.frame(x,z,-Math.atan2(Z-z,X-x))
  for(const k of [-1,1]){
    const a=first-k*(start===1?.39:-.13),b=last+k*(start===0?.39:-.13)
    shop.block('paving',0xccc7b9,(a+b)/2,k*2.48,.082,b-a,.74,.154)
    for(let i=0;i<(b-a)/3-1;i++){
      shop.block('stone',0xb0ada5,a+i*3+1.5,k*2.17,.236,2.985,.082,.019)
    }
  }
}

export function buildDashi(ctx){
  const shop=masonry(ctx)
  leg(shop,0,1,18.7,58.68)
  const L=Math.hypot(51.3,28.5)
  // A south-facing high wall, then the lower grey brick run in the photo.
  wall(shop,1,18.7,29,2.83,[21.5,23.7])
  wall(shop,1,29,41.98,3.79)
  entrance(shop,1,43.03,3.79,false)
  wall(shop,1,44.08,47.2,3.79)
  wall(shop,1,47.2,L+.48,2.88,[48.9,51.15,53.4,57.3])
  wall(shop,-1,20.4,34.3,2.59)
  wall(shop,-1,34.3,49.18,2.7)
  entrance(shop,-1,50.23,2.87,true)
  wall(shop,-1,51.28,L-.37,2.7)
  // South compound. Ridge and two pitches visible through the winter canopy.
  const {block,face,grid}=shop
  block('brick',grey,52.4,-5.16,.06,8.9,4.06,3.22)
  for(const k of [-1,1]){
    for(const x of [47.95,56.85])face('brick',grey,[[x,-5.16,3.28],[x,-5.16+k*2.03,3.28],[x,-5.16,4.45]])
    grid('tile',tile,4,4,(i,j)=>{
      const u=j/4
      return [[47.92+2.24*i,-5.16+k*2.34*u,4.45-1.23*u-.34*u*(1-u)],i*2.24,2.7*u]
    })
    for(let i=0;i<48;i++){
      grid('glaze',0x56504b,4,4,(p,q)=>{
        const t=p/4,v=q*Math.PI/4
        return [[47.971+i*.188+.042*Math.cos(v),-5.16+k*2.34*t,4.45-1.23*t-.34*t*(1-t)+.044*Math.sin(v)],p/4,q/4]
      })
    }
  }
  block('brick',dark,52.4,-5.16,4.41,9.09,.29,.27)
  leg(shop,1,2,0,19.16)
  wall(shop,1,-.44,5,2.88,[1.3,3.65])
  entrance(shop,1,6.05,2.78,false)
  wall(shop,1,7.1,18.97,3.26)
  wall(shop,-1,.36,7.8,2.82)
  wall(shop,-1,7.8,19.42,2.69,[14.8,16.87])
  leg(shop,2,3,0,10)
  wall(shop,1,.095,9.9,2.8)
  wall(shop,-1,-.125,9.9,2.6)
  shop.finish()
  for(const m of ctx.group.children)m.name=m.name.replace('钟鼓楼','大石碑胡同')
}
