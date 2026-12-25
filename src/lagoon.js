const {PI,cos,sin,abs,pow,min,max,atan2,hypot}=Math
const tau=2*PI

// The back and sides share one optically continuous bank. The same shaft
// coordinates fall on the reef, sand and distant blue water.
const reef=`
 float id=floor(U.x+.5);
 float stratum=smoothstep(.26,3.77,L.y);
 float depth=smoothstep(21.,31.3,-L.z);
 float stripe=L.x-.386*L.y+.251*(L.z+30.);
 float shaft=fb(vec2(stripe*1.8+.076*t,L.y*.106+.034*t));
 float sunbeam=pow(sat(shaft+.095),4.);
 vec3 blue=mix(vec3(.009,.169,.327),vec3(.022,.635,.742),stratum*.81);
 float ca=caustic(P,1.95);
 if(id==1.){
  float shoal=fb(L.xz*.68+L.y*.23);
  float wavelet=sin(29.*L.z+6.2*shoal+3.6*L.x+sin(L.x*3.2));
  vec3 silt=habitatTex(vec2(1.,1.),.55*L.xz);
  float grit=n(L.xz*224.);
  float level=.71+.25*shoal+.173*grit+.058*wavelet+.56*ca;
  float shadow=smoothstep(5.11,7.7,abs(L.x)+.39*shoal)+smoothstep(28.64,30.71,-L.z+shoal*.36);
  float trough=smoothstep(.36,.72,shoal+.084*wavelet);
  col=B*level*(.68+.92*silt)*(.92+.18*trough);
  col*=1.-.67*sat(shadow);
  col+=vec3(.11,.186,.167)*(ca+.37*sunbeam);
  // Wing and body shadows soften through the water before reaching the sand.
  for(int i=0;i<3;i++){
   vec4 pose=discs[i];
   vec2 off=(L.xz-pose.xy+vec2(.23,.11))*pose.w;
   float s=sin(pose.z),c=cos(pose.z);
   vec2 plane=mat2(c,s,-s,c)*off;
   plane.x+=.286*abs(plane.y);
   vec2 penumbra=plane*vec2(1.2,.687);
   col*=1.-.295*exp(-dot(penumbra,penumbra)*1.66);
  }
 }else if(id==2.){
  float sunwash=exp(-.054*(L.x+.97)*(L.x+.97));
  float fine=n(vec2(stripe*10.-.132*t,L.y*.19+.081*t));
  float gleam=(sunbeam+.23*fine*fine)*(.37+.82*sunwash);
  col=blue*(.83+.19*sunwash)+vec3(.29,.582,.487)*gleam*(.5+stratum);
  // Submerged spurs disappear into increasingly diffuse light.
  float contour=.55*L.x-.73*L.z;
  float relief=fb(vec2(contour*1.26,L.y*.52))+n(vec2(contour*8.6,L.y*3.6))*.211;
  float bank=1.-smoothstep(.42,1.19,L.y-1.1*relief-.081*abs(L.x));
  col=mix(col,vec3(.027,.213,.332)+.06*relief,.68*bank);
 }else{
  vec2 uv=L.xz+L.y*vec2(.824,.557);
  float lichen=fb(uv*4.3);
  float grain=n(uv*125.);
  float rim=pow(sat(1.+dot(norm,rd)),3.);
  float light=.39+.489*top+.168*sunbeam+.514*ca;
  if(id==0.){
   vec3 stone=habitatTex(vec2(1.,1.),uv*.69);
   vec3 b=microNormal(P,norm,.011*valueOf(stone)+.006*grain);
   float up=sat(dot(b,normalize(vec3(-.34,.83,.51))));
   vec3 algae=mix(vec3(.283,.134,.178),vec3(.169,.388,.229),smoothstep(.35,.627,lichen));
   float oxide=smoothstep(.42,.773,lichen+.146*grain);
   vec3 mineral=mix(B,algae,oxide*.71);
   col=mineral*(.44+1.74*stone)*(.594+.416*up+.19*grain)*light*U.y;
   col+=vec3(.065,.165,.141)*smoothstep(.63,.85,lichen)*up;
  }else{
   float tissue=.81+.27*grain+.14*lichen;
   float translucency=.386*abs(dot(norm,sun))+.25*rim;
   col=B*tissue*(light+.23+translucency);
   if(id==3.){
    float lip=smoothstep(.87,1.,U.y);
    float ridges=.5+.5*sin(126.*U.y+9.*lichen);
    col*=.68+.184*ridges+.29*U.y;
    col+=vec3(.358,.274,.196)*lip;
   }else if(id==4.||id==5.){
    col+=vec3(.39,.25,.152)*U.y*U.y*(.43+.67*grain);
   }else if(id==6.){
    col*=.53+.58*U.y;
    col+=vec3(.087,.241,.123)*top*rim;
   }
  }
  col*=vec3(.86,.978,1.)*(.75+.32*smoothstep(.26,.95,L.y));
 }
 if(id!=2.)col=mix(col,blue,.024+.192*depth+.146*smoothstep(4.,14.,d));
`

