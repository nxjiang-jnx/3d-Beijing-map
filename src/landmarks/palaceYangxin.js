import {polygon,signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'

// 养心殿. Palace Museum, 周苏琴, bay counts, dimensions and form.
// https://www.dpm.org.cn/explore/building/236442.html
// https://img.dpm.org.cn/Uploads/image/2026/04/30/3-wEzDjKTBc313.jpg
// https://img.dpm.org.cn/Uploads/image/2026/04/30/_DSC9079-HTsFCzaTn313.jpg
// https://pano.dpm.org.cn/#/panorama?regionId=50&secondAreaId=50&vpId=2014598976009768960&sphPicId=2014170576544976896
// https://commons.wikimedia.org/wiki/File:Beijing_2006_2-57.jpg
// https://commons.wikimedia.org/wiki/File:Beijing_2006_2-58.jpg
// https://commons.wikimedia.org/wiki/File:Pictures_from_The_Forbidden_City_(12034841465).jpg
// https://commons.wikimedia.org/wiki/File:Pictures_from_The_Forbidden_City_(12034864385).jpg
// https://zh.wikipedia.org/wiki/养心殿
// WGS84 © OpenStreetMap contributors, https://www.openstreetmap.org/way/40606461
// BJ-3 summer and winter 1_-1_-1. Roof heights, end profiles, joinery,
// inscriptions, fixtures and the hidden parts of the rear ranges are fitted.

const B='building',R='roof',W='wall'
const red=0x963329,lacquer=0x79251c,oak=0x502a22,green=0x24584b
const gilt=0xe5b656,stone=0xd3cbbc,bronze=0x41463f,shadow=0x2a1c19

// Local +n is toward the back of each range. Transform the actual vertices
// rather than the bounding rectangles so the courts meet along one seam.
function frame(shop,x,n,angle=0){
  const c=Math.cos(angle),s=Math.sin(angle)
  const pt=([u,v,h])=>[x+c*u-s*v,n+s*u+c*v,h]
  const quad=(mat,p,...args)=>shop.quad(mat,p.map(pt),...args)
  const wall=(mat,p,...args)=>shop.wall(mat,p.map(pt),...args)
  function block(mat,a,b,z,w,d,h,col,kind=B,spacing=0){
    const p=polygon(a,b,w,d)
    if(h)wall(mat,p,z,h,col,kind,spacing)
    quad(mat,p.map(v=>[...v,z+h]),col,kind,spacing?w/spacing:1,spacing?d/spacing:1)
  }
  return {profiles:shop.profiles,block,quad,wall,
    face:(mat,p,...args)=>shop.face(mat,p.map(pt),...args),
    drum:(mat,a,b,z,...args)=>shop.drum(mat,...pt([a,b,z]),...args),
    grid:(mat,p,...args)=>shop.grid(mat,p.map(row=>row.map(([q,u,v])=>[pt(q),u,v])),...args),
    figure:(mat,profile,fn,...args)=>shop.figure(mat,profile,(...v)=>pt(fn(...v)),...args)}
}

function deck({block,wall,quad},x,n,w,d,z){
  block('base',x,n,.08,w,d,z-.23,0xc6beb1,B,2.7)
  const rim=polygon(x,n,w+.12,d+.12)
  wall('slab',rim,z-.15,.15,0xeee4d3,B,1.14)
  // The raw slab photo has a dark spot at its corner. Use the workshop's
  // staggered paving shader on the deck so those corners never mirror.
  quad('path',rim.map(p=>[...p,z]),0xf1eee8,B,(w+.12)/1.17,(d+.12)/.69,x/1.17,n/.69)
}

function steps({block,quad},x,n,w,z,count,carved=false){
  const run=count*.37
  const point=(u,t,h)=>[x+u,n-run*(1-t),.13+(z-.13)*t+h]
  const path=(a,b,y,mat)=>quad(mat,[point(a,0,y),point(b,0,y),point(b,1,y),point(a,1,y)],0xeee7d7,B)
  const centre=carved?1.84:0
  const span=carved?(w-centre)/2:w
  for(const s of carved?signs:[0])for(let i=1;i<=count;i++){
    const [a,b,h]=point(s*(centre+span)/2,(i-.5)/count,0)
    block('base',a,b,.11,span,.37,h-.11+(z-.13)/(count*2),0xf0e7d6,B,1.9)
  }
  if(carved)path(-centre/2,centre/2,.15,'carving')
  for(const s of signs){
    const a=s*w/2,b=a+s*.23
    path(a,b,.086,'slab')
    quad('base',[point(b,0,0),point(b,0,.086),point(b,1,.086),[x+b,n,.13]],stone,B)
  }
}

function post({block,drum},x,n,z,top,r,square=false){
  if(square){
    block('base',x,n,z,r*2.47,r*2.47,.23,stone)
    block('column',x,n,z+.23,r*2,r*2,top-z-.23,0xdb9889)
    block('plain',x,n,top-.08,r*2.21,r*2.21,.12,lacquer)
  }else{
    drum('base',x,n,z,r*1.49,r*1.37,.166,stone,B)
    drum('plain',x,n,z+.166,r*1.3,r*1.08,.094,stone,B)
    drum('column',x,n,z+.26,r,r*.93,top-z-.26,0xdc9b86,B,14)
    drum('cuff',x,n,top-.08,r,r*1.08,r*1.8,0xf5d9b8,B,14)
  }
}

function beam({quad,block},l,r,n,y,h,brackets=false){
  const x=(l+r)/2,w=r-l,split=brackets?.56:1
  block('tieLower',x,n,y,w,.38,h*split*.4,0xddcdb9)
  block('tie',x,n,y+h*split*.4,w,.43,h*split*.6,0xe7ddc8)
  for(const s of signs){
    const a=x+s*(w/2-.14)
    const pt=(u,v)=>[a-s*u*w*.21,n-.185,y-v*.31]
    quad('spandrel',[pt(0,1),pt(.47,.63),pt(1,0),pt(0,0)],0xe9d4ae,B)
  }
  if(!brackets)return
  block('dougong',x,n,y+h*split,w,.42,h*(1-split),0xeadcc1,B,1.7)
  for(let i=0;i<3;i++){
    const a=l+i*w/3
    for(let j=0;j<3;j++){
      const b=n-.12-.095*j,t=y+h*(split+j*.125)
      block('plain',a,b,t,.33+j*.18,.48+.18*j,h*.126,j===1?0x224251:green)
      block('cuff',a,b-.24-.09*j,t,.16,.08,h*.126,0xdbcea9)
    }
  }
}

// Hinged upper sashes over the dark glass of the east warm chamber.
// The central screens have a separate transom and gilded leaf frames.
function opening({quad,block},l,r,n,z,h,door,detail=false){
  const panel=(mat,a,b,y,Y,v,col=0xffffff)=>quad(mat,
    [[a,n-v,y],[b,n-v,y],[b,n-v,Y],[a,n-v,Y]],col,B)
  const w=r-l,head=z+h*.81,sill=door?z+.08:z+h*.238
  panel('plain',l,r,z,z+h,0,oak)
  if(!door){
    block('base',(l+r)/2,n,z,w,.22,sill-z,0xb8ada1,B,2.5)
    block('plain',(l+r)/2,n,sill-.076,w,.29,.116,lacquer)
  }
  const count=detail&&door?6:4
  for(let i=0;i<count;i++){
    const a=l+i*w/count,b=a+w/count,foot=door?sill+h*.214:sill+.07
    panel('door',a,b,sill,head,.02,0xeecfba)
    panel('lattice',a+.041,b-.041,head+.043,z+h-.076,.062,0xddd0bb)
    if(!door&&detail){
      panel('plain',a+.04,b-.04,foot,head-.046,.047,0x383534)
      for(let j=1;j<4;j++){
        const u=a+j*(b-a)/4,y=foot+j*(head-foot)/4
        panel('plain',u-.017,u+.017,foot,head,.064,oak)
        panel('plain',a,b,y-.018,y+.018,.066,oak)
      }
    }else panel('lattice',a+.058,b-.058,foot,head-.05,.062,0xffe4cc)
    panel('plain',a,a+.054,sill,z+h,.08,lacquer)
    if(detail&&door){
      panel('bronze',a+.1,b-.09,sill+.113,foot-.115,.07,0xd7b387)
      panel('plain',a+.048,a+.069,sill+.046,head,.094,gilt)
      panel('plain',a+.058,b-.038,foot-.026,foot,.084,gilt)
    }
  }
  block('plain',(l+r)/2,n-.08,head-.035,w,.124,.079,lacquer)
  if(detail&&!door)for(let i=0;i<2;i++){
    const a=l+w*i/2+.026,b=a+w/2-.052
    quad('plain',[[a,n-.12,z+h-.11],[b,n-.12,z+h-.11],
      [b,n-.93,z+h-.27],[a,n-.93,z+h-.27]],0xc9bbaa,B)
    block('plain',(a+b)/2,n-.93,z+h-.303,b-a,.063,.063,oak)
  }
}

// Work from the same photographed ridge profiles as the other halls. A
// smaller chiwen sits on a correspondingly shallower ridge course here.
function roofKit(shop){
  const sample=p=>p.filter((_,i)=>i%2===0).map(row=>row.filter((_,i)=>i%2===0))
  const profiles={chiwen:sample(shop.profiles.chiwen),
    figures:shop.profiles.figures.map(f=>({...f,profile:sample(f.profile)}))}
  return {...shop,profiles,block(mat,x,n,z,w,d,h,...args){
    if(mat==='ridge'&&d===.63)h-=.44
    if(mat==='plain'&&d===.71)z-=.44
    shop.block(mat,x,n,z,w,d,h,...args)
  },figure(mat,p,fn,...args){
    if(mat!=='chiwen')return shop.figure(mat,p,fn,...args)
    const base=fn(.53,0,0)
    shop.figure(mat,p,(...v)=>fn(...v).map((x,i)=>base[i]+.575*(x-base[i])),...args)
  }}
}

// No longitudinal ridge on the 卷棚. The same corrugations pass over the
// rounded crown and drop back into the gutter at the main hall eave.
function porch(site,roof){
  const {block,grid,quad,drum}=site
  const l=-16.46,r=7.69,front=-13.77,rear=-7.52
  const nodes=[-15.48,-12.32,-9.16,-6,-2,2,6.2]
  const eave=5.96,z=1
  deck(site,-4.64,-10.125,23.04,6.35,z)
  steps(site,0,-13.36,6.74,z,5,true)
  steps(frame(site,6.94,-10.22,Math.PI/2),0,0,4.63,z,5)
  for(let i=0;i<nodes.length;i++){
    const x=nodes[i]
    post(site,x,-12.72,z,5.16,.144,true)
    if(i)beam(site,nodes[i-1],x,-12.72,5.09,.48)
    block('tie',x,-9.53,5.09,.216,6.61,.54,0xe5d7c2)
    block('plain',x,-9.52,5.63,.33,6.71,.165,green)
    block('plain',x,-10.51,5.79,.23,2.61,.565,oak)
  }
  for(const b of [-12.7,-10.49,-8.44])block('tie',-4.58,b,5.61,22.45,.23,.21,0xd7c9ae,B,3.6)
  const stations=[[0,0],[.16,.193],[.31,.51],[.43,.884],[.47,.986],[.5,1],[.53,.986],
    [.57,.895],[.7,.55],[.85,.232],[1,.09]]
  const count=85
  const p=(x,t,h,a)=>[x,front+(rear-front)*t,eave+1.28*h+a]
  grid('glaze',stations.map(([t,h])=>Array.from({length:4*count+1},(_,i)=>{
    const x=l+(r-l)*i/(4*count)
    return [p(x,t,h,[0,.013,.069,.013][i%4]),i/32,t*3.72]
  })))
  grid('rafter',stations.map(([t,h])=>[l,r].map(x=>[p(x,t,h,-.215),x*2.8,t*3])),0xbf9e7e,R)
  for(const [t,h] of [stations[0],stations.at(-1)]){
    const strip=(m,y,H,color,num)=>quad(m,[p(l,t,h,y),p(r,t,h,y),p(r,t,h,y+H),p(l,t,h,y+H)],color,R,num)
    strip('plain',-.335,.334,oak,1)
    strip('rafterEnd',-.299,.142,0xffebcd,count)
    strip('endTile',-.117,.188,0xffedda,count)
  }
  for(const x of [l,r]){
    const k=x===l?-1:1
    const section=(t,h,d,y)=>p(x+d*k,t,h,y)
    grid('plain',stations.map(([t,h])=>[
      [section(t,h,0,0),0,t],[section(t,h,.02,-.59),1,t],[section(t,h,-.132,-.59),1,t],
      [section(t,h,-.132,-.208),0,t]]),0x823e32,R)
    grid('ridge',stations.map(([t,h])=>[[-.167,0],[-.129,.17],[-.054,.24],[.045,.14],[.048,-.03]]
      .map(([d,y],j)=>[section(t,h,d,y),t*4,j/4])),0xffeddb,R)
    for(const side of signs)for(let i=0;i<=6;i++){
      const t=.046+i*.056,d=side>0?1-t:t
      const {profile,ratio}=roof.profiles.figures[i===6?0:11-i]
      const scale=i===6?.48:.256
      const a=stations.findIndex(([s])=>s>d),[v,H]=stations[a-1],[V,T]=stations[a]
      const h=H+(T-H)*(d-v)/(V-v)
      roof.figure('guardians',profile,(u,z,b)=>section(d+side*(u-.5)*scale*ratio/(rear-front),h,
        -.065+b*scale*.21,.18+z*scale),(i===6?0:11-i)/12,1/12)
    }
  }
  for(const s of signs){
    const x=s*3.89,n=-13.97
    block('panel',x,n,.13,1.34,1.38,.37,stone)
    block('slab',x,n,.5,1.42,1.46,.115,stone)
    for(const [y,a,b,H] of [[.615,.38,.34,.17],[.785,.31,.49,.33],[1.115,.49,.41,.34],
      [1.455,.37,.48,.071],[1.526,.49,.24,.18],[1.706,.243,.24,.39],[2.096,.46,.12,.24],[2.336,.111,.046,.16]])
      drum('plain',x,n,y,a,b,H,bronze,B,14)
    for(const k of signs)block('plain',x+k*.422,n,1.24,.117,.12,.34,bronze)
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4
      drum('plain',x+.294*Math.cos(a),n+.294*Math.sin(a),1.65,.023,.023,.455,bronze,B,5)
    }
  }
}

