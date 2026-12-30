import {cityFile,readJSON} from './data.js'
import {geo,xy} from './geometry.js'
import {harnessPanel,variantButton} from './harness.js'

function region(site,rings){
  const [x,z]=xy(site[3],site[4])
  for(const [i,r] of rings.entries()){
    let inside=false
    for(let j=0,k=r.length-2;j<r.length;k=j,j+=2){
      const a=r[j]/10,b=r[j+1]/10,c=r[k]/10,d=r[k+1]/10
      if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))inside=!inside
    }
    if(inside)return i===0&&x>=-1024&&x<1024&&z>=-1536&&z<1536?0:i+1
  }
  return 6
}

// IDs are tied to the grid and ring, never to a changing label or page.
const idOf=(band,[x,z])=>[band,x,z].join('_')
const count=n=>n.toLocaleString('zh-CN')
const ordinal=i=>String(i+1).padStart(2,'0')
const limit=6
// A landmark can replace several source faces, and one source face can
// describe two connected halls. Keep this separate from the photo queue.
// A source without a way ID uses its version, tile and stable face index.
const modeled=new Map([
  ['junji',[40605848,40605849,638807768,638807563]],
  ['youyi',[638590169]],['zuoyi',[638590140]],['ningdao',[40542455]],['huanzhang',[40542456]],
  ['neiwu',[40542466,40543902,40543905]],
  ['fanglue',[40542462,40542463,40542464,40542465,40586556,40586557,40586558]],
  ['westOffices',[40586551,40586552,40586553,40586554,40586555]],
  ['westBend',[650787467,650787466]],
  ['zhongyou',[638507841,638517042,638513245,638449270]],
  ['houyou',[638507769,638507502,638460865]],
  ['zhongzuo',[638507783,638517041,638513244,638449259]],
  ['houzuo',[638507747,638507491,638460864]],
  ['zhendu',[638320793,638329250,638344012]],['zhaode',[638320792,638329249,638344003]],
  ['baoyun',[40586549]],['xianan',[40542452]],
  ['kitchens',[40606451,688124114,688124115]],['nanku',[40606449,40606450]],
  ['westCourts',[40605555,42509064,40605553,42509075,40605554,42509074,
    40605544,40605545,40605547,40605548,40605549,40605550,40605551,40605552,
    1008750883,1008750884,1008750885,40605559]],
  ['threeCourts',[40605556,42509078,42509079,42509080,40605420,40605422,40605421,
    40605417,40605425,40605423,40605424,40605419,40605416,40605418]],
  ['maoqin',[639070133,42509107]],['fengcai',[639070135,639070134]],
  ['nanShufang',[639048827]],['shangShufang',[639048723]],['yuehua',[639048970]],['rijing',[639048965]],
  ['shoukang',[40593159,40593160,40593161,40593162,40593163,40593164,40593165,40593166,40593167,40593168,42509065]],
  ['yangxin',[40606461,688124109,43512263,40606459,40606458,40606460,40606456,40606457,42509102,688124112,688124113,40606453,40606454,688124111]],
  ['xianruo',[40543884]],['xianruoGarden',[40543909,40543910,40543911,40543883,42509830,40543894,42509825,40587067,40587068,40587069,40587070]],
  ['westRanges',[40543886,40543887,40543888,40543889,40543890,40543891,40543892,40543893]],
  ['hongyi',[638590123]],['tiren',[638590122]],['longzong',[638807749]],['jingyun',[638807748]],
  ['dafotang',[40593736]],['xihua',[40343948,40478531,40542467,40586547,40586548]],['donghua',[40343947]],
  ['yude',[40542457,650971293,40542542]],['hengshou',[40542458]],
  ['wuying',[43512262]],['wuyingGate',[40542454]],['wenyuan',[40478704]],
  ['ciningGate',[40593737]],['cining',[40593735,40593738,40593739,40593741,40593742,40593743,40593744,650780269,650780270]],
  ['taihe',[638449347,638449433]],['meridian',[638156366]],
  ['zhonghe',['gardens7/-1_-1/641','gardens7/-1_-1/640']],
  ['baoheNorth',[638467894]],['qianqingWay',[638807694,638981261]],
  ['jiaotai',[638981229,638981206,638981215,638981227,638981228]],
  ['kunning',[639012193,639012133,639012159,639012166]],
  ['palace',[638473398,638807674,638308745,638981317]],
  ['gate',['gardens7/0_0/864']],['duanmen',[25097188]],['theatre',[4974233]],
  ['xishiku',[442393124,654426433,654426434]],['wangfujing',[85902975]],
  ['archive',[258088839]],['dacheng',[227782229]],
  ['pku',[240825562]],['pkuGate',[226703926]],
  ['ruc',[182855514,515161761,515161760,515161759,515161757,515161756]],
  ['thuHall',[33457842]],['bnu',[267948584]],['buaa',[265004775]],
  ['miaoying',[1021040770]],['yongding',[228041535]],['nest',[152301551]],
  ['cube',[29201257]],['centralTV',[403383764]]
].flatMap(([site,ids])=>ids.map(id=>[id,site])))
const names={
  '0_-1_-1':'武英殿 · 慈宁宫','0_-1_0':'武英门 · 宝蕴楼','0_0_-1':'太和殿 · 文渊阁','0_0_0':'午门 · 太和门',
  '0_-2_-1':'万善殿 · 水云榭','0_-2_0':'丰泽园 · 涵元门','0_-1_-2':'神武门 · 乾清宫','0_-1_1':'中山公园音乐堂 · 来今雨轩',
  '0_0_-2':'宁寿宫 · 乐寿堂','0_0_1':'天安门 · 端门','0_1_-1':'凝和庙旧址 · 陈独秀故居','0_1_0':'普度寺 · 南河沿大街',
  '0_-2_-2':'团城 · 承光殿','0_-2_1':'新华门 · 五神祠','0_1_-2':'北河沿大街 · 五四大街','0_1_1':'皇史宬',
  '0_-1_-3':'景山万春亭 · 寿皇殿','0_-1_2':'人民大会堂','0_0_-3':'景山东门 · 观妙亭','0_0_2':'纪念碑 · 国家博物馆',
  '0_-2_-3':'北海白塔 · 阅古楼','0_-2_2':'国家大剧院','0_1_-3':'美术馆 · 北大红楼','0_1_2':'东交民巷 · 正义路'
}
const blockTitle=(id,r)=>names[id]||r[8]||'街区 '+id
const updated=([tile,index,,,,,,oid])=>modeled.get(oid||'gardens7/'+tile+'/'+index)
const curated=(a,b)=>Number(!!updated(b))-Number(!!updated(a))
// Load one index chunk, then reuse the original source tiles for attributes.
async function loadRows(manifest,id,index,grid){
  const [band,x,z]=id.split('_').map(Number)
  const chunk=await readJSON('register/'+band+'_'+Math.floor(index/256)+'.json.gz')
  if(chunk.version!==manifest.version)throw Error('stale index')
  const parts=await Promise.all(Object.entries(chunk.blocks[id]).map(async ([key,ids])=>{
    const {b,survey}=await cityFile(manifest,key,false)
    const checked=new Set(survey.check),omitted=new Set(survey.omit),entries=[]
    for(let j=0;j<ids.length;j+=3){
      const i=ids[j],[h,src,name]=b[i],[osm,photo]=survey.a[i]
      const ll=geo(x*512+ids[j+1]/10,z*512+ids[j+2]/10)
      const flags=(omitted.has(i)?2:checked.has(i)?1:0)|(photo?.[3]>=30?4:0)
      entries.push([key,i,name||'',...ll,h,src,osm?.[0],flags])
    }
    return entries
  }))
  const rows=parts.flat()
  if(rows.length!==grid[2]||rows.filter(r=>r[8]&1).length!==grid[4])
    throw Error('inconsistent street register')
  return rows.sort((a,b)=>curated(a,b)||(b[8]&1)-(a[8]&1)||Number(!!b[2])-Number(!!a[2])||b[5]-a[5])
}
function append(parent,tag,text,cls=''){
  const el=document.createElement(tag)
  el.className=cls
  el.textContent=text
  parent.append(el)
  return el
}
function button(parent,text,action,cls=''){
  const b=append(parent,'button',text,cls)
  b.onclick=action
  return b
}
function pager(parent,at,total,visit){
  const bar=append(parent,'div','','paging')
  button(bar,'上一页',()=>visit(at-1)).disabled=at===0
  const field=append(bar,'input','')
  field.type='number'
  field.setAttribute('aria-label','跳至页码')
  field.min=1
  field.max=Math.max(1,Math.ceil(total/limit))
  field.value=at+1
  field.onchange=()=>visit(Math.min(+field.max,Math.max(1,Math.floor(+field.value)))-1)
  append(bar,'span','/ '+count(+field.max))
  button(bar,'下一页',()=>visit(at+1)).disabled=at+1>=+field.max
}

