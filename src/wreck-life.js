import {Quaternion,Vector3} from 'three'
import {shapes} from './marine-forms.js'
import {crab,lobster,shellColor,shellMotion,walkCycle,deckLight} from './crustaceans.js'

const {PI,sin,cos,pow}=Math

function lionfish(k){
 const {grid,add,V,rod}=k,{oval,eye,fan}=shapes(k)
 const rust=[.79,.258,.138],pale=[.992,.789,.592]
 add(grid(36,20,(u,v)=>{
  const r=pow(sin(PI*pow(u,.72)),.61)*(.148-.096*u)+.019*u
  return V(.239-.462*u,r*cos(2*PI*v)+.021*sin(u*PI),.719*r*sin(2*PI*v))
 }),rust,1)
 oval(.159,-.009,0,.09,.075,.077,rust,1)
 oval(.211,-.034,0,.057,.02,.069,pale,1,.22)
 for(const side of [-1,1]){
  eye(.167,.038,side*.065,.023,side,[.574,.421,.23],2)
  rod(V(.169,.046,side*.056),V(.145,.13,side*.102),.008,pale,1,.001,5)
  rod(V(.23,-.032,side*.032),V(.24,-.117,side*.057),.007,rust,1,.001,5)
  fan(V(.06,-.018,.06*side),u=>V(.128-.411*u,-.175+.167*u-.083*sin(u*PI),side*(.241+.116*sin(3.69*u))),14,pale,3)
 }
 fan(V(-.192,.012,0),u=>V(-.29-.058*sin(u*PI),.098-.172*u,0),11,pale,3)
 fan(V(-.12,-.024,0),u=>V(-.081-.142*u,-.122+.057*u,0),7,pale,3)
 for(let i=0;i<13;i++){
  const u=i/12,x=.146-.31*u
  const root=V(x,.112-.071*u,0),q=V(x-.013-.143*u,.176+.159*sin(PI*(u+.06)),0)
  rod(root,q,.008,pale,4,.0008,6)
  add(grid(3,6,(u,v)=>root.clone().lerp(q,v*.69).add(V(-u*.036*(1-v*v),0,0))),rust,1)
 }
}

const pigment=`
 float type=U.x;
 vec2 uv=L.xy+L.z*vec2(.32,.53);
 float m=fb(47.*uv);
 if(type<1.5||abs(type-4.)<.1){
  float band=sin(L.x*118.+37.*L.y+2.6*m+.67*sin(L.y*59.));
  col=mix(vec3(.533,.093,.042),vec3(1.,.865,.732),smoothstep(.14,.49,band));
  col*=.81+.29*m;
 }else if(abs(type-3.)<.1){
  float dots=length(fract(uv*62.)-.5);
  col=mix(vec3(.209,.061,.042),B,smoothstep(.13,.23,dots))*(.71+.24*sin(length(L)*148.));
 }
 col*=vec3(.92,1.,1.)*(.59+.31*facing+.23*top+.21*caustic(P,2.6));
 col+=.14*pow(max(dot(reflect(rd,norm),sun),0.),8.);
 col=mix(col,vec3(.016,.326,.474),smoothstep(5.,29.,d)*.72);
`
const motion=`
 if(U.x<4.5){
  p.z+=sin(4.24*t+11.*p.x)*.54*pow(max(.0,-p.x),2.);
  if(U.x>2.5&&U.x<3.5)p.y+=.17*abs(p.z)*sin(2.69*t+3.*abs(p.z));
 }
`

// Orient each walking surface in the same heeled frame as the hull.
export function wreckLife(k,anim,residents){
 const {frame,hull,V}=k
 const mat=k.material(pigment,motion)
 const up=V(0,1,0)
 const poses=[
  ['lionfish',lionfish,.62,V(4.69,2.747,2.98),-2.72],
  ['crab',crab,.57,V(.83,1.481,2.658),walkCycle.crab[2]],
  ['lobster',lobster,.85,hull(-3.02,.325,1,.466),walkCycle.lobster[2]]
 ]
 for(const [id,,,at] of poses){
  if(id==='lionfish')continue
  const w=id==='crab'?1.51:1.85
  for(let i=0;i<4;i++){
   const offset=.043*sin(i*7.41)
   k.box(at.x+offset,at.y-.056,at.z-.603+i*.288,w+offset,.112,.283,[.358,.243,.152],5)
   for(const side of [-1,1]){
    const x=at.x+side*w*.36,z=at.z-.603+i*.288
    k.rod(V(x,at.y-.011,z),V(x,at.y+.009,z),.023,[.166,.143,.107],11,.019,7)
   }
  }
  for(const sign of [-1,1])k.rod(V(at.x+sign*w*.36,at.y-.476,at.z-.56),V(at.x+sign*w*.36,at.y-.089,at.z+.18),.048,[.173,.153,.116],5)
 }
 const deck=k.material(deckLight,'',{},{
  toDeck:{value:frame.clone().invert()},
  crabBase:{value:poses[1][3]},lobsterBase:{value:poses[2][3]},
  crabGait:{value:walkCycle.crab},lobsterGait:{value:walkCycle.lobster}
 },'uniform mat4 toDeck;uniform vec3 crabBase,lobsterBase;uniform vec4 crabGait,lobsterGait;')
 k.flush(frame,true,deck)
 const tilt=new Quaternion().setFromRotationMatrix(frame),p=new Vector3()
 for(const [id,build,length,at,heading] of poses){
  build(k)
  const gait=walkCycle[id]
  const shader=gait?k.material(shellColor,shellMotion,{},{gait:{value:gait}},'uniform vec4 gait;','uniform vec4 gait;'):mat
  const o=k.flush(null,false,shader)
  const base=o.position.clone(),turn=o.quaternion.clone()
  const world=at.clone().applyMatrix4(frame).applyQuaternion(turn).add(base)
  const info={model:id,length,o,exhibit:true,world}
  residents.set(id,info)
  anim.push(time=>{
   if(!o.visible)return
   p.copy(at)
   let yaw=heading
   if(id==='lionfish'){
    p.x+=.487*sin(.395*time)
    p.y+=.188*sin(.84*time)
    p.z+=.261*cos(.395*time)
    yaw+=.32*cos(.395*time)
   }else p.x+=gait[0]*sin(gait[1]*time)
   o.position.copy(p.applyMatrix4(frame).applyQuaternion(turn)).add(base)
   o.quaternion.setFromAxisAngle(up,yaw)
   if(id!=='lionfish')o.quaternion.premultiply(tilt)
   o.quaternion.premultiply(turn)
  })
 }
}
