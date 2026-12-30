import {apmShop} from './apmSurface.js'
import {northYards as plans} from './wfCourtsNorthBounds.js'
import {line,winding,equipment} from './wfUnion.js'

// West of Wangfujing. Small courts behind the theatre hotels, the
// research campus and the adjoining Dongsi West Street houses.
// https://commons.wikimedia.org/wiki/File:Old_districts_'hutong'_in_Beijing.jpg
// https://www.openstreetmap.org/way/369487967
// https://www.openstreetmap.org/way/369487968
// https://www.openstreetmap.org/way/636389156
// https://www.openstreetmap.org/way/636389181
// https://www.openstreetmap.org/way/636389189
// Both 2025 Beijing-3 seasons. Split roof ridges are used in the dense
// southern block. Gardens below the tree crowns, eave heights and
// positions of windows and doors are reconstructions, not surveys.
const {PI,sin,cos,atan2,hypot}=Math
const roof='roof',wall='wall',ground='ground'
const grey=0x8d8981,slate=0x636565,iron=0x434645,steel=0x939b9c
const stone=0xbaad9f,pale=0xdacbb4,wood=0x81483b,green=0x667b53,glass=0xb7cbcd
const colours=[0x616363,0x736c62,0x65696b,0x777574,0x77726b,0x626263]
const plaster=[0x9e9084,0x928879,0xa69884,0xb3a48f,0x9d8f86,0x918880]

function cottage(s,x,z,w,d,a,k,h=3.28,paint){
  const c=cos(a),b=sin(a),rise=Math.min(2.39,d*.229)
  const p=(u,v,y)=>[x+u*c-v*b,z+u*b+v*c,y]
  const tint=colours[k%6],fill=plaster[(k+3)%6],frame=k%2?wood:iron
  s.block('stone',x,z,.14,w,d,h-.14,fill,'building',a)
  for(const f of [-1,1]){
    const q=(u,t,bump=0)=>p(u,f*t*(d*.5+.33),h+rise*(1-t)*(1-.23*t)+bump)
    const n=Math.ceil(w/.49),L=w+.35
    for(let j=0;j<n;j++){
      const l=(j/n-.5)*L,r=l+L/n
      for(let k=0;k<2;k++){
        const t=.5*k,T=t+.5
        s.face('ceramic',[q(l,t),q(r,t),q(r,T),q(l,T)],paint||tint,roof)
        s.face('ceramic',[q(l,t,.051),q(l+.071,t,.051),q(l+.071,T,.051),q(l,T,.051)],paint||colours[j%6],roof)
      }
    }
    s.face('ceramic',[q(-L/2,1),q(L/2,1),q(L/2,1,-.19),q(-L/2,1,-.19)],slate,roof)
    const m=f*w*.5
    s.face('stone',[p(m,-d*.5,h),p(m,0,h+rise),p(m,d*.5,h)],fill)
    const g=line(s,p(m,-d*.5,0),p(m,d*.5,0),f)
    g.box('granite',d*.5,.069,.18,d,.19,.68,grey)
    g.box('stone',d*.5,.14,h-.27,d+.25,.34,.17,stone)
    if(d>3.7&&k%3){
      g.pane('louver',d*.5,.071,h+.14,.56,.29,iron)
      g.box('granite',d*.5,.12,h+.04,.78,.31,.09,grey)
    }
    const e=line(s,p(-w*.5,d*f*.5,0),p(w*.5,d*f*.5,0),-f)
    const {box,pane}=e,N=Math.max(1,Math.round(w/3.48)),pitch=w/N
    box('granite',w*.5,.073,.18,w,.19,.53,grey)
    box('ceramic',w*.5,.116,h-.39,w,.27,.19,frame)
    for(let i=0;i<N;i++){
      const u=(i+.5)*pitch
      if(f===1&&i===Math.floor(N*.5)){
        for(const t of [-1,1]){
          box('ceramic',u+t*.416,.16,.36,.809,.23,2.19,frame)
          box('stone',u+t*.92,.17,.28,.14,.33,2.41,stone)
          box('metal',u+t*.109,.31,1.32,.076,.083,.19,0xb59157)
        }
        box('granite',u,.24,.18,2.12,.84,.19,grey,ground)
        box('ceramic',u,.31,2.59,2.21,.73,.16,slate,roof)
      }else{
        if(f<0&&(i+k)%3===0)continue
        const W=pitch*.69
        pane('plain',u,.061,.94,W+.17,1.72,iron)
        pane('darkGlass',u,.105,1.05,W,1.49,0xe3cab2)
        for(const t of [-1,0,1])pane('metal',u+t*W*.237,.14,1.06,.083,1.48,frame)
        pane('metal',u,.16,2.08,W,.072,frame)
        box('granite',u,.14,.81,W+.28,.47,.147,stone)
        if(k%3===1)for(const y of [1.19,1.38,1.57])pane('metal',u,.24,y,W+.16,.049,iron)
      }
      if(f>0)box('ceramic',i*pitch+.11,.18,.25,.16,.28,h-.31,frame)
    }
  }
  s.block('ceramic',x,z,h+rise-.048,w+.58,.36,.27,paint||slate,roof,a)
}

