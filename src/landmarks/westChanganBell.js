import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'
import {wing} from './westCongressRooms.js'
import {hedge} from './westCoreRooms.js'

// 北京电报大楼, 西长安街 11 号. The 73.37 m measurement includes the
// mast. 2025 front elevation, 2022 Baidu street view and side photos.
// http://www.news.cn/local/20250129/db4a72d4b6f24f90b31204feccf7d684/c.html
// https://s.visitbeijing.com.cn/gallery/13671
// https://xinwen.bjd.com.cn/content/s675baa77d5de21e2d4a2a149.html
// The sill elevations and depth of the window recesses are estimates.
const B='building',R='roof',both=[-1,1]
const ochre=0xb77445,cream=0xe8decb,trim=0xd1c2ad,glaze=0x465465
const dark=0x493c36,granite=0x926b5a,iron=0x645c54,pi=Math.PI
// Roof flags in the January 2025 Xinhua view. One gently rippled sheet
// per pole. The height and spacing follow the street elevation.
function pennant(f,x,n,z,width,drop,phase){
  const point=(i,k)=>{
    const u=i/8
    return [x+width*u,n+u*.36*Math.sin(u*8+phase),
      z+u*.195*Math.cos(u*6+phase)-k*drop*(1-.117*u)]
  }
  for(let i=0;i<8;i++)f.quad('plain',[point(i,0),point(i+1,0),point(i+1,1),point(i,1)],0xae312c,R)
}
function reveal(f,x,z,w,h,cols,base,colour){
  const post=base?.316:.142
  f.block('plain',x,.288,z,w,.093,h,colour,B)
  f.block('plain',x,.17,z+h*.594,w,.131,.107,dark,B)
  f.block('plain',x,.176,z+h*.636,w,.131,.076,base?iron:trim,B)
  for(let i=0;i<=cols;i++){
    const X=x+w*(i/cols-.5)
    f.block('plain',X,.201,z,.121,.201,h,dark,B)
    if(!i||i===cols)f.block('plain',X,-.011,z,post,.584,h,base?granite:cream,B)
  }
  f.block('plain',x,-.063,z-.108,w+.275,.737,.14,base?granite:cream,B)
  f.block('plain',x,.061,z+h,w+.313,.532,.164,base?granite:trim,B)
}
// The projecting centre has two double lights on each side of a
// broad central window. The two outer runs have six bays apiece.
function street(shop){
  const g=frame(shop,-1492.905,-610.612,-.05485)
  const w=101.3
  g.block('plain',0,.627,.143,w,1.241,32.441,ochre,B)
  g.quad('path',[[-w*.5,-.011,6.619],[w*.5,-.011,6.619],[w*.5,-.011,32.179],[-w*.5,-.011,32.179]],0xe09b69,B,w/.254,25.56/.083)
  g.block('plain',0,.416,.131,w,1.024,6.636,granite,B)
  for(const z of [.265,6.364,11.441,16.745,21.842,27.369,32.087]){
    g.block('plain',0,-.108,z,w+.557,.727,z>27?.449:.244,z<7?0xbda695:cream,B)
  }
  for(const k of both){
    for(let i=0;i<6;i++){
      const x=k*(15.017+i*5.816)
      const f=frame(g,x,-.579,0)
      reveal(f,0,1.172,3.178,4.276,2,true,0x413d3a)
      f.block('plain',0,-.112,.534,3.744,.472,.561,0x8d6959,B)
      for(let j=0;j<4;j++){
        const z=6.803+j*5.198
        f.block('plain',0,.278,z,3.945,.362,5.184,cream,B)
        reveal(frame(f,0,-.323,0),0,z+.498,3.369,3.922,2,false,j===3?0x546776:glaze)
        f.block('plain',0,-.151,z+4.619,3.839,.258,.431,0xd1c2af,B)
        for(const t of both)f.block('plain',t*1.887,-.301,z,.171,.464,5.167,cream,B)
      }
    }
    for(let j=0;j<14;j++){
      const x=k*(11.937+2.859*j)
      reveal(frame(g,0,-.416,0),x,28.303,1.691,3.174,1,false,glaze)
    }
    g.block('plain',k*50.419,.081,.071,.523,.879,32.294,cream,B)
    for(let j=0;j<7;j++){
      const x=k*(11.428+5.97*j)
      g.drum('plain',x,1.858,32.527,.071,.052,4.275,iron,R,7)
      g.drum('plain',x,1.858,36.798,.13,.079,.157,0xaa925f,R,8)
      pennant(g,x,1.858,36.756,1.253,1.341,k*(j+1)*.718)
    }
  }
  const f=frame(g,0,-1.152,0)
  f.block('plain',0,.994,.213,21.924,1.253,32.613,ochre,B)
  for(const k of both){
    f.block('plain',k*10.833,-.023,6.419,.548,.682,25.834,trim,B)
    f.block('plain',k*8.932,-.076,.188,3.584,.814,6.47,granite,B)
    f.block('plain',k*5.311,-.719,.747,.768,2.291,5.602,0x846454,B)
    f.block('plain',k*5.307,-.795,.347,1.321,2.774,.492,0xbca28d,B)
    f.block('plain',k*5.307,-.763,6.154,1.367,2.848,.423,0xc2a996,B)
  }
  for(const z of [6.318,11.407,16.711,21.808,27.167,32.166])
    f.block('plain',0,-.076,z,22.307,.956,.254,z<7?granite:cream,B)
  for(let j=0;j<4;j++){
    const z=6.768+j*5.144
    f.block('plain',0,-.074,z,13.263,.643,5.153,trim,B)
    for(const [x,w,count]of [[-5.323,1.601,1],[-3.067,1.674,1],[0,3.364,2],[3.067,1.674,1],[5.323,1.601,1]]){
      reveal(frame(f,0,-.826,0),x,z+.519,w,3.877,count,false,0x495563)
    }
  }
  for(let j=-2;j<=2;j++)reveal(frame(f,0,-.642,0),j*2.967,28.237,1.992,3.184,1,false,glaze)
  f.block('plain',0,-.312,.832,8.831,.873,5.638,0x4a4036,B)
  for(let j=-3;j<=3;j++)f.block('plain',j*1.207,-.836,1.029,.123,.216,4.857,0xa58c58,B)
  f.block('plain',0,-.859,4.022,8.348,.215,.145,0xb49b61,B)
  f.block('plain',0,-1.043,6.519,12.279,3.471,.424,0xd2bfa8,B)
  for(const k of both){
    f.drum('plain',k*3.151,-1.757,5.169,.39,.444,.642,0xb73125,B,12)
    f.drum('plain',k*3.151,-1.757,5.828,.444,.265,.238,0xc23a26,B,12)
    f.drum('plain',k*3.151,-1.757,6.061,.045,.053,.451,iron,B,7)
  }
  for(let j=0;j<5;j++)f.block('slab',0,-1.367-j*.582,.092,13.914+j*.769,.777,.876-j*.173,0xcabaac,B,1.327)
  g.block('court',0,-12.623,.116,18.284,18.787,.033,0xb0a99f,'ground',1.482)
  for(const k of both)hedge(g,k*29.313,-11.129,33.471,2.946)
}

