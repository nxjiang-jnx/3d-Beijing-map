import {plane, signs} from './palaceSurface.js'
import {frame, roofKit} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {balustrade} from './palaceCourts.js'

// 太和殿院落四隅崇楼. Wang Zangbo, Xu Yitao & Fang Qiu, Palace Museum
// Journal 2020/10 pp.57–70. Fig.3 is the NE exterior, fig.4 reproduces
// section 325 from 北京城中轴线古建筑实测图集. Tables 1–4 distinguish
// the late Ming eastern brackets from the Kangxi NW and Qianlong SW work.
// https://www.dpm.org.cn/building/talk/254627.html
// https://img.dpm.org.cn/Uploads/File/2020/11/12/u5facb3bab4c56.pdf
// Xu Yilin, 紫禁城 1983/3 p.22 on the two arrangements of openings.
// https://www.dpm.org.cn/building/talk/223491.html
// SW court: https://commons.wikimedia.org/wiki/File:Beijing_(November_2016)_-_363.jpg
// SE back: https://commons.wikimedia.org/wiki/File:Gate_of_Manifest_Virtue_20160826.jpg
//
// © OpenStreetMap contributors, ODbL. Fit the undimensioned section to
// the 18.95 × 18.79 m platforms 638344441/563 and 638507596/615. Both
// 2025 orthophotos confirm E-W ridges. Elevations are estimates relative
// to the adjoining galleries. The second tier is a continuous painted
// frieze, without a balcony. Hidden joinery, carvings and colours inferred.

const B='building', W='wall', R='roof'
const red=0x932b22, wood=0x59221d, gilt=0xe6b655, stone=0xd4cfc4
const green=0x205850, blue=0x253d60
const sites=[
  {id:638507657,east:false,north:true, angle:-.01688}, // 西北
  {id:638507610,east:true, north:true, angle:-.01688}, // 东北
  {id:638344324,east:false,north:false,angle:-.01652}, // 西南
  {id:638344315,east:true, north:false,angle:-.01621}  // 东南
]

// Pixel ratios in the NE section, from left to right: lower eave posts
// 236/851, golden posts 422/666, upper posts 302/785, centre 544.
const lower=7.30, upper=5.74, mid=2.90
const belt=6.43, crown=9.81

function platform({block},x,n,w,d,z){
  block('base',x,n,.08,w,d,z-.41,0xa5a19a,B,2.94)
  block('plain',x,n,.12,w+.14,d+.14,.18,0x85807c,B)
  block('base',x,n,z-.33,w+.08,d+.08,.17,0xbdb8ae,B,1.85)
  block('slab',x,n,z-.16,w+.21,d+.21,.16,stone,B,1.16)
}

function flight(shop,x,n,w,run,low,z){
  const steps=Math.ceil((z-low)/.19), tread=run/steps
  for(let i=0;i<steps;i++){
    const h=(i+1)*(z-low)/steps, y=n+i*tread
    shop.block('base',x,y+tread/2,low-.08,w,tread,h+.08,0xc8c1b3,B,1.8)
    shop.block('slab',x,y+.046,low+h-.05,w+.035,.123,.051,stone,B)
  }
}

