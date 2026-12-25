import * as T from 'three'
import {anatomy,section} from './anatomy.js'

const {PI,cos,sin,abs,sqrt,min,max,exp}=Math,tau=2*PI
const V=(...p)=>new T.Vector3(...p)
const rand=i=>{const x=19733.734*sin(334.82*i+331.747);return x-Math.floor(x)}
const ease=(a,b,t)=>{const x=min(1,max(0,(t-a)/(b-a)));return x*x*(3-2*x)}
const spoke=theta=>V(sin(theta),0,cos(theta))
const tangent=theta=>V(cos(theta),0,-sin(theta))

function indexed(vertices,faces){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setIndex(faces)
 g.computeVertexNormals()
 return g
}

// Batch the many tapering shafts without creating a mesh or draw per
// spine. Their sockets lie inside the animal. Close the other end with
// a single shared tip, avoiding radial cracks and duplicated normals.
function shafts(k,tag,pointed=false){
 const xyz=[],tri=[],data=[],azimuth=[],previous=V(),transport=new T.Quaternion()
 function add(rows,sides,seed,az,reach,planted=false){
  let axis=V(),across=V(0,1,0),start=xyz.length/3
  for(let j=0;j<rows.length;j++){
   const [p,r,u]=rows[j],end=j===rows.length-1
   // A pointed terminal cone needs its last ring perpendicular to
   // the tip direction to keep the small specular highlight stable.
   const terminal=pointed&&j===rows.length-2
   axis.subVectors((rows[j+1]||rows[j])[0],terminal?p:(rows[j-1]||rows[j])[0]).normalize()
   if(planted&&u>.76)axis.set(0,-1,0)
   if(j)across.applyQuaternion(transport.setFromUnitVectors(previous,axis))
   else if(abs(axis.dot(across))>.995)across.set(0,0,1)
   previous.copy(axis)
   const b=V().crossVectors(axis,across).normalize()
   across.crossVectors(b,axis)
   for(let i=0;i<(end?1:sides);i++){
    const angle=i*tau/sides
    const v=p.clone().addScaledVector(across,r*cos(angle)).addScaledVector(b,r*sin(angle))
    xyz.push(v.x,max(.000016,v.y),v.z)
    data.push([u,seed,reach])
    azimuth.push(az)
   }
   if(j)for(let i=0;i<sides;i++){
    const root=start+i,next=start+(i+1)%sides
    if(end)tri.push(root,next,start+sides)
    else tri.push(root,next,next+sides,root,next+sides,root+sides)
   }
   if(j)start+=sides
  }
 }
 function flush(){
  k.add(indexed(xyz,tri),(_x,_y,_z,i)=>data[i],tag,(_x,_y,_z,i)=>azimuth[i])
  return tri.length
 }
 return {add,flush}
}

// A gently bowed podium with a narrow neck and flared adhesive disc.
// The skin and discs share the same flex so the attachment never opens.
function podium(batch,from,to,curve,width,seed,az,planted=false){
 const reach=from.distanceTo(to)
 const rows=[[0,1.26],[.38,.87],[.76,.67],[.889,1.49],[.968,1.52],[1,0]]
 batch.add(rows.map(([u,r])=>{
  const p=from.clone().lerp(to,u).addScaledVector(curve,sin(PI*u))
  if(planted&&u>=.76){
   // The final suction disc sits flush with the stone, even on a
   // podium that emerges at a shallow angle beneath the test.
   if(u>.76)p.copy(to)
   else p.lerp(to,.837)
   p.y=to.y+width*(u===.76?5.58:u===.889?1.97:u===.968?.51:0)
  }
  return [p,r*width,u]
 }),5,seed,az,reach,planted)
}

const lighting=`
 float part=floor(U.x+.5);
 float shade=passingShade(P);
 float ca=caustic(P,1.8)*(1.-.91*shade);
 float pool=(.887+.45*ca)*(1.-.284*shade);
 vec2 q=L.xz+L.y*vec2(.462,-.715);
 float grain=n(q*1671.);
 float fleck=n((L.xy+L.z*vec2(.776,.491))*2496.);
 float crust=n(q*271.);
 float rim=pow(sat(1.+dot(norm,rd)),2.7);
 float shine=pow(sat(dot(reflect(rd,norm),sun)),19.);
 float support=smoothstep(.0001,.0091,L.y);
`
const finish=`
 col*=.61+.39*support;
 // Both the fog and the shaft integrator start beyond the macro lens.
 if(d>2.)col=mist(col,rd,d)+rays(rd,d);
`

