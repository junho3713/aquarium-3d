import {schoolMesh,refine} from './school-mesh.js'

// Cryptocentrus cinctus, yellow morph. Dimensions in total lengths, +X
// anterior. The fused pelvic disc and lower caudal fringe rest on sand at
// y = -.117. An antenna can touch either flank at (-.095, 0, ±.049).
// Proportions, fin rays and markings: https://fishesofaustralia.net.au/Home/species/98
// https://australian.museum/learn/animals/fishes/yellow-shrimpgoby-cryptocentrus-cinctus/
const {PI,cos,sin,exp,abs}=Math,tau=2*PI
const stations=[
 [.499,.127,.118,.012],[.496,.131,.108,.024],[.49,.138,.096,.035],
 [.482,.144,.083,.046],[.472,.15,.071,.054],[.459,.157,.058,.063],
 [.444,.163,.05,.071],[.427,.169,.038,.078],[.405,.177,.024,.084],
 [.384,.18,.015,.089],[.36,.179,.009,.095],[.333,.176,.002,.099],
 [.307,.171,-.006,.098],[.278,.164,-.013,.093],[.248,.154,-.023,.091],
 [.216,.143,-.034,.089],[.182,.131,-.043,.085],[.145,.119,-.051,.079],
 [.106,.107,-.057,.073],[.061,.095,-.061,.068],[.012,.084,-.064,.062],
 [-.041,.072,-.064,.056],[-.095,.063,-.063,.049],[-.147,.051,-.065,.04],
 [-.19,.039,-.068,.031],[-.223,.028,-.071,.024],[-.249,.021,-.073,.018],
 [-.27,.019,-.075,.014],[-.281,.017,-.072,.009]
]
const rings=48
const bell=(x,width)=>exp(-((x/width)**2))
const jawLine=x=>.123-.367*(.5-x)-2.142*(.5-x)**2
function sculpt(x,y,z){
 if(x<.1)return z
 const cheek=bell(x-.35,.055)*bell(y-.076,.046)
 const orbit=bell(x-.411,.043)*bell(y-.15,.035)
 const gill=bell(x-.271-.28*(y-.05)-2.7*(y-.05)**2,.009)*bell(y-.058,.061)
 const axil=bell(x-.225,.026)*bell(y-.044,.034)
 return z*(1+.112*cheek+.092*orbit-.073*gill+.06*axil)
}
function contour(p,count){
 for(let i=1;i<=count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  if(x<.294)continue
  const brow=bell(x-.404,.046)*bell(abs(z)-.05,.029)*bell(y-.17,.039)
  const crease=y-jawLine(x)
  const cheek=bell(x-.475,.079)
  const lip=cheek*(.0044*bell(crease+.0074,.0063)+.0027*bell(crease-.0079,.0057)-.0026*bell(crease,.0029))
  const tilt=Math.min(1,Math.max(0,(x-.414)/.08))
  p.setXYZ(i,Math.min(.4998,x+tilt*lip),y+.0196*brow,z*(1+lip/.081))
 }
}

// A corneal dome rolled back into the brow, with oblique tangent axes.
// Matching shader coordinates let the pupil move over a convex globe.
const eye=[.406,.151,.0535],radius=.0309
const yaw=.319,tilt=.416
const right=[cos(yaw),0,-sin(yaw)]
const up=[-sin(yaw)*sin(tilt),cos(tilt),-cos(yaw)*sin(tilt)]
const out=[sin(yaw)*cos(tilt),sin(tilt),cos(yaw)*cos(tilt)]
const lens=[
 [0,.982],[.243,.963],[.412,.909],[.554,.844],[.687,.754],
 [.782,.657],[.85,.549],[.921,.476],[1.021,.452],[1.122,.387],
 [1.213,.172],[1.247,-.243],[1.151,-.579],[.883,-.826],[.084,-.92]
]
function orbital(m,side){
 m.disc(lens.length-1,40,(i,u)=>{
  const [r,d]=lens[i],a=r*cos(tau*u),b=r*sin(tau*u)
  const [x,y,z]=eye.map((center,k)=>center+radius*(a*right[k]+b*up[k]+d*out[k]))
  return [x,y,side*z,7,i/(lens.length-1)]
 })
}

