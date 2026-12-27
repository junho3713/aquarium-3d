import {detailSkin} from './habitat-detail.js'
import {patchReef} from './marine-detail.js'
import * as T from 'three'
import {seagrassBed} from './seagrass-bed.js'
import {bay} from './meadow-route.js'
import {dugong} from './dugong.js'
import {dugongLength,dugongPose,breathAt,grazeAt} from './dugong-path.js'
import {spinefoot} from './spinefoot.js'

const {PI,sin,cos,min,max}=Math
const V=(x,y,z)=>new T.Vector3(x,y,z)

const lagoon=`
 vec2 q=L.xy;
 float depth=-L.z;
 vec2 UV=B.xy;
 float light=caustic(P,2.6);
 float phase=fb(L.xz*vec2(.294,.918)+.045*t);
 vec3 image=texture(meadowBay,clamp(UV,.003,.997)).rgb;
 float vignette=1.-.387*smoothstep(6.3,8.39,abs(L.x));
 float glow=pow(sat(1.-abs(UV.x-.276)),5.);
 vec2 s=L.xz+L.y*vec2(.517,.135);
 float shaft=fb(s*vec2(1.113,.203)+vec2(.061,-.043)*t);
 vec3 teal=vec3(.014,.359,.428);
 col=mix(image,teal,.151)*(.84+.068*phase+.212*light);
 col+=vec3(.432,.697,.629)*smoothstep(.25,4.8,L.y)*(.253+glow)*pow(shaft,3.);
 col*=vignette*(.617+.383*smoothstep(.014,1.231,L.y));
 if(L.y>4.445)col=mix(col,vec3(.033,.231,.246),smoothstep(4.44,4.63,L.y));
`
const shimmer=`
 vec2 s=L.xz*1.426;
 float dist=length(s-spout.xz*1.426);
 float breath=spout.w;
 float crest=cos(38.*dist-7.34*t);
 float disturbance=breath*exp(-2.17*dist)*crest;
 vec2 slope=wave(s+.719*wave(s*.75))+.091*disturbance;
 vec3 nn=normalize(vec3(slope.x*.73,-1.,slope.y*.73));
 float glitter=sat(.31+1.07*dot(nn,vec3(.764,.013,-.53)));
 float reflection=pow(1.-sat(abs(dot(nn,rd))),3.);
 float shine=textureLod(lightMap,L.xz*.162+.069*slope,1.76).r;
 col=mix(vec3(.043,.348,.41),vec3(.24,.696,.69),.43+glitter)+
     vec3(.929,.917,.782)*(.258*shine+.463*reflection+.661*pow(glitter,6.));
 float meniscus=exp(-97.*pow(abs(dist-.143),2.));
 float foam=pow(sat(.5+.5*crest),8.);
 col+=vec3(.381,.611,.661)*disturbance;
 col+=vec3(.672,.793,.752)*breath*(.562*meniscus+.711*foam*exp(-2.4*dist));
 col*=.758+.242*smoothstep(.0,.74,8.55+L.z);
 alpha=isOrthographic?.115+.22*disturbance:.911-.52*breath*exp(-8.*dist*dist);
`

function water({k,material},spout){
 const {grid,add,flush}=k
 // Recess the scenic rear wall behind the sand and limestone. Fixed UVs
 // avoid making the coast roll with the ripples on the actual surface.
 for(const side of [0,-1,1]){
  const g=grid(1,1,(u,v)=>{
   const x=side?side*8.25:(u-.5)*16.5
   return [x,5.38*v,side?-8.55*(side<0?u:1-u):-8.55]
  })
  add(g,(x,y,z)=>[side?(.5+.4175*side)-side*(8.55+z)*.041:.5+x*.05061,1.013-y/4.78,0])
 }
 // Dark headspace behind the crest, above the actual water.
 add(new T.PlaneGeometry(16.5,8.55).rotateX(PI/2).translate(0,5.33,-4.275),[.5,0,0])
 patchReef(k)
 flush(null,false,material(detailSkin(lagoon),'',{},{},'uniform sampler2D meadowBay;'))
 const ripples=grid(156,89,(u,v)=>[(u-.5)*16.5,bay.water,-8.55*v])
 add(ripples,[1,1,1])
 const sheet=flush(null,false,material(shimmer,`
  float dist=length(p.xz-spout.xz);
  float wake=spout.w*exp(-3.23*dist)*sin(43.*dist-7.34*t);
  p.y+=.011*sin(p.x*3.51+p.z*5.76-.96*t)+.007*cos(6.12*p.x-2.17*p.z+.93*t)+.027*wake;
 `,{transparent:true,depthWrite:false,forceSinglePass:true},{spout},'uniform vec4 spout;','uniform vec4 spout;'))
 sheet.renderOrder=3
}

