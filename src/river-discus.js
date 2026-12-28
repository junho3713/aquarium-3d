import {flow} from './habitat-motion.js'
import {Vector3} from 'three'
import {anatomy,section} from './anatomy.js'

const {PI,sin,cos,floor,atan2,hypot}=Math
const tau=2*PI

// Green discus (Symphysodon tarzoo). A laterally compressed body with
// long dorsal and anal fins continuing its outline to the caudal peduncle.
function discus(k){
 const {surface}=anatomy(k),{grid,V,add}=k
 const body=[
  [.499,.0241,.0239,.0001],[.487,.042,-.01,.017],[.464,.059,-.056,.027],
  [.436,.08,-.105,.041],[.408,.135,-.161,.052],[.362,.212,-.225,.064],
  [.29,.276,-.281,.077],[.196,.315,-.327,.087],[.08,.339,-.335,.098],
  [-.023,.329,-.307,.089],[-.106,.288,-.251,.069],[-.174,.212,-.18,.053],
  [-.229,.135,-.111,.032],[-.29,.065,-.048,.019],[-.344,.047,-.042,.012],
  [-.375,.0011,.0009,.0001]
 ]
 surface(36,20,(u,a)=>{
  const [x,hi,lo,w]=section(body,u),q=cos(a)
  const y=lo+.5*(hi-lo)*(1+q)
  const socket=Math.exp(-(((x-.336)/.058)**2+((y-.082)/.052)**2))
  const cheek=Math.exp(-(((x-.271+.53*y*y)/.022)**2+((y+.019)/.154)**2))
  return V(x,y,w*sin(a)*(1-.097*socket+.061*cheek))
 },(_x,_y,_z,i)=>[cos(floor(i/37)*PI/10),0,0],0)

 // Slightly convex, scalloped membranes. Rows include both root and
 // leading edge, so fine fin rays naturally spread out towards the rim.
 function fin(rows,n,m,tag,rays,side=1){
  add(grid(n,m,(u,v)=>{
   const [x,y,z,X,Y,Z]=section(rows,u)
   const t=v*(1-.012*v**3*(1-cos(tau*rays*u)))
   return V(x+(X-x)*t,y+(Y-y)*t,side*(z+(Z-z)*t+.007*sin(PI*v)*sin(PI*u)))
  }),(_x,_y,_z,i)=>[i%(n+1)/n,floor(i/(n+1))/m,rays],tag)
 }
 fin([
  [.34,.206,0,.345,.22,0],[.287,.249,0,.285,.304,.002],
  [.21,.282,0,.172,.389,.004],[.087,.3,0,.052,.422,.004],
  [-.03,.296,0,-.096,.421,.002],[-.116,.25,0,-.219,.365,.006],
  [-.179,.178,0,-.319,.251,.003],[-.226,.106,0,-.362,.172,.001],
  [-.246,.084,0,-.399,.135,0],[-.256,.07,0,-.272,.08,0]
 ],32,5,1,30)
 fin([
  [.184,-.301,0,.151,-.333,0],[.113,-.307,0,.057,-.391,-.002],
  [.023,-.291,0,-.093,-.391,-.003],[-.083,-.249,0,-.199,-.346,-.001],
  [-.151,-.178,0,-.293,-.258,-.004],[-.211,-.11,0,-.368,-.145,-.003],
  [-.249,-.072,0,-.385,-.116,0],[-.268,-.047,0,-.284,-.05,0]
 ],27,5,2,24)
 fin([[-.308,.038,0,-.468,.115,0],[-.332,.031,0,-.494,.081,.002],
  [-.347,.003,0,-.502,.011,0],[-.336,-.021,0,-.497,-.066,-.002],
  [-.309,-.038,0,-.465,-.11,0]],15,4,3,16)
 for(const side of [-1,1]){
  // Pectoral fan and the elongated pelvic fins.
  fin([[.239,-.014,.074,.026,-.004,.183],[.221,-.016,.081,-.006,-.039,.17],
   [.213,-.04,.083,.037,-.097,.149],[.207,-.066,.073,.09,-.13,.118]],9,3,4,11,side)
  fin([[.261,-.241,.035,.027,-.432,.047],[.228,-.262,.031,.073,-.395,.053],
   [.217,-.272,.026,.129,-.331,.048]],6,4,5,5,side)
  // Dark orbital recess, flush amber iris, curved corneal surface.
  const e=grid(16,5,(u,v)=>{
   const a=u*tau,r=.001+.999*v
   const x=.336+.052*r*cos(a),y=.082+.05*r*sin(a)
   const z=.077-.015*r*r-.14*(x-.336)-.12*(y-.082)-.012*v**10
   return V(x,y,side*z)
  })
  add(e,(x,y)=>[(x-.336)/.052,(y-.082)/.05,0],6)
 }
}

