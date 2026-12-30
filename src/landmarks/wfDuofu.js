import * as T from 'three'
import {apmShop} from './apmSurface.js'
import {duofuPlans as plans} from './wfDuofuBounds.js'
import {line,winding,equipment} from './wfUnion.js'
import {courtyardHouse} from './wfPress.js'

// The old Ministry of Metallurgical Industry, Dongsi West Street.
// https://commons.wikimedia.org/wiki/File:Site_of_the_former_Ministry_of_Metallurgical_Industry_(20230605184815).jpg
// https://commons.wikimedia.org/wiki/File:Site_of_the_former_Ministry_of_Metallurgical_Industry_(20210414134044).jpg
// https://commons.wikimedia.org/wiki/File:Dongcheng_Vocational_University,_Meishuguan_campus_(20230318142218).jpg
// https://commons.wikimedia.org/wiki/File:Chinese_Medical_Association_headquarters_(20261110165854).jpg
// https://commons.wikimedia.org/wiki/File:Dongsi_West_Street_from_Meishuguan-Dong_Bus_Stop_(west).jpg
// Beijing-3 summer and winter 2025. The photos set the bay counts,
// cornices and entry clearances. Back elevations, roof heights and
// rooms behind the avenue trees are inferred from the footprints.
const {PI,sin,cos,hypot}=Math
const roof='roof',wall='wall',ground='ground'
const pale=0xe5daca,cream=0xdbc7a6,sand=0xc2ab8e,stone=0xb5a38d,grey=0x938b81
const slate=0x71706d,coal=0x343332,iron=0x373933,steel=0x909795,bronze=0xa17a43,green=0x647852
const brick=0x934e42,glass=0xc1cddd,red=0xa4322a
const ring=(x,z,r,n)=>Array.from({length:n},(_,i)=>[x+r*cos(i*2*PI/n),z+r*sin(i*2*PI/n)])
function captions(s){
  const c=document.createElement('canvas')
  c.width=c.height=1024
  const p=c.getContext('2d')
  p.font='bold 118px "Noto Serif CJK SC",serif'
  p.textAlign='center';p.textBaseline='middle';p.fillStyle='#e9c68d'
  const words=['北京市东城区职业大学（美术馆校区）','北京市东城区职工大学','北京东城社区学院','中 华 医 学 会','多 福 巷']
  words.forEach((word,i)=>p.fillText(word,512,90+i*187,966))
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  s.material('duofuNames',new T.MeshBasicMaterial({side:T.DoubleSide,map,transparent:true,alphaTest:.18,depthWrite:false}))
  return (e,i,u,t,h,w,H)=>{
    const v=1-i*187/1024
    s.face('duofuNames',[e.p(u-w/2,t,h),e.p(u+w/2,t,h),e.p(u+w/2,t,h+H),e.p(u-w/2,t,h+H)],0xffffff,
      'building',[[0,v-.178],[1,v-.178],[1,v],[0,v]])
  }
}

function sash(e,u,y,w,h,c=cream){
  const {pane,box}=e
  pane('plain',u,.21,y-.12,w+.26,h+.19,iron)
  pane('glass',u,.27,y,w,h,glass)
  pane('metal',u,.32,y,.088,h,c)
  pane('metal',u,.34,y+h*.74,w,.081,c)
  for(const f of [-1,1])box('stone',u+f*(w+.16)*.5,.19,y-.13,.18,.48,h+.26,c)
  box('granite',u,.25,y-.24,w+.53,.69,.19,c)
}

