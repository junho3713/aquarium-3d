import {BufferGeometry,Float32BufferAttribute,FrontSide,Mesh,Quaternion,Raycaster,Vector3} from 'three'
import {marineGLSL} from './coastal-surface.js'
import {rockBuilder,foliose} from './reef-colonies.js'
import {mergeGeometries} from './batch.js'
import {gridNormals} from './mesh-build.js'

const {PI,sin,cos,max,min,sqrt}=Math
const v=(x,y,z)=>new Vector3(x,y,z)
const tint=(rgb,f)=>rgb.map(c=>c*f)

function shell(xyz,rgb,uv,faces){
 const g=new BufferGeometry().setIndex(faces)
 g.setAttribute('position',new Float32BufferAttribute(xyz,3))
 g.setAttribute('tint',new Float32BufferAttribute(rgb,3))
 g.setAttribute('uv',new Float32BufferAttribute(uv,2))
 gridNormals(g)
 return g
}

// Each vase grows out of the face, rolls over a thin rim and descends
// into a blind, shaded cavity. The last ring shares a single floor vertex.
function vase(root,r,h,lean,rake,phase,colour){
 const xyz=[],rgb=[],uv=[],faces=[]
 const rings=[
  [0,.61,.33],[.19,.84,.52],[.48,1.08,.77],[.79,.96,.92],[.96,1.05,1.04],
  [1,.99,1.12],[.976,.833,.8],[.78,.701,.245],[.39,.37,.051]
 ]
 const sides=r>.036?25:19
 const centre=t=>v(root.x+h*t*(lean+.037*sin(4*t+phase)),
  root.y+h*t,root.z+h*t*(rake+.029*sin(5*t-phase)))
 for(const [row,[t,w,light]] of rings.entries()){
  const p=centre(t)
  for(let i=0;i<sides;i++){
   const a=2*PI*i/sides
   const fold=.078*sin(3*a+phase+t)+.04*cos(5*a+3*t)+.018*sin(8*a+phase)
   const radius=r*w*(1+fold+.16*t*sin(phase)+.063*cos(2*a+phase))
   const dx=radius*cos(a),dz=radius*sin(a)
   const wave=r*t*(.18*cos(a+phase)+.07*sin(4*a-phase)+.05*sin(7*a+phase)+.035*cos(11*a+phase))
   xyz.push(p.x+dx,p.y+wave-lean*dx-rake*dz,p.z+dz)
   rgb.push(...tint(colour,light*(1+fold)))
   uv.push(1,row/(rings.length-1))
   if(row){
    const j=row*sides+i,k=row*sides+(i+1)%sides
    faces.push(j-sides,j,k,k,k-sides,j-sides)
   }
  }
 }
 const end=xyz.length/3,last=end-sides
 xyz.push(...centre(.35),...root)
 rgb.push(...tint(colour,.039),...tint(colour,.31))
 uv.push(1,1,1,0)
 for(let i=0;i<sides;i++){
  const j=(i+1)%sides
  faces.push(last+i,end,last+j,i,j,end+1)
 }
 return shell(xyz,rgb,uv,faces)
}

