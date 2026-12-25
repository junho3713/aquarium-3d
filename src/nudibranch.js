import {Float32BufferAttribute,Mesh,Vector2,Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {finishSurface} from './field-detail.js'

const {sin,cos,abs,PI,sqrt,max,min,round}=Math
const turn=2*PI
const V=(x,y,z)=>new Vector3(x,y,z)
function ramp(a,b,x){
 const u=max(0,min(1,(x-a)/(b-a)))
 return u*u*(3-2*u)
}

// A dorid seen from the side. All dimensions are fractions of the length
// of the crawling animal. The foot contacts the substrate at local y=0.
function body(grid){
 const parts=[],grids=[]
 function loft(tag,n,m,point,close=false){
  const data=new Float32Array(3*(n+1)*(m+1))
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,a=0,b=0]=point(u,turn*v)
   const j=3*(round(u*n)+(n+1)*round(v*m))
   data[j]=tag;data[j+1]=a;data[j+2]=b
   return [x,y,z]
  })
  if(close){
   const index=Array.from(g.index.array)
   for(let i=1;i<m-1;i++){
    const k=i*(n+1),l=k+n+1
    index.push(0,k,l,n,l+n,k+n)
   }
   g.setIndex(index)
  }
  g.setAttribute('tint',new Float32BufferAttribute(data,3))
  parts.push(g)
  grids.push([n,m])
 }

 const sole=[[0,1],[.43,.976],[.66,.872],[.78,.71],[.8,.49],[.88,.298],
  [.982,.19],[1,.114],[.94,.042],[.79,0],[.43,0],[0,0]]
 loft(0,52,22,(u,a)=>{
  const x=-.5+.953*u
  const k=round(22*a/turn),[radius,h]=sole[min(k,22-k)]
  const w=.106*sqrt(max(.0002,1-(2*u-1)**4))*(.343+.657*ramp(-.5,-.221,x))
  const height=(.001+.014*ramp(-.5,-.464,x)+.106*ramp(-.472,-.198,x))*(1-.46*ramp(.294,.453,x))
  const z=(k>11?-1:1)*radius*w*(1+.052*sin(26*x+sin(a))*(1-h))
  return [x,h*height,z,h,radius]
 },true)

 // Follow the perimeter in plan view. Distance to that actual irregular
 // outline keeps the bands a consistent width even around the two ends.
 const around=120
 const hem=Array.from({length:around},(_,i)=>{
  const a=turn*i/around,c=cos(a),s=sin(a)
  const q=(abs(c)**2.7+abs(s)**2.7)**(-1/2.7)
  const x=.438*q*c
  const z=.154*q*s*(1+.063*c+.038*sin(3*a+.29)+.027*cos(5*a+.72))
  return [x,z]
 })
 function distance(x,z){
  let best=1
  for(let j=0;j<around;j++){
   const [a,b]=hem[j],[c,d]=hem[(j+1)%around]
   const u=c-a,v=d-b,t=max(0,min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
   best=min(best,(x-a-t*u)**2+(z-b-t*v)**2)
  }
  return sqrt(best)
 }
 function dome(x,z,d){
  return .09+.063*ramp(0,.139,d)**.72+.0033*sin(17*x+6*z)+.0024*cos(27*z-12*x)
 }
 const dorsal=(x,z)=>dome(x,z,distance(x-.062,z))
 const radii=[.0003,.133,.282,.424,.54,.636,.713,.779,.835,.884,.925,.955,.973,.986,.994,.999,
  1,.998,.993,.982,.951,.896,.788,.655,.47,.248,.0003]
 loft(1,radii.length-1,around,(u,a)=>{
  const k=round(u*(radii.length-1)),r=radii[k]
  const [dx,dz]=hem[round(around*a/turn)%around]
  const x=.062+dx*r,z=dz*r,d=distance(x-.062,z)
  const wave=.013*sin(9*a+.74)+.009*cos(13*a-.1)+.005*sin(18*a+1.3)+.004*cos(5*a)
  const ripple=wave*(1-ramp(.001,.074,d))*r
  const fold=k<14?0:k===14?.0004:k===15?.0026:k===16?.006:k===17?.010:.0126
  const bottom=k<=17?0:.055*ramp(.015,.105,d)
  return [x,dome(x,z,d)+ripple-fold-bottom,z,d,k<=15?1:k===16?0:-1]
 },true)

 // A raised sleeve hides the base of each sensory club and the bases of
 // the gills. Its inside turns down into the skin, leaving a recessed pit.
 function pocket(x,z,r,side){
  const profile=[[1.09,-.018],[1.07,-.003],[.941,.004],[.784,.0065],
   [.69,.0056],[.606,.002],[.56,-.01]]
  loft(5,profile.length-1,side?20:34,(u,a)=>{
   const [scale,h]=profile[round(u*(profile.length-1))]
   const px=x+cos(a)*r*scale,pz=z+sin(a)*r*scale
   return [px,dorsal(px,pz)+h,pz,u,side]
  })
 }

 for(const side of [-1,1]){
  const x=.313,z=side*.055,h=dorsal(x,z)
  pocket(x,z,.024,side)
  // Continuous oblique folds, narrow at the rear seam of the club.
  // Each lamella has a rounded outer lip and an undercut lower edge.
  const rings=[[0,.015,0],[.075,.014,.08],[.174,.011,.18],[.278,.013,.18]]
  for(let j=0;j<14;j++){
   const t=j/14,w=.014+.0053*sin(PI*t)-.005*t*t
   for(const [q,scale,light] of [[0,.91,0],[.42,1.17,.69],[.62,1.21,1],[.875,.978,.28]]){
    rings.push([.31+.585*(j+q)/14,w*scale,light])
   }
  }
  rings.push([.903,.008,.52],[.926,.0061,.39],[.969,.0046,.47],[.994,.0028,.73],[1,.00015,.82])
  loft(2,rings.length-1,16,(u,a)=>{
   const [v,r,light]=rings[round(u*(rings.length-1))]
   const c=cos(a),s=sin(a)
   const tilt=.0046*c*ramp(.17,.43,v)*(1-ramp(.77,.992,v))
   const width=r*(1+.094*s)
   return [x-.029*v*v+.006*sin(v*3)+c*width,h-.013+.146*v+tilt,
           z+side*(.012*v+.006*sin(3*v))+s*width,light,side]
  },true)
  // Soft oral tentacles underneath the leading fold, separate from the
  // much taller, ridged rhinophores on top.
  loft(6,10,8,(u,a)=>{
   const r=.013*(1-u)**.73+.00018
   return [.381+.093*u,.035-.016*u+.005*sin(5*u)+cos(a)*r,
           side*(.039+.047*u+.005*sin(4*u))+sin(a)*r,u,side]
  },true)
 }

 // The posterior gap in the horseshoe stays open. Each branchial plume
 // has its own curved axis and two offset ranks of tapered pinnae.
 const cx=-.19
 pocket(cx,0,.052,0)
 for(let j=0;j<8;j++){
  const a=-2.48+4.96*j/7+.033*sin(4.1*j),phase=2.39*j
  const height=.149+.013*sin(phase)+.008*cos(a)
  function plume(u){
   const b=a+.26*u*sin(phase+.4)
   const r=.024+.067*u-.011*u*u+.004*sin(PI*u+phase)*u
   const x=cx+cos(b)*r-.028*u*u
   const z=sin(b)*r
   return V(x,.139+height*(1.08*u-.08*u*u),z)
  }
  function frame(u){
   const p=plume(u)
   const axis=plume(u+.001).sub(plume(u-.001)).normalize()
   const b=a+.36*u*sin(phase+.4)
   const across=V(-sin(b),0,cos(b))
   const front=V().crossVectors(axis,across).normalize()
   across.crossVectors(front,axis).normalize()
   return {p,axis,across,front}
  }
  const stem=Array.from({length:17},(_,k)=>frame(k/16))
  loft(3,16,8,(u,q)=>{
   const {p,across,front}=stem[round(u*16)]
   const w=.0003+.0097*(1-u)**.63
   const point=p.clone().addScaledVector(across,w*cos(q)).addScaledVector(front,w*.79*sin(q))
   return [...point,u,phase]
  },true)
  for(const side of [-1,1])for(let k=0;k<16;k++){
   const t=.122+.0555*k+.012*side
   const {p,axis,across,front}=frame(t)
   const span=(.013+.011*sin(PI*t))*(1-.65*ramp(.67,.91,t))*(1+.087*sin(4.7*k+phase))
   loft(4,4,4,(u,q)=>{
    const w=(.00012+.00386*(1-u)**.69)*(1-.47*t)*(1-.55*ramp(.86,.99,t))
    const tip=p.clone().addScaledVector(across,side*span*u*(1.17-.17*u))
     .addScaledVector(axis,span*(.29*u+.61*u*u)+cos(q)*w)
     .addScaledVector(front,.0065*u*sin(PI*t+.77*u+phase*.28)+.58*w*sin(q))
    return [...tip,t,phase]
   },true)
  }
 }
 const g=finishSurface(mergeGeometries(parts),grids)
 g.computeBoundingSphere()
 g.boundingSphere.radius+=.042
 return g
}

