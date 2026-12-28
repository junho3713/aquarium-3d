import {swimTime,trim} from './swim-rhythm.js'
import * as T from 'three'
import {tankRadius} from './annex-route.js'
import {flow,forage} from './habitat-motion.js'

const {PI,cos,sin,hypot,min,max,abs,pow,sqrt}=Math,tau=2*PI
const stone=0,bed=1,staghorn=2,fan=3,scroll=4,brain=5,sponge=6,button=7

// The lower residents browse a particular shelf and double back through
// its wake. Wrap their short foraging tracks onto the cylindrical pane,
// transforming the tangent too. The upper four roam over all the shelves.
export function islandPose(o,time,i,centre){
 const group=i%4,home=Math.floor(i/4)*PI/2+2.41*group,t=flow(swimTime(time,i+1,
  group===3?'school':group?'graze':'shelter',o.userData),i+1,.83)
 const pulse=t*.58+home
 let angle,radius,yaw
 if(group===3){
  angle=home-.247*t
  radius=2.106+.228*cos(pulse)
  yaw=angle+Math.atan2(-.247*radius,-.228*.58*sin(pulse))
 }else{
  const r=group?2.108:2.231,a=.372*t+2.39*i
  const turn=forage(o.position,a-.217*sin(2*a),i+5,.442*r,.39,group?.224:.117)
  angle=home+o.position.x/r
  radius=r-o.position.z
  yaw=angle+Math.atan2(radius/r*cos(turn),sin(turn))
 }
 o.position.set(radius*cos(angle),1.398+.487*group+.126*sin(pulse),-centre-radius*sin(angle))
 o.rotation.set(.113*sin(t*.64+home),yaw,.153*cos(pulse),'YZX')
 trim(o)
}

// The two shallow habitats share a single indexed buffer. Ring indices
// wrap at the seam, so branch highlights don't break at texture seams.
function substrate(k){
 const xyz=[],tones=[],types=[],shade=[],indices=[]
 function strip(kind,colour,n,m,at,closed=true,cap=false){
  const width=closed?n:n+1,start=types.length
  for(let j=0;j<=m;j++){
   for(let i=0;i<width;i++){
    const [x,y,z,f]=at(i/n,j/m)
    xyz.push(x,y,z)
    tones.push(colour)
    types.push(kind)
    shade.push(f)
    if(!j||!closed&&i===n)continue
    const a=start+(j-1)*width+i,b=a+(i===n-1&&closed?1-n:1)
    indices.push(a,b,b+width,a,b+width,a+width)
   }
  }
  if(cap){
   const end=start+width*m
   for(let i=1;i<width-1;i++)indices.push(end,end+i,end+i+1)
  }
 }
 function finish(shader){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  const shadow=canopy(xyz,types)
  k.add(g,(x,y,z,i)=>{
   const ao=shadow(x,y,z,types[i]),c=tones[i]
   return [c[0]*ao,c[1]*ao,c[2]*ao]
  })
  const uv=g.attributes.uv
  for(let i=0;i<types.length;i++)uv.setXY(i,types[i],shade[i])
  return k.flush(null,false,shader)
 }
 return {strip,finish}
}

// Bake broad contact shadows from the actual upper canopy. Short
// taps catch rubble and ledges while longer taps fall under colonies.
// This never runs during animation or after the reef is built.
function canopy(xyz,types){
 const w=256,field=new Float32Array(w*w)
 const index=(x,z)=>Math.round((x+3)*16)+w*Math.round((-z-5)*16)
 for(let j=0;j<types.length;j++){
  if(types[j]===bed)continue
  const key=index(xyz[j*3],xyz[j*3+2])
  field[key]=max(field[key],xyz[j*3+1])
 }
 const steps=[1,-1,w,-w,2*w+2,2*w-2,-2*w-2,-2*w+2,4,-4,4*w,-4*w]
 return (x,y,z,kind)=>{
  const cell=index(x,z)
  let weight=0
  for(let j=0;j<steps.length;j++){
   const h=field[cell+steps[j]]-y
   const r=j<4?.049:j<8?.137:.236
   weight+=max(0,min(1,(h-r*.134)/r))
  }
  return 1-weight*(kind===stone||kind===bed?.052:.037)
 }
}

