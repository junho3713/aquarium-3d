import {BufferGeometry,Float32BufferAttribute} from 'three'

// Abudefduf vaigiensis. Deep, laterally compressed body, a small projecting
// mouth and a short peduncle. Each row gives x, dorsal/ventral y and radius.
const rings=[
 [.491,.018,-.024,.011],[.475,.048,-.041,.026],
 [.446,.087,-.069,.044],[.405,.127,-.101,.056],
 [.351,.167,-.138,.068],[.288,.201,-.171,.078],
 [.209,.222,-.201,.086],[.124,.226,-.214,.088],
 [.046,.214,-.211,.082],[-.034,.191,-.186,.073],
 [-.107,.15,-.149,.059],[-.169,.094,-.095,.043],
 [-.218,.051,-.059,.028],[-.264,.043,-.044,.019]
]

// UV.x stores the surface identifier plus progress along the fin, UV.y
// goes from its attached base to the free edge. Stroke and identification
// are provided by the same instanced mesh as the other tropical schools.
export function damselBody(){
 const points=[],uv=[],indices=[]
 function add(x,y,z,u=0,v=0){
  points.push(x,y,z);uv.push(u,v)
  return points.length/3-1
 }
 const snout=add(.5,-.004,0)
 for(const [x,top,bottom,w] of rings){
  for(let j=0;j<10;j++){
   const a=j*Math.PI/5
   add(x,.5*(top+bottom+(top-bottom)*Math.cos(a)),w*Math.sin(a))
  }
 }
 const root=add(-.292,0,0)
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
 // The spinous part joins a taller, rounded soft dorsal posterior lobe.
 web(1,[
  [.25,.193,0,.25,.221,0],[.235,.194,0,.212,.248,0],
  [.212,.195,0,.193,.241,0],[.186,.198,0,.163,.262,0],
  [.162,.201,0,.145,.255,0],[.134,.201,0,.119,.267,0],
  [.111,.204,0,.094,.258,0],[.089,.197,0,.069,.266,0],
  [.064,.195,0,.045,.253,0],[.041,.19,0,.024,.258,0],
  [.017,.182,0,.001,.244,0],[-.004,.171,0,-.021,.247,0],
  [-.026,.159,0,-.044,.229,0],[-.048,.15,0,-.063,.231,0],
  [-.07,.146,0,-.085,.219,0],[-.093,.125,0,-.113,.223,.001],
  [-.113,.113,0,-.146,.221,.003],[-.135,.097,0,-.186,.21,.005],
  [-.153,.083,0,-.212,.192,.005],[-.168,.07,0,-.226,.169,.004],
  [-.184,.057,0,-.229,.146,.002],[-.199,.046,0,-.215,.098,.001],
  [-.214,.037,0,-.217,.055,0]
 ])
 web(2,[
  [.038,-.192,0,.012,-.228,0],[-.001,-.177,0,-.048,-.235,.001],
  [-.041,-.161,0,-.108,-.233,.002],[-.079,-.146,0,-.161,-.222,.004],
  [-.113,-.121,0,-.199,-.197,.004],[-.144,-.097,0,-.22,-.165,.003],
  [-.169,-.074,0,-.225,-.138,.002],[-.192,-.057,0,-.219,-.094,.001],
  [-.209,-.044,0,-.217,-.067,0]
 ])
 for(const side of [-1,1]){
  // Pale, unstriped fork with a continuous leading edge on each lobe.
  web(3,[
   [-.244,0,0,-.244,.036*side,0],[-.272,0,0,-.272,.045*side,.001],
   [-.317,0,0,-.317,.067*side,.002],[-.352,0,0,-.352,.091*side,.003],
   [-.381,0,0,-.381,.109*side,.004],[-.393,.047*side,.001,-.393,.118*side,.004],
   [-.423,.09*side,.002,-.423,.14*side,.003],[-.469,.134*side,.001,-.469,.166*side,.001],
   [-.5,.168*side,0,-.5,.174*side,0]
  ],side)
  // The leading rays sweep back from a short, oblique shoulder joint.
  // Shorter rays along the trailing edge leave a fine crescent of web.
  web(4,[
   [.266,.016,.067,.153,.054,.112],[.26,.009,.068,.091,.061,.133],
   [.254,.001,.069,.061,.052,.144],[.247,-.007,.071,.072,.03,.137],
   [.241,-.015,.071,.106,.001,.126],[.234,-.024,.071,.151,-.026,.112],
   [.226,-.032,.07,.209,-.04,.09]
  ],side)
  web(5,[
   [.244,-.153,.022,.206,-.227,.039],[.218,-.173,.029,.138,-.269,.056],
   [.198,-.177,.029,.084,-.265,.063],[.164,-.181,.026,.068,-.252,.059]
  ],side)
 }
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(points,3))
 g.setAttribute('uv',new Float32BufferAttribute(uv,2))
 g.setIndex(indices)
 g.computeVertexNormals()
 g.computeBoundingBox()
 return g
}

