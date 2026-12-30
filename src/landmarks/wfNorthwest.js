import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {northwestPlans as plans} from './wfNorthwestBounds.js'

// North of the department store. Summer and winter 2025 orthophotos
// agree on the drum, the curved band north of it and the parallel roof
// rows across the lane. Parapet height, windows, street awnings, hidden
// service fronts and the material of the curved strip are estimates.
// South return and upper volumes visible in these dated views:
// https://commons.wikimedia.org/wiki/File:Beijing_Wangfujing_Department_Store_(20210601094548).jpg
// https://commons.wikimedia.org/wiki/File:北京市百货大楼-正门.jpg
// https://commons.wikimedia.org/wiki/File:王府井百货.JPG
// https://www.openstreetmap.org/way/258088754
// https://www.openstreetmap.org/way/258088837
// https://www.openstreetmap.org/way/1393470226
const {cos,sin,PI,atan2,hypot}=Math
const roof='roof',ground='ground',building='building'
const dark=0x4f4d49,ash=0x86837e,mortar=0xaca498,stone=0xc7b399,ivory=0xe7d9be
const glass=0x829eaa,metal=0xbebbb1,brass=0xbb925c,slate=0x646368,red=0x883f31
const rect=(x,z,X,Z)=>[[x,z],[X,z],[X,Z],[x,Z]]
const circle=(x,z,r,n=32)=>Array.from({length:n},(_,i)=>[x+r*cos(i*PI*2/n),z+r*sin(i*PI*2/n)])
function storefront(s,[x,z],[X,Z]){
  const L=hypot(X-x,Z-z),a=(X-x)/L,b=(Z-z)/L
  const p=(u,t,h)=>[x+a*u-b*t,z+b*u+a*t,h]
  const box=(m,u,t,h,w,d,H,c,k)=>s.block(m,...p(u,t,h),w,d,H,c,k,atan2(b,a))
  const pane=(m,u,t,h,w,H,c)=>s.band(m,p(u-w/2,t,h),p(u+w/2,t,h),H,c)
  function window(u,t,h,w,H,n=2){
    pane('plain',u,t,h-.09,w+.19,H+.19,dark)
    pane('glass',u,t+.041,h,w,H,0xf6ede5)
    box('stone',u,t+.09,h-.21,w+.44,.47,.15,ivory)
    for(let j=1;j<n;j++)pane('anodized',u+w*(j/n-.5),t+.083,h,.079,H,metal)
    pane('anodized',u,t+.089,h+H*.74,w,.084,metal)
  }
  function shop(u,w,H,awning,colour){
    // Keep a glazed showcase separate from the recessed entrance.
    // OSM node 14233050049 identifies a beverage shop at the western end
    // of the north row. The signs and displays are deliberately unlettered.
    const [X,Z]=p(u,0,0),north=Z< -42,corner=X< -191
    const kiosk=north&&Math.abs(X+178.9)<2.74
    const id=Math.floor(u/w)
    const portal=kiosk||corner&&Math.abs(Z-81)<10.69||(!north&&id%3===1)
    const accent=kiosk?0xbd3334:colour
    const tint=[0xb78358,0xe2c195,0xa77046,0x716e58,0x98654d]
    const door=kiosk?1:portal?0:north?[1,-1,0,1,-1,-1][id%6]:9
    const lit=portal?0xffdfab:north?0xffedcd:0xffe8bd
    const height=H-(north?1.29:1.41)
    box('granite',u,.14,.18,w,.41,.27,dark)
    box('anodized',u,.09,.46,w-.36,.22,H-.51,0x423d39)
    for(let j=-1;j<=1;j++){
      const v=u+j*w*.295,W=w*.268
      const type=(id*7+j+7+(north?0:1))%5
      if(j===door||portal&&!north&&j!==1){
        box('granite',v,.43,.19,W+.19,.96,.14,mortar,ground)
        pane('glass',v,.27,.33,W,height+.11,0xf1f2e3)
        for(const d of [-1,1]){
          box('anodized',v+d*W*.495,.45,.34,.083,.52,height+.19,metal)
          box('metal',v+d*.136,.43,1.05,.036,.11,.96,brass)
        }
        pane('metal',v,.31,.34,.052,height+.11,brass)
        pane('stone',v,.37,.37,W,.17,ash)
        pane('lit',v,.36,2.36,W*.68,.057,lit)
      }else{
        const tone=kiosk?0xeac5a5:tint[type]
        pane('plain',v,.24,.48,W,height,tone)
        box('granite',v,.51,.32,W+.12,.73,.41,portal?ivory:dark)
        if(type===0||type===3||kiosk){
          for(let row=0;row<(kiosk?3:2);row++){
            const y=.85+row*.62
            box('anodized',v,.46,y,W,.39,.063,brass)
            for(let k=-1;k<=1;k++){
              const Y=.22+((row+id+k+5)%4)*.056
              box('ceramic',v+k*W*.26,.45,y+.068,W*.18,.18,Y,kiosk?0xf7e4ce:[red,dark,ivory][(row+k+1)%3])
            }
          }
          pane('lit',v,.32,height-.25,W*.8,.46,lit)
        }else{
          const offset=type===1?-.14:.14
          pane('lit',v,.32,.98,W*.78,height-.94,lit)
          pane('plain',v+W*offset,.36,1.3,W*.42,height-1.42,type===1?0x955a47:0x527269)
          pane('plain',v-W*offset,.39,1.05,W*.19,height-1.16,tone)
          pane('anodized',v,.46,1.16,W*.58,.045,brass)
        }
        pane('displayGlass',v,.73,.72,W,height-.17,0x78a1b7)
        for(const d of [-1,1])box('anodized',v+d*W*.512,.67,.55,.074,.25,height-.11,portal?brass:metal)
      }
      box('anodized',v,.64,height+.43,W+.17,.34,.13,metal)
      box('lit',v,.61,height+.37,W-.14,.21,.053,lit)
    }
    box('stone',u-w/2,.32,.21,.51,1.15,H-.18,ivory)
    box('anodized',u,.43,H-.77,w-.49,1.01,.82,accent)
    if(kiosk||north&&id%3===2){
      box('anodized',u,.97,H-.73,w-.86,.14,.68,kiosk?0xca393c:0x665044)
      box('lit',u,1.05,H-.65,w-.98,.066,.039,lit)
    }else if(portal){
      for(let k=-8;k<=8;k++)box('metal',u+k*w*.049,.96,H-.72,.062,.086,.61,brass)
    }
    box('lit',u,.977,H-.17,w-.68,.09,.064,lit)
    if(!awning&&!kiosk)return
    const r=w*.49,L=kiosk?1.97:north?2.14:2.46
    s.face('ceramic',[p(u-r,.82,H-.08),p(u+r,.82,H-.08),
      p(u+r,L,H-.54),p(u-r,L,H-.54)],accent)
    box('anodized',u,L,H-.79,w*.98,.16,.29,accent)
    for(const d of [-1,1])box('metal',u+r*d*.89,(L+.82)/2,H-.72,.08,L-.75,.09,brass)
  }
  return {box,pane,window,L,shop}
}

