// Prefer the street tag: nearby viewpoints often look at a different neighbourhood.
// Coordinates are WGS84 anchors for unnamed lanes, not administrative boundaries.
const areas=[
  ['故宫',/故宫|紫禁城|午门|神武门|筒子河|[东西]华门内|宁寿宫|御花园|乾清|武英殿|太和殿|内廷|六宫/],
  ['王府井',/王府井|金鱼胡同|帅府园|灯市口|西堂子|口袋胡同/,116.405,39.914],
  ['景山',/景山|大高玄殿/,116.39,39.924],
  ['天安门广场',/天安门|人民大会堂|国家博物馆|纪念堂|西交民巷|端门/,116.391,39.905],
  ['前门 · 大栅栏',/正阳门|前门东|前门大街|大栅栏|打磨厂|鲜鱼口|草厂[一二三四六八头]|北京坊|长巷|北翔凤|銮庆/,116.394,39.897],
  ['西单',/西单|六部口/,116.368,39.908],
  ['北海公园',/北海|琼华岛|永安寺|团城|西天梵境|静心斋|五龙亭|万佛楼|仿膳|阐福寺|琉璃阁/,116.383,39.925],
  ['中山公园 · 太庙',/中山公园|太庙|劳动人民文化宫|社稷坛|西坛门/],
  ['东华门 · 南北池子',/池子大街|东华门|普渡寺|皇史宬|南湾子|骑河楼/,116.397,39.914],
  ['南北河沿 · 皇城根',/河沿大街|南河沿|东黄城根|银闸胡同|翠花胡同|东厂胡同/,116.401,39.917],
  ['东单 · 金宝街',/东单|金宝街|东堂子|戴家胡同/,116.411,39.914],
  ['东四 · 隆福寺',/东四|隆福|朝阳门内|黄米胡同|钱粮胡同|育群胡同|连峰胡同/,116.408,39.925],
  ['沙滩 · 美术馆',/沙滩|美术馆|五四大街|嵩祝院|大学夹道|智珠寺|三眼井|东高房/,116.4,39.924],
  ['宽街 · 张自忠路',/宽街|张自忠|大佛寺|什锦花园|魏家胡同|汪芝麻|协作胡同|中医医院/,116.405,39.931],
  ['南锣鼓巷',/南锣鼓巷|山老胡同|织染局|钟鼓胡同|火药局/,116.398,39.935],
  ['地安门',/地安门|米粮库|恭俭胡同|黄化门|慈慧胡同|帘子库|吉安所|纳福胡同|东板桥/,116.392,39.93],
  ['什刹海 · 鼓楼',/什刹海|前海|鼓楼|后海/,116.386,39.937],
  ['西四 · 西什库',/西四|西什库|西安门|大石作|妙应寺|阜成门/,116.371,39.924],
  ['中南海 · 府右街',/中海|南海|瀛台|丰泽园|府右街|[南北]长街|西华门外|文津街/,116.382,39.915],
  ['国家大剧院 · 长安街',/大剧院|东绒线|长安街/,116.383,39.904],
  ['和平门 · 新华街',/和平门|新华街|前门西大街/,116.38,39.899],
  ['东交民巷 · 台基厂',/东交民巷|台基厂|正义路/,116.4,39.903],
  ['崇文门 · 北京站',/崇文门|北京站|祈年大街|兴隆街|新怡家园/,116.409,39.899],
  ['天坛 · 永定门',/天坛|永定门/],
  ['地坛 · 国子监',/地坛|安定门外|国子监|雍和宫/],
  ['国贸 · CBD',/国贸|商务中心区|东三环|建国门外|建国路/],
  ['奥林匹克公园',/奥林匹克|北辰东路|天辰东路|鸟巢|水立方/],
  ['颐和园',/颐和园|昆明湖|南湖岛|万寿山/],
  ['北京高校',/大学|学院路校区|清华园|燕园/],
  ['中央电视塔',/西三环中路|中央广播电视塔/],
  ['其他地点']
]

function areaFor([name,,street,lon,lat]){
  for(const text of [street,name]){
    const match=areas.find(([,pattern])=>pattern?.test(text))
    if(match)return match[0]
    // Palace walls: keep the many individual courtyards together.
    if(lon>=116.3865&&lon<=116.3952&&lat>=39.9105&&lat<=39.9216)return '故宫'
  }
  let best=850,area=areas.at(-1)[0]
  for(const [label,,x,y] of areas){
    if(!x)continue
    const distance=Math.hypot((lon-x)*85500,(lat-y)*111034)
    if(distance<best){best=distance;area=label}
  }
  return area
}