// Gold-on-indigo plaque behind the porch. The columns are shallow relief,
// with the flanking Manchu lettering indicated schematically.
function plaque({block,quad},n,y,width,gate=false){
  const w=width
  const rect=(a,h,d,c)=>block('plain',0,n-d,y-h*w/2,w*a,.07,h*w,c)
  rect(.94,1.08,0,oak)
  rect(.78,1.04,.038,gilt)
  rect(.745,1,.057,gate?0x18356a:0x282638)
  for(const k of signs){
    block('bronze',0,n-.025,y+k*.561*w-.083*w,w*1.13,.11,.166*w,0xeaaf84)
    block('bronze',k*.443*w,n-.025,y-.49*w,.147*w,.13,.98*w,0xde875d)
  }
  const stroke=(x,z,t)=>{
    const path=t.split(' ').map(Number)
    for(let i=2;i<path.length;i+=2){
      const [a,b,c,d]=path.slice(i-2,i+2),angle=Math.atan2(d-b,c-a)
      const p=(u,v,k)=>[w*(x+.026*u+.009*k*Math.sin(angle)),n-.11,y+w*(z-.026*v+.009*k*Math.cos(angle))]
      quad('plain',[p(a,b,-1),p(c,d,-1),p(c,d,1),p(a,b,1)],0xffd175,B)
    }
  }
  const characters=[
    ['2 0 4 2','8 0 6 2','1 2 9 2','2 4 8 4','0 6 10 6','5 2 3 6 0 8','6 5 10 8',
      '3 7 3 10 9 9','3 7 7 7 7 8 3 8','6 8 10 10'],
    ['1 4 0 7','3 3 3 8 4 9 7 9 8 7','4 0 6 2','8 3 10 6'],
    gate?['1 10 1 0 4 0 4 4 1 4','1 2 4 2','9 10 9 0 6 0 6 4 9 4','6 2 9 2','9 10 7 9']:
      ['0 10 1 6 1 0 5 0 5 2 1 2','1 4 5 4','1 7 5 7','2 3 2 7','4 3 4 7',
        '2 8 1 10','4 8 5 10','6 4 7 0 9 0 9 3 10 3','6 5 10 5 8 8 5 10','6 6 10 10']]
  characters.forEach((lines,i)=>lines.forEach(t=>stroke(-.311,.452-i*.32,t)))
  for(let i=0;i<3;i++)stroke(.111,.44-.31*i,'3 0 3 8 1 9 3 7 1 6 3 5 6 6 3 4 2 3 3 2 5 1 3 0')
}

