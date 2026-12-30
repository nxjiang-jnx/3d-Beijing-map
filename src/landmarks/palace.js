import * as THREE from 'three'
import {workshop} from './palaceSurface.js'
import {innerDeck} from './palaceInnerDeck.js'
import {imperialHall} from './palaceRoofs.js'
import {buildWuying} from './palaceWuying.js'
import {buildCining} from './palaceCining.js'
import {buildWenyuan} from './palaceWenyuan.js'
import {buildWenyuanBridge} from './palaceWenyuanBridge.js'
import {buildJiuqing} from './palaceJiuqing.js'
import {buildHuangjimen} from './palaceHuangjimen.js'
import {buildWestGarden,westGardenTrees} from './shejiWestGarden.js'
import {buildNansansuo} from './palaceNansansuo.js'
import {buildPharmacy,pharmacyTrees} from './palacePharmacy.js'
import {buildShangsi,shangsiTrees} from './palaceShangsi.js'
import {buildEastService,serviceTrees} from './palaceEastService.js'
import {buildNingshou} from './palaceNingshou.js'
import {buildChangyin} from './palaceChangyin.js'
import {buildNingGarden,ningGardenTrees} from './palaceNingGarden.js'
import {buildImperialGarden,imperialGardenTrees} from './palaceImperialGarden.js'
import {buildSixWest,sixWestTrees} from './palaceSixWest.js'
import {buildNingWings} from './palaceNingWings.js'
import {buildQianDong,qianDongTrees} from './palaceQianDong.js'
import {buildEastStores,eastStoresTrees} from './palaceEastStores.js'
import {buildWenhua,wenhuaTrees} from './palaceWenhua.js'
import {buildFengxian,fengxianTrees} from './palaceFengxian.js'
import {buildNorthStreet,northStreetTrees} from './palaceNorthStreet.js'
import {buildYanxi,yanxiTrees} from './palaceYanxi.js'
import {buildEastMoat,eastMoatTrees} from './eastMoat.js'
import {buildEastMoatSouth,eastMoatSouthTrees} from './eastMoatSouth.js'
import {buildEastMoatNorth,eastMoatNorthTrees} from './eastMoatNorth.js'
import {buildBeichiziNorth,beichiziNorthTrees} from './beichiziNorth.js'
import {buildJingshanEast,jingshanEastTrees} from './jingshanEast.js'
import {buildJingshanFront,jingshanFrontTrees} from './jingshanFront.js'
import {buildWestMoatNorth,westMoatNorthTrees} from './westMoatNorth.js'
import {buildChuanxin,chuanxinTrees} from './palaceChuanxin.js'
import {buildZhaiYuqing,zhaiYuqingTrees} from './palaceZhaiYuqing.js'
import {buildJianting} from './palaceJianting.js'
import {buildNanStreet,nanStreetTrees} from './nanStreet.js'
import {buildFlanks} from './palaceFlanks.js'
import {buildShoukang,shoukangTrees} from './palaceShoukang.js'
import {buildXianruo,xianruoTrees} from './palaceXianruo.js'
import {buildYangxin} from './palaceYangxin.js'
import {buildDafotang} from './palaceDafotang.js'
import {buildSideGates} from './palaceSideGates.js'
import {buildWestRanges} from './palaceWestRanges.js'
import {buildYude} from './palaceYude.js'
import {buildNeiwu,neiwuTrees} from './palaceNeiwu.js'
import {buildNingdao} from './palaceNingdao.js'
import {buildWings} from './palaceWings.js'
import {buildJunji} from './palaceJunji.js'
import {buildMiddleGates,buildFrontGates,buildForecourt} from './palaceMiddleGates.js'
import {buildMaoqin} from './palaceMaoqin.js'
import {buildKitchens} from './palaceKitchens.js'
import {buildWestCourts} from './palaceWestCourts.js'
import {buildNanShufang} from './palaceNanShufang.js'
import {buildYuehua} from './palaceYuehua.js'
import {buildFanglue} from './palaceFanglue.js'
import {buildBaoyun} from './palaceBaoyun.js'
import {buildWestMoat,moatTrees} from './westMoat.js'
import {buildFuyouRear,fuyouRearTrees} from './fuyouRear.js'
import {buildWestWall} from './palaceWestWall.js'
import {buildInnerLanes} from './palaceInnerLanes.js'
import {buildNeizuo} from './palaceNeizuo.js'
import {buildNeige,neigeTrees} from './palaceNeige.js'
import {buildGardenEast} from './palaceGardenEast.js'
import {buildChonglou} from './palaceChonglou.js'
import {buildDuanning} from './palaceDuanning.js'
import {buildWestInfill} from './palaceWestInfill.js'
import {buildXiehe} from './palaceXiehe.js'
import {buildNanxun} from './palaceNanxun.js'
import {buildSheji,shejiTrees} from './sheji.js'
import {buildShejiConcert,concertTrees} from './shejiConcert.js'
import {buildTaimiao,taimiaoTrees} from './taimiao.js'
import {buildRamparts} from './palaceRamparts.js'
import {buildTurrets} from './palaceTurrets.js'
import {buildTurretHouses} from './turretHouses.js'
import {buildShenwu} from './palaceShenwu.js'
import {northDeck,bridgeEnd,deckTrees,exposedDrain} from './moatCrossings.js'
import {buildChaofang} from './palaceChaofang.js'
import {buildShejiCourts,shejiCourtTrees} from './shejiCourts.js'
import {buildShejiSouth,shejiSouthTrees} from './shejiSouth.js'
import {buildEastSquareSide,eastSquareSideTrees} from './eastSquareSide.js'
import {buildInnerCourts} from './palaceInnerCourts.js'
import {buildWestMoatSouth,southMoatTrees} from './westMoatSouth.js'
import {palaceGround,threePlatforms,meridianGate,meridianDeck,balustrade} from './palaceCourts.js'

