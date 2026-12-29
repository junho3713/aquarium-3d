import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {silverPose} from '../src/cretaceous-shoal.js'
import {kit} from '../src/landscapes.js'
import {eastTank,eastPose,lengths} from '../src/east-tank.js'
import {byRoom,eastStops} from '../src/east-route.js'

const group=new T.Group(),targets=new Map()
function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...point(i%(n+1)/n,Math.floor(i/(n+1))/m))
 return g
}
const material=(body,deform,opts,uniforms={})=>new T.ShaderMaterial({uniforms,side:T.DoubleSide})
const k=kit({grid,mesh:(g,m)=>new T.Mesh(g,m),material},null,1)
const context={group,k,motion:[],residents:[],material}
eastTank(byRoom.get(16),targets,{})(context)
const {sin,cos,abs,hypot,max}=Math
const p=new T.Object3D(),v=new T.Vector3(),focus=new T.Vector3()
const stops=eastStops(0)
// Project independent landmarks into the actual tracking window for six minutes.
function measure(id){
 const size=lengths[id][0],view=targets.get(id)
 const height=1.58+stops[id][5],glass=54.02-stops[id][1]
 let worst=0,peak=0,when=0,miss=0,speed=0,previous=0,total=0,which
 for(let n=0;n<3600;n++){
  const t=n/10
  eastPose(id,t,p)
  view.aim(t,focus,false).sub(group.position)
  if(n)speed=max(speed,abs(focus.x-previous)*10)
  previous=focus.x
  const depth=glass-focus.z,dy=focus.y-height
  const [,h,w]=view.tracking
  let width=0
  function check(x,y,z){
   v.set(x,y,z).multiplyScalar(size).applyQuaternion(p.quaternion).add(p.position)
   const d=glass-v.z,rise=v.y-height
   const perspective=(depth*depth+dy*dy)/(depth*d+dy*rise)
   const across=2*abs(v.x-focus.x)*perspective/Math.min(w,h*16/9)
   const high=2*abs(depth*rise-d*dy)*perspective/(h*hypot(depth,dy))
   width=max(width,across)
   if(across>worst){worst=across;when=t;which=x}
   peak=max(peak,high)
  }
  if(id==='elasmo'){
   const yaw=.205*sin(.482*t-1.78),dip=.067+.113*cos(.536*t-1.88)
   const x=.672*cos(yaw)
   check(x*cos(dip)-.062*sin(dip),x*sin(dip)+.062*cos(dip),.672*sin(yaw))
   const beat=1.251*t+.619*cos(.491*t)-.553*sin(.814*t)
   check(-.608,.009,.027*cos(beat-4*.608))
   for(const side of [-1,1]){
    check(-.287,-.066,side*.425)
    check(-.55,-.044,side*.359)
   }
  }else{
   const u=.803,swing=(.174+.046*cos(.623*t))*u*u*sin(1.29*t+.291*sin(.51*t)-6.43*u)
   check(.507,-.006,0)
   check(-.516+.913*swing*swing,-.138,swing)
   for(const side of [-1,1])check(.088,-.055,.19*side)
  }
  total+=width
  if(width>1)miss++
 }
 return {id,worst,peak,when,which,miss,speed,avg:total/3600}
}

for(const id of ['elasmo','mosa-pass'])test(id+' keeps the moving snout, tail and outer paddles within the pane',()=>{
 const view=targets.get(id),fixed=view.aim(0,new T.Vector3(),true)
 const stats=measure(id)
 const {miss,peak,worst,avg,speed}=stats
 assert.equal(miss,0,JSON.stringify(stats))
 assert.ok(worst<.94&&peak<.9,JSON.stringify(stats))
 assert.ok(avg>.56&&speed<2.6,JSON.stringify(stats))
 assert.deepEqual(view.aim(77,new T.Vector3(),true),fixed)
})
test('silver shoals leave a clear front lane and smoothly close the far turns',()=>{
 const poses=Array.from({length:48},()=>new T.Object3D())
 let high=false,low=false,minimum=Infinity
 for(let tick=0;tick<3600;tick++){
  const t=tick/10
  for(let i=0;i<poses.length;i++){
   const o=poses[i],p=o.position
   const {x:a,y:b,z:c}=p
   silverPose(t,i,o)
   const {x,y,z}=p
   if(tick)assert.ok(hypot(x-a,y-b,z-c)<.24)
   assert.ok(abs(x)<12&&z<-.32&&z> -13.92&&y>4.5&&y<8.56)
   if(z> -1.2&&abs(x)<8.6){
    assert.ok(abs(y-6.52)>.39)
    if(y>6.52)high=true
    else low=true
   }
   for(let j=0;j<i;j++)minimum=Math.min(minimum,p.distanceToSquared(poses[j].position))
  }
 }
 assert.ok(high&&low&&minimum>.183**2)
})
test('silver shoals use one batch, avoid paused uploads and rewind deterministically',()=>{
 const school=group.getObjectByName('Cretaceous silver shoals')
 assert.equal(school.count,48)
 const move=t=>{for(const update of context.motion)update(t)}
 move(13)
 const {array,version}=school.instanceMatrix,first=array.slice()
 move(13)
 assert.equal(school.instanceMatrix.version,version)
 move(97)
 assert.notDeepEqual(array,first)
 move(13)
 assert.deepEqual(array,first)
})
