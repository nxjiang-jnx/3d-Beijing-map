import {frame} from './palaceCining.js'
import {palaceRoof} from './palaceRoofs.js'

// Front court up to the main hall, north along the imperial axis.
// OSM © contributors, enclosure 1021068651, see refine.js for individual ways.
// https://zh.wikipedia.org/wiki/福佑寺 (roof types, bays, axial screen and stupa)
// https://commons.wikimedia.org/wiki/File:Fuyou_Monastery4.jpg (street entrance)
// https://commons.wikimedia.org/wiki/File:Fuyou_Monastery2.jpg (tiles and skirt)
// Exterior dimensions fitted to the map and summer/winter 2025 imagery.
// The height of the towers and interior-facing elevations are estimates.
const B='building',R='roof',W='wall',pi=Math.PI
const red=0x98291c,wood=0x712219,green=0x30554a,stone=0xc7c3b7,gold=0xeeb35e
const sides=[-1,1]

function front(g,w,d,z,e,bays,open=false){
  const {block,band,drum}=g
  const span=(w-1.96)/bays,y=d/2-.91
  block('slab',0,0,z-.18,w-.97,d-.87,.18,stone,B,1.37)
  if(!open)block('plaster',0,.15,z,span*bays,y*2-.57,e-z-.15,0xe2af9f,W)
  for(const side of sides){
    const edge=side*y
    for(let i=0;i<=bays;i++){
      const x=(i-bays/2)*span
      drum('base',x,edge,z,.21,.18,.19,stone,B)
      drum('column',x,edge,z+.19,.148,.124,e-z-.6,0xeeafa3,B)
      block('dougong',x,edge,e-.79,.64,.76,.51,0xf8d297,B)
      if(open||i===bays)continue
      const door=i===Math.floor(bays/2),base=z+(door?.06:.69)
      const fy=edge-side*.12
      for(let j=0;j<4;j++){
        const l=x+.12+j*(span-.24)/4,r=l+(span-.24)/4
        band('door',[l,fy,base],[r,fy,base],e-base-.97,0xe6b6a4,B)
        const sill=door?base+.75:base+.17
        band('lattice',[l+.048,fy+side*.03,sill],[r-.048,fy+side*.03,sill],e-sill-1.11,0xf4debb,B)
      }
      block('plain',x+span/2,fy,z,span-.15,.15,base-z,wood,B)
    }
    block('tie',0,edge,e-.94,w-1.23,.32,.59,0xc1d9ca,B,span)
    block('plain',0,edge,e-.35,w-.8,.67,.21,wood,B)
  }
  block('plain',0,0,e-.25,w-.4,d-.45,.26,wood,B)
}

function hall(g,w,d,e,rise,bays,type){
  const {block,drum}=g
  const main=type==='main',gate=type==='gate'
  const z=main?.94:gate?.62:.49
  block('base',0,0,.04,w-.6,d-.44,z-.08,stone,B,1.8)
  front(g,w,d,z,e,bays)
  const extra=main?2.06:.24
  if(main)block('slab',0,-d/2-.79,.04,w-2.34,2.54,z-.06,stone,B,1.33)
  const steps=main?6:gate?4:3
  for(let i=0;i<steps;i++){
    const n=-d/2-extra-.34*i
    block('base',0,n,.04,main?5.3:3.7,.36,(z-.04)*(1-i/steps),stone,B,1.01)
  }
  if(gate||main){
    const edge=(x,t)=>[x,-d/2-extra+.21-.34*steps*t,z+.067-(z-.105)*t]
    g.quad('carving',[edge(-.56,0),edge(.56,0),edge(.56,1),edge(-.56,1)],0xf5ecdc,B)
  }
  palaceRoof(g,0,0,w,d,e,rise,w-d*.52,0,0,false,true)
  if(main){
    // Bronze chorten above the main ridge, on a flared lotus base.
    let a=e+rise+.48
    for(const [r,R2,h] of [[.32,.55,.19],[.55,.32,.23],[.32,.43,.39],[.43,.22,.25],
      [.29,.12,.66],[.33,.04,.11],[.09,0,.24]]){
      drum('plain',0,0,a,r,R2,h,0xc58435,R,16)
      a+=h
    }
  }
}

function tower(g,w,d){
  const {block,drum}=g
  block('base',0,0,.045,w-.8,d-.8,.51,stone,B,1.25)
  front(g,w,d,.55,4.42,3)
  palaceRoof(g,0,0,w,d,4.42,1.15,w-3.03,d-3.24)
  block('column',0,0,5.18,w-2.99,d-3.2,.58,wood,B)
  front(g,w-1.06,d-1.36,5.76,8.08,3,true)
  drum('bronze',0,0,5.98,.69,.43,1.36,0xab9463,B)
  drum('plain',0,0,7.34,.23,.17,.52,wood,B)
  for(const k of sides){
    for(const z of [5.89,6.36]){
      block('plain',0,k*2.25,z,4.48,.09,.094,red,B)
      block('plain',k*2.24,0,z,.09,4.48,.094,red,B)
    }
    for(let i=-2;i<=2;i++){
      block('plain',i*.98,k*2.25,5.74,.085,.1,.72,red,B)
      block('plain',k*2.24,i*.98,5.74,.1,.085,.72,red,B)
    }
  }
  palaceRoof(g,0,0,w-.45,d-.63,8.08,2.21,3.63,0,0,false,true)
}

