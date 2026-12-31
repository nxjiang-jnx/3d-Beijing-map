import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {unionPlans as plan} from './wfUnionBounds.js'

// Peking Union Medical College Hospital and the west teaching complex.
// https://www.pumch.cn/azimuth.html
// https://www.pumch.cn/research/gudie.html
// https://www.openstreetmap.org/way/258088745
// https://www.openstreetmap.org/way/368736893
// Beijing-3 2025-06 / 2025-12. Local dimensions are in metres.
// Observe the separate ring, twelve-storey slab, history museum,
// over-street connector and the courtyards of the older brick ranges.
// Floor spacing, detailed facade treatments and fittings are estimates.
const roof='roof',wall='building',ground='ground'
const {PI,sin,cos,atan2,hypot}=Math
const ash=0xaaafa6,sill=0xd3cbbd,pale=0xe4dfd4,stone=0xbdb4a2
const frame=0x58605f,metal=0x919c9c,glass=0xb7d4dc,bronze=0x665748
const clay=0x78675a,tile=0x476454,ridge=0x758672,green=0x63794c
const circle=(x,z,r,n=48)=>Array.from({length:n},(_,i)=>[x+r*cos(2*PI*i/n),z+r*sin(2*PI*i/n)])
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
const pairs=(ring,fn)=>ring.forEach((a,i)=>fn(a,ring[(i+1)%ring.length],i))
export function line(shop,[x,z],[X,Z],sign=1){
  const l=hypot(X-x,Z-z),a=(X-x)/l,b=(Z-z)/l
  const p=(u,t,h)=>[x+u*a+t*b*sign,z+u*b-t*a*sign,h]
  const box=(m,u,t,h,w,d,y,c,k=wall)=>shop.block(m,...p(u,t,h),w,d,y,c,k,atan2(b,a))
  const pane=(m,u,t,h,w,y,c,k=wall)=>shop.band(m,p(u-w/2,t,h),p(u+w/2,t,h),y,c,k,w,y)
  const signboard=(id,u,t,h,w,y)=>{
    const x=id%2*.5,v=1-Math.floor(id/2)*.25
    const a=-sign*w/2
    shop.face('unionText',[p(u-a,t,h),p(u+a,t,h),p(u+a,t,h+y),p(u-a,t,h+y)],0xffffff,wall,
      [[x,v-.25],[x+.5,v-.25],[x+.5,v],[x,v]])
  }
  return {l,p,box,pane,signboard}
}
export const winding=ring=>Math.sign(ring.reduce((v,[x,z],i)=>{
  const [X,Z]=ring[(i+1)%ring.length];return v+x*Z-X*z
},0))
function names(shop){
  const canvas=document.createElement('canvas')
  canvas.width=2048;canvas.height=1024
  const ctx=canvas.getContext('2d')
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  const lines=['北京协和医院','北京协和医院院史馆','外 科 楼','急 诊','教 学 楼','门 诊 楼','协 和','北京协和医学院']
  lines.forEach((text,i)=>{
    const x=512+1024*(i%2),y=128+Math.floor(i/2)*256
    ctx.fillStyle=i===1||i===6?'#ead2a1':i===3?'#af3025':'#244d43'
    if(i===1){
      ctx.font='bold 117px "Noto Serif CJK SC",serif'
      ctx.fillText('北 京 协 和 医 院',x,y-48,915)
      ctx.font='bold 95px "Noto Serif CJK SC",serif'
      ctx.fillText('院 史 馆',x,y+61,532)
      return
    }
    ctx.font='bold 148px "Noto Sans CJK SC",sans-serif'
    ctx.fillText(text,x,y-(i===0?13:0),978)
    if(!i){
      ctx.font='bold 35px Georgia,serif'
      ctx.fillText('PEKING UNION MEDICAL COLLEGE HOSPITAL',x,y+78,972)
    }
  })
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  const m=new T.MeshBasicMaterial({side:T.DoubleSide,map,transparent:true,alphaTest:.18,depthWrite:false})
  m.name='协和医院 · 牌匾'
  shop.material('unionText',m)
  const sign=document.createElement('canvas')
  sign.width=128;sign.height=896
  const c=sign.getContext('2d')
  c.fillStyle='#195146';c.fillRect(0,0,128,896)
  c.textAlign='center';c.textBaseline='middle'
  c.font='bold 104px "Noto Sans CJK SC",sans-serif'
  for(const [j,k] of [...'协和学术会堂←'].entries()){
    c.fillStyle='#1d3630';c.fillText(k,68,76+126*j)
    c.fillStyle='#fef9e5';c.fillText(k,63,69+126*j)
  }
  const green=new T.CanvasTexture(sign)
  green.colorSpace=T.SRGBColorSpace;green.anisotropy=8
  shop.material('unionGuide',new T.MeshStandardMaterial({map:green,side:T.DoubleSide,roughness:.47}))
}
function entry(edge,id,s,w,d,H=4.2){
  const {box,pane,signboard}=edge
  box('granite',s,.47,.14,w+.86,.98,H+.2,frame)
  for(let i=-3;i<=3;i++){
    const t=s+i*w/7
    pane('glass',t,.99,.24,w/7-.075,H-.35,glass)
    pane('metal',t,1.01,3.1,w/7-.04,.095,metal)
  }
  box('metal',s,d*.5,H,w+1.9,d,.43,metal)
  box('glass',s,d*.5,H+.43,w+1.74,d,.13,glass)
  box('stone',s,d,H-.17,w+2,.42,1.58,id===1?bronze:pale)
  for(const f of [-1,1]){
    box('stone',s+f*w*.48,d-.82,.17,.57,.54,H-.1,stone)
    box('lit',s+f*w*.48,d-.52,1.14,.2,.1,2.49,0xf7dcb0)
  }
  if(id!==null)signboard(id,s,d+.26,H-.08,Math.min(12,w),1.34)
  for(let i=0;i<3;i++)box('granite',s,2.2+i*.12,.07+.08*i,w+2.1-i*.28,4.1-i*.43,.08,ash,ground)
}
export function equipment(shop,x,z,h,n,angle=0){
  const a=cos(angle),b=sin(angle)
  shop.block('louver',x,z,h,n*3.2,2.81,1.29,metal,roof,angle)
  for(let i=0;i<n;i++){
    const d=(i-(n-1)/2)*3.2,X=x+a*d,Z=z+b*d
    shop.block('anodized',X,Z,h+1.29,3.09,2.87,.18,pale,roof,angle)
    shop.extrude('metal',circle(X,Z,1.12,12),h+1.47,.18,frame,roof)
    for(let j=0;j<3;j++)shop.block('metal',X,Z,h+1.65,1.94,.14,.046,metal,roof,j*PI/3)
  }
}
function shed(shop,x,z,h,w,d,y,a=0){
  shop.block('concrete',x,z,h,w,d,y,ash,roof,a)
  shop.block('stone',x,z,h+y,w+.39,d+.41,.17,sill,roof,a)
  for(const f of [-1,1])shop.block('louver',x-f*sin(a)*d*.5,z+f*cos(a)*d*.5,h+.4,w*.71,.13,y-.65,frame,roof,a)
}

