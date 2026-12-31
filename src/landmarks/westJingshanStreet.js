import {workshop} from './palaceSurface.js'
import {frame} from './palaceCining.js'
import {houses,returns} from './westJingshanCourts.js'
import {westLodges} from './westJingshanNorth.js'

// Architectonic references for grey gables, rubbed brickwork, light
// grilles and the weighted bases of the two-leaf entrance doors.
// https://www.sohu.com/a/780528189_120124236
// https://news.qq.com/rain/a/20240521A0A12K00
// http://beijingfox.blogspot.com/2011/01/blog-post_23.html
// http://pic.people.com.cn/BIG5/n1/2018/0417/c1016-29930807-5.html
// Street details are representative, individual gate fittings are inferred.
const B='building',R='roof',W='wall',sides=[-1,1]
const grey=0x848381,brick=0xacada9,stone=0xc2b9ab,wood=0x603e31

function gate(g,top,width){
  const h=Math.min(2.512,top-.492),u=Math.min(1.126,width*.342)
  for(const side of sides){
    const x=side*(u+.166)
    g.block('plain',x,-.304,.114,.319,.732,h+.327,0x91928f,W)
    for(let j=1;j<=9;j++){
      const z=.294+j*.251
      g.band('plain',[x-.159,-.673,z],[x+.159,-.673,z],.015,0x73746e,W)
    }
    g.block('slab',x,-.417,.104,.423,.993,.318,stone,B)
    g.block('plain',side*u/2,-.132,.245,u-.01,.178,h-.245,0x892f28,B)
    g.block('plain',side*(u-.044),-.245,.24,.097,.096,h-.171,wood,B)
    for(const y of [.334,h-.108])g.block('plain',side*u/2,-.246,y,u-.03,.106,.101,0x793625,B)
    for(const y of [.484,.972,1.479,h-.34])for(const dx of [.173,u-.198])
      g.block('bronze',side*dx,-.269,y,.052,.054,.057,0xc99859,B)
    g.block('bronze',side*.18,-.261,1.283,.139,.072,.141,0x9c7d51,B)
    g.block('plain',side*.18,-.31,1.255,.051,.074,.106,0x504537,B)
    g.block('plain',side*u*.63,-.482,h+.143,.143,.472,.158,0x6d4531,B)
  }
  g.block('plain',0,-.286,h,2*u+.292,.413,.329,wood,B)
  g.block('slab',0,-.436,.095,2*u+.26,.958,.169,stone,B)
  g.block('plain',0,-.333,h+.33,2*u+.673,.826,.092,grey,R)
  const a=u+.399
  g.quad('liuli',[[-a,0,h+.718],[a,0,h+.718],[a,-.825,h+.421],[-a,-.825,h+.421]],0x596064,R,1.529,.439)
  for(let j=-7;j<=7;j++){
    const x=(2*u+.589)*j/14
    g.band('liuli',[x,0,h+.667],[x,-.826,h+.381],.117,0x515655,R)
  }
  g.block('plain',0,-.797,h+.372,2*u+.812,.171,.119,0x47494a,R)
}

function opening(g,bay,h,mode,traditional){
  if(mode==='g')return gate(g,h,bay)
  const door=mode==='d',base=door?.264:.897,top=Math.min(h-.374,door?2.639:2.756)
  const w=Math.min(bay*.751,door?1.572:2.338),half=w*.5
  const frameTint=traditional?wood:0xd3d2ca
  g.band(door?'door':'plain',[-half,-.023,base],[half,-.023,base],top-base,
    door?traditional?0x8d4431:0x646265:0x3f5056,B)
  if(traditional&&!door)g.band('lattice',[-half,-.033,base+.051],[half,-.033,base+.051],top-base-.087,0x93735a,B,2)
  const bars=door||w<1.437?2:3
  for(let j=0;j<=bars;j++){
    const x=w*(j/bars-.5)
    g.band('plain',[x-.032,-.048,base],[x+.032,-.048,base],top-base,frameTint,B)
  }
  for(const z of [base-.041,top-.335,top])g.band('plain',[-half-.092,-.059,z],[half+.092,-.059,z],.074,frameTint,B)
  if(door){
    g.block('slab',0,-.203,.103,w+.353,.578,.178,stone,B)
    if(!traditional)g.block('plain',0,-.28,top+.083,w+.237,.667,.102,grey,B)
  }else g.block('slab',0,-.031,base-.094,w+.229,.294,.095,stone,B)
}

function roof(g,w,d,e,rise,tone){
  const a=w/2,b=d/2
  for(const side of sides){
    const p=(s,t)=>[s*a,side*b*(1-t),e+rise*(.691*t+.309*t*t)]
    for(let j=0;j<3;j++){
      const t=j/3,v=(j+1)/3
      g.quad('liuli',[p(-1,t),p(1,t),p(1,v),p(-1,v)],tone,R,w/2.572,d/4.983,0,t*d/1.661)
      for(const end of sides)g.band('plain',p(end,t),p(end,v),.106,0x64635f,R)
    }
    const x=side*(a-.143)
    g.face('plain',[[x,-b,e],[x,b,e],[x,0,e+rise]],grey,W)
    g.band('plain',[-a,side*b,e-.142],[a,side*b,e-.142],.168,0x595550,R)
    g.block('plain',side*(a-.088),0,e+rise-.028,.221,.308,.214,0x5a5c59,R)
  }
  g.block('plain',0,0,e+rise-.051,w+.091,.233,.162,0x5f5d59,R)
}
export function house(shop,[id,x,n,w,d,a,H,type,bays,tone]){
  const g=frame(shop,x,n,a),tile=type==='t',terrace=type==='f'
  const rise=tile?Math.min(.331*H,d*.218):terrace?.269:.135
  const top=H-rise,u=w/2-.133,v=d/2-(tile?.277:.113)
  g.block('base',0,0,.101,2*u,2*v,.328,grey,W,1.251)
  function panel(x,y,X,Y){
    g.quad('path',[[x,y,.429],[X,Y,.429],[X,Y,top],[x,y,top]],
      tile?brick:0xc8c4ba,W,Math.hypot(X-x,Y-y)/.368,(top-.429)/.112)
  }
  for(const k of sides){
    panel(-u,k*v,u,k*v)
    panel(k*u,-v,k*u,v)
    g.band('plain',[-u,k*(v+.012),top-.213],[u,k*(v+.012),top-.213],.218,tile?wood:grey,W)
  }
  const pitch=2*u/bays.length
  for(const [i,mode] of [...bays].entries()){
    const f=frame(g,(i+.5)*pitch-u,-v,0)
    opening(f,pitch,top,mode,tile)
  }
  if(tile)return roof(g,w,d,top,rise,tone)
  g.block('slab',0,0,top,w,d,.127,tone,R,2.28)
  if(terrace){
    for(const k of sides)g.block('plain',k*(w/2-.076),0,top+.127,.146,d,.142,0x95938a,R)
    g.block('plain',0,d/2-.085,top+.127,w-.297,.149,.142,0x99978f,R)
  }else{
    const panels=Math.ceil(w/1.892)
    for(let j=1;j<panels;j++)g.block('plain',w*(j/panels-.5),0,top+.127,.047,d,.045,0xb7b4aa,R)
  }
}

export async function buildWestJingshanStreet(ctx){
  const [ox,oz]=ctx.xy(116.390987,39.91238)
  const shop=await workshop(ctx,ox,oz,Math.cos(.0415),Math.sin(.0415))
  for(const row of houses)house(shop,row)
  westLodges(shop,returns,house)
  await shop.finish()
}
