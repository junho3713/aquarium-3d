import {swimTime,trim} from './swim-rhythm.js'
import {shoalTime} from './habitat-motion.js'
import * as T from 'three'
import {anatomy,section} from './anatomy.js'
import {shapes} from './marine-forms.js'
import {feeding,bed,colony,upper,lower,grip,hingeX,hingeY,shoulder,strideAt} from './crab-rig.js'
import {foraging} from './crab-foraging.js'

const {sin,cos,PI,abs,max,min,atan2}=Math
const amber=[.741,.306,.143],rust=[.565,.232,.143],cream=[.812,.673,.536]
const pink=[.814,.402,.244],joint=[.241,.122,.094],horn=[.198,.125,.098]

// Local +Y runs along each link. This keeps the propodus and its fixed
// finger one continuous piece and the dactyl seated in a rounded socket.
function claw(k,side,id,spur){
 const {V,tint}=k,{surface,sweep}=anatomy(k),{oval}=shapes(k)
 const P=(x,y,z=0)=>V(side*x,y,z)
 const rows=[
  [0,-.023,.013,.016],[.001,.006,.029,.032],[.004,.052,.038,.033],
  [.003,.138,.048,.041],[-.003,.203,.061,.046],[-.006,.241,.064,.045],
  [-.013,.269,.058,.042],[-.025,.292,.041,.034],[-.036,.316,.029,.027],
  [-.041,.389,.023,.021],[-.041,.46,.017,.015],[-.031,.518,.012,.011],
  [-.016,.553,.007,.006],[-.005,grip,.001,.001]
 ]
 const movable=[
  [hingeX,.252,.017,.018],[hingeX,hingeY,.032,.033],[.034,.311,.03,.024],
  [.042,.383,.021,.019],[.042,.449,.017,.015],[.033,.511,.012,.011],
  [.018,.552,.007,.006],[.005,grip-.002,.001,.001]
 ]
 for(const [profile,tag] of [[rows,id],[movable,id+1]]){
  const sign=tag===id?-1:1
  surface((profile.length-1)*3,12,(u,a)=>{
   const [x,y,w,d]=section(profile,u)
   return P(x+w*cos(a),y,d*sin(a)-.011*sin(PI*y/grip))
  },(x,y,z)=>{
   if(y>.508)return y>.544?horn:joint
   if(y<.028)return joint
   if(y>.276)return side*sign*x<.03?cream:tint(pink,.871)
   return y<.101?rust:pink
  },tag)
  // Uneven calcified teeth sit on the concave cutting edges.
  for(let i=0;i<7;i++){
   const y=.324+i*.026+(tag===id?.012:0)
   const r=.0092-.00056*i,w=.026-.0009*i
   spur(P(sign*w,y,-.009),P(-sign*.018,.005,.001),r,cream,tag)
  }
 }
 // Sclerotised oval hinge plate on each side of the joint.
 for(const sign of [-1,1])oval(...P(hingeX,hingeY,-.011+.031*sign),.017,.015,.005,rust,id+1,0,10)
 // Two fine ridges continue the seam over the palm.
 for(const sign of [-1,1])sweep([[...P(.016,.072,sign*.028-.004),.002],
  [...P(.026,.156,sign*.034-.008),.0038],[...P(.04,.232,sign*.029-.011),.003],
  [...P(.033,.265,sign*.024-.011),.0004]],pink,id,6,2)
}

