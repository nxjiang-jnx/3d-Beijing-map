import {frame,roofKit} from './palaceCining.js'
import {pitchRoof} from './palaceChaofang.js'
import {steps,range,gate,enclosure,mainHall} from './palaceZhaiYuqing.js'
import {balustrade} from './palaceCourts.js'
import {signs} from './palaceSurface.js'

// 故宫博物院 · 景仁宫 / 延禧宫
// https://www.dpm.org.cn/explore/building/236509.html
// https://www.dpm.org.cn/explore/building/236535.html
// https://img.dpm.org.cn/Uploads/Picture/2020/04/20/s5e9d167f9a32e.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/04/20/s5e9d169d6117a.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efefedcae475.jpg
// https://img.dpm.org.cn/Uploads/Picture/2020/07/03/s5efefedcac36c.jpg
// © OpenStreetMap contributors, ODbL. 685316161–175 for the storage
// building, exposed iron frames and stone shells, 642568395 for the pit.
// Beijing-3 2025-06 / 12, 1_0_-1. Unsupported elevations, the apparent
// depth of the pit, glazing, relief, tree positions and colours are estimates.
const B='building',R='roof',W='wall',P='road',G='ground',turn=Math.PI/2
const marble=0xd6cdbb,cap=0xe5ddcf,grey=0xa79f92,iron=0x443b35,metal=0x625349
const dark=0x2e2824,pale=0xe3ddd1,edge=0xa39586

function between(g,[x,n],[u,v],fn){
  fn(frame(g,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x)),Math.hypot(u-x,v-n))
}

// The upper stonework is pierced all the way through. Each window has
// an arched iron surround over a recessed inner ledge and worn sill.
function arch(g,r,spring,rise,door=false){
  const {quad,block,band}=g
  const foot=door?1.122:2.042,top=4.558
  const at=(j,d,dr=0)=>[-(r+dr)*Math.cos(j*Math.PI/16),d,spring+(rise+dr)*Math.sin(j*Math.PI/16)]
  for(let j=0;j<16;j++){
    const l=at(j,-.211),u=at(j+1,-.211)
    quad('plain',[l,u,at(j+1,.211),at(j,.211)],grey,B)
    for(const k of signs){
      const p=at(j,k*.211),q=at(j+1,k*.211)
      quad('plain',[p,q,[q[0],q[1],top],[p[0],p[1],top]],j%3===0?0xcbc2b0:marble,W)
      quad('plain',[at(j,k*.231),at(j+1,k*.231),at(j+1,k*.231,.074),at(j,k*.231,.074)],iron,B)
      quad('plain',[at(j,k*.246,.09),at(j+1,k*.246,.09),at(j+1,k*.246,.166),
        at(j,k*.246,.166)],j%2?marble:cap,B)
    }
  }
  for(const k of signs){
    block('plain',k*(r+.037),0,foot,.074,.463,spring-foot,iron,B)
    block('plain',k*(r+.127),0,foot,.091,.478,spring-foot,cap,B)
  }
  if(door)return
  block('plain',0,0,1.122,2*r,.421,foot-1.122,marble,W)
  block('plain',0,0,foot-.096,2*r+.438,.716,.092,grey,B)
  block('plain',0,0,spring-.043,2*r,.124,.079,iron,B)
  for(const k of signs)band('plain',[k*.177-.016,-.019,foot],[k*.177+.016,-.019,foot],spring-foot,metal,B)
}

function masonry(g,width,front){
  const {block,band,drum}=g
  const r=front?1.471:.914,panels=front?[-3.142,3.142]:[]
  let from=-width/2
  const pier=(l,u)=>{
    if(u<=l)return
    block('base',(l+u)/2,0,1.122,u-l,.422,3.436,0xf3ebda,W,1.374)
    for(const h of [1.391,1.967,2.519,3.199,3.813,4.367])
      band('plain',[l,-.217,h],[u,-.217,h],.013,edge,W)
  }
  for(const x of [...panels,0].sort((a,b)=>a-b)){
    const a=x?.524:r
    pier(from,x-a)
    arch(frame(g,x,0,0),a,x?3.171:3.57,x?.499:.472,!x)
    from=x+a
  }
  pier(from,width/2)
  block('plain',0,0,4.367,width+.089,.499,.085,grey,B)
  block('plain',0,0,4.558,width+.124,.583,.123,edge,B)
  block('plain',0,0,4.681,width+.177,.622,.105,iron,B)
  for(const k of signs){
    const x=k*(r+.413)
    drum('plain',x,-.645,1.107,.246,.243,.197,iron,B,12)
    drum('plain',x,-.645,1.304,.143,.099,3.128,metal,B,12)
    for(let i=0;i<8;i++)
      drum('plain',x,-.645,1.421+i*.338,.16-i*.006,.155-i*.006,.031,iron,B,12)
    for(const [h,a,t,b] of [[1.352,.19,.17,.079],[2.385,.158,.156,.123],[2.524,.164,.134,.081],
      [4.173,.138,.16,.094],[4.319,.18,.226,.123],[4.442,.223,.223,.129]])
      drum('plain',x,-.645,h,a,t,b,iron,B,12)
  }
  block('plain',0,-.644,4.561,2*r+1.481,1.276,.181,iron,B)
}

