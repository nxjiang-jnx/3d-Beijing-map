import {frame, roofKit} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'
import {plane, polygon, signs} from './palaceSurface.js'

// 中右门、中左门、后右门、后左门. OSM © OpenStreetMap contributors, ODbL,
// relations 8855570–73. The outlines include both approaches. The roofs,
// landings and the differences between the two flanking galleries use the
// separate building parts, checked against both 2025 orthophotos.
// https://commons.wikimedia.org/wiki/File:Forbidden_City_Beijing_(3020012616).jpg
// https://commons.wikimedia.org/wiki/File:View_of_Houzuomen_Gate_of_Forbidden_City.jpg
// https://commons.wikimedia.org/wiki/File:Forbidden_City_IMG_4322_Supreme_Harmony_courtyard_east.jpg
// https://zh.wikipedia.org/wiki/太和殿 and https://zh.wikipedia.org/wiki/保和殿
// DPM 236465 for the adjoining Taihe terrace, 236540 for the terminology
// and joinery of the related Xiehe Gate. These four have only ONE open bay
// in the photographs. Heights and decoration are estimates from those views.

const B='building',R='roof',W='wall',pi=Math.PI
const white=0xece8de,stone=0xc3c0b5,ash=0xa09c94,wood=0x55251d
const red=0x923728,gilt=0xd6a14c,green=0x20514b,blue=0x2d4259
const bottom=.112,middleDeck=4.64,frontDeck=3.2,wingDeck=2.48
const shift=-.475,half=11.705,landing=10.802

function base({block},x,n,w,d,z){
  block('base',x,n,.082,w,d,z-.285,0xaba79c,B,3.43)
  block('plain',x,n,.148,w+.13,d+.13,.214,ash,B)
  block('panel',x,n,z-.39,w+.081,d+.081,.185,stone,B,2.2)
  block('slab',x,n,z-.206,w+.233,d+.233,.206,0xe5e3da,B,1.23)
}

// The slopes are laid in transverse brick courses. The light kerbs sit
// outside the brickwork and carry a carved railing on the wide approaches.
function ramp(shop,x,n,w,d,z,rails){
  const {quad,block}=shop
  const p=(u,t,v=0)=>[x+u,n+t*d,bottom+(z-bottom)*t+v]
  const edge=rails?.44:.25,a=w/2-edge
  const count=Math.round(d/(rails?.275:.35))
  for(let i=0;i<count;i++){
    const l=i/count,r=(i+1)/count
    quad('path',[p(-a,l,.019),p(a,l,.019),p(a,r),p(-a,r)],0x9f9fa1,B,w/.67,1,0,i)
    quad('plain',[p(-a,l,-.004),p(a,l,-.004),p(a,l,.019),p(-a,l,.019)],ash,B)
  }
  for(const k of signs){
    const u=a*k,b=k*w/2
    quad('base',[[x+b,n,.08],[x+b,n+d,.08],p(b,1,.103),p(b,0,.103)],stone,B,d/2.4)
    quad('slab',[p(u,0,.103),p(b,0,.103),p(b,1,.103),p(u,1,.103)],white,B,1,d/.96)
    quad('base',[p(u,0),p(u,1),p(u,1,.103),p(u,0,.103)],stone,B,d/1.22)
    block('base',x+(u+b)/2,n,.09,edge,.13,.134,stone,B)
    if(rails){
      balustrade(shop,p((u+b)/2,0,.092),p((u+b)/2,1,.092))
      block('panel',x+b,n,.082,.49,.45,.74,white,B)
    }
  }
}

function column({drum},x,n,z,h,r){
  drum('base',x,n,z,r*1.37,r*1.3,.165,white,B,10)
  drum('plain',x,n,z+.165,r*1.266,r*1.08,.113,stone,B,10)
  drum('column',x,n,z+.278,r,r*.948,h-z-.26,0xd68877,B,12)
  drum('cuff',x,n,h-.066,r*.99,r*1.039,.719,0xf6e2ce,B,12)
}

