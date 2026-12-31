import * as T from 'three'
import {cropStream} from './stream-crop.js'

const {PI,sin,cos,min,max}=Math
const turn=PI*2
const ledges=[
 [-7.26,4.518,-7.58],[-5.46,4.323,-7.34],[-3.32,4.236,-7.18],
 [-.92,3.737,-7.63],[1.65,3.6,-7.28],[4.41,3.212,-7.07],
 [6.65,3.848,-7.46],[-6.21,2.214,-5.698],[2.53,2.768,-6.065]
]
const V=(...a)=>new T.Vector3(...a)
const up=V(0,1,0)

// One indexed canopy batch for the stream's lower storey. Each crown
// produces upright new fronds and a much wider skirt of older ones.
export function streamFerns({k,material}){
 let seed=183501
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const range=(a,b)=>a+(b-a)*rand()
 const xyz=[],pigment=[],parts=[],flex=[],indices=[]
 function vertex(p,kind,v,u,w,tone){
  xyz.push(...p);parts.push(kind);flex.push(v);pigment.push([u,w,tone])
  return parts.length-1
 }
 function quad(a,b,c,d){indices.push(a,b,c,a,c,d)}

 // Follow the stipe around the curl without changing the angular seam
 // abruptly. The same tube narrows along the rachis in mature leaves.
 function stem(path,kind,tone,sides,axis){
  const count=path.length-1
  let across=axis
  for(let j=0;j<=count;j++){
   const q=path[j],u=j/count
   const dir=path[min(j+1,count)].clone().sub(path[max(j-1,0)]).normalize()
   const normal=V().crossVectors(dir,across).normalize()
   across=V().crossVectors(normal,dir)
   const width=kind===1?.0081-.0074*u:.008-.0036*u+.0036*sin(u*PI)
   const base=parts.length
   for(let i=0;i<sides;i++){
    const a=i*turn/sides
    const p=q.clone().addScaledVector(across,width*cos(a)).addScaledVector(normal,width*sin(a))
    vertex(p,kind,u,u,cos(a),tone)
    if(j){
     const a=base+i,b=base+(i+1)%sides
     quad(a-sides,b-sides,b,a)
    }
   }
  }
  if(kind===3){
   const start=parts.length-sides
   for(let i=1;i<sides-1;i++)indices.push(start,start+i,start+i+1)
  }
 }
 function pinna(root,direction,normal,length,width,tone,v,localCurl){
  // A low central keel, cupped edges and a drawn-out asymmetrical tip.
  // Both margins carry a signed width for the fine serration and veins.
  const across=V().crossVectors(direction,normal).normalize()
  let previous=vertex(root,2,v,0,0,tone)
  const lean=range(-.133,.133),arch=range(.041,.143)
  for(const [u,w] of [[.143,.723],[.418,1],[.771,.541]]){
   const center=root.clone().addScaledVector(direction,length*u)
    .addScaledVector(across,length*lean*u*u).addScaledVector(normal,length*arch*sin(PI*u))
   center.y-=localCurl*u*u
   const left=parts.length
   for(const s of [-1,0,1]){
    const p=center.clone().addScaledVector(across,width*w*s)
     .addScaledVector(normal,width*w*(s===0?.126:-.123+.124*s*sin(4*u+v*5)))
    vertex(p,2,v,u,s,tone)
   }
   if(u===.143)indices.push(previous,left,left+1,previous,left+1,left+2)
   else{
    quad(previous,left,left+1,previous+1)
    quad(previous+1,left+1,left+2,previous+2)
   }
   previous=left
  }
  const p=root.clone().addScaledVector(direction,length).addScaledVector(across,length*lean)
  p.y-=localCurl
  const tip=vertex(p,2,v,1,0,tone)
  indices.push(previous,tip,previous+1,previous+1,tip,previous+2)
 }

 function frond(base,angle,age,size,hue){
  const axis=V(cos(angle),0,sin(angle)),lateral=V(axis.z,0,-axis.x)
  const radius=size*range(.79,1.08)*(.337+.648*age)
  const rise=size*range(.86,1.13)*(1.12-.969*age)
  const bow=size*range(.76,1.137)*(.173+.448*age)
  const wave=range(0,turn),tone=hue+.24*(1-age)+range(-.163,.161)
  const path=[],nodes=12
  const origin=base.clone().addScaledVector(axis,range(.017,.058))
  for(let i=0;i<=nodes;i++){
   const s=i/nodes,p=origin.clone().addScaledVector(axis,radius*s*(.581+.419*s))
   p.addScaledVector(lateral,.087*s*sin(3.85*s+wave))
   p.y+=rise*s+bow*sin(PI*s)
   path.push(p)
  }
  stem(path,1,tone,5,lateral)
  const pairs=10+Math.floor(3*rand())
  const breadth=size*range(.141,.201)
  for(let i=0;i<=pairs;i++){
   const terminal=i===pairs
   // Stagger the pinnae and progressively sweep them toward the apex.
   for(const side of terminal?[1]:[-1,1]){
    const s=terminal?1:.138+.797*(i+.233*side+.121*rand())/(pairs-1)
    const j=min(nodes-1,Math.floor(nodes*s))
    const root=path[j].clone().lerp(path[j+1],nodes*s-j)
    const dir=path[j+1].clone().sub(path[j]).normalize()
    const across=V().crossVectors(up,dir).normalize()
    across.applyAxisAngle(dir,.443*sin(3.1*s+wave)+.164*side*sin(7.83*s+angle))
    const face=V().crossVectors(dir,across).normalize()
    const forward=.183+.787*s*s+range(-.088,.158)
    const blade=terminal?dir:across.multiplyScalar(side).addScaledVector(dir,forward).normalize()
    const span=terminal?.438:sin(PI*(.168+.811*s))**.739
    const length=breadth*span*range(.87,1.154)
    const width=size*range(.025,.037)*(.337+.663*span)
    pinna(root,blade,face,length,width,tone+range(-.061,.069),s,length*range(.068,.232))
   }
  }
 }

 function crozier(base,angle,size){
  const axis=V(cos(angle),0,sin(angle)),lateral=V(-axis.z,0,axis.x)
  const foot=base.clone().addScaledVector(axis,.041)
  const height=range(.578,.864)*size,radius=range(.043,.064)*size,tone=range(.74,.95)
  const path=[]
  for(let i=0;i<8;i++){
   const u=i/8
   const p=foot.clone().addScaledVector(axis,.154*sin(u*1.58))
   p.y+=u*height
   path.push(p)
  }
  // Unfurling young tip. Keep adjacent turns apart by more than the
  // stem diameter even in the smallest of the two lower plants.
  for(let i=0;i<=19;i++){
   const u=i/19,a=turn*1.248*u,r=radius*(1-.811*u)
   const p=foot.clone().addScaledVector(axis,.154+radius-r*cos(a))
   p.y+=height+r*sin(a)
   path.push(p)
  }
  stem(path,3,tone,6,lateral)
  for(let i=5;i<=10;i++){
   const n=path[i+1].clone().sub(path[i]).normalize()
   const side=i%2===0?-1:1
   const dir=n.clone().addScaledVector(lateral,.83*side).normalize()
   pinna(path[i],dir,V().crossVectors(n,lateral),.039,.01,tone,i/(path.length-1),0)
  }
 }

 // Fit the spread of each crown to its own available space, preserving
 // the shape of the distal leaflets even close to the glass or a fall.
 function fit(first,axis,root,lo,hi){
  let minAt=root,maxAt=root
  for(let j=3*first+axis;j<xyz.length;j+=3){
   minAt=min(minAt,xyz[j]);maxAt=max(maxAt,xyz[j])
  }
  const low=min(1,(lo-root)/(minAt-root)),high=min(1,(hi-root)/(maxAt-root))
  for(let j=3*first+axis;j<xyz.length;j+=3){
   const offset=xyz[j]-root
   xyz[j]=root+offset*(offset<0?low:high)
  }
 }
 ledges.forEach(([x,y,z],i)=>{
  const first=parts.length,base=V(x,y-.087,z),orientation=range(0,turn)
  const size=[1.03,.873,.986,1.124,1.041,1.012,1.117,.945,.816][i]
  const hue=range(.196,.724)
  for(let j=0;j<10;j++){
   const az=orientation+2.39996*j+range(-.154,.154)
   frond(base,az,(j+rand())/10,size,hue)
  }
  crozier(base,range(.23,PI-.23),size)
  if(i===3||i===7)crozier(base,range(3.18,5.735),size*.78)
  let left=-8.19,right=8.19
  for(const fall of [-4.35,3.36]){
   if(x<fall)right=min(right,fall-.436)
   else left=max(left,fall+.436)
  }
  fit(first,0,x,left,right)
  fit(first,1,y,1.72,5.24)
  fit(first,2,z,-8.486,-4.47)
 })
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setIndex(indices)
 g.computeVertexNormals()
 k.add(g,(_x,_y,_z,i)=>pigment[i],1,(_x,_y,_z,i)=>flex[i])
 for(let i=0;i<parts.length;i++)g.attributes.uv.setX(i,parts[i])
 const o=k.flush(null,false,material(leaves,wind,{},{},light,light))
 cropStream(o,{padding:.036})
 return o
}