function hall(site){
  const {block,quad}=site
  const z=1,eave=6.92,top=4.86
  deck(site,0,0,36.92,13.66,z)
  steps(site,13.4,-6.89,8.62,z,5)
  block('plain',0,0,z,36,11.86,eave-z-.19,shadow)
  block('plain',0,0,top,36.45,12.29,eave-top-.19,oak)
  for(const s of signs){
    block('plaster',s*18.07,0,z,.43,12.12,eave-z-.18,0xdeb4a7,W)
    block('base',s*18.1,0,z,.48,12.24,.78,stone)
    block('tie',s*18.25,0,top,.25,12.24,.89,0xffe9d3,B,4)
    block('dougong',s*18.24,0,top+.89,.39,12.2,.964,0xf7dec9,B,2)
    const front=s<0?site:frame(site,0,0,Math.PI)
    for(let i=0;i<=9;i++){
      const x=-18+4*i
      post(front,x,-6,z,top+.03,i%3?.178:.239,i%3!==0)
      if(i===9)break
      opening(front,x+.14,x+3.86,-5.963,z,top-z,i>=3&&i<=5,s<0)
      beam(front,x,x+4,-6,top,eave-top-.22,s<0)
    }
    quad('rafter',polygon(0,s*6.66,36.1,1.56).map(p=>[...p,eave-.22]),0x9a7d63,R,88)
  }
  const roof=roofKit(site)
  palaceRoof(roof,0,0,39.16,15.16,eave,3.84,29.2,0,1,false,true)
  porch(site,roof)
  // The lintel is behind the porch beam. Keep the entire upper border
  // below that beam's lower edge in the elevated south courtyard view.
  plaque(site,-6.39,4.27,.94)
}