// Circular opening from the second ring of #194. A second, smaller
// canopy and walkway project into its western side at ground level.
function roundCourt(shop){
  // The source centre is (125.6, 137.0). The two aperture centres in
  // the images are (126.8, 125.6) and (121.8, 133.1). Use their mean.
  const outer=plan[194].map(([x,z])=>[x,z-5.47])
  const cx=124.3,cz=129.35,r=16.27,H=25.8
  const inner=circle(cx,cz,r,56)
  shop.extrude('stone',outer,.08,H-.11,stone,wall,[inner])
  shop.cap('concrete',outer,H,0x738678,roof,[inner])
  const rim=[[91.52,101.64],[148.6,103.41],[146.76,156.88],[126.7,156.19],
    [126.77,152.31],[110.43,151.82],[110.29,155.76],[89.68,155.02]]
  shop.extrude('concrete',rim,H,.49,0xddd9d4,roof,[inner])
  pairs(outer,(a,b,i)=>{
    const edge=line(shop,a,b,winding(outer)),{l,pane,box}=edge
    const n=Math.max(2,Math.round(l/4.73))
    for(let j=0;j<n;j++){
      const u=l*(j+.5)/n,w=l/n
      box('stone',u-w*.5,.19,.21,.36,.56,H-.24,sill)
      for(let k=0;k<5;k++){
        const y=1.05+4.86*k
        pane('glass',u,.128,y,w-.49,3.63,k===0?0xc7d9d4:glass)
        for(const f of [-1,0,1])pane('metal',u+f*w*.215,.159,y,.093,3.62,frame)
        pane('anodized',u,.17,y+2.79,w-.47,.085,frame)
      }
    }
    for(let k=1;k<=5;k++)box('stone',l/2,.16,k*4.86,l+.15,.59,.67,pale)
    box('metal',l/2,.12,H-.53,l+.23,.68,.64,frame,roof)
    box('granite',l/2,.08,H+.11,l+.52,.81,.43,ash,roof)
    if(i===0)entry(edge,null,36,13,5.22)
  })
  pairs(inner,(a,b,i)=>{
    const {box,l,pane}=line(shop,a,b,-1)
    box('anodized',0,.17,.22,.15,.38,H,metal)
    for(let k=0;k<5;k++){
      const y=.45+k*5.02
      pane('glass',l/2,.094,y,l,4.41,i%3?glass:0xa6c6ce)
      pane('anodized',l/2,.113,y+2.56,l,.086,metal)
      box('granite',l/2,.22,y+4.41,l+.05,.45,.49,ash)
    }
    box('metal',l/2,.08,H,l+.12,.4,1.24,frame,roof)
  })
  shop.cap('paver',inner,.18,0xb7aa96,ground)
  shop.extrude('granite',circle(cx-4.6,cz,7.48),.19,.46,ash,ground)
  shop.cap('plain',circle(cx-4.6,cz,6.75),.66,green,'green')
  shop.extrude('stone',circle(cx-5.2,cz,4.32),.67,.36,sill,ground)
  shop.cap('glass',circle(cx-5.2,cz,3.87),1.04,0x9acee1,'water')
  equipment(shop,88.43,135.44,H,14,PI/2+.034)
  for(let i=0;i<3;i++)equipment(shop,141.41,107.18+i*3.24,H+.49,3)
  // Shallow raised strip along the north and south parapets.
  shop.block('granite',119.65,99.62,H,66.34,2.11,.65,ash,roof,.034)
  shop.block('granite',116.28,162.84,H,58.28,2.11,.65,ash,roof,.034)
}