const velvet=lighting+`
 if(part==0.){
  // Five pale spots and paired trails of blue iridophores, broken
  // into individual dots rather than the solid lines of D. savignyi.
  float lat=B.x;
  float angle=atan(L.x,L.z+.0000001);
  float ray=angle*.79577472+.5;
  float meridian=(fract(ray)-.5)*1.25663706;
  float row=2.*floor(ray)+sign(meridian)*.5;
  float a=abs(meridian);
  float ridge=.063+.183*abs(lat-.76)+.014*sin(15.24*lat+row);
  // The two lines on each ray have slightly different arc lengths.
  // Vary the intensity, ellipticity and pigment of individual spots.
  float along=(lat-.764)*(11.7+.72*cos(row))+.216*sin(5.12*lat+row);
  vec4 dye=ns(vec2(floor(along)+56.,row+31.5));
  float x=(a-ridge)*9.9+.14*(crust-.5)+.238*(dye.x-.5);
  float y=fract(along)-.5+.263*(dye.y-.5)+.087*(grain-.5);
  float r=length(vec2(x,y*(.84+.43*dye.x)));
  float aa=clamp(.51*fwidth(r),.014,.147);
  float belt=smoothstep(.241,.359,lat)*(1.-smoothstep(1.42,1.618,lat));
  float size=.142+.129*dye.z;
  float spots=(1.-smoothstep(size-.052-aa,size+.043+aa,r))*belt;
  float pearl=length(vec2(a,lat-.76+.014*sin(2.*floor(ray))))+.027*(crust-.5)+.011*(grain-.5);
  float white=1.-smoothstep(.063,.094,pearl);
  float rough=.49*grain+.36*crust+.15*fleck;
  vec3 relief=microNormal(P,norm,.000129*rough+.000087*white);
  float light=sat(dot(relief,sun));
  vec3 ink=mix(vec3(.019,.011,.031),vec3(.126,.067,.092),rough*rough);
  col=ink*(.65+.61*light+.14*top)*pool+vec3(.072,.099,.172)*(.246*rim+.44*shine);
  float shimmer=(.694+.16*top+.137*light+.191*grain)*(.31+.76*smoothstep(.057,.41,dye.w));
  vec3 blue=mix(vec3(.083,.387,1.026),vec3(.062,.777,1.113),dye.y);
  col+=vec3(.014,.075,.173)*belt*(1.-smoothstep(.19,.61,r))*shimmer;
  col=mix(col,blue*shimmer,spots);
  col=mix(col,vec3(.861,.921,.879)*(.72+.23*rough+.141*light),white);
  col+=vec3(.041,.112,.203)*(spots+.27*white)*mood.y;
 }else if(part==1.){
  // Smooth dark cone with a thin amber rim. The central depression
  // returns into the body, where it is almost completely in shadow.
  float h=B.x+.009*(grain-.5);
  float band=smoothstep(.468,.527,h)*(1.-smoothstep(.698,.742,h));
  float seam=smoothstep(.542,.596,h)*(1.-smoothstep(.622,.694,h));
  vec3 resin=mix(vec3(.938,.242,.031),vec3(1.113,.656,.089),seam);
  col=mix(vec3(.048,.029,.061),resin,band)*(.64+.224*grain+.242*top)*pool;
  col+=vec3(.176,.209,.236)*(.371*rim+.528*shine);
  col*=1.-.78*smoothstep(.778,.894,h);
 }else if(part==2.){
  // Fine transverse barbs and a very narrow wet edge give black
  // calcareous spines depth without making them look metallic.
  float axis=B.x*B.z;
  float fine=1.-smoothstep(.00019,.00139,fwidth(axis));
  float barb=.5+.5*sin(4981.*axis+B.y);
  float band=.5+.5*sin((654.+66.*sin(B.y))*axis+2.46*B.y+.19*grain);
  float socket=1.-smoothstep(0.,.052,B.x);
  vec3 ink=mix(vec3(.016,.012,.029),vec3(.064,.032,.059),band);
  ink+=vec3(.036,.024,.036)*fine*barb;
  float wet=(.72+.28*grain)*(.098*rim+.22*shine);
  col=ink*(.611+.616*facing+.128*top)*pool;
  col+=vec3(.517,.647,.843)*wet*(.55+.45*band);
  col+=vec3(.112,.074,.107)*socket*(.49+.51*facing);
 }else{
  float tip=smoothstep(.77,.921,B.x);
  vec3 base=mix(vec3(.096,.058,.101),vec3(.357,.187,.132),B.x);
  col=mix(base,vec3(.557,.411,.239),tip)*pool*(.516+.247*grain+.281*top);
  col+=vec3(.196,.297,.331)*(.46*rim+.35*shine);
 }
`+finish

