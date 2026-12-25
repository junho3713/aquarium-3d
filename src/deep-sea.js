import * as T from 'three'
import {kit} from './landscapes.js'
import {shapes} from './marine-forms.js'

const {PI,sin,cos,pow,sqrt}=Math, turn=2*PI

// A virtual camera below the canyon lip. Its scene has its own light
// falloff, so the tunnel, surface caustics and shoals can stay asleep.
export const deepViews={
 abyss:[0,-.13,-4,1],
 angler:[-.57,.05,-3.4,1.64],
 isopod:[.73,-1.34,-2.96,2.75],
 medusa:[1.02,.67,-4.02,1.93],
 vents:[2.53,-.36,-5.8,1.54]
}

function angler(k){
 const {add,grid,rod,line,roll,V}=k
 const {oval,fan,eye}=shapes(k)
 const skin=[.232,.144,.13],fold=[.32,.205,.176],fin=[.28,.19,.17],bone=[.818,.768,.621]
 // Rounded, tapering trunk, recessed gape and two serrated jaws.
 add(grid(40,30,(u,v)=>{
  const a=v*turn,x=.385-1.025*u,r=pow(sin(PI*pow(u,.68)),.55)*(.48-.337*u)+.046*u
  return V(x,.064+(.114-.2*u)*sin(u*PI)+r*cos(a),.92*r*sin(a))
 }),(x,y)=>skin.map(n=>n*(1.13-.57*y)))
 oval(.043,-.11,0,.337,.246,.292,skin,0,.1,26)
 const lip=(a,b)=>V(.503-.339*a*a+(b?0:.052)*(1-a*a),b?.119*(1-a*a):-.156*(1-a*a),a*.32)
 add(grid(32,10,(u,v)=>{
  const a=u*2-1,p=lip(a,false).lerp(lip(a,true),v)
  p.x-=.075*sin(PI*v)*(1-a*a)
  return p
 }),[.037,.013,.017],6)
 for(const upper of [true,false])add(grid(28,7,(u,v)=>{
  const a=u*2-1,p=lip(a,upper)
  p.x-=v*.28
  p.y+=(upper?.149:-.127)*sin(v*1.74)*(1-a*a)
  p.z*=1-.29*v
  return p
 }),skin)
 for(const upper of [true,false]){
  line(Array.from({length:19},(_,i)=>lip(i/9-1,upper)),upper?.035:.042,fold,0,30)
  for(let i=0;i<23;i++){
   const a=i/11-1,base=lip(a,upper)
   base.x+=.025
   const end=base.clone().add(V(upper?.034:-.029,roll(.078,.174)*(1-a*a)*(upper?-1:1),-a*.017))
   rod(base,end,.008, bone,0,.0006,6)
  }
 }
 oval(.231,-.206,0,.268,.08,.246,skin,0,.178,22)
 for(const side of [-1,1]){
  oval(.235,.199,.204*side,.124,.084,.078,skin,0,.46,18)
  eye(.273,.211,.271*side,.037,side,[.39,.421,.353])
  for(let i=0;i<3;i++)line([V(.021-.039*i,.108,side*.316),V(-.024-.043*i,.01,side*.326),V(-.011-.042*i,-.071,side*.313)],.01,fold,0,9)
  fan(V(-.051,-.021,.283*side),u=>V(-.176-.163*sin(u*2),-.059-.184*u,side*(.449-.033*u)),9,fin,3)
 }
 fan(V(-.56,.048,0),u=>V(-.764-.102*sin(PI*u),-.137+.377*u,0),11,fin,3)
 fan(V(-.24,.263,0),u=>V(-.235-.332*u,.302+.1*sin(PI*u)-.14*u,0),9,fin,3)
 fan(V(-.22,-.104,0),u=>V(-.224-.281*u,-.23-.049*sin(PI*u)+.14*u,0),6,fin,3)
 line([V(.064,.405,0),V(.125,.652,0),V(.36,.797,0),V(.633,.716,0),V(.716,.476,0)],.012,[.438,.454,.414],4,30)
 oval(.716,.452,0,.046,.065,.048,[.63,1,.875],5)
}