// Bent blades in the oral cleft. The last few centimetres shorten
// in time with the jaw. Keep the attachment inside the mobile lips.
function bites({k,material},animal){
 const {add,grid,roll}=k
 for(let j=0;j<11;j++){
  const x=roll(.406,.414),z=roll(-.029,.028)
  const len=roll(.047,.072),curl=roll(-.013,.008)
  const w=roll(.0017,.0034)
  add(grid(2,10,(u,v)=>{
   const a=(u-.5)*2,neck=1-.85*v**8
   return [x-.024*v*v+w*a*neck,-.098-v*len+.0011*a*a,
    z+v*v*curl+.004*sin(v*5.+j)+w*a*neck*cos(1.771*j+4*v)]
  }),(_,y,z,i)=>[i%3-1,Math.floor(i/3)/10,j],0)
 }
 const blades=k.flush(null,false,material(`
  float light=sat(dot(norm,sun));
  float pale=pow(1.-abs(B.x),6.);
  col=mix(vec3(.129,.298,.101),vec3(.412,.593,.151),.52+.427*cos(B.z*4.1));
  col*=.48+.41*B.y+.28*light+.164*pale+.139*caustic(P,1.78);
  col+=vec3(.012,.036,.019)*n(B.xy*vec2(4.,33.));
 `,`
  float cycle=t*5.47+.53*sin(1.48*t);
  float bite=smoothstep(.0,.97,.5+.45*cos(cycle-.53+.15*B.z));
  float lengthLeft=feeding*(.35+.43*bite+.18*sin(.5*cycle+B.z));
  p.y=-.098+lengthLeft*(p.y+.098);
  p.x=.41+lengthLeft*(p.x-.41)+.004*B.y*sin(cycle);
  p.z+=.003*B.y*sin(2.7*t+B.z);
 `,{}, {feeding:animal.material.uniforms.feeding},'','uniform float feeding;'))
 animal.add(blades)
 return blades
}

// Silt lifted from the feeding furrow. All the grains share one call.
// Emit along the last half metre of the lane and let them settle with age.
function sediment({k,material},graze){
 const {grid,roll,add}=k
 for(let i=0;i<294;i++){
  const delay=roll(0,1),w=roll(.0024,.0073),speed=roll(.38,.731),off=roll(-.12,.12)
  add(grid(1,1,(u,v)=>[(u-.5)*w,(v-.5)*w,.0]),
    (_,y,z,j)=>[(j%2)-.5,Math.floor(j/2)-.5,delay],off,speed)
 }
 const cloud=k.flush(null,false,material(`
  float age=fract(t*U.y+B.z);
  float soft=1.-smoothstep(.029,.256,dot(B.xy,B.xy));
  col=mix(vec3(.449,.428,.315),vec3(.89,.867,.738),B.z);
  alpha=soft*snout.w*.419*sin(age*3.14159);
 `,`
  float age=fract(t*uv.y+B.z);
  float rise=age*(1.-age);
  p.xy*=.67+age;
  p+=snout.xyz+vec3(-age*.302/uv.y+uv.x*.23,
    -.122+rise*(.172+.487*uv.y+.1*sin(B.z*158.)),uv.x+.087*age*sin(41.1*B.z));
 `,{transparent:true,depthWrite:false,forceSinglePass:true},{snout:graze},'uniform vec4 snout;','uniform vec4 snout;'))
 cloud.frustumCulled=false
 cloud.renderOrder=2
 return cloud
}

export function meadowTank(targets,clock){
 return context=>{
  const {group,motion,residents}=context
  group.position.set(bay.x,0,-bay.glass)
  const graze={value:new T.Vector4()},body={value:new T.Vector4()},spout={value:new T.Vector4()}
  const nose=V()
  water(context,spout)
  seagrassBed(context,graze,body)
  const silt=sediment(context,graze)
  const o=dugong(context),info={o,model:'dugong',length:dugongLength,featured:true}
  const leaves=bites(context,o)
  residents.push(info)
  const fish=spinefoot(context)
  function pose(t){
   dugongPose(t+clock.offset,o,graze.value,body.value,nose)
   const breath=o.material.uniforms.breath.value
   spout.value.set(nose.x,nose.y,nose.z,breath)
   silt.visible=graze.value.w>.001
   leaves.visible=graze.value.w>.18
   // Use a separate silhouette index range so that tiny facial details
   // and whiskers do not glitter from the other side of the gallery.
   const far=o.userData.farCount
   o.geometry.setDrawRange(clock.detail?far:0,clock.detail?Infinity:far)
  }
  pose(0);motion.push(pose)
  for(const [id,h,w,cue] of [['dugong',2.63,3.79,62.73],['graze',1.058,1.451,grazeAt],['surface-breath',1.331,1.87,breathAt]]){
   targets.set(id,{
    info,meadow:true,cue,tracking:[5,h,w],still:[8.41,6.97,15.71],
    aim(t,out,fixed){
     if(fixed)return out.set(bay.x,2.181,-bay.glass-3.92)
     pose(t)
     const x=id==='dugong'?.024:id==='graze'?.381:.352
     return out.set(x,id==='graze'?-.031:.004,.0).multiplyScalar(dugongLength)
      .applyQuaternion(o.quaternion).add(o.position).add(group.position)
    }
   })
  }
  targets.set('rabbitfish',{
   info:fish.info,tracking:[1.432,.253,.427],still:[1.287,1.1,2.4],
   aim(t,out,fixed){
    if(fixed)return out.set(bay.x,1.046,-bay.glass-.72)
    fish.pose(t)
    return out.copy(fish.info.o.position).add(group.position)
   }
  })
 }
}
