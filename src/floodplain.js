import {detailSkin} from './habitat-detail.js'
import {floodedBranches} from './bank-detail.js'
import * as T from 'three'
import {buildForest} from './flood-forest.js'
import {buildRiverFish,riverPass,riverPeriod,gulpAt,riverBreaths} from './pirarucu.js'
import {buildShoal} from './river-shoal.js'
import {discusBrood} from './discus-brood.js'
import {insectMesh,insectSkin,insectStroke} from './river-insect.js'
import {insectLength,SilverHunt} from './silver-hunt.js'

const width=16,depth=8,level=2.48
// Parallax is carried by the live foreground trees. The distant bank
// wraps around the three rear walls, with an amber submerged portion.
const distant=`
 uniform sampler2D forestSky;
 vec3 bank(vec3 p){
  // Continue the canopy across the ceiling with a second spatial
  // coordinate. The wall and ceiling meet on the same texture row.
  float roof=smoothstep(5.81,6.09,p.y)*(1.+p.z*.125)*(1.-abs(p.x)*.125);
  float longitude=atan(p.x,4.3-p.z);
  vec2 uv=vec2(.478+longitude*.431,.962-.145*(p.y-2.38)-.39*roof);
  uv=clamp(uv,.003,.997);
  return texture(forestSky,uv).rgb;
 }
`
const wall=`
 float crown=smoothstep(2.37,2.6,L.y);
 float shadow=smoothstep(.04,2.77,L.y);
 float edge=1.-smoothstep(6.2,8.1,abs(L.x));
 float misty=smoothstep(2.42,4.072,L.y);
 float net=fb(vec2(L.x+.54*L.z+.542*L.y,.163*L.y)*1.76+vec2(.013*t,0.));
 vec3 wet=mix(vec3(.028,.118,.109),vec3(.207,.377,.293),shadow);
 float shaft=pow(sat(net+.063),3.);
 wet+=vec3(.351,.312,.128)*shaft*shadow;
 vec3 air=mix(bank(L)*vec3(1.135,1.089,1.04),vec3(.833,.837,.618),.103*misty);
 float sky=exp(-.063*pow(abs(L.x+4.53),2.))*smoothstep(2.26,5.41,L.y);
 air+=vec3(.317,.281,.164)*sky;
 col=mix(wet,air,crown)*(.52+.48*edge);
`
const waveBody=`
 uniform vec4 disturbance;
 uniform vec4 insectRing;
 // Only damp the patch in contact with the prey. Preserve the travelling
 // wave outside it, including after the fish has slipped below the surface.
 float contactPatch(vec2 p){
  float r=length(p-insectRing.xy);
  float wet=insectRing.z+(insectRing.w>.5?1.64:0.);
  return (1.-smoothstep(.068,.288,r))*smoothstep(-.42,-.025,wet)
       *(1.-smoothstep(2.03,2.42,wet));
 }
 float insectRipple(vec2 p){
  float age=insectRing.z;
  float r=length(p-insectRing.xy);
  float delta=r-.513*max(0.,age);
  float k=smoothstep(-.014,.084,age)*(1.-smoothstep(.216,1.91,age))*insectRing.w;
  return (.024*cos(33.*delta)+.011*sin(53.*delta))*exp(-31.*delta*delta)*k;
 }
 float ripple(vec2 point){
  float age=disturbance.w;
  float dist=length(point-disturbance.xy);
  float delta=dist-max(.0,age)*.771;
  return (.023*sin(16.*delta)-.009*cos(24.*delta))*exp(-8.2*delta*delta)
      *smoothstep(-.08,.16,age)*(1.-smoothstep(.13,2.83,age));
 }
`
const surface=`
 vec3 ray=normalize(riverRay);
 vec2 q=L.xz;
 vec2 a=wave(q*1.77);
 vec2 r=q+vec2(.061,.019)*t;
 vec2 b=ns(r*7.+a*.9).rg-.5;
 float near=length(q-disturbance.xy);
 float radial=ripple(q);
 float wake=insectRipple(q);
 float fade=smoothstep(.0,.95,near);
 vec2 normal=a*.121+.050*b+.24*radial*normalize(q-disturbance.xy+.0001);
 normal+=wake*1.82*normalize(q-insectRing.xy+.0001);
 float glint=pow(sat(.59+normal.x*1.93+normal.y*3.43),6.);
 vec3 mirror=reflect(ray,normalize(vec3(normal.x,1.,normal.y)));
 vec3 reflection=bank(vec3(q.x+mirror.x*6.,2.95+mirror.y*3.+1.87*normal.x,-7.2+normal.y*3.));
 vec3 golden=vec3(.812,.869,.627);
 float ca=texture(lightMap,r*.169+normal*.172).r;
 float shine=smoothstep(.0,.62,ca);
 float beam=pow(sat(.47+.47*cos(q.x*1.67+q.y*1.22+2.79*a.x)),2.);
 col=mix(vec3(.053,.251,.206),reflection,.424)+golden*(.098+.23*shine+.37*glint+.114*beam);
 col+=vec3(.941,.944,.792)*abs(radial)*6.7;
 col+=vec3(.83,.936,.819)*abs(wake)*9.66;
 col+=golden*disturbance.z*exp(-near*7.8)*(.25+.7*shine);
 alpha=.324+.333*glint+.19*shine+.094*(1.-fade)*disturbance.z;
 alpha*=1.-.56*contactPatch(q);
 // Break up the reflected canopy at the two crests. Keep the patch
 // above the open mouth transparent enough to read the lip.
 if(disturbance.w<2.83&&disturbance.w>-.09){
  float age=disturbance.w;
  float dist=length(q-disturbance.xy+.015*a+.01*b);
  float crest=dist-.773*age;
  float band=.028+.03*max(age,0.)+.46*fwidth(crest);
  float outer=1.-smoothstep(.004,band,abs(crest));
  float inner=1.-smoothstep(.0,band,abs(crest+.114));
  float power=smoothstep(-.08,.091,age)*(1.-smoothstep(.34,1.84,age));
  float sparkle=(outer+.53*inner)*power*(.56+.33*shine+.32*b.x);
  alpha*=1.-.58*disturbance.z*(1.-smoothstep(.069,.289,near));
  alpha=min(.921,alpha+.38*sparkle);
  col+=vec3(.603,.757,.666)*sparkle;
 }
 // A narrow reflected edge travels just ahead of the darker trough.
 // Let ripples break up in the current instead of drawing a perfect circle.
 if(insectRing.w>0.&&insectRing.z>0.){
  float age=insectRing.z;
  float front=length(q-insectRing.xy+.013*a)-.513*age;
  float width=.009+.027*age+.65*fwidth(front);
  float ridge=1.-smoothstep(0.,width,abs(front));
  float trail=1.-smoothstep(0.,1.6*width,abs(front+1.92*width));
  float strength=smoothstep(.003,.112,age)*(1.-smoothstep(.215,1.44,age))
       *sqrt(insectRing.w)*(.7+.3*shine);
  col+=strength*(vec3(.68,.76,.65)*ridge-.23*trail);
  alpha=min(.96,alpha+strength*(.38*ridge+.2*trail));
 }
 if(isOrthographic)alpha*=.38;
`
const chop=`
 riverRay=(modelMatrix*vec4(p,1.)).xyz-cameraPosition;
 riverRay=riverRay*mat3(modelMatrix);
 float contact=contactPatch(p.xz);
 float sway=.008*sin(3.4*p.x+4.8*p.z+.81*t)+.006*cos(4.1*p.z-.78*t);
 p.y+=(sway+ripple(p.xz))*(1.-contact)+insectRipple(p.xz)*(1.-.9*contact);
`
// A column of suspended organic particles catches the light. A handful of
// golden flecks glimmer above water in the evening. One batched geometry.
function motes(k,material,disturbance){
 const {grid,add,roll,V}=k
 for(let i=0;i<738;i++){
  const x=roll(-7.66,7.66),y=i<660?roll(.437,2.39):roll(2.78,5.37),z=roll(-7.61,-.32)
  const size=(i<660?.007:.021)*roll(.36,1.02)
  add(grid(1,1,(u,v)=>V(x+(u-.5)*size,y+(v-.5)*size,z)),
    (x,y,z,i)=>[i%2,Math.floor(i/2),size],y<2.5?0:1,roll(0,6.283))
 }
 // Scatter small air pockets under the moving ring. Sharing the mote
 // batch avoids a new draw or a material change at the first breath.
 for(let i=0;i<31;i++){
  const size=.006+.018*roll(0,1)**2
  add(grid(1,1,(u,v)=>V((u-.5)*size,(v-.5)*size,0)),
    (x,y,z,j)=>[j%2,Math.floor(j/2),size],2,i)
 }
 const sprite=material(`
  float r=length(B.xy-.5);
  if(U.x>1.5){
   float edge=smoothstep(.217,.411,r)*(1.-smoothstep(.412,.51,r));
   float gleam=1.-smoothstep(.05,.21,length(B.xy-vec2(.366,.289)));
   col=vec3(.737,.894,.831);
   alpha=.414*edge+.653*gleam;
  }else{
   float moodGlow=U.x>.5?.1+.57*mood.x+.88*mood.y:.64;
   float glitter=.5+.5*cos(2.439*t+U.y*7.211);
   col=mix(vec3(.746,.812,.55),vec3(.951,.903,.468),U.x);
   alpha=(1.-smoothstep(.08,.5,r))*(.23+.72*glitter)*moodGlow;
  }
 `,`
  if(U.x>1.5){
   float age=disturbance.w-.473*fract(U.y*.719);
   float life=age/(.59+.286*sin(U.y*2.38));
   float size=smoothstep(.0,.093,age)*(1.-smoothstep(.51,1.,life));
   vec2 dir=vec2(cos(2.4*U.y),sin(2.4*U.y));
   float reach=.141+.043*cos(8.62*U.y)+.19*age;
   p*=size;
   p.xz+=disturbance.xy+reach*dir;
   p.y+=2.466-(.026+.1*fract(U.y*.321))*sin(3.14159*clamp(life,.0,1.));
  }else{
   float h=t*(.213+.072*cos(U.y));
   p.y+=.051*sin(h+U.y);
   p.x+=.124*sin(.62*h+2.71*U.y);
   p.z+=.093*cos(h+U.y);
  }
 `,{transparent:true,depthWrite:false,forceSinglePass:true,blending:T.AdditiveBlending},
 {disturbance:{value:disturbance}},'','uniform vec4 disturbance;')
 k.flush(null,false,sprite).renderOrder=2
}

