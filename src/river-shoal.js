import {finDrive} from './swim-rhythm.js'
import {shoalTime} from './habitat-motion.js'
import * as T from 'three'
import {anatomy,section} from './anatomy.js'
import {greenDiscus} from './river-discus.js'
export {discusCenter} from './river-discus.js'

const {PI,cos,sin,floor}=Math

// Pygocentrus nattereri. A steep forehead and projecting lower jaw,
// broad red breast and a tiny adipose fin ahead of the forked tail.
function redbelly(k){
 const {add,grid,V}=k,{surface}=anatomy(k)
 const body=[
  [.498,.024,.016,.002],[.474,.04,-.061,.043],[.419,.063,-.117,.069],
  [.366,.134,-.161,.082],[.274,.207,-.207,.092],[.15,.242,-.225,.106],
  [.013,.241,-.206,.098],[-.11,.188,-.156,.079],[-.212,.119,-.092,.055],
  [-.278,.077,-.057,.034],[-.332,.058,-.041,.021],[-.392,.025,-.013,.004]
 ]
 surface(32,16,(u,a)=>{
  const [x,hi,lo,w]=section(body,u),q=cos(a)
  const jaw=x>.414?Math.max(0,q)*.034:0
  return V(x-jaw,lo+.5*(hi-lo)*(1+q),w*sin(a))
 },(_x,_y,_z,i)=>[cos(floor(i/33)*PI/8),0,0],0)
 function fin(rows,n,side=1){
  add(grid(n,3,(u,v)=>{
   const [x,y,z,a,b,d]=section(rows,u)
   return V(x+v*(a-x),y+(b-y)*v,side*(z+v*(d-z)+.008*sin(v*PI)))
  }),(_x,_y,_z,i)=>[(i%(n+1))/n,floor(i/(n+1))/3,0],1)
 }
 for(const side of [-1,1]){
  // Eye colour and the moving glint are shaded on a convex cornea.
  const g=new T.SphereGeometry(1,10,6).scale(.037,.038,.019)
  g.translate(.342,.059,.077*side)
  add(g,(x,y)=>[(x-.342)/.037,(y-.059)/.038,0],2)
  fin([[.202,-.078,.092,.083,-.117,.153],[.155,-.078,.094,-.006,-.154,.146],
   [.112,-.091,.073,.017,-.176,.101]],9,side)
  fin([[.134,-.193,.028,.054,-.267,.057],[.053,-.176,.036,.017,-.236,.054]],5,side)
 }
 fin([[.11,.215,0,.041,.311,0],[.07,.217,0,-.031,.307,0],[-.045,.202,0,-.135,.216,0],
  [-.092,.175,0,-.116,.193,0]],14)
 fin([[-.212,.099,0,-.261,.136,0],[-.272,.066,0,-.294,.089,0]],5)
 fin([[.019,-.185,0,-.039,-.248,0],[-.072,-.148,0,-.129,-.224,0],
  [-.157,-.106,0,-.226,-.14,0],[-.241,-.048,0,-.286,-.069,0]],15)
 fin([[-.301,.047,0,-.458,.143,0],[-.339,.036,0,-.491,.132,0],
  [-.356,.014,0,-.438,.013,0],[-.346,-.023,0,-.498,-.109,0],
  [-.313,-.031,0,-.464,-.121,0]],19)
}
const motionShader=`
 float phase=t*(8.91+1.66*variation)+fishLength*411.;
 float tail=smoothstep(-.28,.49,-p.x);
 p.z+=power*.102*tail*tail*sin(phase+p.x*5.8);
 norm.x-=power*.34*tail*cos(phase+p.x*5.8)*norm.z;
`
const silver=`
 float part=floor(U.x+.5);
 float red=1.-smoothstep(-.193,-.056,L.y-.088*L.x+.054*(variation-.5));
 float grit=n(L.xy*149.+variation*26.);
 float shine=pow(sat(dot(reflect(rd,norm),riverKey)),13.);
 if(part==0.){
  float light=smoothstep(-.224,.461,B.x);
  vec3 tin=mix(vec3(.873,.815,.694),vec3(.16,.196,.151),light);
  float scales=n(L.xy*vec2(52.,61.)+variation*113.);
  float fleck=smoothstep(.654,.854,scales)*smoothstep(-.23,.212,B.x+.32);
  float cheek=L.x-.225+.81*L.y*L.y+.063*L.y;
  col=mix(tin,vec3(.936,.157,.037),red*smoothstep(-.29,.139,L.x)*.983);
  col*=.77+.249*scales+.181*grit;
  col*=1.-.463*exp(-abs(cheek)*142.);
  col+=vec3(.644,.734,.604)*fleck*(.368+.736*shine);
  col*=vec3(.84+.29*variation,.951+.085*variation,1.094-.148*variation);
  float lip=abs(L.y-.015+.397*(.466-L.x));
  col*=1.-.82*(1.-smoothstep(.004,.012,lip))*smoothstep(.379,.423,L.x);
 }else if(part==1.){
  float spine=.5+.5*cos(56.55*B.x);
  col=mix(vec3(.212,.231,.166),vec3(.831,.145,.043),red*smoothstep(-.23,.061,L.x));
  col*=.81+.36*spine;
  col*=1.-.59*smoothstep(.5,.727,B.y)*smoothstep(.31,.42,-L.x);
 }else{
  float r=length(B.xy);
  float iris=smoothstep(.433,.614,r)*(1.-smoothstep(.71,.962,r));
  col=vec3(.012,.014,.011)+vec3(.931,.293,.044)*iris;
 }
 float glint=pow(sat(reflect(rd,norm).y),12.);
 col*=vec3(.566,.598,.492)+.396*sat(dot(norm,riverKey))+.233*top+.279*caustic(P,2.);
 col+=vec3(.909,.939,.853)*(.236*shine+.218*glint);
 col=mix(col,vec3(.123,.218,.139),.126+.09*smoothstep(4.,12.,d));
`