function yards(s,ids){
  for(const id of ids){
    const r=plans[id],a=r[0],b=r[1],d=r[3]
    const L=hypot(b[0]-a[0],b[1]-a[1]),D=hypot(d[0]-a[0],d[1]-a[1])
    const edge=L>D?b:d
    const [x,z]=r.reduce(([x,z],[u,v])=>[x+u*.25,z+v*.25],[0,0])
    let t=atan2(edge[1]-a[1],edge[0]-a[0])
    if(t>PI/2)t-=PI
    if(t< -PI/2)t+=PI
    cottage(s,x,z,Math.max(L,D)-.39,Math.min(L,D)-.26,t,id,3.21+.109*(id%4))
  }
}

function apartments(s,id,h,n,c){
  const r=plans[id],sign=winding(r)
  s.extrude('stone',r,.13,h-.16,c)
  s.cap('concrete',r,h,0x968b82,roof)
  for(let i=0;i<r.length;i++){
    const a=r[i],b=r[(i+1)%r.length],e=line(s,a,b,sign)
    const {l,box,pane}=e
    const wide=l>22,count=Math.max(1,Math.round(l/3.18)),step=l/count,pitch=(h-.87)/n
    const front=e.p(l*.5,1,0)[1]>e.p(l*.5,0,0)[1]
    box('granite',l/2,.11,.21,l,.39,.71,grey)
    box('granite',l/2,.14,h-.52,l+.31,.59,.29,stone)
    box('stone',l/2,.13,h-.18,l+.31,.49,.59,pale,roof)
    for(let j=0;j<count;j++){
      const u=(j+.5)*step
      if(!wide&&j%3!==1)continue
      for(let k=0;k<n;k++){
        const y=1.12+k*pitch
        if(wide&&!k&&j%6===2){
          box('stone',u,.27,.19,2.47,.7,2.86,iron)
          pane('darkGlass',u,.68,.34,2.09,2.45,glass)
          pane('metal',u,.73,.39,.11,2.42,steel)
          box('granite',u,.76,2.91,3.14,1.67,.27,pale)
          box('stone',u,.81,.18,2.84,1.51,.21,stone,ground)
        }else if(wide&&front&&k&&j%5<2){
          box('stone',u,.55,y-.78,step-.08,1.21,1.01,0xb79c87)
          box('granite',u,.54,y-.78,step,1.41,.13,pale)
          box('metal',u,.46,y+.22,step-.081,1.22,1.83,steel)
          pane('glass',u,1.12,y+.29,step-.29,1.63,k%3?glass:0xdfc6b4)
          for(const f of [-1,0,1])pane('metal',u+step*f*.21,1.17,y+.28,.073,1.71,pale)
          pane('metal',u,1.19,y+1.39,step-.34,.07,pale)
        }else{
          pane('plain',u,.056,y-.08,step*.69,2.06,iron)
          pane('glass',u,.1,y,step*.63,1.93,glass)
          pane('metal',u,.14,y,.086,1.98,pale)
          pane('metal',u,.16,y+1.39,step*.64,.074,pale)
          box('stone',u,.17,y-.19,step*.72,.56,.16,stone)
          if(k&&(j+k)%4===1)box('louver',u+.51,.37,y-.72,.87,.65,.54,steel)
          if(!k)for(const t of [-2,-1,0,1,2])pane('metal',u+.31*t,.23,y,.048,1.23,iron)
        }
      }
      if(j%5===0)box('metal',j*step+.19,.19,.29,.11,.17,h-.83,steel)
    }
    for(const u of [.23,l-.23])box('granite',u,.15,.37,.45,.32,h-.63,stone)
  }
}


