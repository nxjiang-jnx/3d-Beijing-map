import {frame} from './palaceCining.js'

// Upper windows, narrow brick gables and lantern-red door trim use
// street references from 景山西街, 陟山门街 and 恭俭胡同.
// https://www.sohu.com/a/493655722_121119271
// https://s.visitbeijing.com.cn/gallery/21718
// https://xinwen.bjd.com.cn/content/s6170d21ee4b08aed9d9784a0.html
// Both seasonal overhead frames constrain each courtyard and roof return.
// Window positions and sill depths are inferred. Panels stop at openings.
const B='building',R='roof',W='wall',stone=0xc4bba8,shadow=0x655f58
const leftRight=[-1,1]
const palette={
  458:[0xe0d8c9,0x8b705b,0xcac8bf,0xabb0af],
  546:[0xc0bcad,0x706358,0x90918d,0x88857b],
  587:[0xbaa998,0x5f5146,0xaaa49a,0x887d73],
  529:[0xc6c6c1,0x526369,0xb7b7b3,0x919a9a]
}
// Each string follows one measured edge in the polygon. Upper floor
// patterns are independent of the ground floor. A dot is a masonry panel.
const elevations={
  546:[
    ['.ss','ws.','ws.'],['..ww.ss.w','s.ww.ss.w','s.ww.ss.w'],['.p.s.','sw.w.','sw.w.'],
    ['pp.dssw','ww.bppw','ww.wppw'],['.s','s.','s.'],['.','.','.']
  ],
  458:[
    ['.ss.w.sw.','wws.wwws.','wws.wwws.'],['ss.s.','ww.sw','ww.sw'],
    ['s.p','sww','sww'],['bww','bww','pww'],['wdw','wsw','wsw'],
    ['wpw','wbw','wbw'],['s.','sw','sw'],['..sw.','wwsw.','wwsw.']
  ],
  587:[
    ['w.','pp','pp','ss'],['wbdwb','wwbww','wwbww','wpbww'],['s','s','s','.'],
    ['.sp.s.','..wws.','..wws.','..wws.'],['p..sp','pp.s.','pp.s.','ww.s.'],
    ['.ws.','pws.','pws.','p.s.'],['wpw','wpp','wpp','wpp'],['ws','bw','bw','ww']
  ],
  529:[
    ['p','w','w'],['.s','ss','ss'],['.pw','ppw','ppw'],['w.s','w.s','w.s'],
    ['p.wwss.w','ppwbsspw','ppwbsspw'],['pdpp','pwwp','pwwp'],['wws.','wwsp','wwsp'],['w.','ww','ww']
  ]
}

function jamb(g,x,width,base,top,mode,paint,trim,id){
  const door=mode==='d',stair=mode==='s',ratio=door?.833:stair?.322:mode==='p'?.72:.562
  const w=Math.min(width*ratio,door?2.58:stair?1.019:2.316),a=x-w*.5,b=x+w*.5
  const sill=base+(door?.045:stair?1.227:mode==='b'?.346:.841),head=top-(stair?.671:.418)
  function panel(l,r,z,h){
    if(r-l<.001||h<=0)return
    g.band('plain',[l,0,z],[r,0,z],h,paint,W)
  }
  panel(x-width/2,a,base,top-base)
  panel(b,x+width/2,base,top-base)
  panel(a,b,base,sill-base)
  panel(a,b,head,top-head)
  const depth=door?.476:id===587?.185:.238
  g.band('plain',[a,depth,sill],[b,depth,sill],head-sill,door?0x543b2e:0x3f5057,B)
  for(const u of [a,b]){
    g.band('plain',[u,0,sill],[u,depth,sill],head-sill,shadow,W)
    g.band('plain',[u-.047,depth-.045,sill],[u+.047,depth-.045,sill],head-sill,trim,B)
  }
  for(const z of [sill,head])g.quad('plain',[[a,0,z],[b,0,z],[b,depth,z],[a,depth,z]],shadow,W)
  const panes=mode==='p'?3:stair?1:2
  for(let j=1;j<panes;j++){
    const u=a+w*j/panes
    g.band('plain',[u-.036,depth-.069,sill],[u+.036,depth-.069,sill],head-sill,trim,B)
  }
  g.band('plain',[a,depth-.079,head-.457],[b,depth-.079,head-.457],.077,trim,B)
  if(door){
    for(const k of leftRight){
      g.block('plain',x+k*(w*.5+.182),-.136,sill-.111,.298,.413,head-sill+.303,stone,B)
      g.block('bronze',x+k*.179,depth-.126,sill+.77,.053,.073,.484,0xb59657,B)
      g.block('plain',x+k*(w/2-.132),-.223,head-.235,.168,.097,.282,0xe0c48d,B)
    }
    g.block('plain',x,-.531,head+.161,w+.99,1.48,.209,trim,B)
    g.block('plain',x,-.548,head+.37,w+1.082,1.525,.076,stone,B)
    for(let j=0;j<2;j++)g.block('slab',x,-.219-j*.341,.089,w+.59,.799,.287-j*.153,stone,B)
    return
  }
  g.block('plain',x,-.038,sill-.104,w+.121,.284,.104,stone,B)
  if(mode!=='b')return
  g.block('plain',x,-.569,base-.092,width-.298,1.231,.179,stone,B)
  for(let i=-5;i<=5;i++)g.block('plain',x+i*(width-.46)/10,-1.104,base,.044,.054,.879,trim,B)
  g.block('plain',x,-1.104,base+.879,width-.226,.107,.075,trim,B)
  for(const k of leftRight)g.block('plain',x+k*(width-.391)*.5,-.559,base+.879,.069,1.173,.075,trim,B)
}