// Staghorns spread along a low shared holdfast. Each curved stem grows
// upward at its edge with irregular lateral buds and pale growth tips.
function thicket(h,spread,count,colour,roll){
 const xyz=[],rgb=[],uv=[],faces=[]
 const phase=roll(0,2*PI),drift=roll(-.33,.33)
 const up=v(0,1,0),tangent=v(),offset=v(),rotation=new Quaternion()
 function stem(points,width,n,level){
  const base=xyz.length/3,turn=roll(0,2*PI)
  const ball=roll(.61,.82),lastRow=points.length-1
  for(let k=0;k<=lastRow;k++){
   const u=k/lastRow,p=points[k]
   const r=width*(1-u*(1-ball)+.073*sin(turn+8*u))*(k===lastRow?.76:1)
   const growth=level+(.934-level)*u
   // A steeply splayed sprig needs a round cross-section all the way to
   // the tip. Rotate the section into the plane normal to the growth path.
   tangent.subVectors(points[min(k+1,lastRow)],points[max(k-1,0)]).normalize()
   rotation.setFromUnitVectors(up,tangent)
   for(let i=0;i<n;i++){
    const a=2*PI*i/n+turn+.13*k
    offset.set(r*cos(a),.071*r*cos(3*a+turn),r*sin(a)).applyQuaternion(rotation).add(p)
    xyz.push(offset.x,offset.y,offset.z)
    rgb.push(...colour)
    uv.push(2,growth)
    if(k){
     const l=base+k*n+i,m=base+k*n+(i+1)%n
     faces.push(l-n,l,m,m,m-n,l-n)
    }
   }
  }
  const end=xyz.length/3,last=end-n
  const tip=offset.copy(points[lastRow]).addScaledVector(tangent,width*.282)
  xyz.push(tip.x,tip.y,tip.z)
  rgb.push(...colour)
  uv.push(2,1)
  for(let i=0;i<n;i++)faces.push(last+i,end,last+(i+1)%n)
  for(let i=1;i<n-1;i++)faces.push(base,base+i,base+i+1)
 }
 for(let i=0;i<count;i++){
  const angle=phase+2.39996*i+roll(-.21,.21),radius=spread*sqrt(i/count)
  const dx=h*(cos(angle)*radius+drift),dz=h*radius*.7*sin(angle)
  const rise=h*roll(.67,1.09)*(1-.4*radius)
  const width=h*roll(.034,.051)
  const axis=t=>{
   const reach=t*(1.85-.85*t)
   return v(dx*reach+.05*h*sin(t*6+angle)*t,
    rise*(t-.091),dz*reach+.08*h*sin(3.6*t+phase)*t)
  }
  const spine=[0,.237,.474,.711,.931,1].map(axis)
  stem(spine,width,5,0)
  const buds=3+Math.floor(roll(0,3))
  for(let j=0;j<buds;j++){
   const u=.153+.788*(j+roll(0,.83))/buds,k=Math.floor(u*4)
   const p=spine[k].clone().lerp(spine[k+1],u*4-k)
   const az=angle+j*2.39+roll(-.35,.35),size=h*roll(.116,.295)
   const x=cos(az)*size*.62+.112*dx,y=size*roll(.59,1.12),z=.48*sin(az)*size+.1*dz
   const shoot=t=>v(p.x+x*t*(1.46-.46*t),p.y+t*y,p.z+z*t*(1.46-.46*t))
   stem([p,shoot(.67),shoot(1)],width*roll(.51,.81),4,u*.62)
  }
 }
 return shell(xyz,rgb,uv,faces)
}

