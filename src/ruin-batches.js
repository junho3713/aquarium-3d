import {Box3,Sphere,Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {pivot} from './armillary.js'

// Keep the sea floor and shadow mask whole, but submit only the court
// sections that can actually be seen from this pane of the tunnel.
export function ruinBatches(blocks,shafts,corals,mesh,material,seabed){
 const sets=new Map(),point=new Vector3()
 function register(g,group){
  if(!g.boundingBox)g.computeBoundingBox()
  g.boundingBox.getCenter(point)
  const strip=Math.floor((point.x+2.34)/5.1)
  const key=g.attributes.uv.getX(0)>4.5?'instrument':
   group===2?'reef'+strip:(point.z< -13?'rear':'steps')+strip
  if(!sets.has(key))sets.set(key,[[],[]])
  sets.get(key)[group===1?1:0].push(g)
 }
 for(const g of blocks)register(g,0)
 for(const g of shafts)register(g,1)
 for(const g of corals)register(g,2)
 const parts=[]
 for(const [key,[base,columns]] of sets){
  const geo=mergeGeometries(base.concat(columns))
  geo.computeBoundingBox()
  if(key==='instrument'){
   // The copperwork spins around an inclined pole. Include its full
   // revolution in the CPU bounds as well as the stationary stand.
   geo.boundingBox.union(new Box3(pivot.clone().addScalar(-1.54),pivot.clone().addScalar(1.54)))
   geo.boundingSphere=geo.boundingBox.getBoundingSphere(new Sphere())
  }
  const o=mesh(geo,material)
  o.rotation.y=Math.PI*.5;o.position.z=-6.85
  o.updateMatrix()
  if(base.length)seabed.add(o,base.reduce((n,g)=>n+g.index.count,0))
  parts.push(o)
 }
 return parts
}
