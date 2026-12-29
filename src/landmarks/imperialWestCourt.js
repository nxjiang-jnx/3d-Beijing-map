// South approach and paired yellow-glazed stele pavilions.
// https://commons.wikimedia.org/wiki/File:Church_of_the_Saviour,_Beijing_2.jpg
// https://commons.wikimedia.org/wiki/File:Church_of_the_Saviour,_Beijing_4.jpg
// https://commons.wikimedia.org/wiki/File:Xishiku_Church_(20240405125952).jpg
// Roof limits and centre spacing follow the June/December 2025 Beijing-3
// imagery and OSM 654426433/4. Timber sizes and steps are photo estimates.
const sides=[-1,1],stone=0xddd6c7,white=0xeee5d5,red=0x9f3829,blue=0x355762
const ochre=0xc77e32,yellow=0xe4a446,grey=0xa89684
function eave(m,x,n,y,span,rise,upper){
  const gable=upper?1.63:1.79,run=upper?0:1.78
  const bend=upper?.68:.55
  for(let side=0;side<4;side++){
    const w=m.wall(x,n,Math.PI*side/2)
    const edge=(u,t)=>{
      const a=span+(gable-span)*(upper?Math.min(1,t/.47):t)
      const b=span+(run-span)*t
      const lift=bend*Math.pow(Math.abs(u),6)*Math.pow(1-t,3)
      return [a,b,lift]
    }
    const p=(u,t,d=0)=>{
      const [a,b,lift]=edge(u,t)
      return w.at(u*(side%2?b:a),side%2?a:b,y+lift+rise*(.44*t+.56*t*t)+d)
    }
    const stop=upper&&side%2?.47:1
    for(let j=0;j<4;j++){
      const a=stop*j/4,b=stop*(j+1)/4
      for(let i=-13;i<13;i++){
        const u=i/13,v=(i+1)/13
        m.face('roof',ochre,p(u,a),p(v,a),p(v,b),p(u,b))
        m.rod('roof',yellow,p(u,a,.03),p(u,b,.03),.061,6)
        if(j===0){
          m.face('roof',blue,p(u,0,-.24),p(v,0,-.24),p(v,0),p(u,0))
          m.face('roof',0x613a2b,p(u,0,-.23),p(v,0,-.23),p(v,.64,-.48),p(u,.64,-.48))
          m.rod('roof',yellow,p(u,0,-.08),p(v,0,-.08),.07,6)
          m.rod('roof',0x745137,p(u,0,-.26),p(u,.62,-.5),.069,5)
        }
      }
      m.rod('roof',yellow,p(1,a,.1),p(1,b,.1),.13)
    }
    if(upper&&side%2){
      const peak=p(0,1)
      m.face('roof',0x662820,p(-1,stop),p(1,stop),peak)
      for(const k of sides)m.rod('roof',ochre,p(k,stop),peak,.16)
    }
    for(let j=0;j<4;j++){
      const [X,N,H]=p(1,(j+1)*.072,.09)
      m.post('roof',yellow,X,N,H,.22,.11,.056)
    }
  }
  if(upper){
    m.rod('roof',ochre,[x-gable,n,y+rise],[x+gable,n,y+rise],.146,8)
    for(const side of sides){
      const u=x+side*gable
      m.post('roof',yellow,u,n,y+rise,.48,.114,.162)
      m.rod('roof',ochre,[u,n,y+rise+.35],[u+.28*side,n,y+rise+.64],.121)
    }
  }
}