function beam(shop,pt,l,r,b,z,h,detail){
  const {band,quad,block}=shop
  const stripe=(mat,t,f,off,u=1)=>band(mat,pt(l,b+off,z+t*h),pt(r,b+off,z+t*h),f*h,0xffedcd,B,u)
  stripe('tieLower',0,.262,.078)
  stripe('tie',.262,.295,.115)
  stripe('dougong',.557,.436,.011,Math.max(2,Math.round((r-l)/1.37)))
  for(const k of signs){
    const a=k===1?r:l
    const p=(x,d)=>pt(a-k*x*(r-l)*.242,b+.173,z-d)
    quad('spandrel',[p(0,.4),p(.5,.26),p(1,0),p(0,0)],0xe7c987,B)
  }
  if(!detail)return
  const count=Math.max(2,Math.round((r-l)/1.308))
  for(let j=0;j<count;j++){
    const u=l+(r-l)*j/count
    for(let f=0;f<3;f++){
      const d=.48+.245*f,w=.334+f*.184,y=z+h*(.568+.127*f)
      const [x,n]=pt(u,b+.33*d,y),[X,N]=pt(u+w,b+1.33*d,y)
      block('plain',x,n,y,Math.abs(X-x),Math.abs(N-n),.128*h,f===1?green:blue,B)
      band('cuff',pt(u-.109,b+.84*d,y),pt(u+.109,b+.84*d,y),.118*h,0xffdfa9,B)
    }
  }
}

function windowBay({quad},pt,l,r,b,z,h,narrow){
  const panel=(mat,u,v,H,Y,off,col)=>quad(mat,[pt(u,b+off,H),pt(v,b+off,H),
    pt(v,b+off,Y),pt(u,b+off,Y)],col,B)
  const a=l+.25,c=r-.25,sill=z+.91
  panel('plain',l,r,z,h,.018,wood)
  panel('base',l,r,z,sill,.057,ash)
  panel('plain',l,r,sill-.12,sill,.18,red)
  for(let i=0;i<(narrow?2:4);i++){
    const w=(c-a)/(narrow?2:4),x=a+i*w
    panel('door',x,x+w,sill,h,.034,0xd29e85)
    panel('lattice',x+.071,x+w-.071,sill+.145,h-.24,.061,0xf1d5bd)
    for(const u of [x+.047,x+w-.047]){
      panel('plain',u-.032,u+.032,sill,h,.103,red)
      panel('plain',u-.012,u+.012,sill+.04,h-.04,.114,gilt)
    }
  }
  for(const y of [sill+.077,h-.187])panel('plain',a,c,y,y+.047,.112,gilt)
}

function gate(shop,k,links){
  const {block,quad}=shop
  const forecourt=!!links
  const deck=forecourt?frontDeck:middleDeck,eave=deck+6.74
  base(shop,0,0,2*half,2*landing,deck)
  for(const side of [0,2]){
    const s=side===0?1:-1,pt=plane(0,0,side)
    ramp(frame(shop,shift,0,side?pi:0),0,-landing-16.95,11.35,16.95,deck,true)
    for(const j of signs){
      balustrade(shop,pt(j*half,landing,deck),pt(j*5.46+shift*s,landing,deck))
      const end=forecourt?6.72-s*(links.get(j*s)?.n??0):j*k*s>0?6.18:1.07
      balustrade(shop,pt(j*half,landing,deck),pt(j*half,end,deck))
      if(forecourt)block('base',j*half,-s*(landing-.092),.09,.38,.38,deck-.09,white,B)
    }
  }
  const xs=[-10.65,-8.26,-3.2,3.2,8.26,10.65],front=6.08,wall=forecourt?.35:3.81,clear=2.71
  const top=deck+4.74
  for(const s of signs){
    const x=s*(clear+10.65)/2
    block('plain',x,0,deck,10.65-clear,2*wall,top-deck+.37,wood,B)
    block('plaster',s*10.715,0,deck,.58,12.29,top-deck,0xd6998e,W)
    block('base',s*10.728,0,deck,.649,12.33,.91,0xb5b0a9,B,3.1)
    // Recessed, open centre leaves against the throat of the passage.
    block('column',s*2.58,1.27,deck+.048,.181,2.59,5.07,0xac6659,B)
    block('plain',s*2.579,2.54,deck+.048,.21,.134,5.07,0x6d221b,B)
    for(const n of [0,2.55])column(shop,s*clear,n,deck,top+.31,.182)
    if(forecourt){
      column(shop,s*8.26,0,deck,top,.227)
      for(let i=0;i<9;i++)for(let j=0;j<9;j++){
        const n=.194+.27*i,y=deck+.43+.517*j
        // Brass bosses viewed from inside the open gateway.
        const ring=a=>[s*2.484,n+.056*Math.sin(a),y+.056*Math.cos(a)]
        for(let l=0;l<5;l++)shop.face('plain',[ring(l*2*pi/5),ring((l+1)*2*pi/5),
          [s*2.433,n,y]],l<2?0xcc9541:0x8d5628,B)
      }
    }
  }
  block('plain',0,0,top+.34,21.68,12.36,eave-top-.52,wood,B)
  quad('tie',polygon(0,0,21.61,12.15).map(p=>[...p,top+.315]),0x9a8f79,B,5,3)
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side),end=side%2
    const points=end?[-front,0,front]:xs,b=end?10.65:front
    for(let j=0;j<points.length-1;j++){
      const a=points[j],c=points[j+1],centre=!end&&j===2
      const [x,n]=pt(a,b,0)
      column(shop,x,n,deck,top,centre||!end&&j===3?.287:.238)
      const z=top+(centre?.51:0)
      beam(shop,pt,a,c,b,z,eave-z-.037,!end)
      if(!end&&!centre){
        const narrow=j===0||j===4
        if(forecourt)screenBay(shop,pt,a,c,wall,deck,top+.33,narrow)
        else windowBay(shop,pt,a,c,wall,deck,top+.33,narrow)
      }
    }
  }
  // The gallery-side short span is visibly narrower than the main opening.
  palaceRoof(roofKit(shop,.495),0,0,26.58,17.61,eave,5.79,18.57,0,1,false,true)
  if(forecourt)gildedGables(shop,eave)
}

