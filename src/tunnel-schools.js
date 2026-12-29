import {DynamicDrawUsage,InstancedBufferAttribute,InstancedMesh,Vector3} from 'three'
import {sardineBody,sardineSkin,sardinePoint} from './sardines.js'
import {bannerBody,bannerSkin,bannerStroke,catfishBody,catfishSkin,catfishStroke} from './reef-schools.js'
import {R,floorY,first,step,expansion} from './course.js'
import {beat,buildShoal} from './shoal.js'
import {anthiasBody,anthiasSkin,anthiasStroke} from './anthias.js'
import {damselBody,damselSkin} from './damsel.js'
import {mackerelBody,mackerelSkin} from './mackerel.js'

const {cos,sin,min,PI}=Math
// Keep the grazing groups near the reef, and the faster, longer bodies in open water.
// Each observation point lies in the middle of a pane, clear of the steel ribs.
const reef={
 anthias:{panel:0,x:3.84,y:3.24,length:.133,width:.618,period:12.5,body:anthiasBody,skin:anthiasSkin,motion:anthiasStroke},
 damsel:{panel:2,x:-4.83,y:2.77,length:.168,width:.835,period:15.6,body:damselBody,skin:damselSkin},
 bannerfish:{panel:3,x:-4.57,y:2.42,length:.192,width:1.05,period:19,body:bannerBody,skin:bannerSkin,motion:bannerStroke},
 'eel-catfish':{panel:6,x:4.46,y:1.44,length:.149,width:.854,period:16,body:catfishBody,skin:catfishSkin,motion:catfishStroke},
 sardine:{panel:31,x:-6.34,y:1.37,length:.232,width:1.96,period:21,body:sardineBody,skin:sardineSkin},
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
export function stockSardines(gather){
 for(const [panel,n,side,y] of [[31,122,-1,1.37],[42,86,1,2.16],[16,72,-1,1.79]]){
  const g=gather(n,first+(panel+.5)*step,side*6.34,y,0,reef.sardine.length,1.52,.805,.91,1)
  selectSchool(g,'sardine',n,panel===31)
  // A sparser leading edge leaves a clear sight line through the school.
  if(g.showcase){
   g.phase=0
   const lead=g.members.reduce((a,b)=>b.x-.4*Math.abs(b.u)>a.x-.4*Math.abs(a.u)?b:a)
   g.members.splice(g.members.indexOf(lead),1)
   g.members.unshift(lead)
  }
 }
}
// Stagger short banks above the parapet on alternate sides of the
// tunnel. Panel numbers keep them out of the opaque transition gates.
export function stockShelves(gather){
 function bank(kind,i,side,count,height,showcase=false){
  const cats=kind==='eel-catfish'
  const s=first+(i+.5)*step
  const width=showcase?reef[kind].width:cats?.98:1.61
  const offset=side*(4.69+expansion(s))
  const g=gather(count,s,offset,floorY(s)+height,0,reef[kind].length,width,.6,.6,1)
  selectSchool(g,kind,count,showcase)
  g.patch=true
  g.width=width
  g.phase=showcase?0:g.phase
  // Track a fish near the middle of the school.
  if(showcase)g.members.unshift(...g.members.splice(Math.floor(count/2),1))
  return g
 }
 bank('bannerfish',3,-1,8,1.51,true)
 bank('eel-catfish',6,1,32,.61,true)
 for(const i of [1,5,8,11,14,16,19,21,24,27,30,32,34,37,40,43,45,48,51,53,56,59]){
  const side=[1,11,16,21,27,30,32,34,43,51,56].includes(i)?-1:1
  bank('bannerfish',i,side,5+i%3,1.19+.32*sin(i*3))
 }
 for(const i of [4,9,12,15,20,23,26,29,33,35,41,44,47,50,52,57,59]){
  const side=[9,12,20,23,44,50,52,57].includes(i)?1:-1
  bank('eel-catfish',i,side,16+i%9,.72+.12*sin(i))
 }
}

// A moving school front with a travelling delay. The group can forage
// across the panel, pause and peel away from it. No discontinuous wrapping.
function reefDrift(g,f,t,out){
 const cats=g.kind==='eel-catfish',w=g.width
 const dt=t-.57*f.u+.16*f.x
 const step=dt*(cats?.317:.273)+g.phase+.29*sin(dt*.326+g.phase)
 const sway=.59*step+.69*sin(.21*dt+.37*g.phase)
 const gait=dt*(cats?1.38:.87)+f.phase
 const s=g.s0+.57*f.u+w*(.506*sin(step)+.166*sin(sway)+.05*sin(gait))
 const x=g.x0+w*(.31*cos(step)+.103*sin(sway*1.7))+.63*f.x+.055*sin(gait*.91)
 const y=g.y0+(cats?.342:.764)*f.y+(cats?.064:.158)*sin(sway+f.u*.48)+.036*cos(gait)
 return out.set(R-(R-x)*cos(s/R),y,-(R-x)*sin(s/R))
}
export function schoolOrbit(g,f,t,out){
 if(g.kind==='sardine')return sardinePoint(g,f,t,out)
 if(g.patch)return reefDrift(g,f,t,out)
 const a=reef[g.kind],w=a.width
 const theta=2*PI*t/a.period+f.angle+g.phase+.061*sin(.62*t+f.phase)
 const radius=f.radius+.047*cos(.54*t+f.phase)
 const s=g.s0+w*(radius*cos(theta)+.067*sin(.45*t))
 const x=g.x0+w*(.64*radius*sin(theta)+.126*f.y+.04*cos(.41*t))
 const y=g.y0+w*(.48*f.y+.175*sin(theta+.24*cos(.62*t))+.054*sin(f.phase+.85*t))
 return out.set(R-(R-x)*cos(s/R),y,-(R-x)*sin(s/R))
}
// Only called in the dedicated school view. Keep the centre independent
// of the frustum, including both sides as the shoal folds back on itself.
export function schoolCentre(g,t,out,sample){
 out.set(0,0,0)
 for(const fish of g.members)out.add(schoolOrbit(g,fish,t,sample))
 return out.multiplyScalar(1/g.members.length)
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
 const focus=id==='anthias'?min(1/1.49,aspect/2.18):min(1/1.86,aspect/2.63)
 const zoom=follow?span*focus/length:span*min(1/1.92,aspect/2.93)/width
 return {station,offset,target,zoom,length}
}

// U.x packs a surface ID and a continuous coordinate along the fin. At an
// MSAA edge the pixel centre can lie outside the triangle. Send the ID flat
// so the first row of a translucent fin never switches to the tail shader.
function schoolModel(species,material){
 const tag='flat varying float fin;'
 const stroke='fin=floor(U.x);\n'+(species.motion??'')+beat
 return [species.body(),material(species.skin,stroke,{},{},tag,tag)]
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
  const [geometry,skin]=kind==='jack'?buildShoal(material,texture):schoolModel(reef[kind],material)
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
  const batch={kind,mesh,geometry,features,strokes,base,lengths:new Float32Array(capacity)}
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
  begin(focus){
   for(const b of batches){
    b.mesh.count=0
    if(b.kind!=='sardine'&&!reef[b.kind]?.motion)continue
    // Both meshes share one instance stream, ID range and draw call.
    if(focus===b.kind&&!b.portrait){
     b.portrait=reef[b.kind].body(true)
     b.portrait.setAttribute('tint',b.features)
     b.portrait.setAttribute('stroke',b.strokes)
    }
    b.mesh.geometry=focus===b.kind?b.portrait:b.geometry
   }
  },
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
