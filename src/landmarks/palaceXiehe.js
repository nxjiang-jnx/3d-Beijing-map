import {plane, signs, polygon} from './palaceSurface.js'
import {frame, roofKit} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'

// 协和门、熙和门及左右各十一间庑房. Su Yi, Palace Museum.
// https://www.dpm.org.cn/explore/building/236540.html
// https://www.dpm.org.cn/explore/building/236567.html
// Photos s5e9d4981afba5 and s5e9d4bf591346 show the court fronts with
// the central leaves closed and the side passages open. The outward-facing
// tablets are based on s5e9d499d44c0e and s5e9d4c11ebd8b respectively.
// Both have 5 × 2 bays, seven purlins, three double gates, 2.62 m platforms
// and 17.75 m ramps. Xiehe's floor-to-ridge 11.43 m and lower width
// 29.90 m are documented. Xihe's rise is inferred from its counterpart.
// Bay ratios, exposed timber, carving, side doors and gallery profiles
// are photo estimates. No gallery interiors.
//
// OSM © OpenStreetMap contributors, ODbL. Axis fitted to the individual
// roof ridges (638218837 & 638238329), independent of the whole outlines
// which include dissimilar approaches. Decks 638218843 & 638238326.
// Ramps 638218841/842 and 638238320/321. Both 2025 orthophotos show the
// southward flare next to the Inner Golden Water River on the court side.
const B='building',R='roof',W='wall'
const z=2.62,low=.121,walk=2.476,white=0xebe7da,stone=0xcac6bb
const red=0x942f24,wood=0x602720,blue=0x254364,jade=0x20564d,gold=0xe5aa49
const specs=[
  {id:638218765,k:-1,roof:638218837,angle:-.0199,deck:[-18.64,17.53,-10.17,10.48],
    outer:[-10.92,9.42,-11.09,9.36],inner:[-11.26,9.88,-11.12,17.56],
    wings:[
      {id:638218767,part:638218791,ramp:638218839,a:-78.98,b:-18.64,l:-7.62,r:6.02},
      {id:638218799,part:638218812,ramp:638218844,a:17.53,b:78.19,l:-7.01,r:7.72}
    ]},
  {id:638238294,k:1,roof:638238329,angle:-.0197,deck:[-17.53,18.62,-10.44,11.07],
    outer:[-9.09,11.47,-9.10,11.29],inner:[-9.07,11.83,-16.41,13.49],
    wings:[
      {id:638238311,part:638238383,ramp:638238316,a:18.62,b:78.97,l:-4.60,r:8.62},
      {id:638238303,part:638238358,ramp:638238319,a:-78.18,b:-17.53,l:-4.7,r:7.51}
    ]}
]

function base({block},left,right,back,front,top){
  const x=(left+right)/2,n=(back+front)/2,w=right-left,d=front-back
  block('base',x,n,.083,w,d,top-.384,0xa6a29c,B,2.9)
  block('plain',x,n,.122,w+.11,d+.11,.16,0x84807a,B)
  block('panel',x,n,top-.301,w+.064,d+.064,.136,stone,B,2.16)
  block('slab',x,n,top-.165,w+.22,d+.22,.165,0xe5e1d7,B,1.33)
}

