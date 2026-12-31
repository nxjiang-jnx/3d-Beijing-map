import {edgeFrame,light} from './westChanganRow.js'

// bankSurvey (© OpenStreetMap contributors, ODbL), gardens7/-3_0.
// 双季 ortho/{,winter/}1_-3_0 按原始分米环取样；row[8] 保留原顶点次序，
// row[6] 为最高点。树冠、阴影下的屋面起伏及各栋门窗、材质均为推断。
const B='building',R='roof',glass=0x475c62,stone=0xcac5b6,metal=0x646e70
const mix=([x,y],[u,v],t)=>[x+(u-x)*t,y+(v-y)*t]

// 18: 7.8 × 5。东端夏亮冬暗，不能确定分缝；推断整板、南沿收边。
function southLip(shop,row){
  const p=row[8],h=row[6]
  shop.wall('plain',p,.1,.47,0x77766b,B)
  shop.wall('plain',p,.57,h-.87,0xb6ab97,B)
  shop.wall('plain',p,h-.3,.3,0x89877e,R)
  shop.horizontal('plain',p,h,0x737b79,R)
  const [front,w]=edgeFrame(shop,p,0),[end]=edgeFrame(shop,p,1)
  front.block('plain',0,-.14,h-.36,w,.33,.21,stone,R)
  front.block('plain',-2.56,-.08,.1,1.34,.22,2.64,0x655749,B)
  front.block('plain',-2.56,-.37,2.82,1.94,.82,.14,metal,B)
  for(const x of [-.25,2.34])light(front,x,1.09,1.96,1.68,glass,stone,3)
  light(end,0,2.57,3.42,.67,glass,metal,4)
}

// 23: 原图由北往南约第 16/30 行转亮，南半夏季约 180，冬季全段暗。
// 仅推断浅台差，分界沿两长边插值，不将遮挡解释成另一栋。
function southStep(shop,row){
  const p=row[8],h=row[6],[a,b,c,d]=p,e=h-.52
  const u=mix(a,b,.46),v=mix(d,c,.46)
  shop.wall('plain',p,.1,e-.1,0xb6afa0,B)
  shop.horizontal('plain',[u,b,c,v],e,0x858781,R)
  shop.wall('plain',[a,u,v,d],e,.52,0xa5a296,R)
  shop.horizontal('plain',[a,u,v,d],h,0xbcbab0,R)
  const [east]=edgeFrame(shop,p,0),[south]=edgeFrame(shop,p,3)
  for(const x of [-5.72,-3.12])light(east,x,1.18,2.02,1.84,glass,stone,3)
  east.block('plain',-.6,-.1,.1,1.66,.24,2.78,metal,B)
  east.block('plain',-.6,-.46,2.95,2.28,1,.17,stone,B)
  for(const x of [1.67,3.8,5.93])light(east,x,1.93,1.59,.92,glass,metal)
  light(south,0,1.25,4.76,1.76,glass,stone,6)
}

// 28: 两季绿冠覆盖，横向仅 6 像素，东西明暗反转。推断窄跨单坡，无屋脊。
function narrowFall(shop,row){
  const p=row[8],h=row[6],[a,b,c,d]=p,e=h-.42
  shop.wall('plain',p,.1,e-.1,0xa9a594,B)
  const A=[...a,e],D=[...d,e],C=[...c,e],U=[...d,h],V=[...c,h]
  shop.quad('plain',[A,[...b,e],V,U],0x727b77,R)
  shop.quad('plain',[C,D,U,V],0x989789,B)
  shop.face('plain',[D,A,U],stone,B)
  shop.face('plain',[[...b,e],C,V],stone,B)
  const [north,w]=edgeFrame(shop,p,0),[south]=edgeFrame(shop,p,2)
  north.block('plain',0,-.09,e-.14,w,.22,.14,metal,R)
  south.block('plain',3.98,-.06,.1,1.23,.18,2.45,0x625b51,B)
  for(const x of [-3.64,-1.04,1.56])light(south,x,1.66,2.08,1.15,glass,stone,3)
}

// 160: 双季均暗且偏绿。保留全部十五个折点，包括西侧尖角；推断内退薄顶。
function foldedCap(shop,row){
  const p=row[8],h=row[6],inset=p.map(v=>mix(v,[row[1],row[2]],.13))
  shop.wall('plain',p,.1,.39,0x777567,B)
  shop.wall('plain',p,.49,h-.91,0xaaa393,B)
  shop.wall('plain',p,h-.42,.18,stone,R)
  shop.horizontal('plain',p,h-.24,metal,R)
  shop.wall('plain',inset,h-.24,.24,0x777b75,R)
  shop.horizontal('plain',inset,h,0x85877d,R)
  const [south]=edgeFrame(shop,p,5),[east]=edgeFrame(shop,p,10)
  south.block('plain',0,-.07,.1,1.54,.2,2.41,0x685446,B)
  south.block('plain',0,-.19,.1,.06,.07,2.41,stone,B)
  light(south,0,2.71,1.54,.55,glass,stone)
  light(east,0,1.26,1.35,1.61,glass,stone)
}

// 204: 7.4 × 2.1，双季东端亮、其西一暗带。遮挡下推断东端短盖及接缝。
function eastCover(shop,row){
  const p=row[8],h=row[6],[a,b,c,d]=p,e=h-.36
  const lid=[a,mix(a,b,.22),mix(d,c,.22),d]
  shop.wall('plain',p,.1,e-.1,0x9f9b8e,B)
  shop.horizontal('plain',p,e,0x636b69,R)
  shop.wall('plain',lid,e,.36,metal,R)
  shop.horizontal('plain',lid,h,0xabaea6,R)
  const [side]=edgeFrame(shop,p,2),[end]=edgeFrame(shop,p,3)
  side.block('plain',1.68,.99,e,.11,1.98,.09,metal,R)
  for(const x of [-2.52,-.69,1.14])light(side,x,2.37,1.46,.74,glass,metal)
  end.block('plain',0,-.07,.1,1.24,.19,2.53,0x615f55,B)
  for(const z of [2.89,3.11,3.33])end.block('plain',0,-.08,z,1.24,.2,.1,metal,B)
}

// 211: 东侧两季较亮，南端明暗反转。推断沿东边窄高带，保留梯形南北差。
function eastBand(shop,row){
  const p=row[8],h=row[6],[a,b,c,d]=p,e=h-.47
  const band=[mix(a,b,.63),b,c,mix(d,c,.63)]
  shop.wall('plain',p,.1,e-.1,0xb7ae9c,B)
  shop.horizontal('plain',p,e,0x737975,R)
  shop.wall('plain',band,e,.47,0x92978e,R)
  shop.horizontal('plain',band,h,0xa3a79d,R)
  const [south]=edgeFrame(shop,p,0),[east]=edgeFrame(shop,p,1)
  south.block('plain',1.37,-.08,.1,1.19,.21,2.59,0x645443,B)
  light(south,-.87,1.04,2.38,1.64,glass,stone,3)
  south.block('plain',0,-.32,2.94,4.54,.74,.2,stone,B)
  for(const x of [-1.39,1.39])light(east,x,1.48,1.83,1.36,glass,metal,3)
}

const drawings=new Map([[18,southLip],[23,southStep],[28,narrowFall],
  [160,foldedCap],[204,eastCover],[211,eastBand]])
export const ids=Object.freeze([...drawings.keys()])
export function replace(shop,row){
  const draw=drawings.get(row[0])
  if(!draw)return false
  draw(shop,row)
  return true
}
