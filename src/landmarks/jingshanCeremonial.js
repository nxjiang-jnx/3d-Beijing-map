import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {glyph} from './palaceChangyin.js'
import {oval,tube} from './palaceInnerCourts.js'
import {balustrade} from './palaceCourts.js'

// The two signs differ from the horizontal gate plaques in the south.
// Photo observations, Wikimedia Commons curids 184847981 and 184847999.
// The relief and left-hand strokes are approximations, not a transcription.
const B='building',R='roof'
const ivory=0xf2e4c9,slate=0xafa99e,gold=0xf1bd65,shade=0x974f22
const jade=0x206854,indigo=0x16439c,red=0x972e20,wood=0x641f17
const {PI:pi,sin,cos}=Math
export function hangingSign(g,n,z,h,word){
  const f=frame(g,0,n,0),w=.743*h
  const slab=(b,p,q,d,col)=>f.block('plain',0,b,z-h*q/2,p*w,d,q*h,col,B)
  slab(0,.983,.974,.157,wood)
  slab(-.082,.927,.935,.106,shade)
  slab(-.143,.807,.761,.05,gold)
  slab(-.172,.758,.723,.026,indigo)
  for(const k of signs){
    for(let j=0;j<10;j++){
      const y=z+(j-4.5)*h*.087,x=k*w*(.443+.013*cos(j*pi))
      oval(f,x,-.143,y,.109*w,.07*h,.061,shade,0,8)
      oval(f,x,-.175,y,.095*w,.057*h,.059,j%3===0?0xe2a44a:gold,0,8)
      const a=Array.from({length:9},(_,i)=>[x+k*w*.04*cos(i*.764),-.24,y+.031*h*sin(i*.764),.012])
      tube(f,a,0xb2692d,5)
    }
    const line=[]
    for(let i=0;i<=24;i++)line.push([k*(.44+.033*sin(i*1.047))*w,-.244,z+(.41-i*.034)*h,.013*h])
    tube(f,line,0xffdc8c,6)
    for(let j=-4;j<=4;j++){
      const q=(j===0?.444:.419)+.009*cos(j*2)
      oval(f,j*.097*w,-.174,z+k*q*h,.104*w,.074*h,.069,gold,0,8)
      oval(f,j*.099*w,-.232,z+k*q*h,.03*w,.026*h,.026,0xffe2a1,0,7)
    }
    tube(f,[[.346*w*k,-.154,z+.416*h,.073*h],[.571*w*k,-.162,z+.452*h,.065*h],
      [.71*w*k,-.149,z+.411*h,.024*h]],gold,7)
    oval(f,k*.566*w,-.156,z+.428*h,.123*w,.061*h,.075*h,0xffcc78,0,8)
    tube(f,[[.357*w*k,-.16,z-.439*h,.049*h],[.404*w*k,-.127,z-.536*h,.022*h]],gold,7)
  }
  for(let j=0;j<3;j++)glyph(f,.136*w,-.194,z+(.234-.234*j)*h,.188*w,.162*h,word[j],0xf8d594)
  // Three vertical groups on the original. Leave the blue field between them.
  const stroke=path=>tube(f,path.map(([x,y,r=1])=>[w*(-.142+x*.018),-.195,z+h*(.356-y*.0093),h*.00585*r]),0xf2c781,5)
  for(const [a,b] of [[4,17],[23,52],[57,71]]){
    stroke([[0,a],[0,b],[2,b+1.4]])
    stroke([[-1.5,a+2],[-.3,a+1],[.2,a]])
    for(let m=a+5;m<b-2;m+=5)stroke([[-1,m-1],[.1,m],[1.61,m-.3]])
  }
  stroke([[0,10],[-1,12],[1,12],[1.4,10]])
  stroke([[-2,15.7],[-1,16.9],[0,16]])
  stroke([[0,27],[2,28],[2.2,25]])
  stroke([[0,40],[-1.7,41],[-.15,42]])
  if(word[2]==='殿')stroke([[0,61],[1.6,61],[1.3,59.3],[0,58]])
  else stroke([[-1.46,65],[-1.52,70],[.2,71]])
}

