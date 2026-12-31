import * as T from 'three'
import {muslimPlan,storePlan,walkPlan,caichang} from './apmStreetBounds.js'

// Wangfujing between Jinyu Hutong and Shuaifuyuan. 2025-06 and 2025-12
// BJ-3 imagery, registered to the ground outlines in apmStreetBounds.
// https://www.openstreetmap.org/way/33612197 (pedestrian, paving_stones)
// https://www.beijing.gov.cn/tsbj/sys/zwm/202108/t20210823_2473820.html
// https://commons.wikimedia.org/wiki/File:Wangfujing_Street_from_north_to_south_20251002150439.jpg
// https://www.thepaper.cn/newsDetail_forward_1874085
// The tree pits are approximated from crowns, gaps and winter shadows.
// Short-lived markets, screens and the winter construction site in the
// well plaza are omitted. No bus service along this pedestrian segment.
const tau=Math.PI*2,{sin,cos,hypot}=Math
const floor=.155,black=0x2d2c2b,bronze=0x615144,gold=0xc3995a,cream=0xe3d9ca
const trim=0x89847b,building='building',roof='roof',ground='ground'
const ring=(x,z,r,n,angle=0)=>Array.from({length:n},(_,i)=>
  [x+r*cos(angle+i*tau/n),z+r*sin(angle+i*tau/n)])

// A profile of [height,radius] pairs around a vertical axis.
function turn(k,mat,x,z,profile,col,kind=building,n=10){
  for(let i=1;i<profile.length;i++){
    const [a,r]=profile[i-1],[b,R]=profile[i]
    const p=(j,h,d)=>[x+d*cos(j*tau/n),z+d*sin(j*tau/n),h]
    for(let j=0;j<n;j++){
      const pts=[p(j,a,r),p(j,b,R),p(j+1,b,R),p(j+1,a,r)]
      if(!R)pts.splice(2,1)
      k.face(mat,pts,col,kind)
    }
  }
}