function bridge(shop,a,b,h,d,y){
  const {l,box,pane}=line(shop,a,b)
  box('concrete',l/2,0,h,l,d,.56,ash,'bridge')
  box('concrete',l/2,0,h+y,l,d+.18,.39,ash,'bridge')
  box('ceramic',l/2,0,h+y+.39,l,d-.45,.18,tile,roof)
  for(const f of [-1,1]){
    const n=Math.max(2,Math.ceil(l/2.23))
    pane('glass',l/2,f*d*.461,h+.56,l,y-.56,glass,'bridge')
    box('metal',l/2,f*d*.47,h+1.27,l,.14,.16,metal,'bridge')
    for(let i=0;i<=n;i++)box('anodized',i*l/n,f*d*.472,h+.51,.119,.18,y-.47,frame,'bridge')
  }
}


// Individual ward and clinic outlines, including their narrow returns.
// The emergency entrance faces the north gate. Outpatient doors face east.
function clinic(shop,id,h,count,piers,door){
  const ring=plan[id],dir=winding(ring),pitch=(h-1.05)/count
  const skin=id===193?0xb4b8ae:id===126?0x968b77:0xc2bcae
  shop.extrude('stone',ring,.04,h-.08,skin)
  shop.cap('concrete',ring,h,0xb5b5ad)
  pairs(ring,(a,b,i)=>{
    const e=line(shop,a,b,dir),{l,pane,box}=e
    if(l<2.8)return
    const bays=Math.max(1,Math.round(l/piers)),w=l/bays
    const broad=id===127||id===125
    for(let k=0;k<count;k++){
      const y=.34+k*pitch
      const tall=k===0||id===126||broad&&k<3
      const head=tall?pitch-.69:pitch*.6
      const y0=y+(tall?.15:pitch*.24)
      if(k%2===0||broad)box('stone',l*.5,.09,y-.21,l+.12,.46,.31,pale)
      for(let j=0;j<bays;j++){
        const u=(j+.5)*w,wide=w*(tall?.88:id===193?.77:.71)
        const hue=[0xb2c5c5,0xc3d5d2,0x9aacb2,0xaacedd][(j+3*i+k)%4]
        const vent=(j%8===6&&k>0&&id!==126)
        pane('anodized',u,.056,y0-.06,wide+.12,head+.12,frame)
        pane(vent?'louver':(id===193?'darkGlass':'glass'),u,.078,y0,wide,head,vent?metal:hue)
        if(vent)continue
        pane('metal',u,.1,y0,.067,head,metal)
        pane('anodized',u,.11,y0+head*.7,wide,.086,metal)
        if(k===0)for(const t of [-1,1])pane('metal',u+t*wide*.25,.095,y0,.075,head,frame)
      }
    }
    for(let j=0;j<bays;j++){
      const w1=j%3===0?.49:.22
      box('stone',j*w,.17,.09,w1,.45,h-.94,j%3===0?pale:skin)
      if(id===127||id===124)box('anodized',j*w,.41,.55,.087,.19,h-1.38,metal)
    }
    box('granite',l*.5,.11,h-1.11,l+.31,.68,.55,ash,roof)
    box('ceramic',l*.5,.41,h-.59,l+.69,1.26,.29,tile,roof)
    box('stone',l*.5,.01,h-.31,l+.47,.42,.77,pale,roof)
    box('metal',l*.5,.01,h+.46,l+.47,.52,.13,metal,roof)
    if(i===door[0])entry(e,door[1],l*door[2],door[3],door[4],pitch-.2)
  })
}
function eastCampus(shop){
  clinic(shop,124,42.8,10,4.03,[15,2,.67,15,6])
  clinic(shop,125,29.6,6,4.42,[4,3,.8,15,6.51])
  clinic(shop,126,34.1,8,4.01,[2,4,.58,12.43,3.59])
  clinic(shop,127,34.6,7,4.77,[14,5,.5,16,6.6])
  // Long covered gallery is a passage, not a 28 m tall closed prism.
  bridge(shop,[310.41,99.99],[431.01,102.28],6.4,6.68,4.4)
  for(const x of [323,341,401,419])shop.block('granite',x,99.99+(x-310.4)*.019,.08,.89,4.68,6.32,stone,'bridge')
  bridge(shop,[356.85,138.5],[365.62,138.6],5.09,7.45,10.8)
  bridge(shop,[394,170.83],[393.76,186],5.23,15.6,9.19)
  shed(shop,271,111.32,42.8,54.88,18.48,3.58,.026)
  for(let row=0;row<3;row++)equipment(shop,273.1,106.44+row*4.17,46.55,13,.026)
  for(const x of [251.5,318.3])shed(shop,x,140,42.8,x<300?20.2:48.9,12.34,2.37,.026)
  shed(shop,289,163.72,42.8,15.6,12.7,3.86,.026)
  for(let j=0;j<3;j++)equipment(shop,289,160+j*4.12,46.83,4,.026)
  shed(shop,250.3,191.4,42.8,16.34,13.75,2.68,.02)
  for(const x of [271,313.3]){
    shop.block('glass',x,191.7,42.8,22.8,9.18,.66,0xb6cdcb,roof,.02)
    for(let i=-5;i<=5;i++)shop.block('metal',x+i*2.18,191.7+i*.0436,43.46,.12,9.36,.14,metal,roof,.02)
  }
  equipment(shop,292,190.7,42.8,3)
  equipment(shop,340,193.53,42.8,6)
  equipment(shop,389,196,34.1,12,.02)
  shed(shop,395.3,149.72,29.6,32.81,21.75,3.46,.02)
  equipment(shop,392,149.2,33.23,8)
  shed(shop,466.7,125.1,34.6,43.2,18.91,2.52,.023)
  equipment(shop,465.5,124.89,37.29,10,.023)
  equipment(shop,463,195,34.6,13,.021)
  equipment(shop,493,152.41,34.6,6,PI/2+.023)
  // North forecourt and ambulance approach. Leave the cross street free.
  shop.cap('paver',[[311,106],[429,108],[428,127],[311,125]],.156,0xb5b1a7,ground)
  shop.block('tarmac',366.7,118.68,.16,94,7.9,.015,0x757674,'road',.024)
  for(let i=0;i<12;i++)shop.block('plain',373.5+i*.67,112,.18,.38,3.47,.01,0xd9d6c8,'road')
  for(const x of [335,402]){
    shop.block('granite',x,113.1+(x-335)*.025,.18,24,3.1,.29,ash,ground,.025)
    shop.block('plain',x,113.1+(x-335)*.025,.47,23.33,2.71,.04,green,'green',.025)
  }
}
function westCampus(shop){
  roundCourt(shop)
  clinic(shop,193,43.2,12,4.03,[3,0,.52,10.7,4.86])
  shed(shop,123,197.26,43.2,93.86,11.13,2.8,.042)
  for(const x of [94.9,113.5,143.39])equipment(shop,x,186.51+(x-94.9)*.042,43.2,5,.042)
  for(const x of [108.6,134.2])shop.block('glass',x,197.26+(x-123)*.042,46.17,8.34,8.48,.39,0xd2e4e7,roof,.042)
  // The eastern opening of the west court leads to this two-toned
  // enclosed bridge across Xiaowei Hutong. Both seasons show daylight
  // on the ground between the two landings.
  bridge(shop,[154.04,133.06],[237.15,135.36],8.32,6.32,4.13)
  for(const x of [176.9,220.8])for(const f of [-1,1])
    shop.block('granite',x,133.06+(x-154)*.0277+f*2.14,.14,.89,.89,8.19,ash,'bridge')
  shop.block('plain',117.66,93.52,.19,77.66,2.67,.26,green,'green',.032)
  shop.block('paver',121.93,230.17,.1,102.65,28.43,.055,0xbbafa2,ground,.033)
  for(const x of [98.44,142.9])for(const f of [-1,1]){
    shop.block('granite',x,232.73+f*8.28,.17,35.36,3.71,.31,stone,ground,.031)
    shop.block('plain',x,232.73+f*8.28,.48,34.94,3.32,.27,green,'green',.031)
  }
}