// The north pair overlooks the lower covered walk beside Baohe Dian.
// A short flight continues the gallery pavement to the inside corner.
function foot(shop,{east,north},z){
  const k=east?1:-1
  if(north){
    const gap=east?11.68:11.21, shoulder=gap-3.95
    platform(shop,0,(9.4-shoulder)/2,18.95,9.4+shoulder,z)
    const w=15.14
    platform(shop,1.905*k,-(9.4+shoulder)/2,w,9.4-shoulder,z-.008)
    platform(shop,0,-(9.4+gap)/2,18.76,gap-9.4,2.119)
    shop.block('base',-7.47*k,-(shoulder+9.4)/2,.08,3.66,9.4-shoulder,2.03,0xa5a19a,B)
    flight(shop,-7.47*k,-gap,3.67,3.95,2.11,z)
    const a=-9.24*k
    balustrade(shop,[a,-gap,2.11],[a,-shoulder,z])
    balustrade(shop,[a,-shoulder+.32,z],[a,-6.37,z])
    // The masonry returns to the north walls (638807742 and 638807743).
    const width=east?2.81:3.23
    shop.block('plaster',0,8.54,z,width,2.31,7-z,0xde9c90,W)
    shop.block('plain',0,8.54,7,width+.35,2.31,.21,0x76482d,W)
    shop.block('ridge',0,8.54,8.39,.32,2.31,.19,0xf9d290,R)
    for(const s of signs)shop.quad('glaze',[[s*(width/2+.19),7.41,7.16],
      [s*(width/2+.19),9.65,7.16],[0,9.65,8.49],[0,7.41,8.49]],0xe5c594,R,.84,1)
  }else{
    platform(shop,0,0,18.95,18.79,z)
    // Two short returns from the lower Zhaode / Zhendu wing terraces.
    for(const s of signs){
      const u=-9.59*k,n=s*8.02
      const stairs=frame(shop,u,n,k>0?-Math.PI/2:Math.PI/2)
      platform(shop,u-1.63*k,s*7.52,3.32,3.87,2.494)
      flight(stairs,0,-1.59,2.78,1.59,2.48,z)
      balustrade(shop,[u-1.59*k,s*9.25,2.48],[u,s*9.25,z])
      balustrade(shop,[u+.31*k,s*9.25,z],[-5.65*k,s*9.25,z])
    }
    // Short northward screen walls, fitted to parts 638590195–198.
    const a=east?4.96:-6.57,w=east?1.15:1.55
    shop.block('plaster',a,9.16,0,w,3.57,5.98,0xce8e81,W)
    for(const s of signs)shop.quad('glaze',[[a+s*(w/2+.14),7.4,5.97],
      [a+s*(w/2+.14),10.94,5.97],[a,10.94,6.92],[a,7.4,6.92]],0xdcbc92,R,1.35,.7)
  }
}

// Four lights below three transoms in the measured side bay. The facing
// stiles stand forward of the dark lattice and masonry window breast.
function screen({band},pt,l,r,z,door){
  const strip=(mat,a,b,y,h,f,col)=>band(mat,pt(a,lower+f,z+y),pt(b,lower+f,z+y),h,col,B)
  strip('plain',l,r,0,4.67,-.065,wood)
  const sill=door?.135:1.19
  strip('base',l,r,0,sill,.019,0xbcb2a0)
  strip('plain',l,r,sill,.113,.093,red)
  strip('plain',l,r,3.40,.22,.116,red)
  const leaves=door&&r-l>5?6:4
  for(let j=0;j<leaves;j++){
    const w=(r-l-.6)/leaves,a=l+.3+w*j,b=a+w
    strip('door',a,b,sill+.11,3.29-sill,.009,0xcc917d)
    strip('lattice',a+.076,b-.076,door?1.27:1.56,door?1.84:1.57,.048,0xedcfaf)
    strip('plain',a-.027,a+.039,sill+.11,3.29-sill,.105,red)
    if(door&&Math.abs(j+.5-leaves/2)<1){
      const u=j<leaves/2?b-.14:a+.14
      strip('bronze',u-.072,u+.072,1.14,.17,.132,gilt)
    }
  }
  const lights=leaves===6?4:3
  for(let j=0;j<lights;j++){
    const w=(r-l-.48)/lights,a=l+.24+w*j
    strip('plain',a,a+w,3.62,.97,.008,red)
    strip('lattice',a+.089,a+w-.089,3.72,.751,.035,0xffe3bd)
    strip('plain',a,a+.043,3.62,.97,.085,0xdb9252)
  }
}

function post({drum},pt,u,b,z,top,high){
  const [x,n]=pt(u,b,z),r=high?.184:.233
  if(!high)drum('base',x,n,z,r*1.31,r*1.18,.145,stone,B,10)
  drum('column',x,n,z+(high?0:.145),r,r*.94,top-z-(high?0:.145),0xd28572,B,10)
  drum('cuff',x,n,top-.053,r*.954,r*1.01,high?.65:.92,0xffe3bf,B,10)
}

