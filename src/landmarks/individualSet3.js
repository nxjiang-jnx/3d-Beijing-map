// 金宝街：沿用源外环和估高 h。双季亮度仅校正屋面明度，冬季暗部可能为投影。
// 分段、坡向、层数、材质及开口均为推算；邻接以同批源面为准，非实测立面。
export const ids=[360,372,395,405,420,1053,1177,1232,444,353]
const ash=0xa69f93, lime=0xc8c3b6, steel=0x515958
const up=([x,z],y)=>[x,z,y]
const cut=([x,z],[u,v],t,y)=>[x+t*(u-x),z+t*(v-z),y]
function finish({rgb,seasons:[jun,dec]}){
  const L=([r,g,b])=>.299*r+.587*g+.114*b
  const delta=.24*(L(jun)-L(rgb))+.12*(L(dec)-L(rgb))
  return rgb.reduce((n,v)=>256*n+Math.round(v+delta),0)
}
function wall(s,a,b,y,color=ash,base=.06,m='hutongBrick'){
  s.band(m,up(a,base),up(b,base),y-base,color,'building',Math.hypot(a[0]-b[0],a[1]-b[1]),y-base)
}
function pane(s,a,b,x,w,y,h,m='glass',color=0x425357,d=.018){
  const u=b[0]-a[0],v=b[1]-a[1],l=Math.hypot(u,v)
  const p=t=>[a[0]+(t*u-d*v)/l,a[1]+(t*v+d*u)/l,y]
  s.band(m,p(x-w/2),p(x+w/2),h,color,'building',w,h)
}
function sash(s,a,b,x,w,y,h){
  pane(s,a,b,x,w+.12,y-.06,h+.12,'plain',lime,.01)
  pane(s,a,b,x,w,y,h)
  pane(s,a,b,x,.065,y,h,'metal',steel,.03)
}
function slope(s,m,color,...pts){
  const [[x,z,y],[u,v]]=pts,l=Math.hypot(u-x,v-z)
  s.face(m,pts,color,'roof',pts.map(([a,b,h])=>[
    ((a-x)*(u-x)+(b-z)*(v-z))/l,Math.hypot(((a-x)*(v-z)-(b-z)*(u-x))/l,h-y)]))
}
export function replace(shop,row){
  if(!ids.includes(row.index))return false
  const s=shop,{ring,h}=row,[a,b,c,d,e,f]=ring,tone=finish(row)
  switch(row.index){
    case 360:{
      // 西距 359 约 2.8m，首层留实墙。六层，北端偏西梯间出屋面。
      const y=h-2.35,core=[[1670.5,-505.8],[1674.6,-505.8],[1674.6,-511.4],[1670.5,-511.4]]
      ring.forEach((p,i)=>wall(s,p,ring[(i+1)%4],y,lime,.06,'concrete'))
      s.cap('concrete',ring,y,tone,'roof',[core])
      core.forEach((p,i)=>wall(s,p,core[(i+1)%4],h,steel,y,'metal'))
      s.cap('metal',core,h,tone)
      pane(s,a,b,4.4,4.2,.09,3.48,'metal',steel)
      sash(s,a,b,4.4,3.52,.19,3.08)
      for(let j=0;j<6;j++){
        const sill=j?4.8+(j-1)*3.4:.54
        for(const x of [2,5.46,8.92,12.38,15.84,19.3])sash(s,b,c,x,2.73,sill,j?2.05:2.94)
        if(j){
          for(const x of [1.74,4.4,7.06])sash(s,a,b,x,2.09,sill,2.2)
          for(const x of [7.4,11.6,15.8,19.3])sash(s,d,a,x,1.73,sill+.3,1.53)
          pane(s,c,d,6.05,1.34,sill-.9,2.42)
        }
      }
      break
    }
    case 372:{
      // 双季均亮，南北两段浅色板屋面，中间压低为横向入口厅。
      const y=h-1.48,p=cut(a,d,.41,h),q=cut(b,c,.41,h),r=cut(a,d,.58,y),t=cut(b,c,.58,y)
      wall(s,a,b,h,lime);wall(s,b,q,h,lime);wall(s,q,p,h,steel,y,'metal');wall(s,p,a,h,lime)
      wall(s,q,t,y,steel);wall(s,r,p,y,steel)
      wall(s,r,t,h-.42,steel,y,'metal');wall(s,t,c,h-.42,lime);wall(s,c,d,h-.42,lime);wall(s,d,r,h-.42,lime)
      s.cap('metal',[a,b,q,p],h,tone);s.cap('concrete',[p,q,t,r],y,0x95988f);s.cap('metal',[r,t,c,d],h-.42,tone)
      for(const [u,v] of [[b,q],[t,c],[c,d],[d,r],[p,a]]){
        for(const x of [1.86,5.08,8.3,11.52]){
          sash(s,u,v,x,2.46,.79,2.56);sash(s,u,v,x,2.46,4.88,2.23)
        }
      }
      for(const [u,v] of [[q,t],[r,p]]){
        sash(s,u,v,2.72,4.36,.15,3.56);pane(s,u,v,2.72,4.48,3.96,2.9)
      }
      break
    }
    case 395:{
      // 小院短正脊，四坡落水，南偏东入户。
      const y=h-1.32,w=cut(cut(b,c,.49),cut(a,d,.49),.34,h),k=cut(b,c,.49,h),r=cut(k,cut(a,d,.49),.69,h)
      ring.forEach((p,i)=>wall(s,p,ring[(i+1)%4],y))
      slope(s,'panTiles',tone,up(a,y),up(b,y),w,r)
      slope(s,'panTiles',tone,up(b,y),up(c,y),w)
      slope(s,'panTiles',tone,up(c,y),up(d,y),r,w)
      slope(s,'panTiles',tone,up(d,y),up(a,y),r)
      sash(s,c,d,2.05,2.87,.82,1.78);sash(s,c,d,5.13,1.59,.16,2.51)
      pane(s,b,c,2.6,2.31,2.1,.62)
      break
    }
    case 405:{
      // 亮色单坡板向北泄水，南侧两扇宽门上设通长气窗。
      const y=h-.83
      wall(s,a,b,y,lime);wall(s,b,c,y,lime);wall(s,c,d,h,lime);wall(s,d,a,y,lime)
      s.face('concrete',[up(b,y),up(c,y),up(c,h)],lime)
      s.face('concrete',[up(d,y),up(a,y),up(d,h)],lime)
      slope(s,'metal',tone,up(c,h),up(d,h),up(a,y),up(b,y))
      for(const x of [2.56,7.14]){
        pane(s,c,d,x,4.16,.08,3.13,'metal',0x808582)
        pane(s,c,d,x,3.82,2.39,.47)
      }
      sash(s,c,d,10.63,1.36,.16,2.59);pane(s,c,d,6,11.28,3.57,.59)
      for(const x of [2,5.94])sash(s,d,a,x,2.63,1.42,1.54)
      break
    }
    case 420:{
      // 深灰窄屋，北短坡、南坡中途放缓。
      const y=h-1.19,w=cut(b,c,.39,h),r=cut(a,d,.39,h),p=cut(b,c,.79,y+.23),q=cut(a,d,.79,y+.23)
      ring.forEach((v,i)=>wall(s,v,ring[(i+1)%4],y,0x928e87))
      s.face('hutongBrick',[up(b,y),up(c,y),p,w],ash);s.face('hutongBrick',[up(d,y),up(a,y),r,q],ash)
      slope(s,'panTiles',tone,up(a,y),up(b,y),w,r)
      slope(s,'panTiles',tone,p,q,r,w);slope(s,'panTiles',tone,up(c,y),up(d,y),q,p)
      for(const x of [1.78,4.61,7.44,10.27])sash(s,c,d,x,2.28,.84,1.89)
      pane(s,c,d,12.85,1.67,.08,2.74,'plain',0x63544b)
      for(const x of [3.3,10.9])pane(s,a,b,x,2.84,2.34,.56)
      break
    }
    case 1053:{
      // 顺斜巷西端收坡，东山墙至顶。
      const y=h-1.51,r=cut(a,d,.53,h),w=cut(cut(b,c,.53),r,.26,h)
      ring.forEach((p,i)=>wall(s,p,ring[(i+1)%4],y,0xb6ab9b))
      slope(s,'panTiles',tone,up(a,y),up(b,y),w,r);slope(s,'panTiles',tone,up(b,y),up(c,y),w)
      slope(s,'panTiles',tone,up(c,y),up(d,y),r,w)
      s.face('hutongBrick',[up(d,y),up(a,y),r],0xb6ab9b)
      sash(s,c,d,1.62,2.14,.16,2.37)
      for(const x of [4.68,8.32]){
        sash(s,c,d,x,3.04,.69,1.85);pane(s,c,d,x,3.04,2.05,.08,'metal',steel,.04)
      }
      sash(s,b,c,3.2,1.94,1.21,1.29)
      break
    }
    case 1177:{
      // d-e 与 1178 共墙不开窗；暖色纵脊沿折点分片，南头转三角坡。
      const y=h-1.24,p=cut(a,b,2.6/16.1),q=cut(a,b,11.3/16.1)
      const n=cut(a,f,.5,h),u=cut(p,e,.5,h),v=cut(q,d,.5,h),t=cut(v,cut(b,c,.5),.45,h)
      ring.forEach((k,i)=>wall(s,k,ring[(i+1)%6],y,0xb09a86))
      s.face('hutongBrick',[up(f,y),up(a,y),n],ash)
      for(const [l,r,i,j] of [[a,p,u,n],[p,q,v,u],[e,f,n,u],[d,e,u,v]])slope(s,'panTiles',tone,up(l,y),up(r,y),i,j)
      slope(s,'panTiles',tone,up(q,y),up(b,y),t,v);slope(s,'panTiles',tone,up(c,y),up(d,y),v,t)
      slope(s,'panTiles',tone,up(b,y),up(c,y),t)
      for(const x of [1.38,4.09,9.75,12.46,15])sash(s,a,b,x,1.93,.83,1.84)
      sash(s,a,b,6.92,1.68,.16,2.48);sash(s,b,c,2.81,3.74,1.08,1.51)
      break
    }
    case 1232:{
      // 两片不等宽锯齿顶，落差处向东采光。
      const y=h-.9,p=cut(a,b,.43),q=cut(d,c,.43)
      wall(s,a,b,y);wall(s,b,c,h-.16);wall(s,c,d,y);wall(s,d,a,y)
      wall(s,p,q,h,steel,y,'metal');pane(s,p,q,2.17,3.71,y+.15,.57)
      for(const [l,r,k] of [[a,p,h],[p,b,h-.16],[c,q,h-.16],[q,d,h]]){
        s.face('hutongBrick',[up(l,y),up(r,y),up(l===c||l===q?l:r,k)],ash)
      }
      slope(s,'metal',tone,up(p,h),up(q,h),up(d,y),up(a,y))
      slope(s,'metal',tone,up(b,h-.16),up(c,h-.16),up(q,y),up(p,y))
      sash(s,a,b,1.47,1.68,.15,2.88);sash(s,a,b,4.23,2.63,.93,2.04)
      for(const x of [7.62,10.17,12.72])sash(s,a,b,x,2.06,1.31,1.72)
      break
    }
    case 444:{
      // L 形西厢横跨全进深，东翼低平顶，朝 434 仅开高窗。
      const y=h-1.03,p=cut(c,d,.298,y),n=cut(a,b,.5,h),r=cut(c,p,.5,h)
      wall(s,a,b,y);wall(s,b,c,y);wall(s,c,p,y);wall(s,f,a,y)
      wall(s,p,d,y,lime);wall(s,d,e,y,lime);wall(s,e,f,y,lime)
      s.cap('concrete',[p,d,e,f],y,tone)
      s.face('hutongBrick',[up(a,y),up(b,y),n],ash);s.face('hutongBrick',[up(c,y),p,r],ash)
      slope(s,'panTiles',tone,up(b,y),up(c,y),r,n)
      slope(s,'panTiles',tone,p,up(f,y),n,r);slope(s,'panTiles',tone,up(f,y),up(a,y),n)
      sash(s,c,p,2.82,4.02,.86,1.73);pane(s,d,e,2.74,2.53,2.16,.53)
      for(const x of [1.53,4.26,9.42,12.03])sash(s,p,d,x,2.04,.69,1.85)
      sash(s,p,d,6.85,1.54,.15,2.43);sash(s,f,a,2.21,1.67,.15,2.44)
      break
    }
    case 353:{
      // 低方房，四周薄女儿墙；东侧双门，南面连续低窗。
      const y=h-.32,inner=ring.map(p=>cut(p,[1629.5,-433.2],.034,y))
      ring.forEach((p,i)=>{
        const j=(i+1)%4
        wall(s,p,ring[j],h,ash,.06,'concrete');wall(s,inner[j],inner[i],h,steel,y,'concrete')
        s.cap('concrete',[p,ring[j],inner[j],inner[i]],h,lime)
      })
      s.cap('concrete',inner,y,tone)
      for(const x of [3.66,10.39]){
        pane(s,a,b,x,5.34,.08,2.42,'metal',0x777d79)
        for(const dx of [-1.25,1.25])pane(s,a,b,x+dx,2.18,1.68,.49)
      }
      for(const x of [1.72,4.91,8.1,11.29])sash(s,d,a,x,2.62,.77,1.52)
      pane(s,c,d,7,9.64,1.86,.52)
      break
    }
  }
  return true
}
