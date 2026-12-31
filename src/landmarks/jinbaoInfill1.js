// gardens7/1_-1 原始分米环（这十面均无内孔）。164 未关联减面审 22 = mask.open 142。
// 373 无 OSM，夏季东南树冠延续到路边，冬季南北亮度近乎一致，不能确认独立屋盖，保留原面。
// 双季正射仅约束明暗分区；坡向、脊线、材料及门窗均推断。高度取源顶标高。
const sites = [
  [349,636389220,'浅青拼顶小楼',3.1,90,[15905,-4915,15759,-4915,15759,-4771,15905,-4771]],
  [361,636389225,'巷西口灰房',3.1,235,[16314,-4924,16316,-5097,16170,-5099,16167,-4926]],
  [1069,636389228,'北向长排房',3.1,178,[18589,-4044,17933,-4031,17936,-3880,18592,-3894]],
  [1165,1353535299,'路北窄间',4.2,10,[19709,-4972,19636,-4972,19635,-4930,19708,-4929]],
  [1201,1353573363,'连院东厢',4.6,24,[19996,-4669,19850,-4668,19851,-4609,19996,-4610]],
  [1213,1353573351,'巷北正房',4.6,352,[19794,-4197,19644,-4199,19644,-4140,19794,-4139]],
  [1225,null,'巷南长屋',4.6,164,[19676,-4069,19369,-4075,19369,-4032,19675,-4027]],
  [1237,null,'斜院高房',5.5,28,[19688,-3561,19717,-3708,19600,-3731,19571,-3584]],
  [1249,null,'东段联排',4.6,191,[20011,-4052,19810,-4051,19810,-4009,20011,-4010]],
  [1273,null,'蓝灰角屋',4.6,14,[20422,-3621,20415,-3558,20499,-3549,20506,-3612]]
]
const rings=sites.map(r=>r[5].reduce((p,x,i,a)=>i%2?p:[...p,[x/10,a[i+1]/10]],[]))
const geo=([x,z])=>[116.3908+x/85500,39.914-z/111034]
export const bounds=rings.map(r=>r.map(geo))
export const modeled=sites.map(([i,id])=>['ji1b'+i,[id??`gardens7/1_-1/${i}`]])
export const views=Object.fromEntries(sites.map(([i,,name,h,yaw],k)=>{
  const r=rings[k],mid=r[0].map((_,j)=>r.reduce((s,p)=>s+p[j]/4,0))
  return ['ji1b'+i,['金宝街·'+name,'东城区','金宝街',...geo(mid),16+1.45*Math.hypot(r[0][0]-r[2][0],r[0][1]-r[2][1]),yaw,43,h/2]]
}))

