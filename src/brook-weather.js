import {Vector3,Vector4} from 'three'
import {wrap,pulse} from './brook-kit.js'
import {crabContacts} from './brook-crab.js'
import {palmShadows} from './andrias.js'

export const shower=t=>pulse(22,27,37,42,wrap(t,86))
// A small sheet of quads handles rain, drips from the maple, spreading
// rings, and the spray kicked up by the two birds. No simulation cache
// is needed when jumping between the gallery, a photo and a tour.
export const strikes=[
 [0,3.71,-.683,-2.78],[0,4.15,-.329,-2.697],
 [1,4.63,3.482,-3.837],[1,8.89,3.37,-3.788]
]
export function brookWeather({k,material,motion,brook,climate,beetleTips,striderFeet,striderWakes},clocks){
 const {grid,flush,add}=k
 const level=1.65
 let seed=5482
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 function patch(x,z,id,phase,param=0){
  add(grid(1,1,(u,v)=>[x,level,z]),(x,y,z,j)=>[(j%2)*2-1,j<2?-1:1,phase],id,param)
 }
 for(let i=0;i<412;i++){
  const x=15*(random()-.5),z=-.32-4.76*random(),phase=random()
  patch(x,z,0,phase)
  patch(x,z,1,phase)
 }
 for(const [x,y,z] of [[-4.494,4.31,-3.38],[-5.29,3.99,-2.96],[4.318,4.41,-3.01],[6.21,3.99,-3.57]]){
  const phase=random()
  patch(x,z,2,phase,y)
  patch(x,z,3,phase,y)
 }
 for(let i=0;i<16;i++)patch(0,0,4,0,i)
 for(let i=0;i<48;i++)patch(0,0,14,0,i)
 for(const [i,[,,x,z]] of strikes.entries()){
  patch(x,z,5,0,i)
  for(let j=0;j<35;j++)patch(x,z,6,random(),i)
 }
 // Mist at the foot of both falls and a fan of light from the canopy.
 // Share the rain batch and its depth test with the foreground branches.
 for(const [x,z] of [[-4.35,-5.13],[3.36,-5]]){
  for(let i=0;i<4;i++)patch(x,z+.11*i,7,random(),i)
 }
 for(let i=0;i<7;i++)patch(-5.7+i*1.62,-4.68+random()*2.63,8,random(),i)
 for(const side of [-1,0,1])patch(0,0,9,side)
 patch(0,0,10,0)
 // Reuse the existing weather pass for pollen, petals and leaf fall.
 for(let j=0;j<54;j++)patch((j%2?1:-1)*(2.08+4.88*random()),-4.59+2.71*random(),11,random())
 for(let j=0;j<146;j++)patch(13.64*(random()-.5),-4.13+3.67*random(),12,random())
 for(let j=0;j<3;j++)patch(0,0,13,random(),j)
 const impacts={value:new Vector4()}
 if(climate)climate.impactAge=impacts.value
 const splashes={value:strikes.map(([i,at,x,z])=>clocks[i].splashes?.get(at)??new Vector3(x,level,z))}
 motion.push(t=>{
  for(const [j,[index,at]] of strikes.entries()){
   const c=clocks[index]
   impacts.value.setComponent(j,wrap(t+c.offset-at,c.period))
  }
 })
 const obj=flush(null,false,material(`
  if(U.y<.003)discard;
  float r=length(B.xy);
  if(U.x>13.5){
   float shadow=1.-smoothstep(.13,.87,r);
   float rim=1.-smoothstep(.018,.24,abs(r-.62));
   float glint=smoothstep(-.29,.61,B.y-.54*B.x);
   col=mix(vec3(.016,.074,.067),vec3(.841,.974,.95),rim*(.33+.67*glint));
   alpha=U.y*(.72*shadow+.59*rim);
  }else if(U.x>12.5){
   float width=clamp(fwidth(r),.023,.121);
   alpha=U.y*(1.-smoothstep(.0,width*1.75,abs(r-.78)));
   col=vec3(.7,.926,.917);
  }else if(U.x>11.5){
   alpha=U.y*(1.-smoothstep(.07,.91,r));
   col=vec3(.738,.966,.892);
  }else if(U.x>10.5){
   float angle=atan(B.x,B.y+.00001);
   float leaf=(.41+.56*pow(.5+.5*cos(7.*angle),.63)+.052*sin(41.*angle))*(.8+.2*cos(angle));
   float tip=1.-smoothstep(.0,.19,abs(B.x));
   float petal=.64+.19*cos(2.*angle)+.11*cos(angle)-.17*tip*step(.0,B.y);
   float shape=mix(petal,leaf,treeSeason.z);
   alpha=U.y*(1.-smoothstep(shape-.13,shape,r));
   float fold=abs(B.x-.073*sin(B.y*3.4));
   float vein=1.-smoothstep(.013,.068,fold);
   vec3 blossom=mix(vec3(.76,.418,.497),vec3(1.,.87,.84),smoothstep(-.79,.45,B.y+.23*fold));
   col=mix(blossom,vec3(.644+.264*B.z,.076+.394*B.z,.021),treeSeason.z);
   col*=(.84+.16*sin(B.z*32.+t*.91))*(.91+.095*B.x+.07*vein);
  }else if(U.x>9.5||U.x>.5&&U.x<1.5||U.x>2.5&&U.x<5.5){
   // Leave a transparent border at all scales, even when a whole
   // rain ring covers just a few pixels in the overhead view.
   float aa=min(.19,fwidth(r));
   float line=1.-smoothstep(.015,.059+aa,abs(r-.754));
   float echo=1.-smoothstep(.01,.043+aa,abs(r-.531));
   col=vec3(.698,.917,.887);
   alpha=(line+.39*echo)*U.y;
  }else if(U.x>8.5){
   col=abs(B.z)<.5?vec3(.179,.101,.041):vec3(.931,.901,.719);
   alpha=U.y*(1.-smoothstep(.6,1.,r));
  }else if(U.x>7.5){
   float e=sat(1.-B.x*B.x);
   float shaft=n(vec2(2.1*B.x+B.z*41.+.027*t,B.z*28.+.016*t));
   float taper=smoothstep(-1.,.54,B.y)*(1.-smoothstep(.88,1.,B.y));
   alpha=U.y*taper*e*e*(.093+.34*shaft*shaft)*(1.-mood.y);
   col=vec3(1.,.893,.626);
  }else if(U.x>6.5){
   float cloud=fb(2.2*B.xy+vec2(7.3*B.z-.23*t,3.5*B.z-.16*t));
   alpha=U.y*sat(1.-r*r)*(.16+.84*cloud);
   col=vec3(.727,.91,.909);
  }else if(U.x<.5&&treeSeason.w>B.z){
   alpha=U.y*(1.-smoothstep(.17,.98,r));
   col=vec3(.922,.973,1.);
  }else{
   col=vec3(.767,.963,1.);
   alpha=(1.-smoothstep(.13,1.,r))*U.y;
  }
 `,`
  int idx=int(U.y);
  vec2 q=B.xy;
  float life=fract(t*(.768+B.z*.356)+B.z*5.1);
  float amount=streamSky.w*(1.-treeSeason.w);
  float radius=.126;
  if(U.x<2.){
   if(U.x==0.){
    // Fade individual particles between modes instead of interpolating
    // two unrelated lifetimes, which made drops jump back up the sky.
    float snowfall=treeSeason.w>B.z?1.:0.;
    float drift=fract(t*(.121+B.z*.091)+B.z*5.1);
    float size=.013+.023*B.z;
    p.y+=mix(3.71*(1.-life)+q.y*.154,3.71*(1.-drift)+q.y*size,snowfall);
    p.x+=mix(q.x*.0075+.081*(p.y-1.65),size*q.x+.18*sin(17.*B.z+.99*t),snowfall);
    p.z+=snowfall*(.129*cos(.63*t+31.*B.z)+size*q.y);
    amount=mix(.398*streamSky.w,(.31+.51*streamSky.w)*smoothstep(.0,.06,drift)*(1.-smoothstep(.94,1.,drift)),snowfall);
    amount*=smoothstep(.0,.057,abs(treeSeason.w-B.z));
   }else amount*=.47;
  }else if(U.x<4.){
   life=fract(t*(.38+.15*B.z)+B.z);
   amount=(.614+.215*streamSky.z)*(1.-treeSeason.w);
   if(U.x==2.){
    float drop=max(0.,(life-.687)/.313);
    p.xy+=vec2(.009*q.x,(U.y-1.65)*(1.-drop*drop)+q.y*(.011+.035*drop));
   }
  }else if(U.x==4.){
   vec4 ring=striderWakes[idx];
   life=ring.z;
   p.xz=ring.xy;
   radius=ring.w;
   amount=.31*(1.-.82*treeSeason.w)*smoothstep(.0,.08,life);
  }else if(U.x>13.5){
   vec4 point=striderFeet[idx];
   p=point.xyz;
   p.xz+=q*(.0043+.004*point.w);
   p.y+=.00035;
   amount=.91*point.w;
  }else if(U.x>12.5){
   // The tip of the abdomen meets the surface, not the centre of the shell.
   vec4 tail=beetleTips[idx];
   float spread=fract(B.z+.91*t);
   p.xz=tail.xz+q*(.009+.097*spread);
   p.y=1.653+.008*sin(p.x*4.6-p.z*3.61-1.8*t)+.004*cos(6.31*p.z+1.8*p.x+.95*t);
   amount=.58*tail.w*smoothstep(.0,.09,spread)*(1.-smoothstep(.2,1.,spread));
  }else if(U.x>11.5){
   float drift=fract(t*(.072+.045*B.z)+B.z*19.);
   float depth=.48+.49*(1.+sin(28.*B.z));
   float shine=.5+.5*sin(2.14*t+B.z*60.);
   p.y=depth+.067*sin(6.28*drift+29.*B.z);
   p.x+=1.09*drift+.142*cos(8.*drift+46.*B.z);
   p.z+=.31*drift;
   p.xy+=q*(.003+.004*shine);
   amount=(.118+.27*shine+.14*streamSky.y)*sin(3.14159*drift);
  }else if(U.x>10.5){
   float phase=fract(t*(.051+.067*B.z)+B.z*13.);
   float fall=smoothstep(.0,.528,phase);
   float floating=smoothstep(.51,.55,phase);
   float arrival=max(0.,phase-.528);
   float a=B.z*17.+fall*12.+2.*phase;
   q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;
   float size=.014+.029*treeSeason.z+.014*B.z;
   q.x*=mix(.36+.64*abs(sin(a*.84)),1.,floating);
   p.x+=.41*sin(a*.75)+.64*phase+size*q.x;
   p.y+=.019+(1.-fall)*(2.35+.83*B.z)+size*q.y*(1.-.84*floating);
   p.z+=.17*cos(a)+2.5*arrival+q.y*size*floating;
   amount=(treeSeason.x+treeSeason.z)*smoothstep(.0,.089,phase)*(1.-smoothstep(.82,.99,phase));
   float depth=-(modelViewMatrix*vec4(p,1.)).z;
   if(!isOrthographic)amount*=1.-.82*smoothstep(.13,.55,size*projectionMatrix[1][1]/max(.1,depth));
  }else if(U.x>9.5){
   p.xz=sip.xy+q*(.038+.37*sip.z);
   p.y+=.012+.008*sin(4.6*p.x-3.61*p.z-1.8*t)+.004*cos(6.31*p.z+1.8*p.x+.95*t);
   amount=.91*sip.w;
  }else if(U.x>8.5){
   p=mayfly.xyz;
   amount=mayfly.w;
   if(B.z==0.){
    p+=vec3(.023*q.x,.007*q.y,.007*q.y);
   }else{
    float reach=.5+.5*q.y;
    p+=vec3(.012*q.x-.018*reach,reach*(.021+.01*sin(41.*t)),B.z*.032*reach);
    amount*=.76;
   }
  }else if(U.x>7.5){
   float h=.5+.5*q.y;
   p.y+=3.72*h;
   p.x+=q.x*(.24+.62*B.z+.58*(1.-h))+1.89*(1.-h)+.053*sin(.48*t+B.z*19.);
   amount=streamSky.y*(.38+.59*B.z);
  }else if(U.x>6.5){
   float u=fract(.293*t+B.z);
   p.x+=q.x*(.45+.56*u)+.27*sin(t*.58+B.z*13.)+.32*u;
   p.y+=.059+.36*u+q.y*(.17+.32*u);
   p.z+=.11*q.y;
   amount=(.208+.156*streamSky.z)*4.*u*(1.-u);
  }else{
   p=splashPoint[idx];
   life=impactAge[idx];
   radius=.514;
   amount=.963;
   if(U.x==6.){
    float splash=clamp((life-B.z*.06)*2.5,0.,1.);
    p.y+=.947*splash*(1.-splash)*(.21+.79*B.z);
    p.xz+=splash*(.124+.269*B.z)*vec2(cos(B.z*73.),sin(B.z*73.));
    p.xy+=vec2(.008,.019)*q;
    amount*=1.-splash;
   }
  }
  if(U.x>.5&&U.x<1.5||U.x>2.5&&U.x<5.5){
   p.xz+=radius*(.13+.87*min(life,1.))*q;
   if(U.x==4.)p.y=1.6505+.008*sin(4.6*p.x-3.61*p.z-1.8*t)+.004*cos(6.31*p.z+1.8*p.x+.95*t);
   else p.y+=.008+.005*sin(4.6*p.x-3.61*p.z-1.8*t);
   amount*=1.-smoothstep(.046,1.,life);
  }
  U.y=amount;
  if(amount<.003)p=position;
 `,{transparent:true,depthWrite:false,forceSinglePass:true},
 {impactAge:impacts,striderFeet:{value:striderFeet},striderWakes:{value:striderWakes},splashPoint:splashes,
  mayfly:{value:brook.mayfly},sip:{value:brook.sip},beetleTips:{value:beetleTips}},
 '','uniform vec4 impactAge,mayfly,sip,beetleTips[3],striderFeet[48],striderWakes[16];uniform vec3 splashPoint[4];'))
 obj.renderOrder=3
 obj.frustumCulled=false
}

