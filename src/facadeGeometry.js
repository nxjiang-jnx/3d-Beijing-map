import {bayPlan,doorOffsets} from './envelope.js'

// Combine a whole floor's glass behind a row of projecting piers. This
// preserves physical shadows at the jambs, slab edge and sill without a
// draw call, mesh or separate material for each window.
export function elevation(parts,a,b,length,base,eave,longest,entrances,courtyard){
  const {wall,glass,trim,face,frame,shadow,pane,profile:f}=parts
  const tx=(b.x-a.x)/length,tz=(b.z-a.z)/length
  const point=(s,y,d)=>[a.x+tx*s+tz*d,y,a.z+tz*s-tx*d]
  function span(batch,color,x0,x1,low,high,d,w=x1-x0,h=high-low,v=low,u=x0){
    if(high-low<.005||x1-x0<.005)return
    batch.quad(point(x0,low,d),point(x1,low,d),point(x1,high,d),point(x0,high,d),color,w,h,v,u)
  }
  function jamb(x,low,high,start,end,col=shadow){
    trim.quad(point(x,low,start),point(x,low,end),point(x,high,end),point(x,high,start),col)
  }
  function ledge(x0,x1,y,start,end,col){
    trim.quad(point(x0,y,start),point(x1,y,start),point(x1,y,end),point(x0,y,end),col)
  }
  // The unbroken backing also closes short returns with no windows.
  span(wall,face,0,length,base,eave,0)
  const plan=bayPlan(f,length,-tx,longest)
  const doors=base<.1?doorOffsets(entrances,a,b,length):[]
  if(eave-base<2.35)return
  const wood=f.key==='courtyard',screen=f.key==='garage',post=f.key==='office'
  const depth=f.recess,opening=.026
  if(plan){
    const {n,width,ratio,south}=plan
    const lobby=f.lobby&&f.count>1&&base<.1
    const low=base+(lobby?f.base:0)
    const thickness=width*(1-ratio)
    // Small pier caps stay inside the corner. Keep the exterior face a
    // few centimetres ahead of the slab to avoid intersecting coplanar UVs.
    const pier=(x0,x1,from,to,off)=>{
      span(wood||post?trim:wall,wood||post?frame:face,x0,x1,from,to,off)
      jamb(x0,from,to,0,off)
      jamb(x1,from,to,0,off)
    }
    const divide=post&&n>9?Math.ceil(n/10):1
    for(let i=0;i<=n;i+=divide){
      const x=i*width
      pier(Math.max(0,x-thickness/2),Math.min(length,x+thickness/2),low,eave,depth+.02)
    }
    if(n%divide)pier(length-thickness/2,length,low,eave,depth+.02)
    const cap=wood?.22:f.key==='dwelling'&&south?.18:.046
    for(let floor=0;floor<f.count;floor++){
      const y=floor?base+f.base+(floor-1)*f.step:base
      const height=floor?f.step:f.base
      const shop=floor===0&&lobby
      const bottom=shop?.105:wood?.56:height*f.sill
      const top=height*(shop?.89:f.top)
      const sill=y+bottom,head=y+top
      if(shop){
        for(let m=0;m<=n;m+=2){
          const x=m*width
          pier(Math.max(0,x-.135),Math.min(length,x+.135),base,low,depth+.035)
        }
        if(n%2)pier(length-.135,length,base,low,depth+.035)
      }
      const panes=shop?Math.max(n,Math.round(length/1.55)):n
      span(glass,pane,0,length,sill,head,opening,panes,1,floor,0)
      span(wall,face,0,length,y,sill,depth)
      span(wall,face,0,length,head,y+height,depth)
      ledge(0,length,sill,0,depth+cap,frame)
      ledge(0,length,head,0,depth,shadow)
      if(wood||screen||!floor||!post&&f.count<=9){
        span(trim,frame,0,length,sill-.08,sill,depth+cap)
      }
      if(wood||shop){
        span(trim,frame,0,length,head,head+.14,depth+.06)
        if(shop)ledge(.02,length-.02,head+.14,depth,.48,frame)
      }
    }
    // Courtyard houses open on the long eaves, away from their gables.
    // Only infer one door, on the best oriented face. Other housing gets
    // no invented entrances in the absence of map nodes.
    if(wood&&!entrances?.length&&!courtyard&&length>longest*.94&&
       (south||Math.abs(tx)<.61&&tz>.61)&&base<.1){
      doors.push((Math.floor((n-1)*.5)+.5)*width)
    }
  }
  for(const pos of doors){
    const w=Math.min(f.lobby?1.56:.92,pos-.08,length-pos-.08)
    const top=base+Math.min(f.base*.86,eave-base-.12,f.lobby?3.8:2.53)
    const off=depth+.14,left=pos-w,right=pos+w
    span(trim,frame,left,right,base+.025,top,off)
    span(glass,pane,left+.1,right-.1,base+.1,top-.13,off+.022,2,1,0,0)
    span(trim,frame,pos-.038,pos+.038,base+.1,top,off+.048)
    jamb(left,base+.025,top,0,off)
    jamb(right,base+.025,top,0,off)
    ledge(left,right,top,0,off+.26,frame)
    span(trim,frame,left,right,top-.1,top,off+.26)
  }
}

// Raised coping, inner parapet and shadowed return on a flat roof.
export function roofEdge(batch,a,b,len,level,tone,inner,thickness,rise){
  const x=(b.z-a.z)/len,z=(a.x-b.x)/len
  const p=(a,h,d)=>[a.x+d*x,h,a.z+d*z]
  const eave=level+rise
  batch.quad(p(a,level,0),p(b,level,0),p(b,eave,0),p(a,eave,0),tone,len,rise)
  batch.quad(p(a,eave,.032),p(b,eave,.032),p(b,eave,-thickness),p(a,eave,-thickness),tone,len,thickness)
  batch.quad(p(a,eave,-thickness),p(b,eave,-thickness),p(b,level,-thickness),p(a,level,-thickness),inner,len,rise)
}
