import {BufferGeometry,Float32BufferAttribute,Group,Mesh,ShaderMaterial,Sphere,Vector3} from 'three'

const tau=2*Math.PI

// One closed air core, then camera-facing beads. All angular harmonics
// are periodic at the seam. The beads and the attached tube use the
// exact same necking times so the air breaks up along the moving rim.
function vortexMesh(){
 const position=[],uv=[],air=[],faces=[]
 const n=144,m=12
 function point(a,u,v,bead){
  const pinch=1.768+.158*Math.sin(17*a+.69)+.119*Math.sin(11*a-1.2)+.081*Math.cos(5*a+.3)
  position.push(Math.cos(a),Math.sin(a),a)
  uv.push(u,v)
  air.push(bead,pinch)
 }
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  const b=tau*j/m
  point(tau*i/n,Math.cos(b),Math.sin(b),0)
  const k=m*i,l=m*((i+1)%n),s=(j+1)%m
  faces.push(k+j,l+j,l+s,k+j,l+s,k+s)
 }
 // Positive seeds are loose flecks shed early in the roll. Negative
 // seeds replace fragments of the core as the unstable ring pinches.
 for(let i=0;i<88;i++){
  const k=position.length/3
  const a=tau*((.618033989*i+.016*Math.sin(3.12*i))%1)
  const seed=(i<28?1:-1)*(.027+.966*((.219671*i+.34)%1))
  point(a,-1,-1,seed);point(a,1,-1,seed)
  point(a,1,1,seed);point(a,-1,1,seed)
  faces.push(k,k+1,k+2,k,k+2,k+3)
 }
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(position,3))
 g.setAttribute('uv',new Float32BufferAttribute(uv,2))
 g.setAttribute('air',new Float32BufferAttribute(air,2))
 g.setIndex(faces)
 // Local metres, including the last detached bubbles drifting upward.
 g.boundingSphere=new Sphere(new Vector3(0,.16,0),.66)
 return g
}

const varying=`
 varying vec3 normalWorld,ray;
 varying vec2 disc;
 varying float height,strength,glimmer;
`
const vertexShader=varying+`
 attribute vec2 air;
 uniform float age,radius;
 void main(){
  float a=position.z;
  float seed=abs(air.x);
  float birth=air.x>0.?(.036+.792*seed):air.y-.092;
  float drift=max(0.,age-birth);
  // Released beads cease to follow the small travelling waves.
  float t=air.x==0.?age:min(age,birth);
  vec2 r=position.xy;
  float wobble=sin(3.*a-3.2*t);
  float eddy=sin(7.*a+3.76*t);
  float corrugation=sin(13.*a-5.96*t);
  float shear=smoothstep(.56,2.,t);
  float d=radius*(1.+(.019+.036*shear)*wobble+.018*eddy+.008*corrugation);
  vec3 p=vec3(d*r,radius*(.041*eddy+.026*sin(5.*a-3.*t)));
  float width=min(.339*radius,.0119+.0018*cos(2.*a+4.3*t));
  width*=1.+.117*corrugation+.069*sin(19.*a+6.1*t);
  float size=0.;
  disc=vec2(0.);
  normalWorld=vec3(0.);
  if(air.x==0.){
   float pinch=1.-smoothstep(air.y-.179,air.y+.096,age);
   vec3 radial=vec3(r*uv.x,uv.y);
   p+=width*pinch*radial;
   vec3 tangent=vec3(-r.y,r.x,0.);
   // Perturb the specular reflection without serrating the silhouette.
   float tilt=.091*eddy+.107*sin(23.*a+7.36*t)+.047*sin(53.*a-11.8*t);
   normalWorld=mat3(modelMatrix)*(radial+tangent*tilt);
   strength=smoothstep(.04,.73,pinch);
  }else{
   float small=step(0.,air.x);
   float flick=sin(318.3*seed);
   float span=drift*(.036+.019*cos(93.7*seed));
   p.xy+=r*(width*flick+span*(.45+flick));
   p.z+=span*(cos(47.1*seed)-.69-small*.53);
   p.y+=drift*(.065+.085*seed);
   p.x+=.011*sin(7.31*drift+119.*seed)*min(1.,drift*4.);
   disc=uv;
   strength=smoothstep(0.,.108,drift)*(1.-smoothstep(.64,1.49,drift));
   size=width*mix(.4+.51*seed,.137+.254*seed,small)*sqrt(strength);
  }
  glimmer=.5+.326*sin(9.*a+6.17*age)+.174*sin(37.*a-9.3*age);
  vec3 world=(modelMatrix*vec4(p,1.)).xyz;
  world+=vec3(disc*size,0.)*mat3(viewMatrix);
  height=world.y;
  ray=isOrthographic?vec3(0.,0.,-1.)*mat3(viewMatrix):world-cameraPosition;
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
 }
`
const fragmentShader=varying+`
 uniform float level,fade;
 void main(){
  float r2=dot(disc,disc);
  float aa=min(.41,fwidth(r2));
  if(r2>=1.||strength<.002||height>=level)discard;
  vec3 N=normalWorld;
  float mask=strength*fade*smoothstep(0.,.018,level-height);
  if(dot(N,N)<.01){
   N=vec3(disc,sqrt(max(0.,1.-r2)))*mat3(viewMatrix);
   mask*=1.-smoothstep(1.-max(.001,aa),1.,r2);
  }
  N=normalize(N);
  vec3 I=normalize(ray);
  float incidence=clamp(-dot(I,N),0.,1.);
  // Water to air. Beyond the critical angle the tube reflects the
  // underside of the ice and the darker floor. Leave the centre clear.
  vec3 bounce=reflect(I,N),through=refract(I,N,1.333);
  float mirror=1.-smoothstep(.584,.748,incidence);
  float top=smoothstep(-.58,.705,bounce.y+.197*(glimmer-.5));
  vec3 ice=mix(vec3(.039,.155,.252),vec3(.91,.997,1.),top);
  vec3 blue=mix(vec3(.031,.217,.37),vec3(.66,.852,.913),.5+.5*through.y);
  float band=pow(max(0.,1.-abs(bounce.y-.21+.32*glimmer)),9.);
  float sky=pow(max(0.,bounce.y),8.);
  float rim=1.-smoothstep(.07,.354,incidence);
  float spark=(band+.64*sky)*(.35+.65*glimmer);
  vec3 color=mix(blue,ice,mirror)+vec3(.88,.965,1.)*(.697*rim+.7*spark);
  float density=.196+.527*mirror+.198*rim+.581*spark;
  gl_FragColor=vec4(color,mask*min(1.,density));
 }
`

export function bubbleVortex(){
 const group=new Group()
 const uniforms={age:{value:0},radius:{value:0},fade:{value:0},level:{value:0}}
 const material=new ShaderMaterial({vertexShader,fragmentShader,uniforms,transparent:true,depthWrite:false})
 const mesh=new Mesh(vortexMesh(),material)
 mesh.visible=false
 group.add(mesh)
 group.userData.update=(age,radius,fade,level)=>{
  mesh.visible=age>=0&&age<=2.6&&fade>0&&radius>0
  if(!mesh.visible)return
  uniforms.age.value=age
  uniforms.radius.value=radius
  uniforms.fade.value=fade
  uniforms.level.value=level
 }
 return group
}
