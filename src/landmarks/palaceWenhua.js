import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'
import {signs} from './palaceSurface.js'

// 文华殿、主敬殿、文华门、本仁殿、集义殿.
// https://zh.wikipedia.org/wiki/文华殿 (建筑, citing Palace Museum B2627)
// https://www.dpm.org.cn/explore/building/236513.html (pool to the north)
// https://commons.wikimedia.org/wiki/File:文华殿.JPG
// https://commons.wikimedia.org/wiki/File:Gate_of_Literary_Glory_2015_December.jpg
// © OpenStreetMap contributors, ODbL. The three connected volumes share
// 43519304. Ends of the neck, in local metres, are n=200.28–201.26 and
// 210.47–210.85. Keep the pond, bridge and 40478704 beyond its north edge.
// Wing and gate ridges follow 41657453, 40478701, 40478705. Check the
// breaks against 2025 June and December Beijing-3, 1_0_-1 and 1_0_0.
// Heights, bay ratios, painted details, concealed doors, rear and side
// elevations are photo estimates. Only the exterior is modelled.
const B='building',R='roof',W='wall',stone=0xe5dfd2,red=0x942e24,gold=0xd7a353
const dark=0x48211d,blue=0x284354,jade=0x285b4f,deck=1.68

function podium({block},x,n,w,d,z){
  block('base',x,n,.083,w,d,.21,0xb2aba0,B,2.56)
  block('base',x,n,.293,w-.21,d-.21,z-.566,0xa5a19b,W,2.13)
  block('panel',x,n,z-.273,w-.02,d-.02,.128,0xd0c9bc,B,2.04)
  block('path',x,n,z-.145,w+.11,d+.11,.145,stone,B,1.51)
}

function post({drum},u,v,z,top,r){
  drum('base',u,v,z,r*1.49,r*1.34,.174,stone,B,10)
  drum('plain',u,v,z+.174,r*1.3,r*1.03,.091,0xb0aaa0,B,10)
  drum('column',u,v,z+.265,r,.945*r,top-z-.265,0xd18f81,B)
  drum('cuff',u,v,top-.124,r*.962,r*1.055,r*1.97,0xf3d8af,B,10)
}

// Ends of the principal beams, bracket arms and backing ties. Height is
// measured to the soffit. The shorter cross arms project beyond the frieze.
function beam({block},nodes,v,y,h,side,small=false){
  const w=nodes.at(-1)-nodes[0],rise=h-y
  block('tieLower',0,v,y,w+.55,.53,rise*.33,0xf5e6d4,B,5.8)
  block('dougong',0,v+side*.16,y+rise*.33,w+.64,.53,rise*.49,0xf3dcc4,B,2.74)
  block('tie',0,v+side*.37,y+rise*.82,w+.75,.62,rise*.18,0xf5e4d1,B,3.42)
  for(let i=1;i<nodes.length;i++){
    const l=nodes[i-1],gap=nodes[i]-l,count=Math.round(gap/(small?1.42:1.39))
    for(let j=0;j<count;j++){
      const u=l+gap*(j+.5)/count
      for(let k=0;k<(small?1:2);k++){
        const b=v+side*(.452+.219*k),t=y+rise*(.35+.195*k)
        block('plain',u,b,t,.182,.55+k*.42,.127,jade,B)
        block('plain',u,b+side*(.19+.2*k),t+.127,.72+.176*k,.167,.088,blue,B)
        block('plain',u,b+side*(.285+.21*k),t+.027,.11,.035,.082,gold,B)
      }
    }
  }
}

