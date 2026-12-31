import {edgeFrame,light} from './westChanganRow.js'

// bankSurvey · gardens7/-3_0 · © OpenStreetMap contributors (ODbL).
// ortho/{,winter/}1_-3_0：原分米环内按原图 x 或 z 等分八段，记录灰度中位数。
// 局部环保留顶点序，北在原图上方。除171外高度为源估值；遮挡下的高差、
// 层数、门窗和材质均为保守推断，待街景与实测复核；亮带不直接当作加层。
const B='building',R='roof',stone=0xd1cbbd,metal=0x697377,glass=0x455960
const lerp=([x,y],[u,v],t)=>[x+(u-x)*t,y+(v-y)*t]
function slice([a,b,c,d],s,t){
  return [lerp(a,d,s),lerp(b,c,s),lerp(b,c,t),lerp(a,d,t)]
}
function deck(shop,p,z,d,color){
  shop.wall('plain',p,z,d,color,R)
  shop.horizontal('plain',p,z+d,color,R)
}

// 141 z: 145 136 130 148 173 114 119 127 / 128 126 101 200 94 85 78 77.
// 两季亮线相差一格，取交界作窄脊，南坡檐部稍低。
function shortRidge(shop,row){
  const p=row[8],h=row[6],q=[p[3],p[0],p[1],p[2]]
  shop.wall('plain',p,.1,h-.79,0xb5a894,B)
  deck(shop,slice(q,0,.46),h-.69,.37,0x898e87)
  deck(shop,slice(q,.46,.55),h-.69,.69,stone)
  deck(shop,slice(q,.55,1),h-.69,.17,0x717878)
  const [south]=edgeFrame(shop,p,1),[north]=edgeFrame(shop,p,3)
  for(const z of [1.06,4.55,8.04,11.53]){
    for(const x of [-17,-13.4,-9.8,-6.2,6.2,9.8,13.4,17]){
      light(south,x,z,2.51,1.76,glass,stone,3)
      light(north,x,z+.15,1.83,1.52,glass,metal)
    }
    if(z>2)light(south,0,z-.3,5.5,2.18,glass,stone,6)
  }
  for(const x of [-3.38,3.38])south.block('plain',x,-.19,.1,.63,.46,h-.8,stone,B)
  south.block('plain',0,-.1,.1,4.48,.26,2.91,glass,B)
  south.block('plain',0,-.74,3.01,7.5,1.57,.23,stone,B)
  for(let i=0;i<7;i++)light(north,0,1.4+i*1.72,2.2,1.07,glass,metal,3)
}

// 142 z: 135 131 128 119 175 98 100 84 / 127 125 119 113 157 91 86 76.
// 斜长条第五格稳定亮；东段冬季变暗，保留连续檐线，仅收低南侧。
function longGallery(shop,row){
  const p=row[8],h=row[6],q=[p[3],p[0],p[1],p[2]]
  shop.wall('plain',p,.1,3.54,0x897e70,B)
  shop.wall('plain',p,3.64,h-4.43,0xc5bdad,B)
  deck(shop,slice(q,0,.5),h-.79,.48,0x898c83)
  deck(shop,slice(q,.5,.625),h-.79,.79,0xbfc2b6)
  deck(shop,slice(q,.625,1),h-.79,.14,0x606967)
  const [front,w]=edgeFrame(shop,p,1),[back]=edgeFrame(shop,p,3)
  for(const x of [-24,-16,-8,0,8,16,24]){
    front.block('plain',x,-.08,.14,7.26,.2,3.08,glass,B)
    for(const dx of [-1.8,0,1.8])front.block('plain',x+dx,-.2,.14,.11,.12,3.08,stone,B)
    for(const z of [4.5,8.04,11.58])light(front,x,z,6.83,1.98,glass,stone,6)
    if(Math.abs(x)===16){
      back.block('plain',x,-.12,.1,3.46,.31,h-.93,metal,B)
      for(let j=0;j<7;j++)back.block('plain',x,-.32,1.2+j*1.8,2.64,.11,.88,glass,B)
    }else for(const z of [1.28,4.8,8.32,11.84]){
      for(const dx of [-1.76,1.76])light(back,x+dx,z,2.18,1.47,glass,metal)
    }
  }
  front.block('plain',0,-.45,3.33,w,1.0,.31,stone,B)
  for(const i of [0,2]){
    const [end]=edgeFrame(shop,p,i)
    for(const x of [-4.46,4.46])end.block('plain',x,-.08,3.64,.48,.23,h-4.5,stone,B)
  }
}

