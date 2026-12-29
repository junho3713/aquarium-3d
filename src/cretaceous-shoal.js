import {swimTime} from './swim-rhythm.js'
import {DynamicDrawUsage,InstancedMesh,Object3D} from 'three'
import {sculpt} from './brook-kit.js'
import {body,foil} from './east-sculpt.js'

const {sin,cos,floor,min,max,PI}=Math
const halfRun=9.57,radius=2.21,sideRun=8.76,corner=PI*.5*radius
const leg=2*halfRun+2*corner+sideRun
const size=id=>.345+.125*((7.135*id+.311)%1)

// Both shoals follow one continuous circuit. Split the front pass
// above and below the long neck, then fan out behind the cliffs.
// Resolve the shared pose once per fish, leaving tail flex on the GPU.
export function silverPose(time,id,o){
 const lane=id%6,rank=floor(id/6),group=lane<3?0:1
 const tide=time-4.31*group,lead=tide+.255*rank
 const surge=.789*sin(.452*lead+.71*sin(.257*lead))+.126*sin(1.247*lead)
 const drift=.372*sin(.35*time+2.71*lane)+.147*sin(.5*time+rank*1.31+lane)+.163*sin(2.74*id)
 const run=1.194*time+surge+rank*1.169+lane*.692+group*(leg+5.42)+drift
 const path=run-2*leg*floor(run/(2*leg))
 const direction=path<leg?1:-1,along=path%leg
 const end=max(0,along-2*halfRun),across=min(sideRun,max(0,end-corner))
 const arc=(end-across)/radius
 const x=direction*(min(along-halfRun,halfRun)+radius*sin(arc))+.176*sin(.166*lead+1.84)
 const z=direction*(.5*sideRun-across+radius*cos(arc))-6.96
 const u=min(1,max(0,(-z-.73)/5.4)),back=u*u*(3-2*u)
 // Integer wavelengths keep the joins continuous. Neighbours at
 // the same station ride the same swell even as the ranks pass.
 const curl=path*(12*PI/leg)-.526*time,ripple=path*(20*PI/leg)-.71*time+group
 const heave=.13*sin(curl)+.058*cos(.75*curl+.179*time)+.043*sin(.674*time+2.37*id)
   +.086*sin(ripple)
 const row=lane%3-1,up=.183*tide,deep=.317*tide+group
 const age=time-58*floor(time/58)
 const swell=min(1,max(0,(age-32-rank*.19-lane*.077)/7))
 const wave=sin(PI*swell)**2
 const far=6.744+.512*row+.357*sin(up)+.226*sin(deep)+.39*wave
 const near=(group?7.764:5.377)+.286*row+.095*sin(up)+.054*sin(deep)
 const y=near+(far-near)*back+heave
 const roll=.57*wave*sin(2*PI*swell)+.23*sin(2*arc)
 const pitch=.083*cos(curl)-.027*sin(.75*curl+.179*time)+.054*cos(up)+.079*cos(ripple)
   +.68*direction*6*u*(1-u)*(far-near)/5.4
 o.position.set(x,y,z+.037*sin(.52*time+.63*rank+.72*lane)+.294*back*sin(.234*lead))
 o.rotation.set(roll,arc+(direction<0?PI:0),pitch,'YZX')
 o.scale.setScalar(size(id))
 return o
}