// Straight bargeboards on the lower ranges. The roof of the 穿堂 continues
// under both neighbouring slopes, even though its exposed plan is only 2 m.
function gable({block,grid,quad},w,d,eave,rise,closed=true){
  for(const sign of signs){
    const v=sign*d/2
    const rows=[]
    for(let i=0;i<=7;i++){
      const t=i/7,b=v*(1-t),y=eave+rise*t*(.52+.48*t)
      rows.push(signs.map(s=>[[s*w/2,b,y],s*w/5.3,t*d/3.2]))
      if(!i)continue
      const [_,a,h]=rows[i-1][0][0]
      for(const k of signs){
        const x=k*w/2
        if(closed)quad('plaster',[[x,a,eave-.27],[x,b,eave-.27],[x,b,y],[x,a,h]],0xdcb1a5,W)
        quad('ridge',[[x-k*.19,a,h+.09],[x+k*.11,a,h+.09],
          [x+k*.11,b,y+.09],[x-k*.19,b,y+.09]],0xffe4bf,R)
        quad('plain',[[x+k*.11,a,h-.18],[x+k*.11,b,y-.18],[x+k*.11,b,y+.09],[x+k*.11,a,h+.09]],0xc58335,R)
      }
    }
    grid('glaze',rows)
    block('rafterEnd',0,v,eave-.24,w,.1,.24,0xf6e4ca,R,.303)
    quad('rafter',polygon(0,v-sign*.76,w,1.56).map(q=>[...q,eave-.236]),0x997861,R,w/.36)
  }
  block('ridge',0,0,eave+rise-.08,w+.13,.35,.39,0xffedd8,R,2.6)
  block('plain',0,0,eave+rise+.31,w+.18,.406,.085,gilt,R)
}