const angle=i=>(i+.5)*Math.PI/4
const pt=(i,r,h=0)=>[r*Math.cos(angle(i)),r*Math.sin(angle(i)),h]

// The museum describes a planned hexagonal pavilion at each corner.
// Follow the surveyed chamfers of the surviving stone piers and ironwork.
function lantern(g,centre){
  const {block,drum,quad}=g
  const h=centre?4.794:5.664,top=centre?7.476:7.303,r=centre?1.786:1.752
  for(let i=0;i<8;i++){
    const [x,n]=pt(i,r)
    block('plain',x,n,h,.148,.136,top-h,iron,B)
    for(const z of [h+.253,top-.873,top-.314])
      block('plain',x,n,z,.194,.194,.078,metal,B)
    for(const z of [h+.089,top-.579,top-.157]){
      between(g,pt(i,r),pt(i+1,r),({block},length)=>{
        block('plain',0,0,z,length+.038,.147,.115,metal,B)
        block('plain',0,0,z+.109,length+.052,.177,.051,iron,B)
      })
    }
    if(centre)continue
    between(g,pt(i,2.247),pt(i+1,2.247),({block},len)=>{
      block('base',0,0,1.096,len,.279,3.471,0xf8edda,W,1.38)
      for(const z of [1.489,1.946,2.501,3.014,3.582,4.125])
        block('plain',0,-.146,z,len-.138,.027,.019,edge,B)
      for(const x of [-.476,0,.476]){
        block('panel',x,-.157,3.87,.418,.061,.351,0xd5c4a8,B)
        block('plain',x,-.214,3.981,.104,.037,.115,edge,B)
      }
      block('plain',0,-.033,1.142,len,.331,.23,cap,B)
      block('plain',0,0,4.567,len,.385,.118,cap,B)
      block('plain',0,.214,4.685,len-.142,.269,.913,metal,B)
      block('plain',0,.056,4.805,len-.349,.082,.691,0x796b5f,B)
      block('plain',0,.14,5.598,len-.112,.436,.096,iron,B)
      for(const k of signs){
        block('plain',k*len*.404,-.142,1.372,.133,.153,2.89,cap,B)
        block('plain',k*len*.399,-.159,4.261,.198,.178,.159,grey,B)
      }
    })
  }
  if(!centre){
    drum('plain',0,0,4.654,2.077,2.077,.046,edge,B,16)
    drum('plain',0,0,5.567,1.726,1.726,.074,dark,B,16)
  }else{
    drum('plain',0,0,top-.11,2.013,2.247,.19,iron,B,8)
    for(let j=0;j<8;j++){
      const [x,n]=pt(j,2.246)
      block('plain',x,n,top+.076,.064,.068,.352,iron,B)
      between(g,pt(j,2.246),pt(j+1,2.246),({block},w)=>{
        block('plain',0,0,top+.415,w,.063,.055,metal,B)
        block('plain',0,0,top+.228,w,.043,.032,iron,B)
      })
    }
    drum('plain',0,0,top+.073,1.544,1.544,1.217,metal,B,8)
    for(let j=0;j<8;j++)between(g,pt(j,1.607),pt(j+1,1.607),({block},w)=>{
      block('plain',0,0,top+.303,w-.173,.084,.674,dark,B)
      block('plain',0,0,top+1.091,w,.203,.138,iron,B)
    })
  }
  const y=centre?top+1.331:top+.038,s=centre?1.6:1.461
  drum('plain',0,0,y-.073,s,s+.024,.104,iron,R,16)
  // Missing metal cladding leaves openings in the little vaulted caps.
  for(let i=0;i<16;i++)for(let j=0;j<5;j++){
    const dome=(u,v,f=0)=>{
      const a=u*Math.PI/8,r=(s+f)*Math.cos(v*.267)
      return [r*Math.cos(a),r*Math.sin(a),y+.836*Math.sin(v*.267)+f]
    }
    if(centre||i%5!==2)quad('plain',[dome(i,j),dome(i+1,j),dome(i+1,j+1),dome(i,j+1)],
      [0x7b746e,0x8f8375,0x887f70][i%3],R)
    if(i%2===0)quad('plain',[dome(i-.026,j,.027),dome(i+.026,j,.027),
      dome(i+.026,j+1,.027),dome(i-.026,j+1,.027)],iron,R)
  }
  drum('plain',0,0,y+.786,.394,.123,.101,metal,R,16)
  if(centre)drum('plain',0,0,y+.887,.092,.026,.265,iron,R,12)
}

