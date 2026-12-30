import {geo} from './geometry.js'

const states={running:'运行中',idle:'空闲',complete:'已完成',paused:'已暂停'}
const stages={render:'渲染出图',audit:'自动检查',roof:'提取屋脊候选'}
const count=n=>Number.isSafeInteger(n)&&n>=0?n.toLocaleString('zh-CN'):'—'
const clock=new Intl.DateTimeFormat('zh-CN',{
  timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',
  hour:'2-digit',minute:'2-digit',hour12:false
})

function item(parent,tag,text=''){
  const el=document.createElement(tag)
  el.textContent=text
  parent.append(el)
  return el
}

export function harnessPanel(root,manifest,readJSON){
  // Returning to the ledger, including a different cell, ends map preview.
  preview?.clear()
  const snapshot=!!manifest.packed
  if(snapshot&&manifest.harness!==true)return

  const panel=item(root,'details')
  panel.className='harness'
  const summary=item(panel,'summary')
  const title=item(summary,'b','全市自动检查')
  const state=item(summary,'span','读取中…')
  const body=item(panel,'div')
  let busy=false

  function show({updated,state:status,cells,roof,counts,workers,active}){
    const stamp=clock.format(new Date(updated))
    title.textContent='全市自动检查 '+count(cells.checked)+' / '+count(cells.total)+' 格'
    state.textContent=snapshot?'快照 '+stamp.slice(5):states[status]||'状态未知'
    state.dataset.state=snapshot?'snapshot':status
    body.replaceChildren()
    item(body,'div',(snapshot?'快照':'更新')+' '+stamp+'（北京时间）')
    const facts=item(body,'div')
    facts.className='harnessFacts'
    item(facts,'b','渲染出图 '+count(cells.rendered)+' 格')
    item(facts,'b','屋脊候选 '+count(roof.ridges)+' 条')
    item(body,'div','屋脊分析覆盖 '+count(roof.cells)+' 格 · '+count(roof.faces)+' 个建筑面')
    const jobs=item(body,'div')
    jobs.className='harnessJobs'
    item(jobs,'div','服务器任务 '+count(counts.done)+' / '+count(counts.total)+' 已完成 · '+count(workers)+' 个进程')
    const queue=item(jobs,'div')
    queue.className='harnessCounts'
    for(const [label,n] of [['待执行',counts.pending],[snapshot?'当时执行':'执行中',counts.running],
      ['待重试',counts.retry],['失败',counts.failed],['待复核',counts.review]]){
      item(queue,'span',label+' '+count(n))
    }
    for(const {cell,stage,ordinal,band} of active||[]){
      const row=item(jobs,'div',band+' · 第 '+count(ordinal)+' 格 · '+(stages[stage]||stage))
      row.title=cell
    }
    item(body,'b','人工验收另计，屋脊候选需逐栋核对。')
  }

  async function refresh(){
    if(busy||document.hidden||panel.closest('[hidden]'))return
    busy=true
    try{
      const data=await readJSON('harness.json')
      if(data.version!==manifest.version)throw Error('stale harness')
      show(data)
    }catch{
      state.textContent='暂未同步'
      state.dataset.state='error'
      if(!body.childElementCount)item(body,'div','服务器进度暂不可用，街区清单仍可查看。')
    }finally{
      busy=false
    }
  }

  // draw() replaces the ledger contents on every page and district change.
  let timer
  function resume(){
    clearInterval(timer)
    if(document.hidden)return
    refresh()
    if(!snapshot)timer=setInterval(refresh,30000)
    else document.removeEventListener('visibilitychange',resume)
  }
  const observer=new MutationObserver(()=>{
    if(panel.parentNode===root)return
    panel.ontoggle=null
    clearInterval(timer)
    document.removeEventListener('visibilitychange',resume)
    observer.disconnect()
  })
  observer.observe(root,{childList:true})
  if(!snapshot)panel.ontoggle=()=>{if(panel.open)resume()}
  document.addEventListener('visibilitychange',resume)
  resume()
}

// A separate, short-lived overlay leaves the city geometry, selection IDs
// and semantic materials unchanged. Both requests are restricted to loopback.
let preview
function local(manifest){
  return !manifest.packed&&['localhost','127.0.0.1','[::1]'].includes(location.hostname)
}

function roofBatch(T,meshes){
  const positions=[],indices=[],lines=[]
  for(const {vertices,triangles} of meshes){
    if(vertices.length!==6||triangles.length!==8||
        !vertices.every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite))||
        !triangles.every(t=>Array.isArray(t)&&t.length===3&&t.every(i=>Number.isInteger(i)&&i>=0&&i<6)))
      throw Error('Invalid roof geometry')
    const start=positions.length/3
    for(const p of vertices)positions.push(...p)
    for(const tri of triangles)for(const i of tri)indices.push(start+i)
    lines.push(...vertices[4],...vertices[5])
  }
  const surface=new T.BufferGeometry(),ridges=new T.BufferGeometry()
  surface.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  surface.setIndex(indices)
  surface.computeVertexNormals()
  ridges.setAttribute('position',new T.Float32BufferAttribute(lines,3))
  // A flat top at peak height may occlude a candidate. Draw through the
  // original surface while preserving the candidate's actual coordinates.
  const overlay={transparent:true,depthTest:false,depthWrite:false,fog:false}
  const shell=new T.Mesh(surface,new T.MeshStandardMaterial({
    ...overlay,color:0x24dfce,opacity:.78,flatShading:true,roughness:1
  }))
  const ridge=new T.LineSegments(ridges,new T.LineBasicMaterial({
    ...overlay,color:0xffe272,toneMapped:false
  }))
  shell.name='候选屋顶'
  ridge.name='候选屋脊'
  shell.renderOrder=100
  ridge.renderOrder=101
  return [shell,ridge]
}

