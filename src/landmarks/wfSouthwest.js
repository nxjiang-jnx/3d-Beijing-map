import {apmShop} from './apmSurface.js'
import {southwestPlans as plans} from './wfSouthwestBounds.js'

// Historical views are used for the overhead eaves, lattice windows
// and paving only. Do not infer active tenants from photographs predating
// redevelopment. Courtyard walls and hidden rooflines are approximate.
// https://commons.wikimedia.org/wiki/File:2016-12-17_Wangfujing_Snack_Street_Beijing_01_anagoria.jpg
// https://commons.wikimedia.org/wiki/File:Wangfujing_Snack_Street_at_night_20160825.jpg
// https://commons.wikimedia.org/wiki/File:Entrance_of_277_Wangfujing_St_(20210601093824).jpg
const {cos,sin,PI}=Math
const roof='roof',ground='ground',wall='wall'
const warm=0xbfa88d,brick=0x9f9386,light=0xddd1bc,slate=0x635f5b,wood=0x734433
const leaf=0x718054,metal=0x91918d,red=0x8b3529,dark=0x413c36,brass=0xb79056
const rectangle=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
function house(s,x,z,w,d,h,c,dir=1){
  const rise=Math.min(d*.28,2.1)
  s.block('stone',x,z,.16,w,d,h-.16,c)
  for(const t of [-1,1]){
    const p=(u,v,H=0)=>[x+u*(w+.91),z+v*t*(d/2+.6),h+rise*(1-v)**2*.41+rise*.59*(1-v)+H]
    const n=Math.ceil(w/.36)
    for(let i=0;i<n;i++){
      const a=i/n-.5,b=(i+1)/n-.5
      for(let j=0;j<3;j++){
        const m=j/3,r=(j+1)/3
        s.face('ceramic',[p(a,m),p(b,m),p(b,r),p(a,r)],i%3?slate:0x676762,roof)
        s.face('ceramic',[p(a,m,.043),p(a+.26/n,m,.043),p(a+.26/n,r,.043),p(a,r,.043)],0x7c7973,roof)
      }
      s.face('stone',[p(a,1),p(b,1),p(b,1,-.19),p(a,1,-.19)],dark,roof)
    }
    for(const k of [-.497,.497])s.face('stone',[p(k,0),p(k,0,-rise),p(k,1)],brick)
    if(dir===t){
      const q=z+t*d*.5,N=Math.max(2,Math.round(w/3.41)),span=w/N
      s.block('ceramic',x,q+t*.31,h-.47,w+.23,.54,.31,wood)
      for(let i=0;i<N;i++){
        const X=x-w*.5+span*(i+.5),door=i===Math.floor(N*.55)
        s.block('ceramic',X-span*.46,q+t*.18,.28,.23,.32,h-.49,red)
        s.block('stone',X,q+t*.11,.25,span-.29,.25,door?.14:1.13,brick)
        if(door){
          for(const e of [-1,1]){
            s.block('ceramic',X+e*.48,q+t*.21,.34,.91,.19,2.68,red)
            s.block('metal',X+e*.13,q+t*.37,1.49,.08,.084,.29,brass)
          }
          s.block('granite',X,q+t*.36,.18,2.15,.85,.14,light,ground)
        }else{
          const W=span*.72
          s.block('glass',X,q+t*.19,1.38,W,.16,1.62,0xe3ddd5)
          for(let j=-3;j<=3;j++)s.block('ceramic',X+j*W*.16,q+t*.32,1.39,.069,.11,1.64,wood)
          for(const h of [1.41,2.41,2.96])s.block('ceramic',X,q+t*.34,h,W,.12,.069,wood)
        }
      }
    }
  }
  s.block('ceramic',x,z,h+rise,w+1.22,.44,.25,slate,roof)
}

function skylight(s,x,z,w,d,h){
  s.block('concrete',x,z,h,w+.43,d+.45,.62,brick,roof)
  s.block('plain',x,z,h+.63,w,d,.11,0x728087,roof)
  for(let i=-3;i<=3;i++)s.block('metal',x+i*(w-.31)/6,z,h+.75,.14,d,.14,metal,roof)
  for(let j=-2;j<=2;j++)s.block('metal',x,z+j*(d-.27)/4,h+.76,w,.14,.11,metal,roof)
}
function terrace(s){
  for(const [id,h] of [[15,12.72],[250,15.77]]){
    const r=plans[id]
    s.extrude('stone',r,.15,h-.15,0xbfb1a0)
    s.cap('concrete',r,h+.08,0xb0a598)
    for(let i=0;i<r.length;i++){
      const [x,z]=r[i],[X,Z]=r[(i+1)%r.length]
      const w=Math.hypot(x-X,z-Z),n=Math.floor(w/3.83),a=Math.atan2(Z-z,X-x)
      s.block('stone',(x+X)/2,(z+Z)/2,h+.16,w,.36,.54,warm,roof,a)
      for(let j=0;j<n;j++){
        const t=(j+.5)/n,u=x+(X-x)*t,v=z+(Z-z)*t
        for(let y=1.34;y<h-2.46;y+=3.49){
          s.block('glass',u,v,y,2.48,.14,2.07,0xdacabb,'building',a)
          s.block('metal',u,v,y,.068,.19,2.07,metal,'building',a)
          s.block('stone',u,v,y-.27,2.81,.54,.19,light,'building',a)
        }
      }
    }
  }
  skylight(s,-195.62,368.13,13.42,9.51,12.84)
  skylight(s,-124.77,351,10.26,13.14,15.93)
  for(const [x,z,W,D,H] of [[-214.36,368.98,8.24,17.53,12.86],[-183,362.15,7.52,10.16,12.86],
    [-163.61,372.19,16.75,8.77,15.92],[-142.68,364.58,16.44,7.46,15.92],[-124.18,371.34,8.62,19.54,15.92]]){
    s.block('louver',x,z,H,W,D,1.45,metal,roof)
    s.block('plain',x,z,H+1.44,W+.38,D+.31,.16,0xe3dacc,roof)
    for(const y of [-1,1])s.block('metal',x+W*.25*y,z,H+1.64,.14,D,.13,metal,roof)
  }
  for(let i=0;i<8;i++){
    const x=-170.91+i*6.21,z=380.53
    s.block('stone',x,z,15.92,4.98,3.53,.44,brick,roof)
    s.block('plain',x,z,16.38,4.71,3.31,.14,leaf,roof)
  }
}

