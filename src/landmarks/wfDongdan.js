import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {buildWfDongdanEast} from './wfDongdanEast.js'
import {line,winding,hipped,equipment} from './wfUnion.js'
import {dongdanSites as sites,translationCourt} from './wfDongdanBounds.js'

// Dongdan North Street and Shuaifuyuan, west frontage and hospital courts.
// https://www.pumch.cn/azimuth.html
// https://www.openstreetmap.org/way/476128774
// https://www.openstreetmap.org/way/476128785
// 2025 June/December roof imagery. Exterior rows directly facing public
// streets follow the 2021 and 2023 panoramas. Courtyard elevations,
// heights, equipment sizes and setbacks are estimates.
const roof='roof',ground='ground',stone=0xc3b5a0,sill=0xe1d8ca,ash=0x999283
const tile=0x4b674e,slate=0x767469,metal=0x70706b,glass=0xbed4d3,iron=0x363634
const {PI,sin,cos}=Math
function perimeter(s,r,draw){
  const dir=winding(r)
  for(let i=0;i<r.length;i++){
    const e=line(s,r[i],r[(i+1)%r.length],dir)
    if(e.l>.76)draw(e,i)
  }
}

function top(s,x,z,h,w,d,H,a=0,col=stone){
  s.block('concrete',x,z,h,w,d,H,col,roof,a)
  s.block('metal',x,z,h+H,w+.21,d+.21,.16,ash,roof,a)
  for(const f of [-1,1])
    s.block('louver',x-f*d*.5*sin(a),z+f*d*.5*cos(a),h+.22,w*.74,.19,H-.4,metal,roof,a)
}

function wing(s,id,h,n,style='light'){
  const old=style==='brick',row=style==='strip',dark=style==='grey'
  const r=sites[id],holes=id===316?[translationCourt]:[]
  const col=old?0x918878:dark?0xa1988c:row?0xbfb4a2:0xddd5c7
  s.extrude(old?'hutongBrick':'stone',r,.14,h-.17,col,'building',holes)
  s.cap('concrete',r,h,old?tile:dark?0x68665e:0xbab6a8,roof,holes)
  function facade({box,pane,l},i){
    const pitch=(h-.94)/n,m=Math.max(1,Math.round(l/(row?4.88:old?3.34:3.71))),w=l/m
    box('granite',l/2,.094,.14,l,.25,.77,slate)
    box('stone',l/2,.17,h-.4,l+.27,.6,.52,old?slate:stone,roof)
    box('metal',l/2,.25,h+.12,l+.41,.74,.13,old?tile:metal,roof)
    if(l<2.6||id===289&&i===2||id===367&&i===7||id===316&&i===3||id===315&&i===3)return
    for(let j=0;j<m;j++){
      const u=w*(j+.5),W=w*(row?.94:old?.46:dark?.64:.72)
      if((id===310||id===316)&&j%4===2)
        box('stone',u-w*.5,.17,.91,.54,.49,h-1.24,sill)
      for(let k=0;k<n;k++){
        const y=1.24+pitch*k,H=pitch*(old?.617:.57)
        pane('plain',u,.123,y-.058,W+.169,H+.14,iron)
        pane(old?'darkGlass':'hotelGlass',u,.16,y,W,H,(j+k+i)%5===3?0x9eaba5:glass)
        if(w>2.1){
          for(const f of [-1,1])pane('anodized',u+W*f/6,.204,y,.064,H,old?slate:metal)
          pane('anodized',u,.21,y+H*.68,W,.066,metal)
        }
        box(old?'stone':'granite',u,.167,y-.17,W+.34,.38,.127,old?ash:sill)
        if(old){
          box('stone',u,.119,y+H+.09,W+.21,.27,.118,ash)
          pane('metal',u,.214,y+.34*H,W,.061,slate)
        }else if(row){
          box('metal',u,.126,y+H+.21,w-.023,.34,.231,0x898882)
        }
      }
    }
  }
  perimeter(s,r,facade)
  for(const hole of holes)perimeter(s,[...hole].reverse(),facade)
}

