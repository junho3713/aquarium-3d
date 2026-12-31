import {BufferGeometry,Float32BufferAttribute} from 'three'
import {anatomy} from './anatomy.js'
import {mapleDrift} from './maple-drift.js'
import {cropStream} from './stream-crop.js'

const {cos,sin,abs,PI}=Math
// Follow two different lines from the wall towards the open water.
// The lateral forks start at an exact section of the parent bough.
const left=[
 [-8.248,4.42,-2.78,.065],[-7.96,4.42,-2.78,.059],[-7.61,4.51,-2.87,.052],
 [-7.23,4.635,-3.11,.048],[-6.8,4.65,-3.26,.042],[-6.37,4.59,-3.21,.033],
 [-5.95,4.665,-3.37,.027],[-5.56,4.57,-3.43,.022],[-5.28,4.55,-3.48,.017],
 [-4.86,4.385,-3.32,.011],[-4.494,4.31,-3.38,.004]
]
const right=[
 [8.248,4.60,-3.51,.069],[7.95,4.60,-3.51,.061],[7.65,4.66,-3.445,.054],
 [7.22,4.63,-3.54,.048],[6.79,4.77,-3.45,.04],[6.37,4.83,-3.29,.034],
 [5.97,4.815,-3.22,.029],[5.69,4.68,-3.06,.024],[5.22,4.61,-2.98,.019],
 [4.83,4.51,-3.06,.012],[4.318,4.41,-3.01,.004]
]
// Station, end position and the initial lift before the tip bows.
const leftForks=[
 [1,-7.14,4.02,-2.48,.041],[2,-6.88,4.53,-4.05,.195],
 [3,-6.14,4.38,-2.66,.13],[4,-5.94,4.77,-4.14,.182],
 [5,-5.29,3.99,-2.96,.061],[6,-5.07,4.58,-3.93,.119],
 [7,-4.87,4.32,-2.61,.064],[8,-4.77,4.13,-3.91,.05]
]
const rightForks=[
 [1,7.29,4.34,-4.15,.103],[2,6.79,4.48,-2.73,.233],
 [3,6.21,3.99,-3.57,.067],[4,5.94,4.56,-4.14,.125],
 [5,5.64,4.46,-2.49,.091],[6,4.83,4.62,-3.72,.114],
 [7,5.07,4.097,-2.87,.109],[8,4.57,4.39,-2.57,.062]
]