// Central bay has six lattice doors. The four lights of every other bay
// share a solid sill. On the public side the middle two leaves stand open.
function screen({band,block},l,r,v,k,z,y,door,open,small=false){
  const count=door?6:4,step=(r-l)/count
  const sill=z+(door?.065:small?.79:1.13),bottom=sill+(door?small?.89:1.25:.16)
  const panel=(mat,a,b,low,high,offset,col)=>band(mat,[a,v+k*offset,low],[b,v+k*offset,low],high-low,col,B)
  if(!door){
    block('plaster',(l+r)/2,v,z,r-l,.34,sill-z,0xe5beb3,W)
    block('base',(l+r)/2,v,z,r-l,.42,.38,0xbcb3a6,B,1.91)
    block('plain',(l+r)/2,v,sill-.14,r-l,.47,.14,red,B)
  }
  if(open){
    const a=l+2*step,b=r-2*step
    panel('plain',l,a,sill,y,-.11,dark)
    panel('plain',b,r,sill,y,-.11,dark)
    panel('plain',a,b,z,y,-2.85,0x221c19)
    block('plain',(a+b)/2,v-k*1.425,z+.003,b-a,2.85,.028,0x534944,B)
    block('plain',(a+b)/2,v,z,b-a,.17,.097,dark,B)
    for(const u of [a,b]){
      block('plain',u,v-k*1.45,z,.12,2.9,y-z,0x321e18,B)
      block('door',u,v-k*step*.47,sill,.159,step,y-sill,0xd7967d,B)
    }
  }else panel('plain',l,r,sill,y,-.11,dark)
  for(let j=0;j<count;j++){
    const a=l+j*step,b=a+step
    if(open&&(j===2||j===3))continue
    panel('door',a,b,sill,bottom,.025,0xd6a996)
    panel('lattice',a+.058,b-.058,bottom,y-.151,.055,0xe0bf9f)
    for(const q of [a,b])panel('plain',q-.032,q+.032,sill,y,.093,red)
    panel('plain',a,b,bottom-.056,bottom+.045,.104,red)
    panel('plain',a,b,bottom+.045,bottom+.064,.106,gold)
  }
  panel('tieLower',l,r,y-.137,y,.122,0xedd7b6)
}

function tablet({block,quad},v,y){
  // 文華殿, simplified brush strokes on the vertical blue tablet.
  block('plain',0,v,y,1.52,.19,1.89,0x7d291d,B)
  block('plain',0,v-.112,y+.076,1.34,.075,1.736,gold,B)
  block('plain',0,v-.17,y+.114,1.26,.062,1.66,0x193a79,B)
  const wen=[[5,0,6,2],[0,3,12,3],[3,4,5,8,9,11,12,12],[9,3,7,7,4,10,0,12]]
  const hua=[[1,1.6,11,1.6],[4,0,4,3],[8,0,8,3],[1,4,11,4],[6,4,6,12],
    [3,4,3,9],[9,4,9,9],[0,6.5,12,6.5],[1,9,11,9]]
  const dian=[[1,1,6,1,6,3,1,3],[1,1,1,8,0,11],[3,4,3,9],[5,4,5,9],[1,6,6,6],
    [1,9,6,9],[3,9,1,12],[4,9,6,12],[7,5,8,3,8,1,11,1,11,4,12,4],[7,6,11,6,10,9,7,12],[8,6,9,9,12,12]]
  for(const [row,glyph] of [wen,hua,dian].entries())for(const line of glyph){
    for(let i=2;i<line.length;i+=2){
      const a=Math.atan2(line[i+1]-line[i-1],line[i]-line[i-2])
      const p=(j,s)=>[(line[j]-6)*.042-s*.02*Math.sin(a),v-.21,
        y+1.69-row*.512-.036*line[j+1]-s*.02*Math.cos(a)]
      quad('plain',[p(i-2,-1),p(i,-1),p(i,1),p(i-2,1)],0xf0c266,B)
    }
  }
}

function hall(shop,rear){
  const f=frame(shop,rear?187.25:186.87,rear?219.49:190.14,-.0106)
  const {block,band}=f
  const w=32.48,d=rear?14.06:17.85,h=rear?7.62:8.09,y=h-1.74
  const nodes=[-w/2,-10.27,-3.96,3.96,10.27,w/2]
  podium(f,0,0,w+2.12,d+2.06,deck)
  for(const k of signs){
    const v=k*d/2,join=rear?k<0:k>0
    for(const u of nodes)post(f,u,v,deck,y,.3)
    for(let j=1;j<3;j++)post(f,k*w/2,d*(j/3-.5),deck,y,.3)
    for(let j=0;j<5;j++){
      if(join&&j===2)continue
      screen(f,nodes[j]+.17,nodes[j+1]-.17,v-k*.14,k,deck,y,j===2,!rear&&k<0&&j===2)
    }
    beam(f,nodes,v,y,h,k)
    // The square window is centred on the gable wall, between the posts.
    const x=k*(w/2-.32)
    block('plaster',x,0,deck,.53,d-.27,y-deck,0xf0bfb0,W)
    block('base',x,0,deck,.66,d-.19,.57,0xccc4b8,B,2.32)
    const a=k*(w/2+.017)
    block('plain',a,0,deck+1.18,.17,2.56,2.56,red,B)
    band('lattice',[a+k*.096,-1.14,deck+1.31],[a+k*.096,1.14,deck+1.31],2.28,0xdec5a0,B,2)
    block('tie',k*w/2,0,y,.69,d,h-y,0xe8d7be,B,3.31)
  }
  block('plain',0,0,y,w,d,.15,dark,B)
  if(!rear){
    block('plain',0,-d/2-.72,y+.09,1.31,1.03,1.18,dark,B)
    tablet(f,-d/2-1.28,y-.55)
  }
  palaceRoof(f,0,0,36.01,rear?17.93:21.89,h,rear?4.86:5.51,28.4,0,1,false,true)
}

