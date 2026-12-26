// Sample the surface illumination along a sightline. A broad field
// drifts slowly with the swell and a finer one follows the wave lens.
// Use a smooth cone near the light axis, where normalising the projected
// direction used to pinch the bands into a conspicuous starburst.
export const shafts=`
vec3 rays(vec3 rd,float d){
 float len=min(26.,min(d,(8.8-cameraPosition.y)/max(.01,rd.y)));
 if(len<=2.)return vec3(0.);
 vec2 a=cameraPosition.xz+(8.8-cameraPosition.y)*sun.xz/sun.y;
 vec2 b=rd.xz-rd.y*sun.xz/sun.y;
 float phase=textureLod(randomMap,gl_FragCoord.xy/512.,0.).b*.61+.195;
 vec2 drift=vec2(.088,-.037)*t;
 float shaft=0.;
 for(int i=0;i<12;i++){
  float s=2.+(len-2.)*((float(i)+phase)/12.);
  vec2 p=a+b*s;
  float canopy=textureLod(randomMap,(p*.624+drift+.5)/512.,0.).g;
  float lens=textureLod(lightMap,p*.124+vec2(.012,.008)*t,4.24).r;
  float lit=smoothstep(.279,.886,canopy)*(.26+.61*lens);
  shaft+=lit*smoothstep(2.3,4.,s)*exp(-s*.043);
 }
 float k=sat(dot(rd,sun)),r=length(b);
 vec2 axis=b*inversesqrt(dot(b,b)+.013);
 vec2 swell=ns(axis*4.6+drift*.56+.123*a).rg-.5;
 vec2 u=axis*vec2(12.7,10.4)+.296*swell+.121*a+drift;
 // Slightly different directions for bundles from adjacent wave fronts.
 float broad=n(u+rd.xz*.713);
 float ribbons=n(u*2.762+.325*swell+.63*drift);
 float shimmer=n(axis*64.1-.39*drift+.32*a);
 float streak=pow(sat(.132+.52*broad+.348*ribbons+.132*shimmer),3.);
 streak*=.43+.57*smoothstep(.03,.33,r);
 float skyLight=shadeSide(rd)*smoothstep(-.22,.56,rd.y)*smoothstep(2.,15.,len);
 vec3 fill=vec3(.115,.24,.28)*skyLight*(.205+.85*streak);
 float glare=pow(k,5.)*(.28+.27*gallery());
 float depthFog=shaft*(len-2.)*.0061*(.34+1.85*k*k*k);
 float light=smoothstep(.16,.91,k)*smoothstep(2.,13.,len)*streak*(.384+.103*gallery());
 return (.99-.48*depthMix)*(1.-glare)*(fill+vec3(.48,.93,1.)*depthFog+vec3(.48,.87,1.)*light);
}
`

