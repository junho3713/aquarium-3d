import {BufferGeometry,DynamicDrawUsage,InstancedBufferAttribute,InstancedMesh,ShaderMaterial,Vector3} from 'three'
import {silverSkin,trenchFish} from './trench-shoal.js'
import {gridLOD} from './mesh-lod.js'
import {reefSpecies} from './reef-gallery.js'
import {sardineBody,sardineSkin,sardineStroke} from './sardines.js'
import {joinPilot,pilotPoint} from './reef-behavior.js'
import {bannerBody,bannerSkin,bannerStroke,catfishBody,catfishSkin,catfishStroke} from './reef-schools.js'
import {R,floorY,first,step,expansion} from './course.js'
import {beat,buildShoal} from './shoal.js'
import {anthiasBody,anthiasSkin,anthiasStroke} from './anthias.js'
import {damselBody,damselSkin} from './damsel.js'
import {mackerelBody,mackerelSkin} from './mackerel.js'
import {reefProfiles,reefIds} from './reef-profiles.js'
import {reefModel} from './reef-swimmers.js'

const {cos,sin,min,PI}=Math
// Keep the grazing groups near the reef, and the faster, longer bodies in open water.
// Each observation point lies in the middle of a pane, clear of the steel ribs.
const reef={
 anthias:{panel:0,x:3.84,y:3.24,length:.133,width:.618,period:12.5,body:anthiasBody,skin:anthiasSkin,motion:anthiasStroke},
 damsel:{panel:2,x:-4.83,y:2.77,length:.168,width:.835,period:15.6,body:damselBody,skin:damselSkin},
 bannerfish:{panel:3,x:-4.57,y:2.42,length:.192,width:1.05,body:bannerBody,skin:bannerSkin,motion:bannerStroke},
 'eel-catfish':{panel:6,x:4.46,y:1.44,length:.149,width:.854,body:catfishBody,skin:catfishSkin,motion:catfishStroke},
 sardine:{panel:31,x:-6.34,y:1.37,length:.232,width:1.96,body:sardineBody,skin:sardineSkin,motion:sardineStroke},
 'trench-silver':{panel:2,x:5.48,y:2.76,length:.49,width:1.89,girth:.23,template:trenchFish},
 mackerel:{panel:10,x:6.23,y:1.46,length:.372,width:1.76,period:16.9,body:mackerelBody,skin:mackerelSkin}
}
for(const id of reefIds){
 const a=reefProfiles[id],[[panel,side]]=a.windows
 const s=first+(panel+.5)*step
 reef[id]={...reefModel(id),...a,panel,x:side*(a.gap+expansion(s)),y:floorY(s)+a.level}
}
export const schoolIds=Object.keys(reef)
// A passing reef fish shares its shape, markings and field guide entry
// with its resident counterpart. It has no separate observation stop.
const passing=new Map()
for(const [index,{id,size}] of reefSpecies.entries()){
 if(id!=='trevally')passing.set(id,{index,length:size})
}
export const isSchool=id=>Object.hasOwn(reef,id)
export function selectSchool(g,kind,n,showcase=false,seed=0){
 // Sample the entire original ribbon at evenly spaced ranks. This preserves
 // deterministic scenery and the later random seeds used for the large animals.
 const members=g.members
 g.members=Array.from({length:n},(_,i)=>members[Math.floor((i+.5)*members.length/n)])
 if(kind==='jack')return
 const a=reef[kind]??passing.get(kind)
 g.kind=kind
 if(showcase){
  g.showcase=kind
  g.s0=first+(a.panel+.5)*step
  g.x0=a.x;g.y0=a.y
 }else if(kind!=='mackerel')g.speed*=kind==='anthias'?.52:kind==='snapper'?.93:kind==='blue-tang'?.76:.62
 for(const [i,f] of g.members.entries()){
  if(kind!=='mackerel'&&!showcase){
   f.u*=kind==='snapper'?.92:.68;f.x*=.72;f.y*=.77
  }
  f.male=kind==='anthias'&&i===0
  const variation=a.windows ? .935+.058*cos(f.phase*3) : .88+.21*(.5+.5*cos(f.phase*3))
  const length=a.length*(f.male?1.08:variation)
  f.beat*=(.78+.079/length)/(.78+.079/f.len)
  f.len=length
  f.gold=1
 }
 joinPilot(g,seed)
}

// Start the follow lens on the near side among the central ranks.
function chooseSubject(g){
 const lead=g.members.reduce((best,f)=>f.cross+.26*Math.abs(f.lane)<best.cross+.26*Math.abs(best.lane)?f:best)
 g.members.splice(g.members.indexOf(lead),1)
 g.members.unshift(lead)
}

