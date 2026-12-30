import {frame, roofKit} from './palaceCining.js'
import {plane, polygon, signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'

// 苏怡, 故宫博物院, 西华门 and 东华门. Compare dc/8238, 8007 and 3912.
// https://www.dpm.org.cn/explore/building/236501.html
// https://www.dpm.org.cn/explore/building/236502.html
// Commons: West Glorious Gate (20220213150635), East Glorious Gate
// (20220318163423) and Forbiddencity notopen06.JPG (inside face).
// OSM © contributors, ODbL. Building parts in relations 8858912 and
// 8858938 separate the podium, roof and folding staircases. Eave alignment
// checked in both 2025 orthophotos. Bay, vault, joinery and staffage sizes
// are photographic estimates. Height tags are used as approximate datums.

const B='building',W='wall',R='roof',pi=Math.PI
const white=0xeae4d9,stone=0xc4bcac,red=0x8f271f,wood=0x51221e
const ochre=0xc28231,gold=0xe7b85c,blue=0x233964,jade=0x27554d

function doors(shop,x,n,r,h,open,east){
  const rows=east?8:9
  for(const k of signs){
    // The centre pair folds into the throat of the arch. Brass studs run
    // in eight rows of nine on the east leaves and nine by nine on the west.
    const a=open?x+k*(r-.16):x+k*r/2
    const leaf=frame(shop,a,n+(open?r/2:0),open?-k*pi/2:0)
    const {block,quad}=leaf
    block('plain',0,0,.095,r,.21,h,red,B)
    for(const y of [.19,h-.24])block('plain',0,-.122,y,r,.073,.17,0x6e211b,B)
    for(let i=0;i<rows;i++)for(let j=0;j<9;j++){
      const u=(j-4)*r/9.6,v=.49+i*(h-.94)/(rows-1)
      const corner=(t,s)=>[u+.048*t,-.113,v+.051*s]
      quad('plain',[corner(0,-1),corner(1,0),corner(0,1),corner(-1,0)],gold,B)
    }
    const u=-k*r*.34
    block('bronze',u,-.144,1.41,.32,.095,.34,0xffe5a2,B)
    block('plain',u,-.177,1.28,.19,.073,.15,ochre,B)
  }
}

function podium(shop,w,d,east){
  const {block,quad,band}=shop,a=-d/2,b=d/2,t=a+3.48
  const gap=east?8.68:8.77
  function pier(l,u){
    const x=(l+u)/2,size=u-l
    block('plaster',x,0,.06,size,d,9.88,0xe5b2aa,W)
    for(const [z,h,off,mat,c] of [[.04,.21,.26,'base',stone],[.25,.18,.2,'panel',white],
      [.43,.52,.09,'base',0xd8d3c4],[.95,.12,.21,'plain',stone],[1.07,.15,.25,'slab',white]])
      block(mat,x,0,z,size+.047,d+2*off,h,c,W,2)
  }
  let cursor=-w/2
  for(const k of [-1,0,1]){
    const x=k*gap,r=k?2.37:2.68,h=k?6.01:6.75,spring=h-r-.065
    pier(cursor,x-r)
    cursor=x+r
    block('plaster',x,0,h,2*r,d,9.94-h,0xe5b2aa,W)
    // Outside is a rectangular rebate topped by a broad stone lintel.
    block('base',x,a-.104,h-.016,2*r+2.51,.32,.82,0xd7a359,W,3)
    block('plain',x,a-.117,h+.79,2*r+2.57,.38,.081,0xe0b171,W)
    quad('base',[[x-r,a,h],[x+r,a,h],[x+r,t,h],[x-r,t,h]],0x958478,W,3)
    // The inner portal and the full soffit are genuinely vaulted.
    const curve=(j,n,m=0)=>[x-(r+m)*Math.cos(pi*j/20),n,spring+(r+m)*Math.sin(pi*j/20)]
    const top=(j,n)=>[curve(j,n)[0],n,h]
    for(let j=0;j<20;j++){
      quad('base',[curve(j,t),curve(j+1,t),curve(j+1,b),curve(j,b)],0x827873,W,1,10)
      for(const n of [b,t]){
        const p=curve(j,n),q=curve(j+1,n)
        quad('plaster',[p,q,top(j+1,n),top(j,n)],0xe5b2aa,W,(q[0]-p[0])/26,(h-p[2])/13.6,p[0]/26,p[2]/13.6)
      }
      quad('plain',[curve(j,b+.024),curve(j+1,b+.024),curve(j+1,b+.024,.152),curve(j,b+.024,.152)],0x81322c,W)
    }
    for(const s of signs){
      const u=x+s*(r-.042)
      band('base',[u,t,.084],[u,b,.084],spring-.084,0x887d72,W,9)
      band('plaster',[u,a,1.22],[u,t,1.22],h-1.22,0xb98a78,W)
    }
    block('path',x,0,.109,2*r,d+.16,0,0xa5a19a,'road',.91)
    // House the opened leaves in the square outer reveal. A door as tall
    // as the lintel cannot swing inside the springing of the narrower vault.
    doors(shop,x,k?t-.32:a+.46,r,h-.135,k===0,east)
  }
  pier(cursor,w/2)
  block('base',0,0,9.94,w+.16,d+.12,.33,0x96918a,W,1.67)
  block('slab',0,0,10.27,w+.24,d+.24,.115,0xb5aca0,W,1.47)
}

function screen({quad},pt,l,r,b,z,h,leaves){
  const patch=(mat,u,v,y,Y,off,tint)=>quad(mat,
    [pt(u,b+off,y),pt(v,b+off,y),pt(v,b+off,Y),pt(u,b+off,Y)],tint,B)
  patch('plain',l,r,z,h,.006,wood)
  for(let i=0;i<leaves;i++){
    const pitch=(r-l)/leaves,a=l+i*pitch,A=a+pitch
    const foot=z+.92,head=h-.72
    patch('door',a,A,z,head,.042,0xffead0)
    patch('lattice',a+.095,A-.095,foot,head-.123,.069,0xffedcf)
    patch('lattice',a+.083,A-.083,head+.101,h-.08,.065,0xe1c39d)
    for(const u of [a+.048,A-.048])patch('plain',u-.033,u+.033,z,head,.092,gold)
    for(const y of [foot,head-.11])patch('plain',a+.064,A-.064,y-.038,y+.027,.099,gold)
    // Light diagonal glazing bars against the recessed dark red grille.
    for(const k of signs)for(let j=-2;j<=4;j++){
      const p=j*.47,lo=Math.max(.117,.11-p),hi=Math.min(pitch-.117,head-foot-.17-p)
      const v=(u,t)=>pt(k<0?A-u:a+u,b+.107,foot+p+u+t)
      if(hi>lo)quad('plain',[v(lo,-.018),v(hi,-.018),v(hi,.018),v(lo,.018)],0xe4c794,B)
    }
  }
}

function paintedBay(shop,pt,l,r,b,z,h,brackets){
  const beam=(mat,y,height,off,count=1)=>shop.band(mat,pt(l,b+off,z+y*h),
    pt(r,b+off,z+y*h),height*h,0xf3e0c5,B,count)
  beam('tieLower',0,.186,.109)
  beam('tie',.186,.29,.138)
  beam('dougong',.476,.517,.007,Math.max(2,brackets))
  beam('plain',.459,.016,.16)
  for(let i=0;i<brackets;i++){
    const u=l+(r-l)*i/brackets
    for(let j=0;j<3;j++){
      const depth=.56+.29*j,width=.48+.24*j,y=z+h*(.5+.139*j)
      const [x,n]=pt(u,b+depth*.29,y),[X,N]=pt(u+width,b+1.29*depth,y)
      shop.block('plain',x,n,y,Math.abs(X-x),Math.abs(N-n),.14*h,j===1?blue:jade,B)
      shop.band('cuff',pt(u-.119,b+depth*.81,y),pt(u+.119,b+depth*.81,y),.135*h,0xe5c08b,B)
    }
  }
}

function nameBoard({block,quad},east){
  const n=-7.7
  block('plain',0,n,18.43,2.71,.145,3.23,red,B)
  block('plain',0,n-.113,18.66,2.06,.124,2.76,gold,B)
  block('plain',0,n-.195,18.73,1.958,.067,2.62,0x1a3581,B)
  for(const k of signs)for(const s of signs){
    block('plain',k*1.196,n-.06,19.86+s*1.52,.79,.185,.34,red,B)
    block('plain',k*1.196,n-.17,20.012+s*1.52,.68,.046,.054,gold,B)
  }
  // Copper 東/西, 華 and 門. No additional scripts remain on these boards.
  const glyph=(h,paths)=>{
    for(const line of paths)for(let j=2;j<line.length;j+=2){
      const a=line[j-2],b=line[j-1],c=line[j],d=line[j+1],t=Math.atan2(d-b,c-a)
      const p=(x,y,k)=>[(x-5)*.068-k*.02*Math.sin(t),n-.24,h-y*.06-k*.02*Math.cos(t)]
      quad('plain',[p(a,b,1),p(a,b,-1),p(c,d,-1),p(c,d,1)],0xffcf76,B)
    }
  }
  glyph(21.22,east?[[0,1,10,1],[1,3,9,3,9,7,1,7,1,3],[1,5,9,5],[5,0,5,11],
    [5,7,0,11],[5,7,10,11]]:[[0,1,10,1],[1,4,9,4,9,11,1,11,1,4],[4,1,4,6,2,9],[6,1,6,8,9,8]])
  glyph(20.36,[[0,1,10,1],[3,0,3,3],[7,0,7,3],[1,4,9,4],[0,6,10,6],[1,8,9,8],
    [0,10,10,10],[5,4,5,12],[2,4,2,8],[8,4,8,8]])
  glyph(19.5,[[1,11,1,0,4,0,4,5,1,5],[1,2,4,2],[9,11,9,0,6,0,6,5,9,5],
    [6,2,9,2],[9,11,8,11]])
}

function tower(shop,east){
  const {block,drum,quad}=shop,z=10.61,lintel=15.06,lower=17.49,upper=21.92
  block('slab',0,0,10.374,40.87,16.51,z-10.374,white,B,1.26)
  block('plain',0,0,z,31.9,9.74,lintel-z,wood,B)
  block('plain',0,0,lintel,38.53,14.4,2.38,0x3d2921,B)
  quad('tie',polygon(0,0,38.53,14.4).map(q=>[...q,lintel-.035]),0xa29377,B,7,4)
  block('plain',0,0,lower-.08,36.97,13.46,upper-lower,wood,B)
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side),end=side%2
    const xs=end?[-4.87,-1.75,1.75,4.87]:[-15.95,-10.12,-4.03,4.03,10.12,15.95]
    const v=end?15.95:4.87,b=end?19.31:7.22,u=end?7.22:19.31
    const poles=[-u,...xs,u]
    for(let i=0;i<xs.length-1;i++)screen(shop,pt,xs[i]+.12,xs[i+1]-.12,v,z,lintel,end?3:4)
    for(let i=0;i<poles.length-1;i++){
      const l=poles[i],r=poles[i+1],[x,n]=pt(l,b,z)
      drum('base',x,n,z,.46,.395,.202,white,B)
      drum('column',x,n,z+.202,.285,.269,lintel-z-.168,0xd69782,B,14)
      drum('cuff',x,n,lintel-.06,.287,.295,.98,0xf2d9ae,B,14)
      paintedBay(shop,pt,l,r,b,lintel,lower-lintel,Math.round((r-l)/1.43))
    }
    const radius=end?6.75:18.51,out=end?18.51:6.75,count=end?3:7
    for(let i=0;i<count;i++){
      const a=radius*(2*i/count-1),d=a+radius*2/count
      paintedBay(shop,pt,a,d,out,18.9,upper-18.9,Math.round((d-a)/1.28))
      const [x,n]=pt(a,out,18.88)
      block('cuff',x,n,18.88,.337,.337,1.37,0xe5cb96,B)
    }
    const edge=end?8.07:20.25,offset=end?20.25:8.07
    if(side===2){
      for(const k of signs)balustrade(shop,pt(k*edge,offset,z),pt(k*2.14,offset,z))
    }else balustrade(shop,pt(-edge,offset,z),pt(edge,offset,z))
  }
  nameBoard(shop,east)
  const kit=roofKit(shop,.61)
  palaceRoof(kit,0,0,45.61,21.45,lower,1.62,36.61,13.09,1)
  palaceRoof(kit,0,0,42.62,18.46,upper,3.54,22.05,0,1)
}