// 礓磋. Interpolate each boundary separately so the north cheek follows
// the river while the southern side spreads into the forecourt.
function slope(shop,start,end,span,height,rails){
  const [l,r,L,U]=span,edge=rails?.434:.245
  const run=Math.abs(end-start),steps=Math.ceil(run/.312)
  const p=(side,t,off,h=0)=>{
    const a=side>0?r:l,b=side>0?U:L
    return [a+(b-a)*t-off*side,start+(end-start)*t,height+(low-height)*t+h]
  }
  for(let i=0;i<steps;i++){
    const t=i/steps,s=(i+1)/steps
    shop.quad('path',[p(-1,t,edge),p(1,t,edge),p(1,s,edge,.017),p(-1,s,edge,.017)],
      i%4?0xb5b8bd:0xbabdc1,B,((r-l)*(1-t)+(U-L)*t)/.78,1,0,i)
    shop.quad('plain',[p(-1,s,edge,-.006),p(1,s,edge,-.006),
      p(1,s,edge,.017),p(-1,s,edge,.017)],0x878586,B)
  }
  for(const k of signs){
    const cap=(t,off)=>p(k,t,off,.083)
    const ground=t=>[...p(k,t,0).slice(0,2),.087]
    shop.quad('base',[ground(0),ground(1),cap(1,0),cap(0,0)],0xb9b5ac,B,run/2.1)
    shop.quad('slab',[cap(0,0),cap(1,0),cap(1,edge),cap(0,edge)],white,B,run/1.23)
    shop.quad('plain',[p(k,0,edge),p(k,1,edge),cap(1,edge),cap(0,edge)],stone,B)
    if(rails)balustrade(shop,cap(0,edge/2),cap(1,edge/2))
  }
}

function terrace(shop,{deck,outer,inner}){
  const [a,b,back,front]=deck
  base(shop,...deck,z)
  for(const side of signs){
    const span=side>0?inner:outer,start=side>0?front:back
    slope(shop,start,start+side*17.75,span,z,true)
    for(const k of signs){
      const x=k<0?a+.17:b-.17,u=k<0?span[0]-.18:span[1]+.18
      balustrade(shop,[u,start,z],[x,start,z])
      balustrade(shop,[x,start-.32*side,z],[x,side*6.08,z])
      shop.block('base',x,start,.125,.47,.57,z-.12,white,B)
    }
  }
}

function column({drum},u,v,deck,y,r){
  drum('base',u,v,deck,r*1.37,r*1.27,.156,stone,B,10)
  drum('plain',u,v,deck+.156,r*1.24,r*1.07,.073,white,B,10)
  drum('column',u,v,deck+.229,r,r*.955,y-deck-.212,0xd38977,B,12)
  drum('cuff',u,v,y-.059,r*.985,r*1.012,r*2.68,0xffead0,B,10)
}

function windowBay({band},pt,l,r,v,deck,top,leaves){
  const panel=(mat,a,b,z,h,depth,col)=>band(mat,pt(a,v+depth,z),pt(b,v+depth,z),h,col,B)
  const sill=deck+.826,light=top-.903
  panel('plain',l,r,deck,top-deck,0,wood)
  panel('base',l,r,deck,.671,.04,0xb0aaa1)
  panel('plain',l,r,deck+.671,.155,.121,red)
  for(let j=0;j<leaves;j++){
    const w=(r-l-.42)/leaves,a=l+.21+w*j,b=a+w
    panel('door',a,b,sill,light-sill,.027,0xd28b75)
    panel('lattice',a+.059,b-.059,sill+.223,light-sill-.381,.063,0xe6c69e)
    panel('plain',a-.032,a+.032,sill,light-sill,.103,red)
    panel('plain',a-.008,a+.008,sill,light-sill,.112,0xc98640)
  }
  panel('plain',l,r,light,.151,.137,red)
  panel('lattice',l+.312,r-.312,light+.199,.565,.038,0xe9c79a)
  panel('plain',l,r,top-.135,.135,.118,red)
}

