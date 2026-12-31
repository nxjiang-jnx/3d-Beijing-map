import * as T from 'three'

// West edge of OpenStreetMap way 216729654, measured along Wangfujing
// from the north tower. June + December 2025 BJ-3 show the two small
// pavilions over the LED entrance, the curved Apple Store and roof breaks.
// Screen programming, displays, tenant extents and levels are estimates.
// All imagery below is drawn at runtime. References for the architecture:
// https://www.shkp.com/sites/assets/files/2026-05/BeijingAPM_banner_20260529.JPG
// https://www.apple.com.cn/retail/wangfujing/
// https://ruqintravel.com/wp-content/uploads/2024/12/Beijing-Wangfujing-Shopping-8-8.webp
// https://cj.sina.cn/articles/view/8020546319/1de0fd30f00101i0qg
// https://commons.wikimedia.org/wiki/File:Wangfujing_Street_from_north_to_south_20251002150439.jpg
// https://www.jiemian.com/article/7034368.html
// https://xinwen.bjd.com.cn/content/s6a5d8e04d5de97bd747a3431.html
const {PI,sin,cos,round}=Math
const building='building',roof='roof'
const rose=0xdab29c,peach=0xe6c5ae,brick=0xb78774,ink=0x25252c,steel=0x888b8e
const pearl=0xeeeae2,champagne=0xd4bc95,brass=0xad8060,slate=0x37596a
const rgb=['#ed4718','#00ab36','#016dd0']

