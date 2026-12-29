import {BufferGeometry,Float32BufferAttribute,Vector3} from 'three'
import {refine} from './school-mesh.js'

// Alpheus bellulus. The axis runs tail to claw, +Y is up. One unit is
// 50 mm. Seat at y=.135 above the bed. Antennae extend past the pincers.
// Reference for the reticulation and banded limbs:
// https://aquarium.org/animals/tiger-pistol-shrimp/
const {PI,cos,sin,exp,round}=Math

// All appendages are closed lofts, including the tiny flagella. The first
// and last samples are poles. Each span has its own deformation id (U.x),
// progress from the root (U.y), articulation data and handedness (tint).
function shellMesh(){
 const xyz=[],uv=[],tags=[],tri=[]
 function loft(id,rows,n,point){
  let start=0
  for(let i=0;i<rows.length;i++){
   const last=i===rows.length-1,base=xyz.length/3
   const u=i/(rows.length-1)
   for(let j=0;j<(i===0||last?1:n);j++){
    const a=2*PI*j/n
    const [x,y,z,r,g,b]=point(rows[i],u,cos(a),sin(a),i)
    xyz.push(x,y,z)
    uv.push(id,u)
    tags.push(r,g,b)
   }
   if(i)for(let j=0;j<n;j++){
    const next=(j+1)%n
    if(i===1)tri.push(start,base+next,base+j)
    else if(last)tri.push(start+j,start+next,base)
    else tri.push(start+j,start+next,base+j,base+j,start+next,base+next)
   }
   start=base
  }
 }
 function tube(id,rows,n,tag,steps=1){
  const path=refine(rows,steps)
  const up=new Vector3(0,1,0),lateral=new Vector3(),axis=new Vector3()
  loft(id,path,n,([x,y,z,r,w=r],u,c,s,i)=>{
   if(c===1){
    const a=path[Math.max(0,i-1)],b=path[Math.min(i+1,path.length-1)]
    axis.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize()
    if(i===0&&Math.abs(axis.y)>.94)up.set(1,0,0)
    lateral.crossVectors(axis,up).normalize()
    up.crossVectors(lateral,axis)
   }
   const h=c*r,k=s*w
   // Preserve the two radial coordinates so the contact antenna can
   // rebuild a round section normal to its moving tangent.
   return [x+h*up.x+k*lateral.x,y+h*up.y+k*lateral.y,z+h*up.z+k*lateral.z,
    id===10?h:tag[0],id===10?k:tag[1],tag[2]]
  })
 }
 function finish(){
  const g=new BufferGeometry().setIndex(tri)
  g.setAttribute('position',new Float32BufferAttribute(xyz,3))
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  g.setAttribute('tint',new Float32BufferAttribute(tags,3))
  g.computeVertexNormals()
  g.computeBoundingBox()
  g.computeBoundingSphere()
  // The farthest allowed goby contact is outside the resting pose.
  g.boundingSphere.radius=Math.max(g.boundingSphere.radius,g.boundingSphere.center.distanceTo(new Vector3(1.17,.47,-.65)))
  return g
 }
 return {loft,tube,finish}
}