function fence(s,a,b,h=2.17){
  const {l,box}=line(s,a,b)
  const n=Math.max(1,Math.round(l/4.23))
  box('stone',l/2,0,.21,l,.38,h-.21,grey,wall)
  box('granite',l/2,0,.19,l,.51,.41,slate,wall)
  box('ceramic',l/2,0,h,l+.11,.56,.14,slate,roof)
  for(let i=0;i<=n;i++){
    box('stone',l*i/n,0,.21,.54,.56,h-.16,0x918780,wall)
    box('ceramic',l*i/n,0,h+.05,.65,.69,.19,slate,roof)
  }
}

function gate(s,x,z){
  for(const f of [-1,1]){
    s.block('stone',x+1.79*f,z,.16,.46,1.69,3.19,grey,wall)
    s.block('granite',x+1.79*f,z,.24,.64,1.91,.49,stone,wall)
    s.block('ceramic',x+1.41*f,z,.29,.83,.23,2.57,wood,wall)
    for(let j=0;j<5;j++)s.block('metal',x+f*(1.06+j*.17),z-.14,.32,.042,.064,2.51,iron,wall)
    s.face('ceramic',[[x-2.43,z,4.08],[x+2.43,z,4.08],[x+2.43,z+1.37*f,3.32],[x-2.43,z+1.37*f,3.32]],slate,roof)
    s.block('ceramic',x,z+1.31*f,3.19,4.86,.22,.18,slate,roof)
    s.block('granite',x+f*1.21,z-.97,.23,.36,.52,.51,grey,wall)
  }
  s.block('ceramic',x,z,2.84,4.12,1.68,.49,wood,wall)
  s.block('ceramic',x,z,4.02,5.08,.31,.18,slate,roof)
  s.block('granite',x,z,.18,3.61,1.91,.11,stone,ground)
}