// A single atlas keeps all public lettering, four clock dials and the
// changing department store displays in one batch. Artwork is original.
function graphics(k){
  const canvas=document.createElement('canvas'),N=1536
  canvas.width=canvas.height=N
  const c=canvas.getContext('2d'),regions={}
  function area(id,x,y,w,h,draw){
    c.save()
    c.translate(x,y)
    c.beginPath();c.rect(0,0,w,h);c.clip()
    draw(w,h)
    c.restore()
    const l=(x+1)/N,r=(x+w-1)/N,b=1-(y+h-1)/N,t=1-(y+1)/N
    regions[id]=[[l,b],[r,b],[r,t],[l,t]]
  }
  function label(s,x,y,size,col,w){
    c.font='bold '+size+'px "Noto Sans CJK SC","Microsoft YaHei",Arial,sans-serif'
    c.textBaseline='middle';c.textAlign='center';c.fillStyle=col
    c.fillText(s,x,y,w)
  }
  function disc(x,y,r,col){
    c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
  }
  area('clock',0,0,384,384,()=>{
    c.translate(192,192)
    disc(0,0,191,'#372b23');disc(0,0,185,'#d9ab67');disc(0,0,177,'#f1eadc')
    for(let i=0;i<60;i++){
      c.fillStyle='#3d352d'
      c.fillRect(i%5?-1.4:-4,149,i%5?2.8:8,i%5?10:20)
      c.rotate(tau/60)
    }
    for(const [a,L,w] of [[-1.02,99,13],[1.14,140,9]]){
      c.save();c.rotate(a);c.fillRect(-w/2,-L,w,L+27);c.restore()
    }
    disc(0,0,14,'#4c3a29');disc(0,0,9,'#b89057')
  })
  for(const [i,s] of ['王府井百货','Wangfujing','北京穆斯林大厦'].entries()){
    area('title'+i,384,i*100,640,100,(w,h)=>{
      const chars=Array.from(s)
      for(let j=0;j<chars.length;j++){
        const u=w*(j+.5)/chars.length
        label(chars[j],u+2,h*.53,85,'#47352e',w/chars.length*.94)
        label(chars[j],u,h*.49,85,i===2?'#e4ca8c':'#f8efe1',w/chars.length*.94)
      }
    })
  }
  for(const [i,[cn,en]] of [['王府井大街','WANGFUJING DAJIE'],['菜厂胡同','CAICHANG HUTONG'],
    ['大阮府胡同','DARUANFU HUTONG'],['帅府园胡同','SHUAIFUYUAN HUTONG']].entries()){
    area('road'+i,0,384+i*96,384,96,(w,h)=>{
      c.fillStyle='#ecebe2';c.fillRect(0,0,w,h)
      c.fillStyle=i?'#235e94':'#3b765b';c.fillRect(4,4,w-8,h-8)
      label(cn,w/2,33,47,'white',w-35)
      label(en,w/2,73,20,'#ecece8',w-24)
    })
  }
  area('planter',0,768,384,256,()=>{
    label('王 府 井',192,109,84,'#353141',312)
    label('WANGFUJING',192,178,28,'#353141',312)
  })
  for(let i=0;i<2;i++)area('ad'+i,384+i*320,300,320,724,(w,h)=>{
    const g=c.createLinearGradient(0,0,w,h)
    g.addColorStop(0,i?'#e1c3a0':'#4495b8');g.addColorStop(1,i?'#a94030':'#d9e7dc')
    c.fillStyle=g;c.fillRect(0,0,w,h)
    c.save();c.translate(180,243);c.scale(.67,1)
    disc(0,0,90,i?'#f7deae':'#fff3d9')
    c.restore()
    for(let j=0;j<6;j++){
      c.fillStyle=(i?['#a7533a','#943726','#c64b36','#823330','#522c2b','#41282a']:
        ['#85bac3','#4e8f9b','#54828b','#356572','#385966','#1e4653'])[j]
      c.beginPath();c.moveTo(0,h)
      for(let x=0;x<=w;x+=4)c.lineTo(x,353+j*48+sin(j*13+x*.015)*37+cos(j*4+x*.04)*10)
      c.lineTo(w,h);c.fill()
    }
    label('王 府 井',160,89,38,'white',240)
    label('W A N G F U J I N G',160,127,13,'white',230)
  })
  // Independent graphics for the two faces of the corner billboard and
  // small backlit window boxes. Leave the opaque frames outside the atlas.
  for(let i=0;i<2;i++)area('corner'+i,768*i,1024,768,512,(w,h)=>{
    const bg=c.createLinearGradient(0,0,w,h)
    bg.addColorStop(0,i?'#41202b':'#993739')
    bg.addColorStop(.67,i?'#922d2e':'#401e2d')
    bg.addColorStop(1,'#281629')
    c.fillStyle=bg;c.fillRect(0,0,w,h)
    for(let j=0;j<47;j++){
      c.strokeStyle=j%4===0?'#f4c688':'#a35b3c'
      c.lineWidth=j%4===0?3:1
      c.beginPath()
      c.arc(i?716:103,226,85+j*7,.6+j*.021,5.95+j*.017)
      c.stroke()
    }
    const x=i?238:516
    label('王 府 井',x,206,75,'#f3d7a8',342)
    label('W A N G F U J I N G',x,286,23,'#f3d7a8',358)
    label('百  货',x,365,34,'#fbd4a6',209)
  })
  for(let i=0;i<2;i++)area('display'+i,1024+i*256,0,256,512,(w,h)=>{
    const g=c.createLinearGradient(0,0,w,h)
    g.addColorStop(0,i?'#ffe6ba':'#ede6d7');g.addColorStop(1,i?'#b97b47':'#9f8170')
    c.fillStyle=g;c.fillRect(0,0,w,h)
    c.fillStyle='#5b4540';c.fillRect(35,399,186,112)
    if(i){
      c.fillStyle='#694639';c.fillRect(100,81,56,269)
      disc(128,216,69,'#9e6e35');disc(128,216,62,'#28272c')
      c.strokeStyle='#cdb081';c.lineWidth=4
      c.beginPath();c.moveTo(88,205);c.lineTo(128,216);c.lineTo(159,186);c.stroke()
    }else{
      c.strokeStyle='#775641';c.lineWidth=12
      c.beginPath();c.arc(128,233,52,Math.PI,2*Math.PI);c.stroke()
      c.fillStyle='#6c3530';c.fillRect(42,231,172,146)
      c.fillStyle='#9d4f45';c.fillRect(42,231,172,58)
      c.fillStyle='#e9c372';c.fillRect(117,279,22,17)
    }
  })
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  k.material('streetArt',new T.MeshStandardMaterial({
    map,alphaTest:.34,side:T.DoubleSide,vertexColors:true,roughness:.64
  }))
  return (id,a,b,H)=>{
    const lift=([x,z,h])=>[x,z,h+H]
    k.face('streetArt',[a,b,lift(b),lift(a)],0xffffff,building,regions[id])
  }
}

// A runs to B as seen left-to-right by a pedestrian facing this elevation.
// Positive depth is always outwards, including on the narrow hutong faces.
export function elevation(k,art,[x,z],[X,Z]){
  const L=hypot(X-x,Z-z),u=(X-x)/L,v=(Z-z)/L,angle=Math.atan2(v,u)
  const point=(a,h,d=0)=>[x+u*a-v*d,z+v*a+u*d,h]
  const panel=(mat,a,h,d,w,H,col)=>k.band(mat,point(a-w/2,h,d),point(a+w/2,h,d),H,col)
  const sign=(id,a,h,d,w,H)=>art(id,point(a-w/2,h,d),point(a+w/2,h,d),H)
  function piece(mat,a,h,d,w,H,D,col,kind=building){
    const [xx,zz]=point(a,h,d)
    k.block(mat,xx,zz,h,w,D,H,col,kind,angle)
  }
  return {L,point,panel,sign,piece}
}

