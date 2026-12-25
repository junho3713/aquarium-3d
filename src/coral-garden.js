import * as T from 'three'

const {PI,sin,cos,abs,hypot,pow,max,min,exp}=Math
const tau=2*PI

// The stone, fluted valves, mantles and soft colonies share a single
// material. Mantle coordinates are intrinsic to the animal, so its spots
// follow the ridges around the shell even as the folds breathe.
const skin=`
 float kind=floor(U.x+.5);
 vec2 plane=L.xz+L.y*vec2(.471,.752);
 float grain=n(plane*288.);
 float mottling=fb(plane*12.7);
 float rim=pow(sat(1.+dot(rd,norm)),2.8);
 float shadow=passingShade(P);
 float ca=caustic(P,1.83)*(1.-.91*shadow);
 float glint=pow(sat(dot(reflect(rd,norm),sun)),16.);
 float pool=(.853+.401*ca)*(.78+.407*mottling);
 float depth=.574+.426*smoothstep(-1.55,1.927,P.y);
 if(kind==0.){
  vec3 limestone=habitatTex(vec2(1.),plane*.736+.068*mottling);
  float sponge=fb(plane*3.18+.429*mottling);
  float pore=fb(plane*72.2+.7*sponge);
  vec3 relief=microNormal(P,norm,.009*valueOf(limestone)+.0038*pore);
  float lit=sat(dot(relief,sun)),cap=sat(relief.y);
  vec3 moss=mix(vec3(.14,.295,.164),vec3(.287,.147,.216),smoothstep(.36,.758,sponge));
  vec3 base=mix(B,moss,.673*smoothstep(.44,.714,sponge+.17*cap));
  col=base*(.57+1.36*limestone)*(.384+.41*lit+.43*cap+.211*grain);
  col*=pool*U.y*(.686+.746*pore);
  col+=vec3(.091,.168,.147)*smoothstep(.673,.89,pore)*cap;
 }else if(kind==1.){
  // Successive pale growing edges, with fine coral cups between ridges.
  float r=U.y;
  float ring=sin(117.*r+.89*sin(25.*r)+.93*mottling);
  float lip=smoothstep(.867,.99,r);
  float cup=smoothstep(.63,.911,n(338.*plane));
  col=B*(.66+.23*grain+.078*ring+.193*cup)*(.568+.354*top+.22*facing);
  col+=vec3(.358,.221,.129)*lip+vec3(.133,.104,.084)*cup;
  col*=pool*(.716+.404*r)+.16;
 }else if(kind==2.){
  float ridge=.5+.5*cos(31.416*B.x+.181);
  float stria=sin(142.*B.y+1.67*mottling+.22*ridge);
  vec3 umber=mix(vec3(.257,.15,.117),vec3(.854,.724,.49),.29+.42*ridge+.184*B.y);
  umber=mix(umber,vec3(.322,.142,.113),.374*smoothstep(.53,.79,mottling));
  col=umber*(.702+.241*grain+.086*stria)*(.536+.352*top+.358*facing)*pool;
  col+=vec3(.175,.156,.095)*smoothstep(.851,.984,B.y);
 }else if(kind==3.){
  vec2 uv=B.xy;
  float pigment=fb(uv*vec2(37.,6.4));
  vec2 cell=vec2(uv.x*28.,uv.y*6.3)+.49*vec2(pigment,mottling);
  float band=.52+.48*sin(uv.x*71.+uv.y*7.+5.115*mottling);
  float irid=.46+.137*sin(111.*uv.x+.783*uv.y)+.136*band+.115*rim+.338*(pigment-.38);
  vec3 base=mix(vec3(.014,.097,.336),vec3(.033,.311,.28),B.z);
  vec3 sheen=mix(vec3(.093,.471,1.029),vec3(.063,.824,.655),B.z);
  vec3 flesh=mix(base,sheen,smoothstep(.422,.986,irid));
  vec2 eye=fract(cell)-.5+.38*(ns(floor(cell)).xy-.5);
  float disk=length(eye);
  float aa=clamp(fwidth(disk),.018,.286);
  float spot=.093+.13*n(floor(cell));
  float present=smoothstep(.25,.57,n(floor(cell)*1.41)+.2*abs(uv.y));
  float pearl=(1.-smoothstep(spot-aa,spot+aa,disk))*present;
  float iris=(1.-smoothstep(.047-aa,.087+aa,disk))*present;
  flesh=mix(flesh,vec3(.284,.871,1.),.79*pearl);
  flesh=mix(flesh,vec3(.016,.093,.159),iris);
  float aperture=min(length((uv-vec2(.341,.076))*vec2(1.,.23)),
                     length((uv-vec2(.691,-.082))*vec2(1.24,.33)));
  float ring=1.-smoothstep(.036,.063,aperture);
  flesh=mix(flesh,vec3(.319,.811,.772),ring);
  flesh=mix(flesh,vec3(.007,.021,.056),1.-smoothstep(.024,.043,aperture));
  float lines=.5+.5*sin(357.*uv.x+8.6*pigment+uv.y*6.21);
  float crease=smoothstep(.015,.227,abs(uv.y));
  col=flesh*(.51+.19*grain+.21*top+.135*ca+.14*lines+.16*crease)+vec3(.162,.347,.383)*(glint+.314*rim);
 }else{
  float polyp=pow(.5+.5*sin(47.*U.y+grain*2.),4.);
  col=B*(.739+.29*grain+.25*top+.216*facing)*pool;
  col+=vec3(.263,.163,.079)*(rim+.31*polyp+.55*U.y*U.y);
 }
 if(kind!=3.)col*=vec3(.974,.984,.98);
 if(kind==1.)col*=.873;
 col=bounceLight(col,norm,rd)*depth*(1.-.319*shadow);
 col=mist(col,rd,d)+rays(rd,d);
`
const tide=`
 // Reserve two ID colours just below the instanced shoal range. Only the
 // shell and mantle triangles are pickable in this shared reef batch.
 if(U.x>1.5&&U.x<3.5)objectKey=4094.+step(.5,U.y);
 if(U.x>3.5){
  float phase=.93*t+2.16*p.x+3.39*p.z+4.24*p.y;
  float reach=U.y*U.y;
  p.z+=.017*reach*(sin(phase)+.34*cos(phase*1.72));
  p.x+=.008*reach*cos(.83*phase);
  norm.y-=.091*reach*cos(phase)*norm.z;
 }else if(U.x>2.5){
  p.y+=.0047*(1.-abs(B.y))*sin(1.43*t+B.x*3.1+4.*B.z);
 }
`