function plant(s,x,z,y,n,m){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const X=x+i*3.13,Z=z+j*3.64
    s.block('louver',X,Z,y,2.74,3.13,1.43,ash,roof)
    s.block('metal',X,Z,y+1.43,2.84,3.26,.12,metal,roof)
    s.cap('plain',circle(X,Z,1.19,12),y+1.58,dark)
    for(let k=-2;k<=2;k++)s.block('metal',X+.35*k,Z,y+1.61,.061,1.89,.02,metal,roof)
  }
}

function drum(s,x,z,h){
  const R=12.64
  s.extrude('stone',circle(x,z,R+1.48,64),h,.92,ivory,roof)
  s.extrude('anodized',circle(x,z,R+.48,64),h+.92,.85,dark,roof)
  const p=(i,j,offset=0)=>{
    const a=i*PI/20,r=R*j/7
    return [x+r*cos(a),z+r*sin(a),h+1.79+3.48*(1-(j/7)**2)+offset]
  }
  for(let i=0;i<40;i++)for(let j=1;j<7;j++){
    const d=j+1
    s.face('plain',[p(i,j),p(i,d),p(i+1,d),p(i+1,j)],(i+j)%3?0x637f8b:0x748f96,roof)
    s.face('anodized',[p(i,j,.067),p(i,d,.067),p(i+.093,d,.067),p(i+.093,j,.067)],0xb5b6ae,roof)
    s.face('anodized',[p(i,d,.06),p(i+1,d,.06),p(i+1,d-.071,.06),p(i,d-.071,.06)],metal,roof)
  }
  s.extrude('metal',circle(x,z,1.94),h+5.15,.28,metal,roof)
  // Sinuous strip between the north wall and the circular skylight.
  const at=(i,d,y)=>{
    const u=i/40
    return [x-25.67+46.92*u,z-17.37+3.15*sin(2.4*PI*u)-1.98*u+d,y]
  }
  for(let i=0;i<40;i++){
    const a=h+.71
    s.face('plain',[at(i,-2.64,a),at(i,2.64,a),at(i+1,2.64,a),at(i+1,-2.64,a)],0x8b925f,roof)
    for(const d of [-2.64,2.64]){
      s.band('stone',at(i,d,h+.08),at(i+1,d,h+.08),.74,ivory,roof)
      s.face('stone',[at(i,d-.21,a+.12),at(i+1,d-.21,a+.12),
        at(i+1,d+.21,a+.12),at(i,d+.21,a+.12)],stone,roof)
    }
  }
}
function halls(s){
  const h=22.18
  for(const [id,H] of [[183,h],[190,19.69]]){
    const r=plans[id]
    s.extrude('stone',r,.1,H-.1,id===183?0xd1bda3:0xb49982)
    s.cap('concrete',r,H+.03,id===183?0xcfc3ae:0xb0aaa1)
    for(let i=0;i<4;i++){
      const f=storefront(s,r[i],r[(i+1)%4]),{L,box,window,pane}=f
      const n=Math.round(L/(id===183?5.12:4.04)),w=L/n
      for(let j=0;j<n;j++){
        const u=(j+.5)*w
        if(id===183&&i<2){
          f.shop(u,w,5.26,j%3===1,[0x794137,0x916142,0x644237,0x444941][j%4])
          if(i===1&&j>=3&&j<=6){
            pane('glass',u,.18,5.62,w,13.73,0xeeeadd)
            for(let k=-1;k<=1;k++)box('metal',u+k*w*.31,.36,5.68,.12,.46,13.82,brass)
            for(let k=1;k<9;k++)pane('metal',u,.28,5.67+k*1.57,w,.11,metal)
          }else{
            for(let k=0;k<4;k++)window(u,.12,6.03+k*3.58,2.94,2.32,3)
          }
        }else{
          pane('plain',u,.09,.24,w,4.69,0x887b6e)
          pane(j%4?'glass':'louver',u,.13,.61,w-.51,3.95,j%4?0xeeeadd:ash)
          for(let k=0;k<4;k++)window(u,.09,5.34+k*3.48,w*.64,2.19)
        }
        if(j%2===0)box('stone',j*w,.34,.34,.62,1.08,H-1.08,stone)
      }
      for(const y of [5.09,H-1.97,H-.53])box('stone',L/2,.29,y,L+.42,1.26,.36,ivory)
      box('granite',L/2,-.13,H,L,.48,.71,mortar,roof)
      box('anodized',L/2,-.13,H+.71,L+.16,.62,.116,metal,roof)
      if(i===1&&id===183){
        box('metal',L/2,2.07,4.71,21.29,5.63,.37,brass)
        for(let k=-4;k<=4;k++)box('lit',L/2+k*2.28,4.46,4.54,1.49,.17,.15,0xffe2b7)
        for(let k=0;k<5;k++)box('granite',L/2,1.32+.36*k,.21,21.94,.39,.071*(5-k),stone,ground)
      }
    }
  }
  drum(s,-156.07,83.17,h+.08)
  for(const [x,z,w,d] of [[-187,62,9.86,8.71],[-169,61.51,11.92,8.23],[-134,62,9.62,9.35],
    [-188,98.27,9.42,9.84],[-177.47,100,9.72,9.68],[-134,99,9.81,11.86],[-155.71,101.96,8.77,7.3]]){
    s.block('louver',x,z,h+.09,w,d,2.42,ash,roof)
    s.block('concrete',x,z,h+2.51,w+.36,d+.34,.19,0xb1a79b,roof)
  }
  plant(s,-190,74,h+.19,2,5)
  plant(s,-138,76,h+.25,3,5)
  // The south row is continuous with the old department store, and
  // shares its five-storey datum. The plant yard is behind this return.
  const apron=[[-187.4,151.96],[-187.4,166.57],[-124.5,167.69],[-124,152.07]]
  s.extrude('stone',apron,.12,18.52,0xb17c68)
  s.cap('concrete',apron,18.68,0xa98876)
  for(const i of [0,1]){
    const f=storefront(s,apron[i],apron[i+1])
    const n=i===1?10:2,w=f.L/n
    for(let j=0;j<n;j++){
      const u=(j+.5)*w
      f.shop(u,w,4.32,false,0x463b36)
      f.box('stone',w*j,.26,.21,.49,.66,18.28,0xc9947d)
      for(let k=0;k<4;k++)for(const d of [-1,0,1]){
        const v=u+d*w*.263,y=5.32+3.3*k
        f.pane('plain',v,.105,y-.1,1.42,2.44,0x80584e)
        f.pane('glass',v,.17,y,1.26,2.21,0xe7ede3)
        f.pane('metal',v,.19,y+1.51,1.35,.07,metal)
      }
    }
    for(const y of [4.31,5.01,17.78,18.37])f.box('stone',f.L/2,.37,y,f.L,.95,.26,0xd0997f)
    f.box('anodized',f.L/2,1.09,4.36,f.L,2.44,.15,dark)
  }
  for(const [x,z,w,d] of [[-174,138,13.36,21.58],[-143.5,132,16.41,17.27],[-156,146,33.81,7.59]]){
    s.block('anodized',x,z,19.75,w,d,1.7,ash,roof)
    s.block('concrete',x,z,21.45,w+.26,d+.22,.21,0xd6cec4,roof)
  }
  plant(s,-164.8,123.96,19.79,4,5)
  plant(s,-167.1,144.21,21.68,8,2)
  plant(s,-178,131,21.68,3,4)
  // The narrow centre is partly split into utility strips in gardens7.
  // The top projects above the clock's lower neighbours in the 2021 view.
  // Its exact western extent is uncertain because of the roof offset.
  const central=[[-95.29,54.08],[-126.34,54.08],[-126.34,112.16],[-95.29,112.16]]
  s.extrude('stone',central,.12,33.15,0xc48970)
  s.cap('concrete',central,33.31,0x9f9b94)
  for(let i=0;i<4;i++){
    const f=storefront(s,central[i],central[(i+1)%4]),n=i%2?12:7,w=f.L/n
    for(let j=0;j<n;j++){
      const u=(j+.5)*w
      if(i%2===0)f.shop(u,w,5.08,false,dark)
      for(let k=i%2?4:0;k<7;k++){
        const y=6.14+3.81*k
        f.pane('plain',u,.11,y-.19,w-.73,2.49,0x8f6154)
        for(const e of [-1,1])f.pane('glass',u+e*w*.188,.18,y,w*.33,2.14,0xc3e3d1)
        f.pane('metal',u,.21,y+1.61,w-.82,.071,metal)
      }
      f.box('stone',j*w,.28,5.52,.48,.75,27.2,0xd59b80)
    }
    for(const y of [5.21,19.84,30.94,32.57,33.12])f.box('stone',f.L/2,.34,y,f.L+.51,1.14,.32,0xd49b7e)
  }
  for(const z of [60.01,106.21]){
    s.block('stone',-109.8,z,33.36,24.47,9.88,1.93,0xb77f69,roof)
    for(let i=-4;i<=4;i++)s.block('plain',-109.8+i*2.62,z,33.85,1.52,10.03,1.14,0x44635c,roof)
    s.block('ceramic',-109.8,z,35.29,26.54,11.58,.57,0x425c52,roof)
  }
  plant(s,-120.65,69.51,33.39,4,8)
  s.block('louver',-101.74,80.27,33.41,7.71,26.59,3.32,ash,roof)
  for(const id of [187,188,189]){
    const r=plans[id]
    s.extrude('stone',r,.16,5.31,mortar)
    s.cap('metal',r,5.51,0xa19d94)
    const f=storefront(s,r[0],r[1]),n=Math.max(1,Math.round(f.L/3.81))
    for(let j=0;j<n;j++)f.window(f.L*(j+.5)/n,.14,1,f.L/n*.63,2.61)
  }
}

