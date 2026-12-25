import * as T from 'three'
import {kit} from './landscapes.js'
import {medusa,pulse,jellySkin} from './deep-fauna.js'
import {R,floorY} from './course.js'
import {entrance,threshold,centre,tankRadius} from './annex-route.js'

const {PI,sin,cos}=Math,a=entrance/R
export const annexYaw=-PI*.5-a
const origin=new T.Vector3(R*(1-cos(a)),floorY(entrance),-R*sin(a))
const axis=new T.Vector3(0,1,0)
// When looking back through the exit, render only the ring side of
// the threshold. Otherwise reef and fish between the two cameras show
// up in the dry passage. Replace the near plane in a separate camera,
// preserving the horizontal and vertical projection at oblique angles.
const outward=new T.Vector3(-cos(a),0,-sin(a))
const exitPlane=new T.Plane(outward,threshold+.04-outward.dot(origin))
const plane=new T.Plane(),clip=new T.Vector4(),corner=new T.Vector4()
const through=new T.PerspectiveCamera()
export function tunnelCamera(eye){
 if(exitPlane.distanceToPoint(eye.position)>=-eye.near)return eye
 eye.updateMatrixWorld()
 plane.copy(exitPlane).applyMatrix4(eye.matrixWorldInverse)
 clip.set(...plane.normal,plane.constant)
 corner.set(Math.sign(clip.x),Math.sign(clip.y),1,1).applyMatrix4(eye.projectionMatrixInverse)
 const span=clip.dot(corner)
 if(span<=.001)return eye
 clip.multiplyScalar(2/span)
 through.copy(eye,false)
 const p=through.projectionMatrix.elements
 p[2]=clip.x;p[6]=clip.y;p[10]=clip.z+1;p[14]=clip.w
 through.projectionMatrixInverse.copy(through.projectionMatrix).invert()
 return through
}
export const passageCut=`
 vec3 deltaPortal=P-vec3(${origin.toArray().join(',')});
 vec2 aperture=mat2(${-sin(a)},${cos(a)},${cos(a)},${sin(a)})*deltaPortal.xz;
 if(abs(aperture.x)<1.38&&aperture.y>1.68&&aperture.y<3.1&&deltaPortal.y<2.54)discard;
`

// Physical placards are printed once, never updated in the animation loop.
function sign(parent,x,y,d,width,height,title,english,accent,rotation=0){
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=Math.round(1024*height/width)
 const c=canvas.getContext('2d'),h=canvas.height
 c.fillStyle='#06121e';c.fillRect(0,0,1024,h)
 c.fillStyle=accent;c.fillRect(0,h-6,1024,6)
 c.textAlign='center';c.textBaseline='middle'
 c.font='600 '+Math.round(h*.39)+'px "Malgun Gothic",sans-serif'
 c.fillStyle='#edffff';c.fillText(title,512,h*.365,945)
 c.font='bold '+Math.round(h*.164)+'px Arial'
 c.fillStyle=accent;c.fillText(english,512,h*.768,940)
 const map=new T.CanvasTexture(canvas)
 map.anisotropy=4;map.colorSpace=T.SRGBColorSpace
 const o=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map}))
 o.position.set(x,y,-d);o.rotation.y=rotation;parent.add(o)
}

