import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {changAnSites as plans} from './wfChangAnBounds.js'
import {line,winding,equipment} from './wfUnion.js'

// East Chang'an Avenue at Taijichang Street, gardens7/1_0.
// https://commons.wikimedia.org/wiki/File:长安俱乐部.jpg
// https://commons.wikimedia.org/wiki/File:National_Immigration_Administration_at_6_E_Chang'an_Ave_(20250519184017).jpg
// https://commons.wikimedia.org/wiki/File:Entrance_of_PRC_National_Immigration_Administration.jpg
// https://www.openstreetmap.org/way/477551722
// https://www.openstreetmap.org/way/477551720
// 2025-06 and 2025-12 Beijing-3. Central pediment, eight glazed bays
// and the limestone entrance alternate with the red-brick building
// farther east. Oblique photos constrain heights, roof pitches and
// rear elevations are provisional.
const roof='roof',ground='ground',wall='wall'
const {PI,sin,cos}=Math
const pale=0xe2daca,stone=0xb8ab99,beige=0xbba893,slate=0x626365
const brick=0x895047,red=0x774136,blue=0x455f70,iron=0x423f3b
const bronze=0x886d4d,glass=0xb5c8cd,steel=0x8d9695,green=0x70825b

function names(s){
  const a=document.createElement('canvas')
  a.width=2048;a.height=1024
  const g=a.getContext('2d')
  g.textAlign='center';g.textBaseline='middle'
  g.font='bold 178px "Noto Sans CJK SC",sans-serif'
  g.fillStyle='#f1c56c'
  for(const [i,c] of Array.from('长安俱乐部').entries())g.fillText(c,151+i*306,115)
  g.font='bold 133px sans-serif';g.fillStyle='#8c302d'
  g.fillText('CHANG AN CLUB',767,329,1493)
  for(const [k,t] of ['国家移民管理局','中华人民共和国出入境管理局'].entries()){
    g.font='bold '+(k?73:127)+'px "Noto Sans CJK SC",sans-serif'
    g.fillStyle='#26211b'
    Array.from(t).forEach((c,j)=>g.fillText(c,1664+k*256,(j+.5)*1024/t.length,232))
  }
  const map=new T.CanvasTexture(a)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const label=new T.MeshBasicMaterial({map,transparent:true,alphaTest:.15,side:T.DoubleSide,depthWrite:false})
  label.name='长安俱乐部与六号门牌'
  s.material('changAnText',label)
  return (e,i,u,t,y,w,h)=>{
    const x=i?(.75+.125*(i-1)):0,r=i?x+.125:.75,b=i?0:.59
    s.face('changAnText',[e.p(u+w/2,t,y),e.p(u-w/2,t,y),e.p(u-w/2,t,y+h),e.p(u+w/2,t,y+h)],
      0xffffff,'building',[[x,b],[r,b],[r,1],[x,1]])
  }
}

