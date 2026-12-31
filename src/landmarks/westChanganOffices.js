import {frame} from './palaceCining.js'
import {block,hip,hedge,courtWall} from './westCoreRooms.js'
import {wing} from './westCongressRooms.js'
import {fence} from './westXinhuaCourts.js'

// Street elevations compared with public images of the west end of
// Chang'an Avenue. Roofs based on both Beijing-3 2025 scenes.
// http://123.57.212.98/html/tm/29/38/69/content/1390.html
// https://www.huitu.com/photo/show/20191122/182904032070.html
const B='building',R='roof',stone=0xc7c2b8,cream=0xe1d9c7
const glass=0x334953,iron=0x585e61,red=0xa14b38,both=[-1,1],E=Math.PI/2

function canopy(g,w,d,z){
  g.block('plain',0,-d*.5,z,w,d,.272,0x53575a,B)
  g.block('plain',0,-d*.5,z+.272,w+.189,d+.173,.113,0x848789,R)
  for(const k of both)g.block('plain',k*(w*.5-.469),.804-d,.161,.347,.333,z-.158,iron,B)
  for(let i=-4;i<=4;i++)g.block('plain',i*w/9,-d*.5,z-.174,.143,d-.014,.174,0x636462,B)
}

function mainFront(shop,p){
  // The southern U-shaped wing and projecting stone ends share one
  // open court. The eaves shelter the top-storey ribbon of glazing.
  const h=32.894
  wing(shop,[2,h,p],7,0xbdbdb6,0x9e9e95,0)
  const f=frame(shop,-1578.519,-734.727,Math.PI-.03921)
  const cap=frame(f,0,12.57,0)
  cap.block('plain',0,0,h-.303,126.992,22.426,3.163,0x344049,B)
  for(let j=-31;j<=31;j++){
    cap.block('plain',j*1.993,-11.27,h-.271,.092,.199,3.256,0x929994,B)
    cap.block('plain',j*1.993,-11.417,h+.858,1.991,.132,.112,0x4c5759,B)
  }
  hip(cap,137.006,31.827,h+7.583,4.773,0x43494b)
  cap.block('plain',0,0,h+2.322,137.214,32.232,.413,0x303a3b,R)
  for(let j=-31;j<=31;j++)
    cap.band('plain',[j*1.781,-15.972,h+2.861],[j*1.59,0,h+7.598],.079,0x707675,R)
  f.block('plain',0,-.326,.263,129.932,.889,32.236,stone,B)
  for(const k of both){
    const end=frame(f,k*55.914,-1.042,0)
    end.block('plain',0,.191,.174,18.303,.984,32.471,stone,B)
    for(let j=0;j<5;j++)for(const a of [-6.413,-3.344,3.344,6.413]){
      const z=11.083+j*4.139
      end.block('plain',a,-.359,z,2.573,.254,3.187,glass,B)
      end.block('plain',a,-.55,z+2.473,2.518,.147,.101,iron,B)
      end.block('plain',a,-.631,z-.135,2.833,.539,.191,0xe0dace,B)
    }
    for(const a of [-5.517,0,5.517]){
      end.block('plain',a,-.379,1.208,4.72,.442,8.668,glass,B)
      end.block('plain',a,-.661,1.184,.13,.091,8.743,iron,B)
      end.block('plain',a,-.662,5.306,4.836,.091,.139,iron,B)
    }
  }
  for(let j=-10;j<=10;j++){
    const x=j*4.398
    const r=frame(f,x,-1.014,0)
    r.block('plain',0,0,.412,4.398,.481,31.795,0x293d44,B)
    for(let l=0;l<7;l++){
      const z=.722+4.382*l
      for(const k of both){
        r.block('plain',k*1.044,-.284,z,1.889,.108,3.669,l%2?0x44565d:0x384c55,B)
        r.block('plain',k*1.07,-.431,z+2.579,1.879,.076,.093,0x737d7d,B)
      }
      r.block('plain',0,-.399,z-.193,4.371,.291,.287,iron,B)
    }
    r.block('plain',0,-.41,.294,.197,.211,31.871,0x7b8887,B)
    r.block('plain',-2.164,-.571,10.377,.716,1.527,22.465,stone,B)
    r.block('plain',-2.164,-1.388,10.378,.157,.122,22.071,0x9f9d96,B)
  }
  f.block('plain',0,-1.091,9.911,128.868,2.527,.577,0xcfc9be,B)
  for(const k of both)for(const x of [6.086,9.989,13.977,18.065]){
    f.block('plain',k*x,-3.063,.182,1.316,2.984,11.984,0xd7d1c6,B)
    f.block('plain',k*x,-4.574,.193,.147,.049,11.849,0xb1afa6,B)
  }
  f.block('plain',0,-3.073,12.101,37.444,3.129,1.868,0xd8d5cb,B)
  for(let j=-5;j<=5;j++)f.block('plain',j*3.096,-4.666,12.184,.041,.039,1.704,0xaaa69e,B)
  canopy(frame(f,0,-1.681,0),11.189,6.268,6.363)
  f.block('court',0,-15.312,.119,43.279,27.172,.051,0xb4ad9f,'ground',2.21)
  for(const k of both){
    hedge(f,k*34.712,-12.248,20.668,8.657)
    hedge(f,k*53.297,-14.118,12.606,6.677)
  }
  for(let j=-4;j<=4;j++)f.block('plain',j*4.122,-15.416,.17,.104,27.117,.012,0x8a877e,'ground')
}

