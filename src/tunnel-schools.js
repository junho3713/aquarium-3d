import {DynamicDrawUsage,InstancedBufferAttribute,InstancedMesh,Vector3} from 'three'
import {R,floorY,first,step} from './course.js'
import {beat,buildShoal} from './shoal.js'
import {anthiasBody,anthiasSkin} from './anthias.js'
import {damselBody,damselSkin} from './damsel.js'
import {mackerelBody,mackerelSkin} from './mackerel.js'

const {cos,sin,min,PI}=Math
// Keep the grazing groups near the reef, and the faster, longer bodies in open water.
// Each observation point lies in the middle of a pane, clear of the steel ribs.
const reef={
 anthias:{panel:0,x:3.84,y:3.24,length:.133,width:.618,period:12.5,body:anthiasBody,skin:anthiasSkin},
 damsel:{panel:2,x:-4.83,y:2.77,length:.168,width:.835,period:15.6,body:damselBody,skin:damselSkin},
 mackerel:{panel:10,x:6.23,y:1.46,length:.372,width:1.76,period:16.9,body:mackerelBody,skin:mackerelSkin}
}
export const schoolIds=Object.keys(reef)
export const isSchool=id=>Object.hasOwn(reef,id)
export function selectSchool(g,kind,n,showcase=false){
 // Sample the entire original ribbon at evenly spaced ranks. This preserves
 // deterministic scenery and the later random seeds used for the large animals.
 const members=g.members
 g.members=Array.from({length:n},(_,i)=>members[Math.floor((i+.5)*members.length/n)])
 if(kind==='jack')return
 const a=reef[kind]
 g.kind=kind
 if(showcase){
  g.showcase=kind
  g.s0=first+(a.panel+.5)*step
  g.x0=a.x;g.y0=a.y
 }else if(kind!=='mackerel')g.speed*=kind==='anthias'?.52:.62
 for(const [i,f] of g.members.entries()){
  if(kind!=='mackerel'&&!showcase){f.u*=.68;f.x*=.72;f.y*=.77}
  f.male=kind==='anthias'&&i===0
  const length=a.length*(f.male?1.08:.88+.21*(.5+.5*cos(f.phase*3)))
  f.beat*=(.78+.079/length)/(.78+.079/f.len)
  f.len=length
  f.gold=1
 }
}
export function schoolOrbit(g,f,t,out){
 const a=reef[g.kind],w=a.width
 const theta=2*PI*t/a.period+f.angle+g.phase+.061*sin(.62*t+f.phase)
 const radius=f.radius+.047*cos(.54*t+f.phase)
 const s=g.s0+w*(radius*cos(theta)+.067*sin(.45*t))
 const x=g.x0+w*(.64*radius*sin(theta)+.126*f.y+.04*cos(.41*t))
 const y=g.y0+w*(.48*f.y+.175*sin(theta+.24*cos(.62*t))+.054*sin(f.phase+.85*t))
 return out.set(R-(R-x)*cos(s/R),y,-(R-x)*sin(s/R))
}
export const schoolDetail=id=>isSchool(id)?id+'-close':null
export function schoolSubject(id){
 if(typeof id!=='string'||!id.endsWith('-close'))return null
 const kind=id.slice(0,-6)
 return isSchool(kind)?kind:null
}
export function schoolWindow(id,aspect,fov,follow=false){
 const {panel,x,y,width,length}=reef[id]
 const station=first+(panel+.5)*step,offset=Math.sign(x)*1.66
 const target=new Vector3(R-(R-x)*cos(station/R),y,-(R-x)*sin(station/R))
 const distance=Math.hypot(x-offset,y-floorY(station)-1.58)
 const span=2*distance*Math.tan(fov*PI/360)
 const zoom=follow?span*min(1/1.86,aspect/2.63)/length:span*min(1/1.92,aspect/2.93)/width
 return {station,offset,target,zoom,length}
}

// One draw per visible species. Each batch has an independent, non-overlapping
// range in the picking buffer, including after culling or a change of camera.
export function schoolBatches(groups,material,texture,scene){
 const batches=[]
 let base=0
 for(const kind of ['jack',...schoolIds]){
  const shoals=groups.filter(g=>(g.kind??'jack')===kind)
  const capacity=shoals.reduce((n,g)=>n+g.members.length,0)
  if(!capacity)continue
  const [geometry,skin]=kind==='jack'?buildShoal(material,texture):[reef[kind].body(),material(reef[kind].skin,beat)]
  const attribute=()=>new InstancedBufferAttribute(new Float32Array(3*capacity),3).setUsage(DynamicDrawUsage)
  const features=attribute(),strokes=attribute()
  geometry.setAttribute('tint',features)
  geometry.setAttribute('stroke',strokes)
  skin.uniforms.pickKey.value=base
  const mesh=new InstancedMesh(geometry,skin,capacity)
  mesh.frustumCulled=false
  mesh.instanceMatrix.setUsage(DynamicDrawUsage)
  mesh.count=0
  scene.add(mesh)
  const batch={kind,mesh,features,strokes,base,lengths:new Float32Array(capacity)}
  for(const g of shoals)g.batch=batch
  batches.push(batch)
  base+=capacity
 }
 function upload(attribute,n){
  attribute.clearUpdateRanges()
  attribute.addUpdateRange(0,n*attribute.itemSize)
  attribute.needsUpdate=true
 }
 return {
  batches,
  begin(){for(const b of batches)b.mesh.count=0},
  put(g,f,matrix){
   const {mesh,lengths,features,strokes}=g.batch
   const i=mesh.count++,stroke=f.body.stroke
   mesh.setMatrixAt(i,matrix)
   lengths[i]=f.len
   strokes.setXYZ(i,stroke.x,stroke.y,stroke.z)
   features.setXYZ(i,f.phase,f.beat,g.pod||f.male?-f.gold:f.gold)
  },
  finish(){
   for(const {mesh,features,strokes} of batches){
    const n=mesh.count
    mesh.visible=n>0
    if(!n)continue
    upload(mesh.instanceMatrix,n);upload(strokes,n);upload(features,n)
   }
  },
  identify(key){
   for(const {base,mesh,lengths,kind} of batches){
    const i=key-base
    if(i>=0&&i<mesh.count)return {model:kind==='jack'?mesh:kind,length:lengths[i]}
   }
  }
 }
}
