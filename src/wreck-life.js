import {Quaternion,Vector3} from 'three'
import {shapes} from './marine-forms.js'

const {PI,sin,cos,pow}=Math

function lionfish(k){
 const {grid,add,V,rod}=k,{oval,eye,fan}=shapes(k)
 const rust=[.79,.258,.138],pale=[.992,.789,.592]
 add(grid(36,20,(u,v)=>{
  const r=pow(sin(PI*pow(u,.72)),.61)*(.148-.096*u)+.019*u
  return V(.239-.462*u,r*cos(2*PI*v)+.021*sin(u*PI),.719*r*sin(2*PI*v))
 }),rust,1)
 oval(.159,-.009,0,.09,.075,.077,rust,1)
 oval(.211,-.034,0,.057,.02,.069,pale,1,.22)
 for(const side of [-1,1]){
  eye(.167,.038,side*.065,.023,side,[.574,.421,.23],2)
  rod(V(.169,.046,side*.056),V(.145,.13,side*.102),.008,pale,1,.001,5)
  rod(V(.23,-.032,side*.032),V(.24,-.117,side*.057),.007,rust,1,.001,5)
  fan(V(.06,-.018,.06*side),u=>V(.128-.411*u,-.175+.167*u-.083*sin(u*PI),side*(.241+.116*sin(3.69*u))),14,pale,3)
 }
 fan(V(-.192,.012,0),u=>V(-.29-.058*sin(u*PI),.098-.172*u,0),11,pale,3)
 fan(V(-.12,-.024,0),u=>V(-.081-.142*u,-.122+.057*u,0),7,pale,3)
 for(let i=0;i<13;i++){
  const u=i/12,x=.146-.31*u
  const root=V(x,.112-.071*u,0),q=V(x-.013-.143*u,.176+.159*sin(PI*(u+.06)),0)
  rod(root,q,.008,pale,4,.0008,6)
  add(grid(3,6,(u,v)=>root.clone().lerp(q,v*.69).add(V(-u*.036*(1-v*v),0,0))),rust,1)
 }
}

function crab(k){
 const {rod,V}=k,{oval,joint}=shapes(k)
 const red=[.69,.215,.095],plate=[.534,.191,.106],tip=[1,.784,.473]
 oval(0,.074,0,.108,.068,.157,plate,5,0,26)
 for(let j=0;j<11;j++)oval(.082,.098,(j-5)*.022,.016,.016,.013,red,5,0,9)
 for(const side of [-1,1]){
  const P=(x,y,z)=>V(x,y,z*side)
  for(let i=0;i<4;i++){
   const x=.041-i*.037,b=P(x*1.93,.111,.214-i*.011),c=P(x*2.71,.006,.285-.017*i)
   joint(P(x,.075,.095),b,c,.019,red,6+i)
   oval(...b,.016,.015,.016,tip,5,0,8)
  }
  rod(P(.061,.107,.061),P(.083,.139,.074),.012,red,5)
  oval(...P(.083,.139,.074),.014,.014,.014,[.027,.019,.018],5)
  joint(P(.055,.06,.096),P(.109,.081,.202),P(.177,.109,.146),.03,plate,10)
  oval(...P(.166,.115,.141),.044,.042,.049,red,10)
  for(const dir of [-1,1]){
   const a=P(.178,.114+dir*.018,.135),b=P(.208,.119+dir*.029,.104)
   rod(a,b,.022,red,10,.014,7)
   rod(b,P(.222,.125+dir*.014,.081),.014,tip,10,.002,7)
  }
 }
}

