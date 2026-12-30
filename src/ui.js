import {evidence} from './references.js'
import {geo,palette} from './geometry.js'
import {refinement} from './refine.js'

export const sites={
  palace:['故宫博物院','东城区','中轴线',116.39088,39.91545,630,-24,37,9],
  taihe:['太和殿','东城区','故宫外朝',116.39081,39.9158,98,8,12,17],
  zhonghe:['中和殿与三台','东城区','故宫外朝',116.39079064,39.91647581,77,-61,33,13],
  baoheNorth:['保和殿北阶','东城区','故宫外朝',116.39073,39.917224,99,156,30,7],
  qianqingWay:['乾清门御路','东城区','故宫内廷',116.39068695,39.9181835,72,-58,32,3],
  jiaotai:['交泰殿','东城区','故宫内廷',116.39064545,39.9190823,63,74,26,8],
  kunning:['坤宁宫','东城区','故宫内廷',116.39064185,39.9193711,77,-33,33,9],
  wuying:['武英殿','东城区','故宫外朝西路',116.3883346,39.9140259,50,11,14,7],
  wuyingGate:['武英门','东城区','故宫外朝西路',116.38834175,39.91357385,44,6,12,5],
  jingsi:['武英殿与敬思殿','东城区','故宫外朝西路',116.3883296,39.9141519,101,-37,47,5],
  wenyuan:['文渊阁','东城区','故宫外朝东路',116.3930515,39.91476345,55,-37,24,7.6],
  cining:['慈宁宫','东城区','故宫内廷西路',116.38812965,39.91766405,46,3,9,7.5],
  ciningGate:['慈宁门','东城区','故宫内廷西路',116.38814955,39.91722315,35,6,9,5],
  shoukang:['寿康宫','东城区','故宫内廷西路',116.3873333,39.91787845,36,3,9,5.9],
  shoukangCourt:['寿康宫院落','东城区','故宫内廷西路',116.3873333,39.91787845,88,-22,40,4],
  yangxin:['养心殿','东城区','故宫内廷西路',116.389426,39.91832,65,38,28,4],
  yangxinFront:['养心殿前庭','东城区','故宫内廷西路',116.389426,39.918285,15,1,3,4.3],
  xianruo:['咸若馆','东城区','慈宁宫花园',116.3877457,39.9167797,36,5,11,6],
  xianruoGarden:['慈宁宫花园','东城区','故宫内廷西路',116.387756,39.916416,124,17,58,4],
  westRanges:['永康右门外西群房','东城区','慈宁宫花园西侧',116.387242,39.916254,102,29,52,2.5],
  westLane:['西侧夹道','东城区','慈宁宫花园西侧',116.387245,39.916502,36,4,27,3.3],
  yude:['浴德堂','东城区','武英殿西北',116.387982,39.914278,33,-39,47,3.6],
  yudeFront:['浴德堂前院','东城区','武英殿西北',116.3880158,39.91421885,18,5,10,3.6],
  hengshou:['恒寿斋','东城区','武英殿东北',116.3886271,39.9144081,19,2,12,3.6],
  neiwu:['内务府院落','东城区','故宫外朝西路',116.38890936,39.91534637,82,51,48,3.8],
  ningdao:['凝道殿','东城区','武英殿东配殿',116.38866775,39.91377317,31,-80,14,4.8],
  huanzhang:['焕章殿','东城区','武英殿西配殿',116.387985,39.91375153,32,81,15,4.8],
  junji:['军机处值房','东城区','乾清门广场',116.38969205,39.9176555,42,18,11,3.5],
  youyi:['右翼门','东城区','太和殿广场西庑',116.38952975,39.91538429,51,76,13,6.8],
  zuoyi:['左翼门','东城区','太和殿广场东庑',116.39209384,39.91545279,50,-73,13,6.8],
  zhongyou:['中右门','东城区','故宫外朝西路',116.3898843,39.91576333,50,16,15,7.8],
  houyou:['后右门','东城区','故宫外朝西路',116.38983235,39.91697504,56,24,22,7.8],
  zhongzuo:['中左门','东城区','故宫外朝东路',116.39171889,39.91580858,50,-13,15,7.8],
  houzuo:['后左门','东城区','故宫外朝东路',116.3916531,39.91703053,56,-19,22,7.8],
  kitchens:['膳房与南库','东城区','养心殿南侧',116.389446,39.917817,92,-158,58,3.5],
  kitchenNorth:['膳房北檐','东城区','养心殿南侧',116.389444,39.917849,12,180,4,2.62],
  nanku:['南库','东城区','养心殿南侧',116.3896648,39.917768,41,-18,54,3.2],
  westCourts:['寿三宫','东城区','故宫内廷西路',116.388227,39.918305,70,-9,44,4],
  threeCourts:['西三所','东城区','故宫内廷西路',116.388695,39.918,92,61,37,4],
  maoqin:['懋勤殿','东城区','乾清宫西侧',116.39005571,39.9184378,62,74,29,4.5],
  fengcai:['凤彩门','东城区','乾清宫西侧',116.3900465,39.9187005,12.1,-91,7,4.2],
  yuehua:['月华门','东城区','乾清宫西侧',116.3900829,39.91812076,31,69,13,5],
  rijing:['日精门','东城区','乾清宫东侧',116.39132408,39.91816014,31,-68,13,5],
  nanShufang:['南书房','东城区','乾清门西侧',116.3902492,39.91790421,43,138,30,4.5],
  shangShufang:['上书房','东城区','乾清门东侧',116.39116321,39.9179331,43,-138,30,4.5],
  fanglue:['武英殿北区','东城区','方略馆旧址一带',116.3883108,39.9146657,83,-8,65,3],
  westOffices:['西路排屋','东城区','武英殿西侧',116.3873844,39.91432595,72,-32,46,3],
  westBend:['西岸转角','东城区','内金水河西岸',116.3871696,39.9146404,46,40,46,2.7],
  baoyun:['宝蕴楼','东城区','武英殿西侧',116.387405,39.913866,53,17,40,5.6],
  baoyunFront:['宝蕴楼北楼','东城区','咸安门内',116.387393,39.913886,34.8,2,17,6.5],
  xianan:['咸安门','东城区','宝蕴楼南侧',116.387402,39.913634,32,-17,12,4.9],
  zhendu:['贞度门','东城区','太和门西侧',116.3901546,39.913951,54,17,21,7.8],
  zhaode:['昭德门','东城区','太和门东侧',116.3916367,39.91398313,54,-17,21,7.8],
  hongyi:['弘义阁','东城区','太和殿广场西庑',116.389588,39.914862,79,68,14,10.8],
  tiren:['体仁阁','东城区','太和殿广场东庑',116.392112,39.914939,78,-65,15,10.8],
  longzong:['隆宗门','东城区','乾清门广场西侧',116.389447,39.917422,44,85,10,5.9],
  jingyun:['景运门','东城区','乾清门广场东侧',116.391974,39.917498,44,-80,11,5.9],
  dafotang:['大佛堂','东城区','慈宁宫后院',116.3881143,39.9179943,21,1,3,5],
  dafotangCourt:['大佛堂院落','东城区','慈宁宫后院',116.3881143,39.9179943,58,16,49,6],
  xihua:['西华门','东城区','故宫西侧',116.38671366,39.91342963,70,-88,7,12.9],
  donghua:['东华门','东城区','故宫东侧',116.3952017,39.9136996,73,99,10,12.9],
  donghuaRamp:['东华门马道','东城区','故宫东侧',116.3952017,39.9136996,99,-57,34,9],
  xishiku:['西什库天主堂','西城区','西什库大街',116.37255556,39.92362723,67,-18,13,12],
  archive:['皇史宬大殿','东城区','南池子大街',116.3976658,39.9085528,63,-12,17,6.5],
  dacheng:['孔庙大成殿','东城区','国子监街',116.4083098,39.9455142,63,8,17,9.5],
  duanmen:['端门','东城区','中轴线',116.391135,39.90893,102,2.2,4.5,14],
  meridian:['午门','东城区','故宫南门',116.39097,39.91247,127,2.4,12,16],
  gate:['天安门','东城区','长安街',116.391216,39.9072,270,18,24,12],
  portrait:['天安门城台','东城区','长安街',116.391219,39.90717,42,2.2,4,10],
  square:['天安门广场','东城区','中轴线',116.39142,39.90356,1100,-22,45],
  theatre:['国家大剧院','西城区','西长安街',116.383546,39.903343,325,2.2,36,12],
  qianmen:['正阳门','东城区','前门大街',116.39163553,39.89866003,290,-26,23,13],
  qianGate:['正阳门城楼','东城区','中轴线',116.3916211,39.89918415,97,7,4,20],
  qianArrow:['正阳门箭楼','东城区','中轴线',116.3916607,39.8979217,84,3.2,8,17],
  jingshan:['景山万春亭','西城区','中轴线',116.390494,39.923522,480,-26,31,30],
  beihai:['北海白塔','西城区','琼华岛',116.383022,39.924422,510,31,28,30],
  drum:['钟鼓楼','东城区','中轴线',116.38975,39.93997,385,-24,31,12],
  drumClose:['鼓楼南立面','东城区','中轴线',116.3897445,39.9393499,98,8,10,24],
  dashi:['大石碑胡同','西城区','什刹海',116.388764,39.938322,17.5,-119.05,3.7,.91],
  miaoying:['妙应寺白塔','西城区','阜成门内大街',116.35709289,39.92426615,98,-26,13,23],
  finial:['白塔塔刹','西城区','妙应寺',116.35709289,39.92426615,16,-16,10,45.6],
  station:['北京站','东城区','东二环内',116.420969,39.902587,199,173,9,16],
  wangfujing:['王府井天主堂','东城区','王府井大街',116.4055848,39.9159408,56,-88.47,4,12],
  temple:['天坛祈年殿','东城区','天坛公园',116.406624,39.88225,78,11,10,20],
  templePark:['祈谷坛全景','东城区','天坛公园',116.406624,39.88225,305,30,32,10],
  yongding:['永定门','东城区','中轴线南端',116.393101,39.871069,59,19,8,11.8],
  ditan:['地坛方泽坛','东城区','安定门外',116.409788,39.951456,365,-26,39],
  cbd:['国贸建筑群','朝阳区','北京商务中心区',116.457,39.911,1460,-47,24,175],
  trade:['国贸三期','朝阳区','国贸中心',116.45336,39.9112,620,33,22,157],
  yintai:['北京银泰中心','朝阳区','建国门外大街',116.45304,39.90618,475,157,22,118],
  zun:['中信大厦 · 中国尊','朝阳区','北京商务中心区',116.46013333,39.9115013,1025,-20,14,287],
  cctv:['中央电视台总部','朝阳区','东三环路',116.457966,39.913812,447,-42,17,107],
  tvcc:['电视文化中心','朝阳区','东三环路',116.457906,39.91572,315,-61,14,74],
  centralTV:['中央广播电视塔','海淀区','西三环中路',116.30030004,39.91817777,702,56,13,191],
  bnu:['北京师范大学','海淀区','京师广场',116.362471,39.958153,166,36.4,20,16],
  buaa:['北京航空航天大学','海淀区','学院路校区主楼',116.3451679,39.9827758,74,92.18,5,14.5],
  thu:['清华大学二校门','海淀区','清华园',116.3182676,39.9997122,38,14,8,5.2],
  thuHall:['清华大学大礼堂','海淀区','清华园',116.3182705,40.002446,94,20,11,13],
  pku:['北京大学博雅塔','海淀区','未名湖东南',116.3057867,39.9926425,75,-53,12,18],
  pkuGate:['北京大学西校门','海淀区','燕园',116.2985988,39.9932821,24,-97,5,3.5],
  ruc:['中国人民大学','海淀区','明德楼群',116.3019111,39.970496,148,4.7,13,18],
  tv:['北京电视中心','朝阳区','建国路',116.462257,39.905418,457,145,16,113],
  interchange:['国贸桥','朝阳区','东三环路',116.45560,39.90703,510,22,54,3],
  power:['北京第一热电厂','朝阳区','建国路 75 号',116.479201,39.910148,505,64,18,107],
  olympic:['国家体育场','朝阳区','奥林匹克公园',116.38775,39.9915,1040,-18,30,25],
  nest:['鸟巢钢结构','朝阳区','奥林匹克公园',116.390284,39.991414,398,-33,13,36],
  cube:['国家游泳中心','朝阳区','奥林匹克公园',116.384173,39.991579,264,47,12,17],
  summer:['颐和园佛香阁','海淀区','万寿山',116.267982,39.997827,695,25,32,29],
  bridge:['十七孔桥','海淀区','昆明湖',116.271264,39.989605,230,12,14,3],
  nanhu:['南湖岛','海淀区','昆明湖',116.27006,39.99022,154,122,28,5],
  hanxu:['涵虚堂','海淀区','南湖岛',116.270084,39.990515,56,164,12,8]
}
const $=id=>document.getElementById(id)
const icons={
  haze:'M4 10a5 5 0 1 1 10-2 3.5 3.5 0 0 1 6 2M3 13h13m3 0h2M6 17h14M3 21h8m3 0h4',
  cube:'M12 2 3 7v10l9 5 9-5V7z M3 7l9 5 9-5M12 12v10',
  photo:'M3 4h18v16H3z M3 17l5-6 4 4 3-3 6 6 M16 8a1 1 0 1 0 .1 0',
  layers:'m12 3 10 5-10 5L2 8z M2 12l10 5 10-5 M2 16l10 5 10-5',
  chart:'M4 20V10M10 20V4M16 20v-7M22 20V7',
  info:'M12 22a10 10 0 1 1 .01 0 M12 11v5 M12 7v.5',
  plus:'M4 12h16 M12 4v16',minus:'M4 12h16',top:'M3 3h18v18H3z M8 8h8v8H8z',
  focus:'M3 8V3h5 M16 3h5v5 M21 16v5h-5 M8 21H3v-5 M12 16a4 4 0 1 1 .01 0',
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0 M12 13a3 3 0 1 1 .01 0',
  left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',up:'M5 15l7-7 7 7',
  close:'M5 5l14 14M5 19 19 5',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  map:'M2 5 9 2l6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17'
}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
const categories={building:'建筑',roof:'屋顶',wall:'墙体',road:'道路',tree:'树冠',green:'公园绿地',water:'水域',bridge:'桥梁',ground:'地面'}
const sources=['图源标注高度','层数推算 · 每层 3.15 米','CNBH 2020 栅格估计','按建筑面积和区位估算','院落或小型附属建筑估算','高楼数据库 · 建筑高度','根据实拍比例估计','京报网 · 2025 年 6 月 12 日','KPF · 设计方公布高度']
const pretty=n=>n.toLocaleString('zh-CN')
const heading=name=>'<div class="catalog-title"><b>'+name+'</b><button data-close aria-label="关闭"><i>'+icon('close')+'</i></button></div>'
const row=(a,b)=>'<div class="row"><span>'+a+'</span><b>'+b+'</b></div>'

