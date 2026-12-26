import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {abs,cos,sin,PI,sqrt,exp,max,min}=Math
const tau=2*PI,bell=x=>exp(-x*x)
const ease=(a,b,x)=>{const f=min(1,max(0,(x-a)/(b-a)));return f*f*(3-2*f)}
const feeding='uniform vec4 feast;'

// The swimming solver uses the same wing and whip displacements (kind
// "ray"). Transform the surface normal by the derivatives of both waves.
const flight=`
 // The collision mesh lies midway between the two feeding poses. The
 // cephalic paddles can start opening before the lower jaw descends.
 if(B.x<2.5){
  float spread=B.x>1.5?feast.z:feast.x;
  p+=feedingDelta*(.5*spread-.25);
  norm=mix(norm,feedingNormal,spread);
  if(B.x>1.5){
   float tip=B.y*B.y*spread;
   p.y+=.011*tip*sin(2.53*feast.w-4.7*B.y+sign(p.z)*.44);
   p.z-=sign(p.z)*tip*(.021*feast.y+.009*sin(2.32*feast.w-5.1*B.y));
  }else if(B.x<.5&&B.y<0.&&p.x>-.04&&p.x<.58&&abs(p.z)<.38){
   float pulse=.66+.34*sin(3.1*feast.w+5.*p.x);
   p.y-=feast.y*pulse*.016*sin(5.23*(p.x+.04))*(1.-smoothstep(.02,.38,abs(p.z)));
  }
  L=p;
 }
 float span=abs(p.z)/1.79;
 float phase=t*1.19-2.7*span+p.x*.72+modelMatrix[3].x*.11;
 float height=.758*span*span;
 float trail=max(0.,-p.x);
 float flex=smoothstep(.9,3.6,trail);
 float s=clamp((trail-.9)/2.7,0.,1.);
 float wag=t*1.2+p.x;
 p.y+=height*sin(phase)+spine.z*trail*trail*.13;
 p.z+=spine.w*trail*trail*.15+.24*flex*cos(wag);
 norm.z-=norm.y*sign(L.z)*(.758/1.79)*span*(2.*sin(phase)-2.7*span*cos(phase));
 norm.x-=norm.y*(.72*height*cos(phase)-.26*trail*spine.z);
 norm.x+=norm.z*(.30*trail*spine.w+.24*(flex*sin(wag)+6.*s*(1.-s)*cos(wag)/2.7));
`

