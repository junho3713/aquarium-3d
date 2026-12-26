import * as T from 'three'
import {polarLighting,polarSky,polarLight} from './polar-night.js'

import {polarShelf,polarRock} from './polar-shelf.js'
import {swimmerAt} from './penguin-window.js'
import {penguinWake,wakeSurface} from './penguin-wake.js'
import {diveAt,level,divePeriod,splashAt,ease} from './penguin-path.js'
export {divePeriod,splashAt}

const {PI,sin,cos,abs,atan2}=Math
const turn=2*PI

// Continuous rump, breast, nape and crown. Each section stores its neutral
// centreline in uv.y so the same skin can stretch out for a dive.
const kinds=['penguin','king-penguin','adelie','king-chick']
function penguinBody({grid,add,V},kind){
 const king=kind===1,adelie=kind===2,young=kind===3
 const body=[
 // y, centre, front-to-back radius, breadth
  [.047,-.052,.001,.001],[.063,-.044,.082,.103],[.106,-.039,.133,.139],
  [.191,-.033,.177,.164],[.314,-.013,.199,.171],[.438,.002,.198,.162],
  [.556,.011,.175,.139],[.656,.021,.14,.118],[.724,.035,.111,.1],
  [.783,.048,.099,.093],[.828,.058,.103,.098],[.882,.064,.116,.106],
  [.93,.06,.111,.099],[.97,.054,.084,.076],[.992,.05,.046,.042],[1,.046,.0005,.0005]
 ]
 for(const p of body){
  const y=p[0]
  const gain=king?(y<.61?.901:y<.8?.81:.905):adelie?1.048:young?(y<.7?1.26:1.224):1
  p[2]*=gain;p[3]*=gain
  if((king||young)&&y<.29){
   // The lower breast hangs over the ankles, with a full skirt of
   // feathers instead of a flat cutoff across both legs.
   const apron=1-ease(.085,.29,y)
   p[0]-=(king?.006:.003)*apron
   p[2]*=1+.144*apron
   p[3]*=1+.086*apron
  }
  if(king)p[0]-=.013*Math.max(0,sin(PI*(y-.4)/.41))
  if(young){
   p[0]+=.033*sin(y*PI)
   const ruff=Math.exp(-((y-.669)**2)/.022)*(1-ease(.7,.766,y))
   p[2]*=1+.168*ruff;p[3]*=1+.161*ruff
  }
 }
 function row(v,j){
  const a=v*(body.length-1),i=Math.min(body.length-2,Math.floor(a)),u=a-i
  const p=n=>body[Math.min(body.length-1,Math.max(0,i+n))][j]
  const b=p(0),c=p(1),m=(c-p(-1))*.5,n=(p(2)-b)*.5
  return b+u*(m+u*(3*(c-b)-n-2*m+u*(2*(b-c)+m+n)))
 }
 // Match normals on the front meridian, even in a grazing highlight.
 function lathe(n,m,point){
  const g=grid(n,m,point),N=g.attributes.normal
  for(let j=0;j<=m;j++){
   const i=j*(n+1),a=V().fromBufferAttribute(N,i)
   a.add(V().fromBufferAttribute(N,i+n)).normalize()
   N.setXYZ(i,...a);N.setXYZ(i+n,...a)
  }
  return g
 }
 const dark=[.027,.037,.055],web=king||young?[.184,.166,.153]:adelie?[.828,.493,.362]:[.957,.381,.087]
 function coat(u,v){
  const a=turn*u,y=row(v,0)
  const fuzz=young?(.0062-.0014*ease(.67,.78,y))*sin(a*13+v*97)*sin(a*8-v*173)*Math.min(1,v*12,(1-v)*18):0
  // Full cheek below the orbit, a slight brow over the cornea and a
  // taper from the forehead into the feathered base of the culmen.
  const brow=Math.exp(-((cos(a)-.537)**2)/.078)
  const orbit=brow*(.0031*Math.exp(-((y-.921)**2)/.00032)-.0026*Math.exp(-((y-.893)**2)/.00021))
  const bridge=(young?.004:.009)*Math.exp(-((y-.893)**2)/.00118)*Math.max(0,cos(a))**11
  return V(row(v,1)+cos(a)*(row(v,2)+fuzz)+bridge,y,sin(a)*(row(v,3)+fuzz+orbit))
 }
 const n=young?56:40,m=young?54:44
 add(lathe(n,m,coat),(x,y,z,i)=>[cos(turn*(i%(n+1))/n),sin(turn*(i%(n+1))/n),y],1,
  (x,y,z,i)=>row(Math.floor(i/(n+1))/m,1))

 // Long loose guard tufts interrupt the chick's silhouette. Lay them down
 // the coat, rooting each triangle inside the surface to avoid loose hairs.
 if(young){
  let seed=7
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const pos=[],tint=[],centres=[]
  for(let i=0;i<2260;i++){
   const u=random(),v=.095+random()*.83,a=turn*u
   if(cos(a)>.29&&v>.648&&v<.831)continue
   const p=coat(u,v),tangent=V(-sin(a),0,cos(a))
   const down=coat(u,v-.003).sub(p).normalize()
   const normal=V().crossVectors(tangent,down).normalize()
   const shag=1-ease(.59,.653,v)
   const length=.012+.005*shag+(.021+.01*shag)*random(),width=.0009+.0024*random()
   for(const [s,r,l] of [[-width,-.009,0],[width,-.009,0],[(random()-.5)*(.014+.007*shag),.005+.003*shag+.007*(1+shag)*random(),length]]){
    const q=p.clone().addScaledVector(tangent,s).addScaledVector(normal,r).addScaledVector(down,l)
    pos.push(...q);tint.push([cos(a),sin(a),q.y]);centres.push(row(v,1))
   }
  }
  const tufts=new T.BufferGeometry()
  tufts.setAttribute('position',new T.Float32BufferAttribute(pos,3));tufts.computeVertexNormals()
  add(tufts,(x,y,z,i)=>tint[i],1,(x,y,z,i)=>centres[i])
 }

 // Shared edge at the closed gape. Rings run more closely beneath the
 // tip of the upper bill and around the two recessed nasal openings.
 const base=young?.16:king?.132:.147,reach=king?.172:adelie?.102:young?.112:.14
 const width=king?.025:young?.035:.033,billY=young?.895:.885
 const vent=king?.369:adelie?.537:young?.493:.439
 const cuts=[0,.14,vent-.136,vent-.079,vent-.046,vent,vent+.057,vent+.114,.693,.78,.863,.925,.968,.992,1]
 const angle=i=>{
  const q=Math.floor(i/6),f=i%6
  const a=[0,.097,.32,.492,.633,.97,PI/2][q%2?6-f:f]
  return q%2?(q+1)*PI/2-a:q*PI/2+a
 }
 const bill=lathe(24,cuts.length-1,(u,t)=>{
  const a=angle(Math.round(24*u)),q=abs(sin(a))<1e-7?0:sin(a),v=cuts[Math.round(t*(cuts.length-1))]
  const gape=billY-(king?.017:.004)*v-.003*sin(v*PI)-(king?.013:.009)*v**7
  const hook=ease(.817,1,v)
  const taper=Math.sqrt(1-.9996*v)*(1-.297*v+.142*hook)
  const hole=Math.exp(-(((v-vent)/.059)**2+((q-.59)/.125)**2))
  const edge=1-.119*Math.exp(-q*q*311)-.142*hole
  const upper=.031*(king?.835:1)*(1-.28*v+.37*hook)
  const lower=.019*(king?.82:1)*(1-.593*hook)
  const jaw=q<0?.902:1
  const x=base+reach*v+.0049*hook*q*(1-v**17)
  return V(x,gape+(q>0?upper:lower)*q*taper,width*taper*cos(a)*edge*jaw)
 })
 add(bill,(_x,_y,_z,i)=>[cuts[Math.floor(i/25)],cos(angle(i%25)),sin(angle(i%25))],2,
  (_x,_y,_z,i)=>(cuts[Math.floor(i/25)]-vent)/.064)

 for(const side of [-1,1]){
  // Lens and sloping orbital margin in the tangent plane of the cheek.
  const az=1.036,eyeV=young?.739:.75,eye=coat(az/turn,eyeV)
  eye.z*=side
  const outward=V(.494,.13,side*.86).normalize()
  const across=V(.86,0,-side*.494).normalize()
  const up=V().crossVectors(outward,across).multiplyScalar(side)
  const radius=young?.016:king?.0122:.0141
  // Convex lens, recessed limbus, rounded lid and a skirt tucked
  // beneath the cheek. The corners meet in a narrow almond profile.
  const rim=[.001,.32,.564,.708,.802,.92,1.093,1.283,1.571]
  const lift=[.332,.303,.236,.158,.117,.163,.131,.047,young?-1.064:-.834]
  add(lathe(18,8,(u,v)=>{
   const j=Math.round(v*8),r=radius*rim[j],dx=cos(turn*u),dy=sin(turn*u)
   const lid=dy*(.904-.123*dx*dx)-.054*dx
   // The chick has thicker down. Keep its cornea clear of the tufts
   // through the full nod without lifting the buried orbital edge.
   const clearance=young?.0021*(1-ease(.708,1.571,rim[j])):0
   return eye.clone().addScaledVector(outward,radius*lift[j]+clearance)
    .addScaledVector(across,r*dx).addScaledVector(up,r*lid)
  }),(x,y,z,i)=>{
   const v=rim[Math.floor(i/19)]
   return [v*cos(turn*(i%19)/18),v*sin(turn*(i%19)/18),v]
  },3)
  // A slightly cambered blade with a thick shoulder, thinning along its
  // trailing edge. Both edges are curved, the leading one less strongly.
  const shoulder=young?.143:king?.093:.111
  add(lathe(16,18,(u,v)=>{
   const a=u*turn,h=sin(PI*v)**.66
   const w=(.058+.047*h)*(1-.998*v)**.54*Math.min(1,Math.sqrt(.025+v*11))
   const sweep=king?.112:young?.136:.177
   return V(.026-sweep*v+(king?.025:.071)*sin(v*PI)+w*cos(a),.626-(young?.351:king?.477:.415)*v,
    side*(shoulder-.038*(1-v)**13+.096*v+.056*h+(.032+.01*cos(a))*(1-.996*v)**.74*sin(a)))
  }),(x,y,z,i)=>[cos(turn*(i%17)/16),sin(turn*(i%17)/16),Math.floor(i/17)/18],4)
  // Tapered feather cuffs overlap the tarsus and three raised toe tendons.
  // uv.y is the foot's articulation weight, zero well inside the haunch.
  const heel=king?.071:young?.085:.078
  add(lathe(14,9,(u,v)=>{
   const r=(.027+.029*v+.017*sin(PI*v)**2)*Math.min(1,.03+9*v)
   return V(-.046+.024*v+r*(1+.167*sin(PI*v))*cos(turn*u),.0005+.1525*v,
    side*(heel+r*.82*sin(turn*u)))
  }),(x,y,z)=>{
   const forward=ease(-.064,-.021,x-.18*(y-.07)),cuff=ease(.025,.056,y+.13*x)
   const plume=young?[.33,.227,.17]:[.79,.816,.835]
   return web.map((v,i)=>v+(dark[i]+forward*(plume[i]-dark[i])-v)*cuff)
  },5,(x,y)=>Math.min(1,Math.max(0,(.129-y)/.076)))
  function toe(v,j){
   return V(-.046+((king?.176:.168)-.018*abs(j))*v,.009+.015*(1-v)**2+.006*sin(PI*v),
    side*(heel+.011*v)+(.013+.036*v)*j)
  }
  for(let i=-1;i<=1;i++){
   if(i<1)add(grid(5,7,(u,v)=>{
    const p=toe(v*(1-.118*sin(PI*u)),i+u)
    p.y-=.005*sin(PI*u)*sin(v*PI)
    return p
   }),web,5)
   add(lathe(8,8,(u,v)=>{
    const p=toe(v,i),r=.014-.005*v+.0019*sin(v*PI*4)
    p.z+=r*cos(turn*u);p.y+=r*sin(turn*u)
    return p
   }),(x,y,z)=>web.map(a=>a*(.998+.068*cos(151*x))),5)
   add(lathe(6,3,(u,v)=>{
    const p=toe(.94+.206*v,i)
    return p.add(V(0,.002-.0089*v*v+.008*cos(turn*u)*(1-.98*v),.009*sin(turn*u)*(1-.98*v)))
   }),dark,5)
  }
 }
 for(let i=-2;i<=2;i++){
  // Overlapping vanes form one tapered outline at rest. The shorter
  // outer feathers fan out slightly, covering the base of the tail.
  const length=young?.089:king?.121:.211
  add(lathe(8,5,(u,v)=>{
   const taper=Math.sqrt(1-.993*v**3),spread=1-.034*i*i
   return V(-.097-length*spread*v-.018*sin(PI*v)+.021*taper*cos(turn*u),
    .179-(young?.107:king?.166:.145)*spread*v-.018*taper*cos(turn*u),
    i*(.023-.008*v)+.034*sin(turn*u)*taper)
  }),dark,6)
 }
}

