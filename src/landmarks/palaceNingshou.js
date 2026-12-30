import {frame,roofKit} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {pitchRoof} from './palaceChaofang.js'
import {balustrade} from './palaceCourts.js'
import {signs} from './palaceSurface.js'
import {glyph} from './palaceChangyin.js'

// Palace Museum catalogue. Ning Shou Men (five by three bays), Huang Ji
// Dian (nine by five), Ning Shou Gong (seven by three) and the nine-bay
// wings. The rear hall opens in the east secondary bay, not on axis.
// https://www.dpm.org.cn/explore/building/236520.html
// https://www.dpm.org.cn/explore/building/236476.html
// https://www.dpm.org.cn/explore/building/236471.html
// https://img.dpm.org.cn/Uploads/Picture/dc/1628[1024].jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efef346e4a8b.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efef346ebbd8.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efef763d5f03.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efef763d2b82.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efef763da141.jpg
// © OpenStreetMap contributors, ODbL. The three eaves and court outlines
// follow palace.json. Heights, bay pitches, sculpture and obscured parts
// are estimates. The inscriptions are simplified hand-drawn strokes.
const B='building',R='roof',W='wall'
const pale=0xe7e1d4,grey=0xb9b1a3,red=0x8f261a,wood=0x65231c
const gold=0xdaba6d,bronze=0x997740,green=0x2b6248,teal=0x226d69,blue=0x163b78
const axis=-.0128,pi=Math.PI
const h=1.868,low=1.338

function podium(g,w,d,z,base=.11){
  g.block('base',0,0,base,w,d,.234,grey,B,2.65)
  g.block('base',0,0,base+.234,w-.187,d-.187,.176,pale,B,2.17)
  g.block('panel',0,0,base+.41,w-.372,d-.372,z-.741-base,pale,B,1.91)
  g.block('base',0,0,z-.331,w-.15,d-.15,.18,pale,B,1.95)
  g.block('slab',0,0,z-.151,w,d,.151,pale,B,1.328)
}
function rail(g,a,b){
  balustrade(g,a,b,false,B)
}
function steps(g,w,run,base,top,carved=false){
  const n=Math.ceil((top-base)/.154),rise=(top-base)/n
  for(let i=0;i<n;i++)g.block('slab',0,-run*(1-(i+.5)/n),base,w,run/n+.003,(i+1)*rise,pale,B,1.49)
  for(const k of signs){
    const x=k*(w/2-.07)
    rail(g,[x,-run,base+.134],[x,0,top])
    if(carved){
      const a=[k*1.15,-run,base+.183],b=[k*1.15,0,top+.136]
      g.band('base',a,b,.116,pale,B,1.4)
    }
  }
  if(carved)g.quad('carving',[[-1.16,-run,base+.287],[1.16,-run,base+.287],
    [1.16,0,top+.252],[-1.16,0,top+.252]],pale,B)
}

// Vertical tablet with Chinese lettering and simplified right-hand relief.
function tablet(g,y,z,w,D,name){
  const block=(u,v,d,a,b,t,c)=>g.block('plain',u,y-d,z+v,a,t,b,c,B)
  block(0,0,0,w,D,.184,wood)
  block(0,.037,.084,w-.08,D-.08,.076,bronze)
  block(0,.164,.131,w-.343,D-.328,.052,blue)
  for(const k of signs){
    block(k*(w-.26)/2,.061,.167,.142,D-.121,.13,gold)
    block(0,k===1?D-.171:.066,.151,w+.024,.105,.167,gold)
    for(let i=0;i<13;i++){
      const t=i*(D-.246)/13
      g.drum('plain',k*(w-.18)/2,y-.223,z+.114+t,.067,.044,.084,i%2?gold:bronze,B,6)
    }
  }
  function ink(x,v,a,b,t){
    const d=Math.hypot(a-x,b-v),u=(b-v)*t/d,r=(x-a)*t/d
    const p=(x,v,s)=>[x+s*u,y-.192,z+v+s*r]
    g.quad('plain',[p(x,v,-1),p(a,b,-1),p(a,b,1),p(x,v,1)],0xffdb80,B)
  }
  const pitch=(D-.476)/3
  for(let j=0;j<3;j++){
    const line=D-.251-j*pitch,m=Math.min(w*.284,pitch*.838)
    glyph(g,-w*.151,y-.207,z+line-m/2,m,m,name[j],0xffdb80)
    const u=w*.152
    ink(u,line,u,line-m,.017*w)
    for(let i=0;i<5;i++){
      const b=line-m*(i+.47)/5,k=i===3||i===1&&j===2?-1:1
      ink(u,b,u+k*m*(.23+.067*(i%3)),b-.121*m,.014*w)
      if(i%2===0)ink(u+k*m*.207,b-.113*m,u,b-.162*m,.012*w)
    }
  }
}