function civicRange(s,id,h,n,c,stoneBase=3.72){
  const r=plans[id],dir=winding(r)
  s.extrude('stone',r,.15,h-.18,c)
  s.cap('concrete',r,h,grey,roof)
  for(let i=0;i<r.length;i++){
    const e=line(s,r[i],r[(i+1)%r.length],dir),{box,l}=e
    if(l<1.1)continue
    const N=Math.max(1,Math.round(l/3.72)),step=l/N
    box('granite',l/2,.036,.19,l,.31,stoneBase,stone)
    box('stone',l/2,.21,stoneBase+.14,l+.18,.64,.25,pale)
    for(const y of [h-3.87,h-1.06,h-.45,h+.23])
      box('stone',l/2,.24,y,l+.49,.83,.29,cream)
    box('granite',l/2,.09,h,l,.51,.41,stone,roof)
    if(l<2.49)continue
    for(let j=0;j<N;j++){
      const u=step*(j+.5)
      for(let k=0;k<n;k++){
        const pitch=(h-1.13)/n,y=1.34+pitch*k
        sash(e,u,y,Math.min(step*.56,2.11),Math.min(pitch-1.12,2.28),k===0?grey:pale)
      }
      if(j%4===0&&c!==brick)box('stone',j*step,.16,4.04,.36,.54,h-5.19,cream)
      if(l>15)for(let k=0;k<4;k++)box('granite',j*step+.183+k*.237*step,.36,h-.79,.18,.51,.34,pale)
    }
  }
}

function gateways(s){
  const edge=line(s,[279.01,-1019.25],[206.63,-1020.87],-1)
  const {box,pane,p}=edge,u=35.79
  // The clear span aligns with the central entrance of the rear hall.
  for(const f of [-1,1]){
    const U=u+f*6.04
    box('granite',U,.063,.14,1.38,4.93,9.75,stone)
    for(const [y,w,d,H] of [[.18,1.94,5.47,.69],[.89,1.62,5.06,.24],
      [7.94,1.61,5.03,.27],[8.32,1.93,5.41,.29],[9.72,1.73,5.16,.41]])
      box('granite',U,.12,y,w,d,H,cream)
    for(let j=0;j<8;j++)pane('granite',U,2.557,1.51+j*.81,1.35,.046,grey)
    box('stone',U,2.61,1.51,.48,.21,4.86,pale)
    box('metal',U,2.81,4.64,.31,.31,.93,iron)
    box('lit',U,3.01,4.92,.23,.14,.44,0xffe3a9)
  }
  box('granite',u,.12,8.31,10.94,4.91,1.76,stone)
  box('stone',u,.12,8.14,11.06,5.32,.31,cream)
  box('granite',u,.11,10.07,14.13,5.58,.39,pale)
  box('stone',u,.11,10.46,14.46,5.91,.24,cream)
  const bar=(v,y,V,Y,w)=>{
    const d=hypot(V-v,Y-y),x=-(Y-y)*w*.5/d,z=(V-v)*w*.5/d
    s.face('metal',[p(v+x,2.37,y+z),p(V+x,2.37,Y+z),p(V-x,2.37,Y-z),p(v-x,2.37,y-z)],iron,wall)
  }
  for(const y of [6.76,8.04])bar(u-5.42,y,u+5.42,y,.157)
  for(let j=0;j<9;j++){
    const v=u-4.69+j*1.17
    bar(v-.58,6.81,v-.58,8.13,.069)
    bar(v+.58,6.81,v+.58,8.13,.069)
    for(const f of [-1,1]){
      bar(v,6.81,v+f*.58,7.39,.093)
      bar(v+f*.58,7.39,v,8.03,.093)
    }
    for(let k=0;k<12;k++){
      const t=k*PI/6,T=t+PI/6
      bar(v+.53*cos(t),7.38+.51*sin(t),v+.53*cos(T),7.38+.51*sin(T),.069)
    }
    bar(v-.48,7.38,v+.48,7.38,.068)
    bar(v,6.89,v,7.86,.068)
  }
  for(const f of [-1,1]){
    const v=u+f*5.18
    for(let k=0;k<8;k++){
      const t=k*PI/16,T=t+PI/16
      bar(v-f*2.28*cos(t),6.9-2.1*sin(t),v-f*2.28*cos(T),6.9-2.1*sin(T),.14)
    }
    for(let k=0;k<6;k++)bar(v-f*k*.39,6.92,v-f*k*.39,6.9-2.1*Math.sqrt(1-(k*.39/2.28)**2),.071)
  }
  for(const f of [-1,1]){
    box('stone',u+f*5.23,.39,.1,.49,5.17,8.11,stone)
    box('metal',u+f*4.69,1.24,5.83,.063,.062,2.22,iron)
    box('ceramic',u+f*4.69,1.24,5.29,.49,.52,.54,red)
  }
  for(const [x,z,w,d,theta] of [[229.78,-1016.2,16.07,10.24,.05],[259.21,-1015.81,21.06,9.06,.02]]){
    s.block('granite',x,z,.15,w,d,8.03,stone,'building',theta)
    s.block('stone',x,z,8.18,w+.61,d+.62,.34,cream,roof,theta)
    const e=line(s,[x+w/2,z-d/2+theta*w/2],[x-w/2,z-d/2-theta*w/2],-1)
    const n=Math.round(w/3.82)
    for(let j=0;j<n;j++){
      const t=(j+.5)*w/n
      for(const h of [1.09,5.02])sash(e,t,h,1.96,2.02,pale)
      e.box('stone',j*w/n,.21,.27,.42,.54,3.69,cream)
    }
    e.box('granite',w/2,.18,3.84,w+.37,.72,.34,cream)
  }
  // The north faces of the flanking office blocks frame the portal.
  for(const f of [-1,1]){
    const x=243.21+f*28.18
    s.block('paver',x,-1025.17,.15,25.08,5.72,.12,stone,ground)
    s.block('granite',x,-1026.72,.27,23.52,1.75,.34,grey,ground)
    s.block('plain',x,-1026.72,.61,23.17,1.34,.93,green,'green')
  }
}

