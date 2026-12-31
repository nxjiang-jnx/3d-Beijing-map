import {line,winding} from './wfUnion.js'

// 源面均为单环，只有 yes 或空标签；双季样本只用于色调，不把冬季
// 暗绿当作屋面材质。无可靠脊线；分段高差、坡向、临街面与门窗均为推算。
const at=([x,z],y)=>[x,z,y]
const between=(a,b,t,y)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,y]
const tone=({rgb,seasons:[summer,winter]})=>rgb.reduce((n,c,i)=>
  n*256+Math.round(.7*c+.2*summer[i]+.1*winter[i]),0)
const ash=0x585e60, cream=0xd0c9bc, brick='hutongBrick'

// Individual wall and roof planes; retain intermediate survey vertices.
function wall(s,a,b,color,material=brick,base=.06){
  const {l}=line(s,a,b)
  s.face(material,[at(a,base),at(b,base),b,a],color,'building',
    [[0,0],[l,0],[l,b[2]-base],[0,a[2]-base]])
}
function plane(s,c,points,m='panTiles'){
  const {l}=line(s,...points)
  const [a,b]=points,dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
  s.face(m,points,c,'roof',points.map(([x,z,h])=>{
    x-=a[0];z-=a[1]
    return [x*dx+z*dz,Math.hypot(x*dz-z*dx,h-a[2])]
  }))
}
function edge(s,r,i){return line(s,r[i],r[(i+1)%r.length],winding(r))}
function opening({pane},x,y,w,h,n=2,c=cream){
  pane('plain',x,.012,y-.055,w+.11,h+.11,c)
  pane('glass',x,.024,y,w,h,y<.4?0x303c40:0x485960)
  for(let j=1;j<n;j++)pane('metal',x+w*(j/n-.5),.034,y,.052,h,c)
}

// 1049: narrow west bar, deeper central range and chamfered east return.
function elbow(s,row){
  const {ring:r,h}=row,c=tone(row),w=h-3.2,e=h-1.35
  const [a,b,d,f,g,k,m,n,p,q]=r
  const split=between(m,n,(m[0]-q[0])/(m[0]-n[0]))
  const turn=between(m,n,(m[0]-d[0])/(m[0]-n[0]))
  s.cap('metal',[split,n,p,q],w,c)
  s.cap('concrete',[turn,split,q,a,b,d],h,c)
  s.cap('metal',[d,f,g,k,m,turn],e,c)
  wall(s,at(split,h),at(q,h),ash,'metal',w)
  wall(s,at(d,h),at(turn,h),ash,'metal',e)
  for(const [u,v,y] of [[a,b,h],[b,d,h],[d,f,e],[f,g,e],[g,k,e],[k,m,e],
    [m,turn,e],[turn,split,h],[split,n,w],[n,p,w],[p,q,w],[q,a,h]]){
    wall(s,at(u,y),at(v,y),0xb9b5a9,'concrete')
    const side=line(s,u,v,-1)
    side.pane('metal',side.l/2,.009,y-.35,side.l,.29,ash)
  }
  const west=edge(s,r,8),main=edge(s,r,1),end=edge(s,r,3),east=edge(s,r,4)
  for(let i=0;i<18;i++)for(let j=0;j<5;j++){
    const door=!j&&(i===4||i===13)
    opening(west,(i+.5)*west.l/18,door?.16:1.03+j*3.55,door?2.5:1.88,door?2.68:1.83)
  }
  for(let i=0;i<7;i++){
    const x=(i+.5)*main.l/7
    main.pane('concrete',x-3.76,.016,.1,.39,h-.55,cream)
    for(let j=0;j<6;j++)opening(main,x,j?j*3.45+1.25:.23,i===3?4.3:6.65,j?1.83:2.97,i===3?3:5)
  }
  opening(end,6.4,.15,4.2,3.15,4,ash)
  for(let j=0;j<6;j++){
    if(j)opening(end,6.4,j*3.25+.84,8.8,1.9,6)
    for(let x=2;x<23;x+=3.8)opening(east,x,j*3.25+.92,2.16,1.75)
    opening(edge(s,r,5),5.4,j*3.25+.6,6.5,2.31,4,ash)
  }
  const north=edge(s,r,6)
  for(let i=0;i<39;i++)for(let j=0;j<5;j++)opening(north,(i+.5)*north.l/39,1.1+j*3.51,1.62,1.58)
  main.box('metal',28,-4.6,h-.24,40,1.9,.24,ash,'roof')
}

