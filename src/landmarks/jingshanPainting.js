// Draw the gilding separately from the projecting woodwork. The composition
// follows the coffer and the borders visible at Shouhuang Gate (Commons
// 184847999). Ornament, brush strokes and pigments are interpretations.
const tau=2*Math.PI
function gild(c){
  const grad=c.createLinearGradient(-190,-180,183,214)
  for(const [p,col] of [[0,'#c98a38'],[.23,'#ffe498'],[.47,'#d59946'],
    [.74,'#ffdf86'],[1,'#aa782f']])grad.addColorStop(p,col)
  return grad
}
const path=(c,s,f,m,w=1)=>{
  const p=new Path2D(s)
  if(f){c.fillStyle=f;c.fill(p)}
  if(m){c.strokeStyle=m;c.lineWidth=w;c.stroke(p)}
}
function circle(c,x,y,r,col,border,w){
  c.beginPath()
  c.arc(x,y,r,0,tau)
  if(col){c.fillStyle=col;c.fill()}
  if(border){c.strokeStyle=border;c.lineWidth=w;c.stroke()}
}
function cloud(c,x,y,size,a,gold){
  c.save()
  c.translate(x,y)
  c.rotate(a)
  c.scale(size,size)
  path(c,'M -39 9 C-61 9 -54 -16 -33 -11 C-31 -35 7 -29 5 -11 Q19 -18 21 -4 Q26 4 14 9 C28 13 35 22 59 3 Q37 28 6 15 Q-2 24 -12 11 Q-18 23 -39 9Z',
    gold,'#834f1f',1.4)
  path(c,'M-37 2 C-20 13 -39 -13 -19 -14 Q-7 -14 -12 -5 Q-16 0 -19 -7 M-8 10 Q-4 -6 11 1',null,'#fff1b1',2)
  c.restore()
}
function dragon(c,gold){
  c.save()
  c.rotate(-.34)
  const spine='M-16 -57 C-88 -70 -132 -6 -89 27 C-42 66 -9 15 -8 0 C-2 -37 77 -57 93 -4 C110 54 66 108 9 107 C-42 108 -58 75 -31 64 Q-17 60 -14 72'
  for(const [line,w] of [['#784815',28],[gold,24],['#ffe094',13],['#ab772b',2]])
    path(c,spine,null,line,w)
  // Dorsal fins and scales along the outside of the coil.
  for(let i=0;i<23;i++){
    const t=i/22*3.28-.41
    c.save()
    c.translate(44+53*Math.cos(t),31+73*Math.sin(t))
    c.rotate(t)
    path(c,'M4 -7 Q13 2 27 9 L7 5 M-11 -5 Q3 1 -11 5',gold,'#835a2e',1.7)
    c.restore()
  }
  for(const [x,y,s,a] of [[-78,-52,-1,.37],[-66,26,1,2.52],[66,-25,1,-.26],[83,59,1,1.24]]){
    c.save()
    c.translate(x,y)
    c.rotate(a)
    c.scale(s,1)
    path(c,'M1 0 Q25 5 26 -21 L42 -31 L43 -20 L34 -13 Q37 13 -3 10Z',gold,'#8f591d',1.8)
    for(let i=-2;i<=2;i++){
      c.save()
      c.translate(42,-26)
      c.rotate(i*.59)
      path(c,'M-5 -3 Q10 -12 21 3 Q15 -3 6 3 L-4 4',gold,'#794119',1.1)
      c.restore()
    }
    c.restore()
  }
  // Whiskers, swept antlers, open jaw and a pearl.
  for(const s of [-1,1]){
    c.save()
    c.translate(-11,-68)
    c.scale(s,1)
    path(c,'M6 -12 C21 -15 46 -32 51 -51 L48 -27 L66 -35 L53 -19 L37 -18 L35 -7 Z',gold,'#815820',2)
    path(c,'M8 -14 L13 -43 L21 -25 L40 -38 L32 -13 L41 -8 L21 13 L20 24 L7 11',gold,'#925a20',1.6)
    path(c,'M6 9 Q25 24 35 5 C47 -17 59 11 43 13',null,'#ffe8a4',2.9)
    c.restore()
  }
  path(c,'M-34 -75 Q-26 -100 -2 -86 L9 -72 L3 -63 L11 -50 L-13 -35 L-34 -51 L-22 -60 Z',
    gold,'#79531c',2.4)
  for(const x of [-21,-4]){
    circle(c,x,-70,5,'#fff0b5','#703a14',1.6)
    circle(c,x,-69,2.4,'#4d2f21')
  }
  path(c,'M-25 -55 Q-13 -50 2 -55 L-11 -43Z','#932f22','#f6d890',2)
  circle(c,-105,68,14,'#c86127','#f1c577',4)
  path(c,'M-110 67 C-111 54 -99 42 -111 32 Q-94 39 -104 63',gold,'#99532a',1)
  c.restore()
}
function coffer(c){
  const gold=gild(c)
  c.fillStyle='#10685d'
  c.fillRect(-256,-256,512,512)
  for(const [r,t,w] of [[245,'#0d463c',7],[234,'#8ab79b',4],[217,gold,6],[206,'#ede7c6',3]]){
    c.strokeStyle=t
    c.lineWidth=w
    c.strokeRect(-r,-r,2*r,2*r)
  }
  for(let j=0;j<4;j++){
    c.rotate(tau/4)
    path(c,'M-201 -201 L-74 -201 Q-165 -161 -201 -74Z','#255777','#dfdec0',3)
    path(c,'M-199 -198 L-152 -198 Q-157 -163 -198 -153Z','#bd573c','#f7dc9e',2)
    cloud(c,-153,-154,.53,-.71,gold)
    cloud(c,-82,-186,.38,0,'#d5e4bc')
    path(c,'M-203 -46 Q-184 -106 -112 -161 M-208 -31 Q-209 -143 -153 -156',null,'#dbc380',3)
  }
  circle(c,0,0,197,'#1a427a','#e1dabe',4)
  circle(c,0,0,188,'#234886',gold,5)
  for(let i=0;i<8;i++){
    c.rotate(tau/8)
    cloud(c,0,-156,i%2?.59:.71,i%2?.12:-.18,gold)
  }
  dragon(c,gold)
}
function foliage(c,buds){
  let seed=937
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  c.fillStyle='#254527'
  c.fillRect(-256,-256,512,512)
  function leaf(x,y,r,a,t){
    c.fillStyle=t
    for(const u of [x,x+(x>0?-512:512)])for(const v of [y,y+(y>0?-512:512)]){
      if(Math.abs(u)>256+r||Math.abs(v)>256+r)continue
      c.beginPath()
      c.ellipse(u,v,r,.47*r,a,0,tau)
      c.fill()
    }
  }
  for(let i=0;i<4350;i++){
    const x=rand()*512-256,y=rand()*512-256
    const t=(23+rand()*21+6*Math.sin(x*tau/128)*Math.cos(y*tau/64))|0
    leaf(x,y,4+rand()*9,rand()*tau,'hsl('+(78+rand()*23)+' 43% '+t+'%)')
  }
  if(!buds)return
  for(let i=0;i<24;i++){
    const x=rand()*512-256,y=rand()*512-256,r=7+rand()*8
    const pink=rand()>.47
    for(let j=0;j<17;j++){
      const t=j*2.4,d=r*(1-j/20)
      leaf(x+d*Math.cos(t),y+d*Math.sin(t),d*.86,t+1.65,
        'hsl('+(pink?346:40)+' '+(pink?63:48)+'% '+(pink?65+rand()*18:83+rand()*15)+'%)')
    }
    leaf(x,y,4.3,1.21,'#e6b240')
  }
}
// The long block on Houjie has irregular curtains, older sealed units
// beside newer ones, and a broken reflection of the avenue's tree line.
// Sixteen individually clipped panes share one atlas.
function streetGlass(c){
  for(let i=0;i<16;i++){
    c.save()
    c.translate(i%4*128-256,(i>>2)*128-256)
    c.beginPath()
    c.rect(0,0,128,128)
    c.clip()
    const g=c.createLinearGradient(20,0,11,128)
    g.addColorStop(0,['#738689','#455560','#96a9af','#637e88'][i%4])
    g.addColorStop(.62,['#455b64','#526061','#515e64','#37454e'][i>>2])
    g.addColorStop(1,'#303b3a')
    c.fillStyle=g
    c.fillRect(0,0,128,128)
    c.fillStyle='#e1dfcf69'
    c.fillRect(0,0,128,[12,5,52,0,9,84,0,13,6,0,33,15,28,0,0,7][i])
    for(let j=0;j<128;j++){
      if(j<7+15*Math.sin(1.2*i)||j>112+12*Math.cos(i*.67)){
        c.fillStyle='rgba(224,224,208,'+(.28+.13*Math.sin(1.7*j))+')'
        c.fillRect(j,0,1,128)
      }
    }
    for(let j=0;j<65;j++){
      const x=j*2,y=114-11*Math.sin(x*.086+i)-7*Math.cos(x*.27-i*3)
      c.fillStyle='#192d2270'
      c.beginPath()
      c.ellipse(x,y,6,6+4*Math.sin(j*4),0,0,tau)
      c.fill()
      c.fillRect(x,y,2,44)
    }
    c.fillStyle='#cee4ec24'
    c.beginPath()
    c.moveTo(11+i*7,0)
    c.lineTo(18+i*7,0)
    c.lineTo(i*7+2,128)
    c.lineTo(i*7-5,128)
    c.fill()
    c.restore()
  }
}
function streetFan(c){
  c.fillStyle='#c9c6b9'
  c.fillRect(-256,-256,512,512)
  c.save()
  c.scale(.645,1)
  c.translate(-106,0)
  c.fillStyle='#676762'
  c.beginPath()
  c.arc(0,0,221,0,tau)
  c.fill()
  c.strokeStyle='#b3b4ad'
  c.lineWidth=6
  for(let i=1;i<=14;i++){
    c.beginPath()
    c.arc(0,0,15*i,0,tau)
    c.stroke()
  }
  c.lineWidth=9
  for(let i=0;i<9;i++){
    c.rotate(tau/9)
    c.beginPath()
    c.moveTo(0,0)
    c.lineTo(0,218)
    c.stroke()
  }
  c.fillStyle='#aaaba2'
  c.beginPath()
  c.arc(0,0,34,0,tau)
  c.fill()
  c.restore()
  c.fillStyle='#a9a79b'
  for(let i=0;i<13;i++)c.fillRect(117,38+i*14,107,6)
  c.fillStyle='#7b8888'
  c.fillRect(115,-194,107,41)
}
// Abstract red and ivory boards, with no reproduced advertising.
function streetPrint(c){
  const g=c.createLinearGradient(-254,-234,223,248)
  g.addColorStop(0,'#632439')
  g.addColorStop(.57,'#b34248')
  g.addColorStop(1,'#8e2436')
  c.fillStyle=g
  c.fillRect(-256,-256,512,512)
  c.fillStyle='#e0b773'
  c.beginPath()
  c.ellipse(-139,-91,44,95,0,0,tau)
  c.fill()
  for(let j=0;j<4;j++){
    c.fillStyle=['#c57465','#a34342','#772c36','#5e2530'][j]
    c.beginPath()
    c.moveTo(-256,265)
    for(let i=-256;i<91;i+=9)c.lineTo(i,77+j*45+55*Math.sin(i*.027+j))
    c.lineTo(91,261)
    c.fill()
  }
  c.fillStyle='#f5dfbb'
  for(let j=0;j<3;j++)c.fillRect(113,-133+j*41,113-j*13,9)
  c.fillRect(102,141,127,4)
  c.fillRect(94,-232,2,468)
}
export function paintGarden(id){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const c=canvas.getContext('2d')
  c.translate(256,256)
  c.lineJoin=c.lineCap='round'
  if(id==='houGlass')streetGlass(c)
  else if(id==='houFan')streetFan(c)
  else if(id==='houPrint')streetPrint(c)
  else if(id==='shouCoffer')coffer(c)
  else foliage(c,id==='peony')
  return canvas
}
