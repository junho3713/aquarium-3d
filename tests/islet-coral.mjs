import test from 'node:test'
import assert from 'node:assert/strict'
import {Box3,Group,Mesh,PlaneGeometry,Ray,ShaderMaterial,Vector3,Vector4} from 'three'
import {kit} from '../src/landscapes.js'
import {landscape} from '../src/east-land.js'
import {east} from '../src/east-route.js'

// Use the habitat seed and construct the complete beach, including the
// rotated limestone and the land plants that share its vertex budget.
function grid(n,m,fn){
 const g=new PlaneGeometry(1,1,n,m),p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/m))
 return g
}
const material=(fragmentShader,vertexShader,opts,uniforms)=>new ShaderMaterial({fragmentShader,vertexShader,...opts,uniforms})
const area=east.find(a=>a.room===14)
const k=kit({grid,material,mesh:(g,m)=>new Mesh(g,m)},null,1737+area.room)
const stone=[],blob=k.blob
k.blob=(...args)=>{
 const rock=blob(...args)
 rock.computeBoundingBox()
 stone.push(rock)
 return rock
}
landscape({k,material,level:{value:2.133},shadows:[new Vector4()],group:new Group(),motion:[]},area.index,area)
const land=k.objects.find(o=>o.name==='Coral island shore')
const g=land.geometry,{position,uv,normal}=g.attributes
const point=(i,v=new Vector3())=>v.fromBufferAttribute(position,i)
const live=i=>Math.floor(uv.getX(i)+.1)===2

test('the islet keeps one indexed shore batch with clear channels for the swimmers',()=>{
 assert.equal(k.objects.filter(o=>o.name===land.name).length,1)
 assert.ok(g.index.count/3<88000)
 assert.ok(g.index.array instanceof Uint16Array)
 const sides=[0,0]
 const n=new Vector3()
 for(let i=0;i<position.count;i++)if(live(i)){
  const {x,y,z}=point(i)
  // The inner colonies sit behind the chromis, whose rearmost centre
  // reaches z=-5.674. Keep the full former clearance at the sides.
  assert.ok((Math.abs(x)>2.3||z< -5.91)&&Math.abs(x)<area.span/2-.22)
  assert.ok(z<-.25&&y>0&&y<2.133)
  if(z>-4.8&&Math.abs(x)<5.5)assert.ok(y<.48)
  assert.ok(Math.abs(n.fromBufferAttribute(normal,i).length()-1)<1e-5)
  sides[+(x>0)]++
 }
 assert.ok(sides.every(n=>n>4000))
})

test('sand stars are seated in the flats with all five tips below the swimmer clearance',()=>{
 const down=new Vector3(0,-1,0),probe=new Ray(),hit=new Vector3()
 const a=new Vector3(),b=new Vector3(),c=new Vector3(),p=new Vector3()
 const ix=g.index.array.filter(i=>uv.getX(i)===0)
 const nonTips=new Set()
 for(let i=0;i<g.index.count;i+=3){
  const a=g.index.getX(i)
  if(uv.getX(a)!==12)continue
  const tri=[a,g.index.getX(i+1),g.index.getX(i+2)]
  const farthest=Math.max(...tri.map(j=>uv.getY(j)))
  for(const j of tri)if(uv.getY(j)<farthest)nonTips.add(j)
 }
 let centres=0,tips=0
 for(let i=0;i<position.count;i++){
  if(uv.getX(i)!==12)continue
  const r=uv.getY(i)
  point(i,p)
  assert.ok(p.y<.37&&p.z> -3.1)
  // Exclude the flanks of the longer arms. Only the local maximum
  // along the outer ring is the end of each ray.
  if(r!==0&&nonTips.has(i))continue
  probe.set(p,down)
  probe.origin.y=1
  let base
  for(let j=0;j<ix.length;j+=3){
   if(probe.intersectTriangle(point(ix[j],a),point(ix[j+1],b),point(ix[j+2],c),false,hit)){
    base=hit.y
    break
   }
  }
  if(!r){
   centres++
   assert.ok(p.y-base>.018&&p.y-base<.037)
  }else{
   tips++
   assert.ok(p.y<base)
  }
 }
 assert.equal(centres,4)
 assert.equal(tips,5*centres)
})

test('the two back shelves carry rooted coral while the sandy passage stays open',()=>{
 const sides=[0,0]
 let occluded=0,open=0
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),z=position.getZ(i)
  if(live(i)&&Math.abs(x)<2.3){
   assert.ok(z< -5.91)
   sides[+(x>0)]++
  }
  if(uv.getX(i)!==0)continue
  const light=uv.getY(i)
  assert.ok(light>.3&&light<=1)
  if(light<.78)occluded++
  if(Math.abs(x)<.96&&z> -4){
   assert.equal(light,1)
   open++
  }
 }
 assert.ok(sides.every(n=>n>150))
 assert.ok(occluded>450&&open>300)
})

// A closed section starts with its lower cap. Trace a non-axial ray
// from inside the socket. An odd count places the socket inside its
// parent, even when the host is tilted or hidden from directly above.
const ray=new Ray(new Vector3(),new Vector3(.221,1,.376).normalize())
const a=new Vector3(),b=new Vector3(),c=new Vector3(),hit=new Vector3()
function contains(shell){
 if(!shell.box.containsPoint(ray.origin))return false
 const {index,attributes:{position:p}}=shell.geometry
 let cuts=0
 for(let j=shell.start;j<shell.end;j+=3){
  a.fromBufferAttribute(p,index.getX(j))
  b.fromBufferAttribute(p,index.getX(j+1))
  c.fromBufferAttribute(p,index.getX(j+2))
  if(ray.intersectTriangle(a,b,c,false,hit))cuts++
 }
 return cuts%2===1
}

test('every fork, coral head and growing branch overlaps rock or an attached parent',()=>{
 const hosts=stone.map(geometry=>({geometry,start:0,end:geometry.index.count,box:geometry.boundingBox}))
 const idx=g.index.array
 const sections=[]
 for(let start=0;start<idx.length;){
  if(!live(idx[start])){start+=3;continue}
  const box=new Box3(),first=idx[start]
  let last=first,end=start
  // Each closed section has its own contiguous vertex range. The top
  // cap is already referenced before the final ring wraps to the seam.
  do{
   for(let j=0;j<3;j++){
    last=Math.max(last,idx[end])
    box.expandByPoint(point(idx[end++],a))
   }
  }while(end<idx.length&&idx[end]<=last)
  const bottom=point(first),top=point(last)
  const attached=[0,.17,.34,.5].some(t=>{
   ray.origin.lerpVectors(bottom,top,t)
   return sections.some(contains)||hosts.some(contains)
  })
  assert.ok(attached,'detached section at '+bottom.toArray())
  sections.push({geometry:g,start,end,box})
  start=end
 }
 assert.ok(sections.length>650)
})