function beam({quad,band},pt,l,r,v,y,h,main,ming){
  const stripe=(mat,d,t,q,col,reps=1)=>band(mat,pt(l,v+d,y+t*h),pt(r,v+d,y+t*h),q*h,col,B,reps)
  const sets=Math.max(3,Math.round((r-l)/1.164))
  stripe('tieLower',.123,0,.28,0xffe3c4)
  stripe('tie',.162,.28,.33,0xfff1d9)
  stripe('plain',.184,.595,.026,gold)
  stripe('dougong',.082,.621,.374,0xfae5ca,sets)
  for(const s of signs){
    const a=s<0?l:r
    const p=(u,b)=>pt(a-u*s*(r-l)*.246,v+.217,y+b*h)
    quad('spandrel',[p(0,-.288),p(.48,-.176),p(1,0),p(0,0)],0xffe6be,B)
  }
  for(let j=0;j<sets;j++){
    const x=l+(r-l)*j/sets,p=(u,d,t)=>pt(x+u,v+d,y+h*t)
    const out=main?.827:.54,w=ming&&!j?.139:.096
    // One projecting tier and a single descending ang. The earlier east
    // gate has wider flares at the column heads.
    quad('plain',[p(-.09,.087,.73),p(.09,.087,.73),p(w,out,.619),p(-w,out,.619)],jade,B)
    for(const s of signs)quad('plain',[p(s*.09,.087,.73),p(s*w,out,.619),
      p(s*w,out,.713),p(s*.09,.087,.88)],blue,B)
    band('plain',p(-w,out,.619),p(w,out,.619),.094*h,gold,B)
    const q=main?.35:.268
    band('tie',p(-q,out-.123,.743),p(q,out-.123,.743),.136*h,0xfde6bb,B)
    quad('plain',[p(-q,out-.123,.743),p(q,out-.123,.743),p(q,.173,.743),
      p(-q,.173,.743)],jade,B)
  }
  stripe('tie',main?.772:.5,.875,.111,0xffe3b9)
}

// Gilt relief on blue grounds. Paths follow the traditional vertical
// inscriptions in the Museum's photographs, simplified at this scale.
const lettering={
  協:['19 10','03 33','41 81 74 64','60 52 33','35 55 49 39','44 37 29','65 95 89 79','74 67 59'],
  熙:['01 41','01 06 46','21 23 43 44 24 26','13 33','51 81 83 53 56 96 95','17 09','37 48','67 78','87 99'],
  和:['40 01','21 29','03 43','23 06','24 46','52 92 98 58 52'],
  門:['09 00 40 44 04','02 42','64 60 90 99 89','62 92','64 94']
}
function tablet({block,quad},east){
  const y=7.66
  block('plain',0,-6.94,y-.98,1.52,.134,1.96,red,B)
  block('plain',0,-7.027,y-.795,1.245,.044,1.59,gold,B)
  block('plain',0,-7.06,y-.773,1.207,.039,1.546,0x123480,B)
  for(const s of signs){
    block('plain',.458*s,-6.981,y-1.112,.206,.37,.17,red,B)
    for(const k of signs){
      const p=(a,b)=>[s*a,-7.049,y+k*b]
      quad('plain',[p(.49,.79),p(.808,.67),p(.992,1.02),p(.7,1.041)],red,B)
      quad('plain',[p(.66,1.012),p(.99,.991),p(1.0,1.024),p(.66,1.046)],gold,B)
    }
  }
  for(const [i,c] of [...(east?'協和門':'熙和門')].entries()){
    for(const path of lettering[c]){
      const pts=path.split(' ').map(([u,v])=>[(+u-4.5)*.039,y+.448-i*.45+(4.5-v)*.038])
      for(let j=1;j<pts.length;j++){
        const [x,a]=pts[j-1],[X,b]=pts[j],r=.0192/Math.hypot(X-x,b-a)
        const p=(s,u,h)=>[u+s*r*(a-b),-7.084,h+s*r*(X-x)]
        quad('plain',[p(1,x,a),p(1,X,b),p(-1,X,b),p(-1,x,a)],0xffcd68,B)
      }
    }
  }
}