// Use the same group for a walk-by, its guide stop and its follow lens.
export function stockReefWindows(gather,seed){
 for(const id of reefIds){
  const a=reef[id]
  for(const [j,[panel,side]] of a.windows.entries()){
   const s=first+(panel+.5)*step,x=side*(a.gap+expansion(s))
   const g=gather(a.count,s,x,floorY(s)+a.level,0,a.length,a.width,a.depth,a.height,1)
   selectSchool(g,id,a.count,j===0,seed)
   if(g.showcase)chooseSubject(g)
  }
 }
}
// Two independent packs, one at the garden pane and one in the open
// water between the glass and the hull. Keep the ship's deck visible.
export function stockTrenchShoals(gather,seed=0){
 const id='trench-silver',a=reef[id]
 // The ship's clearance field rises sharply towards the mast. Stay on
 // the near side, 1.45 m towards the bow from the centre of pane nine.
 for(const [s,x,y,focus] of [[first+(a.panel+.5)*step,a.x,a.y,true],[first+9.5*step-1.45,-5.25,1.65,false]]){
  const g=gather(8,s,x,y,0,a.length,a.width,.83,.81,1)
  selectSchool(g,id,8,focus,seed)
  if(focus)chooseSubject(g)
 }
}
export function stockSardines(gather,seed=0){
 for(const [panel,n,side,y] of [[31,122,-1,1.37],[42,86,1,2.16],[16,72,-1,1.79]]){
  const g=gather(n,first+(panel+.5)*step,side*6.34,y,0,reef.sardine.length,1.52,.805,.91,1)
  selectSchool(g,'sardine',n,panel===31,seed)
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
export function stockShelves(gather,seed=0){
 function bank(kind,i,side,count,height,showcase=false){
  const cats=kind==='eel-catfish'
  const s=first+(i+.5)*step
  const width=showcase?reef[kind].width:cats?.98:1.61
  const offset=side*(4.69+expansion(s))
  const g=gather(count,s,offset,floorY(s)+height,0,reef[kind].length,width,.6,.6,1)
  selectSchool(g,kind,count,showcase,seed)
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

export function schoolOrbit(g,f,t,out){
 if(g.pilot)return pilotPoint(g.pilot,t,out,f)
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
 const macro=reefProfiles[id]
 const close=macro?min(29.5,span*min(.81,aspect*.642)/length):span*focus/length
 const wide=macro?min(length<.1?1.02:.814,aspect*.615):id==='trench-silver'?min(.54,aspect*.391):min(1/1.92,aspect/2.93)
 const zoom=follow?close:span*wide/width
 return {station,offset,target,zoom,length}
}

// U.x packs a surface ID and a continuous coordinate along the fin. At an
// MSAA edge the pixel centre can lie outside the triangle. Send the ID flat
// so the first row of a translucent fin never switches to the tail shader.
function schoolModel(species,material,residents){
 if(species.template!=null){
  // Share the original vertex buffers but keep the instance data off
  // the resident mesh used by both the yellow snapper and the crab tank.
  const [full,source]=residents[species.template]
  const geometry=new BufferGeometry().setIndex(full.index)
  for(const [name,attribute] of Object.entries(full.attributes))geometry.setAttribute(name,attribute)
  return [geometry,silverSkin(material,source.uniforms.pattern,true)]
 }
 const tag='flat varying float fin;'
 const stroke='fin=floor(U.x);\n'+(species.motion??'')+beat
 const options=species.membranes?{alphaToCoverage:true}:{}
 return [species.body(),material(species.skin,stroke,options,{},tag+(species.declaration??''),tag)]
}

function passingModel([full,source]){
 // Decimate only the index. The shared UVs, eyes, fin camber and
 // per-vertex gill weights stay on the original anatomical surface.
 const geometry=gridLOD(full,(n,m)=>{
  if(m===16)return [14,8]
  if(m===2)return [8,2]
  if(m===8)return [4,4]
  if(m===6)return [min(n,9),4]
  return [6,3]
 })
 const skin=new ShaderMaterial({
  side:source.side,alphaToCoverage:source.alphaToCoverage,
  defines:{REEF_PASS:1},uniforms:{...source.uniforms,pickKey:{value:0}},
  vertexShader:'attribute vec3 passMotion;\n'+source.vertexShader,
  fragmentShader:source.fragmentShader
 })
 return [geometry,skin]
}
// One draw per visible species. Each batch has an independent, non-overlapping
// range in the picking buffer, including after culling or a change of camera.
export function schoolBatches(groups,material,texture,scene,residents){
 const batches=[]
 let base=0
 for(const kind of ['jack',...schoolIds,...passing.keys()]){
  const shoals=groups.filter(g=>(g.kind??'jack')===kind)
  const capacity=shoals.reduce((n,g)=>n+g.members.length,0)
  if(!capacity)continue
  const model=passing.has(kind)?residents[passing.get(kind).index]:null
  const [geometry,skin]=model?passingModel(model):kind==='jack'?buildShoal(material,texture):schoolModel(reef[kind],material,residents)
  const attribute=()=>new InstancedBufferAttribute(new Float32Array(3*capacity),3).setUsage(DynamicDrawUsage)
  const features=attribute(),strokes=attribute()
  geometry.setAttribute(model||reef[kind]?.template!=null?'passMotion':'tint',features)
  geometry.setAttribute('stroke',strokes)
  skin.uniforms.pickKey.value=base
  const mesh=new InstancedMesh(geometry,skin,capacity)
  mesh.frustumCulled=false
  mesh.instanceMatrix.setUsage(DynamicDrawUsage)
  mesh.count=0
  scene.add(mesh)
  const girth=reef[kind]?.girth??(['bannerfish','butterfly','copperband','flame'].includes(kind)?.36:
    kind==='damsel'||kind==='blue-tang'?.274:.235)
  const batch={kind,model,mesh,geometry,features,strokes,base,girth,lengths:new Float32Array(capacity)}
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
    if(!reef[b.kind]?.motion)continue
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
   for(const {base,mesh,lengths,kind,model} of batches){
    const i=key-base
    if(i>=0&&i<mesh.count)return {model:model??(kind==='jack'?mesh:kind),length:lengths[i]}
   }
  }
 }
}
