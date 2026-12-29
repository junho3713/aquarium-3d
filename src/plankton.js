import * as T from 'three'

// A turn travels from the first row to the last. Resolve the tangent of
// the moving path, including the rise of the whole shoal. The luminous
// plankton samples precisely this path a little earlier, behind each tail.
export const current=`
 vec3 silverPosition(float u,vec2 lane,float t,out vec3 f){
  float phase=.56*t+u*3.1;
  float a=.412*t+2.85*(u-.5)+.154*sin(phase);
  float speed=.412+.08624*cos(phase);
  float wave=2.*a+.33*t;
  float lift=.71*t+u*813.;
  float x=1.34+lane.x,z=2.55+lane.x;
  float dh=-.732*sin(a)*speed+.36*cos(wave)*(2.*speed+.33)+.02272*cos(lift);
  f=normalize(vec3(x*cos(a)*speed,dh,-z*sin(a)*speed));
  return vec3(x*sin(a)-.18,-2.98+.732*cos(a)+.36*sin(wave)+lane.y+.032*sin(lift),-10.31+z*cos(a));
 }
`
const fragmentShader=`
 varying float strength;
 varying float halo;
 void main(){
  vec2 d=gl_PointCoord-.5;
  float r=max(0.,1.-4.*dot(d,d));
  float soft=r*r*r;
  float core=soft*soft*soft;
  vec3 tint=mix(vec3(.051,.39,.95),vec3(.141,.92,1.),halo);
  gl_FragColor=vec4(tint+.28*core,strength*(.27*soft+.73*core));
 }`