function ministry(s){
  civicRange(s,201,26.21,7,0xc1a57f)
  civicRange(s,204,14.32,4,0xb8a28a)
  civicRange(s,205,16.61,4,brick)
  civicRange(s,208,16.13,4,brick)
  civicRange(s,207,16.26,4,0xad6558)
  // The northern portico links two lower flank ranges.
  gateways(s)
  // The principal block, seen beyond the entrance, has a taller
  // central portion above the continuous lower return.
  s.block('stone',244.74,-954.13,14.41,53.32,14.06,12.76,sand)
  s.block('stone',244.74,-954.13,27.17,54.61,14.82,.61,cream,roof)
  s.block('granite',244.74,-954.13,27.78,55.43,15.43,.33,pale,roof)
  for(const f of [-1,1]){
    const side=line(s,[218.08,-954.13+f*7.03],[271.4,-954.13+f*7.03],-f)
    for(let j=0;j<14;j++){
      const u=(j+.5)*53.32/14
      for(let k=0;k<3;k++)sash(side,u,15.55+3.87*k,2.04,2.41,pale)
      side.box('granite',j*53.32/14,.11,14.41,.24,.56,12.73,cream)
    }
    for(let i=0;i<3;i++)side.box('stone',26.66,.31,26.04+i*.41,53.76,.66+.23*i,.23,cream)
  }
  const e=line(s,[277.13,-963.1],[210.81,-964.84],-1)
  for(let j=-1;j<=1;j++){
    const u=33.16+j*3.78
    e.box('granite',u,.67,.19,3.81,1.71,6.91,cream)
    e.pane('darkGlass',u,1.59,.49,2.87,4.52,glass)
    for(let i=0;i<14;i++){
      const A=i*PI/14,B=A+PI/14
      const pt=(t,r)=>e.p(u+r*cos(t),1.61,5+r*sin(t))
      s.face('granite',[pt(A,1.43),pt(B,1.43),pt(B,1.73),pt(A,1.73)],pale)
      s.face('darkGlass',[e.p(u,1.61,4.99),pt(A,1.43),pt(B,1.43)],glass)
    }
    for(const f of [-1,1])e.box('metal',u+f*.51,1.68,.47,.083,.13,4.59,bronze)
  }
  e.box('stone',33.16,1.44,6.98,14.49,3.22,.58,cream)
  for(let j=0;j<4;j++)e.box('stone',33.16,3.11-j*.25,.16+j*.09,15.81-j*.27,3.27-j*.49,.09,pale,ground)
  for(const [x,z,h,n,a] of [[235.73,-920.33,27.96,9,.043],[258.33,-922.41,27.96,5,.043],
    [239.83,-951.63,28.16,6,.03],[201.23,-959.07,14.87,4,.01],[318.31,-934.27,14.92,5,PI/2]])
    equipment(s,x,z,h,n,a)
  s.block('concrete',245.18,-923.18,26.28,57.71,11.54,1.39,grey,roof,.038)
  s.block('metal',245.18,-923.18,27.67,58.09,11.91,.26,steel,roof,.038)
  // Main entrance court with a circular planting island and short bays.
  s.block('paver',242.33,-986.61,.132,56.46,46.56,.082,0xbab3a6,ground)
  s.extrude('granite',ring(243.34,-992.17,6.78,40),.22,.32,grey,ground)
  s.extrude('plain',ring(243.34,-992.17,6.33,40),.54,.36,green,'green')
  s.block('stone',243.35,-992.21,.9,1.3,1.33,1.77,pale)
  for(const f of [-1,1]){
    for(let j=0;j<11;j++)s.block('plain',243.28+f*16.09,-1004.38+3.33*j,.223,6.23,.094,.036,cream,ground)
    for(let j=0;j<6;j++){
      const x=243.29+f*(j<3?20.73:13.06),z=-1000.16+j*4.67
      s.block('metal',x,z,.46,4.13,1.71,.73,j%2?iron:steel)
      s.block('darkGlass',x,z,1.19,2.39,1.57,.53,glass)
      for(const d of [-1,1])s.block('plain',x+1.33*d,z,.24,.62,1.79,.57,coal)
    }
  }
}

