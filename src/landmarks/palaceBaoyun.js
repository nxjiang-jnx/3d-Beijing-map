import {frame,roofKit} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {signs} from './palaceSurface.js'

// 宝蕴楼与咸安门。故宫博物院，2013 年修缮开工说明与外景照片。
// https://www.dpm.org.cn/classify_detail/180962.html
// https://img.dpm.org.cn/Uploads/Picture/dc/60278.jpg (north range)
// https://img.dpm.org.cn/Uploads/Picture/dc/60282.jpg (wing and paired stairs)
// https://img.dpm.org.cn/Uploads/Picture/dc/60281.jpg (terrace and eaves)
// https://www.dpm.org.cn/explore/building/236576.html (Xian'an Gate)
// https://img.dpm.org.cn/Uploads/Picture/dc/8279[1024].jpg (vertical tablet)
// https://zh.wikipedia.org/wiki/宝蕴楼
// © OpenStreetMap contributors, ways 40586549, 40542452. The footprint
// describes the outer eaves, including the two narrow connecting galleries.
// June and December BJ-3 tiles 1_-1_-1 and 1_-1_0 show three hipped roofs.
// The floor areas, ruled render, outer ironwork and ox-tongue roof tiles
// are documented. Heights, rear openings and shutter angles are estimates.
const B='building',R='roof',W='wall',pi=Math.PI
const pale=0xe4d6be,sand=0xb8a78e,iron=0x3f3831,base=0x907968

// Openwork outer iron leaves, separate from the recessed glazed sash.
// The hinge is forward of the jamb so that each leaf can fold outwards.
function shutter(g,x,n,y,k,angle){
  const f=frame(g,x+k*.544,n-.205,-k*angle)
  const metal=0x403c34,light=0x786c58
  for(const a of [0,.474])f.block('plain',k*a,0,y,.043,.056,2.018,metal,B)
  for(const b of [.02,1.98])f.block('plain',k*.235,0,y+b,.506,.057,.039,metal,B)
  for(const z of [.19,1.71])f.drum('plain',0,.041,y+z,.037,.037,.178,light,B,7)
  const cross=(a,b,c,d,off,col)=>{
    const r=.012/Math.hypot(c-a,d-b),u=r*(d-b),v=r*(c-a)
    const p=(w,z)=>[k*w,off,y+z]
    f.quad('plain',[p(a-u,b+v),p(a+u,b-v),p(c+u,d-v),p(c-u,d+v)],col,B)
  }
  for(let j=0;j<4;j++){
    const b=.052+.479*j
    for(const t of [0,.474]){
      cross(t,b,.237,b+.239,-.013,light)
      cross(.237,b+.239,t,b+.479,-.012,metal)
    }
    f.block('plain',k*.237,-.013,y+b+.2,.054,.035,.075,0x8a795d,B)
  }
}

// Keep the brick core out of the window recesses. UVs are referenced
// to the floor datum, including the narrow pieces under the sills.
function renderWall(g,w,n,bays,shade){
  const panel=(l,r,b,t)=>{
    if(r-l<.001||t-b<.001)return
    g.quad('baoCement',[[l,n,b],[r,n,b],[r,n,t],[l,n,t]],shade,W,
      (r-l)/5.92,(t-b)/4.352,(l+w/2)/5.92,(b-1.62)/4.352)
  }
  let start=-w/2
  for(const {x,upperOnly} of bays){
    const a=x-.54,b=x+.54
    panel(start,a,1.612,9.39)
    panel(a,b,1.612,upperOnly?6.42:2.43)
    if(!upperOnly)panel(a,b,4.52,6.42)
    panel(a,b,8.51,9.39)
    start=b
  }
  panel(start,w/2,1.612,9.39)
  // Subtle runoff directly below the projecting roof edge.
  g.band('plain',[-w/2,n-.007,9.025],[w/2,n-.007,9.025],.16,0x884732,W)
}