function post(g,x,n,z,top,r){
  g.drum('base',x,n,z,r*1.46,r*1.43,.143,pale,B,12)
  g.drum('plain',x,n,z+.143,r*1.32,r*1.11,.112,grey,B,12)
  g.drum('column',x,n,z+.255,r,r*.957,top-z-.251,0xce947d,B,16)
  g.drum('cuff',x,n,top-.525,r*1.15,r*1.17,.438,pale,B,12)
}

function opening(g,x,n,w,z,H,kind){
  const door=kind==='door',bars=kind==='bars',plain=kind==='plain'
  const foot=door||plain?z+.11:z+.967
  const panel=(m,u,d,y,a,h,c,repeat=1)=>g.band(m,[x+u-a/2,n-d,y],[x+u+a/2,n-d,y],h,c,B,repeat)
  panel('plain',0,0,z,w,H-z,wood)
  panel('lattice',0,.025,H-.856,w-.21,.716,0xc5917e,6)
  for(let i=0;i<4;i++)panel('plain',w*(i/3-.5),.044,H-.852,.107,.896,red)
  if(!door&&!plain){
    panel('plaster',0,.016,z,w,.891,0xd19a87)
    g.block('plain',x,n-.079,z+.883,w,.235,.105,red,B)
  }
  if(plain){
    for(const s of signs){
      const a=w/2-1.106
      panel('lattice',s*(w-a)/2,.051,foot+.764,a,H-foot-1.748,0xa16c54,4)
      panel('plain',s*.534,.054,foot,1.036,H-foot-.913,red)
      g.drum('plain',x+s*.176,n-.16,foot+1.336,.104,.104,.128,gold,B,9)
    }
    panel('plain',0,.067,H-1.723,2.194,.772,0x58241a)
    return
  }
  const count=bars?3:4
  for(let i=0;i<count;i++){
    const a=(w-.206)/count,u=(i+.5-count/2)*a
    if(bars){
      panel('plain',u,.034,foot,a-.112,H-foot-1.024,0x351e1b)
      for(let j=0;j<11;j++)panel('plain',u+a*(j-5)/11,.059,foot,.038,H-foot-.979,red)
      panel('plain',u,.079,(H+foot-.979)/2,a,.094,red)
    }else{
      panel('door',u,.026,foot,a-.067,H-foot-.966,0xe4b08c)
      panel('lattice',u,.042,foot+(door?1.194:.298),a-.143,H-foot-(door?2.361:1.466),0xd39b78,1)
      if(door)panel('bronze',u,.065,foot+.129,a-.224,.864,0xdfb970)
    }
    panel('plain',u-a/2,.066,foot,.078,H-foot-.938,bars?red:0xab6438)
  }
  for(const y of [foot,H-.968,H-.101])g.block('plain',x,n-.066,y,w,.176,.107,red,B)
}

function beam(g,x,n,y,w,ornate){
  g.block('tie',x,n,y,w,.517,.589,0xe8eddb,B,w)
  g.block('plain',x,n-.277,y+.011,w,.069,.044,gold,B)
  g.block('plain',x,n-.281,y+.505,w,.072,.036,teal,B)
  g.block('dougong',x,n-.079,y+.579,w,.713,.724,0xb5caba,B,w/4.9)
  g.block('plain',x,n,y+1.296,w,.964,.245,wood,B)
  for(const s of signs){
    const u=x+s*(w/2-.241)
    g.block('cuff',u,n-.119,y+.394,.459,.671,.458,0xabbeb5,B)
    if(!ornate)continue
    const p=(a,h,d)=>[u-s*a,n-.219-d,y-h]
    for(let i=0;i<12;i++){
      const a=i*.112,b=a+.112,height=t=>.026+.51*Math.exp(-2.2*t)+.045*Math.sin(t*9)
      g.quad('plain',[p(a,0,0),p(a,height(a),0),p(b,height(b),0),p(b,0,0)],bronze,B)
      g.band('plain',p(a,height(a)*.83,.018),p(b,height(b)*.83,.018),.041,gold,B)
    }
  }
}

