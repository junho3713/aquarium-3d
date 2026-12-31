import {stream} from './meadow-route.js'
import {wakeGeometry,wakeVertex,wakeFragment} from './ayu-splash.js'
import {cropStream} from './stream-crop.js'

const {sin,cos,PI}=Math
const level=stream.water
// Centre x, source height and depth, impact depth, width at the lip.
export const falls=[[-4.35,3.96,6.43,5.13,.78],[3.36,2.83,6.31,5,.374]]
const distances=`
 float west=length(L.xz-vec2(-4.35,-5.13));
 float east=length(L.xz-vec2(3.36,-5.));
 float r=min(west,east);
`

export function creekSurface({k,material},ripple){
 const {add,grid,flush}=k
 // A shallow current broken by concentric waves at each impact. Opaque
 // geometry behind the transparent surface remains available to picking.
 const g=grid(175,83,(u,v)=>[16.5*(u-.5),level,-8.55*v])
 add(g,[1,1,1])
 const surface=flush(null,false,material(`
  ${distances}
  vec2 q=L.xz;
  vec2 flow=q*1.68+vec2(-.21*t,.08*t);
  vec2 dir=q-(west<east?vec2(-4.35,-5.13):vec2(3.36,-5.));
  // A spreading tongue of faster water below each outfall. Advect
  // texture coordinates with a constant speed to avoid shear over time.
  float plume=(1.-smoothstep(.23,1.24,abs(dir.x-.165*dir.y)))*smoothstep(-.37,.28,dir.y)
    *(1.-smoothstep(.48,3.56,dir.y))*(west<east?1.:.61);
  vec2 current=vec2(dir.x-.165*dir.y,dir.y);
  vec2 streak=wave(current*vec2(4.7,1.74)-vec2(.0,1.38*t));
  // Split the flow at the two shoulders of the cascade. A curving
  // seam of bubbles traces the downstream side of each rock.
  vec2 lee=vec2(abs(dir.x)-(west<east?1.08:.96),dir.y-.09);
  lee.x-=.24*lee.y;
  float wake=1.-smoothstep(.05,1.51,dot(lee*vec2(1.77,.74),lee*vec2(1.77,.74)));
  flow+=wake*vec2(.54*sign(dir.x)*lee.y,-.65*lee.x);
  vec2 riffle=wave(flow+.47*wave(flow*.795))*.42;
  riffle+=plume*streak*.43;
  riffle+=wake*vec2(sign(dir.x)*lee.y,-lee.x)*.19;
  float rings=exp(-1.58*r)*sin(27.*r-5.42*t);
  riffle+=dir/max(.057,r)*.44*rings;
  #ifdef DRIFT
  if(leafRing.w>0.){
   vec2 fromLeaf=q-leafRing.xy;
   float radius=length(fromLeaf);
   float front=radius-.415*leafRing.z;
   float lightRing=sin(front*115.)*(1.-smoothstep(.013,.119,abs(front)));
   riffle+=.297*leafRing.w*lightRing*fromLeaf/max(radius,.018);
  }
  #endif
  vec3 up=normalize(vec3(riffle.x,1.,riffle.y));
  float grazing=pow(1.-abs(dot(rd,up)),4.);
  float sparkle=textureLod(lightMap,.219*q+riffle*.087,1.39).r;
  vec2 refl=clamp(vec2(.5+L.x*.052,.29-.056*L.z)+riffle*.13,.003,.997);
  vec3 tree=groveTint(texture(cedarShade,refl).rgb,refl);
  vec3 mirror=tree*vec3(.68,.844,.883)+vec3(.161,.296,.269);
  mirror*=1.-.28*streamSky.x;
  mirror+=vec3(.181,.142,.069)*streamSky.y*pow(sat(.5+riffle.y),2.)*(1.-mood.y);
  float foam=plume*.44*smoothstep(.63,.91,n(current*vec2(34.,17.)-vec2(0.,13.48*t)+streak)+.16*streak.x);
  if(wake>.01){
   float trail=sin(24.*lee.x+4.1*lee.y-1.31*t+riffle.y*4.3);
   float fleck=n(22.*lee+vec2(-.83,-2.34)*t+riffle);
   foam+=.53*wake*smoothstep(.47,.94,fleck+.21*trail);
  }
  if(r<.84){
   vec4 fizz=ns(15.*dir+riffle+vec2(-.28*t,-1.41*t));
   float fine=n(46.*dir+fizz.gb-vec2(.18*t,2.36*t));
   float runout=length((dir-vec2(.0,.076))*vec2(west<east?.69:.94,.94));
   float aeration=.68*fizz.r+.32*fine;
   foam+=(1.-smoothstep(.068,.48,runout+.14*(fizz.g-.5)))*(.26+.88*aeration);
  }
  float glitter=pow(sat(sparkle+.48*riffle.y),5.);
  col=mix(mirror,vec3(.916,1.,.98),sat(foam+glitter+.036*rings));
  // Retain the surface and white water in a close view, but soften
  // the reflected canopy so the bill stays visible through a strike.
  alpha=sat((.239+.575*grazing)*canopyReflection+.64*foam+.25*glitter);
  if(treeSeason.w>0.&&abs(q.x)>6.1){
   float ice=treeSeason.w*smoothstep(6.94,7.15,abs(q.x)+.52*fb(4.*q)+.19*sin(4.*q.y)+.3*cos(1.7*q.y));
   float seam=abs(n(13.*q)-.48);
   col=mix(col,vec3(.65,.81,.89)+.105*n(q*67.)+.09*(1.-smoothstep(.0,.051,seam)),ice);
   alpha=mix(alpha,.87,ice);
  }
 `,`
  ${distances}
  canopyReflection=isOrthographic?1.:1.-.626*smoothstep(4.,11.,projectionMatrix[1][1]);
  p.y+=.008*sin(p.x*4.6-p.z*3.61-1.8*t)+.004*cos(6.31*p.z+1.8*p.x+.95*t)
    +(.012+.027*smoothstep(.04,.38,r))*exp(-1.54*r)*sin(27.*r-5.42*t);
 `,{transparent:true,depthWrite:false,forceSinglePass:true,defines:ripple?{DRIFT:1}:{}},
  ripple?{leafRing:{value:ripple}}:{},'uniform sampler2D cedarShade; uniform vec4 leafRing; varying float canopyReflection;',
  'varying float canopyReflection;'))
 surface.renderOrder=2
 cropStream(surface,{padding:.06})
}

