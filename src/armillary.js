import {
 BoxGeometry,BufferGeometry,CatmullRomCurve3,CylinderGeometry,
 Float32BufferAttribute,LatheGeometry,Matrix4,Quaternion,SphereGeometry,
 TorusGeometry,TubeGeometry,Vector2,Vector3
} from 'three'

const {PI,sin,cos}=Math
const tau=PI*2,V=(...a)=>new Vector3(...a)
const X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1),center=V()
const bronze=[.595,.327,.131],shadow=[.313,.154,.071]
const edge=[.823,.524,.224],gold=[.987,.738,.359]
const enamel=[.104,.393,.447],ivory=[.843,.795,.637]
const yaw=.138,tilt=PI*.139
export const axle=V(sin(tilt),cos(tilt),0).applyAxisAngle(Y,yaw)
export const pivot=V(.34,2.33,-10.6)
export const armillaryMotion=`
 if(uv.x>4.5){
  objectKey=4093.;
  if(uv.x>5.5){
   const vec3 pivot=vec3(${pivot.toArray().join(',')});
   const vec3 axis=vec3(${axle.toArray().join(',')});
   float a=.123*t;
   float c=cos(a),s=sin(a);
   vec3 r=position-pivot;
   p=pivot+r*c+cross(axis,r)*s+axis*dot(axis,r)*(1.-c);
   norm=normal*c+cross(axis,normal)*s+axis*dot(axis,normal)*(1.-c);
  }
 }
`
export function armillaryZoom(aspect,fov){
 return Math.max(1,Math.min(3.35,Math.tan(fov*PI/360)*Math.min(4.37,4.8*aspect)))
}