// A projecting ang with a flat root and downward-sloping end. The eastern
// column heads retain the Ming flared cheeks. The western examples have
// shorter straight portions. The northeast has some later trapezoidal ends.
function bracket({quad,band},pt,u,b,z,high,site,pillar=false,corner=false){
  const {east,north}=site
  const p=(x,d,h)=>corner?pt(u+(x+d)*.7071,b+(d-x)*.7071,z+h):pt(u+x,b+d,z+h)
  const layers=high?2:1,reach=high?.47:.60
  for(let j=0;j<layers;j++){
    const y=j*.276,d=.16+j*reach,out=d+reach
    const flat=corner?d:d+(east?.241:.112)
    const r=corner?.117:pillar?.101:.076
    const jaw=r+(east&&pillar?.031:.002)
    const end=corner&&east&&north&&j?jaw*.67:jaw
    const pigment=j||pillar?green:blue
    // Single lower cantilever and twin upper cantilevers. Close the
    // undersides too, since these are seen primarily from the courtyard.
    quad('plain',[p(-r,d,y),p(r,d,y),p(end,out,y-.09),p(-end,out,y-.09)],pigment,B)
    for(const s of signs){
      quad('plain',[p(r*s,flat,y),p(end*s,out,y-.09),
        p(jaw*s,out,y+.049),p(r*s,d,y+.161)],pigment,B)
    }
    quad('plain',[p(-end,out,y-.09),p(end,out,y-.09),
      p(jaw,out,y+.049),p(-jaw,out,y+.049)],gilt,B)
    band('plain',p(-jaw*.78,out+.006,y-.066),p(jaw*.78,out+.006,y-.066),.091,blue,B)
    // The NW upper corner has interlocking heads. The other three have
    // a wider crossed pair there (鸳鸯交手, tables 1–4).
    const w=corner&&high&&(east||!north)?.451:.298
    const a=out-.146,v=y+.115
    quad('plain',[p(-w,a-.18,v),p(w,a-.18,v),p(w,a,v),p(-w,a,v)],pigment,B)
    band('tie',p(-w,a,v),p(w,a,v),.149,0xf5ddac,B)
    band('plain',p(-w,a+.008,v),p(w,a+.008,v),.021,gilt,B)
  }
}

function cornice(shop,pt,l,r,b,z,high,site,centre){
  const {band}=shop
  const line=(mat,d,y,h,color,repeat=1)=>band(mat,pt(l,b+d,z+y),pt(r,b+d,z+y),h,color,B,repeat)
  // 平身科: six in the middle bay on either level. Each side bay has
  // two at the upper eave and four at the lower. Pillar sets are separate.
  const sets=centre?6:high?2:4,y=high?.744:1.037
  line('tieLower',.091,0,y*.44,0xffe8cb)
  line('plain',.133,y*.427,.043,gilt)
  line('tie',.127,y*.46,y*.54,0xffebc9)
  line('dougong',.089,y,high?.813:.615,0xfbe4c6,sets+1)
  line('plain',.203,y-.026,.058,green)
  line('tie',high?.917:.7,y+(high?.61:.352),.164,0xe4c28d)
  for(let j=1;j<=sets;j++){
    const x=l+(r-l)*j/(sets+1)
    bracket(shop,pt,x,b,z+y+.089,high,site)
  }
  if(l>-b)bracket(shop,pt,l,b,z+y+.089,high,site,true)
  if(r===b)bracket(shop,pt,r,b,z+y+.089,high,site,true,true)
}

