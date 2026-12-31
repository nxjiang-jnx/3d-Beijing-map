import {apmShop} from './apmSurface.js'
import {shopLots,infillLots} from './xidanShopsBounds.js'
import {signs,edge,slab,sash,storefront,awning,backs,condenser,cream,ink,jade,lead,alum,vermilion,bronze,charcoal} from './xidanShopDetail.js'

// Lot, street edge, height, upper window rows, shop bays, door, sign, fascia.
// Heights follow gardens7 except the two-storey noodle shop. Bay spacing,
// upper sill levels and the unseen returns are estimates, not surveyed details.
const fronts=[
  [264,3,7.25,1,4,1,0,vermilion],
  [262,2,15.8,3,6,2,2,alum],
  [745,2,10.2,2,3,1,3,jade],
  [748,1,9.4,1,8,3,4,cream],
  [555,1,12.6,2,7,3,null,cream],
  [547,2,4.6,0,4,1,null,lead],
  [548,1,4.6,0,4,2,null,lead],
  [1307,5,15.2,3,5,2,6,bronze],
  [1308,2,5.5,0,5,1,null,bronze],
  [1309,7,5.5,0,3,1,null,bronze],
  [252,0,5.5,0,7,3,7,ink],
  [683,1,6.3,0,7,4,null,lead],
  [684,1,4.6,0,2,0,null,lead],
  [696,2,10.6,2,9,4,null,charcoal]
]
export function buildXidanShops(ctx){
  const shop=apmShop(ctx,(x,z,h=0)=>[x,h,z]),label=signs(shop)
  for(const [id,i,h,rows,bays,door,sign,colour] of fronts){
    const ring=shopLots[id],e=edge(shop,ring,i),w=e.l
    slab(shop,ring,h,id===264?0xe5d4b8:cream,lead)
    const frame=id===264?ink:charcoal
    storefront(e,.23,w-.23,bays,2.83,door,frame)
    e.box('metal',w/2,.24,2.99,w-.07,.48,1.03,colour)
    if(sign!==null)label(e,sign,w/2,.493,3.06,Math.min(w-.6,sign===2?11:7.9),.86)
    const step=(h-4.08)/Math.max(1,rows),count=Math.max(2,Math.round(w/3.1))
    for(let j=0;j<rows;j++)for(let k=0;k<count;k++)
      sash(e,(k+.5)*w/count,4.08+step*(j+.17),w/count*.74,step*.63,3,frame)
    if(id===264){
      awning(shop,e,w/2,4.34,w-.03,1.1,ink,0)
      condenser(e,w-.72,6.33)
    }
    if(id===555)for(let j=0;j<=bays;j++)
      e.box('stone',.23+j*(w-.46)/bays,.43,.12,.35,.86,3.94,cream)
    backs(shop,ring,[i],rows,4.08,step,frame)
  }
  for(const id of [744,747])slab(shop,shopLots[id],4.6,0xb2a699,lead,'hutongBrick')
  // Street survey fills between the source lots; never suppress extra source faces.
  for(const [i,ring] of infillLots.entries()){
    slab(shop,ring,i===1?4.35:4.6,i===0?0x938d82:cream,lead,i===0?'hutongBrick':'stone')
    if(i===0)continue
    const front=edge(shop,ring,i===1?0:3)
    storefront(front,.2,front.l-.2,i===1?5:3,2.84,1,charcoal)
    front.box('metal',front.l/2,.24,2.99,front.l-.05,.48,1.03,i===1?jade:bronze)
    if(i===1)label(front,3,front.l/2,.493,3.06,7.2,.86)
  }
  const gate=shopLots[263],e=edge(shop,infillLots[0],1),mid=2.5
  slab(shop,gate,4.6,0x938d82,lead,'hutongBrick')
  e.box('plain',mid,.08,.14,3.48,.19,2.87,ink)
  for(const k of [-1,1]){
    e.box('plain',mid+k*.76,.21,.18,1.49,.13,2.58,vermilion)
    e.box('metal',mid+k*.22,.32,1.39,.12,.09,.22,bronze)
  }
  e.box('stone',mid,.21,2.96,4.4,.34,.79,cream)
  label(e,1,mid,.397,3.02,3.87,.65)
  awning(shop,e,mid,4.14,5.02,1.02,charcoal,0)
  shop.finish()
}