// The historic ranges south of the east-west lane have masonry piers,
// narrow grouped lights and low green hip roofs. Ridge placement follows
// Beijing-3 and the Old Building directory on the hospital website.
export function masonry(shop,id,h,floors,ring=plan[id],courts=[]){
  const dir=winding(ring)
  const museum=id===296,newer=id===223||id===112
  shop.extrude(id===113||id===304?'hutongBrick':'stone',ring,.07,h-.13,museum?0x81756b:newer?0x9f9888:0x867e71,wall,courts)
  shop.cap('ceramic',ring,h,id===223?0x60745a:tile,roof,courts)
  pairs(ring,(a,b,i)=>{
    const e=line(shop,a,b,dir),{l,box,pane}=e
    if(l<2||museum&&i>=3||id===223&&i===2||id===112&&i===3)return
    const n=Math.max(1,Math.round(l/(newer?4.5:3.28))),w=l/n
    box('granite',l*.5,.12,.14,l,.35,1.1,ash)
    for(let j=0;j<n;j++){
      const u=w*(j+.5)
      for(let k=0;k<floors;k++){
        // The projecting porches occupy these bays instead of windows.
        if((id===113&&i===4||id===304&&i===10)&&k===0&&
          Math.abs(e.p(u,0,0)[0]-(id===113?228.72:261.92))<4.89)continue
        const y=1.42+k*(h-1.88)/floors,H=(h-1.88)/floors-.95,W=w*(newer?.79:.57)
        pane('plain',u,.05,y-.079,W+.22,H+.17,0x4f493f)
        pane('darkGlass',u,.073,y,W,H,0xbfd1c5)
        for(const t of [-1,1]){
          box('granite',u+t*(W*.5+.09),.081,y-.063,.13,.31,H+.15,stone)
          pane('plain',u+t*W*.167,.104,y,.053,H,0x9e9180)
        }
        for(const t of [.29,.62,.81])pane('metal',u,.109,y+H*t,W,.063,0x9f9180)
        box('granite',u,.128,y-.22,W+.49,.47,.19,sill)
        box('stone',u,.085,y+H,W+.38,.38,.21,stone)
        if(k===floors-1)box('stone',u,.18,y+H,.27,.38,.34,sill)
      }
      if(j%3===0)box('stone',j*w,.13,.17,.45,.48,h-.42,0x908374)
    }
    for(const [y,d,H,c] of [[h-.81,.54,.34,stone],[h-.47,.89,.28,sill],[h-.19,1.24,.24,ridge]])
      box('stone',l/2,d*.27,y,l+.29,d,H,c,roof)
  })
}

