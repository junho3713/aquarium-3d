import {flow} from './habitat-motion.js'
const {sin,cos,PI,pow}=Math
const tau=2*PI
const slices=64

// The bell is a single thin surface, including its slightly turned-under
// margin. A second concentric shell would over-darken the canals edge-on.
function moon(k){
 const {grid,V,add}=k
 function bell(a,v){
  const q=v*1.779
  const lobe=.5+.5*cos(8*a)
  const r=.337*sin(q)*(1+.014*cos(4*a)*v*v-.024*lobe**7*v**6)
  const y=.157*cos(q)+v**5*(.006*sin(16*a)+.008*lobe+.003*cos(5*a))
  return V(r*cos(a),y,r*sin(a))
 }
 const veil=grid(slices,11,(u,v)=>bell(tau*u,v))
 // Analytic normals agree across the last spoke, even at the pole.
 const normal=veil.attributes.normal
 for(let i=0;i<normal.count;i++){
  const a=i%(slices+1)*tau/slices
  const q=Math.floor(i/(slices+1))*1.779/11
  const axis=V(.157*sin(q)*cos(a),.337*cos(q),.157*sin(q)*sin(a)).normalize()
  normal.setXYZ(i,...axis)
 }
 add(veil,[.56,.799,.949],1,(_x,_y,_z,i)=>Math.floor(i/(slices+1))/11)

 for(let j=0;j<4;j++){
  const angle=j*PI*.5+.161,c=cos(angle),s=sin(angle)
  // Four horseshoe-shaped gonads hang just under the upper membrane.
  // Broad folded shoulders taper to narrow tips towards the centre.
  add(grid(6,21,(u,v)=>{
   const a=(v-.5)*5.17
   const r=.103+.052*cos(a),z=.051*sin(a)
   const w=.003+.014*pow(sin(v*PI),.59)*(.962+.068*cos(14*a))
   const d=w*cos(u*tau),x=r+d*cos(a),q=z+d*sin(a)
   return V(x*c-q*s,.125-.156*r+w*.724*sin(u*tau),x*s+q*c)
  }),[.984,.697,.724],2,(_x,_y,_z,i)=>Math.floor(i/7)/21)

  // The oral arms are tapering, corrugated sheets, not long strings.
  const span=.353+.036*sin(j*2.34)
  add(grid(7,36,(u,v)=>{
   const a=angle+1.244*v+.326*sin(j+v*6)
   const fold=34*v+3.2*u+j*.85
   const width=(.039+.081*sin(PI*v))*(1-v**3)
   const r=.012+.069*v+width*u*(.822+.161*sin(fold))
   const z=width*(.319*u*cos(fold)+.127*sin(17*v))
   return V(r*cos(a)-z*sin(a),.117-span*v+.014*sin(fold)*u*u,r*sin(a)+z*cos(a))
  }),[.818,.847,.97],3,(_x,_y,_z,i)=>(i%8)/7)
 }
 // Fine marginal tentacles emerge directly from the final row of the
 // bell, with the small gaps of the sensory notches every eighth spoke.
 for(let i=0;i<slices;i++){
  if(i%8===0)continue
  const a=i*tau/slices,root=bell(a,1)
  const length=.049+.048*(.5+.5*cos(4.73*i))
  add(grid(1,5,(u,v)=>{
   const r=v*(.008*sin(6*v+3*a)-.016)
   const b=v*.008*sin(5*v+i)+(2*u-1)*.00271*(1-.86*v)
   return V(root.x+r*cos(a)-b*sin(a),root.y-length*v,root.z+r*sin(a)+b*cos(a))
  }),[.793,.899,1],4,(_x,_y,_z,i)=>Math.floor(i/2)/5)
 }
}

const tissue=`
 float rim=pow(sat(1.+dot(rd,norm)),2.41);
 float radius=length(L.xz);
 vec2 q=L.xz+.307*L.y;
 float speck=n(224.*q);
 float cloud=n(29.*q);
 float shift=.5+.5*sin(P.x*.551+P.z*1.439);
 vec3 porcelain=mix(vec3(.646,.804,1.),vec3(.873,.767,1.),shift);
 vec3 rose=mix(vec3(.976,.645,.767),vec3(.889,.724,.965),shift);
 float flicker=.87+.24*cloud+.15*speck;
 if(U.x<1.5){
  // Alternating straight and branching radial canals. Filter their
  // screen-space width rather than flickering between subpixel lines.
  float angle=atan(L.z,L.x+.000001);
  float spoke=8.*angle+.093*sin(4.*angle+37.*radius)+.059*sin(11.*angle-61.*radius);
  float canal=abs(sin(spoke));
  float split=.648*smoothstep(.135,.286,radius);
  float branch=.211*smoothstep(.231,.318,radius);
  float primary=abs(abs(canal-split)-branch);
  float line=mix(min(primary,canal),canal,smoothstep(-.07,.07,cos(spoke)));
  float aa=clamp(fwidth(sin(spoke)),.027,1.);
  float veins=(1.-smoothstep(.024,.056+aa,line))*.133/(.116+aa);
  veins*=smoothstep(.057,.174,radius)*(1.-smoothstep(.91,.959,U.y));
  float canalRim=1.-smoothstep(.008,.019+fwidth(U.y),abs(U.y-.922));
  float fold=smoothstep(.764,1.,U.y);
  float flecks=smoothstep(.754,.957,speck)*smoothstep(.154,.303,radius);
  float silk=pow(sat(dot(reflect(rd,norm),normalize(vec3(.247,.86,.44)))),18.);
  col=mix(porcelain,vec3(.921,.923,1.),rim+.24*veins)*flicker;
  col+=vec3(.102,.197,.256)*(canalRim+flecks+veins+silk);
  alpha=.089+.062*cloud+.394*rim+.257*veins+.171*canalRim+.093*fold+.123*flecks+.176*silk;
 }else if(U.x<2.5){
  float strand=.5+.5*cos(106.*U.y+.92*cloud);
  col=rose*(.91+.12*top+.13*strand)+.149*rim;
  alpha=.327+.152*strand+.086*rim;
 }else if(U.x<3.5){
  float edge=smoothstep(.614,1.,U.y);
  col=mix(porcelain,rose,.32*edge)*flicker+.116*rim;
  alpha=(.151+.184*rim+.198*edge+.066*cloud)*smoothstep(-.286,-.067,L.y);
 }else{
  col=porcelain*flicker;
  alpha=.506-.283*U.y;
 }
 col*=1.+mood.y*vec3(1.13,.865,.239);
 if(picking>.5)alpha=1.;
 else alpha=min(.82,alpha)*(.49+.51*(1.-smoothstep(5.5,13.,d)));
`

