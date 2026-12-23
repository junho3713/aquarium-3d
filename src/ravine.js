const {sin,cos,abs,max,min,PI,sqrt}=Math
// Two scoured walls turn around the same fault, each with its own
// ledges. A continuous buried skirt joins the central sand channel.
export function ravine(k){
 const {grid,add,V,blob,pick,roll,rnd,tint,colony,flush}=k
 const slate=[[.163,.231,.278],[.144,.203,.253],[.221,.345,.342],[.16,.244,.225],[.191,.267,.294],[.111,.188,.238]]
 const lip=[[.317,.432,.393],[.197,.295,.253],[.231,.33,.31],[.255,.401,.349]]
 const centre=d=>.78*sin(.397*d-.88)+.048*(d-13)
 function buttress(x,d,base,top,w,z,c,bend=0){
  const phase=roll(0,6.28),spine=roll(.22,.73),slant=roll(-.25,.25)
  const h=top-base
  add(grid(25,22,(u,v)=>{
   const a=u*2*PI,level=base+v*h
   const fold=level*2.8+.47*sin(2*a+phase)+phase
   const crease=1-.138*max(0,cos(fold))**4
   const crown=1-.68*max(0,(v-.79)/.21)**2.2
   const reach=(.73+.36*(1-v)+.12*sin(3*a+phase)+.119*cos(a*6+phase)+.04*sin(11*a+level))*crease*crown
   const r=reach+.045*sin(2*a+level*3+phase)+.021*sin(7*a-level*5)
   const lateral=bend*(v-.3)+.18*sin(v*6.28+phase)
   return V(x+lateral+w*r*cos(a),level+v*(.29*sin(a+phase)+.118*cos(a*4+phase)),-d+slant*v+z*r*sin(a))
  }),c,0,(X,y,Z)=>.42+.66*max(0,(y-base)/h)+.12*sin(3*y+phase)+.075*cos(5*X+2*Z))
  blob(x+.70*bend+.18*sin(phase),top-.19,d*-1+slant,w*.69,.34+spine*.46,z*.62,pick(lip),0,3)
 }
 for(const side of [-1,1]){
  const rim=d=>.38+1.11*sin(d*.4+side)+.93*sin(d*1.34+side*3)+1.4*cos(.22*d)+min(1,(d-5)/7)
  const ledge=(d,y)=>centre(d)+side*(5.1+max(0,10-d)*.28+.82*cos(.572*d+side)+.48*sin(.93*d+.14*y+side)
   +.46*sin(2.1*y+.14*d)+.33*cos(2.41*d+.36*y)+.14*sin(6*d-4*y)+.036*y)
  add(grid(169,68,(u,v)=>{
   const d=4.47+u*34,h=-20+(20+rim(d))*v
   return V(ledge(d,h)+side*4.6*max(0,(v-.95)/.05)**2,h,-d)
  }),pick(slate),0,(x,y,z)=>.81+.16*sin(3*y-.16*z)+.18*cos(1.3*z))
  for(let j=0;j<12;j++){
   const d=5.65+2.47*j+roll(-.22,.22),y=rim(d)+roll(-1,2.5)
   const x=centre(d)+side*(roll(5.1,6.8)+max(0,10-d)*.31)
   buttress(x,d,-16.7,y,roll(1.61,2.95),roll(1.4,2.71),pick(slate),roll(-.83,.83))
   if(j%3!==0)buttress(x-1.24*side,d+.4,-14.4,y-2.7,1.41,1.62,pick(slate),roll(-.77,.77))
  }
  for(let j=0;j<14;j++){
   const d=roll(7.9,33.4),x=roll(9.6,16)*side
   buttress(x,d,-7,roll(1.02,6.92),roll(2.3,3.4),roll(2.32,3.7),pick(slate))
  }
  for(let j=0;j<128;j++){
   const d=roll(6.22,24.63),h=roll(-12.64,rim(d))
   const x=ledge(d,h)+roll(-.36,.81)*side,r=roll(.23,1.27)
   blob(x,h,-d,r*1.23,r*roll(.23,.71),r*roll(.65,1.65),pick(slate),0,1)
   if(j%3===0&&h>-6.32)colony(x-.76*side*r,h+.23*r,-d,roll(.38,1.44),j%2===0)
  }
  // A wide mineral shelf just below the observation pane.
  for(let j=0;j<46;j++){
   const d=roll(4.34,12.21),x=side*roll(4.05,9.8),r=roll(.52,1.89)
   const h=-3.12+.29*(d-4)+.87*sin(.76*d+side)-.54*cos(2.68*x)
   blob(x,h,-d,r*1.46,r*.75,r*.77,pick(slate),0,2)
   if(j%2){
    const a=x-side*.64*r,b=h+.41*r
    colony(a,b,-d,roll(.5,1.38),j%4===1)
   }
  }
  flush()
 }
 scenicReef(k)
 silversides(k)
 basaltDen(k)
 // A meandering arch at the back of the chasm. Both the soffit and
 // crown of the bridge are stone, so the opening shows real parallax.
 const n=88,rows=15
 add(grid(n,rows,(u,v)=>{
  const x=(u-.5)*14.9+.24,q=2*PI*v
  const span=sqrt(max(0,1-((x-.24)/7.45)**2))
  const erode=.17*sin(7.2*x+q*3)*cos(x*3.14-q)+.097*sin(q*5+13.71*x)
  const band=.82+1.38*(1-span)+.21*sin(2.43*x)+erode
  return V(x, -4.94+6.52*span+.56*sin(.82*x)+cos(q)*band,-21.6+1.2*sin(.62*x)+sin(q)*band*1.76)
 }),[.198,.304,.312],0,(x,y,z,i)=>.79+.31*cos(PI*2*Math.floor(i/(n+1))/rows))
 for(let i=0;i<32;i++){
  const x=roll(-6.64,6.64),span=sqrt(1-((x-.24)/7.45)**2)
  const y=-4.23+6.52*span+.56*sin(.82*x)
  blob(x,y,-21.6+1.2*sin(.62*x),roll(.26,.91),roll(.29,.7),.83,pick(slate))
 }
 for(const [x,d,h,w] of [[-3,30,-1.2,1.65],[-2.44,31,-3.6,1.33],[2.49,33,-.14,1.31],[1.5,31,-1.9,1.04],[-1.57,19,-6.71,1.41],[3.46,14,-5.7,1.62],[-2.74,11,-4.27,1.08]]){
  buttress(x,d,-18,h,w,w*.98,pick(slate))
 }
}