// 357: low four-way fall to a broad rectangular crown.
function crown(s,row){
  const {ring:r,h}=row,c=tone(row),low=r.map(v=>at(v,h-1.18))
  const top=r.map((v,i)=>between(v,r[(i+2)%4],.32,h))
  s.cap('metal',top,h,c)
  low.forEach((a,i)=>{
    const j=(i+1)%4
    wall(s,a,low[j],0xa49d91)
    plane(s,c,[a,low[j],top[j],top[i]])
  })
  const south=edge(s,r,0)
  opening(south,2,.15,2.4,2.55,2,ash)
  opening(south,6,1,2.3,1.56,3)
  opening(south,9.2,1,2.3,1.56,3)
  south.pane('metal',5.6,.038,2.72,10.8,.2,ash)
  for(const x of [3,7])opening(edge(s,r,1),x,1.68,2.2,.86)
}

// 397: south edge next to 398 stays blind. Asymmetric hard gables.
function lane(s,row){
  const {ring:r,h}=row,c=tone(row),[a,b,d,e]=r.map(v=>at(v,h-1.2))
  const l=between(b,d,.57,h),t=between(a,e,.57,h)
  plane(s,c,[a,b,l,t]);plane(s,c,[d,e,t,l])
  for(const [u,v] of [[a,b],[b,l],[l,d],[d,e],[e,t],[t,a]])wall(s,u,v,0xa29788)
  const n=edge(s,r,0)
  opening(n,9.85,.16,1.64,2.25,2,0x654538)
  for(const x of [1.85,4.55,7.25]){
    opening(n,x,.78,2.11,1.64,4,0x735748)
    n.pane('metal',x,.04,1.96,2.11,.065,ash)
  }
  opening(edge(s,r,3),3.4,2.34,1.12,.64)
}

// 408: shallow lean-to rising from the lane to the north parapet.
function shed(s,row){
  const {ring:r,h}=row,c=tone(row),roof=r.map(([x,z])=>[x,z,h-(z-r[0][1])*.155])
  roof.forEach((a,i)=>wall(s,a,roof[(i+1)%5],0x999488))
  const [a,b,d,e,f]=roof
  plane(s,c,[b,d,e,f],'metal');plane(s,c,[b,f,a],'metal')
  const front=edge(s,r,2)
  for(const x of [2.25,6.45]){
    front.pane('metal',x,.02,.12,3.74,2.78,ash)
    for(let i=0;i<9;i++)front.pane('plain',x,.03,.32+i*.28,3.6,.045,0x838480)
  }
  opening(front,9.62,.15,1.1,2.24,1)
  opening(front,11.62,1.54,1.27,.91)
  opening(edge(s,r,4),1.8,2.4,2.34,.68,3)
}

// 430: leave the SW notch open; lower cross-wing abuts a taller gable.
function notch(s,row){
  const {ring:r,h}=row,c=tone(row),[a,b,d,e,f,g]=r.map(v=>at(v,h-1))
  const t=between(a,b,(a[0]-e[0])/(a[0]-b[0]),h-1)
  const mid=at(e,h),peak=between(a,g,.43,h)
  for(const [u,v] of [[a,t],[t,mid],[mid,f],[f,g],[g,peak],[peak,a]])wall(s,u,v,0xa6a59c)
  plane(s,c,[a,t,mid,peak]);plane(s,c,[f,g,peak,mid])
  const annex=[t,b,d,e].map(v=>at(v,h-1.38))
  s.cap('metal',annex,h-1.38,c)
  for(let i=0;i<3;i++)wall(s,annex[i],annex[i+1],0x929288)
  opening(edge(s,r,2),2.45,1.08,3.42,1.36,4)
  opening(edge(s,r,3),1.92,.16,1.45,2.35)
  for(const x of [2.32,6.65])opening(edge(s,r,4),x,.62,3.62,2.04,4,ash)
}

// 1054: skew courtyard pavilion with short axial ridge.
function pavilion(s,row){
  const {ring:r,h}=row,c=tone(row),[a,b,d,e]=r.map(v=>at(v,h-1.48))
  const left=between(a,b,.5,h),right=between(e,d,.5,h)
  const l=between(left,right,.28,h),t=between(left,right,.72,h)
  plane(s,c,[a,b,l]);plane(s,c,[b,d,t,l]);plane(s,c,[d,e,t]);plane(s,c,[e,a,l,t])
  for(const [u,v] of [[a,b],[b,d],[d,e],[e,a]])wall(s,u,v,0xa59280)
  const face=edge(s,r,1)
  opening(face,5.97,.12,2.72,2.47,4,0x6b4839)
  for(const x of [2.1,9.82])opening(face,x,.83,3.1,1.76,5,0x6b4839)
  for(const x of [.32,4.1,7.85,11.62])face.pane('plain',x,.04,.09,.19,2.93,0x694737)
  for(const x of [2,4.5,7])opening(edge(s,r,0),x,1.2,1.45,1.23)
}

