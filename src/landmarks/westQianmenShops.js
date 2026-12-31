// Frontages nearest the arch. Geometry follows the portions visible from
// the tram tracks. Shop tenancies and paint can change between surveys.
const B='building',R='roof',stone=0xd1c4ac,slate=0x494d50,red=0x9b3429
const brass=0xc2a36c,bronze=0x5a4130,both=[-1,1]
export function shopfront(kit,index,k,x,z,w,h,s){
  const {box,column,inscription,quads}=kit
  const face=(n,y,u,d,H,width,col,kind=B)=>box(x-s*n,y,z+u,d,H,width,col,kind)
  const plaque=(str,y,width,height,ink,bg,offset=.823)=>inscription(str,x-s*offset,y,z,
    width,height,-s*Math.PI/2,ink,bg)
  const shop=index===0?'coffee':index===2&&k===2?'meat':index===5?'tea':
    index===6&&k===2?'department':index===7&&k===0?'candy':index===7&&k===2?'wax':null
  const timber=shop==='tea'||index===1?red:shop==='coffee'?0x2e625e:bronze
  const edge=w*.5-.287
  // Glazed entrance doors beneath the signs. The canopy returns project
  // toward the pavement, clear of the tram route.
  for(let j=-4;j<=4;j++){
    const t=w*j*.103
    face(.421,.336,t,.087,2.917,.058,timber)
    if(Math.abs(j)>1){
      face(.394,.268,t,.056,.343,w*.095,0x574439)
      face(.403,2.832,t,.068,.414,w*.098,0x576669)
    }
  }
  for(let j=-1;j<=1;j++){
    face(.526,.209,w*j*.205,.058,3.177,.091,timber)
    face(.56,2.812,w*j*.219,.055,.087,w*.217,timber)
  }
  for(const t of both){
    face(.53,.252,t*w*.166,.056,3.145,.128,timber)
    face(.594,1.392,t*.23,.098,.448,.069,brass)
    face(.482,.103,t*edge,.419,.446,.563,stone)
    face(.618,3.307,t*edge,.541,.267,.517,brass)
  }
  if(shop==='coffee'||shop==='tea'||index===1){
    for(const y of [4.884,h-.101]){
      face(.634,y,0,1.463,.234,w+.134,timber)
      face(.726,y+.22,0,1.718,.194,w+.328,slate,R)
      for(let j=0;j<12;j++)face(1.426,y+.242,w*((j+.5)/12-.5),.382,.142,w*.058,0x777777,R)
    }
    for(let j=-2;j<=2;j++){
      const u=j*(w-.612)/4
      column(x-s*.754,4.911,z+u,.148,h-4.796,timber)
      face(.815,h-.424,u,.744,.217,.616,0x365f52)
      if(j<2)for(let l=1;l<=5;l++){
        const v=u+l*(w-.612)/24
        face(.433,5.259,v,.084,2.332,.062,timber)
      }
    }
    for(let j=0;j<26;j++)face(1.074,5.033,(w-.638)*((j+.5)/26-.5),.101,.762,.078,timber)
    for(const y of [5.136,5.764])face(1.092,y,0,.146,.129,w-.467,timber)
    if(shop==='coffee'){
      face(.82,3.719,0,.27,.813,w*.714,0x21544c)
      plaque('星巴克咖啡',4.109,w*.464,.728,'#faf0dc','#21544c',1.013)
    }
  }
  if(shop==='meat'){
    face(.774,3.541,0,.264,1.115,w-.386,0x292523)
    for(const y of [3.599,4.522])face(.928,y,0,.106,.052,w-.575,brass)
    plaque('號福天',4.101,4.478,.887,'#e4bb6e','#292523',.972)
    for(const t of both){
      column(x-.832*s,.184,z+t*edge,.248,3.56,0x302c2b)
      for(let j=0;j<9;j++)face(.857,4.851,t*(2.31+j*.406),.288,.238,.094,0xb9a686)
    }
  }
  if(shop==='candy'||shop==='wax'){
    const base=shop==='candy'?0x749dac:0xd8cfba
    for(const t of both){
      face(.563,.241,t*edge,.826,h-.132,.693,base)
      face(.574,h-.247,t*edge,1.106,.306,1.373,stone)
    }
    for(const y of [5.014,8.083,11.474])face(.518,y,0,.956,.331,w+.041,base)
    for(let j=-1;j<=1;j++){
      const u=w*.282*j,width=w*.261
      for(let l=0;l<10;l++){
        const a=l*Math.PI/20,b=(l+1)*Math.PI/20
        const p=(t,k)=>[x-s*(.684+.954*Math.cos(t)),2.884+.584*Math.sin(t),z+u+k*width/2]
        quads([[p(a,-1),p(a,1),p(b,1),p(b,-1)]],shop==='wax'?0xaf2b2a:0x719eab,B)
      }
      face(1.627,2.771,u,.086,.139,width,shop==='wax'?red:0xb2cccf)
    }
    face(.846,3.477,0,.252,1.118,w-.981,shop==='wax'?0x332826:0x4a7786)
    plaque(shop==='wax'?'杜莎夫人蜡像馆':'大白兔',4.069,w*.684,.836,
      '#f6dfb2',shop==='wax'?'#332826':'#4a7786',.998)
  }
  if(shop==='department'){
    face(.249,4.791,0,.417,h-4.662,w-.414,0x986a64)
    for(const t of both){
      face(.521,4.663,t*edge,.483,h-4.223,.557,0xd4aea0)
      face(.486,h+.386,t*edge,.731,.443,.981,stone)
    }
    face(.533,h-.157,0,.632,.417,w+.032,0xcd9d91)
    const y=h-3.721,r=Math.min(2.91,w*.311),discs=[],bands=[]
    const p=(i,d,v)=>[x-v*s,y+d*Math.sin(i*Math.PI/24),z+d*Math.cos(i*Math.PI/24)]
    for(let i=0;i<48;i++){
      discs.push([p(i,.063,.583),p(i,r,.583),p(i+1,r,.583),p(i+1,.063,.583)])
      bands.push([p(i,r,.64),p(i,r+.263,.64),p(i+1,r+.263,.64),p(i+1,r,.64)])
    }
    quads(discs,0xc27e8f,B)
    quads(bands,brass,B)
    // The circular display cycles through imagery. Keep a static colour
    // pattern and the ring of lights without claiming a specific campaign.
    const rays=[]
    for(let i=0;i<48;i+=2){
      rays.push([p(i,r*.34,.612),p(i,r*.992,.612),p(i+1,r*.992,.612),p(i+1,r*.34,.612)])
      const [,Y,Z]=p(i,r+.134,.695)
      face(.724,Y-.044,Z-z,.147,.093,.098,0xf5d085)
    }
    quads(rays,0xdca7aa,B)
    const center=[]
    for(let i=0;i<48;i++)center.push([p(i,.001,.626),p(i,r*.591,.626),p(i+1,r*.591,.626),p(i+1,.001,.626)])
    quads(center,0x974b54,B)
    plaque('MINISO',y,2.711,.756,'#fff4ec','#974b54',.682)
    for(const sign of both){
      for(const y0 of [5.16,7.168,9.176]){
        face(.573,y0,sign*(edge-.86),.204,1.708,.79,0x634c55)
        face(.689,y0+.148,sign*(edge-.86),.122,1.53,.562,0xcca19e)
      }
      face(.577,h+.134,sign*edge*.626,.712,.356,w*.263,0xc49389)
    }
    face(.411,h+.331,0,.966,.712,w*.423,0xb4857f)
    face(.514,h+1.043,0,1.052,.284,w*.477,0xdab6a5)
    face(.897,3.611,0,.316,.946,w-.695,0x994b49)
    plaque('MINISO LAND',4.108,w*.82,.819,'#fff4e6','#994b49',1.082)
  }
}
// Building labels use the same metre frame as the shopfronts. Transform
// to the square's local axis only once, at the panel anchor.
export function shopSigns(kit){
  function label(text,x,n,y,a,w,h,ink,base){
    const c=Math.cos(.0415),s=Math.sin(.0415),b=2.2*Math.PI/180
    const dx=(c*x-s*n)*85512/85500-(116.3912162-116.390987)*85512
    const dn=s*x+c*n+(39.91238-39.9073)*111034
    const u=dx*Math.cos(b)+dn*Math.sin(b),v=dx*Math.sin(b)-dn*Math.cos(b)
    kit.inscription(text,u,y,v,w,h,a+.0415-b,ink,base)
  }
  const name='中国铁道博物馆'
  for(const [j,ch] of [...name].entries()){
    const t=(j-3)*.214
    label(ch,177.797-.127*Math.sin(t),-1555.528-9.837*Math.sin(t),
      7.181+10.821*Math.cos(t),-1.584,1.131,1.142,'#564126','#d4bf95')
  }
  label('北京市规划展览馆',289.478,-1542.477,17.862,Math.PI+.139,25.592,2.189,'#e8dfce','#596766')
  label('BEIJING PLANNING EXHIBITION HALL',289.467,-1542.453,16.161,Math.PI+.139,25.659,.963,'#e8dfce','#596766')
  label('升旗宾馆',212.7977,-1605.92654,8.083,0.35693,7.582,1.132,'#b4372b','#d8d0ba')
  label('PAGEONE',-96.104,-1735.746,5.061,-.033,5.103,.511,'#eeebdc','#484643')
}