// Basements have arched heads. The long openings at both upper levels
// have separate mouldings and drip caps, with a panel below the sill.
function windowBay(g,x,n,upperOnly=false,key=0,open=false){
  const {block,band,quad}=g
  const strip=(a,b,h,y,off,color)=>band('plain',[x+a,n-off,y],[x+b,n-off,y],h,color,B)
  if(!upperOnly){
    // The basement projects 105 mm beyond the upper masonry.
    const inset=.105
    strip(-.5,.5,.48,.31,inset+.038,0x211e1a)
    for(let j=-3;j<=3;j++){
      const a=j*.126
      block('plain',x+a,n-inset-.06,.296,.024,.037,.49+.17*Math.sqrt(1-4*a*a),0x665c4c,B)
    }
    block('plain',x,n-inset-.069,.635,1.02,.045,.032,0x4b453d,B)
    for(const k of signs)strip(k*.55-.056,k*.55+.056,.52,.29,inset+.089,pale)
    const arc=(i,r,z,o)=>[x+r*Math.sin(i*pi/16),n-inset-o,.79+z*Math.cos(i*pi/16)]
    for(let i=-8;i<8;i++){
      quad('plain',[[x+.5*Math.sin(i*pi/16),n-inset-.038,.77],[x+.5*Math.sin((i+1)*pi/16),n-inset-.038,.77],
        arc(i+1,.5,.168,.038),arc(i,.5,.168,.038)],iron,B)
      quad('plain',[arc(i,.5,.168,.089),arc(i+1,.5,.168,.089),arc(i+1,.61,.277,.089),arc(i,.61,.277,.089)],pale,B)
    }
  }
  for(const y of upperOnly?[6.42]:[2.43,6.42]){
    const variant=(key+(y>5?3:0))%8
    const p=(a,r,b)=>[x+a,n+r,y+b]
    const box=(a,b,c,d,r)=>[p(a,r,c),p(b,r,c),p(b,r,d),p(a,r,d)]
    quad('plain',box(-.545,.545,0,2.09,.196),iron,B)
    quad('baoPane',box(-.492,.492,.095,1.998,.18),0xffffff,B,.245,.49,
      .0025+.25*(variant%4),.005+.5*(variant>>2))
    for(const a of [-.54,.54])
      quad('plain',[p(a,0,0),p(a,.196,0),p(a,.196,2.09),p(a,0,2.09)],0x866d59,B)
    for(const b of [0,2.09])
      quad('plain',[p(-.54,0,b),p(.54,0,b),p(.54,.196,b),p(-.54,.196,b)],b?0x715640:0xb29c83,B)
    block('plain',x,n+.138,y+.072,.051,.059,1.946,0x705c48,B)
    block('plain',x,n+.125,y+1.573,1.048,.079,.056,0x907658,B)
    for(const k of signs){
      const angle=open?(k>0?1.004:.858):0
      if(open)shutter(g,x,n,y+.033,k,angle)
      else{
        for(let i=1;i<=3;i++)block('plain',x+k*i*.132,n+.059,y+.082,.018,.031,1.939,0x564d40,B)
      }
    }
    if(!open)for(const b of [.493,1.041,1.621])
      block('plain',x,n+.063,y+b,1.063,.032,.029,0x463a32,B)
    for(const k of signs){
      block('plain',x+k*.63,n-.086,y-.05,.16,.187,2.281,pale,B)
      block('plain',x+k*.625,n-.14,y-.473,.117,.19,.35,sand,B)
      block('plain',x+k*.65,n-.107,y+1.879,.246,.224,.161,sand,B)
    }
    strip(-.56,.56,.328,y-.464,.081,base)
    for(const b of [-.448,-.219])block('plain',x,n-.094,y+b,1.104,.059,.035,0xc9b29a,B)
    for(const [z,w,depth,h,c] of [[-.51,1.45,.17,.071,pale],[-.171,1.49,.27,.16,sand],
      [-.058,1.65,.36,.101,pale],[2.061,1.49,.174,.127,pale],[2.203,1.64,.247,.087,sand]])
      block('plain',x,n-depth/2+.005,y+z,w,depth,h,c,B)
  }
}