// The shoulders, feet and skull articulate independently. Use the height
// of each bird to stagger the occasional preen and blink within a flock.
const joints=`
 uniform vec4 birdPose;
 uniform vec4 bodyPose;
 varying float aboveWater;
 mat2 hinge(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
`
const deform=`
 float swim=birdPose.x;
 float side=sign(p.z),kind=bodyPose.w,part=floor(U.x+.5);
 float size=length(modelMatrix[1].xyz),clockBird=t+size*113.;
 if(part==4.){
  float reach=B.z;
  float sweep=swim*(.998+.103*reach)+birdPose.y;
  mat2 lift=hinge(-side*(sweep+.039*reach*sin(clockBird*3.)));
  mat2 strokeTurn=hinge(side*swim*(.106+bodyPose.y*(.297+.417*reach)));
  vec3 root=vec3(.026,.613,side*(kind>2.5?.143:kind==1.?.093:.111));
  p-=root;p.yz=lift*p.yz;norm.yz=lift*norm.yz;
  p.xz=strokeTurn*p.xz;norm.xz=strokeTurn*norm.xz;p+=root;
  p.x-=.035*swim;
 }else if(part==5.){
  float stepBird=side*birdPose.w;
  float toes=smoothstep(-.026,.142,p.x);
  float kick=sin(5.3*clockBird-1.93*toes+side*1.41);
  mat2 foot=hinge(swim*U.y*(-1.392+.138*toes*kick));
  p.xy=foot*(p.xy-vec2(-.044,.032))+vec2(-.044,.032);
  norm.xy=foot*norm.xy;
  p.z*=1.-swim*U.y*(.214+.152*toes);
  p.x+=U.y*stepBird*.05;
  // Set the sole level with the ledge even as the body bows and waddles.
  float weight=(1.-swim)*smoothstep(.68,.91,modelMatrix[1].y/size)*U.y;
  float slope=dot(vec3(modelMatrix[0].y,modelMatrix[1].y-size,modelMatrix[2].y),p-vec3(0.,.46,0.));
  float plant=(-slope-.017*abs(stepBird))/max(.3,modelMatrix[1].y);
  p.y+=weight*(plant+max(0.,stepBird)*(.054+.012*toes));
 }else if(part==6.){
  mat2 tail=hinge((kind==1.?.62:.974)*swim);
  p.xy=tail*(p.xy-vec2(-.104,.176))+vec2(-.104+.026*swim,.176);
  norm.xy=tail*norm.xy;
 }else{
  float h=p.y;
  float skull=part==1.?smoothstep(.552,.834,h):1.;
  float preen=smoothstep(.921,.998,cos(clockBird*.271))*(1.-swim);
  preen*=smoothstep(-.49,-.142,bodyPose.z)*(1.-.86*abs(birdPose.w));
  // During a family exchange the birds look at one another. Only the
  // resting adults use the independent shoulder-preening cycle.
  if(kind>2.5)preen=0.;
  if(kind==1.&&swim==0.)preen*=1.-smoothstep(0.,.12,bodyPose.y);
  float look=mix(birdPose.z,1.34+.088*sin(clockBird*5.6),preen);
  float dip=kind>2.5?.846:kind==2.?1.005:kind==1.?1.117:1.083;
  float pitch=mix(bodyPose.z,-dip+.069*sin(clockBird*8.),preen)+1.572*swim;
  vec3 pivot=vec3(.064,kind>2.5?.9:.889,0.);
  vec3 shift=vec3(-.064*swim+.018*preen,.022*swim-.063*preen,.021*preen+.028*look);
  if(part==1.){
   // Slide the feather pattern with the head. Rolling the vertex rings
   // through a right angle here would fold the throat over the mandible.
   L.xy=mix(L.xy,hinge(-pitch)*(p.xy-pivot.xy)+pivot.xy,skull);
   float neck=smoothstep(.521,.83,h);
   p.x=mix(p.x,.064*skull+(p.x-U.y)*(.774+.226*neck),swim);
   p.z*=1.-.099*swim*(1.-neck);
   p.x+=.005*(1.-swim)*max(0.,B.x)*sin(clockBird*2.6)*smoothstep(.18,.389,h)*(1.-neck);
  }else{
   mat2 nod=hinge(pitch);
   p.xy=nod*(p.xy-pivot.xy)+pivot.xy;
   norm.xy=nod*norm.xy;
   if(part==3.){
    // Follow the oval cheek as the bill drops toward the shoulder.
    float seat=.0049*smoothstep(.49,1.12,-pitch)+.00184*smoothstep(.01,.222,pitch);
    seat+=swim*(kind==1.?.00211:kind==2.?-.00262:-.00094);
    p.z+=side*(kind>2.5?-.0028*smoothstep(.18,.49,abs(pitch)):seat);
    U.y=smoothstep(.994,.9999,cos(clockBird*1.58+.48*sin(clockBird*.47)));
   }
  }
  mat2 gaze=hinge(look*skull);
  p.xz=gaze*(p.xz-pivot.xz)+pivot.xz;
  norm.xz=gaze*norm.xz;
  p+=shift*skull;
 }
 if(kind==1.&&swim==0.&&bodyPose.y>.0001&&part<5.){
  // Bend the spine along an arc from the sternum to the nape. Every
  // ring keeps its radius. Bill and eyes ride the final tangent as a
  // rigid head, while the flippers move with the shoulder attachment.
  float h=part==4.?.613:part==1.?B.z:.83;
  float span=clamp(h-.48,0.,.35),bend=bodyPose.y;
  mat2 arc=hinge(-bend*span/.35);
  vec2 base=vec2(0.,.48+span),origin=vec2(0.,.48)+(.35/bend)*vec2(1.-arc[0].x,arc[1].x);
  if(part==4.){
   // The long blade hangs down from the shoulder as the head dips.
   base.x=.026;
   origin+=arc[0]*base.x;
   arc=hinge(-bend*.126);
  }
  p.xy=arc*(p.xy-base)+origin;
  norm.xy=arc*norm.xy;
 }
 p.y-=.46;
 aboveWater=bodyPose.x+dot(vec3(modelMatrix[0].y,modelMatrix[1].y,modelMatrix[2].y),p)-1.85;
`
const detail=`
 uniform sampler2D plumage;
 vec3 detailAt(vec2 tile,vec2 q){
  vec2 mirror=1.-abs(mod(q,2.)-1.);
  return texture(plumage,tile*.5+.012+mirror*.476).rgb;
 }
`
const feathers=`
 float species=BIRD_KIND;
 float part=floor(U.x+.5);
 float scaleBird=length(fwidth(L));
 float fine=1.-smoothstep(.0015,.007,scaleBird);
 float grain=mix(.5,n(L.xy*vec2(337.,157.)+L.z*vec2(151.,302.)),fine);
 vec3 white=vec3(.922,.942,.96),coat=vec3(.026,.033,.048);
 vec3 albedo=B;
 float gleam=1.,down=0.,lens=0.;
 if(part==1.||part==4.){
  float arc=part==1.?atan(B.y,B.x)*.159155:L.x;
  float h=part==1.?B.z:L.y;
  vec2 tract=vec2(arc*4.,3.18*(1.-h)+.26*arc);
  // Contour feathers sweep back around the eye and down over the cheek.
  tract.y+=.105*smoothstep(.709,.853,h)*cos(9.8*arc);
  tract+=.016*vec2(sin(h*24.),sin(arc*32.));
  vec3 backPlume=detailAt(vec2(0.),tract);
  vec3 breastPlume=detailAt(vec2(1.,0.),tract*1.18);
  float fibers=n(tract*vec2(137.,43.)+.61*grain);
  float tip=mix(.5,fibers,fine);
  float barb=.004*(grain-.5)+.011*(tip-.5)+.004*(n(tract*34.)-.5);
  float edge=.081+.067*sin(11.*h)+1.12*smoothstep(.632,.758,h+barb);
  float chest=smoothstep(-.016,.016,B.x-edge+6.1*barb);
  if(part==4.){
   chest=1.-smoothstep(-.045,.045,min(B.y+.167,B.x+.941)+5.*barb);
   if(species==1.)coat+=vec3(.076,.087,.101);
   albedo=mix(coat,.92*white,chest);
  }else if(species==1.){
   // The auricular patch narrows down the neck to meet the upper bib.
   float throat=smoothstep(.446,.698,h+.041*B.x+barb);
   vec3 bib=mix(white,vec3(.99,.718,.202),throat*throat);
   bib=mix(bib,vec3(.987,.503,.089),.71*smoothstep(.632,.734,h+barb));
   float a=mix(h,L.y,.42)+barb;
   float lateral=mix(L.x,U.y+.105*B.x,.50);
   float earX=.031-.013*smoothstep(.729,.861,a)+.045*(1.-smoothstep(.62,.754,a));
   float earW=.005+.037*smoothstep(.746,.835,a);
   float band=length(vec2(lateral-earX,.75*max(a-.848,0.)))+barb;
   float ear=(1.-smoothstep(earW-.003,earW+.002,band))*smoothstep(.632,.669,a);
   coat+=vec3(.119,.143,.175)*(1.-smoothstep(.466,.727,h));
   vec3 gold=mix(vec3(1.,.747,.165),vec3(.986,.447,.061),smoothstep(.722,.874,a+barb));
   gold*=1.08+.116*tip;
   albedo=mix(mix(coat,bib,chest),gold,ear);
  }else{
   float arch=.061+.032*smoothstep(.884,.932,L.y)-.047*smoothstep(.926,.993,L.y);
   float tipX=L.x-arch;
   float cap=smoothstep(.885,.905,L.y+barb+.117*tipX)*
    (1.-smoothstep(.033,.043,abs(tipX)+.051*abs(L.z)+1.33*barb));
   albedo=mix(coat,white,max(chest,species<.5?cap:0.));
  }
  float lightSide=smoothstep(.36,.865,valueOf(albedo));
  float groove=mix(valueOf(backPlume),valueOf(breastPlume),lightSide);
  if(species==3.){
   down=1.;
   float clump=n(vec2(arc*173.+2.*sin(h*31.+arc*39.),h*43.)+.4*fibers);
   float fleece=.39*clump+.34*tip+.27*grain;
   albedo=mix(vec3(.184,.101,.058),vec3(.613,.449,.294),fleece);
   albedo*=1.-.28*smoothstep(.766,.948,h);
   if(part==4.)albedo*=.695;
   groove=.7*valueOf(breastPlume)+.3*fleece;
   float guard=smoothstep(.68,.92,clump)*smoothstep(.32,.81,grain);
   albedo*=.36+.85*groove+.51*guard;
   gleam=.18;
  }else{
   albedo+=mix((backPlume-vec3(.096,.099,.115))*.354,(breastPlume-.853)*.582,lightSide);
   albedo=max(albedo,vec3(.011,.019,.028))*(.923+.154*tip);
   if(part==1.){
    float hollow=length((L.xy-vec2(.121,.893))*vec2(36.,46.));
    albedo*=.58+.42*smoothstep(.43,1.13,hollow);
   }
   gleam=(.69+.512*tip)*(1.-.49*lightSide);
  }
  norm=microNormal(P,norm,.00148*groove+.00043*tip+.00019*grain);
 }else if(part==2.){
  float v=B.x,ridge=B.z;
  float seam=smoothstep(.019,.088,abs(ridge));
  vec3 black=vec3(.043,.042,.051);
  if(species==0.){
   vec3 red=mix(vec3(.829,.206,.039),vec3(.995,.523,.102),.15+.59*v);
   albedo=mix(red,black,smoothstep(.519,.619,ridge+.16*(1.-v)+.031*grain));
   albedo=mix(albedo,black,.73*smoothstep(.923,.996,v));
  }else if(species==1.){
   float plate=smoothstep(.115,.203,v)*(1.-smoothstep(.796,.924,v));
   plate*=smoothstep(-1.04,-.948,ridge-.095*v)*(1.-smoothstep(-.137,-.072,ridge));
   albedo=mix(black,mix(vec3(.986,.314,.092),vec3(.936,.481,.416),v),plate);
  }else{
   float bare=species==2.?.66*(1.-smoothstep(.287,.482,v+.094*ridge)):0.;
   albedo=mix(black,vec3(.474,.174,.099),bare);
  }
  float vent=length(vec2(U.y,(ridge-.59+.048*U.y)/.093));
  float rim=smoothstep(.74,1.07,vent)*(1.-smoothstep(1.06,1.68,vent));
  float ridgelet=n(vec2(22.*v,53.*ridge+.89*grain));
  albedo*=mix(.192,1.,seam)*(.842+.153*grain+.153*ridgelet);
  albedo*=.132+.868*smoothstep(.41,1.,vent);
  albedo+=vec3(.077,.058,.041)*rim;
  norm=microNormal(P,norm,.00023*ridgelet+.0005*rim);
  gleam=.16+.89*seam*smoothstep(.607,1.06,vent);
 }else if(part==3.){
  float r=length(B.xy),aa=clamp(fwidth(r)*.59,.018,.152);
  vec2 pupil=B.xy-vec2(.038,.013);
  float radial=n(vec2(atan(pupil.y,pupil.x)*11.,4.*r));
  vec3 umber=species==3.?vec3(.122,.069,.046):vec3(.199,.112,.058);
  vec3 iris=umber*(.69+.45*radial+.18*grain)*(1.-.37*B.y);
  vec3 eye=mix(vec3(.004,.007,.011),iris,smoothstep(.467-aa,.467+aa,length(pupil)));
  eye*=1.-.586*smoothstep(.562,.766,r);
  float lid=.768-.416*B.x*B.x-U.y*.866;
  float slit=abs(B.y+.098*B.x+.052)-lid;
  lens=(1.-smoothstep(-aa,aa,slit))*(1.-smoothstep(.734-aa,.734+aa,r));
  vec3 margin=mix(vec3(.068,.071,.072),coat,smoothstep(.82,1.271,r));
  margin*=.64+.51*grain+.162*(1.-smoothstep(-.061,.092,B.y));
  float band=r+.059*B.y+.062*(grain-.5);
  float ring=smoothstep(.882-aa,.914+aa,band)*(1.-smoothstep(1.148-aa,1.184+aa,band));
  if(species==2.)margin=mix(margin,white*(.813+.156*grain),ring);
  albedo=mix(margin,eye,lens);
  gleam=.154+.24*lens;
 }else if(part==5.){
  albedo*=(.93+.143*grain)*(.78+.22*smoothstep(.006,.054,L.y));
 }
 vec3 key=normalize(vec3(-.26,.91,.387));
 float gloss=pow(sat(1.+dot(norm,rd)),3.);
 float shine=pow(sat(dot(norm,normalize(key-rd))),part==3.?58.:24.);
 col=albedo*(.548+.427*sat(dot(norm,key))+.054*grain+.084*top);
 col+=vec3(.38,.56,.75)*(.114*gloss+.128*shine)*gleam;
 // Blue skylight on the dark mantle, warm bounce off the ice on
 // sunlit feathers. The thin bright line is strongest on wet edges.
 float skyFeather=sat(.24+.73*top+.19*norm.z);
 col+=vec3(.042,.065,.095)*skyFeather*(.8+.32*grain)*(1.-.823*lens);
 col+=vec3(.174,.116,.086)*(shine+.092)*albedo;
 col+=mix(vec3(.066,.082,.102),vec3(.257,.188,.106),down)*gloss*(.62+.78*top)*(.62+.76*grain);
 if(part==3.){
  vec3 reflected=reflect(rd,norm);
  float catchlight=pow(sat(dot(reflected,key)),61.);
  float windowGlow=smoothstep(.241,.819,reflected.y)*(1.-smoothstep(.86,.98,reflected.y));
  col+=lens*vec3(.724,.871,.961)*(.659*catchlight+.114*windowGlow+.069*gloss);
 }
 col*=.686+.314*smoothstep(.018,.268,L.y);
 if(aboveWater<0.){
  float raysBird=caustic(P,2.);
  float wetLight=.82+.23*top+(.35+.42*top)*raysBird;
  col*=vec3(.627,.92,1.)*wetLight;
  col+=vec3(.089,.198,.245)*(.39+.61*top)*(.46*gloss+shine+.78*raysBird);
  col+=vec3(.008,.043,.048)*(1.-top)*(.36+.64*grain);
  col=mix(col,vec3(.008,.409,.551),.041+.26*smoothstep(2.6,7.5,d));
 }
`

