// A Diaphus-type lanternfish. Proportions, counts and placement follow
// D. watasei (https://fishdb.sinica.edu.tw/taxon/381206-fishdb). The three
// channels in tint store part-specific coordinates; uv.x identifies the part.
const {PI,sin,cos,hypot,max,min,floor,acos}=Math, turn=PI*2
const mix=(a,b,u)=>a+(b-a)*u
// Hypural plate to snout, in thousandths of total length. Measurements
// run from tail to head so +X is the animal's forward direction.
const sections=[
 [-368,3,-2,1],[-351,21,-20,9],[-333,28,-26,13],[-311,26,-25,16],
 [-275,28,-27,19],[-239,32,-32,22],[-203,38,-39,25],[-164,46,-48,29],
 [-121,55,-58,33],[-74,65,-70,37],[-25,75,-80,42],[25,83,-90,47],
 [78,91,-100,52],[126,95,-107,55],[171,96,-111,57],[209,95,-112,59],
 [245,93,-109,61],[277,91,-104,60],[310,87,-96,58],[343,84,-86,55],
 [378,80,-74,53],[407,75,-62,50],[432,68,-50,45],[451,59,-41,39],
 [467,47,-32,32],[482,34,-22,24],[493,23,-13,16],[498,16,-5,10],[500,8,6,1]
].map(row=>row.map(x=>x*.001))

// Interpolate the shoulders, snout and narrow wrist of the tail.
function station(i,t){
 const a=sections[max(0,i-1)],b=sections[i],c=sections[i+1],d=sections[min(i+2,sections.length-1)]
 const x=mix(b[0],c[0],t),dx=c[0]-b[0],s=1-t
 function curve(j){
  const m=(c[j]-a[j])/(c[0]-a[0]),n=(d[j]-b[j])/(d[0]-b[0])
  return mix(b[j],c[j],t*t*(3-2*t))+dx*s*t*(m*s-n*t)
 }
 const top=curve(1),bottom=curve(2)
 return {x,mid:(top+bottom)*.5,h:(top-bottom)*.5,w:curve(3)}
}

function body({V,add,grid},far){
 const steps=far?1:2,n=steps*(sections.length-1),m=far?12:40
 const rows=Array.from({length:n+1},(_,i)=>i===n?station(sections.length-2,1):station(floor(i/steps),i%steps/steps))
 const g=grid(n,m,(u,v)=>{
  const {x,mid,h,w}=rows[Math.round(u*n)]
  return V(x,mid-h*cos(turn*v),w*sin(turn*v))
 })
 const {position:p,normal}=g.attributes
 const ends=Array.from(g.index.array)
 for(let j=1;j<m-1;j++){
  const a=(n+1)*j,b=a+n+1
  ends.push(0,a,b,n,b+n,a+n)
 }
 g.setIndex(ends)
 // Use the same normal at the two copies of the ventral seam and avoid
 // a diagonal shading bias on the low-resolution members of the shoal.
 for(let i=0;i<=n;i++){
  const a=rows[max(0,i-1)],b=rows[min(n,i+1)],{h,w}=rows[i]
  for(let j=0;j<=m;j++){
   const theta=turn*j/m,s=sin(theta),c=cos(theta)
   const dx=b.x-a.x,dy=b.mid-a.mid-(b.h-a.h)*c,dz=(b.w-a.w)*s
   const q=V(dy*w*c-dz*h*s,-dx*w*c,dx*h*s).normalize()
   normal.setXYZ(j*(n+1)+i,q.x,q.y,q.z)
  }
 }
 add(g,(x,y,z,i)=>[-cos(turn*floor(i/(n+1))/m),0,0])
 function cross(x){
  let i=0
  while(i<n-1&&rows[i+1].x<x)i++
  const a=rows[i],b=rows[i+1],u=(x-a.x)/(b.x-a.x)
  return {i,u,h:mix(a.h,b.h,u),mid:mix(a.mid,b.mid,u),w:mix(a.w,b.w,u)}
 }
 // Sample the actual triangles, including their diagonal. A smooth
 // analytical ellipse would put the lenses above the faceted far mesh.
 function skin(x,angle,side,lift=0){
  const {i,u}=cross(x)
  const f=(side<0?turn-angle:angle)*m/turn,j=min(m-1,floor(f)),v=f-j
  const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1
  const q=V(),s=V()
  function at(k,w){
   q.x+=p.getX(k)*w;q.y+=p.getY(k)*w;q.z+=p.getZ(k)*w
   s.x+=normal.getX(k)*w;s.y+=normal.getY(k)*w;s.z+=normal.getZ(k)*w
  }
  if(u+v<=1){at(a,1-u-v);at(b,u);at(c,v)}
  else{at(d,u+v-1);at(b,1-v);at(c,1-u)}
  return q.addScaledVector(s.normalize(),lift)
 }
 function flank(x,y,side,lift){
  const {h,mid}=cross(x)
  return skin(x,acos(max(-1,min(1,(mid-y)/h))),side,lift)
 }
 return {flank,skin,cross,g}
}