function isopod(k){
 const {rod,line,V,grid,add}=k,{oval,joint,eye}=shapes(k)
 const shell=[.608,.443,.361],pale=[.85,.648,.511],jointCol=[.535,.373,.321]
 oval(.207,.089,0,.116,.088,.132,shell,0,-.13,20)
 oval(-.046,.08,0,.273,.072,.124,jointCol)
 for(let i=0;i<12;i++){
  const x=.161-Math.min(i,7)*.044-Math.max(i-7,0)*.024
  const r=.126+.033*sin(i*.48)-.003*i
  add(grid(5,20,(u,v)=>{
   const a=PI*(v-.5)
   return V(x-u*(i<7?.062:.039)-.039*pow(sin(a),4),.067+r*(.74+.05*sin(u*PI))*cos(a)-.009*u,
    r*sin(a)*(1+.049*u))
  }),(x,y,z,index)=>index%6===5?pale:shell)
 }
 oval(-.284,.061,0,.078,.023,.086,pale)
 for(const side of [-1,1]){
  oval(-.29,.048,side*.095,.086,.017,.029,shell)
  eye(.249,.111,.11*side,.024,side,[.276,.164,.083])
  for(let i=0;i<7;i++){
   const x=.171-.044*i
   joint(V(x,.084,.084*side),V(x-.014,.074,.176*side),V(x+.044-.013*i,.003,.201*side),.014,jointCol,10+i)
  }
  line([V(.276,.086,.039*side),V(.343,.076,.094*side),V(.384,.119,.176*side),V(.45,.046,.223*side)],.0036,pale,18,12)
  joint(V(.286,.081,0),V(.332,.105,.027*side),V(.362,.108,.068*side),.008,pale,18)
 }
}

function medusa(k){
 const {grid,add,line,V}=k
 // Curved umbrella with scalloped edge, radial canals and oral arms.
 const bell=(u,v)=>{
  const a=u*turn,b=v*1.83,r=.357*sin(b)*(1+.022*cos(16*a)*v)
  return V(r*cos(a),.324*cos(b)+.018*cos(16*a)*pow(v,6),r*sin(a))
 }
 add(grid(96,20,bell),[.236,.486,.821],20)
 for(let i=0;i<16;i++){
  line(Array.from({length:12},(_,j)=>bell(i/16,j/11)),.0038,[.452,.811,1],21,14)
  const a=turn*i/16,len=.41+.226*(1+sin(12.4*i))
  const p=bell(i/16,1)
  line(Array.from({length:13},(_,j)=>{
   const f=j/12,r=.032*sin(9*f+a)*f
   return p.clone().add(V(r*cos(a),-len*f,r*sin(a)))
  }),.0038,[.499,.73,.98],22,17)
 }
 line(Array.from({length:97},(_,j)=>bell(j/96,1)),.007,[.681,.816,1],21,112)
 for(let j=0;j<5;j++){
  add(grid(7,35,(u,v)=>{
   const a=turn*j/5+v*2.5+u*.76,r=.065+.051*sin(26*v+u*3)*u+.056*v
   return V(r*cos(a),.203-.93*v+.036*cos(26*v+u*5),r*sin(a))
  }),[.688,.391,.894],23)
 }
}

