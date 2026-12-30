import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {pitchRoof} from './palaceChaofang.js'
import {balustrade} from './palaceCourts.js'

// 故宫博物院《皇极门》《九龙壁》. Three vaulted openings under a
// seven-part glazed front. The screen is 29.4 × 3.5 × .45 m, with a
// maximum relief projection of .20 m. Nine dragons in five fields.
// https://www.dpm.org.cn/explore/building/236451.html
// https://www.dpm.org.cn/explore/building/236477.html
// https://img.dpm.org.cn/Uploads/Picture/dc/4656[1024].jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efef494ae066.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efef4de92ee2.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efef4de96fd9.jpg
// © OpenStreetMap contributors, ODbL. Ways 41661995, 41661998, 41662000,
// 41662003, 40591186–8, 43525078, 146020933/4. Check against Beijing-3, June and
// December 2025, 1_0_-1. Roof and masonry proportions, relief and ornament
// are simplified interpretations. The individual dragons are original
// curves and shapes, without embedded photography.

const W='wall',B='building',R='roof'
const plaster=0xe0b29f,grey=0xa39f97,stone=0xe7e0d3,wood=0x70281c
const gold=0xdba346,green=0x46725b,blue=0x356978,pale=0xf0d4a6

// One roof primitive covers a central hip, the suspended gables and the
// one-sided hips of the edge towers. The verge span changes independently
// at the two ends. The long screen has no line of ridge beasts.
function hood({quad,grid,block},w,d,z,rise,hipL,hipR){
  const a=w/2,b=d/2,r=Math.min(d*.082,.148)
  const at=(s,t)=>s*(a-(s<0?hipL:hipR)*t)
  const h=(t,u)=>z+rise*t*(.682+.318*t)+r*(1-t)**3*u**8
  const point=(k,u,t,off=0)=>[at(-1,t)+(u+1)*(at(1,t)-at(-1,t))/2,
    k*b*(1-t),h(t,u)+off]
  const count=Math.max(12,Math.ceil(w/.141)*2)
  for(const k of signs){
    grid('glaze',Array.from({length:6},(_,j)=>Array.from({length:count+1},(_,i)=>
      [point(k,i*2/count-1,j/5,i%2?.028:0),i/12,j*.267])),pale,R)
    for(let i=0;i<12;i++){
      const l=i/6-1,u=l+1/6
      quad('rafterEnd',[point(k,l,0,-.102),point(k,u,0,-.102),point(k,u,0),point(k,l,0)],
        pale,R,Math.max(1,count/24))
    }
    for(const s of signs){
      grid('ridge',Array.from({length:6},(_,j)=>[-1,0,1].map(u=>{
        const [x,y,h]=point(k,s,j/5,u===0?.117:.019)
        return [[x+u*.081,y,h],u,j/6]
      })),pale,R)
    }
  }
  for(const s of signs){
    const hip=s<0?hipL:hipR
    if(hip>0)grid('glaze',Array.from({length:6},(_,j)=>Array.from({length:11},(_,i)=>{
      const t=j/5,u=i/5-1
      return [[at(s,t),b*u*(1-t),h(t,u)],i/7,j/5]
    })),pale,R)
    else for(const k of signs)for(let j=0;j<5;j++){
      const p=t=>point(k,s,t),q=t=>[s*a,k*b*(1-t),z-.114]
      quad('plain',[q(j/5),q((j+1)/5),p((j+1)/5),p(j/5)],wood,W)
    }
  }
  block('ridge',(hipL-hipR)/2,0,z+rise-.042,w-hipL-hipR+.173,.186,.164,pale,R,1.113)
  block('plain',0,0,z-.119,w,d,.079,wood,R)
}