function timber(shop,site,z){
  const {block,quad,band}=shop
  const inward=site.east?3:1,front=site.north?0:2
  const top=z+4.57
  block('plain',0,0,z,14.37,14.37,belt-.04,wood,B)
  block('plain',0,0,z+belt-.06,11.41,11.41,crown-belt,wood,B)
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side),court=side===inward||side===front
    if(!court){
      const [x,n]=pt(0,lower+.084,0)
      block('plaster',x,n,z,side%2?.64:15.41,side%2?15.36:.64,4.32,0xe0a195,W)
      block('base',x,n,z,side%2?.7:15.49,side%2?15.45:.7,1.06,0xa9a39a,B,2.83)
      // Sloping wall head below the exposed painted ties.
      quad('plain',[pt(-7.71,7.71,top-.25),pt(7.71,7.71,top-.25),
        pt(7.36,7.36,top+.03),pt(-7.36,7.36,top+.03)],red,W)
    }
    for(const high of [false,true]){
      const b=high?upper:lower,eave=z+(high?crown:belt)
      const head=high?z+8.04:top
      const xs=[-b,-mid,mid,b]
      for(let j=0;j<3;j++){
        const l=xs[j],r=xs[j+1]
        post(shop,pt,l,b,high?z+7.82:z,head,high)
        // The north entrances face the short returns, immediately beside
        // the stair landing, clear of the central gallery wall (fig. 3).
        const door=site.north?side===inward&&j===(site.east?2:0):side===front&&j===1
        if(!high&&court)screen(shop,pt,l,r,z,door)
        cornice(shop,pt,l,r,b,head,high,site,j===1)
      }
      // Keep the underside of the eaves dark behind the openwork.
      const y=eave-.106
      quad('rafter',[pt(-b,b,y),pt(b,b,y),pt(b+.94,b+.94,y),pt(-b-.94,b+.94,y)],0xb79b7a,R,36)
      band('plain',pt(-b,b,y-.37),pt(b,b,y-.37),.41,blue,B)
    }
  }
}

// 红博缝板 with a gilt scroll screen recessed inside the verge. Keep
// each scroll inside the curved gable of the upper xieshan roof.
function gable({face,quad,band},pt,depth,halfRidge,z,rise){
  const foot=z+rise*.3775
  const height=x=>{
    const t=1-Math.abs(x)/depth
    return z+rise*(.51*t+.49*t*t)
  }
  const p=(x,h,d=0)=>pt(x,halfRidge+d,h)
  for(let j=-10;j<10;j++){
    const a=j*depth/20,b=(j+1)*depth/20
    const infill=[p(a,foot,-.184),p(b,foot,-.184)]
    if(j<9)infill.push(p(b,height(b),-.184))
    if(j>-10)infill.push(p(a,height(a),-.184))
    face('plain',infill,red,R)
    quad('plain',[p(a,height(a)-.267,.055),p(b,height(b)-.267,.055),
      p(b,height(b)+.051,.055),p(a,height(a)+.051,.055)],0x9b3320,R)
  }
  band('plain',p(-depth*.45,foot+.344),p(depth*.45,foot+.344),.081,gilt,R)
  for(const k of signs){
    for(let row=0;row<4;row++)for(let col=0;col<4-row;col++){
      const x=.378+.743*col,h=foot+.736+row*.576
      if(height(x+.24)<h+.31)continue
      const scroll=(i,r)=>{
        const t=i/10,a=Math.PI*(.46+t*2.61)
        return p(k*(x+(.43-.31*t+r)*Math.cos(a)),h+(.291-.223*t+r)*Math.sin(a),-.126)
      }
      for(let j=0;j<10;j++)quad('plain',[scroll(j,-.065),scroll(j+1,-.065),
        scroll(j+1,.065),scroll(j,.065)],j%3?0xffd175:0xdca045,R)
    }
  }
}

// Reuse the palace glaze grid and flared ridges. Keep the small tile
// rolls at the drip line where their silhouettes show, with a photographed
// dragon end, individual raised tube and painted rafter strip.
function tiles({quad,face},pt,a,z){
  const count=Math.round(a*2/.343),pitch=2*a/count
  const h=u=>z+a*.084*(Math.abs(u)/a)**7
  for(let i=0;i<count;i++){
    const u=(i+.5)*pitch-a,y=h(u)
    const end=(dx,dz)=>pt(u+dx,a+.068,y+dz)
    const cap=[end(-.097,-.056),end(-.097,.052),end(0,.103),
      end(.097,.052),end(.097,-.056),end(0,-.102)]
    face('endTile',cap,0xffe3b4,R,[[.04,.26],[.04,.74],[.5,1],[.96,.74],[.96,.26],[.5,0]])
    for(const s of signs)quad('plain',[end(0,.101),end(s*.097,.052),
      pt(u+s*.097,a-.30,y+.072),pt(u,a-.30,y+.151)],s>0?0xdd9944:0xf0b153,R)
    const l=u-pitch/2,r=u+pitch/2
    quad('rafterEnd',[pt(l,a,h(l)-.33),pt(r,a,h(r)-.33),
      pt(r,a,h(r)-.172),pt(l,a,h(l)-.172)],0xf8e1c1,R)
  }
}