function paving(k){
  k.extrude('paver',walkPlan,.006,floor-.006,0xc3a89a,ground)
  // The last part of the lane is flush with the pedestrian pavement.
  k.cap('tarmac',caichang,.115,0x72706e,'road')
  for(const [a,b,d] of [[0,1,-1],[3,2,1]]){
    const p=(i,s)=>[caichang[i][0],caichang[i][1]+s*d]
    k.extrude('granite',[p(a,0),p(b,0),p(b,.29),p(a,.29)],.09,.142,0xab9e92,ground)
  }
  k.cap('paver',[[-36.16,42.68],[-35.91,42.68],[-35.91,47.14],[-36.16,47.14]],.157,0xb29e8f,ground)
  // Polished granite strip down the middle of the walking street. The
  // inspection squares line up with the returned brick bands in the
  // east-facing municipal photograph, W020210823365804767101.jpg.
  const slab=(x,z,w,d,h,c,m='plain')=>k.block(m,x,z,h,w,d,0,c,ground)
  for(const x of [-29.7,-13.4]){
    slab(x,115.4,1.04,366.4,.162,0x9b7d74,'granite')
    for(const s of [-1,1])slab(x+s*.375,115.4,.095,366.4,.167,0xd0b6a6)
    for(let z=-59;z<298;z+=9){
      slab(x,z,.98,.98,.178,0x6d625d)
      for(const j of [-1,1]){
        slab(x+j*.086,z,.04,.4,.185,0xc6ab7a)
        slab(x,z+j*.086,.4,.04,.187,0xc6ab7a)
      }
    }
  }
  for(let z=-59;z<298;z+=9){
    for(const d of [-.16,.16])slab(-21.55,z+d,24.4,.18,.171,0xad8980,'paver')
  }
  slab(-21.56,115.35,.24,366.3,.179,0x997871,'granite')
  // Inlaid 井 pattern between the two crowns on the department store square.
  const X=-43.6,Z=134.25
  slab(X,Z,23,22,.164,0xa1897d,'granite')
  for(const s of [-1,1]){
    for(const [r,w,l] of [[6.62,.56,13.8],[3.4,1.08,19.6]]){
      slab(X+s*r,Z,w,l,.182,0xded1b9,'granite')
      slab(X,Z+s*r,l,w,.187,0xded1b9,'granite')
    }
  }
  for(const [r,c,h] of [[2.8,0xd4bfac,.177],[2.26,0x9d7d74,.183],[1.18,0xae9284,.189]])
    k.cap('granite',ring(X,Z,r,40),h,c,ground)
  // The short spur north of the curved shopfront is paved in paler blocks.
  k.cap('granite',[[-7,-67.9],[32.6,-67.9],[32.6,-62.1],[23.5,-60],
    [13.6,-53.9],[6.4,-45.4],[3.8,-35.8],[3.9,-1],[-7,-1]],.166,0xd7cbbb,ground)
  // Continue the sidewalk around the Jinyu Hutong corner beneath the
  // overhanging awnings. Keep the raised curb off the traffic lane.
  k.cap('granite',[[32.6,-67.9],[68,-67.9],[70.38,-69.1],[107.3,-69.1],
    [107.3,-66.61],[70.4,-66.61],[70.4,-61.9],[32.6,-61.9]],.167,0xccbcaa,ground)
  for(const [a,b,z] of [[32.61,67.95,-67.93],[70.44,107.3,-69.12]]){
    slab((a+b)/2,z,b-a,.29,.182,0x968d82,'granite')
    slab((a+b)/2,z+1.02,b-a,.37,.18,0xcdb174,'paver')
    for(let i=a+.1;i<b-.6;i+=1.2)slab(i,z,.038,.33,.187,0x524d45)
  }
  for(const z of [-60.4,-52.4,-44.4,-36.4,-28.4,-20.4,-12.4,-4.4]){
    for(let x=-5.2;x<3.8;x+=3.2)slab(x,z,.55,.55,.182,0x877d70)
  }
}