function mainGate(g){
  const {block,quad}=g
  const H=7.777,front=-.958,back=.924
  const render=(l,r,z,h,m,c,off=0)=>block(m,(l+r)/2,(front+back)/2,z,r-l,back-front+off,h,c,W,2.366)
  const piers=(l,r)=>{
    render(l,r,.042,.246,'base',stone,.167)
    render(l,r,.288,.361,'panel',stone,.094)
    render(l,r,.649,.157,'base',stone,.159)
    render(l,r,.806,H-.806,'plaster',plaster)
  }
  let last=-12.431
  for(const k of [-1,0,1]){
    const x=k*6.491,r=k?1.585:1.823,spring=k?2.272:2.481
    const l=x-r,u=x+r,h=spring+r+.064
    piers(last,l)
    render(l,u,h,H-h,'plaster',plaster)
    const arch=(i,v,a=0)=>{
      const t=Math.PI*i/24
      return [x-(r+a)*Math.cos(t),v,spring+(r+a)*Math.sin(t)]
    }
    for(let i=0;i<24;i++){
      const p=arch(i,front),q=arch(i+1,front),a=arch(i,back),b=arch(i+1,back)
      quad('battlement',[p,q,b,a],0x916c59,W,.277,1.306)
      for(const [s,t] of [[p,q],[a,b]])quad('plaster',[s,t,[t[0],t[1],h],[s[0],s[1],h]],plaster,W,.075,.175)
      quad('plain',[arch(i,front-.018),arch(i+1,front-.018),
        arch(i+1,front-.018,.112),arch(i,front-.018,.112)],0x923e2c,W)
    }
    block('path',x,0,.044,r*2,4.851,.112,stone,'road',1.281)
    // Closed as in the museum plate. The leaves follow the vault.
    for(const s of signs){
      const p=(v,z,d=0)=>[x+s*r*(1-v),.046-d,z]
      const top=t=>spring+r*Math.sqrt(t*(2-t))-.03
      for(let j=0;j<18;j++){
        const a=j/18,b=a+1/18
        for(const d of [-.12,0])quad('plain',[p(a,.162,d),p(b,.162,d),p(b,top(b),d),p(a,top(a),d)],
          (j>>1)%2?wood:0x762c21,B)
        quad('plain',[p(a,top(a)),p(b,top(b)),p(b,top(b),-.12),p(a,top(a),-.12)],wood,B)
      }
      quad('plain',[p(1,.162),p(1,top(1)),p(1,top(1),-.12),p(1,.162,-.12)],wood,B)
      for(let j=0;j<9;j++)for(let i=0;i<9;i++){
        const t=.087+.104*j,h=.411+(top(t)-.617)*i/8
        const ring=l=>p(t+.026*Math.cos(l*Math.PI/3),h+.045*Math.sin(l*Math.PI/3),.005)
        for(let l=0;l<6;l++)g.face('plain',[ring(l),ring(l+1),p(t,h,.054)],l<3?gold:0x9e6230,B)
      }
    }
    last=u
  }
  piers(last,11.308)
  // Continuous wall crown behind all seven hoods.
  pitchRoof(frame(g,-.562,0,0),23.846,3.256,H+.142,H+1.263,true)
  const end=g.profiles.chiwen.filter((_,i)=>i%3===0).map(row=>row.filter((_,i)=>i%3===0))
  for(let i=-3;i<=3;i++){
    const s=Math.sign(i),n=Math.abs(i),x=s*[0,3.39,6.491,9.644][n]
    const w=[5.31,1.707,4.693,1.87][n],z=[5.531,4.416,5.004,4.173][n]
    const a=n===0||n===2,hip=a?.786:.63
    const g0=frame(g,x,front-.441,0),width=w-.614
    g0.block('plain',0,.18,z-.837,width,.58,.748,wood,B)
    g0.block('tie',0,0,z-.838,width,.494,.286,0xb2b497,B)
    g0.block('dougong',0,-.121,z-.552,width,.539,.426,0xa4c2a5,B,Math.round(w/.411))
    for(const k of signs){
      const X=k*width/2
      for(const [h,r,R,d,c] of [[-1.324,.018,.112,.132,gold],[-1.192,.112,.141,.066,0xb58335],
        [-1.126,.141,.116,.049,gold],[-1.077,.116,.111,.583,0xc99747],[-.544,.141,.141,.104,green]])
        g0.drum('plain',X,-.135,z+h,r,R,d,c,B,10)
      g0.block('cuff',X,-.186,z-.476,.261,.333,.25,pale,B)
      const r=w/2-(a||k*i===3?hip:0),h=z+(a?.724:.457)
      const size=a?.427:.274
      g0.figure('chiwen',end,(u,v,b)=>[k*(r+(u-.56)*size),b*size*.253,h+.04+size*v])
      if(a)for(let j=0;j<3;j++){
        const {profile,ratio}=g.profiles.figures[11-j]
        const small=profile.filter((_,l)=>l%3===0).map(row=>row.filter((_,l)=>l%3===0))
        g0.figure('guardians',small,(u,v,b)=>{
          const t=.18+j*.176+(.5-u)*.189*ratio
          return [k*(w/2-hip*t+b*.034),-.974*(1-t),z+.724*t*(.682+.318*t)+.118+.179*v]
        },(11-j)/12,1/12)
      }
    }
    hood(g0,w,1.947,z,a?.724:.457,a||i===-3?hip:0,a||i===3?hip:0)
  }
}

// Local coordinates in metres on the exposed north face. Span is a
// Catmull-Rom spline. Re-sample by distance before laying scale rows.
function spline(points,n,spacing){
  const p=[],lens=[0]
  for(let i=0;i<points.length-1;i++){
    const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(i+2,points.length-1)]
    for(let j=0;j<n;j++){
      const t=j/n
      p.push(b.map((q,k)=>q+.5*t*((c[k]-a[k])+t*((2*a[k]-5*q+4*c[k]-d[k])+
        t*(-a[k]+3*q-3*c[k]+d[k])))))
    }
  }
  p.push(points.at(-1))
  if(!spacing)return p
  for(let i=1;i<p.length;i++)
    lens.push(lens.at(-1)+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]))
  const length=lens.at(-1),count=Math.ceil(length/spacing)
  let i=1
  return Array.from({length:count+1},(_,j)=>{
    const d=j*length/count
    while(i<p.length-1&&lens[i]<d)i++
    return p[i-1].map((a,k)=>a+(p[i][k]-a)*(d-lens[i-1])/(lens[i]-lens[i-1]))
  })
}

function sweep(p,i){
  const [a,b]=p[Math.max(0,i-1)],[c,d]=p[Math.min(i+1,p.length-1)]
  const l=Math.hypot(c-a,d-b)||1
  return [(c-a)/l,(d-b)/l]
}

function relief({grid},x,z,points,r,depth,col,taper=false){
  const samples=spline(points,r>.026?4:2)
  grid('plain',samples.map(([u,v],i)=>{
    const [a,b]=sweep(samples,i),f=taper?.083+.917*Math.sqrt(1-i/(samples.length-1)):1
    return Array.from({length:5},(_,j)=>{
      const t=j*Math.PI/4,y=f*r*Math.cos(t)
      return [[x-u+b*y,.225+depth+.6*f*r*Math.sin(t),z+v+a*y],i/5,j/4]
    })
  }),col,W)
}

