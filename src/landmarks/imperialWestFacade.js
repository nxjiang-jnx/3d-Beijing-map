// South elevation and side tracery from the 2019, 2023 and 2025 photographs.
// https://commons.wikimedia.org/wiki/File:西什库教堂2019.jpg
// https://commons.wikimedia.org/wiki/File:北京西什库教堂外部2023.3_(1).jpg
// https://commons.wikimedia.org/wiki/File:Church_of_the_Saviour,_Beijing_03.2025.jpg
// https://commons.wikimedia.org/wiki/File:Xishikupic1.jpg
// Nominal 16.5 m and 31 m heights: https://zh.wikipedia.org/wiki/西什库天主堂#建筑
// Details below are photo-scaled estimates. No interior geometry.
const stone=0xeee7d9,ivory=0xfffaf0,dark=0x474441,grey=0xb1a79a
const brick=0x94877b,ash=0x786e68,red=0x822e28,oak=0x602e26
const both=[-1,1],pi=Math.PI

// Pointed lancet composed of two circular arcs. Each successive band
// steps outward from the glass or timber and returns at the inner edge.
function lancet(w,x,d,z,spring,r,rise,fill,bands,N=9){
  const {at,face,box}=w
  const shape=(side,j,h,t)=>{
    if(j<0)return at(x+side*(r+h),t,z)
    const a=j*pi/(3*N)
    return at(x+side*(r+h)*(2*Math.cos(a)-1),t,spring+(rise+h*1.46)*Math.sin(a)*1.15470054)
  }
  if(fill){
    const mid=at(x,d,spring)
    face('glass',fill,at(x-r,d,z),at(x+r,d,z),at(x+r,d,spring),at(x-r,d,spring))
    for(const s of both)for(let j=0;j<N;j++)
      face('glass',fill,mid,shape(s,j,0,d),shape(s,j+1,0,d))
  }
  let h=0,t=d
  for(const [b,depth,col] of bands){
    for(const s of both){
      for(let j=-1;j<N;j++){
        const a=shape(s,j,h,depth),c=shape(s,j+1,h,depth)
        face('stone',col,a,c,shape(s,j+1,h+b,depth),shape(s,j,h+b,depth))
        if(t!==depth)face('stone',grey,shape(s,j,h,t),shape(s,j+1,h,t),c,a)
      }
      if(b>.09)box('stone',col,x+s*(r+h+b*.5),depth,spring,b+.052,.13,.116)
    }
    t=depth
    h+=b
  }
}

function dial(w,x,d,z,r,inner,col,N=32){
  const p=(i,R)=>w.at(x+R*Math.cos(2*pi*i/N),d,z+R*Math.sin(2*pi*i/N))
  for(let j=0;j<N;j++){
    if(inner)w.face('stone',col,p(j,r),p(j+1,r),p(j+1,inner),p(j,inner))
    else w.face('stone',col,w.at(x,d,z),p(j,r),p(j+1,r))
  }
}

function rose(w){
  const {at,rod}=w,z=11.35
  dial(w,0,.052,z,2.03,0,0x2b3439,48)
  for(const [d,r,R,c] of [[.10,2.18,2.04,ash],[.16,2.05,1.89,stone],
    [.22,1.91,1.75,ivory],[.17,1.76,1.58,grey],[.14,1.59,1.36,stone],[.24,.43,0,stone]])
    dial(w,0,d,z,r,R,c,48)
  for(let j=0;j<8;j++){
    const a=j*pi/4
    const p=(u,v)=>at(u*Math.cos(a)-v*Math.sin(a),.2,z+u*Math.sin(a)+v*Math.cos(a))
    rod('stone',ivory,p(.28,0),p(1.38,0),.096,8)
    for(const s of both){
      rod('stone',stone,p(.56,0),p(.87,s*.28),.082,6)
      rod('stone',stone,p(1.08,s*.28),p(1.31,0),.095,6)
    }
  }
  for(const s of both)for(const t of both)for(const [x,h] of [[2.28,1.86],[1.91,2.02],[2.14,1.55]]){
    dial(w,x*s,.13,z+t*h,.23,0,stone,12)
    dial(w,x*s,.14,z+t*h,.18,.14,grey,12)
  }
}

function gable(w,x,d,y,r,h,c,teeth){
  const {at,face,rod}=w
  const apex=at(x,d,y+h)
  face('stone',c,at(x-r,d,y),at(x+r,d,y),apex)
  for(const s of both){
    const end=at(x+s*r,d,y)
    rod('stone',stone,end,apex,.136)
    rod('stone',ivory,at(x+s*(r-.19),d+.03,y),at(x,d+.03,y+h-.32),.057)
    for(let j=1;j<teeth;j++){
      const t=j/teeth,u=x+s*r*(1-t),z=y+t*h
      rod('stone',stone,at(u,d,z),at(u+.195*s,d,z+.12),.085)
    }
  }
}