// East Gate turns back at the half-height landings. Lower flights are on the
// palace side and upper flights hug the inner face of the city wall.
function stairs(shop,k){
  const {block,quad}=shop,north=k>0
  const landing=north?50.85:49.5,depth=north?6.72:6.56
  const pivot=north?3.19:2.01,outer=north?11.1:9.97,inner=-5.85
  const middle=5.14
  block('base',k*(landing+depth/2),(inner+outer)/2,.084,depth,outer-inner,middle-.084,0xa6a29a,W,3)
  block('slab',k*(landing+depth/2),(inner+outer)/2,middle-.15,depth+.15,outer-inner+.13,.16,stone,B,1.3)
  function flight(l,r,start,stop,h,H){
    const count=Math.round((H-h)/.16),run=(stop-start)/count
    for(let i=0;i<count;i++){
      const x=k*(start+(i+.5)*run),z=h+(H-h)*(i+1)/count
      block('base',x,(l+r)/2,.08,Math.abs(run),r-l,z-.08,0xb7b4ad,W,2.75)
      block('slab',x,(l+r)/2,z-.077,Math.abs(run)+.012,r-l,.081,stone,B,1.21)
    }
    for(const n of [l+.27,r-.27]){
      const line=(u,v,y)=>[k*(start+u*(stop-start)),n+v,h+u*(H-h)+y]
      for(const s of signs){
        const v=.205*s
        quad('base',[line(0,v,0),line(1,v,0),line(1,v,.77),line(0,v,.77)],0xa19d92,W,6)
      }
      quad('slab',[line(0,-.25,.77),line(1,-.25,.77),line(1,.25,.77),line(0,.25,.77)],white,W,14)
    }
  }
  flight(pivot,outer,north?35.47:32.18,landing,.105,middle)
  flight(inner,pivot,landing,26.26,middle,10.39)
  block('base',k*(landing+depth-.17),(inner+outer)/2,middle,.37,outer-inner,.77,stone,W,2)
  for(const n of [inner+.27,outer-.27])
    block('base',k*(landing+depth/2),n,middle,depth,.41,.77,stone,W,2)
}