function elevation(g,w,d,front,main,end=false){
  const {block}=g,n=-d/2,bays=[]
  // Photo 60282 has two ground-floor windows either side of a door
  // and three above. The two wings do not repeat the north range.
  const half=end?1:main?6:1
  for(let j=-half;j<=half;j++){
    if(j===0&&(end||front&&main))continue
    const x=end?j*1.86:main?j*3.128+(front?Math.sign(j)*.79:0):j*4.29
    bays.push({x,upperOnly:front&&!j,key:j+half+(front?0:5),
      open:front&&(!main||Math.abs(j)<5)||end&&j<0})
  }
  renderWall(g,w,n,bays,front?0xfffaf1:0xf8f1e9)
  for(const b of bays)windowBay(g,b.x,n,b.upperOnly,b.key,b.open)
  if(end)return
  for(let j=1;j<w/2;j+=2.47)for(const k of signs){
    block('plain',j*k,n-.19,8.87,.142,.42,.469,iron,B)
    block('plain',j*k,n-.353,9.24,.185,.725,.13,base,B)
  }
  for(const k of signs){
    const x=(main?10.95:2.46)*k
    g.drum('plain',x,n-.117,.3,.061,.067,9.14,0x68615a,B,7)
    for(const z of [1.87,5.32,8.65])g.drum('plain',x,n-.117,z,.082,.082,.11,sand,B,7)
  }
}

// The scalloped eave appears against the sky. Give the last row a rolled
// edge and a real underside. On the slope retain the drop between rows.
function tiledHip(g,w,d,z,rise){
  const {quad,block}=g
  for(let a=0;a<4;a++){
    const site=frame(g,0,0,a*pi/2)
    const span=a%2?d:w,depth=a%2?w:d,rows=28
    const pt=(x,t,h)=>[x,-depth/2+t*d/2,z+rise*t+h]
    const count=Math.ceil(span/.254),pitch=span/count
    for(let i=0;i<count;i++){
      const left=-span/2+i*pitch
      const colour=[0x696b65,0x72756e,0x79786f,0x626661,0x797871][(i*3+a)%5]
      const edge=(j,lift)=>pt(left+pitch*j/6,-.29*Math.sin(Math.PI*j/6)/rows,lift)
      for(let j=0;j<6;j++){
        const b=edge(j,.031),c=edge(j+1,.031)
        site.quad('plain',[edge(j,.002),edge(j+1,.002),c,b],0x4d4c46,R)
        site.quad('plain',[b,c,pt(c[0],.16/rows,.029),pt(b[0],.16/rows,.029)],colour,R)
      }
    }
    for(let j=0;j<rows;j++){
      const t=j/rows,u=(j+1)/rows,half=(span-d*t)*.5,top=(span-d*u)*.5
      const start=j?t:.16/rows
      const ends=[[-half,start,.029],[half,start,.029],[top,u,0]]
      if(top>1e-6)ends.push([-top,u,0])
      const uv=ends.map(([x,v])=>[(x+span/2)/pitch/16,v*rows/16])
      site.face('baoScale',ends.map(v=>pt(...v)),0xffffff,R,uv)
      if(j)site.quad('plain',[pt(-half,t,0),pt(half,t,0),pt(half,t,.029),pt(-half,t,.029)],0x464841,R)
    }
    const end=span/2-d/2
    site.quad('plain',[pt(span/2-.103,0,.027),pt(span/2,0,.102),pt(end,1,.102),pt(end-.103,1,.027)],0x575851,R)
    site.quad('plain',[pt(-span/2,0,.102),pt(-span/2+.103,0,.027),pt(-end+.103,1,.027),pt(-end,1,.102)],0x68675e,R)
    site.block('plain',0,-depth/2+.048,z-.165,span,.117,.164,0x433b30,B)
    site.block('plain',0,-depth/2+.109,z-.216,span-.24,.177,.055,0x665745,B)
  }
  block('plain',0,0,z+rise-.041,w-d+.16,.154,.129,0x505450,R)
  quad('plain',[[-w/2,-d/2,z],[w/2,-d/2,z],[w/2,d/2,z],[-w/2,d/2,z]],iron,R)
}