function portal(shop,l,r,centre){
  const {block,face}=shop,x=(l+r)/2,w=(r-l-.59)/2,top=7.014
  block('plain',x,0,z,w*2,.39,.119,wood,B)
  block('tie',x,0,top,r-l,.46,.459,0xffedc9,B)
  block('lattice',x,0,top+.459,r-l,.174,.727,0xe8c4a3,B)
  for(const k of signs){
    const a=x+k*w
    block('base',a,-.1,z,.282,1.052,.447,stone,B)
    block('plain',a,0,z+.087,.176,.359,top-z,red,B)
    const ox=centre?x+k*w/2:a-k*.082,n=centre?-.005:w/2
    block('column',ox,n,z+.124,centre?w-.028:.186,centre?.194:w-.101,top-z-.123,0xc46b61,B)
    for(const y of [z+.413,top-.356])
      block('bronze',ox,n,y,centre?w-.074:.207,centre?.212:w-.113,.189,0xd2a268,B)
    if(centre){
      block('plain',ox,.138,z+1.49,w-.035,.158,.146,wood,B)
      block('plain',ox-k*(w/2-.092),.138,z+.123,.133,.115,top-z-.123,red,B)
    }
    // Exterior face of each open leaf turns towards the centre of its
    // passage. The closed middle retains the full 9 × 9 rows of bosses.
    for(let i=0;i<9;i++)for(let j=0;j<9;j++){
      const d=w*((j+.5)/9-.5),h=z+.693+i*.391
      const p=(u,v,b)=>centre?[ox+d+u,n-.102-b,h+v]:[ox-k*(.099+b),n+d+u,h+v]
      const rim=[p(-.049,0,0),p(0,.052,0),p(.049,0,0),p(0,-.052,0)]
      for(let m=0;m<4;m++)face('plain',[rim[m],rim[(m+1)%4],p(0,0,.049)],m<2?0xf0ba5b:0xb27531,B)
    }
  }
}

function gables({quad}){
  const foot=8.86+4.58*.3775
  for(const side of [1,3]){
    const pt=plane(0,0,side)
    for(const s of signs)for(let j=0;j<4;j++)for(let i=0;i<4-j;i++){
      const x=.39+i*.771,h=foot+.682+j*.539
      const t=1-(x+.256)/8.37
      if(h+.267>8.86+4.58*(.51*t+.49*t*t)-.18)continue
      const p=(u,v)=>pt(s*(x+u),12.46,h+v)
      for(let m=0;m<8;m++){
        const a=m*Math.PI/4,b=a+Math.PI/4
        const q=(angle,r)=>p(.4*r*Math.sin(angle),.286*r*Math.cos(angle))
        quad('plain',[q(a,.395),q(b,.395),q(b,1),q(a,1)],m%2?0xffda81:0xe7a94c,R)
      }
    }
  }
}

function gate(shop,{k}){
  const {block,quad}=shop,east=k>0
  // Approx. 350 m² at Xiehe. Rectify the two photos independently using
  // symmetry of paired posts. At 940 px across they fall at 325,407,492,
  // 618,708,803 for Xiehe and 91,194,286,417,501,586 for Xihe.
  const xs=east?[-13.42,-8.46,-3.54,3.54,8.46,13.42]:[-13.38,-8.32,-3.55,3.55,8.32,13.38]
  const front=6.52,half=xs[5],head=7.21,eave=8.86
  for(const x of xs)column(shop,x,0,z,head+.05,.261)
  for(let j=1;j<=3;j++)portal(shop,xs[j],xs[j+1],j===2)
  for(const s of signs){
    const w=half-xs[4],x=(half+xs[4])*s/2
    block('plain',x,0,z,w,2*front-.65,head-z+.12,wood,B)
    block('plaster',s*half,0,z,.61,front*2,head-z+.23,0xd29285,W)
    block('base',s*half,0,z,.69,front*2+.12,.731,0xa09c95,B,2.53)
    if(!east)block('door',s*(half+.338),2.76,z,.112,1.82,3.016,0xd89b83,B)
  }
  block('plain',0,0,head+.437,2*half+.076,front*2+.076,eave-head-.494,wood,B)
  const lintel=eave-.053
  // Open soffit with exposed purlins above the two through passages.
  quad('rafter',polygon(0,0,2*half,2*front).map(q=>[...q,head+.431]),0xc5a685,R,37,3)
  for(let i=-3;i<=3;i++)
    block('tieLower',0,front*i/3,head+.242,2*xs[4],.229,.226,0xe6ca9f,B,3.2)
  for(const u of xs.slice(1,-1))block('tie',u,0,head-.078,.381,2*front,.404,0xffe2b6,B,3.08)
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side),end=side%2,axis=end?[-front,0,front]:xs,b=end?half:front
    for(let j=0;j<axis.length-1;j++){
      const l=axis[j],r=axis[j+1]
      if(!end||j===0){
        const [x,n]=pt(l,b,z)
        column(shop,x,n,z,head,.265)
      }
      const window=!end&&(j===0||j===4),y=head-(window?.36:0)
      if(window)windowBay(shop,pt,l,r,b-.197,z,y,6)
      beam(shop,pt,l,r,b,y,lintel-y-.15,true,east)
    }
  }
  tablet(shop,east)
  palaceRoof(roofKit(shop,.585),0,0,31.89,16.74,eave,4.58,25.34,0,1,false,true)
  gables(shop)
}

