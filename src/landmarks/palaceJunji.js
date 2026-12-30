import { polygon, plane, signs } from './palaceSurface.js'
import { frame, roofKit } from './palaceCining.js'
import { palaceRoof } from './palaceRoofs.js'

// 军机处值房 (OSM 40605848) 及隆宗门内可核实邻近配房：
//   - 40605848: 军机处值房（隆宗门内北侧十二间庐房：东四间侍卫值宿房、中四间军机处大臣值房、西四间内务府大臣办事处）
//               含同位 OSM building:part (638808979 / 638808978 / 638808977)，若传入 ways 一并计入返回值。
//   - 40605849: 军机章京值房 / 南屋（隆宗门内南侧五间周庐，坐南朝北面对乾清门前广场）。
//   - 638807768: 隆宗门内井亭（军机章京值房东侧，四柱黄琉璃瓦盝顶井亭）。
//   - 638807563: 军机章京值房南侧院墙（若 ways 含此矮墙则一并建出，不侵占任何通道）。
//
// 明确不建及原因：
//   - 638807749 (隆宗门)、638807674 (乾清门)：已另有专门模块，禁止重复建模。
//   - 638807713 / 638807744 / 638807747：贯穿周边院落的宫墙，留待宫墙模块统一处理。
//   - 42509106 (内右门)：嵌于北侧宫墙内的随墙门洞，缺少高分辨率近景照片核实券/方门洞及脊饰，
//     保持军机处东山墙与散水严格位于 x <= -67.93，完整保留通往内右门的东侧通道（净距 >= 2.1m，通道中线 x=-63.36）。
//   - 40606450 (南库)、40606451 (膳房)：位于 8m 高红宫墙 638807713 以北的养心殿南院，非乾清门前广场侧且缺少公开外立面照片核实。
//
// 参考资料 URL：
//   - 故宫博物院建筑图录 · 隆宗门（苏怡，载“门内北侧为军机处值房”）：
//     https://www.dpm.org.cn/explore/building/236496.html
//   - 故宫博物院建筑图录 · 乾清门（刘鸿武，载“西边内右门及军机处”）：
//     https://www.dpm.org.cn/explore/building/236473.html
//   - 故宫博物院建筑图录 · 御花园东/西井亭（载清宫“井亭多为四柱盝顶式，亭顶中间有一洞口与井口垂直，井盖为空心圆柱形”）：
//     https://www.dpm.org.cn/explore/building/236530.html
//     https://www.dpm.org.cn/explore/building/236499.html
//   - 故宫博物院建筑图录 · 养心殿（载值房“房高不过墙”规制）：
//     https://www.dpm.org.cn/explore/building/236442.html
//   - 中文维基百科 · 军机处 / 乾清门 / 隆宗门（载乾隆十二年格局：十二间庐房东/中/西各四间、南侧周庐五间军机章京值房及其东侧井亭）：
//     https://zh.wikipedia.org/wiki/军机处
//     https://zh.wikipedia.org/wiki/乾清门
//     https://zh.wikipedia.org/wiki/隆宗门
//   - Wikimedia Commons 实景照片分类（验证黄琉璃瓦屋面、朱红廊柱隔扇门窗、深挑檐与宫墙高低关系）：
//     https://commons.wikimedia.org/wiki/Category:Grand_Council_(Forbidden_City)
//     https://commons.wikimedia.org/wiki/File:Grand_Council,_Forbidden_City_2018.jpg
//     https://commons.wikimedia.org/wiki/File:Jun_Ji_Chu.jpg
//     https://commons.wikimedia.org/wiki/File:%E5%86%9B%E6%9C%BA%E5%A4%84.JPG
//     https://commons.wikimedia.org/wiki/File:%C2%B7%CB%99%C2%B7ChinaUli2010%C2%B7.%C2%B7_Beijing_-_Forbidden_Town_-_panoramio_(64).jpg
//   - OpenStreetMap 测绘轮廓 © OpenStreetMap contributors (ODbL)，palace.json.gz。
//
// 建议相机（故宫局部坐标系 [东x, 北n, 高h]，单位米）：
//   1. 乾清门前广场东南斜视全景（检视军机处 12 间正立面与东/南通道）：
//      eye: [-62, 566, 7.5], target: [-86, 590, 3.6]
//   2. 中四间军机处大臣值房近景（检视前出廊、隔扇门、槛窗、檐枋与踏跺）：
//      eye: [-86, 574, 2.2], target: [-86, 588, 2.6]
//   3. 隆宗门内南侧章京值房与井亭斜视（检视 5 间北立面、盝顶井亭与通道净距）：
//      eye: [-76, 555, 6.2], target: [-94, 540, 2.6]
//   4. 西北俯瞰总图（检视与隆宗门、乾清门、北/西宫墙的边界及通道通畅度）：
//      eye: [-55, 535, 38.0], target: [-90, 572, 3.0]
//
// 已核实与估算 / 无法核实项说明：
//   [已核实]
//     - 40605848 平面轮廓 36.76m × 8.34m（方位 -0.23°），面阔十二间（东/中/西各四间），坐北朝南；
//       40605849 平面轮廓 14.46m × 6.48m（方位 -1.54°），面阔五间，坐南朝北；
//       638807768 平面轮廓 5.16m × 4.80m（方位 -2.38°），位于 40605849 东南侧。
//     - 40605848 现存屋面为黄琉璃瓦（经 Wikimedia Commons 实景照片 Jun_Ji_Chu.jpg 与 panoramio(64) 及 OSM 确认；
//       部分网文误称灰瓦，系与雍正初年板屋或圆明园值房混淆），总高低于北侧 8m 宫墙。
//     - 40605848 朱红木柱、红漆隔扇门与槛窗、深出檐彩画檐枋、浅台明散水。
//   [估算项与待视觉复核项]
//     - 各建筑精确标高（40605848 台明 0.56m、柱顶 3.71m、檐口 4.33m、脊顶 6.96m；
//       40605849 台明 0.545m、柱顶 3.30m、檐口 3.84m、脊顶 6.08m；638807768 檐口 3.42m、围脊顶 5.20m）为据 OSM 与清式值房比例估算。
//     - 40605848 东端屋顶：OSM 将东端 8.1m 拆出三角 part 638808977（东侧九卿房 638808974 亦对称拆分），疑似 OSM 3D 制图者尝试单端歇山/半庑殿；
//       据官式值房通脊硬山记载，本模块按单檐黄琉璃瓦硬山顶（东西山墙齐平+排山垂脊+小尺度吻兽）建模，建议视觉核验东端山墙/悬山细节。
//     - 40605848 十二间逐间开门位（按东/中/西四间各开一处四扇隔扇门：第 2、6、10 间，即 0-based 索引 1、5、9，其余九间为槛墙槛窗）
//       及前出廊具体步架深度（1.22m）、檐下彩画纹样、中四间横匾尺寸、北侧背墙窗洞均无公开测绘图纸核实，按清代内廷值房形制估算；背墙按实墙处理。
//     - 40605849 五间章京值房的屋顶细部、前廊步架（0.96m）及南背墙开窗无法核实，按明间开四扇隔扇门、次稍间设槛窗、单檐黄琉璃瓦硬山顶估算。
//     - 638807768 井亭：OSM 标注 roof:shape=pyramidal（四角攒尖），而故宫建筑图录 236530/236499 载明清宫井亭多为“四柱盝顶式，顶中露天洞口”；
//       本模块采用故宫图录形制（四柱黄琉璃瓦盝顶+露天围脊+空心石井盖+三面矮石栏），其攒尖/盝顶差异及石栏形制列为待核实项。

