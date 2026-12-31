// 1_3_-1 · gardens7/1_-1 b + survey.a · © OpenStreetMap contributors (ODbL)
// Ten single rings, no holes. Heights are source maxima. June/December 2025
// profiles on the 1024 m grid inform, but do not measure, the roof slopes.
// Materials, opening positions, storeys and ridge heights below are inferred.
const dm=(...r)=>Array.from({length:r.length/2},(_,i)=>[r[2*i]/10,r[2*i+1]/10])
const plots={
  381:dm(17763,-4854,17766,-4714,17914,-4717,17911,-4855),
  393:dm(18762,-4574,18606,-4573,18606,-4513,18763,-4514),
  417:dm(19267,-4491,19166,-4491,19166,-4442,19266,-4442),
  429:dm(19021,-4897,18910,-4895,18910,-4837,19022,-4838),
  1065:dm(20275,-4321,20454,-4334,20451,-4372,20272,-4359),
  1077:dm(19014,-3958,19019,-3712,19084,-3713,19080,-3868,19090,-3869,19091,-3858,19210,-3861,19210,-3875,19218,-3875,19221,-3716,19290,-3721,19285,-3964),
  1197:dm(20158,-4589,20170,-4616,20129,-4634,20117,-4606),
  1209:dm(20274,-4149,20375,-4149,20375,-4192,20274,-4192),
  1233:dm(19298,-3722,19298,-3659,19319,-3658,19319,-3722),
  1245:dm(20022,-3834,20026,-3728,20174,-3734,20170,-3840)
}
const geo=([x,z])=>[116.3908+x/85500,39.914-z/111034]
export const bounds=Object.values(plots).map(p=>p.map(geo))
const ways={381:1353276819,393:1353535304,417:1353573336,429:1353276809,1077:1068735555}
export const modeled=Object.keys(plots).map(i=>['ji9b'+i,[ways[i]??`gardens7/1_-1/${i}`]])
const view=(label,x,z,r,az,h)=>[label,'东城区','金宝街',...geo([x,z]),r,az,43,h]
export const views={
  ji9b381:view('本司胡同南侧方院房',1783.8,-478.5,37,163,2.7),
  ji9b393:view('本司胡同后院长屋',1868.4,-454.3,32,18,2),
  ji9b417:view('内务部街北院短屋',1921.6,-446.6,24,342,2),
  ji9b429:view('本司胡同沿巷屋',1896.6,-486.7,26,173,2),
  ji9b1065:view('内务部街北侧斜排房',2036.3,-434.6,36,10,2),
  ji9b1077:view('内务部街南侧凹院楼',1915.2,-388,61,15,4.8),
  ji9b1197:view('本司胡同东段斜角房',2014.3,-461.2,14,333,2),
  ji9b1209:view('内务部街北沿街房',2032.4,-417,23,9,2),
  ji9b1233:view('史家胡同北院窄屋',1930.8,-369,17,70,2),
  ji9b1245:view('内务部街南院正房',2009.8,-378.4,34,337,2.5)
}
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
const at=(a,h)=>[...a,h]
const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])