// Local x runs with the walking direction and local z points away from
// the glass. Tip the mantle towards the viewing tube to expose both lobes.
function clam(k,x,y,z,size,angle,colour){
 const {grid,add,V}=k
 const c=cos(angle),s=sin(angle)
 function pos(a,b,h){
  const across=b*.799-h*.602,up=b*.602+h*.799
  return V(x+size*(a*c-across*s),y+size*up,z+size*(a*s+across*c))
 }
 const half=u=>.261*pow(max(0,sin(PI*u)),.59)
 const fold=u=>cos(5*tau*u+.181)+.149*sin(13*tau*u)
 const lip=u=>.136+.099*sin(PI*u)+.061*fold(u)
 for(const side of [-1,1]){
  add(grid(54,10,(u,v)=>{
   const span=half(u)*(1+.096*fold(u))
   const b=side*span*(pow(v,.728)+.144*sin(PI*v)+.061*sin(5*PI*v)*v)
   return pos((u-.5)*(.653+.382*v),b,-.21+(.21+lip(u))*v)
  }),(_x,_y,_z,i)=>[(i%55)/54,Math.floor(i/55)/10,0],2,colour)
 }
 add(grid(56,16,(u,v)=>{
  const q=v*2-1,r=half(u)
  const b=q*r*1.052*(1+.091*fold(u))
  const h=lip(u)+.017+.041*sin(PI*v)-.044*exp(-q*q*24.)+.011*cos(12.*PI*u+5.*v)
  return pos((u-.5)*1.035,b,h)
 }),(_x,_y,_z,i)=>[(i%57)/56,Math.floor(i/57)/8-1,colour],3,colour)
}

