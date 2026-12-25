import * as T from 'three'

const {PI,sin,cos,min,max,abs,sqrt,round,exp}=Math
const tau=PI*2
const clip=x=>min(1,max(0,x))
function blend(a,b,r){
 const h=max(0,r-abs(a-b))
 return min(a,b)-h*h/(4*r)
}
const cut=(a,b,r)=>-blend(-a,b,r)

// Coordinates are distance along the ring, distance from its centreline
// and elevation. The visitor sees increasing station numbers to the left.
// Build one erosion field for the entire outcrop, so the front, ledge,
// roof and inner walls of the den are parts of the same sheet.
function limestone(k,den){
 const {V,add}=k
 const lenses=[
  // Centre, radii. The broad foot continues down into the sand.
  [-.17,5.12,-1.535,1.84,1.18,3.62],
  [-.37,4.61,.96,1.715,1.089,1.131],
  [-.71,4.235,1.632,1.01,.735,.477],
  [-.904,3.945,1.876,.466,.416,.206],
  [.583,4.64,1.343,1.081,.881,.683],
  [-.764,5.47,2.176,1.79,.764,1.207],
  [-1.782,4.88,1.982,.721,.681,1.192],
  [-1.533,4.366,2.194,.386,.399,.708],
  [-1.641,4.53,2.77,.718,.48,.426],
  [.721,5.576,1.744,1.057,.828,1.36],
  [1.124,4.517,1.874,.908,.651,1.254],
  [.57,4.431,2.869,.971,.668,.438],
  [.17,4.846,2.877,.878,.693,.476],
  [.433,4.151,2.026,.437,.414,.573],
  [-.464,4.822,2.984,.791,.661,.421]
 ]
 const hollows=[
  [-1.539,4.037,2.503,.254,.278,.193],[-1.72,4.323,2.091,.205,.188,.159],
  [-1.107,4.162,2.947,.189,.247,.19],[-1.087,4.836,2.623,.218,.176,.18],
  [-.511,4.598,2.364,.225,.432,.175],[-.269,4.873,2.321,.254,.321,.191],
  [-.23,4.133,2.982,.177,.242,.194],[.013,4.244,2.798,.131,.176,.139],
  [.633,3.863,2.469,.176,.217,.171],[.394,3.799,2.862,.143,.179,.13],
  [.084,3.852,1.813,.183,.137,.113],[-.44,3.739,1.689,.312,.351,.157],
  [-.917,3.596,1.824,.153,.164,.126],[-1.39,3.987,1.829,.214,.206,.174],
  [.673,4.122,1.507,.297,.297,.266],[1.36,4.012,1.875,.153,.198,.132]
 ]
 function ellipsoids(rows){
  return rows.map(([s,x,h,a,b,c])=>[s,x,h,1/(a*a),1/(b*b),1/(c*c),min(a,b,c)*.5])
 }
 const rocks=ellipsoids(lenses),pockets=ellipsoids(hollows)
 function group(set,s,x,h,r){
  let field=100
  for(let j=0;j<set.length;j++){
   const e=set[j],a=s-e[0],b=x-e[1],c=h-e[2]
   const v=(a*a*e[3]+b*b*e[4]+c*c*e[5]-1)*e[6]
   field=blend(field,v,r)
  }
  return field
 }
 function density(s,x,h){
  const broad=.056*sin(x*5.7-3.3*s+3*h)*cos(h*8.8+2.15*s)
  const p=s+.041*cos(8.4*s+6.81*x+2.36*h)
  const q=x+.038*sin(s*9.5-11.8*h+3*x)
  const y=h+.04*cos(h*8.17+3.37*s-8.65*x)
  let f=group(rocks,p,q,y,.107)
  // Cut an overhang above the head and a rising passage behind it.
  // The floor under the cleaning station stays close to the shrimp.
  if(h>1.31){
   const pocket=.148*cos(5.53*s+4.89*h)+.061*cos(11.24*h+9.15*s)+.042*sin(s*12.3-18.06*h)
   const seat=exp(-13*(s+.914)**2-17*(x-3.927)**2)
   const entrance=max(abs(s+.603)-.832+.116*sin(6.2*h+2.69*x),x-4.994-.084*s+pocket,
    1.989+.047*seat-h-.051*max(0,s+.61),h-2.727+.084*s+.097*cos(4.96*s+5.16*x))
   const axis=x-4.626-1.13*s
   const level=h-2.314+.271*s
   const channel=max(abs(s-.344)-.674,sqrt(axis*axis*.641+level*level)-.327)
   f=cut(f,blend(entrance,channel,.183),.119)
   f=cut(f,group(pockets,p,q,y,.038),.047)
  }
  const coarse=.023*sin(13.43*p+10.61*q-9.71*y)*cos(16.4*y+5.96*q)
  const grains=.011*cos(21.42*p+24.63*q+11.82*y)*sin(15.7*p-27.21*y)
  const rest=1-.947*clip(1.87-6*abs(s+.896))*clip(1.3-4*abs(h-2.004))*clip(1.42-3*abs(x-3.94))
  return max(f+(broad*.61+coarse+grains)*rest,3.308-x)
 }

 // Surface nets. Only cells touched by the rock boundary get a vertex.
 // A finer vertical spacing around the ledge preserves small pockets.
 const S=68,X=45
 const levels=[-5.72,-5.08,-4.31,-3.52,-2.82,-2.21,-1.66,-1.15,-.71,-.349,-.028,.263,.532,.756,.938,1.094]
 for(let j=0;j<=37;j++)levels.push(1.223+j*.071)
 const layer=S*X,count=levels.length*layer
 const field=new Float32Array(count),ids=new Int32Array(count).fill(-1)
 const station=i=>-2.941+i*.079,depth=i=>3.109+i*.084
 for(let j=0,o=0;j<levels.length;j++)for(let z=0;z<X;z++)for(let i=0;i<S;i++){
  field[o++]=density(station(i),depth(z),levels[j])
 }
 const edges=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7]
 const indices=[],vertices=[],occlusion=[]
 const row=[0,1,S,S+1,layer,layer+1,layer+S,layer+S+1]
 function quad(o,i,j){
  const a=ids[o],b=ids[o-i],c=ids[o-i-j],d=ids[o-j]
  if(min(a,b,c,d)<0)return
  if(field[o]>0)indices.push(a,b,c,a,c,d)
  else indices.push(a,d,c,a,c,b)
 }
 for(let j=0;j<levels.length-1;j++)for(let z=0;z<X-1;z++)for(let i=0;i<S-1;i++){
  const o=j*layer+z*S+i
  let mask=0
  for(let n=0;n<8;n++)if(field[o+row[n]]<0)mask|=1<<n
  if(mask===0||mask===255)continue
  let u=0,v=0,w=0,n=0
  for(let e=0;e<edges.length;e+=2){
   const a=edges[e],b=edges[e+1]
   if(!(((mask>>a)^(mask>>b))&1))continue
   const f=field[o+row[a]],t=f/(f-field[o+row[b]])
   u+=(a&1)+(b-a===1?t:0)
   v+=((a>>1)&1)+(b-a===2?t:0)
   w+=((a>>2)&1)+(b-a===4?t:0)
   n++
  }
  const ds=station(i+u/n),x=depth(z+v/n),h=levels[j]+w/n*(levels[j+1]-levels[j])
  ids[o]=occlusion.length
  vertices.push(...den(ds,x,h))
  // Staggered samples of the actual cavity attenuate reflected light.
  let blocked=0
  for(const r of [2,5])for(const offset of [1,-1,S,-S,layer,layer+S,layer-S,layer+1,layer-1]){
   if(field[o+r*offset]<0)blocked++
  }
  occlusion.push(1-.038*blocked)
  if((mask&1)!==((mask>>1)&1))quad(o,S,layer)
  if((mask&1)!==((mask>>2)&1))quad(o,layer,1)
  if((mask&1)!==((mask>>4)&1))quad(o,1,S)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setIndex(indices)
 g.computeVertexNormals()
 return add(g,[.426,.369,.307],0,(_x,_y,_z,i)=>occlusion[i])
}

