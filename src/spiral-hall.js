import * as T from 'three'
import {bloom} from './bloom-route.js'
import {spiral as s,doorPanels} from './spiral-route.js'
import {bay,bayOpening} from './meadow-route.js'

const {PI,cos,sin}=Math
const height=4.49,span=s.right-s.left,depth=s.end-s.front,mid=(s.end+s.front)/2
const stone=[.169,.203,.222],dark=[.065,.094,.114],timber=[.351,.183,.089]
const bronze=[.773,.484,.243],warm=[1,.761,.422],sea=[.36,.91,.954]
const echo=[.34,.78,.932],fire=[.998,.573,.269]

export function spiralShell(outer,trim){
 const {centre:x,left,right,front,end}=s
 outer(x,-2.78,mid,span+.31,5.49,depth+.34)
 outer(x,4.79,mid,span+.41,.44,depth+.42)
 outer(x,2.31,end+.106,span+.34,4.76,.18)
 doorPanels(outer,left,right,front-.104,4.77,.18)
 for(const side of [-1,1]){
  const u=x+side*(span/2+.093)
  if(side===1)bayOpening(outer,u,front-.145,end+.145,4.77,.183)
  else outer(u,2.31,mid,.183,4.81,depth+.29)
  for(let i=0;i<4;i++){
   const q=front+.45+2.6*i
   if(side===1&&Math.abs(q-bay.axis)<bay.half+.14)continue
   outer(u+side*.107,1,q,.131,7.32,.235,trim)
  }
 }
 // The two tunnels are enclosed on their outer faces, including
 // the short gap between the water plant of 09 and the new doorway.
 const d=(front+43.77)/2
 for(const x of s.doors){
  for(const side of [-1,1])outer(x+side*(s.half+.11),1.64,d,.208,3.71,.81)
  outer(x,3.46,d,2.78,.372,.81)
  outer(x,-2.84,d,2.78,5.524,.81)
 }
}

// An inlaid section through a chambered shell. Two logarithmic spirals
// share one wall. Curved septa end on that same wall, no nested solid discs.
function relief(k){
 const {V,line,add,grid}=k,x=s.centre,y=1.868,z=-s.back
 const a0=-5.06*PI,a1=1.018*PI
 const radius=a=>1.29*Math.exp(.143*(a-a1))
 const h=(a,r,depth)=>V(x+.176+r*cos(a),y-.218+r*sin(a),z+depth)
 const spiral=(a,v,d)=>h(a,radius(a-2*PI*(1-v)),d)
 const face=new T.CylinderGeometry(1.398,1.398,.113,104)
 add(face.rotateX(PI/2).translate(x,y,z+.125),[.101,.149,.165],4)
 for(const [r,t,d,c,type] of [[1.42,.014,.187,warm,2],[1.448,.019,.158,bronze,4],
  [1.32,.007,.199,bronze,4]]){
  add(new T.TorusGeometry(r,t,6,104).translate(x,y,z+d),c,type)
 }
 for(let i=0;i<68;i++){
  const a=2*PI*i/68
  add(new T.BoxGeometry(i%4?.009:.016,i%4?.036:.072,.016)
   .rotateZ(-a).translate(x+1.373*sin(a),y+1.373*cos(a),z+.194),bronze,4)
 }
 const shell=[]
 for(let i=0;i<=182;i++){
  const a=a0+(a1-a0)*i/182
  shell.push(spiral(a,1,.229))
 }
 line(shell,.0165,warm,2,210)
 const count=30
 for(let i=0;i<count;i++){
  const a=a0+(a1-a0-2.14)*i/(count-1)
  const b=i===count-1?a1:a0+(a1-a0-2.14)*(i+1)/(count-1)
  const deflect=(q,v)=>q-.096*Math.sin(PI*v)+.072*v
  const curve=[]
  for(let j=0;j<=8;j++)curve.push(spiral(deflect(a,j/8),j/8,.232))
  line(curve,.005+.009*radius(a),bronze,4,9)
  const panel=grid(11,7,(u,v)=>spiral(deflect(a+(b-a)*u,v),v,
   .211+.022*sin(PI*u)*sin(PI*v)))
  const hue=i===count-1?[.154,.442,.468]:i%2?[.884,.615,.319]:[.716,.477,.241]
  add(panel,hue,5,(x,y,z,index)=>.34+.66*(i+index%12/11)/count)
 }
}