// Reclining stone lions on the corners of the north balcony. The turned
// head, raised haunch and coiled tail follow the side view in 60281.
function balconyLion(g,x,n,z,k){
  const stone=0xd2bfa2,shadow=0xa99577
  function lobe(u,v,h,r,b,a,col=stone,count=8,rows=5){
    const shell=[]
    for(let j=0;j<=rows;j++){
      const t=(j/rows-.5)*pi,q=j===0||j===rows?0:Math.cos(t)
      const ring=[]
      for(let i=0;i<=count;i++){
        const angle=i%count*2*pi/count
        ring.push([[x+k*(u+r*Math.cos(angle)*q),n+v+b*Math.sin(angle)*q,z+h+a*Math.sin(t)],i/count,j/rows])
      }
      shell.push(ring)
    }
    g.grid('plain',shell,col,B)
  }
  g.block('plain',x,n,z-.125,.804,.517,.094,shadow,B)
  g.block('plain',x,n,z-.031,.827,.535,.055,pale,B)
  // In profile the flank is narrow above the two bent rear legs.
  // Keep the chin above the chest and the forepaws flat on the plinth.
  lobe(.055,.006,.171,.267,.126,.101,stone,13,7)
  lobe(.212,.004,.152,.121,.134,.121)
  lobe(-.126,.001,.204,.13,.135,.169)
  for(const a of signs){
    lobe(-.171,a*.089,.119,.066,.048,.105)
    lobe(-.233,a*.096,.045,.116,.05,.042,stone)
    lobe(.185,a*.108,.122,.094,.05,.091)
    lobe(.231,a*.108,.065,.086,.05,.05)
    lobe(.108,a*.118,.037,.086,.041,.038)
    for(let j=-1;j<=1;j++)lobe(-.328,a*.096+j*.028,.038,.041,.016,.026,pale,6,4)
    lobe(-.149,a*.094,.414,.043,.04,.048,stone)
    lobe(-.189,a*.091,.42,.02,.025,.023,shadow,6,4)
  }
  lobe(-.193,-.011,.343,.114,.116,.115,stone,12,7)
  for(const a of signs){
    const v=a*.061-.01
    lobe(-.279,v,.355,.032,.037,.029,0x978363,8,5)
    lobe(-.302,v,.354,.018,.023,.018,0xc8b596,7,4)
    lobe(-.292,v,.381,.031,.056,.019,pale,7,4)
    lobe(-.263,v+a*.025,.316,.042,.038,.033,stone)
    lobe(-.305,a*.033-.01,.319,.042,.041,.032,pale)
  }
  lobe(-.296,-.011,.279,.036,.061,.024,0x958166)
  lobe(-.293,-.011,.262,.045,.063,.021,stone)
  lobe(-.335,-.011,.336,.022,.038,.018,shadow)
  // Three staggered courses of carved curls wrap the nape. The small
  // centres face radially outwards, leaving a shadow line in each curl.
  for(let j=0;j<3;j++){
    for(let i=0;i<9;i++){
      const t=(i+.5*(j%2))*.409-.164
      const a=-.163+.047*j,b=.128*Math.cos(t),h=.29-.027*j+.16*Math.sin(t)
      lobe(a,b,h,.036,.033,.034,j===2?0xbca88b:stone,7,4)
      lobe(a+.003,b*1.222,h+.027*Math.sin(t),.014,.013,.015,shadow,5,3)
    }
  }
  for(let j=0;j<14;j++){
    const t=j*.316
    lobe(.289+.059*Math.sin(t),-.077,.181+.094*(1-Math.cos(t))*.5,.023,.026,.022,stone,6,4)
  }
}