function northernFront(s,label){
  civicRange(s,212,15.73,4,brick)
  civicRange(s,196,12.65,3,0x956050)
  civicRange(s,199,13.67,4,0xb9a78e)
  const front=line(s,[154.15,-1020.71],[133.06,-1020.71],-1)
  const {box,pane}=front
  box('granite',4.54,.29,.14,9.11,.69,4.37,iron,wall)
  box('stone',4.57,.32,4.51,9.35,.88,.21,grey,wall)
  box('stone',16.79,.31,.12,1.19,.78,4.55,slate,wall)
  for(let k=0;k<3;k++)label(front,k,4.42,.71,3.31-k*.87,k===0?7.71:6.16,.77)
  for(const u of [9.21,16.25]){
    box('granite',u,.41,.17,.66,.86,4.52,slate,wall)
    pane('metal',u,.89,.94,.46,3.27,0xd8c486,wall)
  }
  for(let j=0;j<18;j++){
    const u=9.67+.36*j
    box('metal',u,.27,.23,.061,.083,1.98,steel,wall)
    for(const f of [-1,1]){
      const v=u+.36
      s.face('metal',[front.p(u,.34,1.27-.83*f),front.p(u+.056,.34,1.27-.83*f),
        front.p(v+.056,.34,1.27+.83*f),front.p(v,.34,1.27+.83*f)],steel,wall)
    }
  }
  for(const u of [9.71,11.96,14.53,16.21])box('granite',u,3.33,.2,.31,.31,.68,slate,wall)
  box('paver',11.18,-1.07,.15,20.41,16.66,.079,stone,ground)
  s.block('granite',145.24,-992.83,.13,9.08,39.22,.064,stone,ground)
  for(const [x,z,h,n] of [[106.64,-1011.87,16.44,4],[192.42,-1012.22,16.84,5],
    [109.43,-977.47,13.35,4],[153.71,-973.36,14.38,2]])equipment(s,x,z,h,n)

  // A three-storey red brick range bridges the east vehicle gate.
  // The opening below it is continuous through to the inner drive.
  const r=plans[73].slice(0,6).concat([[324.04,-999.61]],plans[73].slice(9))
  const h=15.47
  s.extrude('stone',r,.16,h-.2,brick)
  s.cap('concrete',r,h,grey,roof)
  for(let i=0;i<r.length;i++){
    const e=line(s,r[i],r[(i+1)%r.length],winding(r))
    if(e.l<3.69)continue
    const n=Math.round(e.l/3.49)
    e.box('granite',e.l*.5,.11,.15,e.l,.31,3.89,stone)
    e.box('granite',e.l*.5,.23,h-.36,e.l+.31,.69,.51,pale)
    for(let j=0;j<n;j++)for(let k=0;k<4;k++)sash(e,(j+.5)*e.l/n,1.22+k*3.46,2.03,2.01)
  }
  const side=line(s,[331.48,-969.51],[331.19,-999.69],-1)
  side.box('stone',15.08,-3.82,4.07,30.18,7.7,7.47,brick)
  side.box('granite',15.08,-3.78,11.54,30.61,8.23,.49,pale,roof)
  side.box('granite',19.87,-3.81,.16,20.51,7.63,3.95,stone)
  side.box('granite',1.51,-3.81,.16,3.02,7.63,3.95,stone)
  for(let j=0;j<8;j++){
    const u=2.03+j*3.69
    for(const y of [4.81,8.17])sash(side,u,y,2.38,2.06,pale)
    if(j>=3)sash(side,u,1.13,2.03,2.26,grey)
  }
  side.box('stone',15.08,.24,3.79,30.43,.71,.47,cream)
  side.box('granite',17.47,3.29,.14,10.42,1.19,1.47,iron,wall)
  label(side,3,17.47,3.97,.49,8.94,.87)
  for(let i=0;i<19;i++)side.box('metal',3.32+i*.338,.06,.24,.067,.073,1.87,steel,wall)
  for(const u of [12.12,16.31,21.68])side.box('metal',u,1.63,.17,.15,.17,9.76,steel,wall)
  for(const u of [10.62,23.68,26.81]){
    side.box('plain',u,4.83,.18,1.16,1.24,.68,slate,ground)
    side.box('plain',u,4.83,.86,1.17,1.16,.98,green,'green')
  }
  side.box('paver',15.03,3.26,.12,29.61,8.84,.11,grey,ground)
  equipment(s,301.38,-1008.62,h+.11,4)
  for(const x of [306.13,314.37]){
    s.extrude('stone',ring(x,-991.73,3.39,24),.14,12.26,cream)
    s.extrude('stone',ring(x,-991.73,3.61,24),12.4,.39,pale,roof)
  }
}