const interior=`
 float id=floor(U.x+.5);
 float h=P.y;
 vec2 fd=vec2(P.x,-P.z);
 float radius=length(fd-vec2(0.,13.4));
 float lamp=exp(-abs(radius-2.8)*.79);
 float g=fb(P.xz*3.+P.y);
 float rough=n((P.xy+P.z*vec2(.86,.53))*284.);
 float w=fb(P.xz*1.3+P.y+wave(P.xz*.6)*.57);
 vec3 pool=mix(vec3(.31,.136,.465),vec3(.067,.451,.448),smoothstep(-5.,5.,P.x));
 float side=smoothstep(3.,8.,abs(P.x))*(1.-smoothstep(4.2,6.8,abs(fd.y-13.4)));
 vec3 spill=pool*side+vec3(.066,.36,.51)*(lamp+.65*smoothstep(16.,21.,fd.y));
 if(id==1.){
  vec2 tile=abs(fract(fd*vec2(.84,.84)+.5)-.5);
  float gap=min(tile.x,tile.y);
  float line=1.-smoothstep(.001,.004+fwidth(gap),gap);
  float spot=pow(max(0.,cos(fd.x*1.15)*cos(fd.y*1.23)),5.);
  vec3 floorCol=vec3(.066,.091,.122)*(.77+.56*g+.18*rough)+vec3(.065,.061,.054)*spot;
  floorCol+=spill*(.25+.53*w)*(.68+.37*g);
  floorCol+=vec3(.016,.185,.226)*exp(-4.7*abs(radius-2.91));
  float rail=abs(abs(fd.x)-1.15);
  if(fd.y<5.95)floorCol+=vec3(.024,.127,.16)*exp(-rail*5.);
  col=floorCol*(1.-.54*line);
  // Two continuous floor inlays meet in front of and behind the island.
  float r=length((fd-vec2(0.,13.25))/vec2(5.34,5.79));
  float guide=abs(r-1.)*5.34;
  if(guide<.16){
   vec3 tint=mix(vec3(.661,.53,.97),vec3(.21,.906,.758),smoothstep(-.38,.38,fd.x));
   col+=tint*(.66*(1.-smoothstep(.012,.026+fwidth(guide),guide))+.116*exp(-guide*18.));
  }
 }else if(id==2.){
  col=B*(.53+.44*g+.16*rough+.19*top)+spill*(.07+.22*w);
  col+=vec3(.06,.072,.084)*pow(sat(1.+dot(rd,norm)),3.);
 }else if(id==3.){
  col=B*(.89+.11*w);
 }else if(id==4.){
  col=B*(.63+.31*g+.22*top+.17*rough)+.33*spill;
  col+=vec3(.364,.557,.633)*pow(sat(1.+dot(rd,norm)),3.);
 }else if(id==5.){
  float u=abs(P.x)>8.?P.z:P.x;
  float ray=fb(vec2(u*.61+h*.258+.091*t,h*.112));
  float light=pow(sat(ray+.074),3.)*(.28+.76*smoothstep(.55,4.,h));
  col=B*(.26+.59*smoothstep(.62,4.2,h)+.84*light+.22*w);
  col+=vec3(.03,.061,.079)*light;
 }else if(id==9.){
  float ridge=sin(17.*fd.y+6.*w+.67*sin(fd.x*3.));
  float ripple=caustic(P,2.67);
  float light=.62+.31*g+.25*rough+.048*ridge+.21*ripple;
  col=B*light+vec3(.058,.161,.203)*ripple;
  col*=.48+.52*smoothstep(0.,1.7,7.89-abs(fd.x));
 }else if(id==8.){
  // Shimmer where the downlights meet the moving surface.
  vec2 rip=wave(P.xz*2.8);
  float folds=fb(P.xz*vec2(5.1,8.3)+rip*3.8);
  float shine=pow(sat(folds+.035),5.);
  float glints=pow(sat(1.-abs(.13+rip.x+rd.y*.41)*5.),4.);
  float lampPool=pow(sat(.55+.45*cos(P.x*2.42+P.z*1.53+2.*rip.x)),3.);
  col=B*(.35+.38*folds+.46*shine+lampPool*(.26+.84*shine));
  col+=vec3(.41,.64,.77)*glints*(.24+.6*lampPool);
 }else if(id==6.){
  // Ribbed ceiling, timber soffits and diffused cyan pools.
  col=B*(.64+.5*g)+spill*(.11+.18*w);
  col+=vec3(.05,.09,.111)*exp(-abs(radius-3.18)*4.);
 }
`
const reefSkin=`
 vec3 stone=habitatTex(vec2(1.,1.),L.xy*.63+L.z*vec2(.33,.71));
 float rough=fb((L.xy+.47*L.z)*12.);
 vec3 bend=microNormal(P,norm,.004*valueOf(stone)+.005*rough);
 float diffuse=sat(dot(bend,normalize(vec3(-.24,1.,.37))));
 float pool=fb(P.xz*1.52+wave(P.xz*.731)*.6+t*.028);
 float ripples=.52+.57*pool+.41*smoothstep(.59,.76,pool);
 col=B*(.26+.82*diffuse+.269*rough)*ripples;
 if(U.x<.5)col*=.41+stone*1.59;
 else col=B*(.54+.69*diffuse+.23*rough)*ripples*vec3(1.56,1.13,.96);
 col*=.92+.28*caustic(P,2.);
 col*=vec3(.72,.9,1.)*(.67+.35*smoothstep(.38,1.42,P.y))*U.y;
 col=mix(col,vec3(.013,.305,.386),.23*smoothstep(3.,10.,d));
`
const acrylic=`
 float rim=pow(sat(1.+dot(rd,norm)),2.4);
 vec3 refl=reflect(rd,norm);
 float band=pow(sat(1.-abs(.61-refl.y)*16.),5.);
 float streak=fb(P.xz*1.6+P.y*.51+vec2(.044*t,.013*t));
 col=B*(.81+.26*streak)+vec3(.69,.785,.88)*band;
 alpha=.082+.274*rim+.101*band+.062*streak;
`