// Continuous ridges. The outer slope meets the masonry fire eave while
// the opposite slope projects beyond the open colonnade. The south ends
// have a short hip above the chamfered edge of the platform by Wumen.
function rangeRoof({quad,grid,block,band},left,right,v,hip){
  const half=5.383,y=6.864,rise=2.314
  const edge=(side,t)=>side<0?left+(hip<0?3.284*t:0):right-(hip>0?3.284*t:0)
  const h=t=>y+rise*(.56*t+.44*t*t)
  for(const s of signs){
    const rows=[]
    for(let j=0;j<=7;j++){
      const t=j/7,n=v+s*half*(1-t)
      rows.push(signs.map(k=>[[edge(k,t),n,h(t)],edge(k,t)/2.55,t*half/1.7]))
    }
    grid('glaze',rows,0xfce4c4,R)
    const n=v+s*half,count=Math.round((right-left)/.337)
    band('rafterEnd',[left,n,y-.24],[right,n,y-.24],.241,0xffe5c1,R,count)
    quad('rafter',[[left,n,y-.24],[right,n,y-.24],[right,n-s*1.65,y-.413],
      [left,n-s*1.65,y-.413]],0xc4ad96,R,count,1)
    if(!hip)continue
    const ribs=[]
    for(let j=0;j<=7;j++){
      const t=j/7,u=edge(hip,t),n=v+s*half*(1-t)
      ribs.push([[-.13,0],[-.13,.107],[0,.22],[.13,.107],[.13,0]]
        .map(([a,b],i)=>[[u+a,n,h(t)+b],t*2.1,i/4]))
    }
    grid('ridge',ribs,0xfed89f,R)
  }
  if(hip){
    const rows=[]
    for(let j=0;j<=7;j++){
      const t=j/7
      rows.push(signs.map(k=>[[edge(hip,t),v+k*half*(1-t),h(t)],k*half*(1-t)/2.55,t*2.3]))
    }
    grid('glaze',rows,0xf3cfac,R)
    band('rafterEnd',[edge(hip,0),v-half,y-.24],[edge(hip,0),v+half,y-.24],.241,0xffe4c1,R,32)
  }
  const a=edge(-1,1),b=edge(1,1)
  block('ridge',(a+b)/2,v,y+rise-.052,b-a,.38,.328,0xffdfad,R,2.73)
  block('plain',(a+b)/2,v,y+rise+.257,b-a+.09,.43,.079,0xe2a549,R)
}