const mineral=[[.423,.375,.286],[.317,.355,.343],[.444,.389,.337],[.394,.324,.287]]
const acropora=[[.455,.571,.609],[.273,.572,.509],[.793,.468,.247],[.554,.386,.589],[.588,.638,.421]]
const montipora=[[.849,.333,.186],[.635,.265,.288],[.769,.562,.318],[.379,.641,.435]]
const soft=[[.783,.196,.128],[.674,.185,.286],[.938,.485,.139],[.662,.309,.439]]
const massive=[[.63,.559,.285],[.501,.584,.337],[.248,.614,.529],[.677,.456,.307]]
const buttons=[[.275,.724,.517],[.688,.384,.577],[.873,.541,.218],[.471,.641,.284]]

// Use an independent seed so changing the number of tips and polyps
// cannot move a neighbouring school or change the lagoon formations.
export function tropicalCorals({k,material,centre}){
 let seed=743021
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const range=(a,b)=>a+(b-a)*rand(),choose=arr=>arr[Math.floor(rand()*arr.length)]
 const tone=(rgb,f)=>rgb.map(c=>c*f)
 const {strip,finish}=substrate(k)
 const sand=(x,z)=>x<4?.684+.014*cos(x*4.3-z*2.6)+.012*sin(5.2*z+1.2*x):
  .496+.019*sin(z*2.63-3.1*x)+.012*cos(z*5.3+x)
 const ivory=[.703,.686,.578]
 strip(bed,ivory,64,18,(u,v)=>{
  const r=(tankRadius-.029)*max(.0001,v)
  const x=r*cos(tau*u),z=r*sin(tau*u)-centre
  return [x,sand(x,z),z,1]
 })
 strip(bed,ivory,18,54,(u,v)=>{
  const x=7.895+3.071*u,z=-6.19-10.97*v
  return [x,sand(x,z),z,1]
 },false)

 // Build each reef buttress up from the sand. Irregular lobes,
 // undercuts and local pits replace hard, repeated strata.
 function limestone(x,z,w,d,cap,detail=0){
  const base=sand(x,z)-.117,h=cap-base
  const seed=range(0,tau),sway=range(-.161,.186)
  const n=detail?22:14,m=detail?14:9
  strip(stone,choose(mineral),n,m,(u,t)=>{
   const a=tau*u,b=seed+2.41*t
   const lobe=.117*cos(3*a+b)+.083*sin(5*a-1.2*b)+.044*cos(9*a+1.77*b)
   const nook=sin(8.61*t+1.4*cos(4*a+seed))*.134+.081*sin(19.4*t+5*a+b)
   const r=(1+lobe+nook)*max(.0005,pow(1-t**3,.429))*(.929-.121*t)
   const y=base+h*t+min(.081,h*.158)*sin(PI*t)*(sin(4*a+b)+.46*cos(9*a-b))
   return [x+w*(r*cos(a)+sway*sin(PI*t)),y,z+d*r*sin(a),.35+.65*t]
  },true,true)
 }

 // Broad massive corals with offsets budding out of the parent.
 // A second, smaller profile also builds the broken limestone scree.
 function mound(x,y,z,w,h,d,colour,kind,n=16){
  const p=range(0,tau)
  strip(kind,colour,n,Math.ceil(.56*n),(u,v)=>{
   const a=tau*u,t=PI*(v-.5),r=max(.001,cos(t))
   const roll=.092*cos(3*a+p+v)+.077*sin(6*a+p+3*v)+.035*cos(11*a-p)
   const edge=r*(1+r*roll)
   return [x+w*edge*cos(a),y+h*(sin(t)+.79*roll*r),z+d*edge*sin(a),v]
  })
 }
 function porites(x,y,z,s){
  const c=choose(massive)
  mound(x,y+.119*s,z,.43*s,.367*s,.423*s,c,brain,23)
  for(let j=0;j<5;j++){
   const a=2.4*j,r=range(.152,.26)*s
   mound(x+.281*s*cos(a),y+range(.084,.255)*s,z+.28*s*sin(a),r,1.11*r,r,tone(c,range(.841,1.095)),brain,9)
  }
 }

 // A smooth bent, tapered branch with a thickened growing end.
 // Child branches start on the curved axis of the parent.
 function twig(p,q,r,end,colour,kind,base,tip,terminal){
  const [x,y,z]=p,dx=q[0]-x,dy=q[1]-y,dz=q[2]-z
  const len=hypot(dx,dy,dz)
  const ax=dx/len,ay=dy/len,az=dz/len
  const side=hypot(ax,az)||1
  const ux=az/side,uz=-ax/side
  const vx=ay*uz,vy=az*ux-ax*uz,vz=-ay*ux
  const bend=range(-.116,.116)*len,curl=range(-.117,.039)*len
  function axis(t){
   const f=sin(PI*t)
   return [x+dx*t+f*(bend*ux+curl*vx),y+dy*t+f*curl*vy,z+dz*t+f*(bend*uz+curl*vz)]
  }
  const m=terminal?5:4
  strip(kind,colour,5,m,(u,v)=>{
   const t=terminal?(v===1?1:v*1.147):v
   const [X,Y,Z]=axis(t)
   const w=terminal&&v===1?.00031:(r+(end-r)*t)*(1+.081*sin(12*t+6*u))
   const a=tau*u+.63*t,a1=w*cos(a),a2=w*sin(a)
   return [X+a1*ux+a2*vx,Y+a2*vy,Z+a1*uz+a2*vz,base+(tip-base)*v]
  })
  return axis
 }
 function antlers(x,y,z,s){
  const c=choose(acropora),a0=range(0,tau),lean=range(-.109,.172)
  const origin=[x,y-.042*s,z]
  const point=(r,h,a)=>[x+s*(r*cos(a)+lean*h),y+s*h,z+s*r*sin(a)]
  for(let j=0;j<(s<.7?5:8);j++){
   const a=j*2.4+a0,b=range(.78,1.11),r=j?range(.172,.32):.029,h=j?range(.167,.315):.349
   const elbow=point(r,h,a),stem=twig(origin,elbow,.059*s,.024*s,c,staghorn,.032,.371,false)
   for(let i=0;i<4;i++){
    const angle=a+.784*sin(4.1*i+j),level=b*range(.161,.341)
    const reach=range(.097,.236),tip=point(r+reach,h+level,angle*.34+.66*a)
    const root=stem(.55+.143*i)
    const arm=twig(root,tip,.0251*s,.0138*s,c,staghorn,.273,1,true)
    if(i===1||i===3){
     const start=arm(range(.35,.617)),a1=a+2.38*i
     const q=[start[0]+.09*s*cos(a1),start[1]+s*range(.11,.195),start[2]+.09*s*sin(a1)]
     twig(start,q,.018*s,.011*s,c,staghorn,.47,1,true)
    }
   }
  }
 }
 // Curved gorgonian fans split laterally and taper into a fine network.
 function gorgonian(x,y,z,s,angle){
  const c=choose(soft),ca=cos(angle),sa=sin(angle)
  const lean=range(-.154,.159)
  function at(a,h,b){
   const u=a+lean*h,v=b+.36*a*a+.077*sin(3*h)
   return [x+s*(ca*u-sa*v),y+s*h,z+s*(sa*u+ca*v)]
  }
  const base=at(0,-.073,0),fork=at(.012,.197,.003)
  twig(base,fork,.054*s,.026*s,c,fan,0,.175,false)
  for(let i=0;i<7;i++){
   const gap=(i-3)/3,span=.54*gap+range(-.046,.046),rise=range(.847,1.133)-.357*gap*gap
   const reach=range(-.094,.097)
   const trunk=twig(fork,at(span,rise,reach),.026*s,.0081*s,c,fan,.154,.981,true)
   for(let j=0;j<5;j++){
    const t=.144+j*.148,dir=j%2?1:-1,p=trunk(t)
    const v=.187+(rise-.187)*t,edge=span*(t+.096)+dir*range(.074,.144)
    const b=reach*t+range(-.036,.058)
    const arm=twig(p,at(edge,v+range(.132,.236),b),.0132*s,.0062*s,c,fan,.19+.41*t,.91,true)
    if(j%2||!i||i===6){
     const origin=arm(.483)
     twig(origin,at(edge+dir*.034,v+range(.203,.316),b+.041),.0087*s,.0042*s,c,fan,.57,1,true)
    }
   }
  }
 }

 // Foliose Montipora. Offset, overlapping leaves each unroll from a
 // shared attached base, with wavy margins and a pale curled underside.
 function foliose(x,y,z,s){
  const phase=range(0,tau),c=choose(montipora)
  const steep=range(.517,.872)
  for(let j=0;j<8;j++){
   const start=j*2.39996+phase,arc=range(.805,1.143)
   const reach=range(.513,.743)*(1-j*.064),lift=.164+.05*j
   strip(scroll,tone(c,range(.79,1.154)),16,7,(u,v)=>{
    const end=v>.96,t=end?.948:v*7/6
    const a=start+arc*(u*2-1)*(1-.242*t)+.36*t
    const frill=.064*sin(9*a+phase)+.041*cos(14*a+.62*j)+.035*sin(22*a)
    const r=reach*(.096+.904*t)*(.31+.69*pow(sin(PI*u),.37)+frill)
    const h=lift*t+steep*t*t*.171+frill*t+.132*r*sin(a+phase)
    return [x+s*r*cos(a),y+s*(h-.048-(end?.037:0)),z+s*r*sin(a),t]
   },false)
  }
 }

 function cups(x,y,z,s,kind){
  const c=choose(kind===button?buttons:soft)
  const n=kind===button?10:7
  mound(x,y-.081*s,z,.398*s,.134*s,.393*s,tone(c,.511),stone,10)
  for(let j=0;j<n;j++){
   const a=2.39996*j,off=s*.267*sqrt(j/n)
   const h=s*range(.131,.21)*(kind===button?1:2.1)
   const w=s*range(.054,.087),t=s*range(.028,.141)
   const X=x+off*cos(a),Z=z+off*sin(a)
   if(kind===sponge){
    strip(kind,tone(c,range(.782,1.134)),11,7,(u,v)=>{
     const [radius,level,f]=[[1,-.23,.18],[.77,.14,.49],[.756,.531,.64],[.94,.957,.82],
      [.908,1,1],[.691,1,.96],[.564,.853,.237],[.013,.39,0]][Math.round(7*v)]
     const b=tau*u+.63*v,r=w*radius*(1+.095*sin(4*b+j)+.065*sin(6*b-2*v))
     return [X+t*level*cos(a)+r*cos(b),y+h*(level+.055*sin(3*b)*v),Z+t*level*sin(a)+r*sin(b),f]
    })
   }else{
    strip(kind,tone(c,range(.86,1.137)),16,5,(u,v)=>{
     const [radius,level,f]=[[.56,-.27,0],[.716,.652,.431],[1,.98,.718],
      [1.42,1.24,1],[.812,1.04,.79],[.003,.926,.197]][Math.round(v*5)]
     const b=tau*u,frill=(.504+.496*cos(8*b))*(v===.6?1:0)
     const r=w*(radius-.418*frill)
     return [X+r*cos(b),y+h*(level-.206*frill),Z+r*sin(b),f]
    })
   }
  }
 }

 // The island's three leading shelves meet the anemone pedal discs.
 // Keep the outer racetrack and their tentacles free of new branches.
 limestone(.094,-centre+.074,.838,.768,2.267,1)
 limestone(-.486,-centre-.203,.486,.453,1.947,1)
 limestone(.523,-centre+.021,.342,.442,1.926,1)
 limestone(-.394,-centre+.437,.528,.396,1.656,1)
 antlers(.094,2.227,-centre+.074,1.172)
 gorgonian(-.486,1.891,-centre-.203,.824,.496)
 foliose(.523,1.874,-centre+.021,.976)
 porites(-.394,1.594,-centre+.437,.931)
 for(let j=0;j<3;j++){
  const a=tau*j/3+.32
  limestone(1.48*cos(a),-centre-1.48*sin(a),.481,.479,1.076,1)
 }
 for(let j=0;j<9;j++){
  const a=tau*Math.floor(j/3)/3+.32+.724+.324*(j%3)
  const r=j%3===1?1.21:1.031
  const x=r*cos(a),z=-centre-r*sin(a)
  const cap=[1.458,1.168,1.276,1.161,1.306,1.482,1.362,1.263,1.534][j]
  limestone(x,z,.316,.321,cap)
  const kind=[scroll,brain,button,sponge,button,staghorn,brain,sponge,scroll][j]
  if(kind===brain)porites(x,cap-.053,z,.669)
  else if(kind===scroll)foliose(x,cap-.038,z,.642)
  else if(kind===staghorn)antlers(x,cap-.038,z,.743)
  else cups(x,cap-.049,z,.679,kind)
 }

 // Groups on the wall tank alternate high promontories and open runs of
 // blue. A deep gap behind the middle pane lets silhouettes read cleanly.
 const wall=[
  [6.81,1.47,brain,.815],[7.411,1.861,fan,1.012],[7.89,1.586,scroll,.877],
  [8.443,1.216,staghorn,.793],[9.106,1.549,brain,1.011],[9.827,2.307,staghorn,1.182],
  [10.347,2.124,scroll,.891],[10.871,1.548,fan,1.077],[11.32,1.277,scroll,1.134],
  [11.893,.931,sponge,.816],[12.426,1.154,brain,.837],[13.026,1.781,staghorn,1.133],
  [13.632,2.165,fan,1.27],[14.198,2.016,scroll,1.026],[14.676,1.533,brain,.924],
  [15.37,1.181,staghorn,.857],[15.998,1.667,scroll,1.055],[16.434,1.892,staghorn,.96]
 ]
 for(const [d,cap,kind,s] of wall){
  const x=range(10.182,10.315),z=-d
  limestone(x,z,.504,range(.448,.633),cap,1)
  const base=cap-.043
  if(kind===fan)gorgonian(x,base,z,s,PI*.5+range(-.226,.206))
  else if(kind===brain)porites(x,base,z,s)
  else if(kind===staghorn)antlers(x,base,z,s)
  else if(kind===scroll)foliose(x,base,z,s)
  else cups(x,base,z,s,kind)
 }
 for(let i=0;i<25;i++){
  const x=range(9.734,9.894),z=-7.123-.399*i
  const cap=range(.691,1.34)
  limestone(x,z,.217,.311,cap)
  const kind=[button,brain,scroll,sponge,staghorn][i%5]
  if(kind===brain)porites(x,cap-.036,z,.512)
  else if(kind===scroll)foliose(x,cap-.036,z,.412)
  else if(kind===staghorn)antlers(x,cap-.036,z,.449)
  else cups(x,cap-.041,z,.614,kind)
 }

 // Coarse chips settle along the foot of both banks, with bare sand
 // left in front of them for the lowest fish to turn above.
 for(let i=0;i<106;i++){
  const island=i<43,a=range(0,tau),r=range(1.265,2.417)
  const x=island?r*cos(a):range(8.191,9.684)
  const z=island?-centre+r*sin(a):range(-16.88,-7.143)
  const w=.038+.137*rand()**2
  mound(x,sand(x,z)-.009,z,w,w*range(.36,.781),w*.773,
   tone(choose(mineral),range(.572,1.54)),stone,6)
 }
 // Ruffled tiers on the deeper flank of each reef.
 for(const [x,y,z,w] of [[-.39,1.63,-centre-.41,.563],[.37,1.616,-centre-.33,.48],
  [10.16,1.1,-9.21,.52],[10.21,1.36,-12.83,.598],[10.12,1.31,-15.77,.54]]){
  for(let i=0;i<4;i++){
   const c=i%2?[.871,.389,.191]:[.967,.603,.31]
   strip(scroll,c,12,3,(u,v)=>{
    const a=tau*u,r=w*(.054+.94*v)*(1+.09*sin(5*a+i))*(1-.127*i)
    return [x+r*cos(a)+.038*i,y+.143*i+.19*v+.051*sin(4*a+x+i)*v,
     z+r*sin(a),.39+.73*v]
   })
  }
 }
 // Keep the shared sequence at the first lagoon sample used before
 // these two gardens acquired their own generator.
 for(let j=0;j<5615;j++)k.rnd()
 return finish(material(reefSkin,surge))
}

