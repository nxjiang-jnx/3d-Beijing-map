// 金宝街：源面号而非 plans 序号。十面均为单外环、无内孔；378 两处退界不补齐。
// h 本身为估高。六月/十二月中值只校正调查底色，不足以定位屋脊；
// 以下分体、坡折、材料、层数、临街方向和门窗均为推算，不是实测立面。
export const ids=[356,378,385,404,416,1050,1173,1230,434,1240]
const brick=0xaaa397, stone=0xcac3b6, iron=0x545b5a
const at=([x,z],y)=>[x,z,y]
const along=([x,z],[u,v],t,y)=>[x+(u-x)*t,z+(v-z)*t,y]
function finish({rgb,seasons:[summer,winter]}){
  return rgb.reduce((n,c,i)=>256*n+Math.round(.7*c+.2*summer[i]+.1*winter[i]),0)
}
// Single vertical panel, endpoints in metres along a clockwise source edge.
function panel(s,a,b,x,w,y,h,m,c,d=.012){
  const u=b[0]-a[0],v=b[1]-a[1],l=Math.hypot(u,v)
  const p=t=>[a[0]+(u*t-v*d)/l,a[1]+(v*t+u*d)/l,y]
  s.band(m,p(x-w/2),p(x+w/2),h,c,'building',w,h)
}
function light(s,a,b,x,w,y,h){
  panel(s,a,b,x,w+.12,y-.06,h+.12,'plain',stone)
  panel(s,a,b,x,w,y,h,'glass',y<.3?0x303c40:0x47585f,.024)
  panel(s,a,b,x,.055,y,h,'metal',iron,.035)
}
function wall(s,a,b,top,c=brick,base=.06,m='hutongBrick'){
  const l=Math.hypot(b[0]-a[0],b[1]-a[1])
  s.band(m,at(a,base),at(b,base),top-base,c,'building',l,top-base)
}
function plane(s,m,c,...pts){
  const [a,b]=pts,dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)
  s.face(m,pts,c,'roof',pts.map(([x,z,y])=>[
    ((x-a[0])*dx+(z-a[1])*dz)/l,Math.hypot(((x-a[0])*dz-(z-a[1])*dx)/l,y-a[2])]))
}