// A stepped red firewall from the hall flank descends across the three
// marble levels to the gate platform. Keep each change of height visible.
function firewall(shop,k,rear){
  // OSM steps down at individual masonry joints. Continue the high end
  // under the hall eaves to the returns 638449344/326 and 638473385/373.
  const [length,d,high,mid]=k>0?(rear?[35.98,2.74,26.33,4.83]:[30.29,2.13,20.37,5.03]):
    (rear?[40.55,2.57,28.47,4.95]:[33.06,1.69,19.7,5.89])
  const end=length/2
  const build=(a,b,h)=>{
    const x=k*((a+b)/2-end),w=b-a
    const pier=(u,width,z,top)=>shop.block('plaster',u,0,z,width,d,top-z,0xd69b8e,W)
    if(a<0){
      const door=k*(6.7-end),doorWidth=2.52
      const l=x-w/2,r=x+w/2,L=door-doorWidth/2,U=door+doorWidth/2
      pier((l+L)/2,L-l,.081,h)
      pier((r+U)/2,r-U,.081,h)
      pier(door,doorWidth,11.42,h)
      shop.block('tie',door,0,11.28,3.16,d+.29,.41,0xe5c8a1,B)
      for(const s of signs){
        shop.block('column',door+s*1.21,0,8.13,.18,d+.13,3.17,0xbc755f,B)
        shop.block('plain',door+s*1.027,.45,8.13,.134,1.37,3.16,red,B)
        shop.quad('glaze',[[door-1.91,s*(d/2+.82),11.76],[door+1.91,s*(d/2+.82),11.76],
          [door+1.91,s*d/2,12.31],[door-1.91,s*d/2,12.31]],0xecd2ad,R,1.52,.64)
      }
    }else pier(x,w,.081,h)
    shop.block('plain',x,0,h-.22,w,d+.284,.24,0x6d4127,W)
    for(const s of signs)shop.quad('glaze',[[x-w/2,s*(d/2+.26),h],[x+w/2,s*(d/2+.26),h],
      [x+w/2,0,h+.66],[x-w/2,0,h+.66]],0xfcead1,R,w/2.72,.77)
    shop.block('ridge',x,0,h+.593,w+.104,.339,.31,0xffe6c9,R,3.26)
  }
  build(rear?-4.5:-2.51,high,14.27)
  build(high,high+mid,12.32)
  build(high+mid,length+1.68,9.78)
}