function range(shop,{k},wing,v,ramp){
  const {block,band}=shop,{a,b,l,r}=wing
  const s=Math.sign(a),south=s*k<0
  const end=s<0?a:b,begin=s<0?b:a
  const near=13.215*s,far=end-(south?.71:0)*s
  const L=Math.min(near,far),U=Math.max(near,far),w=U-L
  const pitch=(Math.abs(far)-16.41)/11
  const front=v+4.023,wall=v+1.933,y=5.562
  // Cut back the southeast and southwest aprons as on the survey.
  const cut=south?7.23:0
  base(shop,s<0?a+cut:a,s>0?b-cut:b,l,r,walk)
  if(south){
    const x=end-s*cut,d=v+4.62
    base(shop,Math.min(end,x),Math.max(end,x),l,d,walk-.006)
    const run=2.77
    const A=[x,d,walk],B1=[x,r,walk],C=[x+s*run,d,walk]
    shop.face('slab',[A,B1,C],stone,B)
    const floor=p=>[p[0],p[1],.087]
    shop.quad('base',[floor(B1),floor(C),C,B1],0xb5aea2,B)
  }
  block('plaster',(L+U)/2,v-1.37,walk,w,6.42,3.836,0xda9287,W)
  block('base',(L+U)/2,v-1.37,walk,w+.03,6.53,.873,0xb9b3a7,B,3.22)
  // Recess the soffit behind the painted ties on the court face.
  block('plain',(L+U)/2,v-.351,5.574,w,8.294,1.18,wood,B)
  // A closed fire-eave moulding along the exterior red wall.
  band('tieLower',[L,v-4.63,5.94],[U,v-4.63,5.94],.407,0xe5bea6,B,11)
  block('plain',(L+U)/2,v-4.56,6.293,w,.607,.27,red,W)
  const pt=plane(0,0,2)
  const start=16.242*s
  for(let j=0;j<=11;j++){
    const x=start+s*pitch*j
    column(shop,x,front,walk,y,.176)
    if(j===11)break
    const next=x+s*pitch,u=Math.min(-x,-next),t=Math.max(-x,-next)
    beam(shop,pt,u,t,front,y,1.137,false,k>0)
    if(j===5){
      for(const side of signs)block('door',(x+next)/2+side*(pitch-.429)/4,wall,
        walk,(pitch-.44)/2,.188,y-walk+.024,0xc88570,B)
    }else windowBay(shop,pt,u,t,wall,walk,y,6)
  }
  const neck=(near+start)/2
  block('plaster',neck,v,walk,Math.abs(start-near),8.44,4.038,0xd89783,W)
  band('tie',[near,front+.237,y],[start,front+.237,y],.523,0xffe9c6,B)
  if(south)block('plaster',far-s*.27,v-.106,walk,.516,8.906,4.07,0xc1847b,W)
  rangeRoof(shop,Math.min(near,end),Math.max(near,end),v,south?s:0)
  // The narrow approaches are separately mapped and offset from mid-bay.
  if(ramp)slope(shop,r,ramp.end,[ramp.a,ramp.b,ramp.A,ramp.B],walk,false)
  const returnX=begin+s*.235
  balustrade(shop,[returnX,r,walk],[returnX+s*2.34,r,walk])
}

export function buildXiehe(shop,ways){
  const ids=[]
  for(const spec of specs){
    const {id,k,angle}=spec
    if(!ways.has(id))continue
    const ref=ways.get(spec.roof)
    if(!ref)continue
    const theta=k*Math.PI/2+angle,c=Math.cos(theta),s=Math.sin(theta)
    const site=frame(shop,ref.x,ref.n,theta)
    const local=([x,n])=>[(x-ref.x)*c+(n-ref.n)*s,-(x-ref.x)*s+(n-ref.n)*c]
    terrace(site,spec)
    gate(site,spec)
    ids.push(id)
    for(const wing of spec.wings){
      const q=ways.get(wing.part)
      if(!q||!ways.has(wing.id))continue
      const path=ways.get(wing.ramp)
      let ramp
      if(path){
        const pts=path.p.map(local),lip=pts.filter(p=>p[1]<wing.r+1),foot=pts.filter(p=>p[1]>wing.r+1)
        if(lip.length&&foot.length){
          const start=lip.map(p=>p[0]),bottom=foot.map(p=>p[0])
          ramp={a:Math.min(...start),b:Math.max(...start),A:Math.min(...bottom),B:Math.max(...bottom),
            end:Math.max(...foot.map(p=>p[1]))}
        }
      }
      range(site,spec,wing,local([q.x,q.n])[1],ramp)
      ids.push(wing.id)
    }
  }
  return ids
}
