import {anatomy,section} from './anatomy.js'
import {shapes} from './marine-forms.js'

const {cos,sin,PI,abs,pow,max,min}=Math
export const esca=[.527,.552,.007]

// Each station describes the two jaw tips and hinge, then the crown,
// cheek, belly and half-width. The mouth is the open end of this loft.
const skull=[
 [.097,.331,.544, .288,-.082,-.165,.322],
 [.078,.313,.526, .309,-.099,-.198,.337],
 [.061,.281,.478, .332,-.113,-.244,.344],
 [.042,.241,.415, .351,-.114,-.296,.35],
 [.01,.173,.302,  .38,-.096,-.367,.353],
 [-.032,.099,.175,.389,-.064,-.411,.346],
 [-.103,.015,.038,.376,-.026,-.431,.321],
 [-.192,-.115,-.131,.337,.004,-.391,.291],
 [-.317,-.247,-.302,.275,.032,-.276,.203],
 [-.413,-.386,-.416,.198,.055,-.125,.117],
 [-.535,-.516,-.536,.131,.064,-.026,.056],
 [-.619,-.615,-.62,.105,.061,.018,.027],
 [-.651,-.648,-.651,.076,.06,.046,.012],
 [-.671,-.67,-.67,.06,.06,.06,.001]
]
export function angler(k){
 const {V,grid,add}=k,{surface,sweep}=anatomy(k),{oval}=shapes(k)
 const skin=[.179,.134,.126],lip=[.277,.174,.148],throat=[.064,.024,.026]
 const rim=[.131,.086,.082],tooth=[.735,.714,.581],ray=[.328,.245,.189]
 const noise=i=>.5+.5*sin(i*74.14+.49*sin(i*37.5))
 function flank(s,a){
  const [side,brow,jaw,top,y,low,wide]=section(skull,s/13)
  const c=cos(a),v=sin(a),h=abs(c)
  const cut=Math.exp(-((s-2.45)**2)*.39-((h-.752)**2)*98)
  const crease=.0045*sin(3.5*s+2*c)*sin(6*a+.38*s)+.0028*cos(a*21+.81*s)
  const d=1+(crease-.052*cut)*min(1,s)*min(1,(13-s)*.5)
  return V(side+((c>0?brow:jaw)-side)*pow(h,1.67),
   y+((c>0?top:low)-y)*h*d,v*wide*d*(1-.073*c))
 }
 surface(65,60,(u,a)=>flank(13*u,a),(x,y,z)=>{
  const m=.89+.17*sin(12*x+8*y)*cos(13*z-11*y)+.094*sin(53*z-9*x)
  return skin.map((c,i)=>m*c+(i===2?.054:.062)*max(0,-y*2))
 })
 // Fold the free edge inwards into a ribbed oral cavity. Both the
 // gum and teeth are attached to the same irregular rim as the cheeks.
 const edge=(a,q)=>{
  const p=flank(0,a)
  return p.lerp(V(-.041,-.048,.002),q)
 }
 surface(6,72,(u,a)=>{
  const p=edge(a,.103*u),r=sin(PI*u)
  p.x+=.016*r*(.78+.17*cos(13*a)+.05*sin(37*a));p.y+=.009*r*cos(a)
  return p
 },lip,1)
 surface(16,72,(u,a)=>{
  const p=edge(a,.102+.898*u)
  const fold=.009*sin(32*a+2*u)*sin(PI*u)
  p.z+=fold*sin(a);p.y+=fold*cos(a)
  p.x-=.044*sin(u*PI)
  return p
 },throat,2)
 // Glassy recurved teeth of uneven lengths, angled back into the mouth.
 for(let jaw=0;jaw<2;jaw++){
  const n=jaw?27:31,sign=jaw?1:-1
  for(let i=0;i<n;i++){
   const seed=i+jaw*92,theta=(i+.37+.35*noise(seed))/n*PI-.5*PI
   const a=theta+jaw*PI,p=edge(a,.056+.032*noise(seed+6))
   const size=pow(max(0,cos(theta)),.72)
   const l=(.051+.106*noise(seed+3)+(i%4===1?.061:0))*size
   const w=(.0031+.004*noise(seed))*(.62+.38*size)
   const dir=jaw?-.49:-.08,drift=-p.z*.43+.072*sin(seed*77)
   const row=(q,r)=>[p.x+l*q*(dir+.36-.71*q),p.y+sign*l*q,p.z+l*q*drift,w*r]
   sweep([row(-.034,.67),row(.08,1),row(.51,.61),row(1,.021)],tooth,3,5,2)
  }
 }
 for(const side of [-1,1]){
  // The cornea sits in a narrow hollow immediately behind the upper jaw.
  const c=flank(2.54,.733*side)
  const lens=(x,y,z,w,h,d,color,tag)=>{
   const g=oval(0,0,0,w,h,d,color,tag,-.37,22)
   g.rotateX(-side*.59).rotateY(side*.5).translate(c.x+x,c.y+y,c.z+side*z)
  }
  lens(0,0,0,.052,.039,.023,rim,0)
  lens(.007,.007,.011,.032,.027,.018,[.245,.207,.138],4)
  lens(.01,.01,.015,.027,.023,.019,[.021,.025,.025],4)
  const hood=[]
  for(let j=0;j<=9;j++){
   const a=j/9*PI
   hood.push([c.x+.052*cos(a),c.y+.029*sin(a)-.017*cos(a)+.004,
    c.z+side*(.023-.015*sin(a)-.021*cos(a)),.002+.008*sin(a)])
  }
  sweep(hood,skin,0,7,2)
  for(const [s,a] of [[1.3,.42],[1.64,.475]]){
   const p=flank(s,a*side)
   sweep([[...p,.011],[p.x+.007,p.y+.016,p.z+side*.009,.006],
    [p.x+.009,p.y+.021,p.z+side*.013,.008]],rim,0,7)
  }
  // A short gill aperture and shallow skin folds, carried on the cheek.
  for(let j=0;j<3;j++){
   const rows=[]
   for(let i=0;i<=10;i++){
    const q=i*.1,a=(1.47+.52*q)*side
    const p=flank(7.01+j*.19+.36*sin(PI*q),a)
    rows.push([p.x,p.y,p.z+side*.001,.0006+(.007-j*.001)*sin(q*PI)])
   }
   sweep(rows,j===1?[.036,.023,.027]:skin,0,6,1)
  }
  for(let j=0;j<24;j++){
   const p=flank(1+noise(j+3)*7,(.94+1.52*noise(27+j))*side),r=.002+.006*noise(60+j)
   oval(...p,r,r*.84,r*.77,skin,0,0,7)
  }
 }
 // Soft webbing and individual tapered rays share curved spans.
 function fin(count,span,tag){
  const along=(u,v)=>{
   const [base,tip]=span(u)
   const p=base.lerp(tip,v)
   p.y+=.014*sin(PI*v)*cos(PI*u)
   p.z+=.012*sin(PI*v)*sin(PI*u)
   return p
  }
  add(grid(count*4,8,(u,v)=>along(u,v*(.979-.07*sin(count*PI*u)**2))),[.14,.104,.093],tag)
  for(let j=0;j<=count;j++){
   const row=[0,.35,.71,1].map(q=>[...along(j/count,q),.0046*(1-.89*q)])
   sweep(row,ray,tag,5,2)
  }
 }
 for(const d of [-1,1]){
  fin(10,u=>[V(-.149-.032*u,-.047-.093*u,d*(.275-.023*u)),
   V(-.413+.087*u-.036*sin(PI*u),-.134-.187*u,d*(.321+.065*sin(2.73*u)))],7)
 }
 fin(9,u=>[V(-.611,.102-.072*u,0),V(-.829-.057*sin(u*PI),.201-.31*u+.013*sin(6*u),0)],6)
 fin(12,u=>[V(-.32-.276*u,.218-.156*u,0),V(-.38-.31*u,.258-.103*u+.084*sin(PI*u),0)],6)
 fin(6,u=>[V(-.432-.162*u,-.081+.136*u,0),V(-.477-.188*u,-.136+.106*u-.022*sin(PI*u),0)],6)
 // Tapered illicium, fleshy terminal bulb and split luminous tip.
 sweep([[.159,.318,0,.022],[.196,.396,0,.014],[.246,.51,0,.009],
  [.337,.629,.008,.006],[.447,.65,.013,.005],[.511,.614,.011,.005],
  [.525,.573,.007,.009],[...esca,.015]],ray,8,10,5)
 oval(...esca,.024,.031,.021,[.644,1,.957],9,-.12,18)
 for(let j=0;j<6;j++){
  const a=j*PI/3
  sweep([[...esca,.006],[.527+.017*cos(a),.531,.007+.012*sin(a),.004],
   [.532+.024*cos(a),.516+.006*sin(a*2),.007+.017*sin(a),.0001]],[.371,.795,.714],9,5)
 }
}