function streetLamp(k,x,z,spin){
  // Three short, drooping heads off a single hub. The short lower
  // lantern lights the pavements, separate from the two overhead lamps.
  turn(k,'metal',x,z,[[floor,.19],[.27,.19],[.33,.142],[1.17,.135],[1.3,.088],
    [7.2,.072],[7.23,.104],[7.31,.104],[7.35,.077],[7.84,.049],[7.88,0]],0x686562)
  for(let i=0;i<3;i++){
    const a=spin+i*tau/3,dx=cos(a),dz=sin(a),reach=i?1.22:.64,h=i?7.24:6.5
    const X=x+reach*dx,Z=z+reach*dz
    k.block('metal',(x+X)/2,(z+Z)/2,h,reach,.064,.067,bronze,building,a)
    k.block('metal',X,Z,h-.17,.076,.076,.22,black)
    turn(k,'metal',X,Z,[[h-.29,.21],[h-.16,.15],[h-.115,.075]],black,building,8)
    turn(k,'lit',X,Z,[[h-.36,.13],[h-.29,.181],[h-.27,.163]],0xffebca,building,8)
    k.cap('lit',ring(X,Z,.13,8),h-.36,0xfce9c9,building)
  }
}
function signs(k,art,x,z,index){
  turn(k,'metal',x,z,[[floor,.114],[.67,.11],[.78,.072],[3.81,.066],[3.87,0]],trim)
  for(const [ax,az,h,id] of [[0,-1,3.21,0],[1,0,2.66,index]]){
    const l=1.06
    k.block('metal',x,z,h-.026,ax?2.17:.088,ax?.088:2.17,.55,cream)
    for(const s of [-1,1]){
      const a=s*ax,b=s*az
      art('road'+id,[x-a*l-b*.053,z-b*l+a*.053,h],[x+a*l-b*.053,z+b*l+a*.053,h],.5)
    }
  }
}

// Low hexagonal wood platforms and white planters. Sizes are inferred
// from the municipal views, not from the spacing of the temporary stalls.
function bench(k,art,x,z,flip){
  for(let i=-2;i<=2;i++){
    const X=x+flip*(i%2?-.42:.42),Z=z+i*1.47
    const low=i%2!==0,r=.935
    k.extrude('metal',ring(X,Z,r-.06,6),floor,.19,trim)
    const h=low?.25:i?.59:.94
    k.extrude(low?'plain':'ceramic',ring(X,Z,r,6),.345,h,low?0xa26542:0xe6e2d9)
    if(low){
      for(let j=-5;j<=5;j++){
        const a=j*.143
        k.block('plain',X,Z+a,.598,2*r-1.16*Math.abs(a)-.03,.012,0,0x643e29)
      }
      continue
    }
    const top=h+.346
    k.cap('plain',ring(X,Z,.863,6),top+.004,0x46342b)
    for(let j=0;j<7;j++){
      const xx=X+.52*cos(j*tau/7),zz=Z+.52*sin(j*tau/7)
      turn(k,'plain',xx,zz,[[top,.26],[top+.19,.316],[top+.39,.12],[top+.42,0]],
        [0x506331,0x687d42,0x425934][j%3],'green',6)
      for(let a=0;a<3;a++){
        const cx=xx+cos(a*tau/3)*.14,cz=zz+sin(a*tau/3)*.14
        turn(k,'plain',cx,cz,[[top+.326,.076],[top+.41,.107],[top+.475,0]],
          [0xc73c44,0xf0af48,0xaa264a,0xe35b61][(j+a)%4],'green',5)
      }
    }
    if(!i){
      for(const s of [-1,1])art('planter',[X-.43*s,Z+.818*s,.56],[X+.43*s,Z+.818*s,.56],.56)
    }
  }
}