export function paleStair(g,x,n,w,z,count,central=0,rails=false){
  const d=.347*count,height=z-.165
  for(let j=0;j<count;j++){
    const step=.165+height*(1-j/count),y=n-(j+.5)*.347
    g.block('base',x,y,.125,w,.355,step-.125,0xe2ded3,B,1.784)
    g.block('plain',x,y-.173,step-.031,w,.041,.037,ivory,B)
  }
  for(const k of signs){
    if(rails)balustrade(g,[x+k*w/2,n,z],[x+k*w/2,n-d,.165])
    const l=x+k*(w*.5-.071)
    g.band('base',[l,n-d,.343],[l,n,z+.178],-.28,slate,B)
    g.quad('slab',[[l-.14,n-d,.343],[l+.14,n-d,.343],[l+.14,n,z+.178],[l-.14,n,z+.178]],ivory,B,1,d/1.26)
  }
  if(!central)return
  for(const k of signs){
    const l=x+k*central*.5
    g.band('base',[l,n-d,.394],[l,n,z+.229],-.41,slate,B)
  }
  // Raised relief on the sloping imperial ramp, edged in plain stone.
  const rows=[]
  for(let j=0;j<=32;j++){
    const t=j/32,line=[]
    for(let i=0;i<=18;i++){
      const u=i/18
      const shift=(g.profiles.tablet[Math.round((1-t)*136)][Math.round(u*60)]/255-.44)*.065
      line.push([[x+(u-.5)*central,n-d+t*d,.42+t*height+shift],u,t])
    }
    rows.push(line)
  }
  g.grid('carving',rows,0xf7f1e5,B)
}

export function censer(g,x,n,z){
  const bronze=0x343e37,c=0x616a5a
  g.block('base',x,n,z,1.605,1.556,.291,0xdbd6c9,B)
  g.block('slab',x,n,z+.28,1.708,1.646,.132,ivory,B)
  for(const k of signs){
    g.drum('plain',x+.338*k,n-.279,z+.404,.083,.113,.383,bronze,B)
    tube(g,[[x+.423*k,n,z+1.124,.057],[x+.744*k,n,z+1.182,.067],
      [x+.682*k,n,z+1.532,.046],[x+.589*k,n,z+1.516,.036]],c,7)
  }
  g.drum('plain',x,n+.369,z+.399,.088,.106,.371,bronze,B)
  for(const [y,a,b,h,col] of [[.67,.381,.558,.151,c],[.819,.558,.59,.271,bronze],
    [1.086,.59,.452,.218,bronze],[1.299,.451,.502,.119,c],[1.407,.584,.534,.089,bronze],
    [1.493,.476,.337,.089,c],[1.58,.34,.359,.161,bronze],[1.74,.506,.248,.203,bronze],
    [1.942,.171,.089,.144,c]])g.drum('plain',x,n,z+y,a,b,h,col,B,18)
  oval(g,x,n,z+2.137,.102,.102,.119,bronze)
}

