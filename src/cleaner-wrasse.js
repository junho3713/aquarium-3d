import {SphereGeometry} from 'three'
import {anatomy,section} from './anatomy.js'

// Labroides dimidiatus. The dark stripe tapers towards the projecting
// lower lip and spreads onto the tail. Measurements are in body lengths.
const profile=[
 [-.362,.002,.023,.013],[-.333,.003,.041,.014],[-.258,.004,.048,.019],
 [-.165,.004,.062,.025],[-.057,.002,.079,.031],[.046,.001,.088,.036],
 [.157,.003,.091,.041],[.232,.005,.085,.041],[.282,.006,.078,.04],
 [.333,.006,.064,.036],[.366,.006,.055,.031],[.413,.004,.041,.027],
 [.451,-.001,.026,.019],[.474,-.004,.015,.013],[.491,-.007,.008,.008],[.499,-.008,0,0]
]
const {sin,cos,PI}=Math

export function wrasse({k,material}){
 const {surface,sweep}=anatomy(k),{V,add,grid}=k
 surface(74,31,(u,a)=>{
  const [x,y,h,w]=section(profile,u)
  const gill=.043*Math.exp(-(((x-.247)/.024)**2))
  return V(x,y+h*cos(a),w*(1+gill)*sin(a))
 },[0,0,0])
 // Orbital rims and convex corneas. The grooves in front of the gill
 // cover and the upper lip sit barely proud of the flank.
 for(const d of [-1,1]){
  for(const [r,z,tag] of [[.0261,.0291,1],[.0216,.0341,2]]){
   add(new SphereGeometry(1,21,13).scale(r,r,.0107).rotateY(.132*d)
     .translate(.376,.014,d*z),(x,y)=>[(x-.376)/r,(y-.014)/r,d],tag)
  }
  sweep([[.496,-.005,0,.0015],[.482,-.004,.012*d,.0013],
   [.462,-.007,.017*d,.0016],[.433,-.012,.024*d,.0004]],[.21,.15,.07],3,6,4)
  sweep([[.271,.057,.029*d,.0002],[.249,.041,.038*d,.0013],
   [.241,.003,.042*d,.0019],[.243,-.03,.039*d,.0015],
   [.275,-.06,.026*d,.0002]],[.076,.081,.056],3,6,5)
 }
 function web(n,tag,point,rays){
  add(grid(n,7,point),(x,y,z,i)=>[i%(n+1)*rays/n,Math.floor(i/(n+1))/7,Math.sign(z)],tag)
 }
 for(const sign of [-1,1]){
  // Short rounded paddles, folded at the shoulder.
  web(28,5,(u,v)=>V(.224-.009*u-v*(.099+.027*sin(PI*u)),
    -.044+.038*u+.035*(u-.7)*v,sign*(.038+.065*v*(.9+.1*sin(PI*u)))),13)
  web(18,4,(u,v)=>V(.137-u*.049-(.094+.028*u)*v,
    -.067-.026*v*(1-u),sign*(.012+.038*v)),6)
 }
 // Continuous dorsal and shorter anal fin. Sample their attachment
 // along the upper and lower contours of the same body loft.
 for(const sign of [-1,1]){
  web(61,4,(u,v)=>{
   const [x,y,h]=section(profile,.052+u*(sign>0?.451:.316))
   const rise=(.008+.027*(1-u)*Math.pow(sin(u*PI),.31))*(1-.51*u)
   return V(x-v*(.026+.043*(1-u)),y+sign*(.89*h+v*(rise+.106*h)),0)
  },sign>0?23:16)
 }
 web(42,4,(u,v)=>V(-.32-v*(.132+.048*sin(PI*u)),.003+(2*u-1)*(.033+.043*v),
    .003*sin(PI*u)*v),16)
 return k.flush(null,false,material(skin,motion,{alphaToCoverage:true}))
}