const greenTiles=[0x4c6c59,0x526e5e,0x476756,0x547363]
export function hipped(shop,x,z,h,w,d,rise,a,tiles=greenTiles){
  // A hip has a finite ridge, with the eaves turning up close to
  // the corners. Coordinates here follow the long axis of each wing.
  const C=cos(a),S=sin(a),half=(w-d*.89)/2
  const point=(u,v,y)=>[x+u*C-v*S,z+u*S+v*C,y]
  const base=rect(0,0,w,d)
  pairs(base,([x0,z0],[x1,z1],i)=>{
    const long=i%2===0,n=Math.ceil((long?w:d)/.74)
    const p=(s,t,offset=0)=>{
      const U=x0+s*(x1-x0),V=z0+s*(z1-z0)
      const crest=long?U*2/w*half:Math.sign(U)*half
      const lift=.88*Math.abs(4*U*V/(w*d))**5*(1-t)**2
      return point(U+(crest-U)*t,V*(1-t),h+rise*(.45*t+.55*t*t)+lift+offset)
    }
    for(let j=0;j<n;j++){
      const u=j/n,v=(j+1)/n
      shop.quad('ceramic',[p(u,0,-.34),p(v,0,-.34),p(v,0),p(u,0)],ridge,roof)
      for(let q=0;q<5;q++){
        const t=q*.2,r=t+.2
        const pts=[p(u,t),p(v,t),p(v,r)]
        if(long||q<4)pts.push(p(u,r))
        shop.face('ceramic',pts,tiles[j%tiles.length],roof)
        if(long||q<4)shop.quad('ceramic',[p(u,t,.056),p(u+.16/n,t,.056),p(u+.16/n,r,.056),p(u,r,.056)],ridge,roof)
      }
    }
    for(let q=0;q<5;q++){
      const t=q*.2,r=t+.2
      shop.quad('ceramic',[p(0,t,.22),p(.39/n,t,.22),p(.39/n,r,.22),p(0,r,.22)],ridge,roof)
    }
  })
  shop.block('ceramic',x,z,h+rise-.12,half*2+.95,.58,.47,ridge,roof,a)
  for(const f of [-1,1]){
    const [X,Z]=point(f*half,0,h)
    shop.block('ceramic',X,Z,h+rise,.77,.62,1.02,ridge,roof,a)
  }
}