const stone=0xe8e0d1,white=0xf6f2e7,ashlar=0xc5bfb4,curb=0xb2aba0
const red=0x8f2720,wallRed=0xd2978b,wood=0x4b211a,darkWood=0x381c17
const gilt=0xe2ac50,bronze=0x99703f,blue=0x223857,teal=0x215750,colTint=0xd58c79
const B='building',R='roof',W='wall',pi=Math.PI,tau=2*pi

// 从 OSM 多边形顶点提取有向最小外接矩形，确保 +u 对齐东西向、+v 对齐南北向。
function fitOutline(way){
  const raw=Array.isArray(way?.p)
    ?way.p.map(q=>Array.isArray(q)?q:[q.x,q.n]).filter(q=>Number.isFinite(q[0])&&Number.isFinite(q[1]))
    :[]
  const pts=raw.length>1&&Math.hypot(raw[0][0]-raw.at(-1)[0],raw[0][1]-raw.at(-1)[1])<1e-4?raw.slice(0,-1):raw
  if(pts.length<3)return {x:way.x,n:way.n,L:way.w,D:way.d,angle:0}
  let bestEW=0,angEW=null,bestAny=0,angAny=0
  for(let i=0;i<pts.length;i++){
    const a=pts[i],b=pts[(i+1)%pts.length],dx=b[0]-a[0],dn=b[1]-a[1],len=Math.hypot(dx,dn)
    if(len>bestAny){bestAny=len;angAny=Math.atan2(dn,dx)}
    if(Math.abs(dx)>=Math.abs(dn)&&len>bestEW){bestEW=len;angEW=Math.atan2(dn,dx)}
  }
  let ang=angEW??angAny
  if(Math.cos(ang)<0)ang+=pi
  const angle=Math.atan2(Math.sin(ang),Math.cos(ang))
  const c=Math.cos(angle),s=Math.sin(angle)
  let u0=Infinity,u1=-Infinity,v0=Infinity,v1=-Infinity
  for(const [px,pn] of pts){
    const u=px*c+pn*s,v=-px*s+pn*c
    if(u<u0)u0=u;if(u>u1)u1=u;if(v<v0)v0=v;if(v>v1)v1=v
  }
  const uc=(u0+u1)/2,vc=(v0+v1)/2
  return {x:uc*c-vc*s,n:uc*s+vc*c,L:u1-u0,D:v1-v0,angle}
}

function plinth({block},x,n,w,d,h){
  const z0=.085
  block('base',x,n,z0,w,d,h-z0-.12,ashlar,B,2.8)
  block('slab',x,n,h-.12,w+.12,d+.12,.12,white,B,1.2)
}