// A feather star's two rows of pinnules follow the same articulated
// axis and current as the long, uncurling arm to which they attach.
function feather(k,x,y,z,s,colour){
 const {grid,add,V,roll,tint}=k
 for(let i=0;i<12;i++){
  const a=tau*i/12,reach=roll(.746,1.11)
  const curl=roll(1.4,2.8),phase=roll(0,tau)
  function stem(v,offset){
   const b=a+.344*v+.132*sin(4*v+phase)
   const r=s*reach*(.108+.94*sin(v*curl*.59))
   return V(x+r*cos(b)-offset*sin(b),y+s*(.872*v+.116*sin(6*v+phase)*v),z+r*sin(b)+offset*cos(b))
  }
  add(grid(2,12,(u,v)=>stem(v,s*.037*(2*u-1)*(1-.72*v))),colour,4,
   (_x,_y,_z,j)=>Math.floor(j/3)/12)
  for(let j=2;j<=12;j++)for(const dir of [-1,1]){
   const root=j/13,tone=tint(colour,j%3?.817:1.179)
   const length=s*(.169+.054*sin(j*.73))*(1-.41*root)
   add(grid(1,2,(u,v)=>stem(root+.065*v+.021*(u-.5)*(1-v),dir*length*v)),tone,4,
    (_x,_y,_z,index)=>root+.065*Math.floor(index/2)/2)
  }
 }
}

function cups(k,x,y,z,size,colour){
 const {grid,add,V,roll,tint}=k
 for(let i=0;i<13;i++){
  const a=2.4*i,r=.823*Math.sqrt(i/13)
  const X=x+size*r*cos(a),Z=z+size*r*sin(a)
  const h=size*roll(.438,.775),w=size*roll(.169,.236)
  add(grid(7,3,(u,v)=>{
   const m=w*(.674+.281*sin(5*v))
   return V(X+cos(tau*u)*m,y+h*v,Z+sin(tau*u)*m)
  }),tint(colour,.652),5,(_x,_y,_z,j)=>Math.floor(j/8)/6)
  add(grid(24,3,(u,v)=>{
   const t=tau*u
   const lobes=pow(.5+.5*cos(8*t),.732)
   const R=w*v*(.761+lobes*.697)
   return V(X+R*cos(t),y+h+w*(.53*v+.66*v**3*lobes),Z+R*sin(t))
  }),(_x,_y,_z,j)=>j<25?[.166,.09,.118]:colour,5,(_x,_y,_z,j)=>.5+Math.floor(j/25)/6)
 }
}

function plates(k,x,y,z,size,colour){
 const {add,grid,V,roll,tint}=k
 // Connect every tier to one calcified stalk buried in the outcrop.
 add(grid(5,6,(u,v)=>{
  const r=size*(.203-.184*v)
  return V(x+r*cos(tau*u),y+size*(.937*v-.322),z+.311*(1-v)**3+r*sin(tau*u))
 }),tint(colour,.617),1,.39)
 for(let j=0;j<4;j++){
  const phase=roll(0,tau),width=size*(1-.127*j)
  add(grid(25,4,(u,v)=>{
   const a=tau*u
   const r=v*width*(.983+.124*sin(4*a+phase)+.096*cos(9*a+phase))
   const lip=.267*v+.148*sin(a+phase)+.043*sin(8*a)+.047*cos(13*a+phase)
   return V(x+r*cos(a),y+.197*j*size+r*lip,z+.837*r*sin(a))
  }),tint(colour,roll(.722,1.108)),1,(_x,_y,_z,i)=>Math.floor(i/26)/4)
 }
}

