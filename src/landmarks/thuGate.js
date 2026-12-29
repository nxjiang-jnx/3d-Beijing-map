// https://xsg.tsinghua.edu.cn/info/1003/1342.htm
// https://commons.wikimedia.org/wiki/File:Thu_gate.JPG
// https://commons.wikimedia.org/wiki/File:The_second_gate_of_Tsinghua_University_rebuilt_in_1991.jpg
// Clear spans, cornice profiles and heights scaled from south photographs.
import * as T from 'three'
const B='building',pale=0xf3eddf,stone=0xccc3b4,grey=0x787473,S=[-1,1]
export function secondGate({box,face,lathe,at}){
  const b=(x,y,z,w,h,d,c=pale)=>box(B,c,x,y,z,w,h,d)
  function arch(x,r,y,top,d){
    const p=(i,r,z)=>[x+r*Math.cos(i*Math.PI/40),y+r*Math.sin(i*Math.PI/40),z]
    for(let i=0;i<40;i++){
      face(B,stone,p(i,r,d),p(i+1,r,d),p(i+1,r,-d),p(i,r,-d))
      for(const s of S){
        const a=p(i,r,d*s),q=p(i+1,r,d*s)
        face(B,pale,a,q,[q[0],top,q[2]],[a[0],top,a[2]])
        for(const [u,v,h,c] of [[0,.06,.02,stone],[.06,.18,.04,pale],[.18,.21,.05,stone],[.21,.26,.07,pale]]){
          const t=j=>p(j,r+u,s*(d+h)),m=j=>p(j,r+v,s*(d+h))
          face(B,c,t(i),t(i+1),m(i+1),m(i))
        }
      }
    }
    for(const s of S){
      b(x+s*(r+.13),0,0,.26,top,d*2+.04)
      b(x+s*(r+.16),y-.14,0,.32,.14,d*2+.2)
      b(x+s*(r+.15),0,0,.3,.56,d*2+.12,stone)
      b(x,y+r-.06,s*(d+.07),.28,.41,.12)
    }
  }
  arch(0,1.45,3.59,5.66,.81)
  for(const s of S){
    arch(s*4.31,.625,2.04,3.56,.62)
    for(const [x,w,h,d] of [[2.41,1.42,6.86,2.12],[5.49,.6,3.61,1.64]]){
      box('wall',grey,s*x,0,0,w,h,d)
      for(let i=1;i<h/.42;i++)b(s*x,.42*i,0,w+.047,.036,d+.09,0x575659)
      b(s*x,0,0,w+.1,.64,d+.12,stone)
    }
    b(3.29*s,0,0,.34,3.59,1.31)
    b(2.35*s,0,0,1.36,1.82,3.45,0xb0aaa0)
    b(2.35*s,1.77,0,1.45,.11,3.52,stone)
    for(const x of [2.02,2.69])at(x*s,0,1.365,0,()=>{
      lathe(B,pale,[[1.88,.32],[1.97,.32],[2.02,.288],[5.47,.256],[5.52,.28],
        [5.59,.26],[5.7,.32],[5.76,.32]],24)
      b(0,5.75,0,.64,.14,.64)
      b(0,1.88,-2.72,.56,3.87,.56)
    })
    for(const [y,w,h,d,c] of [[5.87,1.39,.17,3.55,pale],[6.04,1.53,.1,3.69,stone],
      [6.14,1.29,.36,3.24,grey],[6.5,1.5,.15,3.59,pale],[6.65,1.67,.15,3.68,stone],
      [6.8,1.88,.1,3.74,pale],[6.9,1.27,.78,2.94,pale],[7.68,1.34,.15,3,stone],
      [7.83,1.29,.31,2.97,pale]])b(s*2.35,y,0,w,h,d,c)
    b(s*4.44,3.49,0,2.81,.16,1.78,stone)
    b(s*4.44,3.65,0,2.89,.19,1.92)
    for(let i=0;i<24;i++){
      const p=(i,z)=>[s*(3.08+1.96*i/24),4.35+1.46*(1-i/24)**3,z]
      const a=p(i,.68),q=p(i+1,.68)
      face(B,pale,a,q,p(i+1,-.68),p(i,-.68))
      for(const z of [-.68,.68])face(B,pale,p(i,z),p(i+1,z),[q[0],3.83,z],[a[0],3.83,z])
    }
    b(5.36*s,3.84,0,.62,.45,1.32)
    for(const t of S){
      const pt=(i,r,d)=>[s*(5.32+r*Math.sin(i*.19635)),4.105+r*Math.cos(i*.19635),t*d]
      for(let i=0;i<32;i++){
        face(B,pale,pt(i,.308,.72),pt(i+1,.308,.72),pt(0,0,.72))
        const r=.235-i*.006
        face(B,stone,pt(i,r,.73),pt(i+1,r-.006,.73),pt(i+1,r-.038,.73),pt(i,r-.032,.73))
      }
      b(s*5.49,2.94,t*.85,.48,.52,.23)
      b(s*5.49,2.9,t*.85,.59,.11,.34,stone)
    }
  }
  for(const [y,h,w,d,c] of [[5.66,.12,3.65,2.04,stone],[5.78,.7,3.66,1.94,pale],
    [6.48,.19,3.71,2.21,stone],[6.67,.23,6.52,2.71,pale],[6.9,.76,4,2.1,pale],
    [7.66,.13,4.14,2.25,stone],[7.79,.15,1.78,2.19,pale],[7.94,.12,.77,2.16,pale]])
    b(0,y,0,w,h,d,c)
  lathe(B,0x635e52,[[8,.032],[11.47,.021],[11.51,.058],[11.58,.014]],10)
  if(typeof document==='undefined')return
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=236
  const c=canvas.getContext('2d')
  c.fillStyle='#f4efe2';c.fillRect(0,0,1024,236)
  c.fillStyle='#282321';c.textAlign='center';c.textBaseline='middle'
  c.font='bold 188px KaiTi, STKaiti, "WenQuanYi Zen Hei", serif'
  for(const [i,ch] of [...'園華清'].entries())c.fillText(ch,203+i*309,123)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const mesh=new T.Mesh(new T.PlaneGeometry(3.04,.68),new T.MeshStandardMaterial({map}))
  mesh.userData.kind=B;mesh.name='二校门 · 清華園'
  return mesh
}
