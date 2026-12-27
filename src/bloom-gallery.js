import * as T from 'three'
import {doorPanels} from './spiral-route.js'
import {bloom as a,cutSide,bloomAnimals} from './bloom-route.js'
import {buildCombJellies} from './comb-jellies.js'
import {buildSpottedJellies} from './spotted-jellies.js'
import {buildFlowerHats} from './flower-hats.js'

const {PI,cos,sin}=Math
const width=a.east-a.west,middle=(a.west+a.east)/2
const high=4.54,roof=4.77,end=43.78
const violet=[.782,.573,1],aqua=[.327,.915,.917],ice=[.538,.731,1]
const shell=[.059,.089,.136],steel=[.178,.238,.314],amber=[1,.7,.378]
const doors=[[a.doorWest,a.west,1],[a.doorEast,a.east,-1]]
const panelBays=[[a.left,violet,'라군해파리','S P O T T E D   J E L L Y'],[a.right,ice,'빗해파리','C O M B   J E L L Y']]

export function bloomShell(outer,trim){
 const span=end-a.front,mid=(end+a.front)*.5
 outer(middle,-2.84,mid,width+.34,5.49,span+.36)
 outer(middle,roof,mid,width+.42,.34,span+.38)
 for(const z of [a.front-.099,end+.105]){
  if(z>end)doorPanels(outer,a.west-.17,a.east+.17,z,4.63,.192)
  else outer(middle,2.24,z,width+.34,4.78,.192)
  for(const y of [.28,3.96]){
   if(z>end&&y<1)continue // keep the two thresholds flush with the floor
   outer(middle,y,z+Math.sign(z-mid)*.129,width+.43,.103,.094,trim)
  }
 }
 for(const [x,edge,s] of doors){
  const w=Math.abs(edge-x)
  cutSide(outer,edge-s*.114,.206,a.front,end,4.69)
  outer((x+edge)/2,-2.82,a.axis,w+.18,5.456,3.074)
  outer((x+edge)/2,3.54,a.axis,w+.18,.369,3.074)
  for(const sign of [-1,1])
   outer((x+edge)/2,1.646,a.axis+sign*1.437,w+.18,3.58,.23)
 }
}