// 158 z: 108 146 172 173 150 86 85 79 / 95 100 107 104 84 77 84 87.
// 南缘均暗；中部高亮冬季不明显，推断低台，不设塔楼。
function broadCourt(shop,row){
  const p=row[8],h=row[6],q=[p[1],p[2],p[3],p[0]]
  shop.wall('plain',p,.1,h-1.01,0xaca99e,B)
  shop.horizontal('plain',slice(q,.59,1),h-.91,0x606969,R)
  deck(shop,slice(q,0,.2),h-.91,.34,0x828883)
  deck(shop,slice(q,.2,.59),h-.91,.91,0xa4a59d)
  const [s]=edgeFrame(shop,p,3),[n]=edgeFrame(shop,p,1)
  for(const x of [-12.4,-8.4,-4.4,4.4,8.4,12.4]){
    s.block('plain',x,-.08,.11,3.22,.2,h-1.2,0x847e75,B)
    for(const z of [1,4.47,7.94,11.41,14.88])light(s,x,z,2.63,1.96,glass,stone,3)
  }
  s.block('plain',0,-.15,.1,4.81,.36,h-1.06,glass,B)
  for(let k=1;k<=5;k++)s.block('plain',0,-.36,k*3.35,5.1,.41,.24,stone,B)
  s.block('plain',0,-1.04,3.56,6.2,2.18,.28,metal,B)
  for(const z of [1.35,4.8,8.25,11.7,15.15]){
    for(const x of [-10,-5,0,5,10])light(n,x,z,3.61,1.39,glass,metal,4)
    for(const i of [0,2]){
      const [end]=edgeFrame(shop,p,i)
      for(const x of [-7.5,-3.75,3.75,7.5])light(end,x,z,2.09,1.54,glass,stone)
    }
  }
}

// 164 z: 130 133 129 127 113 114 123 137 / 119 119 120 112 77 76 115 134.
// 两季同一暗槽；斜四边形前后两片各压低少许至槽边。
function channelHall(shop,row){
  const p=row[8],h=row[6],q=[p[1],p[2],p[3],p[0]]
  shop.wall('plain',p,.1,h-.53,0xb3a793,B)
  deck(shop,slice(q,0,.5),h-.43,.36,0x90928a)
  deck(shop,slice(q,.5,.74),h-.43,.09,metal)
  deck(shop,slice(q,.74,1),h-.43,.43,0xaaa99e)
  const [s]=edgeFrame(shop,p,3),[e]=edgeFrame(shop,p,0)
  for(const x of [-3.49,3.49]){
    s.block('plain',x,-.07,.13,5.73,.18,3.1,0x676d69,B)
    for(let j=1;j<9;j++)s.block('plain',x,-.18,.15+j*.34,5.67,.06,.053,0x939791,B)
    light(s,x,3.59,5.56,.91,glass,stone,5)
  }
  e.block('plain',-2.85,-.1,.1,1.62,.24,2.62,metal,B)
  light(e,1.81,1.33,4.07,1.74,glass,stone,4)
}

// 167 x末两格 108 133 / 113 152；z第七格134 / 153。沿六边形
// 东边和南脚做窄压边，西北翼与南脚分开，保留缺口。
function notch(shop,row){
  const p=row[8],h=row[6],[a,b,c,d,e,f]=p,g=lerp(f,e,.5)
  shop.wall('plain',p,.1,h-.63,0xa89b87,B)
  deck(shop,[a,b,c,g,f],h-.53,.16,0x6a7473)
  deck(shop,[c,d,e,g],h-.53,.31,0x838786)
  const [east,w]=edgeFrame(shop,p,4),[foot,l]=edgeFrame(shop,p,3)
  east.block('plain',0,.28,h-.37,w,.55,.37,stone,R)
  foot.block('plain',-.29,.36,h-.22,l-.58,.7,.22,stone,R)
  for(const x of [-5.37,-1.94,1.49,4.92])light(east,x,1.72,2.38,1.69,glass,stone,3)
  const [inset]=edgeFrame(shop,p,1)
  inset.block('plain',0,-.1,.1,2.45,.25,2.81,glass,B)
  inset.block('plain',0,-.52,2.93,3.59,1.14,.19,metal,B)
  for(const x of [-1.7,1.7])light(foot,x,2.61,2.41,1.13,glass,stone)
}