function crystal(g){
  const {block,drum}=g
  // A nearby oblique view should reveal the lower course below the
  // walkway. The terrain is shared so the drop is limited to 0.86 m.
  block('plain',-.265,.162,.145,24.49,22.818,0,0x5d594f,G)
  // Cross-shaped lower courses leave the masonry arch bays open to the
  // trench. Keep the central sightline above the gallery paving clear.
  block('base',0,0,.151,15.641,8.471,.788,0x876d56,B,1.172)
  block('plain',0,0,.939,16.946,12.144,.183,grey,B)
  for(let i=-4;i<=4;i++){
    block('plain',0,i*.979,4.719,10.044,.151,.153,iron,B)
    block('plain',i*1.086,0,4.778,.119,8.819,.117,metal,B)
  }
  drum('plain',0,-.106,4.786,2.015,2.031,.143,dark,B,8)
  for(const k of signs){
    const f=frame(g,0,0,k<0?0:Math.PI)
    for(let j=-3;j<=3;j++){
      const x=j*2.323
      f.block('base',x-1.001,-5.638,.153,.431,.751,.795,0xb39d83,W)
      for(let i=0;i<10;i++){
        const pt=(s,t)=>[x+.158-.947*Math.cos(s*Math.PI/10),-6.012,t?.943:.205+.532*Math.sin(s*Math.PI/10)]
        f.quad('plain',[pt(i,0),pt(i+1,0),pt(i+1,1),pt(i,1)],i%3?0xa89278:0x957f67,W)
      }
    }
    for(const s of signs){
      f.block('plain',s*1.733,-8.563,1.031,.171,5.33,.098,metal,B)
      for(const h of [4.951,5.287])
        f.block('plain',s*3.221,-3.984,h,2.643,.082,.063,iron,B)
      for(let i=0;i<=7;i++)f.block('plain',s*(1.947+i*.332),-3.983,4.836,.048,.052,.521,metal,B)
    }
    masonry(frame(f,0,-4.221,0),9.994,true)
    masonry(frame(f,-4.793,0,-turn),8.024,false)
    for(const s of signs){
      lantern(frame(f,k<0?s*5.972:s*5.91,-3.518,0),false)
      drum('plain',s*2.468,k*2.151,1.123,.116,.102,3.597,iron,B,10)
      f.block('plain',s*3.58,-2.057,5.722,4.876,.176,.139,iron,B)
      f.block('plain',s*2.497,-3.206,5.771,.122,3.099,.118,metal,B)
    }
    for(let j=0;j<7;j++)
      f.block('plain',-1.744+j*.576,-8.544,.958,.116,5.671,.114,metal,B)
    for(let j=0;j<10;j++)
      f.block('plain',0,-6.364-j*.519,1.071,3.617,.117,.038,iron,B)
  }
  lantern(frame(g,0,-.106,0),true)
  const rail=(p,q)=>between(g,p,q,({block},w)=>{
    block('base',0,0,.146,w,.186,.806,marble,B,1.371)
    block('plain',0,0,.952,w,.314,.128,cap,B)
    for(const h of [1.276,1.646,2.051])block('plain',0,0,h,w,.041,.043,metal,B)
    const count=Math.ceil(w/2.27)
    for(let j=0;j<count;j++)block('plain',w*(j/count-.5),0,1.08,.047,.046,1.032,iron,B)
  })
  const r=[[-12.46,-11.183],[11.93,-11.183],[11.93,11.507],[-12.46,11.507]]
  for(let j=0;j<4;j++)rail(r[j],r[(j+1)%4])
}