// Each abdominal plate has a skirt that curves back over the next joint.
// Both the recess and its reflected edge follow the same tilted seam.
function carapace({loft,tube}){
 const profile=[
  [-.377,-.062,0,0],[-.357,-.058,.024,.035],[-.306,-.033,.036,.043],
  [-.254,-.004,.047,.052],[-.201,.015,.058,.062],[-.148,.023,.064,.068],
  [-.091,.024,.067,.071],[-.037,.019,.069,.072],[.024,.017,.069,.074],
  [.087,.013,.063,.071],[.128,.012,.053,.059],[.152,.014,.032,.036],[.17,.018,0,0]
 ]
 loft(0,refine(profile,8),24,([x,y,h,w],u,c,s,i)=>{
  const station=i/8,skirt=s*s
  const plate=station>=1.5&&station<7.5
  const seam=plate?station-round(station):1
  const groove=exp(-((seam/.115)**2)),lip=exp(-(((seam-.14)/.115)**2))
  const shell=1-.073*groove+.027*lip
  const wrap=station<1||station>8?0:Math.min(1,station-1,8-station)
  const dx=(.012*skirt+.004*(1-c))*wrap
  return [x-dx,y+h*(c*shell-.087*skirt),w*s*(shell+.046*skirt),station,c,s]
 })
 // The telson and overlapping, splayed pairs of uropods.
 for(let j=-2;j<=2;j++){
  const reach=Math.abs(j),side=Math.sign(j),rows=[]
  for(let i=0;i<=14;i++){
   const u=i/14,leaf=sin(PI*u)**.58
   const width=(.034+.009*u-.005*reach)*leaf
   const x=-.346-(.154-.017*reach)*u
   const y=-.057-.046*u-.011*sin(PI*u)+.004*reach
   rows.push([x,y,side*(.009+reach*.044*u),.008*leaf,width])
  }
  tube(1,rows,10,[j,0,side])
 }
 // Short central rostrum, forward hoods shielding the two dark eyes,
 // flattened antennal scales and small paired mouthparts.
 tube(3,[[.105,.053,0,0],[.137,.06,0,.009],[.163,.059,0,.005],[.192,.058,0,0]],9,[0,0,0],3)
 for(const side of [-1,1]){
  const mirror=rows=>rows.map(([x,y,z,...rest])=>[x,y,z*side,...rest])
  tube(3,mirror([[.098,.027,.029,0],[.13,.036,.039,.024],[.153,.039,.04,.018],[.169,.037,.04,0]]),13,[1,0,side],4)
  const eye=[]
  for(let i=0;i<=10;i++){
   const a=PI*i/10
   eye.push([.154-.014*cos(a),.039,.047*side,.012*sin(a)])
  }
  tube(2,eye,16,[0,0,side])
  tube(3,mirror([[.109,.002,.035,0,0],[.15,.006,.054,.008,.019],[.182,.01,.066,.005,.017],
   [.212,.016,.078,.004,.009],[.228,.019,.087,0,0]]),8,[2,0,side],3)
  for(let j=0;j<2;j++){
   tube(3,mirror([[.118,-.007,.021,0],[.152,-.021,.018+j*.012,.011],
    [.171,-.035,.032+j*.009,.007],[.191,-.052,.029+j*.011,.004],[.214,-.062,.026+j*.012,0]]),
    7,[3+j,0,side],2)
  }
 }
}

// Conical limb sections overlap at the hinges. The angular pose remains
// legible at rest even where several pairs overlap in projection.
function legs({tube},side){
 const joint=(id,j,rows)=>{
  for(let k=0;k<rows.length-1;k++){
   const [x,y,z,r]=rows[k],[tx,ty,tz,tr]=rows[k+1]
   const tip=k===rows.length-2
   const rings=[[0,0],[.072,r*.89],[.19,r],[.69,r*.39+tr*.61],[.91,tr*.92],[1,0]]
   const path=rings.map(([u,width])=>{
    const v=u*(tip?1.08:1.16)-.08
    return [x+(tx-x)*v,y+(ty-y)*v,side*(z+(tz-z)*v),width]
   })
   tube(id,path,7,[j,k,side])
  }
 }
 for(let j=0;j<3;j++){
  const x=.083-j*.058,spread=.071-j*.126
  joint(4,j,[
   [x,-.024,.033,.012],[x-.011,-.056,.088,.013],
   [x+.64*spread,-.011+j*.006,.162-j*.004,.009],
   [x+.73*spread,-.041,.187,.007],
   [x+.96*spread,-.111,.215+.012*j,.005],
   [x+spread+.012,-.135,.203+.012*j,.0012]
  ])
 }
 // Thin second pair, ending in small grasping fingers.
 joint(9,0,[[.116,-.018,.023,.008],[.135,-.056,.049,.008],[.19,-.062,.053,.007],
  [.231,-.099,.038,.006],[.26,-.111,.03,.007],[.287,-.119,.028,.001]])
 tube(9,[[.243,-.106,.032*side,0],[.265,-.102,.032*side,.004],[.28,-.108,.028*side,.003],
  [.286,-.115,.028*side,0]],6,[0,4,side],2)
 // Folded swimmerets under the abdomen.
 for(let j=0;j<5;j++){
  const x=-.064-.051*j,y=-.037-.0021*j*j
  tube(5,[[x,y+.03,.021*side,0,0],[x-.01,y-.009,.031*side,.01,.009],
   [x-.033,y-.029,.033*side,.011,.015],[x-.058,y-.035,.027*side,.008,.01],
   [x-.083,y-.03,.023*side,0,0]],7,[j,0,side],2)
 }
}