export function draw(shop){
  // Clockwise perimeter. Cut the masonry rather than laying glass over it.
  // Openings are [centre fraction, width, sill, head]; zero sill = door.
  function wall(a,b,h,tint,holes=[],end=h){
    const L=length(a,b), low=Math.min(h,end)
    const p=(u,y,d=0)=>[a[0]+((b[0]-a[0])*u+(b[1]-a[1])*d)/L,
      a[1]+((b[1]-a[1])*u-(b[0]-a[0])*d)/L,y]
    const brick=(l,r,y,top)=>{
      if(top>y&&r>l)shop.band('hutongBrick',p(l,y),p(r,y),top-y,tint,'building',r-l,top-y)
    }
    let last=0
    for(const [f,w,s,e] of holes){
      const l=f*L-w/2,r=l+w
      brick(last,l,0,low);brick(l,r,0,s);brick(l,r,e,low)
      const border=[[l,s],[r,s],[r,e],[l,e]]
      border.forEach(([u,y],i)=>{
        const [v,z]=border[(i+1)%4]
        shop.face('concrete',[p(u,y),p(v,z),p(v,z,.13),p(u,y,.13)],0xbab3a5)
      })
      shop.band(s?'glass':'metal',p(l,s,.13),p(r,s,.13),e-s,s?0x485c60:0x57443a)
      if(w>1.3)shop.band('metal',p(f*L-.035,s,.11),p(f*L+.035,s,.11),e-s,0x383d3c)
      last=r
    }
    brick(last,L,0,low)
    if(h!==end)shop.face('hutongBrick',[at(a,low),at(b,low),h>end?at(a,h):at(b,end)],tint)
  }
  const roof=(mat,c,...pts)=>shop.face(mat,pts,c,'roof',length(pts[0],pts[1]),length(pts[0],pts.at(-1)))
  const light=f=>[f,1.48,1.05,2.72]
  const gate=f=>[f,1.68,0,2.86]
  {
    // 381: west strip darker in both seasons, possibly shadow. Low flat
    // strip beside the wide deck; leave east (382) and south (383) blind.
    const [a,b,c,d]=plots[381],n=mix(a,d,.26),s=mix(b,c,.26),t=0xa89f90
    wall(a,b,4.88,t,[light(.24),light(.72)])
    wall(b,s,4.88,t);wall(s,c,5.5,t);wall(c,d,5.5,t)
    wall(d,n,5.5,t,[light(.18),light(.46),gate(.8)]);wall(n,a,4.88,t,[[.5,1.1,1.6,2.6]])
    shop.band('concrete',at(n,4.88),at(s,4.88),.62,0x938e83)
    roof('concrete',0x666c68,...[a,b,s,n].map(v=>at(v,4.88)))
    roof('concrete',0x808380,...[n,s,c,d].map(v=>at(v,5.5)))
  }
  {
    // 393: subdued long grey band, little transverse contrast. Shallow
    // crown, access from the east rather than the tight gap to 404.
    const [a,b,c,d]=plots[393],w=mix(b,c,.49),e=mix(a,d,.49),t=0xa09b91
    wall(a,b,3.94,t,[.12,.3,.5,.7,.88].map(light));wall(b,w,3.94,t,[],4.6)
    wall(w,c,4.6,t,[],3.94);wall(c,d,3.94,t,[light(.55),light(.76),light(.9)])
    wall(d,e,3.94,t,[gate(.52)],4.6);wall(e,a,4.6,t,[],3.94)
    roof('metal',0x58615f,at(a,3.94),at(b,3.94),at(w,4.6),at(e,4.6))
    roof('metal',0x656c6b,at(w,4.6),at(c,3.94),at(d,3.94),at(e,4.6))
  }
  {
    // 417: warm June colour, bright north edge in both samples.
    const [a,b,c,d]=plots[417],t=0xbaab98
    wall(a,b,4.6,t);wall(b,c,4.6,t,[[.5,1.2,2,2.8]],3.64)
    wall(c,d,3.64,t,[gate(.17),[.49,2.3,.84,2.7],[.8,2.3,.84,2.7]])
    wall(d,a,3.64,t,[],4.6)
    roof('metal',0x89796e,at(a,4.6),at(b,4.6),at(c,3.64),at(d,3.64))
  }
  {
    // 429: bright west end, then dark seam about 2.5 m in. Separate
    // the lane entry cap from the deeper south-facing slope.
    const [a,b,c,d]=plots[429],n=mix(b,a,.23),s=mix(c,d,.23),t=0xaaa493
    wall(n,b,4.16,t,[gate(.5)]);wall(b,c,4.16,t);wall(c,s,4.16,t)
    roof('concrete',0xa7a495,...[b,c,s,n].map(v=>at(v,4.16)))
    wall(a,n,4.6,t,[light(.22),light(.5),light(.78)])
    wall(s,d,4.16,t,[gate(.28),light(.7)]);wall(d,a,4.16,t,[],4.6)
    shop.face('concrete',[at(n,4.16),at(s,4.16),at(n,4.6)],0x888477)
    roof('metal',0x74766b,at(a,4.6),at(n,4.6),at(s,4.16),at(d,4.16))
  }
  {
    // 1065: summer east brightening absent in winter (canopy possible).
    // Keep one continuous fall, with a wider service opening at that end.
    const [a,b,c,d]=plots[1065],t=0x9c9689
    wall(a,b,3.85,t,[light(.09),gate(.23),light(.39),light(.54),[.81,4.1,0,3.1]])
    wall(b,c,3.85,t,[],4.6);wall(c,d,4.6,t,[[.32,2,2.34,3.2],[.69,2,2.34,3.2]])
    wall(d,a,4.6,t,[],3.85)
    roof('metal',0x686e65,at(a,3.85),at(b,3.85),at(c,4.6),at(d,4.6))
  }
  {
    // 1077: two long returns and a short projecting central bay. Bright
    // north band, darker court edge; no reliable ridge. End walls touch 1078.
    const p=plots[1077],t=0xb5afa1
    const bays={0:[.09,.23,.37,.51,.65,.79,.92],2:[.14,.38,.62,.86],5:[.17,.5,.83],
      8:[.15,.39,.63,.87],10:[.11,.27,.43,.59,.75,.91],11:[.08,.2,.32,.44,.56,.68,.8,.92]}
    p.forEach((a,i)=>{
      const b=p[(i+1)%p.length],fs=bays[i]||[]
      wall(a,b,3.35,t,fs.map(f=>i===5&&f===.5?[f,2.85,0,3.04]:light(f)))
      for(const y of [3.35,6.43]){
        const A=at(a,y),B=at(b,y)
        shop.band('concrete',A,B,.18,0x958f85)
        const L=length(a,b)
        let left=0
        for(const f of fs){
          const l=f-1/L,r=f+1/L
          const strip=(u,v,h,c,mat='hutongBrick')=>shop.band(mat,at(mix(a,b,u),y+h),at(mix(a,b,v),y+h),c,t)
          strip(left,l,.18,2.9);strip(l,r,.18,.78);strip(l,r,2.62,.46)
          shop.band('glass',at(mix(a,b,l),y+.96),at(mix(a,b,r),y+.96),1.66,0x59696c)
          left=r
        }
        shop.band('hutongBrick',at(mix(a,b,left),y+.18),at(b,y+.18),2.9,t)
      }
    })
    shop.extrude('concrete',p,9.51,.29,0x797f7c,'roof')
  }
  {
    // 1197: only three metres across, north side brighter. Preserve skew.
    const [a,b,c,d]=plots[1197],t=0x98978d
    wall(a,b,3.92,t,[],4.6);wall(b,c,4.6,t)
    wall(c,d,4.6,t,[],3.92);wall(d,a,3.92,t,[[.27,1.08,0,2.4],[.71,1.21,1.4,2.5]])
    roof('metal',0x696e6a,at(b,4.6),at(c,4.6),at(d,3.92),at(a,3.92))
  }
  {
    // 1209: both seasons show a bright north row behind a uniform frontage.
    const [a,b,c,d]=plots[1209],t=0xaaa18d,w=mix(d,a,.25),e=mix(c,b,.25)
    wall(a,b,3.56,t,[[.21,3.16,.56,2.94],gate(.5),[.79,3.16,.56,2.94]])
    wall(b,e,3.56,t,[],4.6);wall(e,c,4.6,t,[],4.12);wall(c,d,4.12,t)
    wall(d,w,4.12,t,[],4.6);wall(w,a,4.6,t,[],3.56)
    roof('metal',0x737469,at(a,3.56),at(b,3.56),at(e,4.6),at(w,4.6))
    roof('metal',0x929182,at(e,4.6),at(c,4.12),at(d,4.12),at(w,4.6))
  }
  {
    // 1233: two sample columns, nearly constant; insufficient to resolve
    // pitch. Flat lid; use east access away from both narrow gaps.
    const [a,b,c,d]=plots[1233],t=0x9d9b91
    wall(a,b,4.4,t);wall(b,c,4.4,t);wall(c,d,4.4,t,[[.24,1.18,0,2.46],[.72,1.76,2,2.8]])
    wall(d,a,4.4,t,[[.5,.84,2.25,2.86]])
    shop.extrude('concrete',plots[1233],4.4,.2,0x70736e,'roof')
  }
  {
    // 1245: central bright swath persists in December. Short raised ridge
    // with hipped ends rather than extending the bright area to the verges.
    const [a,b,c,d]=plots[1245],t=0xb0a799,h=3.82
    wall(a,b,h,t,[light(.32),light(.68)])
    wall(b,c,h,t,[light(.1),light(.28),[.5,2.36,0,3.02],light(.72),light(.9)])
    wall(c,d,h,t,[gate(.24),light(.65)]);wall(d,a,h,t,[.16,.39,.61,.84].map(light))
    const w=mix(a,b,.56),e=mix(d,c,.56),l=at(mix(w,e,.21),5.5),r=at(mix(w,e,.73),5.5)
    roof('metal',0x777b79,at(a,h),at(b,h),l)
    roof('metal',0x999d9b,at(b,h),at(c,h),r,l)
    roof('metal',0x737775,at(c,h),at(d,h),r)
    roof('metal',0x868988,at(d,h),at(a,h),l,r)
  }
}