// Curves based on the museum's individual plates s5efef4de92ee2,
// 4de96fd9, 4de9b611, 4dea08d4, 4dea5b69, 4deaae98, 4deb0069,
// 4deb52e5 and 4deba657, in order from the observer's left to right.
const bodies=[
  [[.25,.46],[-.08,.66],[-.29,.72],[-.43,.58],[-.4,.38],[-.24,.21],[.18,.13],[.5,-.02],[.55,-.24],[.39,-.47],[.17,-.47],[-.04,-.36],[-.36,-.52],[-.61,-.43],[-.64,-.04],[-.86,.08],[-.96,.26],[-.97,.48]],
  [[-.53,.18],[-.09,.28],[.13,.19],[.09,.02],[-.33,-.21],[-.35,-.47],[-.12,-.66],[.28,-.72],[.43,-.58],[.5,-.3],[.81,-.19],[.85,.04],[.65,.3],[.74,.57],[.61,.75],[.28,.73],[.02,.78],[-.27,.65],[-.42,.69]],
  [[.1,.43],[-.39,.44],[-.47,.3],[-.38,.18],[.02,.12],[.06,-.03],[-.09,-.09],[-.56,.03],[-.75,-.17],[-.57,-.34],[-.34,-.33],[-.14,-.47],[.19,-.6],[.36,-.46],[.42,-.19],[.56,-.03],[.77,-.03],[.88,.2]],
  [[-.03,.04],[.25,.17],[.59,.16],[.67,-.01],[.56,-.25],[.13,-.37],[-.03,-.54],[-.2,-.49],[-.29,-.21],[-.64,-.13],[-.72,.1],[-.62,.27],[-.25,.32],[.08,.54],[.28,.67],[.54,.56],[.62,.61]],
  [[0,.312],[-.26,.312],[-.55,.31],[-.637,.172],[-.58,-.01],[-.426,-.056],[-.25,.073],[-.03,.28],[.314,.354],[.52,.34],[.713,.096],[.759,-.116],[.53,-.329],[.273,-.367],[.087,-.334],[-.183,-.555],[-.33,-.536],[-.26,-.341],[-.377,-.244],[-.57,-.29],[-.733,-.201]],
  [[-.24,.014],[.1,.014],[.26,-.12],[.05,-.24],[-.084,-.39],[-.011,-.53],[.359,-.563],[.52,-.415],[.54,-.2],[.363,.106],[.472,.284],[.642,.342],[.716,.582],[.575,.747],[.368,.704],[.129,.442],[-.07,.482],[-.143,.737],[-.291,.724],[-.43,.553],[-.71,.64]],
  [[.18,.345],[-.29,.393],[-.48,.326],[-.45,.195],[-.244,.024],[-.355,-.106],[-.708,-.104],[-.695,-.297],[-.394,-.287],[-.125,-.436],[.06,-.407],[.158,-.18],[.323,-.154],[.528,-.38],[.823,-.274],[.97,-.295],[1.089,-.213]],
  [[-.451,.27],[-.218,.32],[.043,.109],[.026,-.058],[-.27,-.297],[-.263,-.456],[.056,-.568],[.25,-.47],[.28,-.22],[.313,-.105],[.573,-.025],[.615,.098],[.316,.351],[.344,.56],[.637,.529],[.781,.574],[.894,.72]],
  [[-.205,.386],[.157,.514],[.451,.546],[.551,.336],[.402,.205],[.185,.183],[.091,.071],[.409,-.044],[.478,-.154],[.323,-.333],[.034,-.326],[-.179,-.512],[-.384,-.497],[-.456,-.324],[-.594,-.301],[-.741,-.369],[-.948,-.244],[-1.083,-.194]]
]
// Shoulder, joint, wrist, palm, and finger spread axis in radians.
const claws=[
  [[.09,.15,-.21,.13,-.31,-.023,-.412,-.027,2.27],[.43,-.015,.73,-.13,.929,-.036,.976,.05,1.45],[-.507,-.448,-.79,-.48,-.92,-.53,-.98,-.607,-2.51],[-.167,-.401,-.161,-.573,.133,-.702,.232,-.68,1.22]],
  [[.69,.193,.32,.47,.041,.474,-.088,.411,-1.58],[.81,.007,.985,.238,1.161,.125,1.219,-.042,-1.74],[-.267,-.594,-.706,-.607,-.871,-.412,-.873,-.316,.979],[.352,-.548,.697,-.455,.847,-.581,.867,-.685,-1.37]],
  [[-.372,-.046,-.643,.115,-.872,.145,-.999,.04,-1.83],[-.062,-.099,.294,-.072,.489,.133,.51,.244,1.62],[-.322,-.324,-.203,-.587,-.473,-.651,-.663,-.668,-2.856],[.267,-.564,.624,-.437,.779,-.513,.849,-.636,-1.19]],
  [[-.008,.472,-.323,.752,-.456,.587,-.399,.41,-.27],[-.202,.337,-.521,.391,-.968,.308,-1.019,.171,-1.091],[-.256,-.36,-.376,-.541,-.536,-.527,-.706,-.646,-1.53],[.158,-.403,.282,-.614,.675,-.537,.809,-.384,.86]],
  [[-.449,.314,-.693,.468,-.596,.617,-.437,.697,.27],[.4,.357,.627,.556,.546,.634,.421,.685,2.92],[-.272,-.545,-.466,-.452,-.604,-.512,-.608,-.61,-1.04],[.622,-.25,.754,-.349,.645,-.514,.474,-.596,-2.77]],
  [[-.052,.484,-.33,.459,-.493,.37,-.497,.266,-.78],[.624,.399,.901,.608,.94,.389,.873,.267,-2.138],[-.003,-.495,-.305,-.42,-.52,-.523,-.647,-.47,2.102],[.483,-.496,.66,-.455,.844,-.53,.889,-.627,-1.48]],
  [[-.335,-.069,-.596,-.038,-.787,-.11,-.876,-.21,-1.955],[-.133,-.064,.249,-.001,.328,.083,.341,.16,1.37],[-.182,-.38,-.21,-.518,-.367,-.607,-.447,-.735,-1.98],[.124,-.286,.323,-.258,.415,-.389,.497,-.509,-1.22]],
  [[.397,.218,.203,.403,-.076,.545,-.162,.45,-1.29],[.643,.089,.714,.356,.885,.444,.897,.55,1.267],[-.249,-.37,-.549,-.437,-.837,-.246,-.882,-.132,1.763],[.287,-.376,.518,-.244,.712,-.311,.753,-.421,-1.312]],
  [[.136,.053,-.032,-.036,-.362,-.026,-.531,.036,2.203],[.275,-.009,.518,.096,.785,.147,.882,.056,-1.087],[-.241,-.482,-.446,-.491,-.553,-.631,-.609,-.705,-2.96],[.246,-.334,.125,-.565,.37,-.731,.514,-.742,.274]]
]

