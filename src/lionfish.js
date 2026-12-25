import {anatomy,section} from './anatomy.js'
import {shapes} from './marine-forms.js'

const {sin,cos,PI,abs,max}=Math
const ochre=[.531,.207,.087],ivory=[.895,.776,.621],wine=[.214,.046,.031]
const face=[
 [.252,-.019,.005,.008],[.247,-.022,.014,.039],[.224,-.023,.039,.057],
 [.199,-.014,.054,.066],[.172,.003,.077,.078],[.141,.012,.09,.088],
 [.094,.014,.112,.093],[.061,.015,.118,.097],[.045,.014,.113,.086],
 [.018,.012,.124,.089],[-.069,.019,.101,.069],[-.144,.016,.056,.037],
 [-.191,.014,.025,.019],[-.244,.017,.018,.004],[-.253,.017,.002,.001]
]

export function lionfish(k){
 const {V,grid,add}=k,{surface,sweep}=anatomy(k),{oval}=shapes(k)
 // The cheek broadens into the operculum and steps in at the gill.
 function flank(u,a){
  const [x,y,h,w]=section(face,u)
  const s=sin(a),c=cos(a),gill=Math.exp(-((u-.485)**2)*1180)
  const lip=.009*max(0,-c)**4*max(0,1-u*6)
  return V(x-.028*gill*s**4+lip,y+h*c+.003*sin(4*a)*sin(17*u),w*s*(1-.084*c))
 }
 surface(70,44,flank,ochre,1)
 for(const side of [-1,1]){
  const row=(x,y,z,r)=>[x,y,z*side,r]
  const tread=(u,a,r)=>[...flank(u,a*side),r]
  sweep([row(.25,-.02,0,.0033),row(.242,-.023,.048,.0038),row(.213,-.03,.063,.003),
   row(.183,-.041,.065,.0002)],wine,2,7,4)
  sweep([row(.253,-.025,0,.006),row(.242,-.034,.043,.008),
   row(.209,-.044,.052,.006),row(.187,-.047,.047,.001)],ivory,1)
  sweep([tread(.48,.91,.002),tread(.484,1.44,.005),tread(.477,1.92,.004),tread(.46,2.34,.0005)],wine,2)
  for(let j=0;j<4;j++){
   const a=1.09+j*.28,p=flank(.46,a*side)
   sweep([[...p,.007],row(p.x-.026,p.y-.013,.102,.004),row(p.x-.044,p.y-.027,.108,.0001)],ochre,1,6)
  }
  oval(.163,.046,.069*side,.024,.022,.01,wine,2,0,19)
  oval(.165,.047,.075*side,.016,.016,.008,[.361,.254,.124],5,0,21)
  oval(.166,.047,.078*side,.01,.011,.008,[.009,.016,.014],5,0,21)
  sweep([row(.193,.034,.043,.005),row(.176,.064,.052,.006),row(.145,.071,.061,.007),
   row(.113,.063,.061,.003)],ochre,1,8)
  // Fringed supraocular tentacle and two smaller chin barbels.
  sweep([row(.163,.064,.059,.007),row(.158,.091,.07,.004),
   row(.146,.118,.078,.006),row(.15,.137,.08,.0003)],ochre,1)
  for(let j=0;j<5;j++){
   const dy=j*.007
   sweep([row(.151,.098+dy,.074,.002),row(.135,.102+dy,.081,.002),
    row(.123-.007*sin(j),.107+dy,.084,.0001)],ochre,1,5)
  }
  for(let j=0;j<2;j++){
   const z=.019+.019*j
   sweep([row(.221,-.047,z,.005),row(.228,-.068,z+.005,.0026),
    row(.227,-.087,z+.013,.004),row(.234,-.108+.02*j,z+.016,.0003)],ivory,1,7)
  }
 }

 // Ray endpoints define the fan. Webbing recedes between the longer
 // spines and follows the same deformation in the vertex shader.
 function fin(rays,root,tip,tag,thickness,web){
  const along=(u,v)=>{
   const p=root(u).lerp(tip(u),v)
   p.x-=.012*sin(PI*v)
   p.y+=.013*sin(PI*v)*cos(PI*u)
   return p
  }
  const width=6*rays
  add(grid(width,10,(u,v)=>along(u,v*web(u)*(1-.087*sin(PI*rays*u)**2))),
   (x,y,z,i)=>[(i%(width+1))/width,Math.floor(i/(width+1))*.1,0],tag)
  for(let i=0;i<=rays;i++){
   const u=i/rays
   sweep([0,.25,.65,.89,1].map(v=>[...along(u,v),thickness*(1-.966*v)]),ivory,tag+1,5,2)
  }
 }
 for(const side of [-1,1]){
  fin(13,u=>V(.082-.043*u,-.012-.046*u,.08*side),
   u=>V(.108-.381*u-.039*sin(4*u),-.196-.028*sin(6*u)+.179*u,
    side*(.198+.137*sin(3.38*u)+.012*cos(26*u))),6,.0044,u=>.763+.195*u)
  fin(5,u=>V(.065-.041*u,-.063,.042*side),
   u=>V(.004-.109*u,-.182+.014*cos(u*4),(.065+.038*sin(PI*u))*side),8,.003,()=>.94)
 }
 fin(11,u=>V(-.208,.038-.047*u,0),
  u=>V(-.309-.059*sin(u*PI),.111-.184*u,.009*sin(PI*u)),8,.0031,()=>.985)
 fin(7,u=>V(-.082-.122*u,-.066+.07*u,0),
  u=>V(-.156-.093*u,-.127+.076*u-.018*sin(PI*u),0),8,.0029,()=>.963)
 fin(12,u=>V(.131-.306*u,.092-.073*u+.052*sin(PI*u),0),
  u=>V(.137-.391*u-.064*sin(u*PI),.215+.116*sin(PI*u*1.27)-.059*u+.013*sin(25*u),.012*sin(18*u)),10,.0048,
  u=>.324+.584*u*u)
}

