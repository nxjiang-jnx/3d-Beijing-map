import {edgeFrame,light} from './westChanganRow.js'

// bankSurvey (© OpenStreetMap contributors, ODbL), gardens7/-3_0.
// 原始分米环按 ((x/10+3072)*2,z/10*2) 遮罩 ortho/{,winter/}1_-3_0。
// 下记长向十格、短向三格的局部亮度中位数（常季/冬季）。保留原顶点顺序。
// 影像只约束分区；树影下的屋面高差、材质、层数和全部立面开口均为推断，待现场复核。
const B='building',R='roof',pane=0x465961,stone=0xd0cabc,metal=0x677174
const mix=([x,y],[u,v],t)=>[x+(u-x)*t,y+(v-y)*t]
function deck(shop,p,z,h,color){
  shop.wall('plain',p,z,h-z,color,R)
  shop.horizontal('plain',p,h,color,R)
}

// 238 北排第7→8格 190/168→115/114，南伸端约139/120。分界接内角。
function elbow(shop,row){
  const p=row[8],h=row[6],[a,b,c,d,e,f]=p,k=mix(a,b,.28)
  shop.wall('plain',p,.1,h-.65,0xbeb6a7,B)
  deck(shop,[k,b,c,d],h-.55,h,0xc9c6b9)
  deck(shop,[a,k,d,e,f],h-.55,h-.31,0x888a84)
  const [court]=edgeFrame(shop,p,2),[tip]=edgeFrame(shop,p,4),[north]=edgeFrame(shop,p,0)
  for(const z of [1.08,5.01,8.94]){
    for(let i=-5;i<=5;i++)light(court,i*3.81,z,2.64,2.01,pane,stone,3)
    for(const x of [-5,0,5,10,15,20,25])light(north,x,z+.3,3.55,1.53,pane,metal,3)
    for(const x of [-4.36,4.36])light(tip,x,z,2.32,2.2,pane,stone)
  }
  tip.block('plain',0,-.09,.1,3.44,.24,11.63,metal,B)
  for(let j=0;j<5;j++)light(tip,0,1+j*2.04,2.33,1.21,pane,stone)
  court.block('plain',0,-.52,3.42,42.97,1.13,.24,stone,B)
}

// 240 北沿约119/112连续；中排东两格120/143、118/137，西段冬影较深。
function eastLanding(shop,row){
  const p=row[8],h=row[6],[a,b,c,d]=p,u=mix(a,d,.8),v=mix(b,c,.8)
  shop.wall('plain',p,.1,3.86,0x908c80,B)
  shop.wall('plain',p,3.96,h-4.42,0xbab9b0,B)
  deck(shop,[a,b,v,u],h-.46,h-.22,0x787e7d)
  deck(shop,[u,v,c,d],h-.46,h,0x969992)
  const [south,w]=edgeFrame(shop,p,1),[north]=edgeFrame(shop,p,3)
  for(const x of [-26,-20,-14,-8,-2,4,10,16,22,28])south.block('plain',x,-.13,.1,.41,.33,3.85,stone,B)
  for(let i=0;i<9;i++)light(south,-23+i*6,.56,5.02,2.78,pane,metal,4)
  for(const z of [4.78,8.51,12.24]){
    south.block('plain',0,-.12,z-.39,w,.34,.24,stone,B)
    for(let i=0;i<8;i++)light(south,-25.7+i*5.79,z,4.74,1.87,pane,stone,4)
    for(let j=-6;j<=6;j++)light(north,j*4.24,z+.19,2.47,1.62,pane,metal)
  }
  for(const x of [20,23,26])light(south,x,4.36,1.62,10.21,0x51676f,stone,1)
  south.block('plain',23,-.74,3.71,10.9,1.58,.28,metal,B)
}

// 242 西中段北缘123/118、南缘87/82；东端冬季反差消失，不拔高东翼。
function northShelf(shop,row){
  const p=row[8],h=row[6],[a,b,c,d]=p,u=mix(b,c,.34),v=mix(a,d,.34)
  shop.wall('plain',p,.1,h-.53,0xb1aa9c,B)
  deck(shop,[a,b,u,v],h-.43,h,0x858986)
  deck(shop,[v,u,c,d],h-.43,h-.25,0x696f70)
  const [front]=edgeFrame(shop,p,2),[rear]=edgeFrame(shop,p,0),[end]=edgeFrame(shop,p,3)
  for(const z of [1,4.55,8.1,11.65]){
    for(const x of [-16.3,-12.7,-8.6,-5,5,8.6,12.7,16.3])light(front,x,z,2.51,1.83,pane,stone)
    for(const x of [-15,-9,-3,3,9,15])light(rear,x,z+.45,4.1,1.16,0x556369,metal,4)
    light(end,2.73,z,3.91,1.94,pane,stone,3)
  }
  for(const x of [-2.71,2.71])front.block('plain',x,-.23,.1,.59,.54,h-.56,stone,B)
  front.block('plain',0,-.06,.1,3.13,.18,2.78,metal,B)
  front.block('plain',0,-.62,2.93,5.91,1.33,.22,stone,B)
  for(let i=0;i<6;i++)light(front,0,3.73+i*1.71,3.65,.87,pane,metal,3)
}

