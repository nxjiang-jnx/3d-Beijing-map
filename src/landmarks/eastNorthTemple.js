import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'
import {pitchRoof} from './palaceChaofang.js'
import {glyph} from './palaceChangyin.js'

// Profiles used by the north-shore compounds. Recorded roof outlines
// determine the overhang. Eave heights and bracket details are estimated.
const B='building',W='wall',R='roof'
const stone=0xd5cdbf,grey=0x8b8881,red=0xa32c22,teal=0x285453,wood=0x563527
const tiles={grey:0x7096e1,black:0x4a66ae,green:0x3d9f86,gold:0xffdec6,amber:0xffdec6}

// The two roofs of Daci are nearly black with a narrow yellow border.
// Use the existing curved hip geometry for both the upper and lower eaves.
export function templeRoof(f,w,d,h,rise,tint,top,b=0,spire=false,gable=false){
  const roof={...f,grid:(mat,rows)=>{
    const tone=mat==='glaze'?tiles[tint]:tint==='grey'?tiles.grey:tint==='amber'?tiles.green:0xfce2b8
    f.grid(mat,rows,tone,R)
  }}
  palaceRoof(roof,0,0,w,d,h,rise,top,b,0,spire,gable)
  const greenEdge=tint==='amber'
  if(tint!=='black'&&tint!=='green'&&!greenEdge)return
  // The coloured strip follows eave curvature including the raised corners.
  for(const k of signs)for(const side of [0,1]){
    const q=side?d:w,r=side?w:d
    const rim=(t,s)=>{
      const cut=gable?s*2:s
      const a=(q+((side?b:top)-q)*(side?s:cut))*t*.5
      const v=k*(r+((side?top:b)-r)*(side?cut:s))*.5
      const z=h+rise*(.51*s+.49*s*s)+Math.min(1.1,d*.042)*Math.abs(t)**7*(1-cut)**3
      return side?[v,a,z+.036]:[a,v,z+.036]
    }
    const ds=Math.min(.186,1.273/((r-(side?top:b))*(side&&gable?2:1)))
    for(let i=0;i<32;i++){
      const a=i/16-1,c=(i+1)/16-1
      f.quad('glaze',[rim(a,0),rim(c,0),rim(c,ds),rim(a,ds)],greenEdge?tiles.green:0xffe8b3,R,1,.415)
      f.band('plain',rim(a,0),rim(c,0),.121,greenEdge?0x357963:0xd7a350,R)
    }
  }
}

export function stoneStairs(f,u,v,w,h,side=-1){
  const count=Math.max(2,Math.round(h/.163))
  for(let j=0;j<count;j++)f.block('base',u,v+side*(j+.5)*.292,.031,w,.301,(1-j/count)*h,stone,B,1.021)
  for(const k of signs)f.band('plain',[u+k*w/2,v,h+.116],
    [u+k*w/2,v+side*(count+.2)*.292,.174],.217,0xded8c8,B)
}

export function veranda(f,w,d,base,eave,bays,type='red',open=false,upper=false){
  const brown=type==='brown',pillar=brown?0x4f3326:red,beam=brown?wood:teal
  const a=w/2,b=d/2,H=eave-base,pitch=w/bays
  const radius=Math.min(.317,Math.max(.104,pitch*.048))
  if(!open){
    f.block('base',0,0,base,w-.498,d-.969,H*.261,brown?0x695446:grey,W,1.291)
    f.block(type==='garden'?'lime':'eastTimber',0,0,base+H*.261,w-.568,d-.997,H*.67,brown?wood:type==='garden'?0xc6c2b4:red,W,1.709)
  }
  for(const k of signs){
    const v=b*k
    f.block(brown?'eastTimber':'eastFrieze',0,v,eave-H*.168,w+.477,.498,H*.134,brown?beam:0xfff8e7,B,pitch)
    f.block('plain',0,v+k*.262,eave-H*.147,w+.446,.076,.077,brown?0x93623a:0x456979,B)
    f.block('plain',0,v+k*.269,eave-H*.093,w+.468,.078,.051,brown?0x714934:0xba984e,B)
    for(let j=0;j<=bays;j++){
      const u=(j-bays/2)*pitch
      f.drum('base',u,v,base,radius*1.48,radius*1.392,.174,stone,B,12)
      f.drum('plain',u,v,base+.173,radius,radius*.89,H*.85-.156,pillar,B,12)
      f.block('plain',u,v,base+H*.797,radius*2.77,.544,H*.055,beam,B)
      for(let level=0;level<3;level++){
        const span=radius*(3.081+level*1.053)
        f.block('plain',u,v,eave-H*(.105-level*.036),span,span*.685,H*.032,
          brown?0x6e4733:level===1?0x325378:0x265957,B)
      }
      if(j===bays||open)continue
      const m=u+pitch/2,leaves=pitch>4.58?6:pitch>2.144?4:2
      const bay=(pitch-radius*2.185)/leaves
      const mid=Math.floor(bays/2),door=!upper&&(j===mid||brown&&Math.abs(j-mid)===1)
      const z=base+(door?.042:.219)*H,t=door?.218:.148
      f.block('plain',m,k*(b-.419),base+.039*H,pitch-.213,.213,H*.761,brown?0x36261d:0x322d2a,B)
      for(let i=0;i<leaves;i++){
        const x=m+(i+.5-leaves/2)*bay
        f.block('door',x,k*(b-.283),z,bay-.035,.142,H*t,pillar,B,.933)
        f.block('lattice',x,k*(b-.292),z+H*t,bay-.047,.143,base+.776*H-z-H*t,
          brown?0xa78b62:type==='garden'?0x749078:0xa8462c,B,.893)
        f.block('plain',x-bay*.5,k*(b-.197),z,.068,.089,base+H*.797-z,pillar,B)
      }
      for(const ht of [z,z+H*t,base+.784*H])f.block('plain',m,k*(b-.154),ht,pitch,.097,.084,pillar,B)
    }
    for(const t of signs)f.block('plain',a*k,t*b*.45,base,.239,.258,H*.825,pillar,B)
    f.block(brown?'eastTimber':'eastFrieze',a*k,0,eave-H*.162,.555,d,H*.134,brown?beam:0xfff8e7,B,pitch)
  }
  f.block('plain',0,0,eave-.251,w+1.233,d+1.145,.167,brown?wood:0x82482a,B)
}