const surge=`
 if(U.x>3.5&&U.x<6.5){
  float phase=t*.827+L.y*1.98+L.x*.729+.468*L.z;
  float curl=sin(phase)+.34*cos(phase*1.7-.53*t);
  float reach=U.y*U.y*(U.x>5.5?.092:.043);
  p.x+=reach*curl;
  p.z+=reach*.79*cos(phase+.28*t);
  p.y-=reach*.24*abs(curl);
  norm.y-=reach*1.76*cos(phase)*norm.x;
 }
`

const bed=(x,d)=>.316+.021*sin(2.93*d-x*.807)+.019*cos(d*.83+x*2.79)
function shallows(k){
 const {V,grid,add,box,blob,roll,pick,tint}=k
 const sand=[.592,.682,.664],pebble=[.377,.439,.412]
 box(0,2,-31.27,15.708,3.53,.044,sand,2)
 for(const side of [-1,1])box(7.82*side,2,-26.055,.045,3.53,10.41,sand,2)
 add(grid(54,30,(u,v)=>{
  const x=15.69*(u-.5),d=20.855+10.45*v
  return V(x,bed(x,d),-d)
 }),sand,1)
 // Patches of broken coral and pairs of ridged scallop valves.
 for(let i=0;i<22;i++){
  const x=roll(-6.18,6.18),d=roll(21.64,29.49)
  for(let j=0;j<7;j++){
   const X=x+roll(-.438,.438),D=d+roll(-.314,.314),r=roll(.018,.094)
   blob(X,bed(X,D),-D,r,.561*r,.752*r,tint(pebble,roll(.41,1.57)),0,0)
  }
  if(i%2)continue
  const phase=roll(0,tau)
  for(const side of [-1,1]){
   const base=phase+(side<0?PI:0),size=roll(.084,.136)
   const ivory=pick([[.882,.786,.651],[.752,.549,.426],[.785,.738,.62]])
   add(grid(16,3,(u,v)=>{
    const a=base+(u-.5)*1.72,r=size*v*(1-.381*(u-.5)**2)
    const X=x+cos(a)*r,D=d+sin(a)*r
    return V(X,bed(X,D)+.017+r*(.31*sin(v*PI)+.046*cos(16*PI*u)),-D)
   }),ivory,7)
  }
 }
}

// For a side colony the long axis follows the edge of the tank. For a
// rear colony it runs parallel to the viewing pane. Preserve a continuous
// clear central lane even at the maximum extent of a soft coral's sway.
function outcrop(k,side,along,height,type,size){
 const {V,grid,add,blob,roll,tint,pick}=k
 const rock=pick([[.398,.393,.326],[.338,.411,.405],[.387,.31,.335]])
 const x=side?side*7.31:along,d=side?along:30.64
 function clamp(p){
  const x0=side?side*max(6.684,min(7.779,side*p.x)):max(-7.774,min(7.774,p.x))
  const z0=max(-31.214,min(side?-21.035:-29.96,p.z))
  return p.set(x0,min(3.544,p.y),z0)
 }
 function ledge(X,D,r,h,detail){
  const g=blob(X,.283,-D,side?r*.74:r,h,side?r:r*.66,tint(rock,roll(.754,1.187)),0,detail)
  const pts=g.attributes.position,p=V()
  for(let i=0;i<pts.count;i++){
   clamp(p.fromBufferAttribute(pts,i))
   pts.setXYZ(i,p.x,max(.135,p.y),p.z)
  }
 }
 ledge(x,d,roll(.755,1.168),height,2)
 for(let i=0;i<2;i++){
  const w=(i?1:-1)*roll(.298,.579),r=roll(.346,.571)
  ledge(x+(side?-side*.25:w),d+(side?w:-.254),r,height*roll(.312,.786),1)
 }
 const at=(u,v,w)=>{
  const y=.26+.807*height+size*v
  return clamp(V(x+size*(side?-side*w:u),y,-d+size*(side?u:w)))
 }
 if(type===0){
  // Distinct foliose tiers with lifted margins and a recessed centre.
  const coral=pick([[.865,.316,.147],[.696,.233,.239],[.695,.551,.262],[.389,.531,.361]])
  for(let j=0;j<4;j++){
   const phase=roll(0,tau),reach=roll(.512,.761)*(1-j*.156)
   add(grid(23,3,(u,v)=>{
    const a=u*tau,edge=1+.127*sin(4*a+phase)+.088*cos(9*a+phase)
    const r=reach*v*edge
    return at(r*cos(a),.147*j+r*(.382*v+.114*sin(6*a+phase)+.158*cos(a)),.187+r*.658*sin(a))
   }),tint(coral,roll(.83,1.18)),3,(_x,_y,_z,i)=>Math.floor(i/24)/3)
  }
 }else if(type===1){
  // Fan corals branch in one plane but curl around a common centre.
  const coral=pick([[.917,.232,.123],[.777,.155,.284],[.946,.496,.142]])
  const branch=(x0,y0,w0,a,n)=>{
   const len=roll(.266,.356)*pow(.762,n)
   const x1=x0+len*sin(a),y1=y0+len*cos(a),w1=w0+roll(-.066,.079)
   add(grid(4,3,(u,v)=>{
    const r=.047*pow(.727,n)*(1-v*(n===4?.9:.243))
    const offset=r*cos(u*tau)+.024*sin(v*PI+a)*sin(v*PI)
    return at(x0+(x1-x0)*v+offset*cos(a),y0+(y1-y0)*v-offset*sin(a),w0+(w1-w0)*v+r*sin(u*tau))
   }),coral,4,(_x,_y,_z,i)=>(n+Math.floor(i/5)/3)/5)
   if(n<4)for(const s of [-1,1])branch(x1,y1,w1,.764*a+s*roll(.247,.863),n+1)
  }
  branch(0,0,.172,roll(-.28,.28),0)
 }else{
  // Short fleshy fingers swept together by the oscillating current.
  const coral=pick([[.854,.457,.271],[.547,.287,.541],[.801,.647,.428],[.688,.242,.403]])
  for(let j=0;j<11;j++){
   const a=j*2.4,l=roll(.436,.839),w=roll(.064,.118),lean=roll(.168,.449)
   add(grid(6,6,(u,v)=>{
    const r=w*(1-.36*v)*Math.sqrt(1-v**8)
    const spread=.088+lean*v
    return at(spread*cos(a)+r*cos(u*tau),l*v,.197+.73*spread*sin(a)+r*sin(u*tau))
   }),tint(coral,roll(.756,1.16)),5,(_x,_y,_z,i)=>Math.floor(i/7)/6)
  }
 }
}

