import {plane, signs, interpolate} from './palaceSurface.js'
import {frame, roofKit} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'

// 紫禁城角楼. Dimensions, lightened framing, painted timber and brackets:
// https://www.dpm.org.cn/explore/building/236522.html
// Moat views s5e9d3f0db3657 and s5e9d3f30d1324, detail s5e9d3f7538d43.
// 20 segments to the waist roof: https://www.dpm.org.cn/building/talk/223450.html
// Short outer arms show a gable. Long inner arms show a broad slope:
// https://www.dpm.org.cn/building/talk/223471.html (许以林, 话说角楼).
// NW restoration: https://www.dpm.org.cn/building/talk/223765.html
// 九梁十八柱 is a traditional description. The catalogue specifies four
// omitted inner posts, without a count for the exposed corner timbers.
// Only the exterior frame is drawn. Eave levels, bay proportions, joinery,
// individual beasts and painted ornament are estimates from the photographs.
//
// © OpenStreetMap contributors, ODbL. Stonework and crossed ridges have
// separate centres. Check against the four corners in June 2025 Beijing-3.
// Platform axes follow the masonry rather than the rotated roof outline.
const towers=[
  {id:156145763,top:638700439,k:-1,j:-1,w:28.32,d:28.01,yaw:-.00829,axis:-.0219},
  {id:156146468,top:638700719,k: 1,j:-1,w:26.61,d:27.62,yaw:-.01115,axis:-.0167},
  {id:156145604,top:638703807,k:-1,j: 1,w:28.36,d:29.55,yaw:-.01325,axis:-.0239},
  {id:156146621,top:638703726,k: 1,j: 1,w:28.91,d:28.12,yaw:-.00759,axis:-.0159}
]
const W='wall',B='building',R='roof'
const stone=0xc9c4b6,grey=0x838080,red=0x922d24,dark=0x59231d
const jade=0x1c534f,blue=0x263e59,gold=0xe3a142,bright=0xffcd68
const walk=8.36,deck=9.89,room=8.73/2,opening=2.368,pi=Math.PI
const outer=({k,j},side)=>[-j,k,j,-k][side]>0
const reach=(site,side)=>room+(outer(site,side)?1.60:3.98)

function bastion(shop,site){
  const {w,d,k,j}=site,{block,quad}=shop
  block('path',0,0,8.22,w,d,.14,0xa69f92,W,.86)
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side),a=(side%2?d:w)/2,b=(side%2?w:d)/2
    // Match the 8.62 to 6.66 m battered wall in palaceWestWall.
    for(const [y,m,h,t,col] of [[.02,.98,.74,.90,0xa39f96],[.74,.90,8.22,0,0x817f7f]]){
      quad('base',[pt(-a-m,b+m,y),pt(a+m,b+m,y),pt(a+t,b+t,h),pt(-a-t,b+t,h)],
        col,W,2*a/(y<.1?5.1:3.45),(h-y)/1.12)
    }
    const parapet=(mat,l,r,off,y,width,h,col,repeat=0)=>{
      const [x,n]=pt((l+r)/2,b-off,y)
      block(mat,x,n,y,side%2?width:r-l,side%2?r-l:width,h,col,W,repeat)
    }
    parapet('base',-a,a,.01,8.14,.217,.19,grey,2.9)
    if(outer(site,side)){
      parapet('base',-a,a,.35,walk,.699,.92,0x8e8985,2.95)
      const count=Math.round(2*a/2.09),pitch=2*a/count
      for(let i=0;i<count;i++){
        const x=(i+.5)*pitch-a
        parapet('base',x-.305*pitch,x+.305*pitch,.35,9.28,.7,.64,i%3===1?0x817e7c:0x90908e)
        parapet('plain',x-.32*pitch,x+.32*pitch,.35,9.92,.742,.08,0x716f6d)
      }
    }else{
      // Leave the two walks open at their mapped intersections with the
      // turret platform. Continue each inner parapet round the inside turn.
      const dir=[k,j,-k,-j][side]
      const l=-a+(dir<0?6.11:0),r=a-(dir>0?6.11:0)
      parapet('base',l,r,.292,walk,.542,.97,0x898681,2.9)
      parapet('slab',l,r,.292,9.33,.63,.11,0x918e87,1.15)
      for(let m=l+2.4;m<r;m+=5.03)
        parapet('base',m-.151,m+.151,-.252,7.81,.8,.22,grey)
    }
  }
}

