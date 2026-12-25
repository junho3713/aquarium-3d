import {Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {sin,cos,PI,max,min,sqrt,round}=Math
const tau=2*PI,V=(...xyz)=>new Vector3(...xyz)
const ramp=(a,b,t)=>{const u=min(1,max(0,(t-a)/(b-a)));return u*u*(3-2*u)}

// A single wall runs from the oval mouth to the folded rim and back
// under the broad pedal disc. Its lower skirt settles into the ledge.
const foot=[
 [0,.021],[.056,.027],[.089,.049],[.122,.061],[.165,.052],
 [.318,.046],[.559,.042],[.757,.033],[.895,.019],[.979,.007],
 [1,-.009],[.982,-.028],[.969,-.051],[.988,-.076],
 [.779,-.108],[.451,-.115],[0,-.112]
]
function disc(a,r,y){
 const wave=.068*sin(3*a+.58)+.042*cos(7*a-1.2*r)+.021*sin(11*a+.73*r)
 const reach=r*(1+r*wave+.056*r*sin(16*a+4*y)*(1-ramp(-.095,.019,y)))
 const folds=.013*sin(5*a+1.03*r)+.009*cos(9*a-.86*r)+.003*sin(17*a+.23)
 return V(.246*reach*cos(a),y+1.29*r*folds,.223*reach*sin(a)*(.51+.49*ramp(.074,.28,r)))
}

// Height samples are denser around the vesicle and taper. Keep the
// long axis first so mesh-lod can halve both coordinates of a tentacle.
const stations=[0,.122,.244,.348,.457,.553,.636,.702,.755,.801,.848,.895,.939,.973,.994,1]
const width=[.316,1.14,1.027,.942,.873,.788,.71,.666,.632,.55,.448,.343,.266,.249,.173,0]
const bulb=[0,0,0,0,0,0,.083,.319,.617,.826,.799,.41,.07,.012,0,0]
const segments=stations.length-1
function tendril(grid,i,count){
 const a=2.39996323*i+.034*sin(11.3*i)
 const r=sqrt(.033+.855*((i+.5)/count)**.84),c=cos(a),s=sin(a)
 const phase=tau*((.6937141*i+.138)%1)
 const wave=sin(2.77*i+.35),curl=cos(5.184*i+1.41)
 const length=.277-.122*r*r+.033*wave+.014*sin(8*a)
 const gauge=.00942+.00157*cos(4.62*i)+.00077*wave
 const bud=.208+.951*(.5+.5*sin(9.31*i+2.72*a))+.238*r
 const offset=.064*sin(8.94*i)-.037*r+.009
 const h=stations.map(t=>t+offset*(1-Math.abs(2*t-1)**4))
 const footY=.027-.043*r**3
 const centers=[disc(a,r,footY)]
 // Integrate a changing tangent in arc length. The outer whorls
 // sweep down the side of the disc, while inner tips catch the swell.
 for(let j=1;j<=segments;j++){
  const q=(h[j]+h[j-1])*.5
  const lean=.145+.79*r**2+.386*sin(5.56*q+3*a)+.312*sin(7.42*q+phase)
   +(.93*curl+.98*r**4)*ramp(.475,.966,q)
  const bend=.274*sin(8.43*q+3.6*a)+.306*cos(6.11*q+phase)+.142*wave
  const u=sin(lean)*cos(bend),v=sin(bend)
  const tangent=V(u*c-v*s+.253*sin(5.77*q+1.13*r),cos(lean)*cos(bend),
   u*s+v*c+.204*cos(5.62*q-.65*r)).normalize()
  centers[j]=centers[j-1].clone().addScaledVector(tangent,length*(h[j]-h[j-1]))
 }
 // Parallel transport keeps the striations continuous even at a curled
 // tip. Slight off-axis swell avoids a string of identical round beads.
 let across=V(-s,0,c)
 const axes=centers.map((p,j)=>{
  const axis=(centers[j+1]||p).clone().sub(centers[j-1]||p).normalize()
  const deep=V().crossVectors(axis,across).normalize()
  across=V().crossVectors(deep,axis)
  const w=gauge*(width[j]+bulb[j]*bud)
  return {axis,across:across.clone().multiplyScalar(w),deep:deep.multiplyScalar(w*(.975+.073*curl))}
 })
 const g=grid(segments,8,(u,v)=>{
  const j=round(u*segments),angle=v===1?0:tau*v
  const {across,deep}=axes[j]
  const swell=1+.121*bulb[j]*sin(angle+phase)
  return centers[j].clone().addScaledVector(across,cos(angle)*swell).addScaledVector(deep,sin(angle)*swell)
 })
 const {uv,normal}=g.attributes
 for(let j=0;j<uv.count;j++)uv.setX(j,h[j%(segments+1)])
 for(let j=segments;j<uv.count;j+=segments+1)normal.setXYZ(j,...axes[segments].axis)
 return {g,phase,r}
}

export function bubbleTip({grid,paint,material}){
 const pieces=[],sides=64
 // Weld only the shading. The seam keeps both ends of its UV range.
 function seam(g,start,step,count,span){
  const n=g.attributes.normal,v=V(),q=V()
  for(let j=start;j<start+step*count;j+=step){
   v.fromBufferAttribute(n,j).add(q.fromBufferAttribute(n,j+span)).normalize()
   n.setXYZ(j,...v)
   n.setXYZ(j+span,...v)
  }
 }
 const base=grid(sides,foot.length-1,(u,v)=>disc(u===1?0:tau*u,...foot[round(v*(foot.length-1))]))
 const {normal}=base.attributes
 for(let j=0;j<=sides;j++){
  normal.setXYZ(j,0,1,0)
  normal.setXYZ(normal.count-1-j,0,-1,0)
 }
 seam(base,0,sides+1,foot.length,sides)
 pieces.push(paint(base,(_x,_y,_z,j)=>[0,foot[Math.floor(j/(sides+1))][0],0]))
 const count=168
 for(let i=0;i<count;i++){
  const {g,phase,r}=tendril(grid,i,count)
  seam(g,0,1,segments+1,8*(segments+1))
  pieces.push(paint(g,[1,phase,r]))
 }
 const geo=mergeGeometries(pieces)
 geo.userData.species='anemone'
 geo.computeBoundingSphere()
 geo.boundingSphere.radius+=.056
 const morph='varying float colony;'
 return [geo,material(tissue,swell,{},{},morph,morph)]
}

// The flow varies across the reef but stays coherent through a group
// of adjacent tentacles. The last whorl trails the reversing surge.
const swell=`
 colony=.5+.5*sin(modelMatrix[3].z*.649+modelMatrix[3].x*.483);
 if(B.x>.5){
  float h=U.x;
  float phase=modelMatrix[3].z*.693+modelMatrix[3].x*.418;
  float current=1.136*t+phase+.392*sin(.43*t+phase);
  float front=L.z*4.13+L.x*2.14-B.z*.591;
  float wave=current+front-.914*h;
  float eddy=1.739*t+B.y+front-1.139*h;
  float slack=.733+.267*cos(.817*t+phase);
  vec2 flow=vec2(.028*sin(wave)+.0065*sin(eddy),
   .021*cos(.813*current+front-.693*h)+.006*cos(eddy*1.27));
  float reach=h*h*(1.39-.39*h);
  p.xz+=flow*reach*slack;
  p.y+=reach*(.006*sin(eddy-.633)+.004*cos(wave)-.163*length(flow));
  norm.y-=slack*h*dot(norm.xz,flow)*(6.93+3.51*B.z);
 }
`

// Wrapped lighting and an illuminated inner rim give the tissue depth
// without alpha sorting 168 intersecting, continuously moving surfaces.
const tissue=`
 bool arm=B.x>.5;
 float h=arm?U.x:0.;
 float phase=B.y;
 float angular=arm?U.y:U.x;
 vec2 q=L.xy+L.z*vec2(.72,-.381);
 float cloud=.59*n(q*31.)+.41*n((L.xz+.517*L.y)*37.);
 float pore=n(q*663.+cloud);
 float flake=n((L.yz-L.x*vec2(.51,.731))*274.+.71*pore);
 float rim=pow(sat(1.+dot(norm,rd)),2.31);
 float height=smoothstep(.013,.796,h);
 float lightLevel=.416+.584*height;
 float warm=sat(.109+.461*colony+.167*sin(2.173*phase)+.174*cloud+.12*B.z);
 float blush=smoothstep(.323,.893,h+.039*cloud);
 vec3 pigment;
 float relief=.000037*flake+.000027*pore;
 if(!arm){
  float radius=B.y;
  float rib=.5+.5*cos(213.6283*angular-3.64*radius+1.83*cloud);
  float lip=exp(-41.*abs(radius-.121));
  float fold=pow(rib,3.);
  pigment=mix(vec3(.184,.095,.052),vec3(.472,.346,.17),.42*fold+.53*cloud);
  pigment=mix(pigment,vec3(.752,.343,.244),.67*lip);
  pigment*=.47+.53*smoothstep(.052,.113,radius);
  lightLevel=.682-.378*smoothstep(.494,.806,U.y);
  relief+=.000473*fold;
 }else{
  vec3 stalk=mix(vec3(.156,.442,.37),vec3(.568,.563,.273),warm);
  vec3 rose=mix(vec3(.884,.244,.337),vec3(.993,.564,.326),warm);
  vec3 core=mix(vec3(.311,.428,.183),vec3(.753,.35,.167),warm);
  float stripe=.5+.5*sin(31.41593*angular+3.691*h+1.781*cloud);
  float veins=pow(stripe,6.)*(.32+.62*flake);
  // Tiny pale speckles beneath the vesicle and a fine ivory ring
  // where the inflated shoulder narrows again towards the tip.
  float motes=smoothstep(.761,.961,.71*flake+.29*pore);
  float neck=exp(-73.*abs(h-.917+.007*cloud+.006*sin(phase)));
  float cap=smoothstep(.927,.998,h);
  pigment=mix(vec3(.137,.138,.075),stalk,smoothstep(.028,.415,h));
  pigment=mix(pigment,core,.23*smoothstep(.219,.51,h));
  pigment=mix(pigment,rose,blush);
  pigment*=.886+.147*cloud+.11*veins;
  pigment=mix(pigment,vec3(.984,.868,.697),.513*cap+.36*neck+.439*motes);
  lightLevel+=.092*B.z*(1.-height);
  relief+=.000028*veins;
 }
 vec3 tissueNormal=microNormal(P,norm,relief);
 float light=caustic(P,1.68);
 float beam=dot(tissueNormal,sun);
 float key=.442+.511*sat(.747*beam+.31)+.193*top;
 float scatter=sat(.627-.584*beam)*(.41+.59*rim);
 float glint=sat(dot(reflect(rd,tissueNormal),sun));
 float gloss=sat(dot(reflect(rd,tissueNormal),normalize(vec3(.226,.889,.389))));
 col=pigment*(key+.291*light)*(.914+.141*pore+.072*flake);
 col+=mix(vec3(.318,.591,.31),vec3(.926,.404,.239),blush)*scatter*height*.496;
 col+=vec3(.659,.817,.841)*(.189*rim+.278*pow(gloss,21.)+.227*pow(glint,48.))*(.361+.639*height);
 col=mist(col*lightLevel,rd,d)+rays(rd,d)*.568;
`