export function variantPreview(group,three,manifest,readJSON,invalidate=()=>{}){
  preview?.clear()
  preview=null
  if(!local(manifest))return ()=>{}
  let current,locating=false,index,expires=0
  function clear(){
    if(locating||!current)return
    current.button.textContent='定位预览'
    current.bar?.remove()
    current=null
    document.removeEventListener('keydown',escape)
    for(const child of group.children){
      child.geometry.dispose()
      child.material.dispose()
    }
    group.clear()
    group.visible=false
    invalidate()
  }
  function escape(event){
    if(event.key==='Escape')clear()
  }
  function show(session,meshes,locate,lon,lat){
    group.add(...roofBatch(three,meshes))
    group.visible=true
    const bar=session.bar=item(document.body,'div')
    bar.className='variantBar paper'
    function control(label,action,title=label){
      const button=item(bar,'button',label)
      button.title=title
      button.setAttribute('aria-label',title)
      button.onclick=action
      return button
    }
    let at=0
    const text=item(bar,'b')
    function label(){
      text.textContent=(group.visible?'待核屋脊 ':'原模型 ')+(at+1)+' / '+meshes.length
    }
    function visit(delta){
      at=(at+delta+meshes.length)%meshes.length
      label()
      const [a,b]=meshes[at].vertices.slice(4)
      const centre=geo((a[0]+b[0])/2,(a[2]+b[2])/2)
      const distance=Math.max(85,Math.hypot(a[0]-b[0],a[2]-b[2])*2.5)
      // locate() closes the ledger and synchronously calls main.go().
      locating=true
      try{
        if(locate(...centre,distance,'建筑定位','北京市','街区 '+session.key)===false)
          locate(lon,lat,850,'街区定位','北京市',session.key)
      }finally{locating=false}
      invalidate()
    }
    if(meshes.length>1){
      control('‹',()=>visit(-1),'上一处屋脊').className='variantArrow'
      control('›',()=>visit(1),'下一处屋脊').className='variantArrow'
    }
    const compare=control('看原模型',()=>{
      group.visible=!group.visible
      compare.textContent=compare.title=group.visible?'看原模型':'看候选'
      compare.setAttribute('aria-label',compare.title)
      label()
      invalidate()
    })
    compare.className='variantCompare'
    control('返回台账',()=>{
      clear()
      if(document.getElementById('queue')?.hidden)document.getElementById('queueToggle').click()
    })
    control('×',clear,'退出屋脊预览（Esc）')
    document.addEventListener('keydown',escape)
    visit(0)
  }
  async function open(button,key,n,locate,lon,lat){
    if(current?.button===button){clear();return}
    clear()
    const session=current={button,key}
    button.textContent='取消加载'
    try{
      const data=await readJSON('harness-mesh/'+key+'.json')
      if(current!==session)return
      if(!button.isConnected||button.closest('[hidden]'))return clear()
      if(data.version!==manifest.version||data.key!==key||data.meshes.length!==n)
        throw Error('Stale roof preview')
      if(!document.querySelector('[data-mode="model"].active')){
        locating=true
        try{document.querySelector('[data-mode="model"]')?.click()}finally{locating=false}
      }
      button.textContent='退出预览'
      show(session,data.meshes,locate,lon,lat)
    }catch{
      if(current!==session)return
      clear()
      expires=0
      button.textContent='加载失败 · 重试'
    }
  }
  async function available(key){
    if(Date.now()>=expires){
      expires=Date.now()+30000
      index=readJSON('harness-index.json').catch(()=>{expires=0;return null})
    }
    const data=await index
    return data?.version===manifest.version?data.cells?.[key]:0
  }
  preview={manifest,open,clear,available}
  return clear
}

export async function variantButton(root,manifest,key,locate,lon,lat){
  const viewer=preview
  if(!local(manifest)||viewer?.manifest!==manifest||!(/^[0-6]_-?\d+_-?\d+$/).test(key))return
  const row=item(root,'div')
  row.className='variantEntry'
  row.hidden=true
  const n=await viewer.available(key)
  if(!Number.isSafeInteger(n)||n<1||row.parentNode!==root||viewer!==preview)return row.remove()
  item(row,'span',count(n)+' 处候选屋脊 · 待人工复核')
  const button=item(row,'button','定位预览')
  button.onclick=()=>viewer.open(button,key,n,locate,lon,lat)
  row.hidden=false
}
