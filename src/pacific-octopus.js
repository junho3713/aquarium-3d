import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {gridLOD} from './mesh-lod.js'

const {sin,cos,PI,exp}=Math,tau=2*PI
const v=(...a)=>new T.Vector3(...a)
const ease=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
const bump=x=>exp(-x*x)

// The lower arm wraps the near side of the shaft, with less clearance
// than the two that reach into open water.
export const pillarCurl=.24

export function octopusFrame(close){
 // Metres in the resting model's frame. Keep the near pupil and the
 // breathing collar in view even when the animal leans forward.
 return close?{station:10.65,point:v(-.123,.28,.05),height:.852,width:1.091}:
  {station:11.33,point:v(0,-.122,0),height:1.98,width:1.91}
}

// Keep both rows of cups. At walking distance just four rings describe
// a cup, sampling the base, both sides of the rim and the depression.
export function octopusLOD(g){
 return gridLOD(g,(n,m,start)=>{
  const tag=g.attributes.tint.getX(start)
  if(tag===2)return [5,3]
  if(tag===1)return [8,m/2]
  if(n===8)return [4,2]
  return [Math.ceil(n/2),Math.ceil(m/2)]
 })
}

// Local +Z faces the water. One continuous skin from the mantle tip
// to the crown of the arms, with a pinched collar behind the orbits.
export function pacificOctopus({grid,paint,material,lighting}){
 const parts=[]
 const skin=(g,tag=0)=>parts.push(paint(g,[tag,0,0]))
 // z, half width, centre height, half height
 const stations=[
  [-.68,.001,.369,.001],[-.646,.096,.383,.089],[-.552,.208,.38,.171],
  [-.42,.262,.358,.218],[-.315,.264,.344,.226],[-.184,.246,.32,.216],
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
  const ridge=bump((sin(8*a+3*z+.39*sin(22*z+3*a)))/.47)
  const r=1+(.064*lump+.048*pleat+.036*ridge)*Math.min(1,height*13)+.116*lobe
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
   const radius=r*(1-w)**.73*(1+.19*cos(3*a+phase+3*w))
   return p.clone().addScaledVector(up,h*(w-.21))
    .addScaledVector(axis,radius*sin(a)+h*tilt*w*w)
    .addScaledVector(tangent,radius*cos(a)+h*.22*w*sin(phase))
  }))
 }
 for(let i=0;i<96;i++){
  const u=(rnd()-.5)*.66,w=.11+rnd()*.59,p=surface(u,w)
  const dx=surface(u+.002,w).sub(surface(u-.002,w)),dz=surface(u,w+.002).sub(surface(u,w-.002))
  const normal=dz.cross(dx).normalize(),r=.009+.021*rnd()**2
  papilla(p,normal,r,r*(.72+.49*rnd()),.19)
 }
 for(const side of [-1,1]){
  const eye=v(.232*side,.329,.175),axis=v(.856*side,.08,.511).normalize()
  const right=v(.511,0,-.856*side).normalize(),up=axis.clone().cross(right)
  const at=(x,y,z)=>eye.clone().addScaledVector(right,x).addScaledVector(up,y).addScaledVector(axis,z)
  // The last ring overhangs the cornea. The irides have no flat disks
  // across the face and retain a clear view along the oblique eye axis.
  const lids=[[.081,.057,-.151],[.123,.105,-.103],[.118,.104,-.046],[.096,.086,-.006],[.084,.07,.009],
    [.074,.055,.015],[.063,.045,.011],[.056,.038,.018],[.048,.029,.025],[.042,.022,.021],[.036,.018,.009]]
  const lid=grid(44,lids.length-1,(u,w)=>{
   const [rx,ry,d]=lids[Math.round(w*(lids.length-1))],a=tau*u
   const wrinkle=(1-w)*(.008*cos(a*6+side)+.013*cos(a*3))
   return at((rx+wrinkle)*cos(a),ry*sin(a)+.016*(1-w)+.002*sin(4*a),
    d+.011*sin(a)*(1-w)+.004*sin(a*3)*(1-w))
  })
  skin(lid,3)
  skin(grid(40,12,(u,w)=>at(.048*w*cos(tau*u),.028*w*sin(tau*u),.015+.016*(1-w*w))),4)
  for(let i=0;i<5;i++){
   const p=at(.024*(i-2),.073-.006*(i-2)**2,-.005)
   papilla(p,up.clone().addScaledVector(axis,.46).normalize(),i===2?.036:.024,i===2?.073:.034,-.21)
  }
  // Turn the mantle margin inward behind each eye. The pale inner fold
  // is recessed and the rounder outer lip contracts with the breath.
  const collar=[[.162,.102,.135],[.141,.08,.213],[.123,.056,.246],[.106,.038,.258],
   [.098,.03,.257],[.091,.027,.246],[.083,.025,.233],[.063,.014,.226],[0,0,.224]]
  skin(grid(36,collar.length-1,(u,w)=>{
   const [ry,rz,breadth]=collar[Math.round(w*(collar.length-1))]
   const h=ry*sin(tau*u),edge=rz*cos(tau*u)
   return [side*(breadth-2.94*h*h+.004*sin(5*tau*u)*(1-w)),
    .317+h,-.063+edge+.41*h-.97*h*h]
  }),6)
 }
 // Flexible funnel, with the lip turned back inside a dark open bore.
 const funnel=new T.CatmullRomCurve3([v(-.142,.236,-.071),v(-.234,.252,-.016),v(-.295,.268,.069),v(-.332,.269,.134)])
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
   const f=(.012+.386*w)*(1-.214*sin(PI*u))
   const p=path.getPointAt(f).lerp(next.getPointAt(f),u)
   const drape=sin(PI*u)
   p.y+=.106*(1-.59*w-.37*drape)+.014*sin(7*u*PI+k*3+w*2)*drape
   p.multiplyScalar(1+.062*drape*w)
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
    const lip=[[.32,0],[.421,.171],[.405,.316],[.304,.335],[.093,.246],[0,.139]]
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
  vec3 warp=skinField(L*6.)-.5;
  vec3 blotch=skinField(L.zxy*16.+.71*warp);
  vec3 grainWarp=blotch-.5;
  vec3 bumps=skinField(L.yzx*41.+1.27*grainWarp.yzx+.74*warp);
  vec3 spots=skinField(L*88.+1.44*bumps+1.53*grainWarp);
  vec3 chip=skinField(L.zxy*251.+2.4*grainWarp+1.5*spots);
  float grain=.7*chip.r+.3*chip.g;
  float islands=.36*blotch.x+.28*blotch.y+.36*(.5+warp.z);
  float freckles=.44*bumps.x+.56*spots.y;
  float age=t+mantleOffset;
  float pulse=.48+.38*cos(age*.37-1.+.47*L.z)+.13*cos(age*.81+L.z*4.-1.8);
  float tinting=smoothstep(.09,.69,pulse+.61*(islands-.5)+.22*L.y);
  float relief=.54*islands+.28*freckles+.18*grain;
  float pigment=smoothstep(.271,.718,relief);
  vec3 stone=mix(vec3(.093,.133,.118),vec3(.651,.66,.53),pigment);
  vec3 copper=mix(vec3(.287,.028,.022),vec3(1.336,.371,.177),pigment);
  col=mix(stone,copper,tinting);
  float dry=smoothstep(.643,.855,.58*freckles+.42*grain);
  float pearl=smoothstep(.663,.831,.37*spots.z+.35*blotch.b+.28*grain);
  col=mix(col,vec3(.99,.814,.669),.66*pearl+.28*dry);
  col*=.795+.247*grain+.114*chip.g;
  float fold=sin(85.*L.z+16.*islands+6.*bumps.z);
  float mound=smoothstep(.31,.86,.6*bumps.z+.4*spots.b);
  vec3 pores=microNormal(P,norm,.0054*mound+.0018*grain+.0024*freckles+.00057*fold);
  col*=.925+.158*mound;
  col*=.86+.14*smoothstep(.0,.23,L.y+.13);
  if(B.x>.5&&B.x<1.5){
   float peach=smoothstep(.60,.97,cos(6.283185*U.x));
   col=mix(col,vec3(.948,.511,.329)*(.63+.64*freckles),.84*peach);
  }
  if(B.x>1.5&&B.x<2.5){
   float lip=smoothstep(.06,.46,U.y)*(1.-smoothstep(.63,.92,U.y));
   float channels=cos(100.53*U.x+.8*grain)*(1.-smoothstep(.027,.084,fwidth(U.x)));
   col=mix(vec3(.594,.264,.154),vec3(1.17,.883,.706),lip)*(.85+.28*grain+.057*channels);
   col*=1.-.68*smoothstep(.832,.988,U.y);
  }
  if(B.x>2.5&&B.x<3.5)col*=1.-.75*smoothstep(.722,1.,U.y);
  if(B.x>3.5&&B.x<4.5){
   float theta=U.x*6.283185;
   vec2 iris=U.y*vec2(cos(theta),sin(theta));
   float fiber=n(vec2(sin(theta),cos(theta))*53.+U.y*2.);
   col=mix(vec3(.223,.071,.039),vec3(1.23,.741,.448),.21+fiber*.35+.17*grain);
   col*=1.-.88*smoothstep(.46,.855,U.y);
   float pupil=length(vec2(max(0.,abs(iris.x)-.4)*5.63,(iris.y-.143*iris.x*iris.x)*4.67));
   col=mix(vec3(.009,.012,.014),col,smoothstep(.84,1.14,pupil));
   vec2 reflection=(iris-vec2(-.141,.196))*vec2(4.6,10.);
   col+=vec3(.349,.436,.515)*exp(-dot(reflection,reflection));
  }
  if(B.x>4.5&&B.x<5.5)col*=1.-.97*smoothstep(.67,.889,U.y);
  if(B.x>5.5){
   float recess=smoothstep(.49,.742,U.y);
   col=mix(col,vec3(.991,.372,.124)*(.7+.44*freckles),(.38+.42*tinting)*smoothstep(.22,.483,U.y));
   col=mix(col,mix(vec3(.045,.012,.014),vec3(.736,.637,.527),smoothstep(.726,1.,U.y)),recess);
  }
  if(B.x<1.5||abs(B.x-3.)<.5){
   norm=pores;
   facing=sat(dot(norm,sun));
   top=sat(norm.y);
  }
 `
 const move=`
  float age=t+mantleOffset;
  float wave=age*1.38;
  float mantle=smoothstep(.16,.54,L.y)*(1.-smoothstep(-.36,.0,L.z));
  float reach=smoothstep(.36,.87,B.y)*mix(1.,.163,step(2.5,B.z));
  float travel=wave+B.z*2.47-B.y*5.2;
  if(B.x>5.5){
   float h=L.y-.317;
   float edge=L.z+.063-.41*h+.97*h*h;
   float pump=.5+.5*cos(wave-.44);
   p.z-=edge*(.16+.454*pump)*smoothstep(.0,.38,U.y);
   p.x+=sign(L.x)*(.007-.011*pump)*smoothstep(.0,.37,U.y);
  }
  if(B.x>4.5&&B.x<5.5){
   float outflow=smoothstep(.32,.99,cos(wave-.85));
   p.xy+=vec2(-.012,.014)*outflow*smoothstep(.0,.59,U.y);
  }
  if(B.x<2.5){
   p.y+=mantle*(.022*sin(wave)-.012*cos(wave*.54));
   p.xz+=mantle*(L.xz+vec2(0.,.16))*.09*cos(wave);
   p.y+=reach*(.052*sin(travel)+.044*cos(.61*age+B.z));
   p.xz+=reach*vec2(.032*cos(travel),.028*sin(travel*.72));
  }
  // Roll the two reaching arms from the elbow to the tip. Both
  // suckers and their support share the pivot, keeping each cup attached.
  if(B.x>.5&&B.x<2.5&&B.z<2.5){
   float sweep=abs(B.z-1.)<.5?${pillarCurl}:.62;
   float curl=sweep*sin(age*1.17+B.z*2.5-B.y*2.)*smoothstep(.38,.92,B.y);
   vec2 pivot=B.z<.5?vec2(.306,-.41):B.z<1.5?vec2(-.36,-.684):vec2(.64,.12);
   mat2 turn=mat2(cos(curl),sin(curl),-sin(curl),cos(curl));
   p.xy=pivot+turn*(p.xy-pivot);
   norm.xy=turn*norm.xy;
  }
  float lift=smoothstep(.0,.184,L.y)*(1.-smoothstep(.31,.51,length(L.xz)));
  p.x+=lift*(.031*sin(age*.65)+.008*cos(age*1.41));
  p.y+=lift*.014*cos(age*.67);
  p.z+=lift*.034*sin(age*.59);
  p.y+=lift*.021*sin(.83*age+.6);
 `
 const clock='uniform float mantleOffset;'
 // Interpolate adjacent slices of the shared noise texture. The same
 // speckle can wrap round a curling arm without stretching into lines.
 const pigmentField=`
  vec3 skinField(vec3 p){
   vec3 f=fract(p);
   f=f*f*(3.-2.*f);
   vec2 layer=vec2(37.,113.);
   vec2 coord=floor(p.xy)+f.xy+.5+floor(p.z)*layer;
   float lod=max(0.,log2(max(.5,length(fwidth(p))*.63)));
   vec3 a=textureLod(randomMap,coord/512.,lod).rgb;
   vec3 b=textureLod(randomMap,(coord+layer)/512.,lod).rgb;
   return mix(a,b,f.z);
  }
 `
 return [geometry,material(dye+lighting,move,{},{mantleOffset:{value:0}},clock+pigmentField,clock)]
}