function innerCourt(s){
  wing(s,310,31.56,8)
  // Two open setbacks, the strip above the equipment court, and the
  // east terrace all sit at different levels in the December imagery.
  s.block('concrete',384.48,303.79,31.58,23.44,24.37,.51,0x61835e,roof,.01)
  s.block('concrete',418.59,305.51,31.58,20.76,18.72,.47,0x688763,roof,.01)
  for(const [x,z,w,d,H] of [[417.1,253.4,30.21,22.19,3.62],[422.4,279.8,16.51,25.64,2.48],
    [388.4,280.63,23.27,12.13,2.23],[383.17,348.23,16.15,16.27,3.39],
    [422.82,353.32,14.27,17.8,3.44],[407.33,315.4,7.28,50.81,1.64]])
    top(s,x,z,31.57,w,d,H,.006)
  for(const x of [381.72,390.69,423.27])equipment(s,x,290.23,31.59,2)
  for(const z of [324.8,329.3,333.8])equipment(s,383.86,z,31.62,5)
  s.block('stone',403.2,367.58,4.47,20.26,5.06,.53,sill,roof)
  for(const x of [394.28,400.03,405.77,411.6])s.block('granite',x,369.45,.19,.53,.43,4.31,ash)
  wing(s,316,26.88,7)
  wing(s,309,24.16,6,'strip')
  for(const x of [452.22,494.68])for(const z of [250.97,269.41,279.33])
    equipment(s,x,z,26.9,3,PI/2+.006)
  for(const z of [246.19,281.78]){
    top(s,474,z,26.92,30.02,5.29,1.66,.01)
    equipment(s,474,z,28.76,8,.01)
  }
  for(let i=0;i<9;i++)s.block('metal',459.36+i*3.72,251.82,26.9,.139,5.17,.41,metal,roof,.01)
  for(const x of [450.44,462.13,473.82,485.51])equipment(s,x,230.6,24.18,3,.005)
  wing(s,313,18.36,5,'brick')
  for(const [x,z,w,d,a] of [[449.9,341.31,43.87,11.2,PI/2+.012],[462.67,322.26,34.44,9.18,.016],
    [463.48,363.53,33.47,10.31,.018],[473.94,353.17,21.04,13.41,PI/2+.018]])
    hipped(s,x,z,18.36,w,d,1.77,a)
  wing(s,315,12.84,3,'grey')
  top(s,506.42,327.13,12.86,20.06,8.44,1.57,.029)
  for(const id of [302,303,294,295])wing(s,id,id===302?13.83:9.18,id===302?3:2,'brick')
  for(const [x,z,h,w,d,a] of [[342.92,366.14,13.83,39.32,14.61,PI/2+.044],
      [318.92,348.98,9.18,17.93,13.93,PI/2+.045],[335.81,426.02,9.18,25.31,12.67,.049],
      [333.37,447.72,9.18,28.71,25.74,.054]])
    hipped(s,x,z,h,w,d,2.43,a,[0x64675d,0x686b61,0x606459,0x72786a])
  const r=sites[295],gate=line(s,r[2],r[3],winding(r))
  gate.box('stone',12,1.21,.21,6.48,3.04,.31,ash,ground)
  gate.pane('darkGlass',12,.34,.51,4.19,3.27,0x636365)
  for(const f of [-1,1]){
    gate.box('granite',12+f*2.49,2.31,.5,.62,.66,2.98,stone)
    gate.box('metal',12+.44*f,.49,.58,.068,.184,3.02,iron)
  }
  gate.box('stone',12,1.49,3.47,6.31,3.34,.61,stone)
  hipped(s,...gate.p(12,1.49,4.08).slice(0,2),4.08,6.82,3.68,.74,.054)
}