// Three linked bays, with a longitudinal ridge that dies into each hall's
// inward roof slope. At each tile run, invert that slope to find the valley.
function passage(shop){
  const f=frame(shop,187.04,205.79,Math.PI/2-.0106)
  const {grid,block}=f,nodes=[-6.83,-2.23,2.37,6.68]
  podium(f,-.075,0,13.46,12.23,deck-.007)
  for(const k of signs){
    const v=k*5.34
    for(const u of nodes)post(f,u,v,deck,6.47,.232)
    for(let i=0;i<3;i++)screen(f,nodes[i]+.141,nodes[i+1]-.141,v-k*.161,k,deck,6.47,false,false)
    beam(f,nodes,v,6.47,7.79,k,true)
    const run=(z,h,rise)=>Math.max(0,(Math.sqrt(.51**2+1.96*Math.max(0,(z-h)/rise))-.51)/.98)
    const rows=[]
    for(let j=0;j<=12;j++){
      const t=j/12,h=7.79+3.35*t*(.54+.46*t)
      const l=-4.706-10.945*run(h+.095,8.09,5.51)
      const r=4.736+8.965*run(h+.095,7.62,4.86)
      const row=[]
      for(let i=0;i<=128;i++){
        const u=Math.max(l,Math.min(r,(i-64)*.203))
        row.push([[u,k*6.39*(1-t),h+.061*(i%2&&u>l&&u<r?1:0)],u/2.77,t*3.91])
      }
      rows.push(row)
    }
    grid('glaze',rows,0xffebca,R)
    block('plain',0,k*6.32,7.61,9.45,.16,.18,0x92472d,R)
  }
  block('ridge',-.31,0,11.079,26.42,.5,.43,0xffefc8,R,2.63)
}

// Three high stone flights at the south face. The centre flight is split
// by a broad inclined panel. OSM steps 41657448, 41657449 and 41657451.
function stair({block,quad},x,n,w,run,top,ramp=0){
  const h=top-.101,count=Math.ceil(h/.155),step=run/count
  for(let j=0;j<count;j++){
    const v=n-run+(j+.5)*step,rise=h*(j+1)/count
    if(!ramp)block('base',x,v,.101,w,step,rise,stone,B,1.62)
    else for(const k of signs)block('base',x+k*(w+ramp)/4,v,.101,(w-ramp)/2,step,rise,stone,B)
  }
  const incline=(u,span,r)=>{
    const p=(s,t,h=0)=>[u+s*span/2,n-run*(1-t),.101+t*(top-.101)+h]
    quad('slab',[p(-1,0,r),p(1,0,r),p(1,1,r),p(-1,1,r)],stone,B,1,run/1.19)
    for(const k of signs)quad('base',[p(k,0),p(k,1,-h),p(k,1,r),p(k,0,r)],0xb6afa1,B)
  }
  if(ramp)incline(x,ramp,.101)
  for(const k of signs)incline(x+k*(w/2+.215),.43,.126)
}