const movement=`
 float clock=t+dorid.x;
 float head=smoothstep(.12,.5,L.x);
 float tail=1.-smoothstep(-.5,-.18,L.x);
 float bend=.017*sin(.64*clock)+.008*sin(.88*clock+.37);
 float wander=.014*sin(.49*clock+1.2);
 p.z+=head*bend+tail*wander;
 p.x-=L.z*(head*bend*3.7-tail*wander*4.);
 // A slow muscular wave travels along the sole. Its underside never lifts.
 float foot=1.-smoothstep(.013,.131,L.y);
 float wavelet=1.5*clock-27.*L.x;
 p.x+=.0028*foot*sin(wavelet);
 p.z+=L.z*.016*foot*cos(wavelet);
 p.y+=L.y*foot*.056*cos(wavelet-.6);
 float lift=.008*head*smoothstep(.009,.112,L.y)*sin(.79*clock+.21);
 p.y+=lift;
 if(B.x>.5&&B.x<1.5){
  float fringe=1.-smoothstep(.004,.068,B.y);
  float pulse=1.44*clock+21.*L.x+12.*L.z;
  p.y+=fringe*(.0047*sin(pulse)+.0026*cos(.63*clock+34.*L.z));
  norm.x-=norm.y*.099*fringe*cos(pulse);
 }
 if(B.x>1.5&&B.x<4.5){
  bool sense=B.x<2.5;
  float sway=smoothstep(.157,.301,L.y);
  float slow=.98*clock+.58*sin(.43*clock);
  vec2 flow=vec2(-.012+.0073*sin(slow),.008*cos(.74*slow));
  if(sense){
   flow+=vec2(.008*sin(.78*clock+B.z),.009*cos(.87*clock+2.2*B.z));
   p.y-=.017*sway*smoothstep(.89,.997,sin(.47*clock+.36*B.z));
  }else{
   flow+=vec2(.0041*sin(1.87*clock+B.z),.0055*cos(1.53*clock+B.z));
   p.y-=.007*sway*(1.+sin(.97*clock-.6*B.z));
  }
  p.xz+=flow*sway;
  norm.y-=dot(flow,norm.xz)*8.2*sin(sway*3.14159);
 }
`