export function refinement({go,locate,toggle,close,manifest,sites,sources,rings}){
  const root=document.getElementById('ledger'),panel=document.getElementById('queue')
  const params=new URLSearchParams(location.search)
  let jump=params.get('block')
  const cache=new Map()
  let band=0,page=0,block=-1,part=0,queue,scan,register,done=new Set(),failed=new Set()
  let revision=0
  let reviewCount=0
  const landmarks=Object.keys(sites).map(key=>[key,region(sites[key],rings)])
  const draw=()=>{
    const {bands}=queue
    const b=bands[band]
    root.replaceChildren()
    const top=append(root,'div','','queueLine')
    const select=append(top,'select','')
    select.setAttribute('aria-label','精修区域')
    bands.forEach((v,i)=>{append(select,'option',ordinal(i)+'　'+v.name).value=i})
    select.value=band
    select.onchange=()=>{band=+select.value;block=-1;page=0;draw()}
    const link=append(top,'a','同机位对比 ↗')
    link.href="./review/index.html"
    link.target='_blank'
    link.rel='noopener'
    const cards=append(root,'div','','queueFacts')
    for(const [label,n] of [['建筑面',b.total],['估高',b.estimated],['道路待核',b.review]]){
      const cell=append(cards,'div','')
      append(cell,'b',count(n))
      append(cell,'span',label)
    }
    const total=b.blocks.length
    const rendered=b.blocks.filter(r=>done.has(idOf(band,r))).length
    const state=scan?.updated?' · '+(manifest.packed?'快照':'更新')+' '+new Date(scan.updated).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Shanghai'}):''
    append(root,'p',count(total)+' 格 · 每格 512 × 512 米 · 已出图 '+count(rendered)+state,'scanNote')
    if(!band&&register)append(root,'p','本区已关联精修模型 '+count(reviewCount)+' 面 · 整格验收 0 / '+total,'modeled')
    harnessPanel(root,manifest,readJSON)
    if(block<0){
      const list=append(root,'div','','blockList')
      b.blocks.slice(page*limit,(page+1)*limit).forEach((r,i)=>{
        const [, ,n,est,check,green,lon,lat]=r
        const k=i+page*limit,id=idOf(band,r)
        const item=append(list,'div','','blockRow')
        const aim=button(item,'',()=>locate(lon,lat,850,blockTitle(id,r),b.name,id),'aim')
        aim.dataset.block=id
        append(aim,'b',ordinal(k)+'　'+blockTitle(id,r))
        append(aim,'small',n+' 面 · '+est+' 估高 · '+check+' 道路待核')
        aim.title=id+' · '+green+' 面夏季绿像素占比 ≥ 30% · 点击定位'
        if(!manifest.packed||manifest.faceIndex||register?.blocks[id]){
          const number=(register?.blocks[id]||cache.get(id))?.filter(updated).length
          button(item,(number?number+' 精修 · ':'')+'逐栋 ›',()=>{part=0;block=k;open()},'drill')
        }
        append(item,'small',done.has(id)?'已出图':failed.has(id)?'需重试':'待出图',done.has(id)?'ready':'')
      })
      pager(root,page,total,n=>{page=n;draw()})
    }else{
      const id=idOf(band,b.blocks[block]),rows=register?.blocks[id]||cache.get(id)
      const heading=append(root,'div','','queueLine')
      button(heading,'‹ 返回街区',()=>{block=-1;draw()},'back')
      append(heading,'b','第 '+ordinal(block)+' 格')
      const permalink=append(heading,'a',id+' ↗')
      permalink.href='?block='+id
      permalink.title='打开此格台账固定链接'
      const r=b.blocks[block],title=blockTitle(id,r)
      const focus=button(root,title+'　定位此格 ↗',()=>locate(r[6],r[7],850,title,b.name,id),'back')
      focus.title='每格按本区复核顺序编号'
      variantButton(root,manifest,id,locate,r[6],r[7])
      if(rows)append(root,'p','本格 '+count(rows.length)+' 个源建筑面，已有 '+count(rows.filter(updated).length)+' 面关联精修模型。格号表示本区复核顺序。')
      if(!rows||rows.length!==b.blocks[block][2]){
        append(root,'p','逐栋清单待同步，请稍后再查。')
      }else{
        for(const [tile,index,name,lon,lat,h,src,oid,flags] of rows.slice(part*limit,(part+1)*limit)){
          const key=tile+' / '+index
          const row=append(root,'div','','blockRow')
          const site=updated([tile,index,name,lon,lat,h,src,oid])
          const btn=button(row,'',()=>locate(lon,lat,Math.max(85,Math.min(450,h*4+65)),name?.slice(0,12)||'建筑面 '+index,b.name,key),'aim')
          append(btn,'b',name||'未命名建筑面')
          append(btn,'small',key+' · '+h.toFixed(1)+' m · '+(sources[src]||'估计'))
          btn.title=lon.toFixed(6)+', '+lat.toFixed(6)
          if(oid&&/^\d+$/.test(oid)){
            const map=append(row,'a','地图 ↗')
            map.href='https://www.openstreetmap.org/way/'+oid
            map.target='_blank'
            map.rel='noopener'
          }
          if(site)button(row,'看精修',()=>{close();go(site)},'drill')
          else append(row,'small',flags&2?'已隐藏':flags&1?'道路待核':flags&4?'绿覆待核':'待核')
        }
        pager(root,part,rows.length,n=>{part=n;draw()})
      }
    }
    const points=append(root,'div','','queueSites')
    for(const [key,area] of landmarks)if(area===band){
      button(points,sites[key][0],()=>{close();go(key)})
    }
    append(root,'p','由内向外逐格复核。点名称定位，地标可查看核验依据。统计基于替换前的建筑面，出图和局部精修均不计作整格验收。')
    panel.scrollTop=0
  }
  async function open(){
    const rev=++revision
    root.textContent='正在读取街区清单…'
    try{
      queue??=await readJSON('refine.json.gz')
      if(queue.version!==manifest.version)throw Error('version')
      if(jump){
        const area=Number(jump.split('_')[0])
        const i=queue.bands[area]?.blocks.findIndex(r=>idOf(area,r)===jump)
        if(i>=0){
          band=area;page=Math.floor(i/limit);block=i
          const lon=queue.bands[band].blocks[i][6],lat=queue.bands[band].blocks[i][7]
          locate(lon,lat,850,blockTitle(jump,queue.bands[band].blocks[i]),queue.bands[band].name,jump)
          panel.hidden=false
        }
        jump=null
      }
      if(!register&&(!manifest.packed||manifest.register)){
        register=await readJSON('register.json.gz').catch(()=>null)
        if(register?.version!==manifest.version)register=null
        if(register){
          reviewCount=0
          for(const rows of Object.values(register.blocks)){
            rows.sort(curated)
            reviewCount+=rows.filter(updated).length
          }
        }
      }
      if(block>=0){
        const grid=queue.bands[band].blocks[block],id=idOf(band,grid)
        if(!register?.blocks[id]&&!cache.has(id)){
          const rows=await loadRows(manifest,id,block,grid)
          if(cache.size>=12)cache.delete(cache.keys().next().value)
          cache.set(id,rows)
        }
      }
      if(!manifest.packed||manifest.scan){
        const current=await readJSON('scan.json').catch(()=>null)
        if(current?.version===manifest.version){
          scan=current
          done=new Set(scan.done)
          failed=new Set(scan.failed)
        }
      }
      if(rev===revision)draw()
    }catch{
      root.textContent='台账载入失败，请稍后重试。'
      button(root,'重试',open)
    }
  }
  document.getElementById('queueToggle').onclick=()=>{
    toggle('queue')
    if(!panel.hidden)open()
  }
  if(jump||params.get('queue')==='1')document.getElementById('queueToggle').click()
}