function grasses(k){
 const {V,add,grid,pick,roll}=k
 for(const side of [-1,1])for(let i=0;i<15;i++){
  const d=21.412+.631*i,x=side*roll(6.884,7.016)
  const colour=pick([[.193,.408,.163],[.236,.497,.177],[.178,.382,.212],[.267,.449,.17]])
  const scale=roll(.416,.95)
  for(let j=0;j<12;j++){
   const a=j*2.36,h=scale*roll(.42,1.24),w=roll(.019,.044),phase=roll(0,tau)
   add(grid(1,6,(u,v)=>{
    const spread=.061+.172*v
    const width=(2*u-1)*w*(1-v**5)
    const wave=sin(phase+6*v)*v*.041
    return V(x+spread*cos(a)+width+.5*wave,.261+h*v,-d+spread*sin(a)+width*cos(phase)+wave)
   }),colour,6,(_x,_y,_z,i)=>Math.floor(i/2)/6)
  }
 }
}

export function lagoon({k,material,animal,school,motion,discs}){
 shallows(k)
 // Deliberate gaps interrupt both banks. The left headland rises close
 // to the window, while the right ridge recedes into the background.
 for(const [d,h,type,s] of [
  [21.84,.461,0,.68],[22.89,.931,1,1.019],[23.96,1.715,0,.976],
  [24.76,2.13,1,1.08],[26.36,.895,2,.84],[27.64,.475,0,.89],
  [28.91,.764,2,.97],[30.13,1.747,1,1.21]
 ])outcrop(k,-1,d,h,type,s)
 for(const [d,h,type,s] of [
  [21.74,.51,2,.613],[22.98,.737,0,.932],[24.11,.39,1,.955],
  [25.61,.579,2,.98],[26.74,1.259,0,1.06],[27.64,1.993,1,1.18],
  [28.68,1.508,2,1.057],[30.23,.836,0,.99]
 ])outcrop(k,1,d,h,type,s)
 const heights=[1.93,1.257,.697,.893,.447,.38,.519,.783,.356,.533,.926,1.16,1.831,2.04]
 heights.forEach((h,i)=>outcrop(k,0,-6.53+i*1.01,h,i%3,k.roll(.741,1.082)))
 grasses(k)
 const habitat=k.flush(null,false,material(reef,surge,{},{discs:{value:discs}},'uniform vec4 discs[3];'))
 // Two staggered lines of yellowtail scad occupy the upper, outer
 // pass behind the rays. Each traces a separate continuously banked arc.
 for(let i=0;i<8;i++){
  const row=i%2,h=2.586+.531*row,rx=4.01-row*.313
  const o=animal(school[3],k.roll(.363,.483),0,h,30.538)
  motion.push(t=>{
   const u=.227*t+PI*(i-row)/4+.29*row
   const a=u+.061*sin(2*u),rate=.227*(1+.122*cos(2*u))
   const dx=rx*cos(a)*rate,dz=-.403*sin(a)*rate
   const y=h+.123*sin(a+.794)+.039*sin(t*.752+i)
   const dy=.123*cos(a+.794)*rate+.02933*cos(t*.752+i)
   o.position.set(rx*sin(a),y,-30.538+.403*cos(a))
   o.rotation.set(.181*sin(a)+.037*cos(t+i),atan2(-dz,dx),atan2(dy,hypot(dx,dz)),'YZX')
  })
 }
 return habitat
}