// A single opaque pass. On a pectoral, approximate where the viewing ray
// meets the curved flank behind it. Convert that direction from world
// to fish coordinates using the two tangent frames of the same triangle.
// This keeps a bar under the moving fin when looking in at an angle.
export function schoolSurface(anthias=false){
 return `
 float through=0.,rib=0.,rimRay=0.,root=0.;
 if(fin==4.){
  float crossFin=(U.x-4.)*1.25,span=U.y;
  vec3 lx=normalize(dFdx(L)),lz=normalize(cross(lx,dFdy(L)));
  vec3 wx=normalize(dFdx(P)),wz=normalize(cross(wx,dFdy(P)));
  vec3 sight=lx*dot(rd,wx)+lz*dot(rd,wz)+cross(lz,lx)*dot(rd,cross(wz,wx));
  float facingSkin=smoothstep(.12,.72,-sight.z*sign(L.z));
  float flankZ=${anthias?'.064-.291*(x-.16)*(x-.16)-1.32*y*y':'.083-.38*(x-.134)*(x-.134)-.73*y*y'};
  vec2 shift=sight.xy*(facingSkin*.89*max(0.,abs(L.z)-flankZ)/max(.42,abs(sight.z)));
  x+=shift.x;y+=shift.y;
  // The tips split along thin rays. Blur out the split first, then the
  // shaft itself as the membrane becomes smaller than the pixel grid.
  float ray=crossFin*${anthias?'14.':'16.'}+.074*sin(crossFin*21.+span*1.8)+.111*span*span;
  float blur=fwidth(ray);
  float split=.177*smoothstep(.49,.96,span)*(1.-smoothstep(.10,.327,blur));
  float gap=abs(abs(fract(ray+.5)-.5)-split);
  float width=.088-.039*span;
  float aaR=.022+min(.18,.41*blur);
  rib=(1.-smoothstep(width-aaR,width+aaR,gap))*(1.-smoothstep(.233,.79,blur));
  rimRay=1.-smoothstep(.002,.04+aaR*.23,crossFin);
  root=1.-smoothstep(.12,.354,span);
  through=facingSkin*(.684+.113*span-.235*root-.261*rimRay-.241*rib);
 }
 // Scales shrink over the gill cover and give way to finer mottling on
 // the cheek. Vary row alignment and reflector tint on each flank.
 float grain=0.,scuteEdge=0.,flecks=0.,dapple=0.;
 if((fin==0.||fin==4.)&&pixel<.031){
  float head=smoothstep(.201,.339,x);
  float footprint=pixel*${anthias?'51.':'42.'}*(1.+.21*head);
  float resolved=1.-smoothstep(.143,.684,footprint);
  float soft=1.-smoothstep(.011,.031,pixel);
  vec2 seed=vec2(23.*hue,15.*sign(L.z)+9.*hue);
  vec3 wash=ns(vec2(x*18.,y*21.)+seed).rgb-.5;
  dapple=soft*(wash.x+.36*wash.z);
  if(resolved>.001){
   vec2 cell=vec2(${anthias?'42.':'32.'}*(x+.32*max(.0,x-.21)),
    ${anthias?'51.*(y+.315*(x-.136)*(x-.136))':'42.*(y+.437*(x-.097)*(x-.097))'});
   cell+=.238*wash.yz;
   cell.x+=.5*mod(floor(cell.y),2.);
   vec2 arc=fract(cell)-.5;
   vec3 tile=ns(floor(cell)+seed).rgb-.5;
   float crest=arc.x+.265-.816*arc.y*arc.y+.057*tile.x;
   float feather=.075+.31*footprint;
   float visibleScale=resolved*(1.-.73*head);
   grain=tile.x*resolved;
   scuteEdge=(1.-smoothstep(.006,feather,abs(crest)))*visibleScale;
   flecks=(1.-smoothstep(.027,feather+.049,abs(crest-.14)))*(.48+tile.y)*visibleScale;
  }
 }
 `
}

