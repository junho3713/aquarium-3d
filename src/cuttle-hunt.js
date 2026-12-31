import {Euler,Quaternion,Vector3} from 'three'
import {lureShrimp,shrimpPaddling} from './lure-shrimp.js'

const {sin,cos,floor,min,max,abs,PI}=Math
const contact=5.36,period=32
export const strikeLead=4.85
const age=t=>t-contact-period*floor((t-contact)/period+.5)
function step(a,b,t){
 const u=min(1,max(0,(t-a)/(b-a)))
 return u*u*(3-2*u)
}
const beat=(a,b,c,t)=>step(a,b,t)*(1-step(b,c,t))

// The ordinary exhibit runs in real time. For a single close-up, ramp
// down to one fifth speed and then back up without discontinuous motion.
// Integrate a smoothstep velocity so a photo seek needs no previous frame.
function slow(delta){
 const a=abs(delta),d=delta<0?.83:2.05
 const u=min(1,max(0,(a-d)/.76))
 return Math.sign(delta)*(.2*a+.8*(.76*u*u*u*(1-.5*u)+max(0,a-d-.76)))
}

export function changingSkin(t,out=new Float64Array(7)){
 const a=t*PI/16,near=.5+.5*sin(a),u=age(t)
 const eye=beat(-3.24,-1.26,.03,u),dart=beat(-.25,.06,.84,u)
 // Stalk through the centre of the channel. This leaves room in front
 // of the animal for the shrimp, also in the top and diagonal views.
 const hunt=step(-6.3,-2.04,u)*(1-step(.98,5.6,u))
 // Ease the mantle to a hover before the short forward thrust. The arms
 // take the shrimp in while the mantle rocks back and resumes its pass.
 out[0]=.352*sin(a-.65)-.037*eye+.019*dart-.133*hunt
 out[1]=.345+.137*near+.024*cos(2*a-.65)+.004*sin(7*a)-.013*eye-.004*dart
 out[2]=-.522+.241*near+.019*cos(2*a)-.024*eye+.008*dart-.122*hunt
 out[3]=-.137-.206*sin(a+.22)+.052*cos(2*a)+.19*eye
 out[4]=.053*sin(a+1.4)-.031*cos(3*a)-.123*eye-.052*dart
 out[5]=step(.19,.82,1-near)+.34*beat(.014,.55,2.59,u)
 out[6]=step(.65,.97,cos(a-.957))*(1-step(-.21,1.18,u))
 return out
}

export class CuttleHunt{
 constructor(){
  this.replay=null
  this.offset=0
  this.pose=new Float64Array(7)
  this.origin=new Vector3()
  this.body=new Quaternion()
  this.food=new Vector3()
  this.turn=new Quaternion()
  this.angles=new Euler(0,0,0,'YZX')
  this.time={value:0}
  this.kick={value:0}
  this.last=NaN
 }
 cue(t,paused){this.replay=t+(paused?0:strikeLead)}
 snapshot(t){
  return this.replay===null?{phase:t+this.offset}:{strike:t-this.replay}
 }
 restore(t,frame){
  if(Number.isFinite(frame?.strike)&&abs(frame.strike)<1e9)this.replay=t-frame.strike
  else if(Number.isFinite(frame?.phase)&&abs(frame.phase)<1e9){
   this.replay=null
   this.offset=frame.phase-t
  }
 }
 sample(t){
  t=this.replay===null?t+this.offset:contact+slow(t-this.replay)
  if(this.last===t)return this
  this.time.value=this.last=t
  const u=age(t),p=changingSkin(t,this.pose)
  this.origin.fromArray(p)
  this.body.setFromEuler(this.angles.set(.038*sin(.65*t),p[3],p[4]))
  this.gather=step(-1.27,-.18,u)*(1-step(.315,.799,u))
  this.reach=step(-.142,0,u)*(1-step(.037,.422,u))
  this.detail=step(-2.89,-.341,u)*(1-step(.865,2.69,u))
  this.size=.454*step(-8.2,-7.31,u)*(1-step(.63,1.09,u))
  this.kick.value=.46*beat(-2.73,-2.52,-2.16,u)+.92*beat(-.061,.071,.295,u)+.6*step(.29,.65,u)
  if(!this.size)return this

  // Leave cover, climb in two short bursts and pause in the water.
  // Match both position and velocity to the paired clubs at contact.
  const close=step(-1.49,0,u),turn=step(.09,.46,u)
  const target=u<0?1:this.reach
  this.food.set(.161+.246*target-.046*step(.465,.95,u),-.011-.019*target,0)
   .applyQuaternion(this.body).add(this.origin)
  if(close<1){
   const rise=step(-8,-2.23,u),swim=step(-5.38,-.56,u)
   const lift=beat(-2.59,-2.11,-1.28,u)
   const x=.532+.086*sin(rise*PI)-.161*swim+.008*sin(3.71*u)+.035*lift
   const y=.147+.21*rise+.091*swim+.014*sin(3.2*u)+.027*lift
   const z=-.577+.169*rise+.096*swim+.032*cos(1.62*u)
   this.food.x+=(x-this.food.x)*(1-close)
   this.food.y+=(y-this.food.y)*(1-close)
   this.food.z+=(z-this.food.z)*(1-close)
  }
  this.turn.setFromEuler(this.angles.set(.15*sin(4.79*u)+.37*this.kick.value,
   PI+.16-.212*(1-close)*cos(1.7*u)-1.55*turn,.092+.16*sin(1.56*u)-.26*this.kick.value))
  this.turn.premultiply(this.body)
  return this
 }
 // Follow the animal, not the tips. Hold the view steady through the
 // fastest part of the extension. In the regular view keep the tail.
 frame(out,detail){
  const d=this.detail
  return out.set(d*(detail?.231:.107),-.009*d,0).applyQuaternion(this.body).add(this.origin)
 }
}

