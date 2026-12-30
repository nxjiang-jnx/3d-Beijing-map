import * as T from 'three'

// The Green at WF CENTRAL. BJ-3 1_0_0, June and December 2025.
// The old compound is measured to the visible eaves. Roof pitch, glazing,
// unseen door arrangements and tree heights are estimates. No temporary
// event tents, objects on the lawn, or embedded photographic textures.
// https://media-cdn.tripadvisor.com/media/photo-s/17/6a/28/eb/the-green-at-wf-central.jpg
// https://x0.ifengimg.com/res/2026/81F1631ECE059EFBE9510315354B8C11CA8B33B2_size497_w1000_h667.jpg
// https://x0.ifengimg.com/res/2026/0C60A8F658ED7B0FF05593178388565E6718927E_size648_w1000_h667.jpg
const stone=0xbab6af,brick=0x787977,slate=0x565b61,wood=0x803823
const ground='ground',roof='roof',wall='wall',green='green'
const {cos,sin,PI,ceil}=Math
const sides=[-1,1]

function turf(shop){
  const mat=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:1})
  mat.onBeforeCompile=s=>{
    s.vertexShader='varying vec2 wfTurf;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nwfTurf=position.xz;')
    s.fragmentShader=`
      varying vec2 wfTurf;
      float wfSeed(vec2 p){
        vec3 s=fract(vec3(p.xyx)*vec3(.167,.174,.128));
        s+=dot(s,s.yzx+29.73);
        return fract((s.x+s.y)*s.z);
      }
      float wfGround(vec2 p) {
        vec2 k=floor(p),a=fract(p);
        a=a*a*(3.-2.*a);
        return mix(mix(wfSeed(k),wfSeed(k+vec2(1,0)),a.x),
                   mix(wfSeed(k+vec2(0,1)),wfSeed(k+1.),a.x),a.y);
      }
    `+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float fine=1.-smoothstep(.009,.115,length(fwidth(wfTurf)));
      float blade=fine*(wfGround(wfTurf*vec2(138.,59.))-.5);
      float cover=.78+.32*wfGround(wfTurf*1.18)+.18*wfGround(wfTurf*8.3);
      float turfShade=wfGround(wfTurf*.43);
      diffuseColor.rgb*=cover+blade*.813+vec3(.21,-.09,.016)*(turfShade-.52);
    `)
  }
  mat.customProgramCacheKey=()=>'wf-turf'
  shop.material('wfTurf',mat)
}

// Qing-style hard gables, low tile ridges, high grey walls on the street,
// timber bays only facing the two courts. The east gate faces the lawn.
function house(shop,x,z,w,d,h,angle=0,gate=false){
  const {block,quad,band}=shop
  const a=cos(angle),b=sin(angle),rise=d*.286
  const point=(u,v,y)=>[x+a*u-b*v,z+b*u+a*v,y]
  function box(m,u,v,y,W,D,H,c,k='building'){
    const [x,z]=point(u,v,y)
    block(m,x,z,y,W,D,H,c,k,angle)
  }
  box('granite',0,0,.16,w-.04,d-.59,.435,0x676960)
  box('granite',0,-.21,.588,w-.13,d-1.14,h-.586,gate?0x49211b:brick)
  box('plain',0,d/2-.782,.597,w-.086,.174,h-.6,wood)
  box('plain',0,d/2-.46,h-.33,w-.04,.429,.246,0x652618)
  const n=gate?1:Math.max(2,Math.round(w/3.67)),bay=w/n
  for(let j=0;j<n;j++){
    const u=(j+.5-n/2)*bay,f=d/2-.691,door=j===Math.floor(n/2)
    const foot=door?.605:1.236
    box(gate?'plain':'wfMirror',u,f,foot,bay-.351,.131,h-foot-.426,gate?0x541d18:0x918e84)
    for(const k of sides){
      box('metal',u+k*(bay/2-.065),f+.254,.577,.14,.211,h-.784,wood)
      box('granite',u+k*(bay/2-.065),f+.254,.532,.171,.264,.193,stone)
      if(gate)box('anodized',u+k*.179,f+.124,1.776,.169,.071,.154,0xb99465)
    }
    if(!gate)for(let i=-3;i<=3;i++)box('plain',u+i*bay*.112,f+.074,foot,i%2?.039:.091,.065,h-foot-.376,wood)
    else box('plain',u,f+.089,.565,.089,.074,h-.784,wood)
    for(const y of [foot,foot+.36,h-.876,h-.447])box('plain',u,f+.101,y,bay-.095,.086,.089,wood)
  }
  for(const s of sides){
    box('granite',s*(w/2-.108),0,.566,.242,d-.212,h-.533,brick)
    const p=(u,t,y=0)=>point(u,s*d*.5*(1-t),h+rise*t*(.7+.3*t)+.131*(1-t)*(2*u/w)**8+y)
    const count=ceil(w/.198)
    for(let j=0;j<count;j++){
      const u=w*(j/count-.5),v=u+w/count
      for(let k=0;k<4;k++){
        const r=k/4,t=r+.25,m=(u+v)/2
        quad('ceramic',[p(u,r),p(m,r,.044),p(m,t,.044),p(u,t)],j%3?slate:0x656963,roof)
        quad('ceramic',[p(m,r,.044),p(v,r),p(v,t),p(m,t,.044)],j%3?0x767976:0x696d6e,roof)
      }
      band('ceramic',p(u,0,-.136),p(v,0,-.136),.151,0x696c6e,roof)
    }
    for(const k of sides)for(let j=0;j<4;j++){
      const r=j/4,t=r+.25,u=w/2*k
      const low=v=>point(u,s*d*.5*(1-v),h-.075)
      quad('stone',[low(r),low(t),p(u,t),p(u,r)],brick,wall)
      band('granite',p(u,r,-.026),p(u,t,-.026),.17,0x9c9d94,roof)
      quad('ceramic',[p(u,r,.144),p(u,t,.144),p(u-k*.21,t,.144),p(u-k*.21,r,.144)],0x97968d,roof)
    }
    box('stone',s*(w/2-.076),0,h+rise+.157,.23,.373,.219,stone,roof)
  }
  box('ceramic',0,0,h+rise-.044,w+.181,.357,.268,0xa3a198,roof)
  if(gate)for(let i=0;i<3;i++)box('granite',0,d/2+.466-i*.294,.172+i*.129,w-.55,.307,.139,stone)
}

function courtyard(shop){
  const {block}=shop
  block('paver',896.39,303.31,.068,24.44,65.67,.108,0xb9b0a2,ground,-.017)
  house(shop,895.71,275.88,23.24,9.53,3.69,-.024)
  house(shop,895.84,287.78,12.32,9.39,3.931,-.022)
  house(shop,887.09,287.88,8.37,5.1,3.051,-PI/2)
  house(shop,904.59,287.04,7.52,5.17,3.136,PI/2)
  house(shop,887.36,300.68,11.81,6.49,3.186,-PI/2)
  house(shop,905.18,300.17,11.56,6.59,3.235,PI/2)
  house(shop,896.74,311.97,10.84,8.615,3.858,-.028)
  house(shop,888.82,313.14,7.164,4.617,2.939,-PI/2)
  house(shop,904.55,312.54,7.574,5.311,3.115,PI/2)
  house(shop,888.12,323.71,9.36,6.066,3.173,-PI/2)
  house(shop,905.76,323.26,9.36,5.52,3.243,PI/2)
  house(shop,897.45,332.96,23.4,6.505,3.454,PI-.024)
  house(shop,907.217,307.212,3.131,3.64,2.954,-PI/2,true)
  for(const [x,z,d] of [[908.71,292.643,25.818],[908.976,319.294,21.108],[884.615,305.7,52.206]]){
    block('granite',x,z,.156,.452,d,2.716,brick,wall,-.005)
    block('granite',x,z,.157,.551,d,.437,0x63605c,wall,-.005)
    block('ceramic',x,z,2.871,.73,d,.197,slate,roof,-.005)
  }
  for(const x of [893.76,899.15])for(const z of [295.02,302.746]){
    block('granite',x,z,.178,2.816,2.984,.241,0xbeb9ae,ground)
    block('wfTurf',x,z,.413,2.28,2.41,.038,0x617540,green)
  }
}

export function wfGarden(shop,ctx){
  turf(shop)
  const {block,cap}=shop
  const lawn=[[912.54,306.94],[944.23,305.67],[944.88,325.24],[912.65,326.31]]
  cap('paver',[[908.14,267.84],[948.24,266.79],[958.03,302.416],[965.2,308.9],[987.4,306.5],
    [988.1,327.67],[980.45,326.71],[973.78,351.43],[896.62,352.04],[896.48,335.14],[908.37,334.56]],
    .161,0xc1bcae,ground)
  cap('wfTurf',lawn,.183,0x668340,green)
  for(const bed of [
    [[910.5,269.17],[944.22,268.51],[950.347,284.631],[941.75,301.89],[911.49,302.71]],
    [[912.58,330.34],[968.6,328.88],[966.19,335.56],[912.89,337.144]],
    [[900.27,340.821],[968.9,338.876],[965.673,350.15],[901.11,351.44]]])
    cap('wfTurf',bed,.189,0x55723c,green)
  // Narrow continuous seats along the path outside each long edge.
  for(const s of sides)for(let j=0;j<13;j++){
    const x=913.98+j*2.392,z=316.43+s*12.744-j*.073
    block('granite',x,z,.163,2.311,.527,.337,0x9e9d96,ground,-.03)
    block('stone',x,z,.501,2.368,.654,.133,0xe2dbce,ground,-.03)
  }
  const points=[]
  const tree=(x,z,h,r)=>points.push([x,.184,z,h,r,'broadleaf'])
  for(let j=0;j<8;j++){
    tree(916.24+j*6.925,333.54-j*.205,6.8+1.5*sin(j),2.44+.29*cos(j*3))
    tree(913.82+j*7.327,345.35-j*.243,7.68+1.5*cos(j),3.12+.31*sin(j*2))
  }
  for(const [x,z,h,r] of [[914,276,11.72,4.31],[923.54,274,9.82,4.31],[936,277,13.82,4.95],
    [916,293,11.02,3.71],[926,290,12.14,4.67],[940,289,9.73,3.17],[933,297,7.94,3.03],
    [910.22,342.73,8.51,3.42],[899.68,345.51,7.64,2.98]])tree(x,z,h,r)
  ctx.trees(points)
  courtyard(shop)
}