function palace(g,key){
  const main=key==='huangji',gate=key==='gate',rear=key==='rear'
  const z=gate?low:h
  const model=main?{w:49.07,d:24.9,width:41.81,depth:18.98,H:6.673,r:.335,
    spans:[34,44,49,54,62,54,49,44,34],rows:5}:
    gate?{w:31.08,d:12.81,width:25.12,depth:8.72,H:5.66,r:.262,
      spans:[46,52,55,52,46],rows:3}:
    {w:48.27,d:18.3,width:41.82,depth:13.23,H:6.186,r:.269,
      spans:[53,57,61,65,61,57,53],rows:3}
  const {w,d,width,depth,H,r,spans,rows}=model
  const pitch=width/spans.reduce((a,b)=>a+b),nodes=[-width/2]
  for(const item of spans)nodes.push(nodes.at(-1)+pitch*item)
  const line=depth/2,wall=line-(gate?.26:main?2.88:1.967),back=line-.33
  const eave=H+1.81
  if(!gate)g.block('plaster',0,(back-wall)/2,z,width,back+wall,H-z,0xd7a090,W)
  g.block('plain',0,0,H,width+.703,depth+.71,1.53,wood,B)
  g.block('rafter',0,0,eave-.391,width+1.885,depth+2.18,.152,0x8c6d5d,R,2.59)
  for(const k of signs){
    const row=k<0?g:frame(g,0,0,pi)
    for(const u of nodes)post(row,u,-line,z,H+.646,r)
    for(let i=0;i<spans.length;i++){
      const x=(nodes[i]+nodes[i+1])/2,a=nodes[i+1]-nodes[i],j=i-(spans.length-1)/2
      beam(row,x,-line,H,a,main||rear)
      if(gate){
        if(Math.abs(j)===2){
          if(k<0)row.block('plaster',x,0,z,a-.04,depth-.63,H-z,0xe0aa99,W)
          if(k<0)opening(row,x,-wall-.083,a-.32,z,H,'window')
          else for(const s of signs)row.block('plain',x+s*(a/2-.33),-wall,z+.263,.134,.106,H-z-.417,green,B)
        }else if(k<0){
          const y=back-.116
          for(const s of signs){
            const u=x+s*(a/2-.407)
            row.block('column',u,y,z,.17,.691,H-z,0xb38262,B)
            row.block('door',u-s*.084,y-a*.186,z+.062,.148,a*.461,H-z-.331,0xc58765,B)
            if(j===0)row.block('plain',u-s*.17,y-a*.153,z+.537,.067,.26,1.884,gold,B)
          }
        }
      }else if(k<0){
        opening(row,x,-wall-.041,a-.093,z,H,main?(Math.abs(j)<=1?'door':'window'):j===1?'plain':'bars')
      }else if(Math.abs(j)<=1)opening(row,x,-back-.043,a-.113,z,H,'door')
    }
    const end=frame(g,0,0,k*pi/2)
    for(let j=1;j<rows;j++)post(end,depth*(j/rows-.5),-width/2,z,H+.634,r)
    for(let j=0;j<rows;j++)beam(end,depth*((j+.5)/rows-.5),-width/2,H,depth/rows,false)
    if(rear&&k>0)opening(end,-1.31,-width/2-.093,3.24,z,H,'door')
  }
  const kit=roofKit(g,main?.702:.567)
  if(main){
    palaceRoof(kit,0,0,w,d,eave,2.136,35.7,12.67,1)
    g.block('tieLower',0,0,eave+1.832,35.97,12.88,1.438,0xb1b7aa,B,4.19)
    g.block('dougong',0,0,eave+3.228,36.46,13.26,.798,0xb4b799,B,.87)
    palaceRoof(kit,0,0,40.66,17.66,eave+4.216,4.264,21.15,0,1)
    tablet(g,-7.314,eave+1.788,1.884,2.375,'皇極殿')
  }else{
    palaceRoof(kit,0,0,w,d,eave,gate?4.051:5.72,gate?21.02:34.22,0,1,false,true)
    if(rear){
      tablet(g,-line-.529,H-.128,1.355,1.674,'寧壽宮')
      for(const s of signs){
        const x=13.733*s
        g.block('base',x,10.12,.11,1.434,1.316,8.438,grey,W,1.29)
        for(let j=0;j<3;j++)g.block('base',x,10.12,8.54+j*.175,1.6+j*.121,1.498+j*.121,.18,grey,W)
        g.block('plain',x,10.12,9.066,1.654,1.557,.368,0x5f4d3c,R)
        g.drum('plain',x,10.12,9.405,1.153,.282,.415,0x5b7165,R,4)
      }
    }
  }
}

