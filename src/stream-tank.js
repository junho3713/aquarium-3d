import {detailSkin} from './habitat-detail.js'
import {brookBank} from './bank-detail.js'
import * as T from 'three'
import {stream} from './meadow-route.js'
import {andrias,yawn,yawnPeak,yawnPeriod} from './andrias.js'
import {streamBed,basking} from './stream-bed.js'
import {streamFerns} from './ferns.js'
import {streamMaple} from './maple.js'
import {ayuSchool,jumpingAyu} from './ayu.js'
import {leapContacts,leapPeriod} from './ayu-leap.js'
import {cascade,creekSurface,fireflies} from './stream-water.js'
import {brookLife} from './brook-life.js'
import {brookBed} from './brook-bed.js'
import {brookFish} from './brook-fish.js'
import {brookBirds} from './brook-birds.js'
import {brookShore} from './brook-shore.js'
import {brookWeather,bedShadows} from './brook-weather.js'
import {brookClimate} from './brook-climate.js'
import {streamCover} from './stream-cover.js'
import {cropStream} from './stream-crop.js'
import {nursery} from './brook-nursery.js'

function grove({k,material}){
 // Continuous view behind both side returns. The ceiling is a canopy:
 // visitors right against the glass should not see the roof or the sea.
 const {grid,add,flush}=k
 for(const side of [-1,0,1]){
  add(grid(1,1,(u,v)=>[
   side?side*8.25:(u-.5)*16.5,5.38*v,side?-8.55*(side<0?u:1-u):-8.55
  ]),(x,y,z)=>[side?.5+side*(.381-.039*(8.55+z)):.5+x*.04618,1.02-(y-1.7)/3.72,0])
 }
 add(new T.PlaneGeometry(16.5,8.55).rotateX(Math.PI/2).translate(0,5.37,-4.275),
  (x,y,z)=>[.5+.04618*x,.036+.047*(8.55+z),1])
 brookBank(k)
 const bank=flush(null,false,material(detailSkin(`
  // Project rays through the three walls and roof into one continuous
  // photograph. A distant virtual eye reduces parallax at the seam.
  vec3 ray=normalize(mix(L-vec3(.0,1.74,5.8),forestRay,.48));
  vec2 uv=vec2(.5+atan(ray.x,-ray.z)*.418,1.132-1.929*asin(clamp(ray.y,-.99,.99)));
  uv=abs(mod(uv,2.)-1.);
  uv=clamp(1.-uv,.002,.998);
  float foliage=fb(L.xy*.91+.023*t);
  vec3 trees=groveTint(texture(cedarShade,uv).rgb,uv);
  float glow=pow(sat(1.-abs(uv.x-.224)),6.);
  float rim=smoothstep(.192,.452,ray.y)+.52*smoothstep(6.48,8.31,abs(L.x));
  trees*=1.03+.16*foliage-.34*rim;
  trees+=vec3(.172,.198,.173)*glow*(.83+.2*foliage);
  float mist=exp(-1.46*abs(L.y-2.72+.31*foliage));
  trees=mix(trees,vec3(.55,.704,.732),mist*(.092+.24*streamSky.x+.17*treeSeason.w));
  trees*=1.-.31*streamSky.x;
  trees+=vec3(.344,.261,.132)*streamSky.y*glow*(.37+foliage)*(1.-mood.y);
  // The return panes show the shadow of the bank through the pool.
  // Fold the coordinates around the corner so no vertical seam forms.
  vec2 bankUV=vec2(L.x+sign(L.x)*(L.z+8.55),L.y);
  float shelf=fb(bankUV*vec2(.92,2.19)+.45*foliage);
  float sunlit=smoothstep(.26,1.97,L.y)*(.41+.74*shelf+.28*foliage);
  vec3 pool=vec3(.025,.115,.128)+vec3(.043,.193,.164)*sunlit;
  pool+=vec3(.13,.216,.136)*sunlit*caustic(P,1.44)*(.61+.49*streamSky.y);
  pool*=1.-.28*streamSky.x;
  col=mix(pool,trees,smoothstep(1.64,2.86,L.y));
 `)+`
  // The fallen cedar runs behind the kingfisher. Keep the long
  // bark fissures under the moss visible from the close lens.
  if(U.x>59.5&&U.x<60.5){
   vec2 grain=L.xy+vec2(.61,.42)*L.z;
   float knot=fb(grain*vec2(7.,19.));
   float fibre=fb(grain*vec2(8.,143.)+vec2(knot,3.8*knot));
   float pits=n(grain*327.+.75*fibre);
   float crack=1.-smoothstep(.19,.43,fibre+.147*pits);
   float patina=smoothstep(.481,.76,knot+.129*pits+.174*top-.094*crack);
   col=mix(col,vec3(.219,.315,.104)*(.47+.61*pits)*(.68+.59*top),patina*.84);
   col*=.41+.633*fibre+.469*pits-.293*crack;
  }
  if(U.x>59.5&&L.y>1.68){
   if(U.x>60.5){
    col=mix(col,col.g*vec3(1.32,.762,.24),treeSeason.z*(.3+.49*n(L.xz*6.1)));
    col=mix(col,vec3(.352,.319,.248)*(.51+col.g*.667),treeSeason.w);
   }
   float cover=smoothstep(.39,.74,top+.25*n(L.xz*12.7));
   col=mix(col,vec3(.709,.809,.89)*(.57+.45*top),treeSeason.w*cover);
  }
 `,'forestRay=(modelMatrix*vec4(p,1.)).xyz-cameraPosition;forestRay=forestRay*mat3(modelMatrix);',
  {},{},'uniform sampler2D cedarShade; varying vec3 forestRay;','varying vec3 forestRay;'))
 cropStream(bank)
}