function dragon(g,index,x){
  const center=index===4
  const kind=[0,1,2,3,0,3,2,1,0][index]
  const [tone,shadow,honey,sheen,mane]=[
    [0xcd9040,0x784127,0xe7ae56,0xf9ca7c,0x7a4732],
    [0x603c4c,0x311f32,0x875465,0xb7817e,0x392635],
    [0xd2bba4,0x826653,0xe4d2bc,0xf2e6d0,0x806551],
    [0x384570,0x18233b,0x4f617f,0x798aab,0x243152]
  ][kind]
  const z=1.692,path=bodies[index],s=[1,-1,1,-1,0,-1,1,-1,-1][index]
  const ivory=0xefdbad,chest=kind===0?0xeaca85:0xd9c299
  const curve=(p,w,v,c=tone,t=false)=>relief(g,x,z,p,w,v,c,t)
  const [u,v]=path[0]
  const tile=(a,b,d)=>[x-a,.225+d,z+b]
  function gem(a,b,w,h,col,d,rise=.012){
    g.grid('plain',Array.from({length:3},(_,i)=>Array.from({length:11},(_,j)=>{
      const t=j*Math.PI/5,r=[1,.709,0][i]
      return [tile(a+w*r*Math.cos(t),b+h*r*Math.sin(t),d+rise*[0,.705,1][i]),j/10,i/2]
    })),col,W)
  }

  const p=spline(path,11,.056)
  const trace=p.map(([u,v],i)=>{
    const [a,b]=sweep(p,i),q=i/(p.length-1)
    const r=(center?.079:.072)*(.905+.105*Math.cos(4.2*q))*(1-.622*q**6)
    const y=.066+.014*Math.cos(11*q)
    return (along,off,d=0)=>tile(u+along*a-r*off*b,v+along*b+r*off*a,
      y+r*.724*Math.sqrt(Math.max(0,1-off*off))+d)
  })
  // The body shadow, light belly and fin each follow the same moving frame
  // as the scale rows. Raised scallops overlap the next course by 7 mm.
  g.grid('plain',trace.map((at,i)=>[1.031,.85,.51,0,-.51,-.85,-1.031].map((m,j)=>[
    at(0,m,Math.abs(m)>1?-.025:0),i/5,j/6])),shadow,W)
  for(let i=0;i<trace.length-1;i++){
    const a=trace[i],b=trace[i+1]
    for(let j=0;j<4;j++){
      const m=.613-j*.394,t=j%2?.012:-.015
      const left=a(t,m-.224,.008),right=a(t,m+.224,.008)
      const foot=b(t+.006,m,.006),crown=a(t-.007,m,.013)
      const shoulder=a(t+.03,m,.014)
      g.face('plain',[left,shoulder,right,crown],(i+j)%3?honey:sheen,W)
      g.face('plain',[left,shoulder,foot],tone,W)
      g.face('plain',[right,shoulder,foot],(i+j)%3?tone:honey,W)
    }
    g.quad('plain',[a(0,-.791,.003),a(-.007,-.943,.009),b(-.009,-.943,.008),b(-.003,-.791,.003)],chest,W)
    const fin=a(.047,1.48+.177*Math.sin(i),.018)
    g.face('plain',[a(-.002,.767,.007),fin,b(.02,.953,.016)],honey,W)
    g.face('plain',[a(-.002,.767,.007),fin,a(.013,1.152,-.011)],shadow,W)
    if(i%2===0)g.face('plain',[a(-.006,1.047,.004),fin,a(.002,1.067,.006)],ivory,W)
  }
  const [[ox,oy],[tx,ty]]=path.slice(-2)
  const t=Math.atan2(ty-oy,tx-ox)
  for(let j=-2;j<=2;j++){
    const tip=(r,f)=>[tx+r*Math.cos(t+j*f),ty+r*Math.sin(t+j*f)]
    curve([[tx,ty],tip(.066,.35),tip(.108,.39),tip(.189-Math.abs(j)*.021,.228)],.025,.082,j%2?ivory:chest,true)
  }
  for(const [a,b,u,v,h,k,c,d,w] of claws[index]){
    const limb=[[a,b],[u,v],[h,k],[c,d]]
    curve(limb,.052,.077,shadow)
    curve(limb,.044,.104,tone)
    curve(limb.map(([x,y])=>[x,y+.028]),.009,.129,honey,true)
    for(let j=-1;j<2;j++){
      const p=(r,q)=>[u+r*Math.cos(w+q+j*.321),v+r*Math.sin(w+q+j*.321)]
      curve([[u,v],p(.065,-1.9),p(.11,-1.76),p(.16,-2.115)],.019,.119,j===0?chest:shadow,true)
    }
    gem(c,d,.057,.053,honey,.119,.023)
    for(let j=-2;j<=2;j++){
      const t=w+j*.688,turn=j<0?.211:-.211,len=.131-.008*Math.abs(j)
      const toe=(r,f)=>[c+len*r*Math.cos(t+turn*f),d+len*r*Math.sin(t+turn*f)]
      curve([[c,d],toe(.56,0),toe(.83,.72),toe(.99,1.86)],.019,.128,tone)
      curve([toe(.83,.72),toe(1,1.86),toe(1.119,2.92),toe(1.07,3.76)],.012,.142,ivory,true)
    }
  }
  const jaw=0x612720,coal=0x2d201d
  function eye(a,b,k){
    gem(a,b,.037,.032,shadow,.16)
    gem(a,b,.026,.024,ivory,.173)
    gem(a+.006*k,b-.003,.014,.017,coal,.182,.008)
    gem(a+.002*k,b+.004,.005,.004,0xfffff5,.191,.003)
  }
  if(center){
    // Raised brow, bifurcated antlers, flowing mane, flared nostrils.
    curve([[-.147,.413],[-.13,.636],[0,.731],[.117,.628],[.144,.419]],.046,.096,tone)
    gem(0,.362,.14,.158,shadow,.125,.037)
    gem(0,.414,.101,.121,honey,.143,.033)
    gem(0,.228,.104,.054,jaw,.144,.023)
    gem(0,.322,.087,.077,tone,.163,.021)
    for(const k of signs){
      const stroke=(p,r,d,c)=>curve(p.map(([a,b])=>[a*k,b]),r,d,c,true)
      for(let j=0;j<6;j++){
        const h=.276+j*.026
        stroke([[.084,h],[.18,h+j*.011],[.237-j*.019,h+j*.021+.043],[.268-j*.021,h+j*.031+.066]],
          .022,.129,j%2?0x9b673f:mane)
      }
      stroke([[.111,.416],[.149,.547],[.187,.666],[.231,.751]],.024,.146,chest)
      for(let j=0;j<3;j++)stroke([[.142+j*.019,.514+j*.044],[.173+j*.019,.555+j*.052],
        [.21+j*.014,.565+j*.061]],.01,.157,ivory)
      stroke([[.13,.31],[.158,.418],[.126,.467],[.069,.445],[.016,.387]],.029,.162,tone)
      stroke([[.034,.38],[.081,.406],[.143,.398],[.192,.462]],.012,.182,sheen)
      eye(.077*k,.352,-k)
      stroke([[.032,.321],[.081,.305],[.125,.324],[.159,.373]],.012,.183,honey)
      gem(.04*k,.288,.052,.036,honey,.174,.019)
      gem(.045*k,.297,.02,.012,shadow,.19,.006)
      stroke([[.051,.269],[.127,.288],[.187,.26],[.232,.213],[.287,.239],[.321,.219]],.009,.178,ivory)
      stroke([[0,.262],[.065,.267],[.118,.247],[.146,.19]],.013,.181,chest)
      stroke([[0,.18],[.065,.187],[.109,.217],[.13,.248]],.016,.175,honey)
      for(const a of [.021,.045,.075])g.face('plain',[tile(k*(a-.009),.262,.188),tile(k*(a+.009),.262,.188),
        tile(k*(a+.012),a>.06?.211:.243,.185)],ivory,W)
      for(let j=0;j<4;j++)stroke([[.012+j*.017,.189],[.051+j*.018,.139],[.03+j*.029,.095],
        [.06+j*.038,.032+j*.014]],.011,.152,j%2?mane:chest)
    }
  }else{
    const stroke=(p,w,r,c,t=true)=>curve(p.map(([a,b])=>[u+s*a,v+b]),w,r,c,t)
    for(let j=0;j<8;j++){
      const h=-.134+.037*j
      stroke([[.058,h*.49],[-.091,h*.732],[-.178,h*.83],[-.303+j*.024,h*1.51],
        [-.343+j*.031,h*1.946]],.026,.129,j%3?mane:shadow)
    }
    stroke([[-.045,.071],[-.175,.125],[-.302,.238],[-.433,.29]],.025,.143,chest)
    stroke([[-.147,.124],[-.248,.149],[-.366,.167]],.016,.151,ivory)
    stroke([[-.239,.174],[-.283,.243],[-.323,.277]],.013,.154,ivory)
    gem(u,v,.114,.101,tone,.135,.029)
    stroke([[.006,-.047],[.103,-.121],[.227,-.144],[.28,-.107]],.038,.138,jaw,false)
    stroke([[.022,-.049],[.109,-.148],[.23,-.161],[.292,-.103]],.02,.164,honey)
    stroke([[.004,.036],[.074,.029],[.175,-.004],[.257,.001],[.302,.036]],.056,.135,tone,false)
    stroke([[.121,-.043],[.21,-.068],[.261,-.057],[.317,-.017]],.021,.16,chest)
    stroke([[-.15,.139],[-.023,.116],[.076,.114],[.116,.066]],.029,.156,honey)
    stroke([[-.128,.175],[-.039,.142],[.071,.129],[.132,.073]],.012,.177,sheen)
    eye(u+.076*s,v+.053,s)
    gem(u+.297*s,v+.018,.047,.044,honey,.164,.02)
    gem(u+.313*s,v+.022,.018,.011,shadow,.181,.008)
    for(const t of [.119,.153,.187,.221,.255])g.face('plain',[tile(u+s*t,v-.051,.174),
      tile(u+s*(t+.014),v-(t>.24?.111:.085),.176),tile(u+s*(t+.027),v-.056,.174)],ivory,W)
    for(let j=0;j<4;j++)stroke([[.118+j*.024,-.143],[.109+j*.025,-.213],[.14+j*.024,-.237],
      [.131+j*.027,-.303]],.013,.154,j%2?mane:chest)
    for(const k of signs)stroke([[.274,.013],[.363,k*.043],[.381,k*.106],[.448,k*.129],[.501,k*.19],
      [.63,k*.153],[.734,k*.23]],.009,.166,ivory)
  }
}

