// Ornament spacing and the low-relief figures are schematic. Inscription
// faces follow the published wording, not a calligraphic facsimile.
// https://zh.wikipedia.org/wiki/人民英雄纪念碑
// https://zh.wikipedia.org/wiki/毛主席纪念堂
const both=[-1,1],white=0xe0dace,stone=0xcbc2b2,gold=0xc89958
function relief(kit,z){
  if(typeof document==='undefined')return
  const panels=[]
  for(let i=0;i<4;i++){
    const p=document.createElement('canvas')
    p.width=400;p.height=240
    const pen=p.getContext('2d')
    if(!pen)return
    pen.fillStyle='#b1a89a'
    pen.fillRect(0,0,p.width,p.height)
    pen.lineCap='round'
    pen.lineJoin='round'
    for(let j=0;j<8;j++){
      const x=22+j*49,t=15+19*Math.sin(i+j)
      pen.strokeStyle='#d2c8b9';pen.lineWidth=5
      pen.beginPath();pen.moveTo(x,89);pen.lineTo(x+t,11);pen.stroke()
      if(j%3===0){
        pen.beginPath();pen.moveTo(x+t,10);pen.lineTo(x+t+63,17);pen.lineTo(x+t+47,27)
        pen.lineTo(x+t+54,35);pen.lineTo(x+t,32);pen.closePath()
        pen.fillStyle='#c7bcab';pen.fill()
      }
    }
    for(let row=0;row<2;row++)for(let j=0;j<8;j++){
      const x=18+49*j+row*11,y=43+row*51+17*Math.sin(j*3.619+i*1.53)
      const k=(i+j)%3?1:-1
      for(const [dx,dy,col] of [[2,4,'#817766'],[-2,-2,'#e8e0d4'],[0,0,row?'#d7cfc0':'#c1b9a8']]){
        pen.strokeStyle=col
        const stroke=(w,...pts)=>{
          pen.lineWidth=w
          pen.beginPath()
          pts.forEach(([u,v],idx)=>pen[idx?'lineTo':'moveTo'](x+dx+k*u,y+dy+v))
          pen.stroke()
        }
        stroke(17,[4,0],[4,3])
        const lean=11*Math.sin(i+j*.622)
        stroke(26,[2,22],[-6+lean,59])
        stroke(14,[0,19],[-21,38],[-12,58])
        stroke(4,[-4,-7],[14,-5])
        stroke(7,[1,6],[1,17])
        stroke(8,[4,18],[0,38])
        stroke(7,[-19+lean,58],[7+lean,57])
        stroke(8,[3,0],[9,4])
        stroke(12,[1,22],[18,32],[35,j%2?-3:24])
        stroke(13,[-6+lean,57],[10,78],[11,116])
        stroke(12,[-4+lean,61],[-19,89],[-32,111])
        if((j+i)%3===1)stroke(3,[24,48],[44,-44])
      }
    }
    panels.push(p)
  }
  for(const sign of both)for(let i=-1;i<=1;i++){
    kit.attachPanel(panels[i+1],1+i*4.68,6.455,z+7.632*sign,4.324,2.659,sign>0?0:Math.PI)
    kit.attachPanel(panels[2-i],1+7.856*sign,6.455,z+i*4.53,4.181,2.659,sign*Math.PI/2)
  }
  const p=document.createElement('canvas')
  p.width=840;p.height=3276
  const pen=p.getContext('2d')
  if(!pen)return
  pen.fillStyle='#988c75';pen.fillRect(0,0,p.width,p.height)
  pen.font='bold 114px "Noto Serif CJK SC","Microsoft YaHei",serif'
  pen.textAlign='center'
  pen.textBaseline='middle'
  const body='三年以來，在人民解放戰爭和人民革命中犧牲的人民英雄們永垂不朽！三十年以來，在人民解放戰爭和人民革命中犧牲的人民英雄們永垂不朽！由此上溯到一千八百四十年，從那時起，為了反對內外敵人，爭取民族獨立和人民自由幸福，在歷次鬥爭中犧牲的人民英雄們永垂不朽！'
  const length=Math.ceil(body.length/6)
  for(let i=0;i<body.length;i++){
    const x=752-Math.floor(i/length)*133,y=102+i%length*3072/(length-1)
    pen.lineWidth=8
    pen.strokeStyle='#604923'
    pen.strokeText(body[i],x,y)
    pen.fillStyle='#ffda67'
    pen.fillText(body[i],x,y)
  }
  kit.attachPanel(p,1,24,z+3.044,4.284,18.286,0)
}