// 2015 frontage: the central doors open through the gate, paired bronze
// studs on closed side doors, gilded outline panels on each shoulder.
function gate(shop){
  const f=frame(shop,186.69,144.6,-.0186),{block,drum,quad}=f
  const nodes=[-14.46,-10.08,-3.82,3.82,10.08,14.46],h=7.62,y=5.9
  podium(f,0,0,32.32,16.07,deck)
  for(const k of signs){
    for(const u of nodes)post(f,u,k*6.22,deck,y,.291)
    post(f,14.46*k,0,deck,y,.291)
    beam(f,nodes,k*6.22,y,h,k)
    block('tie',14.46*k,0,y,.68,12.51,h-y,0xf9e3c8,B,3.1)
    block('plaster',14.17*k,0,deck,.62,12.45,y-deck,0xedc0ab,W)
    block('base',14.17*k,0,deck,.81,12.3,.59,0xd9d0c5,B)
    block('plaster',k*12.16,0,deck,4.21,11.96,y-deck,0xeec0b7,W)
    block('base',k*12.16,0,deck,4.22,12.13,.68,0xd9d0c5,B)
  }
  for(let i=1;i<=3;i++){
    const x=(nodes[i+1]+nodes[i])/2,r=i===2?1.79:1.25,head=i===2?5.31:4.76
    block('column',x,0,head,r*2,.38,y-head,0xcf9080,B)
    for(const k of signs){
      const edge=k<0?nodes[i]:nodes[i+1],p=x+k*r,m=(edge+p)/2,w=Math.abs(edge-p)
      block('column',m,0,deck,w,.397,y-deck,0xc77d70,B)
      if(k<0||i===3)post(f,edge,0,deck,y,.239)
      for(const side of signs)for(const [base,top] of [[deck+.18,deck+1.31],[deck+1.55,y-.24]]){
        const n=side*.212
        for(const z of [base,top])block('plain',m,n,z,w-.43,.026,.03,gold,B)
        for(const j of signs)block('plain',m+j*(w/2-.215),n,base,.032,.026,top-base,gold,B)
      }
      if(i===2)block('door',p,r/2,deck,.139,r,head-deck,0xd49982,B)
    }
    if(i!==2){
      block('door',x,0,deck,2*r,.158,head-deck,0xb6705e,B)
      for(const s of signs){
        for(let j=-4;j<=4;j++)for(let k=0;k<9;k++){
          drum('plain',x+j*.27,s*.096,deck+.261+.316*k,.037,.037,.07,gold,B,5)
        }
        block('plain',x,s*.095,deck,.036,.037,head-deck,0x63241c,B)
      }
    }
  }
  block('tie',0,0,y,29.1,.58,.56,0xf3e5ce,B,4.15)
  quad('plain',[[-14.4,-6.22,y],[14.4,-6.22,y],[14.4,6.22,y],[-14.4,6.22,y]],dark,B)
  block('plain',0,0,y,29.12,12.46,.21,dark,B)
  palaceRoof(f,0,0,32.81,16.51,h,4.52,25.23,0,1,false,true)
  stair(f,-.02,-8.066,4.94,4.52,deck,2.11)
  for(const k of signs)stair(f,-.31+k*6.94,-8.066,3.25,4.33,deck)
}

function wing(shop,east){
  const f=frame(shop,east?212.6:160.22,east?165.56:166.52,(east?-1:1)*Math.PI/2-.016)
  const {block,grid,face,band}=f,w=26.4,d=east?9.64:10.76,h=5.39,rise=east?2.79:3.12
  const y=4.15,deck=.713,nodes=[-12.48,-7.81,-2.83,2.83,7.81,12.48]
  podium(f,0,0,26.12,d-.43,deck)
  const v=-d/2+1.04
  for(const u of nodes)post(f,u,v,deck,y,.226)
  for(let j=0;j<5;j++)screen(f,nodes[j]+.169,nodes[j+1]-.169,v+.2,-1,deck,y,j===2,false,true)
  beam(f,nodes,v,y,h,-1,true)
  block('plaster',0,d/2-.56,deck,w-.24,.62,h-deck,0xe4b4aa,W)
  block('base',0,d/2-.56,deck,w-.23,.71,.52,0xbab1a7,W,2.73)
  block('plain',0,0,y,w-.16,d-1.14,.14,dark,B)
  for(const k of signs){
    block('plaster',k*(w/2-.37),0,deck,.63,d-.94,h-deck,0xe6bdad,W)
    const rows=[],at=t=>h+rise*t*(.53+.47*t)
    for(let j=0;j<=7;j++){
      const t=j/7,row=[]
      for(let i=0;i<=174;i++)row.push([[(i/174-.5)*w,k*d/2*(1-t),at(t)+i%2*.071],i/16,t*3.2])
      rows.push(row)
      if(!j)continue
      const p=(s,u)=>[k*w/2,s*d/2*(1-u),at(u)]
      const panel=[p(-1,t-1/7),p(1,t-1/7),p(1,t)]
      if(j<7)panel.push(p(-1,t))
      face('plain',panel,0x973326,W)
      for(const s of signs)band('ridge',p(s,t-1/7),p(s,t),.216,0xf3d19a,R)
    }
    grid('glaze',rows,0xffefcd,R)
    band('plain',[-w/2,k*d/2,h],[w/2,k*d/2,h],-.17,0x8a4329,R)
  }
  block('ridge',0,0,h+rise-.057,w+.19,.451,.42,0xffedc1,R,2.57)
  stair(f,0,-d/2+.16,3.48,1.33,deck)
}