function lanes(s){
  yards(s,[221,224,225,226,227,229,230,232,233,254,255,257,258,259,260,261,263,264])
  // The west and east halves of #286 meet at the southern wall.
  cottage(s,-137.37,-1043.61,11.31,8.13,PI/2-.013,286,3.49)
  cottage(s,-128.48,-1044.22,8.73,7.11,PI/2-.014,285,3.19)
  fence(s,[-141.33,-1038.02],[-124.73,-1038.21],2.42)
  // #265 has distinct eaves and a shorter red street-facing ridge.
  cottage(s,-181.53,-1049.61,21.46,7.02,.026,265,3.79)
  cottage(s,-158.27,-1047.92,24.16,8.36,.024,266,3.62,0x985e49)
  cottage(s,-177.48,-1041.42,28.66,4.61,.023,269,3.29)
  cottage(s,-151.34,-1041.02,11.74,4.16,.02,267,3.17)
  gate(s,-168.29,-1052.74)
  fence(s,[-191.81,-1053.86],[-170.18,-1053.40])
  fence(s,[-145.24,-1052.88],[-166.41,-1053.32])
  fence(s,[-191.73,-1036.26],[-146.33,-1035.43])
  fence(s,[-143.37,-1034.46],[-143.72,-1019.58])
  fence(s,[-118.11,-1034.49],[-118.73,-995.28])
  fence(s,[-186.44,-984.92],[-186.88,-950.18])
  fence(s,[-145.68,-994.17],[-183.46,-994.91])
  fence(s,[-117.23,-990.17],[-117.74,-965.81])
  // Tall source samples at #231 / #256 are beside strongly displaced
  // shadows. The two smaller roofs are modelled independently.
  apartments(s,231,7.62,2,0xb5a290)
  apartments(s,256,8.33,2,0xb4957c)
  equipment(s,-153.71,-911.28,8.34,1,.028)
  for(const [x,z,w,d] of [[-120.99,-1031.06,4.53,3.46],[-131.34,-1031.17,2.37,3.15],
      [-109.98,-955.87,8.94,4.21],[-160.46,-1002.83,4.36,3.23]]){
    s.block('granite',x,z,.2,w,d,.29,stone,ground)
    s.block('plain',x,z,.49,w-.47,d-.51,.61,green,'green')
  }
}


function campus(s){
  yards(s,[247,248,249,253])
  cottage(s,-171.02,-857.25,32.46,11.83,.024,251,3.48)
  // #246 and #252 share a party wall. Their summer and winter roofs
  // shift against the courtyard; the shadow also reaches the north row.
  // Treat this as one larger building with two roof heights. Its levels
  // are uncertain: the input attributes still give a single storey.
  for(const [x,z,w,d,h,n] of [[-141.35,-886.41,53.17,14.89,19.82,5],[-177.1,-888,18.23,12.57,16.47,4]]){
    s.block('stone',x,z,.17,w,d,h-.17,0xa69c90,'building',.011)
    s.block('concrete',x,z,h,w+.39,d+.41,.29,0x8f9496,roof,.011)
    for(const f of [-1,1]){
      const e=line(s,[x-w/2,z+f*d/2-.29],[x+w/2,z+f*d/2+.29],-f)
      const N=Math.round(w/3.21),D=w/N
      e.box('granite',w*.5,.16,.17,w,.36,1.09,grey)
      e.box('granite',w*.5,.21,h-.51,w+.27,.58,.71,pale)
      e.box('stone',w*.5,.13,h+.24,w+.31,.39,.52,stone,roof)
      for(let k=0;k<N;k++){
        const u=(k+.5)*D
        e.box('stone',k*D+.08,.16,.28,.26,.36,h-.59,stone)
        for(let j=0;j<n;j++){
          const y=j*(h-.86)/n+1.29
          e.pane('plain',u,.29,y-.11,D*.85,2.55,iron)
          e.pane('glass',u,.32,y,D*.79,2.29,glass)
          for(const t of [-1,1])e.pane('metal',u+t*D*.13,.36,y,.084,2.29,pale)
          e.pane('metal',u,.39,y+1.67,D*.8,.09,pale)
          e.box('granite',u,.27,y-.23,D*.86,.71,.16,stone)
        }
      }
    }
    equipment(s,x+1.25,z+2.08,h+.31,n-1,.01)
    s.block('louver',x-5.49,z-1.77,h+.29,5.53,4.19,1.95,grey,roof)
    s.block('metal',x-5.49,z-1.77,h+2.24,5.91,4.38,.21,steel,roof)
  }
  const entry=line(s,[-166.31,-879.33],[-115.67,-878.84],-1)
  entry.box('granite',7.81,1.07,.21,8.29,2.15,4.23,iron)
  for(let i=0;i<4;i++)entry.pane('glass',5.14+i*1.78,2.23,.37,1.69,3.39,glass)
  entry.box('metal',7.81,1.89,4.1,10.17,4.21,.38,steel)
  entry.box('granite',7.81,1.71,.13,9.16,3.81,.23,stone,ground)
  for(const x of [-184.08,-164.21,-144.52])for(const z of [-775.91,-819.08]){
    s.block('metal',x+4.09,z,z<-800?18.92:21.62,5.06,4.21,1.81,grey,roof)
    s.block('concrete',x+4.09,z,z<-800?20.73:23.43,5.45,4.57,.23,stone,roof)
  }
  apartments(s,216,21.52,6,0xb6a694)
  apartments(s,217,18.82,5,0xb8b09f)
  equipment(s,-151.06,-770.29,21.53,4)
  equipment(s,-170.25,-812.53,18.83,3)
  fence(s,[-189.37,-899.33],[-189.65,-843.05])
  fence(s,[-188.78,-841.84],[-134.71,-841.02])
  fence(s,[-187.69,-829.44],[-188.17,-759.38])
  fence(s,[-135.07,-808.61],[-135.03,-803.18])
  fence(s,[-135.08,-789.14],[-135.04,-764.57])
  s.cap('plain',plans[250],.221,green,'green')
  for(const [x,z,w,d] of [[-171.15,-870.66,10.72,9.51],[-162.32,-870.59,4.76,9.47],
      [-171.94,-797.21,20.73,8.52],[-144.42,-798.06,9.83,9.45]]){
    s.block('granite',x,z,.21,w,d,.19,grey,ground)
    s.block('plain',x,z,.4,w-.47,d-.51,.21,green,'green')
  }
  // #698 / #699 in wfCapital close the east of the upper court.
  yards(s,[215,283,284])
  for(const row of [
    [-155.93,-755.74,27.37,6.91,.026,214,3.76],[-156.22,-733.86,26.63,5.21,.017,213,3.44],
    [-152.01,-711.74,20.79,5.12,.03,212,3.29],[-147.31,-721.64,12.39,5.49,PI/2+.093,702,3.43],
    [-155.95,-727.52,10.98,3.68,.1,702,3.25]])cottage(s,...row)
  fence(s,[-173.12,-758.11],[-173.54,-709.62])
  fence(s,[-171.29,-709.37],[-163.69,-709.22])
}


