import {spongeBank} from './marine-detail.js'
import {current,canyonGlow} from './plankton.js'
import {basaltDen} from './canyon-den.js'
const {sin,cos,abs,max,min,PI,sqrt}=Math
// Two scoured walls turn around the same fault, each with its own
// ledges. A continuous buried skirt joins the central sand channel.
export function ravine(k){
 const {grid,add,V,blob,pick,roll,rnd,tint,colony,flush}=k
 const slate=[[.163,.231,.278],[.144,.203,.253],[.221,.345,.342],[.16,.244,.225],[.191,.267,.294],[.111,.188,.238]]
 const lip=[[.317,.432,.393],[.197,.295,.253],[.231,.33,.31],[.255,.401,.349]]
 const centre=d=>.78*sin(.397*d-.88)+.048*(d-13)
 // A butt of rock grows down and out into the canyon wall. Retain the
 // open inner channel and sample the same solid for swimmer avoidance.
 function footing(x,y,z,w,h,side,c){
  const r=w*.71,depth=min(y+17,max(h,w*.71))
  add(grid(12,6,(u,v)=>{
   const a=u*2*PI,foot=(1-v)**1.35
   const ledge=.71+.22*cos(3*a+y)+.08*sin(5*a+3*v+x)
   const s=r*ledge*(1+.41*foot)*(v===1||v===0?0:1)
   return V(x+side*(.48*w+1.62*foot)+s*cos(a),y-depth*(1-v)+.088*s*sin(a+z),z+s*sin(a)*.86)
  }),c,0,(x,y,z,i)=>.46+.47*Math.floor(i/13)/6)
 }
 function buttress(x,d,base,top,w,z,c,bend=0){
  const phase=roll(0,6.28),spine=roll(.22,.73),slant=roll(-.25,.25)
  const h=top-base
  add(grid(25,22,(u,v)=>{
   const a=u*2*PI,level=base+v*h
   const fold=level*2.8+.47*sin(2*a+phase)+phase
   const crease=1-.138*max(0,cos(fold))**4
   const crown=1-.77*max(0,(v-.87)/.13)**2.2
   const reach=(.73+.36*(1-v)+.12*sin(3*a+phase)+.119*cos(a*6+phase)+.04*sin(11*a+level))*crease*crown
   const r=v===1?0:reach+.045*sin(2*a+level*3+phase)+.021*sin(7*a-level*5)
   const lateral=bend*(v-.3)+.18*sin(v*6.28+phase)
   return V(x+lateral+w*r*cos(a),level+min(v,22*(1-v))*(.29*sin(a+phase)+.118*cos(a*4+phase)),-d+slant*v+z*r*sin(a))
  }),c,0,(X,y,Z)=>.42+.66*max(0,(y-base)/h)+.12*sin(3*y+phase)+.075*cos(5*X+2*Z))
  blob(x+.70*bend+.18*sin(phase),top-.19,d*-1+slant,w*.512,.27+spine*.364,z*.429,pick(lip),0,3)
 }
 for(const side of [-1,1]){
  const rim=d=>.38+1.11*sin(d*.4+side)+.93*sin(d*1.34+side*3)+1.4*cos(.22*d)+min(1,(d-5)/7)
  const ledge=(d,y)=>centre(d)+side*(5.1+max(0,10-d)*.28+.82*cos(.572*d+side)+.48*sin(.93*d+.14*y+side)
   +.46*sin(2.1*y+.14*d)+.33*cos(2.41*d+.36*y)+.14*sin(6*d-4*y)+.036*y)
  add(grid(169,68,(u,v)=>{
   const d=4.47+u*34,h=-20+(20+rim(d))*v
   const back=max(0,(v-.93)/.07)
   const curl=back*back*(4.85+.59*sin(3*d)+.31*sin(8*d))
   return V(ledge(d,h)+side*curl,h-.44*curl**1.36,-d)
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
   if(h>-7&&d<19)footing(x,h,-d,r,2.43,side,slate[j%slate.length])
   if(j%3===0&&h>-6.32)colony(x-.76*side*r,h+.23*r,-d,roll(.38,1.44),j%2===0)
  }
  // A wide mineral shelf just below the observation pane.
  for(let j=0;j<46;j++){
   const d=roll(4.34,12.21),x=side*roll(4.05,9.8),r=roll(.52,1.89)
   const h=-3.12+.29*(d-4)+.87*sin(.76*d+side)-.54*cos(2.68*x)
   blob(x,h,-d,r*1.46,r*.75,r*.77,pick(slate),0,2)
   footing(x,h,-d,r,4.66,side,slate[(j+1)%slate.length])
   if(j%2){
    const a=x-side*.64*r,b=h+.41*r
    colony(a,b,-d,roll(.5,1.38),j%4===1)
   }
  }
  flush()
 }
 spongeBank(k,[[3.84,.416,-12.58,.694],[-3.69,-.21,-12.18,.71],[-3.59,-1.28,-9.05,.671],
  [2.76,-2.23,-6.84,.65],[-2.68,-4.73,-10.17,.583]])
 scenicReef(k,footing)
 silversides(k)
 basaltDen(k)
 // A meandering arch at the back of the chasm. Both the soffit and
 // crown of the bridge are stone, so the opening shows real parallax.
 const n=108,rows=20
 add(grid(n,rows,(u,v)=>{
  const x=(u-.5)*14.9+.24,q=2*PI*v
  const span=sqrt(max(0,1-((x-.24)/7.45)**2))
  const erode=.17*sin(5.2*x+q*3)*cos(x*3.14-q)+.072*sin(q*5+11.71*x)
  const band=1.13+1.54*(1-span)+.32*sin(1.47*x)+.27*cos(3*q+.86*x)+erode
  return V(x, -4.94+6.52*span+.56*sin(.82*x)+cos(q)*band,-21.6+1.2*sin(.62*x)+sin(q)*band*1.76)
 }),[.198,.304,.312],0,(x,y,z,i)=>.79+.31*cos(PI*2*Math.floor(i/(n+1))/rows))
 for(let i=0;i<32;i++){
  const x=roll(-6.64,6.64),span=sqrt(1-((x-.24)/7.45)**2)
  const y=-4.24+6.52*span+.56*sin(.82*x)
  blob(x,y,-21.6+1.2*sin(.62*x),roll(.26,.91),roll(.29,.7),.83,pick(slate))
 }
 for(const [x,d,h,w] of [[-3,30,-1.2,1.65],[-2.44,31,-3.6,1.33],[2.49,33,-.14,1.31],[1.5,31,-1.9,1.04],[-1.57,19,-6.71,1.41],[3.46,14,-5.7,1.62],[-2.74,11,-4.27,1.08]]){
  buttress(x,d,-18,h,w,w*.98,pick(slate))
 }
}

// Eroded sills, fans and encrusting colonies, set against the dark gap.
function scenicReef({grid,add,V,rod,line,blob,pick,roll,rnd,tint,colony,flush},footing){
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
  footing(x+s*w*.38,h-.32,-d,w*1.26,3.92,s,[.202,.294,.268])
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

// Seven fish in each of eleven staggered lanes. Tint carries the two
// offsets and a fin flag, UV carries the phase and body length.
function silverLane(i,seed){
 const lane=i*5%11,row=Math.floor(lane/3)
 return [(lane%3-1)*.225+.03*(row%2)+.016*sin(321*seed),
  (row-1.5)*.284+.043*cos(73*seed)+.04*(lane%3-1)]
}

function silversides(k){
 const {add,grid,V,material,roll,flush}=k,seeds=[]
 flush()
 // A narrow caudal peduncle, deep shoulder, sloping forehead and
 // short lower jaw. Sections are x, half height, half width, rise.
 const sections=[
  [-.356,0,0,0],[-.322,.021,.014,0],[-.246,.029,.02,0],
  [-.147,.047,.031,.001],[-.022,.071,.042,.001],[.104,.086,.051,.001],
  [.214,.091,.054,-.002],[.295,.08,.049,.003],[.365,.057,.039,.009],
  [.423,.03,.024,.009],[.456,0,0,.004]
 ]
 for(let i=0;i<77;i++){
  const scale=roll(.196,.36),u=i/76+.004*roll(-1,1)
  const [offset,lift]=silverLane(i,u)
  seeds.push([u,offset,lift,scale])
  const body=grid(10,8,(s,v)=>{
   const [x,h,w,y]=sections[Math.round(s*10)],a=2*PI*v
   return V(x,y+h*cos(a),w*sin(a))
  })
  // Close the dorsal highlight and give the collapsed end rings
  // a direction even at a grazing angle.
  const n=body.attributes.normal
  for(let row=0;row<=8;row++){
   n.setXYZ(11*row,1,0,0)
   n.setXYZ(11*row+10,-1,0,0)
  }
  for(let j=1;j<10;j++){
   const normal=V().fromBufferAttribute(n,j).add(V().fromBufferAttribute(n,88+j)).normalize()
   n.setXYZ(j,...normal);n.setXYZ(88+j,...normal)
  }
  add(body,[offset,lift,0],u,scale)
  const fin=(n,shape)=>add(grid(n,1,shape),[offset,lift,1],u,scale)
  for(const side of [-1,1]){
   fin(3,(q,v)=>V(-.308-.064*v-q*(.031+.14*v),
    side*(q*(.017+.108*v)),0))
   fin(2,(q,v)=>V(.202-.063*q-v*(.107+.027*q),-.011-.015*q-.016*v,side*(.046+.046*v)))
  }
  for(const [x,y,side] of [[.059,.066,1],[-.096,.045,1],[-.051,-.052,-1]]){
   fin(3,(q,v)=>V(x-.126*q-.06*v,y-side*.028*q+side*v*(.061-.029*q+.013*cos(5*q)),0))
  }
 }
 const mat=material(`
  float back=smoothstep(.012,.064,L.y);
  vec3 scaleColor=mix(vec3(.72,.83,.81),vec3(.047,.179,.216),back);
  float streak=1.-smoothstep(.009,.023,abs(L.y-.009+.012*L.x));
  float shine=pow(sat(dot(reflect(rd,norm),normalize(vec3(-.28,.92,.27)))),6.);
  float sideLight=pow(sat(dot(norm,-rd)),3.);
  scaleColor+=vec3(.43,.55,.59)*streak*sideLight;
  col=scaleColor*(.61+.29*top+.25*facing+.23*sideLight)+vec3(.74,.91,1.)*shine;
  if(B.z>.5)col=vec3(.26,.38,.37)*(.89+.42*top)+.33*shine;
  else{
   float eye=distance(L.xy,vec2(.344,.022));
   col=mix(col,vec3(.64,.68,.55),1.-smoothstep(.026,.033,eye));
   col=mix(col,vec3(.009,.021,.025),1.-smoothstep(.016,.024,eye));
  }
  col=mist(col,rd,d)+rays(rd,d)*.42;
 `,`
  float u=U.x,seed=u*813.;
  vec3 f;
  vec3 center=silverPosition(u,B.xy,t,f);
  vec3 r=normalize(cross(f,vec3(0.,1.,0.))),up=cross(r,f);
  // Roll the narrow silver band through the skylight in a travelling
  // sweep. Keep the snout still and bend the normals with the tail.
  float roll=.29*sin(.824*t+5.7*u)+.065*cos(t*1.57+seed);
  float cs=cos(roll),sn=sin(roll);
  mat3 axis=mat3(f,up*cs+r*sn,r*cs-up*sn);
  float aft=max(0.,.32-p.x);
  float beat=seed+(16.1-9.*U.y)*t+6.*p.x;
  p.z+=.156*aft*aft*sin(beat);
  norm.x-=.156*aft*(6.*aft*cos(beat)-2.*sin(beat))*norm.z;
  p=center+axis*p*U.y;
  norm=axis*norm;
 `,{},{},'',current)
 const school=flush(null,false,mat)
 school.geometry.computeBoundingSphere()
 school.geometry.boundingSphere.center.set(0,-3,-10.31)
 school.geometry.boundingSphere.radius=5.7
 k.glow=canyonGlow(school,seeds,k)
}