// Travel is measured in fractions of the ballistic flight time. A few
// negative rows lie on the wet stone behind the lip, making the transition
// continuous as the flow rolls over it. X is distance across a single sheet.
function curtain(k,x,y,start,end,width){
 const n=20,m=36,lead=6
 const travel=j=>(j-lead)/(m-lead)
 const flight=Math.sqrt(2*(y-level)/9.81)
 const sheet=k.grid(n,m,(u,v)=>{
  const a=2*u-1,s=travel(Math.round(v*m)),fall=Math.max(0,s)
  const fold=sin(x+8*a)+.42*cos(18*a-x)
  const lip=.004+Math.min(0,s)*.038+.003*sin(10*width*a)
  const dx=width*.5*a*(1-.29*fall+.43*fall*fall*fall)
  const sweep=.013*fold+.034*sin(x+4*a)+.012*sin(11*a+2*s)
  return [x+dx+.018*fall*sin(4*s+x)+.0045*fall*fold,
   y+lip-(y+.014-level)*fall*fall,
   -start+(start-end)*s+fall*sweep]
 })
 k.add(sheet,(_,y,z,j)=>[j%(n+1)/n,travel(Math.floor(j/(n+1))),flight],1)

 // The slower water at the banks separates from the sheet, landing
 // just upstream of the main impact. Reuse its natural flight time
 // and keep all of the spray in the same indexed translucent mesh.
 for(const [j,a] of [-.95,-.79,-.47,.23,.68,.96].entries()){
  const reach=[.81,.929,1.032,1.056,.901,.854][j]
  const phase=x+4.51*j
  const fillet=k.grid(2,12,(u,s)=>{
   const edge=Math.abs(a),spread=(.029+.051*edge)*s*s
   const r=width*(.026+.038*(1-edge)+.028*s)+.018*s*s
   return [x+.48*width*a+(2*u-1)*r+a*spread+.017*s*sin(phase),
    y+.003-(y+.012-level)*s*s,
    -start+(start-end)*s*reach+.019*s*(1-2*Math.abs(u-.5))]
  })
  k.add(fillet,(_x,_y,_z,i)=>[i%3/2,Math.floor(i/3)/12,flight],8,phase)
 }
}