// Locations are x and angle from the ventral keel, in degrees. The first
// and last AOa organs rise above the arc. The precaudal four climb in a
// tighter arc to the lateral line. Both flanks follow the same pattern.
const lamps=[
 // Antorbital, dorsonasal, ventronasal, opercular and branchiostegal.
 [461,111,10,.74,1.32],[472,134,4,.56],[465,91,6,.63,1.45],
 [305,68,4,.54],[282,78,6,.67],[374,29,5,.77],[344,33,5.5,.83],[313,36,6,.82],
 // PLO, luminous scale below it, PVO, PO.
 [226,88,5,.59],[225,78,9,.46,1.51],[237,50,6,.72],[211,60,6,.74],
 [255,29,7],[202,30,7],[168,35,7],[141,60,6.2,.84],[109,35,7],
 // VLO, VO and the oblique SAO series.
 [76,58,6,.8],[63,32,6.9],[35,38,6.7],[8,51,6.4],[-9,35,6.5],[-32,34,6.4],
 [4,65,5.4,.71],[-18,73,5.2,.67],[-41,85,5.3,.62],
 // AOa, Pol, AOp and Prc.
 [-55,52,6.3],[-78,41,6.1],[-100,38,6],[-122,38,5.9],[-143,42,5.9],[-162,54,5.8],
 [-215,83,4.9,.65],[-187,38,5.7],[-208,38,5.6],[-228,38,5.5],[-247,38,5.4],[-265,38,5.3],
 [-282,38,5.2],[-299,43,5.1],[-315,56,5],[-329,76,4.8,.76]
]

function organs({grid,add},{skin,cross,g},side,far){
 const n=far?2:6
 const {position,tint}=g.attributes
 for(const [ax,degrees,r,light=1,oval=1] of lamps){
  const x=ax*.001,a=degrees*PI/180,{h,w}=cross(x)
  const radius=r*(far?.00234:.00163)
  const span=radius/hypot(h*sin(a),w*cos(a))
  // At the school distance the individual lenses become subpixel.
  // Preintegrate spill into the skin instead of adding transparent sprites.
  // Both sides have the same pattern, including the light along the keel.
  if(side===1){
   const centre=skin(x,a,side)
   const reach=(far?.04:.021)+r*.0025
   for(let i=0;i<position.count;i++){
    const dx=position.getX(i)-x
    if(Math.abs(dx)>reach*oval)continue
    const dy=position.getY(i)-centre.y,dz=Math.abs(position.getZ(i))-centre.z
    const f=1-((dx/oval)**2+dy*dy+dz*dz)/(reach*reach)
    if(f>0)tint.setY(i,tint.getY(i)+light*f*f*f)
   }
  }
  add(grid(n,n,(u,v)=>{
   const dx=u*2-1,dy=v*2-1
   const relief=max(0,1-dx*dx-dy*dy)
   return skin(x+radius*oval*dx,a+span*dy,side,(far?.00065:.00032)+.00134*relief)
  }),(x,y,z,i)=>[2*(i%(n+1))/n-1,2*floor(i/(n+1))/n-1,light],1,.5+.5*sin(ax*2.47))
 }
}