export function draw(shop){
  // Local u east, v south. Only interpolate within the surveyed quadrilateral.
  function pen(index,nw,eave,brick){
    const k=sites.findIndex(r=>r[0]===index),ring=rings[k],top=sites[k][3]
    const [a,b,c,d]=[0,1,2,3].map(i=>ring[(nw+i)%4])
    const mix=(p,q,t)=>p.map((x,j)=>x+(q[j]-x)*t)
    const xy=(u,v)=>mix(mix(a,d,u),mix(b,c,u),v)
    const pt=([u,v,h=top])=>[...xy(u,v),h]
    const face=(material,verts,color,kind)=>shop.face(material,verts.map(pt),color,kind)
    const roof=(color,...vertices)=>face('metal',vertices,color,'roof')
    // Close only exposed roof edges. No projecting trim or applied window planes.
    function edge(p,q){
      const verts=[[...p.slice(0,2),eave],[...q.slice(0,2),eave]]
      if(q[2]!==eave)verts.push(q)
      if(p[2]!==eave)verts.push(p)
      if(verts.length>2)face('hutongBrick',verts,brick,'building')
    }
    function panel(color,...points){
      roof(color,...points)
      points.forEach((p,i)=>{
        const q=points[(i+1)%points.length]
        if([0,1].some(j=>p[j]===q[j]&&(p[j]===0||p[j]===1)))edge(p,q)
      })
    }
    // Opening intervals are measured along each clockwise wall from its first corner.
    function wall(side,...openings){
      const j='WSEN'.indexOf(side),start=ring[(nw+j)%4],end=ring[(nw+j+1)%4]
      const at=(t,h)=>[...mix(start,end,t),h]
      const strip=(l,r,y,h,m='hutongBrick',color=brick)=>{
        if(r>l&&h>y)shop.band(m,at(l,y),at(r,y),h-y,color,'building',Math.hypot(start[0]-end[0],start[1]-end[1])*(r-l),h-y)
      }
      let last=0
      for(const [l,r,y=1,h=2.35] of openings){
        strip(last,l,0,eave);strip(l,r,0,y);strip(l,r,h,eave)
        const half=(r-l)*.48
        strip(l,l+half,y,h,y?'glass':'metal',y?0x52646a:0x644e40)
        strip(l+half,r-half,y,h,'metal',0x353b39)
        strip(r-half,r,y,h,y?'glass':'metal',y?0x59696d:0x59473d)
        last=r
      }
      strip(last,1,0,eave)
    }
    return {wall,panel}
  }
  // 349: summer centre bright, east cyan; winter boundary shifted. Low three-strip cover.
  {
    const {wall,panel}=pen(349,1,2.84,0xbab8ac)
    wall('W');wall('N',[.18,.38,1.6],[.6,.8,1.6]);wall('S',[.14,.32],[.52,.84])
    wall('E',[.08,.28],[.39,.56,0],[.64,.91]) // 59174507 east
    panel(0x819798,[0,0,2.9],[0,1,2.84],[.22,1,2.91],[.22,0,2.97])
    panel(0xc1cdca,[.22,0,2.97],[.22,1,2.91],[.62,1,3.04],[.62,0])
    panel(0x79999f,[.62,0],[.62,1,3.04],[1,1,2.86],[1,0,2.92])
  }
  // 361: even summer field with a dark line near the south end; short return slope.
  {
    const {wall,panel}=pen(361,2,2.68,0xaaa79f)
    wall('W',[.12,.32],[.44,.59],[.76,.88,0]);wall('S',[.1,.35],[.46,.67],[.75,.9]);wall('E');wall('N',[.35,.65,1.68])
    panel(0x828580,[0,0,2.81],[0,.82],[1,.82],[1,0,2.81])
    panel(0x616763,[0,.82],[0,1,2.68],[1,1,2.68],[1,.82])
  }
  // 1069: 65 m north front on 24476295. Weak transverse gradient, darker west end.
  {
    const {wall,panel}=pen(1069,1,2.77,0xb6afa2)
    wall('W',[.36,.64,0]);wall('E',[.18,.39],[.6,.81]);wall('S',[.12,.19,1.5],[.32,.42,1.5],[.65,.75,1.5],[.84,.91,1.5])
    wall('N',[.03,.11],[.13,.18,0],[.21,.29],[.32,.4],[.44,.5,0],[.53,.62],[.65,.73],[.76,.82,0],[.85,.96])
    panel(0x696d6e,[0,0,2.77],[0,1,2.94],[.19,1,2.94],[.19,0,2.77])
    panel(0x858988,[.19,0,2.77],[.19,1,2.94],[1,1,2.94],[1,0,2.77])
    // Low ridge cap inset from both ends.
    shop.extrude('metal',[[1810,-397.6],[1810,-397.2],[1852,-398.1],[1852,-398.5]],2.83,.27,0x757978,'roof')
  }
  // 1165: central dark stripe in June, indistinct December shadow. Fold to centre drain.
  {
    const {wall,panel}=pen(1165,1,3.86,0xa69c90)
    wall('S',[.08,.42,0,2.95],[.53,.92,.76,2.95]);wall('W');wall('E',[.27,.7,2.36,3.12]);wall('N')
    panel(0x85817b,[0,0],[0,.44,3.86],[1,.44,3.86],[1,0])
    panel(0x94918c,[0,.44,3.86],[0,1,4.16],[1,1,4.16],[1,.44,3.86])
  }
  // 1201: 1202 west party wall. Winter maximum near north fifth.
  {
    const {wall,panel}=pen(1201,1,3.38,0xb7aa99)
    wall('W');wall('E');wall('N',[.12,.26,1.84,2.64],[.7,.84,1.84,2.64]);wall('S',[.09,.27],[.34,.48,0,2.62],[.55,.71],[.77,.93])
    panel(0x999289,[0,0,3.76],[0,.29],[1,.29],[1,0,3.76])
    panel(0x77726c,[0,.29],[0,1,3.38],[1,1,3.38],[1,.29])
  }
  // 1213: 1214 west; both seasons north bright / south shaded, hipped east termination.
  {
    const {wall,panel}=pen(1213,1,3.25,0xada193)
    wall('W');wall('N');wall('E',[.34,.66,1.35,2.55]);wall('S',[.07,.2],[.25,.39],[.43,.57,0,2.8],[.61,.75],[.8,.93])
    const tip=[.84,.38],ne=[1,0,3.25],se=[1,1,3.25]
    panel(0xa29a90,[0,0,3.25],[0,.38],tip,ne)
    panel(0x706963,[0,.38],[0,1,3.25],se,tip)
    panel(0x837c73,tip,se,ne)
  }
  // 1225: sustained brighter eastern third, north-facing row opposite 1213.
  {
    const {wall,panel}=pen(1225,1,3.65,0xbeb4a6)
    wall('W');wall('E');wall('S',[.28,.39,1.9,2.8],[.64,.75,1.9,2.8])
    wall('N',[.04,.15,.65,2.7],[.18,.25,0,2.72],[.29,.4],[.43,.55],[.58,.65,0,2.6],[.69,.8],[.85,.95])
    panel(0x938c83,[0,0,4.32],[0,1,3.65],[.59,1,3.65],[.59,0,4.32])
    panel(0xb0aaa0,[.59,0,4.32],[.59,1,3.65],[1,1,3.93],[1,0])
  }
  // 1237: skew courtyard. Pale centre, slightly darker ends; restrained four slopes.
  {
    const {wall,panel}=pen(1237,2,4.05,0xb2a699)
    wall('W');wall('E');wall('N',[.22,.4,2.35,3.3],[.6,.78,2.35,3.3]);wall('S',[.1,.29,.87,2.95],[.38,.62,0,3.12],[.71,.9,.87,2.95])
    const n=[.48,.29],s=[.48,.74],a=[0,0,4.05],b=[0,1,4.05],c=[1,1,4.05],d=[1,0,4.05]
    panel(0x918b82,a,b,s,n);panel(0x857e76,b,c,s);panel(0x9b968e,s,c,d,n);panel(0xaaa298,a,n,d)
  }
  // 1249: broad central dim zone, light east end only in summer. Shallow cross fall.
  {
    const {wall,panel}=pen(1249,1,3.89,0x9f998f)
    wall('W');wall('S',[.24,.45],[.61,.79]);wall('E',[.31,.68,1.6,2.51])
    wall('N',[.04,.16,0,2.85],[.21,.34],[.4,.54],[.62,.73,0],[.78,.95])
    panel(0x807e77,[0,0,4.48],[0,1,4.28],[.52,1,3.89],[.52,0,4.09])
    panel(0x736f69,[.52,0,4.09],[.52,1,3.89],[.81,1,4.2],[.81,0,4.4])
    panel(0x949089,[.81,0,4.4],[.81,1,4.2],[1,1,4.4],[1,0])
  }
  // 1273: spans x=2048. Dark blue in both grids; eastern bevel inferred.
  {
    const {wall,panel}=pen(1273,0,3.74,0xa8a39a)
    wall('W',[.22,.55,1.42,2.7]);wall('N');wall('E');wall('S',[.1,.38,.8,2.62],[.56,.79,0,2.62])
    panel(0x424e60,[0,0,4.25],[0,1,3.74],[.79,1,4.09],[.79,0])
    panel(0x596779,[.79,0],[.79,1,4.09],[1,1,3.74],[1,0,4.25])
  }
}