// 243 西中两列稳定约121/120；东侧起伏，南末格西部72/71。保留与245共墙的折点。
function longCourt(shop,row){
  const p=row[8],h=row[6],[a,b,c,d,e,f]=p,u=mix(a,b,.9),v=mix(c,d,.12)
  shop.wall('plain',p,.1,h-.48,0xb7b2a4,B)
  deck(shop,[a,u,v,d,e,f],h-.38,h,0x808481)
  deck(shop,[u,b,c,v],h-.38,h-.19,0x666e6f)
  const [east]=edgeFrame(shop,p,2),[west]=edgeFrame(shop,p,0),[south]=edgeFrame(shop,p,1)
  for(let i=0;i<5;i++){
    const z=.91+3.21*i
    for(const x of [-23,-19,-15,-11,-4,0,4,11,15,19,23])light(east,x,z,2.67,1.69,pane,stone,3)
    if(i>=2)for(let j=-7;j<=7;j++)light(west,j*4,z+.18,2.04,1.43,pane,metal)
    for(const x of [-5.4,5.4])light(south,x,z,3.57,1.75,pane,metal,3)
  }
  for(const x of [-7.5,7.5]){
    east.block('plain',x,-.12,.1,3.22,.33,h-.54,0x928e84,B)
    for(let j=0;j<9;j++)east.block('plain',x,-.32,1.15+j*1.64,1.92,.14,.93,pane,B)
    east.block('plain',x,-.64,2.69,4.06,1.42,.19,stone,B)
  }
}

// 244 4.6→5.5 m窄条。西侧62/68、东侧109/107，南端同暗；邻楼遮挡，推断浅边盖。
function narrowLink(shop,row){
  const p=row[8],h=row[6],[a,b,c,d]=p
  shop.wall('plain',p,.1,h-.39,0x938e81,B)
  shop.horizontal('plain',p,h-.29,0x505956,R)
  deck(shop,[mix(a,b,.1),b,mix(b,c,.32),mix(mix(a,b,.1),mix(d,c,.1),.32)],h-.29,h,0x808886)
  const [west,w]=edgeFrame(shop,p,2),[south]=edgeFrame(shop,p,3)
  west.block('plain',0,-.1,3.08,w,.29,.18,metal,B)
  for(let j=0;j<12;j++){
    const x=(j-5.5)*5.16
    light(west,x,4.21,3.64,.91,pane,metal,4)
    if(j===1||j===6||j===10)west.block('plain',x,-.08,.1,2.49,.22,2.58,0x555955,B)
    else light(west,x,1.29,2.56,1.11,pane,stone)
  }
  south.block('plain',0,-.08,.1,3.37,.25,2.86,metal,B)
  light(south,0,4,2.82,1.03,pane,stone,3)
}

// 245 北中南第4格203/114、153/90、83/93；沿西端缺口折线分亮盖、中带及暗檐。
function notchedWing(shop,row){
  const p=row[8],h=row[6],[a,b,c,d,e,f]=p,u=mix(e,f,.55),v=mix(d,c,.34),w=mix(d,c,.6)
  shop.wall('plain',p,.1,h-.74,0xc1bbad,B)
  deck(shop,[d,e,u,v],h-.64,h,0xc8c6bc)
  deck(shop,[v,u,f,a,w],h-.64,h-.22,0x959995)
  deck(shop,[a,b,c,w],h-.64,h-.44,0x636b69)
  const [south]=edgeFrame(shop,p,1),[north]=edgeFrame(shop,p,3),[east]=edgeFrame(shop,p,2)
  for(const z of [1.02,4.61,8.2,11.79]){
    for(const x of [-20,-12,-4,4,12,20]){
      light(south,x-1.61,z,2.71,1.93,pane,stone,3)
      light(south,x+1.61,z,2.71,1.93,pane,stone,3)
      south.block('plain',x,-.32,z-.26,6.44,.72,.17,stone,B)
    }
    for(let j=-5;j<=5;j++)light(north,j*4.57,z+.32,2.83,1.4,pane,metal)
    light(east,-3.21,z,2.11,1.92,pane,stone)
  }
  for(const x of [-16,-8,0,8,16])south.block('plain',x,-.15,.1,.38,.39,h-.76,0x998f80,B)
  east.block('plain',2.08,-.07,.1,2.58,.17,2.62,metal,B)
  for(const x of [1.26,2.9])light(east,x,3.46,1.07,10.19,pane,stone,1)
}

const drawings=new Map([[238,elbow],[240,eastLanding],[242,northShelf],[243,longCourt],[244,narrowLink],[245,notchedWing]])
export const ids=Object.freeze([...drawings.keys()])
export function replace(shop,row){
  const draw=drawings.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