// 1178: 1177 against west side; fall east, with east-only access.
function flank(s,row){
  const {ring:r,h}=row,c=tone(row),v=r.map(([x,z])=>[x,z,h-(x-r[3][0])*.21])
  v.forEach((a,i)=>wall(s,a,v[(i+1)%6],0x9f8977))
  for(const i of [0,1,4,5])plane(s,c,[v[i],v[(i+1)%6],v[3]])
  const east=edge(s,r,4)
  opening(east,1.65,.12,1.52,2.35,2,0x604335)
  opening(east,4.32,.89,1.92,1.54,3)
  opening(east,6.61,1.57,1.14,.86,1)
  east.pane('plain',3.9,.04,2.68,7.65,.23,0x654839)
}

// 1252: square lantern with clerestory over a low terrace.
function lantern(s,row){
  const {ring:r,h}=row,c=tone(row),base=r.map(v=>at(v,h-1.16))
  const upper=r.map((v,i)=>between(v,r[(i+2)%4],.23,h-.52))
  const tip=between(r[0],r[2],.5,h)
  base.forEach((a,i)=>{
    const j=(i+1)%4
    wall(s,a,base[j],0xb4b2a4,'concrete')
    plane(s,c,[a,base[j],at(upper[j],a[2]),at(upper[i],a[2])],'concrete')
    wall(s,upper[i],upper[j],0x596665,'glass',a[2])
    plane(s,c,[upper[i],upper[j],tip],'metal')
  })
  const east=edge(s,r,0)
  opening(east,4.25,.14,3.24,2.67,4,ash)
  for(const x of [1.32,7.18])opening(east,x,.52,1.62,2.29,1,ash)
  opening(edge(s,r,3),4.25,1.72,6.92,1.02,7)
}

// 1081: three unequal roof bays, stepped down on either side of the hall.
function range(s,row){
  const {ring:r,h}=row,c=tone(row),[a,b,d,e,f,g]=r
  const l=between(d,e,(a[0]-d[0])/(e[0]-d[0])),t=between(d,e,(g[0]-d[0])/(e[0]-d[0]))
  const y=h-1.12
  for(const [u,v,z] of [[a,b,y],[b,d,y],[d,l,y],[l,t,y+.21],[t,e,y],[e,f,y],[f,g,y],[g,a,y+.21]])
    wall(s,at(u,z),at(v,z),0x9b998e)
  const west=between(a,l,.5,h),east=between(g,t,.5,h)
  plane(s,c,[at(g,y+.21),at(a,y+.21),west,east])
  plane(s,c,[at(l,y+.21),at(t,y+.21),east,west])
  for(const [u,v,p] of [[a,l,west],[t,g,east]]){
    wall(s,at(u,y+.21),at(v,y+.21),ash,'metal',y)
    s.face(brick,[at(u,y+.21),at(v,y+.21),p],0x9b998e)
  }
  s.cap('metal',[a,b,d,l],y,c);s.cap('metal',[g,t,e,f],y,c)
  const south=edge(s,r,2)
  opening(south,3.24,1.23,4.9,1.21,5)
  for(const x of [8.3,11.6,14.9,18.2])opening(south,x,.18,2.73,2.45,4,0x654d3e)
  opening(south,22.1,.14,1.42,2.19)
  opening(south,25.25,.93,2.06,1.47,3)
}

// 354: low broad deck, raised longitudinal monitor below the 3.1 m limit.
function monitor(s,row){
  const {ring:r,h}=row,c=tone(row),base=r.map(v=>at(v,h-.45))
  const [a,b,d,e]=base
  for(const [u,v] of [[a,b],[b,d],[d,e],[e,a]])wall(s,u,v,0xa5a6a0,'concrete')
  s.cap('metal',r,h-.45,c)
  const axis=line(s,between(a,e,.5),between(b,d,.5))
  axis.box('glass',11.6,0,h-.45,18,3.4,.33,0x647473)
  axis.box('metal',11.6,0,h-.12,18.2,3.6,.12,c,'roof')
  const south=edge(s,r,3)
  for(const x of [3.18,8.02]){
    south.pane('metal',x,.018,.11,4.36,2.29,ash)
    opening(south,x,1.55,3.96,.53,5)
  }
  opening(south,13,.12,2.25,2.18,2,ash)
  const east=edge(s,r,0)
  for(const x of [3.1,8.8,14.5,20.2])opening(east,x,1.41,4.84,.77,6)
}

const designs=new Map([[1049,elbow],[357,crown],[397,lane],[408,shed],[430,notch],
  [1054,pavilion],[1178,flank],[1252,lantern],[1081,range],[354,monitor]])
export const ids=[...designs.keys()]
export function replace(shop,row){
  const draw=designs.get(row.index)
  if(!draw)return false
  draw(shop,row)
  return true
}