function storehouse(g,w,d,high=false){
  const {block,band}=g,h=high?7.981:6.052
  block('base',0,0,.048,w-.211,d-.186,.463,grey,B,1.647)
  block('plaster',0,0,.511,w-.459,d-.867,h-.752,0xe8b4a3,W)
  block('plain',0,0,h-.241,w-.161,d-.186,.133,dark,B)
  const n=-d/2+.428,count=Math.round(w/4.032)
  for(let i=0;i<count;i++){
    const x=w*((i+.5)/count-.5),l=x-.81,r=x+.81
    for(const z of [.641,h*.555]){
      const cap=z+(high?2.422:2.076)
      band('plain',[l-.105,n-.057,z],[r+.105,n-.057,z],cap-z,pale,B)
      band('plain',[l,n-.07,z+.08],[r,n-.07,z+.08],cap-z-.183,z<1?0xc3c1b8:0x4c4741,B)
      block('plain',x,n-.133,cap-.031,2.061,.262,.109,pale,B)
      for(const k of signs)block('plain',x+k*.889,n-.102,z,.123,.19,cap-z,marble,B)
      if(z<1){
        block('plain',x,n-.11,z+.087,.071,.079,cap-z-.18,grey,B)
        block('plain',x,n-.161,z+.898,.239,.073,.077,dark,B)
      }else for(const f of [.29,.64])
        block('plain',x,n-.126,z+(cap-z)*f,1.619,.087,.053,grey,B)
      if(z>1)for(let j=1;j<7;j++){
        const u=l+(r-l)*j/7
        band('plain',[u-.023,n-.081,z+.082],[u+.023,n-.081,z+.082],cap-z-.181,0x80776a,B)
      }
      block('plain',x,n-.081,z-.078,1.93,.217,.117,grey,B)
    }
  }
  pitchRoof(g,w,d,h,high?12:8.337,true)
}

function yanxi(shop,add){
  const {block}=shop
  // The 1931 repository has a taller yellow roof in its middle and
  // lower flat portions on both sides. This is visible in both seasons.
  add(40631110,-.013,g=>{
    for(const k of signs){
      const x=k<0?-17.171:17.441
      g.block('plaster',x,0,.046,15.044,14.289,4.768,0xe4ac9d,W)
      g.block('plain',x,0,4.814,15.186,14.512,.186,0xa39e95,R)
      for(const s of signs)g.block('plain',x,s*7.146,5,15.23,.201,.17,marble,R)
      for(let j=-1;j<=1;j++)
        g.block('plain',x+4.344*j,-7.169,1.339,1.73,.093,2.013,0x514940,B)
    }
    storehouse(frame(g,.261,.012,0),19.751,14.143,true)
  })
  add(40631108,turn-.014,g=>storehouse(g,35.937,9.916))
  add(40631109,-turn-.014,g=>storehouse(g,35.992,9.772))
  add(685316170,-.009,crystal)
  add(42623351,-.012,g=>gate(g,6.991,3.192,6,true))
  for(const [x,n,w,d] of [[150.12,699.17,29.214,9.172],[150.324,728.276,29.216,3.716],
    [136.948,715.146,2.932,22.936],[163.934,715.028,3.176,23.051]])
    block('court',x,n,.117,w,d,.939,0xcdc5bb,P,.573)
  steps(shop,150.147,694.584,4.575,1.056,5,.263)
}

function screen(g){
  const {block}=g
  block('plain',0,0,.135,5.21,1.045,.237,grey,B)
  block('plain',0,0,.372,4.717,.843,.196,marble,B)
  block('plain',0,0,.568,4.266,.489,2.244,cap,B)
  block('plain',0,0,2.812,4.283,.52,.163,marble,B)
  for(const s of signs){
    block('panel',0,s*.258,.819,3.667,.081,1.716,0xe6e0d3,B)
    for(let j=-1;j<=1;j++)block('panel',j*1.293,s*.25,2.601,1.127,.093,.191,pale,B)
    for(const k of signs)block('plain',k*1.873,s*.456,.417,.337,.432,.749,marble,B)
    balustrade(g,[-2.89,s*1.315,.142],[2.89,s*1.315,.142])
    balustrade(g,[s*2.89,-1.139,.142],[s*2.89,1.139,.142])
  }
}

export function well({block,drum,quad}){
  drum('plain',0,0,.126,.774,.726,.447,grey,B,12)
  drum('plain',0,0,.573,.584,.584,.019,dark,B,12)
  for(let j=0;j<4;j++){
    const at=(j,r,z)=>[Math.cos(angle(j*2+.5))*r,Math.sin(angle(j*2+.5))*r,z]
    const [x,n]=at(j,1.272,0)
    drum('column',x,n,.128,.129,.122,3.39,0xe2b19b,B,10)
    for(let i=0;i<5;i++){
      const p=(m,k)=>at(m,2.272-.425*k,3.5+.141*k+.067*k*k)
      quad('glaze',[p(j,i),p(j+1,i),p(j+1,i+1),p(j,i+1)],0xeac899,R,1.33,.373)
    }
  }
  drum('plain',0,0,5.854,.247,.063,.556,0xe3a645,R,10)
}

