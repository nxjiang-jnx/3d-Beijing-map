// Source face IDs, not positions in plans. All ten footprints have one loop;
// keep even the short east segments of 384 and 1058. No specific use or roof
// tag and no accepted two-season ridge here. Heights follow the batch (only
// 1058 source 1). June/December medians inform colour, not shape: setbacks,
// pitches, frontage selection, openings and storeys below are inferred.
export const ids=[350,384,402,412,1044,1170,1222,433,1167,1058]

const at=([x,z],y)=>[x,z,y]
const between=([x,z],[X,Z],t,y)=>[x+(X-x)*t,z+(Z-z)*t,y]
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])
const brick=0xafa79a, lime=0xd2cab9, iron=0x505656

export function replace(shop,row){
  if(!ids.includes(row.index))return false
  const {ring,h,rgb,seasons:[june,dec]}=row
  // Keep the survey dominant so winter shadow doesn't blacken the tiles.
  const tone=rgb.reduce((n,v,i)=>256*n+Math.round(.75*v+.16*june[i]+.09*dec[i]),0)
  const corners=y=>ring.map(p=>at(p,y))
  function wall(a,b,c=brick,base=.06,m='hutongBrick'){
    shop.face(m,[at(a,base),at(b,base),b,a],c,'building',distance(a,b),Math.max(a[2],b[2])-base)
  }
  function plane(m,...p){
    shop.face(m,p,tone,'roof',distance(p[0],p[1]),distance(p[0],p[p.length-1]))
  }
  // Clockwise in map coordinates (negative x,z area). Place thin reveals
  // only on free edges. u is a fraction of the actual edge, width in metres.
  function light(a,b,u,w,sill,height,bars=1,frame=iron){
    const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)
    function panel(m,x,d,y,width,H,c){
      const p=t=>[a[0]+u*dx+(dx*t-dz*d)/l,a[1]+u*dz+(dz*t+dx*d)/l,y]
      shop.band(m,p(x-width/2),p(x+width/2),H,c,'building',width,H)
    }
    panel('plain',0,.012,sill-.06,w+.14,height+.12,frame)
    panel('glass',0,.025,sill,w,height,sill<.3?0x303c40:0x495961)
    for(let i=1;i<=bars;i++)panel('metal',w*(i/(bars+1)-.5),.038,sill,.05,height,frame)
    if(height>1.5)panel('metal',0,.039,sill+height-.38,w,.055,frame)
  }

  switch(row.index){
    case 350:{
      // Tall square block: full podium, recessed top floor and west lift room.
      const y=h-4.8, [a,b,c,d]=corners(y)
      const upper=[a,b,c,d].map((p,i)=>between(p,ring[(i+2)%4],.095,h-1.65))
      for(const [i,p] of [a,b,c,d].entries()){
        const q=[a,b,c,d][(i+1)%4],r=upper[i],s=upper[(i+1)%4]
        plane('concrete',p,q,at(s,y),at(r,y))
        wall(p,q,0xbdb3a4,.06,'concrete'); wall(r,s,iron,y,'metal')
        for(const u of [.2,.5,.8])light(r,s,u,2.45,y+.78,1.65,2)
        for(let f=0;f<6;f++){
          if(!i&&!f){
            light(a,b,.5,4.1,.15,2.84,3)
            for(const u of [.14,.86])light(a,b,u,2,.63,2.36)
          }else for(const u of (i%2?[.12,.31,.69,.88]:[.16,.39,.61,.84]))
            light(p,q,u,2.14,.95+3.21*f,1.73,1,lime)
        }
      }
      plane('metal',...upper)
      shop.block('concrete',1631.8,-481,h-1.65,3.2,5.7,1.65,tone,'roof')
      break
    }
    case 384:{
      // Lean-to rising against 385; leave the entire east seam blind.
      const [a,b,c,d,e]=corners(h)
      b[2]=c[2]=h-1.12
      wall(a,b); wall(b,c); wall(c,d); wall(d,e); wall(e,a)
      plane('panTiles',b,c,d,e); plane('panTiles',b,e,a)
      light(c,d,.27,1.23,.16,2.31,0); light(c,d,.72,1.48,1.17,1.28,2)
      light(b,c,.36,2.8,2.16,.65,3)
      break
    }
    case 402:{
      // Short four-slope pavilion, broad centre doors and high end vents.
      const [a,b,c,d]=corners(h-1.27)
      const west=between(b,c,.5,h),east=between(a,d,.5,h)
      const l=between(west,east,.23,h),r=between(west,east,.77,h)
      wall(a,b); wall(b,c,lime); wall(c,d,lime); wall(d,a)
      plane('panTiles',a,b,l,r); plane('panTiles',b,c,l)
      plane('panTiles',c,d,r,l); plane('panTiles',d,a,r)
      light(c,d,.5,2.82,.16,2.58,3)
      for(const u of [.15,.85])light(c,d,u,1.92,.84,1.68,2)
      light(d,a,.5,1.13,2.17,.59,0)
      break
    }
    case 412:{
      // West half of attached pair. Split gable walls at the seam apex.
      const [a,b,c,d]=corners(3.42),l=between(d,a,.46,h),r=between(c,b,.46,h)
      wall(a,b,lime); wall(b,r); wall(r,c); wall(c,d); wall(d,l); wall(l,a)
      plane('panTiles',a,b,r,l); plane('panTiles',c,d,l,r)
      light(a,b,.116,1.72,.15,2.47)
      for(const u of [.32,.55,.78])light(a,b,u,2.54,.93,1.54,3,0x60493b)
      light(l,a,.55,.9,1.34,1.1,0)
      break
    }
    case 1044:{
      // Lower glazed south strip below a steep north clerestory step.
      const [a,b,c,d]=corners(h-1.39)
      const l=between(a,d,.34,3.49),r=between(b,c,.34,3.49),L=at(l,h),R=at(r,h)
      wall(a,b,iron,.06,'metal'); wall(b,r); wall(R,c); wall(c,d); wall(d,L); wall(l,a)
      plane('metal',a,b,r,l); plane('metal',c,d,L,R)
      wall(L,R,0x566767,3.49,'glass')
      light(a,b,.31,5.46,.74,1.99,6,lime); light(a,b,.79,2.39,.15,2.59,1,lime)
      break
    }
    case 1170:{
      // Broken south pitch with a shallow tiled skirt; hip only at east.
      const [a,b,c,d]=corners(3.13),l=between(b,c,.45,h)
      const r=between(l,between(a,d,.45,h),.81,h)
      const p=between(c,b,.18,3.38),q=between(d,r,.22,3.38)
      wall(a,b); wall(b,l); wall(l,p); wall(p,c); wall(c,d,lime); wall(d,a)
      plane('panTiles',a,b,l,r); plane('panTiles',c,d,q,p); plane('panTiles',p,q,r,l)
      plane('panTiles',d,a,q); plane('panTiles',q,a,r)
      for(const u of [.125,.375,.625,.875]){
        light(c,d,u-.05,1.04,.17,2.27,0); light(c,d,u+.056,1.12,1.04,1.26)
      }
      break
    }
    case 1222:{
      // Pick up 412's west party profile; fall to a flat east annex.
      const [a,b,c,d]=corners(3.42),l=between(b,c,.46,h)
      const n=between(b,a,.693,3.42),s=between(c,d,.693,3.42)
      const r=between(l,between(n,s,.46,h),.79,h)
      // 412 already draws b-l-c; avoid a coincident second wall.
      wall(a,n); wall(n,b); wall(c,s); wall(s,d,iron); wall(d,a,iron)
      plane('panTiles',n,b,l,r); plane('panTiles',c,s,r,l); plane('panTiles',s,n,r)
      plane('concrete',s,d,a,n)
      light(c,s,.5,2.18,.14,2.54,1,0x634137)
      for(const u of [.186,.814])light(c,s,u,3.13,.83,1.77,4)
      light(s,d,.54,3.65,.16,2.61,4,lime); light(d,a,.53,2.85,1.86,.72,3)
      break
    }
    case 433:{
      // Two unequal sawteeth with a vertical north light, lane gate south.
      const [a,b,c,d]=corners(3.26)
      const e=between(a,b,.55,h),w=between(d,c,.55,h),E=at(e,3.26),W=at(w,3.26)
      b[2]=c[2]=h-.28
      wall(a,e); wall(E,b); wall(b,c); wall(c,W); wall(w,d); wall(d,a,0xa69e90)
      plane('metal',d,a,e,w); plane('metal',W,E,b,c); wall(e,w,0x455256,3.26,'glass')
      light(d,a,.23,4.72,.15,2.75,5)
      light(d,a,.52,1.24,.14,2.31,0); light(d,a,.795,4.63,1.76,.93,5)
      light(a,e,.56,2.49,1.42,1.27,2)
      break
    }
    case 1167:{
      // Dark asymmetric butterfly draining to a longitudinal valley.
      const [a,b,c,d]=corners(h),l=between(b,c,.61,3.31),r=between(a,d,.61,3.31)
      c[2]=d[2]=3.82
      wall(a,b); wall(b,l); wall(l,c); wall(c,d,0x96968c); wall(d,r); wall(r,a)
      plane('metal',a,b,l,r); plane('metal',c,d,r,l)
      light(c,d,.205,2.95,1.13,1.45,3); light(c,d,.514,2.29,1.13,1.45,2)
      light(c,d,.83,1.84,.16,2.65); light(a,b,.48,5.8,2.54,.6,6)
      break
    }
    case 1058:{
      // Low slab with a raised trapezoidal centre deck, no west projections.
      const [a,b,c,d,e]=corners(h-.41)
      const p=between(b,d,.19,h),q=between(c,e,.19,h),r=between(d,b,.19,h),s=between(e,c,.19,h)
      wall(a,b,iron); wall(b,c); wall(c,d); wall(d,e,0x989991); wall(e,a,iron)
      plane('metal',b,c,q,p); plane('metal',c,d,r,q); plane('metal',d,e,s,r)
      plane('metal',e,a,s); plane('metal',a,b,p,s); plane('concrete',p,q,r,s)
      for(const u of [.152,.425,.698])light(d,e,u,4.76,.15,2.28,4)
      light(d,e,.91,1.32,.16,2.17,0); light(a,b,.52,7.3,1.68,.61,8)
      break
    }
  }
  return true
}