function figure(m,x,n,z,c,scale){
  const p=(u,v,h)=>[x+u*scale,n+v*scale,z+h*scale]
  m.post('stone',c,x,n,z,.59*scale,.165*scale,.097*scale)
  m.post('stone',c,x,n,z+.59*scale,.133*scale,.096*scale,.144*scale)
  m.post('stone',c,x,n,z+.723*scale,.055*scale,.144*scale,.051*scale)
  m.post('stone',c,x,n,z+.778*scale,.151*scale,.068*scale,.084*scale)
  m.post('stone',c,x,n,z+.929*scale,.051*scale,.084*scale,.026*scale)
  for(const s of both){
    const joint=p(s*.178,-.04,s<0?.69:.524)
    m.rod('stone',c,p(s*.099,0,.698),joint,scale*.059)
    m.rod('stone',c,joint,p(s*.14,-.125,s<0?.96:.39),scale*.039)
    m.rod('stone',c,p(s*.066,-.129,.048),p(s*.036,-.082,.58),scale*.024)
  }
}

function door(m,x,center){
  const w=m.wall(),{at,box,rod}=w
  const a=center?1.02:.74,depth=.24
  lancet(w,x,depth,0,2.72,a,center?1.63:1.37,red,[
    [.1,.36,oak],[.15,.51,stone],[.09,.59,grey],[.17,.72,ivory],
    [.07,.78,ash],[.19,.86,stone],[.13,.91,ivory]
  ],14)
  for(const s of both){
    for(let i=0;i<3;i++)m.post('stone',stone,x+s*(a+.21+i*.277),-.53-i*.168,0,
      2.77,.116,.116,9)
    for(let j=0;j<3;j++){
      box('metal',oak,x+s*a*.47,.26,.19+j*.77,a*.85,.048,.62)
      box('metal',red,x+s*a*.47,.29,.24+j*.77,a*.74,.042,.52)
    }
  }
  box('metal',oak,x,.27,0,.045,.06,2.76)
  box('stone',ash,x,.35,2.55,2*a,.16,.17)
  const y=2.77,r=a+1.23,h=center?6.04:5.1
  for(const s of both){
    const top=at(x,.7,y+h),knee=at(x+s*r,.7,y)
    w.face('brick',brick,knee,top,at(x,.7,y+h-.73),at(x+s*(r-.31),.7,y))
    rod('stone',stone,knee,top,.155,6)
    rod('stone',grey,at(x+s*(r-.26),.79,y),at(x,.79,y+h-.55),.065)
    for(let i=1;i<12;i++){
      const u=x+r*s*i/12,H=y+h*(1-i/12)
      rod('stone',ivory,at(u,.71,H),at(u+s*.18,.73,H+.11),.092)
    }
  }
  box('stone',ivory,x,.7,y+h-.08,.19,.26,.84)
  box('stone',ivory,x,.7,y+h+.28,.71,.26,.17)
  dial(w,x,.73,y+h-1.37,.16,0,stone)
}

function pinnacle(m,x,n,y,h,r){
  const k=h/3
  m.post('brick',brick,x,n,y,h,r,.027)
  for(let j=0;j<8;j++){
    const t=(j+.52)/8
    m.post('stone',j%2?stone:grey,x,n,y+t*h,k*.12,r*(1-t)+.112*k,r*(1-t)+.04*k)
  }
}

// The double doors and two rows of external bell louvres are also
// visible in the oblique shot Xishikupic1. The north return above the
// crossing roof is less well documented.
function towerSide(m,sign,u){
  const w=m.wall(sign*9.43,2.94,sign*pi/2)
  for(const y of [2.7,7.55,13.95,20.5,21.4])
    w.box('stone',grey,0,.06,y,6.18,.34,.14)
  for(const side of both){
    w.box('brick',brick,side*2.55,.06,0,.87,.62,21.48)
    for(const base of [3,8.3,14.93])
      lancet(w,side*.62,.114,base,base+(base<5?2.34:2.75),.443,.91,oak,
        [[.074,.193,grey],[.11,.276,stone]])
    for(const y of [8.32,14.95])
      for(let j=0;j<16;j++)w.box('metal',0x934e3f,side*.62,.152,y+j*.165,.87,.123,.073)
  }
  dial(w,0,.214,12.67,.62,.437,grey,20)
  for(const y of [6.79,13.07,19.69]){
    for(const side of both)w.rod('stone',grey,w.at(side*1.74,.31,y-1.63),w.at(0,.31,y+.38),.123)
  }
  // Cap the tower behind the front gable, keeping the four corner
  // pinnacles free of it.
  for(const side of both){
    m.face('roof',ash,[u+side*2.2,-.1,21.55],[u,0,25.76],[u,5.1,23.1],[u+side*2.2,5.9,21.55])
  }
  m.face('roof',grey,[u-2.2,5.9,21.55],[u+2.2,5.9,21.55],[u,5.1,23.1])
}

