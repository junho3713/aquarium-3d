import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {architecture} from '../src/architecture.js'
import {Seabed,SwimSpace,smallBody} from '../src/swim-space.js'
import {entrance,threshold,centre,tankRadius,fromRing,toRing,extension,foyer,clearWidth,inMouth,radius,deckY,heading,stops,advance,areaName,nextStop,tour,section,walkways,circuit} from '../src/annex-route.js'
import {C,R,floorY,walkHalfWidth} from '../src/course.js'
import {viewScene} from '../src/landscapes.js'
import {reserveAnnex,annexYaw} from '../src/annex.js'
import {trackFor} from '../src/music.js'
import {largeRoutes} from '../src/large-swim.js'

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} vs ${b}`)
const {abs,hypot,PI,cos,sin}=Math

test('the entrance extends out of the ring with a continuous pose and floor on either lap',()=>{
 assert.ok(entrance-viewScene('wreck').station>18)
 close(annexYaw,heading+.026-entrance/R)
 for(const lap of [-1,0,1]){
  for(let side=-clearWidth;side<=clearWidth;side+=.07){
   const {s,offset}=toRing(side,threshold)
   assert.ok(offset< -walkHalfWidth(s))
   assert.ok(inMouth(s+C*lap,offset))
   const p=fromRing(s+C*lap,offset)
   close(p.x,side);close(p.d,threshold)
   close(deckY(p.x,p.d),floorY(s))
   close(deckY(p.x,9),floorY(entrance))
  }
  for(let gap=-C/2;gap<C/2;gap+=.16){
   const s=entrance+gap+lap*C
   assert.ok(fromRing(s,-walkHalfWidth(s)).d<threshold)
   if(abs(gap)>2)assert.equal(inMouth(s,0),false)
  }
 }
})
test('both branches reach the same rear tank, then the original doorway',()=>{
 for(const dir of [-1,1]){
  const p={x:0,d:threshold}
  const move=(f,r)=>assert.equal(advance(p,0,f,r),false)
  move(extension+5.7,0)
  assert.equal(areaName(p),'중앙 수조')
  move(0,5*dir);move(6,0)
  const hall=dir<0?'해파리관':'산호초관'
  assert.equal(areaName(p),hall)
  move(5,0);move(0,-5*dir)
  assert.equal(areaName(p),'가오리관')
  move(0,-5*dir);move(-5,0)
  assert.notEqual(areaName(p),hall)
  move(-6,0);move(0,5*dir);move(-extension-5,0)
  assert.equal(areaName(p),'연결 통로')
  assert.equal(advance(p,PI,1,0),true)
  close(toRing(p.x,p.d).s,entrance)
 }
})
test('long strides stop at the tank, side walls and both doorposts',()=>{
 const p={x:0,d:threshold}
 advance(p,0,28,0)
 close(p.d,centre-tankRadius-.59)
 for(const side of [-1,1]){
  const q={x:0,d:3}
  advance(q,0,0,side*7)
  close(q.x,side*clearWidth)
  advance(q,0,extension+5,side*9)
  // Reach the wall before walking parallel past its new doorway.
  advance(q,0,1,side*26)
  close(q.x,side*7.16)
  advance(q,0,26,0)
  close(q.d,extension+20.22);close(q.x,side*7.16)
  assert.equal(advance(q,0,-30,0),false)
  close(q.d,foyer)
 }
})
test('the west corridor opens only at the rear aisle and the Amazon window stops long strides',()=>{
 const w=walkways,west=PI/2
 for(const [end,sign] of [[w.riverFront,-1],[w.riverBack,1]]){
  const p={x:stops['river-entry'][0],d:sign<0?w.near-.12:w.far+.12}
  advance(p,west,38,0);close(p.x,-w.hall)
  advance(p,0,stops.amazon[1]-p.d,0)
  advance(p,west,2,0)
  assert.equal(section(p),7)
  assert.equal(areaName(p),'강숲길')
  advance(p,0,24*sign,0);close(p.d,sign<0?w.near:w.far)
  advance(p,west,19,0);close(p.x,w.riverGlass)
  assert.equal(areaName(p),'피라루쿠 수조')
  advance(p,0,19*sign,0);close(p.d,end)
  advance(p,west,-20,0);close(p.x,w.river)
  advance(p,0,stops.amazon[1]-p.d,0)
  advance(p,west,-12,0)
  assert.equal(section(p),2)
  assert.equal(areaName(p),'가오리관')
 }
})
test('automatic tour can join from all shortcuts and circles safely at variable frame rates',()=>{
 const w=walkways
 for(const [x,d] of [...Object.values(stops),[.82,2.5],[7.16,foyer],[-7.16,extension+20.22],
  [w.riverGlass,w.riverFront],[w.riverGlass,w.riverBack],[w.river,w.riverFront],[w.river,w.riverBack],
  [w.river+.01,w.near],[w.river+.01,w.far],[-w.hall-.01,w.near],[-w.hall-.01,w.far],
  [23.94,extension+10.04],[23.94,extension+27.86],[29.68,extension+10.04],[29.68,extension+27.86],
  [22.33,extension+36.64],[35.19,extension+36.64],[25.93,extension+28.83],[27.72,extension+32.85]]){
  const p={x,d},zones=new Set(),visited=new Set()
  p.next=nextStop(p)
  for(let i=0;i<16500;i++){
   const dt=i%2?.046:1/60
   const before={...p}
   assert.ok(Number.isFinite(tour(p,dt)))
   // A clipped step indicates that the tour tried to cut through a jamb.
   close(hypot(p.x-before.x,p.d-before.d),1.22*dt)
   assert.ok(hypot(p.x,p.d-centre)>=tankRadius+.59-1e-8)
   assert.ok(p.d>=threshold)
   zones.add(areaName(p))
   visited.add(p.next)
  }
  assert.equal(visited.size,circuit.length,'incomplete lap from '+x+','+d)
  for(const name of ['해파리관','산호초관','가오리관','중앙 수조','강숲길','피라루쿠 수조','해안 통로','해달 수조','해중림 수조','일본거미게 수조','펭귄 수조','극지 통로','숲길','빙하 통로','고리무늬물범 수조','계곡길','산골 개울','듀공 수조','밀물과 썰물','산호 여울','고대 해협','오로라 해안','벚꽃 정원'])assert.ok(zones.has(name),name+' from '+x+','+d)
 }
})
test('the through aisle connects both habitats without cutting through a wall',()=>{
 const p={x:4.7,d:extension+12.6},facing=-PI/2
 advance(p,facing,24,0)
 close(p.x,7.16)
 advance(p,0,6.36,0)
 advance(p,facing,9,0)
 assert.equal(areaName(p),'해중림 수조')
 advance(p,0,17,0);close(p.d,extension+23.85)
 advance(p,facing,15,0);close(p.x,20.14)
 advance(p,0,-4.9,0)
 advance(p,facing,6,0)
 assert.equal(areaName(p),'펭귄 수조')
 advance(p,facing,16,0);close(p.x,29.68)
 advance(p,0,18,0);close(p.d,extension+27.86)
 advance(p,0,-18,0);close(p.d,extension+10.04)
 advance(p,facing,-18,0);close(p.x,23.94)
 advance(p,0,8.91,0);advance(p,facing,-19,0)
 assert.equal(areaName(p),'가오리관')
})
// Use the same geometry factory contract as the renderer. Inspect the
// real triangles from both sides, including the old inner-wall location.
test('ring glass and rails are open only at the single outer junction',()=>{
 const glass=new T.MeshBasicMaterial({side:T.DoubleSide}),stone=[],panes=[]
 const grid=(n,m,fn)=>{
  const g=new T.PlaneGeometry(1,1,n,m),attr=g.attributes.position
  for(let i=0;i<attr.count;i++)attr.setXYZ(i,...fn((i%(n+1))/n,Math.floor(i/(n+1))/m))
  return g
 }
 const loc=(s,x,y)=>new T.Vector3(R-(R-x)*cos(s/R),y,-(R-x)*sin(s/R))
 architecture({T,stone,grid,loc,glass,mesh(g,m){
  const o=new T.Mesh(g,m);panes.push(o);return o
 }})
 const solids=stone.map(g=>new T.Mesh(g,glass))
 const walls=[...solids,...panes]
 const at=(s,h,d,side,limit,meshes=walls)=>{
  const origin=loc(s,-d,floorY(s)+h)
  const dir=new T.Vector3(-cos(s/R),0,-sin(s/R)).multiplyScalar(side)
  return new T.Raycaster(origin,dir,0,limit).intersectObjects(meshes,false)
 }
 for(const h of [.58,1.5,2.52]){
  assert.equal(at(entrance,h,0,1,13).length,0)
  for(const s of [viewScene('wreck').station,entrance,entrance-4,entrance+4]){
   assert.ok(at(s,h,0,-1,3).length>0)
   if(s!==entrance)assert.ok(at(s,h,0,1,3).length>0)
  }
 }
 const side=new T.Vector3(sin(entrance/R),0,-cos(entrance/R))
 for(let d=1;d<extension+5.58;d+=.11){
  const p=loc(entrance,-d,floorY(entrance)+1.58)
  const floor=new T.Raycaster(p,new T.Vector3(0,-1,0),0,1.59).intersectObjects(solids,false)
  assert.ok(floor.length&&abs(floor[0].distance-1.58)<.003,'continuous floor at '+d)
  if(d<2.8)continue
  const roof=new T.Raycaster(p,new T.Vector3(0,1,0),0,1.37)
  assert.ok(roof.intersectObjects(panes,false).length>0,'roof at '+d)
  for(const sign of [-1,1]){
   const ray=new T.Raycaster(p,side.clone().multiplyScalar(sign),0,2)
   assert.ok(ray.intersectObjects(panes,false).length,'side glazing at '+d)
  }
 }
})

test('swimmers receive the outer walkway and building roofs as solid terrain',()=>{
 const seabed=new Seabed(-4.6,R)
 reserveAnnex(seabed);seabed.bake()
 const water=new SwimSpace(seabed,R,.96,2.735,8.75,true)
 const angle=entrance/R,base=floorY(entrance)
 let time=0
 for(const [near,far,half,top,mid=0] of [[3,14,radius,2.92],[14.5,41,11.42,5.08],
  [extension+10.74,extension+27.19,7.36,6.62,-18.8],
  [extension+27.06,extension+31.57,1.82,4.05,-14.87],
  [extension+31.28,extension+45.38,6.37,6.32,-18.4],
  [extension+8.55,extension+29.35,9.27,7.62,32.31],
  [extension+31.85,extension+46.31,7.31,6.61,28.76],
  [extension+43.65,extension+53.14,7.12,5.03,4.56]]){
  for(let d=near;d<=far;d+=.47)for(const x of [mid-half,mid,mid+half]){
   const fish=new T.Object3D(),body=smallBody(.62)
   fish.position.set(R-(R+d)*cos(angle)+x*sin(angle),base+1,-(R+d)*sin(angle)-x*cos(angle))
   assert.ok(seabed.at(fish.position.x,fish.position.z)>base+top-.02)
   water.begin(++time)
   water.place(body,fish)
   for(const q of body.balls)assert.ok(q.y-q.r>=base+top-.05)
  }
 }
})
test('habitats respect manual music, ambience and nighttime settings',()=>{
 for(const pos of Object.values(stops)){
  const [x,d]=pos,zone=areaName({x,d})
  for(const mode of ['water','reef2','abyss'])assert.equal(trackFor(mode,zone,'day'),mode)
  assert.equal(trackFor('auto',zone,'night'),'abyss')
  const calm=x<0||(x>7.7||d>extension+17)&&x<20.68||['고대 해협','오로라 해안','벚꽃 정원'].includes(zone)
  assert.equal(trackFor('auto',zone,'day'),calm?'abyss':'reef')
 }
})

test('the large open-ocean routes clear the real gallery footprint before avoidance',()=>{
 const bed=new Seabed(-4.6,R)
 reserveAnnex(bed);bed.bake()
 const {whaleshark,manta,mega}=largeRoutes()
 for(const [route,radius] of [[whaleshark,2.51],[manta,2.14],[mega,3.15]]){
  for(let i=0;i<3600;i++){
   const p=route(i/10)
   for(const dx of [-radius,0,radius])for(const dz of [-radius,0,radius]){
    assert.ok(bed.at(p.x+dx,p.z+dz)<p.y-radius)
   }
  }
 }
})
