import {plane,signs} from './palaceSurface.js'

// 文渊阁 · Palace Museum catalogue and the painted-beam study
// https://www.dpm.org.cn/explore/building/236513.html
// https://img.dpm.org.cn/Uploads/Picture/dc/1541[1024].jpg
// https://pano.dpm.org.cn/#/panorama?regionId=40&secondAreaId=19&vpId=2813&sphPicId=1943403918004441088
// Front elevation and plaque in the museum's panorama viewer:
// https://file-pano.dpm.org.cn/hotspotImage/2025/08/19/K4JeM8Iq24Jx8lyV7HDdjFprsupDVAx6LB5I0i6o.jpg
// https://file-pano.dpm.org.cn/hotspotImage/2026/06/25/c4082172c81a4ce299283741e75391a5.jpg
// WGS84 © OpenStreetMap contributors, https://www.openstreetmap.org/way/40478704
// Local metres in the palace frame. The June and December 2025 BJ-3 images
// constrain the long straight ridge and roof span. Heights are estimates.
const ink=0x333c40, jade=0x417d5c, edge=0x679474, pine=0x345443, green=0x4d795e
const bronze=0xb89c58, grey=0x747875, shade=0x202827, ivory=0xebe6d4
const roof='roof', building='building'
const curve=t=>.47*t+.53*t*t

// The tile runs meet at the lifted corners above the brick end walls.
function slope(shop,pt,half,outer,run,base,rise,upper){
  const {grid,quad,face}=shop
  const count=Math.round(2*half/.286),pitch=2*half/count
  const lift=(u,t)=>(upper ? .79 : .37)*Math.max(0,1-(half-Math.abs(u))/3.8)**2*(1-t)**3
  const point=(u,t,r=0)=>pt(u*(1-run*t/half),outer-run*t,base+rise*curve(t)+r+lift(u,t))
  const stations=upper?[0,.047,.095,.26,.44,.62,.79,.94,1]:[0,.16,.32,.64,1]
  function strip(a,b,start,end,tone){
    const rows=[]
    for(let j=start;j<=end;j++){
      const row=[],t=stations[j]
      for(let k=4*a;k<=4*b;k++){
        const u=-half+pitch*(Math.floor(k/4)+[0,.24,.5,.76][k%4])
        const height=[0,.014,.089,.014][k%4]
        row.push([point(u,t,height*Math.min(1,(half-run*t)/1.8)),k/32,t*run])
      }
      rows.push(row)
    }
    grid('plain',rows,tone,roof)
  }
  const end=stations.length-1,stop=upper?end-1:end
  strip(0,count,0,2,jade)
  strip(0,3,2,stop,jade)
  strip(3,count-3,2,stop,ink)
  strip(count-3,count,2,stop,jade)
  if(upper)strip(0,count,stop,end,jade)
  const hip=(t,x,h)=>pt(half-run*t+x,outer-run*t-x,base+rise*curve(t)+lift(half,t)+h)
  grid('plain',stations.map(t=>[[-.15,-.04],[-.15,.13],[-.08,.23],[0,.27],[.08,.23],[.15,.13],[.15,-.04]]
    .map(([x,h],i)=>[hip(t,x,h),i/6,t*run])),edge,roof)
  for(let j=0;j<(upper?7:4);j++){
    const t=(.23+j*(upper ? .27 : .21))/run
    const [a,b,z]=hip(t,0,.21)
    shop.drum('plain',a,b,z,.106,.073,j===0 ? .29 : .19,jade,roof,6)
    shop.drum('plain',a-.044,b,z+(j===0 ? .28 : .18),.074,.036,.077,edge,roof,6)
  }
  const inner=Math.min(1,3.65/run)
  for(let i=0;i<24;i++){
    const a=half*(i/12-1),b=half*((i+1)/12-1)
    quad('plain',[point(a,0,-.23),point(b,0,-.23),point(b,0),point(a,0)],pine,roof)
    quad('plain',[point(a,0,-.23),point(b,0,-.23),point(b,inner,-.35),point(a,inner,-.35)],shade,roof)
  }
  for(let i=0;i<count;i++){
    const u=(i+.5)*pitch-half
    const end=(x,z)=>pt(u+x,outer+.025,base+z+lift(u,0))
    const center=end(0,0)
    const rim=j=>end(.093*Math.cos(j*Math.PI/4),.093*Math.sin(j*Math.PI/4))
    for(let j=0;j<8;j++)face('plain',[center,rim(j),rim(j+1)],edge,roof)
    face('plain',[end(.084,-.06),end(pitch-.084,-.06),end(pitch*.5,-.176)],jade,roof)
    const rafter=(du,v,h)=>pt(u+du,outer-v,base+h+lift(u,0))
    const bottom=(du,v)=>rafter(du,v,-.392+.103*v)
    quad('rafterEnd',[bottom(-.071,0),bottom(.071,0),end(.071,-.226),end(-.071,-.226)],ivory,roof)
    quad('rafter',[bottom(-.071,0),bottom(.071,0),bottom(.071,1.42),bottom(-.071,1.42)],0x84a893,roof)
    for(const k of signs){
      const dx=k*.071
      quad('plain',[bottom(dx,0),bottom(dx,1.42),rafter(dx,1.42,-.08),rafter(dx,0,-.22)],green,roof)
    }
  }
}