function jingren(shop,add){
  const a=-.016
  add(40631331,a,g=>{
    // The pitch and hip length give five small guardian figures on each
    // corner. Scale the ridge-end ornaments for a five-bay side palace.
    mainHall(roofKit(g,.519),27.621,12.925,6.195,3.375,1.031,5,1,false,true,1)
    steps(frame(g,0,0,Math.PI),0,-5.856,3.497,1.031,5)
    g.block('plain',0,-5.677,3.878,.95,.158,1.362,0xe0ad59,B)
    g.block('plain',0,-5.765,3.945,.834,.037,1.231,0x253959,B)
  })
  add(687020423,a,g=>{
    // The platform, its outer flights and central carved stone are separate
    // from the hall. The footprint's three south fingers are not rooms.
    const {block,quad,drum}=g
    block('base',0,1.389,.072,17.418,7.055,.808,grey,B,1.412)
    block('path',0,1.389,.88,17.487,7.055,.151,pale,B,1.412)
    quad('carving',[[-.708,-4.041,.151],[.708,-4.041,.151],[.708,-2.135,1.031],[-.708,-2.135,1.031]],cap,B)
    for(const k of signs){
      steps(g,k*1.693,-2.139,1.571,1.031,5,.381)
      const x=k*4.323
      drum('plain',x,-2.946,.131,.802,.771,.216,cap,B,16)
      drum('bronze',x,-2.946,.347,.489,.799,.923,0x5f6355,B,18)
      drum('plain',x,-2.946,1.27,.832,.837,.087,0x55584d,B,18)
      drum('plain',x,-2.946,1.357,.753,.753,.021,dark,B,18)
    }
  })
  add(42623324,a,g=>gate(g,5.712,3.389,6,true))
  add(684753135,a,g=>range(g,25.218,8.712,5.893,9,5))
  add(684753128,a,well)
  for(const [id,w,d,k] of [
    [684753136,13.373,8.162,-1],[684753137,13.861,7.681,1],
    [684753139,12.176,9.045,-1],[684753138,12.183,7.555,1]
  ])add(id,a-k*turn,g=>range(g,w,d,4.794,7,3))
  for(const [id,w,d,h] of [[684753134,7.041,4.954,6],[684753133,6.64,4.395,6],
    [684753131,5.034,6.478,6],[684753132,5.656,7.957,6],
    [684753129,10.595,5.664,7],[684753130,10.202,5.118,7]])
    add(id,a,g=>range(g,w,d,h-1.823,h,2,false))
  screen(frame(shop,95.263,698.924,a))
  shop.block('court',95.73,721.212,.116,46.018,55.592,0,0xd4cfc7,P,.637)
}

const dividers=[
  [684753149,19.591,.936,-.014],[684753150,20.51,.902,-.013],
  [684753140,9.592,.884,-.012,4],[684753143,8.777,.988,-.014,4],
  [684753127,5.076,.975,turn-.013,4],[639122650,52.987,1.914,turn-.009,8],
  [684753151,52.445,1.263,turn-.011],[683954218,19.753,1.09,-.013],
  [683954219,19.976,1.047,-.013],[685316160,21.201,1.097,-.012],
  [685316159,21.464,1.096,-.012],[685312505,21.326,1.098,-.012],
  [685312504,19.569,1.092,-.012]
]

export const yanxiTrees=[
  [86.671,703.087,9.462,3.551],[104.211,703.504,9.049,3.46],
  [86.091,711.45,8.933,3.397],[106.091,710.117,9.479,3.413],
  [142.823,700.403,9.342,3.689],[158.134,699.742,8.755,3.731]
]

export function buildYanxi(shop,ways){
  const ids=new Set()
  const add=(id,a,build)=>{
    const q=ways.get(id)
    if(!q)return
    build(frame(shop,q.x,q.n,a))
    ids.add(id)
  }
  jingren(shop,add)
  yanxi(shop,add)
  for(const [id,w,d,a,h=5] of dividers)add(id,a,g=>enclosure(g,w,d,h))
  for(const [id,w,d,a,h] of [[42623372,6.969,3.101,0,6],[42623373,3.932,1.855,turn,7.941],
    [42623352,5.41,1.226,turn,5],[42623353,5.413,1.691,-turn,5],
    [42623354,5.597,1.064,0,5],[42623362,5.349,1.632,turn,5],
    [42623387,6.993,3.121,0,6],[42623391,3.762,1.154,turn,5],
    [42623393,4.588,1.426,-turn,5],[42623394,4.66,1.568,turn,5]])
    add(id,a-.013,g=>gate(g,w,d,h,true))
  return ids
}