// Behind the aerated surface, two overlapping clouds of entrained air
// drift downstream. Individual rising bubbles are drawn in front.
function churn(k,x,end,width,seed){
 for(const side of [-1,1]){
  k.add(k.grid(10,7,(u,v)=>{
   const a=2*u-1
   return [x+width*(side*.19+a*(.43+.34*v))+.044*sin(6*v+side)*v,
    level+.005-(.337+.14*width+.064*side)*v,
    -end+.091*side+.207*v+.081*(1-a*a)]
  }),(_,y,z,j)=>[j%11/10,Math.floor(j/11)/7,seed+side],0)
 }
}

// A low, uneven white crown is visible edge-on from the walkway.
function froth(k,x,end,width,seed){
 k.add(k.grid(28,5,(u,v)=>{
  const a=u*PI*2,c=cos(a),s=sin(a)
  const reach=.69+.36*v+.091*sin(7*a+seed)+.055*cos(12*a)
  const rise=.135+.028*sin(8*a)+.019*cos(13*a+seed)
  return [x+width*.68*reach*c,level-.039+v*rise,-end+.207*reach*s]
 }),(_,y,z,j)=>[j%29/28,Math.floor(j/29)/5,seed],2)
}

function spray(k,x,end,width){
 // Three samples per particle keep the seed for the fireflies unchanged.
 for(let j=0;j<178;j++){
  const bubble=j<109,a=k.roll(0,2*PI),life=k.rnd(),spread=k.rnd()-.5
  const px=x+width*spread*.94,pz=-end+.059*sin(35*life)
  const size=.0037+(.5+.5*cos(523*life))**2*(bubble?.0092:.006)
  k.add(k.grid(1,1,(u,v)=>[px+(2*u-1)*size,level+(2*v-1)*size,pz]),
   (_,y,z,i)=>[i%2-.5,Math.floor(i/2)-.5,life],bubble?3:4,a)
 }
}