const skin=`
 vec2 spot=L.xz+vec2(-.47,.72)*L.y+.28*dorid.x;
 float cloud=n(19.*spot);
 float grain=n(371.*spot)-.5;
 float mottling=n(78.*spot);
 float sharp=1.-smoothstep(.002,.0065,length(fwidth(spot)));
 vec3 china=vec3(.94,.928,.865);
 vec3 ink=vec3(.023,.025,.064);
 vec3 ocean=mix(vec3(.164,.525,.844),vec3(.334,.381,.806),dorid.y);
 vec3 gold=mix(vec3(1.,.643,.117),vec3(.967,.407,.05),.63*cloud+.29*dorid.y);
 float wet=.115,transmit=.08,shade=1.;
 float relief=grain*.0000034*sharp;
 if(B.x<.5){
  float a=B.y+.015*(cloud-.5)+.006*grain;
  float upper=smoothstep(.22,.267,a);
  float lateral=smoothstep(.395,.435,a)*(1.-smoothstep(.596,.675,a))
     *smoothstep(-.479,-.311,L.x)*(1.-smoothstep(.352,.444,L.x));
  col=mix(gold,china,smoothstep(.096,.145,a));
  col=mix(col,mix(ocean,china,.155),upper);
  col=mix(col,ink,lateral);
  shade=(.54+.46*smoothstep(.001,.02,L.y))*(1.-.34*smoothstep(.033,.095,L.y));
  transmit=.14;
 }else if(B.x<1.5){
  float q=B.y+.004*(cloud-.5)+.0012*(mottling-.5);
  float aa=.0015+min(.004,.47*fwidth(q));
  float centre=L.x+.019+.028*sin(dorid.x*.74);
  float band=.055+.018*exp(-centre*centre*75.)+.0035*sin(32.*L.x+10.*L.z);
  float whiteEdge=1.-smoothstep(.0018-aa,.0018+aa,q);
  float ribbon=1.-smoothstep(.0155-aa,.0155+aa,q);
  float keyline=smoothstep(.034-aa,.034+aa,q);
  float blue=smoothstep(band-aa,band+aa,q);
  // Tiny punctations break up the blue field. Keep both the pores and
  // the pigment locked to the animal as the body crawls and bends.
  float pit=smoothstep(.669,.884,n(136.*spot+.12*cloud))*sharp;
  vec3 enamel=ocean*(.82+.23*cloud+.17*mottling);
  enamel=mix(enamel,ink,.66*pit);
  vec2 dash=vec2((L.x-.304)/.067,(L.z+.0026*sin(34.*L.x))/.009);
  enamel=mix(enamel,ink,1.-smoothstep(.79,1.13,length(dash)+.18*(cloud-.5)));
  col=mix(china,gold,ribbon*(1.-whiteEdge));
  float upper=smoothstep(-.82,.44,B.z);
  col=mix(col,mix(ink,enamel,blue),keyline*upper);
  col=mix(col,mix(china,ocean,.43),keyline*(1.-upper));
  float collar=min(length(L.xz-vec2(-.19,0.))-.043,length(vec2(L.x-.313,abs(L.z)-.055))-.019);
  shade=(.61+.39*upper)*(.58+.42*smoothstep(-.006,.015,collar));
  transmit=.1+.235*ribbon;
  relief+=.000009*sharp*(.41*mottling-pit*blue);
  wet=.142;
 }else if(B.x<4.5){
  bool stalk=B.x<2.5;
  float reach=stalk?U.x:B.y;
  float rib=stalk?B.y:(B.x<3.5?.31:.68*U.x+.18);
  vec3 amber=mix(vec3(.825,.281,.052),vec3(1.,.654,.158),rib);
  col=mix(amber,china,.13*smoothstep(.64,1.,reach)+.067*mottling);
  col=mix(col,china,.31*(1.-smoothstep(.04,.27,reach)));
  shade=(.56+.44*smoothstep(.01,.49,reach))*(.77+.23*rib);
  transmit=.38;
  wet=.073;
 }else if(B.x<5.5){
  col=abs(B.z)<.5?mix(ocean,china,.5):mix(gold,china,.27);
  shade=.86-.46*smoothstep(.57,.95,B.y);
  transmit=.19;
 }else{
  col=mix(china,gold,.56*smoothstep(.46,.96,U.x));
  shade=.64+.26*U.x;
 }
 norm=microNormal(P,norm,relief);
 vec3 key=normalize(vec3(-.56,.78,.47));
 vec3 h=normalize(key-rd);
 float diffuse=sat(.23+.77*dot(norm,key));
 float grazing=pow(1.-sat(dot(norm,-rd)),3.);
 float back=sat(dot(norm,-key));
 vec3 fill=vec3(.315,.423,.575)+vec3(.081,.097,.122)*norm.y;
 col*=shade*(.916+.136*cloud+.048*mottling+.038*grain*sharp);
 col*=fill+vec3(.76,.697,.562)*diffuse+vec3(.84,.48,.225)*transmit*back;
 col+=vec3(.918,.921,.832)*wet*pow(sat(dot(norm,h)),62.);
 col+=vec3(.073,.127,.175)*grazing*(.54+.46*shade);
 col+=vec3(.041,.053,.069)*pow(sat(reflect(rd,norm).y),12.);
`

// Build the many small fronds once. The factory shares geometry across
// the exhibit while keeping the clock offset, colour and pick key local.
export function nudibranch({grid,material}){
 const geometry=body(grid)
 const declare='uniform vec2 dorid;'
 return ({phase=0,tone=0}={})=>{
  const dorid={value:new Vector2(phase,max(0,min(1,tone)))}
  const mat=material(skin,movement,{}, {dorid},declare,declare)
  return new Mesh(geometry,mat)
 }
}
