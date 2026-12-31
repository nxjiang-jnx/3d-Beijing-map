import * as T from 'three'
import {line,winding} from './wfUnion.js'

// Xidan and Xisi. The shop signs are drawn here from the names visible in
// reference views, with no photographs or imagery embedded in the textures.
const labels=[
  ['新 川 面 馆','#f0e5cc','serif'],['平 房 四 合 院','#25201d','serif'],
  ['中国工商银行   ICBC','#272421'],['生 鲜 超 市','#fff8ed'],
  ['北京银行  BANK OF BEIJING','#901329'],['24h 自助银行服务','#fffcf1'],
  ['德克士','#fffdef'],['华致酒行','#f4ecdc','serif'],['烟酒','#dbc997','serif'],
  ['旅 店','#f8ecc9'],['中国工商银行','#ffe7bc'],['熟食','#dedad5'],
  ['BANK OF BEIJING','#aa2730'],['中国工商银行  ICBC','#911925'],
  ['北京银行','#e6edf3'],['照相馆','#f5efdd','serif']
]
export const wall='building',roof='roof',ground='ground'
export const black=0x272729,bronze=0x735e4b,cream=0xded5c6,lead=0x656463
export const pane=0x9eb3c3,jade=0x324c4a,mortar=0x979188,alum=0xa6a8ac
export const ink=0x413932,vermilion=0x8c2623,charcoal=0x4c4c4f