// B.x identifies each surface. B.yz carry coordinates local to the
// anatomy, so markings stay attached throughout the wing stroke.
const pigment=`
 float x=L.x,z=abs(L.z);
 vec2 skin=L.xz+L.y*vec2(.26,.51);
 float patches=fb(9.*skin);
 float fleck=n(354.*skin)-.5;
 float dust=fb(68.*skin)-.5;
 vec3 ink=vec3(.047,.078,.091)*(.67+.63*patches)+.034*dust+.019*fleck;
 vec3 pearl=vec3(.88,.912,.856)*(.904+.176*patches+.081*dust+.032*fleck);
 float under=0.,gloss=.123,exposure=1.;
 col=ink;
 if(B.x<.5){
   float rough=.104*(patches-.5)+.082*dust+.019*fleck;
   // Ragged pale shoulders border the dark V of a reef manta.
   float cleft=z-.074-.73*max(0.,x-.104)+rough;
   float outer=.354+.631*x-z-rough;
   float end=min(.545-x-.31*(z-.37)+rough,x+.037+.76*rough);
   float zone=min(end,min(cleft,outer));
   float shoulder=smoothstep(-.065,.061,zone);
   shoulder*=.933+.123*patches-.26*smoothstep(.144,.28,dust);
   float glint=exp(-abs(x-.26)*1.5);
   vec3 back=mix(ink,pearl*(.776+.29*dust),shoulder);
   float wing=smoothstep(.4,1.2,z);
   float trailing=smoothstep(.71,.985,-B.z);
   float comb=fb(vec2((x+.37*z)*20.,z*3.1));
   float edge=trailing*(.12+.8*wing)*(.6+.5*patches);
   back=mix(back,pearl*.84,min(.77,edge));
   back+=vec3(.079,.111,.126)*glint*wing*(.22+.45*patches+.56*comb);
   back+=vec3(.082,.104,.113)*exp(-257.*z*z)*smoothstep(.6,.86,B.y);
   // Spiracles sit just aft of each eye, tucked into a low lid.
   vec2 vent=vec2(x-.571,.34-z);
   float ring=length(vec2(vent.x*17.,(vent.y+.29*vent.x)*55.));
   back*=.99-.86*(1.-smoothstep(.51,1.,ring))+.47*exp(-43.*(ring-1.12)*(ring-1.12));
   under=1.-smoothstep(-.456,-.076,B.y+.165*wing+.45*rough);
   vec3 white=pearl;
   if(under>0.){
     // Sparse, individually sized and asymmetric ventral spots. Keep the
     // leading edge and the pale centre of the mouth clear.
     vec2 uv=L.xz*7.2+vec2(.17,.39);
     vec3 seed=ns(floor(uv)).rgb;
     vec2 centre=fract(uv)-.5+(seed.rg-.5)*.49;
     float r=length(centre*vec2(.93,1.12))+.038*dust;
     float size=.058+.191*seed.b*seed.b;
     float spots=1.-smoothstep(size*.61,size+.025,r);
     float cloud=fb(skin*4.4+vec2(5.32,8.04));
     float area=(1.-smoothstep(.51,.93,z))*(1.-smoothstep(-.13,.29,x));
     area=max(area,.97*(1.-smoothstep(.034,.127,z))*(1.-smoothstep(.23,.458,x)));
     white=mix(white,ink,area*spots*smoothstep(.352,.574,cloud)*.98);
     white*=1.-.185*trailing-.083*wing+.083*(comb-.5);
     float trim=trailing*smoothstep(.212,.654,z)+smoothstep(1.36,1.77,z+.85*rough);
     white=mix(white,ink*.92,sat(trim*(.761+.44*cloud)));
     if(x>-.06&&x<.61&&z<.4){
       for(int i=0;i<5;i++){
         float k=float(i);
         float h=(z-(.186-.01*k))/(.138-.01*k);
         float width=max(0.,1.-h*h);
         float q=x-(.465-.099*k-.034*h+.02*h*h)+.0015*dust;
         float draw=feast.y*(.71+.29*sin(3.1*feast.w-.64*k));
         float slit=1.-smoothstep(.001,.005+(.007+.008*draw)*width,abs(q));
         float shade=exp(-q*q/.00069);
         float raised=exp(-(q+.015)*(q+.015)/.000081);
         white*=1.-(.66*slit+.23*shade-.136*raised)*smoothstep(.01,.6,width);
         white+=vec3(.113,.041,.038)*slit*draw*smoothstep(.06,.73,width);
       }
     }
     float nostril=length(vec2((x-.714-.31*(z-.206))*38.,(z-.206)*66.));
     white*=1.-.64*(1.-smoothstep(.25,1.08,nostril));
   }
   col=mix(back,white,under);
 }else if(B.x<1.5){
   // A rolled pale lower lip, soft palate and paired dark gill plates
   // curving inwards behind it. The centre falls into deep shadow.
   float arch=abs(U.x-.5)*2.;
   float depth=B.y;
   float edge=exp(-depth*(13.+8.*patches+8.*dust));
   float wet=exp(-3.9*depth);
   float soft=fb(U*vec2(8.5,5.1)+B.z*.36);
   float crease=U.x+.018*sin(depth*6.+U.x*11.)+.024*(soft-.5);
   float pleats=sin(139.*crease+1.85*dust)*sin(84.*crease+.71*B.z);
   // The filter folds grow in two broken banks close to the cheek.
   // Keep them out of the light that falls directly on the lower lip.
   float rack=depth*(1.+.086*B.z)+.249*(1.-arch)+.107*soft+.024*dust;
   float slats=pow(.5+.5*cos(31.*rack+.613*sin(14.*rack)),2.);
   float lamina=.67+.33*cos(426.*crease-4.*depth+3.07*dust);
   float plates=slats*smoothstep(.345,.828,arch+.24*dust)*smoothstep(.07,.32,depth);
   vec3 lip=mix(pearl*.48,ink*1.42,step(.0,B.z));
   lip*=1.-.69*smoothstep(.69,1.,arch);
   col=vec3(.043,.033,.033)+vec3(.097,.065,.055)*wet;
   col+=vec3(.081,.056,.045)*(.41+.54*soft+.27*pleats+.195*dust);
   col+=vec3(.106,.075,.052)*plates*lamina*(.38+soft);
   col=mix(col,lip,edge);
   gloss=.039*wet;
   exposure=.08+.92*exp(-3.2*depth);
 }else if(B.x<2.5){
   // The inside of each rolled cephalic lobe is ivory, mottling to
   // slate on the outer face and at the distal end.
   float stain=.23*(patches-.5)+.094*dust;
   float inside=smoothstep(-.26,.41,B.z+stain);
   under=inside*smoothstep(.211,.49,B.y+stain)*(1.-smoothstep(.726,1.,B.y+stain));
   float hem=1.-smoothstep(.022,.207,abs(B.z));
   col=mix(ink*1.21,pearl*.894,under);
   col+=vec3(.134,.155,.144)*hem*(.67+patches*.52)*smoothstep(.193,.383,B.y);
   col*=.791+.21*smoothstep(.22,.44,B.y)+.084*dust;
 }else if(B.x<3.5){
   under=smoothstep(.05,.71,-B.z)*.39;
   col=mix(ink,pearl*.62,under);
 }else if(B.x<4.5){
   // Pigmented orbital fold surrounds a small, nearly black cornea.
   float r=length(vec2(B.y,B.z));
   col=ink*(.64+.75*smoothstep(.23,.81,r));
   float crest=exp(-117.*(r-.62)*(r-.62));
   col+=vec3(.058,.071,.079)*crest*(.62+.57*patches);
   col*=1.-.41*exp(-312.*(r-.424)*(r-.424));
   gloss=.148;
 }else{
   float r=length(B.yz);
   float pupil=length(vec2(B.y*.872,B.z*1.39+.097*cos(B.y*4.)));
   float iris=smoothstep(.438,.562,pupil)*(1.-smoothstep(.71,.923,r));
   float streak=sin(42.*atan(B.z,B.y+.0001)+2.*dust);
   col=vec3(.007,.013,.016)+vec3(.295,.237,.14)*iris*(.81+.18*streak+.27*fleck);
   col=mix(col,ink*.62,smoothstep(.843,.977,r));
   gloss=.27;
 }
 // Cool reflected light keeps the shoulders and gills distinct on
 // the long pass above the tunnel. Preserve the dark trailing fringe.
 vec3 reflection=reflect(rd,norm);
 float rim=pow(1.-sat(dot(-rd,norm)),3.);
 float glitter=pow(sat(dot(reflection,sun)),28.);
 float ca=caustic(P,1.61);
 vec3 fill=vec3(.468,.552,.618)+vec3(.64,.628,.59)*(.74*facing+.33*top);
 fill+=ca*(.095+.64*facing+.143*top);
 fill=mix(vec3(.27,.29,.328),fill,exposure);
 col*=fill*(1.-.18*passingShade(P));
 col+=under*vec3(.113,.164,.169)*(.46+.54*sat(-norm.y));
 col+=vec3(.562,.804,.898)*gloss*(.527*rim+.877*glitter+.336*top*top);
 if(B.x>4.5){
  float window=.197*smoothstep(.18,.91,reflection.y);
  window+=.256*exp(-219.*pow(abs(reflection.y-.57),2.));
  col+=vec3(.616,.826,.951)*(window+.827*pow(glitter,3.));
 }
 vec3 transmission=exp(-vec3(.057,.042,.038)*max(0.,d-4.42));
 col=mix(water(rd),bounceLight(col,norm,rd),transmission)+rays(rd,d)*.45;
`

