import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {basaltDen} from '../src/canyon-den.js'
import {first,step,floorY} from '../src/course.js'

function grid(n,m,sample){
 const g=new T.PlaneGeometry(1,1,n,m),indices=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const a=i+(n+1)*j
  g.attributes.position.setXYZ(a,...sample(i/n,j/m))
  if(i*j)indices.push(a-n-2,a-n-1,a,a-n-2,a,a-1)
 }
 return g.setIndex(indices)
}
const V=(...args)=>new T.Vector3(...args)
const material=()=>new T.MeshBasicMaterial({side:T.DoubleSide})
const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m)},null,6801)
let anchor
k.den=(...args)=>{anchor=args}
basaltDen(k)
const den=k.flush(null,false,material())
const g=den.geometry,{position:p,uv}=g.attributes,idx=g.index.array
const point=i=>V().fromBufferAttribute(p,i)

test('the fractured rock and living surfaces have closed edges and preserve the canyon sequence',()=>{
 assert.ok(idx.length/3<19000)
 for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
 const reference=kit({grid,material},null,6801)
 for(let i=0;i<163;i++)reference.rnd()
 assert.equal(k.rnd(),reference.rnd())
 // The lining and the exterior share an exact rim but use distinct UVs.
 const ids=new Map(),edges=new Map()
 const vertex=Array.from({length:p.count},(_,i)=>{
  const key=point(i).toArray().join(',')
  if(!ids.has(key))ids.set(key,i)
  return ids.get(key)
 })
 for(let i=0;i<idx.length;i+=3)for(let j=0;j<3;j++){
  const a=vertex[idx[i+j]],b=vertex[idx[i+(j+1)%3]]
  assert.notEqual(a,b)
  const key=Math.min(a,b)*p.count+Math.max(a,b)
  edges.set(key,(edges.get(key)??0)+1)
 }
 for(const n of edges.values())assert.equal(n,2)
})

test('the substrate intersects every sponge root, limpet and sea star',()=>{
 const stone=[],patches=[]
 for(let i=0;i<idx.length;){
  const first=idx[i]
  if(uv.getX(first)<.5){
   stone.push(first,idx[i+1],idx[i+2])
   i+=3
   continue
  }
  let end=first
  while(i<idx.length&&idx[i]<=end){
   end=Math.max(end,idx[i+1],idx[i+2])
   i+=3
  }
  // The tiny pale bumps are attached to the star, above the rock.
  if(point(first).distanceTo(point(end))>.014)patches.push([first,end])
 }
 const rock=new T.Mesh(g.clone().setIndex(stone),den.material)
 assert.ok(patches.length>=20)
 for(const [first,last] of patches){
  const root=point(first),axis=point(last).sub(root)
  const ray=new T.Raycaster(root,axis.clone().normalize(),0,axis.length())
  assert.ok(ray.intersectObject(rock,false).length)
 }
})

test('the snout, eye and gill stay visible with continuous rock behind the moving moray',()=>{
 const [home,yaw,pitch,length,phase]=anchor
 assert.deepEqual([...home,yaw,pitch,length,phase],[2.789,-.758,-5.756,-2.37,.046,1.92,-5.82])
 const eye=V(0,floorY(first+step*38.5)+1.58,-1.69)
 const {sin,cos}=Math
 function ease(u){
  u=Math.min(1,Math.max(0,u))
  return u*u*(3-2*u)
 }
 for(let t=0;t<82;t+=1.41){
  const a=t+phase,reach=.5+.5*sin(.391*t+phase+.36*sin(.8*t))
  const rotation=new T.Euler(.036*sin(.31*t+phase),yaw+.091*cos(.45*t+phase),
   pitch+.047*sin(.59*t+.86*phase),'YZX')
  for(const [x,y,z] of [[.5,.002,0],[.418,.021,.031],[.256,.003,.052],[.149,.051,.055]]){
   const q=V(x+.034*sin(a*.61)*ease((x+.21)/.55)+.064*reach-.018,
    y+.032*sin(a*.71)*ease((x+.09)/.57)+.049*ease((x+.018)/.428),
    z-.028*sin(a*.53+x*4)*ease((x+.1)/.58)+(.61+.19*sin(.57*a))*x*x)
   q.multiplyScalar(length).applyEuler(rotation).add(home)
   const ray=new T.Raycaster(eye,q.clone().sub(eye).normalize())
   const hit=ray.intersectObject(den,false)[0]
   assert.ok(hit&&hit.distance>eye.distanceTo(q)+.08)
  }
 }
})