function screen(root){
  const g={...root}
  for(const f of ['block','grid','quad','face'])
    g[f]=(mat,...args)=>root[f](mat==='plain'?'liuli':mat,...args)
  const {block,quad}=g
  // White-marble plinth, recessed waist and convex lower moulding.
  for(const [h,t,d,m,c] of [[.066,.114,.93,'base',grey],[.18,.083,.814,'base',stone],
    [.263,.057,.727,'base',stone],[.32,.171,.572,'panel',stone],[.491,.088,.69,'base',stone],
    [.579,.084,.815,'base',stone]])block(m,0,0,h,29.4,d,t,c,W,2.09)
  block('plain',0,0,.654,29.4,.45,2.289,0x32666e,W)
  for(const k of signs){
    block('plain',0,.237,1.687+k*1.013,29.4,.055,.079,gold,W)
    block('plain',k*14.631,.236,.673,.132,.076,2.077,gold,W)
  }
  // 270 separately tinted modules. Their irregular seams remain behind
  // the raised bodies. The exact historic piece boundaries are unknown.
  for(let i=0;i<54;i++){
    const x=(i-26.5)*.539
    for(let j=0;j<5;j++){
      const shade=j<2?[0x457365,0x407861,0x427361,0x497960]:[0x437f87,0x4b888a,0x427c85,0x498b8b]
      const y=.2256,z=.721+j*.387
      quad('plain',[[x-.267,y,z],[x+.267,y,z],[x+.267,y,z+.38],[x-.267,y,z+.38]],shade[(i*i+7*i+j)%4],W)
    }
    // Offset courses of green wave crests and white foam curls. The
    // overhanging lip of each crest stands forward of the course above.
    for(let k=3;k>=0;k--){
      const u=x+.103*(k%2),h=.717+k*.185,d=.014+(3-k)*.007
      const r=.23+.057*Math.sin(i*2.19+k)
      const wave=[[-.268,.009],[-.147,r*.616],[-.021,r*.92],[.11,r],[.245,r*.817],[.377,.012]]
      const lip=spline(wave,2)
      g.grid('plain',lip.map(([a,b])=>[[[u-a,.225+d,h+.005],0,0],
        [[u-a,.232+d,h+b],0,1]]),[0x47765f,0x3a6855,0x426f5d][(i+3*k+k)%3],W)
      relief(g,u,h,wave,.019,d+.006,0xddd0ae)
      relief(g,u,h+.021,[[-.175,.006],[-.129,.071],[-.078,.083],[-.053,.046],
        [-.073,.023],[-.097,.043],[-.068,.092],[-.019,.134],[.024,.101],[.003,.082]],.011,d+.009,stone,true)
    }
    // Cloud heads and the incised flames in their wake.
    for(let k=0;k<3;k++){
      const h=1.621+.363*k+.109*Math.cos(i*5+k)
      const s=(i+k)%2?-1:1
      const cloud=[[-.31,.12],[-.15,.1],[-.072,.155],[.006,.123],[.093,.169],[.188,.154],
        [.201,.087],[.148,.074],[.112,.118],[.146,.133]]
      relief(g,x,h,cloud.map(([a,b])=>[s*a,b]),.019,.01,0x52959e)
      relief(g,x,h,[[s*.24,.037],[s*.118,.025],[s*.029,.068],[-s*.097,.024],
        [-s*.155,.038],[-s*.19,.139]],.014,.011,0x3f707c,true)
      for(const j of signs)relief(g,x+j*.114,h,[[0,.055],[s*.063,-.032],[0,-.117],
        [-s*.018,-.193],[s*.085,-.261]],.012,.009,0x4a9096,true)
    }
  }
  const xs=[12.88,9.778,6.503,3.417,0,-3.417,-6.503,-9.778,-12.88]
  xs.forEach((x,i)=>dragon(g,i,x))
  // Blue-green crags bordering the five fields. Individual lobes break
  // across the horizontal joints, thinning towards each side of the rock.
  for(const x of [-14.24,-8.163,-1.714,1.714,8.163,14.24]){
    for(let j=0;j<5;j++)for(let i=-4;i<=4;i++){
      const t=x*5+i*241+j*327,r=.026*Math.sin(t)
      if(Math.abs(i)>(j===4?4:j===0?3:1.78+.95*Math.sin(x+j)))continue
      const u=x+i*.115+r,z=.726+j*.387,d=.048+.019*Math.sin(t*11)
      const p=(a,b,k)=>[u+a,.225+d*k,z+b]
      const top=p(.011,.376,1),toe=p(-.036,.018+r,.96),left=p(-.094,.296+r,.53)
      const right=p(.081,.323-r,.48),core=p(r,.189+r,1.67)
      const light=p(.043,.071,1.09),dark=p(-.071,.152,.93)
      const pts=[top,right,light,toe,dark,left,top]
      ;[0x4f9190,0x3c7178,0x305963,0x284c58,0x326273,0x427f88]
        .forEach((c,l)=>g.face('plain',[core,pts[l],pts[l+1]],c,W))
      relief(g,u,z,[[.04,.348],[-.023,.261],[r,.122],[.061,.023]],.01,d*1.54,0x5898a0,true)
    }
  }
  for(const [x,z] of [[0,1.531],[-11.29,1.982],[11.29,1.994],
    [-4.953,2.079],[4.953,2.076],[7.67,1.811],[-7.84,1.94]]){
    g.grid('plain',Array.from({length:5},(_,i)=>Array.from({length:11},(_,j)=>{
      const a=j*Math.PI/5,r=.064*Math.sin(i*.393)
      return [[x+r*Math.cos(a),.349+.065*Math.cos(i*.393),z+r*Math.sin(a)],i/4,j/10]
    })),gold,W)
    for(const k of signs)for(let j=0;j<3;j++){
      const s=k*(.68+.217*j),h=.539-.106*j
      relief(g,x,z,[[k*.031,-.043],[s*(.031+j*.09),-.116-j*.01],[s*(.093+j*.079),.009],
        [s*(.087+j*.071),.091],[s*(.161+j*.076),h*.441],
        [s*(.119+j*.078),h*.73],[s*(.198+j*.068),h]],.015,.086,j%2?0xeeb561:0xd09949,true)
    }
  }
  block('tie',0,.235,2.745,29.37,.09,.207,0xb0cd9d,W,15)
  block('dougong',0,.242,2.952,29.37,.138,.139,0xb7d19c,W,45)
  hood(g,29.4,1.121,3.126,.252,.531,.531)
  for(let i=0;i<45;i++){
    const x=(i-22)*.647
    block('plain',x,.323,2.953,.09,.22,.085,green,W)
    block('plain',x,.359,3.032,.197,.266,.064,0x74a88a,W)
    block('plain',x,.449,3.078,.291,.099,.045,0x395b4d,W)
  }
  for(const [i,x] of xs.entries()){
    const h=3.412
    const line=Array.from({length:18},(_,j)=>[j*.153-1.3,.036*Math.sin(j*.769+i)])
    relief(g,x,h,line,.027,-.109,i===4?0x437961:0xac7732,true)
    relief(g,x-1.32,h,[[-.098,0],[.03,.061],[.134,.048]],.041,-.095,green,true)
  }
  // The actual protective balustrade has a short stone finial. Scale
  // that detail independently of the higher ceremonial stair railings.
  const low={...g,block:(m,x,n,h,w,d,y,...a)=>root.block(m,x,n,.12+.72*(h-.12),w*.78,d*.8,y*.72,...a),
    drum:(m,x,n,h,r,R,y,...a)=>g.drum(m,x,n,.12+.72*(h-.12),r*.81,R*.81,y*.72,...a),
    quad:(m,p,...a)=>quad(m,p.map(([x,n,h])=>[x,n,.12+.72*(h-.12)]),...a),
    band:(m,p,q,h,...a)=>g.band(m,[p[0],p[1],.12+.72*(p[2]-.12)],[q[0],q[1],.12+.72*(q[2]-.12)],h*.72,...a)}
  balustrade(low,[-15.701,1.381,.12],[15.701,1.381,.12],false,W)
  for(const s of signs)balustrade(low,[s*15.701,1.381,.12],[s*15.701,-.44,.12],false,W)
}

