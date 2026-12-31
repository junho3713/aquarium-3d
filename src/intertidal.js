import {BufferGeometry,Float32BufferAttribute} from 'three'
import {gridNormals} from './mesh-build.js'
import {sculpt,ease,tau} from './brook-kit.js'
const {sin,cos,PI,abs,min}=Math
const wood=[.303,.216,.143]

// Share the height function with everything that takes root in the sand.
// A gap through the shoal leaves a view of the sea between the headlands.
export function sandbar(x,z,floor){
 const shore=6.17+2.82*(1-ease(.38,3.68,abs(x-.38)))+.22*sin(1.8*x+.7)+.104*cos(x*3.1)
 const relief=.058*sin(2.7*x-z)+.024*cos(7*x+4*z)
 const sand=2.133+.43*Math.tanh(1.54*(-z-shore))+relief
 const cove=ease(.34,3.58,abs(x-.38+.19*sin(4*z)))
 const shoal=sand-(1-cove)*(1.263+.089*cos(7*x+3*z))
 return floor+ease(4.84,6.33+.46*(1-cove)+.16*cos(3*x),-z)*(shoal-floor)
}

// Append all the leaves in one buffer. A shared vertex at each point
// keeps the folded tip intact during wind deformation. The palm fingers
// have a straight edge and only need two vertices per cross section.
function canopy(k,plant){
 const xyz=[],indices=[],pigment=[],flex=[]
 function leaf(shape,col,straight=false){
  const base=flex.length
  function point(u,v){
   const [x,y,z]=shape(u,v)
   xyz.push(x,y,z)
   pigment.push(col)
   flex.push(.618+.411*v)
  }
  if(straight){
   for(let side=0;side<=2;side++){
    point(0,side*.5)
    point(1,side*.5)
   }
   for(let a=base;a<base+4;a+=2)indices.push(a,a+1,a+3,a,a+3,a+2)
  }else{
   point(.5,0)
   for(const v of [.29,.663]){
    point(0,v);point(.5,v);point(1,v)
   }
   point(.5,1)
   for(let i=1;i<=2;i++){
    const a=base+i
    indices.push(base,a+1,a,a,a+1,a+4,a,a+4,a+3,a+3,a+4,base+7)
   }
  }
 }
 const hosts=plant({...k,leaf})
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(xyz,3))
 g.setIndex(indices)
 gridNormals(g)
 k.add(g,(x,y,z,i)=>pigment[i],9,(x,y,z,i)=>flex[i])
 return hosts
}

// Each leaf curls along its midrib. Fold the edges down to leave a
// highlight along one side, with a different exposure at the base.
function rosette(k,x,y,z,size,count,thin=false){
 const phase=k.roll(0,tau)
 for(let j=0;j<count;j++){
  const a=phase+2.4*j,c=cos(a),s=sin(a),rank=j/count
  const span=size*k.roll(.55,1.04)*(1-.66*rank),rise=size*(.44+.41*rank)
  const w=size*(thin?.046:.127)*k.roll(.65,1.28)
  const leaf=k.tint(thin?[.357,.538,.167]:[.167,.437,.174],k.roll(.69,1.23))
  k.leaf((u,v)=>{
   const f=(2*u-1)*w*(thin?1-v**2:sin(PI*v)**.72)
   const r=span*(.55*v+.45*v*v)
   return [x+r*c-f*s,y+v*(rise+span*(1.12-1.62*v))-.51*abs(f),z+r*s+f*c]
  },leaf)
 }
}

