import * as T from 'three'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {mergeGeometries} from './batch.js'
import {gridNormals} from './mesh-build.js'
import {C,R,step,first,floorY} from './course.js'
import {galleon as wreck} from './galleon.js'
import {ravine} from './ravine.js'
import {marineGLSL,canyonStone,crustLife} from './coastal-surface.js'
import {foliose} from './reef-colonies.js'
import {wreckLife} from './wreck-life.js'

const {PI,sin,cos,max,min,abs}=Math
const vec=(...a)=>new T.Vector3(...a)
const site={wreck:first+9.5*step,canyon:first+38.5*step}
export const pointsOfInterest=[...Object.keys(site),'canyon-shoal']
const ease=(a,b,v)=>{const x=max(0,min(1,(v-a)/(b-a)));return x*x*(3-2*x)}
export const hideReef=s=>abs(s-site.wreck)<9.4||abs(s-site.canyon)<15.6
function frame(s){
 const a=s/R,angle=PI*.5-a,origin=vec(R-R*cos(a),0,-R*sin(a))
 const point=(x,y,z)=>vec(x,y,z).applyAxisAngle(vec(0,1,0),angle).add(origin)
 return {angle,origin,point}
}
// Shoals split by their usual swimming depth before they reach the
// outboard planks. Keep the same route when viewed from other windows.
export function passWreck(arc,x,y,low=false){
 if(x>=-2.6||x<=-12.8)return y
 const gap=abs(arc-site.wreck)
 if(gap>=11)return y
 const weight=ease(11,3.2,gap)*ease(-12.8,-9.8,x)
 const lane=low?max(-1.02,.78*y-.96):y+max(0,2.34-.44*y)
 return y+(lane-y)*weight
}
export function wreckZoom(aspect,fov){
 // Keep the aft fins and forward antennae inside narrow screens without
 // stepping behind the opaque lower wall of the viewing tunnel.
 return min(1,aspect*Math.tan(fov*PI/360)/.5)
}
export function viewScene(id){
 if(id==='canyon-shoal'){
  const station=site.canyon
  return {station,side:-1.71,target:frame(station).point(-.18,-3.08,-10.31)}
 }
 const station=site[id],w=id==='wreck'
 const side=w?-.96:-1.71
 const target=frame(station).point(w?.05:.2,w?2.74:-2.27,w?-13.4:-14)
 return {station,side,target}
}
// Keep the front turn and the silver flanks within the same pane.
export function canyonZoom(aspect,fov){
 return Math.tan(fov*PI/360)*Math.min(5.16,aspect*4.03)
}

// The cut is in the actual sand mesh. Its coordinates agree with the
// escarpments even as the bent walkway passes the head of the gorge.
export const floorColumns=850
export function seaFloor(grid,loc){
 const depths=[-50,-36,-28,-24,-20,-17,-15,-12,-10,-8,-6,-4,-3,-2,0,1,2,2.8,3.3,3.7,4.1,4.6,5.15,5.8,6.5,7.25,8.2,9.4,10.7,12,14,16,19,22,25,28,32,37,44,50,59,69]
 return grid(floorColumns,depths.length-1,(u,w)=>{
  const s=C*u,b=(s-site.canyon)/R,d=depths[Math.round(w*(depths.length-1))]
  const z=(R+d)*cos(b)-R,x=(R+d)*sin(b)
  const cut=ease(3.15,6.4,z)*ease(44,34,z)*ease(14,6.5,abs(x-1.4*sin(.33*z)))
  const y=min(-1.42,floorY(s)-1.68)-cut*(16+1.1*sin(.95*x-.65*z))
  return loc(s,-d,y)
 })
}
function projected(id){
 const a=site[id]/R,c=cos(a).toFixed(6),s=sin(a).toFixed(6)
 return 'vec2(dot(P.xz-vec2(50.,0.),vec2('+s+',-('+c+'))),dot(P.xz-vec2(50.,0.),vec2('+c+','+s+'))+50.)'
}
export const bottomShade=`
 // The sand shader has already blended distant pixels into open water.
 // Keep the canyon and wreck shadows on the visible floor only, otherwise
 // the projected edges draw a black wedge across the underwater horizon.
 float visibleBed=1.-smoothstep(19.,36.,d);
 vec2 boat=${projected('wreck')}-vec2(-.11,-14.02);
 vec2 q=mat2(.965,-.264,.264,.965)*boat;
 float dark=1.-smoothstep(.54,1.15,length(q/vec2(10.4,4.25)));
 col*=1.-.73*dark*visibleBed;
 vec2 cleft=${projected('canyon')};
 float canyon=(1.-smoothstep(13.,20.,abs(cleft.x)))*(1.-smoothstep(34.,44.,-cleft.y));
 float abyss=smoothstep(4.1,12.,-P.y);
 float edge=1.-smoothstep(1.,4.,abs(abs(cleft.x)-7.));
 col*=1.-.65*canyon*edge*smoothstep(1.,6.,-cleft.y)*visibleBed;
 col=mix(col,vec3(.001,.016,.054)+vec3(.003,.063,.117)*smoothstep(5.,39.,d),abyss*visibleBed);
`

