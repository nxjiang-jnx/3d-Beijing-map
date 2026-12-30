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
  shop.extrude('stone',ring,.07,h-.13,museum?0x81756b:newer?0x9f9888:0x867e71,wall,courts)
  shop.cap('ceramic',ring,h,id===223?0x60745a:tile,roof,courts)
  pairs(ring,(a,b,i)=>{
    const e=line(shop,a,b,dir),{l,box,pane}=e
    if(l<2)return
    const n=Math.max(1,Math.round(l/(newer?4.5:3.28))),w=l/n
    box('granite',l*.5,.12,.14,l,.35,1.1,ash)
    for(let j=0;j<n;j++){
      const u=w*(j+.5)
      for(let k=0;k<floors;k++){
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
    if(museum&&i===3)entry(e,1,l*.5,9.67,3.06,4.37)
    if(id===223&&i===2)entry(e,null,l*.47,15.12,3.7,4.13)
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

function oldCampus(shop){
  // Three different roofs on Shuaifuyuan Hutong. Keep the narrow
  // connector between the large flat green roof and museum.
  masonry(shop,223,15.48,3)
  masonry(shop,112,14.38,3)
  masonry(shop,296,13.81,3)
  shed(shop,130.2,269.1,15.48,6.47,11.73,2.96,.026)
  equipment(shop,100.68,257.2,15.48,3,.026)
  shop.block('ceramic',103,287.81,15.48,38.4,2.53,.38,ridge,roof,.026)
  hipped(shop,140.6,269.76,14.38,25.73,10.67,2.15,PI/2+.032)
  hipped(shop,162.81,266.4,13.81,35.78,17.86,3.38,.027)
  hipped(shop,162.49,279.15,13.84,35.74,12.56,2.43,.027)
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