function glazedRail(g,w){
  g.block('base',0,0,h,w,.346,.083,pale,W,1.25)
  const n=Math.ceil(w/.371)
  for(let i=0;i<n;i++)for(let j=0;j<4;j++){
    const u=(i+.5-n/2)*w/n
    if((i+2*j)%4===2)continue
    g.block('plain',u,0,h+.081+j*.126,w/n,.239,.121,(i+j)%3?green:0xdb983e,W)
  }
  g.block('plain',0,0,h+.581,w,.316,.097,0xc39246,W)
}

// Circular glazed medallions centered in each red field of the two
// angled screen walls at the ends of the southern colonnade.
function paintedWall(g,w){
  g.block('base',0,0,.124,w,.857,.849,pale,W,1.672)
  g.block('plaster',0,0,.961,w,.675,4.717,0xf9b7a7,W)
  for(const s of signs){
    g.block('plain',s*(w/2-.13),-.342,.967,.217,.132,4.596,green,W)
    g.block('plain',0,-.342,3.312+s*2.199,w,.132,.111,0xdeac4e,W)
  }
  for(let j=0;j<40;j++){
    const p=(i,r,d)=>[r*Math.cos(i*pi/20),-.335-d,3.347+r*Math.sin(i*pi/20)]
    g.face('plain',[p(j,1.193,.044),p(j+1,1.193,.044),p(0,0,.048)],j%3?green:teal,W)
    g.quad('plain',[p(j,1.17,.077),p(j+1,1.17,.077),p(j+1,1.296,.061),p(j,1.296,.061)],gold,W)
    if(j%2)g.face('plain',[p(j,.129,.096),p(j+5,.769,.093),p(j+7,.989,.097)],0xc3a15a,W)
  }
  pitchRoof(g,w+.09,1.59,5.727,6.536,true)
}

function lion(g,k){
  g.block('slab',0,0,.111,1.776,2.11,.299,pale,B)
  g.block('panel',0,0,.406,1.518,1.882,.623,grey,B)
  g.block('base',0,0,1.023,1.667,2.01,.145,pale,B)
  const gilt=0xb78735
  function oval(x,n,y,w,d,h,c){
    g.grid('plain',Array.from({length:8},(_,i)=>Array.from({length:13},(_,j)=>{
      const t=i*pi/7,u=j*pi/6
      return [[x+w*Math.cos(u)*Math.sin(t),n+d*Math.sin(u)*Math.sin(t),y-h*Math.cos(t)],i/7,j/12]
    })),c,B)
  }
  oval(0,.147,1.805,.487,.624,.696,gilt)
  for(const s of signs){
    oval(.313*s,.25,1.456,.207,.413,.267,bronze)
    oval(.258*s,-.307,1.589,.171,.183,.436,gilt)
    oval(.266*s,-.446,1.262,.206,.31,.123,0xc99a44)
    oval(.287*s,-.22,2.395,.147,.161,.159,gold)
  }
  oval(0,-.238,2.322,.421,.411,.425,gilt)
  for(let j=0;j<11;j++){
    const t=j*pi/5.5
    oval(.399*Math.cos(t),-.31,2.374+.368*Math.sin(t),.087,.118,.098,bronze)
  }
  for(const s of signs)oval(s*.146,-.614,2.397,.052,.042,.04,wood)
  oval(0,-.636,2.199,.226,.162,.134,gold)
  oval(0,-.769,2.272,.111,.045,.057,wood)
  oval(-.242*k,-.702,1.408,.213,.232,.213,bronze)
}