function range(site,w,d,side=false,main=false){
  const {block}=site
  const z=main?.93:.71,eave=main?5.83:side?5.05:4.51
  const outer=d/2-1.1,inner=outer-(side?1.65:.51),span=w-.98
  const y=eave-1.17
  deck(site,0,0,w-.28,d-.99,z)
  steps(site,0,-d/2+.435,span*.188,z,main?5:4)
  block('plaster',0,(outer-inner)/2,z,w-.44,outer+inner,eave-z-.23,0xdab4a5,W)
  block('plain',0,0,y,w-.26,outer*2+.14,1.02,oak)
  for(const k of signs){
    block('plaster',k*(w/2-.205),0,z,.41,d-1.29,eave-z-.16,0xe1b4a7,W)
    block('base',k*(w/2-.2),0,z,.46,d-1.23,.58,stone)
  }
  for(let i=0;i<=5;i++){
    const x=span*(i/5-.5)
    post(site,x,-outer,z,y,.156)
    if(i===5)break
    opening(site,x+.12,x+span/5-.12,-inner-.02,z,y-z,i===2)
    beam(site,x,x+span/5,-outer,y,.96)
  }
  gable(site,w,d,eave,main?2.7:side?2.61:2.07)
}

function passage(site){
  deck(site,0,0,6.73,4.82,.936)
  site.block('plaster',0,0,.936,6.12,5.38,3.91,0xceac9b,W)
  for(const s of signs){
    const wall=frame(site,0,0,s*Math.PI/2)
    opening(wall,-1.91,1.91,-3.08,.936,2.93,true)
    beam(wall,-2.27,2.27,-3.14,3.866,.89)
  }
  gable(frame(site,0,0,Math.PI/2),8.26,7.93,4.97,1.76,false)
}

