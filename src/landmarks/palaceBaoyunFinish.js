// Baoyun Lou, Palace Museum 180962, photos 60278, 60281 and 60282.
// The wall is ruled cement over brick. The curved edges on the roof are
// overlapping ox-tongue tiles. All three paintings are original detail maps.
function noise(seed){
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
}

function flecks(g,size,seed,count){
  const rnd=noise(seed)
  for(let j=0;j<count;j++){
    g.fillStyle=j%3?'rgba(52,37,31,.085)':'rgba(255,233,197,.26)'
    const width=.65+rnd()*2.6
    g.fillRect(rnd()*size,rnd()*size,width,.35+rnd()*width)
  }
}

function redCement(g){
  const rnd=noise(40586549)
  g.fillStyle='#804035'
  g.fillRect(0,0,1024,1024)
  for(let j=0;j<8;j++){
    const y=j*128
    // Same joint on the two borders of the repeat, including half blocks.
    for(let i=0;i<4;i++){
      const x=i*256-(j%2)*128
      const wash=g.createLinearGradient(0,y,0,y+128)
      const tint=Math.round(rnd()*11)
      wash.addColorStop(0,'rgb('+(159+tint)+',76,59)')
      wash.addColorStop(.09,'rgb('+(184+tint)+','+(97+tint)+',72)')
      wash.addColorStop(.73,'rgb('+(180+tint)+','+(90+tint)+',70)')
      wash.addColorStop(1,'rgb('+(188+tint)+','+(101+tint)+',77)')
      for(const a of x<0?[x,x+1024]:[x]){
        g.fillStyle=wash
        g.fillRect(a+1.6,y+2.1,253.4,124.9)
        g.fillStyle='#e3aa8055'
        g.fillRect(a+2,y+3.4,1.6,122.7)
        g.fillRect(a+2,y+123.6,252,3.3)
        g.fillStyle='#6733286b'
        g.fillRect(a+252.4,y+1,3,123)
      }
    }
  }
  for(let j=0;j<840;j++){
    const x=rnd()*1024,y=rnd()*1024,r=3+31*rnd()
    const blob=g.createRadialGradient(x,y,0,x,y,r)
    blob.addColorStop(0,j%3?'#ebbf9521':'#6537281e')
    blob.addColorStop(1,'#b4634700')
    g.fillStyle=blob
    for(const dx of [0,x<r?1024:-1024])for(const dy of [0,y<r?1024:-1024]){
      if(x+dx+r<0||x+dx-r>1024||y+dy+r<0||y+dy-r>1024)continue
      g.fillRect(x+dx-r,y+dy-r,2*r,2*r)
    }
  }
  flecks(g,1024,1914,27500)
}

function fishScale(g){
  const rnd=noise(60281)
  g.fillStyle='#3f413c'
  g.fillRect(0,0,1024,1024)
  // Work from eaves to ridge so that every other course caps a joint.
  for(let row=15;row>=-1;row--){
    const y=64*row
    for(let col=0;col<16;col++){
      const x=col*64+32*(row&1)
      const grey=102+Math.round(32*rnd()),warm=Math.round(rnd()*10)
      const fill=g.createLinearGradient(0,y-8,0,y+82)
      fill.addColorStop(0,'#484b48')
      fill.addColorStop(.47,'rgb('+grey+','+(grey+3)+','+(grey-warm)+')')
      fill.addColorStop(.90,'rgb('+(grey+7)+','+(grey+8)+','+(grey+3-warm)+')')
      fill.addColorStop(1,'#b2ac98')
      for(const a of x>960?[x,x-1024]:[x]){
        g.beginPath()
        g.moveTo(a+1,y-4)
        g.lineTo(a+63,y-4)
        g.lineTo(a+63,y+57)
        g.bezierCurveTo(a+60,y+85,a+4,y+85,a+1,y+57)
        g.closePath()
        g.lineWidth=2.2
        g.strokeStyle='#323633'
        g.stroke()
        g.fillStyle=fill
        g.fill()
        g.strokeStyle='#e4dfc860'
        g.lineWidth=1.4
        g.beginPath()
        g.moveTo(a+3,y+56)
        g.bezierCurveTo(a+6,y+82,a+57,y+82,a+61,y+56)
        g.stroke()
      }
    }
  }
  flecks(g,1024,832,23000)
}

function darkPanes(g){
  // The tall windows look across a narrow court. At street height the
  // upper lights pick up sky, the lower lights mostly the opposite wing.
  const rnd=noise(60282)
  for(let j=0;j<2;j++)for(let i=0;i<4;i++){
    const x=i*128,y=j*256,h=62+Math.round(rnd()*68)
    const sky=g.createLinearGradient(x,y,x+34,y+252)
    sky.addColorStop(0,i%2?'#67797a':'#51605f')
    sky.addColorStop(.32,'#354346')
    sky.addColorStop(.86,'#201f20')
    sky.addColorStop(1,'#372d26')
    g.fillStyle=sky
    g.fillRect(x,y,128,256)
    g.fillStyle='#1c2225a8'
    g.beginPath()
    g.moveTo(x,y+h)
    g.lineTo(x+49,y+h-23)
    g.lineTo(x+128,y+h-11)
    g.lineTo(x+128,y+252)
    g.lineTo(x,y+252)
    g.fill()
    g.fillStyle='#bda78c24'
    g.fillRect(x,y+h+8,128,5)
    for(const dx of [7,46,88])g.fillRect(x+dx,y+h+10,4,96)
    g.fillStyle='#ccc6a723'
    g.fillRect(x+6,y+5,3,240)
  }
}

export function paintBaoyun(id){
  const paint={baoCement:redCement,baoScale:fishScale,baoPane:darkPanes}[id]
  if(!paint)throw Error('Unknown Baoyun finish '+id)
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=id==='baoPane'?512:1024
  paint(canvas.getContext('2d'))
  return canvas
}
