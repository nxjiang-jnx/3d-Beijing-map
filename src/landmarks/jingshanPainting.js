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
export function paintGarden(id){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const c=canvas.getContext('2d')
  c.translate(256,256)
  c.lineJoin=c.lineCap='round'
  if(id==='shouCoffer')coffer(c)
  else foliage(c,id==='peony')
  return canvas
}