function head({add,grid},{flank},side,far){
 // Curved cornea, narrow reflective iris and a raised bony orbital rim.
 const n=far?10:26
 const rings=far?[[.01,.022],[.81,.014],[1,.005],[1.12,-.004]]:
  [[.002,.023],[.28,.022],[.5,.019],[.66,.016],[.8,.013],[.91,.009],[.966,.003],[1,.002],[1.07,.004],[1.16,-.0018]]
 function radial(i){
  const r=rings[floor(i/(n+1))][0],a=turn*(i%(n+1))/n
  return [cos(a)*r,sin(a)*r,0]
 }
 const cornea=grid(n,rings.length-1,(u,v)=>{
  const [r,bulge]=rings[Math.round(v*(rings.length-1))],a=turn*u
  const x=.404+.044*r*cos(a),y=.019+.043*r*sin(a)
  const q=flank(x,y,side,0)
  q.z+=side*bulge
  return q
 })
 const cap=Array.from(cornea.index.array)
 for(let j=1;j<n-1;j++)cap.push(0,j,j+1)
 cornea.setIndex(cap)
 add(cornea,(x,y,z,i)=>radial(i),2)
 // Thin strips follow the jaw all the way to the preopercle. A dark
 // recessed joint separates the upper lip from the brighter lower lip.
 function ridge(points,width,rows,steps,part){
  const n=(points.length-1)*steps
  add(grid(n,rows,(u,v)=>{
   const w=u*(points.length-1),j=min(points.length-2,floor(w))
   const [ax,ay]=points[j], [bx,by]=points[j+1]
   const taper=.16+.84*Math.sqrt(sin(PI*u))
   const d=(2*v-1)*width*taper/hypot(bx-ax,by-ay)
   const x=.001*mix(ax,bx,w-j)+(by-ay)*d,y=.001*mix(ay,by,w-j)-(bx-ax)*d
   return flank(x,y,side,.00035+.00127*taper*sin(2*PI*v)**2)
  }),(x,y,z,i)=>[i%(n+1)/n,floor(i/(n+1))/rows,part],3)
 }
 ridge([[498,7],[480,-1],[454,-14],[421,-28],[388,-39],[349,-48],[315,-54],[296,-56]],.0036,far?2:6,far?1:3,0)
 if(!far){
  ridge([[301,61],[278,51],[257,29],[251,-4],[257,-39],[273,-65],[302,-83]],.0037,5,3,1)
  ridge([[302,49],[284,32],[276,7],[273,-23],[281,-45],[298,-58]],.0027,4,3,2)
 }
}

function fins({add,grid,V},{skin,cross},far){
 // One flexible web per fan, with the actual ray count in the interpolant.
 // Inner edges start just inside the body, including on the distant mesh.
 function fan(type,rays,root,tips,camber){
  const n=far?max(4,Math.ceil(rays*.5)):max(8,rays*2),m=far?2:5
  add(grid(n,m,(u,v)=>{
   const w=u*(tips.length-1),j=min(tips.length-2,floor(w)),a=tips[j],b=tips[j+1]
   const p=root(u)
   p.lerp(V(mix(a[0],b[0],w-j),mix(a[1],b[1],w-j),mix(a[2]||0,b[2]||0,w-j)),v)
   p.z+=camber*sin(PI*v)*sin(PI*u)
   return p
  }),(x,y,z,i)=>[i%(n+1)/n*rays,floor(i/(n+1))/m,rays],type)
 }
 for(const side of [-1,1]){
  const h=side>0?.096:-.091
  fan(4,10,u=>V(-.347+.026*u,side*.024*u,0),
   [[-.402,0],[-.411,.21*h],[-.433,.45*h],[-.47,.74*h],[-.5,h]],side*.003)
  fan(7,12,u=>skin(.244-.008*u,1.46-.34*u,side,-.003),
   [[.096,-.032,.104*side],[.112,-.049,.109*side],[.139,-.063,.11*side],[.193,-.069,.089*side]],side*.006)
  fan(8,8,u=>skin(.09-.033*u,.43-.13*u,side,-.003),
   [[.014,-.138,.054*side],[-.014,-.124,.049*side],[-.018,-.104,.032*side]],side*.004)
 }
 function base(a,b,y){
  return u=>{
   const x=mix(a,b,u),{mid,h}=cross(x)
   return V(x,mid+y*(h-.004),0)
  }
 }
 fan(5,15,base(.119,-.059,1),[[.074,.157],[.042,.15],[-.001,.128],[-.052,.098],[-.091,.078]],.003)
 fan(9,14,base(-.054,-.205,-1),[[-.102,-.124],[-.135,-.104],[-.198,-.076],[-.247,-.05]],-.003)
 fan(6,1,base(-.196,-.251,1),[[-.231,.06],[-.244,.061],[-.258,.055],[-.263,.042]],.003)
}