const light='varying vec3 fernKey;'
const wind=`
 fernKey=mat3(modelMatrix)*vec3(-.48,.86,.21);
 float bend=U.y*U.y;
 float gust=1.13*t+.829*p.x+.563*p.z;
 p.x+=bend*(.017*sin(gust)+.004*sin(gust*2.1+4.68*p.y));
 p.z+=bend*.011*sin(1.47*t-.96*p.x+1.44*p.y);
 p.y+=bend*.005*sin(gust+2.31*p.x);
`
const leaves=`
 float u=B.x,margin=abs(B.y),kind=floor(U.x+.5);
 vec2 localShade=L.xz+L.y*vec2(.558,-.244);
 float shade=fb(1.83*localShade+.041*vec2(sin(.64*t),cos(.77*t)));
 float fleck=n(319.*L.xy+L.z*vec2(-171.,364.));
 float hue=sat(B.z+.149*(shade-.5));
 float sunlit=smoothstep(.357,.68,shade);
 float heightF=0.,glow=0.;
 float ao=.41+.59*smoothstep(.05,.81,U.y);
 if(kind==2.){
  float units=fwidth(u);
  float detailF=1.-smoothstep(.024,.122,units);
  float teeth=fract(13.4*u+.291*B.y);
  float notch=.151*smoothstep(.49,.958,teeth)*(1.-smoothstep(.959,1.,teeth));
  if(margin>1.-notch*detailF)discard;
  float angle=11.28*u-1.851*margin+.46*margin*margin+.163*B.y;
  float rib=1.-smoothstep(.018,.121,margin);
  float vein=1.-smoothstep(.04,.13,abs(fract(angle+.5)-.5));
  float channels=(rib+.543*vein*(1.-margin))*detailF;
  float edge=smoothstep(.807,.997,margin);
  float rosette=.778+.186*smoothstep(.045,.531,u)+.079*fleck*detailF;
  col=mix(vec3(.047,.172,.051),vec3(.394,.564,.142),hue)*rosette;
  col+=vec3(.173,.143,.063)*channels+vec3(.043,.053,.011)*edge;
  heightF=.00046*channels+.00015*fleck*detailF;
  glow=.311+.572*margin+.119*fleck*detailF;
 }else{
  float fresh=kind==3.?1.:.2;
  float scaleF=smoothstep(.58,.927,n(L.xy*vec2(241.,327.)+139.*L.z));
  col=mix(vec3(.217,.181,.066),vec3(.517,.617,.169),sat(hue*.649+fresh*.29));
  col*=.927+.116*B.y+.113*fleck-.223*scaleF;
  heightF=.00051*scaleF;
  ao+=.074*fresh;
 }
 norm=microNormal(P,norm,heightF);
 col*=vec3(1.)+treeSeason.x*vec3(.32,.15,-.09)+treeSeason.z*vec3(.65,-.137,-.12);
 col=mix(col,vec3(.143,.163,.101)+.147*col,treeSeason.w);
 vec3 key=normalize(fernKey);
 float lit=dot(norm,key),facingSky=.5+.5*norm.y;
 float through=sat(-lit)*glow;
 vec3 sky=mix(vec3(.329,.439,.441),vec3(.62,.716,.719),facingSky);
 vec3 direct=vec3(1.,.946,.734)*sat(lit)*(.26+.611*sunlit);
 vec3 transmission=through*vec3(.827,.742,.153)*(.371+.628*sunlit);
 float wet=pow(sat(dot(norm,normalize(key-rd))),26.);
 col=ao*(col*(sky+direct+transmission)+vec3(.161,.187,.126)*wet*(.369+.611*sunlit));
 col+=ao*through*vec3(.097,.133,.014)*(.286+.714*sunlit);
 col*=1.+mood.y*vec3(.49,.194,.023);
 col*=1.-.3*streamSky.x+.31*streamSky.y*sunlit;
 col=mix(col,vec3(.732,.821,.923)*(.76+.2*fleck)*ao,
         treeSeason.w*smoothstep(.35,.84,norm.y+.19*fleck)*smoothstep(1.72,1.93,L.y));
`
