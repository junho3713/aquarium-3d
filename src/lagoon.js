import {shoalTime} from './habitat-motion.js'
import {rayPhase,rayRate} from './ray-camera.js'
const {PI,cos,sin,hypot,min,max,abs,round,atan2}=Math
const tau=2*PI
const bed=(x,d)=>.316+.021*sin(2.93*d-x*.807)+.019*cos(d*.83+x*2.79)
const rocks=[[.424,.361,.286],[.348,.379,.356],[.438,.329,.307],[.413,.401,.323]]
const roses=[[.795,.374,.162],[.746,.247,.294],[.396,.619,.438],[.681,.467,.347]]
const fans=[[.852,.234,.137],[.888,.409,.158],[.831,.207,.346],[.607,.279,.467]]
const palms=[[.492,.592,.375],[.562,.376,.604],[.886,.529,.282],[.436,.687,.61]]
const massives=[[.635,.529,.272],[.281,.546,.461],[.674,.351,.225],[.482,.571,.347]]
const tubes=[[.925,.409,.166],[.724,.202,.159],[.676,.369,.446],[.805,.481,.189]]

// Along each bank the shore rises in irregular lobes. Between the
// headlands the sand runs back to the foot of the distant blue shelf.
// Stations are [distance, height, colony, size].
const left=[
 [21.84,.461,8,.68],[22.89,.931,4,1.019],[23.96,1.715,3,.976],
 [24.76,2.13,4,1.08],[26.36,.895,5,.84],[27.64,.475,3,.89],
 [28.91,.764,8,.97],[30.13,1.747,4,1.21]
]
const right=[
 [21.74,.51,5,.613],[22.98,.737,3,.932],[24.11,.39,4,.955],
 [25.61,.579,8,.98],[26.74,1.259,3,1.06],[27.64,1.993,4,1.18],
 [28.68,1.508,5,1.057],[30.23,.836,3,.99]
]
const rear=[
 [-6.53,1.93,3,.926],[-5.52,1.257,4,1.031],[-4.51,.697,8,.831],
 [-3.5,.893,5,.841],[-2.49,.447,3,.98],[-1.48,.38,4,.817],
 [-.47,.519,5,.75],[.54,.783,3,.911],[1.55,.356,8,.981],
 [2.56,.533,4,.857],[3.57,.926,3,.875],[4.58,1.16,5,.882],
 [5.59,1.831,4,1.123],[6.6,2.04,8,.967]
]