const normalize=s=>s.normalize('NFKC').toLowerCase().replaceAll('環','环').replace(/[\s·・-]/g,'')
export function landmarkIndex(sites){
  const groups=areas.map(([name])=>({name,items:[]}))
  const byName=new Map(groups.map(group=>[group.name,group]))
  const items=Object.entries(sites).map(([id,site])=>{
    const group=byName.get(areaFor(site))
    const text=normalize([...site.slice(0,3),id,group.name].join(' '))
    const item={id,name:site[0],group,text}
    group.items.push(item)
    return item
  })
  function search(query){
    const words=query.trim().split(/\s+/).map(normalize)
    const hits=items.filter(item=>words.every(w=>item.text.includes(w)))
    const key=normalize(query)
    const rank=item=>{
      if(normalize(item.id)===key)return 0
      const name=normalize(item.name)
      return name===key?1:name.startsWith(key)?2:name.includes(key)?3:4
    }
    if(key)hits.sort((a,b)=>rank(a)-rank(b))
    return hits
  }
  return {groups:groups.filter(group=>group.items.length),items,search}
}

export const pageSize=48
export function mountLandmarkNav($,sites,select){
  const {groups,items,search}=landmarkIndex(sites)
  const panel=$('catalog'),field=$('findSite'),list=$('sites')
  function button(label,action){
    const b=document.createElement('button')
    b.type='button'
    b.textContent=label
    b.onclick=action
    return b
  }
  field.placeholder='全城搜地标、街道或区名'
  const bar=document.createElement('div')
  bar.className='siteNav'
  const back=button('返回片区',()=>{group=null;page=0;render(true)})
  const clear=button('清空',clearSearch)
  const title=document.createElement('b')
  bar.append(back,title,clear)
  const pager=document.createElement('div')
  pager.className='siteNav'
  const prev=button('上一页',()=>{page--;render(true)})
  const next=button('下一页',()=>{page++;render(true)})
  const position=document.createElement('span')
  pager.append(prev,position,next)
  list.before(bar)
  list.after(pager)
  let active,group,page=0,savedPage=0,searching=false
  function clearSearch(){
    field.value=''
    update()
    field.focus()
  }
  function update(){
    const query=!!field.value.trim()
    if(query&&!searching)savedPage=page
    if(query)page=0
    else if(searching)page=savedPage
    searching=query
    render()
  }
  function render(moveFocus=false){
    const root=!searching&&!group
    const rows=searching?search(field.value):group?.items??groups
    const pages=Math.ceil(rows.length/pageSize)
    clear.hidden=!searching
    back.hidden=root||searching
    title.textContent=searching?'全城搜索':root?groups.length+' 个片区':group.name
    $('siteCount').textContent=(root?items.length:rows.length)+' 个机位'
    pager.hidden=pages<=1
    prev.disabled=page===0
    next.disabled=page+1>=pages
    position.textContent=(page+1)+' / '+pages
    list.replaceChildren()
    const start=page*pageSize
    rows.slice(start,start+pageSize).forEach((row,i)=>{
      const b=button(row.name,()=>{
        if(root){group=row;page=0;render(true)}
        else select(row.id)
      })
      const small=document.createElement('small')
      if(root){
        b.dataset.area=row.name
        small.textContent=row.items.length+' ›'
        b.append(small)
      }else{
        b.dataset.site=row.id
        small.textContent=String(start+i+1).padStart(2,'0')
        b.prepend(small)
        b.title=row.group.name+' · '+row.name
      }
      if(active===row||active?.group===row){
        b.classList.add('active')
        b.setAttribute('aria-current','location')
      }
      list.append(b)
    })
    if(!rows.length)list.textContent='未找到，试试其他地标或街道'
    list.scrollTop=0
    if(moveFocus)list.firstElementChild?.focus()
  }
  field.oninput=update
  panel.onkeydown=e=>{
    if(e.isComposing||e.keyCode===229)return
    if(e.key==='Escape'){
      if(searching)clearSearch()
      else if(group)back.click()
      else return
      e.preventDefault()
      e.stopPropagation()
    }else if(e.target===field){
      if(e.key==='Enter')list.firstElementChild?.click()
      if(e.key==='ArrowDown'){e.preventDefault();list.firstElementChild?.focus()}
    }
  }
  render()
  return id=>{
    active=items.find(item=>item.id===id)
    if(active&&group&&!searching){
      group=active.group
      page=Math.floor(group.items.indexOf(active)/pageSize)
    }
    render()
  }
}
