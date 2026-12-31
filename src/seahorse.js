import {Float32BufferAttribute,Mesh,Vector3,Vector4} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {anatomy,section} from './anatomy.js'

const {PI,sin,cos,abs,max,min,exp,sqrt}=Math
const V=(x,y,z)=>new Vector3(x,y,z)
const bell=x=>exp(-x*x)
const ramp=(a,b,x)=>{const u=min(1,max(0,(x-a)/(b-a)));return u*u*(3-2*u)}

// The distal 22 rings coil around a strand running along local Z.
// Use a short helix so that the tip clears the base of the coil.
// The remaining tail and trunk sections give centre, depth and breadth.
const tail=[
 [-.071,0,.024,.017],[-.071,.052,.026,.019],
 [-.079,.106,.028,.021],[-.098,.165,.031,.023],
 [-.117,.224,.035,.026],[-.125,.283,.041,.03],[-.111,.338,.052,.034]
]
const trunk=[
 [-.111,.338,.052,.034],[-.084,.374,.079,.039],
 [-.055,.412,.099,.044],[-.031,.453,.109,.049],
 [-.017,.494,.108,.051],[-.019,.531,.096,.049],
 [-.037,.569,.088,.045],[-.061,.607,.082,.041],
 [-.091,.645,.066,.033],[-.104,.683,.058,.031],
 [-.099,.717,.062,.034],[-.074,.753,.078,.041],
 [-.054,.785,.056,.043],[-.058,.817,.041,.031],
 [-.063,.835,.014,.014],[-.062,.839,.0005,.0005]
]

function armour({surface}){
 // Square tail plates give way to a pronounced mid-lateral ridge and
 // a projecting ventral keel on the narrower, deeper trunk.
 const sample=({q,x,y,z,h,w,angle},a)=>{
  const s=sin(a),c=cos(a)
  const seam=cos(2*PI*q)
  const crest=(.5+.5*seam)**3
  const body=ramp(38,42,q)
  const density=1-ramp(50.7,52.8,q)
  const tailRail=sin(2*a)**6
  const rib=.61*(.5+.5*cos(6*a))**3+abs(s)**31+.19*abs(c)**9
  const rail=tailRail+(rib-tailRail)*body
  const shape=(1-body)*.178*sin(2*a)**2
  const ring=.023*seam+.019*crest+.06*rail+.059*rail*crest
  const joint=ring+body*(-.012*seam-.013*crest+.098*rail-.014*rail*crest)
  const relief=1+shape+density*joint
  const across=h*c*relief*(1-.046*body)
  const depth=w*s*relief*(1-.131*body*c)
  const skew=body*density*(.012*c+.004*sin(3*a+.17*q)+.002*sin(2.7*q))
  return V(x+cos(angle)*across,y+sin(angle)*across+skew,z+depth)
 }
 const rows=[]
 for(let i=0;i<=160;i++){
  const q=i/4
  if(q<=22){
   const u=q/22,a=2.64-(2.64+PI)*u
   const h=.0058+.0182*u,w=.0041+.0129*u
   const r=.03645+h+.01055*ramp(.26,1,u)
   const end=.045+.955*ramp(0,.063,u)
   rows.push({q,x:r*cos(a),y:r*sin(a),z:.047*(1-u)**1.27-.013,
    angle:a+PI,h:h*end,w:w*end})
  }else{
   const u=(q-22)/18,[x,y,h,w]=section(tail,u)
   rows.push({q,x,y,z:-.013*(1-ramp(0,.553,u)),angle:0,h,w})
  }
 }
 for(let i=1;i<=90;i++){
  const q=40+i/6,[x,y,h,w]=section(trunk,i/90)
  rows.push({q,x,y,z:0,angle:0,h,w})
 }
 const n=rows.length-1
 const g=surface(n,24,(u,a)=>sample(rows[Math.round(n*u)],a),0)
 const tag=g.attributes.tint
 for(let i=0;i<tag.count;i++){
  const row=rows[i%(n+1)]
  tag.setY(i,row.q)
  tag.setZ(i,cos(2*PI*Math.floor(i/(n+1))/24))
 }
}