// Project the macro gallery's sponge and coralline samples in object space.
// The projection blends continuously over the rim into the inner cavity.
const axis='varying vec3 reefAxis;'
const scans=axis+marineGLSL+`
 uniform sampler2D microReef;
 vec3 reefTex(vec2 tile,vec2 uv){
  vec2 q=1.-abs(mod(uv,2.)-1.);
  return textureGrad(microReef,.5*tile+.014+.472*q,dFdx(uv)*.472,dFdy(uv)*.472).rgb;
 }
 vec3 reefScan(vec2 tile,vec3 p,vec3 w){
  return w.x*reefTex(tile,p.zy)+w.y*reefTex(tile,p.xz)+w.z*reefTex(tile,p.xy);
 }
`
const skin=`
 vec2 q=L.xy+L.z*vec2(-.68,.43);
 vec3 w=reefAxis*reefAxis;
 w=w*w;
 w/=max(.001,w.x+w.y+w.z);
 float vein=fb(q*4.4+L.xz*2.1);
 vec3 grain=ns(q*87.+L.yz*46.+.59*vein).rgb;
 // Filter the very fine grain at walking distance.
 float stipple=w.x*texture(randomMap,L.zy*2.72).r+w.y*texture(randomMap,L.xz*2.72).g+w.z*texture(randomMap,L.xy*2.72).b;
 float nearDetail=1.-smoothstep(.002,.009,length(fwidth(L)));
 vec3 stone=surfaceScan(vec2(0.,1.),P*vec3(1.36,1.71,1.23)+.007*vein,norm);
 float sponge=step(.5,U.x);
 vec3 growth=reefScan(vec2(sponge,1.-sponge),L*mix(3.69,7.35,sponge),w);
 vec3 algae=marineTex(vec2(1.),q*1.34+.024*vein);
 float salt=valueOf(stone);
 float grainValue=valueOf(growth);
 float pit=(1.-smoothstep(.12,.31,grainValue))*nearDetail;
 float height=.0011*grain.g+.00045*stipple-.0012*pit+.0037*grainValue;
 vec3 pigment=B;
 if(U.x<.5){
  float layer=sin(65.*L.y+3.3*L.x+8.*vein+2.9*salt);
  float line=(1.-smoothstep(.071,.28,abs(layer)))*smoothstep(.31,.73,vein);
  float film=smoothstep(.51,.83,vein+.17*top+.13*grain.b);
  float crust=smoothstep(.06,.32,growth.r-growth.g+.17*grain.r+.079*vein-.069*top);
  pigment=(B*(.62+1.29*stone)+.072*stone)*(.76+.27*U.y);
  pigment=mix(pigment,algae*vec3(.55,.72,.59),.53*film);
  pigment=mix(pigment,growth*vec3(.74,.79,.82),.657*crust);
  pigment*=.531+.133*grain.b+.19*vein+.72*grainValue+.182*stipple-.31*line-.52*pit;
  height+=.008*salt-.0022*line+.0031*vein+.0016*crust;
 }else if(U.x<1.5){
  float lip=1.-smoothstep(.014,.12,abs(U.y-.625)+.04*grain.r);
  pigment=(pigment+vec3(.103,.081,.052)*lip)*(.277+1.13*grainValue+.156*grain.r+.192*stipple-.206*pit);
  height+=.0007*grain.r-.0012*pit;
 }else if(U.x<2.5){
  float polyp=smoothstep(.715,.839,growth.r+.21*grain.b);
  float tip=smoothstep(.838,1.,U.y+.04*grain.g);
  pigment=mix(pigment,vec3(.864,.778,.596),.463*tip);
  pigment*=(.43+.173*grain.r+.218*stipple+.44*grainValue+.141*polyp-.26*pit)*(.51+.55*U.y);
  height*=.71;
 }else{
  float ribs=cos(110.*U.y+2.8*grain.g+2.4*vein);
  float lip=smoothstep(.947,.999,U.y);
  pigment*=.29+.382*U.y+.061*ribs*nearDetail+.196*stipple+.427*grainValue+.167*grain.g-.33*pit;
  pigment+=lip*vec3(.157,.127,.096)*(.46+.61*growth.r);
  height+=.00078*ribs*nearDetail;
 }
 vec3 face=microNormal(P,norm,height);
 float light=sat(dot(face,sun)),ca=min(1.45,caustic(P,1.94));
 float glow=.159*step(.5,U.x)*(1.-light);
 float key=.359+.33*sat(face.y)+.366*light+.169*sat(dot(-rd,face));
 float edge=pow(sat(1.+dot(rd,face)),2.6);
 col=pigment*(key+glow+ca*(.147+.258*light))*(1.-.396*passingShade(P));
 col+=vec3(.037,.085,.103)*edge*(.37+.63*top);
 col=mist(bounceLight(col,face,rd),rd,d)+.71*rays(rd,d);
`