// The intermediate room sits on the gallery side of the gate. Its outer
// edge returns into the long roof at Zhongmen and the Chonglou at Houmen.
function returnRange(shop,w,d){
  const {block}=shop,depth=d/2-1.13,wall=depth-1.16,deck=middleDeck
  base(shop,0,0,w,d+2.23,deck-.06)
  block('plaster',0,0,deck-.06,w,wall*2,4.19,0xb77870,W)
  block('plain',0,0,8.07,w,2*depth+.29,.96,wood,B)
  for(const side of [0,2]){
    const pt=plane(0,0,side)
    const span=w-.46
    for(let i=0;i<=3;i++){
      const l=span*(i/3-.5),r=l+span/3
      const [x,n]=pt(l,depth,deck)
      column(shop,x,n,deck-.06,8.13,.161)
      if(i===3)continue
      windowBay(shop,pt,l,r,wall,deck-.06,8.07,true)
      beam(shop,pt,l,r,depth+.15,8.05,.98,true)
    }
    balustrade(shop,pt(-w/2,d/2+1.01,deck-.06),pt(w/2,d/2+1.01,deck-.06))
  }
  longRoof(shop,w,d,9.15,2.32)
}

function longRoof(shop,w,d,h,rise){
  const {block,band,grid,quad}=shop
  const length=w/2,depth=d/2
  for(const k of signs){
    const rows=[]
    for(let i=0;i<=8;i++){
      const t=i/8,n=k*depth*(1-t),z=h+rise*(.56*t+.44*t*t)
      rows.push(signs.map(s=>[[s*length,n,z],s*length/2.61,t*depth/1.54]))
      if(!i){
        band('rafterEnd',[-length,n,h-.243],[length,n,h-.243],.247,0xfadfc4,R,Math.round(w/.342))
        quad('rafter',[[-length,n,h-.236],[length,n,h-.236],
          [length,n-k*1.43,h-.48],[-length,n-k*1.43,h-.48]],0xb3957c,R,Math.round(w/.362))
      }
    }
    grid('glaze',rows,0xfbe4c6,R)
    for(const end of [0,1]){
      const rib=rows.map(line=>{
        const [[x,n,z],,v]=line[end]
        return [[-.14,0],[-.145,.094],[0,.19],[.145,.094],[.14,0]].map(([a,b],i)=>[[x+a,n,z+b],v,i/4])
      })
      grid('ridge',rib,0xf8d49a,R)
      for(let i=1;i<rows.length;i++){
        const a=rows[i-1][end][0],b=rows[i][end][0]
        quad('plain',[[a[0],a[1],h-.23],[b[0],b[1],h-.23],b,a],0x913728,W)
      }
    }
  }
  block('ridge',0,0,h+rise-.052,w+.2,.398,.361,0xffe6bb,R,2.52)
  block('plain',0,0,h+rise+.286,w+.265,.431,.083,0xd69841,R)
}

function gallery(shop,ways,k){
  const east=k>0,plinth=ways.get(east?40798575:40798580)
  const roof=ways.get(east?638513256:638513257)
  if(!plinth||!roof)return
  const w=east?148.02:147.43,d=east?12.87:13.73,angle=-k*pi/2-(east?.00694:.0152)
  const platform=frame(shop,plinth.x,plinth.n,angle)
  const site=frame(shop,roof.x,roof.n,angle),{block}=site
  const z=2.11,v=d/2-1.29,y=6.17,h=7.58,pt=plane(0,0,0)
  base(platform,0,0,w,east?16.34:19.54,z)
  block('plaster',0,1.19,z,w-.82,d-4.61,h-z-.19,0xbe8279,W)
  block('base',0,1.16,z,w-.69,d-4.38,.943,0xaca7a2,B,3.86)
  block('plain',0,0,y+.014,w-.68,d-1.9,1.22,wood,B)
  const bays=37,pitch=(w-1.07)/bays,back=d/2-3.5
  for(let i=0;i<=bays;i++){
    const a=(i-bays/2)*pitch,b=a+pitch
    column(site,a,-v,z,y,.19)
    if(i===bays)continue
    beam(site,pt,a,b,v,y,h-y-.103,false)
    if(i%5===2)block('door',(a+b)/2,-back-.061,z,pitch-.27,.128,y-z,0xb88478,B,.97)
    else windowBay(site,pt,a,b,back+.088,z,y,true)
  }
  for(const side of signs){
    const x=side*(w/2-.19)
    block('plaster',x,0,z,.42,d-2.49,h-z-.11,0xc59488,W)
  }
  longRoof(site,w,d,h,3.97)
  // Independently mapped treads, not regularly spaced projections.
  const steps=east?[638513213,638513212,638513211,638513210,638846982]:
    [638513214,638513215,638513216,638513217,638513218]
  for(const id of steps){
    const q=ways.get(id)
    if(!q)continue
    const run=Math.hypot(q.w,q.d)+.158
    ramp(frame(shop,q.x,q.n,angle),0,-run/2,id===638513216?4.15:3.13,run,z,false)
  }
}