// Weld each sphere resolution once for all the pebble and rock batches.
// Cloning an IcosahedronGeometry rebuilds a disposable default solid before
// Three copies its buffers. Only the indexed positions are needed here.
const rockTemplates=new Map()
function rockTemplate(detail){
 if(!rockTemplates.has(detail)){
  const raw=new T.IcosahedronGeometry(1,detail)
  raw.deleteAttribute('uv')
  raw.deleteAttribute('normal')
  rockTemplates.set(detail,mergeVertices(raw))
 }
 return rockTemplates.get(detail)
}

// Small independent geometry batches. Scalars in uv carry material type
// and cavity occlusion. Unrelated animals keep their original random seed.
export function kit(api,station,seed){
 const {grid,mesh,material,seabed}=api,parts=[]
 const {origin,angle}=station==null?{origin:vec(),angle:0}:frame(station)
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const roll=(a,b)=>a+(b-a)*rnd(),pick=a=>a[Math.floor(rnd()*a.length)]
 const tint=(c,k)=>c.map(x=>x*k)
 const V=(x,y,z)=>vec(x,y,z)
 function add(g,col,type=0,ao=1){
  const p=g.attributes.position,colors=new Float32Array(3*p.count),data=new Float32Array(2*p.count)
  for(let i=0;i<p.count;i++){
   const c=typeof col==='function'?col(p.getX(i),p.getY(i),p.getZ(i),i):col
   colors[3*i]=c[0];colors[3*i+1]=c[1];colors[3*i+2]=c[2]
   data[2*i]=type
   data[2*i+1]=typeof ao==='function'?ao(p.getX(i),p.getY(i),p.getZ(i),i):ao
  }
  g.setAttribute('tint',new T.BufferAttribute(colors,3))
  g.setAttribute('uv',new T.BufferAttribute(data,2))
  if(!g.index){
   const index=p.count>65535?new Uint32Array(p.count):new Uint16Array(p.count)
   for(let i=0;i<p.count;i++)index[i]=i
   g.setIndex(new T.BufferAttribute(index,1))
  }
  parts.push(g);return g
 }
 function box(x,y,z,w,h,d,c,k=1,ao=1){
  return add(new T.BoxGeometry(w,h,d).translate(x,y,z),c,k,ao)
 }
 function rod(a,b,r,c,k=1,r2=r,n=8,buried=false){
  const v=b.clone().sub(a),m=a.clone().lerp(b,.5)
  const geo=new T.CylinderGeometry(r2,r,v.length(),n,1,buried)
  geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(vec(0,1,0),v.normalize())).translate(...m)
  return add(geo,c,k)
 }
 function line(pts,r,c,k=1,n=18){
  const curve=new T.CatmullRomCurve3(pts,false,'centripetal')
  return add(new T.TubeGeometry(curve,n,r,6,false),c,k)
 }
 function ring(x,y,z,r,t,c,k=1,face=0){
  return add(new T.TorusGeometry(r,t,7,26).rotateY(face).translate(x,y,z),c,k)
 }
 function blob(x,y,z,w,h,d,c,k=0,detail=2){
  if(w>.6&&z> -15.5)detail=max(detail,3)
  const base=rockTemplate(detail),p=base.attributes.position.clone(),b=roll(0,6)
  const g=new T.BufferGeometry().setIndex(base.index.clone()).setAttribute('position',p)
  for(let i=0;i<p.count;i++){
   let u=p.getX(i),v=p.getY(i),q=p.getZ(i)
   const m=1+.13*sin(3.3*u+q*4+b)*cos(5*v+b)+.08*sin(11*q+2*v)*sin(6*u+b)
   p.setXYZ(i,u*m*w,v*m*h,q*m*d)
  }
  gridNormals(g)
  return add(g.rotateY(roll(-.4,.4)).translate(x,y,z),c,k,(x,v)=>.74+.28*(v-y)/h)
 }
 const colors=[[.78,.227,.129],[.96,.565,.168],[.876,.368,.182],[.482,.204,.329],[.64,.76,.353],[.668,.326,.246]]
 function colony(x,y,z,size,fan=false){
  const color=pick(colors)
  if(!fan){
   // Each whorl starts on the same trunk. Profile rows wrap over the
   // edge and back to the centre, including when looking from below.
   let prev=V(x,y-size*.23,z)
   for(let k=0;k<5;k++){
    const r=size*roll(.31,.7)*(1-.076*k),a=roll(-.54,.54)
    const at=V(x+r*a,y+size*k*.113,z+size*.091*k)
    const geo=foliose(grid,at,r,a*8+k*.461,.187*a,15,4)
    add(geo,tint(color,roll(.76,1.22)),2.11,(x,y,z,i)=>geo.attributes.uv.getY(i))
    rod(prev,at,size*.074,tint(color,.69),2,size*.063,5,true)
    prev=at
   }
   return
  }
  const lean=roll(-.75,.75)
  const branch=(p,angle,r,n)=>{
   const len=size*roll(.15,.283)*(.82+.05*n)
   const q=p.clone().add(V(sin(angle)*len,cos(angle)*len,lean*sin(angle)*len+roll(-.24,.24)*len))
   rod(p,q,r,tint(color,1.35-.119*n),2,r*.72,5)
   if(n>0)for(const dir of [-1,1])branch(q,angle*.78+dir*roll(.17,.64),r*.74,n-1)
  }
  branch(V(x,y,z),roll(-.3,.3),size*.041,4)
 }
 function flush(transform,solid=true,shader=mat){
  if(!parts.length)return
  const g=mergeGeometries(parts);parts.length=0
  if(transform)g.applyMatrix4(transform)
  if(transform&&shader===mat&&station===site.wreck)hullSpace.value.copy(transform).invert()
  const o=mesh(g,shader)
  o.rotation.y=angle;o.position.copy(origin)
  o.updateMatrix()
  if(solid)seabed.add(o)
  objects.push(o)
  return o
 }
 // The planking and the animal ledges share the ship's axes, even after
 // the collision mesh has been baked into the tilted frame.
 const hullSpace={value:new T.Matrix4()}
 const objects=[],mat=station==null?null:station===site.wreck?
  material(surface,clothDrift,{defines:{PRIVATEER:1}},{hullSpace},'','uniform mat4 hullSpace;'):
  material(surface,clothDrift,{defines:{RAVINE:1}},{},marineGLSL)
 return {material,add,box,rod,line,ring,blob,colony,flush,V,grid,rnd,roll,pick,tint,objects}
}