function entrance(g,d,main){
  const {block,band,quad,drum}=g,n=-d/2
  const width=main?3.94:2.34,run=main?2.43:1.33
  const door=(y,h,w)=>{
    band('plain',[-w/2,n-.048,y],[w/2,n-.048,y],h,0x232329,B)
    for(const k of signs){
      block('plain',k*w*.41,n-.09,y,w*.18,.15,h,iron,B)
      block('plain',k*w*.165,n-.067,y,w*.31,.033,h-.127,0x372e25,B)
      for(let j=0;j<3;j++)
        block('plain',k*w*.165,n-.091,y+.109+j*(h-.197)/3,w*.275,.02,(h-.197)/3-.134,0x221f1d,B)
      block('plain',k*.084,n-.12,y+.957,.038,.041,.271,0x96764c,B)
      block('plain',k*(w+.18)*.5,n-.102,y,.198,.212,h,pale,B)
    }
    block('plain',0,n-.118,y+h,w+.433,.24,.161,sand,B)
  }
  door(1.636,3.48,width*.78)
  if(main)door(5.69,2.826,1.57)
  block('base',0,n-run*.5,0.094,width+1.11,run+.08,1.522,0xb4a692,B,1.41)
  block('slab',0,n-run*.5,1.616,width+1.27,run+.166,.076,pale,B,.96)
  for(let j=0;j<10;j++){
    const h=1.69-.158*j
    for(const k of main?[0]:signs){
      const x=k*((width+1.16)/2+.158+.316*j),b=main?n-run-.158-.316*j:n-.694
      block('base',x,b,.102,main?width:.316,main?.316:1.32,h-.102,0xc3b9a7,B,1.02)
      block('plain',x,b,h-.038,main?width+.062:.345,main?.343:1.37,.042,pale,B)
    }
  }
  for(const k of signs){
    const edge=(j,a,h)=>main?[k*(width/2+a),n-run-j*3.16,h]:
      [k*((width+1.16)/2+j*3.16),n-1.357-a,h]
    const q=(j,a)=>edge(j,a,1.877-j*1.603)
    quad('plain',[q(0,0),q(0,.197),q(1,.197),q(1,0)],sand,B)
    quad('base',[edge(0,.197,.11),edge(1,.197,.11),q(1,.197),q(0,.197)],0xb9ad9a,B,2,1)
  }
  const wall=n-run
  for(const [z,h,delta,c] of [[5.22,.148,0,sand],[5.368,.21,.097,pale],[5.578,.157,.234,sand]])
    block('plain',0,n-run*.5,z,width+1.26+delta,run+delta,h,c,B)
  const side=width/2+.63
  quad('plain',[[-side,wall,5.22],[side,wall,5.22],[side,n,5.22],[-side,n,5.22]],0x90806b,B)
  for(const k of signs){
    block('slab',k*(side-.125),wall+.137,1.696,.275,.283,.282,sand,B)
    block('plain',k*(side-.125),wall+.137,1.978,.312,.312,.082,pale,B)
  }
  if(!main){
    for(const k of signs){
      // Cantilever brackets slope up to the rain hood. The landing
      // between the two flights carries a framed rectangular blind panel.
      for(let i=0;i<6;i++)block('plain',k*1.201,n-.174-.073*i,4.617+i*.099,
        .273+i*.026,.331+i*.147,.101,i===5?pale:sand,B)
      block('slab',k*1.438,wall-.038,.161,.19,.19,1.517,0xcab7a2,B)
    }
    block('base',0,wall-.061,.209,2.698,.104,1.23,0xb4a795,B,1.53)
    for(const k of signs){
      block('slab',k*1.247,wall-.124,.278,.129,.102,1.091,0xb8a993,B,.68)
      block('base',k*1.205,wall-.184,1.161,.202,.188,.255,0xbfae93,B,.62)
      for(let j=0;j<5;j++){
        const x=k*(1.69+j*.643)
        const h=1.782-j*.316
        block('slab',x,n-1.46,h-.094,.081,.192,.12,0xb6a387,B,.58)
      }
    }
    for(const z of [.183,1.351])
      block('slab',0,wall-.124,z,2.649,.128,.121,0xbfac91,B,1.16)
    block('slab',0,wall-.145,.312,2.287,.046,.999,0xb7a992,B,1.4)
    for(let i=-3;i<=3;i++)block('plain',i*.234,n-.166,4.341,.053,.063,.771,sand,B)
    for(const z of [4.319,4.705,5.072])block('plain',0,n-.174,z,1.671,.083,.048,sand,B)
    return
  }
  for(const k of signs){
    for(const b of [wall+.24,n-.29]){
      block('slab',k*2.259,b,1.692,.58,.59,3.555,0xcab699,B,1.47)
      block('base',k*2.259,b,1.694,.86,.79,.81,0xc7b498,B,1.03)
      for(const [z,w] of [[1.694,.949],[2.398,.914],[2.539,.727],[4.89,.718],[5.118,.869]])
        block('slab',k*2.259,b,z,w,w-.029,.132,pale,B,.89)
      block('slab',k*2.259,b-.295,2.716,.338,.03,1.964,0xc3af92,B,1.26)
    }
    block('plain',k*2.46,n-run*.5,5.73,.287,run,.793,sand,B)
    balconyLion(g,k*2.19,wall+.16,6.774,k)
    for(const y of [5.765,6.452])block('plain',k*2.46,n-run*.5,y,.352,run+.083,.096,pale,B)
    for(const j of [0,1,2,3])block('plain',k*2.616,n-.306-j*.565,5.916,.04,.431,.432,base,B)
  }
  block('plain',0,wall+.14,5.73,5.183,.297,.824,sand,B)
  block('plain',0,wall+.14,6.545,5.36,.417,.104,pale,B)
  for(let i=-3;i<=3;i++){
    block('plain',i*.692,wall-.019,5.865,.566,.042,.527,base,B)
    block('plain',i*.692,wall-.042,5.914,.487,.027,.423,0xc7b399,B)
    for(const k of signs)block('plain',i*.692+k*.196,wall-.058,5.967,.044,.019,.307,sand,B)
    drum('plain',i*.692,wall-.065,6.033,.079,.043,.201,0xdbc7a9,B,6)
  }
  for(let j=-7;j<=7;j++)block('plain',j*.332,wall-.053,5.368,.202,.082,.15,pale,B)
}