function palms(k){
 const {line,oval}=sculpt(k)
 for(const [x,z,h,lean,spread] of [[-5.82,-6.88,1.92,1.08,1],[-4.39,-7.72,1.38,1.04,.72],
  [5.39,-6.97,2.14,-1.39,1.08],[6.23,-7.49,1.67,-.12,.83]]){
  const ground=sandbar(x,z,.25),y=ground+h,X=x+lean,Z=z+.4
  line([[x,ground-.29,z,1.49],[x+.22*lean,ground+.21*h,z+.1,1.03],[x+.74*lean,ground+.55*h,z+.24,.85],
   [X-.051*lean,y-.27,Z-.05,.69],[X,y,Z,.89]],.113*spread,[.47,.367,.225],10,10,4)
  for(let j=0;j<6;j++){
   const a=2.4*j
   oval(X+.115*cos(a),y-.069-.071*sin(2*a),Z+.115*sin(a),.077,.116,.078,[.484,.49,.139],9,a,7,5)
  }
  for(let l=0;l<13;l++){
   const a=x+2.399*l,span=spread*(1.09+.82*abs(cos(l*.91)))*(l<10?1:.65)
   const c=cos(a),s=sin(a),drop=l<10?k.roll(.41,1.08):.07
   const point=(u,v)=>{
    const w=sin(PI*u)**.62*v*span*.19
    return [X+span*u*c-w*s,y+.55*sin(u*2.71)-u*u*drop-.82*abs(w),Z+s*span*u+w*c]
   }
   for(let j=0;j<16;j++)for(const side of [-1,1]){
    const extent=k.roll(.73,1.14)
    k.leaf((u,v)=>point(min(.997,(j+u*.86)/17+.087*v),side*v*extent),
     k.tint([.266+.089*cos(a),.456+.087*sin(l),.088],k.roll(.74,1.19)),true)
   }
   line([0,.28,.52,.76,.99].map(u=>[...point(u,0),1-u]),.029,[.396,.489,.168],9,5,2)
  }
 }
}

export const coralBeach=k=>canopy(k,plantBeach)
function plantBeach(k){
 const {roll}=k
 palms(k)
 for(const [cx,cz,r] of [[-5.65,-7.36,1.25],[-3.65,-7.71,.92],[4.04,-7.62,1.06],[6.18,-7.12,1.21]]){
  for(let j=0;j<18;j++){
   const a=2.399*j,radius=r*roll(.23,1.19)
   const x=cx+radius*cos(a),z=cz+.51*radius*sin(a),y=sandbar(x,z,.25)
   if(abs(x)>6.83||y<2.21)continue
   const w=roll(.17,.43)
   if(j%4===0)k.blob(x,y-.05,z,w,w*1.12,w*.78,[.342,.281,.218],1,1)
   else rosette(k,x,y-.061,z,roll(.33,.85),11,j%3===0)
  }
 }
 // Retain the cap meshes until their coral sockets have been placed.
 const shelves=[]
 for(const side of [-1,1])for(let j=0;j<12;j++){
  const x=.38+side*roll(1.49,4.21),z=roll(-7.41,-5.11)
  const y=sandbar(x,z,.25),w=roll(.171,.457)
  if(y>1.5)continue
  // Widen the foot down to the channel floor. The downhill side is
  // visible from below as well as through the glass on the front.
  const peak=y+.66*w
  k.add(k.grid(11,5,(u,v)=>{
   const a=u*tau,lip=ease(.76,1,v)
   const r=w*(1.69-.719*v+.11*cos(5*a+j)+.064*sin(3*a+24*v))*(1-lip)
   return [x+r*cos(a),.063+(peak-.063)*v+.14*r*cos(3*a)*v,z+r*sin(a)*.809]
  }),[.531,.486,.344],1,(x,h)=>.51+.49*ease(.16,peak,h))
  const rock=k.blob(x,peak-.161*w,z,w,.347*w,w*.879,[.613,.553,.387],1,1)
  shelves.push({rock,x,z,w})
 }
 // A sun-bleached, half-buried limb washed up along the berm.
 const {line}=sculpt(k),drift=[.611,.509,.369]
 const at=(x,z,r)=>[x,sandbar(x,z,.25)+.042,z,r]
 line([at(-4.84,-6.04,1.12),at(-4.01,-6.39,1),at(-3.44,-6.6,.71),at(-2.71,-6.91,.27)],.089,drift,3,7,3)
 line([at(-3.93,-6.41,.83),[-3.81,2.54,-6.44,.48],[-3.38,2.68,-6.39,.19]],.066,drift,3)
 for(let j=0;j<122;j++){
  const x=roll(-6.87,6.87),z=roll(-8.17,-5.66),y=sandbar(x,z,.25)
  if(y<1.97)continue
  const w=roll(.029,.154)
  k.blob(x,y,z,w,.57*w,w*.9,k.pick([[.91,.839,.691],[.613,.504,.361],[.466,.367,.236]]),1,0)
 }
 // Leafy edges and small patches of seagrass leave the central lane
 // and all five hermit crab tracks clear.
 for(let j=0;j<34;j++){
  const x=roll(3.98,6.47)*(j%2?1:-1)
  rosette(k,x,.209,roll(-4.91,-.76),roll(.146,.289),8,true)
 }
 return shelves
}

