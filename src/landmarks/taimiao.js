import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'
import {pitchRoof} from './palaceChaofang.js'
import {serviceRoom} from './westMoatSouth.js'

// 太庙 · 北京市劳动人民文化宫. Ground outlines © OpenStreetMap contributors,
// ODbL, gardens7/0_0. Palace coordinates east / north / height in metres.
// Compare Beijing-3 summer and winter 2025, 1_0_0. Do not transfer the
// northward displacement of the ridge tops to the column bases.
// https://finance.sina.com.cn/jjxw/2023-08-26/doc-imzinwff7895825.shtml
// https://www.meipian.cn/3djj1ogk  front, side, rear and stairs
// https://www.meipian.cn/3wnj6pec  rear hall and carved rails
// https://www.sohu.com/a/1056264754_255783  three courts and screen doors
// https://m.zhangyue.com/readbook/13332719/4.html  east/west wings
// https://www.sohu.com/a/825112593_121124392  68.2 by 30.2 m, 3.46 m
// terrace and reported 32.46 m height. Interpret the latter as the
// overall height at the main ridge ornaments, pending a section survey.
// 享殿 is eleven by six bays on a three-level terrace. 寝殿 and 祧殿
// are nine by four under single hips. 778 and 773 are platforms, not
// buildings. The red dividing wall behind the middle hall is no. 775.
// Individual roof sections, platform levels, joinery and ornaments are
// fitted to exterior views. No interior or historical reconstruction.
const B='building',R='roof',W='wall',P='road',G='ground'
const N=Math.PI,E=N/2,red=0x9b3026,dark=0x54271d,wood=0x783027
const pale=0xe6decd,stone=0xcfc7b7,cream=0xf5ecdb,gold=0xe8b653
const {sin,cos,hypot,atan2}=Math

function coping(shop,x,n,u,v,h=4.61,d=1.38){
  const w=hypot(u-x,v-n)+.035
  const f=frame(shop,(x+u)/2,(n+v)/2,atan2(v-n,u-x))
  f.block('base',0,0,.063,w,d+.117,.719,0xb2a89c,W,1.84)
  f.block('plaster',0,0,.782,w,d,h-.927,0xe4a696,W)
  f.block('base',0,0,h-.156,w,d+.201,.198,0xa09a8e,W,2.21)
  for(const s of signs){
    const t=s*(d/2+.31)
    f.quad('glaze',[[-w/2,t,h+.213],[w/2,t,h+.213],[w/2,0,h+.745],
      [-w/2,0,h+.745]],0xfff1cf,R,w/2.727,.713)
    f.band('plain',[-w/2,t,h+.21],[w/2,t,h+.21],-.16,0x98622a,R)
  }
  f.block('ridge',0,0,h+.688,w,.299,.179,0xe8b04f,R,1.739)
}

// The lower and upper roofs have a visible band of bracket sets between
// them. Use the independent apron depth, door grid and eave pitch here.
function screen(f,x,n,width,z,h,count,open){
  const w=width/count
  f.block('plain',x,n,z,width,.23,h,0x2e1a17,B)
  for(let j=0;j<count;j++){
    const u=x+(j+.5-count/2)*w
    if(open&&(j===count/2-1||j===count/2))continue
    f.block('door',u,n-.157,z,w-.024,.138,h*.784,0xd9a08b,B)
    f.band('lattice',[u-w*.4,n-.241,z+h*.301],[u+w*.4,n-.241,z+h*.301],h*.412,
      0xd38868,B)
    f.block('plain',u,n-.267,z+h*.236,w-.042,.092,h*.04,red,B)
    for(const k of signs)f.block('plain',u+k*(w/2-.051),n-.256,z,.079,.138,h*.785,red,B)
    f.block('plain',u,n-.254,z+h*.77,w,.124,h*.039,red,B)
    f.band('lattice',[u-w*.427,n-.173,z+h*.822],[u+w*.427,n-.173,z+h*.822],h*.151,0xc79b7e,B)
  }
  f.block('base',x,n-.137,z-.033,width,.556,.178,pale,B,1.28)
}

function ceiling(f,w,d,z,h,bays,large){
  const dx=w/bays
  f.block('tieLower',0,-d,z,w,.49,h*.272,0xdce9e6,B,dx)
  f.block('tie',0,-d-.045,z+h*.272,w+.207,.586,h*.289,0xf6ead3,B,dx)
  f.block('dougong',0,-d-.089,z+h*.561,w+.38,.977,h*.439,0xdbcdb3,B,dx*.5)
  const groups=large?4:2
  for(let j=0;j<=bays*groups;j++){
    const u=(j/groups-bays/2)*dx
    for(let i=0;i<3;i++){
      const H=h*(.584+i*.121)
      f.block('plain',u,-d-.413-i*.107,z+H,.229+i*.19,.428+i*.139,h*.097,
        i===1?0x316478:0x225455,B)
      if(large)f.block('plain',u,-d-.719-i*.163,z+H,.122,.218,h*.121,0xb69250,B)
    }
  }
}

