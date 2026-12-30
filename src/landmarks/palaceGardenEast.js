import {frame} from './palaceCining.js'
import {plane,signs} from './palaceSurface.js'

// 慈宁门广场、长信门夹道和原造办处一带。The Palace Museum, Su Yi:
// https://www.dpm.org.cn/explore/building/236504.html (three sets of gates)
// https://www.dpm.org.cn/explore/building/236527.html (forecourt)
// https://pano.dpm.org.cn/#/panorama?regionId=68&secondAreaId=135&vpId=3465
// https://pano.dpm.org.cn/#/panorama?regionId=68&secondAreaId=135&vpId=3467
// https://pano.dpm.org.cn/#/panorama?regionId=69&secondAreaId=143&vpId=3481
// © OpenStreetMap contributors, ODbL. Keep the gate centres on the mapped
// wall lines. The wall heights, relief, roof pitches and thicknesses are
// estimates from the panoramas. Door positions vary between the photographs.
const B='building',R='roof',W='wall',P='road',pi=Math.PI
const chalk=0xe8decd,stone=0xb4afa7,grey=0x696860,wood=0x61271d
const red=0x97281f,teal=0x235849,amber=0xd69842,gold=0xebb95a

function wall(shop,[x,n],[u,v],h=3.2){
  const {block,quad}=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
  const w=Math.hypot(u-x,v-n)+.035,b=h>4?.93:.68
  block('base',0,0,.086,w,b+.052,.59,stone,W,2.18)
  block('plaster',0,0,.676,w,b,h-.676,0xe5b2a4,W)
  block('plain',0,0,h-.04,w,b+.09,.09,amber,W)
  block('plain',0,0,h+.05,w,b+.16,.113,teal,W)
  block('plain',0,0,h+.163,w,b+.23,.094,wood,W)
  for(const s of signs){
    const y=s*(b/2+.24)
    quad('glaze',[[-w/2,y,h+.23],[w/2,y,h+.23],[w/2,0,h+.6],[-w/2,0,h+.6]],0xffefd3,R,w/2.25,.47)
    const t=Math.max(1,Math.round(w/.232))
    shopEdge(quad,w,y,h+.12,t)
  }
  block('ridge',0,0,h+.536,w+.03,.235,.19,0xeed1ae,R,2.47)
}

function shopEdge(quad,w,y,z,count){
  quad('endTile',[[-w/2,y,z],[w/2,y,z],[w/2,y,z+.147],[-w/2,y,z+.147]],0xffedce,R,count)
}

// Small glazed canopies have nearly flat skirts and raised ends. The long
// wall cap behind Yongkang runs above all three canopies without a break.
function canopy({grid,band,block,drum},w,d,z,main){
  const count=Math.round(w/.202),rise=main?.47:.345
  const half=t=>w/2-.33*d*t
  for(let face=0;face<4;face++){
    const pt=plane(0,0,face),short=face%2,num=short?10:count
    const a=t=>short?d*(1-t)/2:half(t),b=t=>short?half(t):d*(1-t)/2
    const point=(u,t,off=0)=>pt(a(t)*u,b(t),z+rise*(.57*t+.43*t*t)+
      .137*Math.abs(u)**6*(1-t)**2+off)
    const rows=[0,.22,.58,1].map(t=>Array.from({length:2*num+1},(_,i)=>[
      point(i/num-1,t,i%2?.039:0),i/16,t*.77]))
    grid('glaze',rows,0xffecd2,R)
    for(let i=0;i<num;i++){
      const l=2*i/num-1,r=2*(i+1)/num-1
      band('endTile',point(l,0,-.117),point(r,0,-.117),.167,0xffe0aa,R)
    }
    band('rafterEnd',point(-1,0,-.275),point(1,0,-.275),.149,0xecdaba,R,num)
    const rib=[0,.22,.58,1].map(t=>[-1,0,1].map(k=>[
      pt(a(t)+.061*k,b(t)+.061*k,point(1,t)[2]+(k?.014:.152)),t,k]))
    grid('ridge',rib,0xffe3b6,R)
    for(let j=0;j<(main?3:1);j++){
      const [x,n,h]=point(1,.17+j*.19,.074)
      drum('plain',x,n,h,.052,.076,.16,amber,R,6)
    }
  }
  block('ridge',0,0,z+rise-.03,2*half(1)+.15,.198,.19,0xf3d5ab,R,1.28)
  for(const s of signs){
    const x=s*half(1)
    drum('plain',x,0,z+rise,.154,.091,.293,amber,R,8)
    drum('plain',x+.065*s,0,z+rise+.24,.095,.037,.115,gold,R,7)
  }
}

