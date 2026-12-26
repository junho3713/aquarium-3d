import {BufferGeometry,Float32BufferAttribute,Points,ShaderMaterial,Vector4} from 'three'

// Distances in the cloud are measured in mouth widths. The origin is the
// moving lip. Away from the lip, drift is relative to the skull instead.
const vertexShader=`
 uniform float scale;
 uniform vec4 feed; // loop fraction, gape, draw, night
 uniform vec4 vent; // inner half height, half width, throat depth, manta
 uniform vec2 rest;
 attribute vec4 traits; // visible length in metres, current, phase, intake lane
 varying vec4 shell;
 varying vec4 light;
 void main(){
  float turn=6.2831853*feed.x;
  float seed=traits.z;
  // Whole passages per loop prevent a cut when the clock wraps. Small
  // variations about the mean match the different swimming speeds.
  float laps=floor(mix(5.,12.,vent.w)+3.*traits.y);
  float age=fract(position.x+feed.x*laps+.012*sin(3.*turn+seed));
  float x=2.12-3.18*age;
  float phase=seed+turn*5.;
  float intake=traits.w*smoothstep(.16+.18*traits.y,.78+.108*traits.y,feed.y);
  float pull=intake*(.54+.46*feed.z);
  float nearLip=1.-smoothstep(-.15,.91,x);
  x-=.206*pull*nearLip*nearLip;
  float funnel=intake*(1.-smoothstep(.084,1.07,x));

  // Water parts above and below the head. A narrower band between
  // those streams contracts into the opening, with a faster final draw.
  vec2 lane=position.yz;
  vec2 p=lane*mix(vec2(1.09,1.68),vec2(.55,.77),traits.w);
  float eddy=2.54*x+1.66*p.y+turn*2.;
  p+=vec2(.091*cos(eddy),.106*sin(eddy+1.3*p.x));
  p+=.034*vec2(sin(phase+2.37*x),cos(phase+.91*x));
  float split=(1.-smoothstep(-.62,.69,x))*(1.-smoothstep(.49,1.18,length(p)));
  p+=split*vec2(.42*sign(lane.x),.19*lane.y);
  p=mix(p,lane*vent.xy,funnel);
  vec3 q=vec3(x,p);
  q.xy+=rest*(1.-funnel);
  vec4 eye=modelViewMatrix*vec4(q,1.);
  gl_Position=projectionMatrix*eye;

  float depth=-eye.z;
  float px=traits.x*mix(450.,342.,vent.w)*scale*projectionMatrix[1][1]/max(.27,depth);
  gl_PointSize=clamp(px,1.8,13.);
  float fade=smoothstep(0.,.119,age)*(1.-smoothstep(.82,1.,age));
  fade*=mix(1.,smoothstep(-vent.z,-.052,x),intake);
  // Dim the mixed stream at the lip while the jaw is changing shape.
  fade*=1.-3.72*intake*(1.-intake)*(1.-smoothstep(.09,.43,x));
  fade*=smoothstep(.32,.94,depth)*(1.-smoothstep(17.,36.,px));
  float sparkle=.73+.24*cos(phase+3.4*x)+.03*sin(13.*turn+seed);
  float tilt=seed+.71*sin(turn*4.+seed)+.76*split;
  float detail=smoothstep(2.,6.6,px);
  shell=vec4(cos(tilt),sin(tilt),detail,feed.w);
  light=vec4(.51+.43*sin(2.*seed),sparkle,1.-smoothstep(.75,7.,depth),
    fade*min(1.,px*.61)*(.63+.19*traits.y)*sparkle);
 }`

const fragmentShader=`
 varying vec4 shell;
 varying vec4 light;
 void main(){
  vec2 q=mat2(shell.x,shell.y,-shell.y,shell.x)*(2.*gl_PointCoord-1.);
  float r=dot(q,q);
  // Subpixel animals resolve to a soft fleck. At macro distances give
  // them a translucent, tapered abdomen, amber gut and paired feelers.
  float glow=max(0.,1.-r);
  float detail=shell.z;
  vec2 body=vec2((q.x+.12)*1.43,q.y*(2.75-.94*q.x));
  float core=1.-smoothstep(.19,1.23,dot(body,body));
  vec2 yolk=vec2(q.x-.187,q.y);
  float warm=max(0.,1.-12.*dot(yolk,yolk));
  float whisker=1.-smoothstep(.01,.127,abs(abs(q.y)-.66*(q.x-.256)));
  float shape=core+.38*whisker*smoothstep(.31,.49,q.x)*glow;
  float alpha=light.w*mix(glow*glow,.15*glow*glow+.85*shape,detail);
  vec3 pearl=mix(vec3(.78,.94,.886),vec3(1.,.78,.496),light.x);
  pearl=mix(pearl,vec3(.62,.847,.961),.57*shell.w);
  pearl+=.196*light.y*core+vec3(.068,-.092,-.184)*warm*detail;
  pearl*=mix(.84,1.04,light.z)*(1.-.18*shell.w);
  gl_FragColor=vec4(pearl,alpha);
 }`

export function filterPlankton(scene,scale){
 const coords=[],traits=[]
 let seed=41473
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 for(let i=0;i<1792;i++){
  const r=Math.sqrt(random()),a=2*Math.PI*random()
  coords.push(random(),r*Math.cos(a),r*Math.sin(a))
  const size=random()
  traits.push(.0046+.011*size**2+.0084*size**12,random(),2*Math.PI*random(),i%5===0?1:0)
 }
 const geometry=new BufferGeometry()
 geometry.setAttribute('position',new Float32BufferAttribute(coords,3))
 geometry.setAttribute('traits',new Float32BufferAttribute(traits,4))
 const feed=new Vector4(),vent=new Vector4(),rest=new Float32Array(2)
 const material=new ShaderMaterial({
  vertexShader,fragmentShader,transparent:true,depthTest:true,depthWrite:false,
  uniforms:{scale,feed:{value:feed},vent:{value:vent},rest:{value:rest}}
 })
 const cloud=new Points(geometry,material)
 cloud.frustumCulled=false
 cloud.visible=false
 scene.add(cloud)

 function update(info,seconds,feast,manta,night){
  const o=info.o
  cloud.visible=o.visible
  if(!cloud.visible)return
  const gape=feast.x
  const width=manta?.538:.154
  const dx=manta?0:.0065*gape,dy=(manta?.046:.015)*gape
  const p=cloud.position
  if(manta){
   p.set(.832,.014-dy,0)
   vent.set((.013+.055*gape)/width,.151/width,.112,1)
  }else{
   p.set(.4993975-dx,-.0045604-dy,0)
   // CoursePose keeps the head rigid, but offsets its centre on bends.
   o.userData.course?.deform(p)
   vent.set((.0065+.022*gape)/width,.052/width,.215,0)
  }
  p.multiply(o.scale).applyQuaternion(o.quaternion).add(o.position)
  cloud.quaternion.copy(o.quaternion)
  cloud.scale.setScalar(width*o.scale.x)
  rest[0]=dx/width;rest[1]=dy/width
  const age=seconds/32
  feed.set(age-Math.floor(age),gape,feast.y,night)
 }
 return {update,hide(){cloud.visible=false}}
}
