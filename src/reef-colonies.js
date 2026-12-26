import {BufferGeometry,BufferAttribute,Float32BufferAttribute,Vector3,IcosahedronGeometry} from 'three'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {gridNormals} from './mesh-build.js'

const {sin,cos,PI,abs,max}=Math,tau=PI*2
const v=(x,y,z)=>new Vector3(x,y,z)
const stretch=(n,p)=>Math.sign(n)*abs(n)**p

// A shared closed icosphere avoids the normal breaks between the facets
// of the old non-indexed rock. The mineral layer runs through all sides.
export function rockBuilder(){
 const forms=new Map()
 return function outcrop(center,w,h,z,color,detail,phase,slope){
  if(!forms.has(detail)){
   const g=new IcosahedronGeometry(1,detail+1)
   g.deleteAttribute('normal');g.deleteAttribute('uv')
   forms.set(detail,mergeVertices(g))
  }
  // mergeVertices retains the IcosahedronGeometry constructor. Calling
  // clone() on it would generate another sphere before copying the data.
  const form=forms.get(detail),arr=form.attributes.position.clone()
  const geo=new BufferGeometry().setAttribute('position',arr).setIndex(form.index.clone())
  const tint=new Float32Array(3*arr.count),uv=new Float32Array(2*arr.count)
  const power=.856+.097*sin(phase*1.4)
  for(let i=0;i<arr.count;i++){
   const x=arr.getX(i),y=arr.getY(i),b=arr.getZ(i)
   const fold=5.8*y+phase+.96*x-.48*b
   const cleft=max(0,cos(fold))**5
   const d=1+.092*sin(5*x+phase)*cos(5*b-y)+.094*sin(7*y-2*b)*sin(7*b+phase)
     +.046*cos(x*17-y*11+b*9)-.102*cleft
   const lift=.044*sin(4.4*x-b+phase)+.032*sin(5.6*b+phase)
   arr.setXYZ(i,stretch(x,power)*w*d,(stretch(y,power)*(.65+.31*d)+x*slope+lift)*h,
    z*stretch(b,power)*d)
   const light=(.776+.212*y+.093*sin(x*6+phase)*cos(b*7))*(1-.29*cleft)
   tint[3*i]=light*color[0];tint[3*i+1]=light*color[1];tint[3*i+2]=light*color[2]
   uv[i*2+1]=.5+.5*y
  }
  geo.setAttribute('tint',new BufferAttribute(tint,3))
  geo.setAttribute('uv',new BufferAttribute(uv,2))
  gridNormals(geo)
  return geo.rotateY(phase).translate(...center)
 }
}

// Small colonies on the wreck use the same outline with a single
// shared vertex at each pole. No zero-area faces or split end normals.
function compactWhorl(position,n){
 const verts=new Float32Array((3*n+2)*3),uv=new Float32Array((3*n+2)*2),faces=[]
 const pole=3*n+1
 for(let j=0;j<=4;j++){
  const count=j===0||j===4?1:n
  for(let i=0;i<count;i++){
   const idx=j===0?0:j===4?pole:1+(j-1)*n+i
   verts.set(position(i/n,j*.25),idx*3)
   uv[2*idx]=3;uv[2*idx+1]=j===4?0:sin(j*.25*PI)
  }
 }
 for(let i=0;i<n;i++){
  const a=i+1,b=1+(i+1)%n
  faces.push(0,b,a,a+2*n,b+2*n,pole)
  for(let j=0;j<2;j++){
   const u=a+j*n,w=b+j*n
   faces.push(u,w,w+n,u,w+n,u+n)
  }
 }
 const g=new BufferGeometry()
 g.setAttribute('position',new BufferAttribute(verts,3))
 g.setAttribute('uv',new BufferAttribute(uv,2))
 g.setIndex(faces)
 gridNormals(g)
 return g
}

// Encrusting corals extend from the same buried attachment. The radial
// rows close over the underside. Full-size plates retain the 29×10 grid
// expected by reefIndices, including the U.y growth coordinate.
export function foliose(grid,p,r,phase,lean=0,n=29,m=10){
 const offset=.186*sin(phase+.71),roll=phase*1.87
 const cup=.20+.126*cos(phase*1.3)
 const lip=.068+.044*sin(phase*2.48)
 // Every ring follows the same outline. Sample each angle only once,
 // keeping the endpoint of the large grid distinct until seam smoothing.
 const around=Array.from({length:n+1},(_,i)=>{
  const a=tau*(i/n)
  const d=sin(5*a+phase)+.49*sin(9*a-roll)
  const lobe=.143*cos(3*a-phase)+.071*sin(2*a+roll)+.071*d
  return {x:cos(a),z:sin(a),span:.937+lobe,wave:lip*d+.047*sin(3*a+roll),lift:offset*cos(a+phase)}
 })
 const rows=Array.from({length:m+1},(_,j)=>{
  const t=j/m,s=t===1?0:sin(t*PI)
  return {s,thickness:.062*cos(t*PI)*(1.47-.92*s)}
 })
 const tilt=sin(phase),width=.85+.126*tilt
 const point=(u,t)=>{
  const {x,z,span,wave,lift}=around[Math.round(u*n)]
  const {s,thickness}=rows[Math.round(t*m)]
  const radius=r*s*span,at=radius*x,across=radius*z
  const h=r*(thickness+s*(cup*s+wave*s+lift))
  return [p.x+at+.176*across*tilt,p.y+h+lean*across,p.z+across*width]
 }
 if(m===4)return compactWhorl(point,n)
 const g=grid(n,m,point)
 const normal=g.attributes.normal,uv=g.attributes.uv
 for(let j=0;j<=m;j++){
  const first=j*(n+1),last=first+n,growth=j===m?0:sin(j*PI/m)
  const seam=v().fromBufferAttribute(normal,first).add(v().fromBufferAttribute(normal,last)).normalize()
  if(j===0||j===m)seam.set(0,j===0?1:-1,0)
  for(let i=first;i<=last;i++){
   uv.setXY(i,3,growth)
   if(i===first||i===last||j===0||j===m)normal.setXYZ(i,seam.x,seam.y,seam.z)
  }
 }
 return g
}