export function publicWing(s,r,h,n,c=stone,skip=[],kind=0){
  const sign=winding(r)
  s.extrude('stone',r,.14,h-.171,c)
  s.cap('concrete',r,h,0x928a80,roof)
  for(let i=0;i<r.length;i++){
    if(skip.includes(i))continue
    const e=line(s,r[i],r[(i+1)%r.length],sign),{l,box,pane}=e
    if(l<1.66)continue
    const count=Math.max(1,Math.round(l/(kind===1?3.03:3.68))),d=l/count,p=(h-.75)/n
    box('granite',l/2,.1,.19,l,.36,.72,slate)
    box('granite',l/2,.17,h-.43,l+.31,.64,.33,pale)
    box('metal',l/2,.09,h-.16,l+.41,.52,.26,steel,roof)
    for(let j=0;j<count;j++){
      const u=(j+.5)*d
      if(!kind&&l>14&&j%6===1)box('stone',u-d*.5,.13,.63,.36,.54,h-.97,beige)
      for(let k=0;k<n;k++){
        const y=.82+p*k,w=d*(kind?.57:.66),H=Math.min(p-.91,2.51)
        if(!k&&l>22&&j===Math.floor(count/2)){
          pane('plain',u,.09,.26,d*.82,2.73,iron)
          pane('darkGlass',u,.14,.34,d*.72,2.54,glass)
          box('metal',u,.18,.32,.09,.16,2.43,bronze)
          box('granite',u,.81,2.89,d+.47,1.79,.22,stone)
          box('granite',u,.74,.17,d+.35,1.71,.18,slate,ground)
        }else{
          pane('plain',u,.077,y,w+.12,H+.14,iron)
          pane('glass',u,.12,y+.07,w,H,glass)
          pane('metal',u,.19,y+.08,.074,H,kind?iron:stone)
          pane('metal',u,.21,y+H*.74,w,.068,iron)
          box('granite',u,.129,y-.14,w+.3,.45,.14,kind?brick:pale)
          if(k&&n<6&&(j+2*k)%7===2)box('louver',u+.37,.29,y-.62,.86,.47,.48,steel)
        }
      }
    }
  }
}

export function gardenHip(s,x,z,w,d,h,rise,c,a=0){
  const m=cos(a),n=sin(a),r=Math.max(.18,(w-d*.81)*.5)
  const p=(u,v,y)=>[x+u*m-v*n,z+u*n+v*m,y]
  for(const f of [-1,1]){
    s.face('ceramic',[p(-w*.5,f*d*.5,h),p(w*.5,f*d*.5,h),p(r,0,h+rise),p(-r,0,h+rise)],c,roof)
    s.face('ceramic',[p(f*w*.5,-d*.5,h),p(f*w*.5,d*.5,h),p(f*r,0,h+rise)],c,roof)
    s.block('ceramic',...p(0,f*d*.5,h-.23),w+.17,.28,.29,c,roof,a)
    s.block('ceramic',...p(f*w*.5,0,h-.23),.27,d,.29,c,roof,a)
    for(const t of [-1,1]){
      const g=(u,b)=>p(f*(r*(1-u)+u*w/2)+b,t*u*d/2,h+rise*(1-u)+.12)
      s.face('ceramic',[g(0,-.11),g(1,-.11),g(1,.11),g(0,.11)],slate,roof)
    }
    for(let j=1;j<w/.71;j++){
      const u=j*.71-w*.5
      if(Math.abs(u)>=r)continue
      s.face('ceramic',[p(u,0,h+rise+.035),p(u+.057,0,h+rise+.035),
        p(u+.057,f*d*.5,h+.035),p(u,f*d*.5,h+.035)],slate,roof)
    }
  }
  s.block('ceramic',x,z,h+rise-.05,2*r+.36,.41,.31,c,roof,a)
}