// The first bar begins ahead of the dorsal fin. The fifth follows the
// peduncle, leaving the caudal membrane clear. Use the undeformed surface
// so bars, scales and lateral line flex with each individual's spine.
export const damselSkin=`
 float fin=floor(U.x+.001);
 float x=L.x,y=L.y;
 float hue=fract(B.x*.153),bank=B.y;
 float pixel=max(fwidth(x),fwidth(y));
 float detailD=1.-smoothstep(.009,.04,pixel);
 ${schoolSurface()}
 float aa=.0032+min(.033,.47*pixel)+(fin==4.?.006:0.);
 float gold=smoothstep(.004,.151,y+.018*sin(11.*x)+.018*hue);
 float curve=.028*y+.56*y*y+.004*sin(37.*y+B.x);
 float stripeX=.243+curve+.004*grain+.004*dapple;
 float indexD=clamp(floor((stripeX-x)/.125+.5),0.,4.);
 float delta=x-stripeX+indexD*.125;
 float width=.026+.008*sin(1.3+.78*indexD)+.006*hue+.01*y;
 float bar=(1.-smoothstep(width-aa,width+aa,abs(delta)))*smoothstep(-.208,-.131,y);
 vec3 sideD=mix(vec3(.874,.916,.901),vec3(.551,.739,.718),smoothstep(-.184,.073,y));
 sideD=mix(sideD,mix(vec3(.997,.816,.127),vec3(.932,.727,.066),hue),gold);
 vec3 black=mix(vec3(.065,.093,.131),vec3(.026,.043,.054),gold);
 float eye=0.;
 if(fin==0.||fin==4.){
  sideD=mix(sideD,black,bar);
  sideD*=1.+.148*grain-.135*scuteEdge+.076*dapple;
  sideD+=vec3(.095,.124,.143)*(flecks+.143*dapple)*(1.-.68*bar);
 }
 if(fin==0.){
  vec2 lens=(L.xy-vec2(.369,.058))*vec2(1.12,1.);
  float r=length(lens);
  eye=(1.-smoothstep(.035-aa,.039+aa,r))*smoothstep(.034,.052,abs(L.z));
  float gill=x-.28-3.41*(y+.017)*(y+.017);
  float plate=detailD*(1.-smoothstep(.052,.119,abs(y+.022)));
  float mouth=y+.009+.31*(.483-x)+.004*sin(61.*x);
  float lips=smoothstep(.415,.463,x)*(1.-smoothstep(.001,.006+aa,abs(mouth)));
  float scute=y-.039+.546*(x-.098)*(x-.098);
  sideD+=vec3(.143,.159,.144)*(1.-bar*.81)*(1.-smoothstep(.002,.012,abs(scute)))*detailD;
  sideD*=1.-.51*plate*(1.-smoothstep(.002,.011,abs(gill)));
  sideD+=vec3(.198,.161,.108)*plate*(1.-smoothstep(.003,.017,abs(gill-.011)));
  sideD*=1.-.73*lips;
  float iris=smoothstep(.017-aa*.53,.02+aa*.53,r)*(1.-smoothstep(.029,.034,r));
  vec3 cornea=vec3(.017,.028,.037)+mix(vec3(.319,.424,.473),vec3(.667,.539,.232),hue)*iris;
  cornea+=vec3(.774,.896,.958)*(1.-smoothstep(.001,.007,length(lens-vec2(.008,.009))))*detailD;
  sideD=mix(sideD,cornea,eye);
 }else if(fin==4.){
  vec3 veil=mix(vec3(.428,.592,.566),vec3(.821,.747,.459),.37*gold+.39*root);
  sideD=mix(veil,sideD,through);
  sideD*=1.-.216*root-.118*rimRay;
  sideD+=vec3(.183,.207,.171)*(rib+.35*rimRay+.233*smoothstep(.93,1.,U.y));
  bar*=through;
 }else{
  // Faint branched rays span the translucent-looking membranes. The
  // spinous leading section and the rounded soft dorsal are continuous.
  float u=(U.x-fin)*1.25,v=U.y;
  float ray=fin==1.?u*26.:u*(fin==2.?14.:6.);
  if(fin==3.)ray=13.36*atan(abs(y),max(.001,-x-.255));
  float filament=(1.-smoothstep(.021,.143,abs(fract(ray+.5)-.5)))*detailD;
  float ash=fin==3.?smoothstep(.253,.483,-x):v;
  vec3 veil=mix(vec3(.518,.641,.649),vec3(.843,.75,.383),gold*.72);
  if(fin==3.)veil=mix(vec3(.689,.773,.768),vec3(.419,.588,.621),ash);
  if(fin==5.)veil=vec3(.312,.418,.461);
  sideD=veil*(.828+.216*filament+.065*grain);
  if(fin<=2.)sideD=mix(sideD,black,bar*(1.-smoothstep(.061,.816,ash)));
  sideD+=vec3(.139,.176,.174)*smoothstep(.867,1.,ash);
  bar=0.;
 }
 float facingD=smoothstep(.04,.718,abs(dot(norm,rd)));
 vec3 wet=reflect(rd,norm);
 float fleck=pow(sat(dot(wet,normalize(vec3(-.34,1.,.19)))),11.);
 float ribbon=1.-smoothstep(.046,.414,abs(wet.y-.473));
 float sheen=(.19*ribbon+.371*fleck+.138*bank)*(.639+.312*hue);
 sheen*=1.+.56*flecks+.18*grain+.24*rib-.35*through;
 float light=caustic(P,2.75);
 col=sideD*vec3(.916,.976,1.013)*(.657+.267*top+.247*facing+.094*hue+.327*light);
 col+=vec3(.734,.871,.939)*sheen*(.31+.69*facingD)*(1.-.78*bar)*(1.-.63*eye);
 col=mix(col,bounceLight(col,norm,rd),.482-.346*gold);
 float hot=max(col.r,max(col.g,col.b));
 col/=1.+.805*max(0.,hot-.916);
 vec3 transmission=exp(-vec3(.099,.072,.057)*max(0.,d-4.9));
 col=mix(water(rd),col,transmission);
 col+=vec3(.04,.094,.114)*pow(sat(dot(rd,sun)),3.);
`
