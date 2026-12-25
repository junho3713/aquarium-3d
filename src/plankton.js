import * as T from 'three'

// The silversides and their disturbed water use the same current.
export const current=`
 vec3 silverPosition(float u,float t,out vec3 f){
  float seed=u*813.;
  float a=.422*t+2.09*(u-.5)+.068*sin(t*.51+seed)+.26*sin(.435*t+u*4.4);
  float shoal=.46+.54*sin(3.14159*u);
  float width=1.47+.29*sin(seed*2.76)*shoal;
  float reach=2.64+.328*sin(seed*.87+.29*t);
  f=normalize(vec3(width*cos(a),-.84*sin(a)+1.12*cos(2.*a+.532*t),-reach*sin(a)));
  return vec3(width*sin(a)-.19,-3.23+.846*cos(a)+.51*sin(2.*a+.532*t)
   +shoal*(.374*sin(seed)+.24*cos(3.147*seed)+.19*sin(seed+.68*t)),-10.31+reach*cos(a));
 }
`
const fragmentShader=`
 varying float strength;
 void main(){
  vec2 d=gl_PointCoord-.5;
  float r=max(0.,1.-4.*dot(d,d));
  float soft=r*r*r;
  gl_FragColor=vec4(vec3(.094,.77,1.)+vec3(.37,.19,.13)*soft,strength*soft);
 }`
function lights(uniforms,motion){
 return new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`
   uniform float t,scale;
   uniform vec2 mood;
   varying float strength;
   attribute vec3 phase;
   ${motion}
   void main(){
    vec3 p=position;
    float age=drift(p);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    float size=phase.y;
    gl_PointSize=clamp(size*scale*projectionMatrix[1][1]/max(.7,-mv.z),1.,53.);
    strength=mood.y*max(0.,1.-age)*(.72+.28*sin(t*5.+phase.z))*(size>70.?.31:1.27);
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader})
}
export function canyonGlow(school,seeds,k){
 const geo=new T.BufferGeometry(),p=[],ph=[]
 for(const u of seeds)for(let j=0;j<13;j++){
  p.push(u,k.rnd(),.38+k.rnd()*.9)
  ph.push(k.roll(0,6.28),j===0?146:k.roll(15,48),k.roll(0,90))
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
 geo.setAttribute('phase',new T.Float32BufferAttribute(ph,3))
 geo.boundingSphere=school.geometry.boundingSphere.clone()
 const mat=lights(school.material.uniforms,current+`
  float drift(inout vec3 p){
   float age=fract(p.y+t*.81);
   vec3 f;
   vec3 center=silverPosition(p.x,t-1.21*age,f);
   p=center-f*.128+(.023+.19*age)*p.z*vec3(cos(phase.x),sin(phase.x),sin(phase.z));
   return age;
  }`)
 mat.uniforms.scale=k.scale
 const glow=new T.Points(geo,mat)
 school.add(glow)
 return glow
}

// Stamp a small set of actual post-avoidance tail positions at 15 Hz.
// Ring slots have a fixed lifetime. No per-fish particle objects, pairing,
// history shifts or CPU work for individual particles between stamps.
export function plankton(scene,swimmers,uniforms,scale,school){
 const steps=20,perStep=144,count=steps*perStep
 const geo=new T.BufferGeometry()
 const coords=new T.BufferAttribute(new Float32Array(3*count),3).setUsage(T.DynamicDrawUsage)
 const phases=new T.BufferAttribute(new Float32Array(3*count),3).setUsage(T.DynamicDrawUsage)
 for(let i=0;i<count;i++)phases.setXYZ(i,-99,i%8===0?128:16+i%22,i*1.718)
 geo.setAttribute('position',coords)
 geo.setAttribute('phase',phases)
 const mat=lights({...uniforms,scale},`
  float drift(inout vec3 p){
   float age=(t-phase.x)*.8;
   p.y+=age*.089;
   p.x+=age*.092*sin(phase.z);
   return age<0.?2.:age;
  }`)
 const wake=new T.Points(geo,mat)
 wake.frustumCulled=false
 scene.add(wake)
 const tip=new T.Vector3()
 let last=-Infinity
 return time=>{
  const lit=uniforms.mood.value.y>.005
  wake.visible=lit
  school.visible=lit
  if(!lit)return
  const stamp=Math.floor(time*15)
  if(stamp===last)return
  if(stamp<last){
   for(let i=0;i<count;i++)phases.setX(i,-99)
   phases.clearUpdateRanges()
   phases.addUpdateRange(0,count*3)
  }
  last=stamp
  const base=(stamp%steps)*perStep,end=base+perStep
  let i=base
  for(const {o,length} of swimmers){
   if(!o.visible)continue
   tip.set(-.41,0,0)
   o.userData.course?.deform(tip)
   tip.multiplyScalar(o.userData.course?o.scale.x:length).applyQuaternion(o.quaternion).add(o.position)
   const r=Math.min(.69,.078*length+.042)
   for(let j=0;j<7&&i<end;j++,i++){
    const a=i*2.4+stamp*.29
    coords.setXYZ(i,tip.x+r*Math.sin(a),tip.y+r*Math.sin(3.4*a),tip.z+r*Math.cos(a))
    phases.setX(i,time)
   }
   if(i===end)break
  }
  if(i>base)for(const attr of [coords,phases]){
   attr.addUpdateRange(3*base,3*(i-base))
   attr.needsUpdate=true
  }
 }
}