// Shuaifuyuan Hutong. The 2017 west-facing views distinguish the stone
// auditorium from the glass link. 2023 views show its eastern return
// and the separate green-tiled ranges across the road. Baidu Maps
// 09002200121707111130560632M, 09002200121707111130509872M,
// 09002200122301091309441901C and 09002200122301091306253141C.
// The relief is represented by its shadow lines, not a scanned frieze.
function shuaifuFront(shop){
  const dark=0x423c36,ivory=0xe3dbcc,limestone=0xcebda4
  for(const [id,i,n] of [[223,2,6],[112,3,5],[296,3,5],[296,4,3]]){
    const r=plan[id],e=line(shop,r[i],r[(i+1)%r.length],winding(r))
    const {l,box,pane,signboard,p}=e,w=l/n
    if(id===112){
      box('darkGlass',l/2,.63,.22,l,1.43,10.92,0xb4d4e1)
      for(let j=0;j<=n;j++)box('metal',j*w,1.41,.23,.081,.13,10.91,metal)
      for(const y of [3.76,7.39,11.13])box('metal',l/2,1.42,y,l,.16,.091,metal)
      continue
    }
    const face=id===296&&i===3,h=id===223?15.48:13.81
    const span=face?21.84:id===223?l-15.93:12.06
    const pitch=span/n,x0=(l-span)*.5
    box('hutongBrick',l/2,.103,.13,l,.31,h-3.91,0x817d73)
    box('granite',l/2,.12,.17,l,.58,1.03,stone)
    box('stone',l/2,.36,h-3.97,l,.92,3.95,limestone)
    for(const y of [h-3.98,h-3.26,h-.53,h-.15])
      box('stone',l/2,.54,y,l+.29,1.14,.19,ivory)
    for(let j=0;j<Math.floor(l/1.33);j++)box('granite',.71+j*1.33,.66,h+.06,.51,.42,.18,ivory,roof)
    for(let j=0;j<n+3;j++){
      const u=(j+.5)*l/(n+3)
      if(face&&u>x0-.87&&u<l-x0+.87)continue
      for(const t of [-1,1]){
        pane('plain',u+.49*t,.855,h-2.78,.85,1.96,frame)
        pane('glass',u+.49*t,.896,h-2.7,.71,1.81,glass)
        pane('metal',u+.49*t,.916,h-1.69,.72,.054,frame)
      }
    }
    if(i===4){
      for(const t of [-1,1])for(const y of [2.47,7.14]){
        pane('plain',l/2+t*8.21,.31,y,1.04,2.31,dark)
        pane('glass',l/2+t*8.21,.36,y+.1,.87,2.08,glass)
      }
      for(const y of [1.31,6.91]){
        box('darkGlass',l/2,.32,y,5.81,.39,3.16,0x8b9393)
        for(let j=-3;j<=3;j++)box('metal',l/2+j*.81,.59,y,.096,.13,3.23,dark)
      }
      box('granite',l/2,.33,4.67,5.96,.53,2.1,ivory)
      pane('plain',l/2,.615,4.79,5.73,1.87,0x625f5b)
      for(let j=-5;j<=5;j++)for(let q=0;q<4;q++){
        const c=l/2+j*.51,y=5.06+q*.439
        for(const k of [-1,1]){
          const a=p(c-.252,.64,y),b=p(c,.64,y+k*.211),d=p(c+.252,.64,y)
          shop.face('stone',[a,b,p(c,.64,y+k*.14),p(c-.177,.64,y)],ivory)
          shop.face('stone',[b,d,p(c+.177,.64,y),p(c,.64,y+k*.14)],ivory)
        }
      }
      continue
    }
    const d=face?2.89:1.96
    box('stone',l/2,d*.51,h-4.33,span+1.23,d+.5,.75,limestone)
    // Double-width auditorium bay with broad stairs and paired handrails.
    // Baidu Maps 2017-07-11, 09002200121707111130478392M.
    for(let j=0;j<=n;j++){
      if(!face&&j===3)continue
      const x=x0+j*pitch
      box('stone',x,d,.61,.56,.64,h-4.92,limestone)
      box('granite',x,d,.57,.78,.87,.54,stone)
      box('granite',x,d,h-4.65,.91,.93,.38,ivory)
      for(const t of [-1,1])for(let k=0;k<3;k++)
        box('stone',x+t*(.48+k*.18),d,h-4.99+.17*k,.24,.53,.22,limestone)
      if(j===n)continue
      if(!face){
        const w=(j===2?2:1)*pitch,m=x+w*.5
        pane('plain',m,.321,1.97,w-.48,h-6.12,0x46494a)
        pane('hotelGlass',m,.374,2.04,w-.68,h-6.47,0xc3d5df)
        for(const k of [5.73,7.29,9.42])box('metal',m,.446,k,w-.52,.099,.068,metal)
        const panes=j===2?8:4
        for(let k=1;k<panes;k++)
          box('metal',x+.34+(w-.68)*k/panes,.421,2.21,.061,.088,h-6.54,metal)
        for(const d of j===2?[-3.43,3.43]:[0]){
          box('anodized',m+d,.54,2.11,2.49,.27,3.29,0xaaa9a3)
          for(const a of [-1,1]){
            pane('darkGlass',m+d+.576*a,.696,2.36,1.03,2.87,0x979b9a)
            box('metal',m+d+.13*a,.742,2.51,.039,.094,2.56,metal)
          }
        }
        continue
      }
      const m=x+pitch/2,H=h-5.76,W=pitch-.99
      pane('plain',m,.31,.84,W,H,dark)
      pane('darkGlass',m,.38,.92,W-.14,H-.17,face?0x8e8b7b:0xa5c1ce)
      for(let k=1;k<6;k++)box('metal',m+W*(k/6-.5),.43,.9,.073,.11,H-.1,dark)
      for(let k=1;k<8;k++)box('metal',m,.441,.89+k*H/8,W,.122,.092,dark)
      if(face){
        box('metal',m,1.21,h-4.89,.061,.065,.57,bronze)
        box('lit',m,1.21,h-5.12,.21,.19,.25,0xffe6b3)
      }
    }
    if(face){
      for(let j=0;j<5;j++)box('granite',l/2,d+.64-j*.4,.22+j*.134,span+.58,1.32,.137,sill,ground)
    }else{
      box('granite',l/2,1.33,.21,span+.66,2.67,1.92,stone,ground)
      for(let j=0;j<13;j++){
        const y=.18+.15*j,t=7.4-j*.373
        box('stone',l/2,t,.156,span+.69,.406,y-.004,sill,ground)
        box('granite',l/2,t+.198,y+.086,span+.59,.035,.054,stone,ground)
      }
      for(const b of [-2.61,-1.02,1.02,2.61])for(const a of [-1,1]){
        const x=l/2+pitch*b+a*.213
        for(let k=0;k<4;k++)box('metal',x,7.29-k*1.49,.27+k*.6,.063,.089,1.02,metal)
        for(const r of [.72,1.12]){
          const pt=(j,y)=>p(x,7.41-j*4.68,r+y+j*1.901)
          shop.face('metal',[pt(0,0),pt(1,0),pt(1,.065),pt(0,.065)],frame)
        }
      }
    }
    if(face){
      box('stone',l/2,d*.5,h-3.66,span+1.1,d+.37,3.65,limestone)
      box('granite',l/2,d+.26,h-3.17,span+.38,.31,2.32,ivory)
      for(let j=0;j<28;j++){
        const x=x0+span*(j+.5)/28
        box('stone',x,d+.46,h-2.83,.23,.19,1.16+.24*cos(j),0xece4d6)
        box('stone',x+.13,d+.57,h-1.57+.24*cos(j),.24,.18,.23,0xddd2c1)
      }
      for(const y of [h-3.39,h-.81,h-.22])box('stone',l/2,d+.28,y,span+1.41,.62,.23,ivory)
      box('anodized',l/2,.67,3.41,3.67,.26,1.32,0xbb9256)
      box('plain',l/2,.825,3.48,3.54,.081,1.18,0x233471)
      signboard(1,l/2,.91,3.48,3.46,1.19)
    }else for(const t of [-1,1]){
      const x=l/2+t*(l/2-3.61)
      box('glass',x,.28,1.36,4.32,.33,9.04,glass)
      for(const v of [-1,1])box('metal',x+v*1.19,.49,1.43,.12,.124,8.95,frame)
      for(let j=0;j<4;j++)box('metal',x,.5,2.81+j*1.91,4.37,.13,.093,frame)
    }
  }
  // Graded sandstone plinth, white pickets and separate gate posts.
  for(const [a,b] of [[[77.31,295.44],[84.39,295.61]],[[128.13,296.64],[158.75,297.36]],[[166.01,297.53],[186.34,298.03]],[[186.34,298.03],[187.33,249.87]]]){
    const {l,box}=line(shop,a,b),n=Math.ceil(l/4.83)
    box('granite',l/2,0,.18,l,.46,.81,stone,'wall')
    for(let j=0;j<=n;j++)box('stone',l*j/n,0,.2,.26,.45,2.08,pale,'wall')
    for(let j=0;j<n*14;j++)box('metal',l*(j+.5)/(n*14),0,.98,.057,.067,1.41,pale,'wall')
    for(const h of [1.12,2.24,2.37])box('metal',l/2,0,h,l,.093,.061,pale,'wall')
  }
  // Folded metal gates stand at the ends of the auditorium stair.
  for(const f of [-1,1]){
    const x=105.87+f*19.35,z=296.08+f*.46
    shop.block('metal',x,z,.18,5.01,.31,.146,frame,'wall')
    for(let j=0;j<14;j++)for(const k of [-1,1]){
      const a=x+(j-6.5)*.338,b=z+k*.052
      shop.face('metal',[[a-.22*k,b,.29],[a-.22*k+.064,b,.29],
        [a+.22*k+.064,b,1.83],[a+.22*k,b,1.83]],frame,'wall')
    }
    shop.block('metal',x-f*2.42,z,.23,.38,.54,1.56,metal,'wall')
  }
  const guide=line(shop,[184.61,297.93],[186.07,296.85],-1)
  guide.box('metal',.86,0,.23,.114,.13,6.19,frame,'wall')
  guide.box('metal',.86,0,2.42,.76,.21,4.46,0x1c473e,'wall')
  shop.face('unionGuide',[[.49,2.46],[1.23,2.46],[1.23,6.84],[.49,6.84]]
    .map(([x,y])=>guide.p(x,.12,y)),0xffffff,'wall')
  for(const x of [158.68,166.08]){
    shop.block('granite',x,297.45,.2,.96,.81,2.68,stone,'wall')
    shop.block('stone',x,297.45,2.88,1.16,.97,.21,pale,'wall')
  }
}

