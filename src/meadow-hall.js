import * as T from 'three'
import {spiral} from './spiral-route.js'
import {bay as b,bayOpening,reflect} from './meadow-route.js'

const {PI,sin,cos}=Math
const width=b.right-b.left,depth=b.glass-b.front,mid=(b.glass+b.front)/2
const corridor=b.left-spiral.right,link=(b.left+spiral.right)/2
export function bayShell(build,trim,west=false){
 const outer=west?(x,...args)=>build(reflect(x),...args):build
 const length=b.end-b.front,center=b.front+length*.5
 outer(b.x,-2.79,center,width+.34,5.51,length+.34)
 outer(b.x,5.694,center,width+.44,.313,length+.47)
 outer(b.x,2.71,b.end+.108,width+.34,5.74,.187)
 outer(b.x,2.71,b.front-.107,width+.34,5.74,.184)
 if(west)outer(b.right+.105,2.71,center,.193,5.74,length+.34)
 else bayOpening(outer,b.right+.105,b.front-.1,b.end+.11,b.height+.122,.181)
 bayOpening(outer,b.left-.108,b.front-.1,b.end+.11,b.height+.122,.181)
 for(const side of [-1,1]){
  outer(link,1.62,b.axis+side*(b.half+.126),corridor,.018+b.head,.176)
  for(let i=0;i<5;i++){
   const d=b.front+.723+3.543*i
   if((side<0||!west)&&d<b.axis+b.half)continue
   outer(b.x+side*(width/2+.215),1.24,d,.141,8.596,.24,trim)
  }
 }
 outer(link,-2.78,b.axis,corridor,5.52,2*b.half+.461)
 outer(link,b.head+.175,b.axis,corridor,.285,2*b.half+.47)
}

const finish=`
 float id=floor(U.x+.5);
 float side=abs(L.x-24.9);
 float toGlass=54.02+L.z;
 float toWall=max(0.,min(8.48-side,-46.81-L.z));
 float sunbeam=exp(-.59*abs(toGlass));
 vec2 st=L.xy-vec2(.274,.522)*L.z;
 float tile=fb(st*4.6+.041*L.xz);
 float pebble=n(st*155.);
 float spill=caustic(P,2.64);
 vec3 blue=vec3(.032,.256,.263)*sunbeam*(.34+.681*spill+.46*tile);
 float gloss=pow(sat(dot(reflect(rd,norm),normalize(vec3(.37,.63,-.49)))),18.);
 col=B*(.43+.149*tile+.126*pebble)+blue;
 if(id==1.){
  // Staggered limestone flags with a pair of fine brass inlays echoing
  // seagrass blades. The refracted light narrows close to the glass.
  vec2 q=L.xz*vec2(.81,1.302);
  q.x+=.5*mod(floor(q.y),2.);
  vec2 edge=1.-smoothstep(vec2(.001),vec2(.0029)+fwidth(q),.5-abs(fract(q)-.5));
  float flare=.5+.5*sin(1.57*L.x+2.3*L.z+tile*5.);
  float shine=fb(L.xz*vec2(.58,3.1)+.473*tile);
  float trim=abs(toGlass-1.21-.154*sin(.793*L.x));
  float strip=1.-smoothstep(.004,.013+fwidth(trim),abs(trim-.043));
  col=B*(.383+.368*shine+.185*n(floor(q))+.31*pebble);
  col+=blue*(1.04+1.3*shine)+vec3(.037,.102,.105)*spill;
  col+=vec3(.066,.114,.121)*gloss*flare;
  col*=1.-.347*max(edge.x,edge.y);
  col+=vec3(.45,.279,.107)*strip;
 }else if(id==2.)col=B*(.787+.21*tile);
 else if(id==3.){
  vec2 fibre=vec2((L.x+L.z)*31.,L.y*.918);
  col=B*(.492+.366*fb(fibre+.2*tile)+.142*pebble)+blue*.72;
 }else if(id==4.)col+=vec3(.155,.218,.21)*(.35+.52*gloss+.11*tile);
 if(id!=2.&&side<8.52)col*=.62+.38*smoothstep(.0,.41,toWall+.38*L.y);
`