// Eroded sills, fans and encrusting colonies, set against the dark gap.
function scenicReef({grid,add,V,rod,line,blob,pick,roll,rnd,tint,colony,flush}){
 const fan=(x,y,z,width,hue,angle)=>{
  const pos=(a,v,l)=>V(x+(a+.32*v)*width,y+v*width,z+width*(angle*a+.154*sin(5*a+2*v)+l))
  // Individual fronds split and reconverge as they grow.
  const arms=15
  for(let i=0;i<=arms;i++){
   const a=-1+i*2/arms, phase=roll(-.12,.12)
   const reach=.89-.25*a*a+phase
   let p=V(x,y,z)
   for(let j=1;j<=7;j++){
    const v=j/7
    const q=pos(a*(.64+.09*sin(3*v))*v+.032*sin(j*.85+phase*16),reach*v,phase*.47)
    rod(p,q,width*(.0135-.009*v),tint(hue,.63+.61*v),2,width*(.0127-.009*v),4)
    if(j>2){
     for(const d of [-1,1]){
      const b=q.clone().add(V(d*.058*width,width*roll(.04,.12),width*roll(-.032,.032)))
      rod(q,b,.0061*width,hue,2,.0025*width,4)
     }
    }
    p=q
   }
  }
 }
 for(const [x,h,d,w,hue,tilt] of [
  [-3.06,-1.39,7.25,1.19,[1.0,.332,.109],.48],
  [-3.3,-1.01,9.39,1.1,[.775,.186,.273],-.59],
  [2.66,-2.11,7.25,1.072,[.978,.403,.154],-.78],
  [2.53,-2.753,8.18,.78,[.965,.616,.126],-.28],
  [3.71,.62,13.05,.93,[.956,.306,.114],.67],
  [-3.48,-.04,12.46,.88,[.981,.48,.158],.29],
  [-2.55,-4.58,10.46,.76,[.825,.23,.16],.33]
 ]){
  let s=Math.sign(x)
  blob(x+s*w*.56,h-.34,-d,w*1.56,.42,w*.88,[.177,.335,.32],0,4)
  for(let i=0;i<9;i++){
   const radius=roll(.09,.38)
   blob(x+roll(-.56,.52),h-.163,-d+roll(-.31,.48),radius,.7*radius,.85*radius,[.19,.26,.22])
  }
  fan(x,h-.18,-d,w,hue,tilt)
  colony(x-.45*s,h-.27,-d+.28,w*.53)
  colony(x+.18*s,h-.37,-d+.56,w*.55)
 }
 flush()
}