export function gardenHall(shop,x,n,w,d,a,eave,rise,bays,tint='grey',mode='garden',label=''){
  const f=frame(shop,x,n,a),open=mode==='open',gate=mode==='gate'
  const base=gate?.16:open?.486:Math.min(.896,.121*eave)
  f.block('base',0,0,.065,w-.488,d-.436,base-.065,0xbab2a5,B,1.247)
  veranda(f,w-1.63,d-1.696,base,eave,bays,mode,open||gate)
  if(!gate&&!open)stoneStairs(f,0,-d/2+.234,Math.min(5.825,w*.392),base)
  if(gate)for(const k of signs){
    f.block('door',k*w*.319,0,base,w*.241,.219,eave*.746,red,W,1.937)
    f.block('base',k*(w*.5-.821),0,base,.547,d-1.217,eave*.765,0xa64836,W,1.12)
  }
  if(open&&Math.abs(w-d)<3.516)templeRoof(f,w,d,eave,rise,tint,.16,0,true)
  else if(tint==='grey'&&mode==='garden')pitchRoof(f,w,d,eave,eave+rise)
  else templeRoof(f,w,d,eave,rise,tint,Math.max(.313,w-d*.513),0,false,true)
  if(label){
    const bw=Math.min(w*.5,label.length*.721+.491),h=Math.min(.87,eave*.151)
    f.block('plain',0,-d/2+.341,eave-1.336,bw,.226,h,0x27231e,B)
    glyph(f,0,-d/2+.203,eave-1.336+h*.49,bw-.321,h*.712,label,0xd2a959)
  }
  return f
}

// A passable, barrel-vaulted bay. Set panel to true for the shallower
// multi-lobed openings in the wooden screens of Tianwang and Huayan.
export function archedBay(f,u,d,w,z,h,r,spring,panel=false){
  const half=w*.5,col=panel?0xa32e22:0xb23b2c,trim=panel?0x84251f:0xe0d6c5
  for(const k of signs){
    f.block(panel?'eastTimber':'lime',u+k*(half+r)*.5,0,z,half-r,d,h-z,col,W,1.431)
    f.block('plain',u+k*r,0,z,panel?.089:.229,d+.156,spring-z,trim,B)
  }
  const arc=(t,v)=>{
    const height=panel?.641*(Math.sin(t)+.053*Math.sin(t*9)):Math.sin(t)
    return [u+r*Math.cos(t),v,spring+r*height]
  }
  for(let i=0;i<32;i++){
    const a=i*Math.PI/32,b=(i+1)*Math.PI/32
    for(const k of signs){
      const p=arc(a,k*d/2),q=arc(b,k*d/2)
      f.quad('plain',[p,q,[q[0],q[1],h],[p[0],p[1],h]],col,W)
      f.band('plain',p,q,panel?.093:.237,trim,B)
    }
    f.quad('plain',[arc(a,-d/2),arc(b,-d/2),arc(b,d/2),arc(a,d/2)],trim,W)
  }
}
