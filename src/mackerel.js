import {BufferGeometry,Float32BufferAttribute} from 'three'

// Pacific chub mackerel (Scomber japonicus), measured in total lengths.
// Rounded belly, oval trunk and tapered caudal peduncle. The paired
// pectorals alone extend far enough across Z for the school's trim beat.
const rings=[
 [.489,.006,-.017,.009],[.454,.039,-.038,.025],
 [.414,.061,-.058,.039],[.362,.075,-.072,.051],
 [.298,.086,-.084,.061],[.227,.093,-.092,.067],
 [.135,.096,-.096,.068],[.043,.091,-.09,.064],
 [-.044,.079,-.078,.056],[-.122,.062,-.06,.045],
 [-.192,.043,-.041,.034],[-.256,.027,-.025,.023],
 [-.315,.014,-.014,.012],[-.35,.011,-.011,.009]
]

// The integer part of U.x identifies the membrane. Fractions run along
// the fin, U.y from root to free edge.
export function mackerelBody(){
 const points=[],uv=[],indices=[]
 function add(x,y,z,u=0,v=0){
  points.push(x,y,z);uv.push(u,v)
  return points.length/3-1
 }
 const snout=add(.5,-.008,0)
 for(const [x,top,bottom,w] of rings){
  for(let j=0;j<10;j++){
   const a=j*Math.PI/5
   add(x,.5*(top+bottom+(top-bottom)*Math.cos(a)),w*Math.sin(a))
  }
 }
 const root=add(-.371,0,0)
 for(let j=0;j<10;j++){
  const a=1+j,b=1+(j+1)%10
  indices.push(snout,a,b)
  for(let k=0;k<rings.length-1;k++){
   const i=a+10*k,q=b+10*k
   if(j<5)indices.push(i,i+10,q,q,i+10,q+10)
   else indices.push(q,i,q+10,i,i+10,q+10)
  }
  indices.push(root,root-10+(j+1)%10,root-10+j)
 }

 // Two-sided membranes. Their roots pass beneath the body so the join
 // stays closed as the shared travelling wave bends the fish.
 function web(kind,rows,side=1){
  rows.forEach(([x,y,z,a,b,c],i)=>{
   const u=kind+.8*i/(rows.length-1)
   const p=add(x,y,z*side,u,0)
   add(a,b,c*side,u,1)
   if(i)indices.push(p-2,p,p-1,p,p+1,p-1)
  })
 }
 // First dorsal with a raised second spine, then a clear gap.
 web(1,[
  [.228,.084,0,.227,.097,0],[.21,.084,0,.181,.161,.001],
  [.194,.085,0,.161,.173,.002],[.177,.086,0,.154,.151,.002],
  [.16,.087,0,.142,.157,.002],[.142,.086,0,.126,.136,.001],
  [.126,.086,0,.112,.139,.001],[.102,.086,0,.091,.112,0],
  [.077,.084,0,.071,.092,0]
 ])
 web(2,[
  [-.062,.069,0,-.063,.081,0],[-.078,.065,0,-.097,.118,.002],
  [-.107,.059,0,-.117,.108,.002],[-.132,.053,0,-.144,.077,.001],
  [-.161,.046,0,-.175,.059,0]
 ])
 web(3,[
  [-.077,-.064,0,-.079,-.075,0],[-.092,-.06,0,-.105,-.104,.002],
  [-.114,-.055,0,-.129,-.092,.002],[-.137,-.049,0,-.147,-.071,.001],
  [-.16,-.042,0,-.175,-.055,0]
 ])
 for(const side of [-1,1]){
  // The lobes share the median seam up to the fork.
  web(4,[
   [-.336,0,0,-.336,.009*side,0],[-.364,0,0,-.364,.019*side,0],
   [-.385,0,0,-.385,.039*side,.001],[-.399,0,0,-.399,.056*side,.001],
   [-.417,.042*side,.001,-.417,.079*side,.002],
   [-.454,.093*side,.001,-.454,.115*side,.001],
   [-.5,.141*side,0,-.5,.145*side,0]
  ],side)
  web(5,[
   [.287,.006,.053,.278,-.015,.06],[.262,.008,.073,.247,-.027,.082],
   [.228,.006,.096,.215,-.03,.102],[.19,.002,.116,.185,-.022,.119],
   [.15,-.01,.13,.153,-.015,.129]
  ],side)
  web(6,[
   [.212,-.077,.02,.189,-.103,.034],[.193,-.08,.024,.157,-.123,.052],
   [.16,-.084,.027,.131,-.119,.054]
  ],side)
  // Five swept finlets above and five below the tail stock. Follow
  // the narrowing peduncle right down to the two fine lateral keels.
  for(const [x,h] of [[-.19,.042],[-.222,.034],[-.254,.026],[-.285,.02],[-.315,.014]]){
   web(7,[
    [x+.011,side*(h-.004),0,x+.01,side*(h+.005),0],
    [x,side*(h-.005),0,x-.005,side*(h+.015),.0006],
    [x-.009,side*(h-.007),0,x-.016,side*(h+.008),0]
   ],side)
  }
 }
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(points,3))
 g.setAttribute('uv',new Float32BufferAttribute(uv,2))
 g.setIndex(indices)
 g.computeVertexNormals()
 g.computeBoundingBox()
 return g
}
// Curved bars stay on the undeformed back as a travelling wave runs
// down the body. Integrate subpixel stripes into an average blue-green
// tone, avoiding both shimmer and abrupt changes on distant schools.
export const mackerelSkin=`
 float fin=floor(U.x+.001);
 float x=L.x,y=L.y;
 float hue=fract(B.x*.153);
 float pix=max(fwidth(x),fwidth(y));
 float detailM=1.-smoothstep(.006,.023,pix);
 float aa=.0013+min(.025,pix*.44);
 float phaseM=6.283*hue;
 float meander=sin(54.*x-32.*y+phaseM);
 // The bars break and interlock along the upper flank. A continuous,
 // low-frequency warp gives each fish a different pattern at a distance.
 float pigment=n(vec2(29.*x+3.*hue,47.*y+13.*hue));
 float bands=(43.6+5.4*hue)*x+1.46*y+.168*meander+.091*sin(142.*y+meander+phaseM)+.078*sin(113.*x+69.*y)+.31*(pigment-.5);
 float resolved=1.-smoothstep(.24,.94,fwidth(bands));
 float lineM=.004+.01*smoothstep(-.262,.124,x)-.017*smoothstep(.278,.465,x);
 float back=smoothstep(-.012,.023,y-lineM);
 float eye=0.,mark=0.;
 vec3 flank;
 if(fin==0.){
  float edge=abs(fract(bands)-.5);
  float strength=.169+.048*sin(127.*x+12.*y+phaseM)+.135*(pigment-.5);
  float bar=mix(2.*strength,1.-smoothstep(strength-.056,strength+.056,edge),resolved);
  float ends=.004+.005*meander+.005*sin(193.*x+phaseM)+.012*(pigment-.5);
  mark=bar*smoothstep(-.004,.004,y-lineM-ends)*smoothstep(-.34,-.29,x)*(1.-smoothstep(.253,.32,x));
  vec3 waterline=mix(vec3(.154,.505,.556),vec3(.179,.502,.403),hue);
  vec3 dorsal=mix(waterline,vec3(.056,.177,.266),smoothstep(.026,.097,y));
  vec3 pearl=mix(vec3(.867,.894,.915),vec3(.559,.716,.767),smoothstep(-.071,.009,y));
  flank=mix(pearl,dorsal,back);
  flank=mix(flank,vec3(.029,.075,.113),.81*mark);
  flank*=.934+.132*pigment;
  // Cool silver across the lateral line, warm brass below the eye.
  float sheenM=sin(79.*y-1.5*meander+5.*pigment);
  flank+=vec3(.049,.024,-.034)*sheenM*detailM*(1.-.68*back);
  flank+=vec3(.079,.036,-.028)*smoothstep(.284,.379,x)*(1.-back);
  // Two small keels on each side of the tail stock, and a narrow
  // iridescent line running up to the operculum.
  float strand=abs(y-lineM+.005);
  float keel=abs(abs(y)-.005)+.12*max(0.,x+.286);
  float pearlLine=1.-smoothstep(.0003,.0026+aa,min(strand,keel));
  flank+=vec3(.207,.225,.188)*pearlLine*detailM*(1.-smoothstep(.259,.306,x));
  if(detailM>.001){
   vec2 cells=vec2(84.*x,107.*(y+.126*(x-.089)*(x-.089)));
   cells.x+=.5*mod(floor(cells.y),2.);
   vec2 arc=fract(cells)-.5;
   float grain=n(floor(cells)+hue*31.)-.5;
   float scales=1.-smoothstep(.021,.18,abs(arc.x+.213-.87*arc.y*arc.y));
   flank*=1.+(.159*grain-.078*scales)*detailM*(1.-smoothstep(.23,.32,x));
  }
  if(x>.257){
   float cheek=x-.298-4.84*(y+.013)*(y+.013);
   float lid=detailM*(1.-smoothstep(.041,.084,abs(y+.006)));
   flank*=1.-.48*lid*(1.-smoothstep(.0007,.0037+aa,abs(cheek)));
   flank+=vec3(.265,.218,.151)*lid*(1.-smoothstep(.001,.009+aa,abs(cheek-.006)));
   float jaw=y+.008+.204*(.5-x)+.0009*sin(112.*x);
   float lips=smoothstep(.375,.409,x)*(1.-smoothstep(.0007,.0025+aa,abs(jaw)));
   flank*=1.-.58*lips;
   // A dark scleral rim, silver iris, and a soft reflected sky in
   // the upper pupil. Keep the eye visible beneath the moving glint.
   vec2 lens=(L.xy-vec2(.404,.017))*vec2(1.056,1.);
   float r=length(lens);
   eye=(1.-smoothstep(.022-aa,.024+aa,r))*smoothstep(.015,.027,abs(L.z));
   float iris=smoothstep(.0115-aa*.41,.0132+aa*.41,r)*(1.-smoothstep(.017,.021,r));
   vec3 cornea=vec3(.011,.02,.029)+mix(vec3(.663,.691,.654),vec3(.347,.494,.537),smoothstep(-.015,.012,lens.y))*iris;
   cornea+=vec3(.132,.189,.227)*smoothstep(.002,.012,lens.y)*(1.-smoothstep(.007,.014,r));
   cornea+=vec3(.491,.643,.727)*(1.-smoothstep(.0004,.0037,length(lens-vec2(.004,.006))))*detailM;
   flank=mix(flank,cornea,eye);
  }
 }else{
  float u=(U.x-fin)*1.25,v=U.y;
  float ray=u*(fin==1.?9.:fin==5.?17.:fin==6.?6.:fin==7.?3.:12.);
  if(fin==4.)ray=7.61*atan(abs(y),max(.002,-x-.358));
  float filament=(1.-smoothstep(.029,.16,abs(fract(ray+.5)-.5)))*detailM;
  float rootM=fin==4.?smoothstep(.354,.493,-x):v;
  vec3 veil=mix(vec3(.582,.693,.702),vec3(.238,.376,.394),back);
  if(fin==4.)veil=mix(vec3(.303,.433,.472),vec3(.167,.258,.322),rootM);
  if(fin==5.)veil=mix(vec3(.268,.367,.387),vec3(.54,.63,.647),.52*rootM+.21*filament);
  if(fin==7.)veil=mix(vec3(.479,.57,.511),vec3(.268,.411,.377),back);
  flank=veil*(.904+.297*filament+.187*rootM);
  flank+=vec3(.107,.134,.157)*smoothstep(.846,1.,rootM);
 }
 vec3 wet=reflect(rd,norm);
 float gleamM=pow(sat(dot(wet,normalize(vec3(-.34,1.,.19)))),12.);
 float ribbon=1.-smoothstep(.059,.476,abs(wet.y-.421));
 float viewM=smoothstep(.08,.71,abs(dot(norm,rd)));
 float reflected=(.244+.756*viewM)*(1.-.68*back)*(1.-.87*eye)*(1.-.56*mark);
 float glint=(.37*gleamM+.219*ribbon)*(.721+.39*hue)+B.y*(.314+.162*ribbon);
 float light=caustic(P,2.75);
 col=flank*vec3(.888,.974,1.012)*(.711+.346*top+.223*facing+.086*hue+.343*light);
 col+=mix(vec3(.778,.92,1.),vec3(1.064,1.029,.934),B.y)*glint*reflected*(fin==0.?1.:.33);
 col=mix(col,bounceLight(col,norm,rd),.45-.24*back);
 float hot=max(col.r,max(col.g,col.b));
 col/=1.+.805*max(0.,hot-.916);
 vec3 transmission=exp(-vec3(.099,.072,.057)*max(0.,d-4.9));
 col=mix(water(rd),col,transmission);
 col+=vec3(.04,.094,.114)*pow(sat(dot(rd,sun)),3.);
`