function gables(shop,x,n,half,depth,lower,eave,rise){
  const {block}=shop
  for(const s of signs){
    for(const [inset,z,top] of [[1.44,1.4,lower],[2.28,lower,eave]]){
      const X=x+s*(half-inset),D=depth-inset+.19
      block('plain',X,n,z,.78,2*D,top-z,grey,building)
      block('plain',X,n,top-.47,.88,2*D+.14,.19,0x979683,building)
      for(let h=z+.14;h<top-.46;h+=.163)
        shop.band('plain',[X+s*.397,n-D,h],[X+s*.397,n+D,h],.016,0x596064,building)
    }
  }
  const top=eave+rise
  const ridge=half-depth
  block('plain',x,n,top-.13,2*ridge,.48,.37,green,roof)
  block('plain',x,n,top+.24,2*ridge,.58,.14,edge,roof)
  block('plain',x,n,top+.38,2*ridge,.38,.15,jade,roof)
  for(const s of signs){
    const X=x+s*ridge
    shop.drum('plain',X,n,top,.51,.29,.96,jade,roof)
    for(const k of signs)shop.drum('plain',X+.21*k,n,top+.83,.245,.11,.38,edge,roof)
  }
}

// A repeating rectilinear fret. Each pair of nested rectangles surrounds
// a real opening so the screens remain visible across the gallery.
function fret(panel,l,r,v,z,h,bays){
  const a=.057,w=(r-l)/bays
  for(const y of [z,z+h-a])panel(l,r,v,y,a,green)
  for(let i=0;i<bays;i++){
    const u=l+i*w
    const line=(x,y,dx,dy)=>panel(u+x*w,u+x*w+dx,v+.006,z+y*h,dy,green)
    line(0,0,a,h)
    for(const f of [.19,.77])line(f,.21,a,.58*h)
    for(const f of [.22,.74]){
      line(.19,f,.61*w,.043)
      line(0,f===.22?.37:.6,.19*w,.043)
      line(.8,f===.22?.37:.6,.2*w,.043)
    }
    for(const f of [.41,.57])line(f,.34,.037,.33*h)
    for(const f of [.34,.63])line(.41,f,.18*w,.036)
    line(.49,.67,.034,.33*h)
    line(.49,0,.034,.34*h)
  }
}