// Simplified lettering in relief. The proportions of the three characters
// follow each vertical tablet, not a reproduction of the calligraphy.
const relief={
  咸:'09 12 92,60 63 77 99 98,81 90,24 54,26 56 58 28 26,94 79 59',
  安:'40 51,03 02 92 93,43 26 99,05 95,74 67 49 19',
  門:'09 00 40 44 04,02 42,64 60 90 99 89,62 92,64 94',
  寶:'40 51,02 01 91 92,03 33,13 15,04 34,05 35,62 43 93,54 94,55 95 94,73 75,26 86 88 28 26,27 87,38 19,68 89',
  蘊:'01 91,30 32,70 72,22 03 23 05 35 34,15 19,07 08,37 38,42 92 95 45 42,62 54,63 84,46 96 98 48 46,66 68,76 78,39 99',
  樓:'02 32,10 19,14 07,14 36,41 81 83 43 41,32 92,60 65,44 84 85 45 44,37 97,66 48 99,86 78 49'
}
function inscription({quad},text,n,z,size,col){
  for(const [j,letter] of [...text].entries())for(const chain of relief[letter].split(',')){
    const pts=chain.split(' ').map(([a,b])=>[(a-4.5)*size/10,z+(1-j)*size*1.172+(4.5-b)*size/10])
    for(let i=1;i<pts.length;i++){
      const [a,b]=pts[i-1],[c,d]=pts[i],r=.036*size/Math.hypot(c-a,d-b)
      const u=r*(b-d),v=r*(c-a)
      quad('plain',[[a-u,n,b-v],[a+u,n,b+v],[c+u,n,d+v],[c-u,n,d-v]],col,B)
    }
  }
}