// Each station has its own merged buffers. While the station is still
// outside the display radius, bind one mesh per frame with an empty
// draw range. This uploads the real vertex/index buffers and material
// without drawing a distant ship or touching the collision geometry.
export function stationVisibility(objects,origin,eye){
 let cursor=0,staged=null
 const records=objects.map(o=>{
  const g=o.geometry
  if(!g.boundingSphere)g.computeBoundingSphere()
  return {o,culled:o.frustumCulled,count:g.drawRange.count}
 })
 return ()=>{
  if(staged){
   staged.o.geometry.drawRange.count=staged.count
   staged.o.frustumCulled=staged.culled
   staged=null
  }
  const d2=origin.distanceToSquared(eye)
  const show=d2<42*42
  for(const o of objects)o.visible=show
  if(show)cursor=records.length
  else if(cursor<records.length&&d2<51*51){
   staged=records[cursor++]
   staged.o.frustumCulled=false
   staged.o.geometry.drawRange.count=0
   staged.o.visible=true
  }
 }
}

export function landscapes(api){
 const dens=new Map()
 for(const [id,build] of [['wreck',wreck],['canyon',ravine]]){
  const k=kit(api,site[id],id==='wreck'?19441:6801)
  k.den=(point,yaw,pitch,length,phase)=>{
   const base=frame(site[id]),origin=base.point(...point)
   const direction=vec(cos(yaw)*cos(pitch),sin(pitch),-sin(yaw)*cos(pitch))
   const target=base.point(...point.clone().addScaledVector(direction,length*.321))
   dens.set(id+'-moray',{site:id,origin,target,yaw:base.angle+yaw,pitch,length,phase})
  }
  k.scale=api.scale
  build(k)
  if(k.glow)api.onGlow(k.glow)
  k.flush()
  const p=frame(site[id]).origin
  // Activate the residents before their pose callbacks run. Include the
  // additional meshes built by wreckLife in the same warm-up sequence.
  const slot=api.anim.length
  if(id==='wreck')wreckLife(k,api.anim,api.residents)
  api.anim.splice(slot,0,stationVisibility(k.objects,p,api.camera.position))
 }
 return dens
}