// Two raised Chinese characters to the right of a narrow decorative
// vertical stroke field. The latter is not a transcription of the Manchu.
function board(f,y){
  const {block,quad}=f
  block('plain',0,0,y,3.072,.326,3.971,0x794226,B)
  block('plain',0,-.174,y+.074,2.924,.137,3.823,gold,B)
  block('plain',0,-.254,y+.281,2.489,.095,3.39,0x173854,B)
  for(const s of signs){
    block('plain',s*1.351,-.247,y+.225,.08,.078,3.553,0xac6624,B)
    for(let i=0;i<15;i++)block('plain',s*1.339,-.297,y+.394+i*.229,.11,.102,.082,0xffcf6d,B)
  }
  for(const [j,glyph] of [
    [[1.6,3.6,9.1,2.8],[5.3,.3,4.87,4.33,3.31,7.43,.74,9.44],[5.07,3.19,7.03,6.67,9.84,8.9],[4.46,6.86,5.64,8.7]],
    [[4.56,.19,5.68,1.69],[9.53,1.84,2.08,2.29,1.77,6.34,.4,9.64],
      [3.31,4.19,3.45,9.13,8.72,8.86,8.98,3.84,3.36,4.32],[6.28,2.54,6.04,9.03],[3.78,6.53,8.44,6.21]]
  ].entries())for(const line of glyph)for(let i=2;i<line.length;i+=2){
    const x=line[i-2],v=line[i-1],u=line[i],t=line[i+1],r=.512/hypot(u-x,t-v)
    const a=(v-t)*r,b=(u-x)*r,p=(x,t)=>[.039+x*.11,-.336,y+3.445-j*1.514-t*.128]
    quad('plain',[p(x+a,v+b),p(u+a,t+b),p(u-a,t-b),p(x-a,v-b)],0xf7c666,B)
  }
  block('plain',-.626,-.341,y+.547,.046,.077,2.771,gold,B)
  for(let j=0;j<10;j++)block('plain',-.614+(j%2?.091:-.113),-.335,y+.663+j*.266,.253,.084,.05,gold,B)
}

function hall(f,w,d,z,bays,depth,eave,top,main=false){
  const {block}=f
  const span=main?68.2:61.99,front=main?30.2:20.33,r=main?.422:.327
  const H=main?3.07:2.344,head=eave-H,inside=main?3.313:1.83
  block('base',0,0,z,span+2.023,front+2.152,.394,pale,B,2.11)
  block('plain',0,0,z+.394,span-inside*2,front-inside*2,head-z-.224,0x401d18,B)
  block('plain',0,0,head+.073,span-.089,front-.089,eave-head-.047,dark,B)
  for(let side=0;side<4;side++){
    const g=frame(f,0,0,E*side),axial=side%2===0
    const length=axial?span:front,count=axial?bays:depth,v=(axial?front:span)/2
    ceiling(g,length,v,head,H,count,main)
    const parts=Array.from({length:count},(_,j)=>j===0||j===count-1?.88:axial&&j===(count-1)/2?1.23:1)
    const pitch=length/parts.reduce((a,b)=>a+b)
    let x=-length/2
    if(!axial)g.block('plaster',0,-v+inside,.4+z,length-inside*2,.319,head-z-.383,0xe1aca0,W)
    for(let i=0;i<count;i++){
      const a=x,b=x+parts[i]*pitch
      g.drum('base',a,-v,z+.386,r*1.47,r*1.56,.298,cream,B,16)
      g.drum('plain',a,-v,z+.684,r*1.53,r*1.08,.144,stone,B,12)
      g.drum('column',a,-v,z+.828,r,r*.934,head-z-.793,0xcd8874,B,16)
      g.drum('cuff',a,-v,head-.304,r*.96,r*1.087,.824,0xf1d5ac,B,16)
      if(axial){
        if(i&&i<count-1)screen(g,(a+b)/2,-v+inside-.05,b-a-.223,z+.402,head-z-.562,
          i===(count-1)/2?6:4,side===0&&i===(count-1)/2)
        else{
          const l=Math.max(a,-length/2+inside),t=Math.min(b,length/2-inside)
          g.block('plaster',(l+t)/2,-v+inside,z+.387,t-l,.363,head-z-.369,0xda9f8e,W)
        }
      }
      x=b
    }
    if(main){
      const upper=v-3.864
      ceiling(g,length-7.711,upper,eave+2.448,3.231,count-2,true)
      if(!side)board(frame(g,0,-upper-1.166,0),eave+1.578)
    }
  }
  if(main){
    block('plain',0,0,eave-.125,w-13.235,d-13.235,5.858,0x4b2319,B)
    palaceRoof(f,0,0,w,d,eave,2.516,w-13.341,d-13.341,1)
    palaceRoof(f,0,0,w-9.082,d-9.082,eave+5.681,top-eave-8.197,39.264,0,1)
  }else palaceRoof(f,0,0,w,d,eave,top-eave-2.51,w-d*.829,0,1)
}