export function floodplain({group,k,material,motion,residents,life}){
 group.position.set(-17.8,0,-18.95)
 group.rotation.y=Math.PI/2
 const {grid,add,V}=k
 add(new T.PlaneGeometry(width,6.1).translate(0,3.05,-depth),[1,1,1],1)
 for(const sign of [-1,1])add(new T.PlaneGeometry(depth,6.1).rotateY(Math.PI/2).translate(8*sign,3.05,-4),[1,1,1],1)
 add(new T.PlaneGeometry(width,depth).rotateX(Math.PI/2).translate(0,6.092,-4),[1,1,1],2)
 floodedBranches(k)
 k.flush(null,false,material(detailSkin(wall),'',{},{},distant))
 const points=buildForest({k,material})
 const currentLip=buildRiverFish({group,k,material,motion,residents,points,life})
 buildShoal({group,k,material,motion,residents,life})
 discusBrood({k,material,motion},residents.find(f=>f.model==='discus'&&f.featured))
 const hunt=new SilverHunt()
 const insect=new T.Mesh(insectMesh(),material(insectSkin(),insectStroke(),{},{stroke:{value:new T.Vector3()}}))
 // Three builds a different shader variant for the close-up render
 // target. Bind it and upload the geometry during the first tank draw,
 // even if the first actual insect is still outside the camera frustum.
 let primed=false
 insect.frustumCulled=false
 insect.onAfterRender=()=>{
  primed=true
  insect.frustumCulled=true
 }
 group.add(insect)
 motion.push(time=>{
  hunt.sample(time,life)
  insect.visible=!primed||hunt.mass>.001
  if(hunt.mass<=.001){
   if(!primed)insect.scale.setScalar(0)
   return
  }
  insect.position.copy(hunt.prey)
  insect.rotation.set(0,hunt.yaw,hunt.pitch,'YZX')
  insect.scale.setScalar(insectLength*hunt.mass)
  insect.material.uniforms.stroke.value.set(hunt.age+2.12,hunt.struggle,0)
 })
 const disturbance=new T.Vector4()
 const skin=material(surface,chop,{transparent:true,depthWrite:false,forceSinglePass:true},
  {disturbance:{value:disturbance},insectRing:{value:hunt.impact}},distant+waveBody+'varying vec3 riverRay;',waveBody+'varying vec3 riverRay;')
 add(grid(124,64,(u,v)=>V(width*(u-.5),level,-depth*v)),[1,1,1],0)
 k.flush(null,false,skin).renderOrder=3
 motes(k,material,disturbance)
 shafts(k,material)
 const lip=new Float64Array(4)
 const breaths=riverBreaths.map(({slot,advance})=>{
  const at=gulpAt-advance
  return {slot,at,visit:null,start:new Float64Array(4)}
 })
 motion.push(time=>{
  // The two breaths are separated by over twelve seconds. Reuse one
  // ripple field and stop sampling the jaw once the rings have faded.
  for(const breath of breaths){
   const {slot,at,start}=breath
   const cycle=(time-at)/riverPeriod
   const visit=Math.floor(cycle+.5)
   const elapsed=(cycle-visit)*riverPeriod
   if(elapsed<-.71||elapsed>2.83)continue
   // Each breath can now surface beside a different bank.
   if(breath.visit!==visit){
    riverPass(at+visit*riverPeriod,slot,start)
    breath.visit=visit
   }
   currentLip(slot,lip)
   const lock=T.MathUtils.smoothstep(elapsed,.09,.331)
   disturbance.set(lip[0]+lock*(start[0]-lip[0]),lip[2]+lock*(start[2]-lip[2]),lip[3],elapsed+.114)
   return
  }
  disturbance.set(0,0,0,3)
 })
}

