import {plane,signs} from './palaceSurface.js'

// 文渊阁 · Palace Museum catalogue and the painted-beam study
// https://www.dpm.org.cn/explore/building/236513.html
// https://img.dpm.org.cn/Uploads/Picture/dc/1541[1024].jpg
// https://pano.dpm.org.cn/#/panorama?regionId=40&secondAreaId=19&vpId=2813&sphPicId=1943403918004441088
// WGS84 © OpenStreetMap contributors, https://www.openstreetmap.org/way/40478704
// Local metres in the palace frame. The June and December 2025 BJ-3 images
// constrain the long straight ridge and roof span. Heights are estimates.
const ink=0x333c40, jade=0x277659, edge=0x398869, pine=0x225246, green=0x276653
const bronze=0xb89c58, grey=0x747875, shade=0x202827, ivory=0xebe6d4
const roof='roof', building='building'
const curve=t=>.47*t+.53*t*t

// Straight hard gables. Only the two long faces carry projecting eaves.
// The upper plane rises to the ridge, the blind storey ends at the balcony.
function slope(shop,pt,half,outer,run,base,rise,upper){
  const {grid,quad,face}=shop
  const count=Math.round(2*half/.286),pitch=2*half/count
  const point=(u,t,r=0)=>pt(u,outer-run*t,base+rise*curve(t)+r)
  const stations=upper?[0,.047,.095,.26,.44,.62,.79,.94,1]:[0,.16,.32,.64,1]
  function strip(a,b,start,end,tone){
    const rows=[]
    for(let j=start;j<=end;j++){
      const row=[],t=stations[j]
      for(let k=4*a;k<=4*b;k++){
        const u=-half+pitch*(Math.floor(k/4)+[0,.24,.5,.76][k%4])
        row.push([point(u,t,[0,.014,.089,.014][k%4]),k/32,t*run])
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
  for(const s of signs){
    const u=s*half
    grid('plain',stations.map(t=>[[0,-.24],[0,.09],[-.09,.19],[-.26,.19],[-.32,.06]]
      .map(([x,h],i)=>[point(u+s*x,t,h),i/4,t*run])),edge,roof)
  }
  const soffit=(t,h)=>[point(-half,t,h),point(half,t,h)]
  quad('plain',[...soffit(0,-.23),...soffit(0,0).reverse()],pine,roof)
  const depth=upper?3.65:run
  const inner=depth/run
  quad('plain',[...soffit(0,-.23),...soffit(inner,-.35).reverse()],shade,roof)
  for(let i=0;i<count;i++){
    const u=(i+.5)*pitch-half
    const end=(x,z)=>pt(u+x,outer+.025,base+z)
    const center=end(0,0)
    const rim=j=>end(.093*Math.cos(j*Math.PI/4),.093*Math.sin(j*Math.PI/4))
    for(let j=0;j<8;j++)face('plain',[center,rim(j),rim(j+1)],edge,roof)
    face('plain',[end(.084,-.06),end(pitch-.084,-.06),end(pitch*.5,-.176)],jade,roof)
    const rafter=(du,v,h)=>pt(u+du,outer-v,base+h)
    const bottom=(du,v)=>rafter(du,v,-.392+.103*v)
    quad('rafterEnd',[bottom(-.071,0),bottom(.071,0),end(.071,-.226),end(-.071,-.226)],ivory,roof)
    quad('rafter',[bottom(-.071,0),bottom(.071,0),bottom(.071,1.42),bottom(-.071,1.42)],0x84a893,roof)
    for(const k of signs){
      const dx=k*.071
      quad('plain',[bottom(dx,0),bottom(dx,1.42),rafter(dx,1.42,-.08),rafter(dx,0,-.22)],green,roof)
    }
  }
}

function gables(shop,x,n,half,depth,eave,rise){
  const {quad,block}=shop
  for(const s of signs){
    const X=x+s*(half-.46)
    block('plain',X,n,.62,.69,2*depth-.38,eave-.84,grey,building)
    block('base',X,n,.62,.79,2*depth-.31,.69,0xa7adb1,building,3)
    // Long courses broken at the two roof pitches. The verge continues
    // right down to the ends of the two masonry fire walls.
    for(const k of signs){
      const at=(u,t,h)=>[X+s*u,n+k*(depth-.19)*(1-t),eave+rise*curve(t)+h]
      for(let i=0;i<12;i++){
        const a=i/12,b=(i+1)/12
        for(const v of [-.345,.345])quad('plain',[
          [X+s*v,at(v,a,0)[1],eave-.22],[X+s*v,at(v,b,0)[1],eave-.22],
          at(v,b,.02),at(v,a,.02)],grey,building)
        for(const [off,height,thick,tone] of [[.363,-.41,.09,0x585e5e],[.39,-.32,.19,0x9b9c90],[.414,-.13,.14,pine]])
          quad('plain',[at(off,a,height),at(off,b,height),at(off,b,height+thick),at(off,a,height+thick)],tone,roof)
      }
    }
    for(let j=0;j<Math.floor((eave-1.52)/.18);j++){
      const h=1.34+.18*j
      shop.band('plain',[X+s*.348,n-depth+.19,h],[X+s*.348,n+depth-.19,h],.012,0x626665,building)
    }
  }
  const top=eave+rise
  block('plain',x,n,top-.13,2*half,.48,.37,green,roof)
  block('plain',x,n,top+.24,2*half,.58,.14,edge,roof)
  block('plain',x,n,top+.38,2*half,.38,.15,jade,roof)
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
  const v=outer-1.55,b=front?v-1.84:v-.38
  const head=eave-1.16,beam=head-.52
  const panel=(l,r,d,y,h,col,mat='plain',tiles=1)=>
    quad(mat,[pt(l,d,y),pt(r,d,y),pt(r,d,y+h),pt(l,d,y+h)],col,building,tiles)
  function bar(u,d,y,w,D,h,color,mat='plain'){
    const [X,N]=pt(u,d,y)
    block(mat,X,N,y,w,D,h,color,building)
  }
  for(const u of modules){
    const [X,N]=pt(u,v,0)
    drum('base',X,N,floor,.376,.357,.18,ivory,building)
    drum('plain',X,N,floor+.18,.31,.28,.13,0xb5b1a3,building)
    drum('plain',X,N,floor+.31,.242,.223,head-floor-.26,green,building,16)
    drum('cuff',X,N,head-.03,.235,.262,.5,0xbce4ce,building)
    bar(u,b+.085,floor,.29,.27,head-floor,pine)
  }
  for(let i=0;i<6;i++){
    const l=modules[i],r=modules[i+1],m=(l+r)/2,w=r-l
    const entrance=front&&!level&&i===3
    // Doors sit behind the colonnade, with a separate continuous transom.
    const sill=entrance?floor+.12:floor+.79
    const top=head-.48
    panel(l,r,b,floor,head-floor,shade)
    if(!entrance)bar(m,b+.03,floor,w-.2,.18,.78,0x55615e)
    bar(m,b+.13,sill-.105,w,.2,.11,green)
    const leaves=6,dx=(w-.32)/leaves
    for(let j=0;j<leaves;j++){
      const left=l+.16+j*dx,right=left+dx,mid=(left+right)/2
      const h=top-sill,foot=sill+.24*h,H=top-foot-.09
      panel(left,right,b+.09,sill,h,0x204137)
      panel(left+.07,right-.07,b+.125,sill+.105,.24*h-.19,0x315745)
      panel(left+.065,right-.065,b+.105,foot,H,0x9dadaa)
      for(const f of [.17,.79])panel(left+dx*f,left+dx*f+.035,b+.13,foot,H,pine)
      for(const f of [.15,.5,.84])panel(left+.06,right-.06,b+.14,foot+f*H,.037,pine)
      for(const f of [.28,.68]){
        const a=mid-.23*dx,c=mid+.23*dx,h=foot+f*H
        for(const u of [a,c])panel(u,u+.033,b+.143,h-.125*H,.25*H,pine)
        for(const s of signs)panel(a,c,b+.143,h+s*.125*H,.034,pine)
      }
      panel(left,left+.072,b+.17,sill,h,green)
      panel(left+.04,right-.04,b+.12,top+.065,.34,0x748880)
      panel(left+.17,right-.17,b+.15,top+.16,.15,pine)
      if(entrance&&j===2)bar(right-.13,b+.21,sill+1.06,.083,.08,.13,bronze)
    }
    bar(m,b+.1,head-.03,w,.32,1.02,shade)
    if(front){
      const a=l+.18,c=r-.18
      if(!entrance){
        bar(m,v,floor+.09,w-.31,.22,.16,pine)
        fret(panel,a,c,v+.01,floor+.24,.66,5)
        bar(m,v,floor+.9,w-.31,.19,.12,green)
      }
      fret(panel,a,c,v,beam,.52,5)
      for(const s of signs){
        const end=s<0?a:c
        const p=(u,y)=>pt(end-s*u,v+.025,beam+y)
        shop.face('plain',[p(0,-.48),p(.19,-.26),p(.72,0),p(0,0)],green,building)
      }
    }
    bar(m,v,head,w,.46,.55,pine)
    panel(l+.19,r-.19,v+.238,head+.03,.46,0xbedfd2,'tie')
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

export function buildWenyuan(shop,ways,skip){
  const id=40478704,way=ways.get(id)
  if(!way)return
  skip.add(id)
  const {x,n,w,d}=way
  const {block}=shop
  const half=w/2-.85,depth=d/2-.32
  const base=1.03,deck=7.45,lower=6.03,eave=12.38,rise=4.25
  // The bridge and its north approach point to the fourth bay. The
  // westernmost bay is occupied by the stair to the concealed floor.
  const axis=ways.get(41444031)?.x??x+2.83
  const pitch=(half-1.02)/3
  const posts=Array.from({length:7},(_,i)=>(i-3)*pitch)
  block('base',x,n,.09,w-.3,d-.28,.74,0xe2e0d7,building,4)
  block('slab',x,n,.83,w,d,.2,0xf5f4f0,building,1.34)
  for(let j=0;j<5;j++)block('base',axis,n-d/2-.215-j*.43,.12,4.83,.43,
    (base-.12)*(5-j)/5,ivory,building,2)
  const back=depth-1.93,front=depth-3.39
  block('plain',x,n+(back-front)*.5,base,2*half-1.36,front+back-.52,eave-base,shade,building)
  // Behind each projecting eave, the ends are solid masonry, not side hips.
  gables(shop,x,n,half,depth,eave,rise)
  for(const side of [0,2]){
    const pt=plane(x,n,side)
    gallery(shop,x,n,posts,side,0,depth,base,lower)
    gallery(shop,x,n,posts,side,1,depth-.21,deck,eave)
    slope(shop,pt,half,depth,depth,eave,rise,true)
    slope(shop,pt,half-.75,depth+.09,2.23,lower,1.15,false)
  }
  block('plain',x,n,lower-.13,2*half-1.42,2*depth-4.22,deck-lower-.05,shade,building)
  block('plain',x,n,deck-.21,2*half-1.42,2*depth-3.04,.21,green,building)
}