// South of Hongyi Ge and Tiren Ge. The parent polygons include the two
// projecting ramps, so a bounding-box hall would move the west ridge
// almost four metres into the court. Use each roof and plinth separately.
// OSM © contributors, 638590074/075, parts 638590196–221, 240/241,
// 249/250, 254/256/257/262. Compare the ramps and brick courses in
// https://commons.wikimedia.org/wiki/File:Forbidden_City_IMG_4322_Supreme_Harmony_courtyard_east.jpg
// and the tile-capped returns visible beyond the railings in
// https://commons.wikimedia.org/wiki/File:Hong_Yi_Ge.jpg .
// Bay count, lattice pattern, drainage slots and wall finishes inferred.
function raisedWalk(shop,q,z){
  const p=q.p.slice()
  if(Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<.01)p.pop()
  shop.wall('base',p,.08,z-.32,0xa5a398,B,2.66)
  shop.wall('panel',p,z-.24,.108,stone,B,1.97)
  shop.wall('slab',p,z-.132,.132,0xe1ded1,B,1.22)
  shop.horizontal('path',p,z,0xe1dacd,B,1.17,.72)
}

function shortWall(shop,q,width,h,crown,start=0,end=0){
  // Obtain the true centre line from the two short edges. Some outlines
  // have intermediate points where the wall meets a guardroom.
  const center=n=>{
    const xs=q.p.filter(p=>Math.abs(p[1]-n)<.31).map(p=>p[0])
    return (Math.min(...xs)+Math.max(...xs))/2
  }
  const a=center(q.n-q.d/2),b=center(q.n+q.d/2)
  const angle=Math.atan2(q.d,b-a),w=Math.hypot(b-a,q.d)-start-end
  const x=(a+b+(start-end)*Math.cos(angle))/2
  const g=frame(shop,x,q.n+(start-end)*Math.sin(angle)/2,angle)
  const {block,quad,band}=g
  block('base',0,0,.081,w,width+.08,1.04,0xa29b8c,W,2.43)
  block('plaster',0,0,1.121,w,width,h-1.121,0xd7aca2,W)
  block('plain',0,0,h-.206,w,width+.138,.18,wood,W)
  block('tie',0,0,h-.039,w,width+.242,.182,0xd9b797,W,2.99)
  const runs=Math.round(w/.287)
  for(const k of signs){
    const y=k*(width/2+.19)
    quad('glaze',[[-w/2,y,h+.16],[w/2,y,h+.16],[w/2,0,crown],[-w/2,0,crown]],0xf1d8ac,R,runs/8,1.22)
    band('endTile',[-w/2,y,h+.045],[w/2,y,h+.045],.128,0xffebc4,R,runs)
    g.face('plain',[[w*k/2,-y,h+.154],[w*k/2,y,h+.154],[w*k/2,0,crown]],0xb07b41,R)
  }
  block('ridge',0,0,crown-.086,w+.06,.294,.231,0xffdfa6,R,2.39)
}

