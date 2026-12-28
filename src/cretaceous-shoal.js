import {swimTime} from './swim-rhythm.js'
import {InstancedMesh} from 'three'
import {sculpt} from './brook-kit.js'
import {body,foil} from './east-sculpt.js'

// One draw for both schools. Dimensions are fractions of fork length.
// Real thickness matters at the ends of a pass and from the upper deck.
export function silverSchool({k,material,group,motion}){
 const travel={value:0},thrust={value:1},gait={}
 motion.push(t=>{
  travel.value=swimTime(t,76,'glide',gait)
  thrust.value=gait.drive
 })
 const b=sculpt(k)
 const blue=[.16,.32,.42],web=[.288,.432,.465]
 const flank=body(b,[[-.354,0,.013,.008],[-.304,.002,.032,.021],
  [-.235,.008,.046,.034],[-.142,.013,.073,.049],[.031,.017,.116,.078,.133],
  [.184,.019,.117,.082,.139],[.295,.018,.098,.067,.115],[.389,.014,.066,.042,.081],
  [.463,.001,.029,.026,.032],[.491,.002,.004,.003]].map(([x,y,h,w,b=h])=>[x,y,h,w,b]),blue,0,2,12)
 // Sweep back the two lobes and retain the narrow notch between them.
 for(const s of [-1,1]){
  b.sweep([[-.307,.005,0,.024,.009],[-.372,s*.048,0,.049,.008],
   [-.439,s*.117,0,.029,.005],[-.527,s*.187,0,.001,.001]],web,1,6,2)
  foil(b,s,[[.219,.177,.065,-.022,.004,0],[.203,.098,.093,-.038,.011,-.037],
   [.029,.021,.137,-.079,.001,0]],web,2,2)
  foil(b,s,[[-.01,-.044,.034,-.096,.006,0],[-.083,-.104,.078,-.146,.001,0]],web,2,1)
  // A low-poly cornea with one radial coordinate for iris and pupil.
  // The school shares this geometry, including its hollow gill line.
  const cornea=b.surface(3,10,(u,a)=>{
   const x=.36+.024*u*Math.cos(a),y=.037+.023*u*Math.sin(a)
   return b.V(x,y,s*(flank(x,y)+.009-.008*u*u))
  },web,21)
  for(let j=0;j<cornea.attributes.uv.count;j++)cornea.attributes.uv.setY(j,j%4/3)
  b.line([[.407,-.025,s*.037,.11],[.45,-.014,s*.031],[.488,0,s*.006,.07]],.004,blue,3)
 }
 b.sweep([[.122,.114,0,.009,.006],[.032,.143,0,.039,.009],
  [-.046,.183,0,.021,.004],[-.073,.208,0,.001]],web,1,6,2)
 b.sweep([[.029,.116,0,.001],[-.025,.128,0,.023,.005],[-.162,.078,0,.001]],web,1,6,2)
 b.sweep([[-.097,-.063,0,.001],[-.151,-.075,0,.026,.007],[-.222,-.1,0,.001]],web,1,6,2)
 const shader=material(`
  float kind=floor(U.x+.5);
  float glint=pow(sat(dot(reflect(rd,norm),normalize(vec3(.17,.78,.57)))),9.);
  float silver=.24+.64*facing+.35*glint;
  if(kind==0.){
   float h=U.y+.074*sin(6.*L.x);
   vec3 dorsal=mix(vec3(.044,.161,.247),vec3(.075,.292,.316),hue);
   vec2 scale=vec2(L.x*39.,L.y*55.);
   scale.x+=.5*floor(scale.y);
   float grain=(1.-smoothstep(.3,.54,length(fract(scale)-.5)))*(1.-smoothstep(.37,1.,fwidth(scale.x)));
   col=mix(vec3(.52,.714,.76)+silver*.278,dorsal,smoothstep(.03,.69,h));
   col+=vec3(.194,.171,.097)*(1.-smoothstep(.02,.129,abs(h-.156)));
   col+=.109*grain+.086*glint;
   float gill=abs(L.x-.231-.053*h*h-.025*h);
   col*=1.-.49*(1.-smoothstep(.002,.009,gill))*(1.-smoothstep(.41,.81,abs(h)));
  }else if(kind==1.||kind==2.){
   col*=.81+.29*silver+.117*sin(137.*L.y+87.*L.x);
  }else if(kind==21.){
   col=mix(vec3(.018,.035,.051),vec3(.786,.735,.429),smoothstep(.5,.63,U.y));
   col*=1.-.79*smoothstep(.82,1.,U.y);
   col+=.19*glint;
  }
  col*=.793+.217*top+.176*caustic(P,1.24);
  col=mix(col,vec3(.047,.243,.344),.383*smoothstep(2.,16.,d));
 `,`
  objectKey=0.;
  float id=float(gl_InstanceID);
  float lane=mod(id,6.);
  float rank=floor(id/6.);
  hue=fract(id*.618);
  float size=.51+.202*fract(7.135*id+.311);
  float beat=(.32*t+.68*schoolTravel)*(8.3+1.6*hue)+id*13.1;
  float bend=schoolThrust*(.163+.089*cos(beat*.46))*sin(beat+6.2*p.x)*smoothstep(.0,.523,-p.x);
  mat2 sway=mat2(cos(bend),sin(bend),-sin(bend),cos(bend));
  p.xz=sway*p.xz;
  norm.xz=sway*norm.xz;
  p*=size;
  p.y*=.86+.27*hue;
  // Follow the perimeter above the cliffs. The two short sides are
  // beyond the reptiles' turning arcs. Measure all runs in metres.
  float halfRun=9.57,radius=2.21,sideRun=8.76;
  float corner=1.5707963*radius;
  float leg=2.*halfRun+2.*corner+sideRun;
  float drift=.514*sin(.35*schoolTravel+2.71*lane)+.108*sin(.5*schoolTravel+rank*1.31+lane);
  // Two schools gather speed in sequence, front to back.
  float lead=schoolTravel+.255*rank-4.31*step(3.,lane);
  float surge=.789*sin(.452*lead+.71*sin(.257*lead))+.126*sin(1.247*lead);
  float path=mod(1.194*schoolTravel+surge+rank*1.169+lane*.692+step(3.,lane)*(leg+5.42)+drift,2.*leg);
  float signX=1.-2.*step(leg,path);
  float along=mod(path,leg);
  float endRun=max(0.,along-2.*halfRun);
  float across=clamp(endRun-corner,0.,sideRun);
  float arc=(endRun-across)/radius;
  // Sample the moving wave at each actual position. Adjacent swimmers
  // rise together when catching up and fan out after a bend. Integer
  // wavelengths close the seam where the run wraps back to zero.
  float curl=path*(12.*3.141593/leg)-.526*schoolTravel;
  float heave=.21*sin(curl)+.08*cos(.75*curl+.179*schoolTravel);
  float height=6.43+.528*(mod(lane,3.)-1.)+heave+.042*sin(.674*schoolTravel+2.37*id);
  // Each group follows a different rising current between the cliffs.
  // Pass the change of depth down the ranks, keeping the glass side clear.
  float tide=schoolTravel-4.31*step(3.,lane);
  float up=.183*tide,driftUp=.317*tide+step(3.,lane);
  height+=.314+.357*sin(up)+.226*sin(driftUp);
  float pitch=.055*cos(up)+.06*cos(driftUp)+.108*cos(curl)-.034*sin(.75*curl+.179*schoolTravel);
  vec2 tangent=signX*vec2(cos(arc),-sin(arc));
  // A swell passes through the 48 fish in rank order. Raise both
  // lanes together and let their silver sides roll into the light.
  float swell=clamp((mod(schoolTravel,58.)-32.-rank*.19-lane*.077)/7.,0.,1.);
  float wave=sin(3.141593*swell);
  height+=.39*wave*wave;
  float roll=.57*wave*wave*sin(6.283185*swell)+.23*sin(2.*arc);
  mat2 bank=mat2(cos(roll),sin(roll),-sin(roll),cos(roll));
  p.yz=bank*p.yz;
  norm.yz=bank*norm.yz;
  mat2 incline=mat2(cos(pitch),sin(pitch),-sin(pitch),cos(pitch));
  p.xy=incline*p.xy;
  norm.xy=incline*norm.xy;
  mat2 turn=mat2(tangent,vec2(-tangent.y,tangent.x));
  p.xz=turn*p.xz+signX*vec2(min(along-halfRun,halfRun)+radius*sin(arc),
                             .5*sideRun-across+radius*cos(arc));
  norm.xz=turn*norm.xz;
  p.y+=height;
  p.z+=-6.96+.032*sin(.52*schoolTravel+.63*rank+.72*lane);
  p.x+=.227*sin(.166*lead+1.84);
  p.z+=.32*sin(.234*lead)*smoothstep(2.,12.,-p.z);
 `,{},{schoolTravel:travel,schoolThrust:thrust},'flat varying float hue;',
  'flat varying float hue; uniform float schoolTravel; uniform float schoolThrust;')
 const template=k.flush(null,false,shader)
 template.removeFromParent()
 const school=new InstancedMesh(template.geometry,shader,48)
 school.frustumCulled=false
 school.name='Cretaceous silver shoals'
 group.add(school)
}