function avenue(k,ctx,art){
  const trees=[]
  // Runs break across the hutongs and opposite the entrances. The centre
  // of the photographed summer canopy can overhang a pit by several metres.
  for(const [x,zs] of [
    [-31.7,[-54,-44,-34,-24,34,57,67,83,93,185,196,207,217,228,247,256,273,280]],
    [-12.25,[-55,-45,-36,-26,18,31,39,66,85,216,227,249,258,269,279,289]],
    [-44.8,[115.2,152.9]]
  ])for(const [i,z] of zs.entries()){
    const broad=x<-40,sz=broad?2.8:1.72
    k.block('granite',x,z,floor,sz+.32,sz+.32,.099,0x938980,ground)
    k.block('plain',x,z,.256,sz,sz,0,0x554b3e,ground)
    for(let t=-4;t<=4;t++)if(t)k.block('metal',x+sz*.105*t,z,.263,.069,sz,.02,0x493f37)
    const H=broad?10.3:5.84+(i*3%7)*.41
    trees.push([...k.world(x,z,.243),H,broad?4.61:H*.328,'broadleaf'])
  }
  // Stepped red planters photographed at the Jinyu return in December
  // 2024. Keep the retail doors clear and omit the seasonal lettering.
  // https://ruqintravel.com/wp-content/uploads/2024/12/Beijing-Wangfujing-Shopping-8-8.webp
  for(const [x,z,r,h] of [[-11.33,-35.62,.88,1.29],[-11.47,-37.2,.73,.87],[-11.48,-38.37,.54,.59]]){
    turn(k,'plain',x,z,[[.172,r*.79],[h-.12,r],[h,r]],0x952f28,building,12)
    turn(k,'metal',x,z,[[h-.057,r+.014],[h,r+.014],[h,r-.11]],0xa54432,building,12)
    k.cap('plain',ring(x,z,r-.09,12),h-.035,0x4d3f32,ground)
    for(let i=0;i<15;i++){
      const a=i*2.39996,R=r*.84*Math.sqrt(i/15)
      const X=x+R*cos(a),Z=z+R*sin(a),H=h+r*(.55-.23*R/r+.15*cos(i*7))
      turn(k,'plain',X,Z,[[h-.046,.195],[H-.129,.29],[H,.137],[H+.046,0]],
        [0x455535,0x53613c,0x36472a,0x6c7a44][i%4],'green',7)
    }
  }
  ctx.trees(trees)
  for(const [x,zs] of [[-30,[-62,-19,22,73,109,160,191,235,266,290]],
    [-13.1,[-50,-13,27,75,106,158,192,238,265,293]]]){
    for(const z of zs)streetLamp(k,x,z,x<-20?0:Math.PI)
  }
  for(const [x,z,s] of [[-32,4,-1],[-12,46,1],[-32,121,-1],[-13,132,1],[-31,201,-1],[-12,263,1]])
    bench(k,art,x,z,s)
  for(const [x,z,id] of [[-33,40,1],[-32,169,2],[-8,296,3]])signs(k,art,x,z,id)
  for(const z of [45,174,294])for(const side of [-1,1]){
    for(let i=0;i<3;i++){
      const X=-32.4+i*1.56,Z=z+side*2.8
      turn(k,'metal',X,Z,[[floor,.149],[.29,.145],[.34,.1],[.92,.1],[1,.123],[1.06,0]],black)
      turn(k,'plain',X,Z,[[.82,.106],[.87,.106]],cream)
    }
  }
}