// A coloured relief on each wide pier. Four corner spandrels frame the
// elongated floral boss on both faces of the central doorway.
function relief({quad,face},x,y){
  const s=Math.sign(y),pt=(a,z,r)=>[x+a,y+s*r,z]
  for(const k of signs){
    const u=k*.48
    quad('plain',[pt(u,.91,.018),pt(u+.062, .91,.018),
      pt(u+.062,3.31,.018),pt(u,3.31,.018)],amber,W)
    for(const j of signs){
      const z=j>0?3.29:.92
      for(const [a,r,tint] of [[.426,.031,amber],[.34,.048,teal]])
        face('plain',[pt(u,z,r),pt(u-k*a,z,r),pt(u,z-j*a,r)],tint,W)
    }
  }
  const boss=(i,t,r)=>{
    const a=i*pi/12,m=t*(1+.077*Math.cos(8*a))
    return pt(.299*m*Math.cos(a),2.09+.423*m*Math.sin(a),r)
  }
  for(const [t,r,c] of [[1,.031,amber],[.88,.047,teal],[.47,.068,amber],[.25,.081,teal]])
    for(let i=0;i<24;i++)face('plain',[pt(0,2.09,r+.04),boss(i,t,r),boss(i+1,t,r)],c,W)
}

function leaves(shop,gap,h,open,studs){
  for(const s of signs){
    const w=gap/2-.033
    const {block,quad}=frame(shop,s*(open?w-.036:w/2),open?w/2-.2:-.078,open?-s*pi/2:0)
    block('plain',0,0,.192,w,.132,h-.218,red,B)
    for(const z of [.212,h-.15])block('plain',0,-.07,z,w,.056,.087,wood,B)
    block('bronze',-s*(w/2-.128),-.09,1.28,.146,.052,.177,0xefbd70,B)
    if(!studs)continue
    const m=w>1?9:7
    for(let i=0;i<m;i++)for(let j=0;j<9;j++){
      const x=(i-(m-1)/2)*(w-.164)/(m-1),z=.387+(h-.65)*j/8
      const p=(a,b)=>[x+.034*a,-.079,z+.034*b]
      quad('plain',[p(0,-1),p(1,0),p(0,1),p(-1,0)],gold,B)
    }
  }
}

function glazedDoor(g,main,high,open){
  const {block}=g
  const gap=main?2.72:1.88,h=main?3.32:2.47,w=main?4.91:3.67
  const d=main?1.62:1.36,e=main?4.21:3.01
  block('slab',0,0,.091,gap+.29,d+.67,.102,stone,B,1.34)
  for(const k of signs){
    const x=k*(gap+w)/4,a=(w-gap)/2
    if(main){
      for(const [z,b,t] of [[.092,.104,.166],[.258,.043,.116],[.374,-.041,.27],
        [.644,.031,.109],[.753,.107,.164]])block('panel',x,0,z,a+b,d+b,t,chalk,B)
      for(const s of signs)relief(g,x,s*d/2)
    }else{
      block('base',x,0,.091,a+.061,d+.068,.79,chalk,B)
      for(const s of signs)block('panel',x,s*(d/2+.041),.158,.435,.047,.623,stone,B)
    }
    const z=main?.917:.881
    block('plaster',x,0,z,a,d,h-z,0xdba594,W)
    block('column',k*(gap/2-.038),0,.195,.127,.52,h-.195,0xce927c,B)
  }
  leaves(g,gap,h,open,true)
  block('plain',0,0,h-.031,w,d,.125,wood,B)
  block('tieLower',0,0,h,w,d+.028,main?.223:.186,0xd8d4b6,B,1.63)
  block('tie',0,0,h+(main?.223:.186),w+.074,d+.126,main?.28:.17,0xcee0ad,B,1.67)
  if(main)block('dougong',0,0,h+.503,w+.173,d+.33,.31,0xebd1a5,B,.48)
  block('plain',0,0,e-.166,w+.211,d+.417,.19,wood,B)
  canopy(g,w+.581,d+.733,e,main)
  if(high)block('plaster',0,0,e-.059,w,.93,5.11-e+.059,0xe5b2a4,W)
}