export function monument(kit,z){
  const {box,column}=kit
  relief(kit,z)
  for(const sign of both){
    const seams=[]
    for(let j=0;j<15;j++){
      const y=13.398+j*1.477
      for(const k of both){
        const a=1+k*2.252,b=1+k*3.158
        seams.push([[a,y,z+2.917*sign],[b,y,z+2.917*sign],[b,y+.026,z+2.917*sign],[a,y+.026,z+2.917*sign]])
      }
      const x=1+3.164*sign
      seams.push([[x,y,z-2.898],[x,y,z+2.898],[x,y+.029,z+2.898],[x,y+.029,z-2.898]])
      for(let t=1;t<4;t++){
        const v=z+(t-2)*1.512+(j%2?.348:-.348)
        seams.push([[x,y,v],[x,y,v+.021],[x,y+1.479,v+.021],[x,y+1.479,v]])
      }
    }
    kit.quads(seams,0x918572,'building')
  }
  for(const [y,w,h,c] of [[4.517,17.281,.163,white],[4.793,16.192,.169,stone],
    [7.997,15.887,.211,stone],[8.221,16.595,.124,white],[8.851,15.467,.154,white],
    [9.374,9.446,.138,white],[9.724,8.709,.174,stone],[11.193,8.542,.24,stone],
    [11.908,8.984,.133,white],[12.22,6.731,.188,stone],[12.651,6.521,.156,white],
    [34.987,6.487,.182,stone],[35.468,6.689,.136,white],[36.692,7.33,.133,stone],
    [37.221,7.744,.184,white]])box(1,y,z,w,h,w-.5,c)
  for(const sign of both){
    for(const x of [-2.449,2.449])box(1+x,12.931,z+sign*2.938,.189,21.969,.088,white)
    for(let j=0;j<13;j++){
      const x=j*.597-3.582
      column(1+x,10.071,z+sign*3.868,.191,.971,stone)
      column(1+sign*4.106,10.071,z+x,.191,.971,stone)
      box(1+x*.94,36.271,z+sign*3.441,.193,.491,.29,white)
      box(1+sign*3.67,36.271,z+x*.881,.282,.49,.192,white)
    }
    for(let i=0;i<=6;i++)box(1+sign*3.137,14.22+i*3.063,z,.092,.039,5.851,0xb1a693)
  }
}

export function memorial(kit,x,z){
  const {box,inscription}=kit
  const column=(u,v)=>{
    box(u,4,v,2.337,19.319,2.337,0xd3bba2)
    for(const [y,w,h,c] of [[4,2.749,.327,stone],[4.327,2.551,.582,white],
      [22.395,2.561,.493,stone],[22.888,2.911,.913,white]])box(u,y,v,w,h,w,c)
  }
  for(const sign of both){
    for(let i=0;i<12;i++){
      const t=75*(i/11-.5)
      column(x+t,z+sign*37.5)
      if(i>0&&i<11)column(x+sign*37.5,z+t)
      box(x+t*.862,26.619,z+sign*33.533,.817,6.945,.497,stone)
      box(x+sign*33.533,26.619,z+t*.862,.497,6.945,.817,stone)
    }
    box(x,4,z+sign*32.18,45.725,14.611,.588,0x364653)
    for(let i=-3;i<=3;i++){
      const dx=x+i*6.819
      if(i)box(dx,4,z+sign*32.79,.925,14.926,1.101,0xe4d7bd)
      box(dx,4,z+sign*32.551,.142,14.575,.157,0x76553f)
    }
    for(let i=1;i<=7;i++)box(x,4+i*1.829,z+sign*32.533,45.583,.181,.177,0x766554)
    for(let i=-2;i<=2;i++){
      box(x+i*3.229,4,z+sign*32.784,3.144,4.769,.354,0x553b30)
      box(x+i*3.229,4.18,z+sign*33.008,.127,4.628,.133,0xb48958)
    }
    box(x,18.687,z+sign*35,65.221,4.389,5.176,0xbfa98e)
    for(let i=-5;i<=5;i++)box(x+i*6.461,18.962,z+sign*37.657,.516,3.838,.294,white)
    box(x,18.861,z+sign*38.937,18.992,4.153,.518,0xd8ccaf)
    if(sign<0)inscription('毛主席纪念堂',x,20.951,z-39.226,17.711,3.542,Math.PI,'#755732','#ded2b9')
    for(const y of [24.33,33.622]){
      const size=y>30?68.533:83.118
      for(let i=-16;i<=16;i++){
        const u=i*(size-.816)/32
        box(x+u,y,z+sign*size/2,1.567,.487,.79,0x966738,'roof')
        box(x+sign*size/2,y,z+u,.791,.487,1.567,0x966738,'roof')
      }
    }
  }
  for(const [h,w,t,c] of [[23.921,82.913,.408,0xd4b485],[24.821,83.885,.461,0x9d6e3f],
    [25.282,84.416,.621,gold],[25.903,84.749,.329,0xdcad6b],[32.803,67.648,.676,stone],
    [33.479,69.146,.643,0xad7e48],[34.122,69.788,.713,gold],[34.835,70.11,.341,0xe3b875],
    [37,49.132,.173,0xe3e1d9]])box(x,h,z,w,t,w,c,'roof')
}