const motion=`
 float a=t*8.617+sin(1.84*t)-4.51*(.5-p.x);
 float flex=max(0.,.301-p.x);
 p.z+=.125*flex*flex*sin(a);
 norm.x-=.125*flex*(-2.*sin(a)+4.51*flex*cos(a))*norm.z;
 if(uv.x>4.5){
  float wave=sin(t*10.87+B.z*.51+B.x*.12);
  p.z+=B.z*.039*B.y*wave;
  p.x+=.024*B.y*wave;
 }
`
const skin=`
 float x=L.x,y=L.y,z=abs(L.z),kind=floor(U.x+.5);
 vec2 p=L.xy+L.z*vec2(-.123,.482);
 float speck=n(p*481.);
 float cloud=fb(p*24.6);
 float rim=pow(sat(1.+dot(norm,rd)),3.);
 float rear=1.-smoothstep(-.17,.23,x);
 vec2 tile=vec2(x+.063*y+.56*y*y,y+.007*sin(5.*x))*vec2(68.,83.);
 float fine=1.-smoothstep(.22,.97,length(fwidth(tile)));
 tile+=.184*(ns(p*31.).ga-.5);
 tile.x+=.5*mod(floor(tile.y),2.);
 vec2 a=fract(tile)-.5;
 float plate=exp(-127.*pow(abs(a.x+.84*a.y*a.y-.145),2.))*(1.-smoothstep(.27,.5,abs(a.y)));
 float mark=(n(floor(tile))-.5)*fine*(1.-smoothstep(.135,.47,length(a)));
 float stripeY=y-.006-.008*sin(7.74*x-1.16);
 float width=.032-.027*x-.008*smoothstep(.34,.5,x);
 float band=1.-smoothstep(width-.002,width+.0017,abs(stripeY)+.003*cloud);
 vec3 white=mix(vec3(.978,.918,.726),vec3(.114,.597,.962),rear);
 white=mix(white,vec3(.085,.198,.336),.72*smoothstep(.036,.096,y));
 white+=vec3(.205,.463,.584)*exp(-1863.*pow(abs(stripeY-width-.009),2.));
 vec3 navy=vec3(.016,.023,.048)+vec3(.019,.032,.047)*cloud;
 col=mix(white,navy,band);
 float reflectivity=.146;
 if(kind<.5){
  float cheek=smoothstep(.225,.254,x);
  float silk=pow(sat(.56+norm.y*.37-.24*rd.y),3.);
  col*=1.+(.273*mark-.089*plate*fine)*(1.-cheek)+.213*(speck-.5)+.178*(cloud-.5);
  col+=vec3(.017,.068,.117)*plate*fine*(1.-cheek)*(.36+silk)*(.48+cloud);
  col+=vec3(.036,.104,.149)*exp(-5194.*pow(abs(x-.259-.047*sin(39.*y)),2.));
  float nostril=length((L.xy-vec2(.437,.014))*vec2(1.,1.71));
  col*=1.-.771*exp(-57011.*nostril*nostril);
  col*=1.-.58*smoothstep(.47,.496,x)*smoothstep(-.013,-.004,y);
 }else if(kind<2.5){
  float radius=length(B.xy);
  float stria=sin(41.*atan(B.y,B.x+.0001)+3.*speck);
  col=vec3(.011,.014,.019);
  if(kind>1.5){
   float iris=smoothstep(.481,.543,radius)*(1.-smoothstep(.791,.98,radius));
   col+=vec3(.418,.327,.186)*iris*(.725+.318*stria+.414*B.y);
   col+=vec3(.056,.142,.178)*exp(-28.*pow(abs(radius-.862),2.));
   col+=vec3(.091,.179,.233)*smoothstep(.34,.78,reflect(rd,norm).y);
   reflectivity=1.62;
  }
 }else if(kind<3.5)col=B;
 else{
  float rib=1.-smoothstep(.027,.172,abs(fract(B.x+.5)-.5));
  float hem=smoothstep(.914,.967,B.y);
  bool tail=x<-.367;
  col=mix(col,vec3(.614,.83,.95),tail?.227:.556);
  col*=.83+.19*rib;
  col+=vec3(.109,.142,.189)*hem;
  alpha=clamp((tail?.68:.39)+.31*rib+.13*hem,0.,1.);
 }
 float ca=caustic(P,1.77);
 float shade=passingShade(P);
 vec3 lamp=normalize(-.57*rd+vec3(-.27,.71,.438));
 float shine=pow(sat(dot(reflect(rd,norm),lamp)),42.);
 col*=vec3(.659,.729,.773)+vec3(.43,.412,.35)*facing+.187*top+.277*ca;
 col+=vec3(.864,.942,1.)*(reflectivity*shine+.075*rim);
 col=mist(col*(1.-.412*shade),rd,d)+.39*rays(rd,d);
`