function triple(shop,ways,ids,list,angle,open){
  const high=list[1]!==42509836
  for(let i=0;i<list.length;i++){
    const q=ways.get(list[i])
    if(!q)continue
    glazedDoor(frame(shop,q.x,q.n,angle),i===1,high,open.includes(i))
    ids.push(q.id)
  }
  const q=ways.get(list[1])
  if(!q)return
  const g=frame(shop,q.x,q.n,angle)
  for(const k of signs){
    const l=2.42,r=3.76
    if(high){
      g.block('base',k*(l+r)/2,0,.086,r-l,.982,.59,stone,W,2.1)
      g.block('plaster',k*(l+r)/2,0,.676,r-l,.93,4.434,0xe5b2a4,W)
    }else wall(g,[k*l,0],[k*r,0],2.65)
  }
  if(high){
    const {block,quad}=g
    block('plain',0,0,5.08,14.86,1.094,.193,teal,W)
    for(const k of signs){
      const y=.705*k
      quad('glaze',[[-7.43,y,5.27],[7.43,y,5.27],[7.43,0,5.71],[-7.43,0,5.71]],0xffe9d5,R,6,.62)
      shopEdge(quad,14.86,y,5.17,63)
    }
    block('ridge',0,0,5.66,14.86,.261,.186,0xf5dcb8,R,2.4)
  }
}

// North wall service doors have a recessed pair of leaves and a flat
// glazed lintel with four projecting pins. Neither has a separate roof.
function wicket(g){
  const {block}=g
  for(const s of signs){
    block('plaster',1.392*s,0,.09,.948,.93,5.02,0xe5b2a4,W)
    block('base',1.39*s,0,.09,.967,.974,.585,stone,W,2.16)
    block('panel',1.04*s,0,.09,.35,1.06,.918,chalk,B)
    block('plain',s*.867,0,.24,.148,.916,2.53,wood,B)
    for(const x of [-.6,-.2,.2,.6])block('plain',x,s*.483,2.67,.135,.205,.131,amber,B)
  }
  leaves(g,1.67,2.681,false,false)
  block('slab',0,0,.094,1.82,1.21,.127,chalk,B)
  block('tie',0,0,2.781,2.82,1.121,.235,0xd6d6a2,B)
  block('plaster',0,0,2.82,1.88,.93,2.29,0xe5b2a4,W)
  block('plain',0,0,5.11,3.72,1.097,.209,teal,W)
  for(const k of signs)g.quad('glaze',[[-1.86,.705*k,5.28],[1.86,.705*k,5.28],
    [1.86,0,5.71],[-1.86,0,5.71]],0xffe9d5,R,1.5,.62)
  block('ridge',0,0,5.66,3.72,.261,.186,0xf5dcb8,R)
}

function forecourt(shop,ways,ids){
  triple(shop,ways,ids,[42509835,42509836,42509837],pi-.022,[1])
  triple(shop,ways,ids,[42569653,42569654,42569655],-pi/2-.004,[1])
  triple(shop,ways,ids,[42569647,42569648,42569646],pi/2-.004,[0])
  if(!ways.has(42509836))return
  const west=ways.get(42509061)
  if(west){
    wicket(frame(shop,west.x,west.n,-.017))
    ids.push(west.id)
  }
  wicket(frame(shop,-171.92,541.09,.007))
  // Short masonry returns at the three gates, and the end of the west
  // gallery. Leave the octagonal screen walls of Ciningmen free.
  for(const [a,b] of [
    [[-283.34,541.02],[-283.28,542.41]],[[-283.28,542.41],[-264.68,542.63]],
    [[-261,542.59],[-237.44,542.16]],[[-237.44,542.16],[-235.76,542.14]],
    [[-204.68,540.91],[-173.76,541.08]],[[-170.08,541.11],[-157.11,541.2]],
    [[-157.11,541.2],[-157.02,539.84]],[[-157.11,541.2],[-156.85,574.44]],
    [[-157.06,525.27],[-157.21,523.95]],[[-157.21,523.95],[-156.9,384.76]]
  ])wall(shop,a,b,5.11)
  wall(shop,[-283.4,525.06],[-283.4,526.41],3.12)
  wall(shop,[-230.66,524.54],[-227.5,524.45],2.65)
  wall(shop,[-212.89,524.16],[-157.21,523.95],2.65)
  // The south side of the square is lower than the north side. Long
  // stone paths cross the plaza from the three middle portals.
  const g=frame(shop,-220.18,533.22,-.009)
  g.block('court',0,0,.101,126,17.14,0,0xc5bfb4,'ground',.486)
  g.block('path',0,0,.116,125.4,2.41,0,0xcfc9bb,P,1.18)
  g.block('path',0,-.67,.122,2.71,15.94,0,0xeee1cd,P,1.37)
}