export function bayHall({k,material,scene,sign},west=false){
 const project=west?reflect:x=>x
 const shader=body=>west?body.replace('L.x-24.9','L.x+15.78')
   .replace('vec3(.032,.256,.263)','vec3(.142,.234,.152)'):body
 const {box,flush,grid,add}=k
 const stone=[.213,.263,.258],slate=[.172,.223,.213],dark=[.071,.113,.12]
 const copper=[.693,.463,.211],bamboo=west?[.292,.192,.104]:[.433,.268,.149],foam=west?[.829,.96,.54]:[.524,.951,.773],amber=[1,.786,.487]
 const panel=(x,y,d,w,h,l,c=stone,id=0)=>box(project(x),y,-d,w,h,l,c,id)
 const edge=(x,y,d,w,h,l,c=foam)=>panel(x,y,d,w,h,l,c,2)
 const start=scene.children.length
 panel(b.x,-.107,mid,width,.214,depth,slate,1)
 panel(b.x,b.height+.054,mid,width,.108,depth,dark)
 panel(b.x,b.height*.5,b.front,width,b.height,.116,dark)
 if(west)panel(b.right,b.height*.5,mid,.137,b.height,depth,dark)
 else bayOpening(panel,b.right,b.front,b.glass,b.height,.12)
 bayOpening(panel,b.left,b.front,b.glass,b.height,.12)
 panel(link,-.11,b.axis,corridor,.22,b.half*2,slate,1)
 panel(link,b.head+.056,b.axis,corridor,.112,b.half*2,dark)
 for(const side of [-1,1]){
  const d=b.axis+side*(b.half+.063)
  panel(link,b.head/2,d,corridor,b.head,.126,dark)
  edge(link,.165,d-side*.08,corridor,.023,.014)
  edge(link,3.086,d-side*.079,corridor,.018,.016,amber)
  for(let i=0;i<7;i++){
   const x=spiral.right+.07+(corridor-.14)*i/6
   panel(x,1.59,d-side*.107,.119,3.195,.124,bamboo,3)
   if(i%3===0)edge(x,1.61,d-side*.177,.027,3.21,.014,foam)
   if(side>0)continue
   panel(x,3.141,b.axis,.118,.137,b.half*2,copper,4)
  }
  // Continuous sill and a dark reveal hide the edge of the acrylic.
  const x=b.x+side*8.397
  panel(x,2.687,b.glass,.319,5.37,.44,dark)
  edge(x-side*.137,2.426,b.glass-.226,.019,4.52,.026)
  for(let j=0;j<39;j++){
   const d=b.front+.14+.181*j
   if((side<0||!west)&&Math.abs(d-b.axis)<b.half+.104)continue
   const w=.12+.088*(.5+.5*cos(j*.413))
   panel(b.x+side*(width/2-w*.591),2.66,d,w,5.28,.087,bamboo,3)
  }
 }
 panel(b.x,.071,b.glass,width,.149,.41,dark)
 panel(b.x,5.046,b.glass,width,.778,.49,dark)
 edge(b.x,.086,b.glass-.224,16.51,.014,.011,amber)
 edge(b.x,4.701,b.glass-.263,16.53,.019,.03,foam)
 for(let i=0;i<81;i++){
  const x=b.left+.126+i*.21
  panel(x,5.357,mid-.349,.103,.141,depth-.698,bamboo,3)
  if(i%10===5)edge(x,5.275,mid,.039,.017,depth*.78,amber)
  panel(x,2.574,b.front+.127,.109,5.147,.165,bamboo,3)
 }
 // Overhead arcs overlap like the tips of swaying blades.
 if(west){
  // Recessed cedar battens and alternating inset lights above the brook.
  for(let i=0;i<12;i++){
   const x=b.left+.85+1.4*i
   panel(x,5.119,mid,.21,.311,depth-.16,bamboo,3)
   for(const side of [-1,1])edge(x,4.956,mid+side*1.93,.081,.009,1.31,amber)
  }
  sign(scene,spiral.left+.319,3.698,b.axis,2.72,.572,'12   계곡의 숲   ↑','M O U N T A I N    S T R E A M','#c0f098',PI/2)
  sign(scene,project(b.left+.286),3.745,b.axis,2.82,.564,'10   나선의 바다','S P I R A L S','#ffce9d',-PI/2)
  sign(scene,project(b.x),4.952,b.glass-.329,3.479,.533,'계곡의 숲','1 2    /    H E A D W A T E R S','#c1f097')
  sign(scene,project(b.x),2.26,b.front+.251,3.96,.815,'←   나선의 바다로','S P I R A L S    /    1 0','#f9c098',PI)
  sign(scene,project(b.right-.268),2.15,b.axis,2.619,.589,'산골 개울   →','S T R E A M','#c1f097',PI/2)
 }else{
 for(let i=0;i<9;i++){
  const q=i/8
  add(grid(90,6,(u,v)=>{
   const x=b.x-8.14+16.28*u,a=2*PI*v
   const y=4.876+.17*cos(x*.88+3.67*q)+.026*sin(a)
   return [x,y,-mid-1.319*sin(5.1*u+3.03*q)-1.67*(q-.5)+.033*cos(a)]
  }),i%3?copper:foam,i%3?4:2)
 }
 sign(scene,spiral.right-.319,3.698,b.axis,2.72,.572,'11   해초 초원   ↑','S E A G R A S S    B A Y','#8cf2c1',-PI/2)
 sign(scene,b.left+.286,3.745,b.axis,2.82,.564,'10   나선의 바다','S P I R A L S','#ffce9d',PI/2)
 sign(scene,b.x,4.952,b.glass-.329,3.479,.533,'듀공의 해초 초원','1 1    /    D U G O N G','#b1f8c6')
 sign(scene,b.x,2.26,b.front+.251,3.96,.815,'나선의 바다로   →','S P I R A L S    /    1 0','#f9c098',PI)
 sign(scene,b.right-.268,3.745,b.axis,2.94,.576,'13   맹그로브의 숲   ↑','E A S T    G A L L E R I E S','#b1f8c6',-PI/2)
 }
 flush(null,false,material(shader(finish)))
 add(new T.PlaneGeometry(16.5,4.56).translate(project(b.x),2.389,-b.glass+.006),foam)
 const window=flush(null,false,material(shader(`
  float rim=pow(1.-sat(-dot(rd,norm)),3.);
  float wall=exp(-19.*abs(8.244-abs(L.x-24.9)));
  float base=exp(-16.*abs(L.y-.135));
  col=vec3(.398,.794,.845)+vec3(.251,.17,.028)*wall;
  alpha=.019+.231*rim+.37*wall+.208*base;
 `),'',{transparent:true,depthWrite:false,forceSinglePass:true}))
 window.renderOrder=5
 return scene.children.slice(start)
}