// Recessed, gilded lattice leaves. Each lower skirt has a separate
// panel, a central boss and bright angular returns at the four corners.
export function imperialDoor(g,x,n,z,w,h,count,open=false){
  const pitch=w/count,lintel=z+h
  g.block('plain',x,n+.092,z,w,.137,h,open?0x271e1a:wood,B)
  if(open){
    // Fold the two centre leaves out of the clear opening and put the
    // reveal, floor and shadow line on different planes.
    for(const k of signs){
      const a=x+pitch*k
      g.block('plain',a,n-.138,z,.092,.331,h-.118,wood,B)
      g.block('plain',a-k*.056,n-.221,z,.015,.066,h-.141,gold,B)
      const flap=frame(g,a,n-.176,k*1.472)
      flap.block('door',-k*pitch*.5,0,z,pitch,.124,h-.165,0xc18464,B)
      flap.block('lattice',-k*pitch*.5,-.071,z+h*.45,pitch-.055,.022,h*.478,0x986545,B)
      flap.block('bronze',-k*pitch*.5,-.088,z+h*.142,pitch*.684,.019,h*.152,0xd0a261,B)
    }
    g.block('plain',x,n-.17,z+.078,pitch*1.934,.349,.106,0x796450,B)
    g.block('plain',x,n-.117,z+h-.372,2*pitch,.258,.265,0x401d15,B)
  }
  for(let j=0;j<count;j++){
    const u=x+(j+.5-count/2)*pitch,b=pitch-.054
    if(open&&(j===count/2||j===count/2-1))continue
    const panel=(id,v,y,width,height,col)=>g.band(id,[u-width/2,n+v,y],[u+width/2,n+v,y],height,col,B)
    panel('door',-.024,z,b,h,0xe4bca1)
    panel('plain',-.043,z+.08*h,b*.858,.246*h,red)
    panel('bronze',-.062,z+.138*h,b*.669,.141*h,0xdba650)
    panel('lattice',-.051,z+.432*h,b*.872,.51*h,0xe0b296)
    for(const v of [.063,.339,.451,.957])panel('plain',-.069,z+v*h,b*.92,.023,gold)
    for(const s of signs){
      const v=u+s*b*.422
      g.block('plain',v,n-.042,z+.079*h,.018,.051,.238*h,gold,B)
      g.block('plain',v,n-.064,z+.348*h,.028,.049,.091*h,gold,B)
      g.block('plain',v,n-.061,z+.89*h,.024,.044,.065*h,gold,B)
    }
    if(j%2===0)g.block('plain',u+b*.426,n-.101,z+.47*h,.05,.085,.53,0xe7c488,B)
  }
  for(const k of signs)g.block('plain',x+k*(w/2-.042),n-.056,z,.103,.206,h,red,B)
  g.block('plain',x,n-.052,lintel-.111,w,.157,.109,wood,B)
  g.block('plain',x,n-.104,z,w,.202,.121,0x722722,B)
}

export function gateCeiling(g,x,n,h,cols,rows,p){
  const a=frame(g,x,n,0)
  a.quad('plain',[[-cols*p/2,-rows*p/2,h],[cols*p/2,-rows*p/2,h],
    [cols*p/2,rows*p/2,h],[-cols*p/2,rows*p/2,h]],jade,R)
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const X=(i+.5-cols/2)*p,N=(j+.5-rows/2)*p,r=.389*p
    const z=h-.034,t=r+.052
    a.quad('shouCoffer',[[X-r,N+r,z],[X+r,N+r,z],[X+r,N-r,z],[X-r,N-r,z]],0xffffff,R)
    for(const k of signs){
      a.quad('plain',[[X-r,N+k*r,z],[X+r,N+k*r,z],[X+t,N+k*t,z-.043],[X-t,N+k*t,z-.043]],0x388f7d,R)
      a.quad('plain',[[X+k*r,N-r,z],[X+k*r,N+r,z],[X+k*t,N+t,z-.043],[X+k*t,N-t,z-.043]],0x2d917a,R)
    }
  }
  for(let i=0;i<=cols;i++)a.block('plain',(i-cols*.5)*p,0,h-.104,.078,rows*p+.082,.117,0x155a50,R)
  for(let i=0;i<=rows;i++)a.block('plain',0,(i-rows*.5)*p,h-.104,cols*p+.074,.082,.117,0x155a50,R)
  for(let i=0;i<=cols;i++)for(let j=0;j<=rows;j++){
    const u=(i-cols*.5)*p,v=(j-rows*.5)*p
    a.drum('plain',u,v,h-.147,.038,.074,.049,gold,R,8)
    for(const k of signs){
      a.quad('plain',[[u,v,h-.115],[u+.038,v+k*.087,h-.116],[u,v+k*.13,h-.115],[u-.038,v+k*.087,h-.116]],0xf5ddad,R)
      a.quad('plain',[[u,v,h-.115],[u+k*.087,v+.038,h-.116],[u+k*.13,v,h-.115],[u+k*.087,v-.038,h-.116]],0xf5ddad,R)
    }
  }
}
