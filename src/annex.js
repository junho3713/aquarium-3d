import {freshwater} from './freshwater.js'
import {reefPose} from './habitat-motion.js'
import * as T from 'three'
import {sign} from './placards.js'
import {buildKelp} from './kelp.js'
import {lagoon} from './lagoon.js'
import {rayPath} from './ray-camera.js'
import {buildTrench} from './spider-crabs.js'
import {buildPenguins} from './penguins.js'
import {arctic} from './arctic.js'
import {riverShell,riverHall,riverGlass} from './river-gallery.js'
import {otterShell,otterHall,otterGlass,otterDoor,otterHalf} from './otter-gallery.js'
import {otterCove} from './otter-cove.js'
import {tropicalCorals,islandPose} from './tropical-corals.js'
import {floodplain} from './floodplain.js'
import {galleries,exterior} from './galleries.js'
import {kit} from './landscapes.js'
import {moonJellies} from './moon-jellies.js'
import {bloomShell,bloomHall,blooms} from './bloom-gallery.js'
import {spiral as sp} from './spiral-route.js'
import {spiralHall,spiralShell} from './spiral-hall.js'
import {spiralTank} from './spiral-life.js'
import {bay,inBay,stream,reflect} from './meadow-route.js'
import {bayShell,bayHall} from './meadow-hall.js'
import {east as eastWing,eastStart,eastGate} from './east-route.js'
import {eastShell,eastHall} from './east-hall.js'
import {eastTank} from './east-tank.js'
import {streamTank} from './stream-tank.js'
import {brookClimate} from './brook-climate.js'
import {meadowTank} from './meadow-tank.js'
import {bloom,inBloom} from './bloom-route.js'
import {microHabitat} from './macro-reef.js'
import {PivotFeed} from './pivot-feed.js'
import {microGlass} from './micro-display.js'
import {shoreGlass,shoreX,shoreD} from './shore-cases.js'
import {shoreHabitat,visitors} from './sand-garden.js'
import {CuttleHunt} from './cuttle-hunt.js'
import {R,floorY} from './course.js'
import {entrance,extension,radius,centre as island,tankRadius} from './annex-route.js'

const {PI,sin,cos}=Math,a=entrance/R
const centre=island-extension
export const annexYaw=PI*.5-a
const origin=new T.Vector3(R*(1-cos(a)),floorY(entrance),-R*sin(a))
// Feed the actual roof footprints into the same height field as coral
// and rock. Subdivisions keep rotated rectangles tight in the raster.
export function reserveAnnex(seabed){
 function cover(width,start,end,top,x=0){
  const g=new T.PlaneGeometry(width,end-start,Math.ceil(width*3),Math.ceil((end-start)*3))
  g.rotateX(-PI/2).translate(x,top,-(start+end)/2)
  const cap=new T.Mesh(g)
  cap.position.copy(origin);cap.rotation.y=annexYaw
  seabed.add(cap)
  g.dispose()
 }
 cover(2*(radius+.15),2,extension+5.6,.96+radius+.19)
 cover(23.48,extension+4.16,extension+32.07,5.095)
 cover(12.6,extension+12.72,extension+25.15,6.35,17.44)
 cover(10.16,extension+5.87,extension+13.31,5.11,16.22)
 cover(19.3,extension+8.16,extension+29.74,7.66,32.31)
 cover(10.24,extension+24.8,extension+32.26,6.35,16.1)
 cover(3.94,extension+28.78,extension+32.18,4.07,26.825)
 cover(15.26,extension+31.61,extension+46.53,6.65,28.76)
 cover(15.35,extension+10.32,extension+27.58,6.66,-18.80)
 cover(3.92,extension+26.77,extension+31.72,4.08,otterDoor)
 cover(13.20,extension+31.02,extension+45.59,6.37,-18.40)
 cover(14.96,extension+43.64,extension+sp.end+.29,5.08,sp.centre)
 cover(stream.right-stream.left+.61,extension+stream.front-.26,extension+stream.end+.26,5.94,stream.x)
 cover(sp.left-stream.right+.42,extension+stream.axis-1.54,extension+stream.axis+1.54,3.71,(stream.right+sp.left)/2)
 cover(bay.right-bay.left+.61,extension+bay.front-.26,extension+bay.end+.26,5.94,bay.x)
 for(const a of eastWing)cover(a.span+.61,extension+bay.front-.26,extension+bay.glass+a.depth+.26,a.height+.51,a.x)
 cover(eastStart-eastGate+.49,extension+bay.axis-1.54,extension+bay.axis+1.54,3.71,(eastStart+eastGate)/2)
 cover(bay.left-sp.right+.42,extension+bay.axis-1.54,extension+bay.axis+1.54,3.71,(bay.left+sp.right)/2)
 cover(30.94,extension+32.12,extension+44.03,5.12,4.6)
 cover(35.02,extension+32.93,extension+36.17,4.06,4.6)
}