import {palaceBounds} from './palaceBounds.js'
export {palaceBounds}

// Coordinates in this file are east, north, height in metres along the imperial
// axis. Measurements for the main halls follow the Palace Museum's architecture
// catalogue (故宫博物院·古建), with platforms and centres checked against OSM.
// Curvature, eave projections, colours and subsidiary heights are estimates.
const cinnabar=0x903126, vermilion=0xb83724, stone=0xc3beb2, marble=0xdad8cf
const gold=0xc28232, crest=0xefb653, jade=0x28554c, wood=0x672e25, slate=0x5b5c56
const sides=[-1,1]
const rect=(x,n,w,d)=>[[x-w/2,n-d/2],[x+w/2,n-d/2],[x+w/2,n+d/2],[x-w/2,n+d/2]]
const centre=([x,n,w,d])=>[x+w/2,n+d/2]
function extent(p) {
  const u=p.map(v=>v[0]), v=p.map(v=>v[1]), x=Math.min(...u), n=Math.min(...v)
  return [x,n,Math.max(...u)-x,Math.max(...v)-n]
}
function inside(x,n,p) {
  let hit=false
  for(let i=0,j=p.length-1;i<p.length;j=i++){
    const [a,b]=p[i], [c,d]=p[j]
    if ((b>n)!==(d>n) && x<(c-a)*(n-b)/(d-b)+a) hit=!hit
  }
  return hit
}

