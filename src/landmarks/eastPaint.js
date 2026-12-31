// New drawings for the north shore and the adjoining hutongs. Scrolls
// and lobed panels follow photographs of the actual eaves and niches.
// https://www.sina.cn/news/detail/5353951316936714.html
// https://www.meipian.cn/58sa6zio
// https://www.huitu.com/photo/show/20240704/175129881215.html
// Brushwork and weathering are interpretations, not traced photographs.
const tau=2*Math.PI
function box(c,col,x,y,w,h){
  c.fillStyle=col
  c.fillRect(x,y,w,h)
}
function curve(c,d,fill,stroke,w=1){
  const p=new Path2D(d)
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
}
function disc(c,x,y,r,col){
  c.beginPath()
  c.arc(x,y,r,0,tau)
  c.fillStyle=col
  c.fill()
}

// A 2.016 m square repeat. Offset courses continue over both edges.
// Neutral values leave each surveyed range's brick colour intact.
function masonry(c,rand){
  box(c,'#aea9a2',0,0,512,512)
  const w=64,h=512/24
  for(let row=0;row<24;row++)for(let i=0;i<8;i++){
    const left=(i+row%2*.5)*w,y=row*h,v=206+Math.floor(rand()*39)
    for(const x of left+w>512?[left,left-512]:[left]){
      box(c,'rgb('+v+','+v+','+(v-1)+')',x+.72,y+.84,w-1.26,h-1.62)
      box(c,'#fff6e982',x+.8,y+.84,w-1.76,.93)
      box(c,'#564f4a45',x+.82,y+h-1.78,w-1.64,1.16)
      for(let j=0;j<21;j++)box(c,j%4?'#69554519':'#fbf3dd41',
        x+2+rand()*(w-9),y+3+rand()*(h-7),rand()*4+.67,.59+rand())
    }
  }
}

function timber(c,rand){
  box(c,'#e2d8ce',0,0,256,512)
  for(let j=0;j<8;j++){
    const x=j*32
    box(c,j%3?'#ebe5dd':'#ede8de',x+1,0,30.6,512)
    box(c,'#8b7972',x,0,1.11,512)
    box(c,'#fbf3e7',x+1.15,0,.99,512)
    for(let i=0;i<19;i++){
      const p=x+rand()*26+2,a=rand()*531-53,b=rand()*242+27
      c.beginPath()
      c.moveTo(p,a)
      c.bezierCurveTo(p+3.4,a+b*.25,p-2.3,a+b*.61,p,a+b)
      c.strokeStyle=i%3?'#65322b20':'#fff3b259'
      c.lineWidth=.35+rand()*.94
      c.stroke()
    }
  }
}

// An ornamental beam, sampled once per structural bay. Twin blue and
// green fields meet at the gilded flower in the central cartouche.
function frieze(c){
  c.translate(512,96)
  box(c,'#224555',-512,-96,1024,192)
  const gold=c.createLinearGradient(0,-96,0,96)
  for(const [t,col] of [[0,'#96602e'],[.33,'#f0ce86'],[.71,'#c19742'],[1,'#efd596']])gold.addColorStop(t,col)
  for(const s of [-1,1]){
    c.save()
    c.scale(s,1)
    curve(c,'M0 -70 L440 -70 Q442 -26 512 -28 L512 28 Q442 26 440 70 L0 70Z','#11594c',gold,4)
    curve(c,'M62 0 Q135 -65 221 -52 Q334 -39 428 -59 L470 0 L428 59 Q334 39 221 52 Q135 65 62 0Z','#284972','#91b29b',4)
    for(let j=0;j<4;j++){
      c.save()
      c.translate(126+82*j,0)
      c.rotate(Math.PI*j)
      curve(c,'M-42 5 Q-4 -46 21 -28 C42 -12 6 18 -1 -1 Q-2 -14 9 -13 C1 13 23 -16 -4 -15 Q-29 -2 -42 5Z',gold,'#fff0ba',2.2)
      curve(c,'M-41 8 Q-18 21 14 4 Q21 37 44 2 Q17 54 -11 28Z','#1b715e','#c7cdb0',3)
      c.restore()
    }
    curve(c,'M372 0 L421 -35 L453 0 L421 35Z','#0c524c',gold,4)
    disc(c,415,0,12,'#bf743f')
    for(const y of [-89,-79,76,86])box(c,Math.abs(y)>83?gold:'#95c0b3',0,y,512,4)
    c.restore()
  }
  disc(c,0,0,73,'#1c364d')
  disc(c,0,0,68,'#dbbb77')
  disc(c,0,0,62,'#1b6c63')
  for(let j=0;j<10;j++){
    c.rotate(tau/10)
    curve(c,'M-4 -12 C-28 -31 -17 -44 0 -55 C17 -44 28 -31 4 -12Z','#355c83',gold,3.4)
  }
  disc(c,0,0,23,'#aa4a2b')
  disc(c,0,0,14,'#f8d481')
}

// One seated figure and a recessed arch. The projecting frame and
// the shoulders of each glazed tile are separate low-relief geometry.
function niche(c){
  box(c,'#c59249',0,0,192,256)
  curve(c,'M23 235 V111 Q20 50 96 19 Q172 50 169 111 V235Z','#315c53','#e9b563',8)
  curve(c,'M35 222 V115 Q35 62 96 39 Q157 62 157 115 V222Z','#1f433d','#53876e',6)
  disc(c,96,93,36,'#a58843')
  disc(c,96,93,29,'#377568')
  disc(c,96,69,9,'#31424a')
  disc(c,96,87,19,'#d7a25a')
  curve(c,'M76 80 Q96 53 116 80 L111 92 Q98 82 80 92Z','#37444a')
  curve(c,'M73 109 Q96 120 119 109 L145 156 L123 173 Q165 183 142 204 L48 204 Q30 181 68 173 L47 155Z','#d39b45','#f3cf78',3)
  curve(c,'M75 115 Q76 156 128 166 M119 119 Q113 148 79 157 M57 187 Q94 174 135 190',null,'#824c29',5)
  for(let j=0;j<7;j++)disc(c,48+j*16,211,10,j%2?'#50845e':'#67a67b')
  box(c,'#dab362',28,222,136,9)
}

function awning(c,rand){
  box(c,'#f3ece4',0,0,512,256)
  for(let i=0;i<8;i++){
    const x=i*64,g=c.createLinearGradient(x,0,x+64,0)
    for(const [t,col] of [[0,'#ac9085'],[.14,'#e6dbd4'],[.55,'#fffdfb'],[.93,'#f3e4d4'],[1,'#b9aaa2']])g.addColorStop(t,col)
    box(c,g,x,0,64,256)
    for(let j=0;j<13;j++)box(c,'#ab8d7b37',x+rand()*58,0,.57+rand(),256)
  }
  for(const y of [3,242,249])for(let j=0;j<64;j++)box(c,'#70463861',j*8,y,5,1.62)
}

const brushes={eastMasonry:[512,512,masonry],eastTimber:[256,512,timber],eastFrieze:[1024,192,frieze],
  eastNiche:[192,256,niche],eastAwning:[512,256,awning]}
export function paintEast(mat){
  const [width,height,draw]=brushes[mat],canvas=document.createElement('canvas')
  canvas.width=width
  canvas.height=height
  const c=canvas.getContext('2d')
  c.lineJoin=c.lineCap='round'
  let seed=42073
  draw(c,()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296))
  return canvas
}