const tissue=`
 float kind=U.x;
 float rim=pow(1.-abs(dot(norm,rd)),2.);
 vec2 q=vec2(L.x-.56*L.z,L.y+.41*L.z);
 float speckle=n(136.*q);
 float m=fb(q*18.);
 float key=max(dot(norm,normalize(vec3(.45,.8,.52))),0.);
 vec3 light=vec3(.31,.58,.73)*(.26+.7*key+.25*top)+vec3(.86,.51,.4)*(.22+.42*facing);
 col=B*light*(.56+.69*m+.33*speckle);
 col+=vec3(.061,.237,.34)*rim*(.46+.58*top);
 col+=.17*pow(max(0.,dot(reflect(rd,norm),vec3(.36,.8,.48))),20.);
 if(kind<5.5){
  float dist=length(L-vec3(.716,.452,0.));
  col+=vec3(.25,.96,.85)*(.041+.009*sin(t*2.5))/(.067+dist*dist)*(.22+.81*key);
  if(kind>4.5)col=B*1.48;
 }
 col=mix(col,vec3(.003,.057,.106),smoothstep(2.,16.,d));
 // Keep the lure, ridges and shell readable under the night preset.
 col*=vec3(1.)+vec3(1.56,.87,.29)*mood.y;
`
const finBeat=`
 if(U.x<9.5){
  p.z+=pow(max(0.,-p.x+.07),2.)*.15*sin(t*2.71+6.*p.x);
  if(U.x>2.5&&U.x<3.5)p.y+=.067*abs(p.z)*sin(t*3.7+6.*p.x);
  if(U.x>3.5&&U.x<5.5)p.z+=.096*smoothstep(.1,.63,p.x)*sin(1.46*t);
 }else if(U.x<17.5){
  float a=t*4.3+1.64*U.x;
  float toe=1.-smoothstep(.003,.075,p.y);
  p.x+=.019*toe*sin(a);
  p.y+=.014*toe*max(0.,cos(a));
 }else if(U.x<19.)p.z+=.049*smoothstep(.29,.45,p.x)*sin(t*2.6);
`
const jellySkin=`
 float rim=pow(1.-abs(dot(rd,norm)),1.63);
 float glow=.5+.5*cos(3.42*L.y+1.74*t+P.x);
 col=B*(.53+.41*glow)+vec3(.23,.635,.721)*rim;
 alpha=U.x<20.5?.15+.55*rim:U.x>22.5?.39:.72;
 col=mix(col,vec3(.014,.121,.208),smoothstep(3.,14.,d));
 col*=vec3(1.)+vec3(1.17,.86,.22)*mood.y;
`
const pulse=`
 float a=t*1.85+modelMatrix[3].x*2.3;
 float effort=.5+.5*sin(a-3.1*p.y);
 p.xz*=.98-.205*effort;
 p.y*=.96+.195*effort;
 p.x+=.13*sin(5.*p.y+a)*max(0.,-p.y);
 p.z+=.145*cos(6.*p.y+a)*max(0.,-p.y);
`

function seabed(k){
 const {blob,grid,add,roll,pick,rod,V}=k
 const basalt=[[.154,.218,.243],[.22,.263,.29],[.135,.158,.244]]
 add(grid(94,94,(u,v)=>{
  const x=26*(u-.5),z=24*(v-.5)
  return V(x,-2.19+.068*sin(3*x+.2*z)*cos(7*z)+.074*sin(z+.34*x),z)
 }),[.199,.226,.261])
 for(let i=0;i<144;i++){
  const a=turn*i/144,r=roll(7,12),w=roll(.5,2.1)
  const h=roll(.8,3.12)+.73*sin(a*9)+.62*cos(a*4)
  blob(r*cos(a),-2.41,r*sin(a),w,h,w*.88,pick(basalt),0,2)
 }
 for(let i=0;i<172;i++){
  const x=roll(-7,7),z=roll(-8,3),r=.025+.51*pow(k.rnd(),3)
  blob(x,-2.16,z,r*1.3,r*.68,r,pick(basalt),0,1)
 }
 // Flat basalt ledge below the crustacean.
 blob(.76,-1.992,-3.05,1.12,.449,.658,basalt[0])
 add(new T.CylinderGeometry(.95,1.16,.39,21).scale(1,1,.58).translate(.78,-1.658,-3),basalt[1])
 for(const [x,z,height,w] of vents){
  add(grid(30,24,(u,v)=>{
   const a=turn*u,r=w*(1-.62*v+.096*sin(7*a+4*v)+.084*sin(16*v+sin(a*3))+.044*cos(13*a))
   return V(x+cos(a)*r,-2.36+height*v,z+sin(a)*r)
  }),(x,y)=>y>height-2.54?[.649,.437,.201]:[.247,.253,.232],2)
  for(let j=0;j<14;j++){
   const a=turn*j/14,r=w*.41
   blob(x+r*cos(a),height-2.42,z+r*sin(a),w*.137,roll(.058,.139),w*.124,[.619,.392,.167],2,1)
  }
  blob(x,height-2.36,z,.32*w,.021,.32*w,[.043,.038,.035],2)
 }
 for(const [x,z] of [[-1.39,-3.04],[1.6,-3.9],[.38,-3.26],[-2.66,-5.3],[3.18,-4.32]]){
  for(let i=0;i<23;i++){
   const root=V(x+roll(-.32,.32),-2.32,z+roll(-.23,.23))
   const p=root.clone().add(V(roll(-.29,.29),roll(.47,1.06),roll(-.14,.14)))
   const mid=root.clone().lerp(p,.68);mid.x-=.069
   rod(root,mid,.023,[.597,.528,.371],0,.027,6)
   rod(mid,p,.027,[.818,.752,.598],0,.02,6)
   for(let j=0;j<4;j++)rod(p,p.clone().add(V(.04*sin(j*2)+.024,.072+.059*cos(j*4),.042*cos(j*2))),.014,[.93,.204,.121],1,.005,5)
  }
 }
}
const vents=[[2.6,-5.86,2.41,.62],[1.93,-5.29,1.57,.438],[3.15,-5.1,1.85,.46],
 [-3.58,-6.31,2.03,.55],[-2.98,-6.19,1.23,.42]]