const spines=`
 if(uv.x==2.||uv.x==3.){
  float phase=.68*t+B.y;
  float bend=sin(.93*t+.341*B.y)*.008+sin(phase-.43*B.x)*.017+.007*sin(.74*t+uv.y);
  float swing=uv.x==2.?B.x*bend:.215*sin(phase*1.71)*B.x*(1.-.92*B.x);
  p.xz+=vec2(cos(uv.y),-sin(uv.y))*B.z*swing;
  if(uv.x==2.)norm.xz=mat2(1.,-bend,bend,1.)*norm.xz;
 }else if(uv.x==1.){
  p.x+=.00039*sin(1.33*t)*B.x;
 }
`

// Polar coordinates on the slightly flattened test. A clear meridian
// in each sector keeps its pale spot and the blue dotted lines exposed.
function testAt(a,lat){
 const r=.0379*sin(lat)*(1-.025*cos(5*a)+.022*cos(9*lat+4*a))
 return V(r*sin(a),.026+.0248*cos(lat)+.00056*cos(5*a)*sin(lat),r*cos(a))
}

export function seaUrchin({k,material}){
 const {surface}=anatomy(k)
 surface(32,60,(u,a)=>testAt(a,.001+(PI-.002)*u),
  (_x,_y,_z,i)=>[.001+(PI-.002)*(i%33)/32,0,0])
 const cone=[[.046,.0062],[.051,.0065],[.055,.0054],[.060,.00575],
  [.062,.0051],[.0628,.0041],[.0626,.0034],[.059,.003],[.056,.00004]]
 surface(24,28,(u,a)=>{
  const [h,r]=section(cone,u),v=r*(1+.028*sin(3*a+1.57*u)+.037*cos(2*a))
  return V(v*sin(a)+.0009*u,h+.00038*sin(a)*u,v*cos(a))
 },(_x,_y,_z,i)=>[(i%25)/24,0,0],1)
 const quills=shafts(k,2,true),short=shafts(k,2,true),feet=shafts(k,3)
 let index=0
 function spine(a,lat,primary){
  const id=(++index)*11,root=testAt(a,lat)
  const turn=a+.281*(rand(id)-.5)
  const pitch=1.612-lat+.314*(rand(id+1)-.5)
  const length=(primary?.096:.012)+(primary?.032:.021)*rand(id+2)
  const rise=max(.0026-root.y,length*sin(pitch))
  const width=(primary?.000873:.000366)*(.849+.272*rand(id+3))
  const dir=spoke(turn).multiplyScalar(sqrt(length*length-rise*rise))
  dir.y=rise
  const rows=primary?[[-.017,.96],[.004,1.54],[.029,1.13],[.238,.91],[.517,.754],[.801,.452],[1,0]]:
   [[-.092,1.19],[.071,1.26],[.647,.691],[1,0]]
  // The calcified shaft retains its own slight bow as it pivots in
  // the socket. Keep both ends fixed, including the low grazing tips.
  const bend=tangent(turn).multiplyScalar((rand(id+4)-.5)*.053*length)
  bend.y=(rand(id+5)-.42)*.021*length
  const skew=(rand(id+6)-.5)*.88
  const batch=primary?quills:short
  batch.add(rows.map(([u,r])=>[
   root.clone().addScaledVector(dir,u).addScaledVector(bend,4*max(0,u)*(1-u)*(1+skew*(u-.5))),
   width*r*(1+.058*sin(13.*u+id)),max(0,u)
  ]),primary?7:5,id*.437,turn,length)
 }
 for(let j=0;j<5;j++){
  const a=j*tau/5
  for(const side of [-1,1]){
   // Two rows of long primary spines to either side of each ray.
   for(let h=0;h<7;h++)for(let row=0;row<2;row++){
    const seed=1+h*71+j*207+side*23+row*251
    const lat=.457+.238*h+.115*row+.117*(rand(seed)-.5)
    const az=a+side*(.318+.194*row+.091*(rand(seed+1)-.5))
    spine(az,lat,true)
   }
   for(let i=0;i<22;i++){
    const seed=473+j*138+side*44+i*2
    const lat=.54+(i+rand(seed))*.083
    spine(a+side*(.234+.381*rand(seed+1)),lat,false)
   }
   for(let i=0;i<10;i++){
    const seed=1731+j*156+side*31+i*5
    const az=a+side*(.141+.127*rand(seed))
    const lat=1.417+i*.127+.056*rand(seed+1)
    const root=testAt(az,lat),end=root.clone().addScaledVector(spoke(az),.006+.018*rand(seed+2))
    end.y=i<4?root.y+.009*(rand(seed+3)-.5):.00013
    const bow=tangent(az).multiplyScalar(side*(.0019+.0033*rand(seed+4)))
    bow.y=.0027*sin(4.3*seed)
    podium(feet,root.lerp(V(0,.026,0),.048),end,bow,.000462,seed*.073,az,i>=4)
   }
  }
 }
 quills.flush()
 const fine=short.flush()+feet.flush()
 const o=k.flush(null,false,material(velvet,spines))
 o.userData.farCount=o.geometry.index.count-fine
 o.geometry.computeBoundingSphere()
 o.geometry.boundingSphere.radius+=.005
 return o
}