const interior=`
 float id=floor(U.x+.5);
 float h=L.y;
 vec2 fd=vec2(L.x,-L.z);
 float radius=length(fd-vec2(0.,13.4));
 float lamp=exp(-abs(radius-2.8)*.79);
 float g=fb(P.xz*3.+P.y);
 float rough=n((P.xy+P.z*vec2(.86,.53))*284.);
 float w=fb(P.xz*1.3+P.y+wave(P.xz*.6)*.57);
 vec3 pool=mix(vec3(.31,.136,.465),vec3(.067,.451,.448),smoothstep(-5.,5.,L.x));
 float side=smoothstep(3.,8.,abs(L.x))*(1.-smoothstep(4.2,6.8,abs(fd.y-13.4)));
 vec3 spill=pool*side+vec3(.066,.36,.51)*(lamp+.65*smoothstep(16.,21.,fd.y));
 if(L.x>7.61){
  float arctic=smoothstep(19.8,24.8,L.x);
  float beam=pow(sat(.48+.52*cos(fd.y*1.926)),4.);
  vec3 glow=mix(vec3(.128,.414,.301),vec3(.187,.465,.72),arctic);
  spill=glow*(.45+.37*w+.64*smoothstep(17.,24.,fd.y)+.76*smoothstep(24.,30.,L.x));
  spill+=mix(vec3(.432,.232,.084),vec3(.151,.364,.551),arctic)*beam;
  if(L.x>11.7&&L.x<20.7&&fd.y<17.){
   float trench=(1.-smoothstep(13.35,17.,fd.y))*(.53+.49*w);
   spill=mix(spill,vec3(.164,.274,.505),trench);
   spill+=vec3(.481,.207,.067)*exp(-abs(fd.y-13.46)*2.5);
  }
 }
 if(L.x< -7.61){
  float window=smoothstep(10.5,17.9,-L.x);
  float glints=sin(fd.y*2.7+w)*.5+.5;
  spill=mix(vec3(.326,.219,.101),vec3(.136,.371,.239),window);
  spill*=.56+.55*w+.42*glints;
  spill+=vec3(.53,.367,.124)*window*pow(glints,3.);
 }
 if(id==1.){
  vec2 tile=abs(fract(fd*vec2(.84,.84)+.5)-.5);
  float gap=min(tile.x,tile.y);
  float line=1.-smoothstep(.001,.004+fwidth(gap),gap);
  float spot=pow(max(0.,cos(fd.x*1.15)*cos(fd.y*1.23)),5.);
  vec3 floorCol=vec3(.066,.091,.122)*(.77+.56*g+.18*rough)+vec3(.065,.061,.054)*spot;
  floorCol+=spill*(.25+.53*w)*(.68+.37*g);
  // Short reflections on the stone beneath the two small windows.
  vec2 pane=vec2(abs(fd.x)-9.68,20.38-fd.y);
  float shine=exp(-.64*pane.x*pane.x-1.1*abs(pane.y));
  floorCol+=mix(vec3(.159,.315,.47),vec3(.103,.482,.343),step(0.,L.x))*shine*(.36+.46*w+.48*g);
  floorCol+=vec3(.016,.185,.226)*exp(-4.7*abs(radius-2.91));
  float rail=abs(abs(fd.x)-1.15);
  if(fd.y<5.95)floorCol+=vec3(.024,.127,.16)*exp(-rail*5.);
  col=floorCol*(1.-.54*line);
  if(fd.x>2.86&&fd.x<27.76){
   float guide=abs(abs(fd.y-18.95)-.89);
   vec3 edge=mix(vec3(.95,.664,.23),vec3(.32,.825,.99),smoothstep(17.,21.,fd.x));
   col+=edge*(.63*(1.-smoothstep(.016,.026+fwidth(guide),guide))+.137*exp(-guide*13.));
  }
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
  float u=abs(L.x)>8.?L.z:L.x;
  float ray=fb(vec2(u*.61+h*.258+.091*t,h*.112));
  float light=pow(sat(ray+.074),3.)*(.28+.76*smoothstep(.55,4.,h));
  col=B*(.26+.59*smoothstep(.62,4.2,h)+.84*light+.22*w);
  col+=vec3(.03,.061,.079)*light;
  // Low shelves fade into a second blue ridge on the far lagoon wall.
  float ridge=.72+.61*sin(.918*u+.36)+.39*sin(2.21*u)+.21*rough;
  float bank=.29+.52*abs(sin(1.2*u))+.19*g+.12*rough;
  float shore=1.-smoothstep(1.02+ridge,1.14+ridge,h);
  col=mix(col,vec3(.039,.309,.364)*(.48+.32*w+.24*light),.52*shore);
  col*=.69+.31*smoothstep(bank,bank+.126,h);
 }else if(id==11.){
  // Violet downlight between soft blue pools in a dark kreisel.
  vec2 q=vec2(-L.z+.178*h,h);
  float shimmer=fb(q*vec2(1.62,.19)+vec2(.046*t,0.));
  float glow=pow(.5+.5*cos(1.58*q.x-2.71),2.2);
  float wash=smoothstep(.15,4.,h)*(.43+.57*glow);
  col=B*(.34+.72*wash)+vec3(.049,.259,.524)*wash*shimmer;
  col+=vec3(.074,.066,.106)*glow*shimmer;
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
 }else if(id==10.){
  float oxide=fb(L.xy*1.66+L.z);
  float ca=caustic(P,1.8);
  col=B*(.52+.38*oxide+.23*rough+.39*top+.3*ca);
  col+=vec3(.084,.245,.267)*smoothstep(.58,.87,w)*(.25+ca);
  col=mix(col,water(rd)+rays(rd,26.),smoothstep(3.,24.,d));
 }else if(id==6.){
  // Ribbed ceiling, timber soffits and diffused cyan pools.
  col=B*(.64+.5*g)+spill*(.11+.18*w);
  col+=vec3(.05,.09,.111)*exp(-abs(radius-3.18)*4.);
  if(L.x< -12.2&&fd.y>26.95&&h<.03&&norm.y>.7){
   float grain=fb(fd*vec2(61.,2.1)+2.13*g);
   float daylight=smoothstep(29.,36.6,fd.y);
   col=B*(.59+.68*grain+.19*rough+.22*daylight);
   col+=vec3(.156,.216,.241)*daylight*(.29+.68*w);
  }
 }
`
const acrylic=`
 float rim=pow(sat(1.+dot(rd,norm)),2.4);
 vec3 refl=reflect(rd,norm);
 float band=pow(sat(1.-abs(.61-refl.y)*16.),5.);
 float streak=fb(P.xz*1.6+P.y*.51+vec2(.044*t,.013*t));
 col=B*(.81+.26*streak)+vec3(.69,.785,.88)*band;
 alpha=.082+.274*rim+.101*band+.062*streak;
`

// The island and the east window share one opaque draw. Partition the
// original index once so the island can be drawn alone at the gate.
function islandPrefix({index,attributes}){
 const source=index.array.slice()
 let count=0,write=0
 for(const east of [false,true]){
  for(let i=0;i<source.length;i+=3){
   if((attributes.position.getX(source[i])>4)!==east)continue
   index.array[write++]=source[i]
   index.array[write++]=source[i+1]
   index.array[write++]=source[i+2]
  }
  if(!east)count=write
 }
 return count
}