function forecourtRange(shop,ways,east){
  const ridge=ways.get(east?638590221:638590209)
  const deck=ways.get(east?638590256:638590257)
  const body=ways.get(east?638590216:638590214)
  if(!ridge||!deck||!body)return false
  const angle=(east?-1:1)*pi/2-.01865
  const g=frame(shop,ridge.x,ridge.n,angle),{block}=g
  const z=2.02,w=51.72,d=10.47,inner=d/2-1.64
  raisedWalk(shop,deck,z)
  const pitch=w/13,head=5.79,pt=plane(0,0,0)
  block('plaster',0,.78,z,w,d-1.62,4.922,0xc99487,W)
  block('base',0,.78,z,w+.069,d-1.54,.81,0xa6a399,W,2.27)
  block('plain',0,0,head,w+.17,d+.11,1.14,wood,B)
  for(let i=0;i<=13;i++){
    const a=w*(i/13-.5),b=a+pitch
    column(g,a,-5.21,z,head,.197)
    if(i===13)continue
    beam(g,pt,a,b,5.32,head,1.165,false)
    if(i===3||i===9){
      for(const k of signs){
        const u=(a+b)/2+k*pitch*.218
        block('door',u,-inner-.046,z,pitch*.427,.12,head-z,0xc88c7f,B,1.04)
        block('plain',u,-inner-.129,z+.16,.051,.046,head-z-.26,red,B)
        block('bronze',(a+b)/2+k*.173,-inner-.14,z+1.39,.13,.069,.157,0xbb9658,B)
      }
      block('slab',(a+b)/2,-inner-.23,z+.012,pitch-.29,.69,.129,white,B,1.04)
    }else windowBay(g,pt,a,b,inner+.04,z,head,true)
  }
  for(const k of signs){
    block('plaster',k*(w/2-.142),0,z,.32,d-.06,4.78,0xd6a796,W)
    // Short walls visible at both ends, separated from the pitched roof.
    const wall=ways.get(east?(k>0?638590196:638590202):(k>0?638590206:638590198))
    if(wall){
      const south=wall.n<ridge.n
      shortWall(shop,wall,south?(east?1.18:1.54):(east?1.9:2.1),5.97,6.92,south?1.52:0,0)
    }
  }
  palaceRoof(roofKit(g,.64),0,0,56.71,13.88,7.04,6.51,47.73,0,1,false,true)
  for(const id of east?[638590240,638590241]:[638590249,638590250]){
    const step=ways.get(id)
    if(!step)continue
    const run=Math.hypot(step.w,step.d*.02)
    const landing=frame(shop,step.x,step.n,(east?-1:1)*pi/2-(east?.004:.037))
    ramp(landing,0,-run/2,step.d-.18,run+.078,z,false)
    // Arched drainage holes next to the flanking ramps.
    for(const s of signs){
      const u=s*(step.d/2+1.12),y=run/2-.049
      landing.block('plain',u,y,.12,.592,.17,.41,0x32312e,B)
      for(let i=0;i<10;i++){
        const p=t=>[u+.296*Math.cos(pi*t),y-.091,.527+.279*Math.sin(pi*t)]
        landing.face('plain',[[u,y-.091,.525],p(i/10),p((i+1)/10)],0x32312e,B)
      }
    }
  }
  return true
}

export function buildForecourt(shop,ways){
  const ids=[]
  for(const east of [false,true]){
    const wall=ways.get(east?638807739:638807747)
    if(wall){
      shortWall(shop,wall,east?2.81:3.23,7,8.49,.19,-2.85)
      ids.push(wall.id)
    }
    const bay=east?638590074:638590075
    if(ways.has(bay)&&forecourtRange(shop,ways,east))ids.push(bay)
    const id=east?638590133:638590146,deck=ways.get(east?638590254:638590262)
    const link=ways.get(east?638590174:638590171)
    if(!ways.has(id)||!deck||!link)continue
    raisedWalk(shop,deck,2.02)
    shortWall(shop,link,east?1.87:2.11,6.02,6.95,-.51,-.36)
    // The tower deck is two metres above the short terrace.
    const g=frame(shop,deck.x+(east?-1.52:1.52),deck.n,-.011)
    for(let i=0;i<12;i++){
      const top=4-1.98*i/12
      g.block('base',0,-deck.d/2+.197+i*.386,2.02,7.96,.389,top-2.02,0xc5c2b7,B,1.83)
      g.block('slab',0,-deck.d/2+.361+i*.386,top-.059,8.04,.118,.06,white,B,1.24)
    }
    for(const k of signs)balustrade(g,[4.02*k,-deck.d/2,4],[4.02*k,-deck.d/2+4.63,2.02])
    ids.push(id)
  }
  return ids
}