function pediment({block,face,quad},d){
  const n=-d/2-.713
  block('plain',0,n+1.68,9.11,5.12,3.49,1.047,sand,B)
  for(const a of [n-.07,n+3.4])face('plain',[[-2.56,a,10.15],[2.56,a,10.15],[0,a,12.48]],pale,B)
  for(const k of signs){
    const p=(x,b,z)=>[k*x,n+b,z]
    quad('plain',[p(2.7,-.19,10.128),p(2.7,3.5,10.128),p(0,3.5,12.58),p(0,-.19,12.58)],0x585952,R)
    quad('plain',[p(2.7,-.19,10.128),p(2.7,-.19,9.947),p(0,-.19,12.399),p(0,-.19,12.58)],pale,B)
    block('plain',1.28*k,n-.093,9.64,.595,.074,.799,iron,B)
    block('plain',2.38*k,n-.083,8.78,.37,.387,1.247,pale,B)
  }
  block('plain',0,n-.087,9.53,.946,.18,1.922,base,B)
  block('plain',0,n-.185,9.63,.805,.058,1.692,pale,B)
  inscription({quad},'寶蘊樓',n-.219,10.49,.453,0x715f4b)
}

function building(g,main){
  const {block}=g,w=main?43.6:13.75,d=(main?376.8:118.2)/w
  block('base',0,0,.094,w+.21,d+.21,1.526,0xba9c84,W,2.3)
  for(const [z,h,k,col] of [[.13,.23,.33,base],[1.422,.159,.37,pale],[1.58,.116,.26,sand],
    [5.46,.141,.23,sand],[5.602,.122,.296,pale],[9.184,.129,.23,sand],[9.313,.147,.534,iron]])
    block('plain',0,0,z,w+k,d+k,h,col,W)
  for(const k of signs){
    elevation(frame(g,0,0,k<0?0:pi),w,d,k<0,main)
    const end=frame(g,0,0,k*pi/2)
    elevation(end,d,w,false,main,true)
  }
  entrance(g,d,main)
  tiledHip(g,w+1.85,d+1.77,9.46,main?3.355:3.144)
  if(main)pediment(g,d)
}

function passage({block,drum},d){
  // The sides of the galleries in 60278 and 60282 are solid, with
  // recessed panels between the columns and vents in the lower plinth.
  block('base',0,0,.104,3.55,d,1.373,0xb5a187,W,1.07)
  for(const z of [1.697,5.72]){
    block('slab',0,0,z-.242,3.61,d,.242,pale,B,1.21)
    for(const k of signs){
      const x=k*1.6
      block('slab',x,0,z,.209,d,.805,0xb6a088,B,1.52)
      for(const y of [.08,.769])block('slab',x,0,z+y,.321,d,.108,pale,B,1.46)
      for(let j=0;j<4;j++){
        const y=(j/4-.375)*d
        block('base',x+k*.111,y,z+.214,.068,d*.201,.448,0xbba78c,B,1.24)
        if(z<3)block('slab',k*1.79,y,.29,.082,d*.196,.902,0xb5a08a,B,1.19)
      }
      for(const j of [-1,0,1]){
        const y=j*(d-.392)/2
        drum('slab',x,y,z,.201,.17,3.8,0xd4c7ae,B,12)
        for(const b of [.824,3.57])drum('plain',x,y,z+b,.231,.218,.171,pale,B,12)
      }
    }
  }
  block('baoScale',0,0,9.43,3.83,d,.157,0xddded9,R,4.1)
  for(const k of signs)block('plain',k*1.799,0,9.23,.192,d,.217,0x483e33,B)
}