// One draw for both schools. Dimensions are fractions of fork length.
// Real thickness matters at the ends of a pass and from the upper deck.
export function silverSchool({k,material,group,motion}){
 const travel={value:0},thrust={value:1},gait={}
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
   [.029,.021,.137,-.079,.001,0]],web,2,2,8)
  foil(b,s,[[-.01,-.044,.034,-.096,.006,0],[-.083,-.104,.078,-.146,.001,0]],web,2,1,8)
  // A low-poly cornea with one radial coordinate for iris and pupil.
  // The school shares this geometry, including its hollow gill line.
  const cornea=b.surface(3,10,(u,a)=>{
   const x=.361+.021*u*Math.cos(a),y=.034+.019*u*Math.sin(a)
   return b.V(x,y,s*(flank(x,y)+.006-.0067*u*u))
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
  vec3 shine=reflect(rd,norm);
  float glint=pow(sat(dot(shine,normalize(vec3(.17,.78,.57)))),19.);
  float silver=.24+.52*facing+.38*glint;
  float fleck=n(L.xy*vec2(235.,361.)+19.*hue);
  if(kind==0.){
   float h=U.y+.058*sin(6.*L.x);
   float wash=n(L.xy*vec2(21.,47.)+hue*13.);
   vec3 dorsal=mix(vec3(.033,.103,.164),vec3(.082,.247,.241),hue);
   vec3 pewter=mix(vec3(.361,.546,.586),vec3(.726,.801,.77),.5+.47*shine.y);
   col=mix(pewter+silver*.163,dorsal,smoothstep(.011,.626,h+.091*wash));
   // Curved rows of overlapping scales. Filter the rows before
   // staggering them so a distant fish cannot acquire a dotted grid.
   vec2 st=vec2(L.x*72.-1.41*h*h,L.y*117.+.36*wash);
   float visible=1.-smoothstep(.31,1.06,length(fwidth(st)));
   st.x+=.5*floor(st.y);
   vec2 cell=fract(st)-.5;
   float lip=cell.x-1.48*cell.y*cell.y;
   float rim=smoothstep(-.482,-.22,lip)*(1.-smoothstep(-.224,-.128,lip));
   float cheek=smoothstep(.208,.31,L.x+.047*h*h);
   col*=.83+.193*wash+.144*fleck+visible*(.108*rim-.057*cell.x)*(1.-cheek);
   float line=abs(h-.133-.147*L.x-.069*wash);
   col+=vec3(.233,.212,.142)*(1.-smoothstep(.012,.106,line))*(1.-cheek);
   col+=vec3(.086,.143,.159)*(1.-smoothstep(.039,.33,abs(h+.195)))*(.35+.76*wash);
   float gill=L.x-.242-.059*h*h-.022*h;
   float cover=1.-smoothstep(.39,.81,abs(h));
   col*=1.-.38*(1.-smoothstep(.001,.011,abs(gill)))*cover;
   col+=.123*cover*(1.-smoothstep(.0,.018,abs(gill-.017)));
   float orbit=length((L.xy-vec2(.361,.034))*vec2(27.,32.));
   col*=.97-.71*exp(-orbit*orbit);
   col+=vec3(.15,.196,.221)*glint;
  }else if(kind==1.||kind==2.){
   float ray=kind==1.?L.y*184.+L.x*127.:U.y*52.+L.x*176.;
   float comb=sin(ray)*max(.0,1.-.32*fwidth(ray));
   col*=.714+.37*silver+.124*comb+.19*fleck;
   col+=vec3(.073,.104,.116)*top;
  }else if(kind==21.){
   vec2 eye=(L.xy-vec2(.361,.034))*vec2(47.62,52.63);
   vec3 iris=mix(vec3(.311,.379,.371),vec3(.609,.536,.298),hue)*(.85-.39*eye.y);
   col=mix(vec3(.012,.023,.031),iris,smoothstep(.536,.693,U.y));
   col*=1.-.63*smoothstep(.771,.98,U.y);
   col+=.23*glint+.641*(1.-smoothstep(.039,.184,length(eye-vec2(.21,.314))));
  }else if(kind==3.){
   col*=.46+.39*top;
  }
  col*=.768+.242*top+.231*caustic(P,1.24);
  col=mix(col,vec3(.047,.243,.344),.383*smoothstep(2.,16.,d));
 `,`
  objectKey=0.;
  float id=float(gl_InstanceID);
  hue=fract(id*.618);
  float beat=(.32*t+.68*schoolTravel)*(8.3+1.6*hue)+id*13.1;
  float bend=schoolThrust*(.163+.089*cos(beat*.46))*sin(beat+6.2*p.x)*smoothstep(.0,.523,-p.x);
  mat2 sway=mat2(cos(bend),sin(bend),-sin(bend),cos(bend));
  p.xz=sway*p.xz;
  norm.xz=sway*norm.xz;
  float thickness=.763+.229*hue;
  p.y*=thickness;
  norm.y/=thickness;
  p=(instanceMatrix*vec4(p,1.)).xyz;
  norm=mat3(instanceMatrix)*norm;
 `,{},{schoolTravel:travel,schoolThrust:thrust},'flat varying float hue;',
  'flat varying float hue; uniform float schoolTravel; uniform float schoolThrust;')
 const template=k.flush(null,false,shader)
 template.removeFromParent()
 const school=new InstancedMesh(template.geometry,shader,48)
 const pose=new Object3D()
 school.instanceMatrix.setUsage(DynamicDrawUsage)
 let last
 function update(t){
  if(t===last)return
  last=t
  travel.value=swimTime(t,76,'glide',gait)
  thrust.value=gait.drive
  for(let i=0;i<school.count;i++){
   silverPose(travel.value,i,pose)
   pose.updateMatrix()
   school.setMatrixAt(i,pose.matrix)
  }
  school.instanceMatrix.needsUpdate=true
 }
 update(0)
 motion.push(update)
 school.frustumCulled=false
 school.name='Cretaceous silver shoals'
 group.add(school)
}