export function buildAnnex({grid,material,school,clown,ray,anemone,scene:main}){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera()
 const mesh=(g,m)=>{const o=new T.Mesh(g,m);scene.add(o);return o}
 const k=kit({mesh,grid,material},null,8859)
 const {V,add,box,rod,blob,roll,flush}=k
 const ink=[.059,.087,.116],metal=[.213,.294,.351],light=[.469,.901,1],brass=[.657,.461,.226]
 const aqua=[.163,.878,.818],violet=[.698,.537,1]
 const panel=(x,y,d,w,h,l,c=ink,id=2)=>box(x,y,-d,w,h,l,c,id)
 const ring=(y,r,height,color,id=2)=>add(new T.CylinderGeometry(r,r,height,96,1,true).translate(0,y,-centre),color,id)
 const slab=(y,r,height,color,id=2)=>add(new T.CylinderGeometry(r,r,height,96).translate(0,y,-centre),color,id)
 const skin=material(interior)
 // A single framed opening shares the ring's floor, tangent and eye height.
 const front=new T.Group()
 front.position.copy(origin);front.rotation.y=annexYaw;main.add(front)
 for(const side of [-1,1]){
  panel(1.55*side,1.29,2.13,.39,2.66,1.02,metal)
  panel(1.374*side,1.27,1.605,.052,2.54,.05,light,3)
  panel(1.58*side,1.23,1.609,.174,2.44,.07,ink)
 }
 panel(0,2.694,2.13,3.47,.43,1.07,ink)
 panel(0,2.486,1.58,2.77,.042,.05,light,3)
 // A low sill bridges the slope of the ring to the level gallery floor.
 panel(0,-.034,1.706,2.73,.111,.3,metal,4)
 const facade=flush(null,false,skin)
 front.add(facade)
 sign(front,0,2.696,1.553,2.31,.375,'별관  ↑','J E L L I E S     /     C O R A L     /     R A Y S','#81ecea')
 // The first 3.8 m are a shaded passage through the tank wall.
 panel(0,-.08,3.65,2.84,.16,3.9,ink,1)
 panel(0,2.615,3.65,2.84,.19,3.9,ink,6)
 for(const side of [-1,1]){
  panel(1.47*side,1.25,3.65,.2,2.56,3.9)
  panel(1.352*side,.18,3.65,.035,.026,3.9,light,3)
  panel(1.343*side,.89,3.65,.072,.06,3.9,metal,4)
  panel(1.318*side,2.44,3.65,.06,.035,3.9,light,3)
  for(let i=0;i<6;i++)panel(1.356*side,1.27,2.05+i*.64,.022,2.24,.035,metal)
  panel(side*4.83,2.24,5.49,6.91,4.48,.22)
  panel(side*4.83,.136,5.616,6.88,.031,.021,light,3)
 }
 panel(0,3.53,5.48,2.77,2.05,.24)
 panel(0,2.47,5.62,2.78,.05,.03,light,3)
 sign(scene,0,2.86,5.642,2.68,.5,'해저 터널  ↑','T U N N E L     /     E X I T','#90e8f8',PI)

 // A racetrack around a circular reef. The back and sides are glazed
 // into three separate habitats, with all four bases below the sightline.
 panel(0,-.082,13.3,16.18,.164,15.42,ink,1)
 panel(0,4.57,13.28,16.3,.22,15.6,[.061,.084,.106],6)
 for(let i=-15;i<=15;i++)panel(.505*i,4.382,13.31,.122,.145,15.42,[.112,.127,.139],6)
 for(const side of [-1,1]){
  const tint=side<0?violet:aqua
  panel(side*7.946,.269,13.3,.42,.538,15.48)
  panel(side*7.7,.19,13.3,.07,.033,15.48,tint,3)
  panel(side*7.914,.544,13.3,.49,.091,15.48,metal,4)
  panel(side*7.886,4.076,13.3,.49,.85,15.48)
  panel(side*7.6,3.677,13.3,.08,.04,15.48,tint,3)
  for(const depth of [6.32,20.3])panel(side*7.91,2.2,depth,.46,4.4,1.63)
  for(const depth of [7.07,11.22,15.56,19.51]){
   panel(side*7.904,2.1,depth,.209,3.32,.081,metal,4)
   panel(side*7.775,2.1,depth,.052,3.32,.023,ink)
  }
  panel(side*11.1,2.2,13.34,.2,4.7,15.75,side<0?[.151,.078,.444]:[.009,.359,.529],5)
  panel(side*9.54,.303,13.33,3.29,.22,15.52,ink)
  panel(side*9.54,3.889,13.33,3.29,.22,15.52,side<0?[.412,.281,.973]:[.108,.716,.857],8)
  for(const depth of [5.87,20.86])panel(side*9.53,2.21,depth,3.25,4.4,.2)
  for(const x of [1.02,4.8,6.47])panel(x*side,4.295,13.3,.054,.034,15.26,x>2?tint:light,3)
  for(const d of [6.74,9.58,13.34,16.84,19.83])slight(5.64*side,d)
 }
 function slight(x,d){
  add(new T.CylinderGeometry(.128,.128,.055,16).translate(x,4.266,-d),light,3)
 }
 panel(0,.255,20.93,16.47,.51,.39)
 panel(0,.51,20.91,16.47,.079,.45,metal,4)
 panel(0,.146,20.693,16.47,.035,.025,light,3)
 panel(0,4.085,20.93,16.47,.868,.48)
 panel(0,3.687,20.677,16.47,.04,.038,light,3)
 panel(0,2.16,31.41,16.41,4.66,.21,[.008,.278,.526],5)
 panel(0,.111,26.16,16.54,.295,10.61,[.32,.393,.42],9)
 panel(0,3.861,26.16,16.5,.2,10.61,[.112,.558,.846],8)
 for(const side of [-1,1])panel(side*8,2.21,26.16,.29,4.46,10.61)
 slab(.296,tankRadius+.18,.592,ink)
 slab(.58,tankRadius+.11,.105,metal,4)
 ring(.182,tankRadius+.189,.044,light,3)
 slab(3.986,tankRadius+.15,.946,ink)
 ring(3.567,tankRadius+.179,.066,light,3)
 ring(3.645,tankRadius+.186,.049,metal,4)
 ring(4.199,tankRadius+.189,.046,brass,3)
 ring(4.297,tankRadius+.775,.04,light,3)
 // Floating dual-language directional panels at both approaches.
 for(const side of [-1,1]){
  const tint=side<0?'#cbb9ff':'#8fffe2'
  const label=side<0?'해파리관':'산호초관',en=side<0?'J E L L Y F I S H':'C O R A L    R E E F'
  const x=side*1.286
  panel(x,3.045,9.77,2.548,.644,.097)
  for(const edge of [-1,1])rod(V(x+edge*.948,3.33,-9.77),V(x+edge*.948,4.42,-9.77),.014,metal,4)
  sign(scene,x,3.045,9.714,2.515,.613,side<0?'←  '+label:label+'  →',en,tint)
  sign(scene,side*7.61,4.012,13.33,2.68,.566,label,en,tint,-side*PI/2)
  sign(scene,side*4.94,3.259,5.63,2.78,.622,'해저 터널  '+(side>0?'→':'←'),'O C E A N    T U N N E L','#8be1f1',PI)
 }
 sign(scene,0,4.04,20.673,2.85,.627,'가오리관','S T I N G R A Y    L A G O O N','#8edfff')
 sign(scene,0,3.952,16.22,2.4,.496,'해저 터널','T U N N E L    ↙    ↘','#81e4e4',PI)
 flush(null,false,skin)

 // Live rock, table corals and branching colonies. Bake the static reef
 // into one indexed draw. Leave an uninterrupted swimming lane in front.
 const rock=(x,y,d,r,h,r2)=>blob(x,y,-d,r,h,r2,[.343,.434,.447],0,2)
 for(let i=0;i<48;i++){
  const angle=i*2.4,r=1.51*Math.sqrt(i/48),height=.42+.66*(1-r/2)+roll(.02,.331)
  const x=r*cos(angle),d=centre+r*sin(angle)
  rock(x,.563,d,.51,height,.51)
  k.colony(x,.557+.919*height,-d,roll(.37,.746),i%3===0)
 }
 for(let i=0;i<39;i++){
  const d=6.83+i*.334,x=roll(9.77,10.54),h=roll(.53,1.42)+.47*Math.sin(.84*d)
  rock(x,.35,d,.57,h,.81)
  k.colony(x,.34+h*.928,-d,roll(.48,1.26),i%2===0)
 }
 for(let i=0;i<93;i++){
  const d=roll(7,19.6),x=roll(8.11,9.24)
  rock(x,.406,d,.202,roll(.065,.324),.26)
  if(i%3===1)k.colony(x,.554,-d,roll(.27,.45),false)
 }
 for(let i=0;i<35;i++){
  const x=roll(-7.94,7.94),d=roll(29.43,30.97),h=roll(.31,1.15)
  rock(x,.29,d,1.26,h,.9)
  if(i%3===0)k.colony(x,.28+h*.84,-d,.846,i%2===0)
 }
 flush(null,false,material(reefSkin))
 const residents=[],motion=[]
 function animal(model,size,x,y,d){
  const [g,m]=model,o=mesh(g,m)
  if(!g.boundingBox)g.computeBoundingBox()
  const span=g.boundingBox.getSize(V())
  o.scale.setScalar(model===ray||model===anemone?size:size/span.x)
  if(model===ray)o.userData.spine=new T.Vector4()
  o.position.set(x,y,-d)
  residents.push({o,model,length:model===ray?size*span.z:model===anemone?.526*size:size})
  return o
 }
 for(let j=0;j<3;j++){
  const angle=2*PI*j/3+.32
  animal(anemone,1.57,1.48*cos(angle),1.105,centre+1.48*sin(angle))
 }
 const reefFish=[clown,school[0],school[1],school[4],school[5]]
 for(let i=0;i<16;i++){
  const group=i%4,phase=i*2.4,r=2.119-.25*(group%2)
  const o=animal(reefFish[i%5],roll(.273,.468),0,0,0)
  motion.push(t=>{
   const rate=group%2?-.273:.203
   const a=t*rate+phase+.07*sin(t+phase)
   o.position.set(r*cos(a),1.37+.487*group+.113*sin(phase+t*.87),-centre-r*sin(a))
   o.rotation.set(.048*sin(t+phase),a+(rate>0?PI/2:-PI/2),.067*cos(phase+t),'YZX')
  })
 }
 for(let i=0;i<21;i++){
  const level=i%3,phase=(i-level)/7*2.0944+level*.72
  const o=animal(reefFish[(i+2)%5],roll(.29,.555),0,0,0)
  motion.push(t=>{
   const a=.217*t+phase
   o.position.set(8.754+.375*cos(a),1.11+.779*level+.238*sin(1.54*a+i),-13.29+5.438*sin(a))
   o.rotation.set(.09*sin(a),Math.atan2(-5.438*cos(a),-.375*sin(a)),.089*cos(t*.54+i),'YZX')
  })
 }
 for(let i=0;i<3;i++){
  const o=animal(ray,.86+.104*i,0,0,0)
  motion.push(t=>{
   const a=t*.185+i*2*PI/3+.36
   o.position.set(4.63*sin(a),1.87+.148*i+.239*sin(a*1.69+i),-26.04+2.96*cos(a))
   o.rotation.set(.127*sin(a+.46),Math.atan2(2.96*sin(a),4.63*cos(a)),.073*cos(a*1.69+i),'YZX')
  })
 }
 // Translucent bells share geometry and use their own pulse phases.
 medusa(k,true)
 const jellyMat=material(jellySkin+`
  col=mix(col,col*vec3(.76,.88,1.32)+vec3(.17,.146,.418),.86);
  alpha=min(.92,alpha*1.33+.051);
 `,pulse,{transparent:true,depthWrite:false,forceSinglePass:true})
 const sample=flush(null,false,jellyMat)
 for(let i=0;i<26;i++){
  const o=i?mesh(sample.geometry,jellyMat):sample
  const h=i%3,phase=i*2.39996,r=roll(.457,1.02),d=7.665+11.31*((i*.382)%1)
  o.scale.setScalar(r)
  residents.push({o,model:'medusa',length:.723*r})
  motion.push(t=>{
   const a=t*(.274+.019*h)+phase
   o.position.set(-8.83-.611*(i%3)+.223*cos(a),1.278+.806*h+.298*sin(a)+.062*sin(t*2.16+phase),-d+.269*cos(a*.87))
   o.rotation.set(.276*sin(a),phase+.163*sin(.33*a),.389*cos(.73*a),'YZX')
  })
 }
 for(const side of [-1,1]){
  add(new T.PlaneGeometry(12.6,3.17).rotateY(-side*PI/2).translate(side*7.86,2.12,-13.31),side<0?violet:aqua,7)
 }
 add(new T.PlaneGeometry(15.83,3.17).translate(0,2.096,-20.81),light,7)
 ring(2.08,tankRadius,2.99,light,7)
 const window=flush(null,false,material(acrylic,'',{transparent:true,depthWrite:false,forceSinglePass:true}))
 window.renderOrder=4
 // A depth-only surround occludes the second scene everywhere except
 // inside the actual opening. It cannot obscure objects in the tunnel.
 const surround=new T.Group(),mask=new T.MeshBasicMaterial({colorWrite:false})
 for(const [x,y,w,h] of [[-41.35,0,80,160],[41.35,0,80,160],[0,-40,2.7,80],[0,42.5,2.7,80]]){
  const o=new T.Mesh(new T.PlaneGeometry(w,h),mask)
  o.position.set(x,y,-threshold+.012);o.renderOrder=-100
  surround.add(o)
 }
 scene.add(surround)
 const doorway=new T.Box3(V(-1.39,0,-1.77),V(1.39,2.55,-1.59))
 const frustum=new T.Frustum(),proj=new T.Matrix4()
 function prepare(eye,inside){
  camera.copy(eye,false)
  camera.position.sub(origin).applyAxisAngle(axis,-annexYaw)
  // Do not render over the ring when looking along the outside of a jamb.
  if(!inside&&camera.position.z< -threshold+.06&&Math.abs(camera.position.x)>1.17)return false
  camera.rotation.set(eye.rotation.x,eye.rotation.y-annexYaw,0,'YXZ')
  camera.updateMatrixWorld()
  // From the sides of the gallery the solid return wall hides the exit.
  if(inside&&-camera.position.z>5.6&&Math.abs(camera.position.x)>1.4+(-camera.position.z-5.6)*.72){
   surround.visible=false
   return false
  }
  frustum.setFromProjectionMatrix(proj.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  surround.visible=!inside
  return frustum.intersectsBox(doorway)
 }
 function draw(renderer,t,overlay){
  for(const move of motion)move(t)
  const previous=renderer.autoClear
  try{
   if(overlay){renderer.autoClear=false;renderer.clearDepth()}
   renderer.render(scene,camera)
  }finally{renderer.autoClear=previous}
 }
 return {scene,camera,residents,prepare,draw,origin}
}