export function streamMaple({k,material,motion},ripple){
 const {V}=k,{sweep}=anatomy(k)
 const drift=ripple?mapleDrift(ripple):null
 let seed=81831
 const roll=(a,b)=>a+(b-a)*((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const positions=[],triangles=[],tints=[],margins=[]
 // Close each section at the terminal node where it meets a leaf or
 // finer branch. The first ring is already inside the parent branch.
 function stem(rows,tint,tag,sides,steps){
  const g=sweep(rows,tint,tag,sides,steps)
  const stride=1+steps*(rows.length-1),end=stride-1
  const indices=[...g.index.array]
  for(let i=1;i<sides-1;i++)indices.push(end,end+i*stride,end+(i+1)*stride)
  g.setIndex(indices)
 }
 function blade(origin,yaw,pitch,length){
  const first=tints.length
  const rollAngle=roll(-.59,.59),blush=roll(0,1)
  const axis=V(cos(yaw)*cos(pitch),sin(pitch),sin(yaw)*cos(pitch))
  const across=V(-sin(yaw),0,cos(yaw)).applyAxisAngle(axis,rollAngle)
  const normal=V().crossVectors(across,axis)
  const curl=roll(.092,.205),fold=roll(.036,.091)
  // Each of the 5 or 7 lobes folds down on either side of its primary vein.
  // Store coordinates along and across it separately from the margin mask.
  function vertex(angle,r,h,u,v,edge){
   const p=origin.clone().addScaledVector(axis,length*r*cos(angle))
    .addScaledVector(across,length*r*sin(angle))
    .addScaledVector(normal,length*(h-curl*r*r))
   positions.push(...p);tints.push([u,v,blush]);margins.push(edge)
  }
  const half=roll(0,1)<.28?2:3,arc=roll(.64,.714)
  for(let i=-half;i<=half;i++){
   const angle=i*arc,r=[1,.862,.629,.409][abs(i)]*roll(.94,1.06)
   const notch=j=>.313-.042*abs(j)
   const width=roll(.235,.29),lean=roll(-.079,.079)
   const idx=tints.length
   vertex(0,0,0,0,0,0)
   vertex(angle-arc*.5,notch(i-.5),0,.255,-.59,1)
   vertex(angle-width,r*.572,0,.54,-1,1)
   vertex(angle+lean,r,roll(-.04,.045),1,0,1)
   vertex(angle+width,r*.572,0,.54,1,1)
   vertex(angle+arc*.5,notch(i+.5),0,.255,.59,1)
   vertex(angle,r*.455,fold*r,.455,0,0)
   for(let j=0;j<6;j++)triangles.push(idx+6,idx+j,idx+(j+1)%6)
  }
  drift?.candidate(origin,axis,normal,across,length,first,tints.length)
 }

 function shoot(base,yaw,length,drop){
  const pairs=roll(0,1)<.55?2:3,rows=[]
  const bow=roll(-.058,.058),lift=roll(.021,.093)
  for(let j=0;j<=pairs;j++){
   const f=j/pairs,b=sin(PI*f)
   rows.push([base[0]+length*f*cos(yaw)-bow*b*sin(yaw),base[1]+drop*f+lift*b,
    base[2]+length*f*sin(yaw)+bow*b*cos(yaw),.0041-.00268*f])
  }
  stem(rows,[.418,.207,.129],1,4,1)
  // Opposite pairs on fine russet petioles. Stagger the angle on each
  // node to keep successive blades from covering each other.
  for(let j=1;j<=pairs;j++)for(const side of [-1,1]){
   const node=V(...rows[j])
   const a=yaw+side*((j===pairs?.61:1.19)+roll(-.34,.34))
   const q=roll(.04,.077),rise=roll(-.038,.016)
   const end=node.clone().add(V(q*cos(a),rise,q*sin(a)))
   const joint=node.clone().lerp(end,.41);joint.y+=roll(.004,.013)
   stem([[...node,.00153],[...joint,.00119],[...end,.00083]],[.52,.234,.12],2,3,1)
   blade(end,a+roll(-.37,.37),roll(-.74,.325),roll(.068,.103))
  }
 }

 function bough(trunk,forks,dir){
  const [x,y,z,r]=trunk[0]
  stem([trunk[0],[x+dir*.14,y,z,r-.002],...trunk.slice(1)],[.295,.245,.201],0,9,3)
  for(const [index,x,y,z,lift] of forks){
   const start=trunk[index],base=V(...start),tip=V(x,y,z),rows=[]
   const bend=roll(-.114,.114)
   for(let i=0;i<=4;i++){
    const f=i/4,b=sin(PI*f),p=base.clone().lerp(tip,f)
    p.y+=lift*b;p.z+=bend*b
    rows.push([...p,.0034+start[3]*.504*(1-f)])
   }
   stem(rows,[.33,.26,.179],0,5,2)
   const yaw=Math.atan2(z-base.z,x-base.x)
   const side=roll(0,1)<.5?1:-1
   shoot(rows[2],yaw+side*roll(.74,1.25),roll(.28,.40),roll(-.285,.062))
   shoot(rows[3],yaw-side*roll(.65,1.06),roll(.24,.345),roll(-.261,.053))
   shoot(rows[4],yaw+roll(-.35,.35),roll(.27,.38),roll(-.312,-.065))
  }
  shoot(trunk.at(-1),dir>0?0:PI,.311,-.141)
 }
 bough(left,leftForks,1)
 bough(right,rightForks,-1)
 if(drift){
  drift.tag(tints)
  motion.push(drift.update)
 }
 const leaves=new BufferGeometry()
 leaves.setAttribute('position',new Float32BufferAttribute(positions,3))
 // The three travelling blades can cross the entire tank. Keep their
 // triangles together at the end of the draw, outside the canopy crop.
 const moving=drift?triangles.filter(i=>tints[i][2]>1.5):[]
 leaves.setIndex(drift?triangles.filter(i=>tints[i][2]<=1.5).concat(moving):triangles)
 leaves.computeVertexNormals()
 k.add(leaves,(x,y,z,i)=>tints[i],3,(x,y,z,i)=>margins[i])
 const light='varying vec3 mapleKey;'
 const tree=k.flush(null,false,material(foliage,breeze,drift?{defines:{DRIFT:1}}:{},
  drift?{leafFlight:{value:drift.matrices}}:{},light,light+(drift?'uniform mat4 leafFlight[3];':'')))
 cropStream(tree,{padding:.032,movingTail:moving.length})
 if(drift)tree.geometry.boundingSphere.radius+=.92
 return tree
}

const breeze=`
 mapleKey=mat3(modelMatrix)*vec3(-.48,.86,.21);
 // The same continuous wind field acts on the leaf bases and stems.
 float give=smoothstep(.12,4.25,8.248-abs(L.x));
 #ifdef DRIFT
 if(B.z>1.5){
  mat4 flight=leafFlight[int(B.z-1.5)];
  p=(flight*vec4(p,1.)).xyz;
  give*=1.-smoothstep(.018,.33,length(p-L));
  norm=normalize(mat3(flight)*norm);
  L=p;
 }
 #endif
 float gust=t*.937+L.x*1.31+L.z*.936;
 p.y+=give*(.015*sin(gust)+.0052*sin(L.z*5.3+L.x*4.2-t*1.84));
 p.z+=give*.016*cos(.76*gust+L.y*1.601);
`

const foliage=`
 vec3 key=normalize(mapleKey);
 vec2 canopy=L.xz+L.y*vec2(.558,-.244);
 float beam=fb(1.83*canopy+.041*vec2(sin(.64*t),cos(.77*t)));
 float spot=smoothstep(.342,.664,beam);
 float direct=dot(norm,key);
 float detail=n(65.*(L.xz+.39*L.y));
 if(U.x>2.5){
  float vein=abs(B.y);
  float focus=1.-smoothstep(.042,.2,fwidth(B.x));
  float blade=B.x*9.-vein*.68;
  float tooth=fract(blade+.25*detail);
  float serration=tooth+.42*fract(2.*tooth);
  if(U.y>1.-.091*serration*focus)discard;
  float central=(1.-smoothstep(.018,.072,vein))*(1.-B.x);
  float branch=1.-smoothstep(.016,.103,abs(fract(blade)-.5));
  float edge=smoothstep(.839,.984,U.y);
  float pigment=sat(.75*B.z+.24*detail+.12*edge);
  col=mix(vec3(.113,.332,.109),vec3(.481,.664,.117),pigment);
  vec3 russet=mix(vec3(.512,.048,.012),vec3(1.,.589,.048),pow(pigment,1.52));
  col=mix(col,vec3(.416,.681,.113)+vec3(.379,.18,.116)*pigment,treeSeason.x);
  col=mix(col,russet,treeSeason.z);
  if(B.z>1.5)col=mix(vec3(.76,.206,.031),vec3(1.,.794,.161),.21*(B.z-2.)+.39*detail+.21*vein);
  if(treeSeason.w>.0&&B.z<.91*treeSeason.w)discard;
  col=mix(col,vec3(.324,.24,.161)+.45*top,treeSeason.w);
  col+=vec3(.197,.158,.071)*focus*(central+.254*branch+.393*edge);
  float through=max(-direct,0.);
  vec3 soft=vec3(.375,.507,.494)+.13*top;
  vec3 glow=vec3(1.016,.984,.797)*max(direct,0.)+vec3(1.16,.98,.371)*through;
  col*=soft+glow*(.423+.727*spot);
  col+=vec3(.207,.196,.118)*spot*pow(sat(dot(norm,normalize(key-rd))),25.);
 }else{
  float grain=n(vec2(L.x*13.7,L.y*98.+L.z*22.));
  float lichen=smoothstep(.585,.81,grain*.39+detail*.61)*top;
  col=mix(col,vec3(.41,.479,.224),lichen);
  col*=.675+.44*grain+.24*detail;
  col*=vec3(.421,.508,.567)+.22*top+vec3(.876,.807,.623)*sat(direct)*(.42+.58*spot);
  col=mix(col,vec3(.716,.822,.941)*(.82+.236*grain),treeSeason.w*smoothstep(.36,.78,top+.132*detail));
 }
 col*=1.-.34*streamSky.x+.31*streamSky.y*spot;
`