// 紧凑踏跺（三级石阶+垂带石），进深控制在檐口投影以内，不侵占南侧/北侧通道。
function steps({block,quad},x,frontN,width,run,low,high){
  const count=Math.max(2,Math.round((high-low)/.15)),d=run/count
  for(let i=0;i<count;i++){
    const top=low+(high-low)*(i+1)/count
    const y=frontN-run+(i+.5)*d
    block('base',x,y,low,width,d,top-low,0xe0dad0,B,1.5)
    block('slab',x,y,top-.045,width+.02,d+.02,.045,white,B,1.1)
  }
  const edge=(u,t,r)=>[x+u,frontN-run*(1-t),low+(high-low)*t+r]
  for(const s of signs){
    const u=s*width/2,v=u+s*.19
    quad('slab',[edge(u,0,.09),edge(v,0,.09),edge(v,1,.09),edge(u,1,.09)],white,B,1,2.2)
    quad('base',[[x+v,frontN-run,low],[x+v,frontN,low],edge(v,1,.09),edge(v,0,.09)],stone,B)
    quad('base',[[x+u,frontN-run,low],[x+v,frontN-run,low],edge(v,0,.09),edge(u,0,.09)],stone,B)
  }
}

function column({drum},x,n,z,y,r){
  drum('base',x,n,z,r*1.46,r*1.4,.11,stone,B,12)
  drum('plain',x,n,z+.11,r*1.36,r*1.12,.09,0xbcb2a0,B,12)
  drum('column',x,n,z+.2,r,r*.94,y-z-.2,colTint,B,14)
  drum('cuff',x,n,y-.065,r*.955,r*1.03,r*2.4,0xffefd9,B,14)
}

// 隔扇门（四扇）与槛墙槛窗（四扇+横披），严格区分门框、槛墙、格子棂心与鎏金压条层次。
function bayScreen({quad,block},pt,l,r,b,z,h,isDoor,sillH){
  const panel=(mat,x,X,y,Y,v,col=0xffffff,u=1)=>quad(mat,
    [pt(x,b+v,y),pt(X,b+v,y),pt(X,b+v,Y),pt(x,b+v,Y)],col,B,u)
  const transomY=z+h*.82
  panel('plain',l,r,z,z+h,-.02,wood)
  const foot=isDoor?z+.09:z+sillH
  if(isDoor){
    // 木门槛与石门枕
    const [mx,mn]=pt((l+r)/2,b+.05,z)
    block('plain',mx,mn,z,r-l,.14,.11,wood,B)
    for(const s of signs){
      const [px,pn]=pt(s<0?l+.1:r-.1,b+.16,z)
      block('base',px,pn,z,.18,.26,.22,stone,B)
    }
  }else{
    // 砖石下碱 + 红墙槛墙 + 风槛木窗台（保持与 palaceSurface.wall 相同的抹灰贴图比例）
    const split=z+sillH*.44
    panel('base',l,r,z,split,.055,ashlar,Math.max(1,Math.round((r-l)/1.4)))
    quad('plaster',[pt(l,b+.052,split),pt(r,b+.052,split),pt(r,b+.052,foot-.08),pt(l,b+.052,foot-.08)],
      wallRed,B,(r-l)/26,(foot-.08-split)/13.6)
    panel('plain',l,r,foot-.09,foot+.025,.12,red)
    panel('plain',l,r,foot+.025,foot+.045,.125,gilt)
  }
  const w=(r-l)/4
  for(let i=0;i<4;i++){
    const a=l+i*w,A=a+w
    const skirtTop=foot+(transomY-foot)*(isDoor?.33:.12)
    panel('door',a,A,foot,transomY,.036)
    panel('lattice',a+.065,A-.065,skirtTop,transomY-.09,.072)
    for(const t of [a+.035,A-.035]){
      panel('plain',t-.03,t+.03,foot,transomY,.104,red)
      panel('plain',t-.008,t+.008,foot+.05,transomY-.04,.11,gilt)
    }
    for(const y of [skirtTop,transomY-.085])panel('plain',a+.05,A-.05,y-.022,y,.098,gilt)
    if(isDoor){
      panel('plain',a+.065,A-.065,foot+.1,skirtTop-.1,.086,red)
      panel('bronze',a+w*.22,A-w*.22,foot+.15,skirtTop-.16,.092,0xd3a261)
    }
    // 上部横披窗
    panel('lattice',a+.05,A-.05,transomY+.075,z+h-.065,.074)
  }
  // 中槛横枋与两旁抱框
  panel('plain',l,r,transomY-.04,transomY+.065,.115,red)
  panel('plain',l,r,transomY-.005,transomY+.02,.12,gilt)
  for(const x of [l+.04,r-.04])panel('plain',x-.04,x+.04,z,z+h,.11,red)
}

// 值房檐枋与简化斗栱垫板（小式官房规制：蓝绿旋子彩画檐枋+雀替，不施大殿重重踩栱）。
function eaveBeam(shop,pt,l,r,b,y,h,spandrels=true){
  const {quad,block}=shop
  const panel=(mat,L,U,off,v,H,col=0xffffff,u=1)=>quad(mat,
    [pt(L,b+off,y+v),pt(U,b+off,y+v),pt(U,b+off,y+v+H),pt(L,b+off,y+v+H)],col,B,u)
  panel('tieLower',l,r,.075,0,h*.34)
  panel('tie',l,r,.1,h*.34,h*.36)
  panel('dougong',l,r,.02,h*.7,h*.3,0xebd8be,1.5)
  panel('plain',l,r,.125,h*.34,.028,gilt)
  if(!spandrels)return
  for(const s of signs){
    const start=s<0?l:r,span=(r-l)*.19
    const q=(t,z)=>pt(start-s*t*span,b+.105,y+h*z)
    quad('spandrel',[q(0,-.34),q(.48,-.19),q(1,0),q(0,0)],0xffe7b8,B)
  }
  const nPads=Math.max(2,Math.round((r-l)/1.25))
  for(let i=0;i<nPads;i++){
    const u=l+(r-l)*(i+.5)/nPads
    const [x,n]=pt(u,b+.16,y+h*.72)
    block('plain',x,n,y+h*.72,.24,.24,h*.14,i%2?teal:blue,B)
    panel('cuff',u-.09,u+.09,.285,h*.72,h*.13,0xefdbb5)
  }
}