const cobalt=lighting+`
 if(part==0.){
  // Fine granulation and scattered groups of papular pores. The small
  // ossicles under this species' even blue surface do not form knobs.
  float bloom=fb(q*46.41);
  float tip=smoothstep(.518,.87,B.x);
  float flank=smoothstep(.35,.91,B.y);
  float patchiness=n(81.*(L.xz+vec2(-.284,.256)*L.y)+.477*bloom);
  // Short, oblique folds deepen along the sides of the bent arms.
  // Fade their relief toward the disk and the rounded terminal plate.
  float sweep=B.x*26.+.761*B.z+.599*sin(8.*B.x)+.465*crust+.963*bloom;
  float line=abs(fract(sweep)-.5);
  float pinch=smoothstep(.064,.439,B.x)*(1.-smoothstep(.77,.974,B.x));
  float fold=(1.-smoothstep(.019,.196,line))*pinch*(.29+.71*flank)*smoothstep(.146,.654,patchiness);
  vec2 cloud=(L.xz+vec2(.587,.228)*L.y)*191.;
  cloud+=.29*vec2(patchiness,bloom)+.065*vec2(grain,fleck);
  vec4 seed=ns(floor(cloud));
  vec2 poreCell=fract(cloud)-.5+.428*(seed.xy-.5);
  float width=length(poreCell);
  float aa=clamp(.486*fwidth(width),.023,.178);
  float size=.087+.112*seed.w+.046*tip;
  float clusters=(1.-smoothstep(size-aa,size+aa,width))*smoothstep(.143,.689,seed.z+.134*tip);
  float pin=smoothstep(.386,.735,n(q*2724.+.76*fleck));
  float pores=(.39+.61*pin)*clusters;
  float surfaceHeight=.000082*grain+.000041*fleck+.000149*crust-.000216*pores-.000287*fold;
  vec3 relief=microNormal(P,norm,surfaceHeight);
  float side=sat(dot(relief,sun));
  float edge=pow(sat(1.+dot(relief,rd)),2.62);
  float blueShade=smoothstep(.189,.787,.496*bloom+.233*patchiness+.157*crust+.114*grain);
  vec3 cobalt=mix(vec3(.038,.129,.439),vec3(.071,.426,.899),blueShade);
  cobalt+=vec3(.052,-.023,.064)*smoothstep(.263,.633,bloom-.167*patchiness);
  cobalt+=vec3(.025,.069,.077)*smoothstep(.25,.996,B.z);
  cobalt*=1.-pores*(.403+.226*tip)-.118*clusters-.223*fold;
  // The oral surface is paler, with small rectangular plates and
  // paired tube feet leading to the central mouth.
  float face=1.-smoothstep(-.764,-.371,B.z+.098*crust);
  float channel=1.-smoothstep(.253,.392,B.y);
  float plate=1.-smoothstep(.33,.481,abs(fract(B.x*34.+grain*.074)-.5));
  vec3 chalk=mix(vec3(.519,.521,.444),vec3(.774,.703,.547),plate);
  vec3 oral=mix(cobalt*1.26,chalk,1.-smoothstep(.452,.682,B.y));
  oral*=1.-.631*channel;
  vec3 skin=mix(cobalt,oral,face);
  col=skin*(.499+.438*side+.207*top+.094*grain)*pool;
  col+=vec3(.176,.327,.371)*(edge*.213+.116*shine)*(.692+.42*fleck);
  col+=vec3(.039,.081,.092)*smoothstep(.77,.94,grain+.071*crust)*side;
 }else if(part==1.){
  float angle=atan(B.y,B.x+.00001);
  float grooves=.5+.5*cos(angle*22.+3.*sin(B.z*6.)+2.4*fleck);
  col=mix(vec3(.402,.342,.237),vec3(.883,.786,.551),grooves);
  col=mix(col,vec3(.082,.242,.362),smoothstep(.841,.997,B.z));
  col*=pool*(.636+.236*grain+.219*top);
 }else{
  float disk=smoothstep(.774,.918,B.x);
  col=mix(vec3(.454,.354,.218),vec3(.962,.783,.46),disk)*(.56+.18*grain+.26*facing);
  col+=vec3(.274,.416,.453)*(.61*rim+.31*shine);
 }
`+finish