// The small silversides thread along a continuous current in the rift.
// One dynamic batch. Local coordinates are in body lengths. UV holds
// the length and a phase seed for each individual, not a per-frame buffer.
function silversides({add,grid,V,material,roll,flush}){
 flush()
 for(let i=0;i<77;i++){
  const u=i/76, scale=roll(.196,.36),seed=u+.004*roll(-1,1)
  add(grid(12,8,(u,v)=>{
   const a=v*PI*2
   const r=Math.pow(max(0,sin(PI*u)),.61)*(.43+.76*u)+.123*(1-u)**3
   return V(.79*u-.35,r*.113*cos(a),r*.076*sin(a))
  }),(x,y,z)=>{
   const light=y>.055?.43:y<-.035?.8:1
   return [.59*light,.77*light,.848*light]
  },seed,scale)
  for(const side of [-1,1]){
   add(grid(2,1,(q,v)=>{
    const tip=q*(.109+.072*q)
    return V(-.344-v*(.074+tip),side*q*(.027+v*.144),0)
   }),[.72,.691,.354],seed,scale)
  }
 }
 const mat=material(`
  float iris=1.-smoothstep(.015,.024,distance(L.xy,vec2(.309,.024)));
  float shine=pow(sat(dot(reflect(rd,norm),normalize(vec3(-.3,.9,.2)))),5.);
  float silvery=sin(U.x*190.+t*3.21);
  col=B*(.61+.33*top+.18*facing+.153*silvery+.39*shine)*vec3(.71,1.,1.04);
  col+=vec3(.089,.22,.22)*smoothstep(.61,.99,silvery);
  col*=1.-iris*.93;
  col=mist(col,rd,d)+rays(rd,d)*.42;
 `,`
  float u=U.x,seed=u*813.;
  float a=.422*t+2.09*(u-.5)+.068*sin(t*.51+seed)+.26*sin(.435*t+u*4.4);
  float shoal=.46+.54*sin(3.14159*u);
  float width=1.47+.29*sin(seed*2.76)*shoal;
  float reach=2.64+.328*sin(seed*.87+.29*t);
  vec3 center=vec3(width*sin(a)-.19, -3.23+.846*cos(a)+.51*sin(2.*a+.532*t)
   +shoal*(.374*sin(seed)+.24*cos(3.147*seed)+.19*sin(seed+.68*t)), -10.31+reach*cos(a));
  vec3 f=normalize(vec3(width*cos(a),-.84*sin(a)+1.12*cos(2.*a+.532*t),-reach*sin(a)));
  vec3 r=normalize(cross(f,vec3(0.,1.,0.))),up=cross(r,f);
  mat3 axis=mat3(f,up,r);
  float wave=sin(seed+12.4*t+6.*p.x);
  p.z+=.18*pow(.5-p.x,2.)*wave;
  p=center+axis*p*U.y;
  norm=axis*norm;
 `)
 const school=flush(null,false,mat)
 school.geometry.computeBoundingSphere()
 school.geometry.boundingSphere.center.set(0,-3,-10.31)
 school.geometry.boundingSphere.radius=5.7
}

// The slit runs under a broken shelf at the right lip of the canyon.
// Its lip is close enough to see the eel without crossing the glass.
function basaltDen({den,blob,V,colony}){
 const grey=[.174,.261,.244],green=[.196,.314,.251],deep=[.051,.103,.126]
 blob(3.51,-1.52,-6.82,1.56,1.13,1.13,grey,0,4)
 blob(3.28,-.82,-6.57,.93,.885,.71,deep,0,4)
 blob(2.83,-1.254,-6.075,.91,.372,.75,green,0,4)
 blob(3.27,-.632,-5.89,.446,.67,.54,grey,0,4)
 blob(2.94,-.216,-6.219,1.04,.374,.728,green,0,4)
 blob(3.37,-.167,-6.61,.851,.47,.933,grey,0,4)
 blob(2.276,-.871,-6.24,.35,.256,.497,grey,0,3)
 colony(2.87,-.092,-6.17,.66,true)
 colony(2.57,-.243,-5.721,.395)
 colony(3.103,-1.053,-5.417,.406)
 blob(3.17,-.746,-5.73,.32,.36,.215,green,0,3)
 blob(2.889,-1.04,-5.712,.364,.167,.315,grey,0,3)
 blob(2.626,-.379,-5.961,.36,.16,.32,deep,0,3)
 colony(3.056,-.825,-5.529,.294)
 den(V(2.789,-.758,-5.756),-2.37,.046,1.92,-5.82)
}