// The two schools leave opposite root beds at different times. Fan the
// ranks out along the bottom, under the arapaima and behind the discus.
const stations=[
 -1.32,-.812,-.11,.58,1.11,
 -1.69,-1.12,-.553,.01,.49,1.034,1.54,
 -1.45,-.78,-.3,.32,.881,1.36
]
const pack=stations.length
// Each bend has an independent position and a shared tangent on both
// sides. Some return runs turn in midwater. Others reach the roots,
// pause to feed, then double back past the previous crossing.
function refuge(i,seed){
 const pick=sin(i*2.13+seed+1.25*cos(i*.713+seed))
 return i%2?1.455+.06*pick:pick<-.51?-.62+.28*pick:-1.46-.08*pick
}
function crossRun(out,angle,seed,bank){
 const i=floor(angle/PI),f=angle-i*PI
 const s=sin(f),c=cos(f),mix=.5-.5*c
 const a=refuge(i,seed),b=refuge(i+1,seed)
 const start=.353*sin(2.4*i+seed),end=.353*sin(2.4*(i+1)+seed)
 const left=sin(i*2.267+seed)>0?.71:-.71
 const right=sin((i+1)*2.267+seed)>0?-.71:.71
 const curve=left+(right-left)*mix
 out.x=a+(b-a)*mix
 out.z=start+(end-start)*mix+curve*s
 return Math.atan2(-.5*(b-a)*s,bank*(.5*s*(end-start+(right-left)*s)+curve*c))
}
function trajectory(i){
 const j=i%pack,bank=i<pack?1:-1
 const row=j<5?0:j<12?1:2,seed=i*2.39996
 const station=stations[j]
 const lead=bank>0?25:17
 return (time,out,pose)=>{
  const t=shoalTime(time,lead,station*.53,lead)
  const beat=t*(bank>0?.196:.167)+(bank>0?2.33:.37)
  const stroke=beat+.43*sin(.829*beat+lead)
  const a=stroke-.218*sin(2*stroke)+.043*sin(.44*t+lead)
  // Use the long axis of each feeding run for depth. The short axis
  // chooses a different side of the clearing to turn through each time.
  const yaw=crossRun(out,a,lead,bank)
  const wave=.46*t+seed
  const x=bank*(2.89+station+out.z+.055*sin(wave)+.083*sin(.34*t+row*1.47))
  const z=-2.89+out.x-.346*(row-1)+.056*sin(.352*t+station)+.012*sin(wave)
  // The ranks spread vertically in the cover of the roots, then tuck
  // below the giants again as they cross the clearing.
  const lift=(.14+.128*row)*T.MathUtils.smoothstep(-z,3.93,4.75)
  const y=.59+.027*row+.021*cos(.69*t+seed)+.058*sin(.61*t+seed*1.6)+lift
  if(pose){
   // Lead into the root bed with the snout, then level at the turn.
   const slope=(z+3.93)/.82
   const ascent=slope<0&&slope> -1?(.14+.128*row)*(-slope)*(1+slope)*3.4:0
   const pitch=.074*cos(.61*t+seed*1.6)+ascent*sin(yaw)
   pose.set(.075*sin(.87*t+seed),yaw+.081*sin(wave)+.021*sin(2.7*t+seed),pitch,'YZX')
  }
  return out.set(x,y,z)
 }
}
const leader=trajectory(7),tmp=new T.Vector3()
export function shoalCenter(time,out,life){
 return (life?life.shoal('piranha',7,time,tmp,null,leader):leader(time,tmp)).toArray(out)
}
function swim(o,i,life){
 const path=trajectory(i)
 return time=>life?life.shoal('piranha',i,time,o.position,o.rotation,path):path(time,o.position,o.rotation)
}