// The snout tapers down to a rolled rim and returns into the bore.
// [x, centre y, half depth, half breadth]
const head=[
 [-.136,.77,.0003,.0004],[-.121,.773,.045,.026],
 [-.09,.775,.065,.042],[-.059,.776,.073,.05],
 [-.033,.776,.069,.052],[-.007,.777,.061,.051],
 [.014,.778,.054,.047],[.035,.772,.046,.038],
 [.05,.762,.035,.028],[.063,.754,.027,.023],
 [.091,.74,.021,.02],[.123,.723,.0186,.017],
 [.149,.71,.017,.015],[.165,.703,.018,.016],
 [.172,.7,.021,.0185],[.176,.698,.0204,.018],
 [.178,.697,.016,.014],[.177,.697,.011,.011],
 [.17,.7,.009,.008],[.156,.706,.006,.006],[.15,.709,.0003,.0003]
]

function skull(row,a){
 const [x,y,h,w]=row,c=cos(a),s=sin(a)
 const tilt=.493*ramp(.036,.11,x)
 const socket=bell((x-.012)/.026)
 const cheek=bell((x+.039)/.029)
 const wide=w*(1+.126*c*c)-.0073*socket*bell((c-.288)/.37)+.0046*cheek
 const hood=.0082*socket*bell((c-.691)/.221)
 return V(x+c*h*tilt,y+c*h,s*(wide+hood))
}
function cheek(x,y){
 let a=0,b=.45
 for(let j=0;j<12;j++){
  const u=(a+b)/2
  if(section(head,u)[0]<x)a=u
  else b=u
 }
 const row=section(head,(a+b)/2)
 return skull(row,Math.acos(min(1,max(-1,(y-row[1])/row[2])))).z
}

function face({surface,sweep}){
 surface(60,24,(u,a)=>skull(section(head,u),a),1)
 for(const side of [-1,1]){
  // Fleshy orbit and a lens set into the cheek under the orbital spine.
  surface(12,24,(u,a)=>{
   const x=.012+.0234*u*cos(a)
   const y=.791+.0218*u*sin(a)-.095*(x-.012)
   const lens=.0136*max(0,1-(u/.791)**2)**.64
   const ring=.0041*bell((u-.779)/.158)*(1+.47*sin(a))
   const z=cheek(x,y)+.0012+lens+ring-.0048*u**6
   return V(x,y,z*side)
  },2)
  // The cheek and eye spines are blunt and incline backwards.
  for(const path of [
   [[.035,.8,.022,.005],[.021,.813,.035,.008],[.006,.823,.038,.008],
    [-.001,.833,.04,.005],[-.008,.834,.036,.00008]],
   [[.012,.741,.023,.005],[-.007,.744,.042,.007],[-.023,.748,.05,.009],
    [-.039,.749,.055,.008],[-.05,.747,.06,.00008]]
  ])sweep(path.map(([x,y,z,r])=>[x,y,side*z,r]),4,0,8,3)

  // Rounded gill covers just ahead of the paired fans.
  surface(8,20,(u,a)=>{
   const x=-.064+.037*u*cos(a),y=.771+.044*u*sin(a)-.168*(x+.064)
   const z=cheek(x,y)+.0015+.006*(1-u*u)+.0035*bell((u-.812)/.122)-.003*u**8
   return V(x,y,z*side)
  },5)
 }
 // Five low lobes on the raised coronet. Fold the top back inward to
 // create an uneven central cup with a taller plate on the front edge.
 const cap=[[-.062,.814,.035,.026],[-.069,.839,.042,.028],
  [-.086,.869,.032,.018],[-.106,.893,.022,.019],
  [-.111,.902,.021,.019],[-.109,.901,.018,.013],
  [-.106,.893,.011,.009],[-.105,.891,.0004,.0004]]
 surface(14,30,(u,a)=>{
  const [x,y,h,w]=section(cap,u)
  const hook=(.5+.5*cos(5*a+.36*u))**2
  const lobe=hook*bell((u-.588)/.226)
  return V(x+(h+.008*lobe)*cos(a),y+.012*lobe+.005*lobe*cos(a),(w+.005*lobe)*sin(a))
 },3)
 sweep([[-.097,.797,0,.011,.018],[-.123,.81,0,.012,.013],
  [-.136,.803,0,.009,.009],[-.147,.802,0,.0008,.0008]],4,0,8,3)
}

function fins({grid,add}){
 // Thin ruled membranes. The first row of each stays fixed in the
 // supporting plate and only the trailing edges carry the full wave.
 add(grid(34,10,(u,v)=>{
  const fan=sin(PI*u)**.68
  const x=-.137+.076*(u-.5)**2+.004*u
  const y=.307+.112*u
  return V(x-(.052+.053*fan)*v,y+.039*(u-.5)*v-.017*v,0)
 }),6)
 for(const side of [-1,1])add(grid(34,7,(u,v)=>{
  const fan=sin(PI*u)**.61
  const x=-.081-.011*u,y=.746+.045*u
  return V(x-v*(.034+.026*fan),y-v*(.041-.031*u),
   side*(.026+v*(.032+.018*fan)))
 }),7)
 add(grid(6,4,(u,v)=>V(-.072+.013*u+.035*v*sin(PI*u),.336+.027*u-.019*v,0)),8)
}