const mineral=`
 vec2 q=vec2(L.x+.49*L.z,L.z+.74*L.y);
 float m=fb(q*5.3);
 float salt=n(q*117.);
 float h=dot(norm,normalize(vec3(-.29,.92,.19)));
 float pool=1./(1.+2.4*dot(P.xz-vec2(.74,-3.),P.xz-vec2(.74,-3.)));
 col=B*(.32+.88*m+.26*salt)*vec3(.31,.62,.87)*(.18+.36*top+.36*max(h,0.)+.59*pool);
 if(U.x>1.5)col+=vec3(.45,.206,.032)*pow(m,2.)*(.56+top);
 if(U.x>.5&&U.x<1.5)col+=B*.33;
 col*=1.-.61*pool*smoothstep(-1.51,-1.46,P.y);
 col=mix(col,vec3(.006,.088,.142),smoothstep(3.4,11.,d));
 col*=vec3(1.)+vec3(.89,.58,.19)*mood.y;
`

// One point buffer for marine snow, the lure corona and all vent plumes.
function particles(scene,k,t,scale,lure){
 const {roll}=k,points=[],data=[]
 for(let i=0;i<1420;i++){
  points.push(roll(-9,9),roll(-4,6),roll(-11,5))
  data.push(0,roll(0,1),roll(.55,2.41))
 }
 for(const [x,z,h] of vents)for(let i=0;i<60;i++){
  points.push(x,h-2.28,z)
  data.push(1,roll(0,1),roll(.61,1.21))
 }
 points.push(0,0,0);data.push(2,0,1)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geo.setAttribute('phase',new T.Float32BufferAttribute(data,3))
 const mat=new T.ShaderMaterial({
  uniforms:{t,scale,lure:{value:lure}},transparent:true,depthWrite:false,
  vertexShader:`
   uniform float t,scale;
   uniform vec3 lure;
   attribute vec3 phase;
   varying vec4 hue;
   void main(){
    vec3 p=position;
    float seed=phase.y,diam=phase.z;
    if(phase.x<.5){
     p.y=mod(p.y-.088*t,10.)-4.;
     p.x+=.31*sin(t*.54+seed*48.+p.y);
     diam*=4.;hue=vec4(.51,.85,1.,.24+.32*seed);
    }else if(phase.x<1.5){
     float u=fract(seed+t*.176);
     p.y+=u*3.16;
     p.xz+=u*vec2(.82,.02)+(.047+.54*u)*vec2(sin(298.*seed+u*7.),cos(179.*seed+u*4.));
     diam*=77.+408.*u;
     hue=vec4(.144,.249,.302,.53*(1.-u)*(1.-u));
    }else{
     p=lure;diam=396.+29.*sin(t*2.5);
     hue=vec4(.14,1.,.86,.57);
    }
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_PointSize=clamp(scale*diam*projectionMatrix[1][1]/max(.7,-mv.z),1.,255.);
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`
   varying vec4 hue;
   void main(){
    vec2 d=gl_PointCoord-.5;
    float r=max(0.,1.-4.*dot(d,d));
    gl_FragColor=vec4(hue.rgb,hue.a*r*r*r);
   }`
 })
 const cloud=new T.Points(geo,mat)
 cloud.renderOrder=2;scene.add(cloud)
}

export function deepSea({grid,material,t,scale,squid}){
 const scene=new T.Scene(),mesh=(g,m)=>{const o=new T.Mesh(g,m);scene.add(o);return o}
 const k=kit({grid,mesh,material},null,7281)
 const residents=[]
 const register=(o,model,length)=>{
  residents.push({o,model,length,exhibit:true})
  return o
 }
 const sky=mesh(new T.SphereGeometry(32,32,18),material(`
  float a=clamp(.49+.51*rd.y,0.,1.);
  float beam=fb(rd.xz*4.6/(rd.y+1.25)+vec2(.034*t,.06*t));
  col=vec3(.002,.014,.038)+vec3(.012,.231,.354)*a*a*(.66+1.12*beam);
 `,'',{side:T.BackSide,depthWrite:false}))
 sky.renderOrder=-2
 seabed(k);k.flush(null,false,material(mineral))
 const skin=material(tissue,finBeat)
 angler(k)
 const fish=register(k.flush(null,false,skin),'angler',1.39)
 isopod(k)
 const bug=register(k.flush(null,false,skin),'isopod',.68)
 // Reuse the rest pose of the main aquarium squid with a distant,
 // low-contrast silhouette. No second CPU skinning pass.
 const mantle=mesh(squid[0],material(`
  col=(vec3(.003,.039,.073)+vec3(.018,.048,.067)*top)*(.81+.19*top);
 `,`
  p=rest;
  float flex=max(0.,.24-p.x);
  p.y+=.12*flex*sin(9.*p.x+t*1.3);
  p.z+=.08*flex*cos(8.*p.x+t);
 `,{},{},'','attribute vec3 rest;'))
 register(mantle,squid,10.1)
 mantle.scale.setScalar(10.1)
 medusa(k)
 const bell=k.flush(null,false,material(jellySkin,pulse,{transparent:true,depthWrite:false,forceSinglePass:true}))
 const bells=[[1.06,.76,-4.08,1],[-2.43,.49,-4.76,1.3],[.46,1.61,-5.81,.61],
  [-1.29,.62,-6.39,.83],[1.71,.16,-4.81,.55],[-2.05,1.62,-5.23,.67],[-.52,1.39,-4.28,.54],
  [3.66,.63,.81,1.52],[-2.42,1.34,3.18,.91],[.3,.33,4.51,.78]]
 const colony=bells.map(([x,y,z,r],i)=>{
  const o=i?mesh(bell.geometry,bell.material):bell
  o.scale.setScalar(r)
  return register(o,'medusa',.714*r)
 })
 const lure=k.V()
 particles(scene,k,t,scale,lure)
 function animate(time){
  const a=time*.31
  const cruise=.081*time-.49+.009*sin(1.95*time)
  mantle.position.set(10.5*sin(cruise),2.63+.22*sin(.47*time),-10.5*cos(cruise))
  mantle.rotation.set(.21,-cruise,.055*sin(.34*time),'YZX')
  fish.position.set(-.592+.193*sin(a),.003+.104*sin(time*.72),-3.46+.15*cos(a))
  fish.rotation.set(.046*sin(a),-.242+.134*cos(.41*time),-.046+.081*cos(a),'YZX')
  lure.set(.716,.452,.096*sin(1.46*time)).applyQuaternion(fish.quaternion).add(fish.position)
  bug.position.set(.723+.185*sin(a*.64),-1.463,-2.96+.061*cos(a))
  bug.rotation.y=-.39+.18*sin(a)
  for(let i=0;i<colony.length;i++){
   const o=colony[i],[x,y,z]=bells[i]
   o.position.set(x+.176*sin(a+i),y+.26*sin(.51*time+i*2)+.043*sin(time*1.85+x*2.3),z+.22*cos(a-i))
   o.rotation.z=.26*sin(.42*time+i*3)
  }
 }
 return {scene,residents,animate}
}