// A fin is a surface between two cubic splines. Use a single connected
// pelvic web so the two halves can cup the sand without a central gap.
const ribs=[0,5,10,16,9,10,17]
function membrane(m,id,edges,cuts,height,side=1){
 const path=refine(edges,cuts)
 m.patch(path.length-1,height,(u,v,i)=>{
  const [x,y,z,a,b,c]=path[i]
  const scallop=.5-.5*cos(u*tau*ribs[id])
  const t=v-(id===1?.075:id===2?.041:.021)*v**5*scallop
  const crown=sin(PI*v)*sin(PI*u)
  const rib=(.5-scallop)*v*v
  const arch=id===5?-.009*crown+.001*scallop*t:id===6?-.013*crown:.006*crown
  const rake=id===1?.015*sin(PI*v)*(1-u):.003*crown
  const fold=id===5?0:id===6?.018*crown+.0023*rib:.0037*crown+.0025*rib
  const yPos=y+t*(b-y)+arch
  return [x+t*(a-x)+rake,id===5?Math.max(-.117,yPos):yPos,
   side*(z+t*(c-z)+fold),id+.8*u,v]
 })
}
function crest(m){
 // Six separate spines on the first dorsal, one spine and ten soft rays
 // on the second. Its trailing edge stops short of the rounded tail.
 membrane(m,1,[
  [.244,.132,0,.209,.249,.005],[.219,.125,0,.174,.272,.008],
  [.19,.113,0,.137,.266,.009],[.159,.104,0,.093,.228,.007],
  [.119,.092,0,.072,.177,.003],[.085,.084,0,.065,.108,.001]
 ],10,14)
 membrane(m,2,[
  [.05,.081,0,.026,.17,.002],[.024,.074,0,-.009,.188,.004],
  [-.006,.068,0,-.051,.186,.007],[-.04,.06,0,-.089,.172,.009],
  [-.076,.052,0,-.133,.155,.008],[-.111,.044,0,-.176,.138,.007],
  [-.144,.039,0,-.212,.118,.006],[-.172,.031,0,-.233,.091,.003],
  [-.194,.021,0,-.244,.052,.001]
 ],8,12)
}
function lowerFins(m){
 membrane(m,4,[
  [.049,-.048,0,-.016,-.102,0],[.019,-.051,0,-.064,-.111,.001],
  [-.024,-.053,0,-.107,-.11,.003],[-.068,-.054,0,-.149,-.111,.004],
  [-.109,-.053,0,-.188,-.114,.003],[-.147,-.054,0,-.213,-.114,.001],
  [-.18,-.058,0,-.237,-.094,0]
 ],9,10)
 membrane(m,5,[
  [.269,.019,-.053,.213,-.102,-.087],[.269,.006,-.04,.171,-.115,-.081],
  [.265,-.003,-.029,.127,-.117,-.061],[.253,-.007,-.017,.104,-.117,-.032],
  [.244,-.009,0,.096,-.117,0],[.253,-.007,.017,.104,-.117,.032],
  [.265,-.003,.029,.127,-.117,.061],[.269,.006,.04,.171,-.115,.081],
  [.269,.019,.053,.213,-.102,.087]
 ],7,12)
}
function caudal(m){
 membrane(m,3,[
  [-.251,.011,0,-.393,.081,.002],[-.259,.005,0,-.444,.067,.005],
  [-.269,-.006,0,-.482,.036,.007],[-.274,-.019,0,-.497,-.003,.004],
  [-.275,-.028,0,-.5,-.034,.001],[-.273,-.036,0,-.496,-.068,-.002],
  [-.27,-.047,0,-.475,-.097,-.005],[-.261,-.059,0,-.434,-.114,-.005],
  [-.249,-.066,0,-.394,-.117,-.002]
 ],10,12)
}
function pectoral(m,side){
 membrane(m,6,[
  [.262,.09,.057,.121,.075,.128],[.258,.081,.066,.067,.061,.149],
  [.249,.069,.071,.037,.036,.162],[.241,.054,.073,.02,.004,.169],
  [.235,.04,.071,.018,-.033,.176],[.231,.025,.065,.04,-.068,.184],
  [.227,.012,.056,.091,-.092,.18],[.224,.004,.042,.152,-.105,.156]
 ],10,12,side)
}
export function watchmanMesh(){
 const m=schoolMesh(),rows=refine(stations,3)
 m.trunk(rows,[.5,.123,0],[-.29,-.026,0],rings,sculpt)
 for(const sign of [-1,1])orbital(m,sign)
 lowerFins(m)
 caudal(m)
 crest(m)
 // In a single draw with depth writes, translucent fans must come last.
 for(const sign of [-1,1])pectoral(m,sign)
 return m.finish(p=>contour(p,rows.length*rings))
}