// Taper by wave-cut strata rather than stretching a single boulder.
// The broad lower apron is already flared at the visible sand bed.
function rockwork(k,bottom){
 const {grid,add,V,blob,tint,roll}=k
 const limestone=[.397,.35,.289],oxide=[.336,.276,.294]
 add(grid(36,38,(u,v)=>{
  const a=u*tau,h=bottom+v*(-.312-bottom)
  const foot=min(1,max(0,-h*.288)),top=max(0,h+1.291)
  const f=.809+.156*cos(3*a+2*h)+.132*sin(5*a+3.5*h)+.078*sin(11*a+.81*h)
  const r=f*(1-.773*pow(top,4))
  return V((.973+.579*foot)*r*cos(a)+.118*sin(3*h),h,.312+.192*foot+(.383+.261*foot)*r*sin(a))
 }),limestone,0,(x,y,z)=>.782+.12*cos(8*x+4*z-11*y))
 // The high bridge touches the existing nest while two sloping shoulders
 // carry the clams. Larger buttresses anchor the foot among the rubble.
 const rock=(x,y,z,w,h,l,detail=2)=>blob(x,y,z,w,h,l,tint(roll(0,1)<.33?oxide:limestone,roll(.71,1.216)),0,detail)
 rock(.014,-.613,.155,.543,.362,.429,3)
 rock(-.859,-.91,.387,.394,.437,.446,3)
 rock(.862,-.82,.39,.396,.434,.516,3)
 rock(.134,-.911,.758,.746,.549,.462,3)
 rock(-.718,-1.468,.194,.476,.751,.417,3)
 rock(.95,-1.543,.22,.451,.783,.397,3)
 for(let i=0;i<14;i++){
  const a=i*2.41
  rock(.89*cos(a),-1.312-.176*i,.39+.525*sin(a),roll(.438,.636),roll(.572,.95),roll(.42,.646))
 }
 for(let j=0;j<32;j++){
  const a=j*2.4,r=roll(.84,1.21)
  rock(r*cos(a),roll(-3.85,-3.1),.498+.559*sin(a),.244,roll(.135,.61),.217,1)
 }
 for(let j=0;j<34;j++){
  const a=j*2.4,r=roll(.092,.239)
  rock(.96*cos(a),roll(-2.82,-.739),.371+.524*sin(a),r,.963*r,.82*r,1)
 }
 // Compact support spurs beneath the two lateral tufts.
 rock(-.617,-.679,.739,.268,.244,.224)
 rock(.617,-.684,.691,.237,.255,.224)
 rock(-.133,-1.337,.011,.424,.379,.212)
}

export function coralGarden({k,material,center,side}){
 rockwork(k,-4.834-center.y)
 const russet=[.89,.23,.084],mustard=[.917,.57,.154],lilac=[.722,.294,.51]
 const salmon=[.924,.369,.228],vermilion=[.779,.152,.141]
 for(const [x,y,z,s,c] of [
  [-.884,-.824,-.084,.297,salmon],[-1.253,-1.212,.208,.304,russet],
  [.99,-.854,-.093,.36,mustard],[1.227,-1.396,.059,.349,vermilion],
  [-.14,-1.345,-.115,.334,lilac],[.572,-1.52,-.094,.339,russet],
  [-1.194,-1.919,.034,.386,mustard],[.974,-2.042,-.112,.39,lilac],
  [.048,-2.38,-.115,.413,salmon],[-.966,-2.551,-.081,.381,vermilion]
 ])plates(k,x,y,z,s,c)
 clam(k,-.849,-.51,.37,.71,-1.09,.048)
 clam(k,.946,-.477,.279,.508,-.604,.892)
 feather(k,-.642,-.493,.771,.291,mustard)
 feather(k,1.121,-.661,.628,.362,vermilion)
 feather(k,-1.033,-1.577,.242,.251,lilac)
 cups(k,-.221,-.589,.759,.227,salmon)
 cups(k,.627,-.476,.728,.168,mustard)
 cups(k,-1.121,-.818,.188,.169,lilac)
 cups(k,.51,-1.18,.016,.19,vermilion)

 const o=k.flush(null,false,material(skin,tide))
 const g=o.geometry,p=g.attributes.position
 const R=50,r=hypot(R-center.x,center.z)
 const inward=k.V((R-center.x)/r,0,-center.z/r)
 const along=k.V(inward.z,0,-inward.x)
 const basis=new T.Matrix4().makeBasis(along,k.V(0,1,0),inward.multiplyScalar(side))
 // Compress outliers smoothly against the acrylic clearance, including
 // the full excursion of the soft parts. Keep the host above the collar.
 function shoulder(v,high,pad){
  return v<high-pad?v:high-pad*exp((high-pad-v)/pad)
 }
 for(let i=0;i<p.count;i++){
  const x=outward(p.getX(i)),depth=p.getZ(i)
  const z=depth<0?-shoulder(-depth,.177,.081):shoulder(depth,1.198,.14)
  const space=max(0,min(1,(hypot(x,z)-.54)/.449))
  const y=shoulder(p.getY(i),-.29+.453*space,.075)
  p.setXYZ(i,x,y,z)
 }
 function outward(x){return Math.sign(x)*shoulder(abs(x),1.483,.182)}
 g.computeVertexNormals()
 g.applyMatrix4(basis.setPosition(center))
 return o
}
