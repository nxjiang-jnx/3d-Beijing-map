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
// Only floor areas are published. Levels, detailing, rear openings, slate
// colour and the three-bay gate's timberwork and profile are estimates.
const B='building',R='roof',W='wall',pi=Math.PI
const pale=0xe4d6be,sand=0xb8a78e,iron=0x3f3831,brick=0xb26148,base=0x907968

// Basements have arched heads. The long openings at both upper levels
// have separate mouldings and drip caps, with a panel below the sill.
function windowBay({block,band,quad},x,n,upperOnly=false){
  const strip=(a,b,h,y,off,color)=>band('plain',[x+a,n-off,y],[x+b,n-off,y],h,color,B)
  if(!upperOnly){
    // The basement projects 105 mm beyond the upper masonry.
    const inset=.105
    strip(-.5,.5,.48,.31,inset+.038,iron)
    for(const k of signs)strip(k*.55-.056,k*.55+.056,.52,.29,inset+.089,pale)
    const arc=(i,r,z,o)=>[x+r*Math.sin(i*pi/16),n-inset-o,.79+z*Math.cos(i*pi/16)]
    for(let i=-8;i<8;i++){
      quad('plain',[[x+.5*Math.sin(i*pi/16),n-inset-.038,.77],[x+.5*Math.sin((i+1)*pi/16),n-inset-.038,.77],
        arc(i+1,.5,.168,.038),arc(i,.5,.168,.038)],iron,B)
      quad('plain',[arc(i,.5,.168,.089),arc(i+1,.5,.168,.089),arc(i+1,.61,.277,.089),arc(i,.61,.277,.089)],pale,B)
    }
  }
  for(const y of upperOnly?[6.42]:[2.43,6.42]){
    strip(-.61,.61,2.09,y,.043,iron)
    strip(-.48,.48,1.91,y+.09,.065,0x24272a)
    strip(-.026,.026,1.92,y+.09,.083,0x796858)
    strip(-.48,.48,.055,y+1.57,.087,0x917960)
    for(const k of signs){
      block('plain',x+k*.63,n-.086,y-.05,.16,.187,2.281,pale,B)
      block('plain',x+k*.625,n-.14,y-.473,.117,.19,.35,sand,B)
      block('plain',x+k*.65,n-.107,y+1.879,.246,.224,.161,sand,B)
    }
    strip(-.56,.56,.328,y-.464,.081,base)
    for(const [z,w,depth,h,c] of [[-.51,1.45,.17,.071,pale],[-.171,1.49,.27,.16,sand],
      [-.058,1.65,.36,.101,pale],[2.061,1.49,.174,.127,pale],[2.203,1.64,.247,.087,sand]])
      block('plain',x,n-depth/2+.005,y+z,w,depth,h,c,B)
  }
}

function elevation(g,w,d,front,main){
  const {block,band}=g,n=-d/2
  for(let j=0;j<14;j++){
    const z=1.62+j*.544
    band('plain',[-w/2,n-.009,z],[w/2,n-.009,z],.021,0x92513f,W)
    for(let x=-w/2+.25+.74*(j%2);x<w/2;x+=1.48)
      band('plain',[x,n-.01,z],[x+.024,n-.01,z],.544,0xa45742,W)
  }
  const count=main?13:5,pitch=main?3.128:2.57
  for(let j=-(count-1)/2;j<=(count-1)/2;j++){
    if(front&&!j)continue
    windowBay(g,j*pitch+(front&&main?Math.sign(j)*.79:0),n)
  }
  for(let j=1;j<w/2;j+=2.47)for(const k of signs){
    block('plain',j*k,n-.19,8.87,.142,.42,.469,iron,B)
    block('plain',j*k,n-.353,9.24,.185,.725,.13,base,B)
  }
  for(const k of signs){
    const x=(main?10.95:3.73)*k
    g.drum('plain',x,n-.117,.3,.061,.067,9.14,0x68615a,B,7)
    for(const z of [1.87,5.32,8.65])g.drum('plain',x,n-.117,z,.082,.082,.11,sand,B,7)
  }
}