const rock=`
 vec2 q=L.zy+L.x*vec2(.73,-.42);
 float g=fb(q*3.63),fleck=n(q*113.);
 float stripe=fb(q*vec2(1.87,13.6)+g*1.41);
 vec3 ice=mix(vec3(.236,.599,.732),vec3(.861,.954,1.),.095+.438*g+.39*top);
 ice+=vec3(.073,.074,.073)*smoothstep(.63,.76,stripe);
 if(floor(U.x+.5)==2.){
  // Infinite angular backdrop. Only the remote coast is on this
  // layer. The ice, rocks, waves and animals retain full parallax.
  float u=atan(rd.z,rd.x)+.0886,v=rd.y;
  vec2 uv=vec2(.5+.501*u,.972-1.48*v);
  uv.x=1.-abs(mod(uv.x,2.)-1.);
  float horizon=smoothstep(-.025,.1,v);
  vec3 coast=texture(iceFields,clamp(uv,.002,.998)).rgb;
  float cloud=fb(vec2(u*3.8+t*.006,v*22.4));
  vec3 skyBlue=vec3(.112,.367,.619)+.17*cloud;
  col=mix(vec3(.53,.747,.829),coast,horizon);
  col=mix(col,skyBlue,smoothstep(.537,.769,v));
  if(mood.y>.001){
   vec2 angles=vec2(u,asin(clamp(v,-1.,1.)));
   col=mix(col,moonlit(col,angles,uv),mood.y);
  }
 }else if(floor(U.x+.5)==3.){
  float fracture=fb(q*vec2(6.4,1.1)+.74*stripe);
  vec3 frost=detailAt(vec2(1.),q*.743);
  ice*=.43+.666*frost;
  col=ice*(.76+.175*U.y+.065*fleck+.125*top)*(.88+.21*fracture);
  col=mix(col,vec3(.93,.976,1.),.77*smoothstep(.49,.84,top+stripe*.31));
 }else{
  ${polarRock}
 }
 if(L.y<1.85){
  float ripple=caustic(P,2.15);
  float ray=fb(vec2(q.x*.94+L.y*.34+.061*t,L.y*.116));
  float shaft=pow(sat(ray+.044),3.);
  float h=smoothstep(-.63,1.96,L.y);
  vec3 waterTint=mix(vec3(.007,.162,.321),vec3(.024,.612,.751),h);
  col*=vec3(.22,.722,.891)*(.62+.46*h+.81*ripple);
  col=mix(col,waterTint,.245+.414*smoothstep(30.5,33.12,L.x));
  col+=vec3(.052,.265,.298)*(ripple+shaft);
 }else if(mood.y>.001&&floor(U.x+.5)!=2.){
  float az=atan(L.z+18.95,L.x-26.45);
  float iceEdge=pow(sat(1.+dot(rd,norm)),2.41);
  vec3 wash=polarWash(az,g,iceEdge);
  float catchLight=.047+.203*top+.069*iceEdge;
  vec3 lit=col*vec3(.996,.84,.657)+wash*catchLight*(.59+.71*col);
  col=mix(col,lit,mood.y);
 }
`
const surface=`
 vec2 rip=wave(L.xz*1.69)+.2*wave(L.xz*8.1);
 float glint=pow(sat(1.-abs(rip.x-rd.y*.49)*8.),5.);
 float bend=fb(L.xz*vec2(8.,4.8)+rip*4.2);
 col=mix(vec3(.116,.552,.647),vec3(.818,.971,1.),.34*bend+.56*glint+.29*U.x);
 alpha=.255+.46*glint+.285*U.x;
 // At grazing angles through the submerged portion of the window the
 // underside behaves like a mirror. Break up distant shore silhouettes
 // with darker ripples between the bright reflections.
 float inside=smoothstep(.005,.085,rd.y)*(1.-U.x);
 float streak=fb(L.xz*vec2(6.7,2.6)+rip*1.75);
 vec3 underside=mix(vec3(.018,.201,.306),vec3(.136,.693,.756),streak);
 underside+=vec3(.258,.441,.522)*glint+.09*bend;
 col=mix(col,underside,inside);
 alpha=mix(alpha,.86+.1*bend,inside);
 ${wakeSurface}
 if(mood.y>.001){
  float az=atan(rd.z,rd.x)+.0886+.486*rip.y;
  vec3 glass=polarWash(az,bend,glint);
  vec3 lit=col*vec3(.862,.678,.523)+glass*(.644+.31*bend+.181*glint);
  col=mix(col,lit,mood.y);
 }
`
const tide=`
 p.y+=.014*sin(8.8*p.x+2.65*t+1.84*p.z)+.019*sin(4.7*p.z-t*2.31+.55*p.x);
`
function shore(k,material){
 const {V,grid,add,box,blob,roll,flush,tint}=k
 const slate=[.276,.314,.352],snow=[.826,.927,.985],charcoal=[.163,.192,.219]
 const middle=-18.95
 box(35.75,.01,middle,10.995,.12,20.04,slate)
 box(35.75,7.11,middle,11,.08,20.04,snow,2)
 box(41.19,3.55,middle,.084,7.16,20.04,snow,2)
 for(const z of [-28.95,-8.95])box(35.75,3.55,z,11,7.16,.06,snow,2)
 // A distant line of fractured glacier ice. The low saddle in the
 // centre leaves clear space behind the penguins on the upper terrace.
 for(let i=0;i<38;i++){
  const z=middle-10+i*.54,edge=Math.min(1,abs(z-middle)*.118)
  const x=roll(39,40.33),h=2.86+edge*(.69+.92*sin(z*.92))+roll(-.18,.51)
  const lean=roll(-.43,.6),r=roll(.46,.94),tilt=roll(-.33,.33)
  add(grid(12,7,(u,v)=>{
   const w=1-.19*v-.79*Math.pow(v,23),a=turn*u
   const ragged=w*r*(1+.061*cos(a*7+z)+.039*sin(v*13-z*4+a))
   return V(x+cos(a)*ragged+lean*v,1.12+(h-1.12)*v+tilt*cos(a)*w,z+sin(a)*ragged)
  }),snow,3,(x,y)=>.45+.23*(y-1.8))
  blob(x-.63,2.25,z,1.16,roll(.32,.71),.83,snow,3,1)
 }
 polarShelf(k,slate)
 for(const side of [-1,1]){
  for(let i=0;i<21;i++){
   const off=roll(.05,9.96)
   // The rocks rise towards the two ends of the pool.
   const x=38.57-.72*off*.107
   const h=roll(.19,.48)+.044*off
   blob(x,2.47,middle+side*off,roll(.68,1.24),h,roll(.44,1.02),i%4?slate:snow,i%4?1:3,2)
  }
  for(let i=0;i<15;i++){
   const x=30.89+i*.59,z=middle+side*9.83
   blob(x,.89,z,.745,1.17,.43,slate,1,1)
   blob(x,1.93,z,.731,.69+.073*i,.568,snow,3,2)
  }
  for(let i=0;i<12;i++){
   const x=roll(36.96,37.58),z=middle+side*roll(3.19,9.29)
   blob(x,2.36,z,.66,roll(.11,.44),.58,tint(i%2?slate:charcoal,roll(.65,1.09)),1,1)
  }
 }
 for(let i=0;i<230;i++){
  const x=roll(30.44,35.64),z=roll(-28.8,-9.16),r=roll(.018,.19)
  blob(x,.087,z,r*1.31,r*.65,r,tint(slate,roll(.52,1.54)),1,0)
 }
 const lamps=polarLighting(true)
 flush(null,false,material(rock,'',{},lamps,detail+'uniform sampler2D iceFields;'+polarSky))
 add(grid(42,116,(u,v)=>V(30.264+10.88*u,level,-28.922+19.944*v)),snow,0)
 add(grid(116,1,(u,v)=>V(30.264,level+.026*(v-.5),-28.922+19.944*u)),snow,1)
 const water=flush(null,false,material(surface,tide,{transparent:true,depthWrite:false,forceSinglePass:true},lamps,polarLight))
 water.renderOrder=2
}