// All windows face the same floor, with a full turn around the central
// cylinder. Both side doors are open right through the exterior shell.
export function bloomHall({k,scene,material,sign}){
 const {box,add,flush}=k
 const panel=(x,y,d,w,h,l,c=shell,id=0)=>box(x,y,-d,w,h,l,c,id)
 const ring=(height,r,h,col,kind=0)=>add(new T.CylinderGeometry(r,r,h,96).translate(a.x,height,-a.d),col,kind)
 const line=(x,y,d,w,h,l,c=aqua)=>panel(x,y,d,w,h,l,c,2)
 const depth=a.back-a.front,mid=(a.front+a.back)/2
 panel(middle,-.092,mid,width+.02,.184,depth+.03,shell,1)
 panel(middle,high+.055,mid,width+.03,.11,depth+.035,shell,3)
 panel(middle,high/2,a.front,width+.034,high,.113)
 doorPanels(panel,a.west,a.east,end-.053,4.34,.1)
 for(const [pass,edge,s] of doors){
  cutSide(panel,edge,.131,a.front,end,high+.06,shell,0)
  const span=Math.abs(pass-edge),centre=(pass+edge)/2
  panel(centre,-.092,a.axis,span+.011,.182,a.half*2+.116,shell,1)
  panel(centre,3.35,a.axis,span+.08,.079,a.half*2+.15)
  for(const sign of [-1,1]){
   const z=a.axis+a.half*sign
   panel(centre,1.65,z,span+.08,3.4,.098)
   for(const y of [.136,3.105])line(centre,y,z-sign*.065,span+.11,.026,.024,ice)
   for(const x of [pass-s*.154,edge+s*.086]){
    panel(x,1.52,z-sign*.029,.16,3.04,.115,steel,4)
    line(x,1.441,z-sign*.105,.051,2.88,.051,x===pass-s*.154?violet:aqua)
   }
  }
  for(const x of [pass-s*.154,edge+s*.085])panel(x,3.078,a.axis,.202,.606,a.half*2+.14)
  sign(scene,pass-s*.261,3.076,a.axis,2.48,.501,'09   빛의 해파리관','J E L L Y   G A L L E R Y','#d4c5ff',-s*PI/2)
  sign(scene,edge+s*.195,3.076,a.axis,2.48,.501,s>0?'08   해달 만':'05   북극 물범관',
    s>0?'S E A   O T T E R S':'A R C T I C   S E A L S',s>0?'#ffd79b':'#a5f4fa',s*PI/2)
 }
 const trims=[a.west,a.left-2.6,a.left+2.6,a.right-2.6,a.right+2.6,a.east]
 for(let j=0;j<=4;j+=2){
  const l=trims[j],r=trims[j+1]
  if(j===2){
   doorPanels(panel,l,r,a.back,high,.165)
   continue
  }
  panel((l+r)*.5,high*.5,a.back,r-l+.003,high,.165)
  const n=Math.round((r-l)*6.6)
  for(let i=0;i<n;i++){
   const x=l+(i+.5)*(r-l)/n
   panel(x,2.23,a.back-.11,.076,4.46,.097,steel,4)
  }
  line((l+r)/2,.17,a.back-.169,r-l,.018,.017,ice)
 }
 for(const [x,hue,title,en] of panelBays){
  panel(x,.25,a.back,5.21,.64,.251)
  panel(x,3.93,a.back,5.21,1.22,.251)
  panel(x,1.945,a.back+1.932,5.31,2.916,.084,hue,5)
  for(const side of [-1,1]){
   panel(x+side*2.664,1.94,a.back+.955,.127,2.88,1.93,hue,5)
   panel(x+side*2.66,1.94,a.back-.118,.143,2.951,.198,steel,4)
   line(x+side*2.595,1.947,a.back-.219,.015,2.83,.012,hue)
  }
  for(const y of [.53,3.36]){
   panel(x,y,a.back+.961,5.26,.081,1.939,hue,5)
   panel(x,y,a.back-.115,5.46,.165,.198,steel,4)
   line(x,y,a.back-.222,5.2,.018,.013,hue)
  }
  sign(scene,x,3.887,a.back-.131,2.76,.571,title,en,x===a.left?'#d5aeff':'#9cdefd')
 }
 // An oculus, raised cylinder and nested seams. No through-wall lights.
 for(const [y,r,h,col,type] of [
  [.25,1.672,.50,shell,0],[.12,1.684,.021,violet,2],[.472,1.687,.088,steel,4],
  [.514,1.59,.086,shell,0],[.544,1.611,.015,aqua,2],[3.85,1.626,.129,steel,4],
  [4.193,1.635,.592,shell,0],[3.933,1.643,.027,aqua,2],[4.457,1.777,.162,steel,4],
  [4.451,1.785,.023,ice,2],[3.783,1.47,.013,aqua,6],[.554,1.517,.013,shell,7]
 ])ring(y,r,h,col,type)
 for(let j=0;j<52;j++){
  const u=j*2*PI/52
  const bar=new T.BoxGeometry(.035,.423,.02)
  add(bar.rotateY(u).translate(a.x+1.636*sin(u),4.19,-a.d+1.636*cos(u)),steel,4)
 }
 for(const angle of [0,PI])
  sign(scene,a.x,4.17,a.d,2.48,.414,'꽃모자해파리','F L O W E R   H A T   J E L L Y','#9cffdc',angle,1.665)
 for(let i=0;i<3;i++){
  const x=[a.left,a.x,a.right][i]
  // Recess the seats outside the inset walking boundary.
  for(const s of [-1,1])panel(x+s*1.183,.197,a.front+.259,.115,.396,.274,steel,4)
  panel(x,.398,a.front+.26,3.26,.067,.436,steel,4)
  for(let j=0;j<4;j++)panel(x,.45,a.front+.122+j*.093,3.21,.041,.079,[.42,.23,.119],8)
  line(x,.338,a.front+.41,2.96,.017,.023,amber)
 }
 sign(scene,a.x,2.18,a.front+.065,4.35,.813,'북극 물범관  ←      09      →  해달 만','S E A L S       /       J E L L Y   G A L L E R Y       /       O T T E R S','#a9e4fc',PI)
 // Cove lighting and dark stone fins on the wall opposite the aquariums.
 for(let j=0;j<40;j++){
  const x=middle+.74*(j-19.5)
  if(Math.abs(x-a.x)>2.17)panel(x,2.24,a.front+.079,.046,4.47,.073,steel,4)
  if(j%3===1)line(x,.103,a.front+.138,.216,.014,.011,amber)
 }
 for(const y of [.106,4.281])line(middle,y,a.front+.116,width,.02,.029,ice)
 const architecture=flush(null,false,material(hallShader,'',{defines:{LANTERNS:1}}))
 // Put the coloured water behind the animals even when viewed from
 // the far side of the drum. The near pane stays almost clear.
 add(new T.CylinderGeometry(a.r-.018,a.r-.018,3.256,112,1,true).translate(a.x,2.17,-a.d),aqua,1)
 const inside=flush(null,false,material(columnWater,'',{defines:{LANTERNS:1},side:T.BackSide,transparent:true,depthWrite:false}))
 inside.renderOrder=1
 for(const [x,hue] of panelBays)add(new T.PlaneGeometry(5.196,2.802).translate(x,1.934,-a.back),hue,0)
 add(new T.CylinderGeometry(a.r,a.r,3.282,112,1,true).translate(a.x,2.17,-a.d),aqua,1)
 const glass=flush(null,false,material(clear,'',{side:T.FrontSide,transparent:true,depthWrite:false,forceSinglePass:true}))
 glass.renderOrder=4
 return [architecture,inside,glass]
}