function valueRoom(g,w,d){
  const {block,drum}=g
  const span=(w-1.16)/5
  block('base',0,0,.09,w,d-.18,.31,grey,B)
  block('plaster',0,.18,.37,w-.59,d-.98,3.27,plaster,W)
  for(let j=0;j<5;j++){
    const x=(j-2)*span
    block('plain',x,-d/2+.597,.38,span-.1,.12,3.22,wood,B)
    block(j===2?'door':'panel',x,-d/2+.493,j===2?.42:.97,span-.37,.164,j===2?2.81:2.31,j===2?0xb48972:0x726558,B)
    if(j!==2){
      for(let i=-4;i<=4;i++)block('plain',x+i*.224,-d/2+.404,1.04,.044,.066,2.2,wood,B)
      for(const h of [1.14,1.43,2.65,3.13])block('plain',x,-d/2+.397,h,span-.36,.074,.065,wood,B)
    }
  }
  for(let j=0;j<=5;j++){
    const x=(j-2.5)*span
    drum('base',x,-d/2+.31,.34,.18,.157,.17,stone,B,8)
    drum('column',x,-d/2+.31,.51,.121,.117,3.06,0xd59477,B,10)
  }
  block('tie',0,-d/2+.29,3.245,w-.35,.204,.338,pale,B,2.56)
  pitchRoof(g,w+.167,d+.296,3.715,4.913,true)
}