const stroke=`
 float seed;
 #ifdef USE_INSTANCING
  seed=float(gl_InstanceID)*2.39996;
 #else
  seed=dot(modelMatrix[3].xyz,vec3(3.7,5.1,4.1))+length(modelMatrix[0].xyz)*183.;
 #endif
 float beat=t*9.3+seed+1.18*sin(t*1.46+seed*.71);
 float effort=.077+.021*sin(.99*t+seed);
 if(U.x!=1.)U.y=.5+.5*cos(seed+.37*t);
 if(U.x==7.||U.x==8.){
  float side=sign(p.z);
  float sweep=beat*.63+.39*side-.88*B.y;
  float reach=B.y*B.y*(U.x==7.?1.:.43);
  p.z+=.021*side*reach*cos(sweep);
  p.y+=.011*reach*sin(sweep);
  norm.x+=reach*.2*cos(sweep)*norm.z*side;
 }
 if(U.x==5.||U.x==9.)p.z+=.005*B.y*sin(beat+4.8*p.x-B.y);
 float tail=max(0.,.325-p.x);
 float wavePhase=beat+5.26*p.x;
 float bend=effort*tail*tail;
 float slope=5.26*bend*cos(wavePhase)-2.*effort*tail*sin(wavePhase);
 // Rotate the cross section and the normal together, so the cups stay
 // seated on a moving flank and its silver reflection follows the stroke.
 float c=inversesqrt(1.+slope*slope);
 p.x-=p.z*slope*c;
 p.z=p.z*c+bend*sin(wavePhase);
 norm.xz=c*mat2(1.,slope,-slope,1.)*norm.xz;
 #ifdef USE_INSTANCING
  p=(instanceMatrix*vec4(p,1.)).xyz;
  norm=normalize(mat3(instanceMatrix)*norm);
 #endif
`