// Only the soft branches and open polyps move. A single displacement
// field keeps adjacent branch junctions and the growing rims together.
const surge=`
 if(U.x==3.||U.x==7.){
  float a=.838*t+.74*p.x+.68*p.z+1.74*p.y;
  float tip=smoothstep(.26,1.,U.y);
  float reach=tip*(U.x==3.?.018:.006);
  p.x+=reach*(sin(a)+.31*sin(1.81*a));
  p.z+=reach*cos(a+.28*t);
  norm.y-=reach*1.74*cos(a)*norm.x;
 }
`

const reefSkin=`
 float kind=floor(U.x+.5);
 float growth=U.y;
 vec2 plane=L.xz+L.y*vec2(.814,.639);
 vec2 crossPlane=L.xy+L.z*vec2(-.418,.681);
 float patchiness=fb(plane*3.7+.31*sin(4.1*crossPlane));
 float fine=n(178.*crossPlane+92.*plane);
 float speck=n(68.*plane+.87*patchiness);
 float ca=caustic(P,1.74);
 float edge=pow(sat(1.+dot(norm,rd)),3.);
 float height=smoothstep(.36,2.91,L.y);
 float light=.856+.653*ca;
 float shaft=pow(sat(fb(vec2(.982*L.z+.46*L.x-.35*L.y+.041*t,.19*L.y-.033*t))+.047),4.);
 float shine=.239+.761*height;
 vec3 sunlight=normalize(vec3(-.31,.91,.43));
 if(kind==0.){
  // Coralline algae, olive encrustation and pale exposed limestone.
  // Warp two oblique projections to break up parallel texture bands.
  vec2 warp=vec2(patchiness,speck)*vec2(.172,.018);
  vec3 rock=.57*habitatTex(vec2(1.),.517*plane+warp)+
            .43*habitatTex(vec2(1.),.714*crossPlane-warp.yx);
  float porous=n(plane*57.+.213*cos(crossPlane*107.));
  float pit=1.-smoothstep(.12,.427,porous);
  float rough=valueOf(rock);
  vec3 nn=microNormal(P,norm,.014*rough+.0028*fine-.0036*pit);
  float sunward=sat(dot(nn,sunlight));
  float living=smoothstep(.362,.616,patchiness+.154*(speck-.5));
  float crust=smoothstep(.59,.78,patchiness+.12*(porous-.5));
  vec3 mineral=B*(.446+1.79*rock)*(.702+.53*porous-.26*pit);
  mineral*=mix(vec3(1.),vec3(.59,1.23,.747),living);
  mineral*=mix(vec3(1.),vec3(1.914,.423,1.08),crust);
  col=mineral*(.434+.617*sunward+.211*top+.187*fine)*(.653+.382*growth);
  col+=mineral*vec3(.32,.206,.139)*smoothstep(.59,.845,rough+.176*fine);
 }else if(kind==1.){
  float drift=.5+.5*cos(23.*L.z+5.*L.x+6.6*patchiness);
  float grit=n(L.xz*322.);
  float shell=smoothstep(.809,.977,speck);
  col=B*(.737+.259*grit+.052*drift+.115*patchiness-.167*shell);
  float fade=L.x>4.?smoothstep(9.2,10.61,L.x):1.-smoothstep(1.1,2.24,length(L.xz+vec2(0.,13.4)));
  col*=1.-.42*fade;
 }else{
  // Corallites are warped in place and antialiased at the scale of
  // each footprint. Soft radial septa catch the moving caustics.
  float size=kind==5.?17.:kind==4.?48.:77.;
  vec2 grid=(plane*.64+crossPlane*.59)*size+.34*vec2(speck,patchiness);
  grid.x+=.5*mod(floor(grid.y),2.);
  vec2 point=fract(grid)-.5+.163*(ns(floor(grid)).xy-.5);
  float radius=length(point);
  float aa=clamp(max(length(dFdx(grid)),length(dFdy(grid))),.027,.72);
  float ring=1.-smoothstep(.028,.083+.38*aa,abs(radius-.33));
  float mouth=1.-smoothstep(.022,.151+.22*aa,radius);
  float lines=.5+.5*sin(14.*atan(point.y,point.x+.0001));
  float detail=1.-smoothstep(.236,.714,aa);
  float cup=(ring*(.68+.32*lines)-mouth)*detail;
  float fold=sin(88.*growth+patchiness*12.+2.46*speck);
  vec3 nn=microNormal(P,norm,.00053*fine+.00123*cup+.00046*fold);
  float lit=sat(dot(nn,sunlight));
  float glow=.114*edge+.104*abs(dot(nn,sunlight));
  vec3 tissue=B*(.714+.246*fine+.241*patchiness);
  if(kind==2.||kind==3.){
   float tip=smoothstep(.661,.98,growth);
   float stem=.523+.573*growth;
   vec3 ivory=kind==2.?vec3(.897,.882,.723):vec3(.94,.619,.304);
   tissue*=stem*(.893+.243*speck+.218*cup);
   tissue=mix(tissue,ivory,.487*tip);
   tissue+=B*(kind==3.?.346:.179)*tip;
  }else if(kind==4.){
   float margin=smoothstep(.892,.998,growth);
   tissue*=.622+.364*growth+.099*fold+.25*cup;
   tissue+=margin*vec3(.356,.296,.223);
  }else if(kind==5.){
   tissue*=.839+.418*cup+.181*speck;
   tissue+=vec3(.167,.168,.061)*ring*detail;
  }else if(kind==6.){
   tissue*=.046+.956*growth;
   tissue+=vec3(.282,.138,.077)*smoothstep(.784,.986,growth);
  }else{
   tissue*=.121+1.138*growth;
   tissue+=vec3(.363,.266,.105)*smoothstep(.723,.963,growth);
  }
  col=tissue*(.581+.392*lit+.16*top+glow);
 }
 col*=light*(.798+.315*shine);
 col+=vec3(.092,.226,.2)*shaft*(.49+.79*height);
 col*=vec3(.851,.967,1.);
 col=mix(col,vec3(.021,.344,.477),.024+.244*smoothstep(3.,12.,d));
`