// 军机处中四间明间小木匾（形制与具体尺寸为估算项）。
function lintelPlaque({block},x,n,z,w,h){
  block('plain',x,n,z,w,.07,h,red,B)
  block('plain',x,n-.032,z+.05,w-.1,.04,h-.1,gilt,B)
  block('plain',x,n-.046,z+.075,w-.15,.03,h-.15,0x242f66,B)
}

// 单檐黄琉璃瓦硬山顶：前后两坡按清式举折曲线铺设半圆筒瓦肋、檐口勾头滴水、飞椽望板、
// 东西山墙沿屋面曲率密闭封顶、排山垂脊与缩尺吻兽（走兽仅用于主房 40605848）。
function yingshanRoof(shop,w,d,eave,rise,opts){
  const {wallFront,wallRear,colTop,chiwenScale,vergeBeasts=false}=opts
  const {grid,quad,face,block}=shop
  const roof=shop.profiles?.chiwen&&shop.profiles?.figures?roofKit(shop,chiwenScale):shop
  const steps=8,halfW=w/2,halfD=d/2
  const elev=t=>eave+rise*(.52*t+.48*t*t)
  const tileHalfW=halfW-.14
  const tileCount=Math.max(8,Math.round(tileHalfW*2/.356))
  const pitch=tileHalfW*2/tileCount

  for(const side of [0,2]){
    const pt=plane(0,0,side)
    const rows=[]
    for(let j=0;j<=steps;j++){
      const t=j/steps,v=halfD*(1-t),z=elev(t),len=Math.hypot(halfD-v,z-eave)
      const row=[]
      for(let i=0;i<=tileCount*5;i++){
        const u=-tileHalfW+(Math.floor(i/5)+[0,.253,.397,.603,.747][i%5])*pitch
        const phase=(u+tileHalfW)/pitch
        const lift=.07*Math.max(0,-Math.cos(tau*phase))**.5
        row.push([pt(u,v,z+lift),phase/8,len/1.67+.04*Math.sin(phase*1.56)])
      }
      rows.push(row)
    }
    grid('glaze',rows)

    // 檐底望板与椽头封闭（从檐口回收到檐墙/梁线，避免仰视漏空）
    const innerV=side===0?Math.min(halfD-.2,Math.abs(wallFront)):Math.min(halfD-.2,Math.abs(wallRear))
    const tIn=Math.max(.12,1-innerV/halfD)
    const zIn=elev(tIn)-.2
    const rimL=pt(-halfW,halfD,eave),rimR=pt(halfW,halfD,eave)
    const botL=pt(-halfW,halfD,eave-.19),botR=pt(halfW,halfD,eave-.19)
    const backL=pt(-halfW,innerV,zIn),backR=pt(halfW,innerV,zIn)
    quad('plain',[botL,botR,rimR,rimL],0x7b3824,R)
    quad('rafter',[backL,backR,botR,botL],0xb79877,R,Math.max(4,Math.round(tileCount/3)),1)

    // 檐口圆形瓦当（勾头）与飞椽端头
    for(let i=0;i<tileCount;i++){
      const u=(i+.5)*pitch-tileHalfW
      const cap=(a,b,y)=>pt(u+Math.sin(a)*.088,halfD+b,eave+y+Math.cos(a)*.086)
      const ctr=cap(0,.095,-.086)
      for(let j=0;j<8;j++){
        const a=j*tau/8,b=(j+1)*tau/8
        const tex=q=>[.5+.49*Math.sin(q),.5+.49*Math.cos(q)]
        face('endTile',[ctr,cap(a,.095,0),cap(b,.095,0)],0xffffff,R,[[.5,.5],tex(a),tex(b)])
        if(j<2||j>=6)quad('plain',[cap(a,.094,0),cap(b,.094,0),cap(b,-.2,.045),cap(a,-.2,.045)],0xe0a652,R)
      }
      const pk=(du,b,z)=>pt(u+du,halfD+b,eave+z)
      quad('rafterEnd',[pk(-.064,0,-.3),pk(.064,0,-.3),pk(.064,0,-.17),pk(-.064,0,-.17)])
      quad('rafter',[pk(-.064,-.68,-.44),pk(.064,-.68,-.44),pk(.064,0,-.3),pk(-.064,0,-.3)])
    }
  }

  // 正脊与两端缩尺吻兽（使用 palaceCining.roofKit）
  const ridgeZ=eave+rise
  const ridgeH=Math.max(.3,.42*Math.min(1,d/8.2))
  const ridgeLen=w-.44
  block('ridge',0,0,ridgeZ-.08,ridgeLen,.42,ridgeH,0xffefd6,R,3.2)
  block('plain',0,0,ridgeZ+ridgeH-.1,ridgeLen+.08,.48,.09,0xf0b957,R)
  if(roof.profiles?.chiwen){
    const size=2.35
    for(const k of signs){
      roof.figure('chiwen',roof.profiles.chiwen,
        (u,v,r)=>[k*(ridgeLen/2-.18+(u-.53)*size*.92),r*size*.23,ridgeZ-.03+v*size])
    }
  }

  // 东西山墙山尖封堵、博风板与排山垂脊
  const gableOut=halfW-.04,gableIn=halfW-.52,vergeX=halfW-.19
  for(const k of signs){
    const xOut=k*gableOut,xIn=k*gableIn
    // 山尖曲面分条密封（严格沿 elev(t) 闭合，从 colTop 至屋脊）
    const nMin=Math.max(-halfD,wallFront-.16),nMax=Math.min(halfD,wallRear+.12)
    const segs=12
    for(let i=0;i<segs;i++){
      const n0=nMin+(nMax-nMin)*i/segs,n1=nMin+(nMax-nMin)*(i+1)/segs
      const t0=1-Math.abs(n0)/halfD,t1=1-Math.abs(n1)/halfD
      const z0=elev(t0)-.04,z1=elev(t1)-.04
      // 外山面（红抹灰）与内背面
      quad('plaster',[[xOut,n0,colTop],[xOut,n1,colTop],[xOut,n1,z1],[xOut,n0,z0]],wallRed,W,(n1-n0)/26,(Math.max(z0,z1)-colTop)/13.6)
      quad('plain',[[xIn,n1,colTop],[xIn,n0,colTop],[xIn,n0,z0],[xIn,n1,z1]],wood,B)
      quad('plain',[[xIn,n0,z0],[xOut,n0,z0],[xOut,n1,z1],[xIn,n1,z1]],0x7a3a26,R)
    }
    // 檐口悬挑处的博风板与山花挡板
    for(const dir of signs){
      const rib=[]
      for(let j=0;j<=steps;j++){
        const t=j/steps,nv=dir*halfD*(1-t),zv=elev(t)
        const r=.135
        rib.push([[-r,-.02],[-r,.09],[-r*.68,r+.06],[0,r+.11],[r*.68,r+.06],[r,.09],[r,-.02]]
          .map(([px,pz],m)=>[[k*vergeX+px,nv,zv+pz],t*halfD/1.4,m/6]))
        if(j<steps){
          const t2=(j+1)/steps,nv2=dir*halfD*(1-t2),zv2=elev(t2)
          // 博风木板（紧贴垂脊外侧下垂 0.24m）
          quad('plain',[[xOut,nv,zv-.24],[xOut,nv2,zv2-.24],[xOut,nv2,zv2+.02],[xOut,nv,zv+.02]],0x6e3223,R)
          quad('plain',[[xOut,nv,zv+.02],[xOut,nv2,zv2+.02],[k*(gableOut+.05),nv2,zv2+.07],[k*(gableOut+.05),nv,zv+.07]],0xdf9e42,R)
        }
      }
      grid('ridge',rib)
      // 垂脊下端小兽头 / 走兽（仅主房 40605848 置 1 仙人 + 3 小走兽，呼应故宫黄琉璃硬山规制）
      if(vergeBeasts&&roof.profiles?.figures){
        const indices=[11,10,9,8]
        const slopeLen=Math.hypot(halfD,rise)
        indices.forEach((idx,m)=>{
          const {profile,ratio}=roof.profiles.figures[idx]
          const dist=.28+m*.26,scale=.22*(idx===11?.92:1)
          shop.figure('guardians',profile,(u,v,a)=>{
            const s=Math.max(0,Math.min(1,(dist-(u-.5)*scale*ratio)/slopeLen))
            return [k*vergeX+a*scale*.2,dir*halfD*(1-s),elev(s)+.22+v*scale]
          },idx/12,1/12)
        })
      }else{
        block('plain',k*vergeX,dir*(halfD-.12),eave+.14,.22,.22,.19,0xe6ae4c,R)
      }
    }
  }
}

