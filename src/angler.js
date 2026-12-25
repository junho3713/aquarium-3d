import {anatomy,section} from './anatomy.js'
import {shapes} from './marine-forms.js'

const {cos,sin,PI,abs,pow,max,min}=Math
export const esca=[.527,.552,.007]

// Each station describes the two jaw tips and hinge, then the crown,
// cheek, belly and half-width. The mouth is the open end of this loft.
const skull=[
 [.046,.376,.526, .171,-.136,-.034,.321],
 [.033,.358,.519, .197,-.153,-.082,.333],
 [.024,.341,.492, .227,-.165,-.141,.344],
 [.018,.307,.426, .281,-.173,-.225,.361],
 [-.009,.246,.331,.347,-.159,-.322,.368],
 [-.059,.132,.201,.382,-.104,-.401,.357],
 [-.121,.015,.028,.367,-.066,-.431,.332],
 [-.194,-.103,-.146,.348,-.026,-.405,.302],
 [-.302,-.245,-.302,.265,.029,-.271,.199],
 [-.423,-.38,-.396,.18,.043,-.116,.111],
 [-.535,-.506,-.522,.126,.061,-.021,.051],
 [-.619,-.61,-.617,.102,.062,.023,.029],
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
  const cut=Math.exp(-((s-2.52)**2)*.49-((c-.81)**2)*86)
  const fold=s+.36*sin(5*a+.2*s)+.17*cos(11*a)
  const wrinkle=(.014*sin(5.18*fold)+.007*sin(9.7*fold+.49))*sin(a)**2
  const belly=c<0?pow(h,.77):h
  const slack=.009*sin(3.5*s+2*c)*sin(6*a+.38*s)+.005*cos(a*21+.81*s)
  const d=1+(slack+wrinkle-.071*cut)*min(1,s)*min(1,(13-s)*.5)
  // The gape cuts diagonally across the cheek. Flare the jaw corner,
  // raise the chin in front, and tuck the fleshy lower lip back in.
  const sideFold=Math.exp(-s*.69)*sin(a)**2
  const rim=.011*cos(a*11+.51)*Math.exp(-s*.62)
  return V(side+((c>0?brow:jaw)-side)*pow(h,c>0?1.5:1.71)+rim,
   y+((c>0?top:low)-y)*belly*d+sideFold*(.024*cos(5*a)+rim),
   v*wide*d*(1-.151*c)+.019*sideFold*sin(a))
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
  p.x+=.023*r*(.78+.17*cos(13*a)+.05*sin(37*a));p.y+=.014*r*cos(a)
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
   const l=(.027+.067*noise(seed+3)+(i%4===1?.041:0))*size
   const w=(.0031+.004*noise(seed))*(.62+.38*size)
   const dir=jaw?-.64:.21,drift=-p.z*.43+.072*sin(seed*77)
   const row=(q,r)=>[p.x+l*q*(dir+.36-.71*q),p.y+sign*l*q,p.z+l*q*drift,w*r]
   sweep([row(-.034,.67),row(.08,1),row(.51,.61),row(1,.021)],tooth,jaw?5:3,5,2)
  }
 }
 for(const side of [-1,1]){
  // The cornea sits in a narrow hollow immediately behind the upper jaw.
  const c=flank(2.58,.626*side)
  const lens=(x,y,z,w,h,d,color,tag)=>{
   const g=oval(0,0,0,w,h,d,color,tag,-.37,22)
   g.rotateX(-side*.59).rotateY(side*.5).translate(c.x+x,c.y+y,c.z+side*z)
  }
  lens(0,0,0,.044,.034,.021,rim,0)
  lens(.007,.007,.011,.026,.022,.017,[.245,.207,.138],4)
  lens(.01,.01,.015,.023,.021,.018,[.021,.025,.025],4)
  const hood=[]
  for(let j=0;j<=9;j++){
   const a=j/9*PI
   hood.push([c.x+.046*cos(a),c.y+.025*sin(a)-.017*cos(a)+.004,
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
  fin(10,u=>[V(-.149-.032*u,-.047-.093*u,d*(.309-.022*u)),
   V(-.449+.164*u-.04*sin(PI*u)+.009*cos(23*u),-.112-.207*u,d*(.321+.064*sin(2.73*u)))],7)
 }
 fin(9,u=>[V(-.611,.102-.072*u,0),V(-.807-.076*sin(u*PI)+.016*sin(14*u)+.006*cos(35*u),.181-.273*u+.013*sin(6*u),0)],6)
 fin(12,u=>[V(-.32-.276*u,.218-.156*u,0),V(-.38-.31*u,.258-.103*u+.084*sin(PI*u),0)],6)
 fin(6,u=>[V(-.432-.162*u,-.081+.136*u,0),V(-.477-.188*u,-.136+.106*u-.022*sin(PI*u),0)],6)
 // Tapered illicium, fleshy terminal bulb and split luminous tip.
 sweep([[.159,.304,0,.022],[.196,.396,0,.014],[.246,.51,0,.009],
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
 float hinge=smoothstep(.08,.431,p.x)*(U.x==5.?1.:1.-smoothstep(-.034,.047,p.y));
 float close=.48+.52*beat;
 p.y+=.047*hinge*close;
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
 float part=floor(U.x+.5);
 vec2 p=vec2(L.x-.26*L.z,L.y+.42*L.z);
 vec2 q=p*vec2(.87,-1.12)+vec2(.55,.59);
 vec3 hide=habitatTex(vec2(0.),q);
 vec3 grain=habitatTex(vec2(0.),vec2(-.28,.49)+mat2(2.12,1.1,-1.1,2.12)*p);
 float ridge=valueOf(hide);
 float detail=valueOf(grain);
 float chin=smoothstep(.075,.33,-L.y);
 float crease=sin(134.*L.x+50.*L.y+ridge*12.)*chin;
 vec3 Nw=microNormal(P,norm,(.0054*ridge+.0018*detail+.00014*crease)*(part<1.5?1.:.12));
 vec3 key=normalize(vec3(-.63,.86,.26));
 vec3 bulb=vec3(.527+.027*sin(.774*t),.552+.017*cos(1.29*t),.007+.072*sin(1.46*t))-L;
 float glow=(.88+.12*cos(t*2.5))/(.056+dot(bulb,bulb));
 vec3 tint=vec3(.19,.836,.85)*glow;
 float side=sat(dot(Nw,key));
 float edge=pow(sat(1.+dot(rd,Nw)),2.8);
 float shine=sat(dot(reflect(rd,Nw),key));
 vec3 albedo=(hide*.68+grain*.32)*vec3(.74,.84,.91);
 albedo=mix(albedo,B,.14)+vec3(.029,.012,.007)*chin;
 float socket=1.-smoothstep(.01,.067,length((vec3(L.xy,abs(L.z))-vec3(.234,.158,.184))));
 float fill=sat(dot(Nw,vec3(.874,.403,.256)));
 vec3 illumination=vec3(.235,.302,.334)+vec3(.68,.955,1.054)*side+vec3(.412,.379,.32)*fill;
 col=albedo*illumination*(.68+.92*ridge+.31*detail+.057*crease)*(1.-.57*socket);
 col+=vec3(.16,.41,.488)*edge*(.08+.6*side);
 col+=vec3(.58,.805,.818)*(.147*pow(shine,12.)+.31*pow(shine,77.))*(.33+.72*detail);
 col+=tint*(.006+.063*fill+.053*pow(sat(dot(reflect(rd,Nw),normalize(vec3(.68,.72,.48)))),13.));
 if(part==1.){
  col=col*.74+vec3(.089,.047,.038)*(.29+fill+.5*ridge);
 }else if(part==2.){
  col=vec3(.14,.039,.03)*(.22+1.4*ridge)*(.14+.75*smoothstep(.08,.5,L.x));
 }else if(part==3.||part==5.){
  float root=smoothstep(.04,.39,L.x);
  col=B*(.31+.63*fill+.19*edge+.41*detail)*(.49+.53*root)+.086*tint;
 }else if(part==4.){
  float glint=sat(dot(reflect(rd,norm),normalize(vec3(.367,.766,.53))));
  col=B*(.32+.74*fill)+vec3(.53,.85,.92)*(.27*pow(glint,12.)+.84*pow(glint,64.)+.071*edge);
 }else if(part==6.||part==7.){
  col=mix(col,B,.32)*(.49+.38*fill+.82*detail)+vec3(.008,.036,.047)*side;
 }else if(part==8.)col=B*(.185+.61*side)+.035*tint;
 else if(part==9.)col=B*(1.25+.14*sin(2.5*t));
 col=mix(col,vec3(.003,.082,.123),smoothstep(2.1,10.,d));
 col*=vec3(1.)+vec3(1.39,.74,.24)*mood.y;
`
