// Measured image ratios for the lower, middle and upper eaves are about
// 1 : .84 : .62. Allow for foreshortening at the higher levels.
// https://commons.wikimedia.org/wiki/File:Temple_of_Heaven_20160323_01.jpg
const tau=2*Math.PI
const indigo=0x26436a, border=0x162c46, green=0x2a6259, ochre=0xc59a53
const fired=[0x2a4973,0x345780,0x304e75,0x2d4d78,0x2f537d]
const profiles=[
  // eave radius, eave height, upper radius, rise, tile runs, fascia radius, top of tie
  [16.36,7.95,11.51,2.05,312,14.04,6.93],
  [13.97,14.18,7.64,2.56,264,11.34,12.29],
  [10.42,21.03,1.19,6.38,192,7.45,18.93],
]

// A barrel has two spreading pans, a rounded cover and its own exposed
// end tile. Smaller courses merge visually under the finial collar.
// Shared vertices carry continuous normals along the rising curve.
function tiles({point,frame,grid,face,turn,quad},level,profile){
  const [r,y,neck,rise,count,wall]=profile
  const rows=level===2?12:6,run=r-neck
  const height=t=>y+rise*((level===2?.31:.44)*t+(level===2?.69:.56)*t*t)
  const shape=[[0,0],[.227,.009],[.333,.078],[.5,.118],[.667,.078],[.773,.009],[1,0]]
  const step=tau/count
  for(let i=0;i<count;i++){
    const mesh=[]
    for(let j=0;j<=rows;j++){
      const t=j/rows,radius=r-t*run,h=height(t),gauge=Math.sqrt(radius/r)
      mesh.push(shape.map(([f,lift])=>[
        point(step*(i+f),radius,h+lift*gauge),(i+f)/8,Math.hypot(run*t,h-y)/1.44]))
    }
    grid('glaze',mesh,fired[(i*53+Math.floor(i/11))%fired.length])
    const p=frame((i+.5)*step),m=frame(i*step)
    const tip=j=>p(.101*Math.cos(tau*j/8),r+.038,y-.014+.101*Math.sin(tau*j/8))
    const edge=Array.from({length:8},(_,j)=>tip(j))
    const centre=p(0,r+.076,y-.014)
    for(let j=0;j<8;j++){
      const a=j*tau/8,b=(j+1)*tau/8
      face('endTile',[edge[j],edge[(j+1)%8],centre],0x6c9aca,'roof',
        [[.5+.5*Math.cos(a),.5+.5*Math.sin(a)],[.5+.5*Math.cos(b),.5+.5*Math.sin(b)],[.5,.5]])
    }
    for(const s of [-1,1])face('plain',[m(s*.13,r+.02,y),m(0,r+.02,y-.166),m(0,r+.02,y)],0x44618a,'roof')
    const tail=(x,z,h)=>p(x,r-z,y+h)
    quad('rafterEnd',[tail(-.096,.105,-.334),tail(.096,.105,-.334),
      tail(.096,.105,-.145),tail(-.096,.105,-.145)],0x99c0ab,'roof')
    quad('plain',[tail(-.093,.129,-.336),tail(.093,.129,-.336),
      tail(.09,.991,-.496),tail(-.09,.991,-.496)],green,'roof')
  }
  // Tile bed, vermilion fascia and stepped rafter soffit. The bottom
  // closes into the bracket ring so the building also works from below.
  turn('plain',border,[[r-.19,y-.18],[r+.002,y-.07],[r+.002,y+.027]],1,'roof')
  turn('plain',0x883626,[[r-.21,y-.361],[r-.122,y-.135],[r-.104,y-.087]],1,'roof')
  turn('rafter',0x879e9a,[[r-1.11,y-.501],[r-.18,y-.319]],count,'roof',count)
  turn('plain',0x26383a,[[wall-.2,y-.81],[r-1.06,y-.52],[r-1.06,y-.337]],1,'roof')
}

