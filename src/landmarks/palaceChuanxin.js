import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'

// 传心殿祭祀院. https://zh.wikipedia.org/wiki/传心殿 citing Palace Museum
// www.dpm.org.cn/www_oldweb/China/phoweb/BuildingPage/6/B2634.htm.
// North-facing 治牲所, three-bay 悬山 景行门, five-bay 硬山 传心殿,
// 大庖井 east of the gate approach and a separate service yard to the rear.
// © OpenStreetMap contributors, ODbL. Court walls 41657447 & 42681365.
// 2025 June and December Beijing-3 imagery, 1_0_-1 / 1_0_0. Both show
// the inset gate roof and a narrow tile join behind the main ridge.
// Measurements are in metres. The inner court is about 25 by 100 m.
// Roof heights and finishes, inferred rear room functions, well location
// and gate fittings are approximate. The grove obscures the east entrance.
const B='building',R='roof',W='wall',red=0x902b21,stone=0xded7c8
const dark=0x5e2b21,grey=0x6b6863,gold=0xe6b262,north=Math.PI

// Local ridge centre, length, depth, direction, eave, rise, bays, plinth.
// Use the three and five bay returns without attributing individual uses.
const roofs=[
  [40478706,231.28,148.86,21.62,11.47,north-.007,5.43,3.51,5,.76],
  [40478707,232.65,182.98,18.41,11.08,-.0154,5.88,3.76,3,.81],
  [40478703,232.45,204,22.83,12.16,-.017,6.4,4.29,5,1.03],
  [40478710,226,216.06,11.47,9.47,north/2-.017,4.4,2.63,3,.53],
  [40478709,237.4,213.53,12.83,6.85,north-.016,4.05,1.88,3,.483],
  [40478709,240.59,219.31,6.52,4.14,north-.016,3.57,1.11,2,.465],
  [40585916,226.16,227.51,10.82,7.76,north/2-.031,3.56,1.67,3,.46],
  [40585920,233.12,237.08,21.11,4.66,-.017,3.76,1.31,5,.48],
  [653252118,249.14,191.87,7.36,6.71,north/2+.006,3.74,1.91,3,.471]
]

function pitchedRoof({block,grid,face,band},w,d,h,rise,gate,plain){
  const at=t=>h+rise*t*(.53+.47*t),half=w/2
  const strips=Math.round(w/(plain?.328:.286))*2,steps=plain?4:9
  const colour=plain?grey:0xffebd3
  for(const k of signs){
    const rows=[],u=k*(half-(gate?.85:.093))
    for(let j=0;j<=steps;j++){
      const t=j/steps,row=[]
      for(let i=0;i<=strips;i++){
        const x=i/strips*w-half
        row.push([[x,k*d/2*(1-t),at(t)+(i%2)*(plain?.041:.072)],i/16,t*d*.29])
      }
      rows.push(row)
      if(!j)continue
      const point=(s,v,x=u,b=0)=>[x,s*d/2*(1-v),at(v)+b],q=(j-1)/steps
      const panel=[point(-1,q),point(1,q),point(1,t)]
      if(j<steps)panel.push(point(-1,t))
      face('plain',panel,gate?dark:plain?0x938d85:0x9d3727,W)
      for(const s of signs){
        const x=k*half,off=gate?.29:.13
        const top=v=>plain?.14:.225+.111*(1-v)**3+.16*v**4
        const p=(v,b)=>point(s,v,x+b*k,top(v))
        face('plain',[point(s,q,x,-off),point(s,t,x,-off),p(t,0),p(q,0)],gate?dark:plain?grey:gold,R)
        face('plain',[p(q,-.15),p(t,-.15),p(t,.04),p(q,.04)],plain?0x79766f:0xefbb67,R)
        if(gate)face('plain',[point(s,q,u,-off),point(s,t,u,-off),point(s,t,x,-off),
          point(s,q,x,-off)],dark,R)
      }
    }
    grid(plain?'plain':'glaze',rows,colour,R)
    band('plain',[-half,k*d/2,h],[half,k*d/2,h],-.188,plain?0x524c47:0x933d27,R)
    if(!plain){
      const pitch=2*w/strips
      for(let i=0;i<strips/2;i++){
        const a=(i+.5)*pitch-half
        const end=(v,z)=>[a+v,k*d/2+.03*k,h-.068+z]
        const p=j=>end(.089*Math.cos(Math.PI*j/4),.089*Math.sin(Math.PI*j/4))
        const uv=j=>[.5+.49*Math.cos(Math.PI*j/4),.5+.49*Math.sin(Math.PI*j/4)]
        for(let j=0;j<8;j++)face('endTile',[end(0,0),p(j),p(j+1)],0xfff3dc,R,[[.5,.5],uv(j),uv(j+1)])
        face('plain',[end(.081,-.044),end(pitch-.081,-.044),end(pitch*.5,-.153)],gold,R)
      }
      for(const side of signs)for(let j=0;j<(gate?5:3);j++){
        const t=(.62+.348*j)/d,z=at(t)+.258
        block('plain',k*(half-.059),side*d/2*(1-t),z,.174,.22,.171,gold,R)
        block('plain',k*(half-.059),side*(d/2*(1-t)+.064),z+.166,.112,.126,.106,0xe9ac51,R)
      }
    }
    block('plain',k*(half-.08),0,h+rise+.18,.29,.45,plain?.09:.54,plain?grey:gold,R)
  }
  block(plain?'plain':'ridge',0,0,h+rise-.064,w+.18,plain?.33:.51,plain?.287:.511,colour,R,2.92)
}