function redRoof(shop,p){
  // Red tile eaves turn back around an unroofed courtyard. The central
  // gateway is set back from the lower south parapet.
  const rear=[[-1308.573,-591.452],[-1317.169,-608.017],[-1340.521,-607.785],[-1340.424,-591.388]]
  wing(shop,[97,10.484,p],3,0xc6b59b,0xa35f48,4,false,rear)
  for(const [x,n,w,d,a,h,r]of [
    [-1389.183,-603.511,79.752,18.376,-.05,14.38,3.975],
    [-1348.875,-593.991,42.975,16.799,1.528,15.338,4.878],
    [-1325.217,-581.973,61.116,15.733,-.035,14.361,3.954],
    [-1307.951,-598.867,18.391,5.331,1.018,13.383,2.969],
    [-1327.988,-611.496,27.981,5.728,-.031,12.01,1.584],
    [-1302.348,-588.618,7.031,5.741,-.049,14.953,4.54]
  ])hip(frame(shop,x,n,a),w,d,h,r,red)
  const f=frame(shop,-1388.616,-612.926,-.05)
  for(let i=-4;i<=4;i++){
    const x=i*7.519
    f.block('plain',x,1.472,10.856,.842,1.167,.581,0xb99171,R)
    f.block('plain',x,1.465,11.431,1.119,1.267,.154,0x9f4e3c,R)
  }
  f.block('plain',.12,-.249,.216,25.261,.674,4.167,0x4a3c36,B)
  for(let i=-5;i<=5;i++)f.block('plain',2.194*i,-.643,.379,.264,.493,4.012,0xc2aa8f,B)
  hip(frame(f,0,-1.838,0),28.126,4.115,5.61,1.222,red)
  for(const k of both)for(let i=0;i<3;i++)f.drum('plain',k*(3.649+i*3.647),-3.318,.153,.193,.199,4.237,0x7c4633,B,10)
  for(const k of both)hedge(f,k*25.518,-6.993,19.323,1.294)
  fence(shop,-1334.496,-622.178,62.885,-.012)
  fence(shop,-1279.847,-552.874,61.474,1.679)
}

function clinic(shop,p){
  wing(shop,[513,14.2,p],4,0xbab2a4,0x989490,4)
  const f=frame(shop,-1352.678,-396.811,E+.011)
  f.block('plain',0,-.35,.322,18.671,.759,12.968,0x686d68,B)
  for(let j=-4;j<=4;j++){
    const z=.766,x=2.012*j
    f.block('plain',x,-.844,z,1.761,.427,11.796,0x384d53,B)
    f.block('plain',x-.922,-1.068,z,.167,.559,12.337,0xb2aa98,B)
    for(let k=1;k<4;k++)f.block('plain',x,-1.117,k*3.26,1.937,.193,.159,0x8e918b,B)
  }
  canopy(f,18.984,4.468,4.084)
  shop.block('plain',-1407.873,-393.445,13.924,20.677,9.892,1.772,0x8a887c,R)
  for(let k=-2;k<=2;k++)shop.drum('plain',-1407.914+k*3.553,-393.47,15.689,1.116,1.057,.592,iron,R,12)
}

function balconyRoof(shop,x,n,t,w,h){
  const f=frame(shop,x,n,t)
  f.block('plain',0,0,h-.28,w,4.271,1.759,0xb6b0a2,R)
  f.block('plain',0,0,h+1.477,w+.411,4.658,.163,iron,R)
  for(const k of both)for(let j=-3;j<=3;j++)f.block('plain',k*w*.278,-2.163,h+.641+j*.153,w*.367,.155,.066,0x5d5e5b,R)
  for(let i=0;i<=4;i++)f.drum('plain',(i-2)*w*.188,.143,h+1.631,.564,.522,.381,0x89847e,R,10)
}