function backLanes(s){
  yards(s,[280,282,703,704,705,706,707,708,709,734,735,736,737,739,741])
  // #278 and #279 combine several rows separated by tree-covered
  // passages. Keep the two hooked building footprints open to the south.
  for(const row of [
    [-172.11,-683.62,11.48,7.32,.025,281,3.57],
    [-176.43,-676.82,5.51,3.71,PI/2+.044,280,3.24],
    [-168.36,-676.63,5.21,3.86,PI/2+.053,282,3.29],
    [-192.38,-655.36,14.02,8.76,PI/2,279,3.25],
    [-176.73,-659.28,20.85,6.99,.018,278,3.41],
    [-170.92,-650.06,13.89,6.18,-.013,277,3.57],
    [-184.79,-644.72,23.61,4.17,-.017,278,3.32],
    [-185.64,-633.48,24.49,8.35,-.033,277,3.52],
    [-194.56,-610.86,21.07,6.59,PI/2+.011,276,3.39],
    [-189.34,-594.19,17.58,6.21,-.02,275,3.67],
    [-167.76,-609.62,16.32,6.33,PI/2+.019,274,3.31],
    [-170.33,-592.41,14.02,6.31,.023,273,3.58],
    [-153.17,-657.74,13.97,6.24,.055,738,3.59],
    [-153.78,-646.31,13.16,5.61,.061,739,3.31],
    [-153.14,-635.21,12.67,5.86,-.017,740,3.16],
    [-155.16,-623.79,8.05,6.17,-.021,741,3.39]
  ])cottage(s,...row)
  fence(s,[-200.27,-663.21],[-200.09,-628.12])
  fence(s,[-200.06,-622.89],[-199.96,-588.59])
  fence(s,[-163.09,-642.61],[-163.12,-625.94])
  fence(s,[-162.21,-622.42],[-162.27,-588.27])
  fence(s,[-162.72,-588.32],[-175.23,-588.24])
  fence(s,[-180.09,-588.29],[-199.02,-588.23])
  gate(s,-177.63,-588.23)
  fence(s,[-111.28,-631.73],[-111.47,-609.39])
  fence(s,[-145.11,-671.13],[-111.44,-670.91])
  // Low service annex on the back of the adjoining hotel.
  s.extrude('stone',plans[743],.17,3.92,0xa69582)
  s.cap('concrete',plans[743],4.11,grey,roof)
  const end=line(s,plans[743][3],plans[743][0],-1)
  end.box('granite',5.87,.11,3.67,12.15,.58,.43,stone)
  for(const u of [2.21,5.88,9.49])end.pane('louver',u,.13,1.27,2.18,1.82,iron)
}

