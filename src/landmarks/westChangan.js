import {workshop} from './palaceSurface.js'
import {outlines} from './westChanganBounds.js'
import {houses,folds,buildings,green} from './westChanganSurvey.js'
import {house} from './westJingshanStreet.js'
import {folded} from './westStageRooms.js'
import {telegraph,postGate} from './westChanganBell.js'
import {offices} from './westChanganOffices.js'
import {fuyou} from './westChanganFuyou.js'
import {northCourts} from './westChanganCourts.js'
import {hospitalDistrict} from './westChanganNorth.js'
import {campus} from './westChanganCampus.js'
import {westernBlocks} from './westChanganLibrary.js'

export async function buildWestChangan(ctx){
  const [ox,oz]=ctx.xy(116.390987,39.91238)
  const shop=await workshop(ctx,ox,oz,Math.cos(.0415),Math.sin(.0415))
  const rings=new Map(outlines)
  for(const row of houses)house(shop,row)
  for(const [id,h,floors]of folds)folded(shop,[id,h,floors,rings.get(id)])
  for(const id of green)shop.horizontal('grass',rings.get(id),.146,0x97a581,'green')
  telegraph(shop,rings.get(111))
  postGate(shop)
  offices(shop,buildings.filter(([,x,n])=>n< -269),rings)
  fuyou(shop,buildings.filter(([,x,n])=>n>=-269),rings)
  northCourts(shop)
  hospitalDistrict(shop)
  campus(shop)
  westernBlocks(shop)
  await shop.finish()
}