function oldGate(shop){
  const slate=0x737575,red=0x8f3725
  const {l,box}=line(shop,[209.81,302.33],[252.17,303.93],-1)
  for(const u of [.57,9.7,15.74,21.99,28.22,34.34,l-.49]){
    box('hutongBrick',u,0,.17,.89,.9,2.97,slate,'wall')
    box('granite',u,0,3.14,1.19,1.18,.23,sill,'wall')
    box('stone',u,0,3.37,.72,.71,.32,stone,'wall')
    box('stone',u,0,3.69,.39,.39,.28,stone,'wall')
  }
  box('metal',l/2,0,.34,l,.19,.22,frame,'wall')
  for(let j=0;j<133;j++)box('metal',l*(j+.5)/133,0,.47,.063,.091,2.21,frame,'wall')
  for(const y of [.88,2.41])box('metal',l/2,0,y,l,.11,.08,frame,'wall')
  shop.block('hutongBrick',212.3,296.64,.17,6.72,9.63,3.71,slate,'wall',.043)
  for(const f of [-1,1]){
    shop.block('darkGlass',212.19+f*1.35,301.57,1.13,.91,.22,1.64,glass)
    shop.block('stone',212.19+f*1.35,301.7,2.82,1.1,.31,.19,pale)
  }
  hipped(shop,212.33,296.64,3.91,10.49,7.42,2.08,PI/2+.043)
  const portal=(x,z,a)=>{
    const p=(u,v)=>[x+u*cos(a)-v*sin(a),z+u*sin(a)+v*cos(a)]
    for(let j=0;j<8;j++)shop.block('granite',...p(0,4.88-.43*j),.19+.15*j,9.51,.49,.16,sill,ground,a)
    shop.block('stone',...p(0,.31),.18,12.26,3.03,1.21,sill,ground,a)
    for(const f of [-1,1]){
      for(let i=0;i<7;i++){
        const y=.69+.15*i
        shop.block('stone',...p(4.86*f,4.66-.43*i),y,.27,.29,.91,pale,'wall',a)
        shop.block('stone',...p(4.86*f,4.66-.43*i),y+.9,.38,.39,.145,pale,'wall',a)
      }
      for(const v of [-.43,1.42]){
        shop.extrude('plain',circle(...p(3.83*f,v),.29,12),1.41,4.54,red)
        shop.extrude('stone',circle(...p(3.83*f,v),.39,12),1.37,.47,pale)
      }
    }
    const beam=(u,v,h,w,d,H,c)=>shop.block('plain',...p(u,v),h,w,d,H,c,wall,a)
    const timber=0x61291e,shadow=0x352927
    beam(0,.024,1.393,8.36,.35,4.51,shadow)
    for(let j=-2;j<=2;j++){
      const u=j*1.428
      beam(u,.22,1.43,1.374,.123,3.84,timber)
      beam(u,.302,2.21,1.19,.094,2.81,shadow)
      shop.block('darkGlass',...p(u,.38),2.28,1.079,.05,2.64,0x94abac,wall,a)
      for(let k=-2;k<=2;k++)beam(u+.189*k,.438,2.274,.027,.083,2.68,timber)
      for(let k=0;k<=7;k++)beam(u,.431,2.38+k*.348,1.096,.091,.042,timber)
      for(const f of [-1,1])beam(u+f*.675,.318,1.429,.09,.21,3.84,red)
      beam(u,.34,1.61,1.08,.157,.412,0x773931)
    }
    for(const v of [.04,1.49]){
      beam(0,v,5.53,8.73,.378,.53,shadow)
      beam(0,v+.07,5.75,8.92,.426,.132,0x25434c)
      beam(0,v,6.04,9.72,.58,.27,timber)
      for(let j=-4;j<=4;j++){
        beam(j*.927,v+.15,5.78,.21,.79,.24,0x344f61)
        beam(j*.927,v+.2,5.94,.48,.73,.12,0xb6ab88)
      }
    }
    for(const f of [-1,1]){
      beam(3.83*f,.621,5.64,.43,2.59,.51,0x3a3630)
      beam(3.83*f,1.428,5.522,.79,.67,.15,0xa99571)
      for(const h of [1.02,1.48]){
        const rail=(j,v)=>[...p(4.86*f+.07*v,4.66-.43*j),h+.15*j]
        shop.face('stone',[rail(0,-1),rail(0,1),rail(6,1),rail(6,-1)],pale,wall)
      }
    }
    // Front-facing gable and green tiled rolls seen from Shuaifuyuan.
    // The profile and timber colours are estimated from the 2023 panorama.
    for(const f of [-1,1]){
      const point=(t,v,dy=0)=>[...p(f*5.03*t,v),6.21+1.98*(1-t)**1.69+.45*t**5+dy]
      for(let j=0;j<18;j++){
        const lo=j/18,hi=(j+1)/18
        const band=(v,V,y,c,m='ceramic')=>shop.face(m,[point(lo,v,y),point(hi,v,y),point(hi,V,y),point(lo,V,y)],c,roof)
        band(-.84,2.83,0,greenTiles[j%4])
        band(-.84,2.83,-.173,timber,'plain')
        band(2.61,2.88,.13,ridge)
        for(const q of [-.173,.13]){
          const v=q>0?2.88:2.83
          shop.face('ceramic',[point(lo,v),point(hi,v),point(hi,v,q),point(lo,v,q)],q>0?ridge:tile,roof)
        }
        for(let k=0;k<13;k++)band(-.79+.263*k,-.72+.263*k,.038,ridge)
        const edge=t=>[...p(f*5.03*t,1.94),6.07]
        shop.face('plain',[edge(lo),edge(hi),point(hi,1.94,-.115),point(lo,1.94,-.115)],shadow,wall)
      }
    }
    shop.block('ceramic',...p(0,1.06),8.13,.418,3.92,.384,ridge,roof,a)
    shop.block('ceramic',...p(0,2.84),8.43,.394,.48,.53,ridge,roof,a)
  }
  portal(228.72,289.01,.045)
  portal(261.92,297.49,.054)
}