// A short, strong contraction followed by a longer refill. Both rims
// and fringe roots sample exactly the same lag and pressure field.
const pulse=`
 float size=length(modelMatrix[0].xyz);
 float phase=t*(1.67+.54/size)+size*23.4;
 float lag=max(0.,.126-p.y);
 float cycle=phase+1.68*(.16-lag);
 float pressure=.5+.5*sin(cycle-.344*cos(cycle));
 float skirt=smoothstep(.072,.334,length(p.xz));
 float constrict=1.022-pressure*(.051+.184*skirt);
 p.xz*=constrict;
 p.y+=.028*pressure-.049*skirt*pressure;
 float drift=max(0.,lag-.104);
 p.x+=drift*.102*sin(7.*lag-phase*.567);
 p.z+=drift*.062*sin(9.*lag-phase*.64+L.x*6.);
 norm.y*=constrict;
`

// Staggered depths leave clear sightlines across the centre of the pane.
// Each eddy has its own orbit and pulse phase; all use one shared buffer.
// Columns are depth along pane, height, distance into tank, scale and tilt.
const drifters=[
 [7.88,1.34,8.72,.582,-.531],[8.36,2.63,9.47,.678,.22],
 [9.57,2.98,8.77,.526,.074],[9.2,1.8,10.21,.73,-1.02],
 [10.25,1.14,8.68,.663,.125],[10.91,2.24,9.25,.82,-.425],
 [11.72,1.39,10.26,.564,.291],[11.51,3.14,8.91,.497,-.978],
 [12.94,1.81,8.67,.866,-1.112],[12.58,2.97,9.89,.696,-.382],
 [13.95,.99,9.85,.491,-.231],[14.27,2.71,8.73,.758,.127],
 [14.71,1.64,9.66,.621,-.705],[15.63,3.13,10.29,.46,-.063],
 [15.83,1.14,8.86,.727,-.51],[16.41,2.28,9.294,.568,.38],
 [16.98,1.22,10.18,.521,-.211],[17.48,2.94,8.669,.831,-.792],
 [18.02,1.54,8.71,.621,-.12],[18.64,2.49,10.273,.55,-.923],
 [19.04,1.09,9.54,.488,.271]
]

export function moonJellies({k,material,mesh,residents,motion}){
 moon(k)
 const skin=material(tissue,pulse,{transparent:true,depthWrite:false,forceSinglePass:true})
 const sample=k.flush(null,false,skin)
 // Conservative bounds include the shader's moving edges, while the
 // sorting centre stays on the disc instead of the trailing oral arms.
 sample.geometry.computeBoundingSphere()
 sample.geometry.boundingSphere.center.set(0,0,0)
 sample.geometry.boundingSphere.radius=.414
 drifters.forEach(([d,y,x,size,tilt],i)=>{
  const o=i?mesh(sample.geometry,skin):sample
  o.scale.setScalar(size)
  residents.push({o,model:'moon-jelly',length:.674*size,featuredMoon:i===8})
  const seed=i*2.39996,rate=.239+.058*cos(3.91*i)
  const speed=1.67+.54/size
  // Rear bells ride a slower cross-current through the gaps in the
  // foreground. Their smaller local eddies keep neighbouring skirts clear.
  const reach=x>9?x-8.84:0,eddy=reach?.55:1
  const h=reach?.157:(y<1.24||y>2.93)?.165:.286
  const update=t=>{
   const a=rate*flow(t,seed)+seed,cycle=t*speed+size*23.4
   const lean=tilt+.28*sin(.769*a)+.086*sin(.659*t+seed)
   const roll=.386*cos(.838*a+seed)
   const jet=.031*size*sin(cycle)
   const tide=reach*(.5+.5*cos(.146*t+seed+.31*sin(a)))
   o.position.set(-x+tide+eddy*.126*cos(a)-jet*sin(lean),y+h*sin(a)+jet*cos(lean),
    -(7.82+(d-7.88)*.797)+eddy*.193*sin(.853*a+seed)+jet*sin(roll))
   o.rotation.set(roll,seed+.616*sin(.458*a),lean,'ZXY')
  }
  update(0)
  motion.push(update)
 })
}
