import {frame} from './palaceCining.js'
import {signs} from './palaceSurface.js'
import {dwelling} from './eastStreetWorkshop.js'
import {northBlock} from './eastJingShanDetail.js'

// Roof partitions, long glazed strips and returns follow the June and
// December 2025 Beijing‑3 images. The glazing pitch, shaft heights and
// equipment details are visual estimates. Per-site photos in the callers.
const B='building',W='wall',R='roof'
const trim=0xd4d1c7,pane=0x47585d
function parapets(f,w,d,e,finish){
  f.block('plain',0,0,e-.213,w,d,.254,finish,R)
  const a=w/2,b=d/2
  for(const k of signs){
    f.block('plain',k*(a-.119),0,e+.041,.203,d,.376,0xb3aea5,R)
    f.block('plain',0,k*(b-.119),e+.041,w-.435,.203,.376,0xb3aea5,R)
    f.block('plain',0,k*(b-.119),e+.417,w,.247,.087,0xd4d0c4,R)
  }
}

function service(f,x,y,e,w,d,h,colour){
  f.block('plain',x,y,e+.047,w,d,h,colour,R)
  f.block('plain',x,y,e+h+.047,w+.153,d+.153,.16,0x928f87,R)
  if(h>1.187&&w>3.112){
    f.block('plain',x-w*.249,y-d*.5-.027,e+.053,.972,.092,Math.min(2.136,h-.18),0x666762,R)
    f.block('plain',x+w*.247,y-d*.5-.041,e+h*.39,w*.289,.097,.614,0x5e625f,R)
  }
}

// Inclined roof strips with continuous raised framing. Their function is
// not identifiable at this image scale.
function strips(f,x,y,z,w,d,rows,count){
  const p=d/rows
  for(let j=0;j<rows;j++){
    const v=y+(j+.5-rows/2)*p
    f.block('plain',x,v,z+.063,w+.131,p*.822,.138,0x676965,R)
    const q=(i,k)=>[x+(i/count-.5)*w,v+k*p*.389,z+.476+k*.241]
    for(let i=0;i<count;i++){
      f.quad('plain',[q(i,-1),q(i+1,-1),q(i+1,1),q(i,1)],0x4b6267,R)
      f.band('plain',q(i,-1),q(i,1),.084,0xb7bdb6,R)
    }
    for(const k of signs)f.band('plain',q(0,k),q(count,k),.113,0xb7bdb6,R)
  }
}

