import {BufferGeometry,Float32BufferAttribute,Ray,Vector3} from 'three'
import {gridNormals} from './mesh-build.js'

const {sin,cos,PI,max,min,abs}=Math
const tau=PI*2
const clay=[.793,.389,.253],rose=[.738,.35,.434],umber=[.627,.382,.238]
const sage=[.505,.618,.316],honey=[.824,.589,.246],slate=[.411,.459,.642]

// Rock centre, depth behind the pane, relief, colony radius, pigment.
// The highest tables are behind the turning lanes. Leave the sandy notch
// in the centre and the low contour swept by the rays' wings unobstructed.
const tables=[
 [-3.42,5.53,.886,.525,rose],[-4.91,5.32,.815,.576,sage],[-6.45,4.57,.593,.51,clay],
 [-6.63,2.08,.453,.428,umber],[2.97,5.42,.596,.426,clay],[4.16,5.41,.916,.592,umber],
 [5.95,5.29,.838,.577,rose],[6.44,3.82,.663,.44,sage],[6.45,1.11,.328,.417,slate]
]
const thickets=[
 [-2.846,5.26,.569,.33,honey],[-4.41,5.24,.487,.363,clay],[-5.979,5.32,.968,.388,slate],
 [-6.51,3.4,.717,.374,sage],[-6.26,1.27,.294,.31,rose],[3.668,5.17,.553,.334,slate],
 [5.14,5.22,.684,.443,honey],[6.48,4.85,.726,.379,clay],[6.42,2.41,.534,.438,rose],
 [5.87,.683,.118,.196,umber]
]
const heads=[
 [-3.957,5.27,.736,.31,sage],[-5.55,5.16,.62,.387,honey],[-6.437,3.99,.443,.356,umber],
 [-6.44,2.768,.358,.366,clay],[-5.921,.839,.159,.272,sage],[-5.38,.565,.097,.119,honey],
 [3.546,5.46,.879,.278,honey],[4.737,5.203,.61,.342,clay],[5.565,5.36,.77,.294,sage],
 [6.37,3.154,.475,.341,umber],[6.497,1.756,.384,.388,honey],[5.623,.56,.102,.134,clay]
]

// Intersect the actual distorted, rotated host rock once at build time.
// A nominal blob radius can be well above the triangulated surface.
function seat(rock,x,z){
 const {index,attributes:{position}}=rock
 const ray=new Ray(new Vector3(x,3,z),new Vector3(0,-1,0))
 const a=new Vector3(),b=new Vector3(),c=new Vector3(),hit=new Vector3()
 let height=-Infinity
 for(let i=0;i<index.count;i+=3){
  a.fromBufferAttribute(position,index.getX(i))
  b.fromBufferAttribute(position,index.getX(i+1))
  c.fromBufferAttribute(position,index.getX(i+2))
  if(ray.intersectTriangle(a,b,c,false,hit))height=max(height,hit.y)
 }
 return height
}

// Bake the occlusion once into the regular sand grid, including the
// downhill edge where the channel exposes the feet of the outcrops.
export function shoreShadow(terrain,columns){
 const {position:p,uv}=terrain.attributes,stride=columns+1,rows=p.count/stride
 const dx=p.getX(1)-p.getX(0),dz=p.getZ(stride)-p.getZ(0)
 return (x,z,w,d)=>{
  const u=(x-p.getX(0))/dx,v=(z-p.getZ(0))/dz
  const a=(1.42*w+.082)/dx,b=(1.42*d+.082)/abs(dz)
  for(let j=max(0,Math.ceil(v-b));j<rows&&j<=v+b;j++){
   for(let i=max(0,Math.ceil(u-a));i<=columns&&i<=u+a;i++){
    const q=((i-u)/a)**2+((j-v)/b)**2
    if(q>=1)continue
    const id=j*stride+i
    uv.setY(id,min(uv.getY(id),1-min(.67,w*1.91)*min(1,(1-q)*1.58)))
   }
  }
 }
}