function stairs(f,x,n,z,width,run,height,count,rail=false,centre=false){
  const step=run/count,h=height/count
  for(let j=0;j<count;j++){
    const v=n-(j+.5)*step,y=z+height-(j+1)*h
    f.block('base',x,v,y-.184,width,step+.016,h+.184,0xe0d6c5,B,1.311)
    f.block('plain',x,v-step*.45,y+h-.038,width+.019,.112,.056,pale,B)
  }
  for(const s of signs){
    const u=x+s*(width/2+.081)
    f.band('base',[u,n-run,z+.18],[u,n,z+height+.18],-height-.21,pale,B,1.49)
    if(rail)balustrade(f,[u,n-run,z+.087],[u,n,z+height+.087])
  }
  if(centre){
    const p=(l,v)=>[x+l,n-run*(1-v),z+.209+height*v]
    f.quad('carving',[p(-1.197,0),p(1.197,0),p(1.197,1),p(-1.197,1)],0xb3ada0,B)
    for(const s of signs)f.band('base',p(s*1.242,0),p(s*1.242,1),.12,pale,B)
  }
}

function deck(f,x,n,w,d,z,h){
  for(const [y,t,over,tint] of [[0,.128,.163,stone],[.128,.16,.049,cream],
    [.288,.061,.102,pale],[.349,.371,-.122,0xd3cabb],[.72,.081,.036,cream],
    [.801,.117,.169,pale],[.918,.082,.248,cream]]){
    f.block('base',x,n,z+y*h,w+over,d+over,t*h,tint,B,1.976)
  }
  f.block('slab',x,n,z+h,w+.281,d+.281,.058,stone,B,1.47)
}

function xiangdian(shop){
  // #777 684772333 and the three stair axes of #778. The upper platform
  // is linked to the middle hall, with a short return on each side.
  const f=frame(shop,213.77,-252.104,-.0134)
  for(let level=0;level<3;level++){
    const h=1.123,z=.126+level*h,w=81.73-2.771*level,d=44.251-2.778*level
    const width=60.551-2.683*level,end=-39.98+4.181*level
    const y=z+h+.063
    deck(f,0,0,w,d,z,h)
    deck(f,0,(end-d/2)/2,width,-end-d/2+.02,z,h)
    for(const k of signs){
      balustrade(f,[k*w/2,-d/2,y],[k*w/2,d/2,y],true)
      balustrade(f,[k*width/2,end,y],[k*width/2,-d/2,y],true)
      balustrade(f,[k*width/2,-d/2,y],[k*w/2,-d/2,y],true)
      balustrade(f,[k*10.16,end,y],[k*width/2,end,y],true)
      balustrade(f,[k*2.78,end,y],[k*5.92,end,y],true)
    }
    for(const i of [-1,0,1])stairs(f,i*8.046,end,z,i?4.024:5.306,level?3.522:5.49,h+.055,
      level?7:9,true,!i)
  }
  f.block('slab',0,26.19,.122,60.37,8.093,1.978,stone,B,1.846)
  for(const x of [-25,0,25])stairs(frame(f,x,0,N),0,-20.04,2.1,4.88,7.937,1.453,10,true)
  hall(f,73.096,35.864,3.553,11,6,14.638,32.46,true)
}

function secondaryHalls(shop){
  const middle=frame(shop,214.42,-208.061,-.0117)
  deck(middle,0,0,68.643,26.754,.124,1.917)
  hall(middle,67.937,25.811,2.1,9,4,11.56,19.248)
  // The approach from Xiangdian descends into the narrow rear court.
  for(const k of signs)stairs(frame(middle,k*34.321,-7.178,k*E),0,0,.112,4.038,4.399,1.984,11,true)
  const back=frame(shop,214.066,-158.77,-.0086)
  deck(back,0,0,67.963,26.201,.122,1.789)
  deck(back,-.29,-17.14,34.783,8.092,.122,1.789)
  hall(back,67.542,25.816,1.969,9,4,11.294,18.766)
  for(const s of signs){
    balustrade(back,[s*10.136,-21.226,1.968],[s*17.58,-21.226,1.968])
    balustrade(back,[s*2.297,-21.226,1.968],[s*5.941,-21.226,1.968])
    balustrade(back,[s*17.28,-21.226,1.968],[s*17.28,-13.18,1.968])
    balustrade(back,[s*17.28,-13.18,1.968],[s*33.904,-13.18,1.968])
    balustrade(back,[s*33.904,-13.18,1.968],[s*33.904,12.871,1.968])
  }
  for(const j of [-1,0,1])stairs(back,j*8.062,-21.206,.139,3.991,3.935,1.828,11,true,!j)
}