function tilePanel({block,face},x,z,w,h){
  block('plaster',x,0,.13,w,1.43,z+h-.12,0xe8a99c,W)
  block('base',x,0,.12,w,1.58,z-.12,stone,W,1.3)
  for(const s of signs){
    block('plain',x+s*(w/2-.065),0,z,.13,1.56,h,0xca8e36,W)
    block('plain',x,0,z+h*(s+1)/2-.068,w,1.59,.136,gilt,W)
    for(const k of signs){
      const a=x+s*(w/2-.129),b=z+h*(k+1)/2
      face('plain',[[a,-.74,b],[a,-.74,b-k*.46],[a-s*.46,-.74,b]],green,W)
    }
  }
  const point=(t,r,n)=>[x+w*r*.216*Math.cos(t),n,z+h*(.5+.215*r*Math.sin(t))]
  for(let i=0;i<28;i++){
    const a=i*Math.PI/14,b=(i+1)*Math.PI/14
    for(const [r,n,c] of [[1,-.721,gilt],[.918,-.738,green],[.39,-.748,gilt]])
      face('plain',[point(0,0,n),point(a,r,n),point(b,r,n)],c,W)
  }
}

function gate(site){
  const {block,drum}=site
  // Four green and gold glazed medallions and the single through passage.
  block('slab',0,0,.115,3.32,3.03,.148,stone,B,1.12)
  block('plain',0,0,.26,2.86,.19,.098,oak)
  block('tie',0,0,3.57,5.89,1.57,.76,0xffefd9,W,2.9)
  block('dougong',0,0,4.33,5.89,1.62,.48,0xe3d6b5,W,1.08)
  for(const s of signs){
    tilePanel(site,s*2.165,.91,1.56,2.66)
    tilePanel(site,s*4.195,.82,2.5,2.08)
    block('tie',s*4.19,0,2.91,2.51,1.51,.54,0xfff4dd,W)
    block('dougong',s*4.19,0,3.45,2.51,1.55,.272,0xefe1cd,W)
    block('column',s*1.386,0,.218,.252,1.64,3.4,0xe68b74)
    block('door',s*1.184,.468,.256,.124,1.18,3.14,0xe8bc9f)
    block('plain',s*1.218,1.028,.271,.13,.114,3.11,gilt)
    // Lower eaves die into the taller centre, as on the gate photograph.
    const side=frame(site,s*4.06,0)
    gable(side,2.97,2.46,3.84,.792)
    const x=s*2.37,n=-2.38
    block('base',x,n,.125,1.25,1.35,.46,stone)
    block('panel',x,n,.585,1.324,1.415,.139,stone)
    block('bronze',x,n,.724,.87,.933,.27,0x9c7847)
    // Small seated gilded lions, including raised muzzles and forepaws.
    for(const [v,z,r,R,h] of [[.066,.994,.34,.273,.46],[-.045,1.41,.22,.31,.23],
      [-.089,1.64,.319,.203,.248],[-.336,1.527,.145,.103,.146]])
      drum('plain',x,n+v,z,r,R,h,0x79603c,B)
    for(const k of signs){
      drum('plain',x+k*.141,n-.206,.99,.1,.087,.43,0xa4854b,B,7)
      drum('plain',x+k*.202,n-.143,1.778,.078,.04,.123,0x987444,B,7)
    }
  }
  block('plain',0,0,3.302,2.67,1.58,.265,lacquer)
  for(const x of [-.98,-.33,.33,.98])block('plain',x,-.837,3.37,.17,.198,.14,gilt)
  palaceRoof(site,0,0,6.43,3.74,4.98,.846,3.87,0)
  plaque(site,-.933,4.187,.673,true)
}