function claws({loft,tube},side){
 const major=side>0
 const mirror=rows=>rows.map(([x,y,z,...r])=>[x,y,side*z,...r])
 // Broad, jointed merus and short cupped wrist. The carpus follows the
 // palm while the elbow opens to make room for a scoop of sand.
 tube(6,mirror([[.05,-.027,.038,0],[.083,-.045,.069,.023],[.12,-.052,.118,.026],[.158,-.051,.136,0]]),10,[0,0,side],3)
 tube(6,mirror([[.103,-.052,.112,0],[.138,-.051,.134,.024],[.203,-.048,.137,.028],[.253,-.059,.121,0]]),11,[1,0,side],3)
 tube(6,mirror([[.193,-.048,.13,0],[.216,-.054,.128,.028],[.245,-.058,.119,.031],[.278,-.056,.116,0]]),11,[2,0,side],3)
 // The big claw is deep and blunt. A transverse saddle above the socket
 // breaks its silhouette just before the movable hammer. The other claw
 // has a slimmer palm and longer, forceps-like fingers.
 function digit(id,rows,n,steps,label){
  if(label)return tube(id,mirror(rows),n,[label,0,side],steps)
  loft(id,refine(rows,steps),n,([x,y,z,h,w],u,c,s)=>
   [x,y+h*c,side*z+w*s,label,c,side])
 }
 if(major){
  digit(7,[
   [.219,-.056,.124,0,0],[.247,-.055,.119,.033,.036],[.283,-.05,.117,.048,.046],
   [.332,-.045,.118,.059,.053],[.377,-.048,.12,.058,.05],[.392,-.054,.12,.049,.045],
   [.401,-.061,.12,.041,.042],[.414,-.057,.118,.044,.041],[.435,-.055,.116,.036,.034],
   [.451,-.059,.112,0,0]
  ],18,3,0)
  digit(7,[
   [.379,-.075,.124,0,0],[.408,-.078,.119,.027,.033],[.445,-.086,.112,.022,.027],
   [.474,-.09,.106,.016,.019],[.491,-.085,.103,.01,.011],[.5,-.078,.102,0,0]
  ],12,3,1)
  digit(8,[
   [.393,-.042,.126,0,0],[.417,-.032,.121,.024,.032],[.445,-.029,.117,.024,.027],
   [.472,-.036,.11,.019,.02],[.489,-.051,.104,.012,.014],[.497,-.071,.102,0,0]
  ],13,3,2)
  tube(8,[[.452,-.041,.117,0],[.451,-.051,.116,.011],[.454,-.061,.115,.009],
   [.457,-.066,.114,0]],9,[3,0,side],2)
 }else{
  digit(7,[
   [.222,-.058,.124,0,0],[.253,-.057,.117,.029,.027],[.306,-.06,.108,.036,.031],
   [.337,-.066,.102,.032,.026],[.36,-.074,.096,.021,.019],[.373,-.077,.093,0,0]
  ],14,3,0)
  digit(7,[
   [.323,-.079,.105,0,0],[.354,-.087,.097,.013,.017],[.394,-.095,.086,.009,.01],
   [.425,-.095,.078,.006,.006],[.443,-.088,.074,0,0]
  ],10,3,1)
  digit(8,[
   [.319,-.064,.105,0,0],[.348,-.056,.099,.016,.018],[.382,-.054,.089,.01,.012],
   [.418,-.064,.079,.007,.007],[.439,-.081,.074,0,0]
  ],10,3,2)
 }
}

function feelers({tube},side){
 const rows=[],partner=side<0
 for(let i=0;i<=48;i++){
  const u=i/48,a=sin(PI*u)
  const x=.155+(partner?.395:.777)*u+.072*a
  const y=.01+(partner?.34:.13)*u+.083*a
  const z=side*(.059+(partner?.461:.267)*u-.041*a)
  const r=i===0||i===48?0:.00275-.00137*u
  rows.push([x,y,z,r])
 }
 tube(partner?10:11,rows,6,[0,0,side])
 // Two shorter flagella branch from each antennular peduncle.
 tube(3,[[.129,.022,.019*side,0],[.172,.029,.025*side,.01],
  [.206,.034,.032*side,.006],[.229,.036,.036*side,0]],8,[5,0,side],3)
 for(let j=0;j<2;j++){
  const fork=[]
  for(let i=0;i<=19;i++){
   const u=i/19
   fork.push([.214+(.28-.059*j)*u,.035+(.025+.09*j)*u+.035*sin(PI*u),
    side*(.034+(.083-.071*j)*u),i===0||i===19?0:.0034-.0021*u])
  }
  tube(12,fork,5,[j,0,side])
 }
}