function lobster(k){
 const {V,line,rod}=k,{oval,joint,eye}=shapes(k)
 const shell=[.512,.19,.096],edge=[.971,.562,.218],claw=[.737,.221,.107]
 oval(.022,.105,0,.164,.085,.095,shell,5,0,20)
 for(let i=0;i<6;i++){
  const x=-.094-.036*i,r=.089-.006*i
  oval(x,.104-.008*i,0,.056,r*.83,r,shell,5,.24)
  oval(x-.017,.101-.008*i,0,.025,r*.897,r*1.053,edge,5,.24)
 }
 for(const side of [-1,1]){
  const P=(x,y,z)=>V(x,y,z*side)
  eye(.144,.143,side*.052,.015,side,[.68,.37,.17],5)
  for(let i=0;i<4;i++){
   const x=.107-.049*i
   joint(P(x,.082,.048),P(x-.023,.096,.134),P(x-.061,.004,.193),.012,claw,6+i)
   oval(...P(-.339,.033,i*.026),.077-.005*i,.011,.026,claw,5,.14)
  }
  line([P(.144,.135,.034),P(.246,.221,.096),P(.463,.264,.181),P(.633,.217,.286)],.0049,edge,11,15)
  rod(P(.094,.068,.061),P(.167,.07,.159),.023,shell,10,.028,8)
  rod(P(.167,.07,.159),P(.276,.056,.13),.026,claw,10,.018,9)
  oval(...P(.282,.052,.131),.093,.041,.061,claw,10,.046,17)
  for(const dir of [-1,1]){
   const p=P(.392,.062,.11+.037*dir)
   rod(P(.307,.049,.132+dir*.023),p,.029,claw,10,.018,8)
   rod(p,P(.429,.074,.103+.014*dir),.018,edge,10,.002,7)
  }
 }
}
const pigment=`
 float type=U.x;
 vec2 uv=L.xy+L.z*vec2(.32,.53);
 float m=fb(47.*uv);
 if(type<1.5||abs(type-4.)<.1){
  float band=sin(L.x*118.+37.*L.y+2.6*m+.67*sin(L.y*59.));
  col=mix(vec3(.533,.093,.042),vec3(1.,.865,.732),smoothstep(.14,.49,band));
  col*=.81+.29*m;
 }else if(abs(type-3.)<.1){
  float dots=length(fract(uv*62.)-.5);
  col=mix(vec3(.209,.061,.042),B,smoothstep(.13,.23,dots))*(.71+.24*sin(length(L)*148.));
 }else if(type>4.5){
  col*=.46+.81*m+.38*step(.88,n(122.*uv));
  col+=vec3(.097,.068,.044)*smoothstep(.32,.76,m)*top;
  col+=vec3(.199,.128,.052)*pow(1.-abs(dot(norm,rd)),2.);
 }
 col*=vec3(.92,1.,1.)*(.59+.31*facing+.23*top+.21*caustic(P,2.6));
 col+=.14*pow(max(dot(reflect(rd,norm),sun),0.),8.);
 col=mix(col,vec3(.016,.326,.474),smoothstep(5.,29.,d)*.72);
`
const motion=`
 if(U.x<4.5){
  p.z+=sin(4.24*t+11.*p.x)*.54*pow(max(.0,-p.x),2.);
  if(U.x>2.5&&U.x<3.5)p.y+=.17*abs(p.z)*sin(2.69*t+3.*abs(p.z));
 }else if(U.x>5.5&&U.x<9.5){
  float phase=t*4.1+U.x*1.67+sign(p.z);
  float foot=1.-smoothstep(.007,.113,p.y);
  p.y+=.017*foot*max(0.,sin(phase));
  p.z+=.018*foot*cos(phase);
 }else if(U.x>9.5&&U.x<10.5){
  p.y+=.019*smoothstep(.105,.253,p.x)*sin(t*1.73+4.*p.z);
 }else if(U.x>10.5){
  p.z+=.083*smoothstep(.2,.58,p.x)*sin(2.63*t+sign(p.z));
 }
`

// Orient each walking surface in the same heeled frame as the hull.
export function wreckLife(k,anim,residents){
 const {frame,hull,V}=k
 const mat=k.material(pigment,motion)
 const up=V(0,1,0)
 const poses=[
  ['lionfish',lionfish,.62,V(4.69,2.747,2.98),-2.72],
  ['crab',crab,.57,V(.83,1.481,2.658),-1.43],
  ['lobster',lobster,.85,hull(-3.02,.325,1,.466),-.398]
 ]
 for(const [id,,,at] of poses){
  if(id==='lionfish')continue
  const w=id==='crab'?1.51:1.85
  for(let i=0;i<4;i++){
   const offset=.043*sin(i*7.41)
   k.box(at.x+offset,at.y-.056,at.z-.603+i*.288,w+offset,.112,.283,[.358,.243,.152],5)
   for(const side of [-1,1]){
    const x=at.x+side*w*.36,z=at.z-.603+i*.288
    k.rod(V(x,at.y-.011,z),V(x,at.y+.009,z),.023,[.166,.143,.107],11,.019,7)
   }
  }
  for(const sign of [-1,1])k.rod(V(at.x+sign*w*.36,at.y-.476,at.z-.56),V(at.x+sign*w*.36,at.y-.089,at.z+.18),.048,[.173,.153,.116],5)
 }
 k.flush(frame)
 const tilt=new Quaternion().setFromRotationMatrix(frame),p=new Vector3()
 for(const [id,build,length,at,heading] of poses){
  build(k)
  const o=k.flush(null,false,mat)
  const base=o.position.clone(),turn=o.quaternion.clone()
  const world=at.clone().applyMatrix4(frame).applyQuaternion(turn).add(base)
  const info={model:id,length,o,exhibit:true,world}
  residents.set(id,info)
  anim.push(time=>{
   if(!o.visible)return
   p.copy(at)
   let yaw=heading
   if(id==='lionfish'){
    p.x+=.487*sin(.395*time)
    p.y+=.188*sin(.84*time)
    p.z+=.261*cos(.395*time)
    yaw+=.32*cos(.395*time)
   }else if(id==='crab')p.x+=.379*sin(.429*time)
   else p.x+=.139*sin(.308*time)
   o.position.copy(p.applyMatrix4(frame).applyQuaternion(turn)).add(base)
   o.quaternion.setFromAxisAngle(up,yaw)
   if(id!=='lionfish')o.quaternion.premultiply(tilt)
   o.quaternion.premultiply(turn)
  })
 }
}