const crawl=`
 if(uv.x==2.){
  float stepPhase=B.y+.916*t;
  float flex=sin(stepPhase)*B.z*.334*B.x*(1.-.83*B.x);
  p.xz+=flex*vec2(cos(uv.y),-sin(uv.y));
  p.y+=B.x*.000684*smoothstep(.64,1.,cos(stepPhase));
 }
 float radius=length(p.xz);
 float lift=smoothstep(.092,.135,radius)*smoothstep(.00012,.009,p.y);
 p.y+=.00179*lift*sin(.633*t+53.*p.x-21.*p.z);
`

// Adjoining arm sections share both halves of their first ring, so
// the disk, webbing and tapered arms are one closed, continuous skin.
const lengths=[.132,.125,.128,.121,.129]
const bends=[-.013,.015,-.008,-.016,.012]
const lift=[.011,.001,.003,.001,.006]
const taper=[.0071,.0053,.0068,.0075,.0058]
const disc=.0206
const angle=i=>i*tau/5+.309
function armPoint(i,u,a){
 const c=cos(a),s=sin(a),theta=angle(i)
 const total=lengths[i],cap=.018-taper[i]
 const tip=ease(.84,1,u)
 const arc=max(0,(u-.84)/.16)*PI/2
 const along=(total-cap)*min(u/.84,1)+cap*sin(arc)
 const t=along/total
 const rise=.00074+.0014*t+.00053*sin(i*4+9*t)*t
 // Blend each interradial valley tangentially into a stout shoulder.
 // The proximal third carries the weight, then each arm narrows at
 // a different rate. Preserve the bent centerlines for rock shadows.
 const shoulder=1-exp(-10*t)
 const ridge=sin(13.4*t+3*i)*.00061+.00028*cos(29*t+i)
 const squeeze=.00044*cos(52*t+1.21*c+1.79*i)*ease(.25,.65,t)
 const arch=disc-.00357*shoulder-taper[i]*t**1.62+shoulder*(ridge+squeeze)
 const w=arch*cos(arc)*s
 const web=abs(s)*disc/Math.tan(PI/5)*max(0,1-along/.111)**3.2
 const curve=bends[i]*t*t+.0042*t*t*sin(5.78*t+2*i)
 const direction=(2*curve/max(t,.0001)+.024276*t*t*cos(5.78*t+2*i))/total
 const slope=Math.atan(direction)
 const x=along+web-w*sin(slope),z=curve+w*cos(slope)
 const groove=.0041*max(0,-c)**13*(1-tip)
 const height=.03327-.0037*shoulder-.00972*t**1.7+shoulder*(1.16*ridge+.83*squeeze)
 const profile=((1+c)*.5)**1.19
 const y=rise+height*(.457+cos(arc)*(profile-.457))+groove+lift[i]*t**7
 const p=spoke(theta).multiplyScalar(x).addScaledVector(tangent(theta),z)
 p.y=y+.000113*sin(719*p.x+461*p.z)*cos(913*p.z-303*p.x)
 return p
}