// 168 x: 86 191 153 92 101 68 71 102 / 83 85 84 83 70 64 65 66.
// 西端窄柄夏季高亮未获冬季确认；按原两处肩点留低柄，东半暗面小落差。
function shoulder(shop,row){
  const p=row[8],h=row[6],[a,b,c,d,e,f,g,j]=p
  shop.wall('plain',p,.1,h-.84,0xb1aa9a,B)
  deck(shop,[d,e,f,g],h-.74,.19,0x858984)
  const u=lerp(b,c,.58),v=lerp(a,j,.58)
  deck(shop,[a,b,u,v],h-.74,.34,0x535d60)
  deck(shop,[v,u,c,d,g,j],h-.74,.74,0x757c79)
  const [south]=edgeFrame(shop,p,7),[north]=edgeFrame(shop,p,1)
  for(const z of [1.04,4.34,7.64,10.94,14.24,17.54]){
    for(const x of [-11.9,-8.5,-5.1,-1.7,1.7,5.1,8.5,11.9])light(south,x,z,2.45,1.74,glass,stone,3)
    south.block('plain',0,-.17,z+1.89,28.24,.46,.16,stone,B)
    for(const x of [-10,-4,4,10])light(north,x,z+.17,4.05,1.41,glass,metal,4)
  }
  const [tip]=edgeFrame(shop,p,4),[neck]=edgeFrame(shop,p,5)
  tip.block('plain',0,-.06,.1,2.67,.17,h-1,metal,B)
  for(let k=0;k<11;k++)light(tip,0,1.24+k*1.68,1.81,.86,glass,stone)
  neck.block('plain',0,-.11,.11,2.17,.26,2.65,glass,B)
  for(let k=1;k<6;k++)light(neck,0,1.1+k*3.3,3.21,1.49,glass,stone,3)
}

// 171 z第三格184 / 164；南端185 / 91反差大，低翼不加高。
// 顺内院斜切角分翼，北长边内约9–12m留连续亮带。
function chamfer(shop,row){
  const p=row[8],h=row[6],[a,b,c,d,e,f,g]=p
  const u=lerp(b,c,.34),v=lerp(b,c,.23),w=lerp(a,g,.68)
  shop.wall('plain',p,.1,h-.68,0xc2bba9,B)
  deck(shop,[a,b,v,w],h-.58,.29,0x979b94)
  deck(shop,[w,v,u,f,g],h-.58,.58,0xbcbdb4)
  deck(shop,[u,c,d,e,f],h-.58,.18,0x898f88)
  const [entry]=edgeFrame(shop,p,4),[wing]=edgeFrame(shop,p,3),[court]=edgeFrame(shop,p,5)
  entry.block('plain',0,-.09,.1,5.41,.24,3.42,glass,B)
  for(const x of [-2.7,-.9,.9,2.7])entry.block('plain',x,-.25,.1,.15,.21,3.46,stone,B)
  entry.block('plain',0,-.69,3.58,7.25,1.49,.26,metal,B)
  light(entry,0,4.16,5.54,.93,glass,stone,6)
  for(const x of [-6,-2,2,6]){
    light(wing,x,1.31,2.85,2.26,glass,stone,3)
    light(court,x,.69,3.36,3.15,glass,metal,4)
    court.block('plain',x,-.26,3.99,3.96,.64,.17,stone,B)
  }
  for(const i of [0,1]){
    const [outer]=edgeFrame(shop,p,i)
    for(let j=-4;j<=4;j++)light(outer,j*3.76,3.27,2.38,1.32,glass,stone,3)
  }
}

const drawings=new Map([[141,shortRidge],[142,longGallery],[158,broadCourt],
  [164,channelHall],[167,notch],[168,shoulder],[171,chamfer]])
export const ids=Object.freeze([...drawings.keys()])
export function replace(shop,row){
  const draw=drawings.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