// 通用清式值房生成器：支持 12 间军机处值房与 5 间军机章京值房，均采用前出廊 + 墀头 + 单檐黄琉璃瓦硬山顶。
function buildDutyRange(shop,outline,cfg){
  const {bays,doorBays,faceNorth=false,plinthH,colTop,eave,rise,veranda,colR,
         chiwenScale,vergeBeasts=false,unitDividers=[],plaqueBay=-1}=cfg
  const s=frame(shop,outline.x,outline.n,outline.angle+(faceNorth?pi:0))
  const {block,quad}=s
  // 留出 0.06m/0.16m 瓦当勾头与博风板余量，使完整模型（含勾头）严格落在测绘外轮廓内。
  const L=outline.L-.06,D=outline.D-.16

  // 台明与散水（严格控制在屋檐投影内，确保东侧与南侧通道完全通畅）
  const rearOverhang=.46,frontOverhang=Math.min(.76,D*.095)
  const plinthW=L-.12,plinthD=D-rearOverhang-frontOverhang
  const rearN=D/2-rearOverhang,frontPlinthN=rearN-plinthD
  const plinthCenterN=(rearN+frontPlinthN)/2
  // 散水石台（高于地面 0.035m，外扩不超过测绘轮廓线）
  block('base',0,plinthCenterN-.04,.092,Math.min(outline.L-.04,plinthW+.36),Math.min(outline.D-.06,plinthD+.44),.04,curb,B,1.8)
  plinth(s,0,plinthCenterN,plinthW,plinthD,plinthH)

  const wallFront=frontPlinthN+.22   // 前檐柱中心线（负值，朝前）
  const screenN=wallFront+veranda    // 退进前廊后的隔扇门窗/槛墙立面
  const wallRear=rearN-.18           // 后檐实墙外皮（正值，紧贴宫墙一侧）
  const bodyCenterN=(screenN+wallRear)/2
  const bodyD=wallRear-screenN
  const gableOuter=L/2-.04
  const gableThick=.48
  const gableCenterX=gableOuter-gableThick/2
  const clearSpan=2*(gableOuter-gableThick)
  const bayW=clearSpan/bays

  // 封闭建筑内核（防止门窗细缝透光，不建室内）
  block('plain',0,bodyCenterN,plinthH,clearSpan-.06,bodyD-.08,colTop-plinthH+.08,darkWood,B)

  // 后檐实墙（砖石下碱 + 红抹灰墙体）
  const baseH=Math.min(.72,(colTop-plinthH)*.23)
  block('base',0,wallRear-.16,plinthH,L-.18,.34,baseH,ashlar,B,3.0)
  block('plaster',0,wallRear-.16,plinthH+baseH,L-.22,.32,colTop-plinthH-baseH,wallRed,W)

  // 东西山墙及前伸墀头（与前檐柱齐平，顶部带砖雕盘头与线脚）
  const gableSpanD=wallRear-(wallFront-.16)
  const gableMidN=(wallRear+wallFront-.16)/2
  for(const k of signs){
    const gx=k*gableCenterX
    block('base',gx,gableMidN,plinthH,gableThick+.04,gableSpanD+.04,baseH,ashlar,B,2.4)
    block('plaster',gx,gableMidN,plinthH+baseH,gableThick,gableSpanD,colTop-plinthH-baseH,wallRed,W)
    // 墀头上部盘头檐口线脚
    block('base',gx,wallFront-.06,colTop-.18,gableThick+.1,.52,.18,stone,B,1.2)
    block('plain',gx,wallFront-.08,colTop-.02,gableThick+.14,.56,.06,0xd6c8b2,B)
  }

  // 前檐柱网、廊顶望板、廊间穿插枋与各间门窗
  const ptFront=plane(0,0,0),ptRear=plane(0,0,2)
  const sillH=(colTop-plinthH)*.31
  const tFront=Math.max(.12,1-Math.abs(wallFront)/(D/2))
  const soffitFront=eave+rise*(.52*tFront+.48*tFront*tFront)-.16
  const eaveH=Math.max(eave-colTop,soffitFront-colTop)
  const doorSet=new Set(doorBays)
  const divSet=new Set(unitDividers)

  // 廊顶天花与上檐密闭垫板（上延至椽底 soffitFront，消除梁顶与坡屋面间漏缝）
  quad('tie',polygon(0,(wallFront+screenN)/2,clearSpan,veranda).map(p=>[...p,colTop+.02]),0x8a795d,B,bays,2)
  block('plain',0,(wallFront+wallRear)/2,colTop,L-.26,wallRear-wallFront-.08,eaveH,0x3d201a,B)

  for(let i=0;i<=bays;i++){
    const cx=-clearSpan/2+i*bayW
    // 端柱半嵌入东西墀头山墙内侧，其余为独立明柱
    const colX=i===0?cx+colR*.55:i===bays?cx-colR*.55:cx
    column(s,colX,wallFront,plinthH,colTop,colR)
    // 廊内金柱（贴墙半柱）与穿插枋
    if(i>0&&i<bays){
      column(s,cx,screenN-.05,plinthH,colTop,colR*.82)
      block('tie',cx,(wallFront+screenN)/2,colTop-.36,.16,veranda,.24,0xebd4b2,B)
    }
    // 东/中/西四间分界隔墙墩（仅设于前廊内侧，体现 4+4+4 分户格局）
    if(divSet.has(i)){
      block('plaster',cx,(screenN+wallFront)/2+.22,plinthH,.24,veranda*.55,colTop-plinthH,wallRed,W)
    }
    if(i===bays)continue
    const l=cx+(i===0?colR*1.1:.1),r=cx+bayW-(i===bays-1?colR*1.1:.1)
    const isDoor=doorSet.has(i)
    bayScreen(s,ptFront,l,r,-screenN,plinthH,colTop-plinthH,isDoor,sillH)
    eaveBeam(s,ptFront,cx,cx+bayW,-wallFront,colTop,eaveH-.04,true)
    eaveBeam(s,ptRear,-(cx+bayW),-cx,wallRear,colTop,eaveH-.04,false)
    if(isDoor){
      // 踏跺严格停在测绘檐口投影线内，零侵入南侧/北侧通道
      const maxRun=Math.max(.42,Math.min(.72,outline.D/2+frontPlinthN-.06))
      steps(s,(l+r)/2,frontPlinthN,Math.min(2.35,bayW*.78),maxRun,.095,plinthH)
    }
    if(i===plaqueBay){
      lintelPlaque(s,(l+r)/2,wallFront-.15,colTop-.42,1.06,.48)
    }
  }

  // 屋顶（单檐黄琉璃瓦硬山顶）
  yingshanRoof(s,L,D,eave,rise,{wallFront,wallRear,colTop,chiwenScale,vergeBeasts})
}