function courtyard(s,ctx){
  s.cap('paver',rect(-195,-60,-121,40),.167,0xa19c8d,ground)
  s.cap('paver',rect(-121,-23,-101,36),.17,0xb3afa0,ground)
  const trees=[]
  function house(x,z,w,d,h,c,spin=0){
    const p=(u,v,y)=>[x+u*cos(spin)-v*sin(spin),z+v*cos(spin)+u*sin(spin),y]
    s.block('stone',x,z,.16,w,d,h-.16,0x968b80,building,spin)
    for(const k of [-1,1]){
      const a=p(-w*k*.5,k*d*.5,0),b=p(w*k*.5,k*d*.5,0)
      const f=storefront(s,a,b),n=Math.max(2,Math.round(w/3.68))
      for(let j=0;j<n;j++){
        const u=(j+.5)*w/n
        if(j===Math.floor(n/2)){
          f.box('ceramic',u,.13,.22,1.86,.41,2.74,0x603e32)
          f.box('granite',u,.39,.23,2.09,.71,.14,stone)
          for(const t of [-1,1])f.box('ceramic',u+t*.48,.38,.43,.83,.14,2.39,red)
        }else f.window(u,.16,1.09,w/n*.54,1.58,3)
      }
      const rise=d*.24,point=(u,v,y=0)=>p(u*(w+.98),k*(d*.5+.54)*v,h+rise*(1-v)+y)
      s.face('ceramic',[point(-.5,0),point(-.5,1),point(.5,1),point(.5,0)],c,roof)
      s.face('plain',[point(-.5,1),point(.5,1),point(.5,1,-.21),point(-.5,1,-.21)],dark,roof)
      const count=Math.ceil(w/.36)
      for(let j=0;j<count;j++){
        const u=j/count-.5
        s.face('anodized',[point(u,0,.039),point(u,1,.039),point(u+.28/count,1,.039),point(u+.28/count,0,.039)],0x787776,roof)
      }
      for(const d of [-.49,.49])s.face('stone',[point(d,0),point(d,1),point(d,0,-rise)],ash)
    }
    s.block('ceramic',x,z,h+d*.24,w+1.12,.39,.22,dark,roof,spin)
  }
  // Separate ridge lines visible in both images instead of extending the
  // 19 m block through the planted courts.
  for(const [x,z,w,d,h,c,a] of [
    [-187.16,-27.1,31.72,8.87,4.39,ash,PI/2],
    [-162.38,-35.85,22.41,8.51,4.14,slate],[-134,-33.7,17.39,9.98,4.6,0x796e63],
    [-159.18,-15.38,23.83,8.28,4.7,0x846d60],[-135.72,-11.64,18.78,8.71,4.14,slate],
    [-184.16,15.81,22.12,9.5,4.38,0x72665f,PI/2],[-169.48,10.45,15.18,8.76,3.6,0x5c7891],
    [-154.24,10.77,13.33,8.37,3.87,0x6c7476],[-188.01,32.62,11.13,7.71,4.15,0x697c97],
    [-135.09,27.42,19.08,7.56,3.77,slate],[-112.64,25.73,17.68,8.19,3.76,ash],
    // A second short roof is clearer in the leaf-off tile under the
    // canopy east of the paired blue and grey sheds, OSM 584628745.
    [-137.35,14.24,13.51,6.01,3.68,0x79756b],
    [-173.83,-4.09,16.46,5.83,3.39,0x906a58],
    [-135.72,-2.12,15.35,5.27,3.44,slate]
  ])house(x,z,w,d,h,c,a)
  const shops=[[-120.71,-60.18],[-185.94,-59.93],[-191.97,-58.62],[-195.34,-54.93],
    [-194.96,-44.61],[-120.93,-44.81]]
  s.extrude('stone',shops,.16,8.39,0xc8bba9)
  s.cap('concrete',shops,8.61,0x8c8883)
  const f=storefront(s,shops[0],shops[1]),w=f.L/12
  for(let j=0;j<12;j++){
    const u=(j+.5)*w
    f.shop(u,w,4.29,j%4===0,[0x392f2b,0x844233,0x643f32,0x464b42][j%4])
    f.window(u,.11,5.03,w-.84,2.43,3)
  }
  f.box('stone',f.L/2,.28,8.31,f.L,.87,.48,ivory)
  for(const x of [-183,-162,-137]){
    s.block('louver',x,-51.72,8.69,14.31,8.54,1.65,ash,roof)
    s.block('metal',x,-51.72,10.34,14.56,8.83,.17,0xbdbaac,roof)
    for(const d of [-1,1]){
      s.block('louver',x+3.25*d,-51.72,10.51,4.45,5.89,.28,dark,roof)
      for(let k=-3;k<=3;k++)s.block('metal',x+3.25*d+.56*k,-51.72,10.8,.084,5.75,.084,metal,roof)
    }
  }
  for(const z of [-23.61,3.47,22.54]){
    s.block('stone',-152.49,z,.2,29.49,.47,2.67,ash,'wall')
    s.block('ceramic',-152.49,z,2.87,29.83,.72,.19,slate,roof)
  }
  // #89 is a planted corner beside the small blue roof. The source
  // outline reaches into the road and has no distinct ridge in either season.
  s.cap('plain',plans[89],.18,0x78845d,'green')
  trees.push([...s.world(-197.05,32.57,.18),8.33,3.24,'broadleaf'])
  for(const [x,z,w,d] of [[-171.67,18.51,11.6,3.47],[-157.4,18.66,11.33,3.15],
      [-130.12,21.68,13.31,1.46],[-117.94,31.69,8.61,1.31]]){
    s.block('paver',x,z,.19,w,d,.07,0x9f9887,ground)
    s.block('stone',x,z+d*.43,.26,w,.23,1.86,ash,'wall')
    s.block('ceramic',x,z+d*.43,2.12,w+.13,.48,.15,slate,roof)
  }
  // Low street wall, with openings for both lanes.
  for(const [z,d] of [[-33.77,39.28],[12.56,27.64]])s.block('stone',-193.71,z,.23,.72,d,2.9,ash,'wall')
  for(const [x,z,h,r] of [[-170,-24.56,10.71,4.9],[-148,-27.21,11.47,5.59],[-150,-3.81,10.2,4.31],
    [-163,27.21,11.21,5.82],[-147,34.38,8.63,4.85],[-132,12.82,11.62,5.23],
    [-122,-1.45,10.31,5.72],[-109,-13.72,12.43,5.56],[-103.31,5.01,9.99,4.71],[-118,32.78,8.62,4.64]]){
    s.cap('plain',circle(x,z,r*.58,12),.23,0x787c52,'green')
    trees.push([...s.world(x,z,.23),h,r,'broadleaf'])
  }
  ctx.trees(trees)
}

export function buildWfNorthwest(ctx){
  const s=apmShop(ctx)
  s.material('displayGlass',new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,
    roughness:.18,metalness:.17,opacity:.3,transparent:true,depthWrite:false}))
  halls(s)
  courtyard(s,ctx)
  s.finish()
}