// 655912175/176 are recessed gardens relative to the raised axial walk.
// Fit the wall stubs and lateral paths to the two different court widths.
function court(shop){
  const {block}=shop
  const stoneRun=(x,n,u,v,w,z,material='path')=>{
    const f=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x))
    f.block(material,0,0,.09,Math.hypot(u-x,v-n),w,z-.09,0xddd4c5,'road',1.35)
  }
  const parapet=(x,n,u,v)=>{
    const f=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x)),w=Math.hypot(u-x,v-n)
    f.block('base',0,0,.088,w,.68,.48,0xb7afa2,W,2.31)
    f.block('plaster',0,0,.568,w,.61,2.96,0xe4b7a8,W)
    f.block('glaze',0,0,3.528,w,.86,.22,0xe4b365,R,2.1)
    f.block('plain',0,0,3.748,w,.33,.14,0xe1a850,R)
  }
  for(const points of [[154.56,138.16,172.3,138.16],[201.01,137.93,217.1,137.74],
    [154.56,138.16,154.77,153.51],[217.1,137.74,217.32,152.46],
    [154.82,179.84,155.84,214.72],[217.66,178.7,217.83,216.55],
    [155.84,214.72,171.1,214.76],[203.29,216.9,217.83,216.55]])parapet(...points)
  const f=frame(shop,186.54,166.02,-.012)
  // Three separate runs, with the pale stone axis proud of the darker pavers.
  podium(f,0,-2.5,9.27,21.67,deck)
  podium(f,0,11.3,15.36,6.12,deck-.006)
  f.block('court',0,-2.5,deck+.007,8.53,21.63,0,0x979292,'road',.68)
  f.block('path',0,.62,deck+.023,1.67,27.86,0,0xe7dfce,'road',1.24)
  for(const k of signs){
    f.block('court',k*11.29,-.19,.109,13.11,20.43,0,0x879075,'green',2.23)
    stoneRun(186.47+k*19.23,152.99,186.74+k*19.14,214.17,1.61,.138)
    stoneRun(186.45+k*4.62,163.17,186.46+k*12.2,164.89,1.12,.139)
    stoneRun(186.46+k*12.2,164.89,186.72+k*16.1,168.49,1.13,.14)
    for(const n of [162.66,172.77]){
      const s=frame(shop,186.53+k*4.69,n,-k*Math.PI/2)
      stair(s,0,0,1.44,2.82,deck)
    }
  }
  block('path',186.43,121.34,.105,8.06,21.31,0,0xc9bfb1,'road',1.66)
  block('path',186.43,121.34,.119,2.07,21.35,0,0xe7decf,'road',1.32)
}

export const wenhuaTrees=[
  [172.43,158.11,9.1,3.64],[176.75,167.41,11.41,3.31],[172.14,171.03,9.35,3.4],
  [196.03,167.7,10.28,3.21],[199.32,171.49,9.73,3.05],[200.21,157.81,8.77,3.48],
  [160.09,183.38,8.66,3.63],[160.31,191.57,9.92,3.81],[160.89,201.8,9.36,4.01],
  [161.22,210.54,9.88,3.65],[209.86,182.45,8.91,3.77],[210.14,190.99,9.85,3.93],
  [210.43,198.37,9.6,3.72],[210.58,206.36,10.25,3.93],[210.69,213.51,8.64,3.29],
  [159.88,146.03,7.64,3.45],[211.24,145.79,8.12,3.6]
]

export function buildWenhua(shop,ways){
  const ids=[]
  for(const [id,build] of [[43519304,()=>{hall(shop,false);hall(shop,true);passage(shop);court(shop)}],
    [40478705,()=>gate(shop)],[41657453,()=>wing(shop,true)],[40478701,()=>wing(shop,false)]]){
    if(!ways.has(id))continue
    build()
    ids.push(id)
  }
  return ids
}