function club(s,label){
  // North elevation. The central eight glazed bays are flanked by
  // narrow paired openings. The last two levels continue to the gable.
  const c=0xb29f88,h=34.21
  publicWing(s,plans[0],h,9,c,[0,5,6,7,8])
  const e=line(s,[-257.23,799.23],[-204.13,799.61]),{l,box,pane,p}=e,u=l/2
  box('stone',u,-1.51,.16,l,2.91,h-.19,c)
  for(const f of [-1,1]){
    box('glass',u+25.91*f,.26,1.17,1.23,.71,28.07,glass)
    box('granite',u+22.82*f,.42,.36,3.78,1.46,31.18,beige)
    for(const t of [-1,1])box('granite',u+22.82*f+t,1.22,.25,.31,.46,30.81,stone)
    box('granite',u+22.81*f,.62,30.29,4.78,2.33,1.53,c)
    for(let k=0;k<6;k++){
      const y=5.48+k*3.47
      for(const t of [-1,1]){
        const v=u+f*18.57+t*.78
        pane('plain',v,.19,y,.96,2.16,iron)
        pane('glass',v,.27,y+.081,.79,1.98,glass)
      }
      box('stone',u+f*18.57,.18,y-.24,3.62,.62,.16,stone)
    }
  }
  for(let j=0;j<8;j++){
    const v=u+(j-3.5)*4.11
    for(let k=0;k<6;k++){
      const y=4.86+3.42*k
      pane('plain',v,.12,y,4.09,3.41,iron)
      pane('glass',v,.19,y+.07,4.01,3.24,k%2?glass:0xc7c5ba)
      for(const t of [-1,1])pane('metal',v+t*.73,.26,y,.071,3.42,bronze)
      for(const t of [.46,2.67])pane('metal',v,.28,y+t,4.08,.067,iron)
    }
    for(let t=0;t<3;t++)pane('darkGlass',v+(t-1)*1.23,.41,.38,1.18,4.09,glass)
    box('stone',v-2.01,.53,.19,.46,1.22,25.16,c)
    box('granite',v-2.01,.55,24.18,.68,1.41,1.06,stone)
  }
  box('stone',u+16.47,.53,.19,.47,1.22,25.16,c)
  for(let j=0;j<10;j++){
    const v=u+(j-4.5)*4.16
    for(const y of [25.87,29.79,32.47]){
      for(const t of [-1,0,1]){
        if(y<28&&t===0)continue
        pane('plain',v+t*.84,.28,y,.78,1.78,iron)
        pane('glass',v+t*.84,.34,y+.07,.66,1.62,glass)
      }
      box('granite',v,.24,y-.29,4.15,.63,.13,stone)
    }
  }
  for(const [y,w] of [[29.08,43.24],[31.63,53.69],[33.82,53.92]]){
    box('stone',u,.48,y,w,1.43,.49,c)
    box('granite',u,.54,y+.49,w+.62,1.82,.13,pale)
  }
  for(let i=-9;i<=9;i++)box('granite',u+i*2.24,1.21,31.75,.51,.23,.39,beige)
  for(const f of [-1,1]){
    const v=u+21.82*f
    s.face('stone',[p(u,.97,39.87),p(v,.97,34.42),p(u,.97,34.42)],c,'building')
    s.face('stone',[p(u,.97,39.87),p(v,.97,34.42),p(v,-5.31,34.42),p(u,-5.31,39.87)],0xa28c75,roof)
    for(const y of [39.16,39.82])
      s.face('granite',[p(u,1.22,y),p(v,1.22,y-5.43),p(v,1.22,y-5.2),p(u,1.22,y+.23)],pale,'building')
  }
  box('stone',u,.79,33.24,42.94,.72,1.21,c)
  label(e,0,u,1.56,33.25,16.75,4.42)
  box('metal',u,2.25,4.18,22.17,5.07,.42,bronze)
  box('granite',u,1.95,.14,23.92,5.24,.24,stone,ground)
  for(const t of [-1,1])box('granite',u+t*9.79,4.49,.21,.57,.53,4.01,stone)
  for(const z of [802.47,833.79])s.block('metal',-230.68,z,h,52.12,.56,.84,slate,roof,.008)
  s.block('metal',-230.52,818.48,h,49.81,28.74,.22,slate,roof,.008)
  equipment(s,-253.67,818.43,h+.28,6,PI/2)
}