// The six side halls face into the three courts. Do not fill in the
// space between successive ranges on the same alignment.
function wing(f,w,d,bays,eave,rise){
  const span=w-2.343,dx=span/bays,b=d/2-1.28
  f.block('base',0,0,.089,w-.383,d-.571,.69,stone,B,2.142)
  f.block('plaster',0,1.053,.779,span+.27,2*b-1.962,eave-.878,0xd69383,W)
  f.block('plain',0,-b+.72,eave-.381,w-1.897,2.143,.316,dark,B)
  for(let i=0;i<=bays;i++){
    const x=(i-bays/2)*dx
    f.drum('base',x,-b,.779,.289,.313,.267,pale,B,10)
    f.drum('column',x,-b,1.046,.223,.209,eave-2.081,0xc9826a,B,12)
    if(i===bays)break
    screen(f,x+dx/2,-b+1.787,dx-.401,.786,eave-2.138,4,false)
    if(i===Math.floor(bays/2)||bays>7&&(i===2||i===bays-3))
      stairs(f,x+dx/2,-d/2+.296,.102,dx-.347,1.379,.677,4)
  }
  ceiling(f,span,b,eave-1.348,1.355,bays,false)
  palaceRoof(f,0,0,w,d,eave,rise,w-d*.636,0,0,false,true)
}

function sides(shop){
  for(const [x,n,w,d,a,count,h,r] of [
    [161.95,-175.94,24.203,14.045,E-.013,5,5.602,3.349],
    [266.82,-176.29,24.236,14.067,-E-.024,5,5.628,3.391],
    [161.833,-225.48,24.121,14.011,E-.009,5,5.892,3.501],
    [265.807,-226.19,24.217,14.299,-E-.026,5,5.936,3.574],
    [161.916,-300.57,75.653,14.176,E-.003,15,6.44,3.927],
    [266.032,-302.754,76.827,14.177,-E-.011,15,6.473,3.921]
  ])wing(frame(shop,x,n,a),w,d,count,h,r)
}

// 琉璃门. Three vaulted passages through the masonry. The central arch
// is taller and has its own projecting glazed eave on both faces.
// https://www.meipian.cn/3djj1ogk
// https://www.weishoot.com/story/E4D42E04-A1A7-461E-BE73-24FD421A6291.html
function tripleGate(g,width,h){
  const {block,quad}=g
  const dx=width*.334,thick=1.929
  const pier=(x,w)=>{
    block('base',x,0,.07,w,thick+.275,.751,pale,W,1.751)
    block('plaster',x,0,.821,w,thick,h-.821,0xe6a795,W)
  }
  let l=-width/2
  for(let j=-1;j<=1;j++){
    const x=dx*j,r=j?1.645:2.092,base=h*(j?.333:.377),L=x-r
    pier((l+L)/2,L-l)
    const point=(i,n,t=0)=>{
      const a=N*i/20
      return [x+(r+t)*cos(a),n,base+(r+t)*sin(a)]
    }
    for(let i=0;i<20;i++){
      for(const k of signs){
        const v=k*thick/2,a=point(i,v),b=point(i+1,v)
        quad('plaster',[a,b,[b[0],v,h],[a[0],v,h]],0xe6a795,W,.103,.227)
        quad('plain',[point(i,v*1.021),point(i+1,v*1.021),
          point(i+1,v*1.021,.131),point(i,v*1.021,.131)],0xebca82,W)
      }
      quad('plain',[point(i,-thick/2),point(i+1,-thick/2),
        point(i+1,thick/2),point(i,thick/2)],0xcbab77,W)
    }
    for(const s of signs){
      block('door',x+s*(r-.135),0,.167,.143,1.521,base-.081,0x9d5f4a,B)
      block('plain',x+s*r,0,.17,.082,thick+.05,base-.132,0xe0c38e,B)
      const z=base+r+.296,u=x-r-.759,v=x+r+.759
      block('tie',x,s*1.036,z,v-u,.496,.386,0xd5be8a,B,1.666)
      for(let k=-3;k<=3;k++)block('plain',x+k*(v-u)/7,s*1.272,z+.281,.234,.679,.321,0xbc8733,B)
      quad('glaze',[[u,s*1.954,z+.572],[v,s*1.954,z+.572],
        [v,s*.957,z+1.202],[u,s*.957,z+1.202]],0xffffff,R,2.091,.757)
      block('plain',x,s*1.943,z+.429,v-u,.167,.167,0xbc762e,R)
    }
    l=x+r
  }
  pier((width/2+l)/2,width/2-l)
  block('tie',0,0,h,width+.212,2.126,.377,0xefd792,B,2.639)
  block('plain',0,0,h+.377,width+.35,2.39,.201,0x794927,B)
  palaceRoof(g,0,0,width+1.351,3.377,h+.774,1.042,width-1.306,0)
}