// Five edges of the plan per side. Offsetting each return by an equal
// distance keeps the orthogonal valleys aligned right through the skirt.
function outline(site,side,pad){
  const a=room+pad,b=opening+pad,c=reach(site,side)+pad
  return [[-a,a],[-b,a],[-b,c],[b,c],[b,a],[a,a]]
}

function plinth(shop,site){
  const {block,quad}=shop
  const strata=[[0,.19,0xa7a296],[.19,.17,stone],[.36,.124,0x98948e],
    [.484,.601,0xc0bbae],[1.085,.149,0x9e9a93],[1.234,.296,0xe0dacf]]
  for(const [z,h,col] of strata){
    const pad=z===.484?1.012:z===0||z===1.234?1.224:1.116
    const mat=z===1.234?'slab':z===.484?'panel':'base'
    block(mat,0,0,walk+z,(room+pad)*2,(room+pad)*2,h,col,B,1.25)
    for(let side=0;side<4;side++){
      const pt=plane(0,0,side),d=reach(site,side)-room
      const [x,n]=pt(0,room+pad+d/2,0),w=2*(opening+pad)
      block(mat,x,n,walk+z,side%2?d:w,side%2?w:d,h,col,B,1.25)
    }
  }
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side),edge=outline(site,side,1.062),ext=outer(site,side)
    for(let i=0;i<5;i++){
      const [l,b]=edge[i],[r,d]=edge[i+1]
      const start=pt(l,b,deck),end=pt(r,d,deck)
      if(i!==2||ext){
        // The adjacent run has its own newel at the common corner.
        const len=Math.hypot(l-r,b-d)
        balustrade(shop,start,interpolate(start,end,1-.318/len))
      }else{
        const width=2.05
        for(const s of signs){
          balustrade(shop,pt(s*width/2,b,deck),pt(s*r,b,deck))
          balustrade(shop,pt(s*width/2,b+.301,deck),pt(s*width/2,b+2.75,walk))
        }
        for(let j=0;j<9;j++){
          const [x,n]=pt(0,b+.18+j*.307,walk)
          block('slab',x,n,walk,side%2?.308:width,side%2?width:.308,
            (deck-walk)*(1-j/9),stone,B,1.04)
        }
        quad('base',[pt(-1,b+.024,deck-.04),pt(1,b+.024,deck-.04),
          pt(1,b+.024,deck),pt(-1,b+.024,deck)],stone,B)
      }
    }
  }
}

function screen({band},p,w,door){
  const strip=(mat,l,r,d,y,h,col)=>band(mat,p(l,d,y),p(r,d,y),h,col,B)
  const sill=door?.14:1.036,count=w>4?4:w>2.5?3:1
  strip('plain',0,w,0,deck,4.49,dark)
  strip('plain',0,w,.08,deck,sill,red)
  strip('plain',0,w,.102,deck+sill,.113,0xb34b35)
  const pitch=(w-.34)/count
  for(let i=0;i<count;i++){
    const l=.17+i*pitch,r=l+pitch
    strip('door',l,r,.032,deck+sill+.112,4.164-sill,0xd69178)
    strip('lattice',l+.077,r-.077,.059,deck+1.257,2.814,0xffe0ba)
    strip('plain',l-.036,l+.036,.114,deck+sill,4.267-sill,red)
  }
  strip('plain',0,w,.101,deck+4.212,.124,0x962e22)
  strip('plain',.095,w-.095,.112,deck+4.272,.017,gold)
}

function body(shop,site){
  const {drum,block,band}=shop
  block('plain',0,0,deck,8.57,8.57,6.16,dark,B)
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side),edge=outline(site,side,0)
    const dep=reach(site,side)-room,[x,n]=pt(0,room+dep/2,0)
    block('plain',x,n,deck,side%2?dep-.061:4.586,side%2?4.586:dep-.061,6.15,dark,B)
    for(let i=0;i<5;i++){
      const [l,b]=edge[i],[r,d]=edge[i+1],w=Math.hypot(r-l,d-b),c=(r-l)/w,s=(d-b)/w
      const p=(u,v,z)=>pt(l+c*u-s*v,b+s*u+c*v,z)
      const [a,q]=p(0,0,deck)
      drum('base',a,q,deck,.234,.201,.17,stone,B,8)
      drum('column',a,q,deck+.17,.174,.161,4.31,0xc87e70,B,10)
      drum('cuff',a,q,deck+4.35,.174,.181,.61,0xf8d9ad,B,10)
      screen(shop,p,w,i===2&&!outer(site,side))
      band('tieLower',p(0,.094,14.25),p(w,.094,14.25),.342,0xf5d9ab,B)
      band('tie',p(0,.135,14.592),p(w,.135,14.592),.422,0xfee4b1,B)
      band('dougong',p(0,.089,15.014),p(w,.089,15.014),.89,0xf9e2c9,B,Math.max(2,Math.round(w/.76)))
    }
  }
}