// The synchronous builder is also used by the geometry and walk tests.
// Browsers give the UI a turn between the same batches of exhibits.
export function buildAnnex(context){
 const sequence=annexStages(context)
 let state
 do state=sequence.next()
 while(!state.done)
 return state.value
}
export function* annexStages({grid,material,school,clown,ray,anemone,turtle,blacktip,mosa,behaviorSeed=0,clocks={time:{value:0},night:{value:0},picking:{value:0}}}){
 const riverLife=freshwater(9373+behaviorSeed),pondLife=freshwater(15423+behaviorSeed)
 const root=new T.Group(),scene=new T.Group()
 root.position.copy(origin);root.rotation.y=annexYaw
 scene.position.z=-extension;root.add(scene)
 const mesh=(g,m)=>{const o=new T.Mesh(g,m);scene.add(o);return o}
 const k=kit({mesh,grid,material},null,8859)
 const {V,add,box,rod,blob,roll,flush}=k
 const ink=[.059,.087,.116],metal=[.213,.294,.351],light=[.469,.901,1],brass=[.657,.461,.226]
 const aqua=[.163,.878,.818],violet=[.698,.537,1]
 const panel=(x,y,d,w,h,l,c=ink,id=2)=>box(x,y,-d,w,h,l,c,id)
 const ring=(y,r,height,color,id=2)=>add(new T.CylinderGeometry(r,r,height,96,1,true).translate(0,y,-centre),color,id)
 const slab=(y,r,height,color,id=2)=>add(new T.CylinderGeometry(r,r,height,96).translate(0,y,-centre),color,id)
 const skin=material(interior)
 // Both the shell and the exhibits sit at their actual world positions.
 // Seen through neighbouring ring panes, the gallery is an enclosed
 // structure on the seabed, joined to the last rib of the glass walkway.
 const hull=new T.Group()
 hull.position.z=-extension;root.add(hull)
 const seaSteel=[.105,.233,.279],lip=[.238,.409,.451]
 const outer=(x,y,d,w,h,l,c=seaSteel)=>panel(x,y,d,w,h,l,c,10)
 outer(0,-2.79,18.23,22.96,5.52,27.59)
 outer(0,4.88,18.23,23.09,.39,27.72)
 outer(0,2.32,31.87,22.96,4.85,.29)
 for(const side of [-1,1]){
  outer(side*11.36,2.32,10.92,.29,4.85,12.97)
  outer(side*11.36,2.32,26.19,.29,4.85,11.39)
  outer(side*11.36,4.17,18.95,.29,1.16,3.1)
  outer(side*(11.5+radius)/2,2.32,4.92,11.5-radius,4.85,1.03)
  outer(side*4.925,2.23,5.48,5.93,4.46,.23,ink)
  for(let i=0;i<6;i++){
   const x=side*(2.17+i*1.82)
   outer(x,1.12,4.38,.226,7.44,.25,lip)
   outer(x,1.12,4.23,.069,7.44,.061,metal)
  }
  for(let j=0;j<9;j++)if(j!==4)outer(side*11.565,1.04,5.04+3.2*j,.21,7.55,.26,lip)
  for(const h of [-.19,.23,3.76,4.47])outer(side*6.74,h,4.32,9.5,.132,.22,lip)
  panel(side*4.88,.136,5.616,5.89,.031,.021,light,3)
 }
 // The entry tunnel meets an arched opening, without a rectangular
 // panel or a painted view covering the main tank.
 for(const depth of [4.38,5.598]){
  add(grid(64,1,(u,v)=>{
   const a=u*PI,height=.96+radius*sin(a)
   return V(radius*cos(a),height+v*(4.73-height),-depth)
  }),depth<5?seaSteel:ink,depth<5?10:2)
 }
 outer(0,4.38,4.31,4.06,.25,.23,lip)
 add(grid(64,12,(u,v)=>V(radius*cos(u*PI),.96+radius*sin(u*PI),-4.32-v*1.29)),metal,4)
 for(const side of [-1,1]){
  panel(side*(radius-.075),.45,5.04,.167,.93,1.17)
  panel(side*(radius-.075),.93,5.04,.17,.046,1.17,metal,4)
 }
 for(const d of [4.32,5.61])add(grid(64,10,(u,v)=>{
  const r=radius+.088*cos(2*PI*v)
  return V(r*cos(u*PI),.96+r*sin(u*PI),-d+.087*sin(2*PI*v))
 }),lip,4)
 // A suspended wayfinding blade leaves the junction open at eye height.
 const blade=5.45-extension
 panel(0,2.472,blade,1.68,.345,.069,ink)
 for(const side of [-1,1])rod(V(side*.61,2.56,-blade),V(side*.61,2.836,-blade),.014,metal,4)
 sign(hull,0,2.472,blade-.039,1.65,.32,'02  열대 바다관  ↑','T R O P I C A L   S E A S','#96edda')
 sign(hull,0,2.472,blade+.039,1.65,.32,'01  해저 터널  ↑','M A I N   L O O P','#96edda',PI)
 sign(hull,0,3.835,4.35,2.55,.504,'02  열대 바다관','T R O P I C A L    S E A S','#80dce1')
 sign(hull,0,3.348,5.627,2.62,.53,'01  해저 터널  ↑','M A I N    L O O P','#90e8f8',PI)
 exterior(outer,lip)
 riverShell(outer,lip)
 otterShell(outer,lip)
 bloomShell(outer,lip)
 spiralShell(outer,lip)
 bayShell(outer,lip)
 bayShell(outer,lip,true)
 eastShell(outer)
 hull.add(flush(null,false,skin))

 // A racetrack around a circular reef. The back and sides are glazed
 // into three separate habitats, with all four bases below the sightline.
 panel(0,-.082,13.3,16.18,.164,15.42,ink,1)
 panel(0,4.57,13.28,16.3,.22,15.6,[.061,.084,.106],6)
 for(let i=-15;i<=15;i++)panel(.505*i,4.382,13.31,.122,.145,15.42,[.112,.127,.139],6)
 for(const side of [-1,1]){
  const tint=side<0?violet:aqua
  // The reef ends at the actual opening, including the back pane.
  const mid=11.49,span=11.82
  panel(side*7.946,.269,mid,.42,.538,span)
  panel(side*7.7,.19,mid,.07,.033,span,tint,3)
  panel(side*7.914,.544,mid,.49,.091,span,metal,4)
  panel(side*7.886,4.076,mid,.49,.85,span)
  panel(side*7.6,3.677,mid,.08,.04,span,tint,3)
  panel(side*7.91,2.2,6.32,.46,4.4,1.63)
  panel(side*7.91,2.2,17.31,.46,4.4,.23)
  for(const depth of side<0?[7.07,17.18]:[7.07,10.47,13.85,17.18]){
   panel(side*7.904,2.1,depth,.209,3.32,.081,metal,4)
   panel(side*7.775,2.1,depth,.052,3.32,.023,ink)
  }
  panel(side*11.1,2.2,mid,.2,4.7,span,side<0?[.073,.045,.241]:[.009,.359,.529],side<0?11:5)
  panel(side*9.54,.303,mid,3.29,.22,span,ink)
  panel(side*9.54,3.889,mid,3.29,.22,span,side<0?[.412,.281,.973]:[.108,.716,.857],8)
  for(const depth of [5.87,17.28])panel(side*9.53,2.21,depth,3.25,4.4,.2)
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
  sign(scene,side*7.61,4.012,12.14,2.68,.566,label,en,tint,-side*PI/2)
  sign(scene,side*4.94,3.259,5.63,2.78,.622,'해저 터널  '+(side>0?'→':'←'),'O C E A N    T U N N E L','#8be1f1',PI)
 }
 sign(scene,0,4.04,20.673,2.85,.627,'가오리관','E A G L E   R A Y    L A G O O N','#8edfff')
 sign(scene,0,3.952,16.22,2.4,.496,'해저 터널','T U N N E L    ↙    ↘','#81e4e4',PI)
 galleries({k,panel,scene,sign,metal,ink,light})
 riverHall({k,panel,scene,sign,metal,ink,light})
 otterHall({k,panel,scene,sign,metal,ink,light})
 flush(null,false,skin)
 const lanternRoom=bloomHall({k,material,scene,sign})
 const spiralRoom=spiralHall({k,material,scene,sign,growth:clocks.growth})
 // The later halls already switch their signs with their own architecture.
 // Cache bounds for the free-standing signs in the shared hall instead.
 const placards=scene.children.filter(o=>o.material?.map?.isCanvasTexture).map(o=>{
  o.updateMatrix()
  const box=new T.Box3().setFromBufferAttribute(o.geometry.attributes.position)
   .applyMatrix4(o.matrix).translate(scene.position)
  const face=o.geometry.type==='PlaneGeometry'?
   new T.Plane().setFromNormalAndCoplanarPoint(V(0,0,1).applyQuaternion(o.quaternion),box.getCenter(V())):null
  return {o,box,face}
 })
 const streamRoom=bayHall({k,material,scene,sign},true)
 const meadowRoom=bayHall({k,material,scene,sign})
 const eastRooms=eastHall({k,material,scene,sign})

 const tropical=new T.Group()
 scene.add(tropical)
 // Compile each tank independently. A single room can have several
 // windows with quite different materials, e.g. kelp and spider crabs.
 const exhibits=[[2,tropical]]
 const corals=tropicalCorals({k,material,centre})
 tropical.add(corals)
 const reef=corals.geometry,islandCount=islandPrefix(reef)
 const residents=[],lagoonMoves=[],islandMoves=[]
 function animal(model,size,x,y,d){
  const [g,m]=model,o=mesh(g,m)
  if(!g.boundingBox)g.computeBoundingBox()
  const span=g.boundingBox.getSize(V())
  o.scale.setScalar(model===ray||model===anemone?size:size/span.x)
  if(model===ray)o.userData.spine=new T.Vector4()
  o.position.set(x,y,-d)
  residents.push({o,model,length:model===ray?size*span.z:model===anemone?span.x*size:size})
  return o
 }
 const discs=Array.from({length:3},()=>new T.Vector4())
 const lagoonBed=lagoon({k,material,animal,school,motion:lagoonMoves,discs})
 tropical.add(lagoonBed)
 const lagoonLife=residents.map(info=>info.o),islandStart=residents.length
 for(let j=0;j<3;j++){
  const angle=2*PI*j/3+.32
  animal(anemone,1.57,1.48*cos(angle),1.105,centre+1.48*sin(angle))
 }
 const reefFish=[clown,school[0],school[1],school[4],school[5]]
 for(let i=0;i<16;i++){
  const o=animal(reefFish[i%5],roll(.273,.468),0,0,0)
  islandMoves.push(t=>islandPose(o,t,i,centre))
 }
 const islandLife=residents.slice(islandStart).map(info=>info.o)
 const eastFish=[],eastMoves=[],moonMoves=[]
 for(let i=0;i<21;i++){
  const o=animal(reefFish[(i+2)%5],roll(.29,.555),0,0,0)
  eastFish.push(o)
  eastMoves.push(t=>reefPose(o,t,i))
 }
 for(let i=0;i<3;i++){
  const o=animal(ray,.86+.104*i,0,0,0)
  lagoonLife.push(o)
  residents[residents.length-1].lagoonIndex=i
  lagoonMoves.push(t=>{
   const yaw=rayPath(t,i,o.position,o)
   discs[i].set(o.position.x,o.position.z,yaw,1/o.scale.x)
  })
 }
 const moonStart=residents.length
 moonJellies({k,material,mesh,residents,motion:moonMoves})
 const moons=residents.slice(moonStart).map(info=>info.o)
 for(const {o} of residents)tropical.add(o)
 for(const side of [-1,1]){
  add(new T.PlaneGeometry(10.17,3.17).rotateY(-side*PI/2).translate(side*7.86,2.12,-12.12),side<0?violet:aqua,7)
 }
 add(new T.PlaneGeometry(15.83,3.17).translate(0,2.096,-20.81),light,7)
 ring(2.08,tankRadius,2.99,light,7)
 add(new T.PlaneGeometry(8.85,5.49).translate(16.22,2.935,-24.45),[.302,.72,.64],7)
 add(new T.PlaneGeometry(8.85,4.2).rotateY(PI).translate(16.225,2.3,-13.35),[.176,.322,.491],7)
 add(new T.PlaneGeometry(20,6.88).rotateY(-PI/2).translate(30.25,3.63,-18.95),[.56,.807,.959],7)
 add(new T.PlaneGeometry(14.12,5.69).translate(28.76,3.01,-37.25),[.423,.898,.852],7)
 riverGlass(k)
 otterGlass(k)
 microGlass(k)
 shoreGlass(k)
 const window=flush(null,false,material(acrylic,'',{transparent:true,depthWrite:false,forceSinglePass:true}))
 window.renderOrder=4

 // The shell, doors and panes can share a view across many galleries.
 // Prepare their materials separately from the much heavier live tanks.
 const architecture=new T.Group(),prepared=new Set()
 for(const child of scene.children)if(child!==tropical)child.traverse(o=>{
  if(!o.material||prepared.has(o.material))return
  prepared.add(o.material)
  architecture.add(o.clone(false))
 })

 // Keep each large habitat in a separate group. Narrow doorways let us
 // skip both animation and rendering for animals behind opaque walls.
 for(const info of residents)info.room=2
 const otterClock={offset:0},diveClock={offset:0}
 // Keep the upper lens in tank coordinates. It can draw one habitat
 // directly without moving the visitor or looking through the ceiling.
 const decks=new Map()
 function deck(room,key,label,group,bounds,advance){
  if(!decks.has(room))decks.set(room,[])
  const [lo,hi]=bounds
  // The local +z face is open except for the side galleries and
  // the trench across the aisle from the kelp forest.
  const front=key==='trench'?PI:room===4||key==='reef-hall'?-PI/2:key==='jelly-hall'?PI/2:0
  decks.get(room).push({room,key,label,group,advance:time=>advance(time,key),front,bottom:Math.max(0,lo.y),
   x:(lo.x+hi.x)/2,z:(lo.z+hi.z)/2,width:hi.x-lo.x,depth:hi.z-lo.z,top:hi.y})
 }
 // Both lenses set all four windows before drawing or picking. The paths
 // take absolute time, so a window returning to view (even on pause or
 // after a photo seek) goes straight to the correct pose and shadows.
 function showTropical(time,island,rays,east,moon){
  lagoonBed.visible=rays
  for(const o of lagoonLife)o.visible=rays
  for(const o of islandLife)o.visible=island
  for(const o of moons)o.visible=moon
  for(const o of eastFish)o.visible=east
  // The island is the prefix of the same index buffer as the east reef.
  corals.visible=island||east
  reef.setDrawRange(island?0:islandCount,east?Infinity:island?islandCount:0)
  if(rays)for(const move of lagoonMoves)move(time)
  if(island)for(const move of islandMoves)move(time)
  if(east)for(const move of eastMoves)move(time)
  if(moon)for(const move of moonMoves)move(time)
 }
 function upperReef(time,key){
  tropical.visible=true
  showTropical(time,key==='gallery',key==='lagoon-hall',key==='reef-hall',key==='jelly-hall')
 }
 deck(2,'gallery','산호섬',tropical,[V(-2.62,0,-centre-2.62),V(2.62,4.28,-centre+2.62)],upperReef)
 deck(2,'lagoon-hall','가오리 수조',tropical,[V(-7.87,0,-31.55),V(7.87,4.3,-20.86)],upperReef)
 deck(2,'jelly-hall','보름달물해파리',tropical,[V(-11.25,0,-17.2),V(-7.9,4.3,-7.1)],upperReef)
 deck(2,'reef-hall','열대어 수조',tropical,[V(7.9,0,-17.2),V(11.25,4.3,-7.1)],upperReef)
 let visibleRooms=0
 const riverClock={offset:0}
 const localEye=V()
 function habitat(room,build,seed,bounds,key=String(room),label=''){
  const group=new T.Group(),moves=[]
  scene.add(group)
  exhibits.push([room,group])
  const k=kit({grid,material,mesh(g,m){const o=new T.Mesh(g,m);group.add(o);return o}},null,seed)
  const spawn=(...args)=>{
   const o=animal(...args)
   if(args[0]===turtle){
    const {vertexShader,fragmentShader,side,uniforms,defines}=o.material
    o.material=new T.ShaderMaterial({vertexShader,fragmentShader,side,defines:{...defines,KELP_FOREST:1},
     uniforms:{...uniforms,stroke:{value:V()},pickKey:{value:0}}})
   }
   group.add(o)
   return o
  }
  const start=residents.length
  const life=room===7?riverLife:room===19?pondLife:null
  const context={group,k,material,life,animal:spawn,school,turtle,motion:moves,residents,annexYaw,otterClock,diveClock}
  build(context)
  if(life){
   life.bind(residents.slice(start))
   const pond=room===19
   moves.unshift(time=>{
    const d=-localEye.z-extension
    if(pond)life.update(time,localEye.x-group.position.x,-group.position.z-d,targets.get('koi').leap.offset)
    else life.update(time,d+group.position.z,localEye.x-group.position.x)
   })
  }
  for(let i=start;i<residents.length;i++)residents[i].room=room
  // Both the overhead lens and the walkway see the same visiting fish.
  function animate(time){
   if(room===7)time+=riverClock.offset
   for(const move of moves)move(time)
  }
  deck(room,key,label,group,context.deckBounds??bounds,time=>{
   group.visible=true
   animate(time)
  })
  // Two translated exhibits can share the same local bounds.
  const box=new T.Box3().set(...bounds)
  group.updateWorldMatrix(true,false);box.applyMatrix4(group.matrixWorld)
  return (frustum,time,possible)=>{
   group.visible=possible&&frustum.intersectsBox(box)
   if(group.visible){
    visibleRooms|=1<<room
    animate(time)
   }
  }
 }
 yield '다시마 숲과 거미게 수조를 준비하고 있어요'
 const forest=habitat(3,buildKelp,2174,[V(11.68,-.2,-31.76),V(20.76,5.94,-24.36)],'kelp','해중림')
 const trench=habitat(3,buildTrench,8261,[V(11.71,-.2,-13.36),V(20.73,4.62,-6.5)],'trench','일본거미게')
 yield '펭귄과 물범이 사는 해안을 만들고 있어요'
 const polar=habitat(4,buildPenguins,3691,[V(30.17,-.2,-29),V(41.3,7.2,-8.9)])
 const fjord=habitat(5,arctic,9113,[V(21.68,-.2,-46.02),V(35.87,6.14,-37.21)])
 yield '아마존 침수림과 해달 만을 준비하고 있어요'
 const river=habitat(7,floodplain,4822,[V(-8.02,-.12,-8.04),V(8.02,6.14,.07)])
 const cove=habitat(8,otterCove,4119,[V(-6.03,-.12,-8.51),V(6.03,5.85,.04)])
 yield '해파리관과 나선의 바다를 준비하고 있어요'
 const targets=new Map()
 const jellyWindows=[0,1,2].map(i=>habitat(9,blooms(i,targets),81834+i,
  i===1?[V(-1.56,.499,-1.56),V(1.56,3.81,1.56)]:[V(-2.63,.549,-1.93),V(2.63,3.34,.031)],['spotted-pool','flower-pool','comb-pool'][i],
  ['라군해파리','꽃모자해파리','빗해파리'][i]))
 const spiralCases=[0,1].map(i=>habitat(10,spiralTank(i,targets,clocks),44237+i,
  [V(-2.24,.576,-2.168),V(2.24,3.174,.036)],i?'ammonite-pool':'nautilus-pool',i?'암모나이트':'앵무조개'))
 yield '듀공이 헤엄칠 해초 초원을 만들고 있어요'
 const meadowClock={offset:0,detail:false}
 const meadow=habitat(11,meadowTank(targets,meadowClock),18865,[V(-8.25,0,-8.55),V(8.25,5.39,.015)])
 yield '계곡의 숲에 물길을 내고 있어요'
 const climate=brookClimate(()=>performance.now()*.001)
 const brook=habitat(12,streamTank(targets,clocks.night,behaviorSeed,localEye,extension,climate),14401,[V(-8.25,0,-8.55),V(8.25,5.39,.015)])
 const pelagic={marineHide:mosa[1].uniforms.dermis,'island-turtle':turtle,'reef-pup':blacktip}
 const displayFor=a=>habitat(a.room,eastTank(a,targets,pelagic),1737+a.room,
  [V(-a.span/2,0,-a.depth),V(a.span/2,a.height,.03)])
 yield '맹그로브와 산호섬의 물가를 만들고 있어요'
 const displays=eastWing.slice(0,2).map(displayFor)
 yield '백악기 바다와 북극을 지나 연못으로 이어지는 길을 열고 있어요'
 displays.push(...eastWing.slice(2).map(displayFor))
 const bayDoors=[sp.right,bay.left,sp.left,stream.right,eastGate,eastStart].map(x=>new T.Box3(
  V(x-.3,-.08,-extension-bay.axis-bay.half-.12),
  V(x+.3,bay.head+.13,-extension-bay.axis+bay.half+.12)))
 const eastPanes=eastWing.map(({west,east,height})=>new T.Box3(
  V(west+.13,.07,-extension-bay.glass-.13),V(east-.13,height-.67,-extension-bay.glass+.13)))
 const display=[V(-1.265,-.02,-1.08),V(1.265,1.22,.01)]
 const pivotFeed=new PivotFeed()
 const seagrass=habitat(2,microHabitat(1,pivotFeed),147912,display,'seahorse','해마의 숲')
 const sponges=habitat(2,microHabitat(-1),34607,display,'nudibranch','갯민숭달팽이')
 const arrivals=visitors(),cuttleHunt=new CuttleHunt()
 const cuttle=habitat(3,shoreHabitat('cuttlefish',cuttleHunt),881163,display,'cuttlefish','넓적갑오징어')
 const garden=habitat(3,shoreHabitat('garden-eel',arrivals.level),59861,display,'garden-eel','가든일 정원')
 // Test doors in building space. Expanding a rotated doorway into a
 // world AABB used to put the tunnel entrance in front of a visitor
 // already facing into the tropical gallery.
 root.updateMatrixWorld()
 const inverse=root.matrixWorld.clone().invert(),normal=new T.Matrix3().getNormalMatrix(inverse)
 const localView=new T.Frustum()
 const opening=new T.Box3(V(-radius-.05,-.08,-extension-5.72),V(radius+.05,3.06,-extension-4.28))
 const outerArch=new T.Box3(V(-radius-.06,-.09,-extension-4.56),V(radius+.06,3.12,-extension-4.27))
 const iceDoor=new T.Box3(V(25.1,-.08,-extension-32.18),V(28.54,3.63,-extension-28.68))
 const coastDoor=new T.Box3(V(otterDoor-otterHalf-.13,-.08,-extension-31.68),V(otterDoor+otterHalf+.13,3.64,-extension-26.74))
 const northDoor=x=>new T.Box3(V(x-.24,-.08,-extension-bloom.axis-bloom.half-.1),
  V(x+.24,3.48,-extension-bloom.axis+bloom.half+.1))
 const passageEnd=(x,d)=>new T.Box3(V(x-sp.half-.12,-.08,-extension-d-.12),
  V(x+sp.half+.12,sp.head+.14,-extension-d+.12))
 const passages=sp.doors.map(x=>[passageEnd(x,sp.front),passageEnd(x,bloom.back)])
 const toCove=northDoor(bloom.doorWest),toFjord=northDoor(bloom.doorEast)
 // Keep extra clearance around the jambs and a short overlap for a
 // camera passing through a doorway, even at the edge of its frustum.
 const axis=extension+18.95,half=1.64,pad=.23
 const door=x=>new T.Box3(V(x-pad,-.08,-axis-half),V(x+pad,4,-axis+half))
 const corridors=[[-11.7,-7.73],[7.73,11.7],[20.76,23.28]].map(([a,b])=>({a,b,left:door(a),right:door(b)}))
 const [riverPass,kelpPass,polarPass]=corridors
 // A line from the corridor to the far corner of the glass is the last
 // one to clear the back jamb. Use the same test for the mirrored room.
 function bayPane(x,d){
  return x>=bay.left-.2||(bay.left-x)*(bay.glass-.04-d)<=(bay.right-x)*(bay.axis+bay.half+.14-d)
 }
 // Allow for the glass lip, moving fins and the edges of the reef. These
 // boxes live in root space, including the offset of the gallery floor.
 const rim=tankRadius+.22
 const islandBox=new T.Box3(V(-rim,-.08,-extension-centre-rim),V(rim,4.4,-extension-centre+rim))
 const lagoonBox=new T.Box3(V(-8.1,-.08,-extension-31.67),V(8.1,4.4,-extension-20.6))
 // Project the jambs and the top of the arch to the bounds of each
 // object. Use the more generous end of the box on each axis so a
 // grazing ray still sees the entire sign or tank as it comes into view.
 function throughArch(p,box){
  const gate=extension+5.48,d=p.z+gate
  const near=-box.max.z-gate,far=-box.min.z-gate
  if(d<.2||near<0)return true
  const jamb=radius+.18,top=3.1
  return (box.min.x-jamb)*d<=(jamb-p.x)*(p.x>jamb?near:far)&&
         (-box.max.x-jamb)*d<=(jamb+p.x)*(p.x< -jamb?near:far)&&
         (box.min.y-top)*d<=(top-p.y)*(p.y>top?near:far)
 }
 function sidePane(side){
  const box=new T.Box3(V(side>0?7.55:-11.31,0,-extension-17.78),
   V(side>0?11.31:-7.55,4.52,-extension-5.63))
  return (p,view)=>{
   // Looking in from the ring, even the ray grazing the jamb must
   // reach this side of the room before hitting the end of the tank.
   const jamb=radius+.18,d=extension+5.48+p.z
   return (d<.2||(jamb-side*p.x)*(17.78-5.48)>=(7.55-jamb)*d)&&view.intersectsBox(box)
  }
 }
 const seeMoon=sidePane(-1),seeReef=sidePane(1)
 function prepare(eye,frustum,time){
  visibleRooms=0
  const p=localEye.copy(eye.position).applyMatrix4(inverse)
  const view=frustum.planes?localView.copy(frustum):frustum
  if(view===localView)for(const plane of view.planes)plane.applyMatrix4(inverse,normal)
  const atBay=inBay(p.x,-p.z-extension,sp.right)
  const atBrook=inBay(reflect(p.x),-p.z-extension,sp.right)
  const atBloom=atBay||atBrook||inBloom(p.x,-p.z-extension)
  const atFjord=!atBloom&&-p.z>extension+28.91&&p.x>21.68
  const atCoast=!atBloom&&-p.z>=extension+26.95&&p.x< -12.3
  const inRiver=p.x< -7.44&&p.x> -17.8&&-p.z>extension+10.95&&-p.z<extension+26.95
  const indoors=atBloom||atFjord||atCoast||inRiver||(-p.z>extension+5.38&&p.x>=-8&&p.x<30.24)
  // Only the exterior shell remains at long range. Its fog reaches full
  // strength at 24 m. Keep another 16 m of clearance for oblique views
  // through the outer glass and a short overlap on the return journey.
  const nearby=indoors||opening.distanceToPoint(p)<(scene.visible?44:40)
  const sightline=nearby&&view.intersectsBox(opening)
  scene.visible=indoors||sightline
  if(scene.visible){
   // Three uploads the canvas before the GPU rejects a back face or
   // a sign behind a wall. Leave those prints cold until they can show.
   for(const {o,box,face} of placards)
    o.visible=(!face||face.distanceToPoint(p)>-.02)&&(indoors||throughArch(p,box))
   let west=-Infinity,east=Infinity
   const lateral=Math.abs(p.z+axis)
   // The ring and the seal hall approach from the ends of the building.
   if(indoors&&!atFjord)for(const {a,b,left,right} of corridors){
    // A single ray has to fit through both ends. At the eye's x,
    // the diagonals across the jambs bound the widest possible cone.
    // Inside a corridor only the remaining door has to be in view.
    if(p.x<a-pad||p.x>b+pad){
     if(lateral*(b-a)<=half*Math.abs(2*p.x-a-b)&&view.intersectsBox(left)&&view.intersectsBox(right))continue
     if(p.x<a)east=Math.min(east,a)
     else west=Math.max(west,b)
    }else{
     if(p.x>a+pad&&!view.intersectsBox(left))west=Math.max(west,a)
     if(p.x<b-pad&&!view.intersectsBox(right))east=Math.min(east,b)
    }
   }
   const coastOpen=view.intersectsBox(coastDoor)
   // From the sponge aisle the most permissive ray runs to the west
   // corner of the otter entrance. It must clear the end of this wall.
   const pastCorner=p.x<=riverPass.a||
    (p.x-riverPass.a)*(p.z-coastDoor.max.z)<=(p.x-coastDoor.min.x)*(p.z+axis+half)
   const depth=-p.z-extension
   const beyond=depth>sp.front+.12
   // The diagonals through the two ends of a spiral passage cannot
   // reach either side exit of the jelly hall from behind its far end.
   const westDoor=!beyond&&view.intersectsBox(toCove),eastDoor=!beyond&&view.intersectsBox(toFjord)
   // From a recessed east window the nearest side wall can hide the
   // entire aisle, even when the frustum reaches the far doors. Check
   // the line from the eye to the opposite edge of the exit at that wall.
   let westOpen=true
   if(atBay&&p.x>eastStart&&depth>bay.axis+bay.half+.16){
    const room=eastWing.find(a=>p.x<a.east)
    if(room)westOpen=(depth-bay.axis-bay.half-.16)*(p.x-eastGate)<=
     (depth-bay.axis+bay.half+.16)*(p.x-room.west+.24)
   }
   const westPass=p.x<=sp.right||westOpen&&view.intersectsBox(bayDoors[0])
   const eastPass=p.x>=bay.left||view.intersectsBox(bayDoors[1])
   const brookPass=p.x>=sp.left||view.intersectsBox(bayDoors[2])
   const fromSides=(!atBay||westPass)&&(!atBrook||brookPass)
   // A wide lens at the jelly windows can intersect both portals without
   // seeing the tanks beyond. Clip horizontal ray slopes against both
   // ends of each passage. Leave the full range while crossing a jamb.
   const inPassage=depth>bloom.back-.2
   let through=false,lo=Infinity,hi=-Infinity
   if(atBloom&&fromSides)for(let i=0;i<passages.length;i++){
    const [a,b]=passages[i]
    if(!view.intersectsBox(a)||!view.intersectsBox(b))continue
    if(inPassage){through=true;break}
    const x=sp.doors[i]-p.x,r=sp.half+.18
    const d0=bloom.back-depth,d1=sp.front-depth
    const left=Math.max((x-r)/d0,(x-r)/d1),right=Math.min((x+r)/d0,(x+r)/d1)
    if(left>right)continue
    through=true
    lo=Math.min(lo,left)
    hi=Math.max(hi,right)
   }
   const northView=atBloom&&fromSides&&(!beyond||through)||atCoast&&westDoor||atFjord&&eastDoor
   const spiralView=atBloom&&fromSides&&(inPassage||through)
   const start=bay.axis-bay.half-.16-depth,end=bay.axis+bay.half+.16-depth
   const westReach=inPassage||p.x+lo*(lo<0?end:start)<=sp.left+.31
   const eastReach=inPassage||p.x+hi*(hi>0?end:start)>=sp.right-.31
   const seesBrook=atBrook||spiralView&&westReach&&view.intersectsBox(bayDoors[2])
   for(const object of streamRoom)object.visible=seesBrook
   brook(frustum,time,seesBrook&&bayPane(reflect(p.x),depth)&&(p.x<=stream.right||view.intersectsBox(bayDoors[3])))
   const inEast=atBay&&p.x>eastGate-.26
   const atLink=atBay&&(!inEast||p.x<eastStart+.31||westOpen&&view.intersectsBox(bayDoors[4]))||spiralView&&eastReach&&view.intersectsBox(bayDoors[0])
   const eastVisible=inEast||atLink&&view.intersectsBox(bayDoors[4])
   for(const object of eastRooms)object.visible=eastVisible
   for(let i=0;i<displays.length;i++){
    // A ray to the far edge of the window has to clear the last jamb.
    const {x,span:eastSpan}=eastWing[i]
    const gap=Math.abs(p.x-x)-eastSpan*.5
    const clear=gap<.19||gap*(bay.glass-.12-depth)<=(gap+eastSpan)*(bay.axis+bay.half+.15-depth)
    displays[i](frustum,time,eastVisible&&clear&&view.intersectsBox(eastPanes[i])&&
     (inEast||view.intersectsBox(bayDoors[5])))
   }
   for(const object of meadowRoom)object.visible=atLink
   meadowClock.detail=atBay&&(eye.zoom>1.26||-p.z-extension>bay.glass-4.1)
   meadow(frustum,time,atLink&&eastPass&&bayPane(p.x,depth))
   for(const object of spiralRoom)object.visible=spiralView
   for(let i=0;i<spiralCases.length;i++){
    const dx=sp.windows[i]-p.x,dist=sp.back-depth
    const clear=inPassage||(lo*dist<=dx+2.53&&hi*dist>=dx-2.53)
    spiralCases[i](frustum,time,spiralView&&clear)
   }
   for(const window of jellyWindows)window(frustum,time,northView)
   // The wall and glass also form the backdrop of each door when
   // looking through an adjoining passage.
   for(const object of lanternRoom)object.visible=fromSides&&(atBloom||atCoast||atFjord||inRiver||p.x>23&&indoors)
   cove(frustum,time,atCoast||inRiver&&pastCorner&&coastOpen||atBloom&&!atBrook&&westDoor)
   // A diagonal through both jambs of the western link still reveals
   // the Amazon pane, until the eye passes the end of the short link.
   const upstream=atBloom&&!atBrook&&p.x<bloom.west&&westDoor&&coastOpen
   river(frustum,time,upstream||indoors&&!atFjord&&!atBloom&&west<riverPass.a&&(!atCoast||coastOpen))
   tropical.visible=!atBloom&&!atFjord&&west<kelpPass.a&&east>riverPass.b
   if(tropical.visible){
    visibleRooms|=1<<2
    showTropical(time,view.intersectsBox(islandBox)&&(indoors||throughArch(p,islandBox)),
     view.intersectsBox(lagoonBox)&&(indoors||throughArch(p,lagoonBox)),
     seeReef(p,view),seeMoon(p,view))
   }
   const mid=indoors&&!atFjord&&!atBloom&&east>kelpPass.b&&west<polarPass.a
   forest(frustum,time,mid)
   trench(frustum,time,mid)
   arrivals.update(shoreX-p.x,extension+shoreD['garden-eel']+p.z,time)
   cuttle(frustum,time,mid&&p.x<shoreX)
   garden(frustum,time,mid&&p.x<shoreX)
   // Inside the short passage both end doorways can be outside a
   // macro lens. Cull each small window separately from its neighbours.
   const aisle=indoors&&!atFjord&&!atCoast&&-p.z<extension+20.57
   // A glance from a neighbouring hall crosses just one jamb of
   // the case's own passage. Other corridors must still be open.
   const seesCase=({a,b,left,right})=>aisle&&(
    p.x<a-pad?east>=a&&view.intersectsBox(left):
    p.x>b+pad?west<=b&&view.intersectsBox(right):true)
   seagrass(frustum,time,seesCase(kelpPass))
   sponges(frustum,time,seesCase(riverPass))
   const open=view.intersectsBox(iceDoor)
   polar(frustum,time,indoors&&!atBloom&&(atFjord?open:east>polarPass.b))
   fjord(frustum,time,atBloom?eastDoor:indoors&&p.x>20.5&&(atFjord||open))
  }
  // Looking along the inner jamb from the gallery does not expose the
  // ocean until the view also reaches the far end of the arch.
  return !indoors||sightline&&tropical.visible&&p.x<11.8&&p.x> -11.8&&
   (-p.z<extension+5.76||view.intersectsBox(outerArch))
 }
 return {root,hull,architecture,exhibits,decks,origin,residents,prepare,riverLife,pondLife,riverClock,otterClock,meadowClock,diveClock,cuttleHunt,pivotFeed,targets,climate,get visibleRooms(){return visibleRooms}}
}