// West Gate's north and south ranges are tall screen buildings. Their two
// bands of yellow tile surround a narrow, flat strip visible from above.
function screenRange(shop,length,d){
  const {block,band}=shop
  block('base',0,0,.08,length-1.04,d-2.99,10.05,0x8c837b,W,3.9)
  block('plaster',0,0,10.13,length-2.31,d-4.12,9.12,0xc89c8c,W)
  const count=Math.round((length-2.3)/3.68),pitch=(length-2.3)/count
  for(const k of signs){
    const n=k*(d/2-1.93)
    for(let i=0;i<count;i++){
      const x=(i-count/2)*pitch
      for(const y of [10.39,15.57]){
        band('lattice',[x+.17,n,y],[x+pitch-.17,n,y],2.78,0xd2bdaa,B,3)
        block('column',x,n,y-.21,.26,.32,3.45,0xc4897b,B)
      }
    }
    for(const h of [13.22,18.39])block('tie',0,n,h,length-2.14,.51,.6,0xe8c999,B,pitch)
  }
  palaceRoof(shop,0,0,length,d,14.06,1.55,length-2.75,d-4.54,0)
  palaceRoof(shop,0,0,length,d,19.22,2.68,length-7.97,d-7.96,0)
  block('slab',0,0,21.61,length-7.68,d-7.67,.31,0xbab5ac,R,2.26)
  for(let i=0;i<14;i++)block('plain',(i-6.5)*(length-12)/14,0,21.92,.68,.97,.2,0x645e54,R)
}