export function interfaceFor({go,switchMode,orbit,orient,manifest,rings,crossings,focus}){
  const statsRoad=manifest.audit?.stats
  const motor=manifest.audit?.sites?.['国贸桥']
  function roadNote(way,lon,lat,y){
    const id=way[8]
    const info=row('模型路面标高',y.toFixed(2)+' m')+row('地图层级',way[10]??'—')+
      (id?'<p><a href="https://www.openstreetmap.org/way/'+id+'" target="_blank" rel="noopener">OSM 路段 '+id+'</a></p>':'')
    let best=150,match
    for(const c of crossings){
      if(c[4]!==id && c[5]!==id)continue
      const r=Math.hypot((c[0]-lon)*85500,(c[1]-lat)*111034)
      if(r<best){best=r;match=c}
    }
    const kind={motor:'机动车道',mixed:'车行与步行等',walk:'步行或非机动车'}
    return info+(match?row('最近交叉点',Math.round(best)+' m · '+kind[match[3]])+
      row('所选道路',match[4]===id?'上层':'下层')+
      row('估算梁底净空',match[2].toFixed(2)+' m')+
      (match[2]<0?'<p>此处模型有穿插，待复核。</p>':match[3]==='motor'&&match[2]<4.5?'<p>低于 4.5 米核查线，待复核。</p>':''):'')+
      '<p>按路网中心线和梁厚推算，未实测。请勿用于通行判断。</p>'
  }
  const ids=Object.keys(sites)
  const popups=['catalog','map','details','selection','queue']
  function close(){for(const id of popups)$(id).hidden=true}
  function toggle(id){const state=$(id).hidden;close();$(id).hidden=!state}
  const total=manifest.counts.reduce((a,b)=>a+b,0)
  for(const el of document.querySelectorAll('[data-icon]'))el.innerHTML=icon(el.dataset.icon)
  document.addEventListener('click',e=>{if(e.target.closest('[data-close]'))close()})
  $('progress').textContent=(total/10000).toFixed(1)+' 万建筑面'
  $('legend').innerHTML=Object.entries(categories).map(([key,label])=>'<div class="row"><s style="background:#'+palette[key].toString(16).padStart(6,'0')+'"></s>'+label+'</div>').join('')
  for(const el of document.querySelectorAll('[data-mode]'))el.onclick=()=>{
    for(const b of document.querySelectorAll('[data-mode]'))b.classList.toggle('active',b===el)
    $('legend').hidden=el.dataset.mode!=='semantic'
    close()
    switchMode(el.dataset.mode)
  }
  const campuses=new Set(['bnu','buaa','thu','thuHall','pku','pkuGate','ruc'])
  const sorted=[...ids.filter(id=>!campuses.has(id)),...ids.filter(id=>campuses.has(id))]
  sorted.forEach((id,i)=>{
    if(campuses.has(id)&&!campuses.has(sorted[i-1])){
      const h=document.createElement('h2')
      h.textContent='北京高校'
      $('sites').append(h)
    }
    const btn=document.createElement('button')
    btn.innerHTML='<small>'+String(i+1).padStart(2,'0')+'</small>'+sites[id][0]
    btn.dataset.site=id
    btn.onclick=()=>{close();go(id)}
    $('sites').append(btn)
  })
  function activate(id){
    $('details').hidden=true
    for(const b of $('sites').children)b.classList.toggle('active',b.dataset.site===id)
  }
  $('browse').onclick=()=>toggle('catalog')
  $('mapToggle').onclick=()=>{toggle('map');map()}
  const cycle=step=>{close();go(ids[(ids.indexOf(focus())+step+ids.length)%ids.length])}
  $('next').onclick=()=>cycle(1)
  $('prev').onclick=()=>cycle(-1)
  $('home').onclick=()=>go(focus())
  $('north').onclick=()=>orient(orbit.getPolarAngle(),0)
  $('top').onclick=()=>orient(.0001,0)
  for(const [id,factor] of [['closer',.72],['farther',1/.72]]){
    $(id).onclick=()=>orient(orbit.getPolarAngle(),orbit.getAzimuthalAngle(),orbit.getDistance()*factor)
  }
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')close()
    if(e.target.matches('input,select,textarea'))return
    if(e.key==='ArrowRight')cycle(1)
    if(e.key==='ArrowLeft')cycle(-1)
  })
  function locate(lon,lat,d=850,name='自选位置',area='北京市',ring='坐标定位'){
    if(!Number.isFinite(lon+lat)||lon<115.35||lon>117.55||lat<39.39||lat>41.1)return false
    sites.point=[name,area,ring,lon,lat,d,-17,48]
    close()
    go('point')
    return true
  }
  $('locate').onsubmit=e=>{
    e.preventDefault()
    const field=e.target.elements.point
    const values=field.value.trim().split(/[,，\s]+/).map(Number)
    if(values.length!==2||!locate(...values)){
      field.setCustomValidity('请输入北京市范围内的经度、纬度')
      field.reportValidity()
      field.oninput=()=>field.setCustomValidity('')
    }
  }
  const mini=$('rings'),ctx=mini.getContext('2d'),m=.0082
  function map(){
    if($('map').hidden)return
    ctx.fillStyle='#eeeee4'
    ctx.fillRect(0,0,620,554)
    ctx.lineWidth=2.5
    for(let k=rings.length-1;k>=0;k--){
      const path=rings[k]
      ctx.beginPath()
      for(let i=0;i<path.length;i+=2)ctx.lineTo(310+path[i]*m/10,277+path[i+1]*m/10)
      ctx.closePath()
      ctx.fillStyle=k%2?'#e3e6d9':'#dce1d8'
      ctx.fill()
      ctx.strokeStyle='#8a9b8d'
      ctx.stroke()
    }
    for(const id of ids){
      const s=sites[id]
      ctx.fillStyle='#556b64'
      ctx.beginPath()
      ctx.arc(310+(s[3]-116.3908)*85500*m,277+(39.914-s[4])*111034*m,4,0,Math.PI*2)
      ctx.fill()
    }
    ctx.fillStyle='#bd422e'
    ctx.beginPath()
    ctx.arc(310+orbit.target.x*m,277+orbit.target.z*m,10,0,Math.PI*2)
    ctx.fill()
    ctx.strokeStyle='white'
    ctx.stroke()
  }
  mini.onclick=e=>locate(...geo((e.offsetX*620/mini.clientWidth-310)/m,(e.offsetY*554/mini.clientHeight-277)/m),1400)
  let count=0
  function stats(n){count=n}
  let panel=''
  function showPanel(type,html){
    const hide=panel===type&&!$('details').hidden
    close()
    panel=type
    $('details').innerHTML=heading(type)+html
    $('details').hidden=hide
  }
  $('evidence').onclick=()=>showPanel(sites[focus()][0],evidence(focus(),sites[focus()])+
    (focus()==='interchange'&&motor?'<hr>'+row('220 米内机动车道交叉点',motor.crossings)+
      row('最小估算净空',motor.min_clearance_m.toFixed(2)+' m')+
      '<p>逐点比较下层路面中心线与上层梁底，不含隧道、车道外缘与交通设施。</p>':''))
  $('status').onclick=()=>showPanel('重建进度',
    '<strong>'+pretty(total)+'</strong> 个建筑面'+row('当前加载的普通建筑',pretty(count))+
    row('已生成街区切片',pretty(Object.keys(manifest.tiles).length))+
    row('双时相影像分析切片',pretty(manifest.survey))+
    row('与 OSM 重合的建筑面',pretty(manifest.osm))+
    row('OSM 补入建筑面',pretty(manifest.added))+
    row('夏季绿色像素占比 ≥ 30%',pretty(manifest.covered))+
    (manifest.landscape?row('绿地边界面',pretty(manifest.landscape.patches))+row('道路范围重合待核查',pretty(manifest.landscape.review)):'')+
    (manifest.footprintReview?row('修补后需复核的轮廓',pretty(manifest.footprintReview)):'')+
    row('地图标注桥梁路段',pretty(manifest.network.bridge))+
    (statsRoad?row('机动车道交叉点',pretty(statsRoad.motor))+
      row('估算净空低于 4.5 米',pretty(statsRoad.motor_low))+
      row('涉及步道等的梁底穿插',pretty(statsRoad.walk_collision+statsRoad.mixed_collision)):'')+
    manifest.rings.map((n,i)=>row('二三四五六'[i]+'环内累计',pretty(n))).join('')+
    '<hr>'+manifest.counts.map((n,i)=>row(sources[i],pretty(n))).join('')+
    '<p>按市界内建筑面质心统计，手工地标替换前计数。地图源之间可能共享原始轮廓。一般立面、树冠、车道和桥梁标高含推算，尚未逐栋核验。</p>')
  $('help').onclick=()=>showPanel('浏览与数据',
    '<p><a href="./review/index.html" target="_blank" rel="noopener">同机位对比 · 建筑与材质修订 ↗</a></p>'+
    row('旋转视角','左键拖动 · 单指')+row('平移','右键拖动 · 双指')+row('缩放','滚轮 · 捏合')+
    row('查看建筑','单击模型')+row('定位到地面','双击场景')+row('切换地标','← / →')+
    row('远景薄雾','右侧云雾按钮 · 点击开关')+
    (manifest.packed?'<p>全市三维建筑按当前位置载入。公开站点不提供原始遥感影像。语义视图按三维对象类别着色。发布版本 '+manifest.version+' · '+manifest.roads+'。</p>':
    '<p>正射视图可对照北京三号 2025 年 6 月与 12 月影像，近景 0.5 米。开启「建筑轮廓」可检查地面基底和内院，不含地标替换细部。高楼屋顶在影像中会偏离楼脚。语义视图按三维对象类别着色，树冠来自夏季影像颜色筛选。</p>')+
    '<p>坐标采用 WGS84。建筑、路网及水系来自 <a href="https://overturemaps.org/attribution/" target="_blank" rel="noopener">Overture Maps</a> 和 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap 贡献者</a>。部分高度使用 <a href="https://doi.org/10.5281/zenodo.7923866" target="_blank" rel="noopener">CNBH-10m</a> 估计，部分高楼参照 <a href="https://www.skyscrapercenter.com/city/beijing" target="_blank" rel="noopener">The Skyscraper Center</a>。仅供可视化。</p>'+
    '<p>实拍与素材来源　<a href="./data/palace/credits.json" target="_blank">故宫</a>　<a href="./data/gate/credits.txt" target="_blank">天安门</a>　<a href="./data/vegetation/sources.json" target="_blank">树木</a>　<a href="./data/patina/credits.json" target="_blank">端门</a>　<a href="./data/east/sources.json" target="_blank">楼顶字</a>　<a href="https://polyhaven.com" target="_blank">Poly Haven</a></p>')
  function select(entry,hit){
    const panel=$('selection')
    const [lon,lat]=geo(hit.point.x,hit.point.z)
    const score=entry?.overlap>0?row('OSM 轮廓交并比',Math.round(entry.overlap*100)+'%'):''
    const audit=entry?.oid?score+'<p><a target="_blank" href="https://www.openstreetmap.org/way/'+entry.oid+'">OSM '+entry.oid+'</a></p>':''
    const conflict=entry?.check?'<p>轮廓与估算道路范围有重合，待复核。</p>':''
    const ref=entry?.ref
    const tower=ref?row('资料记载地上层数',ref[2])+'<p><a target="_blank" rel="noopener" href="https://www.skyscrapercenter.com/building/'+ref[1]+'/'+ref[0]+'">The Skyscraper Center · '+ref[0]+'</a></p>':''
    const canopy=entry?.photo?row('夏季绿色像素占比',entry.photo[3]+'%'):''
    panel.innerHTML=heading('')+(entry?.way?roadNote(entry.way,lon,lat,hit.point.y):entry?row('建筑高度',entry.h.toFixed(1)+' m')+(entry.src===1?row('地图标注层数',entry.levels):'')+'<p>'+sources[entry.src]+'</p>'+audit+canopy+tower+conflict:'<p>模型表面标高 '+hit.point.y.toFixed(1)+' m · 局部平面基准</p>')+
      '<p>'+lon.toFixed(6)+'° E　'+lat.toFixed(6)+'° N</p>'
    panel.querySelector('b').textContent=entry?.way?.[7]||entry?.name||hit.object.name.split(' · ')[0]||categories[hit.object.userData.kind]||'地标构件'
    if(entry?.sourceKey){
      const key=document.createElement('p')
      key.textContent='底库索引　'+entry.sourceKey
      panel.append(key)
    }
    panel.hidden=false
  }
  refinement({go,locate,toggle,close,manifest,sites,sources,rings})
  return {map,locate,activate,close,select,stats}
}
