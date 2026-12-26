import {Vector4} from 'three'
import {leapContacts,leapPeriod} from './ayu-leap.js'
import {stream} from './meadow-route.js'

const {sin,cos,PI,floor}=Math
const level=stream.water

// One ring and one set of droplets per phase of the jump. A previous
// landing can still be dissipating as the next fish leaves the water.
export function surfaceHits(time,out){
 for(const v of out)v.z=1
 for(const hit of leapContacts){
  const v=out[Number(hit.entry)]
  // The nose reaches the surface just before the centre of the fish.
  const dt=time-hit.time+.033
  const age=dt-leapPeriod*floor(dt/leapPeriod)
  if(age<v.z)v.set(hit.x,hit.z,age,hit.entry?1:.77)
 }
 return out
}

// Draw in the same transparent batch as the waterfall. No random stream
// is consumed, so adding these drops leaves all other displays unchanged.
export function wakeGeometry(k,motion){
 const value=[new Vector4(),new Vector4()]
 const update=t=>surfaceHits(t,value)
 update(0)
 motion.push(update)
 const segments=18
 for(let slot=0;slot<2;slot++){
  const {x,z}=leapContacts.find(c=>Number(c.entry)===slot)
  for(const delay of [0,.099]){
   k.add(k.grid(segments,1,(u,v)=>{
    const r=.41+.044*v,a=u*PI*2
    return [x+r*cos(a),level+.007+v*.017,z+r*sin(a)]
   }),(_,y,z,i)=>[i%(segments+1)/segments,floor(i/(segments+1)),delay],5,slot)
  }
  for(let i=0;i<(slot?52:30);i++){
   const seed=((i+slot*.43)*.618033989)%1
   k.add(k.grid(1,1,(u,v)=>[x+(u-.5)*.02,level+.18+.02*v,z]),
    (_,y,z,i)=>[i%2-.5,floor(i/2)-.5,seed],i<30?6:7,slot)
  }
 }
 return {value}
}

export const wakeVertex=`
   vec4 hit=leapWake[int(uv.y+.5)];
   float age=hit.z;
   if(age>=.92){
    // Collapse the geometry when no leap is in progress.
    p=vec3(hit.x,${level},hit.y);
    U.y=0.;
   }else if(uv.x<5.5){
    float dt=max(0.,age-B.z);
    float phi=B.x*6.2831853;
    vec2 dir=vec2(cos(phi),sin(phi));
    float head=exp(-8.5*dt);
    float riff=.75+.17*sin(phi*7.+11.*dt)+.13*sin(13.*phi-14.*dt);
    float width=.034+.019*head;
    float radius=.024+.48*dt+.012*riff+(B.y-.5)*width;
    p.xz=hit.xy+dir*radius-vec2(.096,-.04)*dt;
    p.y=${level}-.004+B.y*riff*(.028+.089*head)*hit.w;
    U.y=hit.w*smoothstep(0.,.042,dt)*(1.-smoothstep(.23,.795,dt))*(1.-B.z*4.);
   }else if(uv.x>6.5){
    // Air dragged below the surface follows the descending fish, then
    // spreads and floats back up after it has passed.
    float dt=max(0.,age-.039*fract(11.*B.z));
    float plunge=1.-exp(-6.4*dt);
    float sink=(.096+.506*B.z)*plunge-.417*dt;
    float angle=B.z*74.+hit.x*2.;
    vec2 spread=vec2(cos(angle),sin(angle))*(.017+.19*dt);
    float size=.006+.017*fract(31.*B.z);
    p.xz=hit.xy+spread-vec2(.54,.058)*sink-vec2(.16,-.06)*dt;
    p.x+=size*B.x;
    p.y=${level}-sink+size*B.y;
    U.y=smoothstep(0.,.04,sink)*(1.-smoothstep(.37,.9,dt));
    if(U.y==0.)p=vec3(hit.x,${level},hit.y);
   }else{
    float angle=B.z*74.+hit.x*2.;
    float lag=.007+.082*B.z;
    float dt=max(0.,age-lag);
    float speed=(.91+.9*fract(B.z*13.))*hit.w;
    float life=clamp(4.905*dt/speed,0.,1.);
    float size=.004+.012*fract(B.z*8.);
    vec2 lateral=vec2(cos(angle),sin(angle))*(.27+.66*B.z);
    p.xz=hit.xy+dt*(lateral+vec2(-.43,-.07));
    p.x+=size*B.x;
    p.y=${level}+size*B.y*(1.17+1.86*abs(2.*life-1.))+dt*(speed-4.905*dt);
    U.y=smoothstep(0.,.14,life)*(1.-smoothstep(.61,1.,life));
    if(U.y==0.)p=vec3(hit.x,${level},hit.y);
   }
`
export const wakeFragment=`
   if(U.x<5.5){
    float fine=n(42.*P.xz+.8*t);
    col=mix(vec3(.44,.736,.711),vec3(.94,1.,.963),fine);
    alpha=U.y*(.26+.62*fine)*smoothstep(.01,.45,B.y)*(1.-smoothstep(.64,1.,B.y));
   }else{
    float r=dot(B.xy,B.xy)*4.;
    float film=.29+.49*smoothstep(.18,.64,r);
    float sparkle=1.-smoothstep(.009,.085,dot(B.xy-vec2(-.129,.163),B.xy-vec2(-.129,.163)));
    col=mix(vec3(.403,.742,.805),vec3(.947,.989,.994),film)+sparkle*.35;
    alpha=U.y*(1.-smoothstep(.49,1.,r))*clamp(film+.71*sparkle+(U.x<6.5?.126:-.093),0.,1.);
   }
`