const flex=`
 float phase=t*(6.03+1.37*variation)+fishLength*397.;
 float weight=smoothstep(-.153,.5,-p.x);
 float bend=phase+4.83*p.x+.36*sin(t*.853+phase*.21);
 float flexion=.093*weight*weight*sin(bend);
 if(U.x>3.5&&U.x<4.5){
  float beat=1.847*phase+sign(p.z)*.47;
  p.z+=sign(p.z)*B.y*(.047*sin(beat)-.019);
  p.y+=.022*B.y*sin(beat+.946);
  norm.x+=.15*sin(beat);
 }else if(U.x>.5&&U.x<5.5){
  p.z+=B.y*B.y*.019*sin(phase*.92+6.*p.x+5.*p.y);
  norm.z+=.069*sin(phase*.89+5.*p.y);
 }
 p.z+=flexion;
 norm.x+=weight*norm.z*(.32*sin(bend)-.34*cos(bend));
`

const skin=`
 float part=floor(U.x+.5);
 float fade=variation-.5;
 float gleam=pow(sat(dot(reflect(rd,norm),riverKey)),17.);
 float glow=sat(reflect(rd,norm).y);
 float rim=pow(1.-sat(dot(-rd,norm)),3.);
 vec2 q=L.xy;
 float grit=n(q*173.+variation*31.);
 float veil=n(q*vec2(12.,7.)+variation*7.);
 float high=smoothstep(-.268,.32,q.y);
 float silvery=sin(5.*norm.x+3.1*norm.z+fade);
 vec3 pearl=mix(vec3(.127,.605,.56),vec3(.451,.923,.824),sat(.69+.4*silvery));
 vec3 amber=mix(vec3(.785,.603,.257),vec3(.331,.348,.154),high);
 vec3 lake=mix(vec3(.544,.743,.524),vec3(.086,.321,.237),high);
 float green=smoothstep(.12,.86,variation+.43*(veil-.5));
 vec3 base=mix(amber,lake,green);
 // Nine irregular, graduated bars, the first of which crosses the eye.
 float arc=q.x+.225*q.y*q.y-.031*q.y+.006*sin(39.*q.y+12.*q.x);
 float axis=(arc-.336)*12.3+.073*veil;
 float band=abs(fract(axis+.5)-.5);
 float stripes=1.-smoothstep(.033,.279+.076*veil,band);
 float dark=.36+.13*cos(floor(axis+.5)*1.89+variation*4.);
 dark+=.32*(1.-smoothstep(.31,.68,abs(axis)));
 // Rows of ruby spots in the flank and anal fin.
 vec2 cells=q*vec2(29.,27.)+fade*7.+1.1*veil;
 cells.x+=floor(cells.y)*.5;
 float speck=n(floor(cells)*9.7+variation*5.3);
 float ruby=1.-smoothstep(.064,.192,length(fract(cells)-.5));
 ruby*=smoothstep(.27,.48,speck)*(1.-smoothstep(.15,.276,q.x));
 float ripple=q.y*22.+.62*veil+.14*sin(28.*q.x+8.*q.y+variation*3.)+.064*sin(71.*q.x+12.*q.y);
 float line=abs(fract(ripple)-.5);
 float ink=1.-smoothstep(.049,.21,line);
 if(part==0.){
  // Tiny overlapping scale edges. Iridescent lines concentrate on
  // the forehead and gill plate, leaving the bars visible further back.
  vec2 tiles=q*vec2(46.,51.);
  tiles.y+=floor(tiles.x)*.5;
  float scale=length((fract(tiles)-vec2(.27,.5))*vec2(.78,1.));
  float relief=smoothstep(.386,.461,scale)*(1.-smoothstep(.47,.553,scale));
  float crown=smoothstep(.092,.282,abs(q.y-.022)+.49*q.x);
  col=base*(.861+.212*veil+.118*grit)*(1.-dark*stripes);
  col=mix(col,pearl,(.179+.759*crown)*ink*(.54+.46*veil));
  col=mix(col,vec3(.689,.116,.055),ruby*.916);
  float cheek=q.x-.22-.893*pow(abs(q.y-.01),2.);
  col*=1.-.522*exp(-abs(cheek)*138.)*(1.-smoothstep(.117,.228,abs(q.y)));
  col+=pearl*.17*exp(-abs(cheek-.012)*166.);
  float lip=q.y-.021+.31*(.498-q.x);
  col*=1.-.783*(1.-smoothstep(.001,.006,abs(lip)))*smoothstep(.411,.466,q.x);
  col*=1.-.633*(1.-smoothstep(.003,.009,length(q-vec2(.422,.048))));
  col+=vec3(.884,.891,.667)*(.034+.235*gleam+.117*glow)*relief;
 }else if(part==6.){
  float r=length(B.xy);
  vec3 iris=mix(vec3(.88,.364,.083),vec3(.458,.109,.026),.5+.35*B.y+.15*grit);
  float blades=cos(atan(B.y,B.x)*37.+grit);
  iris*=(.82+.152*blades+.121*grit)*(.916-.215*B.y);
  col=mix(vec3(.012,.021,.019),iris,smoothstep(.385,.443,r)*(1.-smoothstep(.66,.795,r)));
  col=mix(col,base*.63,smoothstep(.841,.995,r));
  col+=vec3(.89,.946,.967)*(.62*pow(glow,43.)+.63*gleam);
 }else{
  float ray=.5+.5*cos(B.x*6.283185*B.z+.38*grit);
  float border=smoothstep(.782,.943,B.y);
  col=mix(base,vec3(.107,.238,.183),.47*B.y)*(1.-.45*stripes);
  col=mix(col,pearl,.796*ink);
  col=mix(col,vec3(.749,.142,.052),ruby*.85);
  col=mix(col,vec3(.625,.212,.119),border*.759);
  if(part==3.)col=mix(col,vec3(.576,.629,.401),.457*B.y);
  if(part==4.)col=mix(base,vec3(.649,.729,.533),.395);
  if(part==5.)col=mix(vec3(.747,.207,.091),pearl,.71*B.x);
  col*=.706+.263*ray+.133*grit;
  alpha=1.-smoothstep(.938,1.,B.y)*.57;
 }
 float edge=.276*rim+.163*pow(glow,12.)+.22*gleam;
 col*=vec3(.652,.718,.601)+.426*sat(dot(norm,riverKey))+.16*top+.251*caustic(P,2.);
 col+=vec3(.721,.902,.885)*edge;
 col=mix(col,vec3(.072,.187,.116),.041+.207*smoothstep(3.,10.,d));
`