// The top three rows hold LED artwork, lightboxes and recessed display
// walls. The fourth row packs transparent channel letters into 256×64 cells.
function artwork(shop){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=2048
  const c=canvas.getContext('2d'),names=new Map()
  function rect(col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function gradient(cols,x=0,y=0,w=0,h=512){
    const g=c.createLinearGradient(x,y,x+w,y+h)
    cols.forEach((a,i)=>g.addColorStop(i/(cols.length-1),a))
    return g
  }
  function label(s,x,y,col,size,width,face='Arial'){
    c.fillStyle=col
    c.font='bold '+size+'px '+face+', "Noto Sans CJK SC", sans-serif'
    c.textAlign='center'
    c.textBaseline='middle'
    c.fillText(s,x,y,width)
  }
  function ellipse(x,y,w,h,col,a=0){
    c.beginPath();c.ellipse(x,y,w,h,a,0,2*PI)
    c.fillStyle=col;c.fill()
  }
  let seed=465
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function perfume(x,y,scale,tint){
    c.save()
    c.translate(x,y);c.scale(scale,scale)
    const metal=gradient(['#654138','#f8d7ad','#fffef0','#a56e51','#e2bd97'],0,0,96,0)
    rect(metal,28,-42,40,42)
    rect('#eee7dd',32,-8,32,14)
    c.beginPath();c.roundRect(0,0,96,178,12);c.clip()
    rect(gradient([tint,'#fffaed',tint,'#fffaf0',tint],0,0,96,30),0,0,96,178)
    for(let i=0;i<42;i++){
      const x=random()*96,y=random()*178,r=2+random()*5
      for(let a=0;a<6;a++)ellipse(x+r*cos(a*PI/3),y+r*sin(a*PI/3),r,r*.55,
        ['#9c3959','#fb898a','#95727b','#d0b067','#e5c095','#93a273'][i%6],a*PI/3)
      ellipse(x,y,r*.4,r*.4,'#ffeac0')
    }
    rect('#fffef5',9,36,78,68);label('F L O R A',48,61,inkCSS,13,68,'Georgia')
    label('EAU DE PARFUM',48,81,inkCSS,7,65)
    c.restore()
  }
  const inkCSS='#1f222b'
  function display(i){
    const apple=i===8,jewel=i===9,sports=i===10
    const dark=apple?'#a4a7a8':jewel?'#704937':sports?'#1d2d45':'#433c3b'
    const light=apple?'#fffefa':jewel?'#ffe8c5':sports?'#abd4ef':'#f7dfc5'
    rect(gradient([dark,light,dark,light,dark]),0,0,512,512)
    for(let j=0;j<6;j++){
      const x=j*86
      rect(dark,x,68,3,374)
      if(apple||sports){
        rect(gradient([['#5a849a','#aabed2','#40526e'][j%3],light,'#55738f'],x,85,50,195),x+10,85,66,195)
        ellipse(x+35,188,21,64,'#fff6',-.36)
        rect('#382f28',x+9,341,68,6);rect('#f1c694',x+9,347,68,12)
        for(const t of [13,71])rect(brassCSS,x+t,359,4,85)
      }else{
        for(let k=0;k<4;k++){
          const y=140+k*78
          rect('#fff7cc',x+3,y,81,3);rect(dark,x+3,y+3,81,5)
          for(let a=0;a<5;a++){
            const h=random()*25+15
            rect(['#3a3237','#ab7467','#fae5c8','#786054','#a79b91'][round(random()*4)],x+a*14+10,y-h,10,h)
          }
        }
      }
      for(let k=0;k<3;k++)ellipse(x+k*24+7,22+k*12,5,2.5,'#fffcda')
    }
    rect(gradient(['#25252a66','#abdae133','#16425c77','#bfe1e450'],0,0,509,241),0,0,512,512)
  }
  // A continuous, non-repeating wall behind all 24 curved panes. Recessed
  // lighting, wall screens, the stair sightline and display tables sit at
  // different depths. Keep three rows above for the 24 shop name cells.
  function showroom(floor){
    c.save()
    c.translate(0,1728+floor*160)
    c.beginPath();c.rect(0,0,2048,160);c.clip()
    rect(gradient(['#857d7b','#fffdf6','#e5ded4','#fefcf9','#c0beb7'],0,0,0,160),0,0,2048,160)
    for(let i=0;i<56;i++){
      const x=37*i
      for(let j=0;j<4;j++)ellipse(x+(1024-x)*j*.016,5+j*7,3.3-j*.42,1.54,'#fffdec')
    }
    for(let j=0;j<16;j++){
      const x=128*j
      if(j>5&&j<10)continue
      rect('#adaba6',x,27,1.3,102)
      if((j+floor*2)%4===1){
        for(let i=0;i<6;i++){
          rect('#aea599',x+5,49+i*14,118,1.5)
          for(let k=0;k<11;k++)
            rect(['#e7baa6','#36434a','#d6d9d4','#90938f'][round(random()*3)],x+8+k*10.3,40+i*14,5.9,8)
        }
      }else if((j+floor)%3!==0){
        const colors=[['#13426e','#3581ab','#a4dad2'],['#dec591','#b8755e','#44455c'],
          ['#28335b','#3355ae','#ea8788'],['#f2eee6','#efe8da','#cab4a2']][(j+floor)%4]
        rect(gradient(colors,x,43,110,69),x+8,43,112,74)
        for(let t=0;t<3;t++){
          c.save();c.translate(x+36+t*24,81);c.rotate((j%4-2)*.28)
          c.fillStyle=colors[(t+2)%3];c.beginPath();c.roundRect(-13,-28,26,54,5);c.fill()
          c.fillStyle='#192029';c.fillRect(-4,-25,8,2)
          ellipse(0,0,3,4,'#fff9');c.restore()
        }
      }
    }
    for(let j=0;j<7;j++){
      const width=510-55*j
      rect(gradient(['#9d9b91','#fcfff3','#aeb2af'],0,23+7*j,0,119-12*j),1024-width/2,23+j*7,width,119-j*12)
      for(const side of [-1,1])rect('#717376',1024+side*width/2,25+j*7,3,118-j*12)
      for(let n=1;n<=10;n++)ellipse(1024+(n/11-.5)*width,26+7*j,2,1.6,'#fff')
    }
    for(let j=0;j<21;j++){
      const s=(j/20-.5)*PI
      rect('#858c8b',944+37*sin(s),129-j*4.8,116,2)
      rect('#eefff7',944+37*sin(s),131-j*4.8,116,1)
    }
    rect(gradient(['#f7faf74a','#ebdcc827','#85868176'],0,0,512,37),0,0,2048,160)
    c.restore()
  }
  const brassCSS='#af8662'
  for(let i=0;i<12;i++){
    c.save();c.translate(i%4*512,Math.floor(i/4)*512)
    c.beginPath();c.rect(0,0,512,512);c.clip()
    if(i===0){
      rect(gradient(['#cfe2f4','#fffbf5','#f5e7e0']),0,0,512,512)
      c.save();c.translate(151,207);c.scale(.76,1.26)
      label('Beijing',48,-17,inkCSS,30,95,'Georgia')
      c.lineWidth=14;c.lineJoin='round'
      for(const [j,d] of ['M7 7H67Q81 7 81 21V68H19Q6 68 6 51Q6 36 19 36H80',
        'M101 100V20Q101 7 115 7H161Q175 7 175 20V54Q175 68 161 68H101',
        'M194 75V21Q194 7 208 7H254Q268 7 268 21V75M231 7V75'].entries()){
        c.strokeStyle=rgb[j];c.stroke(new Path2D(d))
      }
      c.restore()
    }else if(i===1||i===4||i===6){
      rect(gradient(i===4?['#f3e7dc','#d5a790','#ffeadf']:['#5877a2','#f3c5e1','#c9cfec','#91ada0']),0,0,512,512)
      for(let j=0;j<110;j++)ellipse(random()*512,random()*512,random()*22,random()*25,'#ffedec30')
      if(i===1)for(let j=0;j<3;j++)perfume(57+j*139,139,1.25,['#e697ae','#97c4e9','#b499de'][j])
      else perfume(149,124,2.12,i===4?'#d67c76':'#cc9fda')
      for(let j=0;j<220;j++){
        const x=random()*512,y=493+random()*50
        ellipse(x,y,random()*10,random()*54,j%2?'#537765':'#94a48b',random()-.5)
        ellipse(x,y-25,random()*9,random()*9,j%3?'#fbefed':'#efb5ca')
      }
    }else if(i===2||i===5||i===7){
      rect(gradient(i===5?['#6b4038','#25171c','#876557']:['#34578d','#bcd5e3','#293953']),0,0,512,512)
      if(i===2){
        for(let n=0;n<120;n++){
          c.strokeStyle='hsla('+(170+n*.7)+',85%,83%,.35)'
          c.lineWidth=2;c.beginPath();c.moveTo(-12,412-n)
          c.bezierCurveTo(161,456-2*n,303,50+2*n,540,34+n);c.stroke()
        }
      }else{
        c.translate(256,255);c.rotate(i===5?-.32:.6)
        rect(gradient(['#311f1e','#b39782','#41322c'],-72,0,144,0),-72,-420,144,840)
        for(let j=-14;j<14;j++)rect('#2f2425',-72,j*30,144,4)
        for(const [r,col] of [[155,'#f4d8b2'],[147,'#91745e'],[139,inkCSS],[116,'#294043']])ellipse(0,0,r,r,col)
        for(let j=0;j<60;j++){
          c.rotate(PI/30);rect('#f9e1c1',-2,109,j%5?2:6,j%5?11:22)
        }
        c.rotate(-1.13);rect('#fcf0ca',-4,-110,8,117);c.rotate(2.2);rect('#d19067',-5,-80,10,94)
      }
    }else if(i===3){
      c.fillStyle='#fffdf5'
      c.fill(new Path2D('M264 125C259 68 305 17 369 10C368 67 323 125 264 125ZM424 161C370 201 350 291 455 338C425 433 365 512 316 486Q256 458 199 486C122 513 40 331 57 231C86 114 160 109 222 138C276 169 342 80 424 161Z'))
    }else display(i)
    c.restore()
  }
  showroom(0);showroom(1)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const printed=new T.MeshBasicMaterial({map,side:T.DoubleSide,vertexColors:true,alphaTest:.42,toneMapped:false})
  printed.addEventListener('dispose',()=>map.dispose())
  shop.material('apmArt',printed)
  // A light silver film over the display wall catches the upper storeys
  // opposite and the bright sky crossing the entrance at Jinyu Hutong.
  const pane=shop.material('shopfront').clone()
  pane.transparent=true
  pane.opacity=.246
  pane.depthWrite=false
  pane.onBeforeCompile=shop.material('shopfront').onBeforeCompile
  pane.customProgramCacheKey=()=>'apm-display'
  shop.material('apmPane',pane)
  return function sprite(key,pts,col=0xffffff,u0=0,u1=1){
    let x,y,w=512,h=512
    if(key===12||key===13){x=0;y=1728+160*(key-12);w=2048;h=160}
    else if(typeof key==='string'){
      if(!names.has(key)){
        const i=names.size
        if(i>=24)throw Error('apm sign atlas full')
        names.set(key,i)
        label(key,i%8*256+128,1568+Math.floor(i/8)*64,'#fff',54,242,
          /^(Beijing|ZARA|LANCÔME|ROLEX|TUDOR|東安市場)$/.test(key)?'Georgia':'Arial')
      }
      const i=names.get(key)
      x=i%8*256;y=1536+Math.floor(i/8)*64;w=256;h=64
    }else{x=key%4*512;y=Math.floor(key/4)*512}
    const uv=(s,t)=>[(x+2+(w-4)*s)/2048,1-(y+2+(h-4)*(1-t))/2048]
    shop.quad('apmArt',pts,col,building,[uv(u0,0),uv(u1,0),uv(u1,1),uv(u0,1)])
  }
}

function kit(shop){
  const {block,quad,band}=shop,sprite=artwork(shop)
  function wall(x,z,h,w,height,depth,col,mat='anodized'){
    block(mat,x,z,h,depth,w,height,col)
  }
  const panel=(x,z,y,w,h)=>[[x,z-w/2,y],[x,z+w/2,y],[x,z+w/2,y+h],[x,z-w/2,y+h]]
  function sign(key,x,z,y,w,h,col){sprite(key,panel(x,z,y,w,h),col)}
  function drum(x,z,h,r,height,col,mat='metal',n=12,kind=building){
    const point=j=>[x+r*cos(j*2*PI/n),z+r*sin(j*2*PI/n),h]
    for(let j=0;j<n;j++)band(mat,point(j),point(j+1),height,col,kind)
  }
  // Projecting channel letters. In the local frame, screen-right is south.
  function apm(x,z,y,w){
    const k=w/270
    const pt=([a,b],d=0)=>[x+d,z+(a-135)*k,y+(100-b)*k]
    for(const [i,s] of [
      [[7,7],[70,7],[77,10],[81,17],[81,68],[17,68],[10,65],[6,59],[6,46],[10,40],[17,37],[81,37]],
      [[101,100],[101,18],[104,11],[111,7],[165,7],[172,11],[175,18],[175,57],[172,64],[165,68],[101,68]],
      [[194,75],[194,18],[197,11],[204,7],[258,7],[265,11],[268,18],[268,75]],
      [[231,7],[231,75]]
    ].entries()){
      const color=[0xf53d12,0x06b339,0x006cd5,0x006cd5][i]
      for(let j=1;j<s.length;j++){
        const p=s[j-1],q=s[j]
        const edge=(a,f)=>{
          const b=q[1]-p[1],c=q[0]-p[0],l=7/Math.hypot(b,c)
          return [a[0]+l*(b*f+c*(a===p?-.38:.38)),a[1]+l*(-c*f+b*(a===p?-.38:.38))]
        }
        const ring=[edge(p,1),edge(q,1),edge(q,-1),edge(p,-1)]
        for(let j=0;j<4;j++){
          const a=ring[j],b=ring[(j+1)%4]
          quad('metal',[pt(a),pt(b),pt(b,.21),pt(a,.21)],0x483f38)
        }
        quad('lit',ring.map(a=>pt(a,-.002*j)),color)
      }
    }
    sign('Beijing',x-.02,z-90*k,y+104*k,87*k,31*k,ink)
  }
  function canopy(x,a,b,y,depth=3.6){
    const w=b-a,z=(a+b)/2,n=Math.ceil(w/1.55)
    wall(x-depth/2,z,y,w,.095,depth,0xbac8c8,'apmPane')
    wall(x-depth,z,y-.085,w,.19,.075,steel)
    wall(x-.1,z,y-.27,w,.32,.21,0x635e55)
    for(let i=0;i<=n;i++){
      const s=a+i*w/n
      quad('metal',[[x,s,y],[x-depth,s,y],[x-depth,s,y-.16],[x,s,y-.46]],0x676b6b)
      wall(x-depth/2,s,y-.05,.092,.08,depth,0xafb3ad)
      if(i%2===1)wall(x-depth+.25,s,y-.18,.12,.08,.24,0xffedd1,'lit')
    }
  }
  function podium(a,b,base,top,x=0,c=rose){
    const mid=(a+b)/2,w=b-a
    wall(x,mid,base,w,top-base,.22,c,'stone')
    const n=round((top-base)/1.22)
    for(let i=1;i<n;i++){
      wall(x-.119,mid,base+i*(top-base)/n,w,i%4?.028:.085,.025,brick,'plain')
    }
    for(let i=a+3;i<b;i+=3)wall(x-.12,i,base,.022,top-base,.03,0xbf9780,'plain')
    wall(x-.1,mid,top-.12,w,.18,.4,peach,'stone')
  }
  // The back wall stands clear of the glass so it moves independently in
  // oblique views. Spandrels, display walls, doors and muntins are separate.
  function glazing(x,a,b,base,h,art=9,n=Math.max(2,round((b-a)/1.65)),depth=2.3){
    const w=b-a,mid=(a+b)/2
    wall(x+depth/2,mid,base,w,.08,depth,0xafa39c)
    wall(x+depth/2,mid,base+h-.11,w,.11,depth,0xded8ca)
    for(const s of [a+.06,b-.06])wall(x+depth/2,s,base,.12,h,depth,0x645f5f)
    const tiles=Math.max(1,round(w/(h*1.55)))
    for(let j=0;j<tiles;j++)sign(art,x+depth-.03,a+w*(j+.5)/tiles,base,w/tiles,h)
    for(let j=0;j<=n;j++)wall(x,a+w*j/n,base,.067,h,.12,0x454a4d,'metal')
    quad('apmPane',panel(x,mid,base,w,h),0xd8e9ed)
    if(h>3.4)wall(x,mid,base+3.14,w,.064,.11,0x525153)
    for(const s of [-1,1])wall(x-.12,mid+s*.18,base+.94,.044,1.06,.11,champagne)
  }
  function boutique(a,b,name,c,art,x=0,h=10.55,style='plain'){
    const w=b-a,z=(a+b)/2
    wall(x+1.94,z,.1,w,h-.1,3.84,c,style==='slats'?'anodized':'stone')
    const split=h*.54
    // The shadow box projects just over one metre from the setback.
    glazing(x-1.08,a+.25,b-.25,.16,split-.16,art,undefined,1)
    wall(x-.52,z,split,w,h-split,1.14,c)
    for(const s of [a+.13,b-.13])wall(x-.54,s,.1,.26,split,1.1,c)
    if(style==='slats')for(let s=a+.2;s<b;s+=.36)wall(x-1.14,s,split,.095,h-split,.155,0xbcc2c4)
    if(name)sign(name,x-1.27,z,(split+h)/2-.73,Math.min(9,w*.79),1.55,
      style==='gold'?0x1d5335:(style==='pink'?0x742d47:0xffffff))
    if(style==='gold'||style==='black'){
      for(let i=-2;i<=2;i++)wall(x-1.18,z+i*w/4,split,.13,h-split,.19,ink)
      wall(x-1.16,z,split,w,.29,.22,ink)
    }
    if(style==='pink')for(const s of [-1,1]){
      wall(x-1.19,z+s*w*.38,.17,1.45,split-.17,.27,c)
      for(const t of [-1,1])wall(x-1.22,z+s*w*.22+t*1.9,.16,.4,split-1.82,.22,c)
      for(let j=0;j<16;j++){
        const point=(i,r)=>[x-1.33,z+s*w*.22+r*cos(i*PI/16),split-1.7+r*sin(i*PI/16)]
        quad('plain',[point(j,1.7),point(j+1,1.7),point(j+1,2.1),point(j,2.1)],c)
      }
    }
  }
  return {wall,panel,sprite,sign,drum,apm,canopy,podium,glazing,boutique,block,quad,band}
}

// Faceted octagonal corner lanterns, swept tile eaves, finials and louvres.
// The two corner towers have taller glazed lanterns and three rails
// standing clear of each octagonal face. Use the owner’s oblique view
// for the eave overhang, not the much wider roof of the central hall.
function lantern(k,x,z,r,base,raised=false){
  const {quad,band,drum}=k
  const turn=raised?2.37:0
  const p=(i,R,h)=>[x+R*cos((i-.5)*PI/4),z+R*sin((i-.5)*PI/4),base+h+turn]
  for(let j=0;j<8;j++){
    const a=p(j,r,0),b=p(j+1,r,0)
    if(raised){
      band('stone',p(j,r,-turn-.21),p(j+1,r,-turn-.21),turn+.21,peach)
      for(const h of [-1.8,-.43])band('stone',p(j,r+.09,h),p(j+1,r+.09,h),.14,rose)
    }
    band('stone',a,b,8.2,rose)
    for(const h of [.37,1.64,2.9,7.28,7.96])band('stone',p(j,r+.07,h),p(j+1,r+.07,h),.115,brick)
    const pt=(u,y,R=r+.1)=>{
      const a=p(j,R,y),b=p(j+1,R,y)
      return a.map((v,i)=>v*(1-u)+b[i]*u)
    }
    band('curtain',pt(.09,3.24),pt(.91,3.24),3.68,0x9eced5)
    for(const k of [.04,.96]){
      band('stone',pt(k-.039,3.02,r+.12),pt(k+.039,3.02,r+.12),4.24,peach)
      for(let n=0;n<3;n++)band('stone',pt(k-.064,6.9+n*.23,r+.23+n*.19),pt(k+.064,6.9+n*.23,r+.23+n*.19),.24,n===1?brick:peach)
    }
    for(const h of [3.33,3.97,4.61,6.76])band('metal',pt(.055,h,r+.25),pt(.945,h,r+.25),.115,champagne)
    band('metal',pt(.49,3.2,r+.22),pt(.51,3.2,r+.22),3.7,0x8d8870)
    if(raised){
      for(const h of [3.35,4.01,4.69]){
        const a=pt(.019,h,r+.57),b=pt(.981,h,r+.57)
        band('anodized',a,b,.149,0x405359)
        quad('metal',[a,b,pt(.981,h,r+.29),pt(.019,h,r+.29)],steel)
      }
      for(const v of [.045,.49,.955]){
        const [X,Z]=pt(v,3.06,r+.52)
        drum(X,Z,base+turn+3.1,.079,1.86,0x364849,'metal',8)
      }
      for(const h of [7.23,7.48])band('stone',pt(0,h,r+.36),pt(1,h,r+.36),.21,pearl)
    }
    for(let m=0;m<6;m++){
      const tile=(n,t,dh=0)=>pt(n/6,7.9+4*t*t+1.13*(1-t)*((n-3)/3)**2+dh,
        (r+(raised?1.94:1.38))*(1-t)+.16*t)
      for(let l=0;l<5;l++){
        const t=l/5,f=(l+1)/5
        quad('ceramic',[tile(m,t),tile(m+1,t),tile(m+1,f),tile(m,f)],m%2?slate:0x406572,roof)
        for(const offset of [0,.5])quad('ceramic',[tile(m+offset,t,.09),tile(m+offset+.115,t,.09),tile(m+offset+.115,f,.09),tile(m+offset,f,.09)],0x91a6ab,roof)
        if(!m)quad('ceramic',[tile(m,t,.17),tile(.34,t,.17),tile(.34,f,.17),tile(m,f,.17)],0x6c898a,roof)
      }
      for(const [h,d,c] of [[-.58,.36,0xab8763],[-.22,.18,0xffdd99],[-.04,.15,slate]])
        band('ceramic',tile(m,0,h),tile(m+1,0,h),d,c,roof)
      quad('stone',[pt(m/6,7.25,r*.87),tile(m,0,-.58),tile(m+1,0,-.58),pt((m+1)/6,7.25,r*.87)],peach,roof)
      for(const t of [0,.5]){
        const e=m+t
        band('stone',tile(e,0,-.54),tile(e+.23,0,-.54),.33,0xefd9ae,roof)
        quad('metal',[pt(e/6,7.21,r*.95),tile(e,0,-.63),tile(e+.2,0,-.63),pt((e+.2)/6,7.21,r*.95)],0x865f40,roof)
      }
      if(!m){
        const [X,Z,Y]=tile(0,0)
        drum(X,Z,Y,.132,.48,slate,'ceramic',7,roof)
        drum(X,Z,Y+.45,.19,.13,0x839496,'ceramic',7,roof)
      }
    }
  }
  drum(x,z,base+turn+11.72,.36,.52,0x496971,'ceramic',12,roof)
  drum(x,z,base+turn+12.18,.18,raised?1.12:.54,slate,'ceramic',12,roof)
}
function corner(k){
  const {quad,band,sprite,drum,block}=k
  // 24 glass bays on the same ellipse as the northern podium. An inset
  // radius is positive. The central 12 panes occupy 54% of the chord,
  // as in the frontal store elevation (rtlimages.apple.com/cmc/dieter/store/16_9/R448.png).
  function pt(i,r,h){
    const a=PI*i/48
    return [32.97-(29.08-r)*sin(a),-35.79-(26.25-r)*cos(a),h]
  }
  const pane=(i,r,b,t)=>[pt(i,r,b),pt(i+1,r,b),pt(i+1,r,t),pt(i,r,t)]
  for(let i=0;i<24;i++){
    const line=(r,b,t,c,m='metal')=>band(m,pt(i,r,b),pt(i+1,r,b),t-b,c)
    line(0,i===11||i===12?3.64:.14,10.4,0xd9f3fd,'apmPane')
    line(-.05,10.2,26.54,0xe3f5fe,'curtain')
    for(let h=10.55;h<26;h+=1.66)line(-.082,h,h+.026,0x635f59)
    for(const h of [12.46,16.12,19.78,23.44,26.34])line(-.104,h,h+.34,0xe2bd9f,'stone')
    for(let n=0;n<2;n++){
      const h=n*5+.16
      sprite(12+n,pane(i,3.7,h,h+4.92),0xffffff,i/24,(i+1)/24)
      quad('metal',[pt(i,0,h),pt(i+1,0,h),pt(i+1,3.95,h),pt(i,3.95,h)],pearl)
      if([1,4,7,16,19,22].includes(i)){
        const mid=i+.5,angle=-mid*PI/48
        const box=(s,y,w,d,H,color,mat='plain')=>{
          const [x,z]=pt(mid+s,2.23,h+y)
          block(mat,x,z,h+y,w,d,H,color,building,angle)
        }
        box(0,.88,2.6,1.05,.095,0xd2a974)
        for(const s of [-.65,.65])box(s,.04,.114,.99,.84,0xa48051)
        for(const s of [-.55,0,.55]){
          box(s,1,.36,.046,.23,ink)
          box(s,.986,.37,.23,.019,pearl)
          band('lit',pt(mid+s-.092,2.17,h+1.032),pt(mid+s+.092,2.17,h+1.032),.164,0x608aad)
        }
      }
    }
    line(1.1,4.6,5.54,0xe4ddce)
    line(1.1,4.63,4.69,0xffedd5,'lit')
    line(.96,5.53,6.3,0xd6e0f1,'apmPane')
    for(const y of [4.48,10.11]){
      const [x,z]=pt(i+.5,2.44,y)
      block('lit',x,z,y,.15,.15,.09,0xfff4e7)
    }
    band('metal',pt(i,-.01,.15),pt(i+.014,-.01,.15),10.18,0x656b6a)
    quad('apmPane',[pt(i,.01,.15),pt(i,.46,.15),pt(i,.46,10.2),pt(i,.01,10.2)],0xbcdddb)
    for(const h of [.21,3.58,5.52,10.02])band('metal',pt(i-.025,-.025,h),pt(i+.025,-.025,h),.09,steel)
    band('metal',pt(i,-.14,10.6),pt(i+.026,-.14,10.6),15.85,0x505252)
    for(const [h,r,c] of [[10.18,-.95,pearl],[10.59,-.95,0x757578],[26.49,-.52,peach],[29.22,-1.5,0xdfbb8b]])
      quad('anodized',[pt(i,r,h),pt(i+1,r,h),pt(i+1,3.99,h),pt(i,3.99,h)],c)
    line(-.95,10.18,10.59,0xc0c5ca,'apmSilver')
    line(-1.03,10.15,10.22,pearl,'apmSilver')
    for(const s of [.25,.75]){
      const [x,z]=pt(i+s,.49,10.12)
      block('lit',x,z,10.121,.13,.13,.058,0xfff3d8)
    }
    for(const h of [26.58,27.64,28.9])line(3.21,h,h+.092,champagne)
    band('metal',pt(i,3.18,26.55),pt(i+.06,3.18,26.55),2.49,steel)
    line(3.24,26.5,29.4,0xb2cbd1,'glass')
    if(i>=6&&i<18){
      line(-.45,10.73,25.86,ink)
      sprite(0,pane(i,-.51,11.03,25.62),0xffffff,(i-6)/12,(i-5)/12)
      for(const h of [10.74,25.65])line(-.55,h,h+.17,0xbfc1bd)
    }
    if(i===11||i===12)sprite(3,pane(i,-.11,5.38,8.49),0xffffff,(i-11)/2,(i-10)/2)
    if([4,9,14,19].includes(i)){
      const [x,z]=pt(i+.5,1.07,0)
      drum(x,z,.08,.83,10.19,0xe5e3e1,'apmSilver',28)
      for(const h of [.16,4.89,9.9])drum(x,z,h,.84,.041,steel,'metal',28)
    }
    if([3,9,15,21].includes(i)){
      const [x,z]=pt(i,1.16,0)
      drum(x,z,26.44,.74,3.06,0xcd4e43,'plain',22)
      for(const h of [26.46,29.04])drum(x,z,h,.83,.15,0x8c382b,'plain',22)
    }
    // Return the inward roof slope to the roof garden and close each end.
    const back=(s,t)=>pt(i+s,6.65+5.74*t,34.14-4.62*(2*t-t*t))
    for(let j=0;j<5;j++){
      const a=j/5,b=(j+1)/5
      quad('ceramic',[back(0,a),back(1,a),back(1,b),back(0,b)],slate,roof)
      if(i===0||i===23){
        const m=i===0?0:1
        const end=(t,h)=>pt(i+m,-1.5+8.15*t,h??(29.55+4.59*t*t+1.42*(1-t)))
        const inner=t=>pt(i+m,6.65+5.74*t,29.14)
        quad('ceramic',[end(a),end(b),end(b,29.14),end(a,29.14)],slate,roof)
        quad('ceramic',[back(m,b),back(m,a),inner(a),inner(b)],slate,roof)
      }
    }
    line(12.39,26.48,29.53,peach,'stone')
    // Eave tiles follow the changing curvature of the two centre lines.
    for(let n=0;n<5;n++){
      const tile=(s,t,h=0)=>{
        const j=i+s/5
        return pt(j,-1.5+t*8.15,29.55+4.59*t*t+1.42*(1-t)*((j-12)/12)**6+h)
      }
      for(let j=0;j<5;j++){
        const t=j/5,f=(j+1)/5
        quad('ceramic',[tile(n,t),tile(n+1,t),tile(n+1,f),tile(n,f)],(n+i)%2?slate:0x41697b,roof)
        for(const sign of [-1,1])
          quad('ceramic',[tile(n,t,.1),tile(n+.18*sign,t),tile(n+.18*sign,f),tile(n,f,.1)],sign<0?0x567b8d:0x75979f,roof)
      }
      const eave=(s,r,h)=>pt(i+s/5,r,29.55+1.42*((i+s/5-12)/12)**6+h)
      quad('stone',[eave(n,-1.5,-.47),eave(n+1,-1.5,-.47),pt(i+(n+1)/5,.1,29.11),pt(i+n/5,.1,29.11)],0xf0d9ba,roof)
      quad('stone',[eave(n,-1.53,-.46),eave(n+.42,-1.53,-.46),pt(i+(n+.42)/5,-.33,29.03),pt(i+n/5,-.33,29.03)],0xb78c60,roof)
      band('ceramic',tile(n,0,-.18),tile(n+.45,0,-.18),.25,0x89a4ac,roof)
      for(const [t,h,d,c] of [[0,-.45,.34,0xd4ad7d],[0,-.11,.18,slate],[1,-.08,.33,0x74979d]])
        band('ceramic',tile(n,t,h),tile(n+1,t,h),d,c,roof)
    }
  }
  for(const i of [0,24]){
    quad('stone',[pt(i,-.45,.1),pt(i,4.1,.1),pt(i,4.1,26.6),pt(i,-.45,26.6)],peach)
  }
  for(const i of [6,18])quad('metal',[pt(i,-.52,10.74),pt(i,0,10.74),pt(i,0,25.83),pt(i,-.52,25.83)],ink)
  // Outer double doors, sidelight returns and the second set of glass leaves.
  for(const depth of [-.1,1.67]){
    for(let i=10.5;i<13.5;i+=.5){
      band('apmPane',pt(i,depth,.18),pt(i+.5,depth,.18),3.44,0xddfff4)
      for(const h of [.18,1,3.53])band('metal',pt(i,depth-.03,h),pt(i+.5,depth-.03,h),.047,steel)
      if(i===11.5||i===12){
        const s=i===12?12.08:11.92
        band('metal',pt(s,depth-.125,.92),pt(s+.023,depth-.125,.92),.75,champagne)
      }
    }
    for(const i of [10.5,11,12,13,13.5])band('metal',pt(i,depth,.16),pt(i+.03,depth,.16),3.49,0xb5bcb9)
    for(const i of [10.5,11.5,12.5])band('metal',pt(i,depth-.04,3.61),pt(i+1,depth-.04,3.61),.105,pearl)
  }
  // The Apple frontage returns onto Jinyu Hutong for one more bay.
  block('stone',38.48,-62.04,10.34,11.06,.32,16.2,rose)
  block('anodized',38.48,-62.8,10.25,11.06,1.66,.34,steel)
  for(let j=0;j<6;j++){
    const x=32.97+11.03*j/6,b=x+11.03/6
    band('apmPane',[b,-62.04,.16],[x,-62.04,.16],10.14,0xd9f3fd)
    block('metal',x,-62.04,.16,.064,.065,10.14,steel)
    block('mirror',x+.91,-62.23,10.61,1.83,.18,15.92,0xe6f3f3)
    for(let n=0;n<8;n++)block('anodized',x+.914,-62.323,10.64+n*1.99,1.83,.06,.04,steel)
    block('metal',x,-62.332,10.6,.039,.044,15.93,0x56575c)
    for(const y of [.16,5.16]){
      sprite(8,[[b,-58.3,y],[x,-58.3,y],[x,-58.3,y+5],[b,-58.3,y+5]],0xffffff,(5-j)/6,(6-j)/6)
      block('anodized',x+.915,-60.2,y,1.84,3.76,.09,pearl)
    }
  }
  lantern(k,8.96,-23.88,5.92,26.3,true)
  lantern(k,42.66,-56.64,5.93,26.3,true)
}

// The Jinyu Hutong shopfront has a continuous glass awning at the
// second-floor line, with individual matte campaign panels beneath it.
// Window contents are illustrative. The architecture follows SHKP's
// banner and the west return seen in the Dec 2024 pedestrian photograph.
// Baidu Maps, Jinyu, 2019-01-27, panorama 09002200121901271020034482Q.
// Only the wall layout, recesses and canopy inform the model. The 2019
// campaign and tenants would be inconsistent with the 2025 frontage.
function jinyu(k){
  const {block,band,sprite,quad}=k
  const box=(x,y,z,w,h,d,col,m='anodized')=>block(m,x,z,y,w,d,h,col)
  // Facing south from Jinyu, the left edge of each display is east.
  const art=(key,a,b,h,t,z)=>sprite(key,[[b,z,h],[a,z,h],[a,z,t],[b,z,t]])
  for(const [a,b,H,style] of [[44,51.94,26.5,10],[51.94,60.75,26.5,9],[60.75,70.4,29.8,11]]){
    const x=(a+b)*.5,w=b-a
    box(x,.15,-60.48,w,.08,3.65,0xb29f8c,'granite')
    for(let j=0;j<2;j++)art(style,a+j*w*.5,a+(j+1)*w*.5,.22,5.2,-59.26)
    box(x,5.12,-60.69,w,.21,3.61,ink)
    box(x,5.31,-60.03,w,5.27,3.87,0xe2ddd3)
    for(const i of [-1,1])box(x+w*i*.48,.16,-60.77,.29,10.34,3.2,pearl)
    band('apmPane',[b,-62.24,.2],[a,-62.24,.2],5.07,0xb8dcde)
    for(let j=a===44?0:1;j<=6;j++)box(a+w*j/6,.2,-62.25,.061,5.11,.14,0x49494c)
    box(x,3.14,-62.26,w,.073,.18,steel)
    box(x,.23,-62.26,w,.116,.17,steel)
    for(const s of [-1,1])box(x+s*.15,.89,-62.4,.056,1.18,.16,champagne)
    art(style===10?2:style===9?4:6,a+.18,b-.18,5.52,10.25,-62.39)
    for(const s of [-1,1])box(x+s*(w/2-.13),5.41,-62.43,.14,4.98,.19,pearl)
    for(const s of [5.41,10.25])box(x,s,-62.43,w,.14,.19,pearl)
    box(x,10.52,-64.17,w-.1,.121,4.18,0xc3d3d1,'apmPane')
    box(x,10.45,-66.26,w,.23,.1,steel,'apmSilver')
    for(let j=0;j<6;j++){
      const u=a+w*j/6
      box(u,10.32,-64.14,.106,.26,4.3,steel)
      quad('metal',[[u,-66.32,10.51],[u,-62.04,10.48],[u,-62.04,10.06],[u,-66.32,10.31]],0x6a7373)
      box(u,10.27,-65.92,.21,.1,.25,0xffe4ad,'lit')
    }
    box(x,10.65,-61.99,w,1.47,.29,rose,'stone')
    for(let j=0;j<7;j++)box(x,11.01+1.84*j,-62.17,w,.054,.11,brick,'stone')
    for(const z of [a+.26,b-.26])box(z,10.69,-62.19,.54,H-10.66,.55,peach,'stone')
    for(const j of [-1,1]){
      const u=x+j*w*.34
      box(u,16.2,-62.19,.34,3.97,.21,0xbbdbde,'curtain')
      box(u,16.19,-62.24,.49,.12,.33,peach,'stone')
      if(a>50){
        box(u,24.23,-62.18,1.41,2.19,.19,0xd0d9d5,'curtain')
        box(u,25.07,-62.33,1.5,.083,.13,steel)
      }
    }
    if(a>50){
      box(x,22.31,-62.51,w,.26,1.08,rose,'stone')
      box(x,22.57,-62.88,w,1.13,.13,0xabe5e6,'apmPane')
      for(let j=a>60?1:0;j<=7;j++)box(a+j*w/7,22.57,-62.88,.047,1.17,.09,steel)
      box(x,23.69,-62.88,w,.06,.13,steel)
    }
    if(style===10)box(x,10.48,-62.71,2.06,12.11,1.26,peach,'stone')
    else box(x,10.58,-62.62,1.94,12.06,1.11,peach,'stone')
    for(let i=0;i<3;i++){
      box(x,22.59+i*.35,-62.62,1.93-i*.34,.35,1.13,peach,'stone')
      box(x,22.58+i*.35,-63.23,1.33-i*.36,.074,.09,0x573e33)
    }
    if(style===10){
      box(x,18.1,-63.41,1.22,.79,.24,ink)
      for(const dx of [-.39,0,.39])box(x+dx,18.32,-63.55,.172,.24,.16,pearl)
    }else{
      for(const y of [10.83,16.28])art(style===9?7:5,x-.81,x+.81,y,y+5.29,-63.22)
      for(const s of [-1,1])box(x+s*.89,10.78,-63.21,.064,11.01,.12,champagne)
    }
  }
  // Where the north office block steps forward, the lobby has its own
  // recessed doors, transom, lighter aluminium surround and longer visor.
  const span=(106.97-70.45)/5
  box(70.42,.13,-64.48,.27,11.92,4.85,rose,'stone')
  box(106.91,.14,-65.26,.32,11.92,3.19,rose,'stone')
  for(let i=0;i<5;i++){
    const x=70.45+span*(i+.5),entry=i===2,depth=entry?-66.14:-66.9
    box(x,.14,-65.35,span,.15,3.18,0xbcb5a9,'granite')
    for(const h of [5.16,10.3])box(x,h,-65.29,span,.16,3.31,pearl)
    for(const t of [-1,1])box(x+t*(span-.56)*.5,.21,-65.41,.57,11.92,3.43,entry?pearl:rose,'stone')
    art([10,8,9,11,10][i],x-3.3,x+3.3,.24,5.2,-64.14)
    band('apmPane',[x+3.37,depth,.23],[x-3.37,depth,.23],4.98,0xcce8e8)
    for(let j=-2;j<=2;j++)box(x+j*1.66,.18,depth-.06,.077,5.08,.16,steel)
    box(x,3.43,depth-.06,6.67,.088,.16,steel)
    if(entry){
      for(const t of [-1,1]){
        box(x+.19*t,.91,depth-.24,.063,1.03,.11,champagne)
        box(x+3.04*t,.26,-67.23,.67,10.15,.61,pearl)
      }
      box(x,5.45,-66.78,6.47,4.54,.19,0xb4c5c5,'curtain')
      for(let t=-1;t<=1;t++)box(x+t*1.61,5.47,-66.95,.07,4.55,.16,steel)
      box(x,5.51,-67.93,7.05,.21,2.48,steel)
      for(let t=-3;t<=3;t++)box(x+t*.93,5.42,-68.79,.19,.12,.26,0xffe4ac,'lit')
    }else{
      box(x,5.15,-66.45,6.49,5.21,1.21,pearl)
      art([4,2,10,6,7][i],x-3.18,x+3.18,5.41,10.19,-67.092)
    }
    box(x,10.34,-67.86,span-.1,.13,2.15,0xaec3c4,'apmPane')
    for(let j=-2;j<=2;j++)box(x+j*1.43,10.13,-67.89,.16,.28,2.22,steel)
    box(x,10.32,-68.99,span-.06,.23,.13,steel)
    box(x,10.45,-66.73,span,1.64,.38,rose,'stone')
    box(x,11.98,-66.64,span,.42,.84,peach,'stone')
    // Two rows of narrow punched openings below the higher office glass.
    for(const t of [-1,1]){
      const X=x+t*1.57
      for(const h of [12.71,17.18]){
        box(X,h,-66.98,.58,2.84,.46,0x62564a,'plain')
        box(X,h+.11,-67.22,.43,2.64,.09,0x99c2cf,'darkGlass')
        box(X,h-.07,-67.16,.69,.14,.38,peach,'stone')
      }
    }
    box(x,16.02,-66.9,span,.17,.42,brick,'stone')
    box(x,21.14,-66.9,span,.24,.57,peach,'stone')
    box(x,21.44,-66.89,6.51,3.97,.26,0xe1f1f6,'curtain')
    for(let t=-2;t<=2;t++)box(x+1.31*t,21.44,-67.03,.091,3.97,.19,steel)
    box(x,23.48,-67.06,6.55,.084,.21,steel)
    for(const t of [-1,1]){
      box(x+span*t*.48,12.2,-66.94,.29,17.83,.66,peach,'stone')
      box(x+1.57*t,25.53,-66.93,2.78,2.34,.34,0xd6e5e6,'curtain')
      box(x+1.57*t,25.53,-67.17,.08,2.34,.15,steel)
    }
  }
}

function northernWing(k){
  const {wall,apm,canopy,glazing,podium,boutique,sign,quad,sprite}=k
  podium(-35.79,-20,11,26.5,3.89)
  podium(-20,0,11,29.8,3.89,peach)
  wall(5.9,-32.42,.12,6.75,10.31,4.3,pearl)
  for(let j=0;j<4;j++){
    const z=-34.94+j*1.68
    wall(3.66,z,10.36,1.676,16.13,.25,0xe6f3f3,'mirror')
    for(let n=0;n<8;n++)wall(3.52,z,10.44+1.99*n,1.68,.048,.065,steel)
    wall(3.51,z-.84,10.41,.044,16.04,.061,steel)
    wall(3.62,z-.84,.16,.026,10.19,.11,0xbab8af)
  }
  wall(3.41,-32.42,10.13,6.77,.31,1.67,pearl)
  wall(3.5,-32.42,10.44,6.67,1.26,.1,0xdaede7,'apmPane')
  wall(3.44,-32.42,11.69,6.67,.058,.095,steel)
  wall(3.55,-23.6,8.3,10.9,14.3,1.32,0xe6e7e2)
  for(const dz of [-5.52,5.52])wall(3.22,-23.6+dz,.12,.49,22.86,1.86,pearl)
  wall(3.18,-23.6,22.78,11.54,.28,1.94,pearl)
  for(let j=-2;j<=2;j++){
    const z=-23.6+j*1.9
    wall(3.12,z,3.07,1.9,.142,.32,0x48454a)
    for(const t of [-1,1]){
      wall(3.12,z+.925*t,.16,.076,2.89,.12,steel)
      wall(3.03,z+.12*t,.88,.044,1.12,.18,champagne)
    }
    wall(3.12,z,.16,.069,2.89,.12,steel)
    wall(3.13,z,.23,1.88,.15,.12,steel)
    wall(3.22,z,.18,1.89,2.93,.045,0x95c3c6,'apmPane')
  }
  glazing(3.26,-28.72,-18.48,.16,8.21,11,6)
  // The entrance has deep brushed metal jambs, a vented head and
  // framed glass returns, visible behind the suspended row of fins.
  for(const side of [-1,1]){
    const z=-23.6+side*4.94
    wall(2.92,z,.167,.48,7.34,.86,0x44464a,'apmSilver')
    for(let j=-2;j<=2;j++)wall(2.461,z+j*.084,.17,.028,7.29,.073,0x686665)
    for(const y of [.17,.41,3.07,4.59,7.23])wall(2.43,z,y,.52,.11,.17,steel,'apmSilver')
  }
  for(const h of [3.25,4.68,7.13])
    wall(2.95,-23.6,h,9.49,.116,.55,0x5c5f60,'apmSilver')
  for(const z of [-27.41,-25.5,-21.7,-19.79]){
    wall(2.97,z,.16,.092,2.92,.19,0x777b7f,'apmSilver')
    wall(2.94,z,4.78,.041,2.47,.09,steel,'apmSilver')
  }
  for(let j=0;j<=16;j++){
    const z=-29.1+j*11/16,h=j===0||j===16?.11:8.22
    wall(2.85,z,h,.34,22.88-h,.99,pearl,'apmSilver')
    // Narrow folded lips catch the sky on one edge of each rib.
    for(const t of [-1,1])wall(2.329,z+t*.154,h,.042,22.86-h,.089,0xd5d8d6,'apmSilver')
    for(let y=10.44;y<22.4;y+=2.38)wall(2.35,z,y,.345,.034,.04,0x969a9b)
  }
  canopy(2.91,-28.7,-18.5,8.47,2.6)
  wall(2.33,-23.6,7.45,10.42,.15,1.31,0x8c9392,'apmSilver')
  for(let j=0;j<14;j++){
    const z=-28.35+j*.73
    wall(2.17,z,7.58,.25,.74,1.84,pearl,'apmSilver')
    wall(1.23,z,7.68,.18,.54,.083,0x9fa3a1,'apmSilver')
    wall(1.78,z,7.54,.19,.046,.22,0xffe9be,'lit')
  }
  apm(2.04,-23.6,16.2,6.58)
  sign('Beijing apm',3.08,-23.6,3.72,4,.77,0xffffff)
  boutique(-18.18,0,'',0xb5b9bd,10,3.9,10.65,'slats')
  for(const a of [-15.96,-13.96,-11.96]){
    for(const h of [.18,3.32])wall(2.68,a,h,1.98,.109,.216,0x5d6066,'apmSilver')
    for(const t of [-1,1]){
      wall(2.632,a+t*.963,.17,.083,3.18,.156,steel,'apmSilver')
      wall(2.533,a+t*.104,.91,.048,1.17,.132,steel,'apmSilver')
    }
  }
  sign('DESCENTE',2.51,-13.54,4.44,6.6,.91)
  // Folded aluminium chevrons stand proud of the vertical rainscreen.
  const emblem=(a,b)=>[2.39,-9.63+a,8.14+b]
  for(const s of [-1,1]){
    quad('lit',[emblem(0,1.31),emblem(1.44*s,.06),emblem(1.02*s,-.39),emblem(0,.36)],pearl)
    quad('lit',[emblem(0,.83),emblem(.37*s,.48),emblem(.37*s,-1.07),emblem(0,-1.48)],pearl)
  }
  sign(2,2.58,-4.57,.34,7.8,5.05)
  canopy(3.16,-18.18,0,10.67)
  // Return where the office tower line advances four metres.
  wall(2.04,0,.1,.44,29.7,4.26,rose,'stone')
  podium(0,46.5,10.48,29.8)
  boutique(.15,21.22,'',0x4f3330,11,0,10.65)
  for(let i=0;i<48;i++)wall(-1.23,.4+i*.43,i%7?5.3:.12,.083,i%7?5.36:10.54,.44,0x743d36)
  boutique(21.22,46.5,'',0x243653,10,0,10.65)
  sign('FILA',-1.32,29.1,6.61,7.93,2.64)
  sign(2,-1.32,41.87,5.95,6.7,3.85)
  canopy(-.98,.12,46.5,10.67)
  // Shadow boxes and deep door reveals break up the shelf displays.
  for(const [z,w,c] of [[3.74,5.34,0xa46844],[15.92,7.37,0xd1a871],[24.46,4.46,0xb6b8bb],[40.88,6.11,0x8c98a8]]){
    for(const side of [-1,1]){
      wall(-1.32,z+side*w*.5,.16,.19,5.42,.74,c)
      wall(-1.49,z+side*(w*.5-.17),.2,.055,5.33,.28,0xffe6bb,'lit')
    }
    wall(-1.28,z,.16,w,.28,.74,c)
    wall(-1.27,z,5.32,w,.24,.71,c)
  }
  for(const z of [8.52,10.36,30,32,34]){
    for(const s of [-1,1]){
      wall(-1.39,z+s*.45,.19,.89,3.19,.059,0xd7eff0,'apmPane')
      wall(-1.48,z+s*.11,.89,.038,1.08,.15,champagne)
      wall(-1.4,z+s*.89,.16,.052,3.25,.093,steel)
    }
    wall(-1.38,z,3.38,1.84,.12,.13,brass)
  }
  // The western tower base has four slit windows at each end, a
  // central lamp and a broad centre light above. Baidu Maps panorama
  // 0100220000130824130323259J5 (2013-08-24), checked against the newer
  // developer photograph for the office proportions.
  for(const z of [2.51,5.35,8.2,11.05,24.71,27.55,30.4,33.25]){
    for(const y of [11.72,15.76]){
      wall(-.17,z,y,.61,2.61,.17,0x483938,'plain')
      wall(-.27,z,y+.07,.44,2.45,.086,0xabc5d0,'darkGlass')
      wall(-.33,z,y-.08,.67,.13,.49,peach,'stone')
    }
  }
  wall(-.26,17.92,14.62,35.36,.061,.27,brick,'stone')
  wall(-.38,17.92,19.2,35.41,.31,.64,peach,'stone')
  for(const [z,w] of [[3.91,3.82],[9.47,3.88],[17.86,9.46],[26.3,3.88],[31.86,3.82]]){
    wall(-.24,z,19.68,w,9.93,.31,0xc9d8d4,'curtain')
    for(const y of [22.2,25.94])wall(-.45,z,y,w,1.07,.31,rose,'stone')
    const n=w>5?6:3
    for(let j=1;j<n;j++)wall(-.43,z+w*(j/n-.5),19.68,.079,9.93,.12,steel)
    for(const t of [-1,1])wall(-.42,z+t*(w+.17)*.5,19.42,.21,10.31,.63,peach,'stone')
  }
  for(const [x,z,h] of [[-.39,17.91,17.54],[3.42,-14.27,18.6]]){
    wall(x,z,h,1.02,.97,.61,0x655954,'plain')
    for(const t of [-1,1])wall(x-.33,z+t*.18,h+.21,.17,.48,.19,0xffdeaa,'lit')
  }
  wall(3.66,-9.06,22.43,18.11,.26,.91,peach,'stone')
  wall(3.27,-9.06,22.69,18.05,1.22,.1,0xb8d6df,'apmPane')
  wall(3.19,-9.06,23.91,18.05,.06,.12,steel)
  for(let j=0;j<13;j++)wall(3.22,-18.02+j*1.49,22.64,.047,1.31,.09,steel)
  for(const z of [-4.4,38.91]){
    const x=z<0?3.47:-.52
    wall(x,z,10.5,2.05,12.85,1.14,peach,'stone')
    for(let i=0;i<2;i++)sign(z<0?5:7,x-.59,z,11.1+i*5.4,1.81,5.35)
    for(let i=0;i<3;i++){
      wall(x-.61,z,22.26+i*.35,1.2-i*.19,.083,.1,ink)
      wall(x,z,23.34+i*.22,1.98-i*.45,.22,1.13,peach,'stone')
    }
  }
  for(const z of [-16.7,-10.34,-7.14,-1.14,36.1,39.8,43.5]){
    const x=z<0?3.62:-.23
    wall(x,z,26.43,1.56,2.4,.24,0xb9d8db,'darkGlass')
    wall(x-.12,z,27.75,1.61,.09,.14,steel)
  }
  // The 2025/26 curved LED wall over the entrance replaced the old flat
  // display. Vertical folded fins wrap over the canopy and down both jambs.
  podium(46.5,66.5,10.48,29.8)
  wall(1.24,56.5,8.44,20.02,4.78,4.4,0xb6b0a9)
  glazing(.86,51.7,61.3,.16,8.38,8,8)
  for(const a of [46.5,61.3])glazing(-1,a,a+5.2,.16,10.55,10)
  for(let i=0;i<=32;i++){
    const s=46.5+i*.625,y=i<8||i>24?10.44:i===8||i===24?.18:8.38
    wall(-1.41,s,y,.31,12.31-y,1.03,pearl,'apmSilver')
    wall(-1.96,s,y,.13,12.33-y,.12,0xffe6c8,'lit')
  }
  canopy(-1.39,51.67,61.33,8.45,1.97)
  apm(-2.34,56.5,8.99,6.38)
  const point=(i,h,r=0)=>[-1.79-1.27*sin(PI*i/24)+r,46.32+i*20.36/24,h]
  for(let i=0;i<24;i++){
    const face=(y,t,r=0)=>[point(i,y,r),point(i+1,y,r),point(i+1,t,r),point(i,t,r)]
    quad('metal',face(12.15,29.97),ink)
    sprite(1,face(12.41,29.72,-.023),0xffffff,i/24,(i+1)/24)
    for(const y of [12.15,29.97])quad('metal',[point(i,y),point(i+1,y),point(i+1,y,3.31),point(i,y,3.31)],steel)
  }
  for(const i of [0,24])quad('metal',[point(i,12.15),point(i,29.97),point(i,29.97,2),point(i,12.15,2)],pearl)
  for(const z of [47.12,65.88])lantern(k,5.42,z,5.11,26.71)
}
function gallery(k){
  const {wall,podium,boutique,canopy,sign}=k
  podium(66.5,111.57,10.41,29.82,.06,peach)
  for(let i=0;i<5;i++){
    const z=71.01+9.01*i
    wall(-.28,z,10.6,8.61,19.3,.48,0xc5dee2,'glass')
    for(const y of [13.58,22.18,25.92,29.74])wall(-.54,z,y,8.73,.15,.12,champagne)
    for(let m=1;m<5;m++)wall(-.51,z-4.38+m*1.752,10.6,.066,19.24,.23,steel)
    wall(-.5,z+4.49,10.64,.9,19.5,1.18,peach,'stone')
    wall(-.85,z,14.51,8.71,6.78,.74,brass)
    sign([5,7,4,6,2][i],-1.26,z,14.68,8.42,6.48)
    wall(-.95,z,10.67,8.99,.26,.55,brass)
  }
  boutique(66.5,78.4,'Charlotte Tilbury',0xf2e5db,9,0,10.62,'pink')
  boutique(78.4,89.3,'LANCÔME',0xeaa1ae,9,0,10.62,'pink')
  boutique(89.3,101.14,'ESTĒE LAUDER',0x262b32,9,0,10.62)
  boutique(101.14,111.57,'',0xe7dbca,11,0,10.62,'slats')
  sign(6,-1.37,106.3,5.86,9.58,4.5)
  canopy(-1.02,66.5,111.57,10.67)
}

function dongan(k){
  const {wall,sign,drum,podium,boutique,glazing,canopy,quad}=k
  podium(111.57,184.1,10.47,29.8)
  for(const [a,b,n] of [[111.57,120.13,1],[121.12,161.82,7],[164.52,179.22,2]]){
    const w=(b-a)/n
    for(let j=0;j<n;j++){
      const s=a+(j+.5)*w
      wall(-.3,s,18.88,w-.72,10.98,.41,0xb3ded7,'glass')
      for(const y of [19.01,22.02,25.77,29.7])wall(-.63,s,y,w-.62,y===22.02||y===25.77?.84:.22,.5,0xa7968c)
      for(let i=1;i<4;i++)wall(-.57,s+(i/4-.5)*(w-.78),18.93,.074,10.73,.2,0x625852)
      for(const p of [-1,1])wall(-.72,s+p*w*.46,18.91,.52,11.2,1.12,0x947e73,'stone')
    }
  }
  for(const s of [115.52,126.53,157.22]){
    wall(-.38,s,10.5,2.04,7.87,.56,peach)
    sign(s<124?5:6,-.71,s,10.82,1.88,7.38)
    for(const t of [s-1.72,s+1.72]){
      wall(-.58,t,16.16,.64,.61,.32,0x4a4242)
      for(const d of [-.13,.13])wall(-.75,t+d,16.28,.12,.32,.08,0xffe5ac,'lit')
    }
  }
  boutique(111.57,119.96,'',0x5b4e46,11,0,10.59,'slats')
  boutique(119.96,134.83,'ROLEX',0xf1e6d6,9,0,10.59,'gold')
  boutique(148.55,162.35,'TUDOR',0x494342,9,0,10.59,'black')
  for(const s of [151.6,159.2])wall(-1.22,s,5.42,4.21,.54,.12,0xab1028,'lit')
  boutique(162.35,169.01,'',0x473d37,11,0,10.59,'slats')
  boutique(169.01,184.1,'',0x303030,9,0,10.59)
  for(let i=0;i<4;i++){
    wall(-1.37,169.52+4.37*i,5.68,.48,4.93,.33,0xffebbd,'lit')
    for(let j=0;j<6;j++)wall(-1.23,170.2+4.37*i+j*.58,5.65,.048,4.92,.09,brass)
  }
  canopy(-.9,111.57,134.84,10.75)
  canopy(-.9,148.54,184.1,10.75)
  // Dong'an Dept. Store's 2022 refurbishment replaced the former curved
  // awning and red timber with a flush bronze portal and mirrored columns.
  const z=141.69
  wall(-.54,z,13.29,14.32,5.28,1.12,peach,'stone')
  sign('东安市场',-1.21,z,15.15,8.09,2.37,0x9c2231)
  sign('DONG AN DEPT. STORE',-1.21,z,14.43,8.36,.67,0x8f202c)
  wall(-.55,z,13.05,14.22,.42,2.22,0x592524)
  wall(-.8,z,12.74,14.22,.35,2.47,ink)
  wall(.72,z,11.68,13.62,1.11,5.45,0xb38b65)
  for(const s of [-1,1]){
    wall(.31,z+s*6.82,.12,.26,12.75,4.72,ink)
    wall(.31,z+s*6.65,1.15,.16,10.62,4.14,0xbaa078,'metal')
    for(let j=0;j<4;j++){
      const x=-1.76+j*1.17,a=z+s*6.55
      quad('metal',[[x,a,1.2],[x+.08,a,1.2],[x+1.89,a,11.58],[x+1.8,a,11.58]],ink)
    }
    const p=z+s*3.96
    drum(-.59,p,1.32,.51,10.36,0xa4725e,'metal',16)
    for(const h of [1.33,11.45])drum(-.59,p,h,.67,.21,champagne)
    wall(-.55,p,.18,1.53,1.26,1.6,0x948f8a,'granite')
  }
  for(let i=0;i<8;i++)wall(-2.36+.36*i,z,.12+i*.154,13.28,.162,.425,0xa8a09c,'granite')
  glazing(.72,135.1,148.28,1.36,10.3,11,10,3.02)
  wall(-.41,z,8.16,7.92,1.78,.73,ink)
  sign('東安市場',-.86,z,8.17,7.57,1.74)
}

function childrens(k){
  const {podium,wall,quad,sign,boutique,glazing}=k
  podium(184.1,210.4,9.82,29.8,0,peach)
  const z=193.72
  boutique(184.1,z-4.4,'',0x292421,9,0,10.05)
  boutique(z+4.4,210.4,'ICBC  中国工商银行',0xd6c5a6,11,0,10.05)
  sign('新中国儿童用品商店',-.33,z,17.35,14.96,2.23,0xb8201d)
  sign("New China Children's Store",-.33,z,16.41,14.32,.96,0x635351)
  for(let i=0;i<9;i++){
    const s=185.55+2.92*i
    wall(-.23,s,21,2.78,8.09,.36,0xd0dbce,'glass')
    for(const y of [23.31,26.46])wall(-.47,s,y,2.78,.21,.18,steel)
  }
  // Scalloped orange proscenium over the new children's entrance.
  glazing(.49,z-4.4,z+4.4,.18,3.66,10)
  wall(.85,z,3.76,8.87,9.14,4.24,0xe85e26)
  sign(2,-1.31,z,5.61,6.04,5.55,0xffffbb)
  for(let j=0;j<4;j++){
    const x=-1.4-.17*j,r=4.54-.22*j,tint=[0xb9321b,0xf2dcb1,0x6e9790,0xd85722][j]
    for(const s of [-1,1])wall(x,z+r*s,.16,.26,11.49,.47,tint)
    const pt=(i,d)=>{
      const a=i*PI/32
      return [x,z+(6.98-j*.37)*cos(a),11.17+(2.91-.3*j)*sin(a)+.24*cos(12*a)+d]
    }
    for(let i=0;i<32;i++)quad('anodized',[pt(i,0),pt(i+1,0),pt(i+1,.38),pt(i,.38)],tint)
  }
}

// The single mapped outline includes the adjoining Dan Yao Building.
// https://www.dcdyds.cn/images/0loupantu/1.jpg
// http://inews.gtimg.com/newsapp_bt/0/12077164345/641
// https://commons.wikimedia.org/wiki/File:帅府园胡同.JPG
// https://commons.wikimedia.org/wiki/File:王府井亨得利.JPG
// The last watch shop uses the historic street photos. The north
// entrance and display cases are not a survey of the current leases.
function danYao(k){
  const {wall,podium,sign,glazing,block,panel,sprite}=k
  // A square atlas cell only covers the central square of each panel.
  // Separate edge UVs extend the background into the two margins.
  function display(key,x,z,y,w,H,c){
    const scale=Math.min(w,H),wide=w>=H
    const a=(w-scale)/2,b=(H-scale)/2
    wall(x+.034,z,y,w,H,.044,c)
    sprite(key,panel(x,z,y+b,scale,scale),0xffffff,0,1)
    for(const d of [-1,1]){
      const u0=d<0?0:.976
      if(wide){
        const p=panel(x,z+d*(scale+a)/2,y,a,H)
        sprite(key,p,0xffffff,u0,u0+.024)
      }else{
        const v=y+(d<0?0:b+scale)
        for(let j=0;j<5;j++)wall(x-.043,z,v+.22+j*.23,w*.41,.058,.054,champagne)
      }
    }
  }
  podium(210.4,295.86,9.03,23.8,0,0xc9c1b5)
  wall(1.85,253.13,8.91,85.46,.34,6.18,0xe4dccc)
  const w=(295.86-210.4)/10
  for(let i=0;i<10;i++){
    const a=210.4+i*w,s=a+w/2,edge=i<2||i===9
    wall(-.36,s,edge?9.38:14.14,w-.72,edge?13.55:7.59,.63,0xa8c1d4,edge?'darkGlass':'glass')
    for(let j=1;j<5;j++)wall(-.74,a+j*w/5,edge?9.38:14.14,.078,edge?13.55:7.59,.12,pearl)
    for(const y of [15.46,17.28,19.06,20.84])wall(-.71,s,y,w-.62,.084,.21,pearl)
    glazing(.98,a+.17,a+w-.17,.54,4.14,i%2?11:10,4)
    wall(.78,s,4.67,w,4.31,1.43,i===0?0x672829:0x373538)
    if(i<2)sign(i===0?'LI-NING':'ANTA',-.035,s,5.13,6.64,1.24)
    else if(i<7)display([4,7,2,5,6][i%5],.01,s,5.11,w-.6,3.28,0xedecee)
    else{
      wall(-.16,s,4.29,w-.3,1.26,.48,0x49302a)
      sign('亨得利',-.43,s,4.35,4.66,1.13,0xfff0ca)
      wall(-.09,s,5.62,w-.79,3.25,.39,0x605242)
      // The watch dials are round on the mounted boards.
      const offset=i===8?0:1.26*(i===7?-1:1)
      wall(-.34,s,5.71,w-1.09,3.07,.048,i===8?0x8ba1b2:0x62413c)
      sign(i===8?7:5,-.38,s+offset,5.72,3.11,3.04)
      wall(-.29,s,9.94,5.34,1.59,.66,0x535658)
      sign('亨得利',-.67,s,10.22,3.28,.91,0xf1e6d2)
      wall(-.49,s,11.51,5.47,.17,.99,champagne)
      for(const d of [-1,1])wall(-.84,a+w/2+d*(w/2-.67),1.97,.13,6.39,.18,0x534339)
    }
    if(i===1){
      wall(-.13,s,6.62,w,2.32,.28,0xdcc9b2)
      sign('丹耀大厦',-.31,s,7.28,6.94,1.54,0x922b25)
      sign('DAN YAO BUILDING',-.31,s,6.78,6.82,.57,0x922b25)
    }
    wall(-.44,a,.14,.78,8.92,1.47,0xcbb89f,'stone')
    wall(-.45,a,.13,.82,1.78,1.56,0x383737,'granite')
    if(!edge&&i<7){
      wall(-.37,s,10.42,5.1,.81,.62,0xabb8b1,'glass')
      wall(-.77,a,9.07,1.49,6.66,.72,champagne)
      display([4,7,1,5,6][i%5],-1.21,a,9.12,1.43,6.54,[0x8e5236,0x41678a,0x7d3243,0x67403a,0x378070][i%5])
    }
  }
  for(let i=0;i<3;i++)wall(-1.81+i*.38,253.13,.15+i*.13,85.46,.136,.42,0x6f6c68,'granite')
  wall(1.11,253.13,.12,85.46,.42,4.66,0xb6aba0,'granite')
  wall(-.3,295.48,.11,.76,8.94,1.67,0xc9bba4,'stone')
  // A narrow band of glass blocks turns the corner onto Shuaifuyuan
  // Hutong. The projecting slab signs face walkers approaching from
  // the west. Keep the vertical sign clear of the tower's first bay.
  for(let j=0;j<4;j++){
    const y=11.91+j*2.91
    wall(-.79,295.01,y,1.44,2.67,.37,0xb3b8af,'glass')
    for(let m=-2;m<=2;m++)wall(-1.01,295.01+m*.285,y,.033,2.67,.07,pearl)
    for(let m=0;m<=9;m++)wall(-1.04,295.01,y+m*.286,1.43,.03,.04,pearl)
  }
  wall(-.91,292.84,9.91,1.36,5.86,.6,0x493128)
  function vertical(t,x,z,y,w,H,c){
    for(let i=0;i<3;i++){
      const a=.5+(i-1)*54/252
      sprite(t,panel(x,z,y-i*H,w,H),c,a-.107,a+.107)
    }
  }
  vertical('亨得利',-1.24,292.84,13.83,1.04,1.69,pearl)
  block('anodized',17.14,297.55,4.8,.56,3.31,6.39,0xbe8d39)
  for(let i=0;i<2;i++)block('metal',17.13,296.39,5.27+4.94*i,.71,1.26,.12,brass)
  block('lit',16.83,298.08,4.96,.09,1.96,6.04,0xd8ab5a)
  vertical('全聚德',16.74,298.08,9.82,1.19,.96,0x992f24)
  vertical('烤鸭店',16.74,298.08,6.94,1.19,.96,0x992f24)
}

export function buildApmFront(shop){
  const k=kit(shop)
  corner(k)
  jinyu(k)
  northernWing(k)
  gallery(k)
  dongan(k)
  childrens(k)
  danYao(k)
}
