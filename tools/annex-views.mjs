// Compare revisions with node --no-warnings tools/annex-views.mjs
// Estimate submitted triangles for one colour pass, before depth testing.
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import * as T from 'three'
import {buildAnnex} from '../src/annex.js'
import {stops} from '../src/annex-route.js'
import {galleryFish} from '../src/gallery-fish.js'
import {bubbleTip} from '../src/entacmaea.js'
import {eagleRay} from '../src/eagle-ray.js'
import {gridNormals} from '../src/mesh-build.js'
import {fishLOD} from '../src/mesh-lod.js'
import {spiralAnimals} from '../src/spiral-route.js'
import {spiralLOD} from '../src/spiral-lod.js'

// Use the renderer's index order and seams, as in tests/eagle-ray.mjs.
const src=readFileSync(new URL('../src/ocean.js',import.meta.url),'utf8')
const {grid,paint}=runInNewContext(src.slice(src.indexOf('function grid('),src.indexOf('function mesh('))+
 ';({grid,paint})',{T,gridNormals,Float32Array,Uint16Array,Uint32Array})
const material=(_,__,opts,uniforms={})=>new T.ShaderMaterial({...opts,uniforms})
const [clown,marlin,tuna]=galleryFish(grid,material)
const ray=eagleRay({T,grid,paint,material,animal:''}),anemone=bubbleTip({grid,paint,material})
// These models live inside ocean.js. Stand-ins preserve their transforms
// and room logic but contribute no triangles to the reported totals.
function placeholder(){
 const g=new T.BoxGeometry(1,.25,.25)
 g.userData.placeholder=true
 return [g,material()]
}
const school=Array.from({length:6},placeholder)
function building(){
 globalThis.document={createElement:()=>({getContext:()=>({fillText(){},fillRect(){}})})}
 try{
  return buildAnnex({grid,material,school,clown,anemone,ray,behaviorSeed:21,
   blacktip:placeholder(),mosa:placeholder(),turtle:placeholder()})
 }finally{delete globalThis.document}
}
const annex=building(),{root,residents,targets}=annex
for(const r of residents)r.annex=true
const detail=fishLOD(residents,{ray,school,clown,marlin,tuna,anemone,
 distant:spiralAnimals.map((id,i)=>[[targets.get(id).info.o.geometry],78,g=>spiralLOD(g,i===1)])})
const camera=new T.PerspectiveCamera(60,16/9,.035,85),frustum=new T.Frustum(),clip=new T.Matrix4()
const point=(x,y,d)=>new T.Vector3(x,y,-d).applyMatrix4(root.matrixWorld)

function sample([x,d,yaw,tilt=0,zoom=1,lift=0],turn,time){
 const a=yaw+turn,y=1.58+lift
 camera.zoom=zoom
 camera.updateProjectionMatrix()
 camera.position.copy(point(x,y,d))
 camera.lookAt(point(x-Math.sin(a),y+Math.tan(.17+tilt),d+Math.cos(a)))
 camera.updateMatrixWorld()
 frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 annex.prepare(camera,frustum,time)
 root.updateMatrixWorld()
 detail(camera,1080)
 let triangles=0
 root.traverseVisible(o=>{
  if(!o.isMesh||!o.material.visible||o.frustumCulled&&!frustum.intersectsObject(o))return
  const g=o.geometry,{start,count}=g.drawRange
  if(g.userData.placeholder)return
  const available=(g.index?.count??g.attributes.position.count)-start
  triangles+=Math.floor(Math.max(0,Math.min(count,available))/3)*(o.isInstancedMesh?o.count:1)
 })
 return triangles
}

const views=['gallery','reef-hall','lagoon-hall','penguins','amazon','stream','mangrove','koi-pond']
console.log('Annex triangles at 1080p. Excludes shared tunnel schools, blacktips, green turtles and mosasaur.')
console.log('Pan samples 120 frames over 180 degrees at 60 Hz.')
console.table(views.map(view=>{
 const stop=stops[view],front=sample(stop,0,6)
 const pan=Array.from({length:120},(_,i)=>sample(stop,(i/119-.5)*Math.PI,6+i/60))
 return {view,front,mean:Math.round(pan.reduce((a,b)=>a+b)/pan.length),peak:Math.max(...pan)}
}))
