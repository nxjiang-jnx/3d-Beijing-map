import {signs} from './palaceSurface.js'

// Boundary segments follow OSM, with the approach and chamfered returns
// traced against the 1_-1_-3 orthophoto. Some segments are tree-obscured.
function wall(shop,[x,n],[X,N],red=false){
  const {face}=shop
  const length=Math.hypot(X-x,N-n)
  if(length<.01)return
  const c=(X-x)/length,s=(N-n)/length
  const pt=(u,b,h)=>[x+c*u-s*b,n+s*u+c*b,h]
  const profile=[[.45,.03],[.45,.76],[.37,.82],[.37,2.86],[.54,2.99],[.62,3.14],[0,3.51]]
  for(const k of signs)for(let i=0;i<6;i++){
    const [a,h]=profile[i],[b,H]=profile[i+1]
    const key=i===5?'tile':i===2&&red?'redWall':'wall'
    face(key,i===5?(red?0x6e8b72:0x777876):key==='redWall'?0xffdfdf:0x8c8984,[
      pt(-.25,k*a,h),pt(length+.25,k*a,h),pt(length+.25,k*b,H),pt(-.25,k*b,H)
    ],[[0,0],[length*1.72,0],[length*1.72,(H-h)*1.84],[0,(H-h)*1.84]])
  }
}

function canopy(shop,x,n,y,w,deep,col){
  const {grid,block,face}=shop
  const count=Math.round(w/.27)
  for(const k of signs){
    const pt=(u,t,h=0)=>[x+u,n+k*deep*(1-t),y+h+.92*t*t+.35*t+.34*(u*2/w)**8]
    grid('tile',col,4,count*4,(i,j)=>{
      const u=w*(i/(4*count)-.5),t=j/4
      return [pt(u,t,i%4===2?.11:0),u,t]
    })
    for(const m of signs){
      const u=w*m/2
      for(let j=0;j<4;j++)face('glaze',col,[pt(u,j/4),pt(u,j/4+.25),pt(u,j/4+.25,-.39),pt(u,j/4,-.39)])
    }
  }
  block('glaze',col,x,n,y+1.24,w,.46,.39)
  for(const m of signs)block('glaze',col,x+m*(w/2-.12),n,y+1.44,.48,.5,.66)
}

function gate(shop,n,bell){
  const {block,face}=shop
  if(bell){
    for(const k of [-1,0,1]){
      const x=k*5.7,h=k?4.4:6.6
      for(const m of signs){
        block('wall',0xa4a19b,x+m*2.36,n,.04,1.39,2.49,h)
        block('stone',0xd2c8b6,x+m*2.36,n,.04,1.48,2.57,1.19)
      }
      block('wall',0x96928d,x,n,h-.63,6.14,2.51,.81)
      if(k<0)block('timber',0x61291d,x,n,.04,3.39,.31,h-.6)
      if(!k)for(let i=-8;i<=8;i++)block('timber',0x9c7e52,x+i*.2,n,.04,.098,.17,3.55)
      canopy(shop,x,n,h+.16,6.81,1.83,0x676764)
    }
    return
  }
  for(const k of signs)block('redWall',0xffe9df,k*2.44,n,.05,2.04,1.81,5.99)
  for(let j=0;j<20;j++){
    const arc=(i,d)=>[1.42*Math.cos(i*Math.PI/20),n+d,2.55+1.42*Math.sin(i*Math.PI/20)]
    for(const k of signs){
      const a=arc(j,k*.905),b=arc(j+1,k*.905)
      face('redWall',0xffe9df,[a,b,[b[0],b[1],6.04],[a[0],a[1],6.04]])
    }
    face('wall',0x64554b,[arc(j,.905),arc(j,-.905),arc(j+1,-.905),arc(j+1,.905)])
  }
  for(let j=-8;j<=8;j++)block('timber',0x64463b,j*.16,n,.04,.055,.14,2.45+Math.sqrt(2-(j*.16)**2))
  block('wall',0x8a8479,0,n,5.44,7.06,1.99,.65)
  canopy(shop,0,n,6.09,7.52,1.53,0x4f865f)
}

export function court(shop,wings,bell){
  const front=bell?-33.3:-27.65,back=bell?46:47.1
  const {face,block}=shop
  for(const [i,wing] of wings.entries()){
    const pts=wing.map(shop.local),k=i?1:-1
    for(let j=1;j<pts.length;j++)wall(shop,pts[j-1],pts[j])
    face('paving',0xbab4a5,pts.map(p=>[...p,.095]))
    const corner=pts[1],elbow=pts[pts.length-2]
    const south=[elbow,[k*(bell?31:24),front],[k*(bell?8.6:3.38),front]]
    const north=[corner,[k*(bell?36:37),24],[k*15.4,back],[k*(bell?0:3.39),back]]
    for(const line of [south,north])for(let j=1;j<line.length;j++)wall(shop,line[j-1],line[j],!bell)
    face('paving',0xb8b4aa,[[0,front,.081],[k*(bell?31:24),front,.081],[...elbow,.081],
      [...corner,.081],[...north[1],.081],[k*15.4,back,.081],[0,back,.081]])
  }
  block('paving',0xdedace,0,(front+back)/2,.111,6.21,back-front,0)
  gate(shop,front,bell)
  if(!bell)gate(shop,back,false)
}

export function square(shop){
  // The two Zhonglouwan Hutong carriageways diverge slightly southwards.
  shop.frame(-99.31,-2907.86,.046)
  const {block}=shop
  block('paving',0xc5bbac,0,0,.084,19.49,110,0)
  block('paving',0xd9cfc0,0,0,.098,6.1,109.9,0)
  for(const x of [-9.27,-8.82,-3.33,3.33,8.82,9.27]){
    block('paving',0x857e74,x,0,.107,.22,109.5,0)
  }
  for(let j=-7;j<=7;j++)block('paving',0x918980,0,j*7,.121,18.86,.31,0)
}