function detailRoof(shop,id,h){
  if(id===458){
    const f=frame(shop,-375.664,1404.066,1.53)
    f.block('plain',0,0,h-.312,22.141,3.964,.278,0xaca899,R)
    f.block('plain',0,0,h-.031,11.781,2.831,.483,0x7b8580,R)
    for(let j=-3;j<=3;j++)f.block('plain',j*1.807,0,h+.455,.117,2.897,.119,stone,R)
    shop.block('grass',-368.291,1405.809,.169,4.644,5.482,.212,0x83966a,'green')
  }
  if(id===546){
    const f=frame(shop,-263.118,1447.473,1.563)
    f.block('plain',0,3.231,h-.297,19.976,5.096,.225,0x888a83,R)
    f.block('plain',-3.287,-2.19,h-.247,10.911,3.121,.642,0x9c9b93,R)
    f.block('plain',.571,6.342,h-.253,5.728,4.122,.413,0x737571,R)
    for(const y of [1.273,-4.926])for(let j=-3;j<=3;j++)f.block('plain',2.886*j,y,h-.122,.148,.197,.336,0xcac4b9,R)
  }
  if(id===587){
    const f=frame(shop,-301.922,1577.488,1.4316)
    f.block('plain',0,0,h-.234,17.124,3.322,.356,0xb9b3a6,R)
    f.block('plain',.813,0,h+.136,3.711,2.344,.658,0x949c9b,R)
    for(const k of leftRight)f.block('plain',.821,.963*k,h+.794,3.882,.094,.105,stone,R)
  }
}

export function courtyardWing(shop,[id,h,p]){
  const layouts=elevations[id]
  if(!layouts)return false
  const [paint,trim,roof,foot]=palette[id]
  const eave=h-.331
  shop.horizontal('slab',p,eave,roof,R,1.627)
  shop.wall('plain',p,.113,.267,foot,B)
  for(const [j,[x,y]]of p.entries()){
    const [u,v]=p[(j+1)%p.length],width=Math.hypot(u-x,v-y)
    const f=frame(shop,(x+u)*.5,(y+v)*.5,Math.atan2(v-y,u-x))
    const floors=layouts[j],rise=(eave-.38)/floors.length
    for(const [level,bays]of floors.entries()){
      const size=width/bays.length,z=.38+level*rise
      for(const [k,mode]of [...bays].entries()){
        const left=k*size-width/2
        if(mode==='.')f.band('plain',[left,0,z],[left+size,0,z],rise,paint,W)
        else jamb(f,left+size/2,size,z,z+rise,mode,paint,trim,id)
      }
      if(id===587||!level)f.block('plain',0,.051,z-.028,width+.027,.228,.094,foot,B)
    }
    f.block('plain',0,.019,eave-.162,width+.118,.417,.216,stone,B)
    f.block('plain',0,.036,eave+.054,width+.106,.243,.279,foot,R)
    if(width>7)f.block('plain',width/2-.311,-.118,.368,.106,.119,eave-.501,foot,B)
  }
  detailRoof(shop,id,h)
  return true
}