function hip(s,x,z,w,d,y,rise,a,clay){
  const C=cos(a),S=sin(a),g=(w-d*.84)/2
  const p=(u,t,h)=>[x+C*u-S*t,z+S*u+C*t,y+h]
  const colour=clay?0xa75e4d:0x767373,edge=clay?0x844537:0x5a5c60
  for(const f of [-1,1]){
    s.face('ceramic',[p(-w*.5,f*d*.5,0),p(w*.5,f*d*.5,0),p(g,0,rise),p(-g,0,rise)],colour,roof)
    s.face('ceramic',[p(f*w*.5,-d*.5,0),p(f*w*.5,d*.5,0),p(f*g,0,rise)],colour,roof)
    for(let j=0;j<Math.floor(w/.61);j++){
      const u=-1+2*j/Math.floor(w/.61)
      s.face('ceramic',[p(u*w*.5,f*d*.5,.058),p(u*w*.5+.068,f*d*.5,.058),
        p(u*g+.068,0,rise+.058),p(u*g,0,rise+.058)],edge,roof)
    }
  }
  s.block('ceramic',x,z,y+rise-.084,2*g+.24,.36,.27,edge,roof,a)
}

function residential(s,id,h,c,n=4){
  const r=plans[id],dir=winding(r)
  const holes=id===193?[[[104.7,-947.2],[106.8,-947.1],[106.3,-938.7],[104.2,-938.8]]]:[]
  s.extrude('stone',r,.15,h-.19,c,'building',holes)
  s.cap('concrete',r,h,grey,roof,holes)
  for(let i=0;i<r.length;i++){
    const e=line(s,r[i],r[(i+1)%r.length],dir)
    const {l,box,pane}=e
    box('stone',l*.5,.13,h-.18,l+.21,.62,.47,cream,roof)
    box('granite',l*.5,.09,.16,l,.32,.81,grey)
    if(l<3.2)continue
    const count=Math.round(l/3.21),pitch=l/count,step=(h-.74)/n,long=l>20
    for(let j=0;j<count;j++){
      if(!long&&j%3!==1)continue
      const u=(j+.5)*pitch,balcony=long&&(j+id)%4===1
      for(let k=0;k<n;k++){
        const y=1.08+k*step
        if(!k&&long&&j%7===2){
          box('granite',u,.31,.28,2.31,.82,2.81,iron)
          pane('glass',u,.78,.41,1.94,2.32,glass)
          box('metal',u,1.12,2.93,3.26,2.47,.28,steel)
          box('stone',u,.81,.19,2.81,1.93,.22,stone,ground)
        }else if(k&&balcony){
          box('stone',u,.49,y-.77,pitch-.21,1.19,1.01,stone)
          box('granite',u,.58,y-.78,pitch-.08,1.31,.16,pale)
          box('metal',u,.49,y+.24,pitch-.21,1.13,1.78,steel)
          pane('glass',u,1.14,y+.26,pitch-.42,1.64,(k+j)%3?glass:0xdacbb8)
          for(const f of [-1,0,1])pane('metal',u+pitch*.211*f,1.17,y+.27,.071,1.73,pale)
          pane('metal',u,1.19,y+1.41,pitch-.43,.083,pale)
        }else{
          sash(e,u,y,pitch*.54,Math.min(2.21,step-1.04))
          if(!k)for(const f of [-2,-1,0,1,2])pane('metal',u+.29*f,.46,y,.046,1.07,iron)
          if(k&&(k+j)%5===1)box('louver',u+.33,.48,y-.64,.86,.53,.46,steel)
        }
      }
      if(long&&j%5===0)box('metal',j*pitch+.14,.24,.31,.139,.17,h-.49,steel)
    }
    for(const u of [.24,l-.24])box('granite',u,.09,.39,.42,.36,h-.63,stone)
  }
}