// The five-bay gate has three open entries and two plaster end bays.
// Smaller single openings sit in its flanking walls.
function gate(f,w,d,large){
  const h=large?8.034:4.29,count=large?5:1
  const z=large?1.08:.328,b=d/2-(large?2.045:1.261),span=w-(large?4.28:2.475)
  const dx=span/count,head=h-(large?2.093:1.066)
  f.block('slab',0,0,.078,w+.56,d+.483,z-.078,pale,B,1.543)
  f.block('plain',0,0,head,span+.29,b*2,h-head,dark,B)
  for(const k of signs){
    const g=frame(f,0,0,k===1?N:0)
    ceiling(g,span,b,head,h-head,count,large)
    const start=large?1:0
    for(let i=0;i<=count;i++){
      const x=(i-count/2)*dx,r=large?.296:.208
      g.drum('base',x,-b,z,r*1.49,r*1.364,.266,stone,B,14)
      g.drum('column',x,-b,z+.266,r,r*.912,head-z-.203,0xca856e,B,14)
    }
    for(let i=start;i<count-start;i++){
      const x=(i+.5-count/2)*dx,clear=large?(i===2?2.368:1.943):1.778
      for(const s of signs){
        const u=s*(dx/2+clear)/2+x
        g.block('column',u,-.418,z,dx/2-clear,.944,head-z,0xca7c68,B)
        g.block('door',x+s*(clear-.088),-clear/2,z,.152,clear-.13,head-z-.409,0xc4976c,B)
      }
      g.block('plain',x,-.61,head-.382,2*clear,.879,.383,red,B)
      if(large)stairs(g,x,-d/2-.24,.129,4.933,2.415,z-.129,6,true)
    }
    if(large){
      g.block('plaster',(span-dx)/2,-.164,z,dx,1.199,head-z,0xe5aa99,W)
      for(const s of signs)balustrade(g,[s*10.024,-d/2-.181,z],[s*(w/2+.061),-d/2-.181,z])
      balustrade(g,[w/2+.11,-d/2-.181,z],[w/2+.11,d/2+.181,z])
    }
    g.block('plaster',span/2-.231,0,z,.543,2*b-.299,head-z,0xd8a190,W)
  }
  palaceRoof(f,0,0,w,d,h,large?5.596:2.646,w-d*.756,0,large?1:0)
}

function boundary(shop){
  // OSM 685106006/7 and 685107465/8, side walls 684772294/301.
  const routes=[
    [110.71,-410.14,111.44,-140.73],[318.03,-410.91,318.49,-141.42],
    [111.44,-140.73,202.57,-141.04],[226.387,-141.08,318.49,-141.42],
    [110.71,-410.14,178.76,-410.332],[182.97,-410.346,201.712,-410.4],
    [223.26,-410.481,241.79,-410.568],[246.02,-410.58,318.03,-410.91]
  ]
  for(const row of routes)coping(shop,...row,8.128,1.52)
  // The two plain lintels to the sides of the three main arches.
  for(const [x,n] of [[180.86,-410.335],[243.89,-410.579]]){
    const f=frame(shop,x,n,-.004)
    for(const k of signs){
      f.block('base',k*1.668,0,.069,1.172,1.754,.772,pale,W,1.76)
      f.block('plaster',k*1.668,0,.841,1.071,1.531,3.021,0xe3a291,W)
      f.block('door',k*1.047,0,.163,.141,1.393,3.589,0xc68b70,B)
    }
    f.block('plaster',0,0,3.862,4.428,1.537,4.107,0xe2a291,W)
    f.block('base',0,0,7.97,4.484,1.716,.199,0xaaa49d,W,2)
    f.block('tie',0,0,3.79,3.141,1.96,.467,0xe6c887,B,1.79)
    palaceRoof(f,0,0,4.563,2.057,8.341,.533,3.394,0)
  }
  tripleGate(frame(shop,214.479,-141.105,-.004),23.868,8.505) // 771
  tripleGate(frame(shop,212.49,-410.432,-.004),21.61,8.734) // 791
  for(const row of [
    [157.78,-141.13,157.32,-163.82],[157.69,-188.03,157.09,-213.237],
    [157.47,-237.61,157.23,-262.81],[257.629,-141.934,257.43,-149.392],
    [257.43,-149.392,270.968,-149.783],[270.968,-149.783,270.48,-164.18],
    [271.16,-188.63,270.45,-214.064],[270.46,-238.574,269.79,-264.421],
    [157.57,-189.624,201.46,-189.997],[225.82,-190.23,271.06,-190.433],
    [156.887,-338.24,156.51,-355.89],[156.51,-355.89,176.56,-356.134],
    [187.5,-356.048,193.19,-356.011],[234.32,-355.94,239.14,-356.08],
    [250.13,-355.81,269.32,-355.83],[269.32,-355.83,269.57,-341.254],
    [111.087,-355.33,156.51,-355.89],[269.32,-355.83,318.04,-355.953]
  ])coping(shop,...row,3.863,1.247)
  tripleGate(frame(shop,213.636,-190.113,-.012),24.416,7.596)
  gate(frame(shop,213.77,-355.65,-.013),41.203,18.277,true) // 戟门 60540212
  gate(frame(shop,182.007,-355.987,-.012),10.787,8.214,false) // 796
  gate(frame(shop,244.589,-356.113,-.012),10.769,8.271,false) // 792
}

