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
  [.783,.048,.099,.093],[.828,.058,.102,.098],[.882,.064,.116,.106],
  [.93,.064,.107,.098],[.97,.063,.078,.073],[.992,.063,.042,.04],[1,.063,.0005,.0005]
 ]
 for(const p of body){
  const y=p[0]
  const gain=king?(y<.61?.901:y<.8?.81:.905):adelie?1.048:young?(y<.7?1.26:1.224):1
  p[2]*=gain;p[3]*=gain
  if(king)p[0]-=.013*Math.max(0,sin(PI*(y-.4)/.41))
  if(young)p[0]+=.033*sin(y*PI)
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
  const fuzz=young?.0048*sin(a*13+v*97)*sin(a*8-v*173)*Math.min(1,v*12,(1-v)*18):0
  return V(row(v,1)+cos(a)*(row(v,2)+fuzz),y,sin(a)*(row(v,3)+fuzz))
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
   const length=.012+.021*random(),width=.0009+.0024*random()
   for(const [s,r,l] of [[-width,-.009,0],[width,-.009,0],[(random()-.5)*.014,.005+.007*random(),length]]){
    const q=p.clone().addScaledVector(tangent,s).addScaledVector(normal,r).addScaledVector(down,l)
    pos.push(...q);tint.push([cos(a),sin(a),q.y]);centres.push(row(v,1))
   }
  }
  const tufts=new T.BufferGeometry()
  tufts.setAttribute('position',new T.Float32BufferAttribute(pos,3));tufts.computeVertexNormals()
  add(tufts,(x,y,z,i)=>tint[i],1,(x,y,z,i)=>centres[i])
 }

 // One continuous keratin surface with an inset line between the two
 // mandibles. Its taper and the contrasting side panels differ by species.
 const base=young?.16:king?.132:.147,reach=king?.172:adelie?.102:young?.112:.14
 const width=king?.027:young?.036:.034,billY=young?.895:.885
 add(lathe(20,15,(u,v)=>{
  const a=turn*u,q=sin(a),r=Math.sqrt(1-v*.9996)*(1-.35*v-.18*v**7)
  const seam=billY-(king?.018:.005)*v-(king?.011:.005)*v**4
  const height=(q>0?.033:.021)*(king?.84:1)
  return V(base+reach*v,seam+height*q*r,width*r*cos(a)*(1-.066*Math.exp(-q*q*63)))
 }),(x,y,z,i)=>[Math.floor(i/21)/15,cos(turn*(i%21)/20),sin(turn*(i%21)/20)],2)

 for(const side of [-1,1]){
  // Lens and sloping orbital margin in the tangent plane of the cheek.
  const az=1.018,eyeV=young?.739:.75,eye=coat(az/turn,eyeV)
  eye.z*=side
  const outward=V(.494,.13,side*.86).normalize()
  const across=V(.86,0,-side*.494).normalize()
  const up=V().crossVectors(outward,across).multiplyScalar(side)
  const radius=young?.017:king?.0126:.0144
  add(lathe(20,7,(u,v)=>{
   const r=radius*(.001+1.37*v),bulge=.0059-.0036*v**1.36-.017*v**14
   return eye.clone().addScaledVector(outward,bulge)
    .addScaledVector(across,r*cos(turn*u)).addScaledVector(up,.932*r*sin(turn*u))
  }),(x,y,z,i)=>{
   const v=.001+1.37*Math.floor(i/21)/7
   return [v*cos(turn*(i%21)/20),v*sin(turn*(i%21)/20),v]
  },3)
  // A slightly cambered blade with a thick shoulder, thinning along its
  // trailing edge. Both edges are curved, the leading one less strongly.
  const shoulder=young?.143:king?.093:.111
  add(lathe(16,18,(u,v)=>{
   const a=u*turn,h=sin(PI*v)**.66
   const w=(.058+.047*h)*(1-.998*v)**.54*Math.min(1,Math.sqrt(.025+v*11))
   return V(.026-.177*v+.071*sin(v*PI)+w*cos(a),.626-(young?.302:.415)*v,
    side*(shoulder-.038*(1-v)**13+.096*v+.056*h+(.032+.01*cos(a))*(1-.996*v)**.74*sin(a)))
  }),(x,y,z,i)=>[cos(turn*(i%17)/16),sin(turn*(i%17)/16),Math.floor(i/17)/18],4)
  // Tapered feather cuffs overlap the tarsus and three raised toe tendons.
  // uv.y is the foot's articulation weight, zero well inside the haunch.
  const heel=king?.071:young?.085:.078
  add(lathe(14,9,(u,v)=>{
   const r=(.025+.035*v+.013*sin(PI*v*1.46))*Math.min(1,.03+9*v)
   return V(-.042+.02*v+.99*r*cos(turn*u),.0005+.1525*v,side*(heel+r*.846*sin(turn*u)))
  }),(x,y,z)=>{
   const forward=ease(-.082,-.025,x-.18*(y-.07)),cuff=ease(.032,.075,y)
   const plume=young?[.33,.227,.17]:[.79,.816,.835]
   return web.map((v,i)=>v+(dark[i]+forward*(plume[i]-dark[i])-v)*cuff)
  },5,(x,y)=>Math.min(1,Math.max(0,(.129-y)/.076)))
  function toe(v,j){
   return V(-.046+(.168-.018*abs(j))*v,.009+.015*(1-v)**2+.006*sin(PI*v),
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
  add(lathe(8,4,(u,v)=>V(-.097-(young?.118:king?.151:.211)*v*(1-.04*i*i),
   .179-.145*v+.034*cos(turn*u)*(1-.965*v),i*.029+.037*sin(turn*u)*(1-.934*v))),dark,6)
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
  mat2 tail=hinge(.974*swim);
  p.xy=tail*(p.xy-vec2(-.104,.176))+vec2(-.104+.026*swim,.176);
  norm.xy=tail*norm.xy;
 }else{
  float h=p.y;
  float skull=part==1.?smoothstep(.552,.834,h):1.;
  float preen=smoothstep(.921,.998,cos(clockBird*.271))*(1.-swim);
  preen*=smoothstep(-.49,-.142,bodyPose.z)*(1.-.86*abs(birdPose.w));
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
    float seat=.006*smoothstep(.62,1.17,-pitch)-(kind==1.?0.:.003)*swim;
    p.z+=side*(kind>2.5?-.0028*smoothstep(.18,.49,abs(pitch)):seat);
    U.y=smoothstep(.994,.9999,cos(clockBird*1.58+.48*sin(clockBird*.47)));
   }
  }
  mat2 gaze=hinge(look*skull);
  p.xz=gaze*(p.xz-pivot.xz)+pivot.xz;
  norm.xz=gaze*norm.xz;
  p+=shift*skull;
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
 float gleam=1.,down=0.;
 if(part==1.||part==4.){
  float arc=part==1.?atan(B.y,B.x)*.159155:L.x;
  float h=part==1.?B.z:L.y;
  vec2 tract=vec2(arc*4.,3.18*(1.-h)+.26*arc);
  tract+=.016*vec2(sin(h*24.),sin(arc*32.));
  vec3 backPlume=detailAt(vec2(0.),tract);
  vec3 breastPlume=detailAt(vec2(1.,0.),tract*1.18);
  float fibers=n(tract*vec2(137.,43.)+1.84*grain);
  float tip=mix(.5,fibers,fine);
  float barb=.005*(grain-.5)+.009*(tip-.5);
  float edge=.081+.067*sin(11.*h)+1.12*smoothstep(.632,.758,h+barb);
  float chest=smoothstep(-.016,.016,B.x-edge+6.1*barb);
  if(part==4.){
   chest=1.-smoothstep(-.045,.045,min(B.y+.167,B.x+.941)+5.*barb);
   if(species==1.)coat+=vec3(.076,.087,.101);
   albedo=mix(coat,.92*white,chest);
  }else if(species==1.){
   // The auricular patch narrows down the neck to meet the upper bib.
   float throat=smoothstep(.438,.711,h);
   vec3 bib=mix(white,vec3(1.,.556,.077),throat*throat);
   float a=mix(h,L.y,.42)+barb;
   float lateral=mix(L.x,U.y+.105*B.x,.50);
   float earX=.025-.04*smoothstep(.78,.9,a)+.048*(1.-smoothstep(.62,.754,a));
   float earW=.016+.032*smoothstep(.754,.832,a);
   float band=abs(lateral-earX)+barb;
   float ear=(1.-smoothstep(earW-.003,earW+.002,band))*
    (1.-smoothstep(.045,.049,length(vec2(lateral+.014,max(0.,a-.853))))*smoothstep(.808,.857,a))*
    smoothstep(.634,.669,a);
   coat+=vec3(.119,.143,.175)*(1.-smoothstep(.466,.727,h));
   vec3 gold=mix(vec3(1.,.708,.123),vec3(1.,.48,.041),smoothstep(.722,.882,a));
   albedo=mix(mix(coat,bib,chest),gold,ear);
  }else{
   float cap=smoothstep(.88,.912,L.y+barb)*
    (1.-smoothstep(.032,.051,abs(L.x-.039-.25*(L.y-.945))+.106*abs(L.z)+1.74*barb));
   albedo=mix(coat,white,max(chest,species<.5?cap:0.));
  }
  float lightSide=smoothstep(.36,.865,valueOf(albedo));
  float groove=mix(valueOf(backPlume),valueOf(breastPlume),lightSide);
  if(species==3.){
   down=1.;
   float clump=n(vec2(arc*179.,h*72.)+.4*fibers);
   float fleece=.35*clump+.33*tip+.32*grain;
   albedo=mix(vec3(.184,.101,.058),vec3(.613,.449,.294),fleece);
   albedo*=1.-.46*smoothstep(.766,.948,h);
   if(part==4.)albedo*=.81;
   groove=.7*valueOf(breastPlume)+.3*fleece;
   albedo*=.3+.84*groove;
   gleam=.18;
  }else{
   albedo+=mix((backPlume-vec3(.096,.099,.115))*.312,(breastPlume-.853)*.61,lightSide);
   albedo=max(albedo,vec3(.011,.019,.028))*(.956+.088*tip);
  }
  norm=microNormal(P,norm,.00148*groove+.00033*tip);
 }else if(part==2.){
  float v=B.x,ridge=B.z;
  float seam=smoothstep(.007,.073,abs(ridge));
  vec3 black=vec3(.048,.048,.057);
  if(species==0.){
   vec3 red=mix(vec3(.86,.211,.043),vec3(1.,.514,.096),.26+.56*v);
   albedo=mix(red,black,smoothstep(.52,.59,ridge+.094*v));
  }else if(species==1.){
   float plate=smoothstep(.016,.102,v)*(1.-smoothstep(.782,.914,v));
   plate*=smoothstep(-.91,-.75,ridge)*(1.-smoothstep(-.21,-.112,ridge));
   albedo=mix(black,mix(vec3(.986,.314,.092),vec3(.936,.481,.416),v),plate);
  }else{
   albedo=mix(vec3(.374,.151,.089),black,smoothstep(.025,.228,v));
  }
  float vent=length(vec2((v-.347)/.087,(ridge-.584-.22*(v-.347))/.085));
  albedo*=mix(.48,1.,seam)*(.92+.154*grain)*(.244+.756*smoothstep(.35,1.4,vent));
 }else if(part==3.){
  float r=length(B.xy);
  vec3 iris=species==3.?vec3(.156,.102,.061):vec3(.223,.119,.062);
  vec3 eye=mix(vec3(.005,.009,.014),iris,smoothstep(.39,.53,r));
  eye*=1.-.48*smoothstep(.62,.921,r);
  float openLid=.855-.211*B.x*B.x-U.y*1.05;
  eye=mix(eye,vec3(.081,.076,.074),smoothstep(openLid-.056,openLid,abs(B.y)));
  float spot=length((B.xy-vec2(.207,.27))*vec2(.83,1.2));
  eye+=vec3(.526,.713,.819)*(1.-smoothstep(.063,.168,spot))*(1.-U.y);
  eye=mix(eye,coat,smoothstep(.743,.831,r));
  float ring=smoothstep(.877,.966,r)*(1.-smoothstep(1.16,1.24,r));
  albedo=mix(eye,species==2.?white:vec3(.108,.107,.109),ring);
  gleam=1.92*(1.-U.y);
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
 col+=vec3(.042,.065,.095)*skyFeather*(.8+.32*grain);
 col+=vec3(.174,.116,.086)*(shine+.092)*albedo;
 col+=mix(vec3(.066,.082,.102),vec3(.257,.188,.106),down)*gloss*(.62+.78*top)*(.62+.76*grain);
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
  return (t,x,y,z,yaw,tilt,swim,step=0,bank=0,nod=0)=>{
   const a=t+phase,stroke=sin(a*9.1+.81*sin(a*2.1)),rest=1-swim
   const turn=.52*sin(a*1.24)+.26*sin(a*2.32)
   const swoop=rest*(.081*sin(a*1.16)+.17*abs(step))
     +swim*(.19*stroke-.405*(1-ease(3.3,5.3,abs(z+18.95))))
   pose.set(swim,swoop,rest*turn,step)
   body.set(y,stroke,rest*(.115*sin(a*2.16)-.036+nod)+swim*.046*sin(a*3.),kind)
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
  [33.73,-21.46,2.14,.99,-1.89,0,1],
  [33.75,-20.61,2.14,.944,2.02,0,1],
  [33.52,-21.02,2.14,.47,2.32,.058,3],
  [34.87,-20.02,2.64,.682,-2.75,.416,2],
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
  if(i===4)residents.at(-1).featuredAdelie=true
  motion.push(t=>{
   const a=t*.68+i,walk=travel?sin(t*10+i)*abs(cos(a)):0
   const turn=travel>.1?-PI+1.32*Math.tanh(4*cos(a)):yaw+.127*sin(a)
   const greeting=i===5||i===6?Math.pow(Math.max(0,cos(t*.418+i*.35)),14):0
   const nuzzle=i<2?Math.pow(Math.max(0,cos(t*.59+i*1.5)),6):0
   const tilt=.026*sin(2*a)-.047-.19*greeting-.106*nuzzle
   const nod=-.626*greeting-.578*nuzzle+(kind===3?.297:0)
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
