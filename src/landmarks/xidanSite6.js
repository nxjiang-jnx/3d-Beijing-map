import {edgeFrame,light} from './westChanganRow.js'

// gardens7/-3_0 · bankSurvey (© OpenStreetMap contributors, ODbL).
// ortho/{,winter/}1_-3_0：原始分米环双线性内采样，像素 ((x/10+3072)*2,z/5)。
// u 沿 0→1，v 沿 0→3；注记为六等分 RGB 均值的中位数（夏/冬）。
// 轮廓及总高取源面；屋面高差、材质、全部立面开洞均为推断，待街景复核。
const B='building',R='roof',pane=0x465861,stone=0xcac6b8,metal=0x61696a
const mix=([x,y],[a,b],t)=>[x+t*(a-x),y+t*(b-y)]
function patch([a,b,c,d],u0,u1,v0=0,v1=1){
  const at=(u,v)=>mix(mix(a,b,u),mix(d,c,u),v)
  return [at(u0,v0),at(u1,v0),at(u1,v1),at(u0,v1)]
}
function slab(shop,p,z,depth,color){
  shop.wall('plain',p,z,depth,color,R)
  shop.horizontal('plain',p,z+depth,color,R)
}

// 140 u 128 119 132 132 144 163 / 83 100 105 109 113 120。
// 西侧较亮，作浅单坡；南端季相反转，不另加楼体。
function westLip(shop,row){
  const p=row[8],h=row[6],e=h-.49,[a,b,c,d]=p
  shop.wall('plain',p,.1,e-.1,0xb3aa98,B)
  shop.quad('plain',[[...a,e],[...b,h],[...c,h],[...d,e]],0x858e90,R)
  shop.quad('plain',[[...b,e],[...c,e],[...c,h],[...b,h]],stone,B)
  shop.face('plain',[[...a,e],[...b,e],[...b,h]],stone,B)
  shop.face('plain',[[...c,e],[...d,e],[...c,h]],stone,B)
  const [east,w]=edgeFrame(shop,p,3),[end]=edgeFrame(shop,p,2)
  east.block('plain',0,-.12,e-.2,w,.32,.2,metal,R)
  for(const x of [-5.5,-2.18,1.14,4.46])light(east,x,1.16,2.38,1.88,pane,stone,3)
  end.block('plain',-.88,-.08,.1,2.46,.21,2.86,0x615448,B)
  end.block('plain',-.88,-.46,3,3.25,1,.17,stone,B)
  light(end,1.93,1.57,1.42,1.32,pane,metal)
}

// 145 v 71 72 71 74 72 62 / 93 92 80 79 83 94。遮挡待复核，窄梯形平顶，两端薄封边。
function narrowCourt(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.43,0xa99e8b,B)
  slab(shop,p,h-.33,.19,0x747b79)
  for(const i of [1,3]){
    const [end,w]=edgeFrame(shop,p,i)
    end.block('plain',0,.08,h-.14,w,.18,.14,0x92958e,R)
  }
  const [south]=edgeFrame(shop,p,0)
  for(const x of [-4.46,4.46])light(south,x,1.42,1.91,1.36,pane,stone)
  south.block('plain',0,-.06,.1,3.15,.18,2.88,0x63584e,B)
  south.block('plain',0,-.18,.1,.09,.09,2.88,stone,B)
  light(south,0,3.19,3.13,.63,pane,metal,5)
}

// 146 u 64 68 69 93 118 130 / 95 102 94 122 136 120；v 后半也变亮。
// 东北角浅抬，西段树影下边界待复核。
function cornerDeck(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.51,0xa8a295,B)
  shop.horizontal('plain',p,h-.41,0x71797a,R)
  slab(shop,patch(p,.5,1,.52,1),h-.41,.41,0x9b9e95)
  slab(shop,patch(p,.5,1,0,.52),h-.41,.16,0x868d89)
  const [south]=edgeFrame(shop,p,0),[east]=edgeFrame(shop,p,1)
  south.block('plain',-3.91,-.07,.1,1.47,.2,2.47,metal,B)
  for(const x of [-1.74,1.06,3.86])light(south,x,1.01,2.17,1.55,pane,stone,3)
  east.block('plain',0,-.14,2.91,5.93,.39,.17,stone,B)
  light(east,.91,1.48,3.56,1.18,pane,metal,4)
}

// 154 v 154 152 151 151 189 188 / 132 148 147 128 111 104。
// 夏季南三分之一浅色，冬季反转，只做薄铺面；冬季东半阴影不作为层差。
function longApron(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,.34,0x817c74,B)
  shop.wall('plain',p,.44,h-.76,0xc0b6a6,B)
  slab(shop,patch(p,0,1,0,.67),h-.32,.22,0xa19794)
  slab(shop,patch(p,0,1,.67,1),h-.32,.32,0xb7b6ae)
  const [south,w]=edgeFrame(shop,p,2),[north]=edgeFrame(shop,p,0)
  south.block('plain',0,-.21,2.52,w,.51,.21,stone,B)
  for(const x of [-13.6,-9.08,-4.54,0,4.54,9.08,13.6]){
    if(x===0||x===9.08)south.block('plain',x,-.06,.1,3.42,.18,2.38,metal,B)
    else light(south,x,.79,3.77,1.44,pane,stone,4)
  }
  for(const x of [-12,-6,0,6,12])light(north,x,1.65,4.74,.74,pane,metal,5)
  for(const i of [1,3]){
    const [end]=edgeFrame(shop,p,i)
    for(const x of [-4,0,4])end.block('plain',x,-.08,.1,.33,.24,h-.45,stone,B)
  }
}