// The yard, mast and standing rigging stay put. Flow travels through
// the slack part of the sails and reaches the free ends of the pennant.
const clothDrift=`
 #ifdef PRIVATEER
 if(U.x>4.5&&U.x<7.5||U.x>10.5&&U.x<11.5)L=(hullSpace*vec4(p,1.)).xyz;
 #endif
 if(U.x>7.5 && U.x<9.5){
  float edge=B.y*B.y*(.22+.78*sin(3.14159*B.x));
  float flow=1.14*t+4.8*B.x-3.78*B.y;
  p.z+=edge*(.134*sin(flow)+.031*sin(2.4*flow));
  p.x+=edge*.085*cos(.64*t+4.9*B.x);
  p.y+=edge*(.058*cos(flow)+.022*cos(2.1*t+17.2*B.x));
  norm=normalize(norm+edge*vec3(.076*cos(flow),.09*sin(flow),0.));
 }else if(U.x>11.5){
  float a=7.*B.x+B.y;
  float b=a-1.27*t;
  p.z+=.19*B.x*(sin(b)-sin(a));
  p.y+=B.x*(.11*sin(b*.75)+.04*cos(1.67*b));
  norm=normalize(norm+vec3(.48*B.x*(cos(a)-cos(b)),0.,0.));
 }
`
const surface=`
 float kind=U.x;
 vec2 uv=vec2(L.x+.627*L.z,L.y+.219*L.z);
 float broad=fb(uv*1.29);
 float moss=fb(uv*3.87+2.3*broad);
 float pits=fb(uv*31.+2.07*moss);
 float salt=texture(randomMap,uv*.42).b;
 vec3 albedo=B;
 float cover=U.y;
 float relief=pits*.012+.0029*salt;
 if(kind<.5){
  #ifdef RAVINE
  ${canyonStone}
  #else
  // Oblique cross-sampling avoids stretching the stone grain on overhangs.
  vec2 alt=vec2(L.z-.53*L.x,L.y+L.x*.61-.41*L.z);
  float swell=fb(alt*1.14);
  broad=.48*broad+.52*swell;
  moss=.53*moss+.47*fb(alt*4.+1.57*swell);
  pits=.52*pits+.48*fb(alt*33.+2.4*moss);
  salt=.45*salt+.55*texture(randomMap,alt*.575).b;
  relief=.009*pits+.003*salt;
  float beds=sin(5.9*P.y+1.87*L.x+1.26*L.z+3.87*broad+1.31*moss);
  float fissure=smoothstep(.76,1.,beds);
  float plates=fb(vec2(.79*L.z-.92*L.x,L.y*4.3)+2.34*broad+.37*salt);
  albedo*=.324+.67*plates+.74*moss+.87*(broad-.49)-.279*fissure;
  albedo=mix(albedo,vec3(.101,.298,.195),smoothstep(.47,.701,moss)*(.32+.58*top));
  float wear=smoothstep(.624,.824,.41*pits+.15*salt+.31*broad+.13*moss+.056*top);
  albedo=mix(albedo,vec3(.565,.585,.47),wear*.55);
  relief+=.035*plates+.102*moss-.029*fissure;
  #endif
 }else if(kind<1.5){
  float streak=fb(uv*vec2(9.8,1.2)+.37*broad);
  float oxide=.36*broad+.36*moss+.20*streak+.08*salt;
  float damaged=smoothstep(.457,.573,oxide);
  vec3 patina=mix(vec3(.162,.077,.028),vec3(.86,.352,.129),.24+.72*streak);
  albedo=mix(B,patina,damaged*.9);
  float limestone=smoothstep(.62,.78,pits*.43+.39*moss+.18*salt+.068*top);
  albedo=mix(albedo,vec3(.675,.615,.438),limestone*.82);
  albedo=mix(albedo,vec3(.105,.308,.24),smoothstep(.53,.72,streak)*(.4+.5*top));
  albedo*=.74+.43*streak+.24*(broad-.46);
  relief+=.015*damaged+.016*limestone;
 }else if(kind<2.5){
  ${crustLife}
 } else if(kind<4.5){
  albedo*=.62+.76*moss;
 }else if(kind<6.5){
  vec2 board=kind>5.5?vec2(L.y,L.x-.36*L.z):vec2(L.x+.28*L.z,L.y+.081*L.x+.118*L.z);
  #ifdef PRIVATEER
  // A long fibre follows the board. A wet split opens where that fibre
  // turns round a knot, with smaller pockets of pale calcareous growth.
  board=kind>5.5?vec2(L.y,L.x-.47*L.z):vec2(L.x+.21*L.z,L.y+.41*L.z);
  vec2 cell=board*vec2(.81,3.2);
  vec2 knot=fract(cell)-.5;
  float core=exp(-dot(knot*vec2(6.5,3.),knot*vec2(6.5,3.)))*smoothstep(.35,.73,n(floor(cell)+.32));
  board.y+=.16*core*knot.y+.021*broad+.008*moss;
  float rate=max(length(dFdx(board)),length(dFdy(board)));
  float detail=1.-smoothstep(.0035,.026,rate);
  float wood=n(board*vec2(1.86,43.));
  float grain=n(board*vec2(6.1,166.)+wood*1.6);
  float vein=smoothstep(.53,.79,n(board*vec2(1.94,77.)+1.17*grain));
  float split=vein*smoothstep(.46,.71,wood+.15*grain)*detail;
  vec3 timber=mix(B,B*.71+vec3(.201,.133,.071),.17+.49*broad);
  albedo=timber*(.68+.56*wood-.57*split-.34*core+detail*.32*(grain-.4));
  float wet=.36*moss+.28*broad+.18*pits+.18*wood+.081*top;
  vec3 weeds=mix(vec3(.068,.162,.121),vec3(.285,.397,.151),.33*moss+.57*pits);
  albedo=mix(albedo,weeds,.74*smoothstep(.49,.688,wet));
  float chalk=smoothstep(.635,.749,pits*.47+.291*moss+.124*salt+.124*broad+.082*top);
  albedo=mix(albedo,vec3(.762,.684,.514),chalk*.69);
  relief=.0035*pits+.0037*wood-.008*split+.006*chalk+detail*.0014*grain;
  #else
  float wood=fb(board*vec2(2.02,42.)+moss*1.52);
  float split=smoothstep(.61,.77,wood);
  albedo=B*(.78+.79*wood-.43*split);
  albedo=mix(albedo,vec3(.136,.278,.191),smoothstep(.46,.657,moss*.552+.22*pits+.228*broad+.102*top));
  float barnacles=smoothstep(.616,.768,pits*.44+.266*moss+.109*salt+.18*broad+.082*top);
  albedo=mix(albedo,vec3(.756,.688,.525),barnacles*.731);
  relief+=.013*wood-.013*split+.019*barnacles;
  #endif
 }else if(kind<7.5){
  albedo=mix(B*.952,vec3(.124,.306,.235),smoothstep(.409,.625,.593*moss+.205*broad+.202*pits));
  relief+=.007*moss;
 }else if(kind<9.5 || kind>11.5){
  vec2 st=B.xy;
  float damage=B.z;
  float weave=fb(st*vec2(32.,5.)+6.9);
  float fray=abs(sin(21.89*st.x+1.89))*.19+weave*.51+salt*.079+moss*.221;
  float center=length(st-vec2(.502,.405));
  float perforate=smoothstep(.195,.39,center);
  float seamCut=1.-smoothstep(.01,.037,abs(fract(12.*st.x+.4*moss)-.5));
  float tear=st.y+fray*.37+damage*(.063*sin(46.*st.x)+.046*cos(117.*st.x))+.176*seamCut;
  if((tear>1.094-.05*damage&&kind<11.5)||
   (st.y>.1&&fray+damage*.067>.842-.09*perforate)||
   (kind>11.5&&st.x>.78+.32*(weave-.09)))discard;
  float seam=1.-smoothstep(.011,.042,abs(fract(st.x*10.)-.50));
  float thread=fb(st*vec2(137.,13.));
  albedo=kind>11.5?vec3(.54,.045,.013):kind>8.5?vec3(.062,.064,.061):vec3(.412,.351,.252);
  albedo*=.62+.35*broad+.33*weave+.21*thread;
  albedo+=vec3(.14,.127,.106)*seam*.24;
  albedo=mix(albedo,vec3(.439,.324,.221),smoothstep(.56,.79,.6*pits+.4*moss)*.74);
  if(kind>8.5 && kind<9.5){
   // Worn Jolly Roger on the square mainsail.
   vec2 q=(st-vec2(.501,.416))*vec2(1.776,1.);
   q.x=abs(q.x+.024*(.44-q.y));
   q.y-=.014*q.x;
   q+=.008*(moss-.5)+.004*(pits-.5);
   float cap=length((q+vec2(0.,.067))*vec2(.933,1.))-.149;
   float eye=length(mat2(1.,.28,-.28,1.)*(q-vec2(.075,-.059))*vec2(1.,1.36))-.048;
   float cheek=length((q-vec2(.085,.014))*vec2(.84,1.31))-.047;
   float jaw=max(q.x-.078,abs(q.y-.07)-.038);
   float jawLine=min(cheek,min(cap,jaw));
   float tooth=max(abs(fract((q.x+.011)*47.)-.5)-.081,.076-q.y);
   float nose=length((q-vec2(.011,-.006))*vec2(1.236,.77))-.017;
   float bone=max(abs(abs(q.y-.202)-.483*q.x)-.017,q.x-.248);
   float knuckle=length(vec2(q.x-.249,abs(abs(q.y-.202)-.12)-.018))-.026;
   float signet=min(max(jawLine,-min(min(eye,nose),tooth*.16)),min(bone,knuckle));
   float mark=(1.-smoothstep(-.003,.003,signet))*(1.-smoothstep(.58,.762,.48*pits+.36*weave+.16*salt));
   albedo=mix(albedo,vec3(.88,.784,.597)*(.62+.636*weave),mark);
  }
  relief=.002*thread+.003*weave+.0014*salt;
 #ifdef PRIVATEER
 }else if(kind>10.5){
  float stain=smoothstep(.42,.65,.46*moss+.28*broad+.26*pits+.065*top);
  float crust=smoothstep(.57,.742,pits*.62+.24*moss+.14*salt+.12*top);
  albedo=mix(B*(.62+.65*broad),vec3(.33,.159,.074)*(.4+.8*pits),stain);
  albedo=mix(albedo,vec3(.334,.419,.318),.77*crust);
  relief=.003*salt+.009*stain+.016*crust;
 #endif
 }else{
  albedo=B*(.69+.61*moss);
  relief+=.006*salt;
 }
 vec3 dx=dFdx(P),dy=dFdy(P),cx=cross(dy,norm),cy=cross(norm,dx);
 float determinant=dot(dx,cx);
 vec3 grad=(cx*dFdx(relief)+cy*dFdy(relief))*sign(determinant)/max(1.e-8,abs(determinant));
 vec3 normalRock=normalize(norm-grad*inversesqrt(1.+4.93*dot(grad,grad)));
 float up=sat(normalRock.y),sunlit=sat(dot(normalRock,sun));
 float pool=smoothstep(-8.,2.7,P.y);
 float highLight=caustic(P,1.62)*(1.-.88*passingShade(P));
 float lightFactor=.46+.36*up+.42*sunlit+(.21+.72*sunlit+.51*up)*highLight;
 float glint=pow(sat(dot(reflect(rd,normalRock),sun)),18.);
 #ifdef PRIVATEER
 // Recessed timber and iron in the gun ports receive very little skylight.
 glint*=smoothstep(.12,.98,U.y)*(1.-.62*moss);
 #endif
 col=albedo*lightFactor*cover*vec3(.87,1.08,1.21)*(.7+.42*pool);
 if(kind>1.5&&kind<2.5)col+=albedo*(.152+.142*pool)*vec3(1.12,.846,.732)*cover;
 #ifdef RAVINE
 if(kind<.5)col+=albedo*(.21+.13*sat(normalRock.z))*cover;
 #endif
 col+=vec3(.29,.57,.73)*glint*(kind>0.5?.21:.086);
 col*=.71+.45*pits+.105*salt;
 if(kind>4.5&&kind<7.5)col+=albedo*vec3(.149,.113,.08)*sat(U.y);
 if(kind>6.5&&kind<7.5)col+=vec3(.41,.29,.15)*glint;
 if(kind>7.5&&kind<9.5)col+=albedo*.155;
 if(kind>9.5&&kind<10.5)col+=B*.622;
 if(kind>11.5)col+=albedo*.32;
 float dive=smoothstep(3.4,15.,-P.y);
 vec3 sea=mix(water(rd),vec3(.001,.074,.174),dive);
 vec3 att=exp(-vec3(.076,.049,.044)*max(0.,d-3.));
 if(kind>4.5)att=exp(-vec3(.057,.039,.034)*max(0.,d-4.));
 col*=1.-dive*.71;
 col=mix(sea,col,att)+rays(rd,d)*(.64-.53*dive);
 if(kind<.5){
  float well=(1.-dive)*(.38+.62*smoothstep(2.,15.,d));
  col+=well*vec3(.016,.097,.146)*(.53+facing+.35*top)*U.y;
 }
 col=mix(col,sea,smoothstep(27.,43.,d));
`