// Each roof is a single hip with clipped tile courses. Staggered small
// slates follow the pitch up to the hip instead of using glazed palace ribs.
function slate(g,w,d,z,rise){
  const {quad,block}=g
  for(let a=0;a<4;a++){
    const site=frame(g,0,0,a*pi/2)
    const span=a%2?d:w,depth=a%2?w:d,rows=27
    const pt=(x,t,h)=>[x,-depth/2+t*d/2,z+rise*t+h]
    for(let j=0;j<rows;j++){
      const t=j/rows,u=(j+1)/rows,half=(span-d*t)*.5,top=(span-d*u)*.5
      const n=Math.round(half*2/.425)
      for(let i=0;i<n;i++){
        const q=i/n*2-1,r=(i+1)/n*2-1
        const color=[0x666964,0x606461,0x70736b,0x666c68,0x77776e][(i*7+j*3+(i*j)%7)%5]
        const l=pt(half*q,t,.027),b=pt(half*r,t,.027),c=pt(top*r,u,0),f=pt(top*q,u,0)
        if(top<.0001)site.face('plain',[l,b,c],color,R)
        else site.quad('plain',[l,b,c,f],color,R)
      }
      site.quad('plain',[pt(-half,t,.001),pt(half,t,.001),pt(half,t,.027),pt(-half,t,.027)],0x393e3c,R)
    }
    const end=span/2-d/2
    site.quad('plain',[pt(span/2-.082,0,.046),pt(span/2,0,.063),pt(end,1,.063),pt(end-.082,1,.046)],0x434844,R)
  }
  block('plain',0,0,z+rise-.041,w-d+.16,.154,.129,0x505450,R)
  quad('plain',[[-w/2,-d/2,z],[w/2,-d/2,z],[w/2,d/2,z],[-w/2,d/2,z]],iron,R)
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
  else windowBay(g,0,n,true)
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
  if(!main){
    for(const k of signs)block('plain',k*1.2,wall+.82,4.856,.213,1.05,.41,sand,B)
    return
  }
  for(const k of signs){
    for(const b of [wall+.24,n-.29]){
      block('plain',k*2.259,b,1.692,.53,.52,3.555,sand,B)
      for(const z of [1.694,2.11,4.89,5.118])block('plain',k*2.259,b,z,.677,.637,.132,pale,B)
    }
    block('plain',k*2.46,n-run*.5,5.73,.287,run,.793,sand,B)
    // Simplified paired stone lions on the parapet.
    const x=k*2.19
    block('plain',x,wall+.16,6.638,.65,.43,.15,sand,B)
    drum('plain',x,wall+.17,6.788,.23,.16,.255,pale,B,9)
    drum('plain',x-k*.17,wall+.019,6.86,.154,.12,.294,pale,B,9)
  }
  block('plain',0,wall+.14,5.73,5.183,.297,.824,sand,B)
  block('plain',0,wall+.14,6.545,5.36,.417,.104,pale,B)
  for(let i=-3;i<=3;i++)block('plain',i*.692,wall-.019,5.865,.566,.042,.527,base,B)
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
  block('plain',0,0,1.612,w,d,7.767,brick,W)
  for(const [z,h,k,col] of [[.13,.23,.33,base],[1.422,.159,.37,pale],[1.58,.116,.26,sand],
    [5.46,.141,.23,sand],[5.602,.122,.296,pale],[9.184,.129,.23,sand],[9.313,.147,.534,iron]])
    block('plain',0,0,z,w+k,d+k,h,col,W)
  for(const k of signs){
    elevation(frame(g,0,0,k<0?0:pi),w,d,k<0,main)
    const end=frame(g,0,0,k*pi/2)
    for(const j of signs)windowBay(end,j*1.86,-w/2)
  }
  entrance(g,d,main)
  slate(g,w+1.85,d+1.77,9.46,main?3.355:3.144)
  if(main)pediment(g,d)
}

function passage({block,drum},d){
  for(const z of [1.697,5.72]){
    block('plain',0,0,z-.242,3.61,d,.242,pale,B)
    for(const k of signs){
      const x=k*1.6
      block('plain',x,0,z+.83,.16,d,.156,pale,B)
      for(let j=0;j<13;j++)drum('plain',x,(j/12-.5)*d,z,.066,.06,.86,pale,B,6)
      for(const j of [-1,0,1])drum('plain',x,j*(d-.218)/2,z,.145,.116,3.796,pale,B,8)
    }
  }
  block('plain',0,0,9.43,3.83,d,.157,0x535750,R)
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
  block('plain',0,-4.216,4.71,1.556,.331,1.665,0x963b2a,B)
  block('plain',0,-4.409,4.834,1.151,.098,1.436,0xb98b43,B)
  block('plain',0,-4.477,4.862,1.096,.074,1.381,0x1d3a6f,B)
  for(const z of [4.656,6.296])for(const k of signs){
    block('plain',k*.376,-4.309,z,1.016,.428,.142,0x92392a,B)
    drum('plain',k*.763,-4.321,z-.084,.119,.155,.298,0x9e4b34,B,8)
  }
  inscription(g,'咸安門',-4.52,5.55,.391,0xeeca74)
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