function bay({block,band},l,r,n,k,z,h,door){
  const low=door?z+.086:z+.89,base=door?z+1.12:low+.17
  const panels=door?6:4,span=(r-l)/panels
  if(!door){
    block('plaster',(l+r)/2,n,z,r-l,.34,.83,0xe4b6a8,W)
    block('plain',(l+r)/2,n,z+.8,r-l,.47,.118,red,B)
  }
  const panel=(mat,a,b,y,top,v,col)=>band(mat,[a,n+k*v,y],[b,n+k*v,y],top-y,col,B)
  panel('plain',l,r,low,h,-.042,dark)
  for(let j=0;j<panels;j++){
    const a=l+j*span,b=a+span
    panel('door',a,b,low,base,.027,0xe0bc9c)
    panel('lattice',a+.058,b-.058,base,h-.14,.056,0xe8d1ab)
    panel('plain',a-.036,a+.036,low,h,.085,red)
    panel('plain',a,b,base-.047,base+.032,.102,red)
  }
  panel('tieLower',l,r,h-.125,h,.11,0xe9ceac)
}

function range(shop,[id,x,n,w,d,angle,h,rise,bays,z]){
  const f=frame(shop,x,n,angle),{block,drum,quad}=f
  const gate=id===40478707,main=id===40478703,front=id===40478706
  const plain=id===40585916||id===40585920,small=!(main||gate||front)
  const side=w/2-(gate?1.31:small?.34:.64),depth=d/2-(small?.65:1.16)
  const y=h-(small?.76:1.37),r=small?.147:.237
  const spans=bays===5?[-1,-.65,-.225,.225,.65,1]:bays===3?[-1,-.395,.395,1]:[-1,0,1]
  const nodes=spans.map(u=>u*side)
  block('base',0,0,.084,side*2+.61,d-.59,z-.225,0xb4afa6,B,2.65)
  block('path',0,0,z-.141,side*2+.69,d-.52,.141,stone,B,1.54)
  for(const k of signs){
    const u=k*(w/2-(gate?1.076:.231)),v=k*depth
    block(plain?'base':'plaster',u,0,z,.43,d-.38,h-z,plain?0xb5ada1:0xe7b9a9,W,2.36)
    block('base',u,0,z,.52,d-.34,.47,0xbfb8ad,B,2.73)
    if(k>0&&!gate){
      block(plain?'base':'plaster',0,v,z,2*side+.38,.33,y-z,plain?0x999388:0xe8b69f,W,2.48)
      block('base',0,v,z,2*side+.42,.46,.44,stone,B,2.18)
    }else{
      for(const a of nodes){
        drum('base',a,v,z,r*1.42,r*1.23,.176,stone,B,10)
        drum('column',a,v,z+.176,r,r*.941,y-z-.156,0xd49684,B,10)
        drum('cuff',a,v,y-.125,r*.96,r*1.035,.31,0xe7d7aa,B,10)
      }
      for(let j=0;j<bays;j++){
        const l=nodes[j],u=nodes[j+1],door=j===Math.floor(bays/2)
        if(gate&&door){
          const clear=1.67
          for(const s of signs){
            const width=u-clear
            block('column',s*(clear+width/2),v,z,width,.297,y-z,0xc07b6b,B)
            block('door',s*clear,v-k*.771,z,.121,1.55,y-z-.27,0xe4ac97,B)
          }
          block('tieLower',0,v,y-.27,2*clear,.32,.27,0xf5dfbc,B,3.16)
        }else bay(f,l+.096,u-.096,v-k*.087,k,z,y,door)
      }
    }
    block(plain?'plain':'tie',0,v,y,2*side+.51,.49,(h-y)*.39,plain?dark:0xf2e6d2,B,4.98)
    block(plain?'plain':'dougong',0,v+k*.15,y+(h-y)*.39,2*side+.58,.54,(h-y)*.61,
      plain?dark:0xe6dcc7,B,2.6)
    if((k<0||gate)&&id!==40478710&&!(id===40478709&&bays===3)){
      const count=Math.ceil((z-.11)/.149),width=small?2.39:gate?4.61:4.27
      for(let i=0;i<count;i++)block('base',0,k*((d-.53)/2+.32*(count-i-.5)),.094,width,.32,
        (z-.094)*(i+1)/count,stone,B,1.58)
    }
  }
  quad('plain',[[-side,-depth,y],[side,-depth,y],[side,depth,y],[-side,depth,y]],dark,B)
  pitchedRoof(f,w,d,h,rise,gate,plain)
}