export function spiralHall({k,material,scene,sign,growth={value:-1}}){
 const {box,add,flush}=k
 const panel=(x,y,d,w,h,l,c=stone,id=0)=>box(x,y,-d,w,h,l,c,id)
 const light=(x,y,d,w,h,l,c=warm)=>panel(x,y,d,w,h,l,c,2)
 const {centre:x,front,back,end}=s
 const run=front-bloom.back,throat=(front+bloom.back)/2
 panel(x,-.096,mid,span,.192,depth,dark,1)
 panel(x,height+.058,mid,span,.116,depth,dark,3)
 doorPanels(panel,s.left,s.right,front,height,.111)
 for(const edge of [s.left,s.right]){
  const side=Math.sign(x-edge)
  if(edge===s.right)bayOpening(panel,edge,front,end,height,.14)
  else panel(edge,2.235,mid,.14,4.54,depth)
  for(let i=0;i<33;i++){
   const q=front+.19+.189*i
   if(edge===s.right&&Math.abs(q-bay.axis)<bay.half+.09)continue
   const inset=.11+.038*sin(.51*i)
   panel(edge+side*inset,2.175,q,.139,4.366,.089,timber,6)
  }
  for(const y of [.19,4.01]){
   if(edge===s.right&&y<bay.head){
    for(const [a,b] of [[front,bay.axis-bay.half],[bay.axis+bay.half,back]])light(edge-.23,y,(a+b)*.5,.042,.018,b-a)
   }else light(edge+side*.23,y,(front+back)/2,.042,.018,6.46)
  }
 }
 for(const axis of s.doors){
  panel(axis,-.098,throat,2.51,.196,run)
  panel(axis,s.head+.033,throat,2.51,.085,run,dark)
  for(const dir of [-1,1]){
   const X=axis+dir*(s.half+.049)
   panel(X,s.head/2,throat,.104,s.head,run,dark)
   light(X-dir*.065,.194,throat,.038,.028,run,dir<0?echo:warm)
   for(let j=0;j<4;j++){
    const d=bloom.back-.116+j*(run+.232)/3
    panel(X-dir*.092,1.56,d,.118,3.126,.124,bronze,4)
    light(X-dir*.158,1.56,d,.018,3.092,.03,j===0?sea:warm)
    if(dir>0)continue
    panel(axis,3.155,d,2.46,.109,.125,bronze,4)
    light(axis,3.093,d,2.26,.016,.038,j===0?sea:warm)
   }
  }
  sign(scene,axis,3.704,bloom.back-.097,2.464,.539,'10   나선의 바다   ↑','S P I R A L S    /    P A S T   &   P R E S E N T','#ffcf87')
  sign(scene,axis,3.632,front+.068,2.464,.488,'09   빛의 해파리관','J E L L Y   G A L L E R Y','#acdcff',PI)
 }
 panel(x,height/2,back,3.727,height,.167,dark)
 panel(x,height/2,end-.036,span,height,.073,dark)
 sign(scene,x,3.88,back-.091,2.95,.568,'나선의 바다','1 0    /    S P I R A L S','#ffd493')
 sign(scene,x,1.938,front+.069,3.56,.74,'빛의 해파리관','←     0 9     /     J E L L Y   G A L L E R Y     →','#8cdce5',PI)
 for(let i=0;i<2;i++){
  const u=s.windows[i],c=i?fire:echo,dir=i?1:-1
  panel(u+dir*2.671,height*.5,back,.937,height,.169)
  panel(u,.261,back,4.422,.696,.231)
  panel(u,3.828,back,4.422,1.336,.232)
  panel(u,1.885,back+2.169,4.62,2.73,.085,i?[.082,.327,.343]:[.056,.207,.316],7)
  for(const side of [-1,1]){
   panel(u+side*2.282,1.884,back+1.083,.142,2.71,2.178,i?[.126,.308,.325]:[.073,.227,.319],7)
   panel(u+side*2.251,1.885,back-.143,.132,2.82,.135,bronze,4)
   light(u+side*2.194,1.885,back-.219,.013,2.66,.012,c)
  }
  for(const h of [.571,3.214]){
   panel(u,h,back+1.09,4.56,.089,2.22,i?[.077,.309,.332]:[.063,.224,.348],h>3?8:0)
   panel(u,h,back-.14,4.637,.128,.136,bronze,4)
   light(u,h,back-.216,4.569,.016,.014,c)
  }
  for(let j=0;j<30;j++)panel(u+(j-14.5)*.146,.264,back-.135,.096,.52,.047,timber,6)
  light(u,.104,back-.171,4.408,.017,.022,c)
  sign(scene,u,3.796,back-.126,3.275,.674,i?'암모나이트   ·   가상 복원':'앵무조개',
   i?'A M M O N I T E   /   R E C O N S T R U C T I O N':'C H A M B E R E D    N A U T I L U S',i?'#ffbe8a':'#97f6ff')
 }
 relief(k)
 // Suspension wires are well above the clear walking height.
 for(let i=0;i<8;i++){
  const r=.436+.351*i,y=4.176+.028*i,z=-(front+back)/2
  for(let j=0;j<3;j++){
   const a=.68+j*2*PI/3
   k.rod(k.V(x+r*cos(a),y,z+r*sin(a)),k.V(x+r*cos(a),height,z+r*sin(a)),.009,stone,0)
  }
  add(new T.TorusGeometry(r,.033,7,88).rotateX(PI/2).translate(x,y,z),bronze,4)
  if(i%2)add(new T.TorusGeometry(r,.008,5,88).rotateX(PI/2).translate(x,y-.034,z),warm,2)
 }
 const architecture=flush(null,false,material(surfaces,`
  if(p.z> -50.66&&p.z< -50.42&&distance(p.xy,vec2(4.56,1.868))<1.5)objectKey=4092.;
 `,{defines:{LANTERNS:1}},{growth},'uniform float growth;'))
 for(const [i,u] of s.windows.entries())
  add(new T.PlaneGeometry(4.42,2.58).translate(u,1.886,-back),i?fire:echo,0)
 const glass=flush(null,false,material(`
  float rim=pow(sat(1.+dot(rd,norm)),3.);
  float surface=exp(-23.*abs(L.y-3.12));
  col=B*(.23+.66*surface)+vec3(.49,.623,.761)*rim;
  alpha=.014+.32*rim+.22*surface;
 `,'',{side:T.FrontSide,transparent:true,depthWrite:false}))
 glass.renderOrder=4
 return [architecture,glass]
}