// Four pairs of long walking legs grow from the sides, behind the two
// forward chelipeds. Foot positions are reused by the moving contact shadows.
function spider(k){
 const {V,roll,tint}=k,{sweep,surface}=anatomy(k),{oval}=shapes(k)
 const feet=[]
 // A pair of branchial lobes flanks the heart and gastric bosses.
 const rows=[
  [-.323,.026,.877,.786],[-.269,.132,.918,.702],[-.19,.211,.976,.661],
  [-.074,.29,1.03,.626],[.062,.346,1.056,.632],[.184,.322,1.036,.664],
  [.281,.236,.973,.683],[.342,.108,.912,.762],[.349,.003,.86,.821]
 ]
 function shield(u,a){
  const [z,w,hi,lo]=section(rows,u),c=cos(a),s=sin(a)
  const r=w*(1+.024*sin(51*z)*cos(5*s)+.016*sin(33*s)*cos(7*z))
  const bump=.005*sin(79*z+11*s)*sin(25*s)+.008*cos(12*s)*sin(10*u)
   -.017*Math.exp(-((z+.116+.066*s*s)**2)/.0004)+.034*cos(s*9)*sin(PI*u)
   -.016*Math.exp(-((abs(s)-.393-.44*z)**2)/.00183)
  const y=lo+(hi-lo)*(.36+(c<0?.36*c:.64*Math.pow(c,.71)))+bump*max(0,c)
  // Close both polar openings of the shield behind the epistome and
  // abdomen. The rest of the loft, including all leg seats, stays put.
  const end=min(1,.00005+54*min(u,1-u))
  return V(r*s*end,(hi+lo)*.5*(1-end)+y*end,z)
 }
 const ochre=[.783,.436,.251],limestone=[.869,.734,.589]
 surface(54,48,shield,(x,y,z)=>{
  if(y<.751)return cream
  const dome=abs(x)>.112&&z>-.14&&z<.215
  return dome?ochre:abs(x)>.29||z<-.232?rust:amber
 },1)
 function spur(p,v,r,color,id){
  const end=p.clone().add(v),mid=p.clone().lerp(end,.41)
  mid.y+=r*.108
  sweep([[...p,r],[...mid,.635*r],[...end,.00037]],color,id,6,1)
 }
 // Low rounded tubercles with scattered sharper grazing spines.
 for(let i=0;i<111;i++){
  const a=roll(-1.42,1.42),u=roll(.114,.877),p=shield(u,a)
  const r=roll(.006,.019)
  const pale=i%7?pink:cream
  const axis=V(sin(a),cos(a),(u-.49)*1.21).normalize()
  p.addScaledVector(axis,-.32*r)
  if(i%3){
   // Broad, slightly leaning calcareous bosses rather than beads.
   const edge=V(cos(a),-sin(a),0),tangent=V().crossVectors(edge,axis)
   surface(3,6,(v,b)=>{
    const width=r*(1.27-.36*v-.909*v**3)
    return p.clone().addScaledVector(axis,r*v*(1.29+.21*sin(i)))
     .addScaledVector(edge,width*cos(b)).addScaledVector(tangent,width*.871*sin(b)+.16*r*v)
   },(x,y,z,j)=>j%4===3?limestone:j%4===0?rust:pale,1)
  }else{
   const h=roll(1.46,2.64)
   spur(p,axis.multiplyScalar(r*h),r,pale,1)
  }
 }
 // An articulated hinge has a dark ligament in the centre, partly
 // covered by the flared ends of the adjoining chitinous segments.
 function segment(a,b,r,id,tip=false,spines=0){
  const at=(f,w)=>{
   const p=a.clone().lerp(b,f)
   p.y+=r*.281*sin(PI*f)
   if(tip)p.x+=Math.sign(a.x)*.018*sin(PI*f)
   return [...p,w*r,w*r*.898]
  }
  const widths=tip?[[0,.571],[.071,.927],[.224,.879],[.627,.607],[.872,.236],[1.012,.022]]:
   [[0,.531],[.041,.843],[.102,.994],[.213,.935],[.473,.803],[.737,.732],
    [.848,.78],[.915,.942],[.961,.827],[1,.528]]
  const palette=tip?[joint,rust,pink,rust,horn,horn]:
   [joint,rust,pink,amber,rust,amber,pink,rust,tint(rust,.742),joint]
  const tube=sweep(widths.map(pair=>at(...pair)),(_x,_y,_z,i)=>palette[i%widths.length],id,11,1)
  // Coordinates for the long pale ridges on the cuticle. Keep the exact
  // vertex positions and tags used by the gait, contact shadows and claws.
  const {uv,tint:color}=tube.attributes
  for(let i=0;i<uv.count;i++){
   uv.setY(i,-1-(i%widths.length)/(widths.length-1))
   color.setZ(i,Math.floor(i/widths.length)/11)
  }
  if(!tip)oval(...b,r*.749,r*.714,r*.76,tint(rust,.813),id,0,10)
  for(let i=0;i<spines;i++){
   const p=a.clone().lerp(b,.127+.711*i/spines)
   const dir=b.clone().sub(a).normalize(),perp=V(0,1,-.41)
   perp.addScaledVector(dir,-dir.dot(perp)).normalize()
   p.addScaledVector(perp,.61*r)
   spur(p,perp.multiplyScalar(r*roll(.54,.94)).addScaledVector(dir,r*.262),
    r*.236,i%3?pink:cream,id)
  }
 }
 // The maxillipeds fold over a recessed buccal cavity. A transverse lip
 // beneath the forked rostrum supports the two pairs of sensory appendages.
 const recess=[.174,.086,.061],edge=[.921,.784,.633]
 oval(0,.764,-.293,.111,.068,.036,recess,1,0,16)
 oval(0,.815,-.3,.108,.031,.036,ochre,1,0,14)
 spur(V(0,.832,-.323),V(0,-.032,-.046),.012,limestone,1)
 for(const side of [-1,1]){
  const P=(x,y,z)=>V(side*x,y,z)
  const rim=[]
  for(let j=0;j<=19;j++){
   const p=shield(.123+.798*j/19,1.416*side)
   rim.push([...p,.009+.004*sin(j)])
   if(j%2===0)spur(p,P(.034,.017,.016*(j/10-1)),.013,pink,1)
  }
  sweep(rim,rust,1,7,2)
  // Two tapered rostral spines, and the projecting orbital eave on
  // either side of the eyestalk (Macrocheira, Crabs of Japan, Naturalis).
  sweep([[...P(.037,.882,-.249),.031,.026],[...P(.039,.892,-.309),.026,.018],
   [...P(.046,.904,-.359),.013,.011],[...P(.052,.923,-.398),.006,.005],
   [...P(.056,.938,-.417),.0004,.0004]],(x,y,z)=>z<-.38?edge:z<-.319?ochre:pink,1,10)
  for(let j=0;j<3;j++)spur(P(.044+.003*j,.901+.005*j,-.316-.02*j),
   P(.009,.016,-.007),.0048-j*.0008,cream,1)
  oval(...P(.108,.859,-.265),.047,.042,.033,recess,1,.233*side,12)
  sweep([[...P(.072,.843,-.276),.024],[...P(.081,.884,-.291),.02],
   [...P(.116,.901,-.279),.017],[...P(.146,.885,-.256),.022],
   [...P(.168,.848,-.222),.026]],(x,y)=>y>.901?ochre:pink,1,9)
  spur(P(.092,.891,-.294),P(.022,.036,-.056),.016,ochre,1)
  spur(P(.135,.883,-.256),P(.043,.026,-.047),.02,amber,1)
  spur(P(.159,.849,-.23),P(.053,.018,-.043),.016,pink,1)
  // Stalk, constricted hinge, rounded calcified eyecup, corneal dome.
  sweep([[...P(.096,.85,-.255),.019],[...P(.115,.859,-.284),.019],
   [...P(.132,.864,-.306),.011],[...P(.14,.867,-.312),.013],
   [...P(.152,.871,-.332),.0195],[...P(.155,.873,-.337),.018],
   [...P(.159,.875,-.344),.014]],(x,y,z)=>{
   if(z<-.34)return horn
   if(z<-.313)return y>.877?cream:ochre
   return z<-.3?joint:pink
  },2,12)
  oval(...P(.16,.875,-.347),.0165,.0144,.0163,[.073,.049,.028],10,.133*side,18)
  // The long flagellum sweeps in a different plane from the short
  // bifurcated antennule. Each has a solid pedestal below the eye.
  const annuli=(x,y,z)=>z>-.346?ochre:z>-.388?amber:edge
  sweep([[...P(.084,.811,-.269),.016],[...P(.091,.809,-.304),.014],
   [...P(.113,.818,-.343),.009],[...P(.129,.831,-.362),.007],
   [...P(.138,.836,-.381),.0037],[...P(.151,.837,-.424),.0029],
   [...P(.173,.827,-.482),.0021],[...P(.199,.809,-.541),.00058]],annuli,7,8)
  sweep([[...P(.031,.824,-.292),.015],[...P(.034,.836,-.338),.012],
   [...P(.056,.822,-.363),.008],[...P(.066,.842,-.389),.005],
   [...P(.066,.849,-.396),.004]],annuli,8,8)
  for(const sign of [-1,1]){
   const branch=[[...P(.066,.847,-.394),.0039],[...P(.069+.006*sign,.855,-.422),.0023],
    [...P(.076+.016*sign,.861+.013*sign,-.453),.00054]]
   sweep(branch,edge,8,5)
   if(sign>0)for(let j=0;j<7;j++){
    const [x,y,z]=section(branch,.237+.102*j),p=V(x,y,z)
    sweep([[...p,.00084],[...p.add(P(.009,.004,-.004)),.00022]],cream,8,3,1)
   }
  }
  // Layered mouthparts. The broad outer maxillipeds cover a smaller
  // pair of palps and a fringe of setae brushing food toward the midline.
  sweep([[...P(.089,.758,-.258),.028],[...P(.092,.733,-.284),.026],
   [...P(.073,.703,-.302),.022],[...P(.048,.695,-.293),.016],
   [...P(.024,.691,-.263),.008]],(x,y,z)=>z<-.308?ochre:rust,1,10)
  sweep([[...P(.077,.717,-.281),.021,.018],[...P(.067,.712,-.307),.019,.024],
   [...P(.057,.728,-.327),.015,.026],[...P(.056,.754,-.329),.014,.022],
   [...P(.062,.778,-.32),.012,.019],[...P(.055,.786,-.312),.008,.008]],
   (x,y,z)=>y<.716?rust:abs(x)<.055?limestone:pink,9,11)
  sweep([[...P(.066,.773,-.318),.013],[...P(.052,.784,-.331),.011],
   [...P(.031,.776,-.346),.009],[...P(.026,.762,-.348),.008],
   [...P(.024,.741,-.342),.004]],(x,y)=>y>.751?ochre:edge,9,8)
  sweep([[...P(.018,.718,-.303),.013],[...P(.021,.737,-.331),.012],
   [...P(.014,.754,-.342),.009],[...P(.008,.77,-.339),.004]],cream,9,8)
  for(let j=0;j<13;j++){
   const f=j/12,p=P(.028-.006*f,.766-.024*f,-.346+.004*f)
   const dir=P(-.015-.004*cos(j),.002*sin(3*j),-.008-.003*sin(j))
   sweep([[...p,.0013],[...p.add(dir),.00025]],j%3?limestone:pink,9,4,1)
  }
  for(let i=0;i<4;i++){
   const id=3+i,z=-.157+.109*i
   const reach=[1.47,1.658,1.569,1.154][i]+side*.037*sin(2.3*i+.4)
   const depth=[-.772,-.134,.511,1.076][i]+side*.061*cos(2.1*i)
   const a=P(.134,.728,z),b=P(.341,.75,z*1.42)
   const knee=P(.632*reach,1.417-.096*i+.058*side*cos(1.57*i),.598*depth)
   const heel=P(.933*reach,.833-.051*i+.056*side*sin(i*1.1),.842*depth)
   const ankle=P(reach,.269,.971*depth),tip=P(reach-.065,.003,depth)
   segment(a,b,.073,id)
   segment(b,knee,.055-.003*i,id,false,6)
   segment(knee,heel,.044-.002*i,id,false,3)
   segment(heel,ankle,.034-.002*i,id)
   segment(ankle,tip,.023,id,true)
   feet.push({b,knee,heel,tip,id})
  }
  const id=side<0?11:15
  segment(P(.128,.725,-.131),shoulder(side),.065,1)
  segment(V(),V(0,upper,0),.056,id,false,6)
  segment(V(),V(0,lower,0),.046,id+1,false,3)
  claw(k,side,id+2,spur)
 }
 return feet
}