export function offices(shop,rows,rings){
  for(const [id,x,n,w,d,a,h]of rows){
    const p=rings.get(id)
    if([111,127,99,100,101,474].includes(id))continue
    if(id===2){mainFront(shop,p);continue}
    if(id===97){redRoof(shop,p);continue}
    if(id===513){clinic(shop,p);continue}
    if(id===507){
      wing(shop,[id,4.822,p],1,0xb19d85,0x70756e,0)
      for(const [u,v,l,b,r]of [[-1342.708,-539.679,49.721,10.809,.094],
        [-1363.611,-532.747,15.677,9.115,1.666],[-1322.617,-527.694,13.017,8.451,1.679]])
        hip(frame(shop,u,v,r),l,b,6.631,2.023,0x545a59)
      continue
    }
    if([508,484,611].includes(id)){
      const two=id===508,count=Math.round(w/3.497)
      block(shop,x,n,w,d,a,two?8.921:5.317,two?2:1,0xb9b3a8,0x5f6765,
        [count,two?3:1,count,two?3:1],[0,Math.floor(count*.5)],two?2.279:1.647)
      continue
    }
    if(id===96){
      block(shop,x,n,w,d,a,13.134,3,0xb9ae9c,0x9e5744,[8,3,8,3],[0,4],2.989)
      for(const k of both)hip(frame(shop,x+Math.cos(a)*k*17.331,n+Math.sin(a)*k*17.331,a),17.559,22.782,14.619,4.237,red)
      continue
    }
    if(id===512){block(shop,x,n,w,d,a,8.924,2,0xb3a78e,red,[6,2,6,2],[0,2],2.666);continue}
    if(id===94||id===93){
      const height=id===94?15.554:8.494,bays=id===94?12:18
      block(shop,x,n,w,d,a,height,id===94?4:2,0xbab09e,0x535b5b,[bays,3,bays,3],[2,5],id===94?3.122:1.791)
      continue
    }
    if(id===156){
      wing(shop,[id,14.821,p],4,0xbab2a7,0x7c7c72,1)
      hip(frame(shop,-1101.485,-748.189,-.031),130.188,21.913,18.721,3.899,0x404e51)
      hip(frame(shop,-1151.624,-736.719,-.031),29.064,19.821,18.998,4.151,0x465055)
      continue
    }
    if([110,98,505].includes(id)){
      wing(shop,[id,h,p],Math.max(2,Math.round(h/3.619)),0xaa7159,0x8d847b,1)
      if(id===110)balconyRoof(shop,x,n,a,19.572,h)
      continue
    }
    if(id===141){
      wing(shop,[id,24.343,p],6,0xb3b1a7,0x949697,6)
      const g=frame(shop,-1552.119,-480.958,-.04)
      canopy(g,16.277,4.221,4.348)
      for(const [x,n,w,d,a]of [[-1584.287,-354.676,59.538,17.272,-.026],
        [-1604.816,-370.031,36.877,18.969,1.536],[-1588.373,-388.406,54.379,17.483,-.026],
        [-1566.903,-409.724,123.748,18.056,1.538],[-1528.269,-438.333,70.024,18.771,1.531],
        [-1547.957,-458.283,54.344,23.122,-.035]])hip(frame(shop,x,n,a),w,d,27.633,3.294,0x555859)
      continue
    }
    const size=id===152?4.36:h
    const shared={289:{2:h,3:h,4:h},478:{0:17,6:h},480:{4:17.9}}
    wing(shop,[id,size,p],Math.max(1,Math.round(size/3.637)),[478,480].includes(id)?0xb3b2ae:0xc8beaf,0x93918a,1,false,null,shared[id])
    if([129,480,292,5,27].includes(id))balconyRoof(shop,x,n,a,Math.min(w*.43,13.711),size)
  }
  for(const [x,n,w,a]of [[-1326.812,-307.685,103.892,1.695],[-1298.451,-446.317,57.774,1.677],
    [-1293.274,-495.427,30.583,1.678],[-1468.791,-617.254,42.574,-.035],[-1521.478,-614.513,33.249,-.036]])
    fence(shop,x,n,w,a,2.151)
  courtWall(shop,-1442.447,-315.287,98.684,1.546,7.351)
  courtWall(shop,-1493.184,-320.285,29.027,.014,5.431)
  courtWall(shop,-1506.269,-283.917,23.947,.003,-3.951)
  courtWall(shop,-1355.133,-750.597,6.803,.012)
  courtWall(shop,-1322.571,-756.847,25.058,-.038,5.814)
  courtWall(shop,-1183.846,-778.048,29.174,1.567,3.618)
}