// stroke = (seconds, reverse swim effort, signed warning flick).
// The gill cover expands just after the buccal intake. Resting motion
// leaves the support fin planted and the shrimp's contact point still.
export function watchmanStroke(){
 return `
 float part=floor(U.x+.001),u=1.25*(U.x-part),v=U.y;
 float clock=stroke.x,power=clamp(stroke.y,0.,1.),alarm=clamp(stroke.z,-1.,1.);
 float side=sign(p.z);
 float pulse=5.61*clock+.359*sin(1.53*clock)+.221*cos(.77*clock);
 float inhale=.5+.5*sin(pulse-.29*cos(pulse));
 float release=.5+.5*sin(pulse-1.54);
 B=vec3(clock,inhale,release);
 if(part==0.){
  float arc=L.x-.271-.28*(L.y-.05)-2.7*(L.y-.05)*(L.y-.05);
  float cover=exp(-1662.*(arc-.014)*(arc-.014)-294.*(p.y-.06)*(p.y-.06));
  p.z+=side*.0054*cover*release;
  float gape=inhale*smoothstep(.357,.488,p.x);
  float level=p.y-.123+.367*(.5-p.x)+2.142*(.5-p.x)*(.5-p.x);
  p.y-=.0052*gape*(1.-smoothstep(-.011,.009,level));
  p.x+=.0013*gape;
 }else if(part==1.||part==2.){
  float ripple=3.41*clock+9.66*p.x+1.22*v;
  float furl=.811*power+.087+.051*sin(.967*clock+part);
  vec2 root=part==1.?vec2(.244,.132):vec2(.05,.081);
  // Lower both sails against their own sloping bases. The determinant
  // stays positive even at full speed, keeping the rays in order.
  vec2 slope=vec2(part==1.?-.31:-.227,1.);
  vec2 travel=vec2(.343,.451)*furl;
  float rise=max(0.,dot(p.xy-root,slope));
  p.xy-=travel*rise;
  if(rise>0.)norm.xy+=slope*dot(norm.xy,travel)/(1.-dot(slope,travel));
  p.z+=v*v*(.004+.005*power)*sin(ripple);
  norm.y+=.083*v*cos(ripple);
 }else if(part==4.){
  p.z+=.0036*v*v*sin(3.62*clock-2.33*u);
 }else if(part==5.){
  p.y+=.034*power*v*v;
  p.z*=1.-.21*power*v;
 }else if(part==6.){
  float beat=4.18*clock+.88*side-3.08*u-.814*v+.418*sin(1.866*clock);
  float scull=sin(beat)+.278*sin(2.*beat-1.1);
  float reach=smoothstep(.078,.965,v);
  float fan=side*reach*((.061+.064*power)*scull-.131*power);
  mat2 turn=mat2(cos(fan),-sin(fan),sin(fan),cos(fan));
  vec2 pivot=vec2(.246,.069*side);
  p.xz=pivot+turn*(p.xz-pivot);
  p.y+=reach*(.0054*cos(beat-.083)+.023*power);
  norm.xz=turn*norm.xz;
  norm.y+=side*.061*reach*scull;
 }
 float lift=part==5.?0.:smoothstep(.105,.473,p.x);
 p.y+=lift*(.00136*sin(clock*1.881)+.00113*release+.0024*abs(alarm));
 // Integrate the tangent of the bent spine rather than shearing its
 // endpoint. Three midpoint samples preserve the peduncle length on
 // the fast backward dart and avoid a snap at the antenna station.
 if(p.x<-.095){
  float span=-.095-p.x;
  float q=span/.405;
  vec4 s=q*vec4(.1666667,.5,.8333333,1.);
  float wave=.023*sin(2.076*clock)+.559*alarm;
  vec4 theta=s*(wave+power*.624*sin(16.76*clock-3.461*s));
  vec4 c=cos(theta),h=sin(theta);
  mat2 bend=mat2(c.w,-h.w,h.w,c.w);
  p.xz=vec2(-.095,0.)+vec2(-dot(c.xyz,vec3(1.)),dot(h.xyz,vec3(1.)))*(span/3.)+bend*vec2(0.,p.z);
  p.y+=q*q*power*(.021+.011*sin(12.19*clock-q));
  norm.xz=bend*norm.xz;
 }
 `
}