function gallery(shop,x,n,posts,side,level,outer,floor,eave){
  const {block,drum,quad}=shop,pt=plane(x,n,side)
  const front=side===0
  const modules=front?posts:posts.map(u=>-u).reverse()
  const v=outer-(level?2.12:1.55),b=level?v-.09:front?v-1.84:v-.38
  const head=eave-1.16,beam=head-.52
  const panel=(l,r,d,y,h,col,mat='plain',tiles=1)=>
    quad(mat,[pt(l,d,y),pt(r,d,y),pt(r,d,y+h),pt(l,d,y+h)],col,building,tiles)
  function bar(u,d,y,w,D,h,color,mat='plain'){
    const [X,N]=pt(u,d,y)
    block(mat,X,N,y,w,D,h,color,building)
  }
  for(const u of modules){
    const [X,N]=pt(u,v,0)
    if(!level)drum('base',X,N,floor,.376,.357,.17,ivory,building)
    drum('plain',X,N,floor+.03,.282,.259,head-floor,green,building,16)
    drum('cuff',X,N,head-.03,.235,.262,.5,0xbce4ce,building)
    bar(u,b+.085,floor,.29,.27,head-floor,pine)
  }
  for(let i=0;i<6;i++){
    const l=modules[i],r=modules[i+1],m=(l+r)/2,w=r-l
    const entrance=front&&!level&&i===3,small=front?i===0:i===5
    const sill=entrance?floor+.12:floor+(level ? .41 : 1.02)
    const top=head-.16
    panel(l,r,b,floor,head-floor,green)
    if(!entrance)bar(m,b+.03,floor,w-.2,.18,sill-floor,green)
    bar(m,b+.13,sill-.105,w,.2,.11,green)
    const leaves=small?2:6,dx=(w-.71)/leaves
    const frame=level?0xb38b78:0x7c4438
    for(let j=0;j<leaves;j++){
      const left=l+.355+j*dx,right=left+dx
      const h=top-sill,foot=sill+(entrance ? .29 : .16)*h,H=top-foot-.12
      panel(left,right,b+.09,sill,h,frame)
      panel(left+.07,right-.07,b+.125,sill+.075,foot-sill-.134,level?0x966956:0x642f27)
      panel(left+.09,right-.09,b+.105,foot,H,0x382421)
      // Crossed lozenges sit on the dark infill, proud of the frame.
      const cols=w>6?3:2
      for(let k=0;k<cols;k++)for(let a=0;a<5;a++){
        const du=(dx-.18)/cols,dz=H/5
        const p=(u,t)=>pt(left+.09+(k+u)*du,b+.127,foot+(a+t)*dz)
        for(const s of signs){
          const u=s<0?0:1,v=1-u
          quad('plain',[p(u,.115),p(v,1),p(v,.885),p(u,0)],frame,building)
        }
        if(level&&front)quad('plain',[p(.38,.5),p(.5,.39),p(.62,.5),p(.5,.61)]
          .map(([x,n,h])=>[x,n-.011,h]),bronze,building)
      }
      panel(left,left+.034,b+.17,sill,h,0x704a3f)
      if(entrance&&j===2)bar(right-.13,b+.21,sill+1.06,.083,.08,.13,bronze)
    }
    bar(m,b+.1,head-.03,w,.32,1.02,shade)
    if(front&&!level){
      const a=l+.18,c=r-.18
      const span=entrance?1.32:0
      for(const [u,t] of entrance?[[a,m-span],[m+span,c]]:[[a,c]]){
        const bays=Math.max(1,Math.round((t-u)/1.12))
        bar((u+t)/2,v,floor+.04,t-u,.18,.1,pine)
        for(const dz of [.14,.71])fret(panel,u,t,v+.01,floor+dz,.57,bays)
        bar((u+t)/2,v,floor+1.28,t-u,.19,.11,green)
      }
      fret(panel,a,c,v,beam,.52,small?1:entrance?7:5)
      for(const s of signs){
        const end=s<0?a:c
        const p=(u,y)=>pt(end-s*u,v+.025,beam+y)
        shop.face('plain',[p(0,-.48),p(.19,-.26),p(.72,0),p(0,0)],green,building)
        if(entrance)bar(end-s*1.31,v,floor,.156,.18,beam-floor,green)
      }
    }
    bar(m,v,head,w,.46,.55,pine)
    panel(l+.19,r-.19,v+.238,head+.03,.46,0xc6bca7,'tie')
    for(const h of [head+.015,head+.5])bar(m,v+.24,h,w,.056,.035,bronze)
    bar(m,v-.19,head+.55,w,.63,.63,shade)
    panel(l,r,v+.14,head+.55,.48,0xc1eadb,'dougong',2)
    for(let j=0;j<4;j++){
      const u=l+j*w/4
      bar(u,v+.16,head+.57,.42,.58,.125,green)
      bar(u,v+.33,head+.695,.25,.56,.155,pine)
      bar(u,v+.48,head+.85,.69,.57,.12,green)
      panel(u-.1,u+.1,v+.621,head+.708,.126,ivory,'cuff')
    }
    bar(m,v+.87,eave-.36,w,.26,.19,pine)
  }
}