export function greatSeahorse({grid,material}){
 const pieces=[]
 function add(g,id){
  const {position,normal,uv}=g.attributes
  const tags=new Float32BufferAttribute(new Float32Array(position.count*3),3)
  for(let i=0;i<position.count;i++)tags.setX(i,id)
  g.setAttribute('tint',tags)
  if(id===2||id===5){
   const axis=V(),n=V()
   for(let i=0;i<normal.count;i++)if(uv.getX(i)===0)axis.add(n.fromBufferAttribute(normal,i+1))
   axis.normalize()
   for(let i=0;i<normal.count;i++)if(uv.getX(i)===0)normal.setXYZ(i,...axis)
  }
  pieces.push(g)
  return g
 }
 const tools={...anatomy({grid,V,add}),grid,add}
 armour(tools)
 face(tools)
 fins(tools)
 const geometry=mergeGeometries(pieces)
 geometry.userData.species='great-seahorse'
 geometry.computeBoundingSphere()
 geometry.boundingSphere.radius+=.061
 return ({tone=0,phase=0}={})=>{
  const vars={seaTone:{value:tone},seaPhase:{value:phase},
   seaHead:{value:new Vector4(1,0,1,0)},seaLean:{value:new Vector4(1,0,0,0)},seaBite:{value:new Vector4(0,0,0,0)}}
  const shader=material(skin,sway,{transparent:true,forceSinglePass:true},vars,
   'uniform float seaTone,seaPhase;uniform vec4 seaLean,seaBite;',
   'uniform float seaPhase;uniform vec4 seaHead,seaLean,seaBite;')
  return new Mesh(geometry,shader)
 }
}

const sway=`
 float pulse=t+seaPhase;
 // Gills pump behind the cheeks, independent of the pectoral stroke.
 float breath=sin(3.44*t+seaPhase+.273*sin(.811*pulse));
 if(B.x==5.){
  float lift=uv.x*(.5-.5*cos(6.283*uv.y));
  p.z+=sign(p.z)*lift*(.0039*(.56+.44*breath)+.0071*seaBite.z);
 }
 if(B.x==1.){
  p.z*=1.+.041*breath*smoothstep(.34,.777,uv.x);
  // Open across the sloping bore so the rim stays centred. The lower
  // wall of the snout and the throat expand just behind the intake.
  float openLip=seaBite.x*smoothstep(.135,.174,L.x);
  vec2 crossAxis=vec2(.442,.898);
  float height=dot(p.xy-vec2(.178,.697),crossAxis);
  p.xy+=crossAxis*height*.368*openLip;
  p.z*=1.+.32*openLip;
  float throat=seaBite.y*smoothstep(-.048,.054,L.x)*(1.-smoothstep(.079,.156,L.x));
  p.xy-=crossAxis*.011*throat*(1.-smoothstep(-.017,.014,height));
  p.z*=1.+.181*throat;
 }
 if(B.x==6.){
  // A traveling ripple runs up the dorsal fan.
  float flutter=51.2*t+4.1*seaPhase-uv.x*9.3-.69*uv.y;
  float strokeSize=.0091+.0059*cos(1.122*pulse);
  p.z+=uv.y*strokeSize*sin(flutter);
  norm.y+=norm.z*.74*uv.y*cos(flutter);
 }else if(B.x==7.){
  float flutter=41.3*t+seaPhase+1.41*sign(p.z)-uv.y*1.24;
  float power=.46+.54*smoothstep(-.42,.62,cos(1.035*pulse));
  p.z+=.014*sign(p.z)*uv.y*power*sin(flutter);
  p.y+=.008*uv.y*power*cos(flutter);
  norm.x+=norm.z*.25*power*sin(flutter);
 }
 // A rigid skull keeps the bore aligned with its prey. Blend the
 // rotation through the upper trunk only, down to the anchored coil.
 float neck=B.x==0.||B.x>=6.?smoothstep(.597,.732,L.y):1.;
 vec2 nod=normalize(mix(vec2(1.,0.),seaHead.xy,neck));
 vec2 yaw=normalize(mix(vec2(1.,0.),seaHead.zw,neck));
 mat2 bow=mat2(nod.x,nod.y,-nod.y,nod.x);
 mat2 turn=mat2(yaw.x,yaw.y,-yaw.y,yaw.x);
 vec3 hinge=vec3(-.081,.712,0.);
 p-=hinge;
 p.xy=bow*p.xy;norm.xy=bow*norm.xy;
 p.xz=turn*p.xz;norm.xz=turn*norm.xz;
 p+=hinge;
 float reach=smoothstep(.105,.647,L.y);
 vec2 drift=normalize(mix(vec2(1.,0.),seaLean.xy,reach));
 mat2 lean=mat2(drift.x,drift.y,-drift.y,drift.x);
 p.xy=lean*p.xy;norm.xy=lean*norm.xy;
 p.z+=reach*seaLean.z;
`