const vector=a=>'vec3('+a.map(n=>n.toFixed(7)).join(',')+')'
const clothed=`
 // Five soft saddles on the yellow morph. The scales taper off before
 // the head and predorsal skin. Their anterior edges catch side-light.
 float phase=54.67*(x+.023*wash.x+.006*grain.y+.168*h+.861*h*h);
 float bar=smoothstep(.057,.899,cos(phase)+.279*wash.z+.174*grain.x);
 bar*=1.-smoothstep(.182,.293,x);
 skin*=1.-vec3(.153,.185,.077)*bar*smoothstep(-.079,.043,h);
 float scaled=(1.-smoothstep(.19,.295,x+.53*h))*detail;
 vec2 scales=vec2(122.*x,99.*h)+.236*wash.xy;
 float offset=mod(floor(scales.y),2.)*.5;
 vec2 arcs=fract(scales.x+vec2(offset,.5-offset)+.5)-.5;
 vec2 across=fract(scales.y)-vec2(0.,1.);
 vec2 shell=abs(arcs+.558*across*across-.328);
 vec2 lines=(1.-smoothstep(vec2(.025),vec2(.154),shell))*(1.-smoothstep(vec2(.44),vec2(.891),abs(across)));
 float line=max(lines.x,lines.y);
 float fleck=ns(scales+441.).y;
 skin+=scaled*((fleck-.5)*vec3(.083,.074,.064)+vec3(.117,.127,.114)*line*(fleck-.236));
 relief+=scaled*(.049*line+.028*fleck);
 // A pale belly rounds into the translucent operculum.
 float belly=smoothstep(.022,.077,-h+.021*smoothstep(.304,.486,x));
 skin=mix(skin,mix(vec3(.931,.718,.317),vec3(1.,.931,.701),.681+.597*wash.z),belly*.837);
 float gill=x-.271-.28*(y-.05)-2.7*(y-.05)*(y-.05);
 float opening=.004+.0027*B.z;
 float lid=1.-smoothstep(.019,.081,abs(y-.063));
 float groove=1.-smoothstep(.0009,opening,abs(gill+.0007*grain.x));
 skin*=1.-.463*lid*groove;
 skin+=vec3(.137,.117,.101)*lid*(1.-smoothstep(.0011,.008,abs(gill-.0063)));
 skin=mix(skin,vec3(.946,.401,.119),lid*.331*(1.-smoothstep(.011,.052,abs(gill-.024))));
 float finbase=length(vec2(x-.232-.316*(y-.043),.742*(y-.043)));
 skin*=.714+.286*smoothstep(.008,.047,finbase);
 // Pale blue iridophores scatter on each side of the head. A jittered
 // skin-space lattice keeps individual spots stable during respiration.
 vec2 spot=sheet*vec2(39.,41.)+wash.xy*.379+grain.xy*.042;
 vec4 seed=ns(floor(spot)+32.);
 vec2 qSpot=fract(spot)-.5+.572*(seed.xy-.5);
 float hole=length(qSpot*vec2(.893,1.067));
 float size=.056+.117*seed.z;
 float aa=clamp(pixel*27.,.041,.138);
 float dotArea=smoothstep(.028,.278,x)*(1.-smoothstep(.406,.467,x));
 dotArea*=smoothstep(-.058,.039,h+.857*max(0.,x-.21));
 dotArea*=smoothstep(.121,.264,seed.w)*detail;
 float spotCore=(1.-smoothstep(size-aa,size+aa,hole))*dotArea;
 float ring=(1.-smoothstep(size+.008,size+.114,hole))*dotArea;
 skin=mix(skin,vec3(.329,.591,.553),.359*ring);
 skin=mix(skin,azure,spotCore);
 sparkle+=spotCore;
 // A downturned seam and a brown maxillary stripe in the raised lip.
 float chin=smoothstep(.363,.423,x);
 float seam=y-.123+.367*(.5-x)+2.142*(.5-x)*(.5-x)+.0008*grain.x;
 float strokeWidth=.00076+.00081*B.y+.00137*smoothstep(.452,.495,x);
 vec3 ochre=mix(vec3(.492,.282,.087),vec3(.831,.523,.118),sat(.461+.387*wash.x+.211*grain.y));
 float snout=smoothstep(.403,.496,x+.183*seam);
 skin=mix(skin,ochre,.604*snout*smoothstep(-.01,.039,seam));
 skin=mix(skin,vec3(.991,.767,.376),.641*chin*(1.-smoothstep(.004,.016,abs(seam+.0063))));
 skin=mix(skin,ochre,chin*(1.-smoothstep(.00191,.00787,abs(seam-.0046))));
 skin=mix(skin,vec3(.248,.123,.051),.798*chin*(1.-smoothstep(.00016,.00436,abs(seam-.0024))));
 skin=mix(skin,vec3(.067,.036,.039),chin*(1.-smoothstep(.00048,strokeWidth+.00072,abs(seam))));
 skin+=vec3(.191,.168,.132)*chin*(1.-smoothstep(.00036,.00398,abs(seam+.0058)));
 skin*=1.-.223*chin*(1.-smoothstep(.0013,.0073,abs(seam+.0113)));
 float orbit=length(vec2(x-.407,1.06*(y-.15)));
 skin*=.896+.104*smoothstep(.021,.056,orbit);
`
const cornea=`
 vec3 local=(vec3(x,y,abs(L.z))-${vector(eye)})/${radius};
 vec2 q=vec2(dot(local,${vector(right)}),dot(local,${vector(up)}));
 float height=dot(local,${vector(out)});
 float timeEye=.591*B.x+.56*sign(L.z);
 vec2 gaze=.106*tanh(3.07*vec2(cos(timeEye)+.276*sin(2.83*timeEye),sin(timeEye*1.58+.716)));
 vec2 pupil=q-gaze*max(.21,height);
 float r=length(pupil*vec2(.96,1.041));
 float angle=atan(pupil.y,pupil.x);
 float streak=.088*cos(57.*angle+2.77*r)+.093*sin(34.*angle-4.88*r);
 streak+=.247*grain.y+.213*dust.z;
 vec3 iris=mix(vec3(.094,.193,.162),vec3(.876,.666,.207),sat(.438+streak-.438*q.y));
 iris=mix(iris,vec3(.106,.362,.301),.438*smoothstep(.592,.774,r+.161*grain.x));
 iris+=vec3(.185,.156,.082)*(1.-smoothstep(.009,.056,abs(r-.528)));
 vec3 ink=vec3(.012,.017,.027)+vec3(.062,.099,.171)*smoothstep(.012,.462,pupil.y);
 vec3 lens=mix(ink,iris,smoothstep(.465,.514,r));
 lens=mix(lens,vec3(.122,.097,.051),smoothstep(.718,.882,r+.058*grain.y));
 float arc=abs(length(q-vec2(.021,-.184))-.596);
 lens+=vec3(.177,.332,.381)*(1.-smoothstep(.017,.092,arc))*smoothstep(.155,.389,q.y);
 lens+=vec3(.817,.912,1.)*(1.-smoothstep(.012,.09,length(q-vec2(.149,.281))));
 lens+=vec3(.286,.334,.464)*(1.-smoothstep(.013,.044,length(q-vec2(.257,.218))));
 glass=smoothstep(.476,.645,height+.024*grain.y);
 skin*=1.-.206*smoothstep(.262,.493,height);
 skin+=vec3(.114,.101,.076)*(1.-smoothstep(.014,.121,abs(height-.337)));
 skin=mix(skin,lens,glass);
 sparkle*=1.-glass;
 relief*=1.-glass;
`
const fins=`
 float count=part==1.?5.:part==2.?10.:part==3.?16.:part==4.?9.:part==5.?10.:17.;
 float fan=u*count;
 float fork=part==1.?0.:.146*smoothstep(.317,.819,v);
 float axle=abs(abs(fract(fan+.5)-.5)-fork);
 float antialias=clamp(.49*fwidth(fan),.024,.414);
 float bone=(1.-smoothstep(.023-antialias,.117+antialias,axle))*(1.-smoothstep(.31,.724,fwidth(fan)));
 float joint=.56+.44*cos(143.*v+1.378*floor(fan+.5));
 float web=smoothstep(.073,.512,v);
 float hem=smoothstep(.868,.978,v+.013*grain.y);
 float ridge=bone*web;
 float fringe=web*(1.-hem);
 vec3 clearGold=mix(vec3(.639,.506,.217),vec3(1.,.819,.184),sat(.636+.718*wash.x+.218*grain.y));
 vec3 tissue=mix(vec3(.835,.567,.061),vec3(1.,.908,.411),.387+.511*v+.21*wash.y);
 skin=mix(skin,clearGold,web*.858);
 float pearl=0.;
 if(part==6.){
  // Delicate, nearly colourless membranes between the pectoral rays.
  skin=mix(vec3(.813,.518,.092),mix(vec3(.517,.528,.361),vec3(.759,.713,.428),.428+.465*wash.z+.248*v),web);
  tissue=mix(vec3(.967,.728,.153),vec3(.896,.941,.716),.126+.671*v);
  alpha=mix(.749,.227+.451*bone+.043*hem+.158*wash.x,web);
 }else if(part==5.){
  skin=mix(vec3(.721,.463,.116),vec3(.98,.779,.273),.426+.479*wash.z);
  pearl=.334*smoothstep(.413,.741,v)*smoothstep(.341,.781,cos(31.42*u+1.881*wash.x));
 }else if(part==4.){
  float rail=abs(v-.814-.023*wash.x);
  pearl=(1.-smoothstep(.024,.081,rail))*smoothstep(.053,.216,u);
  skin=mix(skin,vec3(.361,.315,.194),.77*smoothstep(.682,.939,v));
 }else{
  // Spot rows follow the geometry of the dorsal rays. Towards the
  // caudal fan the pigment becomes a faint dusting of blue and bronze.
  vec2 grid=vec2(u*(part==1.?8.:part==2.?14.:19.),v*(part==3.?6.:5.))+.284*wash.xy;
  vec4 seed=ns(floor(grid)+77.);
  float dotRadius=length((fract(grid)-.5+.39*(seed.xy-.5))*vec2(.88,1.117));
  pearl=(1.-smoothstep(.063,.141+.229*seed.z,dotRadius))*fringe*detail*smoothstep(.061,.413,seed.w);
  pearl*=part==3.?.32:.962;
  skin=mix(skin,vec3(.783,.461,.116),.596*hem);
  skin+=vec3(.156,.194,.109)*(1.-smoothstep(.008,.037,abs(v-.911-.018*wash.x)));
  if(part==3.)alpha=mix(1.,.643+.217*bone+.174*wash.x,web);
  else alpha=mix(1.,.766+.171*bone+.086*wash.y,web);
 }
 skin=mix(skin,tissue,ridge*(.396+.441*joint));
 skin=mix(skin,azure,pearl);
 skin+=vec3(.129,.146,.157)*ridge*detail*(.674+.326*joint);
 sparkle=pearl;
 relief=.21*ridge*detail;
`
export function watchmanSkin(){
 return `
 float part=floor(U.x+.001),u=1.25*(U.x-part),v=U.y;
 float x=L.x,y=L.y;
 float h=y-.016-.156*x-.127*x*x;
 float pixel=max(fwidth(x),max(fwidth(y),fwidth(L.z)));
 float detail=1.-smoothstep(.00162,.009,pixel);
 vec2 sheet=vec2(x,h)+vec2(.068*L.z,.119*abs(L.z));
 sheet+=smoothstep(.26,.389,x)*vec2(.347*abs(L.z),.397*abs(L.z));
 vec3 wash=ns(24.93*sheet).rgb-.5;
 vec3 grain=ns(152.04*sheet).rgb-.5;
 vec3 dust=ns(594.13*sheet).rgb-.5;
 float sparkle=0.,glass=0.;
 float relief=detail*(.077*dust.z+.104*grain.y);
 float iridescent=.514+.279*cos(5.61*dot(rd,norm)+.93*wash.x)+.316*grain.z;
 vec3 azure=mix(vec3(.134,.547,.768),vec3(.786,.977,1.),sat(iridescent));
 vec3 yellow=mix(vec3(.932,.601,.024),vec3(1.,.871,.142),sat(.592+.55*wash.y+.282*grain.z+1.501*h));
 vec3 skin=yellow;
 if(part==0.||part==7.){
  ${clothed}
  if(part==7.){
   ${cornea}
  }
 }else{
  ${fins}
 }
 // Soft occlusion where the fins rest on sand, diffuse light returning
 // from below, and a direction-dependent film highlight on wet skin.
 skin+=detail*dust*vec3(.108,.119,.087)*(1.-glass);
 vec3 dx=dFdx(P),dy=dFdy(P);
 vec3 rx=cross(dy,norm),ry=cross(norm,dx);
 float det=dot(dx,rx);
 vec3 slope=dFdx(relief)*rx+dFdy(relief)*ry;
 norm=normalize(norm-sign(det)*slope*min(3900.,.000079/max(.000000001,abs(det))));
 vec3 wet=reflect(rd,norm);
 float streak=pow(sat(dot(wet,normalize(vec3(-.42,.913,.213)))),32.);
 float rim=pow(sat(1.+dot(rd,norm)),3.28);
 float gloss=smoothstep(.363,.94,wet.y);
 float beam=caustic(P,2.661);
 float cover=.621+.222*top+.277*facing+.196*beam;
 if(part>0.&&part<7.)cover=mix(.718+.112*top+.173*beam,cover,.661);
 float shade=.674+.326*smoothstep(-.12,-.026,y);
 col=skin*cover*shade;
 col+=vec3(.949,.692,.374)*sat(-norm.y)*.096*(1.-glass);
 col+=vec3(.683,.861,.991)*((.138+.468*glass)*streak+.082*rim+.041*gloss+.288*sparkle);
 float blend=0.;
 if(part==0.)blend=(1.-smoothstep(.011,.034,abs(L.z)))*(1.-smoothstep(.237,.304,x));
 if(part==1.||part==2.||part==4.)blend=1.-smoothstep(.116,.414,v);
 vec3 scatter=skin*(.613+.282*smoothstep(-.065,.071,h)+.164*beam)+vec3(.029,.028,.016);
 col=mix(col,scatter,blend);
 col=mist(mix(col,bounceLight(col,norm,rd),.227),rd,max(0.,d-1.314));
 `
}