function wall(shop,x,n,len,h,angle){
  const {block}=frame(shop,x,n,angle)
  block('base',0,0,.02,len,.62,.63,0x858381,W,2)
  block('plaster',0,0,.65,len,.53,h-.65,0xedb5a7,W)
  block('plain',0,0,h,len,.88,.19,green,R)
  block('plain',0,0,h+.19,len,.44,.17,0x314439,R)
}

function entrance(g){
  const {block}=g
  for(const k of sides){
    block('plain',k*.92,0,.095,1.84,.25,2.85,red,B)
    for(let i=0;i<6;i++)for(let j=0;j<7;j++)
      block('plain',k*(.17+i*.29),-.151,.42+j*.37,.054,.051,.054,gold,B)
    block('base',k*2.18,0,.02,.71,.88,1.12,stone,W)
    block('plaster',k*2.18,0,1.14,.71,.79,2.46,0xf0baa8,W)
    block('plain',k*2.18,-.41,1.39,.48,.07,1.91,0x923928,W)
  }
  block('tie',0,0,2.96,4.09,.48,.56,0xdceac5,B,2)
  block('plain',0,0,3.5,5.41,1.43,.23,green,R)
  block('plain',0,0,3.73,5.14,.75,.24,0x45634f,R)
  block('plain',0,0,3.97,5.23,.23,.13,green,R)
  // Painted wooden arch just inside the west gate.
  for(const x of [-4.26,-1.94,1.94,4.26]){
    block('base',x,2.84,.03,.49,.68,.83,stone,B)
    block('column',x,2.84,.86,.28,.28,5.43,0xeac2a2,B)
  }
  for(const k of [-1,0,1]){
    const x=k*3.16,w=k?2.36:4.08,z=k?4.73:5.87
    block('tie',x,2.84,z-1.17,w,.33,1.17,0xf6da96,B,1.2)
    block('plain',x,2.84,z,w+.65,1.72,.19,green,R)
    block('plain',x,2.84,z+.19,w+.51,1.06,.24,0x4d7059,R)
    block('plain',x,2.84,z+.43,w+.36,.36,.22,green,R)
  }
}

export function buildFuyou(shop){
  const {block}=shop
  block('court',-466.69,676.69,.075,32.88,68.5,0,0xb8b1a0,'road',1.19)
  block('path',-466.82,675,.1,3.42,59,0,0xe4dcc9,'road',1.15)
  for(const n of [656.01,692.2])block('path',-466.83,n,.117,29.87,2.93,0,stone,'road',1.5)
  wall(shop,-449.63,676.6,68.6,3.21,pi/2)
  wall(shop,-465.65,642.45,32.55,3.35,.012)
  wall(shop,-481.97,647.89,11.2,3.26,pi/2)
  wall(shop,-482.12,661.78,6.7,3.26,pi/2)
  wall(shop,-483.77,675.43,21.47,3.26,pi/2+.233)
  wall(shop,-485.82,698.08,25.44,3.26,pi/2-.033)
  entrance(frame(shop,-482,656,-pi/2))
  wall(shop,-466.74,645.34,18.25,3.08,0)
  block('plain',-466.74,645.65,.72,17.41,.13,2.12,green,W)
  // The Overture rectangle for the gate includes the flared screen walls.
  for(const k of sides)wall(shop,-466.75+k*8.13,657.12,5.22,2.79,-k*.45)
  hall(frame(shop,-466.73,658.4,-.024),12.04,7.43,4.84,2.34,3,'gate')
  hall(frame(shop,-466.86,676.75,-.012),10.65,7.47,4.73,2.31,3,'kings')
  hall(frame(shop,-466.9,706.06,-.034),13.16,9.22,5.61,3.12,5,'main')
  tower(frame(shop,-480.59,692.78,-.028),7.23,7.67)
  tower(frame(shop,-453.37,691.88,pi-.023),7.34,7.98)
  for(const [x,n,w,d,a] of [[-481.1,700.76,8.11,5.79,1.542],[-452.64,700.07,8.28,6.15,-1.6],
    [-452.95,682.18,11.24,6.14,-1.593]]){
    const g=frame(shop,x,n,a)
    g.block('base',0,0,.039,w-.41,d-.58,.36,stone,B)
    front(g,w,d,.39,3.78,3)
    palaceRoof(g,0,0,w,d,3.78,1.64,w-d*.63,0)
  }
}
