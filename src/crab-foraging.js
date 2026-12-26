import {PlaneGeometry,Quaternion,Sphere,Vector3} from 'three'
import {anatomy,section} from './anatomy.js'
import {feeding,foragePeriod,grip,strideAt} from './crab-rig.js'

const {sin,cos,PI}=Math
const ease=(a,b,t)=>{
 const x=Math.max(0,Math.min(1,(t-a)/(b-a)))
 return x*x*(3-2*x)
}

// A folded scrap of clam mantle. The middle narrows between the two
// cutting edges, leaving a broader scalloped lip on the visitor's side.
function clam(k,material){
 const {V}=k,{surface}=anatomy(k)
 const sections=[
  // z, centre x/y, half-width, thickness in mm
  [42,-6,9,.4,.6],[37,-5,7,11,9],[29,-3,5,15,13],
  [18,-1,2,17,14],[3,0,0,15,14],[-9,1,1,15,16],
  [-21,2,4,23,22],[-34,5,11,31,26],[-46,9,14,28,25],
  [-55,13,12,22,20],[-61,15,7,15,14],[-65,14,3,.3,.3]
 ]
 surface(33,20,(u,a)=>{
  const [z,x,y,w,h]=section(sections,u)
  const fold=1+.078*sin(4*a+7*u)+.053*cos(7*a-9*u)+.11*cos(3*a-12*u)
  return V(.001*(x+w*fold*cos(a)),.001*(y+h*fold*sin(a)),.001*z)
 },[1,1,1])
 const o=k.flush(null,false,material(flesh,flex))
 o.name='Clam meat'
 o.geometry.computeBoundingSphere()
 o.geometry.boundingSphere.radius+=.014
 o.visible=false
 return o
}

const flex=`
 // Water moves the free edge, leaving the pinch point still.
 float flutter=smoothstep(.013,.062,-L.z);
 p.y+=flutter*.004*sin(4.53*t+19.*L.x);
 p.x+=flutter*.003*sin(4.12*t+31.*L.z);
`
const flesh=`
 vec2 q=L.xy+L.z*vec2(.384,-.72);
 float stria=sin(715.*q.y+46.*q.x+3.8*sin(L.z*122.)+1.7*n(q*161.));
 float marbling=fb(q*57.+L.z*21.);
 float lip=smoothstep(.032,.061,-L.z+.007*stria);
 float fringe=smoothstep(.48,.77,marbling)*lip;
 vec3 cream=mix(vec3(.88,.648,.402),vec3(1.031,.975,.828),marbling);
 col=mix(cream,vec3(.642,.319,.091),.21*lip+.54*fringe);
 col*=.957+.051*stria+.099*n(q*431.);
 vec3 key=normalize(vec3(-.43,.858,-.31));
 float glint=pow(sat(dot(norm,normalize(key-rd))),27.);
 col*=.736+.284*sat(dot(norm,key))+.131*caustic(P,1.84);
 col+=vec3(.201,.229,.236)*(glint+.442*pow(sat(1.+dot(norm,rd)),2.));
 col=mix(col,vec3(.046,.269,.463),.061+.178*smoothstep(4.4,9.1,d));
`

// A few sinking grains plus much softer fine sediment. All movement is
// evaluated from the pickup clock, including after a cut or room change.
function sediment(k,material){
 for(let i=0;i<64;i++){
  const a=i*2.39996323,r=.571+.32*sin(13.44*i)
  const seed=.5+.47*sin(7.982*i+1.1)
  k.add(new PlaneGeometry(2,2),[r*cos(a),r*sin(a),seed],i<9?1:0,.23+.23*cos(2.733*i))
 }
 const age={value:0}
 const o=k.flush(null,false,material(dust,settle,
  {transparent:true,depthWrite:false,forceSinglePass:true},{age},'','uniform float age;'))
 o.name='Foraging sediment'
 o.geometry.boundingSphere=new Sphere(new Vector3(0,.048,0),.271)
 o.visible=false
 return {o,age}
}