// Seven short stone bridges span the narrow channel south of 戟门.
// Centre axes follow 684773436 / 438 / 441. The two outermost paths
// pass the hexagonal wells. Retain a real air gap below each arch.
function channel(shop){
  const f=frame(shop,213.128,-382.92,-.007)
  f.block('plain',0,0,.126,146.92,7.999,0,0x384d48,'water')
  let start=-73.46
  for(const [x,w] of [[-60.22,2.68],[-30.53,3.436],[-8.123,3.741],[0,4.456],
    [7.908,3.733],[31.699,3.559],[59.817,2.721],[73.46,0]]){
    const left=x-w/2
    for(const k of signs){
      const n=k*4.126
      f.block('base',(start+left)/2,n,.146,left-start,.358,.38,pale,'bridge',1.36)
      balustrade(f,[start,n,.526],[left,n,.526],false,'bridge')
    }
    if(!w)break
    start=x+w/2
    const p=(s,j,lo=false)=>{
      const t=(j-6)/6
      return [x+s*w/2,t*5.922,lo?.171+.44*(1-t*t):.283+.588*(1-t*t)]
    }
    for(let j=0;j<12;j++){
      f.quad('slab',[p(-1,j),p(1,j),p(1,j+1),p(-1,j+1)],pale,'bridge',2,.847)
      for(const s of signs)f.quad('base',[p(s,j,true),p(s,j+1,true),p(s,j+1),p(s,j)],stone,'bridge')
    }
    for(const s of signs)for(let j=0;j<12;j+=4)
      balustrade(f,p(s,j),p(s,j+4),false,'bridge')
  }
}

// 649544517 and 625783852 have six independent roof planes ending in
// a flat 盝顶 and an open ring of columns around the well curb.
function well(shop,x,n){
  const g=frame(shop,x,n,-.013)
  const p=(i,r,h)=>[cos(i*N/3)*r,sin(i*N/3)*r,h]
  g.drum('base',0,0,.089,5.544,5.393,.626,pale,B,6)
  g.drum('base',0,0,.715,1.345,1.388,.791,cream,B,6)
  g.drum('plain',0,0,1.506,1.081,1.081,.024,0x213236,B,6)
  g.drum('plain',0,0,4.302,4.428,4.738,.354,dark,B,6)
  for(let i=0;i<6;i++){
    const a=p(i,4.188,.715),b=p(i+1,4.188,.715)
    g.drum('base',...a,.292,.291,.212,pale,B,12)
    g.drum('column',a[0],a[1],.927,.182,.166,3.207,0xbe7363,B,12)
    g.band('tie',[a[0],a[1],3.88],[b[0],b[1],3.88],.484,0xe5c78d,B)
    const roof=(j,t,off=0)=>p(j,5.603-4.064*t,4.585+2.313*t*(.548+.452*t)+off)
    for(let j=0;j<6;j++){
      const t=j/6,u=t+1/6
      g.quad('glaze',[roof(i,t),roof(i+1,t),roof(i+1,u),roof(i,u)],0xfce6bb,R,1.941-t,.485)
      g.band('plain',roof(i,t),roof(i,u),.21,0xd59642,R)
    }
  }
  g.drum('plain',0,0,6.898,1.614,1.612,.183,gold,R,6)
}

// Suspended gable roofs of the southeast store and southwest kitchen.
// 787 and 800 are narrow strips of light paving beside these buildings.
function storehouse(f,w,d,bays,h){
  const rise=4.127,run=d/2,dx=(w-2.237)/bays
  f.block('base',0,0,.106,w-.725,d-.996,.817,pale,B,2.003)
  f.block('plaster',0,0,.923,w-2.085,d-2.283,h-.977,0xe1a090,W)
  for(let j=0;j<bays;j++)screen(f,dx*(j+.5-bays/2),-run+1.085,dx-.477,.938,h-2.378,4,false)
  ceiling(f,w-2.185,run-1.062,h-1.431,1.433,bays,false)
  for(const s of signs){
    const point=(x,t)=>[x,s*run*(1-t),h+rise*t*(.59+.41*t)]
    const rows=[]
    for(let j=0;j<=8;j++){
      const t=j/8
      rows.push(Array.from({length:49},(_,i)=>[point(w*(i/48-.5),t),w*i/128,t*4.036]))
      if(!j)continue
      for(const k of signs){
        const x=k*(w/2-1.009),y=k*w/2
        f.face('plain',[[x,0,h-.126],point(x,t-.125),point(x,t)],red,W)
        f.band('plain',point(y,t-.125),point(y,t),.243,gold,R)
      }
    }
    f.grid('glaze',rows,0xffefce,R)
    f.band('plain',point(-w/2,0),point(w/2,0),-.215,wood,R)
  }
  f.block('ridge',0,0,h+rise-.057,w+.43,.466,.601,0xffffff,R,2.873)
}