// The chick turns on the ledge, then reaches up just after each adult
// bows. Keep this on the aquarium clock so walking up to the window,
// taking a photograph and joining the tour all see the same encounter.
export const familyPeriod=10.4
function family(t,i,x,z,h,yaw,place){
 const phase=turn*(t-1.85)/familyPeriod
 const ledge=2.14
 if(i===2){
  const c=cos(phase-.108),side=1.18*c-.18*c*c*c
  const reach=ease(.54,.986,abs(c)),shuffle=1-ease(.32,.89,abs(c))
  const step=shuffle*sin(phase*16+.51)
  const lift=.169+.085*sin(2.92*t)
  const pitch=lift+reach*(.878-lift-.043*(1-cos(12*phase)))
  const gaze=.33*side+.133*(1-reach)*sin(1.91*t)
  place(t,x+.011*step,ledge+h*.46+.017*abs(step),z-.066*side,
   PI-1.382*side,-.029+.069*reach,0,step,0,pitch,gaze)
  return
 }
 const side=i?-1:1,signal=side*cos(phase)
 const bow=ease(.449,.981,signal),watch=ease(.19,.976,signal)
 const idle=.094*sin(t*1.738+i*2.8)-.055
 const pitch=idle+watch*((i?-.298:-.267)-idle)
 const glance=.278*sin(t*.943+i*2.117)+.148*sin(t*1.52+i)
 const tilt=-.04+.019*sin(t*1.21+i)
 const face=yaw+.047*sin(t*.861+i)
 place(t,x,ledge+h*.46,z,face+watch*((i?2.215:-2.13)-face),
  tilt+bow*((i?-.081:-.087)-tilt),0,0,0,pitch,
  glance*(1-watch),(i?.54:.64)*bow)
}