export function pistolMesh(){
 const mesh=shellMesh()
 carapace(mesh)
 for(const side of [-1,1]){
  legs(mesh,side)
  claws(mesh,side)
  feelers(mesh,side)
 }
 return mesh.finish()
}

// stroke = elapsed seconds, walking effort, scoop extension. "touch" is
// provided by the scene in local model space on the goby's near flank.
export function pistolStroke(){
 return `
 float part=floor(U.x+.5),u=U.y,side=B.z;
 float clockS=stroke.x,walk=clamp(stroke.y,0.,1.),dig=clamp(stroke.z,0.,1.);
 float breath=.0023*sin(6.27*clockS+.32*sin(1.66*clockS))-.0045*dig;
 float brace=breath*(1.-smoothstep(.113,.224,p.x));
 if(part==0.||part==1.||part==5.){
  // A slight recoil runs backwards through the pleura and the tail fan.
  float rear=smoothstep(.071,.444,-p.x);
  float flick=sin(3.28*clockS+5.3*L.x+.67*sin(1.47*clockS));
  p.y+=brace+rear*(.004*flick+.01*dig);
  p.z+=rear*(.006+.012*walk)*flick;
  if(part==1.)p.z+=side*.011*u*(.41*walk+.59*dig);
  if(part==5.){
   float fan=sin(16.7*clockS-1.12*B.x+.44*side);
   p.x+=.015*fan*u;
   p.y+=.007*u*cos(16.7*clockS-1.12*B.x+.44*side);
  }
 }else if(part==2.||part==3.){
  p.y+=brace;
  if(part==3.&&B.x>=3.&&B.x<=4.){
   float feed=sin(21.9*clockS+side+1.92*B.x);
   p.z+=side*.007*feed*u;
   p.x+=.006*u*feed;
  }
 }else if(part==4.){
  // Tripod gait. Lift only on the forward half of a stride. All pieces
  // sample the same displacement field on both sides of each hinge.
  float cycle=17.8*clockS+3.021*B.x+1.572*side;
  float reach=smoothstep(.063,.206,abs(L.z));
  float swing=max(0.,sin(cycle));
  float foot=smoothstep(.036,.116,-L.y);
  float effort=walk+.11*dig;
  p.x-=.043*cos(cycle)*reach*effort;
  p.y+=brace*(1.-foot)+(.014+.027*foot)*reach*effort*swing*swing;
  p.z+=side*reach*(.017*dig+.012*effort*cos(cycle-.82))*(1.-foot);
 }else if(part==9.){
  float reach=smoothstep(.14,.279,p.x);
  float rake=sin(13.3*clockS+.88*side);
  p.x+=reach*(.019*rake+.032*dig);
  p.y+=brace+reach*(.009*cos(13.3*clockS+.88*side)-.005*dig);
  p.z+=side*.011*rake*reach;
 }else if(part>=6.&&part<=8.){
  float reach=smoothstep(.097,.245,L.x);
  float major=step(0.,side);
  float flex=sin(3.17*clockS+side+.71*sin(1.72*clockS+side));
  if(part==8.){
   float lift=(.071-.046*major)*(1.+flex)*(1.-dig);
   mat2 turn=mat2(cos(lift),sin(lift),-sin(lift),cos(lift));
   vec2 pivot=mix(vec2(.347,-.06),vec2(.421,-.039),major);
   p.xy=pivot+turn*(p.xy-pivot);
   norm.xy=turn*norm.xy;
  }
  // The tips stay rigid while the arm unfolds. Extension is controlled
  // entirely by the scoop envelope, so the sand can track the big claw.
  float drop=mix(.029,.024+.006*smoothstep(.449,.494,L.x),major);
  p.x+=reach*(.075*dig+.004*(1.-dig)*flex);
  p.y+=brace*(1.-reach)+reach*(.003*(1.-dig)*flex-drop*dig);
  p.z-=side*reach*(.016*dig+.006*(1.-dig)*flex);
 }else{
  float arch=sin(3.14159265*u);
  p.y+=brace*(1.-u);
  if(part==10.){
   // Keep the two ends pinned. Extra slack forms an upward bow when the
   // fish is close, and straightens as the goby pulls away.
   vec3 base=vec3(.155,.01+brace,-.059);
   float slack=1.-smoothstep(.51,1.153,length(touch-base));
   vec3 bow=vec3(.004,.034,.053)+slack*vec3(.298,.168,-.006);
   bow.yz+=vec2(.013,.018)*sin(clockS*vec2(4.6,3.1));
   vec3 axis=normalize(touch-base+3.14159265*cos(3.14159265*u)*bow);
   vec3 across=normalize(cross(axis,vec3(0.,1.,0.)));
   vec3 radial=B.x*cross(across,axis)+B.y*across;
   p=mix(base,touch,u)+arch*bow+radial;
   if(u>.0001&&u<.9999)norm=normalize(radial);
   if(u>=.9999)p=touch;
  }else{
   float longArm=part==11.?1.:0.;
   float scan=clockS*mix(5.31,2.22,longArm)+side+2.1*B.x-1.26*u;
   p.y+=u*mix(.029,.082,longArm)*sin(scan+.44*sin(2.17*clockS));
   p.z+=u*side*mix(.019,.127,longArm)*cos(scan*.72);
  }
 }
 `
}