export function reefManta({T,grid,paint,material}){
 const parts=[],feedingSurfaces=[]
 const V=(...v)=>new T.Vector3(...v)
 function join(normals,i,j){
  const normal=V().fromBufferAttribute(normals,i).add(V().fromBufferAttribute(normals,j)).normalize()
  normals.setXYZ(i,...normal);normals.setXYZ(j,...normal)
 }
 const loft=(n,m,point,id,coords=(u,b)=>[u,sin(tau*b)])=>{
  const g=grid(n,m,(u,b)=>point(u,b,0))
  const open=id<=2?grid(n,m,(u,b)=>point(u,b,1)):null
  feedingSurfaces.push([g,open])
  // The orbital seam runs pole to pole, the others along the fin or
  // tail. Share normals across the seam even at the tapered end.
  for(const shape of open?[g,open]:[g]){
   const N=shape.attributes.normal
   if(id===2||id===3)for(let i=0;i<=n;i++)join(N,i,i+m*(n+1))
   if(id===4||id===5)for(let j=0;j<=m;j++)join(N,j*(n+1),j*(n+1)+n)
  }
  parts.push(paint(g,(x,y,z,i)=>[id,...coords((i%(n+1))/n,Math.floor(i/(n+1))/m)]))
  return g
 }
 // z, leading and trailing x. More sections at the forehead and around
 // the mouth corners leave the broad, thin pectorals free of hard seams.
 const plan=new T.CatmullRomCurve3([
  [0,.832,-.822],[.099,.829,-.79],[.193,.82,-.707],[.269,.804,-.626],
  [.311,.782,-.585],[.365,.684,-.549],[.459,.57,-.519],[.694,.426,-.491],
  [.949,.256,-.452],[1.205,.088,-.408],[1.448,-.084,-.368],
  [1.661,-.233,-.347],[1.79,-.336,-.336]
 ].map(a=>V(...a)),false,'catmullrom',.4)
 const nx=192,ny=164
 const sections=Array.from({length:nx+1},(_,i)=>{
  const u=2*i/nx-1
  const {x:z,y:front,z:back}=plan.getPoint(abs(u))
  const f=z/1.79
  const cut=max(0,1-(z/.269)**4)**.73
  const thick=(.077*(1-f)+.115*bell(z/.32))*min(1,(front-back)*6)
  return {z,side:Math.sign(u),front,back,cut,thick,f}
 })
 function surface(u,b,gape){
  const {z,side,front,back,cut,thick,f}=sections[Math.round(u*nx)]
  const lip=cut*(.132+.373*gape)
  const a=lip+b*(tau-2*lip),c=cos(a),s=sin(a)
  const chord=(1+c)/(1+cos(lip))
  const x=back+(front-back)*chord
  const camber=(.052*chord-.038)*(1-f)+.057*f*f
  let y=camber+thick*s*(1+.32*c)
  if(s<0&&z<.4&&x>-.05){
   y-=.092*gape*cut*ease(.27,.826,x)
   for(let k=0;k<5;k++){
    const h=(z-(.186-.01*k))/(.138-.01*k)
    const q=x-(.465-.099*k-.034*h+.02*h*h)
    y+=.014*bell(q/.018)*max(0,1-h*h)
   }
   y+=.008*bell((x-.714-.31*(z-.206))/.021)*bell((z-.206)/.014)
  }else if(s>0&&z<.47){
   y-=.011*bell((x-.571)/.061)*bell((z-.34-.29*(x-.571))/.022)
  }
  return V(x,y,z*side)
 }
 loft(nx,ny,surface,0,(u,b)=>{
  const {cut}=sections[Math.round(u*nx)]
  const a=.132*cut+b*(tau-.264*cut)
  return [sin(a),cos(a)]
 })
 // Join the normals along the leading edge except where the mouth opens.
 for(const body of feedingSurfaces[0])for(let i=0;i<=nx;i++){
  if(sections[i].cut>0)continue
  join(body.attributes.normal,i,i+ny*(nx+1))
 }
 // Both oral surfaces start at the actual cut edges of the disc. The
 // throat narrows in depth, with a small rolled lip on each side.
 for(const side of [-1,1]){
  const rims=[0,1].map(gape=>Array.from({length:49},(_,i)=>surface((72+i)/nx,side>0?0:1,gape)))
  loft(48,30,(u,b,gape)=>{
   const p=rims[gape][Math.round(48*u)],h=1-b
   const lip=sin(b*PI*6)*exp(-b*13)
   const floor=.014-gape*.046
   const web=sin(PI*u)*sin(PI*b)
   const crease=cos(52*u+1.7*sin(6*b+13*u)+.34*side)
   const fold=web*(.006*crease+.014*sin(7*u+2*b)+.016*side*b)
   const bend=.018*web*sin(13*u-3*b)
   return V(p.x-.368*b+.015*lip,floor+h*(p.y-floor)*(1-.13*b*gape)
    -side*.009*lip*sin(PI*u)+fold,p.z*(1-.47*b)+bend)
  },1,(u,b)=>[b,side])
 }
 for(const side of [-1,1]){
  // A thin, double-sided paddle rolls around its long axis. Its inner
  // face opens toward the mouth and the pointed end turns back inward.
  loft(58,36,(u,b,open)=>{
   const arc=tau*b
   const spread=sin(PI*u)
   const unfurl=open*ease(.048,.51,u)
   const radius=(.043+.066*ease(.03,.29,u)+.058*spread)*sqrt(1-u**8)
   const turn=.68+(1.84-1.79*unfurl)*ease(.08,.49,u)
   const a=turn*cos(arc)
   const lip=(.022-.016*u)*sin(arc)*sqrt(1-u**6)
   const bowl=radius/turn
   const rise=(bowl+lip)*sin(a),curl=(bowl+lip)*cos(a)-bowl
   const angle=.051+unfurl*(.148+.961*ease(.33,.93,u))
   const y=-.041-.046*spread+.108*u*u-unfurl*(.031+.17*u*u)+rise*cos(angle)-curl*sin(angle)
   const z=.288+.104*spread+.029*u-unfurl*(.031+.073*u+.057*u**6)+rise*sin(angle)+curl*cos(angle)
   const x=.606+.566*u+.031*unfurl+.019*cos(arc)*spread
   return V(x,y,side*z)
  },2,(u,b)=>[u,-sin(tau*b)])
  // Tiny lateral eyes set into an elongated, raised brow. The clear lens
  // faces out and slightly forward, clear of the base of each paddle.
  function orbit(cx,cy,cz,rx,ry,rz,id){
   loft(30,16,(u,b)=>{
    const phi=PI*(b-.5)
    const x=rx*cos(phi)*sin(tau*u),y=ry*sin(phi),z=rz*cos(phi)*cos(tau*u)
    const width=cz-.34*x-.094*y+.94*z
    return V(cx+.94*x-.034*y+.34*z,cy+.995*y+.1*z,side*(width<.287?.287+.24*(width-.287):width))
   },id,(u,b)=>[sin(PI*b)*sin(tau*u),-cos(PI*b)])
  }
  orbit(.721,.038,.308,.094,.057,.078,4)
  orbit(.745,.045,.373,.033,.025,.023,5)
  // Paired pelvic fins behind the disc, at the base of the whip.
  loft(22,14,(u,b)=>{
   const chord=.16*sqrt(1-u**3)
   return V(-.56-.271*u+chord*cos(tau*b),-.036-.038*u+.22*chord*sin(tau*b),side*(.122+.091*u))
  },3)
 }
 // A swept triangular dorsal fin with a rounded leading edge.
 const dorsal=new T.CatmullRomCurve3([
  V(-.372,-.831,-.031),V(-.504,-.761,.083),V(-.613,-.749,.18),
  V(-.704,-.767,.252),V(-.764,-.787,.279),V(-.789,-.789,.282)
 ],false,'catmullrom',.32)
 loft(28,18,(u,b)=>{
  const {x:front,y:back,z:y}=dorsal.getPoint(u)
  const c=cos(tau*b)
  return V(back+(front-back)*(.5+.5*c),y,.098*(front-back)*sin(tau*b)*(1+.31*c))
 },3,(u,b)=>[u,0])
 loft(78,12,(u,b)=>{
  const r=(.0058+.074*(1-u)**11+.007*(1-u))*sqrt(1-u**58)
  return V(-.65-2.45*u,-.028-.064*sin(5.6*u)+r*cos(tau*b),r*sin(tau*b)+.12*u*sin(5.2*u))
 },3,(u,b)=>[u,cos(tau*b)])
 const geometry=mergeGeometries(parts)
 // Pack one shape delta and its end normal. Shared by the full surface
 // and the index-only distant and light-mask variants.
 const pos=geometry.attributes.position.array
 const delta=new Int16Array(pos.length),target=new Int8Array(pos.length)
 let at=0
 for(const [rest,open] of feedingSurfaces){
  if(!open){at+=rest.attributes.position.array.length;continue}
  const xyz=open.attributes.position.array,n=open.attributes.normal.array
  for(let j=0;j<xyz.length;j++,at++){
   const step=xyz[j]-rest.attributes.position.array[j]
   delta[at]=Math.round(step*65534)
   pos[at]+=.5*step
   target[at]=Math.round(n[j]*127)
  }
 }
 geometry.setAttribute('feedingDelta',new T.BufferAttribute(delta,3,true))
 geometry.setAttribute('feedingNormal',new T.BufferAttribute(target,3,true))
 geometry.computeBoundingBox()
 const shader=material(pigment,flight,{defines:{OPEN_SEA:1}},{spine:{value:new T.Vector4(0,0,0,0)},feast:{value:new T.Vector4(0,0,0,0)}},
 feeding,feeding+'uniform vec4 spine;attribute vec3 feedingDelta,feedingNormal;')
 return [geometry,shader]
}