function sideDoor(g){
  const {block}=g
  for(const s of signs){
    block('base',s*1.664,0,.095,.635,1.529,.57,stone,W)
    block('plaster',s*1.664,0,.665,.61,1.212,4.86,plaster,W)
    block('column',s*1.346,.011,.156,.139,1.45,3.45,0xc98878,B)
    block('door',s*1.21,.04,.162,.173,1.121,3.439,0xba8d75,B)
    block('tie',0,s*.741,3.61,3.56,.251,.346,pale,B)
  }
  block('plaster',0,0,3.602,3.339,1.228,1.92,plaster,W)
  pitchRoof(g,4.247,2.378,4.113,4.87,true)
  pitchRoof(g,4.107,1.684,5.663,6.338,true)
}
function enclosure(shop,a,b,h,depth=1.11){
  const [x,y]=a,[u,v]=b,w=Math.hypot(x-u,y-v)
  const g=frame(shop,(x+u)/2,(y+v)/2,Math.atan2(v-y,u-x))
  g.block('base',0,0,.079,w+.057,depth+.134,.648,stone,W,2.363)
  g.block('plaster',0,0,.727,w+.057,depth,h-1.34,plaster,W)
  pitchRoof(g,w+.07,depth+.379,h-.476,h+.157,true)
}