function lights(uniforms,motion){
 return new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`
   uniform float t,scale;
   uniform vec2 mood;
   varying float strength;
   varying float halo;
   attribute vec3 phase;
   ${motion}
   void main(){
    vec3 p=position;
    float age=drift(p);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    float size=phase.y;
    float px=size*scale*projectionMatrix[1][1]/max(.7,-mv.z);
    halo=.52+.48*sin(2.36*phase.z);
    bool diffuse=size>58.;
    gl_PointSize=clamp(px,1.,diffuse?61.:17.);
    float pulse=.73+.27*sin(t*5.4+phase.z+4.*age);
    strength=mood.y*smoothstep(0.,.085,age)*(1.-smoothstep(.1,1.,age))*
     pulse*(diffuse?.142:.957)*min(1.,px*.62);
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader})
}
export function canyonGlow(school,seeds,k){
 const geo=new T.BufferGeometry(),p=[],ph=[],lanes=[]
 for(const [u,offset,lift,length] of seeds)for(let j=0;j<13;j++){
  lanes.push(offset,lift,length)
  p.push(u,k.rnd(),.38+k.rnd()*.9)
  ph.push(k.roll(0,6.28),j===0?112:k.roll(8,29),k.roll(0,90))
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geo.setAttribute('phase',new T.Float32BufferAttribute(ph,3))
 geo.setAttribute('lane',new T.Float32BufferAttribute(lanes,3))
 geo.boundingSphere=school.geometry.boundingSphere.clone()
 const mat=lights(school.material.uniforms,current+`
  attribute vec3 lane;
  float drift(inout vec3 p){
   float age=fract(p.y+t*.81);
   vec3 f;
   vec3 center=silverPosition(p.x,lane.xy,t-age/.81,f);
   p=center-f*(.464*lane.z)+(.023+.19*age)*p.z*vec3(cos(phase.x),sin(phase.x),sin(phase.z));
   return age;
  }`)
 mat.uniforms.scale=k.scale
 const glow=new T.Points(geo,mat)
 school.add(glow)
 return glow
}

// Reuse the collision solver's already skinned, world-oriented probes.
// Rays disturb water at both wingtips. Whales and fish do so at opposite
// ends of a horizontal or vertical tail, even while banking or turning.
function source({body,o,length},side){
 const wing=body?.kind==='ray'||body?.kind==='turtle'
 const vertical=['shark','mega','whaleshark','mosa','tuna','marlin'].includes(body?.kind)
 let probe,best=-Infinity
 if(body)for(const ball of body.balls){
  const {x,y,z}=ball.local
  const score=wing?side*z-.054*x:side*(vertical?y:z)-x
  if(score>best){probe=ball;best=score}
 }
 return {probe,o,side,last:-Infinity,tip:new T.Vector3(),travel:new T.Vector3(),
  radius:Math.min(.35,.022+length*(wing?.021:.032))}
}

// A 15 Hz ring buffer with two persistent sources per animal. Interpolate
// the stroke between samples, then let the shader spread each pocket of
// light. Long gaps and teleporting between viewpoints never draw a streak.
export function plankton(scene,swimmers,uniforms,scale,school){
 const sources=swimmers.flatMap(s=>[source(s,-1),source(s,1)])
 const steps=21,burst=10,perStep=sources.length*burst,count=steps*perStep
 const geo=new T.BufferGeometry()
 const coords=new T.BufferAttribute(new Float32Array(3*count),3).setUsage(T.DynamicDrawUsage)
 const phases=new T.BufferAttribute(new Float32Array(3*count),3).setUsage(T.DynamicDrawUsage)
 const spread=new T.BufferAttribute(new Float32Array(3*count),3)
 for(let i=0;i<count;i++){
  const j=i%burst,tip=sources[Math.floor(i/burst)%sources.length]
  const seed=65536*Math.sin(31.14+i*.72817),u=seed-Math.floor(seed)
  const theta=2.4*j+6.28*u
  const r=tip.radius*(.25+1.48*u)
  spread.setXYZ(i,r*Math.cos(theta),r*Math.sin(theta),r*tip.side)
  phases.setXYZ(i,-99,j===0?107+56*u:6+19*u*u,i*1.717)
 }
 geo.setAttribute('position',coords)
 geo.setAttribute('phase',phases)
 geo.setAttribute('spread',spread)
 const mat=lights({...uniforms,scale},`
  attribute vec3 spread;
  float drift(inout vec3 p){
   float age=(t-phase.x)*.772;
   if(age<0.||age>1.){p=cameraPosition;return 2.;}
   float spin=2.57*age*sign(spread.z);
   vec2 curl=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*spread.xy;
   p.xy+=curl*(.48+1.12*age);
   p.z+=spread.z*(.59+age)*cos(phase.z+.86*spin);
   p.y+=age*(.056+.094*sin(phase.z));
   return age;
  }`)
 const wake=new T.Points(geo,mat)
 wake.frustumCulled=false
 scene.add(wake)
 const at=new T.Vector3()
 let last=-Infinity
 return time=>{
  const lit=uniforms.mood.value.y>.005
  wake.visible=school.visible=lit
  if(!lit)return
  const stamp=Math.floor(time*15)
  if(stamp===last)return
  if(stamp<last){
   for(let i=0;i<count;i++)phases.setX(i,-99)
   for(const s of sources)s.last=-Infinity
   phases.clearUpdateRanges()
   phases.addUpdateRange(0,count*3)
   phases.needsUpdate=true
  }
  last=stamp
  const base=(stamp%steps)*perStep
  let i=base,visible=false
  for(const s of sources){
   if(!s.o.visible){i+=burst;continue}
   visible=true
   at.copy(s.o.position)
   if(s.probe)at.add(s.probe.offset)
   const dt=time-s.last
   s.travel.subVectors(at,s.tip)
   if(dt>.16||s.travel.lengthSq()>.81)s.travel.set(0,0,0)
   for(let j=0;j<burst;j++,i++){
    const u=(j+.5)/burst
    coords.setXYZ(i,at.x-u*s.travel.x,at.y-u*s.travel.y,at.z-u*s.travel.z)
    phases.setX(i,time-Math.min(.067,dt)*u)
   }
   s.tip.copy(at);s.last=time
  }
  if(visible)for(const attr of [coords,phases]){
   attr.addUpdateRange(3*base,3*(i-base))
   attr.needsUpdate=true
  }
 }
}