const joints=`
 uniform vec2 feet[8];
 uniform mat4 chelae[8];
 uniform float phase;
 mat2 crabJoint(float angle){return mat2(cos(angle),sin(angle),-sin(angle),cos(angle));}
`
const gait=`
 float part=U.x;
 float a=t+phase;
 if(part>=3.&&part<=6.){
  vec2 stepOffset=feet[int(part)-3+(p.x>0.?4:0)];
  float reach=smoothstep(.34,1.06,abs(p.x));
  // Load passes from the fixed foot through the elbow to the shoulder.
  p.x+=reach*stepOffset.x*(1.-.48*smoothstep(.26,1.31,p.y));
  p.y+=reach*stepOffset.y;
 }else if(part>=11.){
  mat4 joint=chelae[int(part)-11];
  p=(joint*vec4(p,1.)).xyz;
  norm=mat3(joint)*norm;
 }else if(part==2.||part==10.){
  float hand=sign(p.x),look=a+.462*hand;
  float weight=part==10.?1.:smoothstep(.273,.313,-p.z);
  mat2 swivel=crabJoint(weight*hand*.093*sin(1.684*look+.72*sin(3.83*look)));
  mat2 lift=crabJoint(weight*.061*sin(2.228*look+.412*hand));
  vec3 orbit=vec3(hand*.112,.858,-.278);
  p-=orbit;
  p.xz=swivel*p.xz;norm.xz=swivel*norm.xz;
  p.yz=lift*p.yz;norm.yz=lift*norm.yz;
  p+=orbit;
 }else if(part==7.||part==8.){
  float hand=sign(p.x),clockA=a+hand*.917;
  bool outer=part==7.;
  float f=outer?smoothstep(.309,.536,-p.z):smoothstep(.334,.453,-p.z);
  float flick=smoothstep(.121,.776,sin(2.1*clockA));
  float rise=outer?.143*sin(2.48*clockA-.981*f):.159*sin(12.4*clockA-1.66*f)*flick;
  float spread=outer?.125*sin(1.94*clockA-1.13*f):.088*cos(8.06*clockA-f);
  mat2 lift=crabJoint(f*rise),swing=crabJoint(f*spread*hand);
  vec3 baseA=outer?vec3(.092*hand,.812,-.31):vec3(.033*hand,.832,-.333);
  p-=baseA;
  p.yz=lift*p.yz;norm.yz=lift*norm.yz;
  p.xz=swing*p.xz;norm.xz=swing*norm.xz;
  p+=baseA;
 }else if(part==9.){
  float hand=sign(p.x),brush=smoothstep(.292,.354,-p.z);
  float drawIn=a*10.73+.841*hand+.66*sin(a*2.78);
  float beat=.61+.39*sin(a*2.01+.18*hand);
  p.y+=brush*(.0056*sin(drawIn)*beat+.0021*cos(drawIn*1.817));
  p.x+=hand*brush*(.004+.0049*cos(drawIn)*beat);
  p.z+=.0036*brush*sin(drawIn-.64);
 }
 p.y+=.009*sin(a*1.21)*smoothstep(.39,.71,p.y);
`
const shell=`
 // All weathering lives in the cuticle's rest frame. The broad orange
 // and tan patches continue around the joints under finer white flecks.
 float id=floor(U.x+.5);
 float offset=phase+step(10.5,id)*.531*id;
 vec2 q=L.xy+L.z*vec2(.681,-.516)+offset;
 vec2 v=L.zy+L.x*vec2(-.58,.433)-offset;
 float px=length(fwidth(L));
 float nearShell=1.-smoothstep(.002,.009,px);
 float grain=mix(.5,n(q*411.),nearShell);
 float clouds=fb(v*7.41);
 float bloom=fb(q*10.4+vec2(.54*clouds,.33*clouds));
 vec3 scan=habitatTex(vec2(1.,1.),v*1.29+bloom*.053);
 float flakes=fb(v*36.+vec2(bloom,scan.g)*1.51);
 float web=.437*bloom+.246*clouds+.317*flakes;
 float chalk=smoothstep(.549,.611,web);
 float freckles=smoothstep(.652,.759,n(q*107.+flakes))*(.29+.71*nearShell);
 float pits=smoothstep(.678,.826,n(v*217.+flakes))*nearShell;
 float link=U.y<-.5?1.:0.;
 float axial=clamp(-U.y-1.,0.,1.);
 float rim=smoothstep(.302,.699,B.r);
 float hue=smoothstep(.317,.681,.552*bloom+.448*clouds);
 vec3 cuticle=mix(vec3(.682,.246,.108),vec3(.896,.597,.338),hue);
 vec3 raw=B;
 float relief=0.;
 if(link>.5){
  // A long shallow keel, a narrower lateral edge and an amber joint
  // collar interrupt the cylinder without changing the planted outline.
  float band=sin(B.z*6.283185+.052*flakes+.21*sin(axial*3.142));
  float ridge=1.-smoothstep(.014,.18,abs(band+.136));
  float groove=smoothstep(.16,.37,abs(band+.136));
  float inset=min(axial,1.-axial);
  float span=smoothstep(.03,.165,inset);
  float collar=1.-smoothstep(.009,.039,abs(inset-.091));
  raw=vec3(B.r,B.g,.124+.36*B.g);
  cuticle=mix(vec3(.847,.309,.117),vec3(.944,.519,.27),hue);
  cuticle*=.895+.085*groove+(.126*ridge+.101*band)*span;
  relief=(ridge*.00108+groove*.00061)*span+.00085*collar;
  chalk=smoothstep(.519,.573,web+.051*ridge+.041*collar);
  rim*=.42+.58*span;
 }
 float pale=smoothstep(.514,.742,raw.g);
 float enamel=sat(rim*(chalk*.864+freckles*.492));
 vec3 base=mix(raw,cuticle,rim*(1.-pale)*.79);
 base=mix(base,vec3(.943,.854,.713),enamel);
 base*=.607+.412*scan+.172*grain+.228*flakes-.247*pits;
 base+=vec3(.106,.053,.016)*rim*nearShell*freckles;
 if(id==7.||id==8.){
  // Alternating annuli and a translucent-looking edge on the feelers.
  float ring=.5+.5*cos(1168.*L.z+314.*abs(L.x));
  float distal=smoothstep(.316,.424,-L.z);
  base=mix(base,vec3(.914,.729,.499)*(.71+.289*ring),distal);
  relief+=ring*.000167;
 }
 float shale=.00162*flakes+.00063*grain+.00247*scan.g-.00124*pits;
 vec3 detail=microNormal(P,norm,relief+(shale+.00086*freckles)*mix(.63,1.,nearShell));
 vec3 key=normalize(vec3(.31,.93,-.29));
 float light=sat(dot(detail,key));
 float sheen=pow(sat(dot(reflect(rd,detail),key)),21.);
 float fresnel=pow(sat(1.+dot(rd,detail)),2.82);
 float ca=caustic(P,1.89);
 float cavity=(1.-smoothstep(.15,.49,length(L.xz)))*(1.-smoothstep(.671,.86,L.y))*(1.-step(10.5,id));
 col=base*(vec3(.54,.559,.61)+.428*light+.091*top+.127*ca);
 col*=1.-.46*cavity;
 col+=vec3(.312,.463,.633)*(.171*sheen+.139*fresnel);
 if(id==10.){
  // Warm ommatidia behind a continuous wet cornea. Filter out the
  // tiny facets at wider angles so the eye remains dark and legible.
  vec2 facet=(L.xy+vec2(-.57,.24)*L.z)*853.;
  facet.x+=.5*mod(floor(facet.y),2.);
  float dark=1.-smoothstep(.263,.51,length(fract(facet)-.5));
  float honey=mix(.6,dark,1.-smoothstep(.0003,.0013,px));
  vec3 reflected=reflect(rd,norm);
  float spec=pow(sat(dot(reflected,key)),41.);
  float sky=smoothstep(.113,.94,reflected.y);
  float rimEye=pow(sat(1.+dot(rd,norm)),1.83);
  col=vec3(.122,.063,.024)*(.31+.569*light+.45*honey);
  col+=vec3(.261,.472,.653)*(.214*sky+.331*rimEye)+vec3(.794,.911,.968)*spec;
 }
 vec3 attenuation=exp(-vec3(.059,.034,.012)*max(.0,d-2.8));
 col=mix(vec3(.008,.163,.395),col,attenuation);
 col=mix(col,vec3(.019,.194,.416),.041+.185*smoothstep(4.4,9.1,d));
`