// Pigment is evaluated in bind pose so the pattern stays fixed on each
// moving shell. Thin chitin transmits a warmer backlight at the edges.
export function pistolSkin(){
 return `
 float part=floor(U.x+.5),u=U.y;
 vec2 q=L.xy+vec2(.324,.912)*L.z;
 float pixel=max(max(fwidth(L.x),fwidth(L.y)),fwidth(L.z));
 float fine=1.-smoothstep(.0017,.006,pixel);
 vec3 wash=ns(q*39.21).rgb-.5;
 vec3 fleck=ns(q*152.8).rgb-.5;
 vec3 grit=ns(q*427.7).rgb-.5;
 // A second projection breaks up the pigment where the folded sides
 // and upper surfaces face in different directions.
 vec3 dye=ns((L.xz+vec2(.39,-.731)*L.y)*74.5).rgb-.5;
 float pore=smoothstep(.184,.381,.51*dye.y+.422*fleck.x+.248*grit.y*fine);
 float rim=pow(sat(1.+dot(norm,rd)),2.85);
 float back=sat(.54-.67*dot(sun,norm));
 vec3 wet=reflect(rd,norm);
 float sunspot=pow(sat(dot(wet,sun)),47.);
 float windowLight=pow(sat(dot(wet,normalize(vec3(.331,.594,.745)))),72.);
 float ca=min(1.25,caustic(P,2.57));
 vec3 ivory=mix(vec3(.562,.498,.381),vec3(.88,.845,.768),sat(.66+.53*wash.z+.314*dye.x+.29*fleck.x));
 vec3 amber=mix(vec3(.505,.269,.132),vec3(.84,.62,.31),sat(.51+.77*wash.y+.18*dye.z));
 vec3 rust=mix(vec3(.203,.105,.077),vec3(.547,.306,.152),sat(.453+.651*wash.x+.64*dye.y+.46*fleck.y));
 vec3 glaze=mix(amber,ivory,.492);
 float shell=.56,thin=.21,shadow=1.;
 if(part==0.){
  float station=B.x,angle=atan(B.z,B.y);
  float abdomen=1.-smoothstep(6.8,7.39,station);
  float fold=abs(fract(station+.5)-.5);
  float seam=(1.-smoothstep(.022,.124,fold))*step(1.55,station)*step(station,7.47);
  // Broken saddles encircle lighter, irregular islands. Change the
  // scale on the carapace so these do not read as repeating rings.
  float along=station+.187*wash.x+.121*dye.y+.072*fleck.x+.091*sin(3.*angle+.7*station);
  along+=.173*(1.-abdomen)*sin(7.*angle-.3*station);
  float band=.5+.5*cos(6.2831853*(along+.13*sin(2.21*station)));
  float net=.5+.5*cos(8.*angle+1.97*sin(2.7*station)+2.38*wash.y+1.11*dye.z+.79*fleck.z);
  float pattern=.53*band+.54*net+.272*wash.z+.234*dye.x;
  float ink=smoothstep(.356,.683,pattern);
  // Scattered islands of pale cuticle carry yellow ochre flecks.
  float island=smoothstep(.166,.407,.58*wash.y+.511*dye.z+.317*fleck.y);
  ink*=1.-.848*island;
  float flank=smoothstep(-.815,-.249,B.y+.23*wash.z);
  vec3 plate=mix(ivory,rust,ink);
  plate=mix(plate,mix(amber,ivory,.583),pore*(.32+.435*ink));
  glaze=mix(mix(amber,ivory,.371+.287*wash.x),plate,flank);
  // A darker recess under the shingled edge, a fine glint on its lip.
  float lip=1.-smoothstep(.011,.097,abs(fract(station)-.139));
  glaze*=1.-.338*seam+.11*lip*abdomen;
  shadow=.591+.409*smoothstep(-.82,.483,B.y);
  thin=.207+.319*(1.-flank)+.09*(1.-ink);
  shell=.667+.176*lip*abdomen;
 }else if(part==1.){
  float ray=.5+.5*cos(418.*L.z-16.*B.x*u);
  float ring=smoothstep(.25,.33,u+.16*wash.y)*(1.-smoothstep(.61,.72,u+.13*wash.x));
  glaze=mix(amber,ivory,smoothstep(.42,.85,u));
  glaze=mix(glaze,rust,ring*(.82+.21*fleck.x));
  glaze*=.804+.19*ray;
  thin=.72;
 }else if(part==2.){
  glaze=vec3(.038,.031,.027)+rim*vec3(.243,.104,.028);
  glaze+=vec3(.637,.738,.821)*pow(sat(dot(wet,normalize(vec3(.275,.821,-.49)))),39.);
  thin=0.;
  shell=1.53;
 }else if(part==3.){
  float hood=1.-step(1.5,B.x);
  float band=smoothstep(.365,.561,cos(10.7*u+.862*B.x+.72*wash.z));
  glaze=mix(amber,ivory,.694-.28*hood);
  glaze=mix(glaze,rust,band*.801);
  thin=.61-.36*hood;
 }else if(part==4.||part==5.||part==9.){
  float dark=smoothstep(.169,.337,u+.077*wash.x)*(1.-smoothstep(.661,.738,u+.11*wash.y));
  glaze=mix(amber,ivory,.692);
  glaze=mix(glaze,mix(rust,amber,.212),dark*.857);
  if(part==5.)glaze=mix(glaze,amber,.61);
  float toe=1.-smoothstep(-.134,-.113,L.y);
  thin=.721-.374*toe;
  shadow=(.593+.407*smoothstep(.05,.177,abs(L.z)))*(1.-.31*toe);
 }else if(part>=6.&&part<=8.){
  float major=step(0.,B.z);
  float x=L.x+(1.-major)*.027;
  float knuckle=smoothstep(.394,.427,x);
  float lane=63.8*x+7.61*L.y+1.15*sin(62.*L.z+26.*x)+1.43*wash.x+.794*fleck.y+.69*dye.x;
  float ring=smoothstep(-.387,.449,cos(lane)+.694*dye.y+.59*wash.z);
  float freckles=smoothstep(.112,.313,.735*wash.z+.49*fleck.x+.328*dye.z);
  ring*=1.-.878*freckles;
  glaze=mix(ivory,rust,ring);
  glaze=mix(glaze,mix(amber,ivory,.601+.279*dye.y),.772*knuckle);
  glaze=mix(glaze,amber,.438*pore);
  float tip=smoothstep(.457,.496,x+.023*(1.-major));
  glaze=mix(glaze,amber,.917*tip);
  if(part==6.)glaze=mix(glaze,rust,.39*sin(3.14*u));
  float socket=1.-smoothstep(.002,.014,abs(x-.401));
  shadow=(.689+.311*smoothstep(-.109,-.019,L.y))*(1.-.271*socket*major);
  shell=.691;
  thin=.257+.325*tip;
 }else{
  float joint=.5+.5*sin(411.*u);
  float base=1.-smoothstep(.007,.212,u);
  glaze=mix(vec3(.932,.511,.186),ivory,.26+.52*u+.074*joint);
  glaze=mix(glaze,rust,.64*base);
  thin=.746;
  shell=.41;
 }
 // Keep the thin margins luminous but preserve tone in the light areas
 // on top. A broad, cool reflection rolls over the ridges of each plate.
 float glow=thin*(.162*back+.136*rim);
 float key=.558+.226*top+.303*facing+.16*ca;
 glaze+=fine*.091*grit*(part==2.?0.:1.);
 col=glaze*shadow*key+vec3(1.,.761,.492)*glow;
 float gloss=.203*sunspot+.304*windowLight+.105*rim+.073*smoothstep(.61,.964,wet.y);
 col+=shell*vec3(.746,.889,.965)*gloss*(1.+.56*fleck.x+.41*fine*grit.y);
 col-=.69*max(col-.846,vec3(0.));
 alpha=.996-.205*thin;
 col=mist(mix(col,bounceLight(col,norm,rd),.313),rd,d);
 `
}