export async function buildPalace(ctx) {
  const [ox,oz]=ctx.xy(116.390987,39.91238)
  const c=Math.cos(.0415), s=Math.sin(.0415)
  function local(lon,lat){
    const [x,z]=ctx.xy(lon,lat)
    return [(x-ox)*c-(z-oz)*s,-(x-ox)*s-(z-oz)*c]
  }
  const shop=await workshop(ctx,ox,oz,c,s), planting=[]
  const perimeter=palaceBounds.map(p=>local(...p))
  palaceGround(shop,perimeter)
  const ways=new Map(), nodes=new Map(), elements=ctx.osm?.elements||[]
  const approaches=new Set([638170121,638170124,42740572,42740569,638741716,638741717])
  for(const v of elements) if(v.type==='node')nodes.set(v.id,local(v.lon,v.lat))
  for(const v of elements) if(v.type==='way') {
    const p=v.nodes.map(k=>nodes.get(k)).filter(Boolean)
    if(p.length<2)continue
    const b=extent(p), [x,n]=centre(b)
    if(inside(x,n,perimeter)||approaches.has(v.id))
      ways.set(v.id,{id:v.id,t:v.tags||{},p,x,n,w:b[2],d:b[3],nodes:v.nodes})
  }

  // The small ranges and belt walls share the measured glaze and stucco.
  function face(kind,col,...v){
    const [a,b]=v
    const heights=v.map(t=>t[2]),height=Math.max(...heights)-Math.min(...heights)
    const span=Math.hypot(b[0]-a[0],b[1]-a[1])
    if(kind==='roof'&&col!==slate&&col!==0x343b40&&height>.18&&span>.25){
      const u=Math.abs(b[0]-a[0])>Math.abs(b[1]-a[1])?0:1
      shop.face('glaze',v,col===gold?0xf6ebd8:col===0x98612b?0xd2bba5:0xe3cbb0,kind,
        v.map(p=>[p[u]/2.85,p[2]/.96]))
    }else if(v.length===4&&height>.4&&span>.8&&col===cinnabar){
      shop.quad('plaster',v,0xdbb7ad,kind,Math.max(1,Math.round(span/12)),1)
    }else if(v.length===4&&height>.45&&span>1.5&&col===stone){
      shop.quad('base',v,0xe6e2d7,kind,Math.max(1,Math.round(span/7)),1)
    }else if(v.length===4&&height>.7&&span>1.6&&col===wood){
      shop.quad('door',v,0xafa197,kind,Math.max(2,Math.round(span/1.1)),1)
    }else if(v.length===4&&height>.28&&span>2&&col===jade){
      shop.quad('tie',v,0xe8dec8,kind,Math.max(1,Math.round(span/5)),1)
    }else shop.face('plain',v,col,kind)
  }
  function prism(p,h,y,col,kind){
    const poly=p.map(([x,n])=>new THREE.Vector2(x,n))
    if(THREE.ShapeUtils.isClockWise(poly))poly.reverse()
    const triangles=THREE.ShapeUtils.triangulateShape(poly,[])
    const top=poly.map(v=>[v.x,v.y,h+y])
    for(const tri of triangles)face(kind,col,...tri.map(i=>top[i]))
    if(h)top.forEach((a,i)=>{
      const b=top[(i+1)%top.length]
      face(kind,col,[a[0],a[1],y],[b[0],b[1],y],b,a)
    })
  }
  function box(x,n,w,d,y,h,col,kind='building') {
    const p=rect(x,n,w,d), q=p.map(([a,b])=>[a,b,y+h])
    face(kind,col,...q)
    if(h)for(let i=0;i<4;i++){
      const j=(i+1)%4
      face(kind,col,[...p[i],y],[...p[j],y],q[j],q[i])
    }
  }
  function line(a,b,width,y,h,col,kind){
    const dx=b[0]-a[0], dn=b[1]-a[1], m=width/(2*Math.hypot(dx,dn))
    if(!Number.isFinite(m))return
    const pt=(p,k)=>[p[0]+k*m*dn,p[1]-k*m*dx]
    prism([pt(a,1),pt(b,1),pt(b,-1),pt(a,-1)],h,y,col,kind)
  }
  function taper(x,n,y,r,R,h,col,kind,steps=7){
    const point=(i,size,z)=>[x+size*Math.cos(i*2*Math.PI/steps),n+size*Math.sin(i*2*Math.PI/steps),z]
    for(let i=0;i<steps;i++){
      const a=point(i,r,y), b=point(i+1,r,y), upper=point(i,R,y+h)
      if(R)face(kind,col,a,b,point(i+1,R,y+h),upper)
      else face(kind,col,a,b,upper)
    }
  }
  function garden(x,n,w,d,p,id){
    // Seeded spacing within mapped planting beds. OSM does not give crown size.
    shop.horizontal('slab',p,.102+(Math.abs(id)%31)*.00005,0x819762,'ground',2.5,2.6)
    // Retain the planting beds, with individual crowns placed around
    // the rockery, pavilion bridges and winding paths in the garden.
    if(id>=685674255&&id<=685674262)return
    let seed=id
    const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
    for(let i=x-w/2+2;i<x+w/2;i+=7.5)for(let j=n-d/2+2;j<n+d/2;j+=7.5){
      const a=i+random()*4-2,b=j+random()*4-2
      if(!inside(a,b,p)||random()<.16)continue
      const r=2.2+random()*2.3,z=2.2+random()*2
      // The two gates, stele and bodhi trees now have surveyed positions.
      if(a>-304&&a<-244&&b>812&&b<906)continue
      // The wooded area outside the east wall stops at Ningdao Hall.
      // The two courtyard crowns are placed separately below.
      if(a>-257-r&&a<-185+r&&b>147-r&&b<179+r)continue
      if(a>-191-r&&a<-185+r&&b>176-r&&b<200+r)continue
      if(a>-312-r&&a<-288+r&&b>141-r&&b<158+r)continue
      if(a+r>117&&a-r<134.3&&b+r>432&&b-r<441.1)continue
      if(Math.abs(a-156.2)<r+.49&&b+r>245.9&&b-r<280.9)continue
      if(a+r>330.6&&a-r<353.7&&b+r>164&&b-r<189.8)continue
      if(a+r>346.1&&a-r<367&&b+r>188.9&&b-r<238.5)continue
      if(a+r>274.87&&a-r<295.71&&b+r>202.5&&b-r<245.5)continue
      // The mapped grove spans the paving outside Nanxun's east wicket.
      // Leave the entrance walk clear, keeping the neighbouring crowns.
      if(id===41659558&&a>-268&&a<-258&&b>75&&b<83)continue
      planting.push([ox+c*a-s*b,.108,oz-s*a-c*b,z+r*1.94,r])
    }
  }
  // Canopy groups read from the June 2025 orthophoto in the palace frame.
  // The outer courts are deliberately unplanted. Individual stems are inferred.
  for(const [x,n,w,d] of [
    [-198,499,17,28],
    [-128,431,20,142],[-135,316,23,63],
    [-170,144,59,107],[-149,187,30,135],[-281,206,68,15],
    [-280,132,19,29],[-304,104,42,26],[-333,182,18,43],
    [146,404,44,90],[146,246,26,146],[169,296,20,47],
    [245,431,24,44],[273,459,20,30],
    [-174,783,19,25],
    [138,928,157,13],[-97,928,112,10],[-340,877,18,55]
  ])garden(x,n,w,d,rect(x,n,w,d),x*77+n)
  function marbleBridge(x,n,w,d){
    const pt=(side,i,t)=>[x+side*w/2,n+(i/12-.5)*d,.16+1.04*Math.sin(i*Math.PI/12)+t]
    for(let i=0;i<12;i++){
      shop.quad('path',[pt(-1,i,0),pt(1,i,0),pt(1,i+1,0),pt(-1,i+1,0)],0xfffdf5,'bridge',6,2,0,i*2)
      for(const side of sides){
        const a=pt(side,i,0), b=pt(side,i+1,0)
        face('bridge',stone,pt(side,i,-.55),pt(side,i+1,-.55),b,a)
        balustrade(shop,a,b,false,'bridge')
      }
    }
  }
  // Hip roofs in horizontal sections. At the corners the eave rises while
  // the centre follows the concave profile of traditional raised rafters.
  function roof(x,n,w,d,y,rise,col,detail=false,spire=false){
    const vertical=d>w
    const u=Math.max(w,d)/2, v=Math.min(w,d)/2
    const ridge=spire ? .08 : Math.max(.1,u-v*.72)
    const pt=(a,b,h)=>vertical?[x-b,n+a,h]:[x+a,n+b,h]
    const sections=detail?[0,.23,.51,.77,1]:[0,.48,1]
    const seg=detail?6:2
    let last
    for(const t of sections){
      const a=u*(1-t)+ridge*t,b=v*(1-t)
      const ring=[], h=y+rise*(.56*t+.44*t*t)
      for(const side of sides)for(let i=0;i<seg;i++){
        const f=1-2*i/(seg-1)
        ring.push(pt(a*f*side,b*side,h+rise*.15*(1-t)**3*f**4))
      }
      if(last)for(let i=0;i<ring.length;i++){
        const j=(i+1)%ring.length
        const end=(i+1)%seg===0
        const shade=col===gold ? (end?0x98612b:i<seg?gold:0xae7029) : col
        if(t===1&&end)face('roof',shade,last[i],last[j],ring[i])
        else face('roof',shade,last[i],last[j],ring[j],ring[i])
        if(detail&&(i%seg===0||i%seg===seg-1)){
          // Glazed diagonal hip caps follow the full curve to the raised eave.
          const shift=(v,f)=>[v[0]+f*.18,v[1],v[2]+.11]
          face('roof',crest,shift(last[i],-1),shift(last[i],1),shift(ring[i],1),shift(ring[i],-1))
          face('roof',crest,shift(last[i],1),shift(last[i],-1),shift(ring[i],-1),shift(ring[i],1))
        }
      }
      if(!last)for(let i=0;i<ring.length;i++){
        const j=(i+1)%ring.length,low=k=>[ring[k][0],ring[k][1],y-.22]
        face('roof',col===gold?0x7c4622:0x47433a,low(i),low(j),ring[j],ring[i])
      }
      last=ring
    }
    const cap=col===gold?crest:col
    if(spire){
      taper(x,n,y+rise-.4,.68,.3,1.15,crest,'roof',10)
      taper(x,n,y+rise+.75,.3,0,.87,crest,'roof',10)
    }else if(detail){
      box(x,n,vertical ? .45 : ridge*2,vertical ? ridge*2 : .45,y+rise-.24,.63,cap,'roof')
      for(const k of sides){
        const [a,b]=pt(k*ridge,0,0)
        taper(a,b,y+rise-.4,.65,.41,1.1,cap,'roof')
        taper(a,b,y+rise+.7,.41,0,.55,cap,'roof')
      }
    }
  }
  function stairs(x,n,width,length,h,side=1,y=0) {
    const count=Math.max(2,Math.round(h/.21)), step=length/count
    for(let i=0;i<count;i++)box(x,n+side*step*(i+.5),width,step,y,h*(i+1)/count,stone)
  }
  function hall(x,n,w,d,y,H,tiers=1,col=gold,detail=true,spire=false){
    const vertical=d>w, u=Math.max(w,d), v=Math.min(w,d)
    function part(a,b,U,V,z,h,t){
      if(vertical)box(x-b,n+a,V,U,z,h,t)
      else box(x+a,n+b,U,V,z,h,t)
    }
    const wall=H*(tiers===1 ? .53 : .43), over=Math.min(2.4,v*.1)
    const W=u-over*2,D=v-over*2
    part(0,0,W+.7,D+.7,y,.48,stone)
    part(0,0,W,D,y+.48,wall-.48,cinnabar)
    if(detail){
      const bays=Math.min(15,Math.max(3,Math.floor(W/10)*2+1))
      for(const k of sides){
        for(let i=0;i<=bays;i++){
          const a=W*(i/bays-.5)
          part(a,k*(D/2+.38),.55,.55,y+.4,wall-.4,vermilion)
          if(i<bays){
            part(a+W/bays/2,k*(D/2+.04),W/bays*.79,.14,y+wall*.23,wall*.52,wood)
            part(a+W/bays/2,k*(D/2+.14),.13,.14,y+wall*.23,wall*.52,vermilion)
          }
        }
        part(0,k*(D/2+.31),W+.5,.87,y+wall*.78,wall*.14,jade)
        part(0,k*(D/2+.4),W+.6,.92,y+wall*.91,.14,crest)
      }
    }
    const layer=(H-wall)/tiers
    for(let i=0;i<tiers;i++){
      const scale=1-.12*i, top=i===tiers-1,z=y+wall+i*layer
      if(i){
        part(0,0,W*scale,D*scale,z-layer*.91,layer*.91,wood)
        part(0,0,W*scale+.2,D*scale+.2,z-layer*.38,layer*.19,cinnabar)
      }
      part(0,0,(u-over*.6)*scale,(v-over*.6)*scale,z-.48,.28,jade)
      roof(x,n,w*scale,d*scale,z,layer, col,detail,spire&&top)
    }
  }
  threePlatforms(shop)
  // Palace Museum architectural catalogue, no. 236465. The measured height
  // includes the 3.4 m high chiwen, and 8.13 m of marble beneath the hall.
  imperialHall(shop,1.4,390.6,69.52,42.74,8.13,26.92,'taihe')
  imperialHall(shop,1.8,455,27.7,27.7,8.13,19.5,'spire')
  imperialHall(shop,2.74,513.83,54,28.3,8.13,21.37,'baohe')
  // Stair widths and runs use the individual mapped approaches, not the
  // combined gatehouse polygon (OSM 638308745 and 638807674).
  for(const [x,n,w,d,h,H,style,front,rear] of [
    [-1.63,175.77,57,29.64,3.2,20.6,'gate',[638308743,638308742,638308741],[638308728,638308729,638308727]],
    [1.06,607.35,37,20.1,1.5,14.5,'qianqingmen',[638807589,638807594,638807583],[638807602,638807598]]
  ]){
    shop.block('base',x,n,0,w,d,h-.18,0xe7dfd1,'building',6)
    shop.block('slab',x,n,h-.18,w+.28,d+.24,.18,0xeae5da,'building',1.6)
    imperialHall(shop,x,n,w,d,h,H,style)
    for(const k of sides){
      balustrade(shop,[x+k*(w/2-.2),n-d/2,h],[x+k*(w/2-.2),n+d/2,h])
      const v=n-k*d/2
      let cursor=x-w/2
      const flight=k>0?front:rear
      for(const [index,id] of flight.entries()){
        const q=ways.get(id)
        if(!q)continue
        const l=q.x-q.w/2,r=q.x+q.w/2,start=q.n-k*q.d/2
        // The northern pair flanks the continuous raised walk.
        if(!(k<0&&flight.length===2&&index===1))
          balustrade(shop,[cursor,v,h],[l,v,h])
        cursor=r
        for(const u of [l,r])balustrade(shop,[u,start,.14],[u,v,h])
        if(q.w>5){
          const a=q.w*.18,b=q.w/2-a
          const slope=(u,t,z)=>[q.x+u,start+(v-start)*t,.16+(h-.16)*t+z]
          for(const sign of sides){
            stairs(q.x+sign*(a+b/2),start,b,Math.abs(v-start),h,k)
            const u=a*sign,w=(a+.14)*sign
            shop.quad('panel',[slope(u,0,.14),slope(w,0,.14),slope(w,1,.14),slope(u,1,.14)],0xe4ddcd,'building',1,5)
            for(const offset of [u,w])
              shop.quad('base',[slope(offset,0,-.2),slope(offset,1,-.2),slope(offset,1,.14),slope(offset,0,.14)],0xe4ddcd,'building',4)
          }
          shop.quad('carving',[slope(-a,0,.04),slope(a,0,.04),slope(a,1,.04),slope(-a,1,.04)],0xe2d5bd,'building')
        }else stairs(q.x,start,q.w,Math.abs(v-start),h,k)
      }
      balustrade(shop,[cursor,v,h],[x+w/2,v,h])
    }
  }
  northDeck(shop)
  meridianGate(shop)
  // Side galleries of Wufeng Lou are open on the inside. Their columns
  // line up with the underside of the long hipped roofs between pavilions.
  for(const k of sides){
    const x=-1.25+51.1*k,deck=meridianDeck+.36
    shop.block('path',x,-31,deck-.23,10.2,61,.23,0xcec4b5,'building',1.8)
    shop.block('plaster',x+3.8*k,-31,deck,.5,61,4.75,0xd9ad99,'wall',13)
    for(const j of sides){
      const a=x+j*4.35
      shop.block('tie',a,-31,deck+3.81,.62,61,.68,0xefe7ce,'building',4.7)
      shop.block('dougong',a,-31,deck+4.49,.83,61,.69,0xbab29f,'building',3.2)
      for(let i=0;i<=13;i++){
        const b=-61.5+i*61/13
        shop.drum('base',a,b,deck,.44,.36,.29,0xf0ede5,'building',10)
        shop.drum('column',a,b,deck+.29,.263,.239,3.61,0xc0806f,'building',10)
        shop.drum('cuff',a,b,deck+3.89,.26,.28,.59,0xead6c3,'building',10)
      }
    }
    roof(x,-31,12.56,62.4,deck+5.19,4.04,gold,true)
  }
  // 638467894 is the north apron of Baohe, included in threePlatforms.
  const skip=new Set([638156366,40343947,40343948,638449347,638473398,638467894,
    638981317,638981229,639012193,638807674,638807694,638981261,639012133,
    // The old short roof at the south edge of the parking area is not
    // discernible in either 2025 survey. Do not generate a palace hall.
    638807748,638807749,650788160])
  for(const id of innerDeck(shop,ways,roof))skip.add(id)
  buildWuying(shop,ways,skip)
  buildCining(shop,ways,skip)
  buildWenyuan(shop,ways,skip)
  buildWenyuanBridge(shop,ways)
  buildFlanks(shop,ways)
  buildWestMoat(shop)
  buildFuyouRear(shop)
  buildSheji(shop)
  buildShejiConcert(shop)
  buildTaimiao(shop)
  buildShejiCourts(shop)
  buildShejiSouth(shop)
  buildEastSquareSide(shop)
  buildWestGarden(shop)
  buildWestMoatSouth(shop)
  buildEastMoat(shop)
  buildEastMoatNorth(shop)
  buildBeichiziNorth(shop)
  buildJingshanEast(shop)
  buildJingshanFront(shop)
  buildWestMoatNorth(shop)
  for(const id of buildEastMoatSouth(shop))skip.add(id)
  buildNanStreet(shop)
  buildTurretHouses(shop)
  for(const build of [buildShoukang,buildXianruo,buildYangxin,buildDafotang,buildSideGates,
    buildWestRanges,buildYude,buildNeiwu,buildNingdao,buildWings,buildJunji,
    buildMiddleGates,buildKitchens,buildWestCourts,buildNanShufang,buildYuehua,buildFanglue,
    buildBaoyun,buildFrontGates,buildMaoqin,buildWestWall,buildInnerLanes,buildNeizuo,buildGardenEast,
    buildChonglou,buildDuanning,buildWestInfill,buildXiehe,buildNanxun,buildForecourt,buildRamparts,
    buildTurrets,buildChaofang,buildShenwu,buildWenhua,buildFengxian,buildNorthStreet,buildChuanxin,
    buildZhaiYuqing,buildJianting,buildJiuqing,buildHuangjimen,buildNingshou,buildChangyin,
    buildYanxi,buildNansansuo,buildPharmacy,buildNeige,buildEastStores,buildNingGarden,
    buildImperialGarden,buildInnerCourts,buildNingWings,buildQianDong,buildShangsi,buildEastService,buildSixWest])
    for(const id of build(shop,ways))skip.add(id)
  // Individually positioned canopy groups, including the Wu Ying approach.
  for(const [a,b,h,r] of [[-230.7,168,8.5,5.3],[-207.5,168.6,7.6,4.8],
    [-113.8,652,8,3.6],[-98.8,650.6,8.4,4.2],[-130.5,672,8.7,4.4],[-130.5,678,9.1,3.9],
    [-242.1,653.8,8.6,5.2],[-218.5,653.3,8.4,5.2],[-195.8,656.1,8.8,5.4],
    [-171,655.2,9.5,5.7],[-172,620.8,6.6,3.4],[-172,604,6.4,3.2],
    [-296.4,214.2,6.4,2.7],[-287.7,211.9,7.3,3.5],[-288.7,238.8,9.4,4.6],
    [-282.3,235.3,8.1,3.8],[-280.8,219.7,7.5,3.1],[-268.7,246.4,9.3,4.7],
    [-261.2,243.8,8.6,3.9],[-251,242.4,9.2,4.2],[-240.1,242.7,8.3,3.8],
    [-229.7,242.6,8.5,4.3],[-216.9,242.2,7.8,3.5],[-207,242.1,8.4,3.6],[-191.3,241.7,8.7,4.1],
    ...shoukangTrees,...xianruoTrees,...neiwuTrees,...moatTrees,...fuyouRearTrees,...shejiTrees,
    ...shejiCourtTrees,...southMoatTrees,...deckTrees,...nanStreetTrees,...wenhuaTrees,...chuanxinTrees,
    ...zhaiYuqingTrees,...fengxianTrees,...northStreetTrees,...yanxiTrees,...eastMoatTrees,
    ...eastStoresTrees,...westGardenTrees,...eastMoatSouthTrees,...eastMoatNorthTrees,
    ...beichiziNorthTrees,...jingshanEastTrees,...concertTrees,...ningGardenTrees,
    ...jingshanFrontTrees,
    ...westMoatNorthTrees,
    ...taimiaoTrees,...qianDongTrees,...pharmacyTrees,...neigeTrees,...imperialGardenTrees,...sixWestTrees,
    ...shangsiTrees,...serviceTrees,...shejiSouthTrees,...eastSquareSideTrees])
    planting.push([ox+c*a-s*b,.11,oz-s*a-c*b,h,r])
  for(const {id,t,p,x,n,w,d,nodes:refs} of ways.values()){
    // The rectangular pond and the stone bridge share a single frame.
    if((id===685378542||id===41657452)&&
      ways.has(41657452)&&ways.has(685378542))continue
    if(t.natural==='wood')garden(x,n,w,d,p,id)
    // Centreline-only reaches of the Inner Golden Water River. Keep the
    // narrower widths where it threads behind the palace compounds.
    if(exposedDrain(id,t)){
      const width=x < -260 ? 5.4 : 4.8
      for(let i=1;i<p.length;i++){
        line(p[i-1],p[i],width+1.2,.12,0,stone,'bridge')
        line(p[i-1],p[i],width,.17,0,0x3e6964,'water')
        if(i>1)box(...p[i-1],width*.93,width*.93,.175,0,0x3e6964,'water')
      }
    }
    if(t.natural==='water'){
      const moat=id===4845030
      if(!moat)prism(p,0,.18,0x3e6964,'water')
      for(let i=1;i<p.length;i++){
        if(moat&&bridgeEnd(refs[i-1],refs[i]))continue
        line(p[i-1],p[i],.6,moat?.029:.16,moat?.441:.31,stone,'bridge')
      }
    }
    if(t.man_made==='bridge'&&!skip.has(id)){
      if(t.name==='内金水桥')marbleBridge(x,n,w,d)
      else prism(p,.55,.1,marble,'bridge')
    }
    if(!t.building||skip.has(id))continue
    const name=t.name||''
    if(t.building==='wall'||id===156196336){
      const h=Number(t.height)||5
      prism(p,h,0,cinnabar,'wall')
      if(/^城墙/.test(name)||Math.min(w,d)>4.8)prism(p,.34,h,slate,'wall')
      else roof(x,n,w+.23,d+.23,h+.2,Math.min(1.4,Math.min(w,d)*.5),0x99622e)
      continue
    }
    if(Math.abs(x)<122&&n<528)continue
    if(Math.min(w,d)<2.8){
      prism(p,5,0,cinnabar,'wall')
      roof(x,n,w+.2,d+.2,5.2,Math.max(.42,Math.min(w,d)*.44),0x9b6935)
      continue
    }
    const major=/[宫殿阁楼堂]$/.test(name)
    const H=Number(t.height)
    const height=H>=4?H:Math.min(major?19:11,4+Math.min(w,d)*.48)
    // Grey service ranges visible along the outer wall, and the black-tiled
    // Wenyuan Library. Keep glazed roofs concentrated on ceremonial buildings.
    const grey=(n>916||x<-323||(x>196&&n>249&&n<500)||(n<62&&x<-105))
    const tone=name==='文渊阁'?0x343b40:major?gold:grey||/平房|小房|房子|厕所/.test(name)
      ?slate:[0xb57931,0xa9682d,0xad7535,0xbe803d][id%4]
    hall(x,n,w,d,0,height,/皇极殿|慈宁宫|奉先殿|文渊阁|雨花阁|畅音阁/.test(name)?2:1,tone,major,/亭$/.test(name))
  }
  ctx.trees?.(planting)
  await shop.finish()
}