// Simplified relief lettering on the blue vertical tablet, 文淵閣.
function tablet({block,quad},x,n,h){
  const red=0x9d3228,gold=0xf0b84c
  block('plain',x,n,h,1.43,.22,1.68,red,building)
  block('plain',x,n-.13,h+.15,1.14,.06,1.39,bronze,building)
  block('plain',x,n-.17,h+.17,1.1,.03,1.35,0x163f91,building)
  for(const s of signs){
    block('plain',x+s*.67,n,h-.16,.16,.27,1.93,red,building)
    block('plain',x+s*.79,n,h+1.57,.48,.24,.18,red,building)
    block('plain',x+s*.65,n+.77,h+1.36,.12,1.43,.13,pine,building)
  }
  const glyphs=[
    ['4051','0292','23354789','73654719'],
    ['0112','0415','0926','313629','9099','52424454','61717454','4676','4648','7678','5559'],
    ['0109','01313303','0232','61919363','6292','919979','4435','44645627','355677','3757593937']
  ]
  glyphs.forEach((paths,i)=>{
    for(const line of paths){
      const point=j=>[x+(Number(line[j])-4.5)*.036,h+1.42-i*.404-Number(line[j+1])*.037]
      for(let j=2;j<line.length;j+=2){
        const [a,b]=point(j-2),[c,d]=point(j)
          if(a===c&&b===d)continue
        const r=.014/Math.hypot(c-a,d-b),u=(d-b)*r,v=(a-c)*r
        const p=(x,y,s)=>[x+u*s,n-.2,y+v*s]
        quad('plain',[p(a,b,-1),p(c,d,-1),p(c,d,1),p(a,b,1)],gold,building)
      }
    }
  })
}

export function buildWenyuan(shop,ways,skip){
  const id=40478704,way=ways.get(id)
  if(!way)return
  skip.add(id)
  const {n,w,d}=way
  const {block}=shop
  const half=w/2-1.46,depth=d/2-.32
  const base=1.48,deck=8.4,lower=6.84,eave=12.67,rise=3.65
  // The bridge and its north approach point to the fourth bay. The
  // westernmost bay is occupied by the stair to the concealed floor.
  const axis=ways.get(41444031)?.x??way.x+2.83
  const x=way.x+1.21
  const posts=span=>[-span,-.879*span,-.543*span,axis-x-.245*span,
    axis-x+.245*span,.665*span,span]
  block('base',way.x,n,.09,w-.3,d-.28,base-.34,0x838488,building,4)
  block('slab',way.x,n,base-.25,w,d,.25,0xf5f4f0,building,1.34)
  for(let j=0;j<8;j++)block('base',axis,n-d/2-.175-j*.35,.12,4.43,.35,
    (base-.12)*(8-j)/8,ivory,building,2)
  for(const s of signs){
    const p=(u,t,h)=>[axis+s*(2.2+u),n-d/2-2.8*t,h]
    shop.quad('base',[p(0,0,base+.13),p(.47,0,base+.13),p(.47,1,.26),p(0,1,.26)],ivory,building)
    shop.quad('base',[p(.47,0,.12),p(.47,1,.12),p(.47,1,.26),p(.47,0,base+.13)],ivory,building)
  }
  block('plain',x,n+.72,base,2*half-3.52,2*depth-5.46,lower-base,shade,building)
  block('plain',x,n,lower-.11,2*half-4.04,2*depth-4.6,eave-lower+.4,green,building)
  gables(shop,x,n,half,depth,lower,eave,rise)
  for(let side=0;side<4;side++){
    const pt=plane(x,n,side),short=side%2
    if(!short){
      gallery(shop,x,n,posts(half-1.94),side,0,depth,base,lower)
      gallery(shop,x,n,posts(half-2.48),side,1,depth,deck,eave)
    }
    slope(shop,pt,short?depth:half,short?half:depth,depth,eave,rise,true)
    slope(shop,pt,short?depth:half-.36,short?half-.36:depth,2.23,lower,1.39,false)
  }
  tablet(shop,axis,n-depth+.43,eave-2.08)
}