function roofPlan(f,i,w,d,e){
  const b=d/2,a=w/2
  if(i===812&&w>80){
    for(const k of signs){
      strips(f,k*17.287,4.52,e,27.933,4.046,1,10)
      service(f,k*35.332,-.256,e,6.26,4.88,2.47,0xa7a49d)
      service(f,k*31.272,-4.017,e,4.486,1.48,.523,0x999c98)
    }
    service(f,0,.627,e,6.251,5.782,2.917,0xaeaba4)
    f.block('plain',0,-2.277,e+.116,66.511,.479,.211,0xbbb9b1,R)
  }else if(i===809||i===833){
    // Planted roofs of the street wing and the perpendicular return.
    f.block('grass',0,-.21,e+.057,w-2.391,d-2.904,0,0x77825c,R,3.172)
    f.block('plain',0,-.461,e+.07,w-1.643,1.073,.031,0xb1afaa,R)
    for(const k of signs){
      const u=k*(a-7.616)
      service(f,u,1.214,e,5.06,4.181,i===809?1.82:2.418,0xc0b4a4)
      f.block('plain',u,-1.385,e+.114,1.083,d-4.022,.071,0xb1afa9,R)
    }
    if(i===833)service(f,-a+8.168,-.31,e,12.831,d-2.357,1.593,0xd8d9ce)
  }else if(i===822){
    service(f,-13.042,.038,e,6.678,d-3.097,2.153,0xa89e8b)
    strips(f,5.332,.512,e,26.493,8.057,3,11)
  }else if(i===820){
    // The pale western step and the lower dark south terrace.
    f.block('plain',-18.754,-2.65,e+.079,10.28,10.76,.714,0xb9b1a0,R)
    f.block('plain',4.775,-5.693,e+.08,35.628,4.911,.245,0x7d827b,R)
    service(f,23.86,-.86,e,7.714,5.534,2.114,0xcbc1af)
  }else if(i===824){
    service(f,.422,4.827,e,28.005,8.562,2.432,0xbaad99)
    f.block('plain',-17.917,4.526,e+.064,5.618,8.337,.913,0x7a7976,R)
    for(const k of signs)f.block('plain',k*10.818,-4.246,e+.093,.493,9.521,.217,0xb2ab9b,R)
  }else if(i===818){
    service(f,-a+4.16,.129,e,4.173,d-2.757,2.546,0xbcbbb3)
    service(f,a-3.617,.692,e,4.034,d-3.135,1.968,0xaca99e)
    for(let j=-2;j<=2;j++)f.block('plain',j*4.251,.707,e+.161,1.378,2.21,.414,0x71716d,R)
  }else if(i===819){
    service(f,4.418,-.341,e,3.93,6.238,2.514,0xaaa497)
    service(f,-a+3.87,1.367,e,4.292,3.798,1.156,0xb3aea4)
  }else if(i===810){
    for(const [x,y] of [[-8,1.43],[-4.827,1.451],[-1.338,1.414],[-6.414,-1.25],[-2.964,-1.405]]){
      f.block('plain',x,y,e+.1,2.73,2.19,.672,0xa8a9a0,R)
      f.drum('plain',x,y,e+.772,.764,.736,.157,0x52595a,R,12)
    }
  }else if(i===911){
    // White L-range with dark apertures along the exposed eaves.
    const span=w>30?11:4
    for(const k of signs)for(let j=0;j<span;j++){
      if(w>30&&j<4&&k>0)continue
      const u=(j+.5-span/2)*(w-3.741)/span
      f.block('plain',u,k*(b-2.258),e+.099,1.21,1.924,.291,0x9c9c96,R)
      f.block('plain',u,k*(b-2.258),e+.396,.839,1.531,.088,0x55565a,R)
    }
    f.block('plain',0,0,e+.122,w-1.968,.301,.109,0xbebeba,R)
  }else if([842,847,830].includes(i)){
    // Twin raised end bays on the apartment ranges.
    for(const k of signs){
      const u=k*(a-5.842)
      service(f,u,.95,e,8.573,d-4.31,2.492,0xbab3a5)
      f.block('plain',u,1.722,e+2.771,3.849,2.241,.588,0x757570,R)
    }
    f.block('plain',0,-b+3.266,e+.096,w-2.413,.946,.31,0x8d8780,R)
  }else if(i===848){
    f.block('plain',0,3.122,e+.069,w-1.181,6.793,.23,0xa66c55,R)
    service(f,-a+4,-4.536,e,5.302,6.611,2.636,0xb1a797)
  }else if(i===718){
    for(let j=0;j<7;j++)service(f,(j-3)*5.861,-3.162,e,4.092,4.618,.992,0xc0bba9)
    service(f,-16,3.443,e,9.048,4.899,2.46,0xbab8ae)
  }else if(i===873||i===811||i===823){
    const u=i===873?-a+5.13:i===811?11.555:-a+4.072
    service(f,u,.045,e,5.779,d-2.042,i===823?1.07:2.227,0xbab6ac)
    f.block('plain',0,b-1.635,e+.063,w-1.759,.65,.058,0xc6c4bd,R)
  }else if(i===828||i===814||i===971){
    service(f,a-4.168,.26,e,5.861,d-2.678,2.256,0xbdb8ac)
    service(f,-a+3.422,.052,e,2.542,2.182,.811,0x83847b)
  }else if(i===131&&w>50){
    service(f,-a+5.122,-.216,e,7.721,d-2.562,2.471,0xb9b2a1)
    service(f,11.37,.357,e,4.185,6.296,1.549,0x938f88)
  }else if(i===427||i===1462||i===1704){
    service(f,-a+4.932,.158,e,5.673,d*.642,2.136,0xaeaa9f)
  }else if(i===874||i===875){
    const t=i===874?-1:1
    f.block('plain',0,t*d*.22,e+.085,w-2.566,3.663,.487,0x7c807f,R)
    service(f,5.156,t*-3.054,e,5.389,6.529,1.81,0xb6ac9f)
  }
}