// Public street references, Baidu Maps April 2021 and January 2023.
// 09002200122104191006156807C, 09002200122104191006239097C,
// 09002200122104191006327207C, 09002200122301060909399801C,
// 09002200122301091121017201C, 09002200122301091121145071C,
// 09002200122301091121307381C and 09002200122104271533241537C.
function lettering(s){
  const c=document.createElement('canvas')
  c.width=1024;c.height=1024
  const g=c.getContext('2d')
  g.textAlign='center';g.textBaseline='middle'
  const names=['吴 宪 大 楼','ABC  中国农业银行','北京协和医学院','KFC  肯德基','好利来','汉堡','转 化 楼','北京协和医院']
  names.forEach((name,i)=>{
    g.font='bold 106px "Noto Sans CJK SC",sans-serif'
    g.fillStyle=['#edd49b','#075848','#21483b','#fff8e2','#ac382c','#67301f','#e1d8be','#1d5441'][i]
    g.fillText(name,512,i*128+64,985)
  })
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const m=new T.MeshBasicMaterial({map,alphaTest:.26,side:T.DoubleSide})
  m.addEventListener('dispose',()=>map.dispose())
  s.material('dongdanText',m)
  return (e,i,u,d,h,w,H)=>{
    const a=e.p(u-w/2,d,h),b=e.p(u+w/2,d,h)
    const c=e.p(u+w/2,d,h+H),f=e.p(u-w/2,d,h+H)
    const v=1-i*.125
    s.face('dongdanText',[a,b,c,f],0xffffff,'building',[[0,v-.122],[1,v-.122],[1,v-.003],[0,v-.003]])
  }
}

function southResearch(s,text){
  // Wu Hsien Building. Deep red colonnade, tall glazed lobby,
  // darker plinth, and an uninterrupted bank of intake louvres.
  wing(s,289,29.18,8)
  const r=sites[289],e=line(s,r[2],r[3],winding(r)),{l,p,box,pane}=e
  const d=l/16
  box('granite',l/2,.25,.18,l,.56,8.93,0x895548)
  for(const y of [8.73,9.41,27.91,28.83])box('stone',l/2,.66,y,l+.43,1.42,.43,sill)
  for(let j=0;j<16;j++){
    const u=d*(j+.5),door=j===6||j===7||j===8
    if(!door){
      pane('louver',u,.566,.51,2.88,2.66,0x958f86)
      for(let k=0;k<15;k++)box('metal',u,.637,.59+k*.172,2.92,.161,.063,metal)
      pane('hotelGlass',u,.578,3.68,2.99,4.86,glass)
      for(const f of [-1,0,1])pane('anodized',u+f*.866,.629,3.67,.077,4.86,stone)
      for(const y of [5.01,6.91,7.61])pane('metal',u,.638,y,3.02,.076,stone)
    }
    for(let k=0;k<5;k++){
      const h=10.21+k*3.49
      box('stone',u,.069,h-.43,d-.019,.92,3.51,0xd8bfa9)
      pane('hotelGlass',u,.552,h,3.09,2.36,glass)
      for(const f of [-1,0,1])pane('metal',u+f*.84,.617,h,.079,2.36,sill)
      pane('metal',u,.622,h+1.68,3.18,.078,sill)
      box('stone',u,.356,h-.24,3.57,.687,.269,0xb69f8c)
    }
  }
  const mid=d*7.5
  box('granite',mid,1.41,.18,16.34,3.51,.229,ash,ground)
  pane('hotelGlass',mid,.729,.4,13.37,8.28,0x97a8a7)
  for(let i=-5;i<=5;i++)box('metal',mid+i*1.19,.786,.41,.069,.151,8.22,metal)
  for(const h of [1.12,3.47,5.76,7.85])box('metal',mid,.783,h,13.39,.187,.089,metal)
  for(const f of [-1,1]){
    for(const dx of [-1,1]){
      box('metal',mid+f*1.746+dx*.129,.913,.464,.074,.193,2.83,metal)
      box('anodized',mid+f*1.746+dx*.324,1.047,1.111,.066,.164,1.096,sill)
    }
    const [x,z]=p(mid+f*5.88,2.037,0)
    const ring=Array.from({length:20},(_,j)=>[x+.493*cos(PI*j/10),z+.493*sin(PI*j/10)])
    s.extrude('plain',ring,.41,8.29,0x8a1826)
    box('stone',mid+f*5.88,2.548,1.41,.601,.211,4.62,sill)
  }
  box('stone',mid,1.46,6.32,14.61,3.05,.59,stone)
  box('metal',mid,2.835,6.22,8.84,.51,2.18,0xbaa16a)
  box('plain',mid,3.102,6.344,8.53,.103,1.91,0x351e1b)
  text(e,0,mid,3.171,6.51,11.62,1.63)
  top(s,433.49,454.15,29.21,43.18,12.91,3.07,.02)
  for(const x of [406.12,461.82])equipment(s,x,452.26,29.23,3,.016)
}