// Locate every colony on the final triangulated wall. Short roots start
// inside the rock even where its face turns sharply under the overhang.
function colonies(k,den,stone){
 const {V,add,grid}=k
 const shell=new T.Mesh(stone,new T.MeshBasicMaterial({side:T.DoubleSide}))
 const cast=new T.Raycaster()
 let seed=283
 const roll=(a,b)=>a+(b-a)*((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 // The widest portion of the sponge is below the mouth. The edge
 // curls over into a narrowing pore at different heights on each side.
 const lip=[[1.27,-.263],[1.09,.039],[.87,.192],[1.013,.384],
  [1.054,.573],[.987,.748],[.841,.894],[.786,.959],[.689,1],
  [.572,.992],[.508,.931],[.461,.787],[.073,.501]]
 const column=[[.953,-.318],[.814,.113],[.644,.387],[.737,.692],
  [.888,.827],[.844,.913],[.492,.953],[.261,.911],[.111,.892],[.026,.71]]
 const shade=new Float32Array(stone.attributes.position.count)
 const pos=stone.attributes.position
 function seat(p,w){
  // Bake a soft contact shadow into the existing limestone vertices.
  // Nearby colonies share shade instead of multiplying dark halos.
  const r2=(w*1.991+.042)**2
  for(let i=0;i<pos.count;i++){
   const dx=pos.getX(i)-p.x
   if(dx*dx>r2)continue
   const dy=pos.getY(i)-p.y,dz=pos.getZ(i)-p.z
   const d2=(dx*dx+dy*dy+dz*dz)/r2
   if(d2<1)shade[i]=max(shade[i],(1-d2)**2)
  }
 }
 function tube(n,m,fn,tint,kind){
  const g=grid(n,m,(t,q)=>fn(t,tau*q)),normal=g.attributes.normal
  const a=V(),b=V()
  for(let j=0;j<=n;j++){
   const end=j+m*(n+1)
   a.fromBufferAttribute(normal,j).add(b.fromBufferAttribute(normal,end)).normalize()
   normal.setXYZ(j,...a);normal.setXYZ(end,...a)
  }
  add(g,tint,kind,(_x,_y,_z,i)=>(i%(n+1))/n)
 }
 function colony(s,y,size,count,colour,isPolyp=false){
  const rings=isPolyp?column:lip,n=rings.length-1
  for(let i=0;i<count;i++){
   const a=i*2.39996,u=s+1.94*size*sqrt(i)*cos(a),v=y+1.39*size*sqrt(i)*sin(a)
   const origin=den(u,3.246,v)
   const direction=den(u,4.9,v).sub(origin).normalize()
   cast.set(origin,direction)
   const hit=cast.intersectObject(shell,false)[0]
   if(!hit)continue
   const stem=hit.normal.clone().normalize()
   if(stem.dot(direction)>0)stem.negate()
   stem.addScaledVector(direction,-.82).add(V(0,roll(-.453,.831),0)).normalize()
   const wide=V(0,1,0).cross(stem).normalize(),deep=stem.clone().cross(wide)
   const w=size*roll(.703,1.239),length=w*(isPolyp?roll(1.02,1.571):roll(2.12,4.317))
   const sway=w*roll(-.491,.514)
   const c=colour.map(x=>x*roll(.862,1.104))
   seat(hit.point,w)
   const phase=11.371*s+21.458*y+3.289*i
   const aperture=.774+.264*sin(phase*3.581)
   const tilt=.097+.058*sin(phase*.617)
   const height=length*(isPolyp?.843:.797+.132*sin(phase))
   const bend=.31*w*cos(phase*.43)
   function wall(j,theta){
    const [r,h]=rings[j]
    const f=theta+phase
    const distortion=.099*cos(3*f+3.43*h)+.081*sin(5*theta+1.43*h-phase)
     +.047*cos(8*f-2.78*h)+.032*sin(11*f+6*h)
    const pore=isPolyp?1:1+(aperture-1)*clip((j-4)*.23)
    const width=w*r*pore*(1+distortion*(isPolyp?.517:1))
    const edge=isPolyp?j>=4?1:.3:clip((j-2)*.196)
    const rise=tilt*cos(f)+.041*sin(3*theta-phase)+.027*sin(6*f+1.11)
    const z=height*(h+edge*rise*(isPolyp?.414:1))
    return hit.point.clone().addScaledVector(stem,z)
     .addScaledVector(wide,width*cos(theta)+sway*h*h+bend*sin(3.2*h))
     .addScaledVector(deep,width*sin(theta)*(.87+.116*cos(phase))+.173*w*h-bend*h*h)
   }
   tube(n,isPolyp?13:18,(t,b)=>wall(round(t*n),b),c,isPolyp?2:1)
   if(!isPolyp)continue

   // Individual, tapered feeding tentacles bend upwards and inwards.
   // Their roots emerge in two staggered rows around the oral disc.
   const arms=11+round(1.41+.995*sin(2.74*phase))
   for(let l=0;l<arms;l++){
    const f=l*13.17+phase,theta=tau*(l+.148*sin(f))/arms+phase
    const base=wall(l%2?4:5,theta)
    const radial=wide.clone().multiplyScalar(cos(theta)).addScaledVector(deep,sin(theta))
    const tangent=wide.clone().multiplyScalar(-sin(theta)).addScaledVector(deep,cos(theta))
    const width=w*(.101+.018*cos(3.361*f))
    const lift=w*(.605+.236*cos(f*4.306)+.093*sin(phase+l))
    const curl=w*(.31+.194*sin(2.711*f))
    const drift=w*.136*sin(f*2.36)
    tube(4,4,(t,b)=>{
     const r=width*(1-.96*t**1.46)
     return base.clone().addScaledVector(stem,lift*(t-.063)+r*sin(b)*.341)
      .addScaledVector(radial,curl*sin(2.17*t)+r*cos(b))
      .addScaledVector(tangent,drift*t*t+r*sin(b))
    },c,3)
   }
  }
 }
 // Muted ochre, lavender and olive tissue in the dim cool lining.
 colony(-.088,2.669,.031,5,[.551,.259,.104])
 colony(-1.284,2.403,.033,4,[.386,.251,.336])
 colony(-.475,2.075,.021,4,[.577,.361,.179])
 colony(-1.211,1.962,.019,4,[.556,.234,.137])
 colony(.338,2.875,.047,4,[.369,.334,.421])
 colony(.889,1.907,.052,4,[.538,.314,.164])
 colony(-1.839,2.559,.047,4,[.564,.377,.199])
 colony(-1.379,2.211,.021,5,[.321,.426,.227],true)
 colony(-.325,2.702,.018,4,[.519,.427,.248],true)
 colony(-.133,2.028,.018,5,[.266,.422,.376],true)
 colony(-1.142,2.584,.022,5,[.332,.431,.293],true)
 const uv=stone.attributes.uv
 for(let i=0;i<pos.count;i++)uv.setY(i,uv.getY(i)*(1-.468*shade[i]))
 shell.material.dispose()
}

export function cleaningLedge({k,material,den}){
 const stone=limestone(k,den)
 colonies(k,den,stone)
 return k.flush(null,true,material(reef,current))
}

const current=`
 if(U.x>2.5){
  float swell=1.417*t+4.37*L.x-6.93*L.y;
  float reach=.00164*U.y*U.y;
  p.xz+=reach*vec2(sin(swell),.71*cos(.892*swell));
  norm.y+=.147*U.y*norm.x*cos(swell);
 }
`

const reef=`
 // Project the limestone in two planes, then break its edges with
 // fine pits and islands of encrusting algae in world coordinates.
 vec2 face=vec2(.54*P.x-.841*P.z,P.y);
 vec2 plane=P.xz+P.y*vec2(.382,.697);
 float stain=fb(4.28*face+plane*2.16);
 float grain=n(219.*plane+145.*face);
 float freckles=n(123.*face+137.*plane);
 float passing=passingShade(P);
 float ca=caustic(P,1.81)*(1.-.91*passing);
 float sky=smoothstep(-1.89,2.91,P.y);
 float rim=pow(sat(1.+dot(norm,rd)),3.);
 float depth=smoothstep(4.1,5.28,radial(P));
 float warm=smoothstep(.39,.828,stain+.126*grain);
 float exposure=.623+.377*sky;
 float cavity=1.-.362*depth*(1.-top);
 vec3 nn=norm;
 if(U.x<.5){
  vec3 a=habitatTex(vec2(1.),.919*face+.102*stain);
  vec3 b=habitatTex(vec2(1.),1.158*plane-.091*stain);
  vec3 stone=mix(a,b,.216+.681*abs(norm.y));
  float film=fb(plane*19.31+face*9.71+stain*1.274);
  float pores=1.-smoothstep(.061,.351,n(56.*face+24.*plane+.654*film));
  float grit=valueOf(stone);
  float chip=smoothstep(.63,.89,grain+.231*freckles);
  float relief=.0123*grit+.0094*film+.0019*grain-.0046*pores+.00069*chip;
  nn=microNormal(P,norm,relief);
  float algae=smoothstep(.462,.728,film+.236*stain);
  float crust=smoothstep(.654,.791,stain+.122*freckles);
  vec3 pigment=mix(B,vec3(.263,.351,.223),algae);
  pigment=mix(pigment,vec3(.468,.198,.212),crust);
  pigment+=vec3(.073,.057,.026)*warm;
  float sunward=sat(dot(nn,sun));
  float bounce=sat(dot(nn,normalize(vec3(-.673,.338,-.611))));
  float light=.54+.391*sunward+.18*bounce+.144*top;
  col=pigment*(.469+1.54*stone)*(.643+.658*film+.163*grain-.366*pores);
  col+=vec3(.128,.121,.094)*chip*(.74+.31*film);
  col*=light*U.y;
  col+=pigment*(.169+.34*sunward)*ca*U.y;
  col+=vec3(.029,.063,.071)*rim*(.271+.57*top);
 }else{
  float h=U.y;
  float fleck=n(411.*face+306.*plane);
  float granule=n(232.*face-127.*plane);
  float pits=1.-smoothstep(.063,.277,granule+.216*freckles);
  float rough=.000721*grain+.00043*fleck-.00138*pits;
  nn=microNormal(P,norm,rough*(U.x<1.5?1.:.217));
  float sunward=sat(dot(nn,sun));
  float light=.614+.166*top+.272*sunward+.223*ca;
  if(U.x<1.5){
   // Sponge tissue continues over the rolled edge and into the
   // osculum. Avoid painting a continuous light outline on the rim.
   float dark=smoothstep(.711,.971,h);
   float lip=1.-smoothstep(.007,.126,abs(h-.671+.024*(grain-.5)));
   float density=.679+.283*grain+.146*stain+.183*fleck-.437*pits;
   float base=.268+.735*smoothstep(.013,.429,h);
   vec3 tissue=B*density*base;
   tissue=mix(tissue,tissue*vec3(1.02,1.176,1.42),lip*freckles);
   col=tissue*(1.-.927*dark);
   col+=vec3(.062,.057,.034)*lip*grain;
  }else if(U.x<2.5){
   float disc=smoothstep(.344,.637,h);
   float mouth=smoothstep(.729,.992,h);
   col=B*(.362+.183*grain+.394*disc)*(1.-.847*mouth);
   col+=vec3(.091,.062,.021)*freckles*disc*(1.-mouth);
  }else{
   float tip=smoothstep(.331,.966,h);
   col=B*(.44+.449*tip+.231*grain);
   col+=vec3(.153,.123,.064)*tip*(.431+.61*freckles);
   col+=vec3(.056,.067,.035)*rim;
  }
  col*=light;
 }
 col=bounceLight(col,nn,rd)*(1.-.301*passing)*exposure*cavity;
 col=mist(col,rd,d)+rays(rd,d);
`