// Sweep the ridge cap along the sloping tile surface. Angular offsets
// are horizontal so the ceramic roll rounds over the vertical ridge bed.
function ridge({grid},point,r,steps=7){
  const start=point(0),end=point(1)
  const dx=end[0]-start[0],dn=end[1]-start[1],len=Math.hypot(dx,dn)
  const rows=[]
  for(let j=0;j<=steps;j++){
    const [x,n,z]=point(j/steps)
    rows.push([[-1,-.16],[-1,.84],[-.57,1.56],[.57,1.56],[1,.84],[1,-.16]]
      .map(([a,b],i)=>[[x+a*dn*r/len,n-a*dx*r/len,z+b*r],j/steps*len/1.21,i/5]))
  }
  grid('ridge',rows,0xffdfa8,R)
}

function figures({profiles,figure},point,count,pitch,r){
  const start=point(0),end=point(1)
  const dx=end[0]-start[0],dn=end[1]-start[1],len=Math.hypot(dx,dn)
  for(let i=0;i<count+2;i++){
    const id=i===0?11:i===count+1?0:11-i,shape=profiles.figures[id]
    const scale=(id===0?1.87:1.125)*pitch
    figure('guardians',shape.profile,(u,v,d)=>{
      const t=(pitch*(i+(id===0?1.12:.66))-(u-.5)*scale*shape.ratio)/len
      const [x,n,z]=point(Math.min(1,Math.max(0,t))),off=d*scale*.235
      return [x+dn*off/len,n-dx*off/len,z+1.31*r+v*scale]
    },id/12,1/12)
  }
}

// Alternating short and long projecting bracket arms. All visible
// spandrels meet at the corresponding returns in the curved eave.
function brackets({band,quad},a,b,levels){
  const dx=b[0]-a[0],dn=b[1]-a[1],len=Math.hypot(dx,dn)
  const count=Math.max(1,Math.round(len/.832))
  const p=(u,d,h)=>[a[0]+(dx*u+dn*d)/len,a[1]+(dn*u-dx*d)/len,a[2]+h]
  for(let i=0;i<count;i++){
    const u=len*i/count
    for(let j=0;j<levels;j++){
      const r=.243+j*.055,y=j*.207,d=.407+j*.269
      quad('plain',[p(u-.077,d-.274,y),p(u+.077,d-.274,y),
        p(u+.086,d,y-.082),p(u-.086,d,y-.082)],j%2?blue:jade,B)
      band('plain',p(u-.086,d,y-.082),p(u+.086,d,y-.082),.116,gold,B)
      band('tie',p(u-r,d-.083,y+.066),p(u+r,d-.083,y+.066),.127,0xefd6b4,B)
    }
  }
}