import {trenchRelief} from './trench-bed.js'

const basin=`
 float id=floor(U.x+.5);
 float ca=caustic(P,2.25);
 float height=sat(L.y/4.6);
 vec2 q=L.xy+vec2(.71,.37)*L.z;
 float grain=n(q*235.);
 float pores=fb(q*3.38);
 if(id==3.){
  float u=L.x+L.y*.35-L.z*.42;
  float glow=exp(-.077*(L.x-15.)*(L.x-15.));
  float shaft=pow(sat(.36*n(vec2(6.31*u+.07*t,L.y*.16))+.76*n(vec2(u*1.51-.08*t,.085*L.y))),3.);
  float bank=smoothstep(2.21,4.28,abs(L.x-16.22));
  col=mix(vec3(.005,.025,.089),vec3(.008,.265,.571),.21+.784*height);
  col+=vec3(.017,.236,.431)*(.37*glow+.72*shaft)*(.23+height);
  col*=.683+.196*pores+.18*glow-.254*bank;
 }else if(id==2.){
  vec2 wavelet=wave(L.xz*1.96);
  float folds=fb(L.xz*vec2(3.71,7.9)+wavelet*3.55);
  col=vec3(.045,.314,.598)*(.416+.59*folds+.29*ca);
 }else if(id==1.){
  vec2 sand=L.xz;
  vec2 uv=(vec2(L.x,-L.z)-vec2(11.76,6.55))/vec2(8.92,6.76);
  float shadow=texture(bedContact,uv).r;
  float bank=fb(sand*1.793+.17*pores);
  vec3 base=habitatTex(vec2(1.),sand*.714+.067*bank);
  float pixel=length(fwidth(sand));
  vec3 fines=mix(vec3(.5),ns(sand*167.+base.g).rgb,1.-smoothstep(.0021,.011,pixel));
  float grit=n(sand*54.+fines.g);
  float chips=smoothstep(.56,.874,.67*grit+.33*fines.b);
  // Irregular dark chert grains and pale shell grit. The continuous
  // warped grid follows the coarse patches between the modelled stones.
  vec2 cell=sand*mat2(19.3,-6.7,6.7,19.3)+1.124*bank;
  vec4 seed=ns(floor(cell));
  vec2 o=fract(cell)-.5+.278*(seed.xy-.5);
  vec2 axis=normalize(seed.zw-.5+vec2(.0001));
  vec2 chip=vec2(dot(o,axis),dot(o,vec2(-axis.y,axis.x))*(1.+.761*seed.x));
  float radius=(.097+.212*seed.y)*(.685+.471*bank);
  float dist=length(chip)+.087*(grit-.5);
  float aa=clamp(pixel*9.,.021,.189);
  float amount=(1.-smoothstep(.008,.041,pixel))*smoothstep(.118,.506,seed.z+.15*bank);
  vec2 border=abs(fract(cell)-.5);
  amount*=1.-smoothstep(.394,.497,max(border.x,border.y));
  float grainTop=1.-smoothstep(radius-aa,radius+aa,dist);
  float halo=1.-smoothstep(radius*.741,radius+.099,length(chip+vec2(.043,-.033)));
  vec3 chalk=mix(vec3(.126,.174,.223),vec3(.742,.828,.864),seed.x);
  vec3 silt=B*(.56+base*.655)*(.61+.41*bank+.241*grit+.173*fines.r);
  silt+=vec3(.136,.119,.116)*chips;
  silt*=1.-.54*halo*amount;
  silt=mix(silt,chalk*(.816+.29*grit-.612*chip.y),grainTop*amount);
  float relief=.00232*grit+.0014*fines.r+.007*base.g+.0056*grainTop*amount;
  vec3 stone=microNormal(P,norm,relief);
  float key=sat(dot(stone,normalize(vec3(.432,.783,-.412))));
  float openSand=smoothstep(7.,10.64,-L.z)*(1.-smoothstep(2.74,4.16,abs(L.x-16.22)));
  col=silt*(.416+.593*key+.184*ca)*(.221+.779*shadow)*(.426+.574*openSand);
  col=mix(col,vec3(.021,.159,.294),.174*(1.-openSand));
 }else if(id==4.||id==5.){
  vec2 stone=L.xz+L.y*vec2(.39,-.632);
  float vein=fb(stone*29.7+pores);
  float glaze=smoothstep(.631,.742,vein+.116*grain);
  vec3 mineral=mix(B,vec3(.708,.721,.681),.52*glaze);
  float ao=U.y;
  if(id==5.){
   float edge=smoothstep(.845,1.,U.y);
   float line=.5+.5*sin(41.*U.y+1.77*vein);
   mineral=mix(B*vec3(.844,.786,.758),vec3(.891,.867,.819),.371*line+.473*edge);
   ao=.882+.118*top;
  }
  float light=.448+.543*top+.136*ca;
  col=mineral*ao*(.611+.26*vein+.183*grain)*light*(.578+.422*smoothstep(.244,.26,L.y));
 }else if(id==6.){
  float lip=exp(-26.*abs(U.y-.5));
  float brightness=.309+.691*smoothstep(.014,.42,U.y)-.911*smoothstep(.56,.893,U.y);
  col=mix(B,vec3(.953,.813,.643),.671*lip)*brightness*(.623+.381*top+.236*grain);
  col=mix(col,vec3(.014,.121,.217),.35);
 }else{
  // Project the mineral texture along the local face normal so that
  // the vertical walls and exposed ledges both retain their grain.
  vec3 w=abs(normalize(cross(dFdx(L),dFdy(L))));
  w*=w;
  vec3 scan=w.x*habitatTex(vec2(1.),L.zy*.967)+w.y*habitatTex(vec2(1.),L.xz*1.247)
           +w.z*habitatTex(vec2(1.),L.xy*.872);
  float seam=L.y+.139*L.x-.087*L.z+.146*(pores-.5)+.048*(scan.r-.5);
  float vein=fb(vec2(L.x*.852+L.z*1.27,seam*7.31));
  float fracture=1.-smoothstep(.019,.117,abs(vein-.317));
  float rust=smoothstep(.65,.81,pores+.172*(scan.r-.5));
  vec3 basalt=mix(B,vec3(.288,.178,.126),.64*rust);
  float grit=dot(scan,vec3(.28,.61,.11));
  vec3 face=microNormal(P,norm,.024*grit+.012*vein+.00081*grain-.005*fracture);
  float key=sat(dot(face,normalize(vec3(.371,.884,-.288))));
  float light=.343+.76*key+.18*top+.214*ca;
  float streak=.221*smoothstep(.634,.775,vein+.13*grain);
  col=basalt*(.443+.98*grit+.183*grain-.362*fracture+streak)*light*U.y;
  col+=vec3(.127,.178,.211)*streak*key;
  col=mix(col,vec3(.009,.113,.246),.33*smoothstep(4.,10.,d));
 }
`