function openings(f,w,d,e,levels,count,style,i){
  const span=(w-1.017)/count,h=(e-.572)/levels,a=w/2,b=d/2
  const banded=style==='ribbon',college=style==='school',clinic=style==='ward'
  const glass=college?0x455559:banded?0x415760:0x515e60
  const sides=i===809||i===833?[1]:signs
  for(const k of sides){
    const edge=k*(b-.326)
    for(let j=0;j<levels;j++){
      const z=.469+j*h,lo=z+h*(college?.285:.241),height=h*(college?.584:clinic?.52:.577)
      if(banded){
        f.block('plain',0,edge,lo,w-.971,.152,height,glass,B)
        f.block('plain',0,edge+k*.08,lo-.166,w-.842,.286,.166,trim,B)
      }
      for(let q=0;q<count;q++){
        const u=(q+.5-count/2)*span,r=span*(college?.404:clinic?.331:.297)
        const door=!j&&k<0&&q===Math.floor(count/2)
        const stair=clinic&&count>8&&(q===2||q===count-3)
        if(stair){
          f.block('plain',u,edge+k*.267,z,span*.817,.742,h,0xc4b7a5,B)
          if(q===2||j>0)f.block('plain',u,edge+k*.675,z+.133,span*.523,.078,h-.282,pane,B)
        }else if(banded){
          f.block('plain',u-span*.5,edge+k*.113,lo,.197,.131,height,trim,B)
          f.block('plain',u,edge+k*.103,lo,.057,.169,height,0x9fa6a5,B)
          if(q%4===1)f.block('plain',u,edge+k*.154,lo,.416,.291,height,0xbdb39c,B)
        }else{
          const base=door?.354:lo
          f.block('plain',u,edge,base,2*r,.149,height+lo-base,glass,B)
          for(const t of (college?[-1,-.335,.335,1]:[-1,0,1]))
            f.block('plain',u+t*r,edge+k*.096,base,.066,.094,height+lo-base,trim,B)
          f.block('plain',u,edge+k*.113,lo+height-.447,2*r,.108,.066,trim,B)
          f.block('plain',u,edge+k*.1,base-.098,2*r+.194,.236,.118,trim,B)
        }
        if(door&&i!==812){
          f.block('plain',u,edge-.501,lo+height+.087,span+.661,1.591,.212,trim,B)
          f.block('slab',u,edge-.357,.081,span+.573,1.417,.264,0xb6b0a2,B,1.271)
        }
      }
      if(college)f.block('plain',0,edge+.023*k,z-.129,w-.673,.372,.297,0xc0b8a7,B)
      if(clinic&&j===1)f.block('plain',0,edge+k*.158,z-.173,w-.363,.596,.224,0xa5957f,B)
    }
  }
  if(i===809||i===833){
    const z=i===809?6.978:.512
    for(let j=0;j<count;j++){
      const u=(j+.5-count/2)*span
      if(i===809){
        f.block('plain',u,-b+.324,z,span-.174,.174,e-z-.617,0x78858a,B)
        f.block('plain',u,-b+.18,z,.125,.126,e-z-.617,trim,B)
        f.block('plain',u,-b+.146,z+3.132,span,.296,.573,0xbab1a2,B)
      }else{
        f.block('plain',u,-b+.319,z,span-.292,.163,e-z-.408,0x4d6360,B)
        for(let t=1;t<levels;t++)f.block('plain',u,-b+.163,z+t*h-.223,span,.364,.42,0xb9ad99,B)
      }
    }
  }
  for(const k of signs)for(let j=0;j<levels;j++){
    const u=k*(a-.319),z=.549+j*h
    if(d>8.12)for(const q of signs){
      f.block('plain',u,q*d*.232,z+.832,.148,1.463,h*.485,pane,B)
      f.block('plain',u+k*.077,q*d*.232,z+.832,.089,.09,h*.49,trim,B)
    }
    if(college)f.block('plain',u,0,z-.196,.376,d-.723,.287,0xc0b8a7,B)
  }
}

export function luoBlock(shop,r,wall,roof,apartments=false){
  const [i,x,n,w,d,a,levels,e,rise,count]=r
  if(rise)return northBlock(shop,r,wall,roof,apartments)
  const f=frame(shop,x,n,a)
  const style=[911,707,131,718,865,873].includes(i)?'school':
    [812,820,824,818,819,821].includes(i)?'ward':
    [808,811,813,814,822,823,828,874,875,427].includes(i)?'ribbon':'single'
  const finish=[911,707].includes(i)?0xd7d4cd:[824,823,820,719,723,743].includes(i)?0xb9b0a0:
    [812,822,828,830,842,847].includes(i)?0x737574:0x90928f
  f.block('base',0,0,.077,w-.327,d-.313,.472,0x8b8780,B,1.689)
  f.block('plain',0,0,.549,w-.743,d-.752,e-.686,wall,W)
  f.block('plain',0,0,e-.411,w-.302,d-.328,.196,trim,B)
  openings(f,w,d,e,levels,count,style,i)
  if(apartments){
    const balconies=i===848?[1,2,5]:[842,847].includes(i)?[0,1,4,7,8]:[0,count-1]
    dwelling(f,w,d,e,levels,count,balconies.filter(j=>j<count),[1,count-1],
      [[2,[1]],[count-2,[levels-1]]],0x91847b)
  }
  parapets(f,w,d,e,finish)
  roofPlan(f,i,w,d,e)
  return f
}