function immigration(s,label){
  const r=plans[74],h=18.64
  publicWing(s,r,h,5,brick,[0],1)
  const e=line(s,r[1],r[0]),{l,box,pane}=e,u=l/2
  box('granite',u,.11,.17,l,.38,5.21,stone)
  box('stone',u,.13,h-.49,l,.58,.51,pale)
  box('granite',u,.17,h,l+.39,.76,.42,stone,roof)
  const d=3.1
  for(let j=-23;j<=23;j++){
    const m=u+j*d,center=Math.abs(j)<=2
    if(!center){
      pane('plain',m,.38,1.43,1.61,2.47,iron)
      pane('darkGlass',m,.42,1.52,1.48,2.27,glass)
      for(const t of [-2,-1,0,1,2])pane('metal',m+t*.27,.51,1.52,.056,2.29,iron)
    }
    for(let k=0;k<4;k++){
      const y=5.86+k*3.12
      pane('plain',m,.084,y,1.66,2.23,iron)
      pane('glass',m,.17,y+.086,1.46,2.06,glass)
      pane('metal',m,.23,y,.094,2.23,iron)
      pane('metal',m,.26,y+1.69,1.55,.083,iron)
      box('stone',m,.38,y-.42,1.78,.75,.69,brick)
      for(let t=-3;t<=3;t++)pane('metal',m+t*.21,.78,y-.34,.056,.54,red)
      if(!k&&!center&&j%4===0)box('louver',m,.48,y-.41,1.79,.78,.83,pale)
    }
    if(j>=-3&&j<=2||j%6===2)box('granite',m+d*.5,.23,5.13,center||j===-3?1.18:.49,.68,13.54,pale)
  }
  for(const f of [-1,1]){
    box('granite',u+f*8.25,.51,1.16,1.51,1.01,4.57,stone)
    box('plain',u+f*8.18,1.07,1.88,.91,.14,3.11,0xf6f4ec)
    label(e,f>0?2:1,u+f*8.18,1.173,1.97,.86,2.91)
    box('lit',u+f*9.22,.56,2.63,.23,.26,1.14,0xffdea7)
  }
  box('stone',u,.68,1.45,14.96,.83,3.99,red)
  for(let j=-2;j<=2;j++){
    const v=u+j*3.04
    box('ceramic',v,1.13,1.52,1.93,.24,3.64,0x59372b)
    for(const f of [-1,1]){
      pane('darkGlass',v+f*.45,1.28,2.48,.81,1.78,0xe2c292)
      box('metal',v+f*.17,1.37,2.52,.068,.11,.47,bronze)
    }
    for(let i=-4;i<=4;i++)pane('ceramic',v+i*.196,1.33,2.33,.049,2.65,0x513427)
    for(let i=0;i<10;i++)pane('ceramic',v,1.36,2.49+i*.25,1.79,.057,0x513427)
    box('granite',v-1.41,1.01,1.43,.71,.79,3.83,red)
  }
  for(let i=0;i<10;i++)box('granite',u,2.93-i*.177,.13+i*.137,18.87-i*.29,5.96-i*.35,.14,stone,ground)
  box('metal',u,1.92,5.41,19.12,4.37,.54,pale)
  box('granite',u,1.96,5.95,19.79,4.68,.32,stone)
  for(let k=-2;k<=2;k++){
    const x=u+k*3.12
    for(let j=0;j<9;j++)box('metal',x,.13+j*.41,7.38-j*.14,.066,.51,.16,iron)
  }
  for(const [x,z,n] of [[-59.25,794,3],[-163.48,799.41,3]])equipment(s,x,z,h+.04,n,-.014)
  s.block('stone',-112.24,797.17,h,21.46,14.83,1.37,stone,roof,-.014)
  s.block('granite',-112.24,797.17,h+1.36,21.74,15.21,.24,pale,roof,-.014)
}

