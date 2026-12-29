import {readJSON} from './data.js'
import {xy} from './geometry.js'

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
// Keys are OSM ways except for the versioned Tian'anmen source tile.
const modeled=new Map([
  ['wuying',[43512262,40542454]],['wenyuan',[40478704]],
  ['cining',[40593735,40593737,40593738,40593739,40593741,40593742,40593743,40593744,650780269,650780270]],
  ['taihe',[638449347]],['meridian',[638156366]],
  ['palace',[638473398,638807674,638308745,638981317]],
  ['gate',['gardens7/0_0/864']],['duanmen',[25097188]],['theatre',[4974233]]
].flatMap(([site,ids])=>ids.map(id=>[id,site])))
const names={'0_-1_-1':'武英殿 · 慈宁宫','0_-1_0':'武英门 · 熙和门','0_0_-1':'太和殿 · 文渊阁','0_0_0':'午门 · 太和门'}
const updated=([tile,index,,,,,,oid])=>modeled.get(oid||'gardens7/'+tile+'/'+index)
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
    append(root,'p',count(total)+' 格 · 每格 512 米 · 已出图 '+count(rendered)+state,'scanNote')
    if(!band&&register)append(root,'p','已关联精修模型 '+reviewCount+' 面 · 整格验收 0 / 24','modeled')
    if(block<0){
      const list=append(root,'div','','blockList')
      b.blocks.slice(page*limit,(page+1)*limit).forEach((r,i)=>{
        const [, ,n,est,check,green,lon,lat,label]=r
        const k=i+page*limit,id=idOf(band,r)
        const item=append(list,'div','','blockRow')
        const aim=button(item,'',()=>locate(lon,lat,850,'街区 '+ordinal(k),b.name,id),'aim')
        aim.dataset.block=id
        append(aim,'b',ordinal(k)+'　'+(names[id]||label||'街区 '+id))
        append(aim,'small',n+' 面 · '+est+' 估高 · '+check+' 道路待核')
        aim.title=id+' · '+green+' 面夏季绿像素占比 ≥ 30% · 点击定位'
        if(band===0&&(!manifest.packed||manifest.register)){
          const number=register?.blocks[id]?.filter(updated).length
          button(item,(number?number+' 精修 · ':'')+'逐栋 ›',()=>{part=0;block=k;draw()},'drill')
        }
        append(item,'small',done.has(id)?'已出图':failed.has(id)?'需重试':'待出图',done.has(id)?'ready':'')
      })
      pager(root,page,total,n=>{page=n;draw()})
    }else{
      const id=idOf(band,b.blocks[block]),rows=register?.blocks[id]
      const heading=append(root,'div','','queueLine')
      button(heading,'‹ 返回街区',()=>{block=-1;draw()},'back')
      append(heading,'b','第 '+ordinal(block)+' 格　'+id)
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
      if(!register&&(!manifest.packed||manifest.register)){
        register=await readJSON('register.json.gz').catch(()=>null)
        if(register?.version!==manifest.version)register=null
        if(register){
          reviewCount=0
          for(const rows of Object.values(register.blocks)){
            rows.sort((a,b)=>Number(!!updated(b))-Number(!!updated(a)))
            reviewCount+=rows.filter(updated).length
          }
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
  if(params.get('queue')==='1')document.getElementById('queueToggle').click()
}
