import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {sin,cos,PI,exp}=Math,tau=2*PI
const v=(...a)=>new T.Vector3(...a)
const ease=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
const bump=x=>exp(-x*x)

// Local +Z faces the water. One continuous skin from the mantle tip
// to the crown of the arms, with a pinched collar behind the orbits.
export function pacificOctopus({grid,paint,material,lighting}){
 const parts=[]
 const skin=(g,tag=0)=>parts.push(paint(g,[tag,0,0]))
 // z, half width, centre height, half height
 const stations=[
  [-.646,.001,.412,.001],[-.616,.096,.414,.089],[-.533,.194,.398,.17],
  [-.419,.251,.385,.226],[-.315,.264,.36,.241],[-.184,.246,.32,.224],
  [-.105,.218,.294,.188],[-.067,.196,.279,.164],[-.045,.208,.274,.171],
  [.046,.229,.267,.161],[.134,.244,.256,.171],[.215,.231,.234,.142],
  [.293,.163,.204,.106],[.335,.078,.182,.062],[.35,.001,.178,.001]
 ]
 const sections=new T.CatmullRomCurve3(stations.map(([z,x,y])=>v(x,y,z)))
 const heights=new T.CatmullRomCurve3(stations.map(([z,,,r])=>v(r,0,z)))
 function surface(u,w){
  const section=sections.getPoint(w),height=heights.getPoint(w).x
  const a=tau*u,c=cos(a),s=sin(a),z=section.z
  const lobe=bump((z-.142)/.094)*bump((c-.45)/.37)
  const mantle=1-ease(-.47,.02,z)
  const shift=.079*mantle+.04*sin(9*z)*mantle
  const pleat=bump((z+.078)/.093)*sin(z*118+2.3*c)
  const lump=.5*sin(a*13+8*z)*sin(35*z+2.1*cos(6*a))+.38*cos(a*19+38*z)+.19*sin(a*28-47*z)
  const r=1+(.053*lump+.038*pleat)*Math.min(1,height*13)+.116*lobe
  return v(section.x*r*s+shift,section.y+height*c*r+.027*lobe+.018*mantle*s,z+.014*lobe)
 }
 skin(grid(84,74,surface))
 // Tapered, branched papillae follow the local surface instead of
 // protruding as spheres. Seeds are local so swimming routes never change.
 let seed=302
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 function papilla(p,up,r,h,tilt){
  const tangent=v(0,0,1).cross(up).normalize(),axis=up.clone().cross(tangent)
  const phase=rnd()*tau
  skin(grid(8,4,(u,w)=>{
   const a=tau*u
   const radius=r*(1-w)**1.17*(1+.19*cos(3*a+phase+3*w))
   return p.clone().addScaledVector(up,h*(w-.21))
    .addScaledVector(axis,radius*sin(a)+h*tilt*w*w)
    .addScaledVector(tangent,radius*cos(a)+h*.22*w*sin(phase))
  }))
 }
 for(let i=0;i<96;i++){
  const u=(rnd()-.5)*.66,w=.11+rnd()*.59,p=surface(u,w)
  const dx=surface(u+.002,w).sub(surface(u-.002,w)),dz=surface(u,w+.002).sub(surface(u,w-.002))
  const normal=dz.cross(dx).normalize(),r=.006+.018*rnd()**2
  papilla(p,normal,r,r*(.64+.51*rnd()),.19)
 }
 for(const side of [-1,1]){
  const eye=v(.232*side,.329,.175),axis=v(.856*side,.08,.511).normalize()
  const right=v(.511,0,-.856*side).normalize(),up=axis.clone().cross(right)
  const at=(x,y,z)=>eye.clone().addScaledVector(right,x).addScaledVector(up,y).addScaledVector(axis,z)
  // The last ring overhangs the cornea. The irides have no flat disks
  // across the face and retain a clear view along the oblique eye axis.
  const lids=[[.123,.105,-.103],[.118,.104,-.046],[.096,.086,-.006],[.084,.07,.009],
    [.074,.052,.012],[.064,.047,.009],[.057,.039,.016],[.05,.031,.023],[.045,.025,.021],[.04,.021,.009]]
  const lid=grid(44,lids.length-1,(u,w)=>{
   const [rx,ry,d]=lids[Math.round(w*(lids.length-1))],a=tau*u
   const wrinkle=(1-w)*(.008*cos(a*6+side)+.013*cos(a*3))
   return at((rx+wrinkle)*cos(a),ry*sin(a)+.016*(1-w)+.002*sin(4*a),
    d+.011*sin(a)*(1-w)+.004*sin(a*3)*(1-w))
  })
  skin(lid,3)
  skin(grid(40,12,(u,w)=>at(.048*w*cos(tau*u),.028*w*sin(tau*u),.015+.016*(1-w*w))),4)
  for(let i=0;i<5;i++){
   const p=at(.028*(i-2),.071-.005*(i-2)**2,-.015)
   papilla(p,up.clone().addScaledVector(axis,.46).normalize(),i===2?.034:.022,i===2?.066:.029,-.21)
  }
 }
 // Flexible funnel, with the lip turned back inside a dark open bore.
 const funnel=new T.CatmullRomCurve3([v(-.142,.22,-.071),v(-.23,.203,-.016),v(-.269,.197,.069),v(-.292,.187,.135)])
 const rim=[[0,.064],[.25,.063],[.48,.059],[.69,.052],[.9,.035],[.99,.036],[1,.029],[.96,.024],[.54,.018],[.42,0]]
 skin(grid(28,rim.length-1,(u,w)=>{
  const [t,r]=rim[Math.round(w*(rim.length-1))],p=funnel.getPointAt(t)
  const dir=funnel.getTangentAt(t),side=v(0,1,0).cross(dir).normalize()
  return p.addScaledVector(side,r*cos(tau*u)).addScaledVector(dir.cross(side),.82*r*sin(tau*u))
 }),5)
 const tips=[
  [[.16,.51,-.23],[.59,.58,-.41],[.99,.65,-.27],[.83,.68,-.14],[.68,.66,-.19],[.74,.65,-.24]],
  [[-.17,.53,-.23],[-.48,.51,-.56],[-.95,.49,-.77],[-1.48,.50,-.67],[-1.38,.54,-.57],[-1.23,.53,-.62]],
  [[1.09,.57,-.07],[1.38,.72,.14],[1.55,.79,.33],[1.3,.73,.39],[1.19,.68,.29],[1.32,.69,.245]],
  [[-1.21,.56,-.22],[-1.46,.64,-.30],[-1.86,.69,-.16],[-1.79,.66,.014],[-1.59,.65,.032],[-1.55,.64,-.055]],
  [[1.78,.48,-.24],[1.53,.48,-.55],[1.13,.477,-.68],[.59,.46,-.64],[.36,.46,-.56]],
  [[-1.90,.49,-.21],[-1.58,.48,-.41],[-1.10,.48,-.46],[-.66,.46,-.35],[-.52,.46,-.25]],
  [[2.56,.48,-.19],[2.37,.48,-.48],[1.97,.46,-.77],[1.47,.45,-.93],[1.07,.46,-.90]],
  [[-2.6,.48,-.21],[-2.89,.48,-.48],[-3.43,.49,-.51],[-3.99,.47,-.4],[-4.09,.46,-.30]]
 ]
 const polar=([a,r,h])=>v(sin(a)*r,h,cos(a)*r)
 const curves=tips.map((rows,i)=>{
  const a=(i%2?-1:1)*(.34+.8*Math.floor(i/2))
  return new T.CatmullRomCurve3([[a,.11,.169],[a,.272,.132],[a,.405,.085],[a,.493,-.016],...rows].map(polar))
 })
 const order=[0,2,4,6,7,5,3,1]
 for(const [k,i] of order.entries()){
  const path=curves[i],next=curves[order[(k+1)%8]]
  const web=grid(22,15,(u,w)=>{
   const f=(.012+.405*w)*(1-.112*sin(PI*u))
   const p=path.getPointAt(f).lerp(next.getPointAt(f),u)
   const drape=sin(PI*u)
   p.y+=.121*(1-.52*w-.137*w*drape)+.01*sin(7*u*PI+k*3+w*2)*drape
   p.multiplyScalar(1+.089*drape*w)
   return p.toArray()
  })
  parts.push(paint(web,[0,0,0]))
  const N=68,frames=path.computeFrenetFrames(N,false)
  const ref=v(0,-1,0),twist=Math.atan2(ref.dot(frames.binormals[0]),ref.dot(frames.normals[0]))
  const radius=f=>.004+.126*(1-f)**1.36
  const radial=(j,a)=>frames.normals[j].clone().multiplyScalar(cos(a)).addScaledVector(frames.binormals[j],sin(a))
  const points=Array.from({length:N+1},(_,j)=>path.getPointAt(j/N))
  const face=j=>twist+[3.9,2.98,-2.72,1.8,-1,2,2,-2][i]*ease(.16,.66,j/N)
  const arm=grid(16,N,(u,w)=>{
   const j=Math.round(N*w)
   return points[j].clone().addScaledVector(radial(j,face(j)+tau*u),
     radius(w)*(1+.025*sin(5*u*tau+w*9)+.022*cos(17*w+2*tau*u+i)))
  })
  parts.push(paint(arm,(x,y,z,j)=>[1,arm.attributes.uv.getY(j),i]))
  for(let j=19;j<66;j+=j<29?4:j<42?3:2){
   for(const sign of [-1,1]){
    const a=face(j)+sign*.43,r=radius(j/N),out=radial(j,a),right=radial(j,a+PI/2)
    const center=points[j].clone().addScaledVector(out,r*.872)
    const lip=[[.28,0],[.37,.202],[.36,.29],[.229,.302],[.126,.162],[0,.128]]
    const cup=grid(9,5,(u,w)=>{
     const [rr,h]=lip[Math.round(w*5)]
     return center.clone().addScaledVector(out,r*h).addScaledVector(right,cos(tau*u)*rr*r)
      .addScaledVector(frames.tangents[j],sin(tau*u)*rr*r).toArray()
    })
    parts.push(paint(cup,[2,j/N,i]))
   }
  }
 }
 const geometry=mergeGeometries(parts)
 geometry.userData.species='octopus'
 const dye=`
  // Chromatophores expand in patches. Use rest-space coordinates so the
  // pale freckles, copper rosettes and grey background move with the skin.
  vec2 q=L.xy+vec2(.47,.71)*L.z;
  vec2 h=L.yz+vec2(.39,-.83)*L.x;
  vec3 chip=ns(q*257.).rgb;
  float grain=.58*chip.r+.42*n(h*238.);
  float islands=.29*fb(q*8.)+.26*fb(h*7.)+.45*fb(L.xz*6.+L.y*vec2(4.,-7.));
  float freckles=.44*fb(q*53.)+.56*fb(h*69.);
  float pulse=.48+.41*cos(t*.37-1.)+.12*cos(t*.81+L.z*4.-1.8);
  float tinting=smoothstep(.09,.69,pulse+.82*(islands-.5)+.24*L.y);
  float relief=.62*islands+.38*freckles;
  float pigment=smoothstep(.348,.65,relief+.091*(grain-.5));
  vec3 stone=mix(vec3(.082,.109,.1),vec3(.511,.543,.428),pigment);
  vec3 copper=mix(vec3(.211,.031,.017),vec3(1.164,.455,.218),pigment);
  col=mix(stone,copper,tinting);
  float dry=smoothstep(.594,.756,freckles*.7+grain*.3);
  float pearl=smoothstep(.713,.778,.7*islands+.3*grain);
  col=mix(col,vec3(.937,.812,.66),.94*pearl+.28*dry);
  col*=.827+.252*grain+.075*chip.g;
  float fold=sin(105.*L.z+15.*islands+5.*freckles);
  col*=1.-.087*fold*smoothstep(.18,.32,L.y);
  col*=.86+.14*smoothstep(.0,.23,L.y+.13);
  if(B.x>.5&&B.x<1.5){
   float peach=smoothstep(.60,.97,cos(6.283185*U.x));
   col=mix(col,vec3(.817,.497,.351)*(.52+.7*freckles),.82*peach);
  }
  if(B.x>1.5&&B.x<2.5){
   float lip=smoothstep(.1,.43,U.y)*(1.-smoothstep(.523,.864,U.y));
   col=mix(vec3(.201,.066,.038),vec3(1.,.862,.721),lip)*(.8+.28*grain);
  }
  if(B.x>2.5&&B.x<3.5)col*=1.-.75*smoothstep(.722,1.,U.y);
  if(B.x>3.5&&B.x<4.5){
   float theta=U.x*6.283185;
   vec2 iris=U.y*vec2(cos(theta),sin(theta));
   float fiber=n(vec2(sin(theta),cos(theta))*53.+U.y*2.);
   col=mix(vec3(.135,.053,.016),vec3(1.04,.677,.206),.35+fiber*.45+.20*grain);
   col*=1.-.9*smoothstep(.61,.926,U.y);
   float pupil=length(vec2(iris.x*1.35,iris.y*5.63));
   col=mix(vec3(.006,.012,.014),col,smoothstep(.94,1.1,pupil));
   col+=vec3(.82,.918,1.)*exp(-85.*dot(iris-vec2(-.24,.24),iris-vec2(-.24,.24)));
  }
  if(B.x>4.5)col*=1.-.97*smoothstep(.67,.889,U.y);
  if(B.x<1.5||abs(B.x-3.)<.5){
   norm=normalize(norm+.096*(chip-.5));
   facing=sat(dot(norm,sun));
   top=sat(norm.y);
  }
 `
 const move=`
  float wave=t*1.38;
  float mantle=smoothstep(.16,.54,L.y)*(1.-smoothstep(-.36,.0,L.z));
  float reach=smoothstep(.36,.87,B.y)*mix(1.,.163,step(2.5,B.z));
  float travel=wave+B.z*2.47-B.y*5.2;
  if(B.x<2.5){
   p.y+=mantle*(.022*sin(wave)-.012*cos(wave*.54));
   p.xz+=mantle*(L.xz+vec2(0.,.16))*.09*cos(wave);
   p.y+=reach*(.052*sin(travel)+.044*cos(.61*t+B.z));
   p.xz+=reach*vec2(.032*cos(travel),.028*sin(travel*.72));
  }
  // Roll the two reaching arms from the elbow to the tip. Both
  // suckers and their support share the pivot, keeping each cup attached.
  if(B.x>.5&&B.x<2.5&&B.z<2.5){
   float curl=.62*sin(t*1.17+B.z*2.5-B.y*2.)*smoothstep(.38,.92,B.y);
   vec2 pivot=B.z<.5?vec2(.306,-.41):B.z<1.5?vec2(-.36,-.684):vec2(.64,.12);
   mat2 turn=mat2(cos(curl),sin(curl),-sin(curl),cos(curl));
   p.xy=pivot+turn*(p.xy-pivot);
   norm.xy=turn*norm.xy;
  }
  float lift=smoothstep(.0,.184,L.y)*(1.-smoothstep(.31,.51,length(L.xz)));
  p.x+=lift*(.031*sin(t*.65)+.008*cos(t*1.41));
  p.y+=lift*.014*cos(t*.67);
  p.z+=lift*.034*sin(t*.59);
  p.y+=lift*.021*sin(.83*t+.6);
 `
 return [geometry,material(dye+lighting,move)]
}