export function buildPenguins({k,material,group,residents,motion}){
 const {V,flush,add}=k
 shore(k,material)
 motion.push(penguinWake(k,material))
 const shade=material(`
  col=vec3(.033,.061,.104);
  float r=length(B.xy);
  float foot=length(vec2(1.24*B.x,abs(B.y)-.261));
  alpha=.32*(1.-smoothstep(.012,.43,foot))+.57*(1.-smoothstep(.04,1.,r));
 `,'',{transparent:true,depthWrite:false,forceSinglePass:true})
 add(new T.PlaneGeometry(.77,.502).rotateX(-PI*.5),(x,y,z)=>[x/.385,z/.251,0])
 const shadow=flush(null,false,shade)
 let usedShadow=false
 const models=[]
 function bird(size,phase,ledge,kind=0){
  const pose=new T.Vector4(),body=new T.Vector4()
  const skin=material(feathers.replace('BIRD_KIND',kind+'.'),deform,{defines:{POLAR_BIRD:1}},{birdPose:{value:pose},bodyPose:{value:body}},detail+'varying float aboveWater;',joints)
  if(!models[kind])penguinBody(k,kind)
  const o=models[kind]?new T.Mesh(models[kind],skin):flush(null,false,skin)
  if(models[kind])group.add(o)
  else models[kind]=o.geometry
  // Shader centres the model on its sternum. Enclose a full flipper stroke.
  o.geometry.boundingSphere=new T.Sphere(V(0,0,0),.83)
  o.scale.setScalar(size)
  residents.push({o,model:kinds[kind],length:size})
  let patch
  if(ledge){
   patch=usedShadow?shadow.clone():shadow;usedShadow=true
   group.add(patch)
  }
  return (t,x,y,z,yaw,tilt,swim,step=0,bank=0,nod=0,gaze=null,bend=0)=>{
   const a=t+phase,stroke=sin(a*9.1+.81*sin(a*2.1)),rest=1-swim
   const turn=.52*sin(a*1.24)+.26*sin(a*2.32)
   const swoop=rest*(.081*sin(a*1.16)+.17*abs(step))
     +swim*(.19*stroke-.405*(1-ease(3.3,5.3,abs(z+18.95))))
   pose.set(swim,swoop,gaze??rest*turn,step)
   // On land the unused stroke channel carries the adult neck bend.
   const pitch=gaze===null?rest*(.115*sin(a*2.16)-.036+nod)+swim*.046*sin(a*3.):nod
   body.set(y,swim?stroke:bend,pitch,kind)
   o.position.set(x,y,z)
   o.rotation.set(.098*step,yaw,tilt,'YZX')
   if(bank)o.rotateY(bank)
   if(patch){
    patch.visible=x>33.27&&y>ledge
    patch.position.set(x,ledge+.003,z)
    patch.scale.setScalar(size)
    patch.rotation.y=yaw
   }
  }
 }
 // The king family faces inward. Gentoo pairs greet each other, and
 // Adélies alternate between short shuffling walks and watching the pool.
 const colony=[
  [33.73,-21.46,2.14,.99,-2.04,0,1],
  [33.75,-20.61,2.14,.944,2.12,0,1],
  [33.55,-21.027,2.14,.534,PI,0,3],
  // Keep the rear walker out of the parents' profiles from the glass.
  [34.87,-19.55,2.64,.682,-2.75,.347,2],
  [34.82,-17.96,2.64,.721,2.1,.556,2],
  [33.72,-17.11,2.14,.82,-1.81,0,0],
  [33.66,-16.23,2.14,.771,1.93,0,0],
  [35.85,-25.61,2.26,.69,2.28,.661,2],
  [35.74,-24.23,2.26,.78,-2.1,0,0],
  [35.75,-23.28,2.26,.93,-2.5,0,1],
  [35.74,-13.77,2.26,.714,2.34,.461,2],
  [35.81,-12.44,2.26,.941,-2.11,0,1],
  [35.83,-11.49,2.26,.862,1.82,0,0]
 ]
 colony.forEach(([x,z,y,h,yaw,travel,kind],i)=>{
  const place=bird(h,i*2.54,y,kind)
  if(i<3){
   motion.push(t=>family(t,i,x,z,h,yaw,place))
   return
  }
  if(i===4)residents.at(-1).featuredAdelie=true
  motion.push(t=>{
   const a=t*.68+i,walk=travel?sin(t*10+i)*abs(cos(a)):0
   const turn=travel>.1?-PI+1.32*Math.tanh(4*cos(a)):yaw+.127*sin(a)
   const greeting=i===5||i===6?Math.pow(Math.max(0,cos(t*.418+i*.35)),14):0
   const tilt=.026*sin(2*a)-.047-.19*greeting
   const nod=-.626*greeting
   place(t,x+.027*walk,y+h*.46+.017*abs(walk),z+travel*sin(a),turn,tilt,0,walk,0,nod)
  })
 })
 // A winding course with two wide turns and occasional climbs to the surface.
 const pt=V(),delta=V()
 for(let i=0;i<7;i++){
  const kind=[0,2,0,1,2,0,0][i]
  const place=bird(kind===1?.97:kind===2?.692:.796+i*.009,2.76*i,0,kind)
  if(i===0)residents.at(-1).featuredSwimmer=true
  motion.push(t=>{
   const roll=swimmerAt(t,i,pt,delta)
   place(t,pt.x,pt.y,pt.z,atan2(-delta.z,delta.x),Math.asin(delta.y)-PI/2,1,0,roll)
  })
 }
 const diver=bird(.851,.8,2.14)
 residents.at(-1).featuredDiver=true
 const pose={}
 motion.push(t=>{
  const b=diveAt(t,pose)
  diver(t,b.x,b.y,b.z,b.yaw,b.tilt,b.swim,b.step)
 })
}