// The museum's close-up of 咸安門 shows a blue vertical tablet, a bowed
// red timber frame, scrolls on the shoulders and two lower drops.
function gateTablet(g){
  const {block,quad}=g,z=5.54
  const cinnabar=0x9d493a,edge=0xb06853,umber=0x743529
  block('plain',0,-4.174,z-.722,1.216,.482,1.474,umber,B)
  block('plain',0,-4.394,z-.711,1.113,.097,1.427,0xc69952,B)
  block('plain',0,-4.454,z-.675,1.05,.067,1.356,0x20417b,B)
  function border(inside,outside,count){
    for(let j=0;j<count;j++){
      const a=j/count,b=(j+1)/count
      const p=inside(a),q=inside(b),r=outside(b),s=outside(a)
      const at=([x,u],n)=>[x,n,z+u]
      const p0=at(p,-4.508),p1=at(q,-4.508),q0=at(s,-4.489),q1=at(r,-4.489)
      quad('plain',[p0,p1,q1,q0],cinnabar,B)
      quad('plain',[at(p,-4.436),at(q,-4.436),p1,p0],umber,B)
      quad('plain',[q0,q1,at(r,-4.401),at(s,-4.401)],edge,B)
      quad('plain',[at(s,-4.401),at(r,-4.401),at(r,-4.239),at(s,-4.239)],umber,B)
    }
  }
  function coil(x,y,r,dir){
    const p=(a,scale)=>{
      const t=a*2.37*pi,q=(1-a*.72)*r+scale
      return [x+dir*q*Math.cos(t),-4.541-a*.012,z+y+q*Math.sin(t)]
    }
    for(let i=0;i<24;i++){
      const a=i/24,b=(i+1)/24
      quad('plain',[p(a,-.018),p(a,.018),p(b,.018),p(b,-.018)],edge,B)
    }
  }
  for(const k of signs){
    border(a=>[k*.542,(a-.5)*1.387],
      a=>[k*(.668+.078*Math.sin(a*3*pi)-.041*Math.sin(a*5*pi)),(a-.5)*1.425],25)
    border(a=>[(a-.5)*1.084,k*.695],a=>[(a-.5)*1.656,
      k*(.787+.138*Math.sin(a*pi)**5+.07*Math.cos(4*pi*a))],28)
    coil(k*.659,.753,.11,k)
    coil(k*.634,-.704,.102,-k)
    block('plain',k*.637,-4.363,z-.928,.196,.204,.218,umber,B)
    block('plain',k*.631,-4.422,z-.886,.149,.155,.146,cinnabar,B)
  }
  inscription(g,'咸安門',-4.495,z,.379,0xecca78)
}

function xianan(g){
  const {block,drum}=g
  block('base',0,0,.094,21.95,8.241,.651,0xc7b9a5,B,2.27)
  block('slab',0,0,.745,22.13,8.463,.121,pale,B,1.1)
  for(const k of signs){
    for(let i=0;i<4;i++)block('base',0,k*(4.37+i*.331),.091,5.79,.34,.775-i*.18,pale,B,1.4)
    block('plaster',k*6.351,0,.866,6.578,4.46,4.578,0xd4a393,W)
    block('door',k*2.9,-.893,.884,.211,2.38,4.37,0xb06856,B)
    for(const x of [-9.53,-3.08,3.08,9.53]){
      drum('base',x,k*3.193,.866,.38,.358,.26,pale,B,12)
      drum('column',x,k*3.193,1.126,.285,.251,4.577,0xdf9e8f,B,12)
      drum('cuff',x,k*3.193,5.21,.27,.292,.521,pale,B,12)
    }
    for(const [m,z,h,o] of [['tieLower',5.381,.398,0],['tie',5.779,.43,.29],['dougong',6.209,.391,.62]])
      block(m,0,k*(3.182+o),z,19.79+o*2,.74,h,0xffead0,B,m==='dougong'?1.4:5.52)
  }
  block('plain',0,0,5.317,19.51,6.43,1.285,iron,B)
  gateTablet(g)
  palaceRoof(roofKit(g,.453),0,0,23.88,10.08,6.56,3.364,15.73,0,1,false,true)
}

export function buildBaoyun(shop,ways){
  const ids=[],north=ways.get(40586549),gate=ways.get(40542452)
  if(north){
    const g=frame(shop,north.x,north.n,-.02016)
    g.block('court',0,-6.74,.116,27.02,25.29,0,0xcbbbb0,'ground',.526)
    g.block('path',0,-7.61,.131,5.525,17.26,0,0xd3c7b9,'road',.975)
    building(frame(g,0,10.095,0),true)
    for(const k of signs){
      const x=k*18.103,n=k<0?-6.636:-8.347
      building(frame(g,x,n,-k*pi/2),false)
      const a=n+6.82,b=5.88
      passage(frame(g,k*16.258,(a+b)/2,0),b-a)
    }
    ids.push(north.id)
  }
  if(gate){
    xianan(frame(shop,gate.x,gate.n,-.022))
    ids.push(gate.id)
  }
  return ids
}