// Reuse the articulated abdomen, swimmerets and antennae. Under shallow
// water lighting, alternating translucent plates replace the deep red coat.
const pigment=`
 float part=U.x;
 vec3 key=normalize(vec3(-.34,.82,.47));
 float gloss=pow(sat(dot(key,reflect(rd,norm))),32.);
 float fresnel=pow(sat(1.+dot(rd,norm)),2.);
 float dust=n(1342.*L.xy+417.*L.z);
 vec3 chalk=vec3(.984,.907,.696),rose=vec3(.94,.233,.074);
 float light=.59+.41*top+.18*fresnel;
 if(part==0.){
  float shell=abs(fract(B.x+.5)-.5);
  float band=1.-smoothstep(.131,.303,shell+.08*(dust-.5));
  float seam=1.-smoothstep(.013,.129,shell);
  float head=1.-smoothstep(3.44,3.73,B.x);
  float stripe=1.-smoothstep(.06,.31,abs(B.y+.06+.24*sin(L.x*71.)));
  vec3 glass=mix(vec3(.788,.542,.332),vec3(.933,.762,.583),dust);
  col=mix(glass,rose,mix(band,.63,head));
  col=mix(col,chalk,.69*seam+.29*stripe+.22*fresnel);
  col*=.72+.38*dust+.16*step(.73,B.y);
  alpha=.67+.18*band+.12*head;
 }else if(part==2.){
  col=vec3(.018,.019,.017)+.083*fresnel;
  gloss*=1.47;
 }else if(part==6.){
  col=mix(rose,chalk,.29+.31*dust+.33*smoothstep(.68,.98,B.x));
  alpha=.81;
 }else{
  float band=.5+.5*sin(B.x*(part==3.?61.:23.));
  col=mix(chalk,rose,.28+.54*band);
  alpha=part==5.?.66:.9;
 }
 col=col*light+vec3(.944,.972,.952)*(.51*gloss+.089*fresnel);
`
export function addHunt({k,material,motion},hunt,o,shadow){
 const m=o.material.uniforms
 m.t=hunt.time
 lureShrimp(k)
 const shell=material(pigment,shrimpPaddling,{transparent:true,forceSinglePass:true},
  {kick:hunt.kick,t:hunt.time},'','uniform float kick;')
 const shrimp=k.flush(null,false,shell)
 shrimp.name='Broadclub reef shrimp'
 shrimp.renderOrder=1
 shrimp.geometry.computeBoundingSphere()
 shrimp.geometry.boundingSphere.radius+=.039
 // Prepare the material with the rest of this window. Skip the draw
 // once the prey is out of sight for the remainder of the circuit.
 let primed=false
 shrimp.onAfterRender=()=>{primed=true}
 motion.push(t=>{
  hunt.sample(t)
  o.position.copy(hunt.origin)
  o.quaternion.copy(hunt.body)
  const [x,y,z,angle,,dark,wave]=hunt.pose
  m.display.value=dark
  m.pulse.value=wave
  m.reach.value=hunt.reach
  m.gather.value=hunt.gather
  shadow.set(x-.036+.083*y,z+.11*y,angle,.64-.51*y)
  shrimp.visible=!primed||hunt.size>.0001
  if(!shrimp.visible)return
  shrimp.position.copy(hunt.food)
  shrimp.quaternion.copy(hunt.turn)
  shrimp.scale.setScalar(hunt.size)
 })
}