export const pigment=`
 float id=floor(U.x+.5);
 vec2 q=L.xy+abs(L.z)*vec2(.23,.43);
 float skin=fb(q*88.);
 vec3 mark=habitatTex(vec2(1.,0.),q*vec2(2.3,-3.5)+.51);
 float fleck=valueOf(mark);
 vec3 Nw=microNormal(P,norm,.00093*fleck+.00045*skin);
 float edge=pow(sat(1.+dot(rd,Nw)),2.);
 float shade=sat(dot(Nw,normalize(vec3(-.42,.75,.63))));
 float dark=smoothstep(.28,.76,skin);
 vec3 red=mix(vec3(.212,.047,.037),vec3(.71,.311,.134),dark);
 vec3 pale=mix(vec3(.591,.415,.284),mark*1.17,.37+.51*skin);
 if(id==1.||id==11.){
  float face=smoothstep(.063,.197,L.x);
  float f=105.*L.x+(.47-face)*84.*L.y+1.34*sin(36.*L.x+16.*L.y)+1.7*skin+.83*fleck;
  float band=sin(f)+.25*sin(f*3.)+.18*sin(181.*L.x+2.*skin);
  float white=smoothstep(.339,.596,band);
  float line=smoothstep(.85,.965,cos(2.*f+.63))*(1.-white);
  col=mix(red,pale,white+.73*line);
  col*=.72+.31*skin+.29*fleck;
 }else if(id>=6.){
  float dots=length(fract(vec2(B.x*12.,B.y*9.+.37*sin(B.x*21.)))-.5);
  float ink=1.-smoothstep(.121,.215,dots);
  float band=smoothstep(-.19,.67,sin(length(L)*125.+2.*skin));
  if(id==6.||id==8.||id==10.){
   float pigment=id==6.?(.29+.45*band):id==8.?.22:.93;
   col=mix(pale,red,pigment);
   col=mix(col,vec3(.094,.04,.031),ink*.98);
   col*=.54+.19*skin+.39*fleck;
  }else col=mix(red,pale,band)*(.72+.48*skin);
 }
 col*=vec3(.377,.479,.553)+.31*top+.61*shade+.14*caustic(P,2.6);
 col+=vec3(.22,.34,.39)*edge*.42;
 col*=1.+wideView(d)*vec3(.09,.116,.141);
 if(id==5.){
  float lamp=sat(dot(reflect(rd,norm),normalize(vec3(.39,.836,.291))));
  col=B*(.43+.63*skin)+vec3(.53,.81,.886)*(.47*pow(lamp,37.)+.13*edge);
 }
 col=mix(col,vec3(.014,.221,.314),smoothstep(7.,29.,d)*.56);
`
export const motion=`
 float flex=smoothstep(.037,.358,-p.x);
 p.z+=.044*sin(3.2*t+10.*p.x)*flex;
 if(U.x==6.||U.x==7.){
  float swing=2.21*t+6.*p.x+.53*sign(p.z);
  float span=smoothstep(.084,.36,abs(p.z));
  p.y+=.043*span*sin(swing);
  p.z-=.031*span*sign(p.z)*cos(swing);
 }
`