// Three measured walks continuous to the foot of the main steps. Avoid
// placing a canopy grid over the outer lawns: #758,760,761,768,784,
// 804,815,817 have no separate building roofs in either 2025 survey.
function paving(shop){
  const {block}=shop
  block('court',214.18,-276.08,.093,205.204,268.218,0,0xd6cabc,G,1.278)
  for(const [x,n,w,d] of [[134.76,-190.94,44.333,98.276],[134.33,-300.68,44.117,105.32],
    [295.7,-247.92,43.331,210.487]]){
    block('grass',x,n,.131,w,d,0,0xf6f6df,'green')
  }
  for(const [x,n,w,d] of [[134.24,-244.034,44.38,7.134],[295.68,-251.29,43.562,3.324],
    [213.72,-310.286,63.124,2.487],[182.451,-329.78,2.051,41.39],[245.09,-329.826,2.101,41.173]]){
    block('path',x,n,.145,w,d,0,0xe3dacc,P,1.058)
  }
  for(const i of [-1,0,1]){
    const x=213.167+i*8.038,w=i?3.365:4.156
    for(const [n,d] of [[-323.038,54.451],[-372.106,10.651],[-399.774,21.775]]){
      const f=frame(shop,x-(n+355)*-.0094,n,-.0094)
      f.block('path',0,0,.159,w,d,0,0xe9e0cd,P,1.141)
      for(const k of signs)f.block('plain',k*w/2,0,.167,.086,d,.025,0xb5aa97,P)
    }
  }
  for(const [x,n,w,d] of [[149.24,-363.044,14.891,10.696],[188.792,-369.378,17.035,9.27],
    [237.68,-369.213,17.307,9.74],[258.97,-365.61,13.657,12.364],
    [286.51,-357.953,6.74,24.13],[138.82,-388.7,8.13,29.515]]){
    block('slab',x,n,.103,w,d,.213,pale,G,1.232)
    block('grass',x,n,.317,w-.509,d-.514,0,0xededdd,'green')
  }
}

// The detached roof south of the red surface (#810, 625785863) is
// categorised as glazed tile and glass. #824 (1359799714) has a lower,
// nearly square outline. Visible glazing under the eaves is estimated.
function smallRoom(g,w,d,eave,h,count,goldTile){
  const dx=(w-.552)/count,v=d/2-.348
  g.block('base',0,0,.059,w-.218,d-.387,.35,stone,B,1.374)
  g.block('plain',0,0,.409,w-.36,d-.623,eave-.496,0x5c3631,B)
  for(const s of signs){
    for(let j=0;j<count;j++){
      const x=(j+.5-count/2)*dx,door=count>1&&j===Math.floor(count/2)
      const lo=door?.473:1.13
      g.band('plain',[x-dx*.447,s*(v+.071),lo],[x+dx*.447,s*(v+.071),lo],eave-.39-lo,0x344948,B)
      g.block('plain',x,s*(v+.115),eave-.917,dx-.132,.076,.069,0x76302a,B)
      for(const k of [-1,0,1])g.block('plain',x+k*dx*.449,s*(v+.113),lo,.081,.082,eave-.359-lo,0x953831,B)
      if(!door)g.block('plain',x,s*(v+.068),1.037,dx-.173,.192,.11,pale,B)
    }
    g.block('plain',0,s*(v+.074),eave-.393,w-.139,.171,.224,red,B)
    g.band('plain',[s*(w/2-.166),-v+.171,1.086],[s*(w/2-.166),v-.171,1.086],
      eave-1.438,0x31484a,B)
  }
  pitchRoof(g,w,d,eave,h,goldTile)
}