function court(shop,ways){
  const floor=ways.get(42310572)?.p
  if(floor)shop.horizontal('court',floor,.112,0xc8c2b8,'ground',.548,.328)
  shop.block('path',352.29,526.012,.088,8.991,3.545,.04,stone,'road',1.092)
  const axial=ways.get(146020933)?.p
  if(axial?.length>1){
    const [[x,y],[u,v]]=axial
    const g=frame(shop,(x+u)/2,(y+v)/2,Math.atan2(u-x,y-v))
    const d=Math.hypot(u-x,y-v)
    g.block('path',0,0,.113,2.415,d,.019,0xe2d9c6,'road',1.19)
    for(const i of signs)g.block('slab',i*1.31,0,.116,.184,d,.023,stone,'road',1.52)
  }
  // Bronze water vats and stone feet flank the axial way in the museum
  // view. Their centres are estimated from the arch axes.
  for(const k of signs){
    const x=295.87+k*3.98,n=537.96-k*.049
    for(const [m,h,r,R,y,c] of [['base',.111,.628,.61,.218,stone],['plain',.329,.409,.726,.596,0x483730],
      ['plain',.925,.726,.681,.224,0x514339],['plain',1.149,.681,.747,.067,0x342f29],
      ['plain',1.216,.671,.672,.005,0x1e2322]])shop.drum(m,x,n,h,r,R,y,c,B,22)
    for(const s of signs)shop.drum('plain',x+s*.705,n,.88,.072,.088,.134,0x665345,B,9)
  }
  enclosure(shop,[235.974,542.716],[283.44,542.092],8.91,1.84)
  // The eastern north wall belongs to building 41657461. Add only the
  // portion of its stepped crown in front of this court.
  const east=frame(shop,332.123,543.814,.0024)
  east.block('plaster',0,0,5,50.091,3.11,2.796,plaster,W)
  pitchRoof(east,50.33,3.594,7.921,9.024,true)
  // Close the wall behind the relief. The two outer runs face the
  // existing service ranges and meet the east gate, outside of Xiqing.
  enclosure(shop,[235.085,511.214],[281.349,511.294],3.04)
  enclosure(shop,[281.349,511.294],[312.586,511.352],3.024,1.43)
  enclosure(shop,[312.586,511.352],[355.915,511.42],3.04)
  enclosure(shop,[357.209,542.183],[356.015,527.841],6.256)
  enclosure(shop,[355.999,524.174],[355.915,511.42],6.256)
}

// The three contiguous outlines south of the screen show one grey roof
// line in the two orthophotos. Window spacing and ridge height estimated.
function southRange(g,w,bays){
  g.block('base',0,0,.068,w,9.46,.396,grey,B,2.19)
  g.block('plaster',0,0,.464,w-.06,9.16,2.881,0xc79e92,W)
  const step=w/bays
  for(let j=0;j<bays;j++){
    const x=(j+.5-bays/2)*step,door=j===Math.floor(bays/2)
    g.block(door?'door':'lattice',x,-4.612,door?.47:1.236,step-.347,.122,door?2.496:1.732,0xba9381,B)
    g.block('plain',x-step/2+.076,-4.72,.464,.157,.154,2.586,wood,B)
  }
  g.block('plain',0,-4.671,2.964,w,.195,.287,wood,B)
  pitchRoof(g,w,10.434,3.4,5.227)
}
export function buildHuangjimen(shop,ways){
  const ids=[]
  function add(id,angle,fn,dx=0,dn=0){
    const a=ways.get(id)
    if(!a)return
    fn(frame(shop,a.x+dx,a.n+dn,angle))
    ids.push(id)
  }
  add(41661998,-.0098,mainGate,.601,-.028)
  add(41661995,.01017,screen)
  add(40591202,-.017,value=>valueRoom(value,15.09,3.719))
  add(40591203,-.005,value=>valueRoom(value,15.041,3.986))
  add(43519298,-Math.PI/2-.0021,sideDoor)
  add(40591186,-.0032,g=>southRange(g,49.01,15))
  add(40591188,-.0057,g=>southRange(g,14.587,5))
  add(40591187,-.0032,g=>southRange(g,49.01,15))
  if(ways.has(41661998)&&ways.has(41661995))court(shop,ways)
  return ids
}
