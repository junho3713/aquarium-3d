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
  vec2 wall=vec2(L.y-.46*L.x,L.z-.37*L.y);
  vec3 limestone=mix(habitatTex(vec2(1.),plane*.736+.068*mottling),
                     habitatTex(vec2(1.),wall*.943),.39);
  float sponge=fb(wall*5.43+.685*mottling);
  float pore=fb(plane*64.2+.7*sponge);
  vec3 relief=microNormal(P,norm,.012*valueOf(limestone)+.0027*pore+.0026*sponge);
  float lit=sat(dot(relief,sun)),cap=sat(relief.y);
  vec3 moss=mix(vec3(.09,.206,.129),vec3(.342,.104,.169),smoothstep(.49,.647,sponge));
  vec3 base=mix(B,moss,.87*smoothstep(.435,.567,sponge+.17*cap+.12*pore));
  col=base*(.464+1.59*limestone)*(.384+.41*lit+.43*cap+.211*grain);
  col+=vec3(.215,.158,.142)*smoothstep(.644,.826,pore)*cap;
  col*=pool*U.y*(.568+.89*pore);
 }else if(kind==1.){
  // Successive pale growing edges, with fine coral cups between ridges.
  float r=U.y;
  float ring=sin(117.*r+.89*sin(25.*r)+2.9*mottling);
  float lip=smoothstep(.897,.99,r);
  float cup=smoothstep(.63,.911,n(183.*plane));
  col=B*(.692+.23*grain+.088*ring+.193*cup)*(.568+.354*top+.22*facing);
  col+=sqrt(B)*(vec3(.397,.378,.291)*lip+.24*cup);
  col*=pool*(.687+.458*r)+.129;
 }else if(kind==2.){
  float ridge=.5+.5*cos(31.416*B.x+.181+.42*sin(13.*B.x));
  float stria=sin(142.*B.y+1.67*mottling+.22*ridge);
  float layer=fb(B.xy*vec2(31.,90.));
  vec3 umber=mix(vec3(.257,.15,.117),vec3(.854,.724,.49),.28+.42*ridge+.184*B.y);
  umber=mix(umber,vec3(.286,.153,.123),.68*smoothstep(.48,.8,mottling+.29*layer));
  vec3 relief=microNormal(P,norm,.0021*stria+.0026*layer+.0019*grain);
  col=umber*(.425+.241*grain+.073*stria+.39*layer)*(.46+.53*sat(dot(relief,sun))+.22*top)*pool;
  col+=vec3(.101,.094,.082)*smoothstep(.804,.984,B.y);
 }else if(kind==3.){
  vec2 uv=B.xy;
  float pigment=fb(uv*vec2(37.,6.4));
  vec2 cell=vec2(uv.x*44.,uv.y*8.6)+.854*vec2(pigment,mottling);
  float band=.52+.48*sin(uv.x*71.+uv.y*7.+7.115*mottling);
  float tracer=fb(uv*vec2(157.,12.)+3.2*vec2(pigment,mottling));
  float irid=.38+.084*sin(111.*uv.x+.783*uv.y)+.131*band+.23*rim+.58*(pigment-.45)+.47*(tracer-.391);
  vec3 base=mix(vec3(.016,.048,.201),vec3(.035,.141,.143),B.z);
  vec3 sheen=mix(vec3(.11,.51,.868),vec3(.075,.721,.556),B.z);
  vec3 flesh=mix(base,sheen,smoothstep(.422,.986,irid));
  vec2 eye=fract(cell)-.5+.38*(ns(floor(cell)).xy-.5);
  float disk=length(eye);
  float aa=clamp(fwidth(disk),.018,.286);
  float spot=.093+.13*n(floor(cell));
  float present=smoothstep(.32,.66,n(floor(cell)*1.41)+.2*abs(uv.y));
  float pearl=(1.-smoothstep(spot-aa,spot+aa,disk))*present;
  float iris=(1.-smoothstep(.047-aa,.087+aa,disk))*present;
  flesh=mix(flesh,vec3(.214,.729,.845),.61*pearl);
  flesh=mix(flesh,vec3(.016,.093,.159),iris);
  // A bead-like row of dark pinhole eyes follows the scalloped rim.
  float fringe=abs(uv.y)+.044*sin(48.*uv.x+.7*band)+.018*mottling;
  vec2 beads=vec2(uv.x*71.+.245*tracer,(fringe-.883)*14.);
  float bead=length(vec2(fract(beads.x)-.5,beads.y));
  flesh*=.46+.54*smoothstep(.005,.108,abs(fringe-.88));
  flesh+=vec3(.096,.266,.25)*(1.-smoothstep(.045,.103,abs(fringe-.866)));
  flesh=mix(flesh,vec3(.007,.025,.056),1.-smoothstep(.128,.24+aa,bead));
  float aperture=min(length((uv-vec2(.341,.076))*vec2(1.,.23)),
                     length((uv-vec2(.691,-.082))*vec2(1.24,.33)));
  float ring=1.-smoothstep(.034,.056,aperture);
  flesh=mix(flesh,vec3(.134,.51,.556),ring);
  flesh=mix(flesh,vec3(.007,.021,.056),1.-smoothstep(.024,.043,aperture));
  float lines=.5+.5*sin(357.*uv.x+8.6*pigment+uv.y*6.21);
  float crease=smoothstep(.015,.227,abs(uv.y));
  col=flesh*(.396+.17*grain+.21*top+.162*ca+.121*lines+.14*crease+.22*tracer);
  col+=vec3(.162,.347,.383)*(.41*glint+.245*rim);
 }else if(kind==6.){
  // Pale, newly grown tips over densely pitted branches.
  float pit=n(plane*231.);
  float bud=smoothstep(.716,.986,U.y+.115*(mottling-.5));
  vec3 tissue=B+sqrt(B)*vec3(.255,.365,.572)*bud;
  vec3 relief=microNormal(P,norm,.0017*pit+.002*mottling);
  col=tissue*(.457+.369*sat(dot(relief,sun))+.365*facing+.218*top);
  col*=pool*(.614+.527*pit+.198*grain);
 }else if(kind==7.){
  // Paired quarter-circles meet the adjoining valleys tangentially.
  // The intrinsic coordinates avoid a texture seam on the dome.
  vec2 cell=7.23*B.xy/(1.+.43*B.z);
  cell+=.183*sin(1.34*cell.yx+.69*cos(cell))+.111*(mottling-.5);
  vec2 sub=fract(cell);
  if(n(floor(cell))>.5)sub.x=1.-sub.x;
  vec2 bend=sub.x+sub.y<1.?sub:1.-sub;
  float r=length(bend),valley=abs(r-.5);
  float ridge=smoothstep(.037,.259,valley);
  float septa=cos(52.*atan(bend.y,bend.x+.0001))*(1.-smoothstep(.033,.14,fwidth(r)));
  vec3 relief=microNormal(P,norm,.0067*ridge+.00057*septa+.00047*grain);
  vec3 tissue=mix(vec3(.046,.179,.132),vec3(.639,.658,.301),ridge);
  tissue+=vec3(.133,.211,.072)*(1.-smoothstep(.023,.072,valley));
  col=tissue*(.791+.129*septa+.201*grain)*(.392+.521*sat(dot(relief,sun))+.317*facing+.11*top);
  col*=pool*U.y;
 }else if(kind==8.){
  col=B*U.y*pool*(.549+.327*top+.218*facing+.191*grain);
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
 if(U.x>3.5&&U.x<5.5){
  float phase=.93*t+2.16*p.x+3.39*p.z+4.24*p.y;
  float reach=U.y*U.y;
  p.z+=.017*reach*(sin(phase)+.34*cos(phase*1.72));
  p.x+=.008*reach*cos(.83*phase);
  norm.y-=.091*reach*cos(phase)*norm.z;
 }else if(U.x>2.5&&U.x<3.5){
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
 const half=u=>.265*pow(max(0,sin(PI*u)),.65)
 const fold=u=>cos(5*tau*u+.181+.42*sin(13*u)+.349*colour)+.137*sin(13*tau*u)
 const lip=u=>.121+.125*sin(PI*u)+.048*fold(u)
 for(const side of [-1,1]){
  add(grid(76,11,(u,v)=>{
   const span=half(u)*(1+.172*fold(u))
   const b=side*span*(pow(v,.728)+.127*sin(PI*v)+.058*sin(5*PI*v)*v)
   return pos((u-.5)*(.653+.382*v),b,-.21+(.21+lip(u))*v)
  }),(_x,_y,_z,i)=>[(i%77)/76,Math.floor(i/77)/11,0],2,colour)
 }
 add(grid(84,24,(u,v)=>{
  const q=v*2-1,r=half(u)
  const b=q*r*(1.12+.164*fold(u)+.051*sin(17*tau*u+q)-.14*pow(q,12))
  const siphon=hypot((u-.341)*1.07,(q-.076)*.25),slit=hypot((u-.691)*1.19,(q+.082)*.32)
  const d=min(siphon,slit)
  const curl=.017*exp(-((d-.047)**2)/.00033)-.026*exp(-d*d/.00081)
  const h=lip(u)+.031+.052*sin(PI*v)-.051*exp(-q*q*29.)+.017*cos(12.*PI*u+5.*v)+curl-.042*pow(q,12)
  return pos((u-.5)*1.035,b,h)
 }),(_x,_y,_z,i)=>[(i%85)/84,Math.floor(i/85)/12-1,colour],3,colour)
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

// A continuous scroll has an encrusting base, folded upper surface and
// exposed porous underside. Roll the growth edge back under the lip.
function scroll(k,x,y,z,size,colour){
 const {add,grid,V,roll,tint}=k
 const phase=roll(0,tau),turns=roll(1.317,1.836),segments=y< -1?43:64
 const section=[[.041,.018],[.43,.021],[.773,.024],[.947,.019],[1,0],
  [.967,-.021],[.696,-.044],[.369,-.063],[.038,-.112]]
 add(grid(9,6,(u,v)=>{
  const r=size*(.223-.164*v)
  return V(x+r*cos(tau*u),y+size*(.978*v-.315),z+.284*(1-v)**3+r*sin(tau*u))
 }),tint(colour,.57),1,.32)
 const row=i=>Math.floor(i/(segments+1))
 add(grid(segments,8,(u,v)=>{
  const [span,h]=section[Math.round(v*8)],a=phase+tau*turns*u
  const join=.067+.933*sin(PI*.5*min(1,16*u,13*(1-u)))
  const width=join*(1-.468*u)*(.98+.105*sin(4*a+phase)+.049*cos(9*a+phase))
  const r=span*width,lip=.23*r+.107*sin(3*a+phase)+.071*cos(7*a)+.297*sin(a)
  return V(x+size*r*cos(a),y+size*(.117+.483*u+lip*r+h),z+size*.516*r*sin(a))
 }),(_x,_y,_z,i)=>tint(colour,row(i)>4?.54:.99),1,(_x,_y,_z,i)=>section[row(i)][0])
}

// The ribs on the living dome run along both sides of a shared valley.
// Project its front hemisphere slightly upwards, towards the walkway.
function brain(k,x,y,z,w,h,d){
 const {add,grid,V}=k
 const face=[]
 add(grid(52,30,(u,v)=>{
  const a=tau*u,b=PI*(v-.5),X=cos(b)*cos(a),Y=sin(b),Z=cos(b)*sin(a)
  face.push([X,.83*Y+.56*Z,.56*Y-.83*Z])
  const r=1+.047*sin(6*X+5*Z)*cos(6*Y-4*Z)+.022*cos(14*Z+4*Y)*sin(13*X)
  return V(x+w*r*X,y+h*r*Y,z+d*r*Z)
 }),(_x,_y,_z,i)=>face[i],7,(_x,Y)=>.747+.24*(Y-y)/h)
}

// Digitate branches thicken into each fork, then round off into short
// axially growing buds. All child axes start inside the parent branch.
function fingers(k,x,y,z,s,colour){
 const {add,grid,V,roll,tint}=k
 function branch(a,b,w,h,shade,tip){
  const axis=b.clone().sub(a),across=axis.clone().cross(V(0,0,1)).normalize()
  const normal=axis.clone().cross(across).normalize(),phase=roll(0,tau)
  const radii=[w,w*.92,.45*w+.61*h,h*.996,h,h*.714,h*.016]
  const levels=[0,.25,.52,.746,.857,.957,1]
  add(grid(9,6,(u,v)=>{
   const j=Math.round(v*6),t=levels[j],m=tau*u
   const r=radii[j]*(1+.075*sin(3*m+phase+4*t)+.068*cos(4*m+phase-7*t))
   return a.clone().addScaledVector(axis,t)
    .addScaledVector(across,r*cos(m)+.137*w*sin(t*PI)*cos(phase))
    .addScaledVector(normal,r*sin(m)+.137*w*sin(t*PI)*sin(phase))
  }),tint(colour,shade),6,(_x,_y,_z,i)=>tip*levels[Math.floor(i/10)])
 }
 const root=V(x,y-.091*s,z+.331*s),joint=V(x-.025*s,y+.334*s,z-.11*s)
 branch(root,joint,.179*s,.139*s,.62,.31)
 for(let i=0;i<8;i++){
  const a=i*2.4,r=s*roll(.284,.665)
  const start=root.clone().lerp(joint,roll(.595,.92))
  const end=joint.clone().add(V(r*cos(a),s*roll(.338,.582),.462*r*sin(a)))
  branch(start,end,.118*s,.059*s,roll(.67,.94),1)
  for(let j=0;j<4;j++){
   const p=start.clone().lerp(end,.296+.158*j),angle=a+j*2.39
   const q=p.clone().add(V(s*(.157*cos(angle)+.119*cos(a)),s*roll(.175,.353),s*.117*sin(angle)))
   branch(p,q,s*.071,s*roll(.038,.059),roll(.79,1.104),1)
  }
 }
}

// Barnacle shells flare out into a ribbed base and fold inward to a dark
// aperture. Place each base on a sampled point of its own limestone ledge.
function barnacle(k,p,along,up,out,size){
 const {grid,add,roll,tint}=k
 const shade=roll(.48,.86),colour=tint([.896,.807,.663],shade)
 const radii=[1.16,.929,.611,.45,.241,.012],heights=[-.884,.351,.938,.975,.564,.619]
 const light=[.52,.77,1,1.092,.242,.151]
 add(grid(12,5,(u,v)=>{
  const j=Math.round(v*5),a=tau*u,r=size*radii[j]*(1+.119*sin(a*3)+.079*cos(a*6))
  const h=size*(heights[j]+.085*sin(2*a))
  return p.clone().addScaledVector(along,r*cos(a)).addScaledVector(up,r*sin(a)).addScaledVector(out,h)
 }),colour,8,(_x,_y,_z,i)=>light[Math.floor(i/13)]*((i%13)%2?.811:1))
}

function limestoneLedge(k,x,y,z,w,h,d,colour,crust=0){
 const {grid,add,V,roll}=k
 const phase=roll(0,tau)
 // Scalloped overhangs and wave-cut notches change height around the
 // circumference, so rock faces meet at different levels across a cleft.
 const strata=[.051,.598,.827,.749,.905,.862,.719,.806,1,.961,.838,.572,.026]
 function at(u,v){
  const a=tau*u,t=v*12,j=min(Math.floor(t),11)
  const f=strata[j]+(strata[j+1]-strata[j])*(t-j)
  const r=f*(.987+.088*cos(3*a+phase+v)+.081*sin(7*a+phase-3*v)+.046*sin(11*a+t))
  const lift=.083*sin(a*3+phase+v)+.055*sin(6*a+phase-v)+.123*cos(a+phase)
  return V(x+w*r*cos(a),y+h*(v*2-1+r*lift),z+d*r*sin(a))
 }
 const g=add(grid(32,12,at),colour,0,(_x,_y,_z,i)=>.638+.321*strata[Math.floor(i/33)])
 const point=i=>V().fromBufferAttribute(g.attributes.position,i)
 for(let i=0;i<crust;i++){
  const u=roll(.626,.884),v=roll(.51,.739)
  for(let j=0;j<6;j++){
   const a=j*2.4,r=.031*Math.sqrt(j)
   const A=32*(u+r*cos(a)/(w*tau)),B=12*(v+r*sin(a)/(h*2))
   const first=Math.floor(A)+33*Math.floor(B),s=A%1,t=B%1
   // Settle each shell on the actual triangular face of the ledge.
   const p=point(first),right=point(first+1),top=point(first+33),corner=point(first+34)
   const along=s>t?right.clone().sub(p):corner.clone().sub(top)
   const rise=s>t?corner.sub(right):top.sub(p)
   p.addScaledVector(along,s).addScaledVector(rise,t)
   const out=rise.cross(along).normalize(),up=along.normalize().clone().cross(out)
   barnacle(k,p,along,up,out,roll(.013,.027))
  }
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
 limestoneLedge(k,.014,-.613,.255,.631,.362,.294,limestone,1)
 limestoneLedge(k,-.859,-.91,.387,.423,.462,.395,oxide,2)
 limestoneLedge(k,.862,-.831,.39,.424,.432,.418,limestone,2)
 limestoneLedge(k,.134,-.911,.758,.746,.549,.462,oxide)
 limestoneLedge(k,-.718,-1.468,.194,.476,.751,.417,limestone)
 limestoneLedge(k,.95,-1.543,.22,.451,.783,.397,oxide)
 limestoneLedge(k,-.445,-.714,.193,.267,.223,.254,limestone)
 limestoneLedge(k,.483,-.726,.161,.291,.212,.241,oxide,1)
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

// Bake a soft skylight shadow into the existing attributes. The grid is
// projected along a slanted ray from above the glass, local to this reef.
// Clam UVs encode their selection IDs and undistorted shell coordinates.
function ledgeShade({position:p,uv,tint}){
 const height=new Float32Array(256*256).fill(-Infinity)
 function pixel(i){
  const y=p.getY(i)
  return Math.round(64+32*(p.getX(i)-.49*y))+256*Math.round(176+32*(p.getZ(i)+.66*y))
 }
 for(let i=0;i<p.count;i++){
  const j=pixel(i)
  height[j]=max(height[j],p.getY(i))
 }
 const disk=[-1,1,256,-256,-255,255,-257,257,-2,2,-512,512]
 for(let i=0;i<p.count;i++){
  const kind=uv.getX(i)
  if(kind===2||kind===3)continue
  const j=pixel(i),y=p.getY(i)+.041
  let covered=0
  for(const offset of disk)covered+=min(1,max(0,(height[j+offset]-y)*17))
  const ao=1-.037*covered
  if(kind===0||kind===7)uv.setY(i,uv.getY(i)*ao)
  else tint.setXYZ(i,tint.getX(i)*ao,tint.getY(i)*ao,tint.getZ(i)*ao)
 }
}

export function coralGarden({k,material,center,side}){
 rockwork(k,-4.834-center.y)
 const russet=[.678,.198,.079],mustard=[.835,.508,.171],lilac=[.581,.219,.417]
 const salmon=[.824,.303,.189],vermilion=[.673,.144,.113]
 brain(k,-.433,-.581,-.011,.213,.176,.149)
 fingers(k,.458,-.728,.038,.369,[.738,.381,.267])
 fingers(k,-1.116,-.984,.052,.233,[.496,.289,.467])
 for(const [x,y,z,s,c] of [
  [-.011,-.797,-.036,.316,salmon],[.133,-.906,-.019,.231,russet],
  [-.868,-.944,.035,.267,russet],[.971,-.859,.047,.341,mustard],
  [-1.193,-1.263,.181,.312,mustard],[1.188,-1.396,.062,.327,vermilion],
  [-.149,-1.371,-.032,.324,lilac],[.572,-1.52,.014,.339,russet],
  [-1.145,-1.919,.034,.372,mustard],[.974,-2.042,.017,.379,lilac],
  [.048,-2.38,.008,.394,salmon],[-.966,-2.551,-.011,.369,vermilion]
 ])scroll(k,x,y,z,s,c)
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
 const g=o.geometry,{position:p,uv}=g.attributes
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
  const x=outward(p.getX(i)),kind=uv.getX(i)
  let depth=p.getZ(i)
  // Recess the foot beneath the scrolling corals, leaving the tips of
  // the calcified stalks embedded and carrying each barnacle with it.
  if((kind===0||kind===8)&&depth<.119){
   depth+=.646*(.119-depth)*max(0,min(1,(-p.getY(i)-.523)/.252))
  }
  const z=depth<0?-shoulder(-depth,.177,.081):shoulder(depth,1.198,.14)
  const space=max(0,min(1,(hypot(x,z)-.54)/.449))
  const y=shoulder(p.getY(i),-.29+.453*space,.075)
  p.setXYZ(i,x,y,z)
 }
 function outward(x){return Math.sign(x)*shoulder(abs(x),1.483,.182)}
 ledgeShade(g.attributes)
 g.computeVertexNormals()
 g.applyMatrix4(basis.setPosition(center))
 return o
}