function eastApproach(shop){
  const {block}=shop
  // PalaceChaofang already supplies #813 and #801. Stop short of the
  // western colonnade, including its low projecting steps. The red patch
  // on both surveys (#811) has a rectangular edge and no visible ridge.
  // https://www.douyin.com/video/7630641968661792763
  // The lawn extends to the side of the gallery. Way 642595802 is
  // grass-coloured too, including the return west of the red surface.
  const lawn=frame(shop,32.73,-167.67,-.012)
  lawn.block('grass',0,0,.058,38.56,82.69,0,0xedffeb,'green')
  const walk=[[25.5,-126.19],[24.77,-179.81],[33.98,-179.89],[33.73,-207.5],
    [15.32,-207.34],[15.47,-179.72],[24.77,-179.81]]
  for(let j=1;j<walk.length;j++){
    const [x,n]=walk[j-1],[u,v]=walk[j]
    const f=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
    f.block('grass',0,0,.063+.001*j,Math.hypot(u-x,v-n),2.1,0,0xfff7d9,P)
  }
  const pitch=frame(shop,43.94,-194.22,-.012)
  pitch.block('plain',0,0,.061,16.31,28.51,.016,0x9f645d,G)
  for(const s of signs){
    pitch.block('plain',s*8.118,0,.077,.07,28.51,.014,0xc29285,G)
    pitch.block('plain',0,s*14.216,.077,16.164,.07,.014,0xc29285,G)
  }
  // Freestanding display, no lettering. Its exact size is estimated.
  const display=frame(shop,49.02,-154.64,-E-.012)
  display.block('plain',0,0,.059,7.731,1.137,.262,0x9c2922,B)
  display.block('plain',0,0,.321,7.094,.282,3.083,0xaa2a22,B)
  for(const k of signs)display.block('plain',0,0,1.862+1.497*k,7.143,.342,.058,0xcb904e,B)
  // #808 / 809: paved parking apron, open in both seasons.
  block('court',42.108,-220.151,.068,18.821,21.312,0,0xaaa49b,G,1.248)
  for(let j=0;j<7;j++)block('plain',35.034+2.586*j,-219.063,.086,.067,5.288,.012,0xe1dbca,P)
  smallRoom(frame(shop,43.034,-212.667,-.013),12.23,4.252,3.077,5.01,5,true)
  smallRoom(frame(shop,88.915,-122.286,-.023),2.913,2.782,2.498,3.188,1,false)
  // #822 / 650009905 and #823. The small pale return is oblique to
  // the longer north roof and stands short of the path on its east.
  serviceRoom(shop,74.807,-134.075,20.961,5.196,-.004,3.061,0xb2ada6)
  serviceRoom(shop,86.339,-146.397,7.022,4.045,E-.222,2.864,0xbdbbb3)
  // #812 / 649543775 and #814 / 649543777 are heavily shaded. Keep
  // low returns at the visible edges and the openings over the planted
  // centres. The 14.4 and 16.2 m samples extend over crowns.
  serviceRoom(shop,73.938,-169.04,14.087,4.42,-.011,3.254,0xaf9c86)
  serviceRoom(shop,68.42,-176.987,10.678,3.342,E-.018,2.951,0xafa397)
  serviceRoom(shop,73.539,-218.512,18.722,5.242,.002,3.135,0x9a958e)
  serviceRoom(shop,80.326,-229,15.523,5.579,-E,3.138,0xa09b93)
  serviceRoom(shop,65.84,-229.18,14.762,3.29,E,2.875,0xccc6bb)
  for(const [x,n,w,d] of [[73.99,-174.427,15.417,16.627],[73.53,-226.405,19.789,21.472],
    [75.7,-134.33,23.527,8.17]]){
    block('court',x,n,.049,w,d,0,0xb7b0a6,G,1.47)
  }
  block('grass',74.567,-177.158,.078,8.129,8.773,0,0xf7f4ea,'green')
  block('grass',71.829,-229.161,.076,6.714,11.48,0,0xf4f2ef,'green')
  // No isolated ridge at #422, 423, 424 or 825 in either image.
  // Preserve the footway and water edge. Only restore narrow canopy
  // strips that were replaced by the raster footprints.
  block('grass',243.986,-90.191,.049,15.279,13.909,0,0xf6f6ec,'green')
}

export const taimiaoTrees=[
  [47.01,-170.87,12.451,4.633],[46.64,-177.58,10.331,3.77],
  [73.92,-177.16,10.6,3.98],[71.74,-228.67,10.4,3.87],
  [101.636,-79.267,9.772,3.692],[108.926,-82.473,10.694,4.178],
  [239.49,-86.42,10.18,3.752],[247.422,-86.784,9.429,3.513],
  [240.74,-93.412,9.624,3.774],[248.33,-94.184,10.114,3.914],
  [307.61,-77.448,9.234,3.369],
  [163.62,-346.19,12.72,4.82],[171.07,-346.89,11.98,4.23],
  [253.02,-346.826,12.53,4.364],[260.91,-346.36,11.98,4.87],
  [146.19,-362.23,10.78,4.442],[178.01,-366.926,10.87,4.396],
  [184.98,-369.17,11.06,4.59],[193.21,-368.71,11.67,4.514],
  [233.58,-368.84,11.85,4.918],[241.75,-369.39,10.92,4.366],
  [255.87,-365.92,11.24,4.193],[261.74,-369.43,10.496,4.078],
  [286.53,-359.103,10.94,3.93],[286.27,-367.083,11.437,4.312],
  [139.12,-383.62,10.755,4.257],[138.84,-392.907,11.83,4.096],
  [138.37,-400.728,11.547,4.425],[287.22,-394.122,11.621,4.337],
  [176.33,-160.577,8.273,3.246],[176.17,-177.163,9.206,3.617],
  [250.84,-175.144,9.042,3.822],[251.92,-208.522,10.716,3.887],
  [176.463,-204.407,10.041,3.425],[136.174,-319.732,6.45,2.174]
]

export function buildTaimiao(shop){
  eastApproach(shop)
  paving(shop)
  xiangdian(shop)
  secondaryHalls(shop)
  sides(shop)
  boundary(shop)
  channel(shop)
  well(shop,153.172,-371.152)
  well(shop,272.64,-372.242)
  storehouse(frame(shop,299.982,-389.193,-E-.006),26.871,12.946,5,6.843)
  storehouse(frame(shop,127.318,-388.855,E-.002),19.787,13.416,3,6.473)
  // 685285686: a small, separate pyramidal roof in the eastern grove.
  const hut=frame(shop,353.179,-384.46,-.022)
  hut.block('base',0,0,.074,5.386,5.387,.453,pale,B,1.612)
  for(const x of signs)for(const n of signs)hut.drum('column',2.088*x,2.088*n,.527,.155,.137,2.786,0xd29576,B,10)
  hut.block('tie',0,0,3.183,4.424,4.424,.413,0xeecda4,B,1.86)
  palaceRoof(hut,0,0,5.62,5.596,3.741,1.61,0,0,0,true)
}