function dutyRoom(shop,w,d){
  const {block,drum,grid}=shop,bays=5,pitch=(w-1.95)/bays,depth=d/2
  block('base',0,0,.075,w-1.04,d-.94,.413,stone,B,1.66)
  block('plaster',0,.33,.488,w-1.64,d-2.14,2.96,0xcb9689,W)
  block('base',0,.33,.48,w-1.52,d-2.03,.67,0x99928b,W,1.67)
  for(let j=0;j<=bays;j++){
    const x=(j-2.5)*pitch,n=-depth+.967
    drum('column',x,n,.489,.134,.128,2.57,0xd69682,B,9)
    if(j<bays){
      if(j===2)block('door',x+pitch/2,n+.32,.493,pitch-.183,.19,2.43,0xd99675,B,.84)
      else block('lattice',x+pitch/2,n+.32,1.26,pitch-.167,.2,1.64,0xc28470,B,.65)
    }
  }
  block('tie',0,-depth+.941,2.93,w-1.39,.46,.47,0xd6d7cd,B,pitch)
  for(const k of signs){
    const rows=[]
    for(let i=0;i<=6;i++){
      const t=i/6
      rows.push(signs.map(s=>[[s*w/2,k*depth*(1-t),3.44+1.46*t*(.61+.39*t)],s*w/5,t*2]))
    }
    grid('glaze',rows,0x666f77,R)
    shop.face('plain',[[k*w/2,-depth,3.44],[k*w/2,depth,3.44],[k*w/2,0,4.9]],0x645d55,W)
  }
  block('plain',0,0,4.82,w+.07,.38,.31,0x5a5953,R)
  for(let j=0;j<2;j++)block('base',0,-depth-.04+j*.315,.085,pitch,.315,.2*(j+1),stone,B)
}

