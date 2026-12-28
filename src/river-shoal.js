import {flow} from './habitat-motion.js'
import * as T from 'three'
import {anatomy,section} from './anatomy.js'
import {greenDiscus} from './river-discus.js'
export {discusCenter} from './river-discus.js'

const {PI,cos,sin,atan2,hypot,floor}=Math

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
 p.z+=.102*tail*tail*sin(phase+p.x*5.8);
 norm.x-=.34*tail*cos(phase+p.x*5.8)*norm.z;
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

// Elongated shoal sampled in arc length, height and distance from the
// centre of a bend. The same loose arrangement flows around each turn.
const school=[
 [-1.364,.754,.38],[1.626,.647,.381],[-1.562,1.037,.388],[-.866,.637,.497],
 [1.284,1.08,.455],[-.646,1.058,.482],[.687,.599,.429],[0,.842,.46],
 [.88,.973,.531],[.45,.806,.357],[1.145,.696,.488],[-.35,.661,.356],
 [-.925,.881,.438],[1.603,.914,.517],[.261,.66,.519],[.303,1.023,.52],
 [.598,1.095,.374],[-.155,1.092,.376]
]
function trajectory(i){
 const [station,depth,r]=school[i%school.length],phase=i*2.39996
 const span=3.777,half=2*span+PI*.43
 const offset=i<school.length?0:6.44
 return (time,out)=>{
  // The packs on opposite passes take turns surging. Keep each
  // tight formation together through the narrow return bend.
  time=flow(time,offset+17,.79)
  const now=.524*time+.143*sin(.928*time)+.022*sin(.791*time+phase)
  const compression=1.+.047*sin(.467*time+station)
  const at=now+station*compression+.048*sin(.423*time+3.7*depth)+offset
  const lap=floor((at+span)/half)
  const s=at-half*lap,dir=lap%2===0?1:-1
  const theta=Math.max(0,s-span)/.43
  const radius=r+.013*cos(1.136*time+phase)+.023*cos(.68*time+station*1.74)
  const y=depth+.012*sin(.81*time+phase)+.058*sin(.74*time+1.12*at)
  return out.set(dir*(Math.min(s,span)+radius*sin(theta)),y,-4.532+dir*radius*cos(theta))
 }
}
const leader=trajectory(7),tmp=new T.Vector3()
export function shoalCenter(time,out){return leader(time,tmp).toArray(out)}
function swim(o,i){
 const path=trajectory(i),phase=i*2.39996
 const dir=new T.Vector3(),before=new T.Vector3()
 return time=>{
  path(time,o.position)
  path(time-.184,before)
  path(time+.184,dir).sub(before)
  const yaw=atan2(-dir.z,dir.x)+.061*sin(4.69*time+phase)
  o.rotation.set(.101*sin(time*1.4+phase),yaw,.575*atan2(dir.y,hypot(dir.x,dir.z)),'YZX')
 }
}

// Keep a transform for each animal so the visitor's nearby label and
// individual ID picks refer to the exact same pose. IDs for the annex
// follow resident insertion order, unlike the offshore dynamic batches.
function shoalBatch({k,group,material,motion,residents},model,skin,deform,shape,lead=0){
 const key=k.V(-.53,.81,-.31),direction=key.clone()
 const varying='varying float variation;'
 const shader=material(skin,`
   objectKey=pickKey+float(gl_InstanceID);
   float fishLength=length(modelMatrix[0].xyz)*length(instanceMatrix[0].xyz);
   variation=fract(fishLength*158.58);
   ${deform}
   p=(instanceMatrix*vec4(p,1.)).xyz;
   norm=mat3(instanceMatrix)*norm;
 `,{},{riverKey:{value:direction}},'uniform vec3 riverKey;'+varying,varying)
 shape(k)
 const sample=k.flush(null,false,shader)
 sample.removeFromParent()
 motion.push(()=>direction.copy(key).transformDirection(group.matrixWorld))
 return (lengths,move,first=0)=>{
  const batch=new T.InstancedMesh(sample.geometry,shader,lengths.length)
  batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const inv=new T.Matrix4(),local=new T.Matrix4()
  const school=lengths.map((length,i)=>{
   const o=i?new T.Object3D():batch
   group.add(o)
   o.scale.setScalar(length)
   residents.push({o,model,length,batch,featured:first+i===lead})
   return {o,swim:move(o,i+first)}
  })
  function update(time){
   // The first animal is also the anchor of its group. A single bounded
   // sphere lets Three cull the whole shoal even on a tight close-up.
   let span=0
   for(let i=0;i<school.length;i++){
    const {o,swim}=school[i]
    swim(time)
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
 band(school.map((_,i)=>.251+.023*sin(5.23*i+.61)),swim)
 band(school.map((_,i)=>.207+.018*sin(3.83*i+.72)),swim,school.length)
 greenDiscus(context,shoalBatch)
}