function garden(k){
 const {V,grid,add,tint}=k
 let seed=801107
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const roll=(a,b)=>a+rnd()*(b-a),pick=a=>a[Math.floor(a.length*rnd())]

 // Average normals on either side of the seam. The first and last
 // vertex of each ring still have their own material coordinates.
 function ring(n,m,point,colour,kind,progress=v=>v){
  const g=grid(n,m,(u,v)=>point(tau*u,v)),normal=g.attributes.normal
  const a=V(),b=V()
  for(let i=0;i<normal.count;i+=n+1){
   a.fromBufferAttribute(normal,i).add(b.fromBufferAttribute(normal,i+n)).normalize()
   normal.setXYZ(i,...a);normal.setXYZ(i+n,...a)
  }
  add(g,colour,kind,(_x,_y,_z,i)=>progress(Math.floor(i/(n+1))/m))
 }

 function shallows(){
  const sand=[.729,.736,.668],pebble=[.403,.414,.386]
  k.box(0,2,-31.27,15.708,3.53,.044,sand,2)
  for(const sign of [-1,1])k.box(7.82*sign,2,-26.055,.045,3.53,10.41,sand,2)
  add(grid(46,24,(u,v)=>{
   const x=15.69*(u-.5),d=20.855+10.45*v
   return V(x,bed(x,d),-d)
  }),sand,1)
  // Chips concentrate at the edges of the pass. Small ridged, open
  // scallop valves have their hinges half buried in the sand.
  for(let j=0;j<16;j++){
   const x=roll(2.563,6.182)*(j%2?1:-1),d=roll(21.529,29.518)
   for(let i=0;i<5;i++){
    const X=x+roll(-.404,.371),D=d+roll(-.254,.291),r=roll(.027,.092)
    ring(5,3,(a,v)=>{
     const w=sin(.024+v*(PI-.048))*r*(1+.18*cos(3*a+j))
     return V(X+w*cos(a),bed(X,D)-.007-.463*r*cos(v*PI),-D+w*.758*sin(a))
    },tint(pebble,roll(.55,1.51)),0)
   }
   if(j%3===1)continue
   const phase=roll(0,tau),size=roll(.077,.139)
   const ivory=pick([[.87,.761,.596],[.757,.557,.394],[.761,.694,.634]])
   for(let q=0;q<(j%2?2:1);q++){
    add(grid(14,3,(u,v)=>{
     const a=phase+q*PI+(u-.5)*1.62,r=size*(.027+.973*v)*(1-.43*(u-.5)**2)
     const X=x+cos(a)*r,D=d+sin(a)*r
     const h=.009+.026*sin(v*PI)-.019*(1-v)+.005*cos(14*PI*u)*v
     return V(X,bed(X,D)+h,-D)
    }),ivory,7,(_x,_y,_z,i)=>Math.floor(i/15)/3)
   }
  }
 }

 // A single rough surface supports the staggered outcrops. Along is
 // parallel to the rim and "face" runs towards the open water, so
 // none of the branches need to be sliced off against an invisible box.
 function bank(side,stations){
  const start=side?21.051:-7.16,end=side?31.096:7.16,n=side?72:96
  const world=(along,h,face)=>side?V(side*(7.225-face),h,-along):V(along,h,-30.591+face)
  const crest=a=>{
   let j=1
   while(j<stations.length-1&&stations[j][0]<a)j++
   const [l,h]=stations[j-1],[r,g]=stations[j]
   const t=max(0,min(1,(a-l)/(r-l)))
   return h+(g-h)*t*t*(3-2*t)
  }
  const profile=[[.509,-.146],[.456,.071],[.474,.163],[.39,.271],
   [.414,.357],[.304,.512],[.38,.616],[.362,.739],[.237,.778],
   [.21,.909],[.073,.997],[-.146,.934],[-.356,.661],[-.441,-.211]]
  const point=(i,j)=>{
   const [offset,t]=profile[j]
   const a=start+(end-start)*i/n,b=3.17*a+.83*side
   const rift=sin(2.34*b+1.73*t)+.483*cos(4.3*b-7.7*t)
   const lobe=cos(b-.74*t)+.639*sin(1.71*b+6.12*t)
   const face=offset+.04*rift+.048*lobe*sin(PI*t)
   const h=.294+t*crest(a)+.042*lobe+.023*rift
   const along=a+.066*sin(7.32*t+b)+.031*cos(2.71*b-13*t)
   // Both free ends dip into the sand instead of exposing a cut face.
   const rise=j===0||j===profile.length-1?0:min(1,i/4,(n-i)/4)
   return world(along,.196+rise*(h-.196),face)
  }
  add(grid(n,13,(u,v)=>point(round(u*n),round(13*v))),
   (_x,y,z,i)=>tint(rocks[(side+2)%rocks.length],.914+.136*sin(11*y+2.3*z+.56*i/(n+1))),
   0,(_x,y,_z,i)=>.519+.369*min(1,y)+.102*cos(4.29*Math.floor(i/(n+1))))
  function placement(i,row){
   const p=point(i,row)
   return (u,h,w)=>side?V(p.x-side*w,p.y+h,p.z-u):V(p.x+u,p.y+h,p.z+w)
  }
  for(const [a,h,kind,size] of stations){
   const i=round((a-start)*n/(end-start))
   const anchor=placement(i,10)
   const at=(u,y,w)=>anchor(size*u,size*y,size*w)
   // A rounded front shoulder overlaps the buttress at a different
   // height on every promontory. Lower ones support a second colony.
   const shelf=placement(i+(i%2?2:-2),h>1.2?5:6)
   const width=roll(.246,.428),high=roll(.13,.269)
   lobe(shelf,width,high,.133,pick(rocks),0,9,5)
   if(kind===4||kind===5){
    const nook=(u,v,w)=>shelf(u*.431,high*.73+.413*v,.031+w*.387)
    boulder(nook,.651)
   }
   if(kind===3)lettuce(at)
   else if(kind===4)seaFan(at)
   else if(kind===5)soft(at)
   else boulder(at,1)
   // Fill selected lower notches rather than outlining the whole bank.
   // Local shapes use the shelf's own phase and leave both seeds alone.
   const phase=3.827*i+side*1.36
   if(sin(phase)>.026){
    const foot=placement(i+(sin(11*phase)>0?1:-1),h>.86?4:6)
    chimneys(foot,phase)
   }else sprigs(placement(i,7),phase)
  }
 }

 function lobe(at,w,h,d,c,kind,n,m){
  const phase=roll(0,tau)
  ring(n,m,(a,v)=>{
   const b=PI*(v-.5),r=max(.002,cos(b))
   const l=.094*sin(4*a+phase+v*2)+.069*cos(7*a-v*4+phase)
   const f=r*(1+l*r)
   return at(w*f*cos(a),h*(sin(b)+.825*l*r),d*f*sin(a))
  },c,kind,v=>.34+.66*v)
 }
 // Encrusting lobes blend into one low cushion. Three separate growth
 // axes buckle the surface without producing a stack of spherical buds.
 function boulder(at,s){
  const c=pick(massives),phase=roll(0,tau)
  const folds=Array.from({length:3},(_,j)=>({
   a:phase+j*2.4,r:roll(.162,.248),height:roll(.82,1.127),twist:roll(0,tau)
  }))
  ring(s<1?11:20,s<1?6:9,(a,v)=>{
   const radius=max(.003,sin(PI*v)**.642)
   let ridge=0,lift=0
   for(const f of folds){
    const bump=(.5+.5*cos(a-f.a+.32*sin(f.twist+v*4.2)))**7
    ridge+=bump*f.r
    lift+=bump*f.height
   }
   const shelf=.82+ridge+.083*sin(5*a+phase+3*v)+.047*cos(8*a-phase)
   const r=radius*shelf
   const h=-.112+.462*v+radius*(.105*lift+.032*sin(5*a-phase+.91*v))
   return at(s*(.451*r*cos(a)+.09*v*cos(phase)),s*h,s*(.298*r*sin(a)+.081*v))
  },c,8,v=>.284+.716*v)
 }

 // A continuous scroll spirals up a fleshy core. The growing edge
 // turns underneath and folds back to that core, with a second whorl
 // emerging to one side. Azimuthal variation persists across the lip.
 function lettuce(at){
  const c=pick(roses),phase=roll(0,tau)
  const growth=Array.from({length:6},()=>[roll(.894,1.256),roll(.507,.722),roll(.872,1.115)])
  const lean=.153*sin(phase),height=.574*growth[0][0]
  const axis=(x,h,z)=>at(x+lean*h,h,z+.069*h)
  ring(8,5,(a,v)=>{
   const r=v===1?.002:.032+.106*(1-v)
   return axis(r*cos(a),-.107+(height+.109)*v,r*sin(a))
  },tint(c,.658),3,v=>.36*v)
  function whorl(start,span,size,base,rise,n){
   const section=[[.012,0,.23],[.592,.037,.61],[.937,.022,.837],
    [1,0,1],[.946,-.027,.792],[.667,-.044,.431],[.013,-.058,.186]]
   add(grid(n,6,(u,v)=>{
    const [t,edge]=section[round(6*v)],a=start+u*span
    const ruffle=.064*sin(6*a+.87*t)+.037*sin(11*a-phase+2*t)
    const blade=.86+.102*cos(3*a+phase)+ruffle
    const flare=.13+.87*min(1,11*u,11*(1-u))
    const r=t*size*blade*flare*(1-.39*u)
    const h=base+rise*u+edge+r*(.28*t+.17*sin(3*a-1.2*t)+ruffle)
    return axis(r*cos(a),h,.641*r*sin(a))
   }),(_x,_y,_z,i)=>tint(c,growth[min(5,Math.floor(i%(n+1)*6/n))][2]),
   3,(_x,_y,_z,i)=>section[Math.floor(i/(n+1))][2])
  }
  whorl(phase,tau*(1.462+.574*growth[1][0]),growth[2][1],-.052,height,36)
  whorl(phase+3.1,tau*.559*growth[3][0],growth[4][1]*.663,.046,.152*growth[5][0],12)
 }

 // Each main rib grows from a different height on the common stem.
 // Stagger the tips and let a few interior branches rejoin the next
 // rib, following the same curved plane and amount of current.
 function seaFan(at){
  const c=pick(fans),lean=roll(-.184,.154),yaw=roll(-.296,.282)
  const body=(u,v,w)=>at(u+lean*v,v,w+yaw*u+.243*u*u+.099*sin(v*4.1+u*2.1))
  function branch(start,end,w,base,tip,terminal,main=false){
   const [x,y]=start,dx=end[0]-x,dy=end[1]-y,r=1/hypot(dx,dy)
   const twig=w<.01
   const bend=(twig?.074*cos(13*x+6*y):roll(-.134,.11))/r
   const line=v=>[x+dx*v+bend*sin(PI*v),y+dy*v]
   const segments=main?5:twig?2:3
   ring(main?5:twig?3:4,segments,(a,v)=>{
    const t=terminal&&v<1?v*(1+(twig?.46:.74)/(segments-1)):v
    const [u,h]=line(t)
    const rad=w*(terminal&&v===1?.031:(1-.641*t)*(1+.114*sin(11*t+3*a)))
    return body(u+rad*cos(a)*dy*r,h-rad*cos(a)*dx*r,rad*sin(a))
   },c,4,v=>base+(tip-base)*v)
   return line
  }
  const trunk=branch([0,-.097],[.034,.361],.067,0,.334,false,true)
  let previous
  for(let j=0;j<5;j++){
   const spread=(j-2)*.5,tip=.547*spread+roll(-.045,.044)
   const rise=roll(.872,1.113)-.318*spread*spread
   const joint=1-.8*abs(spread)
   const base=.334*joint
   const main=branch(trunk(joint),[tip,rise],.035,base,1,true,true)
   for(let l=0;l<4;l++){
    const v=.213+.18*l,p=main(v)
    const side=l%2?1:-1
    const edge=p[0]+side*roll(.075,.154)+.066*spread
    const height=p[1]+roll(.127,.261)
    const join=previous&&l===0&&j!==3
    const q=join?previous(.641):[edge,height]
    const strength=base+(1-base)*v
    const spur=branch(p,q,.017,strength,join?.658:1,!join)
    if(l===1||l===2){
     const stem=spur(.457)
     const end=[stem[0]-.069*side,stem[1]+.116+.038*sin(17*p[0]+7*height)]
     branch(stem,end,.009,strength+.334*(1-strength),1,true)
    }
   }
   previous=main
  }
 }

 // Short fleshy columns grow in groups. The individual fingers bend
 // away at different heights instead of sharing a radial crown.
 function soft(at){
  const c=pick(palms),lean=roll(-.142,.139)
  for(let i=0;i<4;i++){
   const a=2.4*i,h=roll(.283,.517),x=.273*cos(a),z=.174*sin(a)
   const stem=v=>[x*v+lean*v+.036*sin(4*v+i),-.117+(h+.117)*v,z*v]
   ring(6,4,(angle,v)=>{
    const [u,y,w]=stem(v)
    const r=v===1?.002:.098*(1-.49*v+.136*sin(4*v))*(1+.092*cos(3*angle+i))
    return at(u+r*cos(angle),y,w+r*sin(angle))
   },tint(c,.819),5,v=>.476*v)
   for(let j=0;j<3;j++){
    const size=roll(.204,.368),width=roll(.044,.081)
    const b=a+1.76*j+13*size,level=.456+.14*j
    const [u,y,w]=stem(level)
    ring(5,4,(angle,v)=>{
     const t=v===1?1:v*1.205
     const r=width*(.894+.271*sin(PI*t))*(v===0?.393:v===1?.014:v>.7?.71:1)
     const spread=(j?.121:.173)*sin(t*1.793)
     return at(u+spread*cos(b)+r*cos(angle),y+t*size,
      w+.77*spread*sin(b)+r*sin(angle))
    },c,5,v=>.476*level+(1-.476*level)*v)
   }
  }
 }

 // Tube sponges emerge from one crevice. The collar rolls inwards and
 // returns to a dark recessed throat, visible from the elevated lens.
 function chimneys(at,phase){
  const colour=tubes[Math.floor(abs(phase))%tubes.length]
  const profile=[[.65,-.058,.183],[1,.049,.39],[.873,.151,.76],
   [1,.208,1],[.675,.212,.913],[.543,.174,.18],[.008,.132,0]]
  for(let j=0;j<3;j++){
   const a=phase+2.4*j,r=.052+.021*cos(7.3*a)
   const size=.945+.34*sin(2.11*a)
   ring(7,6,(b,v)=>{
    const [width,h]=profile[round(6*v)]
    const radius=r*width*(1+.132*sin(3*b+a))
    const drift=(.031+.417*h)
    return at(cos(a)*drift+radius*cos(b),size*h-.43*radius*sin(b),
     h*.559-.047+.049*sin(a)+radius*sin(b))
   },tint(colour,.974+.141*cos(a*2)),9,v=>profile[round(6*v)][2])
  }
 }

 function sprigs(at,phase){
  for(let j=0;j<5;j++){
   const a=phase+j*2.4
   const blade=.167+.092*cos(3.61*a)
   add(grid(1,5,(u,v)=>{
    const w=(2*u-1)*(.003+.034*sin(PI*v)**.77)
    const tilt=.178*v*cos(a)
    return at(tilt+w*cos(a+v),-.051+blade*v+.027*sin(PI*v),
     -.051+v*(.093+.052*sin(a))+w*sin(a+v))
   }),tint([.273,.493,.176],1+.208*cos(1.76*a)),6,(_x,_y,_z,i)=>.671*Math.floor(i/2)/5)
  }
 }

 // Short eelgrass bends away from the pavement, leaving bright
 // breaks of sand between stands and below the rays' wing tips.
 function grasses(){
  for(const side of [-1,1])for(let i=0;i<10;i++){
   const d=21.467+.937*i,x=side*roll(6.912,6.976)
   const c=pick([[.193,.408,.163],[.236,.497,.177],[.178,.382,.212],[.267,.449,.17]])
   const scale=roll(.434,.831)
   for(let j=0;j<9;j++){
    const a=j*2.3996,h=scale*roll(.41,1.13),w=roll(.018,.039),phase=roll(0,tau)
    add(grid(1,5,(u,v)=>{
     const spread=.037+.121*v,turn=phase+v*1.38
     const width=(2*u-1)*w*(1-.964*v**5)
     return V(x+spread*cos(a)+width*cos(turn)+.038*v*sin(turn*3),
      .261+h*v,-d+spread*sin(a)+width*sin(turn))
    }),tint(c,roll(.771,1.177)),6,(_x,_y,_z,i)=>Math.floor(i/2)/5)
   }
  }
 }
 shallows()
 bank(-1,left)
 bank(1,right)
 bank(0,rear)
 grasses()
}