export function bedShadows({k,material,motion,residents}){
 const sizes={sculpin:[.69,.246],'river-crab':[.435,.571],'river-shrimp':[.575,.176],'river-snail':[.526,.221]}
 const animals=residents.filter(r=>Object.hasOwn(sizes,r.model))
 const patches=animals.concat(crabContacts(animals),palmShadows(residents))
 for(const patch of patches){
  const {length,model}=patch
  const [w,h]=patch.sizes??sizes[model]
  k.add(k.grid(1,1,(u,v)=>[(2*u-1)*w*length,.411,(2*v-1)*h*length]),
   (x,y,z,j)=>[(j%2)*2-1,j<2?-1:1,0])
 }
 const obj=k.flush(null,false,material(`
  col=vec3(.012,.031,.021);
  alpha=B.z*(1.-smoothstep(.06,1.,dot(B.xy,B.xy)));
 `,'',{transparent:true,depthWrite:false,forceSinglePass:true}))
 obj.frustumCulled=false
 const {position,tint}=obj.geometry.attributes
 const rest=position.array.slice(),contact=new Vector3()
 motion.push(()=>{
  for(const [i,patch] of patches.entries()){
   patch.update?.()
   const {o,x:dx=0,z:dz=0}=patch
   if(patch.model==='river-snail'){
    // Follow the measured tangent of the supporting rock, including
    // the snail's slow change in heading. The bed is well below here.
    for(let j=i*4;j<i*4+4;j++){
     contact.set(rest[3*j],.0013,rest[3*j+2]).applyQuaternion(o.quaternion).add(o.position)
     position.setXYZ(j,contact.x,contact.y,contact.z)
     tint.setZ(j,.73)
    }
    continue
   }
   const s=Math.sin(o.rotation.y),c=Math.cos(o.rotation.y)
   const opacity=(o.scale.x<.001?0:patch.opacity??.71)/(1+24*Math.max(0,o.position.y-.424))
   for(let j=i*4;j<i*4+4;j++){
    const x=rest[3*j]+dx,z=rest[3*j+2]+dz
    position.setXYZ(j,x*c+z*s+o.position.x,.411,z*c-x*s+o.position.z)
    tint.setZ(j,opacity)
   }
  }
  position.needsUpdate=tint.needsUpdate=true
 })
}