const skin=`
 float part=floor(B.x+.5);
 float tone=sat(seaTone);
 // Preserve the tiny stipple around the signed edges of each plate.
 // Two noise planes meet obliquely through the keel, with no mirror seam.
 vec2 flank=L.xy+L.z*vec2(.382,.536)+seaPhase*vec2(.25,.57);
 vec2 oblique=L.zy-L.x*vec2(.43,.194)+seaPhase*vec2(.873,.426);
 float cloud=.65*fb(flank*12.53)+.35*n(oblique*16.79);
 float fleck=.54*n(oblique*71.)+.46*n(flank*86.+cloud);
 float pores=n(flank*322.+2.47*fleck);
 float sand=n(oblique*202.+3.5*cloud);
 float pale=smoothstep(.326,.716,cloud+.372*(fleck-.5)+.118*(pores-.5));
 vec3 deep=mix(vec3(.396,.174,.049),vec3(.117,.055,.034),tone);
 vec3 honey=mix(vec3(.982,.702,.234),vec3(.617,.346,.139),tone);
 vec3 cream=mix(vec3(1.,.936,.718),vec3(.963,.781,.498),tone);
 float ivory=smoothstep(.716,.889,.565*fleck+.26*pores+.175*sand);
 float relief=.000073*pores+.000092*sand+.000184*fleck;
 float gloss=1.;
 col=mix(deep,honey,.134+.78*pale);
 col=mix(col,cream,.688*ivory);
 if(part==0.){
  float ring=B.y;
  float a=6.283185*U.y;
  float body=smoothstep(38.,42.,ring)*(1.-smoothstep(50.9,52.,ring));
  float seam=.5+.5*cos(6.283185*ring+.59*(fleck-.5));
  float bony=pow(seam,4.);
  float rib=mix(pow(abs(sin(2.*a)),8.),pow(.5+.5*cos(6.*a),4.),body);
  rib+=body*pow(abs(sin(a)),29.);
  float ridge=sat(rib*(.75+.43*bony));
  float stain=smoothstep(.487,.774,fleck+.17*pores);
  float chin=smoothstep(.21,.946,B.z)*body;
  col=mix(col,cream,.25*chin+.117*ridge+.082*bony);
  col*=.784+.139*seam+.128*ridge+.129*fleck;
  // Uneven vertical strings of ivory specks along the trunk ridges.
  float dots=pow(.5+.5*cos(ring*6.283+.816+.807*pores),9.);
  float spot=body*ridge*dots*smoothstep(.17,.687,sand+.127*stain);
  col=mix(col,cream,.917*spot);
  relief+=.000218*ridge+.000106*bony+.000124*spot;
 }else if(part==1.){
  vec2 axis=(L.xy-vec2(.012,.791))*vec2(30.,32.);
  float socket=exp(-dot(axis,axis));
  float ray=sin(14.*atan(axis.y,axis.x)+.79*fleck);
  col*=1.-socket*(.27+.246*ray);
  float lip=smoothstep(.683,.772,U.x);
  col=mix(col,cream,.234*lip);
  // Broken pearly markings along the cheek and fine folds at the rim.
  float freckle=n(flank*167.+vec2(1.03*fleck,.47*cloud));
  float pearl=smoothstep(.73,.862,.72*freckle+.28*sand);
  float cheekBand=1.-smoothstep(.006,.034,abs(L.y-.767+.39*L.x+.007*cloud));
  col=mix(col,cream,pearl*(.19+.57*cheekBand));
  float pleat=.5+.5*cos(138.23*U.y+1.28*fleck+2.8*U.x);
  col*=1.-.137*pleat*lip;
  relief+=.000069*pearl+.000038*pleat*lip;
  col=mix(col,vec3(.053,.023,.014),smoothstep(.78,.858,U.x));
  gloss*=1.-.91*smoothstep(.758,.87,U.x);
 }else if(part==3.){
  float rib=.5+.5*cos(U.y*31.4159+.36*U.x);
  col=mix(col,cream,.259*rib*smoothstep(.054,.58,U.x));
  col*=1.-.51*smoothstep(.627,.831,U.x);
 }else if(part==4.){
  col=mix(col,cream,.307*smoothstep(.534,.984,U.x));
 }else if(part==5.){
  float rim=exp(-43.*(U.x-.765)*(U.x-.765));
  col*=.796+.214*rim+.133*pores;
  relief+=.00031*rim;
 }
 col*=.857+.134*pores+.117*sand;
 vec3 Nw=microNormal(P,norm,part==2.||part>=6.?0.:relief);
 vec3 key=normalize(vec3(-.578,.78,.47));
 vec3 pool=normalize(vec3(.789,-.41,.544));
 float beam=sat(dot(key,Nw));
 float bounce=sat(dot(pool,Nw));
 float rim=pow(sat(1.+dot(Nw,rd)),2.74);
 float spec=sat(dot(reflect(rd,Nw),key));
 float shimmer=.51+.49*n(P.xy*9.+t*vec2(.18,.06));
 vec3 light=vec3(.566,.547,.491)+vec3(.744,.636,.424)*beam;
 light+=vec3(.168,.283,.358)*bounce+vec3(.113,.146,.159)*top;
 col*=light+.091*shimmer;
 col+=vec3(.69,.812,.723)*gloss*(.16*pow(spec,22.)+.131*rim)*(.57+.61*pores);
 if(part==2.){
  // Independent quick eye movements on slower scanning trajectories.
  float phase=1.43*seaPhase+.887*sign(L.z);
  float turn=1.24*t+.819*sin(.478*t+phase)+phase;
  vec2 look=vec2(.135*sin(turn)+.183*smoothstep(.71,.981,cos(.86*turn)),
   .131*sin(.774*turn)+.074*smoothstep(-.138,.198,sin(1.49*turn)));
  look=mix(look,vec2(.213,-.016-.091*seaBite.w),seaLean.w);
  vec2 iris=(L.xy-vec2(.012,.791))*vec2(55.4,58.8)-look;
  float r=length(iris);
  float angle=atan(iris.y,iris.x);
  float fibres=.52+.25*pores+.114*sin(41.*angle+4.1*fleck)+.103*sin(27.*angle-3.1*r);
  vec3 eye=mix(vec3(.463,.261,.107),cream,.636*fleck)*fibres;
  eye=mix(vec3(.009,.018,.017),eye,smoothstep(.421,.469,r));
  eye*=1.-.903*smoothstep(.677,.869,r);
  eye*=.69+.26*beam-.15*iris.y;
  // A wide reflection from the water above wraps around the curved
  // cornea independently of the pigment turning below it.
  vec2 dome=iris+look*.72;
  float arc=dome.y+.27*dome.x*dome.x-.31;
  float windowLight=exp(-47.*arc*arc-4.*dome.x*dome.x);
  vec2 shineAt=(dome-vec2(-.218,.274))*vec2(11.,21.);
  eye+=vec3(.552,.787,.849)*(.146*windowLight+.417*exp(-dot(shineAt,shineAt)));
  float glint=sat(dot(reflect(rd,norm),key));
  eye+=vec3(.811,.921,.946)*(.166*rim+.24*pow(glint,8.)+.876*pow(glint,98.));
  col=mix(eye,col,smoothstep(.622,.822,U.x));
 }else if(part>=6.){
  float raysInFin=part==8.?5.:17.;
  float vein=.5+.5*cos(6.283185*U.x*raysInFin);
  vein=pow(vein,4.)*(1.-smoothstep(.014,.063,fwidth(U.x)));
  float base=1.-smoothstep(.11,.89,U.y);
  col=mix(vec3(.807,.901,.712),honey,.286+.416*base);
  col*=.738+.254*beam+.21*rim+.193*vein;
  alpha=.219+.342*vein+.23*base+.079*shimmer;
 }
 // A local lamp remains on when the circulation hall switches to night.
 col*=vec3(1.02,1.581,1.451)*mood.y+vec3(1.);
 col=mix(col,vec3(.061,.242,.208),.036*smoothstep(.48,2.63,d));
`
