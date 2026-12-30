import {frame,roofKit} from './palaceCining.js'
import {plane,signs} from './palaceSurface.js'
import {palaceRoof} from './palaceRoofs.js'

// The Palace Museum, Wang Baoguang, https://www.dpm.org.cn/explore/building/236533.html
// South elevation https://img.dpm.org.cn/Uploads/Picture/dc/8035.jpg
// The east and west wings continue the two already-built return galleries
// of Cining Palace (catalogue 236504, OSM 40593741 and 40593742).
// © OpenStreetMap contributors, ODbL, way 40593736. Front and rear roof
// edges checked against June and December 2025 images, Beijing-3 1_-1_-1.
// The seven-by-three bay plan, roof type, incense burners and holders are
// documented. Height, rear elevation, terrace depth and fittings are inferred.

const B='building',R='roof',red=0x933226,dark=0x56291e
const bronze=0x51665c,rim=0x9d8759,white=0xe3dfd2

// The south elevation has paired leaves without a projecting colonnade.
// Each leaf has a relief panel below a narrow waist and a diamond grille.
function leaf({quad},a,b,z){
  const pt=(x,h,v)=>[a+x*(b-a),-5.692-v,z+h]
  const panel=(mat,l,r,y,t,v,c)=>quad(mat,[pt(l,y,v),pt(r,y,v),pt(r,t,v),pt(l,t,v)],c,B)
  panel('door',0,1,0,3.96,0,0xedb198)
  panel('plain',.038,.962,1.24,3.49,.024,dark)
  panel('lattice',.083,.917,1.31,3.42,.052,0xdcbb9f)
  panel('bronze',.158,.842,.294,1.015,.047,0xad744c)
  for(const x of [.043,.957])panel('plain',x-.029,x+.029,0,3.94,.095,red)
  for(const y of [.19,1.09,1.193,3.51,3.861])panel('plain',.045,.955,y,y+.068,.089,red)
  for(const y of [1.17,3.49])panel('plain',.068,.932,y,y+.019,.098,0xb6824d)
  // Clip both sets of diagonal battens to the recessed screen.
  for(const k of signs)for(let i=-1;i<=6;i++){
    const u=1.293+i*.362
    const h=x=>u+(x-.5)*k*(b-a)
    const edge=y=>Math.min(.914,Math.max(.086,.5+(y-u)*k/(b-a)))
    const l=edge(1.325),r=edge(3.41)
    if(l===r)continue
    const p=(x,j)=>pt(x,h(x)+j*.012,.067)
    quad('plain',[p(l,1),p(r,1),p(r,-1),p(l,-1)],0x773325,B)
  }
}

function screens(shop,bays,z){
  const {block,drum}=shop
  for(const x of bays){
    drum('base',x,-5.535,z,.362,.331,.165,white,B,12)
    drum('column',x,-5.535,z+.165,.263,.241,4.591,0xd08a74,B,14)
    drum('cuff',x,-5.535,z+4.415,.249,.267,.389,0xd3ad87,B,12)
  }
  for(let i=0;i<7;i++){
    const l=bays[i]+.32,r=bays[i+1]-.32,w=(r-l)/4
    for(let j=0;j<4;j++)leaf(shop,l+j*w+.016,l+(j+1)*w-.016,z+.094)
    for(const u of [l,r])block('column',u,-5.76,z,.124,.182,4.16,0xd29983,B)
    for(const k of [-1,1]){
      const u=(l+r)/2+k*.117
      block('plain',u,-5.81,z+1.27,.081,.098,.16,rim,B)
      drum('plain',u,-5.87,z+1.29,.027,.022,.118,bronze,B,7)
    }
    block('plain',(l+r)/2,-5.751,z,r-l,.17,.132,0x722e22,B)
    block('column',(l+r)/2,-5.74,z+4.02,r-l,.198,.137,0xcc9682,B)
  }
}

// The brackets step outward in three courses. The front lintel in the
// museum photograph is substantially darker than the door leaves.
function eaves({band,block},pt,nodes,v,side){
  for(let i=1;i<nodes.length;i++){
    const l=nodes[i-1],r=nodes[i],width=r-l
    for(const [m,z,h,b,c,rep] of [['tieLower',4.892,.424,.103,0xd4b597,1],['tie',5.316,.462,.156,0xd1baa3,1],
      ['plain',5.778,.072,.226,0x824f33,1],['dougong',5.851,.654,.133,0xd8c4ab,2]]){
      band(m,pt(l,v+b,z),pt(r,v+b,z),h,c,B,rep)
    }
    const count=side?3:5
    for(let j=0;j<count;j++){
      const u=l+j*width/count
      for(let k=0;k<3;k++){
        const [x,n]=pt(u,v+.245+.133*k,0),w=.289+k*.143,d=.51+k*.263
        block('plain',x,n,5.887+k*.182,side?d:w,side?w:d,.169,k===1?0x23524c:0x273e52,B)
        const p=t=>pt(u+t,v+.507+k*.266,5.906+.182*k)
        band('cuff',p(-.081),p(.081),.131,0xe5c698,B)
      }
    }
  }
}