function shafts(k,material){
 const {add,grid,V,roll}=k
 // Narrow pools of light crossing the bank at different depths. Their
 // actual triangles are depth-tested against the animals and the trees.
 for(let i=0;i<26;i++){
  const x=i<12?roll(-5.86,-2.91):i<18?roll(-.72,.395):roll(1.37,4.12)
  const z=roll(-7.4,-3.34),r=roll(.043,.413),energy=roll(.37,1)
  add(grid(1,1,(u,v)=>{
   const drop=1-v
   return V(x+3.5*drop+(u-.5)*r*(1+drop*1.72),.127+5.96*v,z+drop*2.63)
  }),(_x,_y,_z,j)=>[j%2,Math.floor(j/2),energy],0,roll(0,6.28))
 }
 const light=material(`
  float beam=pow(sat(sin(3.14159*B.x)),2.4);
  float wavy=n(L.xz*vec2(2.,1.)+vec2(.13*t,0.));
  float wet=1.-smoothstep(2.44,2.53,L.y);
  float boundary=smoothstep(.09,2.17,L.y)*smoothstep(.0,1.41,6.08-L.y);
  float depth=sat(abs(dot(rd,norm)));
  col=mix(vec3(1.,.88,.453),vec3(.583,.89,.755),wet);
  alpha=beam*B.z*boundary*depth*(.067+.083*wavy+.026*sin(.62*t+U.y))*(1.-.74*mood.y);
 `,'',{transparent:true,depthWrite:false,forceSinglePass:true,blending:T.AdditiveBlending})
 k.flush(null,false,light).renderOrder=2
}