// Keep a transform for each animal so the visitor's nearby label and
// individual ID picks refer to the exact same pose. IDs for the annex
// follow resident insertion order, unlike the offshore dynamic batches.
function shoalBatch({k,group,material,motion,residents,life},model,skin,deform,shape,lead=0){
 const key=k.V(-.53,.81,-.31),direction=key.clone()
 const varying='varying float variation;'
 const shader=()=>material(skin,`
   objectKey=pickKey+float(gl_InstanceID);
   float fishLength=length(modelMatrix[0].xyz)*length(instanceMatrix[0].xyz);
   variation=fract(fishLength*158.58);
   float power=finDrive[gl_InstanceID];
   p.z*=1.+.024*sin(4.21*t+13.*variation)*exp(-pow(abs(28.*(p.x-.266)),2.));
   ${deform}
   p=(instanceMatrix*vec4(p,1.)).xyz;
   norm=mat3(instanceMatrix)*norm;
 `,{},{riverKey:{value:direction},finDrive:{value:new Float32Array(pack)}},
  'uniform vec3 riverKey;'+varying,varying+'uniform float finDrive['+pack+'];')
 shape(k)
 const sample=k.flush(null,false,shader())
 sample.removeFromParent()
 motion.push(()=>direction.copy(key).transformDirection(group.matrixWorld))
 return (lengths,move,first=0)=>{
  const batch=new T.InstancedMesh(sample.geometry,first?shader():sample.material,lengths.length)
  batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const inv=new T.Matrix4(),local=new T.Matrix4()
  const school=lengths.map((length,i)=>{
   const o=i?new T.Object3D():batch
   group.add(o)
   o.scale.setScalar(length)
   const entry={o,model,length,batch,featured:first+i===lead}
   residents.push(entry)
   return {o,swim:move(o,i+first,life,entry)}
  })
  function update(time){
   // The first animal is also the anchor of its group. A single bounded
   // sphere lets Three cull the whole shoal even on a tight close-up.
   let span=0
   for(let i=0;i<school.length;i++){
    const {o,swim}=school[i]
    swim(time)
    batch.material.uniforms.finDrive.value[i]=finDrive(o,time,lengths[i])
    o.updateMatrix()
    if(!i)inv.copy(o.matrix).invert()
    batch.setMatrixAt(i,local.multiplyMatrices(inv,o.matrix))
    span=Math.max(span,o.position.distanceTo(batch.position)+.66*lengths[i])
   }
   batch.boundingSphere.radius=span/lengths[0]
   batch.instanceMatrix.needsUpdate=true
  }
  batch.boundingSphere=new T.Sphere()
  update(0)
  motion.push(update)
 }
}

export function buildShoal(context){
 const band=shoalBatch(context,'piranha',silver,motionShader,redbelly,7)
 band(Array.from({length:pack},(_,i)=>.251+.023*sin(5.23*i+.61)),swim)
 band(Array.from({length:pack},(_,i)=>.207+.018*sin(3.83*i+.72)),swim,pack)
 greenDiscus(context,shoalBatch)
}