function southGate(g){
  const {block,drum}=g
  block('slab',0,0,.09,6.29,3.46,.147,chalk,B)
  for(const s of signs){
    block('plaster',s*2.461,0,.224,1.71,1.611,3.43,0xe1ae9d,W)
    block('base',s*2.461,0,.221,1.77,1.7,.54,stone,W,2.38)
    for(const k of signs){
      const x=s*1.58,n=k*1.02
      drum('base',x,n,.237,.25,.201,.165,chalk,B,10)
      drum('column',x,n,.402,.164,.153,2.84,0xe5a392,B,12)
    }
    block('tie',0,s*1.02,3.06,5.83,.324,.31,0xebd4b8,B,2.91)
    block('dougong',0,s*1.02,3.37,5.92,.527,.345,0xf2d9b4,B,.65)
  }
  leaves(g,3.02,3.106,false,true)
  block('plain',0,0,3.121,6.03,2.08,.497,wood,B)
  canopy(g,6.84,3.87,3.787,true)
}

function alley(shop,ways,ids){
  const q=ways.get(42509828)
  if(!q)return
  ids.push(q.id)
  southGate(frame(shop,q.x,q.n,pi-.012))
  for(const [a,b] of [
    [[-232.4,393.48],[-224.43,392.98]],[[-217.96,393.15],[-209.11,393.43]],
    [[-209.11,393.43],[-209.09,404.85]],[[-209.09,404.85],[-208.83,524.26]]
  ])wall(shop,a,b,3.19)
  const g=frame(shop,-220.76,458.68,-.008)
  g.block('court',0,0,.098,22.09,130.92,0,0xc0b8b0,'ground',.504)
  for(const k of signs){
    g.block('path',k*10.06,0,.11,.412,129.7,0,0xada195,P,.83)
    for(let j=-8;j<=8;j++)g.block('plain',k*10.06,j*7.29,.115,.312,.31,.015,grey,P)
  }
}

// The service courts have changed since the OSM survey. Use the ridges
// visible on both Beijing-3 dates (summer and December 2025, 1_-1_-1)
// relative to the perimeter, rather than tracing the shadow-side edges.
// The pale continuous coverings obscure the older courtyards. Exterior
// joint spacing, windows, wall finishes and vents are approximate.
function range(g,w,d,h,rise,bays,yellow=false){
  const {block,band,quad}=g
  const a=w/2,b=d/2,front=b-.725,pitch=(w-.72)/bays
  block('base',0,0,.09,w-.16,d-.34,.295,stone,B,1.7)
  block(yellow?'plaster':'base',0,0,.385,w-.31,d-1.45,h-.39,
    yellow?0xcea296:0x9c9a95,W,3.28)
  block('base',0,0,.385,w-.274,d-1.415,.413,0x847f78,W,2.14)
  const lintel=h-.575
  for(let i=0;i<bays;i++){
    const x=pitch*(i+.5-bays/2),entry=i===Math.floor(bays/2)
    const lo=entry?.385:1.13,span=pitch*.731
    const at=(p,z,s)=>[x+span*p,-front-s,z]
    band('door',at(-.5,lo,.052),at(.5,lo,.052),lintel-lo,0xd3b6a0,B,2)
    if(entry)block('base',x,-b-.112,.086,span+.17,.681,.161,chalk,B)
    const count=entry?2:4
    for(let j=0;j<count;j++){
      const l=j/count-.5,r=l+1/count
      band('lattice',at(l+.021,1.232,.074),at(r-.021,1.232,.074),lintel-1.314,0xe9d5b3,B)
      band('plain',at(l-.009,lo,.095),at(l+.01,lo,.095),lintel-lo,wood,B)
    }
    block('plain',x,-front-.076,lo,span+.159,.161,.088,wood,B)
    block('column',x-pitch/2,-front-.093,.385,.163,.194,h-.713,0xc49c8e,B)
  }
  block('column',pitch*bays/2,-front-.093,.385,.163,.194,h-.713,0xc49c8e,B)
  block('plain',0,0,h-.31,w-.09,d-.32,.326,wood,B)
  for(const k of signs){
    block('tie',0,k*(front+.052),lintel,w-.23,.216,.322,0xd2c6a1,B,pitch)
    const at=(x,t,z=0)=>[x,k*(1-t)*b,h+rise*t*(.72+.28*t)+z]
    const num=Math.round(w/.267)
    if(yellow){
      for(let i=0;i<5;i++){
        const l=i/5,r=l+.2
        quad('glaze',[at(-a,l),at(a,l),at(a,r),at(-a,r)],0xffe5c8,R,w/2.53,b/8,0,i*b/8)
      }
    }else{
      // Split normals at the tile shoulders, preserving the charcoal
      // finish instead of tinting the yellow glazed roof photograph.
      const p=(j,t)=>at(w*(j/(num*2)-.5),t,j%2?.046:0)
      for(let i=0;i<2*num;i++)for(const l of [0,.5])
        quad('plain',[p(i,l),p(i+1,l),p(i+1,l+.5),p(i,l+.5)],i%2?0x71726d:0x535554,R)
    }
    band(yellow?'endTile':'plain',at(-a,0,-.149),at(a,0,-.149),.171,
      yellow?0xeac693:grey,R,num)
    for(const s of signs)for(let i=0;i<5;i++){
      const l=i/5,r=l+.2
      const foot=t=>[s*(a-.155),k*(1-t)*front,h]
      quad(yellow?'plaster':'base',[foot(l),foot(r),at(s*(a-.155),r),at(s*(a-.155),l)],
        yellow?0xc39083:0x999690,W)
      quad('plain',[at(s*a,l),at(s*a,r),at(s*a,r,-.228),at(s*a,l,-.228)],yellow?amber:grey,R)
    }
  }
  block(yellow?'ridge':'plain',0,0,h+rise-.068,w+.083,.292,.237,yellow?0xeecea2:grey,R,2.1)
}