// Recessed beam, projecting bracket arms, cross-pieces and rafters. The
// painted architrave occupies a separate cylinder from the ceramic flashing.
function bracketing({turn,frame,block,quad},level,[r,y,,,count,wall,h]){
  if(level){
    const start=profiles[level-1][1]+profiles[level-1][3]
    const base=h-1.32
    turn('plain',border,[[wall+.18,start-.11],[wall+.2,start+.12],[wall+.11,base+.05]])
    for(const [offset,size] of [[.09,.176],[.41,.115],[base-start-.056,.082]]){
      const H=start+offset
      turn('plain',indigo,[[wall+.135,H-.071],[wall+.238,H],[wall+.228,H+size],[wall+.117,H+size+.037]])
    }
    const n=level===1?24:18
    turn('tie',0xacebff,[[wall,base-.08],[wall,h]],n)
    for(let i=0;i<n;i++){
      const p=frame(tau*(i+.5)/n)
      block(p,0,wall,base-.05,.491,.24,1.41,0x1b3e62)
      quad('cuff',[p(-.223,wall+.131,base),p(.223,wall+.131,base),
        p(.223,wall+.131,h),p(-.223,wall+.131,h)],0xb9e8ff)
    }
  }
  turn('plain',0x17343e,[[wall-.42,h-.09],[wall+.11,h-.017],[wall+.145,h+.106],[wall-.04,h+.129]])
  turn('dougong',0x7593b9,[[wall-.015,h],[wall+.34,y-.58]],count/24)
  const n=[96,84,60][level]
  const span=r-1.07-wall
  const base=y-h-.485
  for(let j=0;j<n;j++){
    const p=frame((j+.5)*tau/n)
    const length=tau*(wall+.23)/n
    for(let k=0;k<3;k++){
      const low=h+base*k/3
      const centre=wall+.075+span*(k+.58)/3
      const width=length*(.512+.163*k)
      const depth=span*.397
      const lengthY=base*.171
      // Forked ends sweep up towards each successive block. Gold lines
      // under the arms pick out the bracket silhouette in the deep shade.
      const front=centre+depth/2,back=centre-depth/2,H=low+lengthY
      block(p,0,centre+.044,low+lengthY,.145,depth+.17,lengthY,k===1?green:0x304b69)
      const end=front+.135
      quad('cuff',[p(-.068,end,H),p(.068,end,H),p(.068,end,H+lengthY),p(-.068,end,H+lengthY)],0x9cc4dc)
      for(const sign of [-1,1]){
        const x=sign*width/2
        const foot=p(0,front,low),tip=p(x,front,H-.064),rise=p(x,front,H+.048)
        const rear=p(x,back,H-.064),above=p(x,back,H+.048)
        quad('plain',[p(0,back,low),foot,tip,rear],k===1?0x29645e:0x2e426c)
        quad('plain',[tip,rear,above,rise],0x447773)
        quad('tie',[foot,tip,rise,p(0,front,H-.013)],0x9ac2e2)
        quad('plain',[foot,tip,p(x,front+.014,H-.039),p(0,front+.014,low+.021)],0xcdad6f)
        quad('plain',[p(0,back,H-.013),p(0,front,H-.013),rise,above],0x325676)
        block(p,x*.832,centre+.04,H+.002,.112,depth*.697,lengthY*.78,0x345979)
      }
    }
    if(j%3===1){
      block(p,0,r-1.36,y-.84,.267,.895,.39,green)
      block(p,0,r-.909,y-.794,.197,.033,.238,ochre)
    }
  }
  turn('tieLower',0x81aaaa,[[r-1.271,y-.669],[r-1.029,y-.651],[r-1.029,y-.441]],n/3)
}

function finial({turn}){
  // The projecting blue ceramic pedestal separates the gilded lotus
  // shoulder and pear-shaped copper crown from the upper tile runs.
  turn('plain',border,[[1.13,27.26],[1.31,27.41],[1.31,27.61],[1.18,27.69],
    [1.19,28.11],[1.13,28.39],[.965,28.64],[.768,28.77]],1,'roof',64)
  for(const h of [27.41,27.83,28.36])
    turn('plain',indigo,[[1.106,h],[1.335,h+.065],[1.335,h+.168],[1.107,h+.217]],1,'roof',64)
  turn('bronze',0xffe6ae,[[.735,28.615],[.873,28.76],[.885,28.884],[.623,28.992],
    [.601,29.44],[.792,29.51],[.813,29.672],[.631,29.753]],12,'roof',64)
  turn('ridge',0xffc85d,[[.663,29.725],[.75,29.883],[.96,30.717],[.988,31.021],
    [.942,31.291],[.856,31.502],[.744,31.665],[.542,31.823],[.346,31.924],[.125,31.99],[.001,32]],3,'roof',72)
}

export function blueRoofs(temple){
  profiles.forEach((profile,level)=>{
    tiles(temple,level,profile)
    bracketing(temple,level,profile)
  })
  finial(temple)
}