export function cascade({k,material},leaps){
 for(const [x,y,start,end,width] of falls){
  const seed=k.roll(1,37)
  churn(k,x,end,width,seed)
  curtain(k,x,y,start,end,width)
  froth(k,x,end,width,seed)
  spray(k,x,end,width)
 }
 const wake=leaps?wakeGeometry(k,leaps):null
 const veil=k.flush(null,false,material(`
  if(U.x<.5){
   // Both clouds break up with depth. Round lobes disperse into the
   // pool, their trailing wisps turning upward towards the surface.
   float a=2.*B.x-1.,v=B.y;
   vec2 q=vec2(3.5*a+B.z,5.*v-2.08*t);
   vec4 eddy=ns(q);
   vec4 air=ns(q*2.91+1.21*eddy.gb+vec2(0.,7.93*t));
   float fine=n(q*7.29+.8*air.ba);
   float life=1.-smoothstep(.41,1.,length(vec2(a,v))+.36*(eddy.r-.52));
   float froth=.34*eddy.r+.45*air.r+.21*fine;
   col=mix(vec3(.214,.52,.498),vec3(.868,.976,.952),froth*(1.-.39*v));
   alpha=.74*life*smoothstep(.16,.76,froth)*(1.-.62*v);
  }else if(U.x<1.5){
   // Noise is advected in travel time, so the same highlights stretch
   // out and accelerate away from the crest. The canopy is sampled
   // through each moving fold, with the rock visible behind the film.
   float u=B.x,v=B.y;
   float down=smoothstep(.0,.95,v);
   float run=v-t/B.z;
   float across=u*(L.x<0.?8.17:5.63)+B.z*101.;
   vec4 swirl=ns(vec2(across,run*2.71));
   vec2 warp=swirl.rg-.5;
   float scatter=down*(.48+swirl.a);
   vec4 strand=ns(vec2(across*3.31+warp.x*(1.53+2.11*scatter),run*5.07+warp.y));
   vec4 bead=ns(vec2(across*7.83+strand.g,run*18.13+swirl.b+strand.g));
   float fold=.38*swirl.g+.42*strand.r+.2*bead.b;
   float lit=smoothstep(.53,.81,fold);
   vec2 shift=vec2(.5+.043*L.x,.716-.23*v)+.124*warp+.054*(strand.ba-.5);
   vec3 trees=groveTint(textureLod(cedarShade,shift,2.8).rgb,shift);
   float glint=pow(1.-abs(dot(rd,norm)),3.)*.29+.55*lit;
   float pearl=smoothstep(.49,.83,.46*swirl.a+.36*strand.a+.18*bead.a);
   float air=smoothstep(.53,1.076,v+.26*warp.x+.2*(bead.b-.5));
   vec3 glass=vec3(.104,.236,.265)+.61*trees;
   glass=mix(glass,vec3(.205,.319,.335)+.27*trees,down*.46);
   vec3 haze=vec3(.688,.854,.849)+.147*strand.b;
   col=mix(glass,haze,.26+.16*down+.22*air+.18*pearl);
   col+=vec3(.587,.626,.682)*glint+.17*bead.r*air;
   col*=1.-.22*streamSky.x+streamSky.y*glint*.246;
   float ragged=(.009+.18*down)*(.49*swirl.b+.37*strand.g+.14*bead.g);
   float edge=smoothstep(0.,.048,min(u,1.-u)-ragged);
   float opacity=.408+.154*down+.241*pearl+.319*lit+.279*air;
   opacity*=.33+.67*smoothstep(.17,.47,fold+.09*(1.-down));
   alpha=edge*sat(opacity)*smoothstep(-.2,-.104,v)*smoothstep(-.009,.022,L.y-${level});
  }else if(U.x<2.5){
   vec2 q=L.xz*14.+B.z;
   vec4 boil=ns(q+vec2(1.37*t,2.79*B.y-3.61*t));
   float grain=n(q*3.19+boil.gb+vec2(.0,3.48*B.y-4.13*t));
   float height=.32+.45*boil.r+.21*grain;
   float foam=(1.-smoothstep(height-.33,height+.02,B.y))*smoothstep(.0,.39,B.y);
   col=mix(vec3(.413,.714,.724),vec3(.976,1.,.985),.63*boil.b+.37*grain);
   alpha=foam*(.498+.43*boil.a);
  }else if(U.x>7.5){
   float a=B.y,run=a-t/B.z;
   vec4 pulse=ns(vec2(U.y,6.23*run));
   float split=n(vec2(U.y+2.16*B.x+pulse.g,run*31.));
   float width=.27+.57*pulse.a+.25*split;
   float filament=1.-smoothstep(.03,width,abs(2.*B.x-1.));
   float broken=smoothstep(.08,.57,mix(pulse.b,split,a*.77));
   col=mix(vec3(.229,.444,.443),vec3(.943,.998,.96),.65*split+.33*pulse.r);
   alpha=filament*broken*(.22+.45*pulse.g)*smoothstep(0.,.31,a)*(1.-smoothstep(.924,1.,a));
  ${wake?'}else if(U.x>4.5){'+wakeFragment:''}
  }else{
   vec2 q=2.*B.xy;
   float rr=dot(q,q);
   if(rr>=1.)discard;
   float rim=smoothstep(.37,.78,rr);
   float spark=1.-smoothstep(.047,.4,length(q-vec2(-.32,.45)));
   col=mix(vec3(.483,.783,.808),vec3(.907,.979,1.),rim)+.39*spark;
   float skin=U.x<3.5?.247+.39*rim+.51*spark:.84;
   alpha=skin*(1.-smoothstep(.63,1.,rr))*sin(3.14159*U.y);
  }
 `,`
  if(uv.x<.5){
   p.x+=.026*B.y*sin(9.*B.y-3.4*t+B.z);
  }else if(uv.x<1.5){
   float down=smoothstep(0.,.93,B.y);
   float slide=B.y-t/B.z;
   float fold=7.*B.x+.35*sin(12.*B.x);
   p.x+=down*(.009*sin(11.*slide+fold)+.003*cos(24.*slide+2.*fold));
   p.z+=down*(.025*cos(7.*slide+fold)+.009*sin(28.*slide+1.45*fold));
  }else if(uv.x<2.5){
   float a=6.2831853*B.x;
   p.y+=B.y*(.023*sin(7.*a+8.37*t)+.012*cos(11.*a-11.48*t));
  }else if(uv.x>7.5){
   float phase=11.7*(B.y-t/B.z)+uv.y;
   p.x+=B.y*(.021*sin(phase)+.013*sin(2.33*phase));
   p.z+=B.y*.018*cos(phase*.87);
  ${wake?'}else if(uv.x>4.5){'+wakeVertex:''}
  }else{
   bool bubble=uv.x<3.5;
   float speed=bubble?.61+.89*B.z:2.21+1.47*B.z;
   float life=fract(t*speed+B.z*65.71);
   float arc=4.*life*(1.-life);
   vec2 dir=vec2(sin(uv.y),cos(uv.y));
   float kick=.091+.279*abs(sin(72.*B.z));
   if(bubble){
    p.y-=(.059+.397*B.z)*arc*(1.41-.81*life);
    p.xz+=life*(dir*kick+vec2(.038*sin(13.*life+uv.y),.23));
   }else{
    p.y+=arc*1.226/(speed*speed);
    p.xz+=life*dir*(kick+.084);
   }
   U.y=life;
  }
 `,{transparent:true,depthWrite:false,forceSinglePass:true},wake?{leapWake:wake}:{},
  'uniform sampler2D cedarShade;',wake?'uniform vec4 leapWake[2];':''))
 veil.renderOrder=3
}