function walls(shop){
  for(const [x,n,u,v] of [
    [217.15,137.75,244.61,137.51],[244.61,137.51,245.24,188.18],
    [245.25,195.33,245.82,240.45],[245.82,240.45,221.5,240.85],
    [221.5,240.85,221.13,222.06],[220.92,197.82,220.54,154.7],
    [220.32,143.17,220.26,137.68]
  ]){
    const {block}=frame(shop,(x+u)/2,(n+v)/2,Math.atan2(v-n,u-x)),w=Math.hypot(u-x,v-n)
    block('base',0,0,.083,w,.67,.51,0xb5b0a8,W,2.61)
    block('plaster',0,0,.593,w,.56,2.91,0xebbbad,W)
    block('glaze',0,0,3.503,w,.819,.222,0xefbf7c,R,2.33)
    block('plain',0,0,3.725,w,.28,.16,0xe1ae60,R)
  }
  const {block,drum}=shop
  const f=frame(shop,232.89,189.16,-.011)
  f.block('court',0,0,.113,23.64,101.18,0,0xcfc2b4,'ground',.817)
  block('path',232.57,176.65,.131,3.24,44.19,0,0xe6dccc,'road',1.39)
  // Low stone apron and circular well lip. The well's exact centre and
  // dimensions are inferred from its reported position east of 景行门.
  const x=240.69,n=172.07
  block('slab',x,n,.118,2.29,2.29,.144,0xbab3a3,B,1.12)
  drum('base',x,n,.262,.89,.78,.32,stone,B,16)
  drum('plain',x,n,.582,.78,.78,.127,0xccbfa3,B,16)
  drum('plain',x,n,.709,.43,.43,.012,0x45403a,B,16)
}

export const chuanxinTrees=[
  [226.75,175.32,6.83,2.34],[236.91,174.25,7.21,2.81],
  [225.68,193.96,8.59,3.41],[237.89,193.68,9.28,3.87],[241.02,228.45,6.42,2.46]
]

export function buildChuanxin(shop,ways){
  const ids=new Set()
  for(const row of roofs){
    if(!ways.has(row[0]))continue
    range(shop,row)
    ids.add(row[0])
  }
  if(ids.has(40478703))walls(shop)
  return [...ids]
}