export function facade(m){
  const w=m.wall(),{at,box}=w
  box('brick',brick,0,-.21,0,18.84,.42,16.6)
  box('stone',stone,0,.1,0,19.08,.24,1.27)
  for(const y of [1.27,2.62,7.61,13.93,14.24,16.51]){
    const span=y===16.51?6.1:18.96
    box('stone',y===14.24?ivory:grey,0,.165,y,span,.26,.128)
  }
  for(let j=-21;j<=21;j++)lancet(w,j*.43,.18,6.84,7.25,.157,.27,ash,[[.06,.24,stone]],4)
  gable(w,0,.18,16.59,3.1,5.42,ivory,14)
  gable(w,0,.24,17.57,.77,1.36,grey,0)
  box('stone',stone,0,.14,14.73,4.2,.18,1.43)
  box('stone',grey,0,.245,14.85,3.9,.08,1.18)
  box('stone',ivory,0,.292,14.95,3.73,.05,.97)
  rose(w)
  const gold=0xc69232
  figure(m,0,-.17,22.07,gold,1.1)
  m.rod('metal',gold,[-.28,-.19,22.8],[-.63,-.19,23.7],.047)
  for(const x of [-5.95,0,5.95])door(m,x,!x)
  for(const s of both){
    const u=s*5.96
    towerSide(m,s,u)
    box('brick',brick,u,-3,0,6.56,6.1,21.4)
    box('roof',ash,u,-3,21.4,6.76,6.26,.15)
    for(const z of [1.27,2.6,7.6,13.93,14.24,20.55,21.42])
      box('stone',z===20.55?ash:stone,u,.11,z,6.59,.36,.125)
    for(let j=-4;j<=4;j++)lancet(w,u+j*.446,.21,20.72,21.16,.142,.22,ivory,[[.058,.26,grey]],4)
    for(const yy of [8.25,14.95]){
      for(let i=-1;i<=1;i++){
        const x=u+i*.972
        lancet(w,x,.13,yy,yy+2.56,.342,.69,oak,[[.082,.22,stone],[.06,.29,ivory]])
        for(let j=0;j<16;j++)box('metal',0x98554a,x,.168,yy+.156*j,.64,.096,.078)
        for(const k of both){
          w.rod('stone',ivory,at(x+.46*k,.24,yy+2.64),at(x,.24,yy+3.96),.074)
          box('stone',stone,x+.451*k,.19,yy+2.54,.107,.19,1.02)
        }
      }
    }
    gable(w,u,.26,21.57,2.29,4.27,ivory,12)
    gable(w,u,.31,21.97,1.33,2.63,0xb5a592,0)
    figure(m,u,-.23,25.89,gold,1.59)
    for(const side of both){
      const x=u+side*2.65
      for(const n of [-.15,5.68]){
        box('brick',brick,x,-n,0,1.13,1.06,21.64)
        box('stone',grey,x,-n,21.51,1.26,1.21,.21)
        m.post('brick',brick,x,n,21.72,4.75,.59,.48)
        pinnacle(m,x,n,26.47,3.11,.5)
        for(const r of both)m.post('stone',stone,x+r*.426,n-.23,21.74,4.24,.082,.062)
      }
      lancet(w,x,.719,21.84,23.97,.289,.88,grey,[[.063,.771,stone],[.055,.813,ivory]])
      for(const r of both){
        w.rod('stone',ivory,at(x+.37*r,.79,23.69),at(x,.79,25.64),.064)
        m.post('stone',stone,x+.341*r,-.781,3.08,2.12,.077)
      }
      for(const z of [2.58,7.55,13.96,20.42]){
        box('stone',stone,x,.3,z,1.36,1.1,.148)
      }
      for(const z of [8.22,14.93])lancet(w,x,.703,z,z+2.29,.235,.76,grey,[[.11,.79,stone]])
      lancet(w,x,.74,2.95,5.45,.346,1.05,dark,[[.123,.96,ivory]])
      box('stone',ivory,x,.91,2.74,.74,.6,.46)
      figure(m,x,-.97,3.15,stone,1.79)
      for(const a of both)w.rod('stone',ivory,at(x+a*.51,1.04,5.34),at(x,1.04,7.69),.082)
      pinnacle(m,x,-.76,7.51,2.71,.25)
    }
  }
}