function flankingWall(site,w){
  const {block}=site
  // Short service entrances to either side of the glazed gate.
  const door=5.94
  for(const [a,b] of [[0,door-.74],[door+.74,w]]){
    block('base',(a+b)/2,0,.08,b-a,1.24,.64,stone,W,2.2)
    block('plaster',(a+b)/2,0,.72,b-a,1.11,1.78,0xe9b9ab,W)
  }
  block('door',door,0,.116,1.48,.16,2.384,0xf1b5ab,W,.74)
  block('plaster',w/2,0,2.5,w,1.11,.32,0xe8b7aa,W)
  block('plain',w/2,0,2.82,w,1.37,.145,green,W)
  gable(frame(site,w/2,0),w,1.62,3.08,.432)
}

// The three low guard ranges outside Yangxin Gate form a U, an L and a
// straight row. The wide returns of the mapped outlines include the eaves.
function guardRange(site,w,d){
  const {block}=site
  const count=Math.round(w/2.87),pitch=(w-.44)/count
  const front=d/2-.53
  deck(site,0,0,w-.12,d-.47,.335)
  block('plaster',0,0,.335,w-.28,2*front,2.071,0xd7a092,W)
  for(let i=0;i<count;i++){
    const x=pitch*(i-count/2)
    opening(site,x+.082,x+pitch-.082,-front-.018,.335,1.87,i===Math.floor(count/2))
    block('plain',x,-front,.335,.158,.167,1.98,red)
  }
  block('tie',0,-front,2.205,w-.22,.216,.23,0xe4d1bd,B,pitch)
  gable(site,w,d,2.63,.64)
}