function waist(shop,kit,site){
  const {grid,quad,band}=shop
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side),bottom=outline(site,side,1.912),top=outline(site,side,-.174)
    const line=outline(site,side,0)
    for(let i=0;i<5;i++){
      const a=bottom[i],b=bottom[i+1],c=top[i],d=top[i+1]
      const len=Math.hypot(b[0]-a[0],b[1]-a[1])
      const l=i===0||i===2||i===3,r=i===1||i===2||i===4
      const sample=(t,f,h=0)=>{
        const [u,v]=interpolate(interpolate(a,c,t),interpolate(b,d,t),f)
        const lift=(l?(1-f)**5:0)+(r?f**5:0)
        return pt(u,v,16.033+1.339*(.62*t+.38*t*t)+.432*lift*(1-t)**3+h)
      }
      const rows=[],steps=Math.max(4,Math.round(len/.541))
      for(let j=0;j<=5;j++){
        const row=[]
        for(let k=0;k<=steps;k++){
          const f=k/steps
          row.push([sample(j/5,f),len*f/2.36,j/5*1.45])
        }
        rows.push(row)
      }
      grid('glaze',rows,0xffeaca,R)
      for(let k=0;k<steps;k++){
        const f=k/steps,g=(k+1)/steps
        quad('rafterEnd',[sample(0,f,-.239),sample(0,g,-.239),sample(0,g),sample(0,f)],
          0xf8dcac,R,Math.round(len/.297)/steps,1,k*len/.297/steps)
        quad('rafter',[sample(0,f,-.231),sample(0,g,-.231),sample(.91,g,-.564),sample(.91,f,-.564)],
          0xa7806c,R,len/.326/steps)
      }
      if(l){
        const corner=t=>sample(t,0)
        ridge(shop,corner,.122,5)
        figures(kit,corner,3,.206,.122)
      }
      // A continuous raised surround instead of a second ring of windows.
      ridge(shop,t=>sample(1,t),.099,1)
      band('plain',pt(...c,16.12),pt(...d,16.12),2.37,dark,B)
      band('dougong',pt(...c,17.477),pt(...d,17.477),.938,0xf7dec0,B,
        Math.max(2,Math.round(len/.84)))
      brackets(shop,pt(...line[i],15.22),pt(...line[i+1],15.22),2)
      brackets(shop,pt(...c,17.659),pt(...d,17.659),2)
    }
  }
}

function gable({quad,face,band},pt,g,half,base,height,high){
  // Dark reddish gable, gold-edged bargeboards and recessed central motif.
  const p=(u,h,d=0)=>pt(u,g+d,h)
  const y=x=>base+height*(1-x)*(.75+.25*(1-x))
  const a=high?.156:.118
  for(const k of signs){
    for(let j=0;j<8;j++){
      const l=j/8,r=(j+1)/8,x=k*half*l,u=k*half*r
      const panel=[p(x,base,-.071),p(u,base,-.071)]
      if(j<7)panel.push(p(u,y(r),-.071))
      panel.push(p(x,y(l),-.071))
      face('plain',panel,0x9a312b,R)
      quad('plain',[p(x,y(l)-a,.023),p(u,y(r)-a,.023),
        p(u,y(r)+.031,.023),p(x,y(l)+.031,.023)],0x723520,R)
      quad('plain',[p(x,y(l)-.048,.028),p(u,y(r)-.048,.028),
        p(u,y(r)+.043,.028),p(x,y(l)+.043,.028)],gold,R)
      const q=(t,b)=>p(k*half*(.492*t+b),base+height*(.41-.375*t),-.048)
      quad('plain',[q(l,-.023),q(r,-.023),q(r,.024),q(l,.024)],bright,R)
    }
    for(let m=1;m<6;m++){
      const t=m/7,u=k*t*half,h=y(t)-a-.071
      quad('plain',[p(u-.057,h),p(u,h+.067),p(u+.057,h),p(u,h-.067)],bright,R)
    }
  }
  band('plain',p(-half,base,-.056),p(half,base,-.056),.092,gold,R)
}

function middle(shop,site){
  // Each arm meets the continuous hipped skirt at a pair of valleys.
  // The large and small roofs have their own perpendicular ridge lines.
  palaceRoof(shop,0,0,11.72,11.72,18.513,1.327,5.936,5.936)
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side),small=outer(site,side)
    const y=small?18.62:18.685,h=small?2.265:2.13
    const w=small?6.49:8.015,d=small?7.398:6.306,top=small?3.51:4.92
    const [x,n]=pt(0,small?4.427:6.367,0)
    const g=frame(shop,x,n,(side-(small?1:0))*pi/2)
    // Suppress the inward end ornament hidden inside the square core.
    const shell={...g,figure(mat,profile,point,...args){
      if(small&&point(.53,0,0)[0]<0)return
      const ctr=point(.53,0,0)
      g.figure(mat,profile,(...v)=>point(...v).map((a,j)=>ctr[j]+(a-ctr[j])*.72),...args)
    }}
    palaceRoof(shell,0,0,w,d,y,h,top,0,0,false,true)
    for(const s of small?[1]:[1,3]){
      const p=plane(0,0,s)
      gable(g,p,top/2+.046,d/4,y+h*.3775,h*.6225,false)
    }
  }
  const {block,band}=shop
  block('plain',0,0,18.385,6.12,6.12,3.367,dark,B)
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side)
    for(const [m,v,z,h] of [['tieLower',3.11,19.872,.302],['tie',3.146,20.174,.385],
      ['dougong',3.084,20.559,1.021]])
      band(m,pt(-3.11,v,z),pt(3.11,v,z),h,0xffe9c1,B,m==='dougong'?7:1)
    brackets(shop,pt(-3.11,3.1,20.691),pt(3.11,3.1,20.691),3)
  }
}