const columnWater=`
 vec2 p=L.xz-vec2(4.56,-37.73);
 float h=sat((L.y-.52)*.305);
 float rays=fb(p*1.62+vec2(.03*t,.35)*h+.48*wave(p*.7+h*.215));
 float shafts=pow(sat(rays+.04),3.)*(.61+.38*h);
 float path=sat(-dot(norm,rd));
 float foot=exp(-13.*abs(.56-L.y));
 col=vec3(.001,.015,.052)+vec3(.018,.138,.219)*h*(.267+.89*shafts);
 col+=vec3(.009,.233,.269)*(h*h*h+.109*shafts);
 col+=vec3(.03,.21,.209)*foot*(.59+.53*rays);
 float ripple=caustic(vec3(L.x,L.y*.17,L.z),1.86);
 col+=vec3(.021,.247,.323)*ripple*(.48*foot+.42*h*h*h);
 alpha=.84+.144*path;
`

// The floor picks up three broad, view-dependent reflections. The
// position of the reflected foot of each exhibit stays fixed in the room.
const hallShader=`
 float kind=floor(U.x+.5);
 vec2 q=vec2(L.x,-L.z);
 vec2 local=q-vec2(4.56,37.73);
 float radius=length(local);
 float x=q.x<4.56?q.x+4.32:q.x-13.44;
 vec3 tint=mix(vec3(.646,.36,.99),vec3(.286,.519,.997),step(4.56,q.x));
 float grain=n(q*183.+L.y*97.);
 float fine=fb(q*.84+L.y*.57);
 float shimmer=n(q*.81+wave(q*.46)+.11*t);
 float spill=exp(-.29*abs(41.52-q.y)-.073*x*x);
 float core=exp(-.46*abs(radius-1.52));
 vec3 pool=vec3(.051,.481,.619)*core+tint*.531*spill;
 vec2 panelUV=L.xy+L.z*vec2(.09,.32);
 if(kind==1.){
  vec2 tile=abs(fract(local*.717+.5)-.5);
  vec2 aa=max(fwidth(tile),vec2(.0005));
  vec2 lines=1.-smoothstep(vec2(.0009),vec2(.0031)+aa*.71,tile);
  vec2 eye=vec2(rd.x,-rd.z);
  // Use the horizontal viewing angle to reflect the acrylic even
  // with the lens close to a sill. Roughness broadens the light.
  float spread=abs(rd.y)>.001?min(24.,1.84/abs(rd.y)):24.;
  vec2 bounce=q+eye*spread+wave(q*1.1)*.26;
  float sky=length(bounce-vec2(4.56,37.73));
  float pools=exp(-.85*sky)*(.41+.83*shimmer);
  float plate=exp(-.88*abs(bounce.y-41.52)-.16*x*x);
  col=vec3(.021,.033,.066)*(.73+.41*fine+.22*grain);
  col+=pool*(.214+.123*shimmer+.051*grain);
  col+=vec3(.196,.619,.754)*pools+tint*plate*(.52+.31*fine);
  float oculus=abs(radius-2.673);
  float mirror=exp(-oculus*7.4);
  col+=vec3(.103,.396,.499)*(.42*mirror+.7*(1.-smoothstep(.008,.018+fwidth(oculus),oculus)));
  float path=abs(abs(q.y-34.55)-.87);
  col+=vec3(.506,.739,.964)*(.54*exp(-path*67.)+.069*exp(-path*9.));
  col+=vec3(.274,.152,.068)*exp(-2.1*abs(q.y-32.66))*(.6+.4*cos(x*1.5));
  col*=1.-.57*max(lines.x,lines.y);
 }else if(kind==2.){
  col=B*(.96+.04*cos(q.x+.47*t));
 }else if(kind==3.){
  float bend=radius+.16*sin(.804*q.x-.34*t)+.047*sin(2.*q.y+.27*t);
  float crest=abs(fract(bend*.666)-.5);
  float edge=1.-smoothstep(.008,.014+fwidth(crest),crest);
  vec2 cell=q*5.2;
  vec2 seed=texture(randomMap,(floor(cell)+.5)/512.).rg;
  float r=length(fract(cell)-.21-.58*seed);
  float spark=1.-smoothstep(.018,.069+min(.098,fwidth(r)),r);
  float star=(spark+.22*exp(-10.*r))*smoothstep(.51,.92,seed.x)*(.69+.29*sin(t*.49+seed.y*19.));
  col=vec3(.014,.028,.063)+.175*pool;
  col+=vec3(.069,.246,.411)*(.48*edge+.27*exp(-crest*13.));
  col+=mix(vec3(.412,.745,1.),vec3(1.,.794,.62),seed.y)*star;
 }else if(kind==5.){
  float depth=q.y-41.52;
  float h=sat((L.y-.56)/2.77);
  float center=exp(-.179*x*x);
  vec2 plane=vec2(x*.815+.294*depth,L.y*.122+.421*depth);
  vec2 skew=plane+wave(plane*.273+vec2(.014*t,0.))*.303;
  float ca=fb(skew*vec2(2.1,.379)+h*vec2(.214,.17));
  float rays=pow(sat(ca+.129),3.)*(.51+.64*center);
  float light=.124+.303*rays+.604*h*h*(.632+.68*rays);
  vec3 wash=q.x<4.56?vec3(.224,.161,.749):vec3(.042,.292,.642);
  col=vec3(.003,.009,.036)+wash*light*(.37+.37*center);
  col+=wash*exp(-6.*abs(L.y-.58))*(.089+.16*shimmer);
  col+=wash*exp(-10.*abs(L.y-3.31))*(.19+.3*ca);
  col+=vec3(.07,.22,.291)*(.07+.21*rays)*smoothstep(1.09,1.83,depth);
  // Broken caustics on the liner and fine suspended particles.
  float along=x+.43*depth;
  float frill=caustic(vec3(along,h*.19,L.y+.38*depth),1.97);
  float band=pow(abs(2.*h-1.),3.);
  float flakes=smoothstep(.863,.964,n(vec2(along,L.y)*48.+vec2(.27*t,-.62*t)));
  col+=tint*(frill*(.184*band+.016)+flakes*(.095+.22*ca));
  float ledge=.052+.048*ca+.167*(1.-center);
  float fingers=n(vec2(19.*x+.72*sin(14.*h+.37*t+3.*x),depth*.82));
  col*=.57+.43*smoothstep(.01,ledge,h-.092*fingers*fingers*(1.-center));
 }else if(kind==6.){
  col=vec3(.069,.42,.537)*(.41+.39*shimmer+.34*exp(-7.*abs(radius-1.36)));
 }else if(kind==7.){
  col=vec3(.043,.156,.186)*(.72+.37*fine+.46*grain+.82*shimmer);
 }else{
  float satin=pow(sat(1.+dot(rd,norm)),2.);
  float seam=abs(fract(L.y*2.54)-.5);
  col=B*(.347+.39*top+.142*grain+.061*fine);
  col+=pool*(.109+.13*top+.166*satin);
  if(kind==4.)col+=vec3(.17,.338,.42)*satin+.081*pool;
  if(kind==0.)col*=.79+.211*smoothstep(.002,.013,seam);
  if(kind==8.)col*=.6+.78*fb(q*vec2(3.,66.));
 }
`
const clear=`
 float rim=pow(sat(1.+dot(rd,norm)),2.6);
 float edge=pow(sat(1.-abs(.513-reflect(rd,norm).y)*4.2),4.);
 float sheet=U.x>.5?1.:0.;
 float back=smoothstep(.48,1.36,abs(L.y-2.17));
 float lamp=exp(-12.*abs(L.y-3.641));
 col=B*(.52+.3*edge)+vec3(.28,.45,.55)*rim;
 alpha=.012+.31*rim+.04*edge+sheet*(.022+.053*back+.149*lamp);
`