function pavilion(m,x,n,i){
  m.select(i===0?'西什库天主堂 · 西碑亭':'西什库天主堂 · 东碑亭',9.7,654426433+i)
  const {box}=m.wall(x,n)
  box('stone',stone,0,0,.01,6.49,6.45,.28)
  box('stone',grey,0,0,.3,2.18,1.44,.38)
  box('stone',stone,0,0,.68,1.39,.62,3.15)
  for(const k of sides){
    box('stone',grey,0,.318*k,1,1.16,.037,2.57)
    box('stone',0xb8a893,0,.342*k,1.075,1.02,.029,2.41)
  }
  box('stone',grey,0,0,3.82,1.79,.89,.43)
  m.rod('stone',white,[x-.86,n,4.26],[x+.86,n,4.26],.27,8)
  for(const k of sides)for(const j of sides){
    for(const [u,v] of [[k*2.35,j*2.35],[k*.95,j*2.35],[k*2.35,j*.95]]){
      m.post('stone',stone,x+u,n+v,.29,.24,.25,.21,10)
      m.post('metal',red,x+u,n+v,.53,3.45,.186,.162,12)
      m.post('metal',blue,x+u,n+v,3.63,.29,.205,.19,10)
    }
  }
  for(let k=0;k<4;k++){
    const {box,at}=m.wall(x,n,k*Math.PI/2)
    for(const [d,z] of [[2.35,3.71],[1.57,5.67]]){
      box('metal',blue,0,d,z,d*2+.4,.38,.54)
      for(let j=-2;j<=2;j++){
        const u=j*d*.43
        box('stone',j%2?0x767657:0x8e9c9b,u,d+.22,z+.09,d*.39,.056,.32)
        for(const h of sides){
          m.rod('metal',0x977847,at(u-h*d*.16,d+.262,z+.25),at(u,d+.262,z+.25+.11*h),.021)
          m.rod('metal',0x977847,at(u-h*d*.16,d+.262,z+.25),at(u,d+.262,z+.25-.11*h),.021)
        }
        for(let l=0;l<3;l++)
          box('metal',l===1?0x7f4432:0x53665b,u,d+.09+l*.12,z+.54+.12*l,.29+l*.17,.43,.138)
      }
    }
  }
  box('metal',0x734231,0,0,4.48,3.41,3.41,1.66)
  eave(m,x,n,4.73,3.79,1.03,false)
  eave(m,x,n,6.52,3.12,1.06,true)
}
export function forecourt(m){
  const {box}=m.wall()
  box('paving',0xaaa59d,-.8,6.38,-1.38,34.4,12.82,1.38)
  box('paving',0x938c82,0,14.51,-1.36,23.4,3.46,.04)
  for(let j=-12;j<12;j++)box('paving',0xb4ad9e,j*1.28,6.4,.004,.018,12.78,.01)
  for(let i=0;i<9;i++)box('paving',0xb4ad9e,0,.74+1.36*i,.006,32.4,.022,.009)
  for(const s of sides){
    for(let i=0;i<8;i++){
      const d=12.8+(i+.5)*.397
      if(s>0)box('stone',0xbdb8af,0,d,-1.4,5.84,.401,1.4-i*.17)
      box('stone',stone,s*10.9,d,-1.4,2.62,.414,1.4-i*.17)
    }
    for(const x of [3.04,9.44,12.34])
      m.rod('stone',white,[s*x,-12.84,.18],[s*x,-16.14,-.98],.19,6)
    for(let j=0;j<5;j++){
      const u=s*(3.19+j*1.46)
      box('stone',stone,u,12.49,.01,.228,.228,1.08)
      m.post('stone',white,u,-12.49,1.09,.28,.139,.093)
      if(j!==4){
        box('stone',stone,u+s*.73,12.48,.16,1.32,.16,.57)
        box('stone',white,u+s*.73,12.48,.8,1.37,.21,.123)
      }
    }
    // Paired plinths beside the central flight. Round the forepaws,
    // mane and muzzle independently to retain the seated lion silhouette.
    const x=4.2*s
    box('stone',stone,x,15.24,-1.28,1.24,1.64,.47)
    box('stone',white,x,15.24,-.81,1.35,1.75,.16)
    m.post('stone',stone,x,-15.07,-.65,.91,.48,.325)
    m.post('stone',white,x,-15.44,.18,.43,.304,.41)
    m.post('stone',stone,x,-15.44,.61,.26,.41,.16)
    m.post('stone',stone,x,-15.76,.28,.24,.24,.194)
    for(const side of sides)m.post('stone',white,x+side*.23,-15.61,-.65,.81,.141,.108)
  }
  pavilion(m,-13.7,-7.06,0)
  pavilion(m,11.63,-6.83,1)
}