function lowerLanes(s,label){
  for(const [id,h,c,n] of [[171,12.46,0xa89789,4],[172,13.17,0xb1a08e,4],
      [174,13.74,0xb28d75,4],[182,15.77,0xb29a83,5],[184,14.91,0xb3a48f,4],
      [185,14.92,0xb9a992,4],[188,13.61,0xa18f7e,4],[189,13.79,0xb1a597,4],
      [193,12.71,0xa19788,4]])residential(s,id,h,c,n)
  for(const [x,z,w,d,y,r,a,c] of [[242.34,-861.14,86.33,14.02,14.01,3.36,.061,true],
      [196.02,-859.66,22.43,14.63,14.01,3.11,PI/2+.051,true],
      [288.41,-854.87,21.81,14.39,14.01,3.11,PI/2+.06,true],
      [140.83,-838.98,63.84,21.08,16.04,3.79,.029,false],
      [137.39,-877.82,66.26,15.22,15.19,3.02,.026,false],
      [280.32,-814.21,66.64,13.93,13.44,2.69,.068,false]])hip(s,x,z,w,d,y,r,a,c)
  const known=new Set([73,171,172,174,182,184,185,188,189,193,196,199,201,204,205,207,208,212,206,209])
  const greenSites=new Set([72,153,154,155,173,175,177,178,179,183,187,211])
  for(const [key,r] of Object.entries(plans)){
    const id=Number(key)
    if(known.has(id))continue
    if(greenSites.has(id)){
      s.extrude('plain',r,.16,.47,green,'green')
      for(let i=0;i<r.length;i++){
        const e=line(s,r[i],r[(i+1)%r.length],winding(r))
        e.box('granite',e.l/2,0,.15,e.l,.19,.26,stone,ground)
      }
    }else if([210,213].includes(id)){
      // Low bus shelters are open below the canopies.
      const e=line(s,r[0],r[1]),{l,box,pane}=e
      box('metal',l/2,2.21,3.05,l,3.56,.23,steel)
      for(let i=0;i<=4;i++)box('metal',.18+(l-.36)*i/4,3.49,.19,.16,.18,2.88,iron)
      for(const u of [l*.182,l*.781]){
        box('anodized',u,3.47,.71,l*.32,.24,1.93,iron)
        pane('granite',u,3.62,.87,l*.29,1.66,pale)
        for(let j=0;j<4;j++)pane('metal',u,3.66,1.01+.36*j,l*.26,.083,j===3?brick:steel)
      }
    }else if(id===195){
      const e=line(s,r[0],r[1])
      e.box('stone',e.l*.5,1.08,.21,e.l,.47,2.12,stone,wall)
      e.box('ceramic',e.l*.5,1.08,2.33,e.l+.17,.73,.19,slate,roof)
    }else if(id===180||id===192){
      s.extrude('stone',r,.17,3.28,stone)
      s.cap('metal',r,3.53,grey,roof)
      for(let i=0;i<r.length;i++){
        const e=line(s,r[i],r[(i+1)%r.length],winding(r))
        if(e.l<3.69)continue
        const n=Math.round(e.l/3.66)
        for(let j=0;j<n;j++)sash(e,(j+.5)*e.l/n,1.16,1.96,1.61,grey)
      }
    }else{
      const a=r[0],b=r[1],d=r[3],U=hypot(a[0]-b[0],a[1]-b[1]),V=hypot(a[0]-d[0],a[1]-d[1])
      const [x,z]=r.reduce(([x,z],[X,Z])=>[x+X*.25,z+Z*.25],[0,0]),v=U>V?b:d
      courtyardHouse(s,x,z,Math.max(U,V)-.21,Math.min(U,V)-.27,3.31+.12*(id%4),
        Math.atan2(v[1]-a[1],v[0]-a[0]),id%2?slate:0x767575)
    }
  }
  const alley=line(s,[127.04,-900.06],[127.18,-891.04],-1)
  alley.box('stone',4.32,.1,.17,8.61,.37,2.08,grey,wall)
  alley.box('ceramic',4.32,.11,2.25,8.83,.59,.24,slate,roof)
  alley.box('metal',4.26,.32,1.34,3.23,.19,.68,0x245173,wall)
  label(alley,4,4.26,.44,1.39,2.86,.56)
  for(const [x,z,w,d] of [[137.44,-860.86,59.43,21.56],[124.23,-934.46,4.16,48.66],
    [236.18,-882.18,109.42,5.19],[252.24,-843.09,46.22,6.21],[286.63,-929.59,12.12,31.84],
    [301.35,-905.11,48.89,4.33],[110.39,-955.52,43.26,3.18]])
    s.block('paver',x,z,.11,w,d,.073,0xa79d8f,ground)
  for(const [x,z,w,d] of [[207.39,-850.71,6.44,9.47],[191.72,-886.28,12.46,4.86],
    [202.59,-875.23,18.81,4.48],[266.07,-875.14,26.81,4.81],[155.37,-858.31,11.84,5.39],
    [126.19,-989.36,16.08,5.38],[168.44,-988.78,14.28,6.39]]){
    s.block('granite',x,z,.19,w,d,.26,grey,ground)
    s.block('plain',x,z,.45,w-.41,d-.39,.66,green,'green')
  }
}

export function buildWfDuofu(ctx){
  const s=apmShop(ctx),label=captions(s)
  ministry(s)
  northernFront(s,label)
  lowerLanes(s,label)
  const trees=[]
  for(const [x,z] of [[98.06,-992.43],[131.75,-987.53],[163.71,-993.61],[220.49,-988.04],
    [268.14,-984.63],[238.64,-892.76],[180.48,-880.71],[245.82,-878.63],
    [197.23,-879.45],[262.37,-877.05],[131.97,-859.39],[108.37,-855.39],[152.54,-856.74],
    [158.23,-863.54],[204.41,-845.81],[216.38,-845.24],[235.18,-854.63],
    [243.66,-847.36],[270.31,-840.29],[185.84,-832.55],[223.58,-820.39],[246.84,-835.28],
    [310.34,-867.51],[281.45,-895.52],[115.87,-917.23],[165.02,-899.49],[177.61,-905.44],
    [134.01,-944.18],[109.41,-962.12],[93.29,-955.33],[206.43,-941.16],[263.21,-936.44]]){
    const r=3.46+.64*sin(x*.35+z)
    trees.push([...s.world(x,z,.22),3.23+r*2.03,r,'broadleaf'])
  }
  ctx.trees(trees)
  s.finish()
}