function instruments(g,k){
  g.block('slab',0,0,h,1.8,1.8,.151,pale,B)
  for(const [a,b,c,y] of [[.84,.792,.205,h+.15],[.694,.543,.616,h+.354],[.754,.852,.156,h+.968]])
    g.drum('base',0,0,y,a,b,c,pale,B,8)
  if(k<0){
    // Jialiang standard measure, with two smaller vessels on its sides.
    g.drum('plain',0,0,h+1.123,.44,.444,.541,0x4b624f,B,18)
    g.drum('plain',0,0,h+1.664,.38,.379,.006,0x1f3026,B,18)
    for(const s of signs)g.drum('plain',s*.478,0,h+1.397,.142,.144,.194,green,B,10)
  }else{
    const p=(i,t)=>[.716*Math.cos(i*pi/12),.467*Math.sin(i*pi/12)-t*.76,
      h+1.713+.542*Math.sin(i*pi/12)+t*.65]
    for(let i=0;i<24;i++){
      g.face('plain',[[0,0,h+1.713],p(i,0),p(i+1,0)],pale,B)
      g.quad('plain',[p(i,0),p(i+1,0),p(i+1,-.173),p(i,-.173)],grey,B)
    }
    g.band('plain',[0,.56,h+1.23],[0,-.556,h+2.18],.044,0x494030,B)
  }
}

function forecourt(shop,ways){
  for(const id of [42310573,41662973,41662975]){
    const p=ways.get(id)?.p
    if(p)shop.horizontal('court',p,.114,0xc2bdb3,'ground',.553,.314)
  }
  const approach=frame(shop,295.56,573.426,axis)
  approach.block('path',0,0,.115,3.723,56.235,.019,pale,'road',1.241)
  for(const s of signs)approach.block('slab',s*1.988,0,.124,.241,56.235,.012,grey,'road',1.24)
  const gate=frame(shop,296.38,613.44,axis)
  podium(gate,31.77,14.36,low)
  for(const s of signs){
    rail(gate,[s*8.056,-7.079,low],[s*15.717,-7.079,low])
    rail(gate,[s*15.717,-7.079,low],[s*15.717,-3.96,low])
    rail(gate,[s*15.717,7.037,low],[s*4.272,7.037,low])
    steps(frame(gate,s*6.292,-7.14,0),3.495,3.754,.118,low)
    lion(frame(gate,s*3.597,-11.84,0),s)
    paintedWall(frame(gate,s*16.953,-4.676,0),7.876)
    paintedWall(frame(gate,s*24.448,-6.996,-s*.58),8.677)
  }
  steps(frame(gate,0,-7.14,0),5.856,3.754,.118,low,true)

  const hall=frame(shop,295.81,677.115,axis)
  podium(hall,50.483,26.846,h)
  const terrace=frame(hall,0,-17.901,0)
  podium(terrace,29.469,9.006,h)
  const road=frame(shop,295.98,637.094,.006)
  podium(road,8.653,33.476,low)
  road.block('path',0,0,low,2.644,33.51,.019,pale,'road',1.322)
  steps(frame(terrace,0,-4.48,0),8.688,1.366,low,h)
  for(const s of signs){
    const railX=4.207*s
    rail(road,[railX,-16.633,low],[railX,-2.021,low])
    rail(road,[railX,2.021,low],[railX,16.623,low])
    steps(frame(road,railX,0,s*pi/2),4.046,3.023,.113,low)
    for(const k of signs)road.block('base',railX,k*2.023,low,.38,.375,.18,pale,B)
    rail(terrace,[4.262*s,-4.381,h],[s*14.622,-4.381,h])
    for(const j of signs)rail(terrace,[14.624*s,j*2.06,h],[s*14.624,j*4.395,h])
    steps(frame(terrace,14.633*s,0,s*pi/2),4.067,3.952,.115,h)
    rail(hall,[14.653*s,-13.316,h],[s*25.124,-13.316,h])
    rail(hall,[25.132*s,-13.312,h],[s*25.132,-7.801,h])
    instruments(frame(terrace,11.868*s,-2.192,0),s)
    for(const [a,b,c,y] of [[.907,.835,.182,low],[.699,.631,.367,low+.182],[.704,.785,.193,low+.549]])
      road.drum('base',s*3.164,8.372,y,a,b,c,pale,B,6)
    road.drum('plain',s*3.164,8.372,low+.743,.194,.195,.031,0x383332,B,12)
  }
  // The rear deck meets Huang Ji Dian at the north plinth. Low pierced
  // yellow-and-green courses replace the front marble balustrade.
  const rear=frame(shop,297.29,708.49,axis)
  podium(rear,49.115,20.217,h)
  podium(frame(rear,0,-14.164,0),10.364,8.451,h)
  for(const s of signs){
    glazedRail(frame(rear,s*14.807,-10.011,0),19.175)
    glazedRail(frame(rear,s*5.074,-14.206,pi/2),8.29)
    glazedRail(frame(hall,10.907*s,13.301,0),10.31)
    glazedRail(frame(hall,22.027*s,13.301,0),6.159)
    steps(frame(hall,17.595*s,13.382,pi),3.21,3.83,.113,h)
  }
}