export function buildWfCourtsNorth(ctx){
  const s=apmShop(ctx)
  for(const [x,z,w,d] of [
    [-155.91,-1024.95,71.98,4.57],[-132.58,-1009.46,4.75,29.43],
    [-169.02,-988.33,37.82,5.27],[-147.21,-992.23,62.75,4.09],
    [-186.73,-920.71,3.72,44.95],[-156.26,-904.95,4.81,49.11],
    [-146.48,-872.32,69.29,7.59],[-151.18,-852.18,6.39,34.37],
    [-135.66,-858.05,28.76,4.77],[-115.81,-855.48,6.12,29.92],
    [-160.29,-794.39,50.44,22.62],[-155.82,-744.04,19.69,14.34],
    [-156.47,-720.76,17.19,11.42],[-179.74,-625.11,41.09,4.34],
    [-161.51,-637.11,2.29,98.88],[-150.92,-666.15,35.58,4.49],
    [-143.12,-638.82,3.93,41.67],[-171.43,-640.46,20.24,3.19],
    [-137.66,-626.95,46.18,4.79],[-177.58,-600.11,4.77,27.36]])
    s.block('paver',x,z,.105,w,d,.081,0xa8a096,ground)
  lanes(s)
  campus(s)
  backLanes(s)
  const trees=[]
  for(const [x,z,r] of [
    [-121.1,-1031.39,2.1],[-131.34,-1031.26,1.82],[-160.84,-1002.48,3.51],
    [-172.45,-968.81,4.18],[-129.31,-967.74,4.54],[-109.76,-955.41,4.14],
    [-116.44,-975.91,4.57],[-139.72,-923.17,4.37],[-138.41,-941.46,3.96],
    [-164.18,-937.28,3.13],[-152.41,-954.71,3.29],[-173.85,-871.1,2.83],
    [-164.39,-870.31,2.34],[-129.12,-832.12,3.24],[-151.03,-834.14,4.88],
    [-170.83,-835.22,4.53],[-181.23,-834.41,3.67],[-176.37,-796.48,3.73],
    [-167.44,-796.77,3.46],[-144.19,-798.58,3.06],[-158.44,-744.12,3.17],
    [-158.37,-719.39,2.95],[-149.77,-698.96,3.67],[-160.73,-692.19,3.27],
    [-187.09,-667.64,4.86],[-184.49,-652.38,3.57],[-177.69,-639.41,3.63],
    [-168.62,-634.58,4.84],[-155.73,-651.75,3.78],[-127.18,-667.1,3.56],
    [-122.06,-649.91,2.79],[-150.89,-628.45,3.71],[-118.23,-621.13,2.76],
    [-180.32,-618.22,5.73],[-185.89,-610.41,4.72],[-177.18,-604.36,4.42],
    [-155.08,-605.56,5.37],[-148.88,-601.13,5.01],[-138.19,-597.29,3.16]])
    trees.push([...s.world(x,z,.22),3.12+r*1.88,r,'broadleaf'])
  ctx.trees(trees)
  s.finish()
}