export function buildMiddleGates(shop,ways){
  const ids=[]
  for(const k of signs){
    const east=k>0,wing=east?638513244:638513245
    if(ways.has(wing)&&ways.has(east?40798575:40798580)&&ways.has(east?638513256:638513257)){
      gallery(shop,ways,k)
      ids.push(wing)
    }
    const gates=east?[[638507783,638517041],[638507747,638507491]]:
      [[638507841,638517042],[638507769,638507502]]
    for(const [index,[id,wall]] of gates.entries()){
      const q=ways.get(id),rear=index===1
      if(!q)continue
      const site=frame(shop,q.x,q.n,rear?-.01423:-.01382)
      gate(site,k)
      ids.push(id)
      const link=ways.get(east?(rear?638460864:638449259):(rear?638460865:638449270))
      if(link){
        firewall(frame(shop,link.x,link.n,-.0157),k,rear)
        ids.push(link.id)
      }
      const side=ways.get(wall)
      if(!side)continue
      // Extend the western and eastern returns behind the frontmost column
      // to meet the respective eaves, leaving no opening above the stone.
      const a=q.x+k*11.79,b=rear?(east?100.35:-99.35):(east?104.63:-106.5)
      returnRange(frame(shop,(a+b)/2,side.n,-.0141),Math.abs(b-a),rear?11.18:9.18)
      ids.push(wall)
    }
    const [south,north]=gates.map(([id])=>ways.get(id))
    if(south&&north){
      const path=frame(shop,(north.x+south.x)/2+shift,(north.n+south.n)/2,
        -Math.atan2(north.x-south.x,north.n-south.n))
      path.block('path',0,0,.101,11.17,north.n-south.n-55.25,0,0xb4b3ac,'road',.742)
    }
  }
  return ids
}

// 贞度门 and 昭德门 beside Taihemen. The 2025 summer and winter imagery
// shows a continuous roof on each link, with the shorter western outer range.
// OSM © contributors, ODbL: 638320792–3, stonework 638320802/855,
// 638329298/305, 638344288/306. The three main landings use a common datum.
// South: https://www.dpm.org.cn/explore/building/236439.html
// https://commons.wikimedia.org/wiki/File:Forbidden_City_Gate_of_Supreme_Harmony_panoramic.jpg
// https://commons.wikimedia.org/wiki/File:Beijing_(November_2016)_-_345.jpg
// https://commons.wikimedia.org/wiki/File:Gate_of_Manifest_Virtue_20160826.jpg
// North: https://commons.wikimedia.org/wiki/File:Beijing_(November_2016)_-_363.jpg
// https://commons.wikimedia.org/wiki/File:FORBIDDEN_CITY_BEIJING_CHINA_OCT_2012_(8360436495).jpg
// Rise, carving, rear joinery and the drop to the wings are photo estimates.

// Deep open verandas either side of a single transverse screen and door.
function screenBay({quad},pt,l,r,b,z,h,narrow){
  const panel=(mat,a,c,y,t,off,tint)=>quad(mat,[pt(a,b+off,y),pt(c,b+off,y),
    pt(c,b+off,t),pt(a,b+off,t)],tint,B)
  panel('base',l,r,z,z+1.04,.045,0xaaa194)
  panel('plain',l,r,z+1.04,h,.018,red)
  panel('plain',l+.26,r-.26,z+1.14,h-.16,.037,blue)
  panel('plain',l+.32,r-.32,z+1.21,h-.23,.041,0xf0ddb3)
  panel('plain',l+.36,r-.36,z+1.25,h-.27,.048,0xa75e42)
  if(narrow){
    panel('door',l+.44,r-.44,z+1.18,h-.19,.068,0xc2886b)
    panel('lattice',l+.61,r-.61,z+1.4,h-.51,.083,0xe4b287)
  }
}

// Gilded open scrollwork on a red recessed bargeboard. Keep it inside
// the curved rake of the roof and behind the projecting verge.
function gildedGables({quad},h){
  const foot=h+5.79*.3775
  for(const side of [1,3]){
    const pt=plane(0,0,side)
    const limit=u=>{
      const t=1-Math.abs(u)/8.805
      return h+5.79*(.51*t+.49*t*t)-.19
    }
    const p=(u,y)=>pt(u,9.14,y)
    for(let i=0;i<20;i++){
      const a=(i-10)*.36,b=a+.36
      quad('plain',[p(a,foot+.31),p(b,foot+.31),p(b,limit(b)),p(a,limit(a))],0x8e221b,R)
    }
    for(const k of signs)for(let j=0;j<4;j++)for(let i=0;i<4-j;i++){
      const x=(i+.5)*.79,y=foot+.73+j*.68
      if(y+.31>limit(x+.24))continue
      const curl=(step,r)=>{
        const t=step/13,a=pi*(.5+2.7*t)
        return pt(k*(x+(.42-.32*t+r)*Math.cos(a)),9.174,
          y+(.29-.21*t+r)*Math.sin(a))
      }
      for(let s=0;s<13;s++)quad('plain',[curl(s,-.052),curl(s+1,-.052),
        curl(s+1,.052),curl(s,.052)],s%5?0xffd177:0xc48c42,R)
    }
  }
}