function gallery(g,w,d,n,doors,cross=false){
  const pitch=w/n,top=4.225,line=d/2-1.013,wall=line-1.27
  g.block('base',0,0,.111,w,d-.651,.449,pale,B,1.432)
  g.block('plaster',0,.867,.56,w-.08,d-2.832,top-.537,0xd9a696,W)
  g.block('tie',0,-line,top,w,.511,.513,0x9ba998,B,pitch)
  g.block('dougong',0,-line-.092,top+.503,w,.667,.331,0xb6c3b0,B,pitch/5)
  for(let i=0;i<=n;i++){
    const x=-w/2+i*pitch
    post(g,x,-line,.56,top+.119,.188)
    if(i===n)break
    const door=doors.includes(i)
    opening(g,x+pitch/2,-wall-.18,pitch-.216,.561,top,door?'door':'window')
    if(door)for(let j=0;j<3;j++)g.block('slab',x+pitch/2,-d/2+.094-j*.354,.114,
      pitch*.68,.36,.446-j*.146,pale,B,1.336)
  }
  if(cross)palaceRoof(g,0,0,w+.068,d,5.179,3.991,9.318,0,0,false,true)
  else pitchRoof(g,w+.068,d,5.178,5.178+d*.293,true)
}

function sidePassage(g){
  for(const s of signs){
    g.block('plaster',s*3.452,0,.147,3.782,.806,3.894,0xdfb1a1,W)
    g.block('base',s*3.452,0,.123,3.782,.936,.594,pale,W)
    pitchRoof(frame(g,s*3.65,0,0),3.38,1.532,4.068,4.816,true)
    post(g,s*1.702,-1.066,.112,3.738,.153)
    post(g,s*1.702,1.066,.112,3.738,.153)
    g.block('door',s*1.44,0,.139,.118,1.28,3.251,0xce9378,B)
    for(const k of signs){
      g.drum('plain',s*1.359,k*1.779,2.785,.071,.123,.991,gold,B,10)
      g.drum('plain',s*1.359,k*1.779,2.616,.018,.136,.187,bronze,B,10)
    }
  }
  g.block('tie',0,0,3.51,4.219,3.586,.486,pale,B)
  palaceRoof(g,0,0,5.39,4.919,4.148,1.469,3.13,0,0,false,true)
}

export function buildNingshou(shop,ways){
  if(!ways.has(40592355)||!ways.has(40592356)||!ways.has(40592357))return []
  forecourt(shop,ways)
  const draw=(id,key)=>{
    const {x,n}=ways.get(id)
    palace(frame(shop,x,n,axis),key)
  }
  draw(40592355,'huangji')
  draw(40592356,'rear')
  draw(40592357,'gate')
  // Four L-shaped wings. The south cross-passage opens onto each of the
  // two courtyards. Keeping the west and east widths distinct preserves
  // the measured offset of the collection galleries.
  for(const s of signs){
    const east=s>0,yaw=axis-s*pi/2
    gallery(frame(shop,east?334.433:257.953,east?679.174:679.597,yaw),
      53.576,east?8.243:6.723,9,east?[2,5]:[3,6])
    gallery(frame(shop,east?330.241:263.91,east?710.538:710.951,axis),east?17.522:18.413,9.127,4,[1])
    gallery(frame(shop,east?334.279:257.921,east?626.881:627.023,yaw),18.417,east?8.633:7.11,4,[1])
    gallery(frame(shop,east?325.228:267.591,east?613.327:613.119,pi+axis),
      east?26.631:26.477,9.113,6,[2])
    const cross=frame(shop,east?334.651:257.684,east?644.164:644.521,yaw)
    gallery(cross,16.464,east?12.589:13.627,3,[1],true)
    sidePassage(frame(shop,east?325.291:266.182,east?672.196:672.678,axis))
  }
  return [40592355,40592356,40592357,40592358,40592359,40592360,40592361,40592362,40592363,41662971,41662972]
}