// 隆宗门内井亭 (638807768)：据故宫博物院图录 236530/236499 建为四柱黄琉璃瓦盝顶式，
// 顶心露天洞口与石井口上下垂直相对，配白石低栏与空心石井盖。
function buildWellPavilion(shop,outline){
  const s=frame(shop,outline.x,outline.n,outline.angle)
  const {block,drum,quad,face}=s
  // 预留 0.18m 勾头滴水余量，确保与北侧 40605849 屋檐及西侧矮墙保持清晰净距
  const L=outline.L-.18,D=outline.D-.18
  const plinthH=.46,colTop=2.94,eave=3.4,rise=1.52
  const baseW=L-1.12,baseD=D-1.06
  const colX=baseW/2-.42,colN=baseD/2-.4

  // 方形台基与北侧紧凑石阶（保持在屋檐投影内，不碰北侧 40605849 及东侧通道）
  plinth(s,0,0,baseW,baseD,plinthH)
  const stepRun=Math.min(.48,D/2-baseD/2-.04)
  // 踏跺置于北侧 (+n)，使用局部旋转 pi 复用法向朝外
  steps(frame(s,0,0,pi),0,-baseD/2,1.42,stepRun,.095,plinthH)

  // 中央石井台、石井圈与空心圆柱形井盖
  drum('slab',0,0,plinthH,.88,.84,.11,white,B,8)
  drum('panel',0,0,plinthH+.11,.56,.52,.52,stone,B,16)
  drum('slab',0,0,plinthH+.63,.55,.55,.07,white,B,16)
  drum('plain',0,0,plinthH+.64,.33,.33,.07,0x161412,B,16)
  // 空心石井盖外环（十二段环形体，留出中心透光井眼）
  for(let i=0;i<12;i++){
    const a=i*tau/12,b=(i+1)*tau/12
    const r0=.24,r1=.44,z0=plinthH+.7,z1=plinthH+.8
    const p=(r,t,z)=>[r*Math.cos(t),r*Math.sin(t),z]
    quad('slab',[p(r1,a,z0),p(r1,b,z0),p(r1,b,z1),p(r1,a,z1)],white,B)
    quad('slab',[p(r0,b,z0),p(r0,a,z0),p(r0,a,z1),p(r0,b,z1)],stone,B)
    quad('slab',[p(r0,a,z1),p(r1,a,z1),p(r1,b,z1),p(r0,b,z1)],white,B)
  }

  // 四角朱红檐柱
  for(const sx of signs)for(const sn of signs)column(s,sx*colX,sn*colN,plinthH,colTop,.145)

  // 西、南、东三面低矮白石雕栏（北面敞开供汲水通行）
  const railH=.78
  const railSeg=(x1,n1,x2,n2)=>{
    const cx=(x1+x2)/2,cn=(n1+n2)/2,len=Math.hypot(x2-x1,n2-n1)
    const ang=Math.atan2(n2-n1,x2-x1)
    const r=frame(s,cx,cn,ang)
    r.block('base',0,0,plinthH,len,.16,.12,stone,B,1.2)
    r.block('panel',0,0,plinthH+.12,len-.18,.11,railH-.22,white,B,1.2)
    r.block('slab',0,0,plinthH+railH-.1,len,.16,.1,white,B,1.2)
    for(const t of [-.25,.25]){
      r.block('panel',t*len,0,plinthH,.16,.16,railH+.04,white,B)
      r.drum('post',t*len,0,plinthH+railH+.04,.085,.065,.18,stone,B,8)
    }
  }
  railSeg(-colX,-colN,colX,-colN)   // 南
  railSeg(-colX,-colN,-colX,colN)   // 西
  railSeg(colX,-colN,colX,colN)     // 东

  // 四周彩画额枋、雀替、檐枋与实木背枋（围合四周而保持中央井口天井敞开）
  const eaveH=eave-colTop
  for(const k of signs){
    block('plain',0,k*colN,colTop,colX*2+.28,.24,eaveH-.06,0x3d201a,B)
    block('plain',k*colX,0,colTop,.24,colN*2+.28,eaveH-.06,0x3d201a,B)
  }
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side),span=side%2?colN*2:colX*2,dist=side%2?colX:colN
    eaveBeam(s,pt,-span/2,span/2,dist,colTop,eaveH-.04,true)
  }

  // 四坡黄琉璃瓦盝顶（调用 palaceRoofs.palaceRoof 裾坡模式形成真实中心露天洞口）
  const openW=1.48,openD=1.36
  palaceRoof(s,0,0,L,D,eave,rise,openW,openD,0)

  // 亭顶内部四坡木望板天井框与露天洞口内壁框（封闭柱顶至顶心洞口之间，确保仰视合理）
  const topZ=eave+rise
  const innerEave=eave-.08,innerTop=topZ-.14
  for(let side=0;side<4;side++){
    const pt=plane(0,0,side)
    const w0=side%2?colN:colX,d0=side%2?colX:colN
    const w1=(side%2?openD:openW)/2,d1=(side%2?openW:openD)/2
    quad('tie',[pt(-w0,d0,innerEave),pt(w0,d0,innerEave),pt(w1,d1,innerTop),pt(-w1,d1,innerTop)],0x8d7b5f,B,2,1)
    quad('plain',[pt(-w1,d1,innerTop),pt(w1,d1,innerTop),pt(w1,d1,topZ),pt(-w1,d1,topZ)],wood,R)
    // 檐口圆形勾头瓦当（沿 palaceRoof 翼角起翘曲线排布）
    const halfSpan=(side%2?D:L)/2,halfDepth=(side%2?L:D)/2
    const cnt=Math.max(8,Math.round(halfSpan*2/.36)),pitch=halfSpan*2/cnt
    const cornerLift=Math.min(1.1,D*.042)
    for(let i=0;i<cnt;i++){
      const u=(i+.5)*pitch-halfSpan,c0=Math.min(1,Math.abs(u)/halfSpan)
      const z0=eave+cornerLift*c0**7
      const cap=(a,b,y)=>pt(u+Math.sin(a)*.074,halfDepth+b,z0+y+Math.cos(a)*.072)
      const ctr=cap(0,.078,-.072)
      for(let j=0;j<8;j++){
        const a=j*tau/8,b=(j+1)*tau/8
        const tex=q=>[.5+.49*Math.sin(q),.5+.49*Math.cos(q)]
        face('endTile',[ctr,cap(a,.078,0),cap(b,.078,0)],0xffffff,R,[[.5,.5],tex(a),tex(b)])
      }
      const pk=(du,z)=>pt(u+du,halfDepth,z0+z)
      quad('rafterEnd',[pk(-.055,-.24),pk(.055,-.24),pk(.055,-.13),pk(-.055,-.13)])
    }
  }

  // 盝顶顶口四周黄琉璃围脊与四角合角吻
  const rw=.22,rh=.25
  for(const k of signs){
    block('ridge',0,k*(openD/2+rw*.35),topZ-.06,openW+rw*1.5,rw,rh,0xffefd6,R,1.6)
    block('plain',0,k*(openD/2+rw*.35),topZ+rh-.07,openW+rw*1.6,rw+.04,.055,0xf0b957,R)
    block('ridge',k*(openW/2+rw*.35),0,topZ-.06,rw,openD+rw*.4,rh,0xffefd6,R,1.6)
    block('plain',k*(openW/2+rw*.35),0,topZ+rh-.07,rw+.04,openD+rw*.5,.055,0xf0b957,R)
  }
  for(const sx of signs)for(const sn of signs){
    block('plain',sx*(openW/2+rw*.38),sn*(openD/2+rw*.38),topZ+rh-.04,.24,.24,.18,0xe6ae4c,R)
  }
}

