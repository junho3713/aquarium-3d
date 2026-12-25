import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {abs,cos,sin,PI,sqrt,exp,max,min}=Math
const tau=2*PI,bell=x=>exp(-x*x)

// The swimming solver uses the same wing and whip displacements (kind
// "ray"). Transform the surface normal by the derivatives of both waves.
const flight=`
 float span=abs(p.z)/1.79;
 float phase=t*1.19-2.7*span+p.x*.72+modelMatrix[3].x*.11;
 float height=.758*span*span;
 float trail=max(0.,-p.x);
 float flex=smoothstep(.9,3.6,trail);
 float s=clamp((trail-.9)/2.7,0.,1.);
 float wag=t*1.2+p.x;
 p.y+=height*sin(phase)+spine.z*trail*trail*.13;
 p.z+=spine.w*trail*trail*.15+.24*flex*cos(wag);
 norm.z-=norm.y*sign(L.z)*(.758/1.79)*span*(2.*sin(phase)-2.7*span*cos(phase));
 norm.x-=norm.y*(.72*height*cos(phase)-.26*trail*spine.z);
 norm.x+=norm.z*(.30*trail*spine.w+.24*(flex*sin(wag)+6.*s*(1.-s)*cos(wag)/2.7));
`

// B.x identifies each surface. B.yz carry coordinates local to the
// anatomy, so markings stay attached throughout the wing stroke.
const pigment=`
 float x=L.x,z=abs(L.z);
 vec2 skin=L.xz+L.y*vec2(.26,.51);
 float patches=fb(9.*skin);
 float fleck=n(354.*skin)-.5;
 float dust=fb(68.*skin)-.5;
 vec3 ink=vec3(.036,.066,.082)*(.74+.46*patches)+.023*dust+.014*fleck;
 vec3 pearl=vec3(.92,.933,.882)*(.92+.12*patches+.06*dust+.026*fleck);
 float under=0.;
 col=ink;
 if(B.x<.5){
   float rough=.077*(patches-.5)+.064*dust+.012*fleck;
   // The two irregular shoulder patches frame a dark Y along the spine.
   float cleft=z-.075-.71*max(0.,x-.09)+rough;
   float outer=.30+.63*x-z-rough;
   float end=min(.50-x-.27*(z-.37)+rough,x+.024+.76*rough);
   float shoulder=smoothstep(-.035,.059,min(end,min(cleft,outer)));
   float glint=exp(-abs(x-.26)*1.5);
   vec3 back=mix(ink,pearl*(.78+.29*dust),shoulder);
   float wing=smoothstep(.4,1.2,z);
   float trailing=smoothstep(.71,.985,-B.z);
   float edge=trailing*(.12+.8*wing)*(.6+.5*patches);
   back=mix(back,pearl*.84,min(.77,edge));
   back+=vec3(.05,.067,.071)*glint*wing*(.4+patches);
   // Spiracles sit just aft of each eye, tucked into a low lid.
   vec2 vent=vec2(x-.571,.34-z);
   float ring=length(vec2(vent.x*17.,(vent.y+.29*vent.x)*55.));
   back*=.99-.86*(1.-smoothstep(.51,1.,ring))+.47*exp(-43.*(ring-1.12)*(ring-1.12));
   under=1.-smoothstep(-.52,-.096,B.y+.22*wing+.45*rough);
   vec3 white=pearl;
   if(under>0.){
     // Sparse, individually sized and asymmetric ventral spots. Keep the
     // leading edge and the pale centre of the mouth clear.
     vec2 uv=L.xz*7.2;
     vec3 seed=ns(floor(uv)).rgb;
     vec2 centre=fract(uv)-.5+(seed.rg-.5)*.49;
     float r=length(centre*vec2(.93,1.12))+.038*dust;
     float size=.042+.167*seed.b*seed.b;
     float spots=1.-smoothstep(size*.61,size+.025,r);
     float cloud=fb(skin*4.4+vec2(5.32,8.04));
     float area=(1.-smoothstep(.47,.87,z))*(1.-smoothstep(-.15,.37,x));
     white=mix(white,ink,area*spots*smoothstep(.43,.68,cloud)*.93);
     white*=1.-.14*trailing-.12*wing;
     if(x>-.06&&x<.61&&z<.4){
       for(int i=0;i<5;i++){
         float k=float(i);
         float h=(z-(.186-.01*k))/(.138-.01*k);
         float width=max(0.,1.-h*h);
         float q=x-(.465-.099*k-.034*h+.02*h*h)+.0015*dust;
         float slit=1.-smoothstep(.001,.005+.007*width,abs(q));
         float shade=exp(-q*q/.00069);
         float raised=exp(-(q+.015)*(q+.015)/.000081);
         white*=1.-(.57*slit+.22*shade-.13*raised)*smoothstep(.01,.6,width);
       }
     }
     float nostril=length(vec2((x-.714-.31*(z-.206))*38.,(z-.206)*66.));
     white*=1.-.64*(1.-smoothstep(.25,1.08,nostril));
   }
   col=mix(back,white,under);
 }else if(B.x<1.5){
   // Rolled lip, then a dark funnel with longitudinal ridges.
   float edge=exp(-15.*B.y);
   float rib=.84+.15*sin(154.*L.z+4.*patches);
   col=mix(vec3(.019,.014,.024)*rib,mix(pearl*.83,ink*1.45,step(.0,B.z)),edge);
   col+=vec3(.18,.093,.088)*rib*exp(-6.*B.y)*smoothstep(.02,.13,B.y);
 }else if(B.x<2.5){
   // The inside of each rolled cephalic lobe is ivory, mottling to
   // slate on the outer face and at the distal end.
   float stain=.23*(patches-.5)+.094*dust;
   under=smoothstep(-.01,.49,B.z+stain)*(1.-smoothstep(.65,.98,B.y+stain));
   col=mix(ink*1.2,pearl*.86,under);
 }else if(B.x<3.5){
   under=smoothstep(.05,.71,-B.z)*.39;
   col=mix(ink,pearl*.62,under);
 }else if(B.x<4.5){
   // Pigmented orbital fold surrounds a small, nearly black cornea.
   float r=length(vec2(B.y,B.z));
   col=ink*(.8+.82*smoothstep(.44,.92,r));
   col+=vec3(.073,.074,.068)*exp(-108.*(r-.76)*(r-.76));
 }else{
   float r=length(vec2(B.y*.78,B.z*1.31));
   col=vec3(.007,.013,.016)+vec3(.21,.146,.079)*smoothstep(.41,.73,r)*(1.-smoothstep(.78,.97,r));
 }
 // A little reflected sand light remains visible on the underside.
 col*=1.+under*.39;
 if(B.x>.5&&B.x<1.5)col*=.5;
 top*=.70;
 facing*=.83;
`