export function isletCoral(k,shelves,shade){
 const xyz=[],tone=[],growth=[],faces=[]
 let {roll}=k
 // All sections have welded angular seams and a single vertex at each cap.
 // The rings run clockwise looking down the axis from the growing end.
 function vertex(x,y,z,colour,light,age){
  xyz.push(x,y,z)
  tone.push(colour[0]*light,colour[1]*light,colour[2]*light)
  growth.push(age)
 }
 function close(start,n,rings){
  for(let i=0;i<n;i++){
   let a=start+1+i,b=start+1+(i+1)%n
   faces.push(start,a,b)
   for(let j=1;j<rings;j++,a+=n,b+=n)faces.push(a,a+n,b+n,a,b+n,b)
   faces.push(a,start+1+n*rings,b)
  }
 }

 // Each shoot swells at its socket, bends, then narrows to a rounded bud.
 // Its three ring centres double as the attachment line for smaller shoots.
 function shoot(from,mid,to,radius,colour,tip,sides=5){
  const start=growth.length
  const axis=to.clone().sub(from).normalize()
  const u=new Vector3(axis.y,-axis.x,0).normalize(),v=u.clone().cross(axis)
  const phase=roll(0,tau),light=roll(.87,1.08)
  const ring=(p,r,f,age)=>{
   for(let i=0;i<sides;i++){
    const a=phase+tau*i/sides
    const w=r*(1+.077*cos(3*a+phase)+.048*sin(2*a))
    const dx=w*cos(a),dz=w*sin(a)
    vertex(p.x+u.x*dx+v.x*dz,p.y+u.y*dx+v.y*dz,p.z+v.z*dz,colour,f*light,age)
   }
  }
  const cap=(p,h,f,age)=>vertex(p.x+axis.x*h,p.y+axis.y*h,p.z+axis.z*h,colour,f*light,age)
  cap(from,-radius*.36,.49,.05)
  ring(from,radius,.61,.12)
  ring(mid,radius*(tip?.838:.739),.844,tip?.638:.36)
  ring(to,radius*(tip?.497:.468),tip?1.06:.874,tip?.912:.64)
  cap(to,radius*.397,tip?1.06:.881,tip?1:.72)
  close(start,sides,3)
 }

 function acropora(x,y,z,r,colour,table){
  const phase=roll(0,tau),width=table?1:.821
  const base=new Vector3(x,y-.142*r,z),stem=new Vector3(x,y+.154*r,z)
  const socket=base.clone().lerp(stem,.5)
  shoot(base,socket,stem,.21*r,colour,false,9)
  const arms=(table?7:5)+Math.floor(4.6*r)
  for(let i=0;i<arms;i++){
   const a=phase+tau*(i+roll(-.184,.184))/arms,c=cos(a),s=sin(a)
   const span=r*width*roll(.684,.878)
   const y0=y+r*roll(.033,.151)
   const hub=new Vector3(x,y0,z)
   const elbow=new Vector3(x+span*(.435*c-.086*s),y+r*roll(.21,.317),z+span*(.385*s+.084*c))
   const tip=new Vector3(x+span*c,y+r*roll(.291,table?.391:.521),z+span*.82*s)
   shoot(hub,elbow,tip,r*roll(.084,.109),colour,false,6)
   // Cluster upright axial tips along both sections of the parent. Shorter
   // outer tips make a broad uneven tabletop, taller ones a finger thicket.
   const count=table?7:5
   for(let j=0;j<count;j++){
    const t=(j+roll(.372,.982))/count
    const foot=t<.5?hub.clone().lerp(elbow,t*2):elbow.clone().lerp(tip,t*2-1)
    const endY=y+r*(table?.609+.068*cos(3*a+phase):.973-.259*t)
    const h=max(.149*r,(endY-foot.y)*roll(.778,1.193))
    const along=r*roll(.048,.148),fork=r*(j%2?-1:1)*roll(.049,.183)*(.54+.53*t)
    const dx=along*c-fork*s,dz=along*s+fork*c
    const tilt=.674+.163*sin(3.1*i+1.91*j)
    const bend=new Vector3(foot.x+tilt*dx,foot.y+.511*h,foot.z+tilt*dz)
    const end=new Vector3(foot.x+dx,foot.y+h,foot.z+dz)
    // Short inner shoots stay in the shade of the taller rim.
    shoot(foot,bend,end,r*roll(.044,.069)*(table?1:1.196),colour,true,j<4?4:5)
   }
  }
 }

 // A Porites head grows as a single low helmet with smaller overlapping
 // lobes. Their undersides return inside the parent even on a steep bank.
 function porites(x,y,z,r,colour){
  function lobe(cx,cy,cz,w,h,n,m){
   const start=growth.length,phase=roll(0,tau)
   vertex(cx,cy-h,cz,colour,.586,.12)
   for(let j=1;j<=m;j++){
    const a=PI*(j/(m+1)-.5),v=sin(a),rad=cos(a)
    for(let i=0;i<n;i++){
     const u=tau*i/n
     const fold=.113*sin(3*u+phase+v)+.061*cos(5*u+2*v-phase)+.047*cos(8*u+phase)
     const d=rad*w*(1+fold*rad)
     vertex(cx+d*cos(u),cy+h*(v+fold*rad*.741),cz+.872*d*sin(u),colour,
      .793+.209*v+.64*fold,.47+.24*v)
    }
   }
   vertex(cx,cy+h,cz,colour,1,.71)
   close(start,n,m)
  }
  lobe(x,y+.067*r,z,.89*r,.716*r,r<.21?10:14,r<.21?5:7)
  const phase=roll(0,tau)
  for(let j=0;j<4;j++){
   const a=phase+j*2.4,f=r*roll(.245,.46)
   lobe(x+.64*r*cos(a),y+r*roll(.064,.429),z+.533*r*sin(a),f,f*1.14,8,4)
  }
 }

 // Each overlapping plate has a rooted stem, an uneven lip and a
 // concave upper face. Edge colour follows the contour on both sides.
 function plate(x,y,z,r,colour,lean){
  const start=growth.length,phase=roll(0,tau),n=18
  vertex(x,y-.096*r,z,colour,.39,.02)
  for(const [span,h,light,age] of [[.19,.139,.44,.12],[.961,.359,.72,.711],
   [1,.446,1.09,1],[.64,.371,.944,.47]]){
   for(let i=0;i<n;i++){
    const a=i*tau/n,s=sin(a),c=cos(a)
    const l=span*(1+.109*cos(3*a+phase)+.079*sin(7*a)+.066*sin(4*a+phase))
    const ripple=.12*cos(3*a+phase)+.051*sin(7*a)+.216*s+.12*c
    vertex(x+r*(l*c+lean*span),y+r*(h+ripple*span),z+r*l*s*.86,
     colour,light+.081*cos(5*a+phase),age)
   }
  }
  vertex(x,y+r*.271,z,colour,.761,.39)
  close(start,n,4)
 }

 function socket(rock,x,z,r){
  const y=seat(rock,x,z)
  // Contact shadow on the host follows the colony, not the nominal rock cap.
  const {position:p,uv}=rock.attributes
  for(let i=0;i<p.count;i++){
   const dx=(p.getX(i)-x)/r,dz=(p.getZ(i)-z)/r
   uv.setY(i,uv.getY(i)*(1-.554*max(0,1-dx*dx-dz*dz)))
  }
  return y
 }
 for(const group of [tables,thickets,heads])for(const [x,depth,h,r,colour] of group){
  const z=-depth,w=min(.592,1.062*r+.127)
  const rock=k.blob(x,.234,z,w,h,.819*w,[.513,.474,.406],1,h>.29?2:1)
  shade(x,z,w,.819*w)
  const y=socket(rock,x,z,r)
  if(group===heads)porites(x,y,z,r,colour)
  else acropora(x,y,z,r,colour,group===tables)
 }
 // The inner pass is used by the chromis. Grow only behind its turning
 // envelope or out on the far shoulder of the right bank.
 let seed=138
 roll=(a,b)=>a+(b-a)*((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(const {rock,x,z,w} of shelves){
  shade(x,z,1.57*w,1.33*w)
  if(w<.22||z> -6.1&&abs(x)<2.78)continue
  const r=min(.316,.89*w)
  if(z< -7||x>2.5&&z< -6){
   acropora(x,socket(rock,x,z,r),z,r,x<0?honey:rose,false)
  }else{
   const colour=x<0?clay:x>3?sage:rose
   for(let j=0;j<3;j++){
    const u=x+r*(j-1)*.501,v=z+r*(j===1?-.309:.186)
    const size=r*(j===1?1.08:.691)
    plate(u,socket(rock,u,v,size),v,size,colour,(j-1)*.37)
   }
  }
 }
 const g=new BufferGeometry().setAttribute('position',new Float32BufferAttribute(xyz,3)).setIndex(faces)
 gridNormals(g)
 k.add(g,[0,0,0],2,(x,y,z,i)=>growth[i])
 g.attributes.tint.array.set(tone)
}

// Five unequal, slightly curled arms with a low central disc. Sample
// the actual sand triangles at every vertex, including the buried fringe.
export function sandStars(k,bed){
 const n=60,xyz=[],tone=[],faces=[],radius=[]
 for(const [x,z,r,phase,base] of [
  [1.44,-2.73,.162,.22,[.899,.419,.194]],[3.39,-1.68,.133,2.87,[.918,.592,.308]],
  [-1.57,-.98,.129,1.47,[.733,.337,.182]],[-3.71,-2.15,.174,4.72,[.847,.489,.267]]
 ]){
  const start=radius.length
  bed.contact(x,z,r*.78,r*.69,.514)
  xyz.push(x,bed.height(x,z)+.186*r,z)
  tone.push(...base)
  radius.push(0)
  for(let j=1;j<=5;j++)for(let i=0;i<n;i++){
   const a=tau*i/n,v=j/5
   const arm=(.5+.5*cos(5*a))**2.18
   const length=(.338+.662*arm)*(1+.101*cos(3*a+phase))
   const span=v*(length+(.534-length)*(1-v)**2)
   const angle=phase+a+.22*sin(2*a+phase)*span*span
   const X=x+r*span*cos(angle),Z=z+r*span*sin(angle)
   const height=(.178-.096*v+.027*arm)*(1-v**5)-.037*v**6
   xyz.push(X,bed.height(X,Z)+r*height,Z)
   const light=(.82+.214*arm+.086*sin(7*a+phase))*(1-.54*v**5)
   tone.push(base[0]*light,base[1]*light,base[2]*light)
   radius.push(span)
   const p=start+1+(j-1)*n+i,q=start+1+(j-1)*n+(i+1)%n
   if(j===1)faces.push(start,q,p)
   else faces.push(p-n,q-n,q,p-n,q,p)
  }
 }
 const g=new BufferGeometry().setAttribute('position',new Float32BufferAttribute(xyz,3)).setIndex(faces)
 gridNormals(g)
 k.add(g,[0,0,0],12,(_x,_y,_z,i)=>radius[i])
 g.attributes.tint.array.set(tone)
}

// Empty, half-buried valves among the broken grains. The ribs run all
// the way from the hinge to the scalloped rim. Sample the triangulated
// sand under every point, so even a chipped corner can't float.
export function shellBed(k,bed){
 const chalk=[1.04,.914,.734],pink=[1.078,.59,.407],ochre=[.748,.496,.279]
 const pieces=[
  [-2.956,-1.643,.057,1.03,13,pink],[-2.679,-1.516,.039,-.55,10,chalk],
  [-3.283,-1.069,.038,3.87,11,ochre],[-.689,-1.117,.044,1.89,12,chalk],
  [.641,-1.156,.035,4.38,10,pink],[2.694,-1.457,.046,5.52,12,ochre]
 ]
 for(const [x,z,size,yaw,ribs,col] of pieces){
  const n=2*ribs,m=8
  const g=k.grid(n,m,(u,v)=>{
   const a=(u-.5)*2.17,angle=yaw+a
   const ridge=.5+.5*cos(u*tau*ribs)
   const r=size*(.057+.943*v)*(1-.087*a*a+.031*ridge+.031*sin(7*a+yaw))
   const X=x+r*cos(angle),Z=z+r*sin(angle)
   const arch=sin(PI*u)**.49*sin(PI*v**.774)
   const h=size*(arch*(.225+.049*ridge+.034*a)-.024-.048*v**6)
   return [X,bed.height(X,Z)+h,Z]
  })
  gridNormals(g)
  k.add(g,(x,y,z,i)=>{
   const v=Math.floor(i/(n+1))/m,rib=i%(n+1)
   const root=.68+.26*v+.105*cos(19*v+.27*rib)-.144*(rib%2)
   return col.map(c=>c*root+.209*v**5)
  },16,(_x,_y,_z,i)=>Math.floor(i/(n+1))/m)
 }
 // Separate seed: changing the scatter must not rearrange the shoal.
 let seed=531
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const chips=[chalk,pink,ochre,[.42,.354,.302],[.759,.722,.652]]
 const xyz=[],tints=[],faces=[]
 for(const [x,z] of pieces)for(let j=0;j<22;j++){
  const angle=random()*tau,r=.049+.231*random(),span=.002+.009*random()**2
  const cx=x+r*cos(angle),cz=z+r*sin(angle),a=random()*tau
  const origin=xyz.length/3,tint=chips[Math.floor(random()*chips.length)]
  xyz.push(cx,bed.height(cx,cz)+.168*span,cz)
  tints.push(...tint)
  for(let i=0;i<6;i++){
   const dx=cos(i*PI/3)*span*(.36+.19*random()),dz=sin(i*PI/3)*span*(.16+.18*random())
   const X=cx+dx*cos(a)+dz*sin(a),Z=cz-dx*sin(a)+dz*cos(a)
   xyz.push(X,bed.height(X,Z)-.052*span,Z)
   tints.push(.64*tint[0],.64*tint[1],.64*tint[2])
   faces.push(origin,origin+1+(i+1)%6,origin+1+i)
  }
 }
 const g=new BufferGeometry().setAttribute('position',new Float32BufferAttribute(xyz,3)).setIndex(faces)
 gridNormals(g)
 k.add(g,chalk,16,.43)
 g.attributes.tint.array.set(tints)
}

// Keep the broad pigment and pale growth rims visible at a distance.
// Resolve the tiny, recessed corallite cups only at close range.
export const isletCoralShade=`
  float growth=smoothstep(.651,.973,U.y+.132*(patina-.5));
  float stipple=.53*noiseA+.32*grain+.15*speck;
  col=mix(B*vec3(1.29,1.09,1.),vec3(1.08,.961,.804),growth*.69);
  col*=.72+.54*stipple;
  col+=vec3(.172,.098,.081)*smoothstep(.6,.78,stipple)*top;
  col*=(.713+.249*top+.267*lit+.169*noiseA)*(.866+.226*grain+.127*speck);
  col+=vec3(.058,.046,.028)*growth*(.62+.64*lit);
  float closeReef=1.-smoothstep(.0014,.0068,length(fwidth(L)));
  if(closeReef>.001){
   vec3 axis=abs(norm);
   vec2 face=axis.y>max(axis.x,axis.z)?L.xz:(axis.x>axis.z?L.zy:L.xy);
   vec2 cell=face*78.+.127*grain;
   cell.x+=.5*mod(floor(cell.y),2.);
   vec3 seed=ns(floor(cell)).rgb;
   vec2 p=fract(cell)-.5+.246*(seed.xy-.5);
   float r=length(p)*(.871+.363*seed.z);
   float lip=1.-smoothstep(.016,.116,abs(r-.261));
   float pit=1.-smoothstep(.049,.216,r);
   col*=1.+closeReef*(lip*(.161-.693*p.y)-.472*pit+.141*(speck-.5));
  }
`