export function signs(shop){
  const c=document.createElement('canvas')
  c.width=2048;c.height=2048
  const g=c.getContext('2d')
  g.textAlign='center';g.textBaseline='middle'
  labels.forEach(([text,col,font],i)=>{
    const x=(i%2)*1024+512,y=Math.floor(i/2)*256+128
    g.font='bold '+(text.length>9?165:183)+'px "'+(font?'Noto Serif CJK SC':'Noto Sans CJK SC')+'",'+(font||'sans-serif')
    g.fillStyle='#261b1688'
    g.fillText(text,x+3,y+4,963)
    g.fillStyle=col
    g.fillText(text,x,y,963)
  })
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  const paint=new T.MeshBasicMaterial({map,alphaTest:.16,side:T.DoubleSide,transparent:true,depthWrite:false})
  paint.name='西单北大街 · 店招'
  shop.material('xidanText',paint)
  return function label(e,id,mid,depth,bottom,width,height){
    const u=id%2*.5,v=1-Math.floor(id/2)*.125
    const a=mid+width*e.sign*.5,b=mid-width*e.sign*.5
    shop.face('xidanText',[e.p(a,depth,bottom),e.p(b,depth,bottom),
      e.p(b,depth,bottom+height),e.p(a,depth,bottom+height)],0xffffff,wall,
    [[u+.002,v-.124],[u+.498,v-.124],[u+.498,v-.001],[u+.002,v-.001]])
  }
}
export function edges(shop,r,fn){
  const sign=winding(r)
  r.forEach((a,i)=>{
    const e=line(shop,a,r[(i+1)%r.length],sign)
    if(e.l>.17)fn({...e,sign},i)
  })
}
export function edge(shop,r,i){
  const sign=winding(r)
  return {...line(shop,r[i],r[(i+1)%r.length],sign),sign}
}
export function slab(shop,r,h,walls,top,mat='stone'){
  shop.extrude(mat,r,.11,h-.15,walls)
  shop.cap('concrete',r,h,top)
  edges(shop,r,({box,l})=>{
    box('granite',l/2,.015,.15,l+.022,.116,.38,lead)
    box('metal',l/2,.03,h-.106,l+.08,.23,.192,lead,roof)
    box('stone',l/2,.038,h+.086,l+.091,.245,.11,top,roof)
  })
}
// A projecting frame with recessed glass, transom, sill, and a return
// on each jamb. Different panes shade independently in the street light.
export function sash(e,x,y,w,h,n=2,frame=black,glass=pane,d=.11,transom=.73){
  const {box}=e
  box('granite',x,d*.5,y-.051,w+.184,d+.092,h+.102,charcoal)
  box('glass',x,d+.066,y+.028,w-.055,.056,h-.062,glass)
  for(let j=0;j<=n;j++)
    box('anodized',x+w*(j/n-.5),d+.106,y,.059,.097,h,frame)
  for(const a of [0,transom,1])box('metal',x,d+.11,y+h*a-.033,w+.075,.113,.066,frame)
  box('granite',x,d+.018,y-.143,w+.263,d+.323,.112,mortar)
}
export function doors(e,x,w,h,frame,offset=.08,glass=0x8095a0){
  const {box}=e
  box('anodized',x,offset,.168,w+.126,.18,h,frame)
  for(const s of [-1,1]){
    const u=x+s*w*.25
    box('shopfront',u,offset+.125,.247,w*.5-.098,.086,h-.2,glass)
    box('metal',u,offset+.209,h-.49,w*.5-.028,.104,.078,frame)
    box('metal',u,offset+.197,.207,w*.5-.024,.083,.166,frame)
    box('anodized',x+s*.157,offset+.301,.916,.047,.074,.892,0xccc0a9)
    for(const y of [.989,1.741])
      box('metal',x+s*.157,offset+.237,y,.043,.184,.047,alum)
  }
  box('granite',x,offset+.36,.075,w+.64,.895,.129,0xc6bbac,ground)
}
export function storefront(e,left,right,n,h,door,frame,depth=.095,col=0xafbcc1){
  const pitch=(right-left)/n
  for(let i=0;i<n;i++){
    const x=left+(i+.5)*pitch
    if(i===door)doors(e,x,pitch-.064,h,frame,depth)
    else{
      e.box('darkGlass',x,depth+.034,.344,pitch-.045,.119,h-.218,col)
      e.box('granite',x,depth,.15,pitch+.021,.215,.237,lead)
      e.box('metal',x,depth+.13,h-.5,pitch,.08,.069,frame)
      e.box('anodized',x,depth+.135,.33,.045,.101,h-.164,frame)
    }
    e.box('metal',left+pitch*i,depth+.097,.154,.098,.23,h,frame)
  }
  e.box('metal',right,depth+.097,.154,.095,.23,h,frame)
}
export function awning(shop,e,x,y,w,depth,colour=charcoal,projection=.1){
  const a=x-w/2,b=x+w/2,t=projection
  const drop=.19+depth*.138
  const p=(u,k,d)=>e.p(u,t+depth*k,y+d-drop*k+.124*k*k)
  for(let i=0;i<4;i++){
    const t0=i/4,t1=(i+1)/4
    shop.quad('panTiles',[p(a,t0,0),p(b,t0,0),p(b,t1,0),p(a,t1,0)],colour,roof,
      [[0,depth*t0],[w,depth*t0],[w,depth*t1],[0,depth*t1]])
  }
  const n=Math.max(2,Math.round(w/.205))
  for(let i=0;i<n;i++){
    const u=a+(i+.5)*w/n
    shop.quad('ceramic',[p(u-.046,0,.042),p(u+.046,0,.042),
      p(u+.046,1,.042),p(u-.046,1,.042)],0x66645a,roof)
    e.box('ceramic',u,t+depth+.048,y-drop+.061,.112,.129,.107,lead,roof)
  }
  e.box('hutongBrick',x,t+depth-.075,y-drop-.12,w+.123,.253,.205,colour,roof)
  e.box('hutongBrick',x,t+.061,y-.036,w+.095,.172,.12,mortar,roof)
}
export function condenser(e,x,y,d=.364){
  const {box}=e
  box('metal',x,d,y,.91,.52,.581,0xebe5d7)
  box('louver',x-.09,d+.272,y+.041,.575,.021,.49,0x8e9293)
  for(let k=-2;k<=2;k++)box('anodized',x-.094+.09*k,d+.293,y+.062,.014,.024,.447,cream)
  for(const f of [-1,1])box('metal',x+f*.312,d-.07,y-.06,.051,.737,.057,ink)
}
export function backs(shop,r,front,floors,base=0,step=3.35,frame=charcoal){
  edges(shop,r,(e,i)=>{
    if(front.includes(i)||e.l<3.45)return
    const n=Math.max(1,Math.floor(e.l/3.73)),pitch=e.l/n
    for(let j=0;j<n;j++)for(let k=0;k<floors;k++){
      const w=Math.min(pitch*.62,2.04)
      sash(e,(j+.5)*pitch,base+.93+k*step,w,Math.min(1.73,step-.96),2,frame,0xaebdc4,.04)
    }
  })
}
