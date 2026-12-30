import {plane, polygon, signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'
import {frame, roofKit} from './palaceCining.js'

// 故宫博物院·苏怡《寿康宫》 https://www.dpm.org.cn/explore/building/236448.html
// Front elevations, gate, wings, plaques and courts: photos s5e98284ed0aff,
// bf339786, 13db7ce7, 925d4aa6, 8bedd21d, 8ddcf41d, ca8a5cb5 and c7fbddd2.
// OSM © OpenStreetMap contributors, ODbL. Dimensions are eave outlines.
// The museum records five bays and single hip-and-gable roofs for both halls.
// The OSM 3 m heights and simple hip tags conflict with the elevations.
// Heights, column diameters, masonry, decoration and obscured backs are fits.

const B='building',R='roof',W='wall',pi=Math.PI
const stone=0xd6cfc2,white=0xf2ecdf,red=0x922b21,wood=0x53241d
const ochre=0xba7d31,gold=0xefbe63,jade=0x26574c,blue=0x213451

function platform({block},x,n,w,d,y){
  block('base',x,n,.082,w,d,y-.222,0xbab4ac,B,3.8)
  block('slab',x,n,y-.14,w+.16,d+.16,.14,0xdbe0e4,B,1.03)
}

// Plain sloping cheek stones, without the marble balusters of Cining Gong.
function steps({block,quad},x,n,w,d,y,imperial=false){
  const count=Math.round((y-.1)/.175),run=d/count,half=w/2
  const path=(u,t,h)=>[x+u,n+t*d,.1+(y-.1)*t+h]
  for(const k of signs){
    const a=k*half,b=a+k*.27
    quad('slab',[path(a,0,.14),path(b,0,.14),path(b,1,.14),path(a,1,.14)],white,B,1,3)
    for(const u of [a,b])quad('base',[[x+u,n,.09],[x+u,n+d,.09],path(u,1,.14),path(u,0,.14)],stone,B)
    quad('base',[path(a,0,0),path(b,0,0),path(b,0,.14),path(a,0,.14)],stone,B)
  }
  const center=imperial?w*.197:0
  for(let i=0;i<count;i++){
    const top=.1+(y-.1)*(i+1)/count
    for(const k of imperial?signs:[0]){
      const a=x+k*(half+center)/2,width=imperial?half-center:w
      block('base',a,n+run*(i+.5),.09,width,run,top-.09,0xe5dfd2,B,1.38)
      block('plain',a,n+run*i+.018,top-.034,width,.065,.035,white,B)
    }
  }
  if(imperial){
    quad('carving',[path(-center,0,.08),path(center,0,.08),path(center,1,.08),path(-center,1,.08)],0xbcbfae,B)
    for(const k of signs){
      const u=k*center,v=k*(center+.11)
      quad('panel',[path(u,0,.16),path(v,0,.16),path(v,1,.16),path(u,1,.16)],white,B,1,3)
    }
  }
}

function column({drum},x,n,z,h,r){
  drum('base',x,n,z,r*1.48,r*1.42,.12,stone,B,10)
  drum('plain',x,n,z+.12,r*1.39,r*1.07,.115,0xb9b3aa,B,10)
  drum('column',x,n,z+.235,r,r*.95,h-z-.225,0xd68b7d,B,12)
  drum('cuff',x,n,h-.055,r*.98,r*1.01,r*2.39,0xeed6a5,B,12)
}

// A front-facing plane, with separate depths for the gilded mouldings, the
// paper backing and the glass field of the sleeping hall's step-pattern sash.
function panelAt({quad},pt,b){
  return (mat,l,r,z,h,off,col=0xffffff,u=1)=>quad(mat,
    [pt(l,b+off,z),pt(r,b+off,z),pt(r,b+off,h),pt(l,b+off,h)],col,B,u)
}

function screens(panel,l,r,z,h,door,style){
  const main=style==='main',rear=style==='rear',rich=main||rear&&door
  const bottom=door?z+.06:z+(h-z)*(main?.255:.23),head=h-.12
  panel('plain',l,r,z,h,0,wood)
  if(!door){
    panel('base',l,r,z,bottom,.036,main?0x467a70:0xbab5ac)
    panel('plain',l,r,bottom-.085,bottom+.036,.113,red)
    if(!main)panel('plain',(l+r)/2-.077,(l+r)/2+.077,bottom,h,.124,red)
  }
  const leaves=style==='range'?2:4
  for(let j=0;j<leaves;j++){
    const width=(r-l)/leaves,a=l+j*width,A=a+width
    const foot=door?bottom+(head-bottom)*.35:bottom+.09
    panel('door',a,A,bottom,head,.044,rich?0xffebc4:0xb88e84)
    if(door){
      panel('plain',a+.054,A-.054,bottom+.055,foot-.045,.065,0x74231d)
      if(rich)panel('bronze',a+.13,A-.13,bottom+.14,foot-.16,.079,0xe9b873)
    }
    if(main||rear&&door&&j!==1&&j!==2){
      panel('lattice',a+.073,A-.073,foot,head-.08,.068,0xf1ded0)
    }else{
      const lower=rear?foot+(head-foot)*.48:foot
      panel('plain',a+.045,A-.045,foot,head-.046,.061,0x383133)
      if(rear)panel('plain',a+.052,A-.052,foot,lower,.064,door?0x485053:0x625348)
      // Stepped upper grilles over rectangular panes at the rear. The side
      // buildings have a central horizontal bar and a pair of narrower lights.
      const count=rear?4:style==='wing'?5:3
      for(let k=1;k<count;k++){
        const u=a+width*k/count
        panel('plain',u-.016,u+.016,lower,head-.055,.082,red)
        if(rear)for(let p=1;p<=3;p++){
          const y=lower+(head-lower)*(p+(k%2?.15:-.15))/4
          panel('plain',u-width/count,u,y-.017,y+.017,.087,red)
        }
      }
      for(const f of rear?[.48]:[.25,.72]){
        const y=foot+f*(head-foot)
        panel('plain',a,A,y-.035,y+.035,.093,red)
      }
    }
    for(const u of [a+.037,A-.037]){
      panel('plain',u-.035,u+.035,bottom,head,.104,red)
      if(rich)panel('plain',u-.019,u+.019,bottom+.06,head-.02,.114,gold)
    }
    for(const y of [foot,head-.06])panel('plain',a+.04,A-.04,y-.027,y+.012,.1,rich?gold:red)
  }
  panel('plain',l,r,head,h,.11,red)
}

function timber(shop,style,w,d,z,truss,eave){
  const {block,quad}=shop,wing=style==='wing',main=style==='main'
  const depth=d/2,wall=depth-(main?2.07:wing?1.39:1.65)
  const spans=wing?[1,1.21,1]:main?[.92,1,1.15,1,.92]:[.95,1,1.12,1,.95]
  const unit=w/spans.reduce((a,b)=>a+b),nodes=[-w/2]
  for(const value of spans)nodes.push(nodes.at(-1)+value*unit)
  const beam=eave-truss,r=main?.235:wing?.177:.198
  block('plain',0,(depth-wall)/2,z,w,depth+wall,truss-z,wood,B)
  block('plain',0,0,truss,w+.36,d+.22,beam-.16,0x422820,B)
  quad('tie',polygon(0,0,w,d).map(p=>[...p,truss-.007]),0xb6a88f,B,spans.length,4)
  for(const k of signs){
    block('plaster',k*w/2,0,z,.4,d,truss-z,0xe0ae9f,W)
    block('base',k*w/2,0,z,.46,d,.82,0xbdb5ab,B,2.7)
    // Ochre returns and green dado, visible where the door line recedes.
    block('plain',k*(w/2-.2),-(depth+wall)/2,z,.03,depth-wall,truss-z-.02,0xc28758,B)
    block('plain',k*(w/2-.22),-(depth+wall)/2,z,.036,depth-wall,.85,jade,B)
    block('tie',k*w/2,0,truss,.52,d,.48*beam,0xe4d6be,B,3.4)
    block('dougong',k*w/2,0,truss+.48*beam,.67,d,.48*beam,0xe5dfcc,B,1.6)
  }
  for(const side of [0,2]){
    const front=side===0,pt=plane(0,0,side),panel=panelAt(shop,pt,depth)
    const windows=panelAt(shop,pt,(front?wall:depth)+.007)
    for(const x of nodes){
      column(shop,x,front?-depth:depth,z,truss,r)
      if(front)block('tie',x,-(depth+wall)/2,truss-.096,.32,depth-wall,.43,0xe8c899,B)
    }
    for(let i=0;i<spans.length;i++){
      const l=nodes[i],a=nodes[i+1],middle=Math.abs(i-(spans.length-1)/2)
      const door=middle===0||main&&front&&middle===1
      if(wing&&!front)windows('plaster',l,a,z,truss,.013,0xbe8c80)
      else screens(windows,l+.14,a-.14,z,truss,door,style)
      panel('tieLower',l,a,truss,truss+.28*beam,.1)
      panel('tie',l,a,truss+.28*beam,truss+.58*beam,.123)
      panel('dougong',l,a,truss+.58*beam,eave-.08,.03,0xe0cfb6,2)
      panel('plain',l,a,truss+.278*beam,truss+.297*beam,.14,gold)
      for(const k of signs){
        const u=k<0?l:a,q=(v,y)=>pt(u-k*v,depth+.128,truss-y)
        quad('spandrel',[q(0,.32),q(.57,.22),q(.94,0),q(0,0)],0xfad99d,B)
      }
      const count=wing?3:4
      for(let j=0;j<count;j++){
        const u=l+j*(a-l)/count
        for(let h=0;h<3;h++){
          const y=truss+beam*(.59+.11*h),len=.4+.21*h
          const [x,n]=pt(u,depth+.24*len,y)
          block('plain',x,n,y,.33+h*.17,len,.108*beam,h===1?blue:jade,B)
          panel('cuff',u-.101,u+.101,y,y+.11*beam,.75*len,0xefdbab)
        }
      }
    }
  }
}

// Hard gables have vertical masonry ends. At the two rear corners a diagonal
// cut in each of the adjacent slopes makes a common valley and a common hip.
function gable(shop,w,d,h,rise,turns=[]){
  const {block,band,grid,quad}=shop
  const slope=t=>h+rise*(.54*t+.46*t*t)
  for(const side of signs){
    const rows=[]
    for(let i=0;i<=8;i++){
      const t=i/8,v=side*d*(1-t)/2,z=slope(t)
      const end=k=>k*(w/2+(turns.includes(k)?v:0))
      rows.push(signs.map(k=>[[end(k),v,z],end(k)/2.7,t*d/3.19]))
      if(!i){
        band('rafterEnd',[end(-1),v,z-.18],[end(1),v,z-.18],.18,0xf5d5ae,R,Math.round(w/.34))
        band('plain',[end(-1),v,z-.24],[end(1),v,z-.24],.066,0x773320,R)
        quad('rafter',[[end(-1),v,z-.24],[end(1),v,z-.24],
          [end(1),v-side*1.24,z-.39],[end(-1),v-side*1.24,z-.39]],0xc8b69a,R,Math.round(w/.35))
      }
    }
    grid('glaze',rows,0xffedcf,R)
    for(const k of signs){
      const axis=v=>k*(w/2+(turns.includes(k)?v:0))
      const rib=[]
      for(let i=0;i<=8;i++){
        const t=i/8,y=slope(t),n=side*d*(1-t)/2,x=axis(n)
        rib.push([[-.173,-.06],[-.174,.096],[0,.19],[.174,.096],[.173,-.06]].map(
          ([a,b],j)=>[[x+a,n,y+b],d*t/3,j/4]))
        if(turns.includes(k)||i===0)continue
        const v=side*d*(1-(i-1)/8)/2
        quad('plain',[[x,v,h-.27],[x,n,h-.27],[x,n,y],[x,v,slope(t-.125)]],0x923c2c,W)
      }
      if(!turns.includes(k)||k===1)grid('ridge',rib,0xffeaca,R)
    }
  }
  block('ridge',0,0,h+rise-.073,w+.13,.37,.38,0xf7dfb9,R,2.8)
  for(const k of signs)if(!turns.includes(k)){
    shop.drum('plain',k*(w/2-.07),0,h+rise,.25,.162,.47,ochre,R,8)
    block('plain',k*(w/2-.135),0,h+rise+.38,.42,.17,.125,gold,R)
  }
}

function range(shop,w,d,bays,turns=[],entry=0){
  const {block}=shop,half=d/2-.97,z=.55,h=3.27
  const pitch=w/bays,pt=plane(0,0,0)
  platform(shop,0,0,w,d-1.06,z)
  block('plaster',0,0,z,w,d-1.96,3.31,0xc48778,W)
  block('base',0,0,z,w,d-1.85,.67,0xbfb7aa,B,3.2)
  const panel=panelAt(shop,pt,half+.064)
  for(let j=0;j<=bays;j++){
    const l=-w/2+j*pitch
    column(shop,l,-half-.16,z,h,.135)
    if(j===bays)break
    const door=(j-entry)%5===0
    screens(panel,l+.095,l+pitch-.095,z,h,door,'range')
    if(door)steps(shop,l+pitch*.5,-d/2-.53,1.66,.98,z)
  }
  block('tie',0,-half-.08,h,w,.48,.39,0xf2dcbb,B,pitch)
  block('dougong',0,-half-.04,h+.39,w,.67,.38,0xd4c4a3,B,pitch/2)
  block('plain',0,0,h+.44,w,d-1.3,.34,wood,B)
  gable(shop,w,d,4.09,d*.232,turns)
}

function galleries(shop){
  const {block}=shop
  // U-shaped 40593163 includes a northward projection of the rear range.
  for(const k of signs){
    const south=k<0?-13.53:-12.21,north=47.1,length=north-south
    range(frame(shop,k*21,(north+south)/2,-k*pi/2),length,8,17,[-k],2)
    block('plaster',k*21,north,.09,6.03,6.03,3.92,0xc58b7e,W)
    block('base',k*21,north,.084,6.1,6.1,.92,stone,B)
  }
  range(frame(shop,0,47.1,0),42,8,13,signs,1)
  const extension=frame(shop,6.07,51.96,0)
  extension.block('plaster',0,0,.09,8.79,2.75,3.62,0xdb9685,W)
  gable(extension,9.17,3.18,3.72,1.02)
}

// Blue ground and the three gilded Chinese characters on the plaque. The
// narrow second column indicates the Manchu inscription in relief only.
function tablet({block,quad},n,z,w,gate){
  const draw=(x,y,a,b,d,c)=>block('plain',x*w,n-d,z+y*w,a*w,.046,b*w,c,B)
  draw(0,-.46,.72,.92,0,red)
  draw(0,-.377,.53,.744,.05,gold)
  draw(0,-.361,.503,.713,.073,gate?0x225290:0x193586)
  for(const k of signs){
    draw(k*.337,-.519,.084,.89,.01,red)
    for(const s of signs){
      draw(k*.337,s*.38-.036,.162,.119,.022,red)
      draw(k*.302,s*.38-.024,.219,.017,.049,gold)
    }
  }
  const stroke=(a,b,c,d,r=.0063)=>{
    const theta=Math.atan2(d-b,c-a)
    const point=(x,y,k)=>[(x-k*r*Math.sin(theta))*w,n-.1,z+(y+k*r*Math.cos(theta))*w]
    quad('plain',[point(a,b,1),point(a,b,-1),point(c,d,-1),point(c,d,1)],0xffd276,B)
  }
  const glyph=(top,segments)=>{
    for(const line of segments)for(let i=2;i<line.length;i+=2){
      const x=j=>-.195+line[j]*.014,y=j=>top-.015*line[j]
      stroke(x(i-2),y(i-1),x(i),y(i+1))
    }
  }
  glyph(.318,[[5,0,5,3],[1,1,9,1],[2,3,8,3],[1,4,9,4,8,5],[3,5,6,5,6,6],
    [0,7,10,7],[1,8,4,8,4,11,1,11,1,8],[5,9,10,9],[8,8,8,12,7,12],[5,10,6,11]])
  glyph(.083,[[5,0,6,1],[10,2,1,2,1,9,0,11],[3,4,8,4,8,8,3,8],[2,6,10,6],
    [5,3,5,12,4,12],[2,9,3,10],[2,12,5,10],[5,8,9,12],[7,10,9,9]])
  glyph(-.16,gate?[[1,12,1,1,4,1,4,6,1,6],[1,3,4,3],[9,12,9,1,6,1,6,6,9,6],
    [6,3,9,3],[9,12,8,12]]:[[5,0,6,1],[0,4,0,2,10,2,10,4],[2,4,8,4,8,7,2,7,2,4],
    [5,7,4,8],[1,9,9,9,9,12,1,12,1,9]])
  for(const [y,count] of [[.315,5],[.126,8],[-.176,5]]){
    stroke(.116,y,.116,y-count*.032)
    for(let i=0;i<count;i++){
      const v=y-i*.032
      stroke(.116,v,i%3?.148:.075,v-.024)
      if(i%2)stroke(.075,v-.021,.108,v-.013)
    }
  }
}

function dividingWall(shop,x,n,length,h,opening=0){
  const {block}=shop
  for(const k of opening?signs:[0]){
    const w=opening?(length-opening)/2:length,a=x+k*(w+opening)/2
    block('base',a,n,.08,w,.67,.53,0xb8afa1,W,3.7)
    block('plaster',a,n,.61,w,.53,h-.61,0xd6a293,W)
  }
  if(opening){
    block('tie',x,n,h-.55,opening,.56,.55,0xd1c9b4,W)
    block('plain',x-opening*.397,n+.28,.1,opening*.18,.62,h-.67,red,W)
  }
  for(const s of signs)shop.quad('glaze',[[x-length/2,n+s*.52,h],[x+length/2,n+s*.52,h],
    [x+length/2,n,h+.38],[x-length/2,n,h+.38]],0xffdfb5,R,length/2.7,.42)
  block('ridge',x,n,h+.335,length,.27,.17,0xffe4b5,R,3)
}

function gate(shop){
  const {block,drum,quad,face}=shop
  function pier(x,w,z,inner){
    const a=w/2-.125
    block('base',x,0,.08,w+.06,1.11,.97,inner?white:0xb18c53,W,2)
    block('panel',x,0,.94,w+.15,1.19,.17,inner?white:0xd5a452,W)
    block('plaster',x,0,1.11,w,.94,z-1.1,0xe7aa99,W)
    for(const s of signs){
      block('plain',x+s*a,0,1.12,.185,1.05,z-1.12,ochre,W)
      for(const k of signs){
        const high=k===1?z:1.12
        face('plain',[[x+s*a,-.51,high],[x+s*(a-.62),-.51,high],[x+s*a,-.51,high-.6*k]],jade,W)
      }
    }
    // Raised yellow-glazed peony medallions on the flanking red panels.
    const y=(z+1.11)/2,point=(t,r,b)=>[x+r*Math.cos(t),-b,y+r*(inner?1.34:1)*Math.sin(t)]
    for(let j=0;j<24;j++){
      const t=j*pi/12,a=(j+1)*pi/12
      for(const [r,b,c] of [[.453,.52,gold],[.416,.54,jade],[.241,.58,ochre]]){
        const p=u=>point(u,r*(1+.09*Math.cos(8*u)),b)
        face('plain',[[x,-b,y],p(t),p(a)],c,W)
      }
      if(j%3===0)quad('plain',[point(t,.062,.59),point(t-.25,.21,.59),
        point(t,.378,.59),point(t+.25,.21,.59)],gold,W)
    }
  }
  for(const k of signs){
    pier(2.24*k,1.5,4.04,true)
    pier(4.8*k,3.61,3.06,false)
    const side=frame(shop,4.8*k,0,0)
    side.block('tie',0,0,3.06,3.63,1.08,.42,0xd6c687,W)
    gable(side,3.73,1.91,3.55,.46)
    dividingWall(shop,k*11.76,0,10.32,3.12,1.73)
    // Open paired leaves set behind the jambs, leaving a walk-through.
    const leaf=frame(shop,k*1.39,.73,-k*1.45)
    leaf.block('plain',0,0,.135,1.4,.13,3.31,red,B)
    for(let i=0;i<9;i++)for(let j=0;j<5;j++)
      leaf.block('plain',(j-2)*.259,-.087,.34+i*.357,.064,.064,.064,0xc39c59,B)
    for(const y of [.36,3.24])leaf.block('bronze',k*.31,-.081,y-.088,.67,.053,.173,gold,B)
    for(const [z,r,t,h] of [[.1,.41,.32,.16],[.26,.32,.158,.57],[.83,.158,.34,.44],[1.27,.41,.41,.1]])
      drum('base',k*4.37,-1.43,z,r,t,h,white,B,8)
  }
  block('plain',0,0,3.45,3.07,1.02,.59,red,B)
  for(const x of [-.93,-.31,.31,.93])block('plain',x,-.55,3.7,.205,.2,.19,gold,B)
  block('plain',0,0,4.04,6.02,1.1,.71,jade,W)
  for(const z of [4.04,4.36,4.69])block('plain',0,0,z,6.04,1.15,.045,ochre,W)
  block('dougong',0,0,4.75,6.1,1.42,.47,0xe2c594,B,1.09)
  palaceRoof(shop,0,0,6.8,3.89,5.27,.85,3.84,0,0,false,true)
  tablet(shop,-.79,4.62,1.06,true)
}

function hall(shop,main){
  const floor=1.64,z=main?7.17:6.15
  platform(shop,0,0,main?21.93:20.45,main?14.52:10.48,floor)
  if(main){
    platform(shop,0,-9.39,18.24,4.27,floor)
    steps(shop,0,-14.81,5.63,3.21,floor,true)
    for(const k of signs){
      steps(shop,6.51*k,-14.81,3.57,3.21,floor)
      steps(frame(shop,k*9.15,-9.51,k*pi/2),0,-2.68,2.52,2.68,floor)
    }
    timber(shop,'main',20.14,12.72,floor,5.21,z)
    tablet(shop,-6.98,6.18,1.22,false)
    palaceRoof(roofKit(shop,.48),0,0,26.66,17.1,z,3.58,16.32,0,1,false,true)
  }else{
    timber(shop,'rear',18.64,9.01,floor,4.61,z)
    palaceRoof(roofKit(shop,.41),0,0,24.55,11.86,z,2.94,15.16,0,1,false,true)
  }
}

// Crown positions relative to the two yards in both June and December 2025.
// The pear blossoms in the Museum's photographs are seasonal.
export const shoukangTrees=[
  [-297.66,609.22,8.3,3.47],[-276.43,609.72,6.4,2.91],
  [-297.6,602.8,4.8,2.43],[-275.45,601.85,5.3,2.24],
  [-293.4,590.1,10.6,3.95],[-279.75,590.69,11.35,4.19]
]

export function buildShoukang(shop,ways){
  const main=ways.get(40593166)
  if(!main)return []
  const built=[],angle=-.022,c=Math.cos(angle),s=Math.sin(angle)
  const court=frame(shop,main.x,main.n,angle)
  // Each mapped centre is retained, including the slight offset of the gate.
  const draw=(id,turn,fn)=>{
    const q=ways.get(id)
    if(!q)return
    const dx=q.x-main.x,dn=q.n-main.n
    const x=dx*c+dn*s,n=dn*c-dx*s
    fn(frame(court,x,n,turn),x,n)
    built.push(id)
  }
  court.block('court',0,4,.102,35,82,0,0xc6beb4,'ground',.48)
  court.block('court',2,-51.27,.099,36,27.92,0,0xc9c5bb,'ground',.55)
  draw(40593166,-.0065,site=>hall(site,true))
  draw(40593167,-.008,(site,x,n)=>{
    hall(site,false)
    const north=n-5.23
    platform(court,x/2,(7.25+north)/2,9.11,north-7.25,1.64)
    for(const k of signs)court.block('slab',x/2+k*4.48,(7.25+north)/2,1.64,.2,north-7.25,.038,white,B,1.4)
  })
  draw(40593168,0,site=>{
    // Two successively lower transverse roofs above the through passage.
    platform(site,0,0,7.45,9.66,1.64)
    site.block('plaster',0,0,1.64,7.24,9.63,3.66,0xb28076,W)
    for(const k of signs){
      const a=frame(site,0,k*2.11,0)
      gable(a,8.25,4.33,k<0?5.55:5.14,1.32)
      site.block('tie',3.61*k,0,4.72,.51,8.4,.41,0xd7ba98,B,2.6)
    }
  })
  if(ways.has(40593163)){
    galleries(court)
    built.push(40593163)
  }
  for(const k of signs){
    const east=k>0,turn=-k*pi/2
    draw(east?40593165:40593164,turn,site=>{
      platform(site,0,0,13.02,8.46,.86)
      steps(site,0,-5.91,4.06,1.61,.86)
      timber(site,'wing',12.44,7.3,.86,4.07,5.39)
      gable(site,13.18,east?9.43:9.54,5.39,2.78)
    })
    draw(east?40593162:40593161,turn,site=>range(site,east?11.07:10.9,east?7.22:7.98,3,[],1))
    dividingWall(court,k*14.25,.03,8.15,2.99,1.55)
    dividingWall(court,k*13.98,28.96,9.27,2.85,1.65)
  }
  draw(42509065,.009,gate)
  draw(40593160,pi/2,site=>{
    range(site,23.43,6.76,7,[],3)
    dividingWall(site,0,-5.07,27.94,3.39)
  })
  draw(40593159,0,site=>{
    range(site,38.68,6.98,11,[],2)
    dividingWall(site,0,9.83,38.72,3.42)
  })
  return built
}