// Short returns at both ends of each wing, on both the north and south
// walkways. The main ramps have uninterrupted sloping brick courses.
function sideFlight(shop,x,n,k,s){
  const {block}=shop
  const run=1.54,fall=frontDeck-wingDeck,y=n+s*6.72
  for(let i=0;i<4;i++){
    const a=x+k*run*(i+.5)/4
    block('slab',a,n+s*5.39,wingDeck,run/4,2.67,fall*(1-i/4),white,B,1.1)
  }
  balustrade(shop,[x,y,frontDeck],[x+k*run,y,wingDeck])
}

function wing(shop,w,d,east){
  const {block,band}=shop,z=wingDeck,eave=6.53,front=4.11,rear=4.14
  base(shop,0,0,w,13.58,z)
  block('plaster',0,-.93,z,w,6.36,eave-z-.57,0xf4b3a8,W)
  block('base',0,-.93,z,w+.036,6.52,1.04,0xbdb3aa,B,3.1)
  block('plain',0,0,eave-1.11,w,8.38,1.06,wood,B)
  // The court facing the Wumen sees only a painted band above the wall.
  const bays=5,span=w-.76,pitch=span/bays
  band('tie',[-w/2,-front-.12,eave-.94],[w/2,-front-.12,eave-.94],.47,0xffe6c9,B,bays)
  band('dougong',[-w/2,-front-.21,eave-.47],[w/2,-front-.21,eave-.47],.44,0xefd2ae,B,bays*3)
  const pt=plane(0,0,2)
  for(let i=0;i<=bays;i++){
    const l=(i-bays/2)*pitch,r=l+pitch
    column(shop,-l,rear,z,eave-1.33,.196)
    if(i===bays)continue
    beam(shop,pt,l,r,rear+.061,eave-1.36,1.32,true)
    if(i===(east?1:3)){
      for(const k of signs)block('door',-(l+r)/2+k*(pitch-.31)/4,2.31,z,
        (pitch-.32)/2,.175,eave-z-1.04,0xd99980,B)
    }else windowBay(shop,pt,l,r,2.32,z,eave-1.08,false)
  }
  for(const k of signs)
    block('plaster',k*(w/2-.18),0,z,.34,8.22,eave-z-.09,0xc78e82,W)
  // The ridge must end BELOW the gate's side eave, including the 37 cm
  // cap course and the 22 cm underside of the gate's glazed skirt.
  longRoof(shop,w,d,eave,2.8)
}

export function buildFrontGates(shop,ways){
  const ids=[]
  for(const k of signs){
    const east=k>0,id=east?638320792:638320793,q=ways.get(id)
    if(!q)continue
    const angle=east?-.01384:-.01377,site=frame(shop,q.x,q.n,angle)
    const links=new Map()
    for(const side of signs){
      const outer=side===k
      const link=ways.get(east?(outer?638344003:638329249):(outer?638344012:638329250))
      if(!link)continue
      // The small connectors at either end are individually mapped as
      // building parts outside the main wing's outline. Meet the timber
      // walls of the adjoining Taihemen and Chonglou under their eaves.
      const start=side*10.87,end=(outer?k*101.6:-1.63+k*24.96)-q.x
      const x=(start+end)/2,n=link.n-q.n-x*Math.sin(angle)
      const d=east?(outer?11.05:11.07):(outer?10.81:11.54)
      links.set(side,{id:link.id,x,n,w:Math.abs(end-start),d})
    }
    gate(site,k,links)
    ids.push(id)
    for(const [side,link] of links){
      wing(frame(site,link.x,link.n,0),link.w,link.d,east)
      for(const s of signs)sideFlight(site,side*half,link.n,side,s)
      ids.push(link.id)
    }
  }
  return ids
}