// Six-storey east elevation of Beijing Muslim Mansion. The dates of the
// photographs reproduced in 2025 are uncertain. The inscription, bronze
// finish and billboard contents reflect that reference, not verified tenancy.
// https://dingyue.ws.126.net/2025/0728/2dadca8ej00t03qb601fod000v900pvp.jpg
// https://dingyue.ws.126.net/2025/1003/b9786ce3j00t3j2k3001pd200jg00ejg00jg00ej.jpg
function muslimMansion(k,art){
  const wall=0xbca38b,ash=0xb39c87,sand=0xd6c4ae,copper=0x81634d
  k.extrude('stone',muslimPlan,.012,19.45,wall)
  k.cap('tarmac',muslimPlan,19.47,0x87807b)
  const f=elevation(k,art,muslimPlan[0],muslimPlan[1])
  const {point,panel,piece,sign,L}=f
  const pitch=L/12
  panel('darkGlass',L/2,.25,.063,L,4.14,0xfcead7)
  piece('metal',L/2,.15,.14,L,.23,.31,black)
  piece('granite',L/2,4.31,.47,L,1.01,1.06,cream)
  for(let j=0;j<12;j++){
    const u=pitch*(j+.5)
    for(const a of [u-pitch/2,u])piece('metal',a,.34,.145,.084,3.9,.13,bronze)
    if(j===2||j===5||j===9){
      piece('metal',u,3.32,.18,pitch-.04,.107,.2,bronze)
      for(const d of [-.13,.13])piece('metal',u+d,1.28,.3,.054,.94,.093,gold)
    }else{
      piece('metal',u,.62,.23,1.45,2.62,.18,bronze)
      sign('display'+(j%2),u,.72,.344,1.25,2.42)
    }
    for(const a of [u-.72,u+.72]){
      const pts=[[a-.36,4.81],[a,5.16],[a+.36,4.81],[a,4.46]]
      k.face('ceramic',pts.map(([x,h])=>point(x,h,1.013)),0xac7866)
      k.face('ceramic',pts.map(([x,h])=>point(a+(x-a)*.7,4.81+(h-4.81)*.7,1.022)),cream)
    }
    const p=u-pitch/2
    piece('stone',p,5.28,.26,.344,14.47,.59,ash)
    piece('metal',p,5.38,.583,.082,14.38,.086,copper)
    for(let i=0;i<4;i++){
      const h=5.4+i*2.64
      panel('glass',u,h,.058,pitch-.27,2.09,i===3?0xb3afa9:0xe5f3ea)
      if(i===3){
        for(const dx of [-.54,.54])piece('metal',u+dx,h,.122,.042,2.08,.064,bronze)
        piece('metal',u,h+1.3,.122,pitch-.3,.058,.061,bronze)
      }
      piece('granite',u,h+2.1,.09,pitch-.18,.5,.203,ash)
    }
    // Projecting masonry frames with angular arch heads and white sashes.
    piece('stone',u,15.83,.5,pitch-.22,3.93,1.07,wall)
    for(const [r,base,rise,d,col,mat] of [[1.17,16.57,2.53,1.041,0x523e34,'plain'],
      [1.084,16.64,2.24,1.055,copper,'metal'],[.994,16.69,2.04,1.068,0xeceff7,'glass']]){
      const top=base+rise
      k.face(mat,[[u-r,base],[u+r,base],[u+r,top-.54],[u,top],[u-r,top-.54]]
        .map(([x,h])=>point(x,h,d)),col)
    }
    for(const dx of [-.97,-.45,.45,.97])piece('metal',u+dx,16.69,1.097,.053,1.495,.062,cream)
    for(const h of [16.67,18.16])piece('metal',u,h,1.099,2.03,.065,.075,cream)
  }
  for(const j of [2,6,10]){
    piece('metal',pitch*j,7.15,.734,5.17,7.52,.29,cream)
    sign('ad0',pitch*j,7.27,.95,4.92,7.28)
  }
  // The dome belongs to a short set-back drum. Allow for the displacement
  // of the top of the dome in the June and December satellite views.
  const x=-45.4,z=25.5
  k.block('stone',x,z,19.45,11.2,15,2.05,wall)
  k.block('metal',x,z,21.45,11.48,15.4,.25,copper,roof)
  turn(k,'metal',x,z,[[21.69,4.14],[22.77,4.14],[22.96,4.4]],bronze,roof,36)
  const dome=Array.from({length:13},(_,i)=>[22.85+4.89*sin(i*tau/48),4.59*cos(i*tau/48)])
  dome.at(-1)[1]=0
  turn(k,'anodized',x,z,dome,0x657871,roof,36)
  for(const i of [1,4,7,10]){
    const [h,r]=dome[i]
    turn(k,'metal',x,z,[[h-.033,r+.059],[h+.029,r+.012]],0x536460,roof,36)
  }
  turn(k,'metal',x,z,[[27.66,.13],[27.96,.29],[28.21,.13],[28.38,.23],
    [28.58,.099],[28.72,.158],[28.88,.071],[29.49,0]],bronze,roof,12)
  for(const side of [-1,1]){
    const Z=z+7.4*side
    for(const [h,w,H] of [[19.45,1.08,2.2],[21.61,1.33,.19],[21.8,.83,1.61],
      [23.38,1.024,.23],[23.6,.63,1.26],[24.85,.79,.175]])
      k.block('stone',-39.88,Z,h,w,w,H,sand)
    turn(k,'metal',-39.88,Z,[[25.02,.166],[25.42,.116],[25.64,.197],[26.1,0]],bronze,roof)
  }
  for(let i=0;i<=14;i++)piece('metal',L/2+(i-7)*1.43,19.46,.18,.046,1.83,.063,bronze)
  for(const h of [19.78,21.12])piece('metal',L/2,h,.18,20.12,.055,.061,bronze)
  sign('title2',L/2,19.66,.247,20.03,1.93)
  // Caichang Hutong, the service elevations and roof plant are estimates.
  for(let i=1;i<muslimPlan.length;i++){
    const g=elevation(k,art,muslimPlan[i],muslimPlan[(i+1)%muslimPlan.length])
    const n=Math.floor(g.L/3.1)
    for(let j=0;j<n;j++)for(let row=0;row<5;row++){
      const u=g.L*(j+.5)/n,h=4.91+row*2.82
      g.panel('darkGlass',u,h,.032,1.96,1.83,0xe9dfd3)
      g.piece('plain',u,h,.066,.065,1.84,.085,sand)
      g.piece('stone',u,h-.12,.145,2.11,.12,.36,sand)
    }
    g.piece('stone',g.L/2,19.44,0,g.L,.31,.27,sand)
  }
  k.block('concrete',-55.65,15.6,19.45,7.9,11.3,2.66,0x998f80,roof)
  k.block('tarmac',-55.65,15.6,22.1,8.06,11.43,.19,0x736c61,roof)
  for(let i=0;i<4;i++){
    const Z=24.9+3.27*i
    k.block('louver',-56.1,Z,19.48,4.19,2.61,1.62,trim,roof)
    for(const dx of [-1,1])k.cap('metal',ring(-56.1+dx,Z,.81,12),21.115,black,roof)
  }
}