// Mudflats have an uneven, gently eroded lip around a level feeding
// area. Preserve the height of the mudskippers' and crabs' footsteps.
export function mudflat(dx,dz){
 const r=Math.hypot(dx/1.371,dz)
 const edge=r+(.067*sin(6*dx+8*dz)+.043*cos(13*dx-4*dz))*ease(.61,.92,r)
 return .217+1.565*(1-ease(.584,1.02,edge))+.003*sin(7*dx+8*dz)
}

// Small mats of decaying litter lie flat on the feeding platforms. Keep a
// lane for the skippers' feet. Shape and colour are baked once with the bank.
function wrack(k){
 const spots=[
  [-.535,.237,.13,-.39],[-.409,.243,.084,.63],[-.206,.341,.137,.32],[.258,.414,.093,-.72],
  [.531,.245,.143,.51],[.62,.162,.091,1.68],[.054,-.364,.153,.08],[-.26,-.42,.096,-.826],
  [-.43,-.291,.175,.56],[.372,-.241,.108,1.43],[.546,-.257,.087,1.03]
 ]
 const ochres=[[.489,.223,.067],[.298,.212,.132],[.638,.451,.126],[.381,.319,.082]]
 for(const [x,z,turn] of [[2.86,-2.36,1],[-3.4,-2.89,-1]]){
  for(const [i,[a,b,len,angle]] of spots.entries()){
   const cx=a*turn,cz=b*turn
   // Clear the feeding claws and the two jump lanes on the opposite bank.
   if(turn>0&&(i===4||i===8)||turn<0&&(i===2||i===5||i===6||i===9))continue
   const theta=turn*angle+.12*sin(i),c=cos(theta),s=sin(theta)
   const blade=k.grid(8,4,(u,v)=>{
    const rib=sin(PI*u),width=(v-.5)*(.36+.069*cos(i*5))*rib**.65
    const dx=cx+len*((u-.5)*c-(.087*rib+width)*s)
    const dz=cz+len*((u-.5)*s+(.087*rib+width)*c)
    // Both blade margins meet at the curled tip and the buried stem.
    const curl=width*(u-.5)*.084*sin(i*4.7)+.021*abs(width)
    const h=.0004+len*(rib*(.009+.186*abs(width))+(.046+.028*cos(i))*u**5)+curl
    return [x+dx,mudflat(dx,dz)+h,z+dz]
   })
   k.add(blade,(x,y,z,j)=>k.tint(ochres[(i+(turn>0?2:0))%4],.721+.31*(j%9)/8),11,
    (x,y,z,j)=>Math.floor(j/9)*.5-1)
  }
 }
}