function amphibians(context,targets,night,ground){
 const {residents,group}=context
 let geometry
 for(const [i,[x,z,yaw,size]] of basking.entries()){
  const o=andrias(context,geometry,night)
  if(i)group.add(o)
  geometry=o.geometry
  o.scale.setScalar(size)
  o.position.set(x,.41,z)
  o.rotation.y=yaw
  const g=context.brook.salamander(x,z,yaw,size)
  g.feet=o.material.uniforms.feet.value
  const clock={offset:i?29:0,period:yawnPeriod,peak:yawnPeak}
  context.motion.push(t=>{
   o.material.uniforms.gape.value=yawn(t+clock.offset)
   o.position.set(x+g.at*Math.cos(yaw),.41,z-g.at*Math.sin(yaw))
   o.rotation.y=g.heading
   o.material.uniforms.steps.value.set(g.phase,g.drive,g.attention)
   const a=g.heading-yaw
   ground.material.uniforms.prints.value[i].set(o.position.x,o.position.z,Math.cos(a),Math.sin(a))
  })
  const info={o,model:'andrias',featured:i===0,length:size*1.43}
  residents.push(info)
  if(i)continue
  // Local target at the shoulder, or between the near eye and snout.
  for(const [id,px,py,pz,h,w] of [
   ['andrias',-.066,.099,0,.952,1.849],
   ['salamander-face',.401,.092,.027,.313,.531]
  ]){
   const p=new T.Vector3(px,py,pz)
   const lens=id==='andrias'?[2.284,h,w]:[1.69,h,w]
   const face=id==='salamander-face'
   targets.set(id,{info,tracking:lens,still:lens,leap:face?clock:null,aim(t,out){
    out.copy(p)
    if(face){
     out.y+=.031*yawn(t+clock.offset)
     out.z+=.041*g.attention
    }
    return out.applyQuaternion(o.quaternion).add(o.position).add(group.position)
   }})
  }
 }
}

export function streamTank(targets,night,seed=0,eye,extension=0,climate=brookClimate()){
 return context=>{
  context.group.position.set(stream.x,0,-stream.glass)
  const life=context.brook=brookLife(14401+seed,climate)
  context.perchShade=context.k.V(1,1,0)
  const bank={...context,climate,material:climate.decorate(context.material)}
  context.motion.push(climate.update)
  // Update the pool, then test bill contact, then upload both batches
  // from that same frame. No one-frame duplicate at the grab.
  const flights=[]
  context.motion.push(t=>{
   life.update(t,eye?eye.x-stream.x:0,eye?eye.z+extension+stream.glass:4,birdClocks)
   for(const fly of flights)fly(t)
  })
  grove(bank)
  const ground=streamBed(bank)
  streamCover(bank)
  const ripple=new T.Vector4(0,0,0,0)
  streamMaple(bank,ripple)
  streamFerns(bank)
  creekSurface(bank,ripple)
  // Keep the jumping pair and its wakes on a single local clock. Seeking
  // this shot should not reset the other fish, fireflies or the falls.
  const moves=[],leap={offset:0,period:leapPeriod,peak:(leapContacts[0].time+leapContacts[1].time)*.5}
  cascade(bank,moves)
  fireflies(bank)
  amphibians(context,targets,night,ground)
  const info=ayuSchool(context)
  const pair=jumpingAyu({...context,motion:moves})
  brookFish(context,targets)
  brookBed(context,targets,ground)
  brookShore(bank,targets,bank.material)
  nursery(bank,targets,seed)
  const birdClocks=brookBirds({...context,motion:flights},targets)
  brookWeather(bank,birdClocks)
  bedShadows(context)
  context.motion.push(t=>{
   for(const move of moves)move(t+leap.offset)
  })
  // A still, slightly elevated sightline shows the approach beneath the
  // water, the whole arc, and the widening ring after each landing.
  targets.set('ayu-leap',{
   info:pair,leap,tracking:[6.04,1.37,2.25],still:[6.04,1.45,2.4],
   aim(t,out){return out.set(-4.2,1.569,-4.65).add(context.group.position)}
  })
  targets.set('ayu',{
   info,tracking:[2.65,.292,.438],still:[2.71,1.101,1.97],
   aim(t,out,fixed){
    if(fixed)out.set(1.04,1.16,-1.88)
    else out.copy(info.o.position)
    return out.add(context.group.position)
   }
  })
 }
}