export function fireflies({k,material}){
 const {grid,add,flush,roll}=k
 // Use one draw for the twilight lights, their halos and faint reflections.
 for(let i=0;i<74;i++){
  const x=roll(-7.56,7.56),y=roll(1.91,4.23),z=roll(-4.89,-1.33),phase=roll(0,91)
  const r=roll(.088,.167)
  for(const side of [1,-1]){
   if(side<0&&y>2.63)continue
   add(grid(1,1,(u,v)=>[x+(u-.5)*2*r,level+(y-level)*side+(v-.5)*2*r,z]),
    (_,y,z,j)=>[j%2-.5,Math.floor(j/2)-.5,phase],side,r)
  }
 }
 const lights=flush(null,false,material(`
  float flicker=.5+.5*cos(B.z+t*(1.881+.22*sin(B.z)));
  float pulse=pow(flicker,3.8)*(.64+.36*pow(.5+.5*sin(B.z*4.3+3.9*t),2.));
  float low=step(.0,-U.x);
  if(low>.5&&rd.y>0.)discard;
  float a=length(B.xy*vec2(1.+low,1.));
  float core=1.-smoothstep(.009,.041+min(.052,fwidth(a)),a);
  float halo=exp(-9.*a)*(1.-smoothstep(.34,.5,a));
  float warmth=.5+.5*sin(1.71*B.z);
  col=mix(vec3(2.35,2.03,.279),vec3(4.32,2.86,.632),core);
  col*=vec3(.88+.21*warmth,1.,.73+.29*warmth);
  alpha=(.72*mood.x+mood.y)*pulse*(halo*.81+core)*(1.-.787*low);
  alpha*=(.59*treeSeason.x+treeSeason.y+.32*treeSeason.z)*(1.-.84*streamSky.w);
 `,`
  float phase=B.z;
  // Keep the halo round in the oblique view and visible from above.
  vec2 corner=B.xy*(2.*uv.y);
  p.xy-=corner;
  p+=vec3(corner,0.)*mat3(modelViewMatrix);
  p.x+=.342*sin(.624*t+phase)+.135*cos(.386*t+3.43*phase);
  p.y+=uv.x*(.121*cos(.88*t+phase)+.069*sin(.61*t+2.4*phase));
  p.z+=.331*cos(.55*t+phase);
  if(uv.x<0.)p.x+=.064*sin(4.43*t+phase);
 `,{transparent:true,depthWrite:false,forceSinglePass:true}))
 lights.renderOrder=4
 return lights
}