function screen(site,w,amber){
  const {block,quad,face}=site
  const tint=amber?0xd39529:0x126945
  block('base',0,0,.12,w+.12,.83,.59,stone,W,1.73)
  block('panel',0,0,.71,w+.26,.94,.147,stone,W)
  block('plain',0,0,.857,w,.53,1.64,tint,W)
  for(const s of signs){
    block('plain',s*(w/2-.065),0,.857,.13,.61,1.64,gilt,W)
    block('plain',0,0,1.68+s*.81-.051,w,.61,.102,gilt,W)
  }
  for(let i=1;i<13;i++){
    const z=.918+i*.127
    quad('plain',[[-w/2,-.268,z],[w/2,-.268,z],[w/2,-.268,z+.008],[-w/2,-.268,z+.008]],0xaf9963,W)
  }
  const point=(a,r,d)=>[1.2*r*Math.cos(a),-d,1.68+r*Math.sin(a)]
  for(let j=0;j<32;j++){
    const a=j*Math.PI/16,b=(j+1)*Math.PI/16
    for(const [r,c,d] of [[.44,gilt,.29],[.39,green,.307],[.228,gilt,.318]])
      face('plain',[point(0,0,d),point(a,r,d),point(b,r,d)],c,W)
  }
  block('tie',0,0,2.497,w,.71,.214,0xffe2a2,W,2.1)
  block('dougong',0,0,2.711,w,.75,.266,0xffe3c1,W,.81)
  gable(site,w+.48,1.54,3.12,.36)
}

export function buildYangxin(shop,ways){
  const main=ways.get(40606461)
  if(!main)return []
  // 35.85 m north edge of the main OSM rectangle, in the palace frame.
  // Use the museum's 36 x 12 m column grid with its own projecting eaves.
  const angle=Math.atan2(-.644,35.846),c=Math.cos(angle),s=Math.sin(angle)
  const site=frame(shop,main.x,main.n,angle)
  const ids=[main.id]
  const draw=(id,build)=>{
    const way=ways.get(id)
    if(!way)return
    const x=way.x-main.x,n=way.n-main.n
    build(c*x+s*n,c*n-s*x)
    ids.push(id)
  }
  site.block('court',0,-4.2,.112,60,42.44,0,0xe4dfd6,'ground',.515)
  site.block('path',0,-20.1,.121,3.5,9.96,0,0xebe8e0,'road',1.163)
  hall(site)
  if(ways.has(688124109))ids.push(688124109)
  draw(43512263,(x,n)=>passage(frame(site,x,n)))
  draw(40606459,(x,n)=>range(frame(site,x,n),25.91,8.3,false,true))
  draw(40606458,(x,n)=>range(frame(site,x,n),17.33,9.33))
  draw(40606460,(x,n)=>range(frame(site,x,n),16.72,8.28))
  draw(40606456,(x,n)=>range(frame(site,x,n,Math.PI/2),18.24,10.59,true))
  draw(40606457,(x,n)=>range(frame(site,x,n,-Math.PI/2),17.73,10.02,true))
  draw(42509102,(x,n)=>gate(frame(site,x,n)))
  draw(688124112,(x,n)=>flankingWall(frame(site,x-16.56,n),33.12))
  draw(688124113,(x,n)=>flankingWall(frame(site,x+16.64,n,Math.PI),33.28))
  site.block('court',0,-33.91,.113,75.1,15.32,0,0xdfd9ce,'ground',.57)
  draw(40606453,()=>{
    guardRange(frame(site,-36,-34.19,Math.PI/2),13.94,3.83)
    guardRange(frame(site,-25.61,-29.53),16.99,4.85)
    guardRange(frame(site,-25.61,-39.38,Math.PI),16.99,3.39)
  })
  draw(40606454,()=>{
    guardRange(frame(site,35.74,-35.62,-Math.PI/2),10.37,3.88)
    guardRange(frame(site,24.21,-39.16,Math.PI),19.16,3.39)
  })
  draw(688124111,(x,n)=>{
    guardRange(frame(site,x,n),14,2.77)
    screen(frame(site,29.94,-28.45,Math.PI/2),4.41,true)
  })
  screen(frame(site,0,-41.02,Math.PI),5.13,false)
  return ids
}
