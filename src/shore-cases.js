import {BufferGeometry,CircleGeometry,Float32BufferAttribute,PlaneGeometry} from 'three'

// Local metres from the gallery entrance. Both tanks extend east (+X).
export const shoreX=20.49,shoreY=.93
export const shoreD={cuttlefish:15.405,'garden-eel':22.495}
export const shoreViews={cuttlefish:'cuttle-reef','garden-eel':'eel-garden'}
export const shoreAnimal=id=>id==='cuttle-strike'?'cuttlefish':id==='seahorse-strike'?'seahorse':id

const w=1.25,h=.60,y=shoreY+h
const rubber=[.014,.024,.029],graphite=[.052,.078,.087]
const facing=-Math.PI/2

export function shoreGlass(k){
 for(const [id,d] of Object.entries(shoreD)){
  k.add(new PlaneGeometry(2*w,2*h).rotateY(facing).translate(shoreX,y,-d),
   id==='cuttlefish'?[.506,.706,.786]:[.363,.729,.658],7)
 }
}

// Mitred liner, bevel and the deep return that meets the recessed wall
// between battens. Keep the four face normals distinct at the corners.
function rim(k,d,trim){
 const corners=[[-1,-1],[1,-1],[1,1],[-1,1]]
 function band(x0,r0,x1,r1,color,kind){
  const ring=(x,r)=>corners.map(([a,b])=>[x,y+b*(h+r),-d+a*(w+r)])
  const start=ring(x0,r0),end=ring(x1,r1),p=[],index=[]
  for(let i=0;i<4;i++){
   const j=(i+1)%4,a=4*i
   p.push(...start[i],...end[i],...end[j],...start[j])
   index.push(a,a+1,a+2,a,a+2,a+3)
  }
  const g=new BufferGeometry().setIndex(index)
  g.setAttribute('position',new Float32BufferAttribute(p,3))
  g.computeVertexNormals()
  k.add(g,color,kind)
 }
 band(shoreX,0,20.474,.016,rubber,2)
 band(20.474,.016,20.432,.047,trim,4)
 band(20.432,.047,20.421,.062,rubber,2)
 band(20.421,.062,20.421,.117,graphite,2)
 band(20.421,.117,20.436,.129,trim,4)
 band(20.436,.129,20.588,.129,graphite,2)
}

export function shoreCase({k,panel,scene,sign},id){
 const d=shoreD[id],squid=id==='cuttlefish'
 const trim=squid?[.539,.311,.167]:[.32,.426,.368]
 const lamp=squid?[1.04,.716,.462]:[.607,1.02,.834]
 rim(k,d,trim)
 for(const s of [-1,1])for(const t of [-1,1]){
  const z=-d+s*(w+.089),cy=y+t*(h+.089)
  k.rod(k.V(20.432,cy,z),k.V(20.414,cy,z),.017,trim,4,.013,12)
  k.add(new CircleGeometry(.005,6).rotateY(facing).translate(20.413,cy,z),rubber,2)
 }
 // A shaded linear lamp sits in the head rail below the enamel plaque.
 panel(20.418,2.23,d,.104,.067,2.025,graphite)
 panel(20.366,2.235,d,.012,.046,2.043,trim,4)
 panel(20.393,2.201,d,.036,.022,1.946,lamp,3)
 panel(20.493,2.51,d,.16,.389,1.98,trim,4)
 sign(scene,20.41,2.51,d,1.942,.352,
  squid?'넓적갑오징어':'가든일 정원',squid?'BROADCLUB CUTTLEFISH':'GARDEN EELS',
  squid?'#ffc18a':'#93efd6',facing)

 // Split the backing and only those battens that meet this frame.
 // The cut edge is hidden halfway under the rim, clear of the glass.
 return (x,cy,z,width,height,depth,color,kind)=>{
  const lo=z-depth/2,hi=z+depth/2,base=cy-height/2,cap=cy+height/2
  const a=Math.max(lo,d-w-.072),b=Math.min(hi,d+w+.072)
  const bottom=y-h-.072,top=y+h+.072
  if(a>=b||base>=top||cap<=bottom)return panel(x,cy,z,width,height,depth,color,kind)
  if(lo<a)panel(x,cy,(lo+a)/2,width,height,a-lo,color,kind)
  if(hi>b)panel(x,cy,(hi+b)/2,width,height,hi-b,color,kind)
  if(base<bottom)panel(x,(base+bottom)/2,(a+b)/2,width,bottom-base,b-a,color,kind)
  if(cap>top)panel(x,(top+cap)/2,(a+b)/2,width,cap-top,b-a,color,kind)
 }
}