export const mangroves=k=>canopy(k,plantMangroves)
function plantMangroves(k){
 const {line}=sculpt(k),{roll}=k
 function spray(x,y,z,a,len,w,rise,color){
  const c=cos(a),s=sin(a)
  k.leaf((u,v)=>{
   const offset=(2*u-1)*w*sin(v*PI)**.65
   return [x+c*len*v-s*offset,y+rise*v+sin(v*PI)*len*.29-.49*abs(offset),z+s*len*v+c*offset]
  },color)
 }
 for(const [x,z,size] of [[-5.56,-3.414,1.17],[-4.26,-6.25,.97],[-2.68,-7.42,.66],
   [.82,-7.29,.83],[3.93,-6.08,1.03],[5.74,-3.458,1.16]]){
  const lean=.472*sin(x)
  const stem=(y)=>x+lean*(y-2.23)*.47+.071*sin(y*4)
  line([2.23,2.71,3.24,3.96,4.36,4.67].map((h,i)=>[stem(h),h,z,1.41-.219*i]),.194*size,wood,3,10,3)
  for(let j=0;j<10;j++){
   const a=j*2.399+x,d=cos(a)*1.29*size*roll(.73,1.38),b=sin(a)*.97*size
   const h=2.55+j*.091,root=roll(.071,.124)*size
   const knee=[x+.87*d,1.713+.277*sin(a),z+b,.62]
   line([[stem(h),h,z,1.12],[x+.46*d,2.27+.44*cos(a),z+.56*b,.84],knee,
    [x+d,1.038,z+b*1.21,.456],[x+d*1.21,.189,z+b*1.31,.253]],root,wood,3,7,3)
   line([knee,[knee[0]+.366*sin(a),1.16,knee[2]-.309*cos(a),.55],
     [knee[0]+.51*sin(a),.182,knee[2]-.47*cos(a),.176]],root*.69,wood,3,5,2)
  }
  for(let j=0;j<6;j++){
   const a=j*2.399+x,l=roll(1.06,1.8),dx=cos(a)*l,dz=sin(a)*l*.72
   const X=stem(4.2)+dx,Y=4.23+.33*cos(2*a),Z=z+dz
   line([[stem(3.27),3.27,z],[X-.57*dx,Y-.41,Z-.52*dz,.63],[X,Y,Z,.27]],.121,wood,3,6,3)
   for(let c=0;c<6;c++){
    const theta=a+2.4*c,bx=X+.56*cos(theta),by=Y+roll(-.04,.47),bz=Z+.56*sin(theta)
    line([[X,Y,Z],[bx,by,bz,.163]],.036,wood,3,4,1)
    const hue=roll(.247,.449)
    for(let m=0;m<10;m++){
     const dir=m*2.4+theta
     spray(bx,by,bz,dir,roll(.289,.618),roll(.083,.197),roll(-.193,.253),
      k.tint([.144,hue,.069],roll(.64,1.29)))
    }
   }
   // Exposed aerial roots with climbing foliage catch the backlight.
   if(j%2===0){
    const end=roll(2.22,3.53)
    const at=v=>[X+.19*sin(v*4),Y+(end-Y)*v,Z+.137*sin(6*v),1-.83*v]
    line([0,.25,.5,.75,1].map(at),.019,wood,3,4,2)
    for(let m=0;m<7;m++){
     const [bx,by,bz]=at(m/10)
     spray(bx,by,bz,a+m*2.39,.167,.073,-.091,[.231,.472,.128])
    }
   }
  }
  rosette(k,stem(3.02),2.914,z+.12,roll(.54,.87),16,true)
 }
 // Ferns and young trees behind the intertidal shelf.
 for(let j=0;j<88;j++){
  const x=roll(-6.87,6.87),z=roll(-8.24,-7.16)
  rosette(k,x,1.594,z,roll(.387,1.082),9,j%3!==0)
  if(j%4===0){
   const h=roll(.61,1.48)
   line([[x,1.6,z],[x-.084,1.68+.52*h,z+.083,.81],[x+.14,1.68+h,z,.21]],.028,wood,3,5,2)
   for(let m=0;m<10;m++)spray(x+.14-.03*m,1.68+h-.038*m,z+.055,m*2.4,.337,.098,.073,[.272,.451,.096])
  }
 }
 // Submerged forks behind the clear central channel catch the light
 // through the canopy without encroaching on any of the fish circuits.
 for(const [x,z,sg] of [[-2.68,-7.42,1],[.82,-7.29,-1],[3.93,-6.08,-1]]){
  for(let j=0;j<4;j++){
   const knee=[x+sg*(.57+.41*j),1.63-.19*j,z+.54+.08*j,.67]
   const foot=[knee[0]+sg*(.57+.25*sin(j*3)),.16,z+1.32,.248]
   line([[x,2.58+.157*j,z,1],[x+sg*.42,2.16+.036*j,z+.32,.94],knee,
    [foot[0]-.16*sg,.534,z+1.07,.374],foot],.086-j*.011,wood,3,6,2)
   line([knee,[knee[0]-.11,.76,knee[2]+.33,.354],[knee[0]-.29,.164,z+.71,.13]],.049,wood,3,5,2)
  }
 }
 wrack(k)
 // Retain the original hunting perch and its aim point.
 line([[-4.36,3.472,-4.63],[-3.28,3.445,-3.504,.75],[-1.64,3.143,-2.714,.39],[-.511,2.867,-2.346,.05]],.086,wood,3,8,5)
 line([[-4.26,3.27,-6.25],[-4.53,3.39,-5.43,.88],[-4.36,3.472,-4.63,.68]],.132,wood,3,8,4)
 for(let j=0;j<25;j++){
  const u=j/25
  spray(-3.21+2.421*u,3.455-.469*u,-3.438+1.14*u,j*2.39,roll(.19,.355),.078,roll(-.13,.17),[.264,.486+.076*cos(j),.111])
 }
 for(const [cx,cz] of [[2.86,-2.36],[-3.4,-2.89]]){
  for(let j=0;j<39;j++){
   const a=j*2.399,rx=roll(.672,.832),dx=1.37*rx*cos(a),dz=rx*sin(a)
   const x=cx+dx,z=cz+dz,y=mudflat(dx,dz)
   if(dz<.24||abs(x)<2.42)continue
   // Frame both mud banks with taller roots at the sides. A single high
   // shoot in front of either landing site can obscure an entire fish.
   const h=roll(.182,.662)*(.41+.59*ease(.346,.899,abs(dx)))
   line([[x,y-.117,z,1.7],[x+.04,y+h*.619,z+.07,.74],[x+.052,y+h,z+.1,.267]],.024,wood,3,5,2)
   if(j%3===1)rosette(k,x+.04,y+h-.068,z+.1,.193,5)
  }
 }
 for(let j=0;j<65;j++){
  const x=roll(4.37,6.78)*(j%2?1:-1)
  rosette(k,x,.177,roll(-5.23,-.49),roll(.284,.913),10,true)
 }
}