// The view below the air/water interface. Keep frequencies in metres so
// the crests stay put as the eye rotates or moves from window to window.
// Only the sky sphere needs this shader. The rest of the tank uses water().
export const ceiling=`
 vec3 surfaceReflections(vec3 ray,vec2 q,float width){
  vec2 dir=vec2(.8192,.5735);
  mat2 basis=mat2(dir.x,dir.y,-dir.y,dir.x);
  vec2 p=basis*q;
  // Cross swells carry the reflected bands. Wavelengths and the two
  // slower drift fields break up the regularity of a train of waves.
  vec2 drift=ns(p*.815+vec2(-.185,.093)*t).gr-.5;
  vec2 roll=ns(p*vec2(1.49,1.94)+.91*drift+vec2(.18,-.31)*t).ba-.5;
  vec2 S=p+.34*drift+.131*roll;
  vec3 angle=vec3(dot(S,vec2(1.4,4.69)),dot(S,vec2(5.6,-3.16)),dot(S,vec2(-3.74,8.4)))+
    vec3(-1.38,.96,-1.61)*t;
  vec3 slope=sin(angle+.31*sin(angle));
  vec2 grad=vec2(.019,.076)*slope.x+vec2(.052,-.034)*slope.y+vec2(-.026,.054)*slope.z;
  grad+=.194*drift+.146*roll;
  // Filter the short ripples by their projected footprint. Sampling
  // full resolution at a grazing angle makes the surface glitter.
  vec2 fine=S*vec2(3.4,6.24)+.42*roll+.8*grad;
  vec2 waves=ns(fine+vec2(.231,-.585)*t).rg-.5;
  vec2 corr=ns(fine*2.34+.61*waves+vec2(.25,.84)*t).ba-.5;
  float clarity=1.-smoothstep(.029,.201,width);
  grad+=.189*waves*clarity+.126*corr*(1.-smoothstep(.012,.087,width));
  vec2 flecks=textureLod(randomMap,(S*vec2(21.6,36.1)+waves*1.43+vec2(-.97,.28)*t)/512.,
    max(.0,log2(max(.001,width*39.)))).rg-.5;
  grad+=.069*flecks;
  vec2 g=grad*basis;
  vec3 Nw=normalize(vec3(g.x,1.,g.y));
  float c=sat(dot(Nw,ray));
  // Total internal reflection breaks the edge of the window into
  // ribbons. The light beyond that edge stays much cooler than the sky.
  float blur=.111+.052*(1.-clarity);
  float open=smoothstep(.6605-blur,.6605+blur,c);
  float transmission=sqrt(max(0.,1.-1.7778*(1.-c*c)));
  vec3 through=normalize(ray*1.3333+Nw*(transmission-1.3333*c));
  float h=sat(through.y);
  vec3 bounce=reflect(ray,Nw);
  float lit=sat(.35+dot(bounce,vec3(-sun.x,.74,-sun.z)));
  float shoal=textureLod(lightMap,S*vec2(.083,.135)+.217*grad+.009*t,
     clamp(log2(max(1.,width*167.)),.9,5.)).r;
  vec3 below=vec3(.005,.166,.302)+vec3(.008,.176,.262)*lit+
    vec3(.012,.141,.223)*sat(.61+1.3*bounce.y)+vec3(.076,.177,.214)*shoal;
  float daylight=sat(dot(ray,sun));
  float hot=sat(dot(normalize(ray+vec3(g.x,0.,g.y)*.642),sun));
  vec3 beyond=mix(vec3(.074,.558,.758),vec3(.266,.751,.909),1.-h);
  beyond+=vec3(.052,.142,.136)*(.28+shoal)+vec3(.144,.111,.086)*pow(daylight,4.);
  // Sky and seabed each have their own broken reflections.
  float breakUp=sat(.53+1.63*grad.x+2.47*grad.y+.115*slope.x);
  float band=sat(.32+.72*shoal+.49*breakUp);
  vec3 skyGlint=vec3(.034,.107,.153)*band;
  vec3 body=mix(below+skyGlint,beyond,.69*open+.31*smoothstep(.36,.835,c));
  body*=.83+.34*breakUp;
  float filigree=exp(-17.*abs(c-.662));
  body+=vec3(.085,.116,.122)*filigree*band;
  body+=vec3(.231,.327,.33)*smoothstep(.568,.89,band*breakUp)*
    (.49+.61*hot)*(.51+.49*clarity);
  body+=vec3(.026,.099,.114)*shadeSide(ray)*(1.-.49*open);
  body+=vec3(.21,.238,.222)*pow(hot,13.)+vec3(.701,.779,.81)*pow(hot,114.);
  body+=vec3(.78,.87,.89)*pow(hot,678.)*smoothstep(.31,.78,c);
  body/=1.+.42*max(0.,body.b-.88);
  return body*mix(vec3(1.),vec3(.58,.84,.93),depthMix);
 }
 vec3 rippledSky(vec3 ray){
  float up=max(.086,ray.y);
  vec2 q=cameraPosition.xz+ray.xz*((8.8-cameraPosition.y)/up);
  // Keep derivatives outside the horizon branch and return a single
  // initialized colour for ANGLE's HLSL compiler.
  float width=length(fwidth(q));
  vec3 result=water(ray);
  if(ray.y>.088){
   result=mix(result,surfaceReflections(ray,q,width),
     smoothstep(.088,.489,ray.y)*(.98-.49*depthMix));
  }
  return result;
 }
`