export function buildSideGates(shop,ways){
  const built=[]
  for(const k of signs){
    const east=k>0,id=east?40343947:40343948
    const gate=ways.get(id)
    if(!gate)continue
    const base=ways.get(east?638768070:638765810)??gate
    const roof=ways.get(east?638768069:638765809)??base
    const site=frame(shop,base.x,base.n,k*pi/2-(east?.0125:.0089))
    podium(site,east?52.55:49.37,east?24.18:27.87,east)
    tower(frame(shop,roof.x,roof.n,k*pi/2-(east?.0105:.0173)),east)
    if(east)for(const side of signs)stairs(site,side)
    built.push(id)
  }
  for(const [id,n,length,d] of [[40478531,63.19,73.91,11.94],[40542467,202.29,72.52,11.06]]){
    const q=ways.get(id)
    if(!q)continue
    screenRange(frame(shop,q.x,n,pi/2-(id===40478531?.0123:.0231)),length,d)
    built.push(id)
  }
  for(const [id,w,d,turn] of [[40586547,15.18,6.12,0],[40586548,17.58,5.91,pi]]){
    const q=ways.get(id)
    if(!q)continue
    dutyRoom(frame(shop,q.x,q.n,turn+.011),w,d)
    built.push(id)
  }
  return built
}