function oldSchool(s){
  const r=sites[287],h=10.85
  s.extrude('stone',r,.18,h-.19,0xc7ba9e)
  s.cap('concrete',r,h,slate,roof)
  perimeter(s,r,({box,pane,l})=>{
    const n=Math.max(2,Math.round(l/4.06)),d=l/n
    box('granite',l/2,.14,.18,l,.42,.69,0x7e5447)
    for(const [y,depth,H] of [[5.41,.52,.27],[9.51,.77,.29],[9.82,1.01,.23],[10.12,1.41,.36],[10.69,.86,.39]])
      box('stone',l/2,.25,y,l+.37,depth,H,stone)
    for(let j=0;j<n;j++){
      const u=(j+.5)*d
      for(const y of [1.34,6.29]){
        pane('darkGlass',u,.163,y,d*.56,2.41,glass)
        for(const f of [-1,0,1])pane('anodized',u+f*d*.147,.21,y,.081,2.41,iron)
        pane('metal',u,.215,y+1.52,d*.59,.097,iron)
        box('stone',u,.218,y-.22,d*.59,.52,.19,sill)
        box('stone',u,.273,y+2.44,d*.64,.71,.251,sill)
      }
      const x=d*j
      box('stone',x,.33,.92,.689,.84,8.46,sill)
      for(const [y,w] of [[.75,.96],[1.11,.88],[9.03,.92],[9.34,1.07]])box('stone',x,.417,y,w,.954,.28,stone)
      for(let k=0;k<6;k++)box('stone',u+(k-2.5)*d/6,.79,9.89,.184,.362,.271,sill)
    }
  })
}