function sideWindow(w,x,y,s){
  const {box,at,rod}=w
  const d=.057,r=s*.48
  lancet(w,x,d,y,y+6.48,r,2.52,0x33383a,[[.14,.182,grey],[.09,.25,stone]])
  for(const sign of both){
    const a=x+sign*r*.47
    lancet(w,a,.102,y,y+5.66,r*.4,1.04,0x444849,[[.105,.22,grey]])
    for(let j=0;j<12;j++){
      box('metal',j%2?0x564443:0x656966,a,.142,y+j*.463,r*.77,.05,.093)
      box('glass',[0x605c60,0x5c5160,0x655242,0x4c5964][j%4],a,.122,y+j*.463+.073,r*.716,.028,.347)
    }
    rod('stone',grey,at(x+sign*(r+.45),.23,y+6.47),at(x,.23,y+9.96),.142)
  }
  dial(w,x,.192,y+7.36,.61,.435,grey,18)
  box('stone',grey,x,.153,y-.2,2*r+.72,.58,.22)
}

export function chapel(m){
  // Nave and two polygonal transepts. June and December Beijing-3 both
  // show a continuous cross ridge and three clipped apses, with no dome.
  const eave=15.08,peak=19.13
  const outline=[[-9.4,.1],[9.4,.1],[9.4,30.9],[14.4,31.1],[18.65,35.78],[18.65,42.7],
    [14.36,47.6],[8.1,47.64],[7.69,57.4],[3.18,62.76],[-3.02,62.97],[-9.1,58.06],
    [-9.08,47.5],[-14.56,47.69],[-19.25,42.98],[-19.57,36.59],[-14.7,31.67],[-9.4,31.67]]
  const ridge=[[0,0],[0,39.3],[11.15,39.3],[-.44,54.25],[-11.6,39.3]]
  const idx=[0,0,1,2,2,2,2,1,3,3,3,3,1,4,4,4,4,1]
  const ridgeAt=i=>[...ridge[idx[i]],peak]
  for(let i=1;i<outline.length;i++){
    const a=outline[i],j=(i+1)%outline.length,b=outline[j]
    const dx=b[0]-a[0],dn=b[1]-a[1],length=Math.hypot(dx,dn)
    const w=m.wall(a[0],a[1],Math.atan2(dn,dx)),{box,at}=w
    box('brick',0x998471,length/2,-.18,0,length,.36,eave)
    box('stone',grey,length/2,.05,-.03,length,.44,1.27)
    for(const z of [2.7,13.92,14.83])box('brick',ash,length/2,.08,z,length,.56,.21)
    const bays=Math.max(1,Math.round(length/5.8)),step=length/bays
    for(let l=0;l<bays;l++){
      const x=step*(l+.5)
      if((i===1&&x<6)||(i===17&&x>length-6))continue
      sideWindow(w,x,3.06,Math.min(3.29,step*.59))
      box('brick',brick,step*l,.28,0,.96,.86,14.88)
      box('stone',grey,step*l,.36,2.67,1.19,1.18,.33)
      const [X,N]=at(step*l,.38)
      pinnacle(m,X,N,14.89,1.66,.363)
      for(let q=0;q<9;q++)lancet(w,x+(q-4)*.398,.254,14.13,14.47,.133,.25,ash,[[.048,.32,grey]],3)
    }
    const edge=[...a,eave],end=[...b,eave]
    m.face('roof',i%3?0xb99a78:0xc0a07c,edge,end,ridgeAt(j),...(idx[i]===idx[j]?[]:[ridgeAt(i)]))
    const seams=Math.ceil(length/.91)
    for(let l=1;l<seams;l++){
      const t=l/seams
      const point=(p,q)=>p.map((v,k)=>v+t*(q[k]-v))
      m.rod('roof',0xa98b69,point(edge,end),point(ridgeAt(i),ridgeAt(j)),.027,4)
    }
    if(idx[i]!==idx[j])m.rod('roof',0x987756,ridgeAt(i),ridgeAt(j),.18)
    m.rod('roof',0xad8665,edge,ridgeAt(i),.096)
  }
  m.face('roof',ash,[-9.4,.1,eave],[9.4,.1,eave],ridgeAt(0))
  // Two-step projection on the east is visible on the OSM footprint.
  m.wall().box('brick',brick,10.76,-23.75,0,3,14.78,3.13)
  m.wall().box('roof',ash,10.76,-23.75,3.13,3.16,14.92,.18)
}