const skinShader=`
 float part=floor(U.x+.5);
 vec3 ray=reflect(rd,norm);
 // The camera in the twilight bay looks along +Z, with two survey lamps
 // above its port side and a broader reflection below the lens.
 vec3 key=normalize(vec3(-.68,.57,-.73));
 vec3 fill=normalize(vec3(.19,.31,-.95));
 vec3 low=normalize(vec3(-.35,-.68,-.78));
 float beam=sat(dot(norm,key));
 float face=sat(-dot(rd,norm));
 float rim=(1.-face)*(1.-face);
 float glint=sat(dot(ray,key));
 float silver=sat(dot(ray,fill));
 float floorLight=sat(dot(ray,low));
 float measure=.89+.16*U.y;
 if(part==0.){
  float back=smoothstep(-.38,.74,B.x);
  float head=smoothstep(.235,.275,L.x);
  float scute=0.,textureGain=1.,filament=0.,facet=0.;
  float footprint=length(fwidth(L));
  float wide=smoothstep(.002,.011,footprint);
  #ifndef LANTERN_SCHOOL
   vec2 local=vec2(L.x,L.y+abs(L.z)*.34);
   float fine=n(local*619.);
   float scratch=n(vec2(local.x*161.,local.y*733.));
   float worn=n(local*62.);
   float fold=n(local*16.);
   float aa=clamp(footprint*27.,.018,.47);
   float wear=(1.-head)*(1.-smoothstep(.15,.44,aa));
   float axis=L.y-.007-.006*sin(6.8*L.x);
   // The scale rows follow the changing depth of the fish. Offset their
   // overlaps and shorten individual arcs in patches of worn skin.
   vec2 st=vec2(L.x*44.+.36*fold+.123*worn,axis*50.+.49*B.x*B.x*B.x+.29*fold);
   float row=floor(st.y);
   float v=fract(st.y)-.5;
   st.x+=.5*mod(row,2.)-v*v*(.87+.44*fold)+.093*B.x;
   float u=fract(st.x);
   float cell=n(floor(st)+vec2(47.,13.));
   float cap=smoothstep(.04,.32,.51-abs(v))*(.41+.59*cell)*wear;
   float cut=1.-smoothstep(.012,.064+aa,min(u,1.-u));
   float lip=1.-smoothstep(.012,.058+aa,abs(u-.88+.045*worn));
   float stripes=cos((u+.19*v)*33.+worn*4.);
   scute=cap*(.15*(u-.5)+.134*(cell-.5)+.028*stripes);
   filament=cap*(.39*lip+.14*smoothstep(.6,.97,worn)*fine);
   facet=(.47*cell+.28*worn+.25*fine-.5)*wear;
   float pores=smoothstep(.41,.79,cos(L.x*299.+worn));
   float lateral=1.-smoothstep(.0004,.0015+aa*.012,abs(axis));
   textureGain+=cap*(.16*(cell-.53)-.24*cut)-.33*wear*lateral*pores;
   textureGain+=(.235*(fine-.5)+.17*(scratch-.5))*(1.-wide)+.18*(worn-.52);
   // Three sloping plates behind the eye, with radial striae fanning
   // out from the hinge. Keep the thin silver edges broken by skin.
   vec2 cheek=L.xy-vec2(.351,.031);
   float plate=1.-smoothstep(.035,.06,abs(L.x-.297-.23*L.y));
   float angle=atan(cheek.y,cheek.x+.00001);
   float stria=cos(83.*angle+5.*fold+1.23*worn);
   float fan=plate*smoothstep(.036,.084,length(cheek))*(1.-wide);
   filament+=fan*(.148+.126*stria)*(.4+.6*scratch);
   float ridge=L.x-.255-5.7*L.y*L.y;
   float bevel=1.-smoothstep(.004,.026,abs(ridge-.013));
   scute+=head*(.24*bevel+.063*plate*stria);
   textureGain+=head*(.26*bevel+.29*plate*(fold-.45)-.122*fan);
   float orbit=length((L.xy-vec2(.404,.019))*vec2(1.,1.024));
   textureGain*=.42+.58*smoothstep(.043,.057,orbit);
   textureGain*=.29+.71*smoothstep(.0017,.0037,length(L.xy-vec2(.477,.019)));
  #endif
  // Guanine reflects the moving light in cool and bronze fragments.
  float iridescence=.5+.5*sin(36.*L.x+22.*L.y+4.*ray.y+3.9*facet);
  float broad=pow(sat(.52+.48*ray.y),3.);
  float spark=pow(sat(glint+.19*scute+.174*facet),20.)
    +.81*pow(sat(silver+.09*scute+.133*facet),27.);
  vec3 slate=mix(vec3(.244,.305,.345),vec3(.035,.066,.103),back);
  vec3 nacre=mix(vec3(.34,.507,.548),vec3(.477,.44,.41),iridescence);
  float dark=1.-.45*back-.216*head;
  col=slate*(.63+.39*beam+.27*face)+nacre*(.31*broad+.46*scute+.63*spark)*dark;
  col+=vec3(.116,.173,.19)*pow(floorLight,9.);
  col+=vec3(.61,.788,.84)*filament*(.16+.49*beam+.49*spark);
  col=col*textureGain*measure+vec3(.146,.283,.343)*rim*(.56+.67*beam);
  float scatter=B.y/(.7+B.y);
  col+=vec3(.092,.306,.335)*scatter*(.4+wide);
  #ifdef LANTERN_SCHOOL
   col+=vec3(.067,.103,.134)*(.44+.53*face);
  #endif
 }else if(part==1.){
  // A directional recessed lens, silver lip and local spill. Broaden the
  // footprint smoothly in the wide view to retain subpixel luminous rows.
  float footprint=length(fwidth(B.xy));
  float wide=smoothstep(.52,1.71,footprint);
  float r=length(B.xy);
  if(r>1.)discard;
  float light=B.z*(.93+.09*U.y+.026*sin(.98*t+3.12*U.y))*(.69+.359*face);
  vec2 q=B.xy+vec2(.036-.08*U.y,.063);
  float radius=length(q*vec2(1.,1.04));
  float edge=clamp(footprint*.4,.045,.31);
  float core=1.-smoothstep(.255+wide*.39-edge,.386+wide*.39+edge,radius);
  float spill=exp(-3.8*r*r);
  float cap=1.-smoothstep(.06,.172+edge,abs(radius-.482));
  float reflection=cap*sat(.38+.69*B.y-.57*B.x);
  vec3 lens=mix(vec3(.218,.687,.747),vec3(.899,1.056,1.059),1.-smoothstep(.041,.51,radius));
  vec3 cup=vec3(.098,.158,.195)*(.72+.56*beam)+reflection*vec3(.37,.465,.464);
  cup+=vec3(.069,.239,.261)*spill*light;
  vec3 emission=mix(lens,vec3(.748,.997,1.),wide)*light;
  col=mix(cup,emission,sat(core+.29*spill));
  col+=vec3(.033,.121,.139)*spill*(.83+wide);
  alpha=1.-smoothstep(.57+.27*wide,1.,r);
 }else if(part==2.){
  // Dark adapted pupil beneath the cornea. A few copper fibres remain
  // visible at the oblique, partly shaded edge of the iris.
  float r=length(B.xy);
  float aperture=length((B.xy-vec2(.028,-.022))*vec2(.978,1.024));
  float angle=atan(B.y,B.x+.0001);
  float dust=n(B.xy*44.);
  float grain=n(B.xy*9.);
  float fibre=.5+.5*cos(119.*angle+grain*4.4+r*13.);
  float iris=smoothstep(.71,.798,aperture+.034*grain)*(1.-smoothstep(.845,.961,r));
  float sector=sat(.53-.27*B.y+.31*B.x+.21*sin(5.*angle+1.29));
  vec3 pigment=mix(vec3(.094,.136,.153),vec3(.399,.335,.209),sector);
  col=vec3(.006,.014,.023)+iris*pigment*(.21+.45*fibre+.52*dust)*(.37+.73*sector);
  col+=vec3(.128,.184,.221)*smoothstep(.931,1.141,r)*(.32+.67*beam+.39*grain);
  col+=vec3(.054,.107,.149)*pow(smoothstep(.03,.97,ray.y),2.);
  col+=vec3(.582,.749,.786)*(.139*pow(glint,16.)+.52*pow(glint,122.)+.182*pow(silver,82.));
  col+=vec3(.179,.252,.281)*pow(floorLight,18.)*iris;
 }else if(part==3.){
  float fleck=n(L.xy*259.);
  float joint=abs(B.y-.49+.042*fleck);
  float lip=1.-smoothstep(.011,.14+.038*fleck,joint);
  float ridge=1.-smoothstep(.016,.164,abs(B.y-.27));
  float jaw=1.-step(.5,B.z);
  float fold=sin(3.14159*B.x);
  vec3 enamel=mix(vec3(.172,.248,.292),vec3(.325,.301,.28),jaw*.58);
  col=enamel*(.61+.27*beam+.19*face+.32*fleck);
  col*=1.-lip*(.35+.46*fold)*(1.-.23*B.z);
  col+=vec3(.137,.193,.222)*ridge*fold*(.54+.38*fleck+.38*jaw);
  col+=vec3(.197,.262,.281)*pow(glint,9.)*(.38+.62*fold);
  alpha=.53+.47*fold;
 }else{
  float u=B.x,v=B.y;
  float edge=min(u,B.z-u);
  float aa=fwidth(u);
  float trace=u+.091*sin(v*3.1+u*.8);
  float web=abs(fract(trace+.5)-.5);
  float bone=1.-smoothstep(.024,.141+min(.16,.4*aa),web);
  float split=smoothstep(.42,.91,v)*(.5+.5*cos(12.56637*trace));
  float fade=1.-smoothstep(.19,.79,aa);
  bone=part==6.?0.:mix(.356,bone+.27*split,fade);
  float border=1.-smoothstep(.032,.26,edge);
  float rib=sat(max(bone,.884*border)+.21*(1.-v));
  float streak=.82+.18*cos(v*61.+u*1.18)*fade;
  float fringe=smoothstep(.942,.998,v);
  col=mix(vec3(.064,.113,.147),vec3(.341,.45,.493),rib*streak)*(.74+.44*beam);
  col+=vec3(.115,.183,.2)*rim+vec3(.175,.236,.248)*pow(glint,14.);
  col+=vec3(.116,.144,.155)*fringe*streak;
  // Coverage instead of a separate transparent pass. The moving,
  // translucent pectorals still reveal the luminous scale at the root.
  alpha=part==6.?.92:sat(.42+.52*rib+.096*(1.-v));
 }
 float haze=smoothstep(1.08,5.6,d);
 col=mix(col,vec3(.006,.078,.126),haze*(part==1.?.72:.97));
 col*=vec3(1.)+mood.y*vec3(1.14,.69,.21);
`

export function lanternfish({k,material},distant=false){
 const shape=body(k,distant)
 for(const side of [-1,1]){
  head(k,shape,side,distant)
  organs(k,shape,side,distant)
 }
 fins(k,shape,distant)
 const opts={alphaToCoverage:true,defines:distant?{LANTERN_SCHOOL:1}:{}}
 const o=k.flush(null,false,material(skinShader,stroke,opts))
 // Include the caudal sweep when the lens cuts through a distant shoal.
 o.geometry.computeBoundingSphere()
 o.geometry.boundingSphere.radius=max(o.geometry.boundingSphere.radius,.528)
 return o
}