// Individual low-pitched roof runs. Add the raised standing seams in
// the direction of fall and a gutter at the joint between two runs.
function shed(g,w,d,h,rise,tint,doors=1){
  const {block,quad,face}=g,a=w/2,b=d/2
  block('base',0,0,.089,w-.24,d-.33,h-.16,0xb1aaa0,W,3.78)
  block('plain',0,0,h-.242,w,d,.242,grey,R)
  const p=(x,y,z=0)=>[x,y,h+rise*(1-Math.abs(y)/b)+z]
  const num=Math.round(w/1.153)
  for(const k of signs){
    face('plain',[p(k*a,-b),p(k*a,b),p(k*a,0)],0xa49d96,W)
    quad('plain',[p(-a,0),p(a,0),p(a,k*b),p(-a,k*b)],tint,R)
    for(let i=1;i<num;i++){
      const x=w*i/num-a
      quad('plain',[p(x-.026,0,.018),p(x+.026,0,.018),
        p(x+.026,k*b,.018),p(x-.026,k*b,.018)],0x979283,R)
    }
    block('plain',0,k*b,h-.105,w,.102,.159,0x83837a,R)
  }
  block('plain',0,0,h+rise-.03,w,.176,.091,0xaaa89e,R)
  const bays=Math.max(1,Math.round(w/3.09))
  for(let i=0;i<bays;i++){
    const x=w*((i+.5)/bays-.5),entry=i===Math.floor(bays/2)&&doors
    const y=entry?.2:1.084,u=w/bays*.641
    block('plain',x,-b+.133,y,u,.097,2.48-y,0x525656,B)
    block('plain',x,-b+.055,y,.071,.096,2.48-y,stone,B)
    if(entry)block('base',x,-b-.162,.09,u+.252,.501,.111,stone,B,1.21)
    else block('plain',x,-b+.054,y-.048,u+.122,.149,.106,stone,B)
  }
}

