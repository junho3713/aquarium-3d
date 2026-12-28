import {flow,drift as eddy} from './habitat-motion.js'
import {Float32BufferAttribute,Mesh,Sphere,Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {finishSurface} from './field-detail.js'

const {cos,sin,PI,sqrt,exp,abs,min,round}=Math,tau=2*PI
const bell=x=>exp(-x*x)

// One unit across the relaxed bell. The eight oral arms each end in
// a distinct pale club, with short corrugated wings around a living core.
function arm(i,t){
 const seed=2.399963*i
 const a=tau*i/8+.137+.264*t+.091*sin(seed+7*t)
 const spread=.063+.169*t+.057*sin(PI*t)+.013*sin(11*t+seed)
 const len=.71+.056*cos(seed+.72)
 return [a,spread,.122-len*t]
}
function veil(i,side,u,v){
 const [a,spread,y]=arm(i,v)
 const curl=(36.3+i*.307)*v+2.43*u+2.57*i+1.37*side+.64*sin(13*v)
 const edge=.019+.098*sin(v*PI)**.72
 const reach=edge*u*(.765+.172*sin(curl)+.087*cos(2.98*curl))
 const width=.016+reach
 const angle=a+side*(.899+.53*sin(curl)+.27*cos(8*v+i))
 const length=y+.027*u*u*cos(curl)+.007*u*sin(2.56*curl+i)
 return [spread*cos(a)+width*cos(angle),length,spread*sin(a)+width*sin(angle)]
}
function club(i,u,v){
 const [a,spread,y]=arm(i,1)
 const seed=2.399963*i
 const h=.489+.067*sin(seed+1.44)+.026*sin(i*11.7)
 const w=1-(1-v)**1.27
 const curl=a+.247*sin(seed+5.73*w)*w
 const s=spread+w*(.025+.042*sin(seed+4.8*w))+.017*sin(PI*w)*cos(seed+8*w)
 const r=(.0128+.012*(1-w)**1.67+.024*bell((w-.856)/.149))*sqrt(1-.999*w**15)
 return [s*cos(curl)+r*cos(tau*u),y+.018-w*h,s*sin(curl)+r*sin(tau*u)]
}
function dome(u,v){
 const a=tau*u
 const latitude=1.683*v+.216*v**9
 const cut=(.5+.5*cos(24*a))**1.49
 const notch=(.5+.5*cos(8*a))**5
 const r=.493*sin(latitude)*(1+.009*cos(8*a)*v*v-.023*cut*v**8)
 const height=.386*cos(latitude)+v**6*(.023*cut+.013*notch+.006*sin(5*a)+.004*sin(17*a))
 return [r*cos(a),height,r*sin(a)]
}

function geometry(grid,tier){
 const parts=[],shapes=[]
 function patch(id,n,m,point,arm=0){
  const tags=new Float32Array(3*(n+1)*(m+1))
  const coords=new Float32Array(2*(n+1)*(m+1))
  const g=grid(n,m,(u,v)=>{
   const j=round(u*n)+round(m*v)*(n+1)
   tags[j*3]=arm
   tags[j*3+1]=u
   coords[2*j]=id
   coords[2*j+1]=v
   return point(u,v)
  })
  g.setAttribute('uv',new Float32BufferAttribute(coords,2))
  g.setAttribute('tint',new Float32BufferAttribute(tags,3))
  parts.push(g)
  shapes.push([n,m])
  return g
 }

 // The whole specimen, including the glaze of the bell, is a single
 // transparent draw. Organ tissue and folded oral arms are drawn first.
 const [spokes,rings,radial,steps,lace,frills]=[
  [48,8,4,12,2,16],[72,11,5,19,3,24],[144,19,7,30,5,46]
 ][tier]
 patch(3,spokes/3,rings,(u,v)=>{
  const a=tau*u
  const r=.075*(1-v)+.113*sin(PI*v)**.69+.044*cos(4*a)*sin(PI*v)+.005
  return [r*cos(a),.054+.278*v+.016*cos(4*a)*sin(PI*v),r*sin(a)]
 })
 patch(6,spokes,3+tier,(u,v)=>{
  const a=tau*u
  const r=.132+.313*v+.009*sin(11*a)*sin(PI*v)
  const h=.226-.258*v*v+.016*(1-v)*cos(8*a)+.013*v*v*cos(16*a)
  return [r*cos(a),h,r*sin(a)]
 })
 for(let i=0;i<8;i++){
  patch(1,radial,steps,(u,v)=>{
   const [a,r,y]=arm(i,v)
   const t=tau*u
   const w=(.041-.017*v)*(.94+.147*cos(3*t+v*4)+.074*cos(24*v+i))
   return [r*cos(a)+w*cos(t),y,r*sin(a)+w*sin(t)]
  },i)
  for(const side of [-1,1]){
   patch(2,lace,frills,(u,v)=>veil(i,side,u,v),i)
   // Resolve small secondary ruffles where the hero can fill the frame.
   if(tier===2)for(let j=0;j<6;j++){
    const index=5+j*6+(i%2)*2
    patch(5,3,4,(u,v)=>{
     const [x,y,z]=veil(i,side,1,(index+3*u)/frills)
     const a=tau*i/8+.7*side+.83*sin(j*1.74+2.1*u)+1.41*v
     const w=v*(.011+.034*sin(PI*u))*(.87+.16*sin(j+i))
     return [x+w*cos(a),y-w*(.53+.47*sin(7*u+v*4)),z+w*sin(a)]
    },i)
   }
  }
  patch(4,radial,[9,13,19][tier],(u,v)=>club(i,u,v),i)
 }
 // Draw the outer membrane last. Continuous analytic normals keep the
 // apex free from a dark pinwheel, even when looking down at the bell.
 const outer=patch(0,spokes,rings,dome)
 const normal=outer.attributes.normal
 for(let j=0;j<=rings;j++)for(let i=0;i<=spokes;i++){
  const a=i*tau/spokes,v=j/rings,q=1.683*v+.216*v**9
  const p=new Vector3(.386*sin(q)*cos(a),.493*cos(q),.386*sin(q)*sin(a)).normalize()
  normal.setXYZ(j*(spokes+1)+i,...p)
 }
 const g=finishSurface(mergeGeometries(parts),shapes)
 g.computeBoundingBox()
 // Fixed origin also gives the transparent sorter a stable centre.
 g.boundingSphere=new Sphere(new Vector3(),1.36)
 g.userData.species='spotted-jelly'
 return g
}


// The size of each individual is stable across passes, including picking.
// Use it to phase the pulse and pigment without a per-draw uniform update.
const pump=`
 float size=length(modelMatrix[0].xyz);
 float seed=size*241.;
 float phase=t*(3.44+4.8*(.22-size))+seed;
 float drag=max(0.,.362-p.y);
 float a=phase-1.17*drag;
 float pressure=.5-.5*cos(a-.505*cos(a));
 float radius=length(L.xz);
 float skirt=smoothstep(.071,.488,radius);
 float membrane=U.x<.5?1.:smoothstep(-.217,.038,L.y);
 float squeeze=1.-pressure*(.059+.153*skirt);
 p.xz*=mix(1.,squeeze,membrane);
 p.y+=membrane*pressure*(.041-.089*skirt);
 float freeSpan=max(0.,-L.y-.031);
 float flow=phase*.53-4.9*freeSpan+.61*seed;
 p.x+=freeSpan*(.079*sin(flow)+.036*cos(a+L.z*3.2));
 p.z+=freeSpan*(.064*cos(.73*flow+L.x*3.)+.029*sin(a-.27));
 p.y+=.031*freeSpan*sin(a-3.31*freeSpan);
 norm.y*=mix(1.,squeeze,membrane);
 if(U.x<.5)norm.y-=.161*pressure*skirt*(1.-smoothstep(.59,.966,U.y));
 B.z=.5+.5*cos((size-.22)*163.43);
 if(U.x<.5)B.x=seed;
`
const light=`
 float gold=smoothstep(.12,.91,B.z);
 vec3 amber=mix(vec3(.298,.656,.979),vec3(.997,.673,.335),gold);
 vec3 sunlit=mix(vec3(.707,.941,1.),vec3(1.,.908,.617),gold);
 vec3 pearl=vec3(.972,.995,1.);
 float edge=pow(sat(1.+dot(rd,norm)),2.68);
 vec2 q=L.xy+vec2(.343,.628)*L.z;
 float grain=n(q*218.);
 float cloud=n(q*22.);
 float glimmer=.819+.197*cloud+.143*grain;
 float v=U.y;
 if(U.x<.5){
  // Stereographic disc coordinates avoid a seam and preserve rounded
  // maculae at every azimuth. Derivative filtering retains the small
  // scattered spots without glittering across a distant individual's rim.
  vec2 field=L.xz/(.484+.83*L.y);
  field+=.009*(vec2(n(field*22.),n(field*26.+17.))-.5);
  vec2 cell=field*5.24+B.x;
  vec2 id=floor(cell);
  vec2 jitter=vec2(n(id+vec2(1.,73.)),n(id+vec2(19.,4.)))-.5;
  float r=.079+.169*n(id*2.+85.);
  float aa=clamp(.47*length(fwidth(cell)),.022,.499);
  float dist=length(fract(cell)-.5-.47*jitter);
  float spot=1.-smoothstep(r-aa,r+aa,dist);
  spot*=smoothstep(.046,.258,n(id+26.))*(1.-smoothstep(.716,.927,v));
  vec2 dust=field*12.39-B.x;
  vec2 dip=vec2(n(floor(dust)+23.),n(floor(dust)+56.))-.5;
  float dd=length(fract(dust)-.5-.61*dip);
  float pepper=(1.-smoothstep(.091-aa,.127+aa,dd))*smoothstep(.42,.81,n(floor(dust)+12.));
  pepper*=1.-smoothstep(.129,.368,aa);
  spot=max(spot,.72*pepper);
  float a=atan(L.z,L.x+.000001);
  float ripple=.5+.5*sin(16.*a+3.*sin(v*11.));
  float radial=8.*a+.162*sin(3.*a+v*16.)+.098*sin(6.*a-v*23.);
  float tree=abs(sin(radial));
  float fork=.62*smoothstep(.34,.78,v);
  float split=.214*smoothstep(.696,.898,v);
  float ridge=min(tree,abs(abs(tree-fork)-split));
  float veins=(1.-smoothstep(.013,.047+min(1.,fwidth(sin(radial))),ridge));
  veins*=smoothstep(.16,.326,v)*(1.-smoothstep(.902,.987,v))*(1.-smoothstep(.16,.47,aa));
  float frill=smoothstep(.818,.974,v);
  float rim=1.-smoothstep(.013,.032+fwidth(v),abs(v-.935));
  float silk=pow(sat(dot(reflect(rd,norm),normalize(vec3(.38,.848,.491)))),19.);
  float nearSide=1.-smoothstep(-.076,.037,dot(rd,normalize(N)));
  vec3 wash=mix(amber,sunlit,.17+.42*edge+.18*cloud+.123*ripple);
  col=wash*glimmer+vec3(.103,.146,.176)*(silk+.39*veins+.58*rim);
  col=mix(col,pearl*(.911+.101*grain),spot*.983);
  col+=vec3(.053,.113,.171)*edge;
  alpha=.162+.091*cloud+.369*edge+.102*silk+.141*veins+.116*frill+.173*rim;
  alpha=mix(alpha,.974,spot);
  alpha*=.341+.659*nearSide;
 }else if(U.x<1.5){
  float ridge=.5+.5*sin(3.1*B.x+62.*v+2.16*cloud);
  col=mix(amber,sunlit,.16+.28*ridge)*glimmer;
  alpha=.188+.19*edge+.13*ridge;
 }else if(U.x<2.5||U.x>4.5&&U.x<5.5){
  float curl=.5+.5*sin(57.*v+1.31*B.x+3.8*B.y);
  float lace=smoothstep(.42,.988,B.y);
  float beads=.5+.5*cos(153.*v+1.34*cloud+4.7*B.x);
  float pollen=smoothstep(.59,.866,grain);
  col=mix(amber,sunlit,.34+.487*lace)*glimmer;
  col=mix(col,pearl,lace*(.21+.41*beads+.256*pollen));
  alpha=.141+.126*edge+.132*curl+lace*(.131+.255*beads+.159*pollen);
 }else if(U.x<3.5){
  float fold=.5+.5*sin(53.*v+8.*cloud);
  col=mix(amber*.773,sunlit,fold*.433)*glimmer;
  alpha=.284+.153*fold+.14*edge;
 }else if(U.x<4.5){
  float end=smoothstep(.451,.912,v);
  float fibre=.5+.5*cos(25.133*B.y+1.93*cloud);
  col=mix(amber,sunlit,.349+.39*v)*glimmer;
  col=mix(col,pearl,.192*fibre+.534*end);
  alpha=.271+.239*edge+.139*fibre+.201*end;
 }else{
  float a=atan(L.z,L.x+.000001);
  float septum=1.-smoothstep(.038,.133,abs(sin(8.*a+sin(v*6.)*.11)));
  col=mix(amber,sunlit,.49+.318*septum)*glimmer;
  alpha=(.066+.108*edge+.091*septum+.071*(1.-v))*(1.-smoothstep(.773,1.,v));
 }
 col*=1.+mood.y*vec3(1.15,.786,.249);
 if(picking>.5)alpha=1.;
 else alpha=min(.976,alpha)*(.689+.311*(1.-smoothstep(2.2,6.,d)));
`

// Suspended eddies, front to back. Distances are metres in the pane's
// own frame. The final two entries are relaxed bell diameter and bank.
// The depth bands overlap during a surge. Leave enough horizontal
// or vertical clearance for the full sweep of neighbouring bells.
const sites=[
 [0,1.57,.44,.22,.17],
 [-.623,.956,.57,.184,-.62],
 [-1.646,1.717,.55,.166,.23],
 [-2.302,1.213,.69,.127,.83],
 [-1.849,2.421,.57,.199,-.29],
 [-.664,2.354,.59,.141,.58],
 [.249,2.72,.54,.168,-.41],
 [.644,.967,.61,.192,.42],
 [1.424,2.056,.51,.159,-.71],
 [2.281,1.534,.62,.142,.65],
 [2.2,2.932,.64,.185,.62],
 [-2.268,1.8,1.12,.152,.49],
 [-1.724,.935,1.18,.169,-.67],
 [-1.18,2.892,1.13,.207,.12],
 [-.78,1.745,1.15,.154,.81],
 [1.257,.926,1.265,.119,-.43],
 [.774,1.754,1.01,.195,-.54],
 [1.027,3.003,1.13,.128,.72],
 [1.862,.959,1.13,.186,-.46],
 [2.218,2.129,1.073,.143,.21],
 [-2.219,3.018,1.51,.124,-.16],
 [-1.234,2.243,1.52,.113,.78],
 [-.388,2.962,1.47,.164,.32],
 [-1.188,1.27,1.54,.111,-.33],
 [.836,2.42,1.59,.139,.48],
 [1.387,1.468,1.58,.126,.14],
 [1.561,2.678,1.554,.148,-.64]
]

export function buildSpottedJellies({k,group,material,residents,motion}){
 const skin=material(light,pump,{transparent:true,depthWrite:false,forceSinglePass:true})
 const variants=[0,1,2].map(tier=>geometry(k.grid,tier))
 const visitors=sites.map(([x,y,d,size,bank],i)=>{
  const tier=i===0?2:size>.16&&d<.92?1:0
  const o=new Mesh(variants[tier],skin)
  o.renderOrder=2
  o.scale.setScalar(size)
  group.add(o)
  residents.push({o,model:'spotted-jelly',length:size,featuredBloom:i===0})
  const seed=i*2.399963
  const rate=.221+.054*cos(3.11*i)+.027*sin(1.39*i)
  return t=>{
   const a=flow(t*.82,seed,.34)*rate+seed
   const lean=bank+.362*sin(.864*a+seed)+.093*cos(.581*t+seed)
   const roll=(i===0 ? .348 : .556)*cos(.739*a+1.3*seed)+.098*sin(.441*t)
   const yaw=seed+.466*sin(.617*a)+.201*cos(.327*t+seed)
   const cycle=t*(3.44+4.8*(.22-size))+size*241
   const jet=.038*size*sin(cycle-1.473)
   const current=d>.9?(d-.695)*(.5-.5*cos(.048*t+.09*a+seed+.39*eddy(.021*t,seed))):0
   o.position.set(x+(i?.07:.103)*sin(.913*a)-jet*sin(lean)*cos(roll),
    y+(i?.079:.123)*sin(a+seed*.48)+jet*cos(lean)*cos(roll),
    -d+current+.045*sin(.791*a+.71*seed)+jet*sin(roll))
   o.rotation.set(roll,yaw,lean,'ZXY')
  }
 })
 function update(time){
  for(const drift of visitors)drift(time)
 }
 update(0)
 motion.push(update)
}