// The narrow passage has two different wall lines. Keep the middle
// open right through the gate and across the bend to the courtyard.
function market(s){
  const z=390.44
  s.block('paver',-127.83,z,.234,140.66,6.24,0,0xb4a89a,ground)
  for(let i=0;i<3;i++)s.block('granite',-127.78,z+(i-1)*2.51,.25,140.52,.13,0,0x935e49,ground)
  for(const [x,n,d] of [[-174,14,1],[-170,14,-1],[-119,8,-1]]){
    const pz=z+3.56*d
    const count=n*3.56
    s.block('stone',x+count*.5,pz+d*.69,.2,count,1.56,3.76,0x8c8070)
    for(let i=0;i<n;i++){
      const X=x+3.56*(i+.5)
      const col=[red,0x674338,0x654739,0x8b5c43][i%4]
      s.block('ceramic',X-1.67,pz-d*.31,.35,.23,.34,3.41,wood)
      s.block('glass',X,pz-d*.14,.69,2.95,.18,2.25,0xf9edcc)
      for(let j=-3;j<=3;j++)s.block('ceramic',X+j*.44,pz-d*.25,.65,.062,.14,2.28,col)
      for(const y of [.71,2.54,2.85])s.block('ceramic',X,pz-d*.27,y,2.98,.15,.096,wood)
      s.block('anodized',X,pz-d*.29,2.92,3.26,.36,.65,col)
      s.block('lit',X,pz-d*.62,3.45,2.93,.14,.092,0xffdca5)
      s.block('granite',X,pz-d*.14,.23,3.41,.51,.44,slate,ground)
    }
    for(let i=0;i<n*9;i++){
      const X=x+i*3.56/9
      const point=(u,v)=>[X+u*.396,pz+d*(1.31-2.54*v),4.83-1.14*v+.29*v*v]
      s.face('ceramic',[point(0,0),point(1,0),point(1,1),point(0,1)],i%2?0x595754:0x696259,roof)
    }
    s.block('ceramic',x+count*.5,pz-d*1.24,3.79,count,.23,.23,dark,roof)
  }
}
export function buildWfSouthwest(ctx){
  const s=apmShop(ctx)
  terrace(s)
  market(s)
  const trees=[]
  for(const [x,z,w,d,h] of [[-203.28,307.8,13.81,8.33,3.68],[-209.21,335.34,13.72,6.09,3.86],
    [-213.83,429.3,15.85,7.02,3.71],[-173.98,309,10.48,6.07,3.79],
    [-183.49,335.59,30.43,7.1,3.84],[-155.41,333.39,8.66,6.01,3.63],
    [-160.34,400.13,25.02,9.27,4.11],[-160.1,413.83,24.64,8.33,3.93],[-164.17,423.76,15.92,5.24,3.19],
    [-189.55,400.62,16.72,9.68,4.12],[-185.8,417.12,9.01,8.22,3.56],
    [-138.61,426.04,13.83,8.12,3.54],[-137.34,401.53,14.86,8.29,3.61],
    [-137.23,414.76,14.76,6.77,3.56],[-110.93,418.97,20.14,9.68,4.31]]){
    house(s,x,z,w,d,h,brick,z<393?1:-1)
  }
  // The southern strip on #252 is a much shorter back range than the
  // long northern eaves. Leave the wooded eastern end and narrow yard open.
  s.block('paver',-163.94,419.74,.173,16.25,2.79,.049,0xbaad9b,ground)
  for(const id of [231,232,235,249]){
    const h=id===235?3.52:id===249?2.85:5.1
    s.extrude('stone',plans[id],.17,h-.17,brick)
    s.cap('metal',plans[id],h+.08,0x7f7c72)
  }
  for(const [x,z,w,d] of [[-184.08,327.51,39.59,.36],[-180.31,316.56,.39,20.78],[-195.25,317.02,.39,20.33],
    [-151.12,321.59,.39,15.82],[-173.78,416.18,.43,30.32],[-123.72,413.06,.41,34.52]]){
    s.block('stone',x,z,.17,w,d,2.28,brick,wall)
    s.block('ceramic',x,z,2.46,w+.31,d+.36,.22,slate,roof)
  }
  for(const [x,z,h,r] of [[-190,313,9.61,4.76],[-162,309.81,10.64,5.68],[-157.21,321.42,9.92,4.18],
    [-185.75,346.84,8.29,4.7],[-170.14,345.72,9.41,5.22],[-143.68,343.54,9.29,4.84],
    [-114,399.72,9.57,5.59],[-179.47,411.82,10.35,5.1],[-151.24,409.54,7.25,3.76],
    [-127.21,426.64,8.24,4.68]]){
    s.cap('plain',rectangle(x,z,2.24,2.21),.223,0x766554,'green')
    trees.push([...s.world(x,z,.23),h,r,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