export function reefManta({T,grid,paint,material,animal}){
 const parts=[]
 const V=(...v)=>new T.Vector3(...v)
 function join(normals,i,j){
  const normal=V().fromBufferAttribute(normals,i).add(V().fromBufferAttribute(normals,j)).normalize()
  normals.setXYZ(i,...normal);normals.setXYZ(j,...normal)
 }
 const loft=(n,m,point,id,coords=(u,b)=>[u,sin(tau*b)])=>{
  const g=grid(n,m,point)
  const N=g.attributes.normal
  // The orbital seam runs pole to pole, the others along the fin or
  // tail. Share normals across the seam even at the tapered end.
  if(id===2||id===3)for(let i=0;i<=n;i++)join(N,i,i+m*(n+1))
  if(id===4||id===5)for(let j=0;j<=m;j++)join(N,j*(n+1),j*(n+1)+n)
  parts.push(paint(g,(x,y,z,i)=>[id,...coords((i%(n+1))/n,Math.floor(i/(n+1))/m)]))
  return g
 }
 // z, leading and trailing x. More sections at the forehead and around
 // the mouth corners leave the broad, thin pectorals free of hard seams.
 const plan=new T.CatmullRomCurve3([
  [0,.832,-.822],[.099,.829,-.79],[.193,.82,-.707],[.269,.804,-.626],
  [.311,.782,-.585],[.365,.684,-.549],[.459,.57,-.519],[.694,.426,-.491],
  [.949,.256,-.452],[1.205,.088,-.408],[1.448,-.084,-.368],
  [1.661,-.233,-.347],[1.79,-.336,-.336]
 ].map(a=>V(...a)),false,'catmullrom',.4)
 const nx=192,ny=164
 const sections=Array.from({length:nx+1},(_,i)=>{
  const u=2*i/nx-1
  const {x:z,y:front,z:back}=plan.getPoint(abs(u))
  const f=z/1.79
  const cut=.352*sqrt(max(0,1-(z/.269)**4))
  const thick=(.077*(1-f)+.115*bell(z/.32))*min(1,(front-back)*6)
  return {z,side:Math.sign(u),front,back,cut,thick,f}
 })
 function surface(u,b){
  const {z,side,front,back,cut,thick,f}=sections[Math.round(u*nx)]
  const a=cut+b*(tau-2*cut),c=cos(a),s=sin(a)
  const chord=(1+c)/(1+cos(cut))
  const x=back+(front-back)*chord
  const camber=(.052*chord-.038)*(1-f)+.057*f*f
  let y=camber+thick*s*(1+.32*c)
  if(s<0&&z<.4&&x>-.05){
   for(let k=0;k<5;k++){
    const h=(z-(.186-.01*k))/(.138-.01*k)
    const q=x-(.465-.099*k-.034*h+.02*h*h)
    y+=.014*bell(q/.018)*max(0,1-h*h)
   }
   y+=.008*bell((x-.714-.31*(z-.206))/.021)*bell((z-.206)/.014)
  }else if(s>0&&z<.47){
   y-=.011*bell((x-.571)/.061)*bell((z-.34-.29*(x-.571))/.022)
  }
  return V(x,y,z*side)
 }
 const body=loft(nx,ny,surface,0,(u,b)=>{
  const {cut}=sections[Math.round(u*nx)]
  const a=cut+b*(tau-2*cut)
  return [sin(a),cos(a)]
 })
 // Join the normals along the leading edge except where the mouth opens.
 const N=body.attributes.normal
 for(let i=0;i<=nx;i++){
  if(sections[i].cut>0)continue
  join(N,i,i+ny*(nx+1))
 }
 // Both oral surfaces start at the actual cut edges of the disc. The
 // throat narrows in depth, with a small rolled lip on each side.
 for(const side of [-1,1]){
  const rims=Array.from({length:49},(_,i)=>surface((72+i)/nx,side>0?0:1))
  loft(48,30,(u,b)=>{
   const p=rims[Math.round(48*u)],h=1-b
   const lip=sin(b*PI*6)*exp(-b*13)
   return V(p.x-.368*b+.018*lip,.014+h*(p.y-.014)*(1-.28*b)-side*.012*lip*sin(PI*u),p.z*(1-.33*b))
  },1,(u,b)=>[b,side])
 }
 for(const side of [-1,1]){
  // A thin, double-sided paddle rolls around its long axis. Its inner
  // face opens toward the mouth and the pointed end turns back inward.
  loft(58,34,(u,b)=>{
   const arc=tau*b
   const spread=sin(PI*u)
   const radius=(.097+.013*spread)*(1-.25*u)*sqrt(1-u**8)
   const turn=.48+1.34*u+.48*spread
   const a=turn*cos(arc)
   const lip=(.025-.019*u)*sin(arc)*sqrt(1-u**6)
   const bowl=radius/turn
   const z=.267+.12*spread+.053*u+(bowl+lip)*cos(a)-bowl*.54
   const y=-.052-.039*spread+.1*u*u+(bowl+lip)*sin(a)
   const x=.606+.558*u+.013*cos(arc)*spread
   return V(x,y,side*z)
  },2,(u,b)=>[u,-sin(tau*b)])
  // Tiny lateral eyes set into an elongated, raised brow. The clear lens
  // faces out and slightly forward, clear of the base of each paddle.
  function orbit(cx,cy,cz,rx,ry,rz,id){
   loft(30,16,(u,b)=>{
    const phi=PI*(b-.5)
    const x=rx*cos(phi)*sin(tau*u),y=ry*sin(phi),z=rz*cos(phi)*cos(tau*u)
    return V(cx+.94*x-.034*y+.34*z,cy+.995*y+.1*z,side*(cz-.34*x-.094*y+.94*z))
   },id,(u,b)=>[sin(PI*b)*sin(tau*u),-cos(PI*b)])
  }
  orbit(.721,.038,.308,.094,.057,.078,4)
  orbit(.745,.045,.373,.033,.025,.023,5)
  // Paired pelvic fins behind the disc, at the base of the whip.
  loft(22,14,(u,b)=>{
   const chord=.16*sqrt(1-u**3)
   return V(-.56-.271*u+chord*cos(tau*b),-.036-.038*u+.22*chord*sin(tau*b),side*(.122+.091*u))
  },3)
 }
 // A swept triangular dorsal fin with a rounded leading edge.
 const dorsal=new T.CatmullRomCurve3([
  V(-.372,-.831,-.031),V(-.504,-.761,.083),V(-.613,-.749,.18),
  V(-.704,-.767,.252),V(-.764,-.787,.279),V(-.789,-.789,.282)
 ],false,'catmullrom',.32)
 loft(28,18,(u,b)=>{
  const {x:front,y:back,z:y}=dorsal.getPoint(u)
  const c=cos(tau*b)
  return V(back+(front-back)*(.5+.5*c),y,.098*(front-back)*sin(tau*b)*(1+.31*c))
 },3,(u,b)=>[u,0])
 loft(78,12,(u,b)=>{
  const r=(.0058+.074*(1-u)**11+.007*(1-u))*sqrt(1-u**58)
  return V(-.65-2.45*u,-.028-.064*sin(5.6*u)+r*cos(tau*b),r*sin(tau*b)+.12*u*sin(5.2*u))
 },3,(u,b)=>[u,cos(tau*b)])
 const geometry=mergeGeometries(parts)
 geometry.computeBoundingBox()
 const shader=material(pigment+`
 if(B.x>.5&&B.x<1.5){
   col=mist(col,rd,d);
 }else if(B.x>4.5){
   float shine=pow(sat(dot(reflect(rd,norm),sun)),44.);
   col=mist(col+vec3(.46,.72,.86)*shine,rd,d);
 }else{
 `+animal+`
 }
 `,flight,{},{spine:{value:new T.Vector4()}},'','uniform vec4 spine;')
 return [geometry,shader]
}