// Clock tower joined to the south side of the newer wing. The June and
// December tips shift in opposite directions. Use the lower shaft where
// it meets the two roof edges rather than either apparent tip position.
// https://www.beijing.gov.cn/tsbj/sys/zwm/202108/W020210823365805378116.jpg
// https://www.sina.cn/news/detail/5313721086772294.html
// https://www.news.cn/info/20240924/8133965f45d242d791507c47726b8d2c/c.html
function clockTower(k,art){
  const x=-65.2,z=109.6,terracotta=0xc19072,edge=0xd0a07d
  const plan=r=>[[x+r,z-r],[x-r,z-r],[x-r,z+r],[x+r,z+r]]
  const shaft=plan(4.51)
  k.extrude('stone',shaft,.04,38.8,terracotta)
  for(let s=0;s<4;s++){
    const {point,piece,panel,sign}=elevation(k,art,shaft[s],shaft[(s+1)%4])
    const u=4.51
    for(const i of [-1,0,1]){
      const a=u+i*1.72
      for(let j=0;j<9;j++){
        const h=5.24+j*3.19
        panel('darkGlass',a,h,.05,1.13,1.92,0xc9dcc4)
        piece('metal',a,h+1.25,.1,1.13,.063,.062,bronze)
        piece('metal',a,h,.1,.045,1.89,.062,bronze)
      }
    }
    for(const i of [-1,1]){
      for(const [d,w,D,h] of [[3.88,1.26,1.08,31.54],[3.32,.6,.81,33.4],[2.85,.42,.66,39.94],
        [1.79,.31,.62,40.8],[.75,.27,.55,41.75]]){
        piece('stone',u+i*d,.13,.29,w,h,D,d<3?edge:terracotta)
      }
      for(let j=0;j<4;j++)piece('ceramic',u+i*3.57,33.67+j*.49,.63,1.16-j*.113,.28,.9,edge)
    }
    // Recessed glass, then relief rings around each separately oriented dial.
    for(let j=0;j<48;j++){
      const p=(i,r,d)=>point(u+cos(i*tau/48)*r,36.88+sin(i*tau/48)*r,d)
      for(const [r,R,d,D,c] of [[3.24,3.24,.15,1.32,bronze],[3.24,3.1,1.32,1.43,gold],
        [3.1,2.88,1.43,1.43,0xe4bc72],[2.88,2.81,1.43,1.21,bronze]])
        k.face('metal',[p(j,r,d),p(j+1,r,d),p(j+1,R,D),p(j,R,D)],c)
    }
    sign('clock',u,34,1.237,5.76,5.76)
  }
  for(let j=0;j<4;j++){
    const a=plan(4.57),b=plan(2.85)
    const i=(j+1)%4
    k.face('anodized',[[...a[j],38.79],[...a[i],38.79],[...b[i],43.55],[...b[j],43.55]],0x41766c,roof)
    k.face('anodized',[[...b[j],43.55],[...b[i],43.55],[x,z,49.61]],0x538076,roof)
    for(let v=-3;v<=3;v++){
      const p=(r,t,h)=>[x+r*(sin(j*tau/4)*t+cos(j*tau/4)),z+r*(cos(j*tau/4)*t-sin(j*tau/4)),h]
      const t=v*.25
      k.face('metal',[p(4.6,t,38.82),p(4.6,t+.02,38.82),p(2.88,t+.02,43.56),p(2.88,t,43.56)],0x669384,roof)
      k.face('metal',[p(2.88,t,43.56),p(2.88,t+.02,43.56),[x,z,49.64]],0x669384,roof)
    }
  }
  turn(k,'metal',x,z,[[49.47,.112],[49.95,.071],[51.25,.025]],trim,roof)
}