// A square, four-gabled crown. The eight upper panels stop at the
// centre-to-corner valleys. No pair of complete roofs overlaps inside.
function crown(shop,kit){
  const {quad,grid,block,figure,drum}=shop
  const a=5.281,g=2.871,eave=21.673,foot=22.892,top=24.864
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side)
    const tile=(t,f,dz=0)=>{
      const half=a+(g-a)*t
      return pt(f*half,half,eave+(foot-eave)*t*(.62+.38*t)+.536*f**6*(1-t)**3+dz)
    }
    const rows=[]
    for(let j=0;j<=6;j++){
      const row=[]
      for(let i=0;i<=32;i++){
        const p=tile(j/6,i/16-1)
        row.push([p,(side%2?p[1]:p[0])/2.34,j/3.7])
      }
      rows.push(row)
    }
    grid('glaze',rows,0xffe8c4,R)
    for(let i=0;i<32;i++){
      const l=i/16-1,r=l+1/16
      quad('rafterEnd',[tile(0,l,-.249),tile(0,r,-.249),tile(0,r),tile(0,l)],0xffda9c,R)
      quad('rafter',[tile(0,l,-.245),tile(0,r,-.245),tile(.944,r,-1.187),tile(.944,l,-1.187)],
        0xac8a6c,R)
      const u=(l+r)*a/2
      const z=tile(0,(l+r)/2)[2]
      quad('endTile',[pt(u-.088,a+.032,z-.106),pt(u+.088,a+.032,z-.106),
        pt(u+.088,a+.032,z+.067),pt(u-.088,a+.032,z+.067)],0xffd795,R)
    }
    const corner=t=>tile(t,1)
    ridge(shop,corner,.155)
    figures(kit,corner,5,.255,.155)
    for(const k of signs){
      const slope=(t,f)=>{
        const w=g*(1-t)
        return pt(k*w,w+(g-w)*f,foot+(top-foot)*t*(.75+.25*t))
      }
      const rows=[]
      for(let j=0;j<=8;j++){
        const t=j/8
        rows.push([0,1].map(f=>[slope(t,f),t*f*g/2.39,t*2.52]))
      }
      grid('glaze',rows,0xfbdcad,R)
      ridge(shop,t=>slope(t,1),.119)
      if(k>0)ridge(shop,t=>slope(t,0),.086)
    }
    gable(shop,pt,g,g,foot,top-foot,true)
    figure('chiwen',kit.profiles.chiwen,(u,v,r)=>pt(r*.232,g+(u-.53)*1.09,top+1.269*v))
  }
  for(const k of signs){
    const span=k>0?[2*g+.184,.326]:[.326,2*g+.184]
    block('ridge',0,0,top-.039,...span,k>0?.439:.437,0xffdfb1,R,1.34)
    block('plain',0,0,top+(k>0?.388:.384),span[0]+.069,span[1]+.069,.095,gold,R)
  }
  // Cast gilt finial with a foot ring, bell, neck and double lotus bud.
  // The top of the bud is the documented 27.50 m datum above ground.
  const courses=[[25.19,.572],[25.39,.524],[25.50,.381],[25.667,.316],
    [25.82,.522],[26.086,.575],[26.327,.454],[26.47,.234],[26.542,.336],
    [26.664,.317],[26.737,.177],[26.837,.269],[26.96,.198],[27.074,.125],
    [27.18,.198],[27.329,.154],[27.5,.015]]
  for(let i=1;i<courses.length;i++){
    const [z,r]=courses[i-1],[h,a]=courses[i]
    drum('plain',0,0,z,r,a,h-z,i%3===0?0xb5762e:i%3===1?gold:bright,R,16)
  }
}

export function buildTurrets(shop,ways){
  const ids=[]
  for(const site of towers){
    const q=ways.get(site.id),top=ways.get(site.top)
    if(!q||!top)continue
    bastion(frame(shop,q.x,q.n,site.yaw),site)
    const g=frame(shop,top.x,top.n,site.axis)
    const kit=roofKit(g,1)
    plinth(g,site)
    body(g,site)
    waist(g,kit,site)
    middle(g,site)
    crown(g,kit)
    ids.push(site.id)
  }
  return ids
}