export const islandSky=`
  float ridge=.165+.197*fb(vec2(q.x*12.7,3.5))+.046*sin(q.x*25.);
  ridge*=.39+.61*smoothstep(.02,.31,abs(q.x-.12));
  float shadow=fb(vec2(q.x*53.-h*8.,h*11.))+.31*fb(q*213.);
  horizon=mix(vec3(.204,.506,.556)+.27*shadow,horizon,smoothstep(ridge-.004,ridge+.005,h));
  float slope=.09+.146*fb(vec2(q.x*21.9,8.1))+.036*cos(q.x*37.);
  slope*=smoothstep(.052,.486,abs(q.x+.089));
  vec3 cap=mix(vec3(.051,.311,.319),vec3(.365,.577,.351),shadow)*(.76+.25*fb(q*251.));
  horizon=mix(cap,horizon,smoothstep(slope-.003,slope+.005,h));
  float ocean=n(vec2(q.x*26.,h*389.+.711*t));
  vec3 seaLine=mix(vec3(.039,.507,.649),vec3(.347,.821,.813),ocean)+.216*smoothstep(.78,.921,ocean);
  horizon=mix(seaLine,horizon,smoothstep(.023,.027,h));`

export const coastalSurface=`
  if(type==9.)col*=U.y*(.82+.329*noiseA+.191*speck);
  if(type==10.){
   float band=fract(13.6*L.y+L.x+.22*noiseA);
   col*=.63+.28*grain+.26*speck+.32*smoothstep(.04,.17,band);
  }`