export function lagoon({k,material,animal,school,motion,discs}){
 garden(k)
 // Advance to the same sample used by the original lagoon's scad.
 // Its neighbouring schools keep their established sizes and phases.
 for(let i=0;i<4205;i++)k.rnd()
 const scad=[]
 const habitat=k.flush(null,false,material(reef,surge,{},
  {discs:{value:discs},scad:{value:scad}},'uniform vec4 discs[3]; uniform vec3 scad[8];'))
 // Three small groups cross the window between the rays. Keep the
 // timing of the gaps, while letting each group fan out and coast.
 for(let i=0;i<8;i++){
  const group=Math.floor(i/3),row=i%3
  const h=3.29+.104*row,rx=5.11-.22*row,rz=4.45-.127*row
  const o=animal(school[3],k.roll(.363,.483),0,h,25.93)
  scad.push(o.position)
  motion.push(time=>{
   // Coast as a group without losing the clear interval between rays.
   const glide=.287*sin(.346*time+group*2.4)
   const t=time+glide+.21*(shoalTime(time,18+group,2-row,i)-time)
   const a=rayPhase(t,group+.325)+.166*(row-1),s=sin(a),c=cos(a)
   const b=.263*t+2.2*i,r=.973+.027*cos(b),dr=-.027*.263*sin(b)
   const bank=.102*t+group*2.3,span=rx-.53*(1+cos(bank))
   const vx=span*(dr*s+rayRate*r*c)+.53*.102*sin(bank)*r*s
   const vz=rz*(dr*c-rayRate*r*s)
   // Descend at the pane, then climb clear of the flexing tails.
   const near=.5+.5*c,dip=.54+.23*sin(bank)
   const vy=.082*.414*cos(.414*t+i)+3*dip*near**5*rayRate*s-.23*.102*cos(bank)*near**6
   o.position.set(span*r*s,h+.082*sin(.414*t+i)-dip*near**6,-25.93+rz*r*c)
   o.rotation.set(.093*s+.054*sin(b),atan2(-vz,vx),atan2(vy,hypot(vx,vz)),'YZX')
  })
 }
 return habitat
}

