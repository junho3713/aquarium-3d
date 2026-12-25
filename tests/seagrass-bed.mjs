import test from 'node:test'
import assert from 'node:assert/strict'
import {dugongPose} from '../src/dugong-path.js'
import * as T from 'three'
import {kit} from '../src/landscapes.js'
import {seagrassBed} from '../src/seagrass-bed.js'

function grid(n,m,point){
 const g=new T.PlaneGeometry(1,1,n,m),p=g.attributes.position,faces=[]
 for(let i=0;i<p.count;i++){
  const x=i%(n+1),y=Math.floor(i/(n+1))
  p.setXYZ(i,...point(x/n,y/m))
  g.attributes.uv.setXY(i,x/n,y/m)
  if(x*y)faces.push(i-n-2,i-n-1,i,i-n-2,i,i-1)
 }
 g.setIndex(faces)
 g.computeVertexNormals()
 return g
}

const material=(fragment,vertex,opts,uniforms,fragHeader='',vertHeader='')=>new T.ShaderMaterial({fragmentShader:fragHeader+fragment,vertexShader:vertHeader+vertex,uniforms,side:T.DoubleSide,...opts})
const k=kit({grid,material,mesh:(g,m)=>new T.Mesh(g,m)},null,721)
const graze={value:new T.Vector4(0,.26,-2.14,1)},body={value:new T.Vector4(-1,.61,-2.14,0)}
const {floor,near,far}=seagrassBed({k,material},graze,body)

test('three opaque draws share the live mouth and body, with bounded landscape memory',()=>{
 assert.deepEqual(k.objects,[floor,near,far])
 assert.ok(near.geometry.isInstancedBufferGeometry&&far.geometry.isInstancedBufferGeometry)
 assert.ok(near.material===far.material)
 let bytes=0
 for(const o of k.objects){
  const {geometry:g,material:m}=o
  assert.ok(m.uniforms.snout===graze&&m.uniforms.swimmer===body)
  assert.equal(m.transparent,false)
  assert.ok(g.index.count*(g.instanceCount||1)/3<=180000)
  for(const a of Object.values(g.attributes)){
   assert.ok(a.array.every(Number.isFinite))
   assert.equal(a.count,a.isInstancedBufferAttribute?g.instanceCount:g.attributes.position.count)
   bytes+=a.array.byteLength
  }
  bytes+=g.index.array.byteLength
 }
 const {data}=floor.material.uniforms.rootMap.value.image
 assert.ok(data.includes(0)&&data.includes(255))
 assert.ok(bytes+data.byteLength<4.5e6)
})

test('continuous sand and all decorations clear the feeding strip and stay within the tank',()=>{
 const {position:p,uv,tint}=floor.geometry.attributes
 const sand=new T.Box3(),v=new T.Vector3()
 let valves=0,patches=0
 for(let i=0;i<p.count;i++){
  const {x,y,z}=v.fromBufferAttribute(p,i)
  assert.ok(Math.abs(x)<=8.25001&&z<=.00001&&z>=-8.55001&&y>=0&&y<4.48)
  assert.ok(y<.86||z< -7.65||x>7.45)
  if(Math.abs(x)<=4.4&&z>=-3.54&&z<=-1)assert.ok(Math.abs(y-.12)<1e-6)
  if(uv.getX(i)===0){
   sand.expandByPoint(v)
   if(tint.getY(i)>.8&&tint.getX(i)<.2)patches++
  }
  if(uv.getX(i)===2)valves++
 }
 assert.ok(sand.min.x===-8.25&&sand.max.x===8.25&&sand.max.z===0&&sand.min.z<=-8.549)
 assert.ok(sand.max.y-sand.min.y>.1&&valves>2500&&patches>90)
})

