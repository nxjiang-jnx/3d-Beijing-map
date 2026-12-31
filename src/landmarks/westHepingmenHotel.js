import {frame} from './palaceCining.js'
import {glyph} from './palaceChangyin.js'

// No. 11 Qianmen West Street, January 2023 north elevation and
// February 2019 south and west photographs. The five low shop bays,
// brick frieze, thin overhang, vents and left-hand foyer are distinct
// from the taller block east of the lane. Heights inferred by storey.
const B='building',R='roof',both=[-1,1]
const mullion=0x4c443b,brass=0xb89962,white=0xc9beb1
function surface(g,mat,n,l,r,b,t,c,dx,dy){
  g.quad(mat,[[l,n,b],[r,n,b],[r,n,t],[l,n,t]],c,B,(r-l)/dx,(t-b)/dy,l/dx,b/dy)
}
function hotelPane(g,x,z,w,h,shade,i){
  // Each pane is 28 cm behind the outer ceramic rainscreen. The
  // reveals run from its face to the actual sill and glazing plane.
  const a=x-w*.5,b=x+w*.5
  for(const u of [a,b]){
    g.quad('plain',[[u,-.028,z],[u,.312,z],[u,.312,z+h],[u,-.028,z+h]],0x665e55,B)
    g.block('plain',u,.265,z,.077,.094,h,mullion,B)
  }
  for(const y of [z,z+h])g.block('plain',x,.118,y-.027,w+.068,.431,.076,y===z?0xc6b8a6:0x554c43,B)
  surface(g,'plain',.289,a,b,z,z+h,shade,1,1)
  const tilt=i%2?.197:-.197
  const m=x+w*tilt
  g.block('plain',m,.208,z,.099,.175,h,mullion,B)
  g.block('plain',x+(tilt>0?.344:-.344)*w,.219,z+.345,w*.311,.148,.074,mullion,B)
  if(i%3===0)for(let j=0;j<4;j++){
    const u=a+.145+j*.089
    g.block('plain',u,.263,z+.088,.059,.042,h-.162,j%2?0x929298:0x878484,B)
  }
}
function bays(g,width,back){
  const n=back?11:12,step=back?3.792:3.361,offset=back?0:1.412
  const material=back?'lime':'path'
  const infill=(l,r,b,t)=>surface(g,material,0,l,r,b,t,back?0xc7bcaf:0xaaa8a1,back?15.844:.294,back?10.119:.084)
  const shades=[0x55555a,0x424343,0x635c57,0x686e77,0x434547,0x8d8985,0x697178]
  for(let j=0;j<3;j++){
    const z=[6.061,9.948,13.038][j],h=[1.992,1.689,1.362][j]
    const bottom=[4.725,8.786,12.121][j],top=[8.786,12.121,15.256][j]
    infill(-width*.5,width*.5,bottom,z)
    infill(-width*.5,width*.5,z+h,top)
    let prev=-width*.5
    for(let i=0;i<n;i++){
      const x=offset+(i-(n-1)*.5)*step,w=back?2.817:1.949
      infill(prev,x-w*.5,z,z+h)
      hotelPane(g,x,z,w,h,shades[(i+j*3)%7],i+j)
      prev=x+w*.5
    }
    infill(prev,width*.5,z,z+h)
  }
  for(let j=0;j<=(back?14:8);j++){
    const X=(j/(back?14:8)-.5)*width
    g.block('plain',X,.157,4.73,.027,.317,10.443,0x676568,B)
  }
}
function lobby(g){
  const x=-14.037
  g.block('plain',x,.771,.178,9.737,.517,4.421,0x3a2d27,B)
  g.block('plain',x,-1.186,4.284,9.552,3.529,.464,0x665025,B)
  g.block('plain',x,-2.992,4.347,9.614,.179,.523,brass,B)
  g.block('plain',x,-2.991,4.871,9.714,.207,.099,0xc9bfa7,B)
  for(let j=-8;j<=8;j++)g.block('plain',x+j*.542,-1.315,4.179,.094,3.211,.147,0x625342,B)
  for(let j=-7;j<=7;j++)g.block('plain',x+(j-.5)*.542,-1.316,4.236,.274,3.111,.067,0xe4d8be,B)
  const sign=frame(g,x+3.899,-.299,0)
  for(let i=0;i<24;i++){
    const p=(j,r,n)=>[r*Math.cos(j*Math.PI/12),n,2.079+r*Math.sin(j*Math.PI/12)]
    sign.face('plain',[[0,0,2.079],p(i,.582,0),p(i+1,.582,0)],0x231f27,B)
    sign.quad('plain',[p(i,.572,-.017),p(i+1,.572,-.017),p(i+1,.607,-.017),p(i,.607,-.017)],brass,B)
  }
  glyph(sign,0,-.036,2.093,.591,.577,'漫',0xdbcdb2)
  glyph(g,x,-3.028,5.633,6.943,1.205,'漫心酒店',0xcebea6)
  for(let j=-3;j<=3;j++)g.block('plain',x+j*1.022,-2.988,4.968,.058,.086,.464,0x725635,B)
  for(const k of both){
    const X=x+k*2.254
    g.block('plain',X,.366,.357,1.487,.241,2.957,0x303339,B)
    for(const u of both)g.block('plain',X+u*.718,.049,.316,.115,.364,3.144,brass,B)
    for(const z of [.316,3.286])g.block('plain',X,.016,z,1.495,.212,.161,brass,B)
    g.block('plain',x+k*3.902,.143,.205,1.421,.723,4.077,0x4f4032,B)
  }
  for(let i=0;i<14;i++){
    const a=(i/13-.5)*Math.PI
    g.drum('plain',x+1.396*Math.sin(a),-.943*Math.cos(a),.316,.046,.046,2.956,brass,B,7)
  }
  g.drum('plain',x,.033,.316,1.362,.911,2.951,0x39414a,B,22)
  g.drum('plain',x,.033,3.271,1.517,1.513,.285,brass,B,22)
  for(let j=0;j<3;j++)g.block('slab',x,-.683-j*.413,.122,9.493,.978,.281-.09*j,0x6d675d,B,1.621)
}
function restaurant(f){
  // The west return and narrow strip 236 form a single restaurant entrance.
  const g=frame(f,-3.787,-2.773,0)
  g.block('base',0,.998,.186,7.147,2.218,4.67,0x837865,B,1.58)
  for(const k of both){
    g.block('plain',k*3.282,-.31,.211,.441,1.109,4.391,0x695843,B)
    g.block('plain',k*1.779,-.295,.439,2.662,.399,2.744,0x41332c,B)
    for(let j=-2;j<=2;j++)g.block('plain',k*1.748+j*.517,-.558,.571,.076,.133,2.513,0x80483b,B)
  }
  g.block('plain',0,-.34,3.348,4.674,.273,.918,0x3d3222,B)
  glyph(g,0,-.523,3.842,3.772,.619,'中华老字号',brass)
  g.block('plain',0,.219,4.698,6.853,.841,2.487,0x372f28,B)
  for(let j=0;j<23;j++)g.block('plain',0,-.243,4.694+j*.107,6.847,.083,.052,0x79634f,B)
  glyph(g,0,-.343,5.868,6.074,1.106,'老边饺子馆',0xe2b553)
  for(const z of [4.314,7.018]){
    g.quad('clay',[[-3.769,.307,z+.611],[3.769,.307,z+.611],[4.011,-1.012,z],[-4.011,-1.012,z]],0x595550,R,4.614,.736)
    g.block('plain',0,-.951,z-.167,8.051,.197,.202,0x43372d,R)
  }
  const south=frame(f,3.744,-2.881,0)
  south.block('plain',0,.482,.187,7.349,2.384,3.771,0x735342,B)
  for(let j=-3;j<=3;j++)south.block('plain',j*.977,-.811,.664,.865,.257,2.162,0x44342f,B)
  south.block('plain',0,-.646,3.879,7.407,3.387,.286,0x514235,R)
}
function street(g,w){
  bays(g,w,false)
  const l=-w/2,r=w/2
  g.block('plain',0,.827,.143,w,.407,4.571,0x483b33,B)
  for(const [a,b]of [[l,-18.624],[-9.473,r]]){
    surface(g,'path',-.012,a,b,.17,3.813,0x85443f,.403,.117)
    surface(g,'slab',-.116,a,b,3.814,4.729,0x9f907c,1.761,.921)
    const qty=Math.floor((b-a)/.727)
    for(let j=0;j<qty;j++){
      const x=a+(j+.5)*(b-a)/qty
      g.block('plain',x,-.162,3.893,.167,.154,.735,0x857866,B)
      g.block('plain',x-.182,-.196,4.182,.282,.197,.119,0x736956,B)
    }
  }
  for(let j=0;j<5;j++){
    const x=-6.391+j*6.489
    surface(g,'plain',-.122,x-2.114,x+2.114,1.171,3.008,0x47332b,1,1)
    for(const k of both)g.block('plain',x+k*2.181,-.212,1.163,.124,.423,1.929,brass,B)
    for(const y of [1.075,3.024])g.block('plain',x,-.207,y,4.541,.438,.107,0xc1a07a,B)
    for(let k=-1;k<=1;k++)g.block('plain',x+k*1.216,-.183,1.316,1.094,.106,1.593,0x453b34,B)
  }
  g.block('plain',-20.716,-.238,.814,3.769,.337,2.317,0x4d443c,B)
  g.block('plain',-20.71,-.311,3.27,3.908,.488,.954,0x92332b,B)
  for(let j=0;j<3;j++)g.band('plain',[-21.932+j*1.312,-.114,5.129],[-21.932+j*1.312,-1.722,4.18],.079,mullion,B)
  lobby(g)
}
function service(g,w){
  bays(g,w,true)
  g.block('base',0,.193,.161,w,.527,4.571,0xa39d90,B,1.53)
  for(const x of [-16.336,-3.031,11.823]){
    const f=frame(g,x,-.413,0)
    for(let i=0;i<16;i++){
      f.block('plain',0,0,4.046+i*.716,1.023,.957,.688,0xaaa7a0,B)
      f.block('plain',0,0,4.721+i*.716,1.102,1.021,.061,0x766e69,B)
    }
    for(let i=0;i<3;i++){
      f.block('plain',-1.127,-.111,6.384+i*3.211,1.218,.586,.298,0x999e9d,B)
      f.drum('plain',-1.473,-.139,6.389+i*3.211,.466,.517,.332,0xb2b4ac,B,10)
    }
  }
  g.block('plain',7.138,-.447,3.824,20.303,.946,.896,0x969590,B)
  for(let i=-9;i<=9;i++)g.block('plain',7.119+i*1.019,-.932,3.817,.041,.076,.911,0x726f6a,B)
  const wall=frame(g,0,-3.611,0)
  surface(wall,'path',-.229,-19.633,18.376,.142,2.901,0x958c7e,.237,.269)
  wall.block('plain',-.631,0,2.893,38.257,.722,.229,0x4a4946,R)
  for(const x of [-13.309,-6.829,7.315,14.808])wall.block('plain',x,-.263,1.155,4.212,.273,1.363,0x756b61,B)
}
export function hotel(shop,[id,h,p,x,n,w,d,a]){
  const f=frame(shop,x,n,a)
  f.block('plain',0,0,.14,w-1.418,d-1.639,15.091,0x443c34,B)
  f.block('plain',0,0,15.223,w+1.526,d+1.84,.367,0x908b80,R)
  f.block('slab',0,0,15.59,w-.406,d-.411,.151,0xada8a0,R,2.883)
  const north=frame(f,0,d/2,Math.PI),south=frame(f,0,-d/2,0)
  street(north,w)
  service(south,w)
  for(const k of both){
    const end=frame(f,k*w/2,0,k*Math.PI/2)
    surface(end,'path',0,-d/2,d/2,.14,15.249,0xb8ae9e,.315,.117)
    if(k<0)restaurant(end)
    for(let j=-1;j<=1;j++)end.block('plain',j*2.778,-.165,5.609,1.49,.365,1.683,0x4e4b47,B)
  }
  f.block('plain',14.314,1.157,15.738,11.368,7.672,1.765,0x9d9991,R)
  for(let i=0;i<9;i++)f.block('plain',14.314,5.032,15.838+i*.176,11.614,.207,.078,0x575558,R)
  for(const k of [-1,0,1])f.drum('plain',14.314+3.1*k,1.369,17.484,1.224,1.119,.384,0x807974,R,14)
}