function eastStreet(s,text){
  const r=sites[316],e=line(s,r[3],r[0],winding(r))
  const {l,box,pane}=e
  const w=l/10
  pane('darkGlass',l/2,.21,.42,l-.41,8.37,glass)
  for(let j=0;j<10;j++){
    const u=(j+.5)*w
    for(let k=0;k<5;k++){
      const y=9.11+k*3.36
      pane('hotelGlass',u,.204,y,w-.67,2.57,glass)
      for(let i=-1;i<=1;i++)pane('metal',u+i*(w-.59)/4,.255,y,.083,2.61,iron)
      pane('metal',u,.266,y+1.72,w-.58,.084,iron)
      box('stone',u,.189,y-.33,w-.34,.54,.31,stone)
    }
    box('stone',j*w,.312,.32,.58,.81,26.31,sill)
  }
  for(let i=0;i<35;i++)box('metal',(i+.5)*l/35,.321,.39,.073,.173,7.16,metal)
  for(const h of [1.07,3.48,4.18,6.52])box('metal',l/2,.334,h,l,.187,.074,metal)
  for(let i=-2;i<=2;i++)box('granite',l/2+i*6.17,2.59,.21,.71,.69,6.22,ash)
  box('anodized',l/2,2.25,4.52,28.51,4.64,.74,metal)
  box('stone',l/2,.88,7.59,l+.21,1.98,.49,sill)
  text(e,6,l/2,4.61,4.579,6.21,.62)
  wing(s,367,22.16,6)
  const retail=(e,id,n,h)=>{
    const {box,pane,l}=e,w=l/n
    for(let j=0;j<n;j++){
      const u=w*(j+.5)
      box('stone',w*j,.61,.19,.69,1.24,4.02,stone)
      pane('hotelGlass',u,.16,.31,w-.39,3.91,glass)
      for(let k=-2;k<=2;k++)pane('metal',u+k*w*.177,.212,.35,.097,3.79,metal)
      for(let k=0;k<4;k++){
        const y=7.66+k*3.46
        if(y+1.75>h)continue
        pane('hotelGlass',u,.267,y,w*.65,1.76,0xbad6cb)
        for(const f of [-1,0,1])pane('metal',u+f*w*.156,.313,y,.067,1.76,sill)
      }
    }
    box('stone',l/2,.741,4.13,l+.143,1.62,2.64,sill)
    box('metal',l/2,.742,6.75,l+.234,1.82,.165,ash)
    if(id===315){
      box('anodized',l/2,.813,4.28,l,1.71,2.31,0x933c37)
      text(e,3,l/2,1.711,4.67,l*.78,1.42)
    }else if(id===367){
      text(e,4,l*.35,1.587,4.52,16.81,1.82)
    }else{
      box('anodized',l/2,.847,4.19,l,1.59,.31,0x087f73)
      if(l>11)text(e,1,l/2,1.603,4.79,-Math.min(19.13,l*.91),1.64)
    }
  }
  for(const [id,i,n,h] of [[315,3,3,12.84],[367,7,18,22.16]]){
    const b=sites[id]
    retail(line(s,b[i],b[(i+1)%b.length],winding(b)),id,n,h)
  }
  // Bank return beyond the south end of the long east range.
  const annex=[[473.71,445.76],[519.12,446.32],[518.82,459.46],[513.46,465.62],[473.31,465.08]]
  s.extrude('stone',annex,.19,21.93,0xe1d7c7)
  s.cap('concrete',annex,22.16,ash,roof)
  perimeter(s,annex,(e,i)=>{
    if(i===0)return
    retail(e,0,Math.max(1,Math.round(e.l/5.64)),22.16)
    for(const y of [20.67,21.88])e.box('metal',e.l/2,.43,y,e.l+.11,1.21,.32,0x77483c,roof)
    if(i===3)text(e,2,e.l/2,.31,19.31,-29.37,1.14)
  })
  top(s,496.43,454.22,22.17,27.82,8.35,1.76,.014)
  for(const z of [356.52,409.15,433.82])equipment(s,510.36,z,22.18,5,PI/2+.016)
}

export function buildWfDongdan(ctx){
  const s=apmShop(ctx),text=lettering(s)
  innerCourt(s)
  oldSchool(s)
  southResearch(s,text)
  eastStreet(s,text)
  wing(s,288,23.86,6,'grey')
  wing(s,290,23.74,6,'grey')
  wing(s,368,21.17,6,'grey')
  for(const [id,h] of [[137,4.58],[308,4.17],[291,5.64],[293,3.19]])wing(s,id,h,1,'grey')
  for(const id of [292,311,312])s.cap('paver',sites[id],.192,ash,ground)
  for(const [x,z,w,n] of [[402.6,419.47,47.12,11],[453.76,421.72,21.33,5]]){
    top(s,x,z,23.91,w,7.31,1.62,.029)
    equipment(s,x,z,25.73,n,.029)
  }
  s.finish()
  buildWfDongdanEast(ctx)
}