// Small families cruise near the window, in front of the long arapaima
// circuit. Each slot is an arc-length offset; the turn never compresses
// a school onto the centreline. A lower central group leaves the
// breathing pass and both of the deeper shoals visible from the hall.
const families=[
 // Centre, straight half-span, height bias, drift, direction, count.
 [0,1.23,0,.203,1,8],[-3.66,1.398,.57,.172,-1,6],[3.66,1.398,.384,.191,1,6]
]
const slots=[
 // Station, height and lateral offset.
 [0,1.01,0],[-.333,.823,-.017],[.349,.709,.016],
 [.738,.918,-.021],[-.772,.927,.021],[.053,.619,-.015],
 [.368,.958,-.008],[-.661,.685,-.011]
]
function track(time,out,band,i){
 const [x0,span,y0,speed,heading]=families[band]
 const [s,h,spread]=slots[i],phase=2.4*i+1.81*band
 const turn=.212,half=2*span+PI*turn
 const t=flow(time,23+band,.92)-1.3
 const at=s+speed*t+.094*sin(1.071*t+band)+.048*sin(.81*t+s+.2*phase)+.73*band
 const lap=floor((at+span)/half),dir=lap%2?-1:1
 const u=at-half*lap,angle=Math.max(0,u-span)/turn
 const r=turn+spread+.012*sin(phase+.491*t)+.012*sin(t*.819+1.9*s)
 const rise=.047*sin(.762*t+1.27*s+band)+.023*sin(.911*t+phase)
 return out.set(x0+heading*dir*(Math.min(span,u)+r*sin(angle)),y0+h+rise,-.555+dir*r*cos(angle))
}

const focus=new Vector3()
export function discusCenter(time,out){
 return track(time,focus,0,0).toArray(out)
}

function steer(band){
 return (o,index)=>{
  const i=index%8,phase=2.4*index
  const before=new Vector3(),after=new Vector3()
  return time=>{
   track(time,o.position,band,i)
   track(time-.231,before,band,i)
   track(time+.231,after,band,i).sub(before)
   const yaw=atan2(-after.z,after.x)+.074*sin(2.71*time+phase)
   const pitch=.488*atan2(after.y,.041+hypot(after.x,after.z))
   o.rotation.set(.087*sin(time*1.64+phase),yaw,pitch,'YZX')
  }
 }
}

export function greenDiscus(context,shoalBatch){
 const school=shoalBatch(context,'discus',skin,flex,discus)
 for(let b=0;b<families.length;b++){
  const sizes=Array.from({length:families[b][5]},(_,i)=>
   b===0&&i===0?.186:.153+.022*cos(1.97*i+2.71*b))
  school(sizes,steer(b),8*b)
 }
}