// 军机章京值房南侧矮墙 (638807563)：红抹灰砖墙 + 灰石下碱 + 黄琉璃瓦顶压檐。
function buildYardWall(shop,way){
  const pts=Array.isArray(way?.p)
    ?way.p.map(q=>Array.isArray(q)?q:[q.x,q.n]).filter(q=>Number.isFinite(q[0])&&Number.isFinite(q[1]))
    :[]
  if(pts.length<2)return
  const h=1.96,thick=.42
  for(let i=0;i<pts.length-1;i++){
    const [x1,n1]=pts[i],[x2,n2]=pts[i+1],len=Math.hypot(x2-x1,n2-n1)
    if(len<.2)continue
    const w=frame(shop,(x1+x2)/2,(n1+n2)/2,Math.atan2(n2-n1,x2-x1))
    w.block('base',0,0,.085,len+.1,thick+.04,.42,ashlar,W,2.0)
    w.block('plaster',0,0,.505,len+.06,thick,h-.505,wallRed,W)
    w.block('plain',0,0,h-.05,len+.1,thick+.1,.06,0x7d3a27,R)
    for(const k of signs){
      w.quad('glaze',[[-len/2-.04,k*.31,h],[len/2+.04,k*.31,h],[len/2+.04,0,h+.22],[-len/2-.04,0,h+.22]],0xffffff,R,len/2.2,.55)
    }
    w.block('ridge',0,0,h+.18,len+.12,.14,.12,0xffefd6,R,2.0)
  }
}