// The NE photograph and section show five small animals between the
// immortal and the larger end beast. Follow the same corner as palaceRoof.
function guardians({figure,profiles},pt,a,end,z,rise,high){
  const spring=high?.5:1
  const dy=high?a/2:a-end,dx=a-end,len=Math.hypot(dx,dy)
  const pitch=high?.268:.238
  for(const [j,i] of [11,10,9,8,7,6,0].entries()){
    const {profile,ratio}=profiles.figures[i]
    const scale=pitch*(i===0?2.04:i===11?1.22:1.32)
    figure('guardians',profile,(u,v,r)=>{
      const s=(pitch*(j+(i===0?1.32:.69))-(u-.5)*scale*ratio)/len
      const t=s*spring,off=r*scale*.236
      const lift=rise*(.51*t+.49*t*t)+a*.084*(1-s)**3
      return pt(a-s*dx+off*dy/len,a-s*dy-off*dx/len,z+lift+.242+v*scale)
    },i/12,1/12)
  }
}

function roofs(shop,z){
  const kit=roofKit(shop,.55)
  for(const high of [false,true]){
    const a=high?8.05:9.43,end=high?4.49:5.64
    const y=z+(high?crown:belt),rise=high?5.08:1.66
    palaceRoof(shop,0,0,2*a,2*a,y,rise,2*end,high?0:2*end,0,false,high)
    for(let side=0;side<4;side++){
      const pt=plane(0,0,side)
      tiles(shop,pt,a,y)
      guardians(kit,pt,a,end,y,rise,high)
      if(high&&side%2)gable(shop,pt,a,end,y,rise)
    }
  }
}

// The gate returns in palaceMiddleGates stop at -99.35 / +100.35 in the
// palace frame. Carry the existing gabled roof into the lower skirt until
// its ridge sits below the tiles. The shorter southern wings already end
// against the post line and pass completely below the painted rafters.
function join(shop,{east}){
  const local=frame(shop,0,0,east?Math.PI:0)
  const {block,grid,band}=local
  const end=east?9.50:7.99,n=east?.46:.42
  const x=(end+7.03)/2,w=end-7.03
  block('plaster',x,n,4.58,w+.03,6.60,4.17,0xc38178,W)
  block('base',x,n,4.58,w+.03,6.73,.98,0xbab1a3,B)
  block('plain',x,n,8.07,w+.03,9.18,.96,wood,B)
  for(const s of signs){
    const rows=[]
    for(let j=0;j<=8;j++){
      const t=j/8,v=n+s*5.59*(1-t),y=9.15+2.32*(.56*t+.44*t*t)
      rows.push([6.52,end].map(a=>[[a,v,y],a/2.61,t*5.59/1.54]))
    }
    grid('glaze',rows,0xfbe4c6,R)
    band('rafterEnd',[7.03,n+s*5.59,8.91],[end,n+s*5.59,8.91],.245,0xfadfc4,R,w/.342)
    band('tie',[7.03,n+s*4.45,8.13],[end,n+s*4.45,8.13],.49,0xfce3b4,B)
    band('dougong',[7.03,n+s*4.45,8.62],[end,n+s*4.45,8.62],.41,0xffe9ba,B)
  }
  block('ridge',(end+6.52)/2,n,11.424,end-6.52,.391,.359,0xffe6bb,R)
  block('plain',(end+6.52)/2,n,11.776,end-6.52,.424,.084,0xd69841,R)
  const kit=roofKit(local,1)
  kit.figure('chiwen',kit.profiles.chiwen,(u,v,r)=>[9.81-(u-.53)*.91,n+r*.23,11.46+v*1.12])
}

export function buildChonglou(shop,ways){
  const ids=[]
  for(const site of sites){
    const q=ways.get(site.id)
    if(!q)continue
    const local=frame(shop,q.x,q.n,site.angle)
    const z=site.north?4.58:3.66
    foot(local,site,z)
    timber(local,site,z)
    roofs(local,z)
    if(site.north&&ways.has(site.east?638507491:638507502))join(local,site)
    ids.push(site.id)
  }
  return ids
}
