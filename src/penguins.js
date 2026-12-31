import {flow} from './habitat-motion.js'
import {glacier} from './ice-detail.js'
import * as T from 'three'
import {polarLighting,polarSky,polarLight} from './polar-night.js'

import {polarShelf,polarRock,outcrops} from './polar-shelf.js'
import {swimmerAt} from './penguin-window.js'
import {penguinWake,wakeSurface} from './penguin-wake.js'
import {polarPrey} from './polar-prey.js'
import {diveAt,level,divePeriod,splashAt,ease,groundStep} from './penguin-path.js'
import {adelieWalk,adelieTravel} from './adelie-walk.js'
export {divePeriod,splashAt}

const {PI,sin,cos,abs,atan2}=Math
const turn=2*PI
export const penguinCatchAt=8.4
const upperLift=.18,lowerLift=-.34
const gentooGape=v=>.885-.004*v-.0024*sin(v*PI)-.009*v**7+.008*sin(v*PI*.93)

// Continuous rump, breast, nape and crown. Each section stores its neutral
// centreline in uv.y so the same skin can stretch out for a dive.
const kinds=['penguin','king-penguin','adelie','king-chick']
function penguinBody({grid,add,V},kind){
 const king=kind===1,adelie=kind===2,young=kind===3
 // Height, centre, breast-to-back radius, half breadth. The rings at
 // the orbit share an index for the rig, not the same body proportions.
 const body=king?[
  // Long sternum, near vertical back, high breast and a slim throat.
  [.064,-.049,.001,.001],[.079,-.032,.085,.109],[.106,-.021,.128,.142],
  [.18,-.023,.164,.158],[.333,-.017,.18,.168],[.475,-.009,.183,.168],
  [.599,-.003,.17,.151],[.695,.007,.143,.127],[.751,.015,.112,.099],
  [.788,.032,.091,.084],[.83,.052,.095,.09],[.882,.064,.105,.096],
  [.93,.058,.103,.09],[.966,.048,.082,.068],[.991,.042,.046,.039],[1,.04,.0005,.0005]
 ]:young?[
  // The down forms a deep, loose ruff nearly level with the chin.
  [.099,-.048,.001,.001],[.118,-.04,.12,.138],[.153,-.027,.192,.203],
  [.228,-.011,.244,.237],[.364,-.013,.264,.254],[.515,-.014,.246,.231],
  [.623,-.006,.236,.219],[.71,.002,.213,.205],[.769,.023,.175,.165],
  [.801,.04,.14,.141],[.848,.059,.133,.129],[.894,.064,.142,.13],
  [.934,.058,.132,.12],[.969,.048,.105,.095],[.992,.044,.059,.054],[1,.041,.0005,.0005]
 ]:adelie?[
  // Carry the chest forward of the feet. Draw the nape in below
  // a low, long crown, with a broad transition into the dark bill.
  [.078,-.058,.001,.001],[.096,-.052,.107,.119],[.128,-.044,.162,.17],
  [.207,-.033,.197,.201],[.341,-.012,.217,.217],[.492,.002,.211,.192],
  [.619,.016,.187,.166],[.712,.033,.146,.132],[.757,.044,.121,.119],
  [.79,.051,.117,.111],[.829,.053,.127,.108],[.882,.064,.122,.111],
  [.93,.057,.119,.104],[.966,.045,.098,.082],[.988,.033,.065,.052],[1,.026,.0005,.0005]
 ]:[
  // Gentoo. A continuous sloping mantle replaces the waist at the nape.
  [.074,-.062,.001,.001],[.09,-.054,.099,.11],[.124,-.047,.146,.151],
  [.209,-.04,.189,.182],[.356,-.018,.214,.197],[.496,-.009,.204,.174],
  [.614,.003,.19,.157],[.713,.016,.168,.138],[.761,.026,.142,.12],
  [.792,.031,.119,.107],[.835,.044,.115,.102],[.882,.064,.116,.106],
  [.93,.052,.108,.099],[.96,.037,.087,.078],[.986,.029,.054,.048],[1,.02,.0005,.0005]
 ]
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
  const fuzz=(young?.0084-.0049*ease(.67,.78,y):.00164*(1-ease(.75,.86,y)))*
   sin(a*13+v*97)*sin(a*8-v*173)*Math.min(1,v*12,(1-v)*18)
  // Full cheek below the orbit, a slight brow over the cornea and a
  // taper from the forehead into the feathered base of the culmen.
  const brow=Math.exp(-((cos(a)-.537)**2)/.078)
  const orbit=brow*(.0031*Math.exp(-((y-.921)**2)/.00032)-.0026*Math.exp(-((y-.893)**2)/.00021))
  const bridge=(young?.008:king?.009:adelie?.032:.016)*Math.exp(-((y-.885)**2)/.00188)*Math.max(0,cos(a))**9
  const nape=(king?.008:.016)*Math.exp(-((y-.797)**2)/.007)*Math.min(0,cos(a))**3
  const flank=Math.exp(-((y-.58)**2)/.015)*Math.exp(-((cos(a)-.19)**2)/.089)
  // Round the breast up off the ground but carry two lobes of short
  // feathers down over the legs. Blend to the keel above the knees.
  const r=row(v,2),w=row(v,3),fore=cos(a)
  // The paired breast muscles bulge beside a narrower keel. The ridge
  // behind each flipper runs down and back into the side of the trunk.
  const mass=young?0:Math.exp(-((y-.43)**2)/.028)
  const breast=mass*Math.max(0,fore)**3*(.011-.008*Math.exp(-((sin(a)/.2)**2)))
  const scapula=.007*mass*Math.exp(-((fore+.44-.8*(y-.46))**2)/.069)
  const z=sin(a)*(w+fuzz+orbit-.008*flank+scapula)
  const hem=1-ease(young?.116:.086,young?.24:.198,y)
  const thigh=hem*ease(.002,.081,abs(z))*(1-ease(.103,.184,abs(z)))
  const fold=(king?.022:young?.031:.037)*Math.max(fore,0)*hem*ease(0,.106,r)
  return V(row(v,1)+fore*(r+fuzz)+bridge+nape+breast,y+fold-(king?.032:.029)*thigh,z)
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
   const length=.012+.011*shag+(.022+.013*shag)*random(),width=.0011+.0031*random()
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
 const base=young?.159:king?.129:adelie?.156:.148,reach=king?.175:adelie?.124:young?.113:.162
 const width=king?.031:young?.041:adelie?.042:.04,billY=young?.895:.885
 const vent=king?.369:adelie?.537:young?.493:.439
 const cuts=[0,.14,vent-.136,vent-.079,vent-.046,vent,vent+.057,vent+.114,.693,.78,.863,.925,.968,.992,1]
 const angle=i=>{
  const q=Math.floor(i/6),f=i%6
  const a=[0,.097,.32,.492,.633,.97,PI/2][q%2?6-f:f]
  return q%2?(q+1)*PI/2-a:q*PI/2+a
 }
 function billPoint(i,t){
  const a=angle(i),q=abs(sin(a))<1e-7?0:sin(a),v=cuts[Math.round(t*(cuts.length-1))]
  const gape=kind===0?gentooGape(v):billY-(king?.013:adelie?.002:.004)*v-.0024*sin(v*PI)-(king?.017:.009)*v**7
  const hook=ease(.817,1,v)
  const taper=(1-.9996*v)**(adelie?.24:king?.39:young?.32:.269)*(1-(king?.206:.136)*v+.088*hook)
  const hole=Math.exp(-(((v-vent)/.059)**2+((q-.59)/.125)**2))
  const edge=1-.119*Math.exp(-q*q*311)-.142*hole
  const upper=(king?.029:young?.027:adelie?.035:.036)*(1-.24*v+.41*hook+.68*(1-v)**4)
  const lower=(king?.026:young?.021:.028)*(1-.573*hook+1.38*(1-v)**4)
  const jaw=q<0?.902:1
  const x=base+reach*v+.0049*hook*q*(1-v**17)
  const flange=1+.61*(1-v)**4*(1-q*q)
  return V(x,gape+(q>0?upper:lower)*q*taper,width*taper*cos(a)*edge*jaw*flange)
 }
 if(kind===0){
  // The two shells share a closed outline, but have separate vertices at
  // both lips. An inner strip on each jaw seals the underside in profile.
  for(const sign of [1,-1]){
   const start=sign>0?0:12
   for(const n of [12,1]){
    const jaw=grid(n,cuts.length-1,(u,t)=>billPoint(start+Math.round(12*u),t))
    const at=i=>cuts[Math.floor(i/(n+1))]
    add(jaw,(_x,_y,_z,i)=>{
     const a=angle(start+i%(n+1)*12/n)
     return [at(i),cos(a),sign*(n===1?2:Math.max(.0001,abs(sin(a))))]
    },2,(_x,_y,_z,i)=>(at(i)-vent)/.064)
   }
  }
 }else{
  const bill=lathe(24,cuts.length-1,(u,t)=>billPoint(Math.round(24*u),t))
  add(bill,(_x,_y,_z,i)=>[cuts[Math.floor(i/25)],cos(angle(i%25)),sin(angle(i%25))],2,
   (_x,_y,_z,i)=>(cuts[Math.floor(i/25)]-vent)/.064)
 }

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
   const lid=dy*((adelie?.928:.834)-.149*dx*dx)-.049*dx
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
  const shoulder=young?.19:king?.108:adelie?.14:.132
  add(lathe(16,18,(u,v)=>{
   const a=u*turn,h=sin(PI*v)**.66
   const w=(.062+.022*h)*(1-.998*v**2)**.51*Math.min(1,Math.sqrt(.025+v*7))
   const sweep=king?.112:young?.121:adelie?.176:.157
   // Let the leading edge emerge gradually through the mantle.
   const root=shoulder-.047*(1-v)**8
   const blade=root+(young?.067:king?.078:adelie?.098:.075)*v+.054*h
   const camber=(.033+.012*cos(a))*(.63+.37*ease(0,.284,v))
   return V(.022-sweep*v+(king?.012:.031)*sin(v*PI)+w*cos(a)-.014*(1-v)**6,
    .655-(young?.438:king?.54:adelie?.461:.49)*v+.022*cos(a)*h*(1-v),
    side*(blade+camber*(1-.995*v)**.68*sin(a)))
  }),(x,y,z,i)=>[cos(turn*(i%17)/16),sin(turn*(i%17)/16),Math.floor(i/17)/18],4)
  // Tapered feather cuffs overlap the tarsus and three raised toe tendons.
  // uv.y is the foot's articulation weight, zero well inside the haunch.
  const heel=king?.08:young?.094:.085
  const ankle=[.0003,.0006,.01,.029,.045,.06,.083,.11,.145,.18]
  add(lathe(14,9,(u,v)=>{
   const y=ankle[Math.round(v*9)]
   const ankleWidth=young?.034:.029
   const r=(ankleWidth+.002*cos(114*y)+(king?.047:.043)*ease(king?.018:young?.069:.041,.117,y))
    *Math.min(1,.045+v*6.81)
   return V(-.049+.168*y+r*(1+.214*ease(.042,.128,y))*cos(turn*u),y,
    side*(heel+r*.78*sin(turn*u)))
  }),(x,y,z)=>{
   const h=y+.08*x+.003*cos(z*203)
   const cuff=king?ease(.025,.039,h):young?ease(.076,.105,h):ease(.048,.063,h)
   const forward=young?1:ease(-.112,-.064,x-.16*(y-.07))
   const plume=young?[.33,.227,.17]:[.922,.922,.88]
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
    // The upper tendon stays arched. Broaden the underside where
    // the toes take the bird's weight, from the heel to each tip.
    const a=turn*u,s=sin(a)
    p.z+=r*cos(a)
    if(s<0)p.y=.00032+(p.y-.00032)*(1-Math.min(1,-1.391*s))
    else p.y+=r*s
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
  const length=young?.089:king?.121:adelie?.256:.277
  add(lathe(8,5,(u,v)=>{
   const taper=Math.sqrt(1-.993*v**3),spread=1-.035*i*i
   const fan=king||young?0:ease(.27,.93,v)
   return V(-.097-length*spread*v-.018*sin(PI*v)+(.021-.017*fan)*taper*cos(turn*u),
    .179-(young?.107:king?.166:.106)*spread*v-.018*taper*cos(turn*u)+fan*(.017*cos(i*1.74)+.028*v),
    i*(.023-.008*v+.009*fan)+(.034-.026*fan)*sin(turn*u)*taper)
  }),dark,6)
 }
}

// The shoulders, feet and skull articulate independently. Use the height
// of each bird to stagger the occasional preen and blink within a flock.
const joints=`
 uniform vec4 birdPose;
 uniform vec4 bodyPose;
 uniform vec2 birdCycle;
 uniform vec2 birdMeal;
 uniform vec4 leftSole,rightSole;
 varying float aboveWater;
 mat2 hinge(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
`
const deform=`
 float swim=birdPose.x;
 float side=sign(p.z),kind=bodyPose.w,part=floor(U.x+.5);
 float size=length(modelMatrix[1].xyz),clockBird=birdCycle.x;
 if(part==4.){
  float reach=B.z;
  U.y=swim;
  float sweep=swim*(.998+.103*reach)+birdPose.y;
  mat2 lift=hinge(-side*(sweep+.039*reach*sin(clockBird*3.)));
  mat2 strokeTurn=hinge(side*swim*(.106+bodyPose.y*(.297+.417*reach)));
  vec3 root=vec3(.022,.627,side*(kind>2.5?.19:kind==1.?.108:kind==2.?.14:.132));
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
  vec4 sole=side<0.?leftSole:rightSole;
  float lift=max(0.,stepBird)*(.054+.012*toes);
  if(dot(sole.zw,sole.zw)>.5){
   // Undo the sternum's roll, pitch and yaw at the sole. Blend the
   // moving ankle into the fixed thigh under the feather cuff.
   mat2 turn=mat2(sole.z,sole.w,-sole.w,sole.z);
   vec3 q;
   q.xz=sole.xy+turn*(p.xz-vec2(0.,side*.085));
   q.y=p.y-.46-.017*abs(stepBird)/size+lift;
   p=mix(p,(q*mat3(modelMatrix))/size+vec3(0.,.46,0.),U.y);
   vec3 n=norm;
   n.xz=turn*n.xz;
   norm=mix(norm,(n*mat3(modelMatrix))/size,U.y);
  }else{
   p.x+=U.y*stepBird*.05;
   float weight=(1.-swim)*smoothstep(.68,.91,modelMatrix[1].y/size)*U.y;
   float slope=dot(vec3(modelMatrix[0].y,modelMatrix[1].y-size,modelMatrix[2].y),p-vec3(0.,.46,0.));
   float plant=(-slope-.017*abs(stepBird))/max(.3,modelMatrix[1].y);
   p.y+=weight*(plant+lift);
  }
 }else if(part==6.){
  float tailRest=kind==0.?.176:kind==2.?.238:0.;
  mat2 tail=hinge(mix(tailRest,kind==1.?.62:.974,swim));
  p.xy=tail*(p.xy-vec2(-.104,.176))+vec2(-.104+.026*swim,.176);
  norm.xy=tail*norm.xy;
 }else{
  float h=p.y;
  float skull=part==1.?smoothstep(.516,.822,h):1.;
  float preen=birdCycle.y;
  preen*=smoothstep(-.49,-.142,bodyPose.z)*(1.-.86*abs(birdPose.w));
  // During a family exchange the birds look at one another. Only the
  // resting adults use the independent shoulder-preening cycle.
  if(kind>2.5)preen=0.;
  if(kind==1.&&swim==0.)preen*=1.-smoothstep(0.,.12,bodyPose.y);
  float look=mix(birdPose.z,1.34+.088*sin(clockBird*5.6),preen);
  float dip=kind>2.5?.846:kind==2.?1.005:kind==1.?1.117:1.083;
  float pitch=mix(bodyPose.z,-dip+.069*sin(clockBird*8.),preen)+1.572*swim;
  vec3 pivot=vec3(.064,kind>2.5?.9:.889,0.);
  // The chick raises its head inside a deep ruff. Let the face move
  // over the down instead of pulling the entire nape forward.
  float ruff=kind>2.5?smoothstep(0.,.216,pitch):0.;
  float tuck=kind==2.?.024:.039;
  float bow=max(-pitch,0.);
  vec3 shift=vec3(-.064*swim+.022*preen,.022*swim-.046*preen,.021*preen+.028*look);
  if(kind==0.||kind==2.)shift.xy+=(1.-swim)*vec2(.014+.026*bow,-tuck*(.85+.15*sin(.74*clockBird))+.029*bow);
  // Extend the neck as the pair lifts its bills. The cheek, eye and
  // mandibles share the translation, with a fuller nape below the skull.
  float display=kind==0.?(1.-swim)*smoothstep(.17,.82,pitch):0.;
  shift.xy+=vec2(-.039,.055)*display;
  if(part==1.){
   // Settle the short crown feathers over the brow. In swimming pose
   // this part of the profile becomes the leading edge of the face.
   if(kind==0.&&h>.908){
    float depth=1.-.294*(1.-swim)*smoothstep(.908,.954,h);
    p.y=.908+(h-.908)*depth;
    norm.y/=depth;
   }
   // Rotate the crown and cheek with the bill and eyes. Distribute the
   // motion down the nape. Underwater the stretched neck becomes the
   // axis of the head, so only its markings roll through the dive.
   mat2 neckTurn=hinge(pitch*skull*(1.-swim)*(1.-.94*ruff));
   p.xy=neckTurn*(p.xy-pivot.xy)+pivot.xy;
   // Translate the lower nape as it turns to keep the back from
   // bulging outward and the throat from collapsing into the breast.
   p.x-=.444*neckTurn[0].y*(1.-skull)*skull;
   p.x-=.055*display*max(0.,-B.x)*smoothstep(.58,.731,h)*(1.-smoothstep(.81,.887,h));
   norm.xy=neckTurn*norm.xy;
   float neck=smoothstep(.521,.83,h);
   p.x=mix(p.x,.064*skull+(p.x-U.y)*(.739+.261*neck),swim);
   // The eyes pivot on the straightened spine in swimming pose. Sample
   // the cheek markings in that same frame so the cap clears the lids.
   L.xy=mix(L.xy,hinge(-pitch)*(p.xy-pivot.xy)+pivot.xy,max(swim,ruff)*skull);
   p.z*=1.-.099*swim*(1.-neck);
   p.x+=.005*(1.-swim)*max(0.,B.x)*sin(clockBird*2.6)*smoothstep(.18,.389,h)*(1.-neck);
   if(birdMeal.y>0.&&birdMeal.y<1.){
    // A small travelling expansion beneath the chin as the fish slides back.
    float swallow=1.-smoothstep(.014,.102,abs(h-(.874-.318*birdMeal.y)));
    p.x+=.012*swallow*sin(3.141593*birdMeal.y)*smoothstep(.09,.97,B.x);
   }
  }else{
   if(part==2.&&birdMeal.x>0.){
    mat2 jawTurn=hinge((B.z>0.?${upperLift}:${lowerLift})*birdMeal.x*smoothstep(.148,.193,p.x));
    vec2 joint=vec2(.15,.885);
    p.xy=jawTurn*(p.xy-joint)+joint;
    norm.xy=jawTurn*norm.xy;
   }
   mat2 nod=hinge(pitch);
   p.xy=nod*(p.xy-pivot.xy)+pivot.xy;
   norm.xy=nod*norm.xy;
   if(part==3.){
    p.z+=side*swim*(kind==1.?.00211:kind==2.?-.00262:-.00094);
    // Follow the taper in cheek width as the eye rises towards the crown.
    p.z-=side*.0138*ruff*smoothstep(.115,.875,pitch);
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
  float h=part==4.?.627:part==1.?B.z:.83;
  float span=clamp(h-.48,0.,.35),bend=bodyPose.y;
  mat2 arc=hinge(-bend*span/.35);
  vec2 base=vec2(0.,.48+span),origin=vec2(0.,.48)+(.35/bend)*vec2(1.-arc[0].x,arc[1].x);
  if(part==4.){
   // The long blade hangs down from the shoulder as the head dips.
   base.x=.022;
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
 vec3 white=vec3(.974,.967,.923),coat=vec3(.021,.023,.032);
 vec3 albedo=B;
 float gleam=1.,down=0.,lens=0.;
 if(part==1.||part==4.){
  float arc=part==1.?atan(B.y,B.x)*.159155:L.x;
  float h=part==1.?B.z:L.y;
  vec2 tract=vec2(arc*5.7,4.65*(1.-h)+.38*arc);
  // Contour feathers sweep back around the eye and down over the cheek.
  tract.y+=.105*smoothstep(.709,.853,h)*cos(9.8*arc);
  tract+=.016*vec2(sin(h*24.),sin(arc*32.));
  vec3 backPlume=detailAt(vec2(0.),tract);
  vec3 breastPlume=detailAt(vec2(1.,0.),tract*1.18);
  float fibers=n(tract*vec2(137.,43.)+.61*grain);
  float tip=mix(.5,fibers,fine);
  float barb=.004*(grain-.5)+.011*(tip-.5)+.004*(n(tract*34.)-.5);
  // The breast narrows over the keel and rounds up into the throat.
  // It widens at the haunch and under the folded flipper.
  float edge=.02+.19*smoothstep(.42,.711,h)-.108*cos(11.*h);
  // The mantle continues over the flipper joint. Its lower margin
  // sweeps back into the pale flank below the folded wing.
  float mantle=smoothstep(.44,.65,h)*(1.-smoothstep(.662,.795,h));
  edge+=mantle*(species==1.?.218:.324);
  edge-=(species==1.?.23:.136)*(1.-smoothstep(.14,.37,h));
  float chest=smoothstep(-.019,.02,B.x-edge+5.3*barb);
  float collar=(species==1.?.698:species==2.?.771:.79)-.13*(1.-B.x)*(1.-B.x);
  if(species==2.){
   // The white sides rise towards the cheeks and dip into a short
   // black bib below the throat, with dark feathering over the bill.
   collar+=.044*sin(3.38*B.x)+.014-.023*smoothstep(.85,1.,B.x);
   chest=max(chest,smoothstep(-.12,.11,B.x+.07+barb*4.)*(1.-smoothstep(.36,.65,h)));
  }
  chest*=1.-smoothstep(-.004,.005,h-collar+barb);
  if(part==4.){
   // A folded flipper shades its pale underside. Roll the dark edge
   // around the leading curve so it doesn't flash white edge-on.
   float underside=B.y+mix(.47,.186,U.y);
   chest=1.-smoothstep(-.092,.085,min(underside,B.x+.933+.12*(1.-B.z))+3.*barb);
   chest*=smoothstep(.075,.395,B.z);
   if(species==1.)coat+=vec3(.076,.087,.101);
   albedo=mix(coat,mix(.43,.92,U.y)*white,chest);
  }else if(species==1.){
   // The auricular patch narrows down the neck to meet the upper bib.
   float throat=smoothstep(.579,.687,h+.022*B.x+barb);
   vec3 bib=mix(white,vec3(1.,.812,.243),throat*throat);
   bib=mix(bib,vec3(1.,.528,.039),.81*smoothstep(.636,.721,h+barb));
   float a=mix(h,L.y,.42)+barb;
   float lateral=mix(L.x,U.y+.105*B.x,.50);
   float earX=.032-.036*smoothstep(.714,.867,a)+.04*(1.-smoothstep(.632,.746,a));
   float earW=.003+.042*smoothstep(.72,.838,a);
   float band=length(vec2(lateral-earX,.91*max(a-.839,0.)))+.53*barb;
   float ear=(1.-smoothstep(earW-.003,earW+.002,band))*smoothstep(.626,.663,a);
   coat+=vec3(.177,.181,.192)*(1.-smoothstep(.533,.781,h));
   vec3 gold=mix(vec3(1.,.747,.165),vec3(.986,.447,.061),smoothstep(.722,.874,a+barb));
   gold*=1.08+.116*tip;
   albedo=mix(mix(coat,bib,chest),gold,ear);
  }else{
   float cap=0.;
   if(species==0.){
    float arch=.11-.074*smoothstep(.888,.977,L.y);
    float tipX=L.x-arch;
    float scatter=barb*(1.19+3.51*smoothstep(.0,.053,-tipX));
    float rim=.903+.29*max(.113-L.x,0.)+.39*max(L.x-.126,0.);
    float mark=abs(tipX)+scatter-.014*smoothstep(.896,.958,L.y);
    cap=smoothstep(rim-.006,rim+.004,L.y+barb)*(1.-smoothstep(.015,.024,mark));
    float dust=smoothstep(.59,.815,tip)*smoothstep(.37,.557,grain);
    cap+=.74*(1.-cap)*dust*smoothstep(.876,.951,L.y)*(1.-smoothstep(.018,.057,mark));
    float chin=smoothstep(.741,.813,h)*(1.-smoothstep(.81,.863,h));
    coat+=vec3(.154,.15,.145)*chin*smoothstep(.267,.923,B.x)*(.65+.49*tip);
   }
   albedo=mix(coat,white,max(chest,cap));
  }
  float lightSide=smoothstep(.36,.865,valueOf(albedo));
  float groove=mix(valueOf(backPlume),valueOf(breastPlume),lightSide);
  if(species==3.){
   down=1.;
   float clump=n(vec2(arc*173.+2.*sin(h*31.+arc*39.),h*43.)+.4*fibers);
   float fleece=.39*clump+.34*tip+.27*grain;
   albedo=mix(vec3(.205,.13,.081),vec3(.683,.515,.367),fleece);
   float mask=length((L.xy-vec2(.144,.899))*vec2(10.4,21.));
   albedo*=1.-.42*(1.-smoothstep(.38,1.05,mask+.193*grain));
   albedo*=.663+.51*smoothstep(.281,.947,h);
   if(part==4.)albedo*=.695;
   groove=.7*valueOf(breastPlume)+.3*fleece;
   float guard=smoothstep(.68,.92,clump)*smoothstep(.32,.81,grain);
   albedo*=.36+.85*groove+.51*guard;
   gleam=.18;
  }else{
   albedo+=mix((backPlume-vec3(.096,.099,.115))*.417,(breastPlume-.853)*.346,lightSide);
   if(species==2.)albedo*=1.-.24*(1.-lightSide)*smoothstep(.68,.88,h);
   albedo=max(albedo,vec3(.011,.019,.028))*(.923+.154*tip);
   if(part==1.){
    float hollow=length((L.xy-vec2(.121,.893))*vec2(36.,46.));
    albedo*=.42+.58*smoothstep(.47,1.35,hollow);
    float shoulder=length(vec2((B.x+.074-.8*(h-.42))*1.66,4.1*(h-.419)));
    albedo*=.43+.57*smoothstep(.437,1.024,shoulder+barb*3.);
    float fold=exp(-abs(h-collar+.006+barb)*87.);
    albedo*=1.-fold*(species==1.?.154:.231)*smoothstep(-.49,.2,B.x);
    albedo*=1.-.13*smoothstep(.34,.94,grain)*(1.-smoothstep(.069,.196,h));
    // Feather tracts meet along the belly. The shallow central crease
    // fades into the chest and curls outward into a fold over each leg.
    float centre=abs(L.z+.004*sin(16.*h)+barb*.51);
    float seam=exp(-centre*127.)*(1.-smoothstep(.154,.46,h));
    float cuff=h-.087-.16*centre+barb;
    float shade=exp(-abs(cuff)*91.)*smoothstep(.015,.095,centre);
    albedo*=1.-(.218*seam+.27*shade)*smoothstep(.08,.45,B.x);
   }
   // Snow catches the pale tips of the short mantle feathers.
   float flecks=smoothstep(.62,.842,tip)*smoothstep(.47,.76,grain);
   albedo+=vec3(.145,.143,.139)*flecks*(1.-lightSide)*smoothstep(.081,.46,h);
   // Overlapping tips in staggered rows. Attenuate them before they
   // become subpixel and let the existing mipmapped coat take over.
   vec2 rows=tract*vec2(13.,7.6)+vec2(.31*grain,.36*tip);
   rows.y+=.67*sin(5.7*tract.x+3.1*tract.y)+.39*sin(14.*tract.x-2.6*tract.y);
   float resolved=1.-smoothstep(.18,.52,length(fwidth(rows)));
   float side=abs(fract(rows.x+.5*mod(floor(rows.y),2.))-.5);
   float vane=fract(rows.y)+side*side*1.45;
   float edgeTip=resolved*smoothstep(.48,.81,vane)*(1.-smoothstep(.82,.99,vane));
   albedo*=1.+.054*edgeTip-.032*resolved*smoothstep(.86,.99,vane);
   groove+=.056*edgeTip;
   gleam=(.67+.512*tip+.27*edgeTip)*(1.-.49*lightSide);
  }
  norm=microNormal(P,norm,.00148*groove+.00043*tip+.00019*grain);
 }else if(part==2.){
  float v=B.x,ridge=B.z;
  float seam=smoothstep(.019,.088,abs(ridge));
  vec3 black=vec3(.043,.042,.051);
  if(species==0.){
   vec3 red=mix(vec3(.967,.267,.026),vec3(1.,.632,.071),.19+.74*v);
   albedo=mix(red,black,smoothstep(.41,.49,ridge+.18*(1.-v)+.031*grain));
   albedo=mix(albedo,black,.73*smoothstep(.923,.996,v));
  }else if(species==1.){
   float plate=smoothstep(.151,.248,v)*(1.-smoothstep(.737,.869,v));
   plate*=smoothstep(-1.04,-.948,ridge-.095*v)*(1.-smoothstep(-.137,-.072,ridge));
   albedo=mix(black,mix(vec3(.986,.314,.092),vec3(.936,.481,.416),v),plate);
  }else{
   float bare=species==2.?.54*(1.-smoothstep(.42,.715,v+.31*ridge)):0.;
   albedo=mix(black,vec3(.354,.109,.078),bare);
  }
  float root=v-.11*ridge*ridge-.04*grain;
  albedo=mix(vec3(.034,.035,.041),albedo,smoothstep(.136,.27,root));
  float vent=length(vec2(U.y,(ridge-.59+.048*U.y)/.093));
  float rim=smoothstep(.74,1.07,vent)*(1.-smoothstep(1.06,1.68,vent));
  float ridgelet=n(vec2(22.*v,53.*ridge+.89*grain));
  albedo*=mix(.192,1.,seam)*(.842+.153*grain+.153*ridgelet);
  albedo*=.132+.868*smoothstep(.41,1.,vent);
  albedo+=vec3(.077,.058,.041)*rim;
  norm=microNormal(P,norm,.00023*ridgelet+.0005*rim);
  gleam=.16+.89*seam*smoothstep(.607,1.06,vent);
  if(abs(ridge)>1.5){
   albedo=mix(vec3(.094,.037,.029),vec3(.351,.118,.074),v)*(.81+.19*grain);
   gleam=.17;
  }
 }else if(part==3.){
  float r=length(B.xy),aa=clamp(fwidth(r)*.59,.018,.152);
  vec2 pupil=B.xy-vec2(.038,.013);
  float radial=n(vec2(atan(pupil.y,pupil.x)*11.,4.*r));
  vec3 umber=species==3.?vec3(.122,.069,.046):vec3(.239,.139,.076);
  vec3 iris=umber*(.69+.45*radial+.18*grain)*(1.-.37*B.y);
  vec3 eye=mix(vec3(.004,.007,.011),iris,smoothstep(.467-aa,.467+aa,length(pupil)));
  eye*=1.-.586*smoothstep(.562,.766,r);
  float lid=(species==3.?.592:.702)-.418*B.x*B.x-U.y*.866;
  float slit=abs(B.y+.098*B.x+.052)-lid;
  lens=(1.-smoothstep(-aa,aa,slit))*(1.-smoothstep(.734-aa,.734+aa,r));
  vec3 margin=mix(vec3(.068,.071,.072),coat,smoothstep(.82,1.271,r));
  margin*=.64+.51*grain+.162*(1.-smoothstep(-.061,.092,B.y));
  float band=r+.059*B.y-.107*abs(B.x)+.062*(grain-.5);
  float ring=smoothstep(.799-aa,.827+aa,band)*(1.-smoothstep(1.024-aa,1.099+aa,band));
  if(species==2.)margin=mix(margin,white*(.94+.06*grain),ring);
  if(species==0.){
   // Pale, irregular rim at the lower lid, merging into the white
   // eyebrow on top. Keep the iris dark even under the tank lights.
   float edge=smoothstep(.714-aa,.793+aa,band)*(1.-smoothstep(.851-aa,1.005+aa,band));
   float brow=smoothstep(.13,.851,B.y-.24*B.x);
   float corners=1.-.82*smoothstep(.489,.919,abs(B.x));
   margin=mix(margin,white,(.221+.44*brow+.16*grain)*max(edge*corners,brow*smoothstep(.71,1.24,r)));
  }
  albedo=mix(margin,eye,lens);
  gleam=.154+.24*lens;
 }else if(part==5.){
  if(species==2.&&B.r>.43&&B.b<.59)albedo*=vec3(1.19,1.32,1.34);
  float tendon=smoothstep(.008,.027,L.y)*(1.-smoothstep(.038,.071,L.y));
  float scale=n(vec2(129.*L.x+112.*L.y,233.*L.z)+grain*.64);
  float crease=sin(277.*L.x+7.*scale);
  albedo*=.888+.158*grain+tendon*(.163*scale+.064*crease);
  albedo*=.348+.652*smoothstep(.001,.063,L.y);
  gleam=.48+.349*tendon;
 }
 vec3 key=normalize(vec3(-.26,.91,.387));
 float gloss=pow(sat(1.+dot(norm,rd)),3.);
 float shine=pow(sat(dot(norm,normalize(key-rd))),part==3.?58.:24.);
 float sky=sat(dot(norm,key)*.75+.283);
 col=albedo*(.44+.614*sky+.068*grain+.104*top);
 col+=vec3(.38,.56,.75)*(.114*gloss+.128*shine)*gleam;
 // Blue skylight on the dark mantle, warm bounce off the ice on
 // sunlit feathers. The thin bright line is strongest on wet edges.
 float skyFeather=sat(.24+.73*top+.19*norm.z);
 col+=vec3(.038,.057,.08)*skyFeather*(.8+.32*grain)*(1.-.823*lens);
 col+=vec3(.174,.116,.086)*(shine+.092)*albedo;
 col+=mix(vec3(.066,.082,.102),vec3(.257,.188,.106),down)*gloss*(.62+.78*top)*(.62+.76*grain);
 if(part==3.){
  vec3 reflected=reflect(rd,norm);
  // A narrow reflection of the bright sky sweeps across the cornea
  // with viewing angle and fades when the eye is smaller than a pixel.
  float catchlight=pow(sat(dot(reflected,key)),42.);
  float windowGlow=smoothstep(.069,.49,reflected.y)*(1.-smoothstep(.56,.9,reflected.y));
  float resolve=1.-smoothstep(.002,.011,scaleBird);
  col+=lens*vec3(.724,.871,.961)*(.592*catchlight+.218*windowGlow+.056*gloss)*resolve;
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
  // Parallel rays have only one direction. Span the distant panorama
  // across the back wall so a high viewing angle still shows the coast.
  if(isOrthographic){
   u=atan(L.z+18.95,L.x-26.45);
   v=.06+.098*(L.y-3.1);
  }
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
 alpha=isOrthographic?alpha*.34:mix(alpha,.86+.1*bend,inside);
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
function shore(k,material,wakeTime){
 const {V,grid,add,box,blob,roll,flush,tint}=k
 const slate=[.276,.314,.352],snow=[.826,.927,.985]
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
 outcrops(k,slate)
 for(const side of [-1,1]){
  for(let i=0;i<15;i++){
   const x=30.89+i*.59,z=middle+side*9.83
   blob(x,.89,z,.745,1.17,.43,slate,1,1)
   const height=.79+.06*i+.198*sin(i*1.41+side)+.136*cos(i*2.51)
   blob(x,1.93,z,.731,.89*height,.568,snow,3,2)
  }
 }
 for(let i=0;i<230;i++){
  const x=roll(30.44,35.64),z=roll(-28.8,-9.16),r=roll(.018,.19)
  blob(x,.087,z,r*1.31,r*.65,r,tint(slate,roll(.52,1.54)),1,0)
 }
 glacier(k,false)
 const lamps=polarLighting(true)
 flush(null,false,material(rock,'',{},lamps,detail+'uniform sampler2D iceFields;'+polarSky))
 add(grid(42,116,(u,v)=>V(30.264+10.88*u,level,-28.922+19.944*v)),snow,0)
 add(grid(116,1,(u,v)=>V(30.264,level+.026*(v-.5),-28.922+19.944*u)),snow,1)
 const water=flush(null,false,material(surface,tide,{transparent:true,depthWrite:false,forceSinglePass:true},
  {...lamps,wakeTime},polarLight+'uniform float wakeTime;'))
 water.renderOrder=2
}

// Sample each foot at the middle of its stance. Near either parent
// the swing fades out, so neighbouring placements converge to the
// same two prints before the chick stops lifting its toes.
function chickStation(halfStep){
 const c=cos((halfStep*PI-.51)/16-.108)
 const face=1.18*c-.18*c*c*c
 return face+ease(.57,.72,abs(c))*(.942*Math.sign(c)-face)
}

function chickSole(out,axis,station,side,face,sway,h){
 const yaw=PI-1.382*station,c=cos(yaw),s=sin(yaw)
 const x=side*s-sway/h,z=side*c+.066*(face-station)/h
 out.set(axis.x*x+axis.y*z,axis.x*z-axis.y*x,axis.x*c-axis.y*s,-axis.x*s-axis.y*c)
}

// The chick turns on the ledge, then reaches up just after each adult
// bows. Keep this on the aquarium clock so walking up to the window,
// taking a photograph and joining the tour all see the same encounter.
export const familyPeriod=10.4
function family(t,i,x,z,h,yaw,place,feet){
 const phase=turn*(t-1.85)/familyPeriod
 const ledge=2.14
 if(i===2){
  const c=cos(phase-.108),side=1.18*c-.18*c*c*c
  const reach=ease(.54,.986,abs(c)),shuffle=1-ease(.32,.89,abs(c))
  const gait=phase*16+.51,step=groundStep(shuffle*sin(gait)),sway=.011*step
  const half=gait/PI,n=Math.floor(half),plant=chickStation(n+.5)
  const start=chickStation(n-.5),end=chickStation(n+1.5)
  const pass=start+(end-start)*ease(0,1,half-n)
  chickSole(feet.left,feet.axis,n%2?pass:plant,-.085,side,sway,h)
  chickSole(feet.right,feet.axis,n%2?plant:pass,.085,side,sway,h)
  // Keep the small contact shadow between the two prints.
  const stance=.5*(plant+pass)
  feet.x=x;feet.z=z-.066*stance;feet.yaw=PI-1.382*stance
  const lift=.169+.085*sin(2.92*t)
  const pitch=lift+reach*(.878-lift-.043*(1-cos(12*phase)))
  const gaze=.33*side+.133*(1-reach)*sin(1.91*t)
  place(t,x+sway,ledge+h*.46+.017*abs(step),z-.066*side,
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

// A bow at the scrape, an answering stretch and a second, shorter
// bow. Change the initiator every encounter without resetting the pose.
export const gentooPeriod=16.8
function greet(t,i,x,z,h,yaw,place){
 const round=Math.floor(t/gentooPeriod),side=i===5?1:-1
 const lead=(round&1)===(i-5)
 const age=t-round*gentooPeriod-(lead?0:.59)
 const watch=ease(.46,1.83,age)-ease(9.24,11.69,age)
 const bow=ease(1.36,2.47,age)-ease(2.77,3.81,age)
 const rise=ease(3.74,4.91,age)-ease(6.43,7.72,age)
 const reply=ease(7.39,8.33,age)-ease(8.38,9.46,age)
 const call=ease(4.57,4.92,age)-ease(6.19,6.57,age)
 const bill=call*(.64+.091*sin(8.17*age)+.051*sin(12.14*age))
 const nod=.092*sin(1.45*t+i)-.086
 const pitch=nod*(1-watch)+watch*(-.132-.57*bow+rise*(.94+.053*sin(5.46*age))-.47*reply)
 const look=(.34*sin(.924*t+i)+.218*cos(1.231*t+i))*(1-watch)+side*watch*(.086-.126*bow)
 const incline=-.055+.021*sin(t*1.16+i)-.195*bow+.12*rise-.144*reply
 const face=yaw+.085*sin(.73*t+i)*(1-watch)+side*.082*watch
 place(t,x,2.14+h*.46,z,face,incline,0,0,0,pitch,look,0,watch,bill,rise)
}

// Average the two rotating lip tips, then apply the diver's nod, head
// turn and body frame in the same order as the vertex shader. The prey
// swims in tank space, so the gallery's global transform stays out.
function locateBill(o,pose,body,clock,gape,mouth,forward){
 const angle=(upperLift+lowerLift)*gape*.5,span=cos((upperLift-lowerLift)*gape*.5)
 const dy=gentooGape(1)-.885
 const x=.15-.064+span*(.16*cos(angle)-dy*sin(angle))
 const y=.885-.889+span*(.16*sin(angle)+dy*cos(angle))
 const swim=pose.x,look=pose.z,pitch=body.z+1.572*swim
 const bow=Math.max(0,-pitch)
 const dx=x*cos(pitch)-y*sin(pitch)
 const shiftX=(1-swim)*(.014+.026*bow)-.064*swim
 const shiftY=(1-swim)*(-.039*(.85+.15*sin(.74*clock))+.029*bow)+.022*swim
 mouth.set(.064+dx*cos(look)+shiftX,.889-.46+x*sin(pitch)+y*cos(pitch)+shiftY,
  dx*sin(look)+.028*look).multiplyScalar(o.scale.x).applyQuaternion(o.quaternion).add(o.position)
 const u=cos(pitch+angle)
 forward.set(u*cos(look),sin(pitch+angle),u*sin(look)).applyQuaternion(o.quaternion)
}

// The standing adults turn their shoulders and lean over their feet.
// Anchor both soles once in world axes, as for a mid-stance Adélie.
function restingFeet(x,z,yaw,annexYaw,pair){
 const c=cos(yaw+annexYaw),s=sin(yaw+annexYaw)
 const back=pair?-.043:-.022
 const sole=side=>new T.Vector4(c*back+s*side,c*side-s*back,c,-s)
 return {left:sole(-.085),right:sole(.085),rest:{x,z,yaw,back}}
}

export function buildPenguins({k,material,group,residents,motion,diveClock={offset:0},annexYaw=0}){
 const {V,flush,add}=k
 const wakeTime={value:0}
 shore(k,material,wakeTime)
 const wake=penguinWake(k,material,wakeTime)
 const shade=material(`
  col=vec3(.017,.035,.052);
  float r=length(B.xy);
  float foot=length(vec2(1.09*(B.x-.076),abs(B.y)-.337));
  float contact=1.-smoothstep(.101,.51,foot);
  alpha=.61*(1.-smoothstep(.087,1.,r))+.304*contact;
 `,'',{transparent:true,depthWrite:false,forceSinglePass:true})
 add(new T.PlaneGeometry(.77,.502).rotateX(-PI*.5),(x,y,z)=>[x/.385,z/.251,0])
 const shadow=flush(null,false,shade)
 let usedShadow=false
 const models=[]
 function bird(size,phase,ledge,kind=0,diving=false,feet=null){
  const pose=new T.Vector4(),body=new T.Vector4(),cycle=new T.Vector2()
  const meal=new T.Vector2()
  const skin=material(feathers.replace('BIRD_KIND',kind+'.'),deform,{defines:{POLAR_BIRD:1}},
   {birdPose:{value:pose},bodyPose:{value:body},birdCycle:{value:cycle},birdMeal:{value:meal},
    leftSole:{value:feet?.left??noStep},rightSole:{value:feet?.right??noStep}},
   detail+'varying float aboveWater;',joints)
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
   patch.scale.setScalar(size)
   if(feet?.rest){
    // The two dense contact lobes lie 0.029 body lengths ahead of
    // the patch centre. Keep them over the pads during the bow.
    const {x,z,yaw,back}=feet.rest,d=size*(back+.009)
    patch.position.set(x+d*cos(yaw),ledge+.0014,z-d*sin(yaw))
    patch.rotation.set(0,yaw,0)
   }
  }
  return (t,x,y,z,yaw,tilt,swim,step=0,bank=0,nod=0,gaze=null,bend=0,attention=0,open=0,raise=0)=>{
   const a=t+phase,stroke=sin(a*9.1+.81*sin(a*2.1)),rest=1-swim
   const clock=t+size*113
   cycle.set(clock,diving||!rest?0:(1-attention)*rest*ease(.921,.998,cos(clock*.271)))
   if(!diving)meal.x=open
   let turn=.52*sin(a*1.24)+.26*sin(a*2.32)
   let swoop=rest*(.081*sin(a*1.16)+.17*abs(step))
     +swim*(.19*stroke-.405*(1-ease(3.3,5.3,abs(z+18.95))))
   if(diving){
    // Look down the approach, brace on the lip, then fold the flippers
    // before the breast enters the water. Balance again on the landing.
    const age=t-divePeriod*Math.floor(t/divePeriod)
    const aim=ease(1.28,2.16,age)-ease(4.2,4.52,age)
    const lower=ease(2.77,3.64,age)-ease(3.73,4.17,age)
    turn+=aim*(.44-.39*lower-turn)
    nod-=.232*lower
    swoop+=.71*(ease(3.32,3.95,age)-ease(4.01,4.48,age))
      +.45*(ease(12.66,13.16,age)-ease(13.39,13.98,age))
   }
   pose.set(swim,swoop+.315*raise,gaze??rest*turn,step)
   // On land the unused stroke channel carries the adult neck bend.
   const pitch=gaze===null?rest*(.115*sin(a*2.16)-.036+nod)+swim*.046*sin(a*3.):nod
   body.set(y,swim?stroke:bend,pitch,kind)
   o.position.set(x,y,z)
   o.rotation.set(.098*step,yaw,tilt,'YZX')
   if(bank)o.rotateY(bank)
   if(diving){
    const dt=t-penguinCatchAt,age=dt-divePeriod*Math.floor(dt/divePeriod+.5)
    meal.set(ease(-.46,-.25,age)-ease(.07,.185,age),ease(.065,.68,age))
    // A short upward toss helps the fish pass the throat after closure.
    body.z+=.096*(ease(.07,.23,age)-ease(.23,.56,age))
    locateBill(o,pose,body,clock,meal.x,mouth,forward)
    feed(t,age,mouth,forward)
   }
   if(patch&&!feet?.rest){
    patch.visible=x>33.27&&y>ledge
    if(kind===3){x=feet.x;z=feet.z;yaw=feet.yaw}
    const back=size*(kind===3?.009:.46*sin(tilt)+.018)
    patch.position.set(x+back*cos(yaw),ledge+.0014,z-back*sin(yaw))
    patch.rotation.set(0,yaw,0)
   }
  }
 }
 // The king family faces inward. Gentoo pairs greet each other, and
 // Adélies alternate between short shuffling walks and watching the pool.
 const colony=[
  [33.73,-21.46,2.14,.99,-2.04,0,1],
  [33.75,-20.61,2.14,.944,2.12,0,1],
  [33.55,-21.027,2.14,.534,PI,0,3],
  // The outer shelf leaves open water and rock behind both the
  // king family and the takeoff, even as the diving camera descends.
  [35.71,-26.78,2.26,.682,-2.17,0,2],
  [34.82,-17.96,2.64,.721,2.1,adelieTravel,2],
  [33.72,-17.11,2.14,.82,-1.81,0,0],
  [33.66,-16.23,2.14,.771,1.93,0,0],
  [35.85,-25.61,2.26,.69,2.28,.661,2],
  [35.74,-24.23,2.26,.78,-2.1,0,0],
  [35.75,-23.43,2.26,.93,-2.5,0,1],
  [35.74,-13.77,2.26,.714,2.34,.461,2],
  [35.81,-12.44,2.26,.941,-2.11,0,1],
  [35.83,-11.49,2.26,.862,1.82,0,0]
 ]
 const noStep=new T.Vector4(0,0,0,0)
 const axis=new T.Vector2(cos(annexYaw),sin(annexYaw))
 colony.forEach(([x,z,y,h,yaw,travel,kind],i)=>{
  const pair=i===5||i===6
  const feet=travel||kind===3?{left:new T.Vector4(),right:new T.Vector4(),axis}
   :restingFeet(x,z,yaw,annexYaw,pair)
  const place=bird(h,i*2.54,y,kind,false,feet)
  if(i<3){
   motion.push(t=>family(t,i,x,z,h,yaw,place,feet))
   return
  }
  if(pair){
   motion.push(t=>greet(t,i,x,z,h,yaw,place))
   return
  }
  if(i===4)residents.at(-1).featuredAdelie=true
  if(travel){
   motion.push(time=>{
    const a=adelieWalk(time,i,travel,h,feet)
    place(a.t,x+a.x,y+h*.46+.017*abs(a.step),z+a.z,a.yaw,a.tilt,0,a.step,0,a.nod,a.gaze,0,1,0,a.spread)
   })
   return
  }
  motion.push(t=>{
   t=flow(t,i,.83)
   const a=t*.68+i
   place(t,x,y+h*.46,z,yaw+.127*sin(a),.026*sin(2*a)-.047,0)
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
 const diver=bird(.851,.8,2.14,0,true)
 residents.at(-1).featuredDiver=true
 const mouth=V(),forward=V()
 residents.at(-1).bill={mouth,forward}
 const feed=polarPrey({k,material,group,residents},'penguin')
 const pose={}
 motion.push(t=>{
  const at=t+diveClock.offset,b=diveAt(at,pose)
  wake(at)
  diver(at,b.x,b.y,b.z,b.yaw,b.tilt,b.swim,b.step)
 })
}