function steps({block,quad},x,n,w,h,count){
  const d=.36*count
  for(let i=0;i<count;i++){
    const y=h-i*(h-.112)/count
    block('base',x,n-(i+.5)*.36,.093,w,.36,y-.093,0xd6cfc3,B,1.92)
    block('slab',x,n-i*.36-.323,y-.044,w,.098,.048,white,B,1.35)
  }
  for(const s of signs){
    const a=x+s*w/2,b=a+s*.259
    const p=(u,t)=>[u,n-d*t,h+.075-t*(h-.117)]
    quad('slab',[p(a,0),p(b,0),p(b,1),p(a,1)],white,B,1,2)
    for(const u of [a,b])quad('base',[[u,n,.089],[u,n-d,.089],p(u,1),p(u,0)],white,B)
  }
}

function incense({block,drum},x,n,z,k){
  block('base',x,n,z,1.12,1.12,.14,white,B)
  for(let i=0;i<3;i++){
    const a=2*i*Math.PI/3
    drum('plain',x+.268*Math.sin(a),n+.268*Math.cos(a),z+.14,.076,.052,.308,bronze,B,8)
  }
  for(const [y,h,r,t,c] of [[.431,.192,.27,.429,bronze],[.623,.139,.429,.376,bronze],
    [.762,.048,.422,.429,rim],[.81,.216,.371,.248,bronze],[1.026,.047,.26,.232,rim],
    [1.073,.12,.084,.14,bronze],[1.193,.137,.14,.052,bronze]]){
    drum('plain',x,n,z+y,r,t,h,c,B,16)
  }
  for(const s of signs){
    block('plain',x+s*.427,n,z+.661,.077,.121,.315,bronze,B)
    block('plain',x+s*.367,n,z+.91,.174,.117,.063,bronze,B)
  }
  const u=x+1.21*k
  drum('base',u,n,z,.276,.219,.16,white,B,10)
  drum('plain',u,n,z+.16,.13,.13,.834,bronze,B,12)
  for(const y of [.17,.264,.851,.954])drum('plain',u,n,z+y,.154,.157,.053,rim,B,12)
}

function platform(shop,z){
  const {block}=shop
  block('court',0,-11.57,.102,59.05,20.21,0,0xcac2b9,'ground',.5)
  const base=(n,w,d)=>{
    block('base',0,n,.09,w,d,z-.255,0xc9c3b9,B,2.82)
    block('panel',0,n,z-.278,w+.075,d+.056,.119,0xd0c9ba,B,2.17)
    block('slab',0,n,z-.161,w+.142,d+.104,.161,white,B,1.33)
  }
  base(0,42.34,12.54)
  base(-7.97,20.79,3.296)
  steps(shop,0,-9.67,5.42,z,4)
  for(const k of signs){
    steps(shop,6.23*k,-9.67,3.34,z,4)
    incense(shop,4.06*k,-8.48,z,k)
    // The gallery returns terminate at x=-22.42 / +22.55 relative to
    // this hall. Fit a short infill under the outer part of each eave.
    const x=k<0?-21.41:21.45,n=k<0?.26:-.684,w=k<0?2.23:2.295
    block('base',x,n,.09,w,6.22,.595,0xc8beb1,B,2)
    block('plaster',x,n,.685,w,5.05,3.42,0xca9984,'wall')
    block('tie',x,n,3.634,w,5.28,.52,0xd5bb95,B)
    for(const s of signs)shop.quad('glaze',[[x-w/2,n+s*3.27,4.16],[x+w/2,n+s*3.27,4.16],
      [x+w/2,n,6.03],[x-w/2,n,6.03]],0xfff3db,R,.84,2.1)
    steps(shop,k<0?-26.32:26.59,k<0?-3.24:-3.76,2.54,.69,3)
  }
}

export function buildDafotang(shop,ways){
  const q=ways.get(40593736)
  if(!q)return []
  const site=frame(shop,q.x,q.n,Math.atan2(-.637,44.79)),z=.785
  const {block}=site
  platform(site,z)
  const bays=[-20.21,-14.95,-9.29,-3.27,3.27,9.29,14.95,20.21]
  block('plaster',0,0,z,40.57,11.36,4.258,0xbf857a,'wall')
  block('base',0,5.62,z,40.69,.243,.733,0xb0a89b,B,2.4)
  block('plain',0,0,4.895,40.78,11.45,1.764,0x482820,B)
  screens(site,bays,z)
  for(let i=0;i<4;i++){
    const pt=plane(0,0,i),side=i%2
    eaves(site,pt,side?[-5.62,-2.02,2.02,5.62]:bays,side?20.34:5.67,side)
    if(side){
      const k=i===1?1:-1
      block('base',20.31*k,0,z,.116,11.35,.794,0xc6c2b8,B,3.78)
    }
  }
  palaceRoof(roofKit(site,.655),0,0,45.12,14.62,6.815,4.26,37.48,0,1,false,true)
  return [q.id]
}