function eastCourt(shop,ways,ids){
  function draw(id,angle,fn){
    const q=ways.get(id)
    if(!q)return
    fn(frame(shop,q.x,q.n,angle))
    ids.push(id)
  }
  // The little hall behind the eastern wicket and the returns of the
  // opposite service passage have separate roof lines in the winter view.
  draw(42509062,-.016,g=>range(g,6.87,4.53,3.23,1.03,2))
  draw(40605414,pi-.013,g=>range(g,16.98,8.13,4.21,1.927,5,true))
  draw(40605413,-.005,g=>shed(g,16.37,4.81,3.43,.574,0x958d82))
  draw(40605415,-.009,g=>{
    shed(frame(g,1.8,0,-pi/2),14.19,7.21,3.617,.66,0xb5ada2)
    shed(frame(g,-3.79,-1.74,0),3.89,4.74,3.392,.505,0xb6afa4)
  })
  // Small roofs against the northern boundary and south of the trees.
  draw(650781517,-.018,g=>range(g,9.73,4.05,3.04,.973,3))
  draw(40587065,-.023,g=>range(g,9.93,4.81,3.19,1.079,3))
  draw(40587064,-.017,g=>shed(g,9.54,4.38,2.934,.416,0xa77568))
  draw(40587066,-.023,g=>shed(g,16.11,4.01,3.283,.614,0x7b7973))
  draw(40543896,-.006,g=>range(g,24.46,8.74,4.13,2.052,7,true))
  draw(40543897,-.014,g=>{
    range(frame(g,0,-5.17,0),23.17,10.46,4.225,2.379,7,true)
    range(frame(g,0,5.22,pi),23.17,10.31,4.225,2.324,7,true)
  })
  // Dark roof with a row of four raised vents, just north of the pale
  // spans. Only this roof in the western service court shows the vents.
  draw(40543898,-.018,g=>{
    shed(g,23.13,12.18,4.167,1.24,0x565b5d)
    for(const x of [-7.96,-3.61,.79,5.06]){
      g.block('plain',x,2.51,4.76,.73,.84,.497,0x777871,R)
      g.block('plain',x,2.51,5.25,.972,1.071,.13,0xc6c2b6,R)
    }
  })
  const light=0xcfc6b1
  draw(40543904,-.022,g=>shed(g,22.72,17.43,4.46,1.19,light))
  draw(40543903,-.01,g=>shed(g,22.53,15.047,4.408,.955,0xc5baa8))
  draw(40543901,-.017,g=>{
    shed(frame(g,0,1.174,pi),22.56,13.91,4.36,1.054,light)
    shed(frame(g,-5.539,-6.88,0),11.27,2.139,3.28,.236,0x817e78)
  })
  draw(650784553,-.027,g=>shed(g,7.41,5.08,2.87,.55,0x7d807b))
  draw(40543899,pi/2-.023,g=>{
    shed(g,26.73,12.76,4.18,1.126,0xa6a097)
    shed(frame(g,-7.81,-8.12,0),11.13,3.433,3.695,.52,0xb0aca0)
  })
  draw(40543900,-.009,g=>shed(g,18.73,10.49,4.074,1.084,0xb4aa9d))
  // The southwest expanse is continuous in both surveys. Keep its short
  // southern annex separate from the older grey range, 40543902.
  draw(650784548,-.011,g=>shed(g,17.732,10.48,3.147,.611,0x918e89))
  draw(650784551,-.012,g=>shed(frame(g,5.569,6.594,pi/2),35.99,19.89,4.105,1.266,light))
  // Narrow stores to the east of the inner dividing wall. Each mapped
  // strip contains multiple shorter ridges rather than one tall hall.
  draw(40543906,pi/2-.028,g=>range(g,16.89,9.61,3.877,1.938,5))
  draw(40543907,pi/2-.004,g=>{
    shed(frame(g,-7.964,0,0),10.14,9.43,3.824,1.071,0x828587)
    range(frame(g,5.031,.445,0),15.71,10.174,3.988,1.965,5,true)
  })
  draw(40543908,pi/2-.006,g=>{
    shed(frame(g,-6.33,0,0),10.28,10.3,3.672,.874,0x92918f)
    range(frame(g,5.196,0,0),12.69,10.53,4.087,2.153,4,true)
  })
  draw(650784555,pi/2-.011,g=>{
    range(frame(g,-8.44,0,0),12.593,9.192,3.911,1.868,4)
    shed(frame(g,1.87,0,0),7.586,9.1,3.318,.607,0xa19f96)
    range(frame(g,10.23,0,0),9.02,9.169,3.756,1.884,3)
  })
  if(ways.has(40543897)){
    const g=frame(shop,-182.811,458,-.011)
    g.block('court',0,0,.096,50.87,130.81,0,0xb6ab9c,'ground',.57)
    g.block('path',-1.9,.41,.113,3.29,118.7,0,0xd5c9bb,P,1.34)
    g.block('path',-11.68,25.36,.113,16.24,2.68,0,0xcfc2b5,P,1.37)
    wall(shop,[-145.08,377.7],[-143.67,519.42],2.86)
    wall(shop,[-143.67,519.42],[-157.19,519.76],2.86)
  }
}

export function buildGardenEast(shop,ways){
  const ids=[]
  forecourt(shop,ways,ids)
  alley(shop,ways,ids)
  eastCourt(shop,ways,ids)
  return ids
}