// The three tanks use local coordinates. Coarse visibility is handled
// by the same doorway and frustum logic as all other halls.
export const windows=[
 [a.left,a.back,buildSpottedJellies],[a.x,a.d,buildFlowerHats],[a.right,a.back,buildCombJellies]
]
export function blooms(i,targets){
 const [x,d,build]=windows[i]
 return context=>{
  const {group,residents,motion}=context
  group.position.set(x,0,-d)
  build(context)
  suspensions(context,i===1)
  const hero=residents.find(r=>r.featuredBloom&&r.model===bloomAnimals[i])
  // The lens and the frustum may request this same pose in either order.
  // Keep a single update per tank at each simulation time.
  const callbacks=motion.splice(0)
  let last
  function pose(time){
   if(last===time)return
   last=time
   for(const move of callbacks)move(time)
  }
  motion.push(pose)
  targets.set(bloomAnimals[i],{
   info:hero,
   tracking:[[1.115,.51,.39],[1.01,.406,.389],[1.105,.25,.204]][i],
   still:[[1.115,.83,.72],[1.01,.52,.51],[1.105,.55,.486]][i],
   aim(time,out,still){
   if(still)return out.set(x,i===0?1.49:i===1?1.52:1.49,-d+(i===1?1.20:-.43))
   // Direct links, paused frames and photos may enter before the
   // first motion update of this tank. Bring it to the correct phase.
   pose(time)
   const o=hero.o
   out.set(0,i===0?-.37:0,0).multiply(o.scale).applyQuaternion(o.quaternion)
   return out.add(o.position).add(group.position)
  }})
 }
}