export function replace(s,row){
  if(!ids.includes(row.index))return false
  const {ring,h}=row,[a,b,c,d]=ring,tone=finish(row)
  switch(row.index){
    case 356:{
      // commercial：南面连续铺窗，两处通高门厅；顶层两端留露台。
      const y=h-3.35
      ring.forEach((p,i)=>wall(s,p,ring[(i+1)%4],y,stone,.06,'concrete'))
      const l=along(a,b,.09,y),r=along(a,b,.84,y),u=along(d,c,.84,y),v=along(d,c,.09,y)
      s.cap('concrete',[a,l,v,d],y,tone);s.cap('concrete',[r,b,c,u],y,tone)
      const top=[l,r,u,v]
      top.forEach((p,i)=>wall(s,p,top[(i+1)%4],h,iron,y,'metal'))
      s.cap('metal',top,h,tone)
      for(let i=0;i<12;i++)light(s,l,r,2+i*4,3.46,y+.67,1.95)
      for(let i=0;i<16;i++){
        const x=2.01+i*4.02,entry=i===3||i===12
        light(s,a,b,x,entry?2.92:3.62,entry?.13:.52,entry?3.98:3.06)
        for(let j=0;j<4;j++){
          light(s,a,b,x,3.28,5.42+j*4,2.46)
          light(s,c,d,x,2.32,5.7+j*4,1.91)
        }
      }
      for(const x of [2.7,6,9.3])light(s,b,c,x,2.76,.45,3.25)
      break
    }
    case 378:{
      // 东翼沿凹角降一层，北段 g-h 与 379 共墙。
      const [, , , ,e,f,g,k,n,o,p]=ring,q=[f[0],k[1]],low=h-3.1
      const main=[a,b,c,d,e,f,q,o,p],wing=[f,g,k,n,q]
      main.forEach((v,i)=>wall(s,v,main[(i+1)%9],h,0xb9aea3,v===f?low:.06,'concrete'))
      wall(s,f,g,low);wall(s,g,k,low);wall(s,k,n,low);wall(s,n,q,low)
      s.cap('concrete',main,h,tone);s.cap('metal',wing,low,tone)
      light(s,b,c,2.5,3.3,.16,3.12)
      for(let j=0;j<3;j++){
        for(const x of [2,5,10,13,18,21])light(s,c,d,x,2.2,1+j*3.7,1.95)
        for(const x of [4,10,16,22])light(s,a,b,x,3.95,1.28+j*3.7,1.55)
      }
      panel(s,f,g,4,5.3,.12,3.42,'metal',iron)
      light(s,f,g,10.35,1.6,.16,2.6);light(s,f,g,6.8,10.7,5.32,1.42)
      break
    }
    case 385:{
      // 西侧贴 384，高墙向东泄水。
      const y=h-1.12
      wall(s,b,c,h);wall(s,d,a,y);wall(s,a,b,y);wall(s,c,d,y)
      s.face('hutongBrick',[at(a,y),at(b,y),at(b,h)],brick)
      s.face('hutongBrick',[at(c,y),at(d,y),at(c,h)],brick)
      plane(s,'panTiles',tone,at(a,y),at(b,h),at(c,h),at(d,y))
      light(s,c,d,1.35,1.42,.14,2.45);light(s,c,d,3.96,2.36,1.03,1.53)
      light(s,d,a,3.28,3.73,2.34,.59)
      break
    }
    case 404:{
      // 深灰小方房：偏北攒尖，南面宽门配双侧窄亮。
      const y=h-1.57,peak=along(along(a,b,.5),along(d,c,.5),.56,h)
      ring.forEach((p,i)=>{
        const q=ring[(i+1)%4]
        wall(s,p,q,y,0x97938b);plane(s,'panTiles',tone,at(p,y),at(q,y),peak)
      })
      panel(s,a,b,3.2,2.78,.1,2.56,'metal',iron)
      for(const x of [1.12,5.28])light(s,a,b,x,.82,.66,1.87)
      break
    }
    case 416:{
      const y=h-1.28,w=along(b,c,.5,h),e=along(d,a,.5,h)
      ring.forEach((p,i)=>wall(s,p,ring[(i+1)%4],y))
      s.face('hutongBrick',[at(b,y),at(c,y),w],brick)
      s.face('hutongBrick',[at(d,y),at(a,y),e],brick)
      plane(s,'panTiles',tone,at(a,y),at(b,y),w,e)
      plane(s,'panTiles',tone,at(c,y),at(d,y),e,w)
      light(s,c,d,4.3,1.72,.15,2.62)
      for(const x of [1.65,6.95]){
        light(s,c,d,x,2.42,.72,2.05)
        panel(s,c,d,x,2.42,2.24,.07,'metal',iron,.04)
      }
      break
    }
    case 1050:{
      // 斜置浅色屋面，中间抬高采光带。
      const y=h-.85,front=along(a,d,.36,y),back=along(a,d,.63,y)
      const east=along(b,c,.36,y),far=along(b,c,.63,y)
      ring.forEach((p,i)=>wall(s,p,ring[(i+1)%4],y,stone,.06,'concrete'))
      s.cap('metal',[a,b,east,front],y,tone);s.cap('metal',[back,far,c,d],y,tone)
      const strip=[front,east,far,back]
      strip.forEach((p,i)=>wall(s,p,strip[(i+1)%4],h,iron,y,'metal'))
      s.cap('metal',strip,h,tone)
      for(const x of [1.6,4.8,8])light(s,front,east,x,2.84,y+.16,.51)
      light(s,a,b,3.35,5.76,.44,2.74);light(s,a,b,7.88,1.94,.13,3.05)
      break
    }
    case 1173:{
      // 窄长瓦房，西山墙、东收斜脊。
      const y=h-1.06,w=along(c,d,.54,h),e=along(w,along(b,a,.54),.78,h)
      ring.forEach((p,i)=>wall(s,p,ring[(i+1)%4],y,0x9c988d))
      s.face('hutongBrick',[at(c,y),at(d,y),w],brick)
      plane(s,'panTiles',tone,at(d,y),at(a,y),e,w)
      plane(s,'panTiles',tone,at(a,y),at(b,y),e)
      plane(s,'panTiles',tone,at(b,y),at(c,y),w,e)
      for(const x of [1.48,4.16])light(s,d,a,x,2.06,1.14,1.46)
      panel(s,d,a,7.36,2.93,.08,2.77,'hutongBrick',0x746c60)
      light(s,d,a,7.36,1.49,.15,2.36)
      break
    }
    case 1230:{
      // 斜巷长条，低西间接高东间，分缝落在门侧。
      const y=h-.69,p=along(b,c,.32,y),q=along(a,d,.32,y)
      wall(s,a,b,y);wall(s,b,p,y);wall(s,q,a,y)
      wall(s,p,c,h,stone);wall(s,c,d,h,stone);wall(s,d,q,h,stone);wall(s,q,p,h,stone,y)
      s.cap('concrete',[a,b,p,q],y,tone);s.cap('metal',[p,c,d,q],h,tone)
      light(s,b,p,1.82,2.55,.14,2.97)
      for(const x of [1.27,3.93,6.59])light(s,p,c,x,2.17,.8,2.21)
      panel(s,p,c,3.93,7.34,3.38,.48,'glass',0x637072)
      break
    }
    case 434:{
      // toilets：东墙 d-e 接 432，西侧双入口，屋顶纵向排气帽。
      const y=h-.68
      ring.forEach((p,i)=>wall(s,p,ring[(i+1)%5],y,stone,.06,'concrete'))
      const vent=[[1905.1,-496.6],[1903.8,-496.6],[1903.8,-495.3],[1905.1,-495.3]]
      s.cap('concrete',ring,y,tone,'roof',[vent])
      vent.forEach((p,i)=>wall(s,p,vent[(i+1)%4],h,iron,y,'metal'))
      s.cap('metal',vent,h,tone)
      for(const x of [1.46,4.54])panel(s,b,c,x,1.47,.1,2.47,'plain',0x404647)
      for(const x of [1.86,5.54])light(s,c,d,x,2.58,2.42,.62)
      break
    }
    case 1240:{
      // 两片内排水折板，东面高窗，南面偏西入口。
      const y=h-.66,n=along(b,c,.61,y),v=along(a,d,.61,y)
      wall(s,a,b,h,stone);wall(s,c,d,h,stone);wall(s,b,c,y);wall(s,d,a,y)
      for(const [p,q,r] of [[b,n,c],[d,v,a]]){
        s.face('concrete',[at(p,y),q,at(p,h)],stone)
        s.face('concrete',[q,at(r,y),at(r,h)],stone)
      }
      plane(s,'metal',tone,at(a,h),at(b,h),n,v)
      plane(s,'metal',tone,at(c,h),at(d,h),v,n)
      light(s,d,a,1.17,1.38,.16,2.7);light(s,d,a,4.13,3.24,1.36,1.47)
      for(const x of [1.52,2.94,4.36])light(s,a,b,x,.71,2.01,1.35)
      break
    }
  }
  return true
}