const surfaces=`
 float id=floor(U.x+.5);
 vec2 q=L.xz-vec2(4.56,-47.47);
 vec2 uv=vec2(L.x+L.z,L.y);
 float grain=texture(randomMap,(uv+L.xz*.413)*.398).g;
 float m=fb(uv*vec2(2.54,5.16)+.14*n(uv*3.49));
 float glaze=sat(1.+dot(rd,norm));
 float lamp=exp(-.26*pow(abs(length(q)-1.64),2.));
 float pane=exp(-.268*abs(abs(q.x)-4.07)-.22*abs(q.y+3.25));
 vec3 spill=mix(vec3(.097,.456,.634),vec3(.063,.441,.397),step(0.,q.x))*pane;
 float glow=sat(.63+.37*sin(1.02*q.x+.656*q.y+t*.246));
 if(id==2.)col=B*(.87+.126*glow);
 else if(id==1.){
  vec2 pos=L.xz*.68,joint=abs(fract(pos+.5)-.5);
  vec2 edge=(1.-smoothstep(vec2(.0002),vec2(.003)+fwidth(pos),joint))*min(vec2(1.),.006/max(vec2(.0001),fwidth(pos)));
  float tile=fb(q*3.3+fb(q*1.61));
  float dRing=length(q+.022*tile);
  float ring=abs(fract((dRing-.438)/.702)-.5);
  float seam=1.-smoothstep(.002,.047+fwidth(ring),ring);
  float ripple=n(vec2(.7,7.)*q+.71*tile);
  col=B*(.94+.5*tile+.198*grain)+spill*(.144+.164*glow+.113*ripple);
  col+=vec3(.37,.188,.073)*lamp*(.092+.22*ripple+.38*seam*(1.-smoothstep(2.9,3.,dRing)));
  col*=1.-.39*max(edge.x,edge.y);
 }else if(id==3.)col=B*.56+vec3(.226,.126,.06)*lamp*.85+.13*spill;
 else if(id==7.){
  float h=sat((L.y-.58)*.38);
  float veil=fb(vec2(2.61*(L.x+.123*L.y)+t*.047,L.y*.261));
  float ray=pow(sat(.26+veil),4.);
  float soft=fb(uv*4.1+.604*wave(uv*.741));
  float falloff=1.-smoothstep(1.363,2.303,abs(abs(q.x)-4.07));
  col=B*(.156+.271*soft+.246*veil+h*(.383+.327*ray))*(.52+.48*falloff);
  col+=vec3(.094,.263,.291)*ray*h*(.103+.46*h);
  col+=vec3(.061,.191,.22)*pow(h,7.);
 }else if(id==8.){
  // Moving highlights at the top of each display. Reflect the three
  // sources in the textured surface, with the same colour as the back.
  vec2 water=L.xz*vec2(1.,1.57);
  vec2 ripple=wave(water*3.+wave(water)*1.92);
  float farBank=abs(abs(q.x)-4.07);
  float refraction=sat(.51+dot(ripple,vec2(1.18,.69)));
  float lit=exp(-2.86*abs(q.y+4.46+1.14*ripple.y));
  float lobe=.5+.5*cos(4.39*(farBank+.39*ripple.x));
  col=B*(.511+refraction*.826)+vec3(.027,.124,.135)*refraction;
  col+=vec3(.265,.441,.48)*lit*(.37+.77*lobe);
  col*=1.-.5*smoothstep(1.74,2.29,farBank);
 }else{
  col=B*(.463+.236*top+.221*m+.116*grain)+.128*spill;
  if(id==4.)col+=B*(.43*glaze+.123*glow);
  if(id==5.){
   // Sequential light travels from the smallest inner cells to the
   // open living chamber. Rest briefly between passes, no hard cuts.
   float cell=(U.y-.34)/.66;
   float cycle=mod(growth,17.)/13.3-.117;
   float gleam=1.-smoothstep(.015,.109,abs(cell-cycle));
   if(growth<0.)gleam=0.;
   col=B*(.29+.77*U.y)*(.662+.392*m+.264*glaze+.097*glow);
   col+=mix(vec3(.63,.392,.173),vec3(.24,.565,.491),step(.966,cell))*gleam;
  }
  if(id==6.)col*=.382+.95*fb(uv*vec2(19.2,1.057));
  if(id==0.)col*=.73+.24*smoothstep(.003,.016,abs(fract(L.y*2.062)-.5));
 }
`