// Minute food particles in the circulating water. One draw per visible
// tank, seeded at construction and then advected entirely on the GPU.
export function suspensions({group,k,material},round,half=2.48,top=3.123){
 const count=round?1260:1780
 const position=new Float32Array(count*3),seed=new Float32Array(count*3)
 for(let j=0;j<count;j++){
  const angle=k.rnd()*PI*2,r=Math.sqrt(k.rnd())*1.386
  position.set([round?sin(angle)*r:k.roll(-half,half),k.roll(.702,round?3.63:top),
   round?cos(angle)*r:k.roll(-1.77,-.114)],3*j)
  seed.set([k.rnd(),k.rnd(),k.rnd()],3*j)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(position,3))
 g.setAttribute('tint',new T.BufferAttribute(seed,3))
 const m=material(`
  vec2 coord=gl_PointCoord-.5;
  float size=dot(coord,coord);
  float fade=1.-smoothstep(.39,.498,abs(L.y-2.)*.299);
  alpha=(.025+.208*pow(B.z,3.))*exp(-16.*size)*fade;
  col=mix(vec3(.361,.623,1.),vec3(.841,1.,.962),B.y);
 `,`
  float phase=6.2832*B.y+t*(.104+.123*B.z);
  p+=vec3(.094*sin(phase+L.y),.117*cos(phase+B.x),.089*cos(phase-L.x));
  float span=projectionMatrix[1][1]/max(.2,-(modelViewMatrix*vec4(p,1.)).z);
  gl_PointSize=clamp(1.19+(.69+.79*B.x)*span,1.25,7.3);
 `,{transparent:true,depthWrite:false,blending:T.AdditiveBlending,forceSinglePass:true})
 const haze=new T.Points(g,m)
 haze.renderOrder=3
 group.add(haze)
}