// The back and sides share one optically continuous bank. The same shaft
// coordinates fall on the sand, the living crest and distant water.
const reef=`
 float id=floor(U.x+.5);
 float stratum=smoothstep(.26,3.77,L.y);
 float depth=smoothstep(21.,31.3,-L.z);
 float stripe=L.x-.386*L.y+.251*(L.z+30.);
 float shaft=fb(vec2(stripe*1.8+.076*t,L.y*.106+.034*t));
 float sunbeam=pow(sat(shaft+.095),4.);
 vec3 blue=mix(vec3(.009,.169,.327),vec3(.022,.635,.742),stratum*.81);
 float ca=caustic(P,2.21);
 if(id==1.){
  // Shifting currents leave two partly buried sets of bedforms.
  // Warp the crests over broad sand patches, preserving the shallow
  // lee face. Filter the high-frequency relief in the far bank.
  vec2 flatbed=L.xz+vec2(.763,26.107);
  vec4 drift=ns(.413*flatbed);
  float shoal=fb(flatbed*.684+.196*drift.gb);
  float ridge=dot(flatbed,vec2(5.71,28.6))+8.71*drift.g+2.3*shoal+
    1.46*sin(1.991*L.x+.683*L.z+3.21*drift.b);
  float crossSea=dot(flatbed,vec2(-9.13,22.4))+12.3*drift.b+3.7*shoal;
  float refraction=smoothstep(.246,.816,drift.r);
  float swell=mix(sin(ridge)+.284*sin(2.*ridge+.41),sin(crossSea),refraction);
  float wavelet=swell*(.26+.74*drift.a)*(1.-smoothstep(.442,2.6,fwidth(ridge)));
  vec3 silt=habitatTex(vec2(1.),mat2(.439,.186,-.186,.439)*flatbed+.134*shoal);
  float grit=n(L.xz*224.);
  vec3 slopeN=microNormal(P,norm,.0061*wavelet+.0027*valueOf(silt)+.00089*grit);
  float glint=dot(slopeN,normalize(vec3(-.693,.461,.56)))-.461;
  float level=.727+.217*shoal+.149*grit+.053*wavelet+.371*glint+.349*ca;
  float slope=smoothstep(5.27,7.55,abs(L.x)+.41*shoal)+smoothstep(28.87,30.86,-L.z+shoal*.36);
  float trough=smoothstep(.36,.72,shoal+.084*wavelet);
  col=B*vec3(.861,.943,.979)*level*(.817+.615*silt)*(.942+.127*trough);
  col*=1.-.697*sat(slope);
  col+=vec3(.084,.147,.128)*(ca+.48*sunbeam);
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
  float contour=.55*L.x-.73*L.z;
  float relief=fb(vec2(contour*1.26,L.y*.52))+n(vec2(contour*8.6,L.y*3.6))*.211;
  float bank=1.-smoothstep(.42,1.19,L.y-1.1*relief-.081*abs(L.x));
  col=mix(col,vec3(.027,.213,.332)+.06*relief,.68*bank);
 }else{
  vec2 uv=L.xz+L.y*vec2(.824,.557);
  vec2 uv2=L.xy+L.z*vec2(-.683,.357);
  float lichen=fb(uv*4.3+.227*cos(6.7*uv2));
  float grain=n(uv2*172.+63.*uv);
  float rim=pow(sat(1.+dot(norm,rd)),3.);
  float light=.682+.179*top+.144*sunbeam+.494*ca;
  vec3 key=normalize(vec3(-.34,.83,.51));
  if(id==0.){
   // Weathered limestone and coralline encrustation. The oblique
   // projections avoid stretched bands on the vertical faces.
   vec3 lime=habitatTex(vec2(1.),uv*.687+.212*lichen);
   vec3 grit=habitatTex(vec2(1.),uv2*.947-.112*lichen);
   vec3 rock=.547*lime+.453*grit;
   float pore=n(uv*52.+.479*cos(uv2*13.));
   float pit=1.-smoothstep(.12,.519,pore);
   vec3 b=microNormal(P,norm,.016*valueOf(rock)+.0019*grain-.0037*pit);
   float up=sat(dot(b,key));
   float weed=smoothstep(.417,.671,lichen+.153*(grain-.5));
   float crust=smoothstep(.58,.776,lichen+.138*pore);
   vec3 algal=mix(vec3(1.),vec3(.622,1.171,.776),weed);
   vec3 oxide=mix(vec3(1.),vec3(1.813,.453,.983),crust);
   vec3 base=B*algal*oxide*(.728+.458*pore-.231*pit);
   col=base*(.504+1.58*rock)*(.546+.598*up+.196*grain)*light*U.y;
   col+=vec3(.074,.123,.096)*smoothstep(.642,.883,lichen)*up;
  }else if(id==6.){
   col=B*(.383+.751*U.y)*light*(.671+.411*grain+.224*lichen);
   col+=vec3(.131,.241,.123)*(.372+top)*rim;
  }else if(id==7.){
   col=B*light*(.675+.284*U.y+.261*grain);
  }else if(id==8.){
   // Low labyrinthine walls and connected valleys fold around each
   // cushion. The finest septa fade before they turn into moire.
   vec2 q=(.764*uv+.556*uv2)*4.32+.337*cos(4.83*uv2+lichen);
   vec4 cell=ns(q);
   float ridge=25.1*cell.x+6.64*cell.y+2.57*lichen;
   float detail=1.-smoothstep(.784,3.57,fwidth(ridge));
   float ridgeH=.5+.5*cos(ridge);
   float wall=mix(.5,ridgeH,detail);
   float valley=pow(1.-ridgeH,4.)*detail;
   float spine=dot(q,vec2(89.,57.))+19.*cell.g;
   float stria=.5+.5*sin(spine)*(1.-smoothstep(.782,2.86,fwidth(spine)));
   vec3 b=microNormal(P,norm,.0081*wall-.0022*valley+.00094*grain);
   float lit=sat(dot(b,key));
   vec3 base=mix(B,B*vec3(.769,1.127,1.201),smoothstep(.29,.746,lichen));
   col=base*(.673+.412*wall-.392*valley+.136*grain+.134*stria);
   col+=vec3(.254,.199,.106)*wall*wall*(.34+grain);
   col*=light*(.674+.461*lit+.139*rim)*(.416+.603*U.y);
  }else if(id==9.){
   vec3 pores=habitatTex(vec2(1.),1.719*uv2+.106*lichen);
   float dotting=n(109.*uv+.537*cos(39.*uv2));
   float pore=1.-smoothstep(.089,.272,dotting);
   float lip=smoothstep(.786,.987,U.y);
   vec3 relief=microNormal(P,norm,.0024*valueOf(pores)-.0017*pore);
   vec3 sponge=mix(B,vec3(.996,.771,.477),.576*lip);
   col=sponge*(.707+.711*pores-.279*pore)*light;
   col*=mix(.061,.741+.376*sat(dot(relief,key)),smoothstep(.019,.635,U.y));
   col+=lip*vec3(.181,.084,.043)*(.41+rim+.446*grain);
  }else{
   // A soft ring of septa radiates from each corallite. Fade to the
   // average pigment once individual cups fall below a screen pixel.
   float scale=id==3.?37.:56.;
   vec2 grid=(.702*uv+.543*uv2)*scale+vec2(.331,-.177)*lichen;
   float aa=clamp(max(length(dFdx(grid)),length(dFdy(grid))),.021,.721);
   grid.x+=.5*mod(floor(grid.y),2.);
   vec2 disk=fract(grid)-.5+.136*(ns(floor(grid)).xy-.5);
   float r=length(disk);
   float lip=1.-smoothstep(.029,.092+.43*aa,abs(r-.324));
   float polyp=1.-smoothstep(.024,.136+.24*aa,r);
   float stria=.5+.5*sin(12.*atan(disk.y,disk.x+.0001));
   float cup=(lip*(.534+.466*stria)-polyp)*(1.-smoothstep(.213,.747,aa));
   float fold=sin(44.*U.y+4.1*lichen+.53*grain);
   vec3 b=microNormal(P,norm,.00071*grain+.00147*cup+.000413*fold);
   float up=sat(dot(b,key));
   vec3 tissue=B*(.727+.252*grain+.217*lichen);
   if(id==3.){
    float margin=smoothstep(.873,.996,U.y);
    tissue*=.493+.479*U.y+.083*fold+.273*cup;
    tissue+=vec3(.386,.261,.169)*margin;
   }else{
    float tip=smoothstep(.704,.986,U.y+.073*(grain-.5));
    tissue*=.513+.617*U.y+.219*cup;
    vec3 newGrowth=id==4.?vec3(.954,.557,.289):vec3(.781,.732,.581);
    tissue=mix(tissue,newGrowth,.357*tip);
   }
   col=tissue*light*(.751+.329*up+.153*rim);
  }
  col*=vec3(.871,.978,1.)*(.773+.286*smoothstep(.26,.95,L.y));
 }
 if(id!=2.){
  // Follow the scad over the sand and over the rear shelf.
  if(abs(L.x)<5.81){
   float shadow=0.;
   for(int i=0;i<8;i++){
    float depthGap=scad[i].y-L.y;
    vec2 q=(L.xz-scad[i].xz+vec2(.063,.049)*depthGap)*vec2(2.67,4.57);
    shadow+=sat(1.-dot(q,q))*smoothstep(.21,.66,depthGap);
   }
   col*=1.-.184*sat(shadow);
  }
  col=mix(col,blue,.024+.143*depth+.146*smoothstep(4.,14.,d));
 }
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