function trench(k,material){
 const {box,flush}=k
 const sand=[.425,.557,.691]
 box(16.22,bed-.104,-9.93,8.92,.208,6.76,sand,1)
 box(16.22,4.547,-9.93,8.92,.037,6.76,sand,2)
 for(const x of [11.781,20.659])box(x,2.26,-9.93,.04,4.52,6.76,sand,3)
 box(16.22,2.26,-6.581,8.92,4.52,.05,sand,3)
 const bedContact={value:trenchRelief(k,bed,colony)}
 flush(null,false,material(basin,'',{},{bedContact},'uniform sampler2D bedContact;'))
}

function shadows(k,feet){
 function patch(x,z,w,b,id,strength){
  k.add(new T.PlaneGeometry(2,2).rotateX(-PI/2).scale(w,1,b).translate(x,.003,z),
   (a,y,c)=>[(a-x)/w,(c-z)/b,strength],id)
 }
 // A soft projected silhouette joins each dark contact point back to
 // the wider penumbra under the body. The footprint follows the stance.
 function cast(a,b,id,root,tip){
  const dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz)
  k.add(k.grid(2,1,(u,v)=>{
   const p=a.clone().lerp(b,v)
   const width=(u*2-1)*(.076+.102*p.y)
   return k.V(p.x-.129*p.y-dz*width/len,.003,p.z+.107*p.y+dx*width/len)
  }),(x,y,z,i)=>[i%3-1,0,.268],id,(x,y,z,i)=>i<3?root:tip)
 }
 patch(-.106,.089,.867,.692,0,.587)
 patch(-.089,.076,.531,.412,0,.515)
 for(const {b,knee,heel,tip,id} of feet){
  cast(b,knee,id,0,.39)
  cast(knee,heel,id,.39,.77)
  cast(heel,tip,id,.77,1)
  patch(tip.x,tip.z,.153,.105,id,.862)
 }
 // Contact darkens beneath the fingertips during a pickup. Reuse the
 // same pose uniforms and shadow batch as the walking feet.
 for(const id of [13,14,17,18])patch(0,0,1,1,id,.478)
}