// East wing of Wangfujing Department Store. The clock tower and wraparound
// display belong to this wing. The older freestanding red block is #186.
// https://www.huitu.com/photo/show/20180601/065836872147.html
// https://www.beijing.gov.cn/tsbj/sys/zwm/202108/W020210823365804767101.jpg
// Service faces, rooftop equipment heights and glazing tints are estimates.
function department(k,art){
  const ochre=0xbc8069,coral=0xcb9078,shadow=0x8d5d51,clay=0xac7464
  k.extrude('stone',storePlan,.02,20.98,ochre)
  k.cap('tarmac',storePlan,21.005,0x736d67)
  for(let i=0;i<4;i++){
    const {panel,piece,sign,L}=elevation(k,art,storePlan[i],storePlan[(i+1)%4])
    const east=i===3,south=i===2
    const count=east?6:south?6:7,step=L/count
    piece('granite',L/2,.14,.09,L,.27,.34,black)
    panel('darkGlass',L/2,.4,.063,L,4.73,0xf2ede4)
    for(let j=0;j<count;j++){
      const u=(j+.5)*step
      piece('stone',j*step,.31,.17,.8,20.87,.57,clay)
      for(let b=0;b<4;b++){
        const x=u+(b-1.5)*(step-.91)/4
        piece('metal',x,.39,.167,.075,4.78,.115,black)
        piece('metal',x,3.73,.157,(step-.91)/4,.082,.118,bronze)
        if((j+b)%4===0){
          piece('metal',x+.65,.86,.203,1.1,2.23,.1,bronze)
          sign('display'+(j%2),x+.65,.94,.317,1,2.07)
        }
      }
      if((east&&j<2)||(south&&j>2))continue
      const n=east&&j===5?2:3
      const dx=(step-1.31)/n
      for(let b=0;b<n;b++){
        const a=u+dx*(b-(n-1)/2),w=dx-.54
        for(let row=0;row<4;row++){
          const h=6.81+row*3.61,H=row===3?1.61:2.26
          panel('plain',a,h-.08,.032,w+.26,H+.19,shadow)
          panel('darkGlass',a,h,.058,w,H,0x95c9a4)
          piece('metal',a,h,.123,.062,H,.099,black)
          piece('metal',a,h+H*.69,.131,w,.051,.089,bronze)
          piece('stone',a,h-.22,.159,w+.24,.15,.35,coral)
          if(row!==3)panel('stone',a,h-.77,.055,.23,.22,0xd5997c)
        }
      }
      for(const s of [-1,1])piece('stone',u+s*(step*.5-.53),6.35,.171,.21,14.57,.46,coral)
      piece('stone',u,16.91,.149,step-.3,.31,.4,coral)
    }
    piece('metal',L/2,4.54,1.01,L+1.18,.18,2.46,bronze)
    for(let j=0;j<count*2;j++)piece('metal',(j+.5)*step*.5,4.27,1.05,.126,.32,2.33,black)
    piece('metal',L/2,4.68,.3,L+.53,1.46,.82,black)
    piece('metal',L/2,5.96,.457,L+.73,.16,1.04,bronze)
    piece('stone',L/2,20.21,.28,L+.42,.29,.72,coral)
    piece('stone',L/2,20.78,.21,L+.51,.57,.76,ochre)
    piece('metal',L/2,21.35,.21,L+.53,.12,.78,bronze)
    if(east||south){
      // The southern return continues behind the clock. Large advertising
      // faces are separated from the permanent reliefs at the corner.
      const a=east?step*.96:L-step*1.22,w=east?step*1.98:step*2.49
      piece('anodized',a,6.15,.62,w,11.43,1.38,black)
      sign(east?'corner0':'corner1',a,6.37,1.357,w-.36,11.02)
      if(south)sign('title0',a,4.75,.761,10.41,1.16)
      if(east){
        for(let j=0;j<13;j++)piece('metal',L*.54+j*1.39,5.86,1.61,.065,1.55,.078,bronze)
        sign('title0',L*.622,6.23,1.68,9.18,1.57)
        sign('title1',L*.791,6.24,1.68,9.08,1.33)
      }
    }
  }
  // Four transverse chiller banks, two roof huts and a taller glazed
  // centre, behind the lower equipment yard at the southeast corner.
  for(const [x,z,w,d,h] of [[-86,60,11.42,10,3.82],[-87,100,10.75,9.25,3.18],
    [-65.7,79,13.82,22.44,4.32],[-66.6,58,10.38,8.77,2.43]]){
    k.block('concrete',x,z,21,w,d,h,0x918881,roof)
    k.block('metal',x,z,21+h,w+.23,d+.23,.19,trim,roof)
    k.block('louver',x+w/2,z,21.37,.15,d-1.2,h*.58,0x625a50,roof)
  }
  for(let j=0;j<4;j++){
    const z=69+j*6.2
    k.block('louver',-81,z,21.02,12.57,3.21,1.49,0x928d83,roof)
    for(let i=0;i<4;i++)k.cap('metal',ring(-85.48+i*2.99,z,1.126,14),22.532,black,roof)
  }
  for(let j=0;j<5;j++){
    const Z=60.5+j*8.1
    k.block('metal',-47.8,Z,21.06,13.3,.43,.38,trim,roof)
    for(let t=0;t<2;t++){
      const x=-51.9+t*8.5
      k.block('louver',x,Z+2.21,21.03,4.42,3.12,1.18,0x9d958b,roof)
      k.cap('metal',ring(x,Z+2.21,1.21,16),22.23,bronze,roof)
    }
  }
  clockTower(k,art)
}

export function buildApmStreet(shop,ctx){
  const art=graphics(shop)
  paving(shop)
  avenue(shop,ctx,art)
  muslimMansion(shop,art)
  department(shop,art)
}
