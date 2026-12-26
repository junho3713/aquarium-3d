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
 const morph='varying vec3 canopy;'
 return [geo,material(tissue,swell,{},{},morph,morph)]
}

// The flow varies across the reef but stays coherent through a group
// of adjacent tentacles. The last whorl trails the reversing surge.
const swell=`
 canopy.x=.5+.5*sin(modelMatrix[3].z*.649+modelMatrix[3].x*.483);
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
 // Shade from the mass of tentacles, in world orientation but in units
 // of the unscaled colony. The outer fringe has more open water above it.
 vec3 local=mat3(modelMatrix)*p/length(modelMatrix[0].xyz);
 vec3 bank=local*vec3(3.46,4.09,3.46);
 canopy.y=smoothstep(.54,1.22,length(bank+vec3(-.19,.27,-.17)));
 canopy.z=smoothstep(.11,.32,length(local.xz));
`

// Approximate transmission through a rounded arm with a shorter light
// path near the rim. Keep one opaque pass for overlapping tentacles.
const tissue=`
 bool arm=B.x>.5;
 float h=arm?U.x:0.;
 float angular=arm?U.y:U.x;
 // Rest coordinates keep the pigment on the flexing skin. Suppress
 // detail smaller than a pixel in distant views and along silhouettes.
 vec3 footprint=fwidth(L);
 float pixel=max(footprint.x,max(footprint.y,footprint.z));
 float fine=1.-smoothstep(.00041,.00179,pixel);
 float detail=1.-smoothstep(.0013,.0057,pixel);
 vec2 q=L.xy+L.z*vec2(.72,-.381),r=L.yz-L.x*vec2(.51,.731);
 vec3 mottle=ns(q*27.).rgb;
 float cloud=.55*mottle.r+.45*n(r*42.);
 vec3 cells=mix(vec3(.5),ns(r*246.+.92*cloud).rgb,detail);
 vec3 grain=mix(vec3(.5),ns(q*853.+.75*cells.g).rgb,fine);
 float height=smoothstep(.054,.865,h);
 float blush=0.,thin=.072;
 float ambient=.39+.39*height+.16*canopy.y+.096*canopy.z;
 vec3 pigment;
 float relief=.000072*cells.b+.000026*grain.r;
 if(!arm){
  float radius=B.y;
  float fold=.5+.5*cos(213.6283*angular-3.64*radius+1.83*cloud);
  fold=fold*fold*fold*smoothstep(.059,.234,radius);
  float lip=exp(-41.*abs(radius-.121));
  pigment=mix(vec3(.194,.099,.058),vec3(.527,.351,.179),.37*fold+.61*cloud);
  pigment=mix(pigment,vec3(.672,.307,.24),.69*lip);
  pigment*=.43+.57*smoothstep(.052,.113,radius);
  ambient=.662-.326*smoothstep(.494,.806,U.y);
  relief+=.000364*fold;
 }else{
  // Different amounts of pigmentation per arm. Fade the longitudinal
  // fibres before the UVs meet at a point, including on the coarse mesh.
  vec3 seed=ns(vec2(B.y*44.,B.z*28.)).rgb;
  float warm=sat(.433*canopy.x+.368*seed.x+.119*cloud+.151*B.z);
  vec3 stalk=mix(vec3(.189,.411,.342),vec3(.513,.456,.229),warm);
  vec3 rose=mix(vec3(.796,.135,.231),vec3(.953,.467,.277),warm);
  rose=mix(rose,vec3(.972,.56,.487),.364*seed.z+.13*mottle.b);
  float colour=h+.208*(seed.y-.5)+.125*(cloud-.5)+.045*(cells.b-.5);
  blush=smoothstep(.362,.795,colour);
  float shoulder=smoothstep(.618,.81,h)*(1.-smoothstep(.811,.963,h));
  float cap=smoothstep(.918,.995,h);
  float bend=6.283185*angular+B.y+.615*sin(4.71*h+B.y)+1.4*mottle.g;
  float thread=.5+.5*cos(6.*bend+.929*sin(bend+7.*h));
  float fibres=thread*thread*thread*(.17+.74*cells.g)*detail*(1.-cap);
  float stripe=h-.914+.045*(seed.x-.5)+.035*(mottle.r-.5)+.014*(cells.g-.5);
  float collar=exp(-abs(stripe)*72.)*(.17+.353*mottle.b);
  float specks=smoothstep(.706,.913,.695*cells.r+.305*grain.g);
  pigment=mix(vec3(.173,.117,.084),stalk,smoothstep(.012,.322,h));
  pigment=mix(pigment,vec3(.469,.216,.155),.47*sin(3.141593*blush));
  pigment=mix(pigment,rose,blush);
  pigment*=.779+.228*cloud+.134*fibres+.076*grain.b+.078*cells.g;
  pigment=mix(pigment,vec3(.952,.832,.636),sat(.405*cap+collar+.491*specks));
  thin=.441+.42*cap+.124*seed.g-.263*shoulder;
  relief+=.000084*fibres+.000046*specks;
 }
 vec3 tissueNormal=microNormal(P,norm,relief);
 float rim=pow(sat(1.+dot(tissueNormal,rd)),2.45);
 float beam=dot(tissueNormal,sun);
 float sky=.628+.372*canopy.y;
 float key=sat(.73*beam+.36);
 float light=caustic(P,1.68);
 vec3 fill=mix(vec3(.364,.435,.487),vec3(.517,.503,.475),height);
 col=pigment*(fill+sky*(.426*key+.129*top+.283*light*(.54+.46*key)));
 // Warm lateral diffusion and light transmitted through the tips.
 float scatter=(.193+.64*sat(-beam)+.41*sat(dot(rd,sun)))*sky;
 vec3 tintLight=mix(vec3(.328,.553,.297),vec3(.973,.393,.243),blush);
 col+=tintLight*scatter*(.089+.41*thin+.316*rim);
 vec3 reflected=reflect(rd,tissueNormal);
 float glint=pow(sat(dot(reflected,sun)),54.);
 float window=pow(sat(dot(reflected,normalize(vec3(.226,.889,.389)))),14.);
 float gloss=(.25+.75*height)*(.753+.45*grain.g);
 col+=vec3(.724,.883,.937)*gloss*(.148*rim+sky*(.155*window+.239*glint));
 col*=ambient;
 // A smooth highlight shoulder keeps detail in the red channel under
 // moving caustics while retaining the contrast of the shaded foot.
 vec3 excess=max(vec3(0.),col-.743);
 col-=excess*excess/(excess+.25);
 col=mist(col,rd,d)+rays(rd,d)*.568;
`