// Retain the atlas detail and silhouette, but light this shoal with
// the cold overhead lamps of the trench, including its silver lateral line.
function silverSkin(material,pattern){
 return material(`
  vec4 skin=texture(pattern,U);
  if(B.r>.2){
   float aa=max(.084,fwidth(skin.a)*.68);
   alpha=smoothstep(.26-aa,.26+aa,skin.a);
   if(alpha<.06)discard;
  }
  float value=dot(skin.rgb,vec3(.273,.615,.112));
  float line=1.-smoothstep(.002,.017,abs(L.y-.015-.026*L.x));
  float shine=pow(sat(dot(reflect(rd,norm),normalize(vec3(.241,.911,-.33)))),12.);
  vec3 silver=mix(vec3(.659,.866,.991),vec3(.294,.461,.636),smoothstep(.013,.147,L.y));
  col=silver*value*(.813+.276*top+.287*caustic(P,1.81));
  col+=vec3(.522,.813,.966)*(.371*shine+.139*line*value);
  col=mix(col,vec3(.02,.167,.362),.09+.252*smoothstep(3.,10.,d));
 `,`
  float seed=length(modelMatrix[0].xyz)*73.;
  float phase=t*(7.2+.63*sin(seed))+seed;
  float u=max(.0,.375-p.x);
  float a=phase-5.5*u;
  p.z+=.149*(u*u+.031)*sin(a)+B.g*.047*sin(a);
  norm.x-=.149*(2.*u*sin(a)-5.5*u*u*cos(a))*norm.z;
 `,{alphaToCoverage:true},{pattern},'uniform sampler2D pattern;')
}