function dial(g){
  const point=(i,r,d)=>[Math.sin(i*pi/30)*r,d,Math.cos(i*pi/30)*r]
  const hand=(i,w,d,l)=>{
    const u=i*pi/30
    const p=(x,y)=>[Math.sin(u)*y+Math.cos(u)*x,d,Math.cos(u)*y-Math.sin(u)*x]
    g.quad('plain',[p(-w,-.331),p(w,-.331),p(w*.51,l),p(-w*.51,l)],0x302f34,B)
  }
  for(let i=0;i<60;i++){
    const a=point(i,2.733,0),b=point(i+1,2.733,0)
    g.face('plain',[[0,-.033,0],a,b],0xf2eee4,B)
    g.quad('plain',[a,b,point(i+1,2.89,.059),point(i,2.89,.059)],0xb09e87,B)
    const w=i%5?.066:.319,r=i%5?2.293:1.874
    g.quad('plain',[point(i-w,r,-.076),point(i+w,r,-.076),point(i+w,2.473,-.076),point(i-w,2.473,-.076)],dark,B)
  }
  hand(51.693,.112,-.096,1.496)
  hand(10.087,.073,-.112,2.171)
  hand(30.914,.031,-.124,2.359)
}
function tower(shop){
  const g=frame(shop,-1492.125,-600.557,-.034)
  g.block('plain',0,0,32.271,17.988,15.27,2.936,0xae8c75,R)
  g.block('plain',0,0,35.2,19.049,16.218,.511,cream,R)
  g.block('plain',0,0,35.711,9.064,9.073,14.504,0x583c32,B)
  for(let j=0;j<4;j++){
    const f=frame(g,0,0,j*pi/2)
    for(let k=-2;k<=2;k++){
      f.block('plain',3.151*k,-7.643,32.697,2.729,.117,2.024,0x494645,B)
      f.block('plain',3.151*k-1.554,-7.682,32.594,.334,.216,2.413,trim,B)
    }
    const face=frame(f,0,-4.538,0)
    for(let k=-4;k<=4;k++){
      face.block('plain',k*1.091,-.039,35.747,k%2?.119:.223,.335,14.244,k%2?0x9f8263:trim,B)
    }
    for(let k=0;k<14;k++)face.block('plain',0,-.061,35.762+k*1.012,8.969,.349,k%2?.128:.073,k%2?trim:0x9e815d,B)
    for(const k of both)face.block('plain',k*4.472,-.037,35.703,.519,.826,14.665,cream,B)
    const p=(u)=>[u[0]*.829,u[1]-.433,u[2]*.829+45.989]
    dial({face:(m,points,...args)=>face.face(m,points.map(p),...args),
      quad:(m,points,...args)=>face.quad(m,points.map(p),...args)})
    for(let k=-4;k<=4;k++)f.block('plain',k*1.094,-4.849,50.623,.083,.093,.929,iron,R)
    f.block('plain',0,-4.841,51.479,9.018,.091,.082,iron,R)
  }
  g.block('plain',0,0,50.164,9.939,9.928,.497,trim,R)
  g.drum('plain',0,0,50.658,2.624,2.551,.545,cream,R,12)
  for(let i=0;i<10;i++){
    const f=frame(g,0,0,pi*i/5)
    f.drum('plain',0,2.151,51.196,.164,.14,3.754,cream,R,8)
  }
  g.drum('plain',0,0,51.155,1.464,1.513,3.647,0x685a52,R,10)
  g.drum('plain',0,0,54.788,2.827,2.826,.366,cream,R,12)
  g.drum('plain',0,0,55.154,1.249,.586,1.158,iron,R,12)
  g.drum('plain',0,0,56.312,.106,.069,17.058,0xb6ad97,R,9)
  pennant(g,0,0,73.078,2.488,1.676,1.069)
}
// The flanks have a narrow central shaft and two groups of three
// windows, unlike the six paired lights on either side of the lobby.
function flank(shop,p,q){
  const [x,n]=p,[u,v]=q,w=Math.hypot(u-x,v-n)
  const g=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
  g.quad('path',[[-w/2,0,.153],[w/2,0,.153],[w/2,0,32.368],[-w/2,0,32.368]],0xe09b69,B,w/.254,32.215/.083)
  g.block('base',0,-.136,.135,w+.117,.372,6.462,granite,B,1.834)
  for(const z of [.231,6.443,11.584,16.763,21.935,27.236,32.124])g.block('plain',0,-.076,z,w+.427,.674,z<27?.172:.367,cream,B)
  for(const k of both){
    const f=frame(g,k*7.899,-.247,0)
    f.block('plain',0,.118,6.689,9.48,.292,20.569,0xc9beac,B)
    for(let j=0;j<4;j++)for(let i=-1;i<=1;i++){
      const z=7.204+j*5.138
      reveal(frame(f,0,-.447,0),i*2.853,z,2.411,3.958,2,false,j%3?0x55616a:0x50565a)
    }
    for(let i=-1;i<=1;i++)reveal(frame(f,0,-.573,0),i*3.122,1.074,1.844,4.134,1,true,0x403a36)
    f.block('plain',k*8.897,-.213,.231,.421,.676,32.362,cream,B)
  }
  for(let j=0;j<5;j++)reveal(frame(g,0,-.731,0),0,1.349+5.357*j,2.012,3.887,1,false,glaze)
  for(let j=-5;j<=5;j++)reveal(frame(g,0,-.438,0),j*2.867,28.305,1.77,3.165,1,false,glaze)
}
export function telegraph(shop,p){
  // The clock outline 127 is inside 111, the surrounding wings rise
  // only to the terrace at 32.5 m.
  // Beijing Daily reports a 101.3 m long main body. Keep the shared
  // rear walls with 289 and trim only the two projecting outer edges.
  const trimEnds=p.map(([x,n],i)=>{
    const shift=i<2?1.671:i<4?-1.671:0
    return [x+shift*Math.cos(.05485),n-shift*Math.sin(.05485)]
  })
  wing(shop,[111,32.532,trimEnds],6,ochre,0xb5ae9d,13,false,null,{0:32.532,1:32.532,2:32.532,8:24.8,9:24.8,10:24.8})
  flank(shop,trimEnds[0],trimEnds[1])
  flank(shop,trimEnds[2],trimEnds[3])
  street(shop)
  tower(shop)
}
// Source photographs from Beijing Daily and two 2022 street panoramas.
// The slab has two clear openings over the side consoles, paired
// carved shafts and a curved projecting, flecked gold sign.
function reliefColumn(g,x){
  g.drum('base',x,-1.838,.381,1.163,1.012,10.665,0xc6a165,B,28)
  for(const [z,r,h]of [[.161,1.414,.324],[.493,1.25,.223],[.763,1.197,.111],[10.861,1.146,.356],[11.184,1.352,.268]]){
    g.drum('plain',x,-1.838,z,r,r-.051,h,0xcab186,B,28)
  }
  // Shallow spiral bands with raised leaves in the stone cylinder.
  const point=(a,t,dr)=>{
    const r=1.18-.01421*t+dr
    return [x+r*Math.sin(a),-1.838-r*Math.cos(a),t]
  }
  for(let j=0;j<4;j++){
    for(let i=0;i<78;i++){
      const at=(s,lift)=>{
        const t=(i+s)/78,y=.921+t*9.604
        const a=t*10.484+j*pi*.5+.184*Math.sin(35.276*t)
        return point(a,y+lift,.054)
      }
      g.quad('plain',[at(0,0),at(1,0),at(1,.14),at(0,.14)],0x987845,B)
      if(i%3)continue
      const v=i/78,y=.969+v*9.504,a=v*10.484+j*pi*.5+.184*Math.sin(35.276*v)
      g.quad('plain',[point(a,y,.078),point(a-.38,y+.116,.123),point(a-.471,y+.432,.096),point(a-.114,y+.297,.139)],0xd3b478,B)
    }
  }
}
export function postGate(shop){
  const g=frame(shop,-1564.323,-596.092,-.053)
  for(const k of both){
    const col=frame(g,k*11.322,0,0)
    col.block('slab',0,0,.119,2.627,5.972,10.878,0xc9c1ac,B,1.478)
    col.block('plain',0,-.083,.133,3.203,6.298,.577,0x978775,B)
    col.block('slab',0,.057,.71,2.952,6.133,.341,0xb4ac96,B,1.193)
    col.block('plain',-.313*k,.591,10.774,3.475,4.877,.831,0x8c7a5b,B)
    for(let j=0;j<6;j++)col.block('plain',0,-3.016,1.234+j*1.562,2.642,.086,.037,0x958870,B)
    reliefColumn(g,k*9.754)
    // Rear cheek flanks the lintel. The slot above the column is open.
    g.block('slab',k*10.036,2.217,7.292,4.924,1.519,6.456,0xd7c8b0,B,1.86)
    g.block('plain',k*7.384,-.103,7.298,.843,5.989,6.084,0xdbd0b6,B)
    for(let i=0;i<4;i++)g.block('plain',k*10.351,-3.706,.146+i*.156,3.776,.719,.627-i*.137,0xb7ab96,B)
  }
  g.block('slab',0,0,7.341,20.241,5.943,1.086,0xc9bea1,B,1.561)
  // Underside of the lintel, with two rows of recessed coffers.
  for(let j=-5;j<=5;j++)for(const k of both){
    g.block('plain',j*1.586,k*1.269,7.226,1.424,2.151,.148,0x87765f,B)
    g.block('plain',j*1.586,k*1.269,7.094,1.264,1.941,.178,0xccc0a8,B)
  }
  g.block('slab',0,0,12.492,25.391,6.011,1.638,0xddd3bd,B,1.547)
  g.block('plain',0,0,14.123,25.648,6.282,.156,0xc4b79e,R)
  g.block('plain',0,0,8.425,14.223,5.737,4.153,0xc7b997,B)
  for(let i=0;i<18;i++){
    const x=(i-8.5)*.756,shift=.586*(1-(x/7.237)**2)
    g.block('slab',x,-3.101-shift,7.487,.752,.676,5.876,0xdcb487,B,1.103)
    g.block('plain',x,-3.124-shift,13.353,.763,.734,.132,0xdec19c,B)
  }
  for(let j=0;j<4;j++){
    const x=(j-1.5)*2.726,shift=.586*(1-(x/7.237)**2)
    glyph(g,x,-3.496-shift,10.138,1.563,1.714,'人民邮电'[j],0x5b463d)
    glyph(g,x,-3.535-shift,10.201,1.515,1.71,'人民邮电'[j],0xe6dfca)
  }
  for(let i=0;i<3;i++)g.block('plain',0,-4.053,12.316+i*.356,1.314,.389,.201,0xdfdac6,B)
  g.drum('plain',0,0,14.261,.086,.061,6.429,iron,R,9)
  pennant(g,0,0,20.491,1.962,1.257,.653)
  // Street kerbs reach 0.16 m. Continue one paving surface across
  // the full opening, with a ramp down to road level on the south.
  g.block('court',0,-7.528,.124,20.182,16.489,.128,0xaca8a0,'ground',1.859)
  g.quad('court',[[-10.091,-17.382,.082],[10.091,-17.382,.082],
    [10.091,-15.7725,.252],[-10.091,-15.7725,.252]],0xaca8a0,'ground',10.858,.872)
  // Both overhead images show the rectangular rear roof of 101
  // projecting north of the lintel. Keep the covered passage open.
  g.block('slab',-.389,10.148,7.592,22.311,14.267,.794,0xc7bfad,B,2.134)
  g.block('plain',-.389,10.134,8.385,22.592,14.512,.231,0x9b9385,R)
  for(const k of both){
    g.block('plain',-.389+k*10.412,10.082,7.343,.644,14.377,.339,0xc5b59f,B)
    for(const n of [7.147,11.751,16.452]){
      g.block('slab',-.389+k*10.411,n,.143,.737,.846,7.216,0xbfb39e,B,1.376)
      g.block('plain',-.389+k*10.411,n,.148,1.086,1.116,.586,0x928b7c,B)
      g.block('plain',-.389+k*10.411,n,6.97,1.079,1.052,.491,0xd5c9b6,B)
    }
  }
  for(let i=-5;i<=5;i++)g.block('plain',i*1.936-.389,10.258,8.616,.065,14.152,.043,0xb0ac9f,R)
}