// Ancient brass armillary. All offsets are local to its pivot. Assemble
// directly into the stone court batch. The spindle and bearings are
// immobile, only the suspended inner circles turn about the skew axis.
export function armillary(plinth){
 let revolving=false
 function place(g,p,c){
  const q=p.clone().applyAxisAngle(Y,yaw)
  const uv=g.attributes.uv
  const light=c===enamel?2:c===gold||c===ivory?1:0
  for(let i=0;i<uv.count;i++)uv.setXY(i,revolving?6:5,light)
  plinth(g.rotateY(yaw),.34+q.x,2.33+q.y,-10.6+q.z,c)
 }
 function align(g,axis,normal=Y){
  return g.applyQuaternion(new Quaternion().setFromUnitVectors(normal,axis))
 }
 function turned(axis,profile,c,n=20,p=center){
  const g=new LatheGeometry(profile.map(pair=>new Vector2(...pair)),n)
  place(align(g,axis),p,c)
 }
 function boss(p,axis,r,h,c,n=12){
  place(align(new CylinderGeometry(.92*r,r,h,n),axis),p,c)
 }
 function bead(p,r,c,n=10,m=7){
  place(new SphereGeometry(r,n,m),p,c)
 }
 // A band has flat faces for the graduations, with bevelled edges.
 function band(axis,r,wide,deep,c,n=84){
  const a=wide/2,b=deep/2,k=Math.min(.011,a*.43,b*.43)
  turned(axis,[[r-b+k,-a],[r+b-k,-a],[r+b,-a+k],[r+b,a-k],
   [r+b-k,a],[r-b+k,a],[r-b,a-k],[r-b,-a+k],[r-b+k,-a]],c,n)
 }
 function hoop(axis,r,d,c,n=60,sides=6,p=center){
  place(align(new TorusGeometry(r,d,sides,n),axis,Z),p,c)
 }
 function tablet(p,u,v,w,a,b,d,c){
  const frame=new Matrix4().makeBasis(u,v,w)
  place(new BoxGeometry(a,b,d).applyMatrix4(frame),p,c)
 }
 function radial(u,v,a){
  return u.clone().multiplyScalar(cos(a)).addScaledVector(v,sin(a))
 }
 // A low-relief compass rose. Alternating rays meet on the central
 // boss and the back sinks slightly into the band or mounting plate.
 function rose(p,north,normal,r,c){
  const across=V().crossVectors(north,normal)
  const vertices=[0,0,r*.293],indices=[]
  for(let j=0;j<16;j++){
   const angle=tau*j/16
   const d=r*(j%2?.311:j%4?.747:1)
   vertices.push(d*cos(angle),d*sin(angle),0)
   indices.push(0,j+1,(j+1)%16+1,17,(j+1)%16+1,j+1)
  }
  vertices.push(0,0,-r*.183)
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(vertices,3))
  g.setAttribute('uv',new Float32BufferAttribute(new Float32Array(36),2))
  g.setIndex(indices)
  g.computeVertexNormals()
  place(g.applyMatrix4(new Matrix4().makeBasis(across,north,normal)),p,c)
 }

 // The stepped socket overlaps the top stone disk at y=.8355. Two
 // pairs of curved arms hold the lower quadrants of the meridian.
 turned(Y,[[0,-1.506],[.514,-1.506],[.543,-1.478],[.543,-1.45],
  [.478,-1.436],[.391,-1.422],[.328,-1.389],[.299,-1.348],
  [.315,-1.326],[.315,-1.299],[.283,-1.286],[0,-1.286]],shadow,32)
 for(const [r,y] of [[.491,-1.437],[.311,-1.317]]){
  hoop(Y,r,.015,edge,36,6,V(0,y,0))
 }
 for(let j=0;j<16;j++){
  const a=tau*j/16
  boss(V(.417*cos(a),-1.424,.417*sin(a)),Y,.024,.031,bronze,8)
 }
 for(const side of [-1,1]){
  for(const face of [-1,1]){
   const bow=[[.212,-1.406,.203],[.36,-1.386,.218],[.546,-1.337,.199],
    [.744,-1.237,.148],[.873,-1.134,.086],[.861,-1.077,.032]]
   const path=new CatmullRomCurve3(bow.map(([x,y,z])=>V(x*side,y,z*face)))
   place(new TubeGeometry(path,16,.044,8),center,bronze)
  }
  const p=V(side*.862,-1.083,0)
  boss(p,Z,.085,.225,shadow)
  bead(p.clone().addScaledVector(Z,.112),.052,edge)
 }

 // Fixed meridian with five-degree divisions and larger hour stations.
 const R=1.384
 band(Z,R,.099,.161,bronze,96)
 for(const r of [R-.071,R+.071]){
  hoop(Z,r,.014,edge,96,6,V(0,0,.046))
 }
 for(let j=0;j<72;j++){
  const dir=radial(X,Y,tau*j/72),side=V().crossVectors(Z,dir)
  if(j%6===0){
   const p=dir.clone().multiplyScalar(R).addScaledVector(Z,.053)
   boss(p,Z,.061,.023,shadow,12)
   rose(p.clone().addScaledVector(Z,.011),dir,Z,.061,gold)
  }else{
   const length=j%3?.058:.103
   const p=dir.clone().multiplyScalar(R+.061-.5*length).addScaledVector(Z,.052)
   tablet(p,dir,side,Z,length,j%3?.011:.019,.012,j%3?edge:gold)
  }
 }
 const pole=V(sin(tilt),cos(tilt),0)
 const east=V(cos(tilt),-sin(tilt),0)
 // The spindle joins both bearings and the central globe.
 boss(pole.clone().multiplyScalar(.05),pole,.034,3.12,shadow,18)
 for(const side of [-1,1]){
  const axis=pole.clone().multiplyScalar(side)
  turned(axis,[[.033,1.27],[.077,1.27],[.077,1.302],[.054,1.315],
   [.054,1.455],[.106,1.471],[.106,1.493],[.081,1.507],
   [.073,1.538],[.049,1.552],[0,1.552]],edge,16)
  bead(axis.clone().multiplyScalar(1.569),side>0?.083:.069,bronze,12,8)
  for(const station of [.304,1.126]){
   boss(axis.clone().multiplyScalar(station+.029),axis,.066,.087,edge)
  }
 }
 turned(pole,[[.025,1.613],[.052,1.637],[.046,1.657],[0,1.733]],gold,10)

 // The celestial meridians and equator meet on one sphere. The two
 // smaller circles mark the tropics at the obliquity of the ecliptic.
 revolving=true
 const radius=1.136,obliquity=23.44*PI/180
 for(const a of [-.927,.657]){
  hoop(radial(east,Z,a),radius,.025,edge,76,7)
 }
 band(pole,radius,.065,.046,bronze,80)
 for(const s of [-1,1]){
  const off=pole.clone().multiplyScalar(s*radius*sin(obliquity))
  hoop(pole,radius*cos(obliquity),.0163,edge,64,5,off)
 }

 // Twelve stamped stations on the broad inclined zodiac. Radial pins
 // bridge its inner edge to the equator at both equinoxes.
 const node=radial(east,Z,-.514)
 const ecliptic=pole.clone().applyAxisAngle(node,obliquity)
 const tangent=V().crossVectors(ecliptic,node)
 const track=1.231
 band(ecliptic,track,.149,.061,shadow,96)
 for(const s of [-1,1]){
  const p=ecliptic.clone().multiplyScalar(.064*s)
  hoop(ecliptic,track+.029,.012,edge,96,5,p)
  boss(node.clone().multiplyScalar(1.187*s),node,.039,.15,bronze)
 }
 for(let j=0;j<60;j++){
  const d=radial(node,tangent,j*tau/60),v=V().crossVectors(ecliptic,d)
  const p=d.clone().multiplyScalar(track+.031)
  if(j%5===0){
   boss(p,d,.057,.012,bronze)
   rose(p.clone().addScaledVector(d,.005),ecliptic,d,.061,gold)
   for(const s of [-1,1]){
    tablet(p.clone().addScaledVector(v,.088*s),v,ecliptic,d,.013,.111,.013,edge)
   }
  }else{
   tablet(p.clone().addScaledVector(ecliptic,.027),v,ecliptic,d,.012,.053,.013,bronze)
  }
 }

 // A sea-green terrestrial globe with chased parallels and meridians.
 bead(center,.307,enamel,36,22)
 for(let j=0;j<6;j++)hoop(radial(east,Z,j*PI/6),.306,.0094,edge,36,4)
 for(const latitude of [-60,-30,0,30,60]){
  const a=latitude*PI/180
  const p=pole.clone().multiplyScalar(.306*sin(a))
  hoop(pole,.306*cos(a),latitude?.0094:.014,gold,36,4,p)
 }
 // Opposed Sun and Moon on collars at the inner edge of the zodiac.
 const sun=radial(node,tangent,-.814)
 for(const s of [-1,1]){
  const direction=sun.clone().multiplyScalar(s)
  boss(direction.clone().multiplyScalar(1.023),direction,.021,.409,bronze)
  for(const height of [.915,1.173])boss(direction.clone().multiplyScalar(height),direction,.044,.055,edge)
  const p=direction.clone().multiplyScalar(.777)
  bead(p,s>0?.108:.077,s>0?gold:ivory,16,10)
  if(s>0)rose(p,Y,Z,.198,edge)
 }
}