test('the sand meets the entire front edge and extends behind the steel sill',()=>{
 const g=floor.geometry,{position:p,normal:n,uv}=g.attributes,index=g.index.array
 const count=171,start=count*91,top=start+2*count
 const faces=[]
 for(let i=0;i<index.length;i+=3){
  if(index[i]>=start&&index[i]<top+count)faces.push(index[i],index[i+1],index[i+2])
 }
 const panel=new T.Mesh(new T.BufferGeometry().setAttribute('position',p).setIndex(faces),floor.material)
 const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,0,-1))
 for(let i=0;i<count;i++){
  const x=p.getX(i),y=p.getY(i)
  assert.ok(uv.getX(top+i)===0&&n.getZ(top+i)>.9)
  assert.ok(p.getX(top+i)===x&&p.getY(top+i)===y&&p.getZ(top+i)===p.getZ(i))
  assert.ok(Math.abs(p.getY(start+i)-.03)<1e-6&&Math.abs(p.getZ(start+i)+.004)<1e-6)
  if(!i)continue
  for(const height of [.031,.5*(y+p.getY(i-1))-.001]){
   ray.ray.origin.set(.5*(x+p.getX(i-1)),height,.1)
   const hit=ray.intersectObject(panel,false)[0]
   assert.ok(hit&&hit.distance>=.0999&&hit.distance<.1041,'gap at sand column '+i)
  }
 }
})

test('the rear limestone breaks up into low banks without flat caps',()=>{
 const {position:p,uv}=floor.geometry.attributes,index=floor.geometry.index.array
 const ridge=new Float32Array(32)
 let caps=0,faces=0
 for(let i=0;i<index.length;i+=3){
  const a=index[i],b=index[i+1],c=index[i+2]
  if(uv.getX(a)!==1||p.getZ(a)>-7.65||p.getY(a)<.36)continue
  const bin=Math.floor((p.getX(a)+8.25)*ridge.length/16.5)
  ridge[bin]=Math.max(ridge[bin],p.getY(a))
  faces++
  if(Math.max(p.getY(a),p.getY(b),p.getY(c))-Math.min(p.getY(a),p.getY(b),p.getY(c))<.0001)caps++
 }
 assert.ok(faces>1500&&caps<.01*faces)
 assert.ok(Math.max(...ridge)<1.1&&Math.max(...ridge)-Math.min(...ridge)>.35)
})

// The CPU probe uses the same swept ribbon and final lip correction as
// the vertex shader so the checks include the actual animated end points.
const {clamp,lerp,smoothstep}=T.MathUtils
function expand(out,attributes,i,u,v,t,snout){
 const {shoot:s,ribbon:r,variety:b}=attributes
 const h=s.getW(i),x=s.getX(i),z=s.getZ(i)
 const ripple=.92*t+x*1.55-2.79*z,eddy=1.63*t+3.714*x+4.11*z+b.getY(i)*1.37
 const lx=r.getX(i)*r.getW(i),lz=r.getY(i)*r.getW(i)
 const dx=snout.x-x,dz=snout.z-z,reach=Math.hypot(dx,dz)
 const bite=snout.w*(1-smoothstep(reach,.082,.289))
 const sx=lerp(lx*.75+.17+.219*Math.sin(ripple)+.087*Math.cos(eddy),dx/Math.max(.068,reach)*.79+lx*.27,bite)
 const sz=lerp(lz*.75+.157*Math.cos(.89*ripple)+.073*Math.sin(eddy),dz/Math.max(.068,reach)*.79+lz*.27,bite)
 const turn=b.getY(i)*6.2832+u*(2.37*b.getX(i)-1.18)+.27*u*Math.sin(eddy)
 const tip=smoothstep(u,.778,1)
 const blade=lerp(.756+.24*Math.sin(2.5*u)-.22*tip,.19+.82*smoothstep(u,.21,.8)-.31*tip,b.getZ(i))
 const width=v*r.getZ(i)*blade*(1-(.951-.704*b.getY(i))*smoothstep(u,.928,1))
 const stop=clamp((snout.y-.009-s.getY(i))/h,.057,.738)
 const spring=.009*v*tip*Math.sin(37*b.getY(i))*(1-bite)
 const height=lerp(u*(1-.193*(sx*sx+sz*sz)*u*u),u*stop*(1.33-.33*u),bite)+spring
 out.set(x+h*(.25*lx*u+sx*u*u)+Math.cos(turn)*width,s.getY(i)+h*height,z+h*(.25*lz*u+sz*u*u)+Math.sin(turn)*width)
 if(snout.w>.001){
  const lip=Math.hypot(1.11*(out.x-snout.x),.838*(out.z-snout.z))
  const press=snout.w*(1-smoothstep(lip,.117,.213))*smoothstep(u,0,.12)
  const overlap=out.y-Math.max(s.getY(i)+.009,snout.y-.006-.011*b.getX(i))
  out.y-=.5*press*(overlap+Math.sqrt(overlap*overlap+.000089))
 }
 return out
}