export const tidalShade=`
  if(type==11.){
   float ridge=1.-smoothstep(.012,.061+fwidth(U.y),abs(U.y));
   float veins=sin(321.*L.x+133.*L.z-4.*abs(U.y)+noiseA*4.);
   float dry=smoothstep(.774,.984,abs(U.y)+.27*speck);
   col*=.58+.42*grain+.147*noiseA+.312*ridge+.143*veins*nearBed;
   col+=vec3(.142,.071,.013)*dry*grain;
   col*=.814+.149*smoothstep(.0,.818,patina);
  }
  if(type==3.){
   col=mix(col,col*vec3(.462,.579,.514),1.-smoothstep(1.57,1.989,L.y+.192*(noiseA-.5)));
   col+=vec3(.111,.135,.074)*smoothstep(.54,.85,patina)*noiseA;
  }
  if(type==0.||type==1.){
   float damp=1.-smoothstep(eastLevel-.042,eastLevel+.137,L.y+.076*grain);
   col*=1.-damp*.214;
   col*=.793+.256*noiseA+.128*grain;
   if(L.y>1.49&&type==0.){
    vec2 pits=L.xz*5.;
    vec4 seed=ns(floor(pits));
    float r=length(fract(pits)-.22-.56*seed.xy);
    col*=1.+seed.w*seed.w*(.26*exp(-54.*r*r)-1.11*exp(-201.*r*r));
   }
  }
  float canopy=n(L.xz*.84+L.y*.16+noiseA*.36);
  col*=.824+.326*smoothstep(.23,.784,canopy);
`
export const beachShade=`
  if(type==12.){
   float grains=texture(randomMap,L.xz*1.62).g;
   float band=smoothstep(.16,.92,cos(29.*U.y+2.51*grain+.93*speck))*smoothstep(.194,.437,U.y);
   col*=vec3(1.33,1.085,.978)*(.456+.317*speck+.16*noiseA+.536*grains)*(1.-.339*band);
   col+=vec3(.561,.478,.36)*smoothstep(.68,.847,.61*grains+.39*speck)*top;
  }
  if(type==1.){
   // Pink encrusting patches interrupt the algae on the sunlit rock.
   float reef=.53*noiseA+.33*patina+.14*grain+.09*speck;
   float growth=smoothstep(.581,.705,reef)*sub;
   vec3 encrusted=mix(vec3(.607,.197,.231),vec3(.841,.439,.344),grain);
   col=mix(col,encrusted*(.42+.29*noiseA+.49*lit),.76*growth);
   col+=vec3(.128,.146,.039)*smoothstep(.31,.61,patina)*top;
   col*=mix(.841+.422*U.y,.32+.951*U.y,sub);
  }
  if(type==0.){
   // Cross-lit fine sand in the channel, gradually coarser on the bank.
   float flats=1.-smoothstep(.448,1.34,L.y);
   // Angular cuts in the submerged limestone bank break up the smooth
   // sand slope. Keep the palm beach and the wet line above it intact.
   float bank=sub*smoothstep(.29,.72,L.y)*(1.-smoothstep(1.77,2.1,L.y));
   float cut=L.y*13.7+L.x*3.1+1.12*patina+noiseA*1.97;
   float seam=smoothstep(.58,.99,sin(cut));
   float pockets=smoothstep(.36,.67,noiseA+.174*grain-.137*seam);
   col*=mix(vec3(1.),vec3(.417,.564,.512)+vec3(.59,.45,.29)*pockets,bank);
   col*=mix(U.y,1.,.3*bank)*(1.-.25*seam*bank);
   float bar=L.z*19.+L.x*3.31+3.43*sin(L.x*1.51+L.z*.97)+.87*patina;
   float swash=sin(bar)*.071+.043*sin(2.*bar-.917)+.025*sin(bar*2.97+grain);
   // Pale carbonate sand picks up the turquoise skylight on the flats.
   // Leave the warmer line of damp beach above the water untouched.
   col*=mix(vec3(1.),vec3(1.192,1.177,1.389),flats)*(1.+flats*swash);
   if(L.y<.56&&L.z> -4.46){
    // The ray's rippling disc casts a broad penumbra on the sand.
    for(int j=0;j<2;j++){
     vec4 body=rayShadows[j];
     vec2 q=(L.xz-body.xy)*body.w;
     if(dot(q,q)<1.63){
      float c=cos(body.z),s=sin(body.z);
      q=mat2(c,s,-s,c)*q;
      float r=length(q*vec2(.956,1.06))+(.5-noiseA)*.086;
       float contact=j==0?siftMark.w:0.;
       float disc=1.-smoothstep(.254+.148*contact,.682-.129*contact,r);
      float tail=1.-smoothstep(.012,.156,abs(q.y)+max(0.,abs(q.x+.698)-.378));
       col*=1.-vec3(.407,.329,.268)*disc*(1.+.48*contact)-.137*tail;
     }
    }
     // A softly ridged feeding hollow remains after the cloud disperses.
     if(siftMark.z>0.){
      vec2 hollow=(L.xz-siftMark.xy)*vec2(4.51,5.65);
      float radius=dot(hollow,hollow)+.21*(noiseA-.5);
      if(radius<1.83){
       float pit=1.-smoothstep(.152,1.,radius);
       float ridge=1.-smoothstep(.02,.628,abs(radius-.962));
       col*=1.+siftMark.z*(ridge*(.077+.095*hollow.y)-.283*pit);
      }
     }
   }
   float run=1.-smoothstep(.17,.68,L.y);
   float basin=smoothstep(2.98,5.44,abs(L.x)+.57*noiseA);
   col*=1.-run*basin*.286;
   col*=1.-.171*smoothstep(.37,.869,1.-top)*sub;
   float damp=1.-smoothstep(.016,.199,L.y-eastLevel+.043*grain);
   float wash=1.-smoothstep(.007,.059,abs(L.y-eastLevel+.017*sin(7.*L.x-1.8*t)+.021*(grain-.5)));
   col*=mix(vec3(1.06,1.032,1.),vec3(.876,.847,.799),damp);
   col+=wash*vec3(.358,.453,.474)*(.61+.61*speck);
   float shade=1.-smoothstep(.31,2.02,length(vec2(abs(L.x)-5.36,L.z+7.24)));
   col*=1.-shade*(.26+.52*noiseA);
  }
`
// Flex soft blades at their tips. Bark, mud and the insect perch stay fixed.
export const breeze=`
 if(uv.x==9.){
  float tip=smoothstep(.683,1.01,uv.y);
  float gust=sin(1.37*t+.8*p.x+1.79*p.z)+.33*sin(2.49*t+2.*p.z);
  p.x+=.042*tip*gust;
  p.y+=.021*tip*gust;
 }`