export function buildJunji(shop,ways){
  const built=[]
  if(!shop||!ways||typeof ways.get!=='function')return built

  // 1. 军机处值房 (40605848)：隆宗门内北侧十二间庐房，坐北朝南
  const main=ways.get(40605848)
  if(main){
    buildDutyRange(shop,fitOutline(main),{
      bays:12,
      doorBays:[1,5,9],        // 西四间、中四间、东四间各设一处四扇隔扇门
      unitDividers:[4,8],      // 4+4+4 分户隔墩
      plaqueBay:5,             // 中四间（军机处大臣值房）门额小匾
      faceNorth:false,
      plinthH:.56,
      colTop:3.71,
      eave:4.33,
      rise:2.25,
      veranda:1.22,
      colR:.16,
      chiwenScale:.3,
      vergeBeasts:true
    })
    built.push(40605848)
    for(const partId of [638808979,638808978,638808977]){
      if(ways.has(partId))built.push(partId)
    }
  }

  // 2. 军机章京值房 / 南屋 (40605849)：隆宗门内南侧五间周庐，坐南朝北
  const clerks=ways.get(40605849)
  if(clerks){
    buildDutyRange(shop,fitOutline(clerks),{
      bays:5,
      doorBays:[2],            // 明间设四扇隔扇门，两次间与两梢间设槛窗
      faceNorth:true,
      plinthH:.545,
      colTop:3.3,
      eave:3.84,
      rise:1.92,
      veranda:.96,
      colR:.145,
      chiwenScale:.24,
      vergeBeasts:false
    })
    built.push(40605849)
  }

  // 3. 隆宗门内井亭 (638807768)：章京值房东侧四柱黄琉璃瓦盝顶井亭
  const well=ways.get(638807768)
  if(well){
    buildWellPavilion(shop,fitOutline(well))
    built.push(638807768)
  }

  // 4. 军机章京值房南侧院墙 (638807563)：仅当 ways 含该编号时建模
  const yardWall=ways.get(638807563)
  if(yardWall){
    buildYardWall(shop,yardWall)
    built.push(638807563)
  }

  return built
}