// Sample the triangles of the rendered sand, including the diagonal.
const p=floor.geometry.attributes.position
function ground(x,z){
 const nx=170,nz=90
 const u=nx*(.5+x/16.5),v=-z*nz/8.55
 const i=Math.floor(u),j=Math.floor(v),off=i+j*(nx+1),a=u-i,b=v-j
 return (1-Math.max(a,b))*p.getY(off)+Math.min(a,b)*p.getY(off+nx+2)+Math.abs(a-b)*p.getY(off+(a>b?1:nx+1))
}

test('ribbon roots stay buried, tips catch the tide, and the grazed area is shorter',()=>{
 const q=new T.Vector3(),other=q.clone(),noBite=new T.Vector4(0,0,0,0)
 let lane=0,tall=0,moving=0
 for(const {geometry:g} of [near,far]){
  const attr=g.attributes,{shoot:s}=attr
  for(let i=0;i<s.count;i++){
   const x=s.getX(i),z=s.getZ(i),h=s.getW(i)
   if(Math.abs(x)<3&&Math.abs(z+2.14)<.16){
    assert.ok(h>=.12&&h<=.24)
    lane++
   }
   if(h>.333)tall++
   for(const side of [-1,1]){
    expand(q,attr,i,0,side,0,noBite)
    assert.ok(q.y<ground(q.x,q.z))
    assert.ok(q.equals(expand(other,attr,i,0,side,1.603,graze.value)))
   }
   expand(q,attr,i,1,0,0,noBite)
   expand(other,attr,i,1,0,1.603,noBite)
   assert.ok(g.boundingBox.containsPoint(q)&&g.boundingBox.containsPoint(other))
   if(q.distanceTo(other)>.016)moving++
  }
 }
 assert.ok(lane>640&&tall>1500&&moving>20000)
})

test('blades bend up to the passing oral disc without emerging through its centre',()=>{
 const o=new T.Object3D()
 o.material={uniforms:{curvature:{},feeding:{},breath:{}}}
 const nose=new T.Vector3(),q=nose.clone(),snout=new T.Vector4()
 const attr=near.geometry.attributes,{shoot:s}=attr
 const lane=Array.from({length:s.count},(_,i)=>i).filter(i=>Math.abs(s.getZ(i)+2.14)<.39)
 for(let j=33;j<=150;j++){
  const t=j/10
  dugongPose(t,o,snout,new T.Vector4(),nose)
  let nearest=Infinity,within=0
  for(const i of lane){
   if(Math.abs(s.getX(i)-snout.x)>.39)continue
   expand(q,attr,i,1,0,t,snout)
   const dx=q.x-snout.x,dz=q.z-snout.z
   nearest=Math.min(nearest,Math.hypot(dx,q.y-snout.y,dz))
   if((dx/.086)**2+(dz/.124)**2<1){
    assert.ok(q.y<=snout.y-.003,'blade through mouth at '+t)
    within++
   }
  }
  assert.ok(within>=1&&nearest<.044,'empty feeding pass at '+t)
 }
})