function arms(k){
 const points=[],attributes=[],tri=[],seam=new Map()
 const steps=59,sides=32
 for(let i=0;i<5;i++){
  let prev
  for(let h=0;h<=steps;h++){
   const row=[],u=h/steps
   for(let j=0;j<sides;j++){
    let key
    if(h===0){
     // j=0 and j=16 are the two shared poles at the disc centre.
     const branch=j===0||j===sides/2?0:j<sides/2?i:(i+4)%5
     key=branch*sides+min(j,sides-j)
     if(seam.has(key)){row.push(seam.get(key));continue}
    }
    if(h===steps&&j){row.push(row[0]);continue}
    const a=tau*j/sides
    row.push(points.length/3)
    if(!h)seam.set(key,row[j])
    points.push(...armPoint(i,u,a))
    attributes.push([u,abs(sin(a)),cos(a)])
   }
   if(prev)for(let j=0;j<sides;j++){
    const n=(j+1)%sides
    tri.push(prev[j],prev[n],row[j])
    if(h<steps)tri.push(prev[n],row[n],row[j])
   }
   prev=row
  }
 }
 k.add(indexed(points,tri),(_x,_y,_z,i)=>attributes[i])
 return tri.length
}

export function seaStar({k,material}){
 const silhouette=arms(k)
 // An off-centre, finely furrowed sieve plate between two arms.
 const {surface}=anatomy(k)
 const center=armPoint(0,0,.39269908),az=angle(0)+PI/5
 surface(10,26,(u,a)=>{
  const r=.000009+.00309*u*(1+.057*cos(3*a))
  const v=center.clone().addScaledVector(spoke(a+az),r)
  v.y+=.00127-.00331*u**4-.196*r*cos(a)+.000092*u*cos(22*a-1.7*u)
  return v
 },(x,y,z,i)=>[(x-center.x)*322,(z-center.z)*322,(i%11)/10],1)

 const feet=shafts(k,2)
 for(let i=0;i<5;i++)for(let j=0;j<18;j++)for(const side of [-1,1]){
  const seed=i*137+j*2+side*.46,tilt=angle(i)
  const u=.064+.049*j+.015*rand(seed)
  const from=armPoint(i,u,PI-side*.185)
  from.y+=.00123
  const to=from.clone().addScaledVector(tangent(tilt),side*(.002+.005*rand(seed+1)))
   .addScaledVector(spoke(tilt),.0043*(rand(seed+2)-.5))
  to.y=max(.000113,from.y-.0093)+.00049*rand(seed+3)
  const curve=spoke(tilt).multiplyScalar(.0028*(rand(seed+4)-.5))
  podium(feet,from,to,curve,.000694,seed*.73,tilt)
 }
 feet.flush()
 const o=k.flush(null,false,material(cobalt,crawl))
 o.userData.farCount=silhouette
 o.geometry.computeBoundingSphere()
 o.geometry.boundingSphere.radius+=.002
 return o
}