function gardens(s){
  const clay=0xa26449,tile=0x827464
  for(const [id,h,n,c] of [[66,12.26,3,beige],[70,15.87,4,stone],[73,15.12,4,0xb09a83],
      [75,15.84,4,0xb9a590],[77,9.76,3,0xad9984],[78,12.19,3,beige],[79,4.32,1,stone],
      [80,9.89,3,0xb77c5c],[81,9.81,2,pale],[82,8.75,2,0xb78562],[83,9.75,2,stone],
      [86,10.71,2,0xc3ad94],[3,9.15,2,0xbaa995]])
    publicWing(s,plans[id],h,n,c,[],id===77?1:0)
  for(const row of [
      [-77.6,840.55,49.33,11.51,12.3,2.11,tile,-.037],[-138.44,842.12,49.15,11.11,12.22,2.32,tile,-.012],
      [-229.68,888.32,64.41,12.01,9.79,2.49,slate,PI/2-.067],[-207.79,865.9,30.07,18.51,9.91,3.67,clay,PI/2-.03],
      [-203.19,899.79,29.06,16.98,8.76,3.44,clay,-.017],[-159.91,868.52,26.82,15.92,9.83,3.29,tile,.002],
      [-121.77,866.87,30.71,10.43,9.77,2.41,tile,-.021],[-72.31,864.37,41.32,13.45,10.73,3.56,tile],
      [-50.33,865.46,27.54,18.26,10.74,3.72,tile,PI/2],[-46.02,887.29,16.21,9.28,10.76,2.12,tile,PI/2],
      [-75.44,945.71,32.73,17.06,9.18,3.73,blue],[-54.08,951.73,30.76,12.07,9.19,2.72,blue]])
    gardenHip(s,...row)
  equipment(s,-119.01,818.13,15.86,3)
  equipment(s,-189.31,818.31,15.13,2,PI/2)
  for(const id of [67,68,69,76,84,85])s.cap('plain',plans[id],.239,green,'green')
  // Cross axes run through the small central circle in the former
  // legation garden. The tree beds stay outside the two main walks.
  for(const [x,z,w,d,a=0] of [[-230.14,789.44,53.57,19.37],[-112.17,781.62,149.81,9.73,-.014],
      [-110.74,807.76,151.28,7.17,-.011],[-116.91,832.67,124.13,3.82,-.013],
      [-146.89,898.17,94.14,5.34],[-121.81,903.06,5.68,59.99],
      [-184.97,893.79,6.33,96.42],[-179.86,925.42,106.59,6.19]])
    s.block('paver',x,z,.12,w,d,.099,0xae9e8d,ground,a)
  const circle=r=>Array.from({length:32},(_,j)=>[-121.82+r*cos(j*PI/16),898.17+r*sin(j*PI/16)])
  s.extrude('granite',circle(8.76),.16,.095,stone,ground)
  s.extrude('stone',circle(4.81),.25,.67,beige,ground)
  s.cap('plain',circle(4.38),.96,green,'green')
  s.extrude('granite',circle(1.32),.96,1.79,stone,wall)
  for(const [x,z,w,d] of [[-157.43,886.42,36.82,12.54],[-157.26,913.09,36.67,19.62],
      [-92.48,911.92,46.83,18.98],[-95.89,886.56,35.01,13.28]])
    s.block('plain',x,z,.156,w,d,.085,green,'green')
}

export function buildWfChangAn(ctx){
  const s=apmShop(ctx),label=names(s)
  club(s,label)
  immigration(s,label)
  gardens(s)
  const trees=[]
  for(const [x,z] of [[-251.77,784.13],[-241.44,784.09],[-221.64,784.37],[-210.17,784.29],
    [-184.68,781.69],[-156.42,780.91],[-137.24,780.44],[-91.16,779.8],[-67.93,779.77],
    [-75.45,829.61],[-65.39,831.03],[-63.45,810.32],[-219.21,884.42],[-61.91,881.21],[-45.63,899.42],
    [-157.74,883.19],[-170.41,889.09],[-140.12,885.86],[-129.47,877.83],[-96.97,884.61],
    [-80.61,883.64],[-99.74,909.72],[-81.12,911.37],[-58.23,910.77],[-44.71,920.19],
    [-98.11,923.61],[-137.42,910.61],[-153.64,911.78],[-165.23,909.37],[-174.62,919.81],
    [-140.43,932.72],[-112.38,936.51],[-188.31,920.14],[-188.47,873.52]]){
    const r=z>855?5.48+.94*sin(x):3.86
    trees.push([...s.world(x,z,.23),r*1.83+2.78,r,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