export function buildTrench({k,material,group,residents,motion,animal,school}){
 trench(k,material)
 const feet=spider(k)
 let body,shade
 for(const [i,[x,d,scale,yaw]] of colony.entries()){
  const phase=i*2.2
  const offsets=feet.map(()=>new T.Vector2())
  const arm=feeding()
  const data={feet:{value:offsets},phase:{value:phase},chelae:{value:arm.matrix}}
  const skin=material(shell,gait,{},data,'uniform float phase;',joints)
  const shadow=material(`
   col=vec3(.003,.047,.103);
   alpha=B.z*(1.-smoothstep(.078,1.,length(B.xy)));
  `,`
   if(U.x>=11.){
    vec3 tip=(chelae[int(U.x)-11]*vec4(0.,.551,0.,1.)).xyz;
    p.xz=tip.xz+vec2(-.129,.107)*tip.y+B.xy*(.068+.219*tip.y);
    B.z*=1.-smoothstep(.015,.317,tip.y);
   }else if(U.x>=3.){
    vec2 offset=feet[int(U.x)-3+(p.x>0.?4:0)];
    p.x+=offset.x*U.y;
    B.z*=1.-.62*U.y*smoothstep(.0,.069,offset.y);
   }
  `,{transparent:true,depthWrite:false,forceSinglePass:true},data,'',joints)
  if(!body){
   body=k.flush(null,false,skin)
   shadows(k,feet)
   shade=k.flush(null,false,shadow)
  }
  const o=i?new T.Mesh(body.geometry,skin):body
  const patch=i?new T.Mesh(shade.geometry,shadow):shade
  if(i)group.add(o,patch)
  o.scale.setScalar(scale);patch.scale.copy(o.scale)
  o.rotation.y=patch.rotation.y=yaw
  const crab={o,model:'spider-crab',length:scale*3.32,featuredCrab:i===0}
  residents.push(crab)
  // Alternating support groups keep each tip planted in the aquarium
  // coordinate frame between successive lifts, independent of frame rate.
  const stride=1.72+.16*i
  const shift=t=>strideAt(t,i)
  const feed=foraging(k,material,crab,arm,i,shift)
  motion.push(t=>{
   arm.pose(t,i)
   const dx=shift(t)
   o.position.set(x+cos(yaw)*dx,bed,-d-sin(yaw)*dx)
   patch.position.copy(o.position)
   feed(t)
   for(let j=0;j<offsets.length;j++){
    const clock=t/stride+.5*((j+Math.floor(j/4))%2)+.03*(j%4)
    const u=clock-Math.floor(clock),start=t-u*stride
    const a=shift(start+stride*.36),b=shift(start+stride*1.36)
    const lift=max(0,(u-.704)/.296)
    const at=a+(b-a)*lift*lift*(3-2*lift)
    offsets[j].set((at-dx)/scale,.073*sin(PI*lift)**2)
   }
  })
 }
 // This window faces the opposite way to the kelp forest. The near
 // crossing is at negative Z and stays above the raised claws.
 const silver=silverSkin(material,school[2][1].uniforms.pattern)
 for(let i=0;i<8;i++){
  const row=i%3,o=animal(school[2],k.roll(.38,.594),16.21,2.75,9.77)
  o.material=silver
  motion.push(time=>{
   time=swimTime(time,27,'school',o.userData)
   const t=shoalTime(time,27,7-i,i),a=.239*t+PI*i/4,s=sin(a),c=cos(a)
   // The school narrows on approach to the rocks, then bows towards
   // either the visitors or the trench wall before the next crossing.
   const b=.136*t+.29*row,k=.191*t+.35*row
   const span=2.54-.141*row+.771*cos(b),depth=2.37-.202*row
   const x=span*s,z=depth*c+.81*sin(k)*s*s,h=.38*t+i
   const vx=span*c*.239-.771*.136*sin(b)*s
   const vz=(-depth+1.62*sin(k)*c)*s*.239+.81*.191*cos(k)*s*s
   o.position.set(16.21+x,2.58+.345*row+.205*sin(h),-10.386+z)
   o.rotation.set(.114*s,atan2(-vz,vx),atan2(.205*.38*cos(h),Math.hypot(vx,vz,.12)),'YZX')
   trim(o)
  })
 }
}
