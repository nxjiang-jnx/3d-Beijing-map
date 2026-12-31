import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {archivesSites as plans,archivesSitesHoles as wells} from './wfArchivesBounds.js'
import {line,winding,equipment} from './wfUnion.js'
import {publicWing} from './wfChangAn.js'

// Qinian Street west side, survey gardens7/1_1.
// https://commons.wikimedia.org/wiki/File:The_First_Historical_Archives_of_China_(20220215111322).jpg
// https://www.openstreetmap.org/way/1041481347
// Beijing-3, June and December 2025. Keep both pairs of light wells.
// The sill and soffit heights are estimates scaled from the east photo.
const roof='roof',ground='ground',stone=0xc7baa6,pale=0xe2d9c9,ash=0xab9e8d
const grey=0x746d65,metal=0x7e8586,bronze=0x8b754f,dark=0x333238,glass=0xa1b8c7,green=0x648055

function entry(s,e){
  const {box,pane,l}=e,u=l/2
  // Splayed portal, stepped coffer beams, then recessed bronze lattice doors.
  pane('plain',u,-5.78,.3,24.88,25.88,dark)
  for(let j=0;j<6;j++)for(const f of [-1,1]){
    const b=12.08-j*.95
    box('stone',u+f*b,-.41-j*.98,1.11,1.07,1.41,24.92,pale)
    box('granite',u+f*b,-.34-j*.98,1.11,1.13,1.47,.59,ash)
  }
  box('metal',u,.21,26.09,27.73,2.18,.68,dark)
  for(let j=0;j<9;j++){
    const b=26-j*1.22,t=.68-j*.76,h=25.85-j*.75
    box('metal',u,t,h-.44,b,1.04,.62,dark)
    for(let k=0;k<18;k++)box('metal',u+b*((k+.5)/18-.5),t+.56,h-.52,.49,.83,.55,grey)
  }
  box('granite',u,-5.69,2.78,13.59,.75,15.86,dark)
  for(let i=-3;i<=3;i++){
    const x=u+i*1.45
    box('metal',x,-5.24,2.92,.14,.18,10.31,bronze)
    if(i<3)for(let j=0;j<8;j++)pane('darkGlass',x+.72,-5.19,3.04+j*1.26,1.24,1.09,glass)
  }
  for(let i=0;i<9;i++)box('metal',u,-5.13,2.91+i*1.26,8.81,.17,.11,bronze)
  for(let j=0;j<18;j++)box('granite',u,-.15-j*.21,.21+j*.151,18.61-j*.14,10.61-j*.42,.16,ash,ground)
  for(const f of [-1,1]){
    for(let j=0;j<8;j++)box('granite',u+f*9.81,4.55-j*.71,.21,1.33,.86,1.16+j*.32,pale)
    box('stone',u+f*18.09,5.78,.19,1.31,1.14,3.74,grey,'wall')
    box('metal',u+f*18.09,5.78,3.92,1.68,1.57,.27,dark,'wall')
  }
  const panel=document.createElement('canvas')
  panel.width=2048;panel.height=256
  const g=panel.getContext('2d')
  g.font='bold 172px "Noto Serif CJK SC",serif';g.fillStyle='#795027'
  g.textBaseline='middle';g.textAlign='center'
  Array.from('中国第一历史档案馆').forEach((v,j)=>g.fillText(v,121+j*226,122,216))
  const map=new T.CanvasTexture(panel)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const m=new T.MeshBasicMaterial({map,transparent:true,side:T.DoubleSide,alphaTest:.15})
  s.material('archiveSign',m)
  box('stone',u,7.16,.21,12.66,1.08,1.66,stone,'wall')
  s.face('archiveSign',[e.p(u-5.98,7.73,.29),e.p(u+5.98,7.73,.29),e.p(u+5.98,7.73,1.76),e.p(u-5.98,7.73,1.76)],0xffffff,'wall',[[0,0],[1,0],[1,1],[0,1]])
}
function museum(s,id,h){
  const a=id===99,r=plans[id],holes=wells[id],sign=winding(r)
  const portal=line(s,r[3],r[4],sign)
  const notch=a?[portal.p(portal.l/2-12.57,0,0),portal.p(portal.l/2-12.57,-6.22,0),
    portal.p(portal.l/2+12.57,-6.22,0),portal.p(portal.l/2+12.57,0,0)].map(p=>p.slice(0,2)):[]
  if(a){
    s.extrude('stone',[...r.slice(0,4),...notch,...r.slice(4)],.16,25.95,pale,'building',holes)
    s.extrude('stone',r,26.11,h-26.14,pale,'building',holes)
  }else s.extrude('stone',r,.16,h-.19,stone,'building',holes)
  s.cap('concrete',r,h,a?0xd2c7ba:0xb9afa3,roof,holes)
  for(const ring of [r,...holes]){
    const inner=ring!==r
    for(let i=0;i<ring.length;i++){
      const e=line(s,ring[i],ring[(i+1)%ring.length],winding(ring)*(inner?-1:1))
      const {l,box,pane}=e
      box('granite',l/2,.11,h-.32,l+.51,.56,.61,pale,roof)
      if(l<3)continue
      const main=a&&!inner&&i===3
      const N=main?18:Math.round(l/(a?3.56:4.44)),d=l/N
      if(!main)box('granite',l/2,.12,.22,l,.56,2.31,grey)
      if(!a)for(const y of [2.48,h-4.76,h-1.14])box('granite',l/2,.22,y,l+.38,.92,.47,pale)
      for(let j=0;j<N;j++){
        const u=(j+.5)*d,b=main&&Math.abs(u-l/2)<12.95?26.8:2.61
        if(a){
          if(b<10)box('granite',u,.17,.18,d+.025,.69,2.42,grey)
          pane('plain',u,.07,b,d*.314,h-b-.61,dark)
          pane('darkGlass',u,.13,b+.07,d*.259,h-b-.79,glass)
          for(let k=b+1.47;k<h-.69;k+=1.57)pane('metal',u,.18,k,d*.28,.095,grey)
          box('stone',u+d*.221,.078,b,.16,.43,h-b-.31,stone)
        }else{
          box('stone',u-d*.45,.17,2.78,.52,.61,h-3.51,pale)
          for(let k=0;k<4;k++){
            const y=3.43+3.58*k
            pane('darkGlass',u,.12,y,d*.67,2.46,glass)
            pane('metal',u,.17,y,.12,2.46,bronze)
            box('granite',u,.17,y-.17,d*.72,.46,.16,pale)
          }
        }
      }
      if(main)entry(s,e)
    }
    if(inner)s.cap('plain',ring,.245,green,'green')
  }
}