const settle=`
 float life=.72+.663*B.z+.287*U.x;
 float age01=clamp((age-U.y)/life,0.,1.);
 float plume=smoothstep(.0,.119,age01)*(1.-smoothstep(.44,1.,age01));
 float drift=age01*(2.-age01);
 float height=(.017+.055*B.z+.012*U.x)*4.*age01*(1.-age01);
 float radius=mix(.0021+.0028*B.z,.033+.026*B.z,U.x)*(.68+.68*age01);
 vec2 spread=B.xy*(.021+drift*(.062+.064*B.z));
 spread.x+=.041*drift+.012*sin(4.*age01+8.*B.z);
 p=vec3(spread.x,height,spread.y);
 p+=radius*(vec3(L.xy,0.)*mat3(viewMatrix)*mat3(modelMatrix));
 U.y=plume;
`
const dust=`
 float disc=1.-smoothstep(.0,1.,length(L.xy));
 alpha=disc*U.y*mix(.69,.096,U.x);
 if(alpha<.006)discard;
 col=mix(vec3(.284,.418,.529),vec3(.901,.854,.688),B.z);
`

// The near chela of the front adult has its own unobstructed patch of
// sand. Other animals continue probing without a repeated identical bite.
const pinch=1.81
const still=()=>{}
export function foraging(k,material,crab,arm,i,shift=t=>strideAt(t,i)){
 if(i!==0)return still
 const {o}=crab,food=clam(k,material),sand=sediment(k,material)
 const thumb=new Vector3(),floor=new Vector3(),mouth=new Vector3()
 const grasp=(rig,p)=>{
  // Each inner edge lies just behind its hooked tip. Follow both fingers
  // as the dactyl closes, rather than attaching the scrap to the wrist.
  thumb.set(-.020,grip-.025,-.001).applyMatrix4(rig.matrix[3])
  return p.set(.020,grip-.025,-.001).applyMatrix4(rig.matrix[2]).lerp(thumb,.5)
 }
 const reference=feeding()
 reference.pose(pinch,0)
 const pickup=grasp(reference,new Vector3())
 const rest=new Quaternion().setFromRotationMatrix(reference.matrix[2])
 reference.pose(7.49,0)
 const bite=new Quaternion().setFromRotationMatrix(reference.matrix[2])
 return t=>{
  const s=t-Math.floor(t/foragePeriod)*foragePeriod
  food.visible=s>=1.18&&s<8.45
  sand.o.visible=s>=1.34&&s<3.49
  if(!food.visible)return
  // Undo the sidestep until the object has actually left the substrate.
  const scale=o.scale.x
  floor.copy(pickup)
  floor.x+=(shift(t-s+pinch)-shift(t))/scale
  if(sand.o.visible){
   sand.age.value=s-1.34
   sand.o.position.copy(floor).setY(0).multiplyScalar(scale).applyQuaternion(o.quaternion).add(o.position)
  }
  const hold=ease(1.48,pinch,s),pass=ease(7.23,7.76,s)
  const chew=ease(7.61,8.45,s)
  const p=grasp(arm,food.position)
  // Flesh compresses slightly as the claws close. Allow for the
  // ~7 mm thickness of each fingertip at this point on the jaw.
  const squeeze=Math.min(1.27,(p.distanceTo(thumb)-.006)/.015)
  floor.y-=.106*(1-ease(1.18,pinch,s))
  p.lerp(floor,1-hold)
  mouth.set(-.058+.039*chew+.006*sin(5.8*t-1.22),.745+.012*chew,-.329+.061*chew)
  p.lerp(mouth,pass)
  // Match the vertical motion applied in the crab vertex shader.
  p.y+=.009*sin(t*1.21)*ease(.39,.71,p.y)
  p.multiplyScalar(scale).applyQuaternion(o.quaternion).add(o.position)
  food.quaternion.setFromRotationMatrix(arm.matrix[2]).slerp(rest,1-hold).slerp(bite,pass).premultiply(o.quaternion)
  const size=scale*(1-chew)
  food.scale.set(size*(1+(squeeze-1)*hold*(1-pass)),size,size)
 }
}