// The calcium base is wider than the tip and continues into the parent
// ledge. One pointed cap sits *inside* each overlapping fork.
function skeleton(fan){
 const xyz=[],tint=[],indices=[],roots=[],uv=[]
 function limb(a,b,width,outer,col,end,tip=false,sides=5){
  const along=b.clone().sub(a).normalize()
  const right=along.clone().cross(abs(along.z)<.96?v(0,0,1):v(1,0,0)).normalize()
  const forward=along.clone().cross(right)
  const base=xyz.length/3
  for(let row=0;row<2;row++)for(let i=0;i<sides;i++){
   const point=row?b:a,s=row?outer:width,angle=tau*i/sides
   const offset=right.clone().multiplyScalar(s*cos(angle)).addScaledVector(forward,s*sin(angle))
   xyz.push(point.x+offset.x,point.y+offset.y,point.z+offset.z)
   tint.push(...(row?end:col));uv.push(fan?-1:2,fan?max(0,point.y):row)
   const k=base+i,l=base+(i+1)%sides
   if(row)indices.push(k,l,l+sides,l+sides,k+sides,k)
  }
  const endIndex=xyz.length/3
  const cap=b.clone().addScaledVector(along,outer*(tip?.68:.34))
  xyz.push(...cap);tint.push(...end);uv.push(fan?-1:2,fan?max(0,b.y):1)
  for(let i=0;i<sides;i++)indices.push(base+sides+i,base+sides+(i+1)%sides,endIndex)
  // A sloping attachment can expose part of the base. Close the disk
  // with opposite winding to the tip, reusing the planted ring.
  for(let i=1;i<sides-1;i++)roots.push(base,base+i+1,base+i)
 }
 function finish(){
  const g=new BufferGeometry()
  for(const [name,list,k] of [['position',xyz,3],['tint',tint,3],['uv',uv,2]])
   g.setAttribute(name,new Float32BufferAttribute(list,k))
  // Compute the original side normals before including the flat bases.
  // This keeps the rim smooth without adding a second set of vertices.
  const full=g.setIndex(indices.concat(roots)).index
  g.setIndex(new BufferAttribute(full.array.subarray(0,indices.length),1))
  gridNormals(g)
  return g.setIndex(full)
 }
 return {limb,finish}
}
const multiply=(color,value)=>color.map(x=>x*value)
const ivory=[.948,.842,.628]
const growth=(color,value)=>color.map((x,i)=>x+(ivory[i]-x)*value)

export function plateAnchor(root,p,r,color){
 const {limb,finish}=skeleton(false)
 const end=p.clone().sub(root)
 if(end.lengthSq()<1e-6)end.set(0,.005,0)
 limb(v(),end,.255*r,.154*r,multiply(color,.51),multiply(color,.72))
 return finish().translate(...root)
}

// The branch choice consumes the same four samples per fork as before.
// Habitat and fish positions downstream in the seeded scene stay stable.
export function antler(p,size,color,fan,roll){
 const {limb,finish}=skeleton(fan)
 const fork=(start,dir,length,width,depth)=>{
  const tip=start.clone().addScaledVector(dir,length)
  const origin=depth===4?start.clone().setY(-.14*size):start.clone().addScaledVector(dir,-width*.64)
  const tint=depth===4?multiply(color,.43):growth(color,.042*(4-depth))
  const end=growth(color,depth?.044*(5-depth):.51)
  limb(origin,tip,width,depth?.682*width:.64*width,tint,end,!depth)
  if(!depth)return
  const arms=depth===4?4:2
  for(let i=0;i<arms;i++){
   const dx=roll(.19,.95),dy=roll(-.18,.54),dz=roll(-1,1)
   const sign=i%2?1:-1
   const lateral=fan?sign*(dx+.153)*(depth===4?i<2?1.26:.335:.85):sign*dx
   const b=dir.clone().multiplyScalar(.83).add(v(lateral,dy+.111,dz*(fan?.144:.918)))
   b.y=max(.263,b.y)
   b.normalize()
   fork(tip,b,length*roll(.65,.96),width*.709,depth-1)
  }
 }
 fork(v(),v(0,1,0),size*.25,size*(fan?.042:.078),4)
 return finish().rotateY(roll(-1.6,1.6)).translate(...p)
}