function oldCampus(shop){
  shuaifuFront(shop)
  oldGate(shop)
  // Three different roofs on Shuaifuyuan Hutong. Keep the narrow
  // connector between the large flat green roof and museum.
  masonry(shop,223,15.48,3)
  masonry(shop,112,14.38,3)
  masonry(shop,296,13.81,3)
  shed(shop,130.2,269.1,15.48,6.47,11.73,2.96,.026)
  equipment(shop,100.68,257.2,15.48,3,.026)
  shop.block('ceramic',103,287.81,15.48,38.4,2.53,.38,ridge,roof,.026)
  hipped(shop,140.6,269.76,14.38,25.73,10.67,2.15,PI/2+.032)
  hipped(shop,162.81,266.4,13.81,33.18,15.06,.91,.027)
  hipped(shop,162.49,279.15,13.84,33.16,10.06,.74,.027)
  shop.block('paver',161.66,290.81,.11,36.65,9.89,.12,0xbdb6a5,ground,.028)
  for(const x of [151.93,171.84]){
    shop.extrude('stone',circle(x,291.38,1.78,12),.23,.59,stone,ground)
    shop.extrude('plain',circle(x,291.38,1.53,12),.82,.54,green,'green')
  }
  masonry(shop,113,14.5,3)
  hipped(shop,225.09,263.52,14.5,51.89,17.88,4.62,PI/2+.046)
  hipped(shop,223.7,279.91,14.52,25.73,16.22,3.15,.046)
  const center=[222.33,302.83]
  shop.extrude('granite',circle(...center,11.21),.11,.18,sill,ground)
  shop.cap('paver',circle(...center,10.76),.3,0xc8b7a3,ground)
  for(let i=0;i<8;i++){
    const a=i*PI*.25
    shop.block('granite',center[0]+5.6*cos(a),center[1]+5.6*sin(a),.31,10.14,.45,.034,ash,ground,a)
  }
  shop.extrude('granite',circle(...center,2.15),.34,.67,stone,ground)
  masonry(shop,304,17.17,4)
  for(const [x,z,w,d,r,a] of [[266.65,234.4,35.7,14.32,2.89,.051],
    [273.75,264.45,51.06,17.14,3.69,.046],[262.72,286.2,22.89,14.2,2.53,PI/2+.046]])
    hipped(shop,x,z,17.17,w,d,r,a)
  masonry(shop,306,15.84,3)
  hipped(shop,316.3,241.25,15.84,42.6,18.89,4.15,.044)
  hipped(shop,329.32,253.54,15.87,24.5,14.37,3.46,PI/2+.044)
  masonry(shop,307,15.31,3)
  hipped(shop,350.9,255.1,15.31,33.98,14.97,3.72,PI/2+.043)
  // Low tiled gallery bordering the internal east-west lane.
  const {box,l}=line(shop,[240.13,223.65],[359.97,227.93])
  box('stone',l/2,0,.12,l,5.05,.27,ash,ground)
  for(let i=0;i<=28;i++)for(const f of [-1,1])
    box('stone',i*l/28,f*1.78,.39,.42,.41,3.42,clay)
  box('ceramic',l*.5,0,3.81,l,5.06,.25,tile,roof)
  hipped(shop,300.05,225.73,4.06,l,5.66,1.45,.0357)
}

export function buildWfUnion(ctx){
  const shop=apmShop(ctx)
  names(shop)
  westCampus(shop)
  eastCampus(shop)
  oldCampus(shop)
  shop.finish()
}
