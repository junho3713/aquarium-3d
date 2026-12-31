import {Float32BufferAttribute,InstancedBufferAttribute,InstancedBufferGeometry,Mesh,ShaderMaterial,Sphere,Vector3} from 'three'

// Two fans of sediment swept out around the leading edge of the disc.
// Keep their lobes uneven but repeatable when restoring a photograph.
function sediment(){
 const geometry=new InstancedBufferGeometry()
 geometry.setAttribute('position',new Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3))
 geometry.setIndex([0,1,2,0,2,3])
 let seed=7581
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const loft=[],flight=[]
 // Draw the soft suspension first, then the larger individual grains.
 for(const fine of [true,false])for(const side of [-1,1])for(let l=0;l<6;l++){
  const arc=(l+.5)/6
  const phase=3.67*l+side*1.87
  const crest=.205+.049*Math.cos(phase)
  const start=.315*arc+.042*Math.sin(phase)
  for(let i=0;i<(fine?7:48);i++){
   const along=arc+.197*(random()-.5)
   const x=.266-.516*along*along+.111*(random()-.5)
   const z=side*(.311+.225*along+.107*(random()-.5))
   const quality=random()
   const y=crest*(.721+.476*random())*(fine?1:.835-.317*quality)
   const radius=fine?-(.047+.043*quality):.0011+.0027*quality*quality
   const duration=fine?2.62+.73*random():1.22+.984*random()-.33*quality
   loft.push(x,y,z)
   flight.push(Math.max(0,start+.183*random()),duration,radius,phase+2.31*random())
  }
 }
 geometry.setAttribute('loft',new InstancedBufferAttribute(new Float32Array(loft),3))
 geometry.setAttribute('flight',new InstancedBufferAttribute(new Float32Array(flight),4))
 geometry.instanceCount=loft.length/3
 geometry.boundingSphere=new Sphere(new Vector3(0,.127,0),.87)
 return geometry
}

const varying=`
 varying vec2 rim;
 varying vec4 pigment;
 varying float powder;
`
const vertexShader=varying+`
 attribute vec3 loft;
 attribute vec4 flight;
 uniform float age;
 void main(){
  float t=age-flight.x;
  float u=t/flight.y;
  rim=position.xy;
  powder=1.-step(0.,flight.z);
  pigment=vec4(0.);
  if(u<=0.||u>=1.){
   gl_Position=vec4(2.,2.,2.,1.);
   return;
  }
  float seed=flight.w;
  float hue=.5+.5*sin(28.56*seed);
  float side=sign(loft.z);
  // Travel low across the bed before the return flow rolls grains up
  // beside each wing. The coarser grains settle out of the eddy first.
  float jet=1.-exp(-t*(3.97+.62*sin(seed)));
  float rise=6.75*u*(1.-u)*(1.-u)*smoothstep(.022,.381,t);
  float roll=seed+u*5.44;
  vec3 p;
  p.x=mix(.052+.067*sin(seed),loft.x,jet)-.067*u+.032*rise*sin(roll);
  p.z=mix(.128*side,loft.z,jet)+side*.031*rise*cos(roll);
  p.y=loft.y*rise*(1.+.089*sin(roll))+.006;
  vec4 view=modelViewMatrix*vec4(p,1.);
  float radius=abs(flight.z);
  float fade=smoothstep(.019,.213,t)*(1.-smoothstep(.49,1.,u));
  if(powder>.5){
   radius*=.62+.79*smoothstep(.014,.51,u);
   pigment=vec4(mix(vec3(.698,.617,.421),vec3(.989,.916,.737),hue),fade*(.114+.106*hue));
  }else{
   // Keep subpixel sand from flashing on alternate frames or in the
   // orthographic overview. Widen the kernel while conserving coverage.
   float pixel=.0027*(isOrthographic?1.:-view.z)/projectionMatrix[1][1];
   float coverage=min(1.,radius/max(.0001,pixel));
   radius=max(radius,pixel);
   float glint=.5+.5*sin(3.27*roll);
   vec3 color=mix(vec3(.491,.421,.307),vec3(1.,.957,.823),hue)+.087*glint;
   pigment=vec4(color,fade*(.625+.265*hue)*coverage*coverage);
  }
  pigment.rgb*=.814+.186*smoothstep(.008,.153,p.y);
  float spin=2.97*seed+1.66*u;
  float c=cos(spin),s=sin(spin);
  view.xy+=mat2(c,s,-s,c)*position.xy*vec2(1.,.772+.177*hue)*radius;
  gl_Position=projectionMatrix*view;
 }
`
const fragmentShader=varying+`
 void main(){
  float r2=dot(rim,rim);
  float fringe=max(0.,1.-r2);
  float kernel=mix(1.-smoothstep(.089,1.,r2),fringe*fringe*fringe,powder);
  float alpha=kernel*pigment.a;
  if(alpha<.002)discard;
  gl_FragColor=vec4(pigment.rgb,alpha);
 }
`

export function foragingSilt(){
 const age={value:0}
 const material=new ShaderMaterial({vertexShader,fragmentShader,uniforms:{age},transparent:true,depthWrite:false})
 const mesh=new Mesh(sediment(),material)
 mesh.name='Ribbontail foraging sand'
 mesh.visible=false
 mesh.userData.update=seconds=>{
  mesh.visible=seconds>=0&&seconds<3.9
  age.value=mesh.visible?seconds:0
 }
 return mesh
}