export const anglerMotion=`
 float beat=.71*sin(.71*t)+.29*sin(1.37*t);
 float hinge=smoothstep(.06,.42,p.x)*(1.-smoothstep(-.103,.031,p.y));
 float close=.48+.52*beat;
 p.y+=.087*hinge*close;
 p.x-=.017*hinge*close;
 p.y+=.01*beat*smoothstep(.1,.33,-p.y);
 float stroke=2.14*t+6.*p.x+.22*sin(.7*t);
 float flex=smoothstep(.19,.93,-p.x);
 p.z+=.119*flex*sin(stroke);
 norm.x-=.36*flex*cos(stroke)*norm.z;
 if(U.x==7.){
  float span=smoothstep(.23,.395,abs(p.z));
  float a=2.95*t+5.*p.x+.37*sign(p.z);
  p.y+=.04*span*sin(a);
  p.z+=.031*span*sign(p.z)*cos(a);
 }else if(U.x>=8.){
  float arc=smoothstep(.36,.514,p.y);
  p.z+=arc*.072*sin(1.46*t);
  p.x+=arc*.027*sin(.774*t);
  p.y+=arc*.017*cos(1.29*t);
 }
`
export const anglerSkin=`
 float part=U.x;
 vec2 fold=L.xy+L.z*vec2(-.54,.45);
 float ridge=fb(fold*vec2(15.,29.));
 float furrows=sin(174.*L.x+57.*L.y+ridge*14.)*smoothstep(.1,.36,-L.y);
 float grain=n(fold*361.);
 float pore=n(fold*108.+vec2(4.*ridge,0.));
 float pits=smoothstep(.65,.9,pore);
 float height=.0021*ridge+.00027*grain-.00053*pits+.00041*furrows;
 vec3 dx=dFdx(P),dy=dFdy(P);
 vec3 r1=cross(dy,norm),r2=cross(norm,dx);
 float det=dot(dx,r1);
 vec3 b=(dFdx(height)*r1+dFdy(height)*r2)*sign(det)/max(abs(det),1.e-9);
 vec3 Nw=normalize(norm-(part<1.5?.78:.124)*b);
 vec3 light=normalize(vec3(.23,.88,.68));
 float key=sat(dot(Nw,light));
 float edge=pow(sat(1.+dot(rd,Nw)),3.);
 float shine=sat(dot(reflect(rd,Nw),light));
 vec3 bulb=vec3(.527,.552,.007)-L;
 float glow=(.89+.11*cos(t*2.5))/(.087+dot(bulb,bulb));
 vec3 tint=vec3(.16,.55,.61)*glow;
 vec3 lightColor=vec3(.345,.412,.467)+vec3(.76,.919,1.)*key;
 col=B*(.61+.64*ridge+.23*grain-.31*pits+.085*furrows)*lightColor;
 col+=vec3(.061,.123,.149)*edge*(.32+.69*top);
 col+=vec3(.52,.79,.89)*(.105*pow(shine,19.)+.172*pow(shine,63.))*(.41+.78*grain);
 col+=tint*(.006+.063*key+.083*pow(shine,11.));
 if(part==2.){
  col=B*(.33+.7*ridge)*(.32+1.38*smoothstep(.08,.45,L.x));
 }else if(part==3.){
  col=B*(.37+.33*key+.18*grain+.25*edge)+.097*tint;
 }else if(part==4.){
  col=B*(.32+.74*key)+vec3(.45,.815,.916)*(.32*pow(shine,12.)+.79*pow(shine,49.)+.071*edge);
 }else if(part==6.||part==7.){
  col*=.71+.26*grain;
  col+=vec3(.014,.061,.087);
 }else if(part==8.){
  col=B*(.41+key*.51)+.052*tint;
 }else if(part==9.)col=B*(1.31+.16*sin(2.5*t));
 col=mix(col,vec3(.004,.065,.098),smoothstep(2.3,15.,d));
 col*=vec3(1.)+vec3(1.49,.874,.29)*mood.y;
`