// 155 v 129 133 81 67 70 76 / 78 68 64 62 64 69。南部遮挡待复核，北沿浅盖板。
function northBand(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.38,0xa69a87,B)
  shop.horizontal('plain',p,h-.28,0x6d7776,R)
  slab(shop,patch(p,0,1,0,.33),h-.28,.28,0x909693)
  const [north]=edgeFrame(shop,p,0),[end]=edgeFrame(shop,p,3)
  for(const x of [-5.28,-1.89,1.5])light(north,x,.97,2.75,1.21,pane,stone,3)
  north.block('plain',5,-.1,.1,1.62,.25,2.32,0x68594b,B)
  north.block('plain',5,-.41,2.43,2.41,.91,.17,metal,B)
  for(const z of [1.42,1.81,2.2])end.block('plain',-.6,-.08,z,4.63,.22,.21,metal,B)
}

// 156 u 140 140 143 137 134 68 / 141 138 141 136 131 75；v 第二格双季低谷 109/81。
function crossedSeams(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.58,0xbab3a7,B)
  shop.horizontal('plain',p,h-.48,0x626968,R)
  slab(shop,patch(p,0,.83,0,.18),h-.48,.31,0x969894)
  slab(shop,patch(p,0,.83,.32,1),h-.48,.48,0xa1a09b)
  const [south]=edgeFrame(shop,p,3),[west]=edgeFrame(shop,p,2)
  south.block('plain',-.72,-.07,.1,4.76,.2,3.19,metal,B)
  for(let k=1;k<10;k++)south.block('plain',-.72,-.19,.1+k*.32,4.72,.07,.05,stone,B)
  south.block('plain',-.72,-.28,3.31,5.16,.65,.23,stone,B)
  light(south,2.77,1.62,1.22,1.45,pane,metal)
  light(west,0,2.53,5.74,.89,pane,stone,6)
}

// 161 u 86 84 85 87 97 134 / 94 69 67 67 68 71。北端反转、遮挡待复核，低檐不分栋。
function skewHut(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,.51,0x78756e,B)
  shop.wall('plain',p,.61,h-.86,0xa69e91,B)
  slab(shop,p,h-.25,.25,0x656f76)
  const [front]=edgeFrame(shop,p,3),[side,w]=edgeFrame(shop,p,0)
  front.block('plain',-1.17,-.08,.1,1.31,.22,2.44,0x605044,B)
  light(front,.96,1.12,1.86,1.43,pane,stone)
  side.block('plain',0,-.13,h-.41,w,.34,.16,metal,R)
  for(const x of [-1.62,1.62])light(side,x,2.25,1.14,.91,pane,metal)
}

// 162 v 71 71 70 70 74 68 / 78 76 72 68 67 68。小斜四边形全遮挡，保守内收压顶待复核。
function insetBox(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.44,0x99968b,B)
  shop.horizontal('plain',p,h-.34,metal,R)
  slab(shop,patch(p,.035,.965,.06,.94),h-.34,.34,0x7d8380)
  const [end]=edgeFrame(shop,p,3),[side]=edgeFrame(shop,p,2)
  end.block('plain',0,-.06,.1,2.32,.17,2.79,metal,B)
  for(const x of [-1.25,1.25])end.block('plain',x,-.12,.1,.16,.32,3.11,stone,B)
  end.block('plain',0,-.14,3,2.69,.36,.21,stone,B)
  light(side,.46,2.71,3.84,.79,pane,metal,5)
}

// 163 u 125 106 117 126 127 134 / 98 72 69 75 83 90。南偏暗带，冬季遮挡，缝宽待复核。
function pairedDeck(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.46,0xb4ad9f,B)
  shop.horizontal('plain',p,h-.36,metal,R)
  slab(shop,patch(p,0,.22),h-.36,.24,0x898e8f)
  slab(shop,patch(p,.29,1),h-.36,.36,0x919596)
  const [south]=edgeFrame(shop,p,3),[east]=edgeFrame(shop,p,0)
  for(const x of [-5.55,-2.75,2.75,5.55])light(south,x,1.03,2.29,1.92,pane,stone,3)
  south.block('plain',0,-.09,.1,2.33,.23,2.91,0x544e47,B)
  south.block('plain',0,-.54,3.04,3.74,1.18,.23,stone,B)
  for(const x of [-1.68,1.68])south.block('plain',x,-.88,.1,.15,.16,2.94,metal,B)
  for(const x of [-2.45,0,2.45])light(east,x,2.2,1.63,1.07,pane,metal)
}

// 165 v 122 123 112 120 129 124 / 93 85 81 82 77 80。弱中谷，冬影下仅留浅排水槽，待复核。
function shallowDrain(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,h-.29,0xb1a799,B)
  shop.horizontal('plain',p,h-.19,metal,R)
  for(const [a,b] of [[0,.41],[.45,1]])slab(shop,patch(p,0,1,a,b),h-.19,.19,0x878d90)
  const [south,w]=edgeFrame(shop,p,2),[north]=edgeFrame(shop,p,0)
  south.block('plain',0,-.08,3.35,w,.24,.24,stone,B)
  for(const x of [-4.83,-.97,2.89]){
    light(south,x,1.24,3.02,1.72,pane,metal,4)
    south.block('plain',x,-.25,3.05,3.31,.61,.12,stone,B)
  }
  south.block('plain',5.66,-.08,.1,1.44,.23,2.73,0x665445,B)
  for(const x of [-3.31,3.31])light(north,x,2.47,5.11,.83,pane,stone,6)
}

const drawings=new Map([[140,westLip],[145,narrowCourt],[146,cornerDeck],[154,longApron],
  [155,northBand],[156,crossedSeams],[161,skewHut],[162,insetBox],[163,pairedDeck],[165,shallowDrain]])
export const ids=Object.freeze([...drawings.keys()])
export function replace(shop,row){
  const draw=drawings.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