export function buildWfArchives(ctx){
  const s=apmShop(ctx)
  museum(s,99,39.31)
  museum(s,102,19.18)
  publicWing(s,plans[89],7.89,2,ash)
  s.block('metal',-166.31,1826.29,7.97,19.96,27.34,.36,0x8e9fa1,roof,.03)
  for(const id of [98,100,101])s.cap('paver',plans[id],.229,ash,ground)
  for(let i=0;i<31;i++)s.block('plain',-164.02+i*2.94,1719.47,.231,.13,5.21,.041,pale,ground,.16)
  for(const [x,z,w,d] of [[-95.49,1904,105.71,12.25],[-32.38,1786.79,11.91,48.22],[-145.33,1812.64,58.72,5.82]])
    s.block('paver',x,z,.121,w,d,.101,stone,ground,.024)
  for(const [x,z,h,n] of [[-137.08,1752.14,39.36,7],[-116.24,1803.41,39.36,6],[-126.53,1830.31,19.22,4],[-56.43,1832.41,19.22,4]])equipment(s,x,z,h,n,.028)
  for(const [x,z,w,d,h] of [[-95.49,1747.63,48.47,12.16,39.36],[-91.89,1871.41,20.24,2.11,19.26]]){
    s.block('metal',x,z,h,w,d,.51,pale,roof,.027)
    for(let j=1;j<w/3.59;j++)s.block('metal',x-w/2+j*3.59,z-.027*w/2+j*.097,h+.51,.07,d,.09,metal,roof,.027)
  }
  ctx.trees([[-136.68,1778.31],[-120.61,1781.71],[-117.38,1859.76],[-69.72,1857.81],[-166.67,1855.46],
    [-190.42,1756.35],[-191.47,1772.15],[-188.91,1808.41],[-131.55,1914.4],[-63.28,1917.32]]
    .map(([x,z])=>[...s.world(x,z,.21),9.71,3.56,'broadleaf']))
  s.finish()
}