// Y-up, +Z towards the glass. Two headlands flank a lower channel so a
// passing emperor remains distinct against open water and darker ledges.
export function emperorReef({material}){
 let seed=8412
 const roll=(a,b)=>a+(b-a)*((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const make=rockBuilder(),stones=[],colonies=[]
 const mat=material(skin,'reefAxis=normal;',{side:FrontSide},{},scans,axis)
 for(const [x,y,z,w,h,d] of [
  [-1.93,.206,-.194,.436,.432,.377],[-1.39,.344,-.183,.648,.613,.427],
  [-.68,.289,-.196,.697,.423,.461],[.02,.19,-.155,.743,.412,.451],
  [.885,.321,-.207,.81,.491,.399],[1.623,.24,-.162,.572,.424,.406],
  [2.096,.149,-.123,.274,.294,.352],
  [-1.414,.774,-.283,.528,.416,.331],[-1.105,.761,-.051,.405,.212,.254],
  [-1.58,1.002,-.139,.443,.15,.276],[-.64,.584,-.064,.443,.167,.292],
  [.28,.518,-.252,.573,.237,.328],[.843,.722,-.233,.533,.361,.376],
  [1.256,.823,-.113,.39,.142,.237],[1.692,.537,-.044,.401,.174,.264],
  [-1.573,.32,.117,.426,.213,.223],[-.788,.166,.14,.54,.241,.239],
  [.154,.139,.132,.43,.155,.223],[1.324,.228,.126,.496,.228,.226]
 ]){
  const colour=tint([.171,.331,.376],roll(.68,1.17))
  const g=make([0,0,0],1,1,1,colour,w>.51?3:2,roll(0,6.28),roll(-.19,.19))
  stones.push(g.scale(w,h,d).translate(x,y,z))
 }
 // Keep individual bounding spheres for quick planting queries. Piercing
 // the supporting face a few millimetres hides each attachment.
 const reef=stones.map(g=>new Mesh(g,mat)),ray=new Raycaster(),seats=[]
 function seat(x,t,front,r){
  if(front)ray.set(v(x,t,1),v(0,0,-1))
  else ray.set(v(x,2,t),v(0,-1,0))
  const hit=ray.intersectObjects(reef,false)[0]
  if(!hit)return
  const p=hit.point.addScaledVector(ray.ray.direction,.012)
  seats.push({p,weight:1/(r*r)})
  return p
 }
 // Saucers overhang the near face. Change tilt on each tier so the
 // neighbouring rims never form a set of parallel straight lines.
 for(const [x,y,r,count,rgb] of [
  [-1.873,.43,.205,5,[.681,.261,.206]],[-1.046,.445,.179,4,[.557,.313,.442]],
  [-.729,.31,.164,4,[.321,.543,.375]],[-.36,.331,.13,3,[.587,.339,.251]],
  [.527,.519,.244,5,[.745,.391,.186]],[1.172,.33,.192,4,[.384,.312,.549]],
  [1.807,.29,.158,4,[.612,.264,.247]]
 ]){
  for(let i=0;i<count;i++){
   const size=r*roll(.72,1.084)
   const p=seat(x+sin(i*2.54+x)*r*.541,y+i*r*.432,true,size)
   if(!p)continue
   const g=foliose(null,p,size,roll(0,6.28),roll(-.481,.164),26,4)
   const vertices=g.attributes.position.count,colours=new Float32Array(3*vertices)
   const hue=tint(rgb,roll(.79,1.13))
   for(let j=0;j<vertices;j++)colours.set(hue,3*j)
   g.setAttribute('tint',new Float32BufferAttribute(colours,3))
   colonies.push(g)
  }
 }
 for(const [x,z,h,spread,count,colour] of [
  [-1.92,-.142,.214,1.03,6,[.554,.34,.229]],[-1.527,-.216,.552,.976,15,[.657,.25,.181]],
  [-1.22,-.163,.214,1.25,7,[.738,.381,.263]],[-.723,-.083,.469,.82,11,[.394,.327,.486]],
  [-.373,-.185,.237,1.11,6,[.311,.543,.459]],[.795,-.21,.54,.731,14,[.695,.386,.152]],
  [.979,-.119,.28,1.23,9,[.622,.299,.185]],[1.66,-.121,.385,1.29,11,[.651,.278,.272]],
  [1.904,.028,.189,.67,4,[.464,.236,.234]]
 ]){
  const root=seat(x,z,false,h*.279)
  if(!root)continue
  const g=thicket(h,spread,count,colour,roll)
  g.computeBoundingBox()
  const lift=min(1.08,(1.649-root.y)/g.boundingBox.max.y)
  colonies.push(g.scale(1,lift,1).translate(...root))
 }
 for(const [x,y,size,count,colour] of [
  [-1.433,.794,1.11,5,[.807,.499,.201]],[-.519,.551,.85,3,[.644,.239,.169]],
  [.096,.42,.754,3,[.613,.263,.419]],[1.298,.708,1.07,5,[.755,.267,.174]]
 ]){
  for(let i=0;i<count;i++){
   const a=2.4*i+x,r=size*roll(.026,.05),span=.051*sqrt(i)
   const p=seat(x+span*cos(a),y+span*sin(a),true,1.86*r)
   if(!p)continue
   colonies.push(vase(p,r,size*roll(.098,.261),.46*cos(a),.39+.33*sin(a),a,tint(colour,roll(.72,1.1))))
  }
 }
 // Bake local contact shade into the stone tint once. No extra shadow
 // maps, texture fetches or transparent geometry during the tour.
 const base=mergeGeometries(stones)
 const {position,tint:rgb}=base.attributes
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
  let shade=0
  for(const {p,weight} of seats){
   const dx=p.x-x,dy=p.y-y,dz=p.z-z
   shade=max(shade,1-(dx*dx+dy*dy+dz*dz)*weight)
  }
  const light=(.69+.31*min(1,max(0,y)))*(1-.573*shade)
  rgb.setXYZ(i,light*rgb.getX(i),light*rgb.getY(i),light*rgb.getZ(i))
 }
 const geometry=mergeGeometries([base,...colonies]).scale(1,1,.98)
 geometry.computeBoundingBox()
 geometry.computeBoundingSphere()
 return new Mesh(geometry,mat)
}
