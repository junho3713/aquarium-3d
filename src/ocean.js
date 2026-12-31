import * as T from 'three'
import {loadGraphics,saveGraphics,renderRatio,graphicsTrial} from './graphics.js'
import {swimTime,shoalClock} from './swim-rhythm.js'
import {Overlook,PassageFocus,tankAt} from './overlook.js'
import {PondView} from './pond-view.js'
import {SchoolFocus} from './school-overlook.js'
import {gardenStation,reefWindow,shelfNext,shelfNotes} from './reef-window.js'
import {bay,bayNext,bayViews,streamViews,brookViews,streamNext,cascadeZoom,reflect} from './meadow-route.js'
import {brookSound} from './brook-sound.js'
import {east as eastWing,byRoom,eastAnimals,eastAction,eastGate} from './east-route.js'
import {musicPlayer,trackFor} from './music.js'
import {Seabed,SwimSpace,bodyFor,smallBody} from './swim-space.js'
import {galleryFish} from './gallery-fish.js'
import {reefManta} from './manta.js'
import {eagleRay} from './eagle-ray.js'
import {balcony,closestRay,RayLens} from './ray-camera.js'
import {PassCamera,passWindow,whaleZoomFloor} from './pass-camera.js'
import {studyWindow,StudyCamera} from './study-camera.js'
import {buildBaleen} from './baleen-detail.js'
import {orcaSections,orcaBody,orcaMuzzle,orcaFace} from './orca-detail.js'
import {podShape,orcaCoat,orcaFins} from './orca-pod.js'
import {podWindow,PodLens} from './pod-window.js'
import {pufferRelief,pufferFace,pufferWindow,pufferSections,pufferCols,pufferRows,pufferFins} from './puffer-detail.js'
import {fishLOD} from './mesh-lod.js'
import {reefLOD} from './school-mesh.js'
import {nettleLOD} from './nettle.js'
import {buildLivyatan} from './livyatan.js'
import {megaSections,megaBody,megaFins,megaTone,megaFace} from './mega-detail.js'
import {pelagicWindow,PelagicLens} from './pelagic-window.js'
import {sceneryCulling} from './view-culling.js'
import {seafloorView} from './seafloor-view.js'
import {ravineView} from './ravine-view.js'
import {reefIndices} from './reef-indices.js'
import {reefCulling} from './reef-culling.js'
import {antler,foliose,plateAnchor,rockBuilder} from './reef-colonies.js'
import {caseX,caseY,caseD,closeCases,macroPoint,feedingPoint} from './macro-reef.js'
import {shoreX,shoreY,shoreD,shoreViews,shoreAnimal} from './shore-cases.js'
import {shorePoint} from './sand-garden.js'
import {mergeGeometries} from './batch.js'
import {gridNormals,walkwaySectors} from './mesh-build.js'
import {sharksucker} from './sharksucker.js'
import {makeHitches,HitchLens,hitchPeriod} from './remora-motion.js'
import {filterPlankton} from './filter-plankton.js'
import {filterStroke,FilterLens,feedingViews,feedingPeriod,nextWindow} from './feeding-camera.js'
import {WhaleLens,whaleViews,whaleTitles,familyPeriod} from './whale-window.js'
import {SharkLens,sharkViews,sharkTitles} from './shark-window.js'
import {whaleBreath} from './whale-breath.js'
import {SubCamera} from './sub-camera.js'
const $=id=>document.getElementById(id),canvas=$('ocean'),gl=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'})
if(!gl){$('loading').hidden=true;$('fail').hidden=false;throw Error('WebGL 2')}
const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true}), scene=new T.Scene(), camera=new T.PerspectiveCamera(66,1,.035,85)
const {sin,cos,PI,abs,pow,sqrt,exp,max,min}=Math, tau=2*PI,V=T.Vector3, v=(...a)=>new V(...a),vec=(...a)=>new T.Vector2(...a), white=[1,1,1]
let seed=113
const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),range=(a,b)=>a+(b-a)*rnd(),pick=a=>a[Math.floor(rnd()*a.length)],mul=(a,f)=>a.map(x=>x*f),lerp=(a,b,t)=>a+(b-a)*t,clamp=(a,b,x)=>max(a,min(b,x))
import {R,C,first,step,gates,gateHalf,halls,zones,zoneIndex,wrap,distance,insideGate,openStation,depth01,floorY,expansion,walkHalfWidth} from './course.js'
import {inflation,playEnd,playSide,playStart,playView,playWindow,playZoom,playfulRoute,pufferRoute,posePuffer,pufferSkin} from './puffer-play.js'
import {tunaCourse,tunaWindow,tunaFormation} from './tuna.js'
import {largeRoutes,sharkRoute,CoursePose,preparePectorals,trimPectorals,courseUniforms,followCourse} from './large-swim.js'
import {dolphinRoute,DolphinPose} from './dolphins.js'
import {GlassVisits} from './glass-visits.js'
import {sharkField,splitShoal} from './shoal-escape.js'
import {SquidPose,squidRoute} from './squid-motion.js'
import {reefLife,cleanerPose,cleaning} from './reef-life.js'
import {clownfishMotion} from './clownfish-motion.js'
import {NestLens,nestViews,nestFrame,shrimpLength} from './anemone-window.js'
import {anemonePerch} from './anemone-perch.js'
import {anemoneShrimp} from './anemone-shrimp.js'
import {macroFocus} from './macro-focus.js'
import {wildLife} from './wildlife.js'
import {architecture} from './architecture.js'
import {windowLight,waterShadow,waterMesh,waterUV,waterQuality,compileTarget} from './window-light.js'
import {landscapes,kit,seaFloor,hideReef,pointsOfInterest,viewScene,canyonZoom,wreckZoom,passWreck,bottomShade} from './landscapes.js'
import {finishSurface} from './field-detail.js'
import {livingSharks} from './shark-detail.js'
import {buildSunfish} from './sunfish.js'
import {jackShelf,shelfPoint,schoolBank,baitWindow} from './shoal.js'
import {selectSchool,stockShelves,stockTrenchShoals,stockSardines,stockReefWindows,schoolBatches,schoolIds,isSchool,schoolOrbit,schoolCentre,schoolWindow,schoolSubject,schoolDetail} from './tunnel-schools.js'
import {reefBody,reefBreath,reefFace} from './reef-face.js'
import {oarfish} from './oarfish.js'
import {reefSpecies,reefPortrait,reefSkin,reefOutlines} from './reef-gallery.js'
import {stockPasses} from './tunnel-population.js'
import {reefProfiles,reefIds} from './reef-profiles.js'
import {reefResident,residentMesh,residentSkin,residentStroke} from './reef-giants.js'
import {emperorMesh,emperorSkin,emperorStroke} from './emperor.js'
import {emperorGarden,emperorPane,emperorStillZoom} from './emperor-window.js'
import {mandarinWindow,MandarinLens} from './mandarin-window.js'
import {burrowWindow,burrowViews,BurrowLens} from './burrow-window.js'
import {advancePilot} from './reef-behavior.js'
import {finWeb} from './reef-fins.js'
import {reefPaddles,reefPaddleSkin,reefPaddleStroke} from './reef-paddles.js'
import {coralGarden} from './coral-garden.js'
import {cleaningLedge} from './cleaning-ledge.js'
import {armillary,armillaryMotion,armillaryZoom} from './armillary.js'
import {ruinBatches} from './ruin-batches.js'
import {octopusFrame,octopusLOD} from './pacific-octopus.js'
import {ashlar,drum,pillarCoral} from './antiquity.js'
import {courtLight,courtProjection,courtCenter,courtShadowGLSL,bottomContactGLSL,floorField} from './coastal-light.js'
import {marineGLSL,stoneGLSL,sandGLSL,sandBody} from './coastal-surface.js'
import {themePlayer,tourLighting} from './theme-player.js'
import {brookTour} from './brook-tour.js'
import {lightingAt,dayLength} from './daylight.js'
import {fieldNotes} from './field-notes.js'
import {finishTurtle} from './turtle-detail.js'
import {turtleCircuit,turtleLanes} from './turtle-motion.js'
import {turtleGrazers} from './turtle-grazers.js'
import {TurtleLens} from './turtle-window.js'
import {ringMap} from './map.js'
import {deepSea,deepViews,nextDeepView} from './deep-sea.js'
import {lureZoom,approachCue,hoverCue} from './lure-visit.js'
import {twilightViews,twilightZoom} from './twilight.js'
import {portraitZoom} from './wreck-life.js'
import {habitatDetail} from './habitat.js'
import {annexStages,annexYaw,reserveAnnex} from './annex.js'
import {arrival,pending} from './arrival.js'
import {galleryPaint,galleryGate,backgroundRooms,skins,tunnel,abyss} from './gallery-paint.js'
import {neighbours,walkAhead,uploadQueue} from './walk-ahead.js'
import {frameStep} from './frame-pace.js'
import {programs,composeShot} from './discovery.js'
import {bloomAnimals,bloomWindows,bloomSite} from './bloom-route.js'
import {spiral,spiralAnimals,spiralWindows} from './spiral-route.js'
import {spiralLOD} from './spiral-lod.js'
import {entrance,threshold,inMouth,extension,heading as branchYaw,deckY,areaName,section,fromRing,toRing,advance as stepInside,crabStops,stops as annexStops,nextStop,tour} from './annex-route.js'
import {visitorMap} from './visitor-map.js'
import {wingGuide} from './wing-map.js'
import {fieldGuide} from './field-guide.js'
import {photoAlbum,photograph} from './album.js'
import {divePeriod,splashAt} from './penguins.js'
import {diveCue} from './penguin-path.js'
import {polarFrame} from './penguin-window.js'
import {adelieHeading,adelieZoom} from './adelie-walk.js'
import {crabFrame} from './crab-window.js'
import {frontSeal,breathPeriod,sealFrame,sealZoom,sealLift} from './seal-time.js'
import {riverPeriod} from './pirarucu.js'
import {riverTarget,selectRiverFish,riverSubject,riverAction,shoalZoom,pirarucuZoom} from './river-camera.js'
import {floatingOtter,otterFrame,otterZoom,coveX,coveD,otterShot,otterNext,otterAction,pawFrame,pawZoom} from './otter-cove.js'
import {otterBite} from './sea-otter.js'
import {plankton} from './plankton.js'
import {attack,bait,podStation,period} from './pod-hunt.js'
const loc=(s,x,y,out=v())=>out.set(R-(R-x)*cos(s/R),y,-(R-x)*sin(s/R))
function grid(n,m,fn){
 const count=(n+1)*(m+1),geo=new T.BufferGeometry()
 const xyz=new Float32Array(3*count),uv=new Float32Array(2*count)
 const ii=count>65535?new Uint32Array(6*n*m):new Uint16Array(6*n*m)
 let i=0,j=0
 for(let y=0;y<=m;y++)for(let x=0;x<=n;x++,i++){
  const p=fn(x/n,y/m)
  if(p.isVector3)p.toArray(xyz,i*3)
  else xyz.set(p,i*3)
  uv[i*2]=x/n;uv[i*2+1]=y/m
  if(x*y){
   ii[j++]=i-n-2;ii[j++]=i-n-1;ii[j++]=i
   ii[j++]=i-n-2;ii[j++]=i;ii[j++]=i-1
  }
 }
 geo.setAttribute('position',new T.BufferAttribute(xyz,3))
 geo.setAttribute('uv',new T.BufferAttribute(uv,2))
 geo.setIndex(new T.BufferAttribute(ii,1))
 gridNormals(geo)
 return geo
}
function paint(geo,col=white){
 const p=geo.attributes.position,arr=new Float32Array(3*p.count)
 for(let i=0;i<p.count;i++)arr.set(typeof col==='function'?col(p.getX(i),p.getY(i),p.getZ(i),i):col,i*3)
 geo.setAttribute('tint',new T.BufferAttribute(arr,3));return geo
}
function mesh(g,m,parent=scene){let o=new T.Mesh(g,m);parent.add(o);return o}
function tex(){
 const N=512,d=new Uint8Array(N*N*4)
 for(let i=0;i<d.length;i++)d[i]=rnd()*256
 let t=new T.DataTexture(d,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.generateMipmaps=true;t.minFilter=T.LinearMipMapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t
}
const skylight=windowLight()
const map=tex(), uT={value:0}, lighting={value:vec(0,0)}, uniforms={...skylight.uniforms,mood:lighting,depthMix:{value:0},t:uT,randomMap:{value:map},lightMap:{value:null}}
const noise=`
uniform sampler2D randomMap,lightMap;
uniform float t;
float sat(float a){return clamp(a,0.,1.);}
vec4 ns(vec2 p){
 vec2 f=fract(p);return textureLod(randomMap,(floor(p)+f*f*(3.-2.*f)+.5)/512.,0.);
}
float n(vec2 p){return ns(p).r;}
float fb(vec2 p){return n(p)*.5+n(p*2.07)*.26+n(p*4.15)*.14+n(p*8.42)*.07+n(p*17.1)*.035;}
vec2 wave(vec2 p){
 return ns(p+vec2(.23,.08)*t).rg*.51+ns(2.14*p-vec2(.32,.24)*t).ba*.29+ns(4.33*p+vec2(-.24,.43)*t).rg*.14+ns(p*9.45-t*.66).ba*.06-.5;
}
`
// Focus parallel light through a moving wave field. Overlapping projected triangles accumulate light.
const savedGraphics=loadGraphics(globalThis,null)
let trial=savedGraphics?null:graphicsTrial(navigator)
let graphics=savedGraphics??trial.mode
const light=new T.WebGLRenderTarget(graphics.caustics,graphics.caustics,{wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipMapLinearFilter})
const pass=new T.Scene(),flat=new T.Camera()
const lens=new T.ShaderMaterial({uniforms:{t:uT,randomMap:uniforms.randomMap},vertexShader:noise+`
varying vec2 src,dst;
vec2 slope(vec2 p){
 float a=n(p);
 return vec2(n(p+vec2(.03,0)),n(p+vec2(0,.03)))-a;
}
void main(){
 vec2 p=${waterUV}*1.22-.11;
 src=p;
 vec2 q=p*6.283185;
 vec2 a=vec2(sin(q.y*4.+cos(q.x*5.+t*.35)+.43*t)+.42*sin(7.*q.x+sin(q.y*6.)-t*.48),
 cos(q.x*5.+sin(q.y*4.+t*.44)-t*.38)+.34*sin(9.*q.y+sin(q.x*3.)+t*.58));
 vec2 b=vec2(sin(q.x*8.+q.y*6.+a.y*1.7+t*.45),cos(q.y*7.-q.x*6.+a.x*1.65+t*.29));
 vec2 c=vec2(cos(q.x*13.+q.y*11.+a.x+t*.37),sin(q.y*17.-q.x*8.+a.y-t*.63));
 dst=p+a*.027+b*.013+c*.005;
 gl_Position=vec4(dst*2.-1.,0.,1.);
}`,fragmentShader:`
varying vec2 src,dst;
void main(){
 vec2 a=dFdx(dst),b=dFdy(dst),c=dFdx(src),d=dFdy(src);
 float l=abs(c.x*d.y-c.y*d.x)/abs(a.x*b.y-a.y*b.x);
 gl_FragColor=vec4(vec3(.17*l),1.);
}`,transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false})
lens.forceSinglePass=true
const waterGrids=waterMesh(T),waterPass=mesh(waterGrids.full,lens,pass)
waterPass.frustumCulled=false
uniforms.lightMap.value=light.texture
// A grazing orthographic view can extend well beyond the finite seabed.
// Blend distant surfaces into the same water column as the background.
const passageRange={value:new T.Vector3()}
const seaGradient=`
vec3 passageWater(float y){
 float h=smoothstep(-1.2,1.2,y);
 vec3 tint=mix(vec3(.002,.028,.073),vec3(.006,.274,.423),h);
 return tint*(1.-.57*mood.y)+vec3(.082,.037,.012)*mood.x*h;
}`
const shared=noise+`
${habitatDetail}
// Preserve colour contrast when a small animal occupies only a few pixels.
uniform mat4 projectionMatrix;
float wideView(float distanceToEye){
 return 1.-smoothstep(.29,.69,projectionMatrix[1][1]/distanceToEye);
}
uniform vec2 mood;
uniform float depthMix;
uniform vec3 passageRange;
${seaGradient}
varying vec3 P,N,L,B;
varying vec2 U;
// A second skylight illuminates the open-water gallery.
float gallery(){return smoothstep(.18,.84,(cameraPosition.x-50.)/max(1.,length(cameraPosition.xz-vec2(50.,0.))));}
${waterShadow}
float caustic(vec3 p,float lod){
 vec2 q=p.xz-p.y*sun.xz/sun.y;
 return (1.14-.55*depthMix)*textureLod(lightMap,q*.124+wave(q*.34)*.065+vec2(.012,.008)*t,lod).r;
}
float radial(vec3 p){return 50.-length(p.xz-vec2(50.,0.));}
// Light scattered back through the tank, strongest opposite the skylight.
float shadeSide(vec3 rd){
 return (1.-smoothstep(-.18,.76,dot(rd,sun)))*(1.-.36*mood.x-.28*mood.y);
}
vec3 bounceLight(vec3 color,vec3 normal,vec3 rd){
 float value=dot(color,vec3(.27,.60,.13));
 float shade=1.-smoothstep(.14,.74,value);
 float fill=sat(dot(normal,normalize(vec3(-sun.x,.54,-sun.z))));
 float weight=shade*(.32+.31*fill+.37*shadeSide(rd));
 return color*(1.+weight*vec3(.46,.48,.52));
}
vec3 water(vec3 rd){
 float h=smoothstep(-.46,.76,rd.y);
 float s=sat(dot(rd,sun));
 vec3 sea=mix(vec3(.003,.042,.099),vec3(.012,.527,.675),h)+gallery()*vec3(.005,.092,.025)*(.33+h)+vec3(.06,.29,.33)*pow(s,4.)+vec3(.48,.76,.87)*pow(s,29.);
 float depthLight=.38+.62*smoothstep(-.38,.14,rd.y);
 sea+=vec3(.004,.131,.191)*shadeSide(rd)*depthLight;
 sea+=mood.x*vec3(.56,.18,.071)*pow(s,3.);
 vec3 deep=sea*vec3(.61,.815,.91)+vec3(.001,.008,.032)+vec3(.007,.048,.055)*h;
 sea=mix(sea+vec3(.0,.033,.015)*h,deep,depthMix);
 // A bright window scatters light towards the eye, but still leaves
 // contrast on the silvery flanks moving between the eye and surface.
 sea+=mood.y*vec3(.015,.11,.27)*pow(s,7.);
 return sea/(1.+.66*max(0.,sea.b-.79));
}
vec3 mist(vec3 col,vec3 rd,float d){
 float dist=max(0.,d-2.35);
 // Longer blue-green falloff towards the bright surface, deeper
 // absorption on the way down to the reef floor.
 float path=dist*(1.-.19*rd.y);
 vec3 att=exp(-vec3(.098,.048,.039)*path);
 return col*att+water(rd)*(1.-att);
}
${lightShafts}
`
const picking={value:0}
function material(body,deform='',opts={},extra={},decl="",vertexDecl=""){
return new T.ShaderMaterial({uniforms:{...uniforms,...extra,picking,passageRange,pickKey:{value:0},stroke:{value:v(0,1,0)}},side:T.DoubleSide,vertexShader:`
${courseUniforms}
attribute vec3 tint;
#if defined(USE_INSTANCING) && !defined(EXHIBIT_SCHOOL)
attribute vec3 stroke;
#else
uniform vec3 stroke;
#endif
uniform float pickKey;
flat varying float objectKey;
uniform float t;
${vertexDecl}
varying vec3 P,N,L,B;
varying vec2 U;
void main(){
 objectKey=pickKey;
 #ifdef USE_INSTANCING
 objectKey=4096.+pickKey+float(gl_InstanceID);
 #endif
 U=uv;B=tint;vec3 p=position;L=p;vec3 norm=normal;
 #ifdef EXHIBIT_SCHOOL
  // Animals in a shared draw have independent rhythms.
  float t=exhibitTime+float(gl_InstanceID)*5.13;
 #endif
 ${trimPectorals}
 ${deform}
 ${followCourse}
 #ifdef EXHIBIT_SCHOOL
  p=(instanceMatrix*vec4(p,1.)).xyz;
  norm=mat3(instanceMatrix)*norm;
  objectKey=pickKey+float(gl_InstanceID);
 #endif
 P=(modelMatrix*vec4(p,1.)).xyz;
 N=normalize(mat3(modelMatrix)*norm);
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,fragmentShader:shared+decl+`
uniform float picking;
flat varying float objectKey;
void main(){
 vec3 rd=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(P-cameraPosition),norm=normalize(N);
 if(dot(norm,rd)>0.)norm=-norm;
 float d=isOrthographic?abs(P.y-cameraPosition.y):distance(P,cameraPosition);
 float top=sat(norm.y);
 float facing=max(0.,dot(norm,sun));
 vec3 col=B;float alpha=1.;
 float passageFade=0.;
 if(isOrthographic&&passageRange.z>0.){
  float r=distance(P.xz,passageRange.xy);
  if(r>=passageRange.z)discard;
  passageFade=smoothstep(passageRange.z-15.,passageRange.z,r);
 }
 ${body}
 if(picking>.5){
  if(alpha*(1.-passageFade)<.35)discard;
  gl_FragColor=vec4(mod(objectKey,256.),floor(objectKey/256.),0.,255.)/255.;
 }else{
  float high=smoothstep(.15,.95,rd.y+.3*max(0.,dot(sun,rd)));
  float intensity=dot(col,vec3(.27,.6,.13));
  vec3 sunset=col*vec3(1.15,.73,.71)+vec3(.92,.236,.048)*intensity*(.12+high);
  vec3 night=col*vec3(.295,.443,.68)*(.81+.22*high);
  night+=vec3(.066,.225,.343)*smoothstep(.53,1.14,intensity);
  #ifdef OPEN_SEA
  // Grazing moonlight through the surface, and a weak blue bounce from
  // the water below. Preserve fine markings against backlit water.
  float horizon=pow(1.-sat(dot(-rd,norm)),2.44);
  float edgeLight=sat(.41+.58*norm.y-.21*dot(norm.xz,sun.xz));
  vec3 moon=vec3(.201,.538,.833)*horizon*edgeLight;
  night+=moon*(.38+.38*intensity)+vec3(.136,.296,.342)*col*(.71+.43*abs(norm.y));
  night+=vec3(.006,.022,.034)*(.56+.41*norm.y);
  #endif
  #ifdef ARMILLARY
  night+=accent*vec3(.78,.57,.52)*exp(-.049*d);
  #endif
  #ifdef PRIVATEER
  // Warm local light at the quarter gallery, picked out in the night preset.
  vec3 aLamp=L-vec3(3.59,3.23,-10.19),bLamp=L-vec3(7.07,4.04,-9.43);
  float lamplight=1./(1.+1.33*min(dot(aLamp,aLamp),dot(bLamp,bLamp)));
  night+=col*vec3(.153,.19,.133);
  night+=vec3(1.,.52,.159)*lamplight*(.043+.63*intensity);
  if(U.x>9.5&&U.x<10.5)night=vec3(1.,.738,.358)*(.962+.032*sin(1.682*t+L.x));
  if(U.x>2.5&&U.x<3.5&&B.x>.21&&B.y<.17&&L.x>3.2&&L.y>1.31)
    night+=vec3(.357,.174,.065)*(.67+.68*n(L.xy*1.66));
  #endif
  #ifdef POLAR_BIRD
  // Diffuse light from the snow still picks out the white breast and ear patches.
  night+=col*vec3(.232,.185,.149)+vec3(.008,.014,.019)*top;
  #endif
  #ifdef LANTERNS
  // The exhibit lights have their own spectrum even after closing time.
  sunset=mix(col,sunset,.23);
  night=mix(night,col*vec3(.658,.811,.932),.65);
  #endif
  #ifdef WALKWAY
  // Preserve warm strips when the ambient tank switches to night.
  float lamp=step(.95,B.r)*(1.-step(1.3,B.r));
  night=mix(night,col*vec3(.91,.82,.71),max(lamp,.44*B.z));
  night+=vec3(.57,.31,.126)*courtesy;
  #endif
  gl_FragColor=vec4(col+(sunset-col)*mood.x+(night-col)*mood.y,alpha);
  if(passageFade>0.){
   float y=projectionMatrix[1][1]*(viewMatrix*vec4(P,1.)).y+projectionMatrix[3][1];
   gl_FragColor.rgb=mix(gl_FragColor.rgb,passageWater(y),passageFade);
  }
 }
}`,...opts})}
import {ceiling,shafts as lightShafts} from './skylight.js'
async function openAquarium(){
const welcome=arrival($('loaded'),$('loadLabel'))
await welcome.stage(2,'유리 터널을 만들고 있어요')
const sky=mesh(new T.SphereGeometry(60,48,30),material(`
 col=rippledSky(rd);
 col+=rays(rd,36.)*(1.+1.27*mood.y);
 col/=1.+.68*max(0.,max(col.g,col.b)-.92);
`,'',{}, {},ceiling))
// Shade the water surface only where opaque geometry left open water.
sky.renderOrder=2
const horizon=mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 depthWrite:false,uniforms:{mood:lighting},
 vertexShader:`varying float level;
 void main(){level=position.y;gl_Position=vec4(position.xy,1.,1.);}`,
 fragmentShader:`uniform vec2 mood; varying float level;
 ${seaGradient}
 void main(){gl_FragColor=vec4(passageWater(level),1.);}`
}))
horizon.layers.set(1)
horizon.frustumCulled=false
horizon.renderOrder=2
horizon.visible=false


// Tunnel, honed stone, stainless steel, acrylic and lighting
const hard=material(`
 vec2 st=U;
 float x=B.r<-.5?st.y:radial(P);
 float h=P.y-localFloor;
 vec2 q=vec2(st.x,st.y);
 float marb=fb(q*4.+fb(q*1.8)*2.);
 float grain=texture(randomMap,q*.32).r-.5;
 float shade=passingShade(P)*(1.-B.z);
 float l=caustic(P,2.45)*(1.-.94*shade);
 float w=fb((P.xz-sun.xz*P.y)*1.06+t*.12);
 float m=.43+.81*w+.31*l;
 float courtesy=0.;
 vec3 light=vec3(.39,.77,.98)*(l*.21+smoothstep(.51,.74,w)*.167);
 if(B.r<.1){
 // Project the ribs onto the floor along the current skylight.
 float arc=(st.x-1.2)/50.;
 float height=.96+sqrt(max(0.,(2.55+B.y)*(2.55+B.y)-x*x));
 float along=dot(vec2(sin(arc),-cos(arc)),sun.xz)*height/sun.y;
 float shadow=abs(fract((q.x-4.64+along)/5.236+.5)-.5);
 float ao=smoothstep(0.,.7,2.24+B.y-abs(x));
 vec2 tile=vec2(q.x/1.55,x/1.5+.5);
 vec2 width=max(fwidth(tile),vec2(.001));
 vec2 joint=abs(fract(tile+.5)-.5);
 vec2 grout=1.-smoothstep(vec2(.0002),vec2(.003)+width*.58,joint);
 grout*=min(vec2(1.),.008/width);
 float terrazzo=n(floor(tile)+vec2(182.,.6));
 float chips=texture(randomMap,q*.222).g;
 vec3 base=vec3(.221,.286,.324)*(.69+.45*marb+grain*.22+.147*terrazzo+.13*chips);
 col=(base*m+light*.87)*(.47+.53*ao);
 col+=vec3(.298,.49,.59)*pow(1.-abs(rd.y),4.)*(.44+.54*w+.24*terrazzo);
 col*=1.-.49*max(grout.x,grout.y);
 col*=.68+.32*smoothstep(.009,.062,shadow);
 col*=1.-vec3(.53,.47,.405)*shade;
 float edge=abs(x)-B.y;
 // Gently broken reflection of the recessed skirting light.
 float sideRay=dot(rd.xz,vec2(cos(arc),sin(arc)))*sign(x);
 float mirror=edge+.127*sideRay/max(.12,-rd.y)+.019*grain+.023*(marb-.5);
 courtesy=(.21*exp(-5.*abs(edge-2.26))+.42*exp(-24.*abs(mirror-2.25)))*(.77+.28*chips);
 col+=vec3(.91,.766,.538)*.49*exp(-abs(edge-2.07)*93.);
 }else if(B.r<.3){
 float seam=min(abs(fract(q.x/1.48+.5)-.5),abs(fract(h*1.9)-.5));
 float streak=fb(q*vec2(8.,1.1));
 vec3 rock=vec3(.105,.177,.21)*(.51+.6*marb+.46*streak+.28*grain);
 col=(rock+light*.15)*(.62+.47*m+.35*facing);
 col*=.61+.39*smoothstep(0.,.004,seam);
 col*=.43+.57*smoothstep(0.,.19,h)*smoothstep(.0,.125,.96-h);
 col*=1.-.34*shade;
 float along=50.*atan(-P.z,50.-P.x);
 float bulb=length(vec2(mod(along-1.8+2.2124,4.4248)-2.2124,h-.29));
 courtesy=(.29*exp(-abs(h-.124)*9.5)+.51*exp(-bulb*5.4))*smoothstep(-.014,.091,h);
 col+=vec3(.75,.84,.87)*.18*exp(-bulb*6.);
 }else if(B.r<.9){
 float refl=dot(reflect(rd,norm),sun);
 float fres=pow(1.-abs(dot(rd,norm)),3.);
 col=(vec3(.045,.091,.141)+vec3(.12,.21,.27)*top+vec3(.26,.41,.5)*fres)*(.7+.48*w)+vec3(.81,.93,1.)*pow(sat(refl),15.)+light*.33;
 col+=vec3(.18,.36,.43)*pow(abs(norm.y),9.)*top*.54;
 if(h>.98) {
 float border=abs(dot(norm,rd));
 col+=vec3(.32,.64,.81)*pow(sat(1.-abs(border-.64)),14.)*(.3+.7*w);
 col+=vec3(.42,.7,.91)*pow(sat(1.-abs(border-.21)),18.)*(.4+.4*w);
 }
 col+=grain*.052;
 col*=1.-.29*shade;
 col+=vec3(.09,.18,.22)*smoothstep(.986,1.,abs(dot(norm,normalize(vec3(.84,.51,.15)))));
 }else if(B.r<1.1)col=mix(vec3(.986,.911,.765),vec3(1.,.814,.54),depthMix);
 else if(B.r<1.3)col=vec3(1.,.86,.61);
 else if(B.r<1.5){
  float concrete=fb(P.xz*3.41+P.y*2.4)+grain*.36;
  float ang=atan(max(.0,h-.96),abs(x));
  float led=exp(-19.*abs(ang-.32));
  col=vec3(.091,.119,.14)*(.68+.75*concrete)+vec3(.39,.254,.131)*led;
 }else if(B.r<1.7)col=vec3(.047,.072,.09)+vec3(.13,.17,.2)*pow(1.-abs(dot(norm,rd)),3.)+grain*.038;
 else col=vec3(.4,.24,.136)*(.58+.38*top+.32*fb(P.xz*vec2(15.,2.)));
 if(B.r<.95){
  col+=vec3(.84,.618,.347)*courtesy;
  col*=1.-.76*B.z;
  col+=vec3(.36,.215,.091)*(.31+.68*depthMix+.8*B.z)*exp(-3.5*abs(2.17+B.y-abs(x)))*exp(-2.2*abs(h-.19));
  col+=vec3(.11,.082,.048)*B.z*max(0.,1.-abs(h));
 }
 col=mix(col,vec3(.04,.185,.265),1.-exp(-.018*max(0.,d-3.)));
 col=mix(col,water(rd)+rays(rd,31.),smoothstep(20.,39.,d));
`,'localFloor=deckHeight;',{}, {}, 'varying float localFloor;')
hard.defines={WALKWAY:1}
hard.vertexShader='attribute float deckHeight; varying float localFloor;\n'+hard.vertexShader
const glass=material(`
 float spec=pow(sat(1.-abs(dot(norm,rd))),3.);
 vec3 r=reflect(rd,norm);
 float shine=pow(sat(dot(normalize(r),sun)),18.);
 float s=fb(P.xz*.8+P.y);
 // Faint internal reflection of the two curved lights in the acrylic.
 float ridge=abs(abs(dot(norm,rd))-.385+.017*(s-.5));
 float trim=exp(-108.*ridge)+.31*exp(-138.*abs(ridge-.019));
 trim*=smoothstep(.1,.74,abs(norm.y));
 col=vec3(.19,.68,.84)*(.15+s*.46)+vec3(.5,.87,1.)*shine+vec3(.49,.596,.61)*trim;
 alpha=min(.57,.028+spec*.62+.12*shine+.109*trim)*(1.-smoothstep(20.,39.,d));
`,'',{transparent:true,depthWrite:false,side:T.DoubleSide})
glass.forceSinglePass=true
const stone=[],tubeRadius=2.55,base=.96
architecture({T,stone,paint,grid,mesh,glass,loc})
const walkway=walkwaySectors(stone)
stone.length=0
for(const {shell} of walkway)mesh(shell,hard)



// Animals are built in body space. x points towards the nose.
function spline(points){
 let path=new T.CatmullRomCurve3(points.map(([x,y,z=0])=>v(x,y,z)),false,'catmullrom',.43)
 return u=>path.getPoint(u)
}
function ellip(parts,x,y,z,a,b,c,color,rots=0){
 let g=new T.SphereGeometry(1,18,12).scale(a,b,c).rotateZ(rots).translate(x,y,z)
 parts.push(paint(g,color))
}
function tube(arr,pts,r,c,n=12){
 arr.push(paint(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>v(...a))),n,r,7,false),c))
}
const deep=[.108,.206,.279],sideColor=[.35,.49,.535],belly=[.796,.883,.846],black=[.018,.044,.063],blend=(a,b,k)=>a.map((x,i)=>lerp(x,b[i],k))
const animal=`
 float rim=pow(1.-abs(dot(norm,rd)),3.);
 float l=caustic(P,1.68);
 float glitter=pow(sat(dot(reflect(rd,norm),sun)),13.);
 float g=texture(randomMap,L.xy*.39+L.z*.16).g-.5;
 col=col*(vec3(.278,.467,.55)+vec3(.52,.58,.55)*(facing+.4*top)+(.10+.79*facing)*l+g*.085);
 col+=vec3(.36,.8,.94)*rim*(.14+.6*top)+vec3(.67,.92,1.)*glitter*.64;
 col+=vec3(.53,.72,.84)*pow(sat(.57*top+.81*facing),3.)*(.36+l*.78);
 col*=.77+.36*smoothstep(.17,.79,fb(P.xz*2.-t*.16));
 float sheen=pow(sat(dot(reflect(rd,norm),normalize(vec3(-.2,1.,.21)))),9.);
 col+=vec3(.23,.46,.59)*sheen;
 col=bounceLight(col,norm,rd);
 col=mist(col,rd,d)+rays(rd,d)*.61;
`


const tipURL='./assets/tip.png'
const atlasURL='./assets/reef.png'
const sharkURL='./assets/sharks.png'
const molaURL='./assets/mola.png'
const deepURL='./assets/oceanic.png'
// Decode the large gallery atlases off the render thread where available.
// These textures all use flipY=false, the native bitmap orientation.
const loader=typeof createImageBitmap==='function'?new T.ImageBitmapLoader():new T.TextureLoader()
// Give the current view priority. Pace speculative work between paints
// so turning towards a door doesn't upload every new atlas at once.
function idleFrame(run){
 requestAnimationFrame(()=>{
  if(window.requestIdleCallback)window.requestIdleCallback(run,{timeout:180})
  else setTimeout(run,0)
 })
}
const uploadLater=uploadQueue(tex=>renderer.initTexture(tex),idleFrame)
const roomPaint=galleryPaint(uniforms,loader,(tex,mask)=>{
 if(mask&firstMask)renderer.initTexture(tex)
 else return uploadLater(tex)
})
uniforms.cretaceousPlate={value:roomPaint.texture('./assets/cretaceous-plate.jpg',1<<16)}
uniforms.reefStudy={value:roomPaint.texture('./assets/reef-colors.webp',tunnel)}
uniforms.ayuStudy={value:roomPaint.texture('./assets/ayu-silver.webp',1<<12)}
uniforms.brookStudy={value:roomPaint.texture('./assets/brook-colors.webp',1<<12)}
const lookAhead=walkAhead(roomPaint,idleFrame)
const pendingRooms=backgroundRooms(roomPaint,idleFrame,()=>{dirty=true})
function skin(url,w,h,mask=tunnel){
 return {tex:roomPaint.texture(url,mask),w,h}
}
const atlas=skin(atlasURL,1254,1254,skins.reef),tip=skin(tipURL,2172,724,skins.blacktip),twins=skin(sharkURL,1774,887),rare=skin(molaURL,1536,1024),pelagic=skin(deepURL,2172,724)
const turtleURL='./assets/turtle.png'
const faceURL='./assets/chelonia.png'
const headMap=skin(faceURL,1254,1254,skins.turtle)
const turtleMap=skin(turtleURL,1254,1254,skins.turtle)
const blueURL='./assets/blue.png'
const blueSkin=skin(blueURL,2172,724)
const giantsURL='./assets/giants.png'
const livURL='./assets/liv.png'
const giants=skin(giantsURL,1774,887),livSkin=skin(livURL,2172,724)
const livHeadURL='./assets/livhead.png'
const headSkin=skin(livHeadURL,1536,1024)
const fishSkin=skin('./assets/gallery-fish.png',1254,1254,skins.clown)
const newSkin=skin('./assets/marine-skin.png',1254,1254,skins.mosasaur)
uniforms.habitat={value:skin('./assets/abyss-materials.jpg',1254,1254,skins.habitat).tex}
uniforms.microReef={value:skin('./assets/micro-reef.jpg',1254,1254,skins.sand).tex}
uniforms.submerged={value:skin('./assets/submerged.jpg',1254,1254,skins.rock).tex}
// Predict the first window while building the models. The real frustum
// below remains authoritative, including views through open doors.
const params=new URLSearchParams(location.search),view=params.get('view')
const firstShot=params.has('tour')?programs.find(p=>p.id===params.get('tour'))?.shots[0]?.id:view
function roomMask(id){
 if(id==='penguin-dive')return 1<<4
 if(Object.hasOwn(deepViews,id))return abyss
 if(!Object.hasOwn(annexStops,id))return tunnel
 if(Object.hasOwn(closeCases,shoreAnimal(id))||id==='seahorses'||id==='sponge-reef')return 1<<2
 const [x,d]=annexStops[id]
 return 1<<section({x,d})
}
// The central stop is on the threshold itself. Both directions are
// visible with a single drag, including the entire tunnel behind us.
const dataSaver=!!navigator.connection?.saveData
const firstMask=roomMask(firstShot)|(!dataSaver&&firstShot==='gallery'?tunnel:0)
roomPaint.warm(firstMask,welcome)
await welcome.stage(5,'고래와 상어의 모습을 다듬고 있어요')
// The labial folds are traced in the atlas coordinate system of each head.
// The first station is the centre of the lower lip, well behind the rostrum.
// At each station the cut wraps from one cheek around the chin to the other.
function sharkBody(add,parts,profile,surface,ox,oy,len,kind,count,rings){
 const spec={
  white:[.65,.045,[[144,308],[148,304],[156,300],[166,297],[180,293],[196,290],[210,287],[217,287.5],[229,292],[241,297],[254,301]]],
  hammer:[.58,.03,[[133,760],[139,756],[154,753],[171,751],[184,752],[197,754],[213,759],[225,763]]],
  tip:[.59,.032,[[135,474],[151,474],[170,475],[192,476],[216,480],[235,483],[253,486],[273,491],[288,495]]],
  mega:[.58,.052,[[114,739],[120,738],[145,734],[169,732],[184,733],[201,737],[218,744],[234,748]]]
 }[kind]
 const [angle,halfWidth,curve]=spec
 const [start,chin]=curve[0],[end,corner]=curve.at(-1)
 const hinge=(ox-end)/len,level=(oy-corner)/len
 const jaw=[hinge,level,angle,halfWidth,(ox-start)/len,(oy-chin)/len,
  {white:.031,tip:.021,hammer:.014,mega:.021}[kind],kind==='mega'?.012:0]
 const big=kind==='mega'
 function at(x){
  let a=0,b=1
  for(let k=0;k<24;k++){
   let m=(a+b)/2
   if(profile(m).x<x)a=m;else b=m
  }
  return (a+b)/2
 }
 const u0=at(start),u1=at(end),first=32,last=first+48
 const stations=[]
 for(let i=0;i<=last+count;i++){
  let u=i<first?u0*i/first:i<=last?lerp(u0,u1,((i-first)/(last-first))**1.65):lerp(u1,1,(i-last)/count)
  const {x,y:top,z:base}=profile(u)
  let bottom=base
  // A rounded mentum gives the lower lip thickness immediately after the split.
  const dx=x-start
  if(dx<0){
   // Ease the underside of the snout into the relocated bite line.
   if(big)bottom=lerp(base,chin+.52*dx,eased(-62,0,dx))
   else bottom+=(chin-profile(u0).z)*max(0,1+dx/38)**2
  }else if(dx<78){
   const frac=dx/78
   bottom=lerp(chin+sqrt(dx)*(big?7.5:kind==='tip'?5.75:4.75),base,frac*frac*(3-2*frac))
  }
  let j=1
  while(j<curve.length-1&&curve[j][0]<x)j++
  const [a,b]=curve[j-1],[c,d]=curve[j]
  const seam=lerp(b,d,clamp(0,1,(x-a)/(c-a)))
  const cut=i<=first?.5:lerp(Math.acos(clamp(-1,1,1-2*(seam-top)/max(.01,bottom-top)))/tau,.25,clamp(0,1,(x-end)/120))
  stations.push({u,x,top,base,bottom,seam,cut})
 }
 function sample(i,a,side){
  const {u,x,top,base,bottom,seam}=stations[i]
  const p=surface(u,a)
  const y=lerp(top,bottom,.5-.5*cos(a*tau))
  const dist=abs(y-seam)
  const rim=i<first?0:clamp(0,1,(end+4-x)/12)
  const skinBlend=big&&i<first?eased(start-27,start,x):rim
  const near=skinBlend*max(0,1-dist/(big?22:6))
  const bulk=big?clamp(0,1,(x-232)/225)*clamp(0,1,(1100-x)/470):0
  p[1]=y+(y-681)*bulk*.165
  if(big&&side<0){
   // Rounded chin pad. Keep both the dental rim and the cheek seam anchored.
   const pad=.53*dist*exp(-dist/23)
   p[0]-=pad*(1-eased(start,start+54,x))
  }
  // Keep the hand-painted crease on the rim only. Sample clear skin on either
  // side of it so no second mouth is printed across the moving mandible.
  p[6]=x
  p[7]=min(base-1,y-side*near*(big?13:4.5))
  if(big&&y>708&&x<211)p[6]+=(211-x)*eased(708,734,y)*.91
  p[4]=rim*max(0,1-dist/(big?4.7:3.4))
  return p
 }
 const tag=side=>{parts.at(-1).userData.jaw=side}
 const total=stations.length-1
 for(let side of [1,-1]){
  const from=side>0?0:first
  add(total-from,rings,(u,b)=>{
   const i=from+Math.round((total-from)*u),cut=stations[i].cut
   return sample(i,side>0?(2*b-1)*cut:cut+(1-2*cut)*b,side)
  },false)
  tag(side)
 }
 const underside=parts.at(-1),throat=[]
 const lowerPos=underside.attributes.position
 for(let i=0;i<lowerPos.count;i++){
  const row=Math.floor(i/(total-first+1))/rings
  const x=lowerPos.getX(i)
  const anchor=clamp(0,1,(jaw[4]-x)/.054)
  const widen=sin(PI*row)
  throat.push(pow(max(0,widen),1.25)*anchor*anchor*(3-2*anchor))
 }
 underside.userData.throat=throat
 // Match normals along the intact skin behind both mouth corners.
 const topN=parts.at(-2).attributes.normal,lowN=parts.at(-1).attributes.normal
 for(let i=last;i<=total;i++)for(let side of [0,1]){
  const a=i+side*rings*(total+1),b=i-first+(1-side)*rings*(total-first+1)
  const q=v().fromBufferAttribute(topN,a).add(v().fromBufferAttribute(lowN,b)).normalize()
  topN.setXYZ(a,...q);lowN.setXYZ(b,...q)
 }
 const edge=[]
 let distance=0
 for(let i=first;i<=last;i++){
  const [x,y,z]=sample(i,stations[i].cut,1),prev=edge.at(-1)
  if(prev)distance+=Math.hypot(x-prev.x,z-prev.z)
  edge.push({x,y,z,distance})
 }
 for(let side of [1,-1]){
  add(last-first,big?48:32,(u,b)=>{
   const {x,y,z}=edge[Math.round(u*(last-first))]
   const lateral=2*b-1
   const arch=(1-lateral*lateral)*sin(PI*u)
   const folds=big?1.85*sin(55*u+4.4*lateral*lateral)*arch:0
   return [x,y-side*(abs(z)*.15*arch+folds),z*lateral,5,u,lateral,ox,oy]
  },false)
  tag(side)
 }
 // On the fossil shark, continue the cheek surface inward to the
 // dental plate. B.z measures the depth of the fold, not a tube angle.
 for(const side of [1,-1])for(const sign of [-1,1]){
  add(last-first,big?8:12,(u,b)=>{
   const i=Math.round(u*(last-first)),{x,y,z,distance:s}=edge[i]
   const lo=edge[max(i-1,0)],hi=edge[min(i+1,last-first)]
   const a=big&&i===0?0:Math.atan2(hi.x-lo.x,hi.z-lo.z)
   if(big){
    // Taper the fold to the hinge instead of leaving a square black
    // extension on the pale cheek once the jaws overlap.
    const fold=1-.93*eased(.83,1,u)
    const taper=(1-.55*u*u)*fold
    const d=7.6*taper*b
    const scallop=.45*cos(.38*s+.3*side)+.15*sin(.83*s)
    const crest=sin(PI*b)*(1.65+scallop)*taper
    return [x+d*cos(a),y+side*(crest+.74*b*fold),sign*(z-d*sin(a)),7,u,b,ox,oy]
   }
   const r=(kind==='white'?3.6:2.5)*(1-.57*u*u)
   const d=r*(.62+cos(tau*b))
   return [x+d*cos(a),y+side*r*(.14+.78*sin(tau*b)),sign*(z-d*sin(a)),7,u,sin(tau*b),ox,oy]
  },false)
  tag(side)
 }
 // Flexible corners curl inward between the rigid upper and lower arcs.
 // Register both borders on actual skin vertices, then tuck the last
 // two rows under the cheek. The bite rim itself ends at the hinge.
 const liningRows=Math.round((last-first)*.44)
 const wall=edge.slice()
 for(let i=last+1;i<=last+2;i++){
  const [x,y,z]=sample(i,stations[i].cut,1)
  wall.push({x,y,z})
 }
 for(const sign of [-1,1]){
  add(liningRows+2,24,(u,b)=>{
   const row=Math.round(u*(liningRows+2))
   const arc=4*b*(1-b)
   const recess=.11*(last-first)*pow(arc,.56)*max(0,1-row/liningRows)
   const k=last-first-liningRows+row+recess
   const i=min(wall.length-2,Math.floor(k))
   const a=wall[i],c=wall[i+1]
   const x=lerp(a.x,c.x,k-i),y=lerp(a.y,c.y,k-i),z=lerp(a.z,c.z,k-i)
   const fold=arc*(.035+.021*sin(u*18.-5.*b))
   const overlap=.012*max(0,row-liningRows)
   return [x,y,sign*z*(1-fold-overlap),8,b,u,ox,oy]
  },false)
  tag(2)
 }
 // The interdental spacing follows arc length, including the bend at the tip.
 const white=kind==='white'
 const n=big?9:kind==='hammer'?13:11
 for(let side of [-1,1])for(let j=-n;j<=n;j++){
  const a=(j+(side<0?.42:0))*.74/(n+.5)
  const s=abs(a)*distance
  let k=1
  while(k<edge.length-1&&edge[k].distance<s)k++
  const p=edge[k-1],q=edge[k],t=(s-p.distance)/(q.distance-p.distance)
  const x=lerp(p.x,q.x,t),z=lerp(p.z,q.z,t),y=lerp(p.y,q.y,t)
  const phi=Math.atan2(q.x-p.x,q.z-p.z),sign=a<0?-1:1
  const widthScale=side>0?1:.76
  const taper=white?1-.43*abs(a):pow(1-.72*abs(a),1.15)
  const r=distance*(big?.40:.39)/n*widthScale*taper*(1+.068*sin(j*2.4+side))
  const crown=big?(side>0?2.55:2.10):white?(side>0?2.32:2.48):1.85
  const height=r*crown*(.94+.11*cos(2*j+.4*side))*
   (white?1-.43*T.MathUtils.smoothstep(abs(a),.33,.77)+.058*sin(j*8.71+side):1)
  const rootDepth=big?1.62:white?1.38:1.68
  // Wide upper blades give way to narrower, more oblique teeth at
  // the corners. Stagger the cutting edges without moving the sockets.
  const rake=white?(.145+.94*abs(a)+.09*cos(j*4.13+side)):0
  if(big){
   // A separate scalloped socket surrounds each crown, recessed behind
   // the skin. Do not connect the roots with a coloured perimeter.
   add(14,6,(a,b)=>{
    const angle=tau*a
    const taper=1-.14*b
    const w=cos(angle)*r*.97*taper
    const d=r*(rootDepth+.69*sin(angle)*taper)
    const ridge=r*(.88*b-.15-.185*cos(2*angle)*b)
    return [x+w*sin(phi)+d*cos(phi),y+side*ridge,
     sign*(z+w*cos(phi)-d*sin(phi)),9,b,cos(angle),ox,oy]
   },false)
   tag(side)
  }
  add(big?22:10,big?14:10,(u,b)=>{
   const blade=white?(side>0?1.19:1.07)*(1+.128*sin(PI*u)):1
   const w=r*pow(1-u,big?.73:white?.91:.81)*cos(tau*b)*(big?1+.031*sin(u*59.)+.16*sin(u*PI):blade)
   const inset=r*(rootDepth+.35*sin(tau*b)*(1-u*u)+.80*u*u)
   return [x+w*sin(phi)+inset*cos(phi)+u*u*r*(big?.25+.56*abs(a):rake),y+side*(u*height-r*.27),
    sign*(z+w*cos(phi)-inset*sin(phi)),6,u,big?cos(tau*b):sin(tau*b),ox,oy]
  },false)
  tag(side)
 }
 return jaw
}
// The hinge sits at the back of the mouth. Rotate the mandible as one
// piece, feathering the motion into the throat. The upper jaw advances
// later in the strike and withdraws first on closing.
function moveJaw(jaw,x,y,z,lower,open,throat=0){
 const [hinge,level,angle,width,tip,lipY,projection,setback]=jaw
 const reach=tip-hinge
 const smooth=a=>{a=clamp(0,1,a);return a*a*(3-2*a)}
 const a=clamp(0,1,(x-hinge)/reach)
 const joint=smooth((x-hinge)/(reach*.34))
 const arch=clamp(0,1,abs(z)/width)
 const flex=1-arch*arch
 const pad=smooth((x-hinge+.068)/(.108))
 const angleUp=width*2*open*pad
 const center=hinge-.061,dx=x-center
 const rise=dx*sin(angleUp)+y*(cos(angleUp)-1)
 const pull=dx*(cos(angleUp)-1)-y*sin(angleUp)
 const lip=1-smooth((y-lipY-.006)/.038)
 const lipWeight=open*lip*a
 const snout=clamp(0,1,(x-tip)/(.50-tip))
 const slide=projection*.55*open*lipWeight*(1-.97*snout)
 const upperX=pull+slide
 const upperY=rise+(width*.14*flex-projection*.35)*lipWeight
 const turn=angle*open
 const arm=x-hinge,depth=y-level
 // The lower arcade tucks behind the upper teeth early in the opening
 // stroke. Its hinge stays fixed and the throat follows the same motion.
 const retraction=setback*open*(2.7-1.7*open)
 const protrusion=(projection*.22+width*.06)*open-retraction
 const rotation=arm*(cos(turn)-1)+depth*sin(turn)
 const chinX=lerp(pull,rotation+protrusion*a,joint)
 const chinY=lerp(rise,-arm*sin(turn)+depth*(cos(turn)-1)+width*.09*arch*arch*open,joint)
 // Join the hyoid and gill floor to the jaw. The breastbone end
 // stays put while the ventral skin descends in one long smooth arc.
 const throatStart=hinge-.185
 const neck=clamp(0,1,(x-throatStart)/(tip-throatStart))
 const expand=neck*neck*(1.84-.84*neck)
 const neckX=neck*(protrusion+reach*(cos(turn)-1))*.62
 const neckY=-expand*(reach*sin(turn)+width*.036*open)
 return [lerp(lerp(upperX,chinX,lower),neckX,throat),
         lerp(lerp(upperY,chinY,lower),neckY,throat),z*open*(.04*a+.105*neck*throat)]
}
function rigShark(parts,jaw){
 for(const g of parts){
  const side=g.userData.jaw||0
  const {position,tint,normal}=g.attributes
  const travel=new Float32Array(position.count*3),arc=travel.slice()
  // Three points determine the curved path of every vertex. The same
  // cheek weights keep the lining, teeth and moving lips connected.
  if(side){
   for(let i=0;i<position.count;i++){
    const b=side===2?tint.getY(i):side<0?1:0
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
    if(x<jaw[0]-.19)continue
    const throat=g.userData.throat?.[i]||0
    const full=moveJaw(jaw,x,y,z,b,1,throat),mid=moveJaw(jaw,x,y,z,b,.5,throat)
    travel.set(full,i*3)
    for(let c=0;c<3;c++)arc[i*3+c]=4*mid[c]-2*full[c]
   }
  }
  g.setAttribute('jawTravel',new T.BufferAttribute(travel,3))
  g.setAttribute('jawArc',new T.BufferAttribute(arc,3))
  const openNormals=normal.clone()
  if(side){
   const active=position.clone()
   for(let j=0;j<travel.length;j++)active.array[j]+=travel[j]
   g.setAttribute('position',active)
   g.setAttribute('normal',openNormals)
   g.computeVertexNormals()
   g.setAttribute('position',position);g.setAttribute('normal',normal)
   for(let i=0;i<position.count;i++)if(position.getX(i)<jaw[0]-.18)openNormals.copyAt(i,normal,i)
  }
  g.setAttribute('jawNormal',openNormals)
 }
 const geometry=mergeGeometries(parts)
 geometry.userData.jaw=jaw
 return geometry
}
const jawMotion=`
 // The gill basket expands behind the rigid cheek. Carry the skin on
 // both sides of the seam together and leave the mouth rig untouched.
 if(B.x<.5&&L.x>.15&&L.x<.35){
  float throat=smoothstep(.15,.236,L.x)*(1.-smoothstep(.28,.35,L.x));
  throat*=1.-smoothstep(.026,.067,abs(L.y));
  float size=length(modelMatrix[0].xyz);
  float breath=t*(1.97+1.8/(1.+size))+size*5.3+L.x*8.;
  float pump=.5+.5*sin(breath+.21*sin(.57*breath));
  p.z+=L.z*throat*(.032*pump+.024*attack.y);
  p.y+=min(0.,L.y)*throat*.022*pump;
  #ifdef GILL_FOLDS
   B.z*=.87+.26*pump;
  #endif
 }
 p+=(jawTravel+jawArc*(1.-attack.x))*attack.x;
 norm=normalize(mix(norm,jawNormal,attack.x)+vec3(0.,.00001,0.));
`
const palateShade=`
 if(B.x>4.5){
   if(attack.x<.018)discard;
   float gum=smoothstep(.66,.99,abs(B.z));
   float grainLip=fb(L.xy*140.+L.z*57.);
   float wet=.08*pow(abs(dot(reflect(rd,norm),normalize(vec3(-.5,1.,-.27)))),19.);
   vec3 enamel=mix(vec3(.36,.208,.164),vec3(.889,.801,.66),smoothstep(.09,.65,B.y));
   enamel*=.96+.16*grainLip+.08*abs(B.z)+.032*cos(32.*B.z);
   float throat=smoothstep(.33,.92,B.y);
   float rugae=.5+.5*sin(B.y*71.+3.6*cos(B.z*2.4)+2.*grainLip);
   float folds=.70+.30*rugae;
   vec3 tissue=mix(vec3(.32,.094,.088),vec3(.60,.274,.245),gum);
   tissue*=mix(1.,.17,throat)*folds*(.68+.61*grainLip);
   if(B.x>5.5)tissue=enamel;
   if(B.x>6.5){
    float ripple=.5+.5*cos(102.*B.y+3.*grainLip);
    tissue=mix(vec3(.18,.055,.058),vec3(.44,.18,.165),clamp(.48-.38*B.z,0.,1.));
    tissue*=.58+.42*grainLip+.14*ripple;
   }
   if(B.x>7.5){
    float crease=clamp(B.z+.085*sin(B.z*22.+B.y*6.),0.,1.);
    tissue=mix(vec3(.32,.146,.129),vec3(.106,.043,.048),smoothstep(.0,.87,crease));
    tissue*=.63+.54*grainLip+.12*sin(B.z*28.+4.*grainLip);
   }
   if(!blacktip&&!hammer){
    // Submerged gums lie behind the pale folded skin at the margin.
    if(B.x<5.5||B.x>7.5)tissue=mix(tissue,vec3(dot(tissue,vec3(.38,.43,.19))),.58);
    else if(B.x<6.5){
     float exposure=smoothstep(.365,.427,L.x)*.58+.42;
     tissue*=exposure*(.81+.22*grainLip);
    }else{
     float margin=clamp(.53+.36*B.z+.18*(grainLip-.5),0.,1.);
     tissue=mix(vec3(.126,.088,.085),vec3(.419,.386,.34),margin)*(.67+.46*grainLip);
    }
   }
   vec3 inside=(tissue+wet)*vec3(.87,.92,.98)*(.68+.32*top);
   col=mix(water(rd),inside,exp(-.047*max(0.,d-2.)));
 }
`
function jawUniforms(mat){
 mat.uniforms.attack={value:v()}
 mat.vertexShader='attribute vec3 jawTravel,jawArc,jawNormal; uniform vec3 attack;\n'+mat.vertexShader
 mat.fragmentShader='uniform vec3 attack;\n'+mat.fragmentShader
 return mat
}
const textures=new Map()
function coat(map,kind){
 let key=map.tex.uuid+kind
 if(textures.has(key))return textures.get(key)
 let freq={reef:7.3,puff:11.7}[kind]
 let amplitude={reef:.154,puff:.032}[kind]
 let mat=material(`
 vec4 skin=texture(pattern,U);
 if(B.r>.2${kind==='puff'?'&&B.r<2.5':''}){
   float aa=max(.085,fwidth(skin.a)*.68);
   alpha=smoothstep(.26-aa,.26+aa,skin.a);
   if(alpha<.06)discard;
 }
 if(skin.a<.7&&B.r<.2){
   vec4 edge=texture(pattern,U+vec2(.0,.006*sign(L.y)));
   if(edge.a>skin.a)skin=edge;
 }
 vec3 base=skin.rgb;
 ${kind==='reef'?reefPaddleSkin:''}
 ${kind==='puff'?`
 if(B.r>2.5){
   vec3 root=mix(base,vec3(.23,.158,.076),.48);
   vec3 bone=vec3(.91,.808,.535)+.12*(B.b-.5);
   base=mix(root,bone,smoothstep(.04,.69,B.g));
 }
 `:''}
 ${kind==='puff'?pufferRelief:''}
 float shine=pow(sat(dot(reflect(rd,norm),normalize(vec3(-.45,1.,-.34)))),15.);
 float rim=pow(1.-abs(dot(norm,rd)),3.);
 float k=caustic(P,1.54);
 float oc=fb(P.xz*.91-P.y*.36+t*.126);
 float illum=.51+.47*oc+.35*top+.41*facing;
 float grain=texture(randomMap,U*9.).r;
 base*=.945+grain*.096;
 col=base*vec3(.855,.97,1.06)*illum*(.94+(.16+facing*.82)*k);
 col+=vec3(.43,.83,.98)*(.18*rim+.31*shine)*(.42+.58*top);
 col+=vec3(.08,.17,.23)*(.24+.37*top);
 ${kind==='reef'?reefSkin+reefFace:kind==='puff'?pufferFace:''}
 float dist=max(.0,d-3.);
 #ifdef KELP_SHOAL
 // In the shallow gallery the pane is close. Retain the gold stripes
 // against the surface and the blue glint of the lower school.
 vec3 clearWater=vec3(.024,.269,.264)+vec3(.115,.182,.123)*sat(.5+rd.y);
 col=mix(col*vec3(1.04,1.02,.982),clearWater,1.-exp(-.041*dist));
 col+=vec3(.089,.139,.133)*flank*(pool+.72*ribbon);
 #else
 vec3 att=exp(-vec3(.088,.057,.041)*dist);
  col=bounceLight(col,norm,rd);
 col=col*att+water(rd)*(1.-att)+rays(rd,d)*.62;
 #endif
 `,`
 float len=length(modelMatrix[0].xyz);
 #ifdef KELP_SHOAL
 len*=length(instanceMatrix[0].xyz);
 vec3 beatStroke=vec3(0.,kelpPose[gl_InstanceID]);
 #else
 vec3 beatStroke=stroke;
 #endif
 float phase=t*${freq.toFixed(2)}*(.92+.12*sin(44.*len))+len*188.+.37*sin(t*.99+len*22.);
 #ifdef REEF_PASS
 len=length(instanceMatrix[0].xyz);
 phase=passMotion.x+t*passMotion.y+.26*sin(t*1.7+passMotion.x);
 #endif
 ${kind==='reef'?reefBreath:''}
 float u=.5-p.x;
 float arg=phase-u*5.5;
 float amp=${amplitude.toFixed(3)};
 arg+=beatStroke.x; amp*=beatStroke.y;
 #ifdef COURSE_POSE
 arg+=swimMotion.x; amp*=swimMotion.y;
 #endif
 float w=pow(max(.0,u-.125),2.)+.035;
 float sw=sin(arg)*amp*w;
 float grad=amp*(2.*max(.0,u-.125)*sin(arg)-5.5*w*cos(arg));
 p.z+=sw;norm.x+=norm.z*grad;
 float trail=min(0.,p.x);
 p.z+=beatStroke.z*trail*trail;
 norm.x-=2.*beatStroke.z*trail*norm.z;
 ${kind==='reef'?reefPaddleStroke:`
 if(B.r<2.5){
  p.z+=B.g*sin(phase-.54*B.g)*.046;
  p.y+=abs(B.g)*.016*cos(phase+.51);
 }
 `}
 ${kind==='reef'?'if(B.r<.5)B.g=.47+.46*sin(len*142.);':''}
 #ifdef REEF_PASS
 p=(instanceMatrix*vec4(p,1.)).xyz;
 norm=normalize(mat3(instanceMatrix)*norm);
 #endif
 `,{alphaToCoverage:true},{pattern:{value:map.tex}},'uniform sampler2D pattern;')
 textures.set(key,mat);return mat
}
// Loft cross-sections in anatomical space. Each station gives texture x,
// upper and lower contour and the half-width perpendicular to the flank.
function specimen(map,kind,origin,rows){
 let [x0,y0,len]=origin,parts=[]
 const grids=[]
 function add(n,m,fun){
 grids.push([n,m])
 let coords=[],flags=[]
 let g=grid(n,m,(a,b)=>{
 let [x,y,z=0,f=0,l=0,d=0,tx=x,ty=y]=fun(a,b)
 coords.push(tx/map.w,ty/map.h);flags.push(f,l,d)
 return v((x0-x)/len,(y0-y)/len,z/len)
 })
 g.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
 g.setAttribute('tint',new T.Float32BufferAttribute(flags,3));parts.push(g)
 }
 let line=spline(rows),width=spline(rows.map(a=>[a[3],0]))
 const surface=(u,a)=>{
 let {x,y:up,z:down}=line(u),r=width(u).x
 let y=lerp(up,down,.5-.5*cos(a*tau)),z=r*sin(a*tau)
 return [x,y,z]
 }
 if(kind==='reef'){
  reefBody(add,x0,line,width)
  finWeb(add,x0,spline)
  reefPaddles(add,x0,line,width)
 }
 else if(kind==='puff'){
  add(pufferCols,pufferRows,surface)
  pufferFins(add,spline)
 }
 const geometry=mergeGeometries(parts)
 return [finishSurface(geometry,grids),coat(map,kind)]
}


const {blacktip,whiteShark,hammer}=livingSharks({grid,material,tip,twins,sharkBody,rigShark,jawMotion,jawUniforms,palateShade})
const mola=buildSunfish({grid,material,map:rare})
const puffer=specimen(rare,'puff',[1156,535,720],pufferSections)

const whale=buildBaleen({grid,material,map:pelagic,kind:'whale'})
const ribbon=oarfish({grid,material,texture:pelagic.tex})
const school=reefOutlines.map(([x,y,rows])=>specimen(atlas,'reef',[x,y,604],rows))

// Broad rostrum, short flippers, a low dorsal fin and a notched fluke.
const blueWhale=buildBaleen({grid,material,map:blueSkin,kind:'blue'})
// Large animals use separate anatomical surfaces. Cross sections and texture
// stations are in atlas pixels. All vertices are converted to body lengths.
const eased=(a,b,x)=>{const f=clamp(0,1,(x-a)/(b-a));return f*f*(3-2*f)}
const bell=x=>exp(-x*x)
function buildAnimal(kind,map,ox,oy,len,sections,relief,appendages){
 const parts=[],profile=spline(sections),breadth=spline(sections.map(p=>[p[3],0]))
 function add(n,m,fn,closed=true){
  const coords=[],tags=[]
  let g=grid(n,m,(u,a)=>{
   let [x,y,z,id=0,h=0,k=0,s=x,b=y]=fn(u,a)
   coords.push(s/map.w,b/map.h);tags.push(id,h,k)
   return v((ox-x)/len,(oy-y)/len,z/len)
  })
  if(closed){
   const normal=g.attributes.normal
   for(let i=0;i<=n;i++){
    const j=i+(n+1)*m
    let q=v().fromBufferAttribute(normal,i).add(v().fromBufferAttribute(normal,j)).normalize()
    normal.setXYZ(i,...q);normal.setXYZ(j,...q)
   }
  }
  g.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
  g.setAttribute('tint',new T.Float32BufferAttribute(tags,3))
  parts.push(g)
 }
 const skinPoint=(u,a)=>{
  const {x,y:upper,z:lower}=profile(u),w=breadth(u).x
  const c=cos(tau*a),s=sin(tau*a)
  const y=lerp(upper,lower,.5-.5*c)
  return relief(x,y,w,c,s,u)
 }
 let jaw
 if(kind==='mega')jaw=megaBody(add,parts,profile,breadth,sharkBody)
 else if(kind==='orca')orcaBody(add,parts,profile,breadth)
 else add(286,128,skinPoint)
 // A thick leading edge, tapered trailing edge and soft shoulder blend.
 function blade(id,stations,options={}){
  let shape=spline(stations),radius=spline(stations.map(p=>[p[3],p[4]||0]))
  for(let sign of (id===1?[1]:[-1,1])){
   add(50,24,(u,a)=>{
    const c=cos(tau*a),s=sin(tau*a)
    let {x:left,y:right,z:height}=shape(u),{x:thick,y:span}=radius(u)
    let x=lerp(left,right,.5-.5*c),camber=thick*s*(1+.29*c)
    let y=id===1?height:height+camber
    let z=id===1?camber:sign*(span-.24*camber)
    if(id!==1)y+=u*(options.twist||0)*c*(right-left)/150
    return [x,y,z,id,sign*u,s,x,height]
   })
  }
 }
 function fluke(x0,y0,r){
  for(let sign of [-1,1])add(58,28,(u,a)=>{
   let c=cos(tau*a),s=sin(tau*a)
   let leading=x0+r*(.22*u+.77*u*u-.052*sin(u*PI))
   let trailing=x0+r*(.635+.32*sqrt(u)+.035*u*u-.097*sin(u*PI))
   let chord=trailing-leading
   let x=lerp(leading,trailing,.5-.5*c)
   let y=y0+r*(.032*sin(PI*u)-.119*u*u)+s*chord*(.104+.043*c)+chord*.036*c
   return [x,y,sign*u*r,3,sign*u,s,ox+r*u,oy+.21*r*s]
  })
 }
 appendages(add,blade,fluke,profile,breadth,parts)
 const mat=giantMaterial(kind,map,ox,oy,len)
 return jaw?[rigShark(parts,jaw),jawUniforms(mat)]:[mergeGeometries(parts),mat]
}
// Shape the orbital depression, lid and cheek within the head mesh.
function socket(x,y,xc,yc,r,tilt){
 let dx=(x-xc)/r,dy=(y-yc)/r-dx*tilt,d=Math.hypot(dx,dy*1.23)
 return r*(.30*bell(d*.99)+.17*bell((d-1.16)*3.45)-.26*bell(d*.56)+.10*bell((dy+1.7)*2.75)*bell(dx*.49))
}

// Megalodon has a pale underside, a recessed dental arcade and
// a dark palate. Tint channels identify the surface and local coordinates.
const megaPalate=`
 if(B.x>4.5){
   if(attack.x<.018)discard;
   float mottled=fb(91.*skinCoord+vec2(17.,39.));
   float relief=.74+.29*grain+.17*mottled;
   float shine=pow(abs(dot(reflect(rd,norm),normalize(vec3(-.39,1.,-.18)))),22.);
   float edgeLight=.49+.35*top+.30*facing;
   float depth=clamp(B.y,0.,1.);
   float lateral=abs(B.z);
   vec3 tissue;
   if(B.x<5.5){
    // Cross folds lose light as they recede into the pharynx.
    // Open space recedes along the centreline. Leave the layers along
    // the walls visible at the very back, including in a frontal view.
    float span=clamp(lateral+.036*(mottled-.5),0.,1.);
    float recess=depth*(1.-.49*span*span);
    float ridge=sin(52.*depth+6.*span*span+grain*2.);
    float arch=depth-.29*span*span+.016*mottled;
    float rolls=.5+.5*sin(53.*arch+1.35*grain);
    float shadow=1.-smoothstep(.45,1.045,recess);
    float rimlight=pow(smoothstep(.18,.97,span),2.);
    float fold=pow(rolls,2.)*(.29+.71*span);
    tissue=vec3(.008,.011,.015)+vec3(.156,.139,.14)*shadow*(.66+.34*ridge);
    tissue+=vec3(.23,.219,.21)*fold*(.23+.77*shadow);
    tissue+=vec3(.126,.12,.116)*rimlight;
    tissue=tissue*relief+.018*shine*shadow;
   }else if(B.x<6.5){
    // Mineral enamel with a shaded neck and fine longitudinal ridging.
    float neck=smoothstep(.25,.63,depth+.12*B.z*B.z+.095*(grain-.5));
    float flute=.033*cos(39.*B.z+grain*2.7)+.035*sin(8.*B.z+3.*depth);
    float bevel=1.-smoothstep(.47,.98,lateral);
    vec3 enamel=mix(vec3(.27,.249,.215),vec3(.90,.88,.792),neck);
    tissue=enamel*(.49+.34*bevel+.16*grain+.13*B.z+flute)*(.74+.2*top+.29*facing);
    tissue+=.11*shine*neck;
   }else if(B.x<7.5){
    // A short roll from the weathered skin to the shadow under the edge.
    float occlusion=smoothstep(.01,.97,lateral);
    tissue=mix(vec3(.288,.232,.212),vec3(.081,.065,.068),occlusion);
    tissue*=relief*edgeLight*(1.-.19*smoothstep(.63,1.,depth));
    tissue=mix(tissue,vec3(.573,.567,.536)*relief,.84*smoothstep(.84,1.,depth));
   }else if(B.x<8.5){
    float crease=smoothstep(.0,.83,lateral+.07*sin(lateral*25.+4.*depth));
    tissue=mix(vec3(.255,.277,.27),vec3(.046,.044,.053),crease)*relief*edgeLight;
   }else{
    float saddle=.16+.78*smoothstep(.0,.74,depth)*(1.-.75*lateral*lateral);
    tissue=mix(vec3(.163,.126,.108),vec3(.51,.392,.332),saddle);
    tissue*=relief*(.78+.24*top+.25*facing);
   }
   col=mix(water(rd),tissue*vec3(.83,.94,1.),exp(-.059*max(0.,d-2.)));
 }
`
function giantMaterial(kind,map,ox,oy,len){
 const shark=kind==='mega',killer=kind==='orca'
 const tone=shark?megaTone:`
 if(B.x<.5){
  float border=mix(.48,.92,smoothstep(246.,489.,x))- .13*smoothstep(735.,951.,x);
  vec3 ink=vec3(.062,.071,.088)+.044*(grain-.5);
  float throat=smoothstep(border-.057,border+.049,-B.y)*smoothstep(223.,300.,x)*(1.-smoothstep(1050.,1274.,x));
  vec3 ivory=vec3(.856,.856,.831)+.069*(grain-.5);
  ${orcaCoat}
  ${orcaMuzzle}
 }else{
  ${orcaFins}
 }
 `
 const mat=material(`
 vec2 pixel=U*vec2(${map.w}.,${map.h}.);
 float x=pixel.x,y=pixel.y;
 vec4 source=texture(pattern,U);
 vec2 skinCoord=L.xy+vec2(.17,.61)*abs(L.z);
 ${killer?'skinCoord=mix(L.zy,skinCoord,smoothstep(75.,173.,x));':''}
 ${shark?'skinCoord+=vec2(.24,-.15)*L.z;skinCoord=mix(L.zy+vec2(.48,.004),skinCoord,smoothstep(37.,83.,887.-1725.*L.x));':''}
 float grain=fb(skinCoord*86.)*.65+.35*n(skinCoord*612.);
 vec3 base=mix(vec3(${killer?'.087':'.345'})*(.83+.32*grain),source.rgb,smoothstep(.32,.94,source.a));
 ${tone}
 // Small relief from skin luminance. Fade before the microstructure aliases.
 if(B.x>3.5&&B.x<4.5){
   float root=B.y-.09*B.z*B.z+.08*(grain-.5);
   vec3 enamel=mix(vec3(.35,.235,.18),vec3(.77,.704,.586),smoothstep(.12,.85,root));
   base=enamel*(.81+.24*grain+.09*abs(B.z)+.018*cos(B.z*39.));
 }
 float detail=${killer?'.041*grain': 'mix(.046*dot(base,vec3(.3,.52,.18))+.071*grain+.027*pores,dot(base,vec3(.3,.52,.18))+.086*grain,smoothstep(2.5,2.9,B.x))'};
 vec3 tangent=dFdx(P),bitangent=dFdy(P);
 vec3 grad=cross(bitangent,norm)*dFdx(detail)+cross(norm,tangent)*dFdy(detail);
 float orient=dot(tangent,cross(bitangent,norm));
 norm=normalize(norm-sign(orient)*grad*min(520.,.014/max(.000005,abs(orient))));
 top=sat(norm.y);facing=sat(dot(norm,sun));
 float l=caustic(P,1.56);
 float sheen=pow(sat(dot(reflect(rd,norm),normalize(vec3(-.39,1.,-.18)))),18.);
 float rim=pow(1.-abs(dot(norm,rd)),3.);
 float lum=.58+.34*top+.43*facing+(.14+.94*top)*l;
 ${shark?`
 // Soft reflected light on the belly, falling off under the chin.
 float down=max(0.,-norm.y);
 lum+=countershade*(.265-.143*down*down)*(1.-smoothstep(.0,.6,top));
 `:''}
 col=base*vec3(.84,.97,1.035)*lum;
 col+=vec3(.52,.84,1.)*(.17*rim+sheen*${killer?'.33':'.215'}+.19*top*top)*(.29+.71*top);
 ${killer?`
 // A soft strip of skylight follows the curve of the shoulder.
 // Colour boundaries lie under the surface of the skin, so they
 // should not create a ridge of specular light.
 vec3 wet=reflect(rd,norm);
 float line=exp(-28.*(wet.y-.48)*(wet.y-.48));
 float ceilingFade=smoothstep(-.28,.83,norm.y);
 float skinWet=.72+.24*grain;
 col+=vec3(.062,.126,.174)*skinWet*(.55*line+.51*max(0.,wet.y))*ceilingFade;
 col+=vec3(.017,.027,.034)*sat(-norm.y);
 ${orcaFace}`:megaFace}
 vec3 att=exp(-vec3(.058,.043,.033)*max(0.,d-3.));
 col=bounceLight(col,norm,rd);
 col=mix(water(rd),col,att)+rays(rd,d)*${shark?'.24':'.53'};
 ${shark?megaPalate:''}
 `,shark?jawMotion:`
 float u=.5-p.x;
 float phase=t*1.65+.54*sin(t*.53)+1.3;
 float strength=.102*(.94+.06*cos(.47*t))*swimMotion.y;
 phase+=swimMotion.x;
 float trailing=max(0.,u-.22);
 float arg=phase-u*5.5;
 float sway=strength*trailing*trailing*sin(arg);
 float slope=strength*trailing*(2.*sin(arg)-5.5*trailing*cos(arg));
 float span=abs(B.y);
 p.y+=sway;p.x+=.14*trailing*slope*slope;norm.x+=norm.y*slope;
 // Only the flukes flex.
 if(B.x>2.5&&B.x<3.5)p.y+=.016*swimMotion.y*span*span*sin(arg-.8);
 p.z+=.009*swimMotion.y*trailing*sin(.54*phase-4.*u);
 `,{},{pattern:{value:map.tex}},'uniform sampler2D pattern;'+(killer?'uniform vec3 stroke;':''))
 return mat
}
const orca=buildAnimal('orca',giants,901,309,1690,orcaSections,null,(add,blade,fluke)=>{
 blade(1,[[650,973,211,49],[748,904,168,33],[790,883,103,25],[838,879,42,13],[863,882,17,5],[880,880,11,0]])
 blade(2,[[296,445,355,37,73],[327,411,370,36,119],[348,476,396,28,167],[385,522,422,23,211],[435,547,449,16,243],[494,546,467,10,257],[526,526,473,0,261]],{twist:-9})
 fluke(1484,333,267)
})
const mega=buildAnimal('mega',giants,887,681,1725,megaSections,null,megaFins)
const liv=buildLivyatan({grid,material,skin:livSkin.tex,portrait:headSkin.tex})

const anim=[],landmarks={},individuals=[null]
// Use chords spanning a fraction of a body length, not an instantaneous
// heading. Sampling the path in both directions also works on seek and pause.
function glidePose(o,route,t,p,length,tilt,spine){
 const velocity=route(t+.35).sub(route(t-.35)).multiplyScalar(1/.7)
 const half=clamp(.62,3.2,length*.46/max(.3,velocity.length()))
 const lead=route(t+half).sub(p).normalize()
 const trail=p.clone().sub(route(t-half)).normalize()
 const axis=lead.clone().add(trail).normalize().lerp(velocity.normalize(),.46).normalize()
 const turn=trail.z*lead.x-trail.x*lead.z
 const bank=.316*Math.tanh(turn*1.43)+.018*sin(t*.45+length)
 const pitch=Math.asin(clamp(-1,1,axis.y))*.91
 o.rotation.set(tilt+bank,Math.atan2(-axis.z,axis.x),pitch,'YZX')
 if(!spine)return
 const inverse=o.quaternion.clone().invert()
 lead.applyQuaternion(inverse)
 trail.applyQuaternion(inverse)
 // Keep the head stable while the tail follows the previous heading.
 spine.set(.13*Math.tanh(lead.y*4),.18*Math.tanh(lead.z*4),
          -.23*Math.tanh(trail.y*4),-.34*Math.tanh(trail.z*4))
}
// Track each individual's uncorrected position independently of its draw
// slot. Only the prey needs a scripted heading during the strike.
function settlePose(state,o,time,follow){
 const dt=time-state.poseTime
 if(!state.lastPos)state.lastPos=o.position.clone()
 if(dt>=0&&dt<=.14){
  if(state.chase&&state.heading){
   const arc=state.heading.angleTo(o.quaternion)
   const step=min(1-exp(-dt*16),6.4*dt/max(arc,.00001))
   o.quaternion.copy(state.heading.slerp(o.quaternion,step))
  }
  if(follow>0){
   o.position.lerp(state.lastPos,follow*exp(-dt*15))
   const travel2=o.position.distanceToSquared(state.lastPos)
   const limit=dt*(state.chase?7.5:1.84)
   if(travel2>limit*limit)o.position.lerp(state.lastPos,follow*(1-limit/sqrt(travel2)))
  }
 }
 state.poseTime=time
 state.lastPos.copy(o.position)
}
// Sample distance on the cruising path, even during an accelerated strike.
// Only the centre advances faster. The tail still trails by a body length.
function coursePose(pose,o,info,time){
 const h=info.hunt,u=h?(time-h.hit)/h.tempo:-5
 const clock=h?time+timeGain(h,time-h.hit):time
 const drive=info.model===orca?attack(time,info.podIndex):eased(-2,-.65,u)*(1-eased(.15,1.85,u))
 pose.update(o,info.basePath,time,info.tilt,clock,drive,tau*eased(-1.65,1.1,u))
}
// A long body cannot pitch as steeply as its centre line turns in the bay.
// Keep the jaw calculation on the same pitch as the rendered animal.
function swimPitch(size,y){
 const angle=Math.asin(clamp(-1,1,y))
 if(size<12)return angle
 const limit=2.45/size
 return limit*Math.tanh(angle/limit)
}
// The shoal routes copy their samples into the current mesh before
// the next swimmer is visited. Tracked animals still own their paths.
const swimHere=v(),swimNext=v(),swimPrev=v()
function swimmer(model,size,route,tilt=0,name='',lane=null){
 let o=mesh(...model)
 if(model===orca)o.geometry=podShape(o.geometry,passes.orcas.indexOf(route))
 // World units are metres. Measure the neutral pose before scaling.
 const geo=o.geometry
 if(!geo.boundingBox)geo.computeBoundingBox()
 const span=geo.boundingBox.getSize(v())
 const disc=model===ray||model===manta
 const scale=disc||geo.userData.naturalScale?size:size/span.x
 o.scale.setScalar(scale)
 const shark=model===whiteShark||model===hammer||model===blacktip
 if(disc)o.userData.spine=new T.Vector4()
 if(model===dolphin)o.userData.podPose=new DolphinPose()
 if(model===squid)o.userData.jet=new SquidPose(geo)
 const basePath=route
 const info={o,model,length:scale*(disc?span.z:span.x),basePath,tilt,jaw:geo.userData.jaw}
 if(model===orca)info.podIndex=passes.orcas.indexOf(route)
 if(shark||model===mosa||model===mega||model===whaleShark||model===whale||model===blueWhale||model===orca||model===liv){
  const kind=model===mosa?'mosa':model===mega?'mega':model===whiteShark?'white':shark?'shark':model===whaleShark?'whaleshark':'cetacean'
  const pose=o.userData.course=new CoursePose(info.length,kind)
  if(shark||model===mega)info.jawPose=new CoursePose(info.length,kind)
  if(model===mega)o.material.defines.GILL_FOLDS=1
  preparePectorals(geo,kind)
  o.material.defines.COURSE_POSE=1
  o.material.uniforms.swimMotion={value:pose.motion}
  o.material.uniforms.pathPoint={value:pose.points}
  o.material.uniforms.pathAxis={value:pose.axes}
 }
 if(info.jaw){
  o.userData.attack=v()
  route=time=>info.hunt?pursuit(info.hunt,time):basePath(time)
 }
 info.route=route
 const anchor=lane?.anchor,reuse=lane?.reuse
 o.userData.pickId=individuals.push(info)-1
 if(name)landmarks[name]=route
 anim.push(t=>{
 // In dedicated shots, do not simulate unrelated traffic crossing
 // the viewing pane. Ordinary swimming and free look keep all lanes.
 // School lanes stay within 2.4 m of their nominal ring station. A
 // 44 m arc still clears the 28 m viewing radius on the inside bend.
 // Clownfish and jellies stay within a metre of a fixed home. Check
 // that entire volume first, except when a subject directs the camera.
 if((anchor&&!watch?.specimen&&!watch?.family&&
     (anchor.distanceToSquared(camera.position)>29*29||!inView(anchor,4.9)))||
    (lane&&!anchor&&!wing&&abs(distance(s,lane.home+lane.speed*(lane.clock?lane.clock(t):t)))>44)||
    ((watch?.specimen?.portrait||watch?.quiet)&&model!==moray&&watch.specimen?.o!==o&&watch.companion!==info)||
    (watch?.family&&watch.family!==model&&!(watch.encounter&&info===playFish))||
    (watch?.openWater&&!watch.family&&size<1.12&&model!==(watch.specimen?.model||watch.keep))||
    (watch?.podHunt&&model!==orca&&model!==whaleShark)){
  o.visible=false
  return
 }
 const p=reuse?route(t,swimHere):route(t)
 if(info.jaw)strikeMotion(info,t)
 // Offshore cameras are positioned after the animals. Don't cull their
 // subjects against the visitor's previous location inside the tunnel.
 o.visible=!!(watch?.sub&&(watch.specimen===info||watch.companion===info))||
  p.distanceToSquared(camera.position)<(size>=6||model===manta||watch?.specimen===info||watch?.family===model?44:28)**2
 if(o.visible&&!watch?.specimen){
  // Keep neighbours near the frame for avoidance and cast shadows.
  // Offshore hunters, play partners and the cleaner keep their routes.
  if(size<1.2&&!inView(p,3.9))o.visible=false
  else if(size>=1.2&&size<4&&!info.hunt&&model!==moray&&model!==dolphin&&
    !inView(p,size+5)&&p.distanceToSquared(camera.position)>18*18)o.visible=false
 }
 if(!o.visible)return
 if(route===pufferRoute){
  o.position.copy(p)
  const amount=inflation(t)
  swelling.update(amount)
  posePuffer(o,t)
  const body=info.body
  body.balls[1].local.x=body.length*(.078*amount)
  body.balls[1].r=.002+body.length*(.23+amount*.185)
  body.girth=body.balls[1].r
  body.reach=.39*body.length+body.girth
  return
 }
 o.position.copy(p)
 if(o.userData.course){
  coursePose(o.userData.course,o,info,t)
  return
 }
 if(model===moray){
  if(info.den){
   const {yaw,pitch,phase}=info.den
   const a=t*.64+phase
   const reach=.5+.5*sin(.391*t+phase+.36*sin(a))
   o.rotation.set(.036*sin(a),yaw+.091*cos(a),pitch+.047*sin(a*.87),'YZX')
   o.translateX(size*(.064*reach-.018))
  }else o.rotation.set(.028,-morayHome/R-2.16,.062,'YZX')
  return
 }
 if(model===squid){
  const dir=route(t+.94).sub(route(t-.94)).normalize()
  const ahead=route(t+2.6).sub(p).normalize()
  const bank=.19*Math.tanh((dir.z*ahead.x-dir.x*ahead.z)*2.16)
  o.rotation.set(bank+.048*sin(.84*t),Math.atan2(-dir.z,dir.x),swimPitch(size,dir.y),'YZX')
  o.userData.jet.update(t,route,o.quaternion,false)
  return
 }
 if(disc){
  glidePose(o,route,t,p,info.length,tilt,o.userData.spine)
  return
 }
 if(model===jelly){o.rotation.set(0,.41*sin(size*8+t*.19),.07*sin(t+size));return}
 if(info.turtlePose){
  info.turtlePose(o,t)
  return
 }
 const sample=model===dolphin?.32:size<1?.15:.045
 const dp=reuse?route(t+sample,swimNext).sub(route(t-sample,swimPrev)):route(t+sample).sub(route(t-sample))
 const speed=model===dolphin?dp.length()/(2*sample):0
 dp.normalize()
 let bank=.067*sin(.72*t+size*27)
 if(model===dolphin){
   let ahead=route(t+1.6).sub(p).normalize()
   bank=clamp(-.24,.24,(dp.z*ahead.x-dp.x*ahead.z)*1.42)+.029*sin(.45*t+size)
 }
 o.rotation.set(tilt+bank,Math.atan2(-dp.z,dp.x),swimPitch(size,dp.y),'YZX')
 if(model===dolphin){
  const back=route(t-.92).sub(p).normalize().applyQuaternion(o.quaternion.clone().invert())
  const bend=-.53*Math.tanh(back.z*size/max(.9,speed)*2.55)
  info.visit?.look(o,t)
  o.userData.podPose.update(t,size,speed,bend,bank)
 }
 })
 return info
}
await welcome.stage(4)
const ray=eagleRay({T,grid,paint,material,animal})
const manta=reefManta({T,grid,paint,material,animal})
const {whaleShark,dolphin,mosa,squid,jelly,moray}=wildLife({
 grid,paint,material,ellip,tube,atlas:newSkin.tex
})
const {octopus,anemone,cleaner}=reefLife({grid,paint,material})
function orbit(s0,x,h,rx,rs,f,ph,drift=.24){
 return t=>{
  t=swimTime(t,ph,rs>7?'glide':'school')
  const tide=sin(.043*t+ph),a=ph+t*f+.19*sin(.064*t+ph)
  return loc(s0+(rs+.85*tide)*cos(a)+.87*sin(.09*t+ph),x+rx*sin(a)+.22*tide,
   h+drift*sin(2*ph+t*f*2.7)+.062*sin(t*.78+ph))
 }
}
// Use long side passes linked by higher crossings. Independent currents
// vary the timing, radius and depth without discontinuities on pause/seek.
const currentPhase=Math.random()*tau
function cruise(center,reach,rate,phase,seed,garden=false){
 return t=>{
  const pulse=rate*t+.24*sin(.061*t+seed)
  const flow=eased(0,19,t)*sin(.052*t+currentPhase+seed)
  const a=phase+pulse+.13*sin(.123*t+seed)+.27*flow
  const side=-sin(a),along=cos(a)
  const arc=center+(reach+1.23*flow)*along+1.34*sin(.054*t+seed)+.29*sin(.11*t+seed*.73)+1.68*flow
  const width=5.56+.53*sin(.109*t+2.3*seed)+.23*cos(.041*t+seed)
  let x=width*side*(1.36-.38*side*side)
  // Weave during a side pass. Fade at the end of the oval so the
  // crossing always carries forward speed through the turn.
  const weave=eased(.42,.92,abs(side))
  const bend=sin(4.65*a+.41*sin(2*a+seed)+seed)
  x+=weave*.88*bend
  // The ruined columns stand just behind the first exterior lane.
  const entrance=abs(R*Math.atan2(sin((arc-4)/R),cos((arc-4)/R)))
  const ruins=eased(20,11,entrance)
  x*=1-.105*ruins*eased(0,2,-x)
  // Ease through the whole turn so depth and forward motion change together.
  const open=side*side*(1.55-.55*side*side)
  const surface=5.49+.18*cos(t*.16+seed)
  const drift=.32*sin(.118*t+seed)+.19*cos(.069*t+2*seed)
  const shelf=x<0?2.91+drift+.18*flow:4.39+.68*drift
  let y=lerp(surface,shelf,open)
  // Stay high above the near reef at either end of the entrance gallery.
  if(x<0)y+=open*eased(10,20,entrance)*eased(32,20,entrance)*1.29
  y+=weave*.23*sin(3.1*a+seed)
  if(garden){
   // Lift the wing tips over the crown before the turn, then give
   // the whole disc room between the outer rail and reef.
   y+=.58*eased(6.45,1,abs(x))
   x-=1.17*eased(0,-3.56,x)
  }
  return loc(arc,x,y)
 }
}
const whites=[
 sharkRoute(-3.75,4.64,1,-.202,0,currentPhase,true),
 sharkRoute(77.43,4.15,1,-.202+tau/3,2.97,currentPhase,true),
 sharkRoute(152.8,3.79,1,-.202+2*tau/3,5.36,currentPhase,true)
]
swimmer(whiteShark,4.64,whites[0],-.025,'white')
const gardenRay=cruise(15.2,9.8,.085,3.42,2,true)
const rayLeader=swimmer(ray,1.04,gardenRay,.06,'ray')
// A smaller companion shares the turn, passing just above the leader.
const rayCompanion=swimmer(ray,.72,time=>{
 const p=gardenRay(time-2.75)
 p.y+=1.58+.14*sin(time*.47)-.24*eased(5,6,p.y)
 return p
},-.052)
const gardenPair=[rayLeader.o,rayCompanion.o]
for(const [station,size,height,rate,phase] of [
 [47,.87,4.72,.103,1.46],[119,.96,3.95,-.118,.25],
 [224,.78,4.16,.131,3.75],[290,.92,4.38,-.113,2.24]
]){
 swimmer(ray,size,orbit(station,-7.52,height,2.47,7.86,rate,phase,.61),.042*cos(phase))
}
swimmer(hammer,4.14,sharkRoute(57,4.14,.094,2.42,4.2,currentPhase),.04,'hammer')
swimmer(blacktip,1.7,sharkRoute(272,1.7,-.117,1.83,2.74,currentPhase),-.04,'tip')
swimmer(ray,.82,cruise(185,7.41,.096,3.6,5),.02)
swimmer(mola,1.65,orbit(31,-6.22,2.96,1.26,6.32,.073,1.48,1.06),.022,'mola')
const passes=largeRoutes()
const whaleMother=swimmer(whale,16.6,passes.whale,-.098,'whale')
const humpbackCalf=swimmer(whale,6.2,passes.calf,-.036)
const blueGiant=swimmer(blueWhale,28.4,passes.blue,.055,'blue')
swimmer(orca,7.6,passes.orcas[0],-.11,'orca')
swimmer(orca,6.55,passes.orcas[1],.035)
swimmer(orca,4.75,passes.orcas[2],-.058)
const giantShark=swimmer(mega,16,passes.mega,-.032,'mega')
swimmer(liv,20,passes.liv,-.049,'liv')
swimmer(ribbon,6.15,orbit(207,-7.61,2.02,2.55,9.16,.072,-.49,.78),.057,'oar')
// One steady phase per animal. The derivative remains positive even in
// a hover, so reversing direction always takes a rounded path.
function reefCircuit(home,side,height,phase,slow=false){
 const length=slow?1.34:1.78+.42*cos(phase)
 const width=slow?.57:.73+.09*sin(phase)
 const rate=(slow?.192:.29)*(1+.13*sin(phase*5))
 const gap=slow?3.94:4.19
 return (time,out)=>{
  time=swimTime(time,phase,slow?'shelter':'graze')
  const beat=rate*time+phase
  const stroke=2*beat+phase*.87
  const a=beat+.369*sin(stroke)+.056*sin(2*stroke)+.06*sin(beat*.79+phase)
  const s=home+length*sin(a)+.18*sin(a*.71+phase)
  const x=side*(gap+width*sin(2*a+.18)+.11*cos(a+phase))
  const y=height+.32*cos(a+.31)+.16*sin(2*a+phase)+.036*sin(1.27*time+phase)
  return skirtTurtles(loc(s,x,passWreck(wrap(s),x,y),out),height)
 }
}
const swelling=pufferSkin(puffer[0])
const featuredReef=new Map()
const pufferPane=pufferWindow(loc)
let playFish
for(let i=0;i<11;i++){
 const route=i===0?pufferPane.route:i===2?pufferRoute:reefCircuit(4.8+C*i/11,i%2?-1:1,1.68+sin(2*i)*.54,2.46*i+1.57,true)
 const length=range(.28,.435)
 // Keep both nudges aligned with the beak when new animals alter the seed.
 const info=swimmer(puffer,i===2?.38587:length,route,.015,i?'':'puff')
 if(!i)featuredReef.set('puff',{...pufferPane,info})
 if(i===2){
  playFish=info
  info.o.geometry=swelling.geometry
 }
}
function shoal(id,count,side,s0,h,gap,speed,len,spread=1,neighbour){
 const slots=count
 if(id===3)count=Math.ceil(count*.26)
 if(id===2)count=Math.ceil(count*.8)
 let common=rnd()*6
 const clock=shoalClock(common,id===2||id===3?'glide':'school')
 for(let i=0;i<count;i++){
 let ph=i*2.39996+common,a=sqrt(i/count),dl=range(-.34,.34)
 let z=spread*(.9*cos(ph)*a+dl),y=spread*(.77*sin(ph)*a+.48*dl),ds=spread*(i/count-.5)*5.3
 let size=len*range(.69,1.08)
 // Alternate ranks so the passing snapper still span the full lane.
 // Their neighbours stay by the reef and do not follow the same clock.
 if(neighbour!=null&&i%2){
  const home=s0+.6*ds
  const level=max(.55,floorY(home)+1.79+.38*y)
  const length=reefSpecies[neighbour].size*(1.03+.15*cos(ph))
  const route=reefCircuit(home,side,level,ph,true)
  swimmer(school[neighbour],length,route,.06*sin(ph),'',{home,speed:0,reuse:true})
  continue
 }
 const feature=reefSpecies[id]
 if(!i&&!featuredReef.has(feature.id)){
  const pane=reefPortrait(id,loc)
  const info=swimmer(school[id],feature.size,pane.route,.025*sin(ph),feature.id,{home:pane.station,speed:0})
  featuredReef.set(feature.id,{...pane,info})
  continue
 }
 if((id===0||id===1||id===4||id===5)&&i%4!==3){
  const home=s0+ds*.58
  swimmer(school[id],size,reefCircuit(home,side,clamp(1.35,3.58,h+y),ph),.06*sin(ph),'',{home,speed:0,reuse:true})
  continue
 }
 swimmer(school[id],size,(t,out)=>{
 t=clock(t)
 let local=t*.47+ph
 let s=s0+ds+speed*t+.41*sin(.43*t+common)+.113*sin(.96*t+ph)
 let curve=t*.215+s*.25
 let x=side*(gap+z+.56*sin(curve)+.16*sin(local))
 let a=R*Math.atan2(sin((s-6)/R),cos((s-6)/R));if(x<0)x=lerp(x,max(x,-4.82),clamp(0,1,(14-abs(a))*.25))
 // Leave a clear sightline through the foreground shoals at the ancient sea windows.
 let arc=(s%C+C)%C
 let lane=x<0?max(bell((arc-64)/6),bell((arc-halls[0])/10),bell((arc-halls[1])/9)):0
 let waterline=h+y+lane*(h+y>3.15?1.39:-1.47)
 if(x<0)waterline+=max(bell((arc-75)/5),bell((min(arc,C-arc))/7))*(h+y>2.3?1.12:-1.24)
 const depth=max(.64,waterline)+.31*sin(curve*1.46+common)+.156*sin(.88*local)+.038*sin(1.84*t+ph)
 return skirtTurtles(loc(s,x,passWreck(arc,x,depth),out),h+y)
 },.06*sin(ph),'',{home:s0+ds,speed,clock,reuse:true})
 }
 // Keep the random stream for subsequent reefs and routes unchanged.
 for(let i=count;i<slots;i++){rnd();rnd()}
}
shoal(2,33,-1,9.2,3.15,5.66,-.68,.526,1.24)
shoal(0,7,-1,5.41,1.89,4.35,.43,.476,.95)
shoal(1,6,1,8.5,2.55,4.22,-.46,.475,.89)
shoal(3,42,1,14.3,4.37,6.1,-.83,.54,1.76)
shoal(4,7,1,3.98,1.53,4.52,.32,.325,.71)
shoal(5,7,-1,14,1.58,4.13,-.37,.46,.74)
// Copperbands, flame angels, tangs and butterflies take turns along
// the sheltered edge of what used to be 16-fish snapper ribbons.
const reefNeighbours=['copperband','flame','blue-tang','butterfly','flame','copperband']
 .map(id=>reefSpecies.findIndex(species=>species.id===id))
let reefBank=0
for(let j=0;j<85;j++){
 let id=pick([0,1,2,2,3,3,4,5]),fast=id===3||id===2
 const neighbour=id===2?reefNeighbours[reefBank++%reefNeighbours.length]:undefined
 shoal(id,fast?19:7,j%2?-1:1,19+j*3.38,fast?range(2.74,5.58):range(1.18,3.05),fast?range(5.48,8.65):4.18,pick([-1,1])*range(.43,.79),fast?range(.39,.79):range(.28,.5),fast?1.53:.81,neighbour)
}


// Reef shelves, branching staghorn colonies, plating corals and fans
await welcome.stage(4,'산호가 자라는 바위 지형을 만들고 있어요')
const reefCurrent=`
 float surge(vec3 world){
  return .71*sin(.79*t+.68*world.z-.36*world.x)+.29*sin(1.29*t+.96*world.x+world.y);
 }
`
const reefMat=material(`
 vec2 uv=P.xz+P.y*vec2(.36,.75);
 vec2 uvB=vec2(P.x+P.z*.54,P.y);
 float a=fb(uv*2.3)+.42*fb(uvB*4.4);
 float b=fb(uvB*18.+a*3.8);
 float c=texture(randomMap,uv*.36).r;
 vec2 faces=P.xz+vec2(P.y*.52,P.y*.83);
 // Project the pores on two planes. A single oblique projection smears
 // into long stripes on near-parallel facets and changes with the view.
 vec3 stone=surfaceScan(vec2(0.,1.),P*vec3(.62,.79,.71)+a*.027,norm);
 vec3 film=surfaceScan(vec2(1.),P*vec3(.82,.68,.81)+.023*b,norm);
 float pores=valueOf(stone);
 float ridge=abs(n(uvB*8.+faces*3.+b)-.48);
 float bed=sin(11.32*P.y+1.27*P.x-1.84*P.z+3.1*a+1.33*pores);
 float seam=smoothstep(.65,1.,bed)*smoothstep(.29,.73,a);
 vec3 nn=microNormal(P,norm,.0021*b+.019*pores+.003*ridge-.008*seam);
 float y=sat(nn.y);
 float oc=.56+.44*smoothstep(-2.2,2.1,P.y);
 float passing=passingShade(P);
 float l=caustic(P,1.8)*(1.-.91*passing);
 float k=sat(dot(nn,sun));
 float moss=smoothstep(.65,1.07,a+.24*y);
 float living=step(1.5,abs(U.x))+step(U.x,-.5);
 vec3 mineral=B*(.52+1.38*stone)+.117*stone;
 float crust=smoothstep(.56,.8,.51*pores+.32*a+.24*b);
 mineral=mix(mineral,stone*vec3(.75,.514,.57),.47*crust);
 vec3 albedo=mix(mineral,B*(.44+1.19*film)*vec3(.94,1.09,.87),moss*.64)*(1.-.33*seam);
 albedo=mix(albedo,B*(.8+.39*b),living);
 float shade=(.48+.35*y+.48*k)*(.54+.32*a+.38*b+.14*(c-.5));
 col=albedo*shade*oc*vec3(.98,1.,1.085)*(.63+.51*b+.27*pores);
 col+=albedo*(.12+.61*k)*min(l,1.5)*oc;
 col+=vec3(.031,.073,.091)*pow(sat(1.+dot(nn,rd)),2.)*(.31+.69*y);
 col+=living*albedo*vec3(.31,.238,.196)*(.57+.47*sat(dot(-nn,sun)));
 if(U.x>2.5){
  // Growth bands recede into the darker spaces between plates.
  float grain=n(uvB*224.+uv*157.);
  float lip=smoothstep(.965,1.,U.y);
  float grooves=cos(91.*U.y+3.4*a+1.4*grain);
  float occlusion=smoothstep(.16,1.,U.y);
  col*=vec3(.95,.91,.86)*(.55+.31*occlusion+.147*grain+.06*grooves);
  col+=lip*vec3(.116,.095,.069)*(.57+.67*grain);
  col+=vec3(.092,.082,.067)*smoothstep(.62,.89,grain)*occlusion;
 }
 col=bounceLight(col,nn,rd)*(1.-.32*passing);
 col=mix(mist(col,rd,d),water(rd),smoothstep(17.,25.,d))+rays(rd,d);
`,`
 if(uv.x<-.5){
  // The root stays planted. Every branch sharing a joint receives the
  // same displacement. Rocks and calcified shelves never sway.
  float reach=uv.y;
  vec3 world=(modelMatrix*vec4(p,1.)).xyz;
  float flow=surge(world);
  vec3 current=vec3(.047*flow,0.,.024*flow+.012*sin(t+world.x));
  vec3 local=current*mat3(modelMatrix);
  p+=reach*reach*local;
  norm.y-=2.*reach*dot(norm,local);
 }
`,{side:T.FrontSide}, {},marineGLSL,reefCurrent)
const reefParts=[],reefWindows=[],seabed=new Seabed(-4.6,R)
let makeRock=rockBuilder()
function rock(p,w,h,z,color,detail=3){
 reefParts.push(makeRock(p,w,h,z,color,detail,range(0,50),range(-.36,.36)))
}
function branchMesh(p,size,baseColor,fan){
 reefParts.push(antler(p,size,baseColor,fan,range))
}
function shelf(p,r,col,root){
 const geo=foliose(grid,p,r,rnd()*tau)
 reefParts.push(paint(geo,(x,y,z,i)=>{
  const lip=geo.attributes.uv.getY(i)
  return mul(col,(i>=180?.57:.84)+.23*lip)
 }),plateAnchor(root,p,r,col))
}
// One outcrop per batch, shared by the rotated copies. Keep the indexed
// coral fans and shelves intact for rendering and for the height field.
function ensureIndex(part){
 if(part.index)return part
 const count=part.attributes.position.count
 const index=count>65535?new Uint32Array(count):new Uint16Array(count)
 for(let k=0;k<count;k++)index[k]=k
 return part.setIndex(new T.BufferAttribute(index,1))
}
function mergeReef(){
 for(const part of reefParts)ensureIndex(part)
 const geo=mergeGeometries(reefParts)
 reefParts.length=0
 return geo
}
function reefPatch(j,side,ridge=false){
 const geo=mergeReef().translate(-R,0,0)
 // Open a sightline through the inner reef where the long animals pass.
 // Scale the high outcrops and their attached corals together, before
 // rasterizing the terrain used by swimming and the camera.
 if(side>0){
  const pos=geo.attributes.position
  const factor=ridge?.37:.70
  for(let i=0;i<pos.count;i++)pos.setY(i,pos.getY(i)*factor-(ridge?.46:.15))
 }
 let deepGeo
 for(let copy=0;copy<8;copy++){
  const s=C*(j+7*copy+.5)/56
  // Leave a deep channel beyond the foreground reef for the long flukes.
  const channel=side>0&&(abs(s-64)<22||ridge&&(abs(s-halls[0])<37||abs(s-halls[1])<51))
  const deep=channel||(side<0&&((s>48&&s<282)||(!ridge&&s>C-16)))||Math.abs(s-halls[0])<24||Math.abs(s-halls[1])<26
  if(deep&&!deepGeo){
   // Only vertex heights differ. Share immutable indices, normals, tints
   // and UVs between the deep channel and the shallow reef.
   deepGeo=new T.BufferGeometry().setIndex(geo.index)
   for(const [key,attribute] of Object.entries(geo.attributes)){
    deepGeo.setAttribute(key,key==='position'?attribute.clone():attribute)
   }
   const pos=deepGeo.attributes.position
   for(let k=0;k<pos.count;k++)pos.setY(k,pos.getY(k)*.4-1.78)
  }
  if(side<0&&hideReef(s))continue
  const batch=mesh(deep?deepGeo:geo,reefMat)
  batch.position.x=R;batch.rotation.y=-copy*PI/4
  batch.position.y=Math.min(0,floorY(s))*.95
  seabed.add(batch)
  const center=loc(s,0,0)
  if(!batch.geometry.boundingBox)batch.geometry.computeBoundingBox()
  const bounds=batch.geometry.boundingBox.clone().applyMatrix4(batch.matrix)
  batch.frustumCulled=false // tighter world bounds are checked after camera tracking
  reefWindows.push({batch,center,bounds})
 }
}
const algae=[[.25,.347,.305],[.205,.331,.29],[.27,.28,.29],[.186,.24,.24],[.322,.304,.227]]
const coralColors=[[.95,.321,.145],[.901,.54,.169],[.8,.26,.292],[.81,.686,.392],[.34,.66,.398],[.62,.3,.47]]
for(let j=0;j<7;j++){
 let start=C*j/56
 for(let side of [-1,1]){
 if(side<0 && (j<=2||j===6))continue
 for(let i=0;i<4;i++){
 let s=start+i*1.5,ht=range(2.8,5.4)
 rock(loc(s,side*range(13.2,16.2),-.9),range(2.8,4.1),ht,3.71,pick(algae),4)
 }
 reefPatch(j,side,true)
 for(let i=0;i<5;i++){
 let s=start+range(0,C/56),x=range(5.66,9.55),h=range(-.43,2.16)+.87*sin(s*.65+side),w=min(x-3.48,range(1.24,2.18))
 if(j===1&&i===0){x=6.95;h=2.32;w=2.03}
 let p=loc(s,x*side,(h-3.8)*.5)
 rock(p,w,(h+3.8)*.5,w*.87,pick(algae),5)
 for(let k=0;k<5;k++){
 let xx=range(-.68,.68),zz=range(-.69,.69),size=range(.42,1.17),y=h-.1-(xx*xx+zz*zz)*1.17
 let a=p.clone().add(v(w*xx,0,w*zz));a.y=y-.24
 const stone=pick(algae)
 rock(a,size,.71*size,size*.87,stone,3)
 // Tie outlying caps into the parent outcrop without moving the
 // deterministic branches and shelves above them.
 if(xx*xx+zz*zz>.26){
  const saved=seed,foot=a.clone().lerp(p,.19)
  const rise=(a.y-p.y)*.64
  foot.y=a.y-rise+.14*size
  rock(foot,size*.77,rise+.22*size,size*.73,stone,1)
  seed=saved
 }
 a.y+=.45*size
 if(k%3===0){
 let col=pick(coralColors)
 const foot=a.clone().setY(a.y-.235*size)
 for(let q=0;q<range(4,10);q++)shelf(a.clone().add(v(range(-.35,.35),q*.055,range(-.35,.35))),range(.19,.54)*size,col,foot)
 }else if(k<3)branchMesh(a,range(.69,1.32),pick(coralColors),rnd()<.5)
 }
 reefPatch(j,side)
 }
 for(let i=0;i<18;i++){
 let p=loc(start+range(0,6),side*range(3.5,5.2),range(-2.62,-1.51))
 rock(p,.678,range(.4,.84),.61,pick(algae),2)
 }
 reefPatch(j,side)
 }
}



await welcome.stage(7,'바닷속 유적을 만들고 있어요')
const relief={courtMask:{value:null},courtCenter:{value:courtCenter},courtProjection:{value:courtProjection}}
const sandMat=material(sandBody+bottomShade,'',{},relief,sandGLSL+courtShadowGLSL+bottomContactGLSL)
const bottom=seaFloor(grid,loc)
const bed=mesh(paint(bottom),sandMat)
bed.renderOrder=1
const relic=material(stoneGLSL,armillaryMotion,{defines:{ARMILLARY:1}},relief,marineGLSL+courtShadowGLSL)
const blocks=[],shafts=[],pillars=[],limestone=[.515,.566,.552]
function plinth(g,x,y,z,c=limestone,twist=0){
 paint(ensureIndex(g),c)
 blocks.push(g.rotateY(twist).translate(x,y,z))
}
function slab(x,y,z,w,h,dep,angle=0){
 plinth(ashlar(w,h,dep,x,y,z),x,y,z,mul(limestone,range(.77,1.13)),angle)
}
function pillar(x,z,h,r){
 slab(x,-1.21,z,r*3.24,.5,r*3.24,.04)
 const count=Math.ceil(h/.91)
 let y=-1,course=-4
 for(let [a,b,k] of [[1.46,1.45,.19],[1.39,1.17,.14],[1.17,1.08,.24],[1.21,1.21,.076]]){
 plinth(drum(r*a,r*b,k,x,z,course++,count),x,y+k/2,z);y+=k
 }
 const start=blocks.length
 pillars.push({x,z,y,h,r})
 for(let i=0;i<count;i++){
 let ht=h/count
 plinth(drum(r*(1-.075*i/count),r*(.997-.075*(i+1)/count),ht,x,z,i,count,h<=3.5),x,y+ht*.5,z,mul(limestone,range(.83,1.16)));y+=ht
 }
 if(h>3.5){
 for(let [a,b,k] of [[1.05,1.05,.102],[1.025,1.36,.27],[1.38,1.38,.14]]){
 plinth(drum(r*a,r*b,k,x,z,count+course++,count),x,y+k*.5,z);y+=k
 }
 slab(x,y+.11,z,2.86*r,.22,2.86*r)
 }
 shafts.push(...blocks.splice(start))
 if(h>3.5&&z> -16)shafts.push(...pillarCoral(grid,x,z,h,r))
}
for(let i=0;i<9;i++){
 let h=(i+1)*.186
 slab(.29,h*.5-1.43,-5.67-i*.473,3.42,h,.476)
 for(let k of [-1,1])slab(.29+1.934*k,.5*h-1.29,-5.64-i*.47,.45,h+.26,.49,.024*sin(i))
}
slab(.31,-.609,-11,6.74,1.69,3.24)
for(let [x,z,h,r] of [[-5.83,-7.81,6.6,.51],[-3.9,-11.3,4.72,.496],[4.3,-9.6,5.95,.54],[6.86,-6.6,2.81,.43],[-2.67,-6.61,1.79,.41],[2.91,-6.45,1.33,.38],[7.49,-13,6.76,.49],[-7.56,-14.8,7.6,.54]])pillar(x,z,h,r)
for(let i=0;i<10;i++)pillar(-14+i*3.17,-17.8+sin(1.8*i),range(2.7,7.6),range(.37,.65))
for(let i=0;i<3;i++)plinth(new T.CylinderGeometry(1.12-i*.24,1.31-i*.24,.211,32),.34,.31+.21*i,-10.6)
armillary(plinth)
const skyDial={model:'armillary',length:2.96}
const tridacna=[{model:'clam',length:.735,id:'clam-close'},{model:'clam',length:.526,id:'clam-green'}]
for(let i=0;i<145;i++){
 let x=range(2.79,11.9)*pick([-1,1]),z=range(-14.32,-3.97),size=rnd()**2
 let g=new T.DodecahedronGeometry(.11+.73*size,1).scale(1,.42+rnd()*.29,1).rotateZ(range(-.39,.39))
 plinth(g,x,-1.42+size*.18,z,limestone,rnd()*6)
}
// Small sessile colonies along the broken steps
for(let j=0;j<48;j++){
 let x=pick([-1,1])*range(2.68,7.9),z=range(-10.5,-4.08)
 let c=pick(coralColors),p=v(x,-1.36,z)
 if(j%2)branchMesh(p,range(.43,1.02),c,true)
 else for(let k=0;k<5;k++)shelf(p.clone().add(v(range(-.22,.22),range(.07,.46),range(-.18,.18))),range(.17,.37),c,p)
}
for(let j=0;j<9;j++) {
 let p=v(.29+(j%2?1:-1)*1.97,(j+1)*.186-1.21,-5.66-.47*j)
 if(j%3===2)branchMesh(p,.37,pick(coralColors),true)
 else for(let k=0;k<3;k++)shelf(p.clone().add(v(.07*k,.048*k,.06*k)),.18,pick(coralColors),p.clone().setY(p.y-.093))
}
// The shafts are separate from the height field. Swim between the pillars
// instead of climbing all the way to the capital when passing their bases.
const ruins=ruinBatches(blocks,shafts,reefParts.map(ensureIndex),mesh,relic,seabed)
reefParts.length=0
const court=courtLight(ruins,renderer)
relief.courtMask.value=court.target.texture
const reefDetail=reefIndices(reefWindows.concat(ruins.map(batch=>({batch,bounds:new T.Box3().setFromObject(batch)}))))
const cullReef=reefCulling(reefWindows)
const cullScenery=sceneryCulling(scene.children.filter(o=>o.material===relic||o.material===hard||o.material===glass),sky.geometry.parameters.radius,glass,hard)
blocks.length=shafts.length=0
let octopusPerch
for(const {x,z,y,h,r} of pillars){
 const p=v(x,y,z).applyMatrix4(ruins[0].matrix)
 seabed.column(p.x,p.z,y,y+h,r+.05)
 if(x===6.86){
  octopusPerch=p.clone().setY(y+h)
  seabed.column(p.x,p.z,y+h-.26,y+h+.03,.78)
 }
 if(h>3.5)seabed.column(p.x,p.z,y+h,y+h+.732,r*2.03)
}
// Build a rocky ledge around the fixed eel. Keep its opening unobstructed
// and the same random sequence for all of the established shoals.
const morayHome=first+4.5*step+.45
{
 const den=(ds,x,h)=>loc(morayHome+ds,x,h)
 const k=kit({grid,mesh,material,seabed},null,79183)
 const batch=cleaningLedge({k,material,den})
 batch.geometry.computeBoundingBox()
 reefWindows.push({batch,center:den(0,5,1.5),bounds:batch.geometry.boundingBox.clone()})
}
const patches=[first+.5*step,19.7,52.2,68.7,88.6,112.9,151.4,194,235,276,301,.83,33,135,258]
// Reserve the ledges as solid rock, but leave the swaying tentacles
// permeable. A height-field cell would push the residents above the tips.
const nests=patches.map((home,i)=>{
 const side=i%2?-1:1
 const center=loc(home,side*(3.32+expansion(home)),floorY(home)+1.403)
 const oldSeed=seed
 const {x,y,z}=center
 const h=(y+4.66)*.5
 if(i===0){
  const k=kit({mesh,material,grid},null,4288)
  const garden=coralGarden({k,material,center,side})
  seabed.add(garden)
  garden.geometry.computeBoundingBox()
  reefWindows.push({batch:garden,center,bounds:garden.geometry.boundingBox.clone()})
  rnd();rnd() // Keep the upper ledge unchanged.
 }else rock(v(x,y-h-.14,z),.424,h,.415,algae[i%5],4)
 if(i===0){
  // Keep a narrow core under the host. The side colonies overlap
  // it at their roots, leaving the fronts of the shells unobscured.
  const tangent=v(sin(home/R),0,-cos(home/R)),out=v(-cos(home/R),0,-sin(home/R))
  const collar=(dx,dy,dz)=>center.clone().addScaledVector(tangent,dx).addScaledVector(out,dz).add(v(0,dy,0))
  rock(collar(0,-.254,-.019),.312,.232,.243,algae[4],4)
  for(let j=0;j<5;j++){
   const along=(j-2)*.127,lift=-.274+.053*sin(j*3.95)
   rock(collar(along,lift,.077),.132,.082,.101,algae[(j+3)%5],3)
  }
 }else{
 rock(v(x,y-.24,z),.48,.30,.476,algae[(i+2)%5],4)
 for(let j=0;j<8;j++){
  const a=j*2.4,r=.29+.047*sin(j*2.17)
  shelf(v(x+r*cos(a),y-.197-.22*(j%3),z+r*sin(a)),.13+.048*sin(j),coralColors[(i+j)%6],v(x,y-.44,z))
 }
 }
 rock(v(x,y-.062,z),i?.338:.278,.084,i?.34:.268,algae[(i+1)%5],3)
 if(!i){
  // Leave a low irregular lip beneath the host's oral disc.
  for(let j=0;j<12;j++){
   const angle=j*2.4
   const a=v(x+.27*sin(angle),y-.15-.053*cos(angle*3),z+.25*cos(angle))
   rock(a,.107+.029*sin(7*angle),.077,.132,algae[(j+2)%5],2)
  }
 }
 const ledge=mesh(mergeReef(),reefMat)
 seed=oldSeed
 // Collision columns have hemispherical caps. Keep their summit at the root.
 seabed.column(x,z,Math.min(y-1,-3),y-.455,.48)
 return {center,side,ledge}
})
makeRock=null
await welcome.stage(6,'난파선과 산호 정원을 준비하고 있어요')
const bubbleScale={value:1}
let canyonWake
const wreckResidents=new Map()
const dens=landscapes({mesh,material,grid,seabed,anim,camera,residents:wreckResidents,scale:bubbleScale,onGlow:g=>canyonWake=g})
const cullRavine=ravineView(scene.children)
const intertidal=reefWindow({grid,mesh,material,seabed,loc})
{
 const garden=emperorGarden(material,loc)
 scene.add(garden.batch)
 seabed.add(garden.batch)
 reefWindows.push(garden)
}
const mandarin=mandarinWindow({scene,material,loc})
seabed.add(mandarin.batch)
reefWindows.push(mandarin)
anim.push(time=>mandarin.update(time,camera,watch))
const burrow=burrowWindow({scene,material,loc})
seabed.add(burrow.batch)
anim.push(time=>burrow.update(time,camera,watch))
seabed.add(bed)
const cullFloor=seafloorView(bed,mesh,sky.geometry.parameters.radius)
const field=floorField(seabed)
sandMat.uniforms.seabedMask={value:field.tex}
sandMat.uniforms.seabedUV={value:field.uv}
reserveAnnex(seabed)
seabed.bake()


await welcome.stage(5,'물고기 떼의 움직임을 준비하고 있어요')
const dustGeo=new T.BufferGeometry(),dust=[]
for(let i=0;i<26400;i++){
 let a=range(0,C),y=range(-2.3,8.8),x=range(-15,15)
 if(abs(x)<3 && y<4.2)continue
 const p=loc(a,x,y)
 if(x<0&&abs(distance(a,entrance))<13&&p.y<seabed.at(p.x,p.z)+.18)continue
 dust.push(...p)
}
dustGeo.setAttribute('position',new T.Float32BufferAttribute(dust,3))
const motes=new T.Points(dustGeo,new T.ShaderMaterial({
 uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`uniform float t;
 uniform vec2 mood;
 ${waterShadow}
 ${reefCurrent}
 varying float light;
 void main(){
 float drift=surge(position);
 vec3 p=position+.095*sin(t*.42+position.zyx)+vec3(.147,0.,.082)*drift;
 vec4 q=modelViewMatrix*vec4(p,1.);
 float k=fract(48.31*position.x);
 gl_PointSize=clamp((6.+19.*k*k)/-q.z,1.,4.5);
 gl_Position=projectionMatrix*q;
 light=(.06+.44*pow(k,4.))*(1.-smoothstep(3.,19.,-q.z))*(.57+.43*sin(t*1.6+p.y*11.));
 light*=1.-.75*passingShade(p);
 }`,fragmentShader:`varying float light;
 void main(){float f=1.-smoothstep(.04,.51,length(gl_PointCoord-.5));
 gl_FragColor=vec4(.74,.96,1.,light*f);}`
}))
scene.add(motes)
// Irregular packets leak from cracks in the reef. Each packet shares a
// current, while its bubbles sort by size and disperse as they rise.
function reefBubbles(){
 const positions=[],traits=[],phases=[]
 const previousSeed=seed
 for(const [s,side] of [[4,-1],[11,1],[20,-1],[33,1],[53,1],[68,-1],[79,1],
   [89,1],[109,1],[118,-1],[140,1],[158,1],[176,-1],[197,1],[215,-1],
   [226,1],[241,1],[268,-1],[277,1],[302,1]]){
  const p=loc(s,side*(range(5.3,7.35)+expansion(s)),0)
  p.y=clamp(-3.4,2.2,seabed.at(p.x,p.z)+.025)
  const current=range(0,tau),life=range(38,54),delay=range(0,life)
  for(let j=0;j<8;j++){
   const birth=delay+life*(j+range(0,.72))/8
   const count=Math.floor(range(3,9)),jet=range(.02,.14)
   for(let k=0;k<count;k++){
    const size=rnd()**2
    positions.push(...p)
    traits.push(size,range(0,tau),current,range(-.07,.07))
    phases.push(birth+k*jet,life)
   }
  }
 }
 seed=previousSeed
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('traits',new T.Float32BufferAttribute(traits,4))
 geo.setAttribute('phases',new T.Float32BufferAttribute(phases,2))
 const bubbles=new T.Points(geo,new T.ShaderMaterial({
  uniforms:{...uniforms,viewportScale:bubbleScale},transparent:true,depthWrite:false,
  vertexShader:`
  uniform float viewportScale;
  attribute vec4 traits;
  attribute vec2 phases;
  uniform float t;
  varying vec4 bubble;
  void main(){
   float age=mod(t-phases.x,phases.y);
   float size=traits.x,k=traits.y,flow=traits.z;
   float height=age*(.29+.17*size+traits.w);
   vec3 p=position;
   p.y+=height;
   if(p.y>8.72||distance(p,cameraPosition)>14.){
    gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;
   }
   float pulse=height*1.18+t*.29+flow;
   vec2 drift=vec2(sin(flow+.54),cos(flow))*.087*height;
   drift+=vec2(sin(pulse),cos(pulse*.74))*.18;
   drift+=vec2(cos(k+.14*t),sin(k+.09*t))*(.048+.061*height);
   float flutter=age*(3.3+size)+k;
   drift+=vec2(sin(flutter),cos(.83*flutter))*.039;
   p.xz+=drift*smoothstep(0.,.87,height);
   vec4 view=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*view;
   float d=length(view.xyz);
   float px=(7.9+19.7*size)*(1.+height*.021)/d;
   gl_PointSize=clamp(px*projectionMatrix[1][1]*.76,1.6,10.5)*viewportScale;
   float fade=smoothstep(.01,.38,height)*(1.-smoothstep(8.1,8.7,p.y));
   fade*=smoothstep(0.,2.,phases.y-age)*(1.-smoothstep(5.,13.,d))*smoothstep(.45,1.7,px);
   bubble=vec4(fade,.59+.34*sin(flutter*.7),.12*size+.044*cos(flutter),sin(pulse+k));
  }`,
  fragmentShader:`
  varying vec4 bubble;
  void main(){
   vec2 uv=2.*gl_PointCoord-1.;
   uv.y=uv.y*(1.+bubble.z)+uv.x*bubble.w*.13;
   float r=length(uv);
   float edge=1.-smoothstep(.67,.99,r);
   float gleam=exp(-6.3*dot(uv+vec2(.27,.45),uv+vec2(.27,.45)));
   float reflected=smoothstep(.3,.76,r)*max(0.,.86*uv.y+.38*uv.x);
   float shine=(gleam+.61*reflected)*bubble.y;
   // A narrow patch of dark refracted water under the highlight.
   float shadow=smoothstep(.31,.85,r)*max(0.,.72*uv.x-.62*uv.y);
   vec3 tint=mix(vec3(.016,.192,.245),vec3(.85,.99,1.),smoothstep(.01,.19,shine));
   gl_FragColor=vec4(tint,bubble.x*edge*(.113+.79*shine+.21*shadow));
  }`
 }))
 bubbles.frustumCulled=false
 scene.add(bubbles)
}
reefBubbles()

// The atlas is measured in pixels. The shell, neck and flippers each
// have their own curved section and their own ventral material.
function greenTurtle(){
 const parts=[]
 function section(id,profile,shape,steps=46){
  const sample=spline(profile),uv=[],data=[]
  const geo=grid(steps,id===1?128:id===2?80:48,(u,vv)=>{
   const a=tau*vv,up=cos(a),side=sin(a)
   let [x,y,z,tx=x,tz=z,detail=u]=shape(sample(u),up,side,u)
   uv.push(tx/1254,(627+tz)/1254)
   data.push(id,up,detail)
   return v((x-614)/1220,y/1220,z/1220)
  })
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('tint',new T.Float32BufferAttribute(data,3))
  parts.push(geo)
 }
 // Trace the sutures on each half of the photographed shell in atlas space.
 // Distance to the nearest seam controls plate height, not just shading.
 const sutures=[
 [[175,626],[191,573],[222,509],[267,471],[289,433],[362,380],[443,360],[505,339],[550,335],[631,342],[656,356],[708,356],[799,414],[839,474],[865,493],[892,546],[901,614]],
 [[175,626],[190,686],[221,744],[262,785],[289,822],[377,878],[445,901],[541,929],[627,922],[666,905],[712,899],[808,811],[842,753],[867,739],[896,684],[901,614]],
 [[191,573],[261,621],[198,692]],[[267,471],[304,510],[345,541],[310,584],[261,621],[262,642],[317,676],[345,707],[289,750],[262,785]],
 [[345,541],[376,559],[424,571],[411,610],[414,676],[374,688],[345,707]],
 [[443,360],[472,421],[497,504],[474,533],[424,571]],[[414,676],[475,709],[500,738],[474,839],[445,901]],
 [[497,504],[542,536],[606,556],[594,580],[602,641],[597,686],[545,711],[500,738]],
 [[656,356],[658,458],[676,509],[651,532],[606,556]],[[597,686],[648,705],[679,735],[668,811],[666,905]],
 [[676,509],[779,559],[839,474]],[[779,559],[795,613],[785,679],[842,753]],[[785,679],[679,735]]
 ].flatMap(line=>line.slice(1).map(([x,y],i)=>{
  let [a,b]=line[i],dx=x-a,dy=y-b
  return [a,b,dx,dy,1/(dx*dx+dy*dy)]
 }))
 function seamDistance(x,y){
  let best=8100
  for(const [a,b,dx,dy,inv] of sutures){
   const q=clamp(0,1,((x-a)*dx+(y-b)*dy)*inv)
   best=min(best,(x-a-q*dx)**2+(y-b-q*dy)**2)
  }
  return sqrt(best)
 }
 section(1,[[82,.1,.1],[111,48,14],[150,101,28],[236,184,61],[353,256,101],[451,296,125],[549,312,136],[660,302,134],[749,266,117],[818,213,98],[878,156,72],[916,96,48],[938,51,23],[947,.1,.1]],
 ({x,y:w,z:h},c,s,u)=>{
  const edge=pow(abs(s),18),scallop=1+edge*(.005*cos(u*71)+.0029*sin(u*103))
  const z=w*s*scallop*(c<0?1-.125*(1-exp(c*7)):1)
  const arch=c>0?h*pow(c,1.62):-h*(.54*pow(-c,.73)+.035*min(1,-c*12))
  const tx=527+(112+(x-82)*.94-527)*.966,tz=z*1.006
  const dist=c>0?seamDistance(tx,tz+627):90
  const plate=6.7*(1-exp(-dist*.041))-2.5*exp(-dist*dist/49)
  const keel=4*exp(-z*z/1760)*sin(PI*u)
  const y=arch+7-19*u+5*edge+2*cos(u*14)+1.8*cos(u*71)*edge+
     min(1,max(0,c)*3.5)*min(1,h/34)*(plate+keel+1.3*sin(x*.032+z*.029))
  return [x,y,z,tx,tz,dist]
 },155)
 // Head stations follow the outline of the side atlas from nape to beak.
 // The eyelid, orbit and nostrils are relief in the continuous head surface.
 const stations=[[-660,311,922,27],[-510,233,1064,95],[-350,293,1051,88],[-165,310,1037,72],[0,276,1064,76],[154,288,1044,84],[357,279,1028,90],[547,271,1026,93],[730,288,985,86],[842,304,965,78],[941,339,929,67],[1050,384,894,55],[1134,431,833,42],[1184,488,764,32],[1211,561,777,23],[1232,644,732,12],[1242,686,690,.2]]
 const width=spline(stations.map(([x,a,b,w])=>[x,w]))
 section(2,stations.map(([x,a,b])=>[x,a,b]),({x:tx,y:hi,z:lo},c,s,u)=>{
  const ty=lerp(lo,hi,.5+.5*c)
  const eyeR=Math.hypot((tx-840)/85,(ty-505-.27*(tx-840))/51)
  const nose=Math.hypot((tx-1168)/24,(ty-527)/30)
  const orbit=3.1*exp(-(((eyeR-1.17)*3)**2))-2.3*exp(-(((eyeR-1.69)*2.7)**2))+3.6*exp(-eyeR*eyeR)
  const folds=(1.6*sin(tx*.12+ty*.027)+1.2*sin(tx*.054+ty*.019))*clamp(0,1,(226-tx)/240)
  const w=width(u).y+folds+orbit-4.1*exp(-nose*nose)
  const x=983+tx*.214
  let y=(645-ty)*.217+folds*c+clamp(-27,15,(tx-430)*.034)
  const sampleX=tx<0?4+abs(159*sin(tx*.009)):tx
  return [x,y,w*s,sampleX,ty-627]
 },126)
 section(5,[[36,.1,.1],[89,13,11],[127,23,19],[174,32,26]],({x,y:w,z:h},c,s)=>[x,h*c-13,w*s,x+10,w*s*.74],15)
 // Broad shoulders taper into thin, curved hydrofoils.
 for(let sign of [-1,1]){
  for(let front of [true,false]){
   const profile=front?[[68,823,25],[121,833,64],[168,861,82],[213,884,83],[282,889,86],[362,866,94],[449,826,88],[531,777,66],[590,738,32],[608,727,.1]]:
   [[29,231,23],[51,195,59],[94,166,73],[142,147,90],[180,135,92],[222,108,72],[244,87,44],[250,82,.1]]
   section(front?3:4,profile,({x:span,y:mid,z:w},c,s,u)=>{
    let x=mid+s*w*(front?1.12:1)
    let z=span
    let y
    if(front){
     x+=36*sin(PI*u)-53*u*u
     z+=72*u*u
     const thick=w*(.69-.54*min(1,u*1.24))*(1+.25*s)
     y=-38+18*sin(u*4.1)-22*u+thick*c+(s*w)*(.3-.46*u)-6*s*s*min(1,w/18)
    }else{
     y=-24-24*u+w*c*(.52-.32*u)+s*min(15,w*.35)
     x+=43*(1-u)-12*sin(u*3)
    }
    return [x,y,z*sign,mid+s*w*.875,-span*.974]
   },52)
  }
 }
 const flapping=`
 float seed=length(modelMatrix[0].xyz)*21.;
 float cycle=t*(1.86+.093*cos(seed))+seed;
 float effort=.08+.92*smoothstep(-.79,.33,sin(cycle*.296+.8));
 float rudder=stroke.x;
 if(B.x>2.5&&B.x<4.5){
  float side=sign(p.z),q=B.z;
  float phase=cycle+.106*side+.18*sin(cycle*.51);
  if(B.x<3.5){
   // Shorten the inside stroke and keep its blade out as a brake.
   float inside=max(0.,side*rudder);
   effort*=1.-.38*inside;
   float w=smoothstep(.08,.52,q);
   float a=phase-.76*q*q;
   float twist=(-.10+.64*effort*cos(a-.42)-.26*inside)*w;
   float mid=.2+.06*sin(q*3.)-.155*q*q;
   mat2 blade=mat2(cos(twist),sin(twist),-sin(twist),cos(twist));
   p.xy=blade*(p.xy-vec2(mid,-.028))+vec2(mid,-.028);
   norm.xy=blade*norm.xy;
   // Starting at the tip, fold each span about the joint nearer the body.
   for(int j=3;j>=0;j--){
    float f=float(j)/4.;
    float joint=.094+.385*f;
    float lag=phase-1.26*f;
    float bend=j==0?-.19+effort*(.87*sin(lag)+.095*sin(2.*lag)):
      .061-effort*.26*cos(lag);
    float delta=side*bend*smoothstep(-.036,.04,abs(p.z)-joint);
    mat2 flap=mat2(cos(delta),-sin(delta),sin(delta),cos(delta));
    p.yz=flap*(p.yz-vec2(-.026,side*joint))+vec2(-.026,side*joint);
    norm.yz=flap*norm.yz;
   }
   float sweep=side*w*(.12+.24*effort*cos(a-.3)-.14*inside);
   mat2 sweepTurn=mat2(cos(sweep),sin(sweep),-sin(sweep),cos(sweep));
   p.xz=sweepTurn*(p.xz-vec2(.194,.09*side))+vec2(.194,.09*side);
   norm.xz=sweepTurn*norm.xz;
  }else{
   float trim=rudder*smoothstep(.075,.86,q)*.23;
   mat2 steer=mat2(cos(trim),sin(trim),-sin(trim),cos(trim));
   vec2 pivot=vec2(-.29,.107*side);
   p.xz=steer*(p.xz-pivot)+pivot;
   norm.xz=steer*norm.xz;
   p.y+=q*q*(.012*sin(.51*phase+side)+.01*sin(phase-.75)-.012*rudder*side);
   p.z+=q*.014*cos(.58*phase+side);
  }
 }else if(B.x>1.5&&p.x>.18){
  float w=smoothstep(.21,.477,p.x);
  p.y+=w*(.018+.009*sin(.32*cycle)-effort*.006*sin(cycle-.65));
  p.z+=w*(.012*sin(.46*cycle)+.016*rudder);
 }`
 return finishTurtle(parts,material,flapping,turtleMap.tex,headMap.tex)
}
const turtle=greenTurtle(),turtleCenters=[]
const grazeShell=turtleGrazers(turtle[0])
const visits=new GlassVisits(),visitorGaze=v()
turtle[0].userData.naturalScale=true
function skirtTurtles(p,depth){
 for(const c of turtleCenters){
  const dy=p.y-c.y
  if(abs(dy)>2.14||abs(p.x-c.x)>2.14)continue
  const r2=(p.x-c.x)**2+(p.z-c.z)**2
  if(r2>4.41)continue
  const k=clamp(0,1,(4.41-r2)/3.96)
  const side=depth<c.home?-1:1
  const push=max(0,1.06-side*dy)*(1-eased(1.25,2.14,abs(dy)))
  p.y+=side*k*k*(3-2*k)*push
 }
 return p
}
for(const [i,lane] of turtleLanes.entries()){
 const {route,pose}=visits.register('turtle',i,turtleCircuit(lane))
 const center=v()
 center.home=lane[3]
 turtleCenters.push(center)
 anim.unshift(t=>route(t,center))
 const info=swimmer(turtle,lane[0],route,0,i?'':'turtle')
 info.turtlePose=pose
}

swimmer(whiteShark,4.15,whites[1],-.07)
swimmer(hammer,3.55,sharkRoute(206,3.55,-.101,4.17,4.29,currentPhase),.05)
swimmer(blacktip,1.56,sharkRoute(23.9,1.56,.116,2.13,7.83,currentPhase),.072)

// Additional large specimens keep separate cruising grounds. The smaller
// humpback circles on a deeper, wider path out of phase with the adult.
const outerWhite=swimmer(whiteShark,3.79,whites[2],.11)
swimmer(hammer,3.17,sharkRoute(244,3.17,-.107,.71,7.1,currentPhase),-.059)
swimmer(blacktip,1.42,sharkRoute(81.2,1.42,.128,3.61,3.5,currentPhase),.087)
swimmer(ray,.91,cruise(165.3,6.43,-.106,2.31,6.59),-.054)
swimmer(whale,13,passes.second,.072)
swimmer(mola,1.32,orbit(270.5,-5.98,3.02,1.14,5.31,-.091,2.62,1.05),-.037)
swimmer(ribbon,4.76,orbit(158,-8.95,4.86,2.15,6.11,-.098,1.05,.59),.081)

const filterFeeder=swimmer(whaleShark,10.6,passes.whaleshark,-.052,'whaleshark')
const mantaRay=swimmer(manta,1.18,passes.manta,.02,'manta')
const food=filterPlankton(scene,bubbleScale)
const whaleBubbles=whaleBreath(scene,bubbleScale,familyPeriod)
for(const [i,size] of [2.89,2.69,2.42,2.71,1.85].entries()){
 // The calf has a timed rendezvous with the puffer.
 const visit=i===4?null:visits.register('dolphin',i,{route:dolphinRoute(i)})
 const info=swimmer(dolphin,size,visit?.route??playfulRoute(),.035*sin(i),i?'':'dolphin')
 info.visit=visit
}
swimmer(mosa,14.2,passes.mosa,-.041,'mosa')
const giantSquid=swimmer(squid,10.1,squidRoute,0,'squid')
const resident=swimmer(moray,1.92,()=>loc(morayHome,4.55,2.29),0,'moray')
for(const [id,den] of dens){
 const eel=swimmer(moray,den.length,()=>den.origin,0,id)
 eel.den=den
 // Offset towards the arch of the neck in the den's breathing pose.
 if(den.site==='wreck')eel.portrait={width:.55*den.length,height:.285*den.length,centre:v(.305,.031,-.078)}
 den.specimen=eel
}
for(let i=0;i<24;i++){
 const a=i*2.39996
 const station=i?189+sin(a)*(2.9+.35*i):188
 const offset=i?6.95+cos(a)*2.15:5.31
 const y=i?2.29+2.4*sin(8.73*i):1.39
 swimmer(jelly,i?.47+.29*cos(13.1*i):1.07,(time,out)=>
  loc(station+.48*sin(.31*time+a),offset+.37*sin(.29*time+i),
      y+.5*cos(time*.48+i)+.086*sin(time*2.31+a),out),0,i?'':'jelly',{anchor:loc(station,offset,y),reuse:true})
}

const [clown,marlin,tuna]=galleryFish(grid,material,fishSkin.tex)
const firstNest=nestFrame(nests[0].center)
// Each family keeps its own feeding patches even when startled.
for(const [i,{center,side,ledge}] of nests.entries()){
 const family=clownfishMotion(center,side,i)
 if(!i)firstNest.family=family
 anim.push(time=>{
  const dist=center.distanceToSquared(camera.position)
  ledge.visible=dist<28**2
  if(dist<=13**2)family.update(time,!i&&watch?.sub?.lens instanceof NestLens?Infinity:visitors)
 })
 for(const [j,route] of family.routes.entries()){
  const member=swimmer(clown,route.size,route,route.tilt,!i&&!j?'clown':'',{anchor:center,reuse:true})
  if(!i&&!j)firstNest.fish=member
 }
}
// Marlin cruise alone. Tuna hold staggered positions on the same curved
// track, with a slight delay in the wake of the school leader.
for(let j=0;j<3;j++){
 const shift=j*tau/3
 swimmer(marlin,3.11-.235*j,time=>{
  const a=.231*time+shift
  return loc(18+C*j/3+2.14*time+1.03*sin(a),4.96+.54*cos(.74*a+shift),
    3.33+.53*sin(a)+.154*cos(2.24*a+.51))
 },.04*sin(shift),j?'':'marlin')
}
const tunaPath=tunaCourse(seabed)
for(let group=0;group<2;group++){
 for(const [j,[behind,lane,depth,len]] of tunaFormation.entries()){
  swimmer(tuna,len-.07*group,tunaPath(group,behind,lane,depth,j),.05*cos(j),!j&&!group?'tuna':'')
 }
}

const schools=[]
const giantReef={},pilots=[]
const behaviorSeed=Math.floor(Math.random()*0x100000000)
for(const id of ['giant-grouper','napoleon']){
 const pane=reefResident(id,behaviorSeed)
 pilots.push(pane.pilot)
 const model=[residentMesh(id),material(residentSkin(id),residentStroke(id))]
 const info=swimmer(model,pane.length,pane.route,0,id,{home:pane.station,speed:0})
 info.reefResident=true
 giantReef[id]=model
 featuredReef.set(id,{...pane,info})
}
for(const id of ['emperor','emperor-young']){
 const young=id==='emperor-young',pane=emperorPane(id,behaviorSeed)
 pilots.push(pane.pilot)
 const model=[emperorMesh(young),material(emperorSkin(young),emperorStroke(young))]
 model[1].defines.OPEN_SEA=1
 const info=swimmer(model,pane.length,pane.route,0,id,{home:pane.station,speed:0})
 info.reefResident=true
 featuredReef.set(id,{...pane,info})
}
function gather(count,s0,x0,y0,speed,size,span,depth,height,gold,over=false){
 const group={s0,x0,y0,speed,span,depth,height,over,phase:range(0,tau),members:[],hasCatch:false}
 for(let i=0;i<count;i++){
   // Stratified offsets, narrowing into a tapered school at both ends.
   let u=((i+rnd())/count-.5)*2
   let angle=i*2.399963+group.phase+range(-.27,.27)
   let radius=sqrt(rnd()*(1-u*u))
   let len=size*range(.69,1.19)
   group.members.push({u:u*span,x:cos(angle)*radius*depth,y:sin(angle)*radius*height,
     len,phase:range(0,tau),beat:range(5.6,8.1)*(.78+.079/len),gold:gold*range(.83,1.)})
 }
 schools.push(group)
 return group
}
const companionSchools=stockPasses(gather,{range,pick,rnd},behaviorSeed)
schools.push(...companionSchools)
// Fixed shoals around outcrops. Wings of the formation follow the
// same turn a fraction later, keeping the middle of the vortex open.
for(const [home,gap,y,count,size=.322,kind,visible] of [
 [7.8,-5.78,3.94,75,.322,'anthias',24],[jackShelf,-6.19,3.65,93,.352],[82.4,-7.35,3.05,98,.322,'mackerel',43],[132.4,-6.56,3.20,86,.322,'damsel',26],
 // Keep a local shoal within the megalodon's wider outer turn.
 [halls[0],-20.5,1.5,32,.66],[halls[0]-11,-12,1.8,24,.59],[halls[0]+11,-12,1.65,24,.57],
 [podStation,13.1,3.42,84,.428]
]){
 gather(count,home,gap,y,0,size,2.18,1.15,1.02,home===jackShelf?.31:.82)
 const group=schools.at(-1)
 group.whirl=true
 group.pod=home===podStation
 group.members.forEach((f,i)=>{
  // Distribute neighbours around the ring as well as across its section.
  // Keep adjacent paths apart even on the short axis of the turn.
  const seed=rnd()
  let best=-1
  for(let k=0;k<16;k++){
   const angle=i*2.399963+k*2.09+seed*.11
   const radial=.81+.33*sin(k*1.72+f.phase)
   const level=.88*cos(k*2.43+f.phase)
   let clearance=Infinity
   for(let j=0;j<i;j++){
    const other=group.members[j]
    const along=2*radial*other.radius*(1-cos(angle-other.angle))
    const cross=2.13*(radial-other.radius)**2+(level-other.y)**2
    clearance=min(clearance,(along+cross*2)/(f.len+other.len)**2)
   }
   if(clearance>best){best=clearance;f.angle=angle;f.radius=radial;f.y=level}
  }
  f.delay=.12*f.u+.1*f.x
 })
 if(kind)selectSchool(group,kind,visible,true)
}
// Do not move a single existing animal or rock when adding local schools.
const previousSchoolSeed=seed
stockShelves(gather,behaviorSeed)
stockSardines(gather,behaviorSeed)
stockReefWindows(gather,behaviorSeed)
stockTrenchShoals(gather,behaviorSeed)
for(const g of schools)if(g.pilot)pilots.push(g.pilot)
seed=previousSchoolSeed
const cloud=schoolBatches(schools,material,atlas.tex,scene,school)
const fishCloud=cloud.batches[0].mesh
const schoolPortraits=new Map(schools.filter(g=>g.showcase).map(g=>[g.showcase,g]))
const jackPortrait=schools.find(g=>g.s0===jackShelf)
let watchedSchool=null
const visibleCentre=v(0,0,0)
const pose=new T.Object3D(),one=v(),two=v(),sight=v()
const frustum=new T.Frustum(),clipMatrix=new T.Matrix4(),testSphere=new T.Sphere()
function inView(point,radius){
 testSphere.center.copy(point);testSphere.radius=radius
 return frustum.intersectsSphere(testSphere)
}
function viewBounds(lens=camera){
 lens.getWorldDirection(sight)
 frustum.setFromProjectionMatrix(clipMatrix.multiplyMatrices(lens.projectionMatrix,lens.matrixWorldInverse))
}
function aimSchool(point){
 const dx=point.x-camera.position.x,dy=point.y-camera.position.y,dz=point.z-camera.position.z
 yaw=tarYaw=Math.atan2(-dx,-dz)+s/R-.026
 pitch=tarPitch=Math.atan2(dy,Math.hypot(dx,dz))-.17
}
const space=new SwimSpace(seabed,R,base,max(tubeRadius,2.69)+.045,8.75,true)
const kinds=new Map([[moray,'moray'],[whaleShark,'whaleshark'],[dolphin,'dolphin'],[squid,'squid'],[jelly,'jelly'],[whiteShark,'shark'],[hammer,'shark'],[blacktip,'shark'],[ray,'ray'],[manta,'ray'],
 [ribbon,'ribbon'],[turtle,'turtle'],[mola,'mola'],[blueWhale,'blue'],[whale,'whale'],
 [orca,'orca'],[mega,'mega'],[liv,'liv'],[marlin,'marlin'],[tuna,'tuna']])
// Reserve large bodies first so schools can split around the actual pose,
// even when the fish come from different shoals or use different draw calls.
const bySize=individuals.slice(1).sort((a,b)=>b.length-a.length)
// Mounted fish share the whale shark's motion. Only the host is steered
// independently. Reserve the smaller bodies after its final displacement.
const remora=sharksucker({grid,material})
const [remoraFar]=sharksucker({grid,material,coarse:true})
const escorts=makeHitches(filterFeeder.o,remora,mesh)
for(const {info} of escorts.riders)info.o.userData.pickId=individuals.push(info)-1
const pelagicModels={white:whiteShark,hammer,tip:blacktip,squid}
const pelagicGroups=Object.fromEntries(Object.entries(pelagicModels).map(([id,model])=>[id,bySize.filter(f=>f.model===model)]))
const whiteIndividuals=pelagicGroups.white
const studyModels=new Map([['turtle',turtle],['puff',puffer],['mola',mola],['oar',ribbon],['jelly',jelly]])
for(const [id,{info}] of featuredReef)studyModels.set(id,info.model)
const followStops=new Map([...studyModels].map(([id,model])=>[model,id]))
followStops.set(orca,'orca-close')
followStops.set(dolphin,'dolphin')
followStops.set('mandarin','mandarin')
for(const id of burrowViews)followStops.set(id,id)
for(const id of schoolIds)followStops.set(id,id)
for(const [id,model] of Object.entries({...pelagicModels,whaleshark:whaleShark,manta,mosa,liv,mega,blue:blueWhale,whale,marlin,tuna}))followStops.set(model,id)
await welcome.stage(4,'심해 관측소를 준비하고 있어요')
const observatory=deepSea({grid,material,t:uT,scale:bubbleScale,squid})
roomPaint.register(abyss,()=>renderer.compileAsync(observatory.scene,camera))
const waterLight=pending([compileTarget(renderer,light,pass,flat)])
await welcome.stage(3,'열대 바다관을 만들고 있어요')
const clocks={time:uT,night:{value:0},growth:{value:-1},picking}
const chamberDisplay={model:'chambers',length:2.93}
let growthStart=0
// Compile the tunnel materials while the other exhibits are being built.
const nightSwimmers=bySize.filter(i=>i.o.userData.course||[dolphin,ray,manta,tuna,marlin,turtle].includes(i.model))
for(const {o} of nightSwimmers)o.material.defines.OPEN_SEA=1
const world=new T.Scene()
world.add(scene)
roomPaint.register(tunnel,()=>renderer.compileAsync(scene,camera,world))
roomPaint.warm(firstMask)
const annex=await welcome.gallery(annexStages({grid,material,school,clown,ray,anemone,turtle,blacktip,mosa,clocks,behaviorSeed}))
annex.climate.coverBudget(graphics.id==='low')
world.add(annex.root)
// Open on a different stretch of water each visit. Only the dedicated
// feeding and breathing shots are cued to the start of an event.
const riverStart=Math.random()*32*riverPeriod
const pondClock=annex.targets.get('koi').leap
const pondFish=annex.residents.filter(info=>info.model==='koi')
const pondStart=Math.floor(32*Math.random())*pondClock.period+14+21*Math.random()
annex.riverClock.offset=riverStart
pondClock.offset=pondStart
// Normal viewing shares one scene between the tunnel and all galleries.
// The renderer otherwise updates every hidden school, including its
// per-fish tracking transforms, even on a narrow view through one pane.
world.matrixWorldAutoUpdate=false
function syncVisible(node){
 if(!node.visible)return
 node.updateWorldMatrix(false,false)
 for(let i=0;i<node.children.length;i++)syncVisible(node.children[i])
}
// WebGLRenderer.compileAsync traverses hidden descendants too. Use the
// actual tank roots so distant rooms can wait until they come into view.
const galleryRooms=annex.exhibits.reduce((mask,[room])=>mask|(1<<room),0)
async function prepareGallery(group){
 await renderer.compileAsync(group,camera,world)
 // Three defers reflection until the first draw. Resolve the linked
 // uniforms now so a pan doesn't block on a sequence of GL queries.
 group.traverse(obj=>{
  if(obj.material)renderer.properties.get(obj.material).currentProgram?.getUniforms()
 })
}
roomPaint.register(galleryRooms|tunnel,()=>prepareGallery(annex.hull))
roomPaint.register(galleryRooms,()=>prepareGallery(annex.architecture))
for(const [room,group] of annex.exhibits){
 roomPaint.register(1<<room,()=>prepareGallery(group))
}
roomPaint.warm(firstMask)
let wing=null
let dive=null
for(const info of annex.residents){
 info.annex=true
 info.o.userData.pickId=individuals.push(info)-1
 if(info.brood){
  info.brood.userData.pickId=info.o.userData.pickId
  info.brood.material.uniforms.pickKey.value=info.o.userData.pickId
 }
}
for(const fish of observatory.residents)fish.o.userData.pickId=individuals.push(fish)-1
for(const fish of wreckResidents.values())fish.o.userData.pickId=individuals.push(fish)-1
for(const info of intertidal.residents)info.o.userData.pickId=individuals.push(info)-1
mandarin.info.o.userData.pickId=individuals.push(mandarin.info)-1
for(const info of [burrow.fish,burrow.shrimp])info.o.userData.pickId=individuals.push(info)-1
kinds.set(mosa,'mosa')
const morays=bySize.filter(i=>i.model===moray)
const visitors=bySize.filter(i=>i.length>1&&i.model!==moray)
// Stationary reef residents and the cleaner are picked like swimmers.
// They share the reserved rock or eel volume and never enter the steering solver.
function onReef(model,length,point,id,range){
 const o=mesh(...model),route=()=>point.clone()
 const info={model,o,route,length,body:{kind:'reef',shift:v()}}
 o.position.copy(point)
 o.userData.pickId=individuals.push(info)-1
 if(id)landmarks[id]=route
 anim.push(()=>{o.visible=point.distanceToSquared(camera.position)<range*range})
 return info
}
const octo=onReef(octopus,1.64,octopusPerch,'octopus',23)
octo.o.rotation.y=1.96
const mantleOffset=octo.o.material.uniforms.mantleOffset
const shrimp=onReef(cleaner,.14,landmarks.moray(),null,12)
anim.push(time=>{
 if(!resident.o.visible)return
 if(shrimp.o.visible)cleanerPose(shrimp.o,resident.o,time)
})
for(const nest of nests){
 const host=onReef(anemone,.72,nest.center,null,13)
 host.o.rotation.y=nest.side*PI*.5
}
const saddle=mesh(...anemonePerch({grid,material}))
saddle.position.copy(firstNest.perch)
saddle.rotation.y=firstNest.yaw
const thor=anemoneShrimp({grid,material})
const dancingShrimp=onReef(thor,shrimpLength,firstNest.perch,null,5.5)
dancingShrimp.o.scale.setScalar(shrimpLength)
dancingShrimp.o.rotation.y=firstNest.yaw+PI+.27
anim.push(()=>{saddle.visible=dancingShrimp.o.visible})
// These two materials were created after the initial tunnel compile.
// Prepare the shaders before the entrance reef comes within 5.5 m.
roomPaint.register(tunnel,()=>renderer.compileAsync(saddle,camera,world))
roomPaint.register(tunnel,()=>renderer.compileAsync(dancingShrimp.o,camera,world))
roomPaint.warm(firstMask)
const dolphins=bySize.filter(i=>i.model===dolphin)
// Decide once, before any current or look-ahead path samples are taken.
anim.unshift(time=>{
 const target=watch?.specimen?.route
 const available=!wing&&!dive&&!upper.deck&&!auto&&!trip&&(!watch||target)
 visits.advance(time,s,camera.position,available?camera.getWorldDirection(visitorGaze):null,target)
})
const calf=dolphins.at(-1)
const pod=bySize.filter(i=>i.model===orca)
for(const info of bySize){
 const kind=kinds.get(info.model)
 const slender=info.model===school[2]||info.model===school[3]
 info.body=kind?bodyFor(info,kind):smallBody(info.length,info.reefResident?.253:slender?.25:.34)
 if(info.reefResident)info.body.resident=true
}
// The puffer's caudal fin stays narrow even when the belly is full.
playFish.body.margin=0
playFish.body.balls[0].r=.21*playFish.length
playFish.body.balls[2].r=.196*playFish.length
const obstacles=[whaleShark,mosa,dolphin,squid,whiteShark,hammer,blacktip,ray,manta,whale,blueWhale,orca,mega,liv,marlin,tuna,...Object.values(giantReef)].filter(Boolean).flatMap(([geometry])=>
 scene.children.filter(o=>o.geometry===geometry).map(o=>{
  const fast=geometry===tuna[0],predator=!!o.userData.attack
  const radius=fast?1.25:predator?clamp(1.45,3.8,.39*o.scale.x+.58):clamp(.87,2.32,.31*o.scale.x)
  const warning=predator?sharkField(o.scale.x,radius):null
  return {o,axis:v(),fast,predator,radius,warning,lead:fast ? .62 : 0}
 }))
const reefWorld={bed:seabed,obstacles,station:null,offset:0,eye:0}
const delta=v(),visibleObstacles=[],localObstacles=[]
function makeRoom(g,f,out){
 // Smoothly split a school to either side of a passing body. Ramp
 // displacement down before the fish approach the tunnel, sand or surface.
 for(const {o,axis,radius,predator,fast,lead,warning} of localObstacles){
   delta.subVectors(out,o.position)
   // Leave the scripted bait ball and the precise bite trajectory alone.
   const splitPass=warning&&!f.chase&&!g.pod
   if(splitPass){
    if(!splitShoal(warning,axis,delta,f))continue
   }else{
    const len=o.scale.x
    // Split in front of fast tuna before a small fish reaches the nose.
    if(delta.lengthSq()>(len*.65+radius+lead)**2)continue
    const ahead=delta.dot(axis)
    delta.addScaledVector(axis,-clamp(-len*.38,len*(predator?.65:.49)+lead,ahead))
    const sep=delta.length()
    if(sep>=radius)continue
    const w=1-sep/radius
    const push=w*w*(3-2*w)*radius*(predator?1.05:.71)
    if(predator||fast){
     const split=.63*Math.tanh((delta.x*axis.z-delta.z*axis.x)*3+.51*cos(f.phase))
     delta.x+=axis.z*split;delta.z-=axis.x*split
    }
    delta.y+=(fast ? .42 : .26)*sin(f.phase)
    delta.multiplyScalar(push/sqrt(.19+delta.lengthSq()))
   }
   if(out.y+delta.y<4.06){
     const lateral=Math.hypot(out.x+delta.x-R,out.z+delta.z)
     const station=R*Math.atan2(-out.z,R-out.x),extra=expansion(station)
     const keep=1-(1-eased(3.06,3.74,abs(lateral-R)-extra))*(1-eased(3.55,4.06,out.y+delta.y-floorY(station)-extra))
     delta.x*=keep;delta.z*=keep;if(delta.y<0)delta.y*=keep
   }
   out.add(delta)
   if(splitPass)keepOutside(out)
 }
}
// Use the same travel clock for culling, the tracking lens and hunts.
// The orca pod has its own coordinated bait-ball sequence.
function schoolTime(g,t){
 if(g.pod||g.pilot)return t
 const reef=g.kind==='anthias'||g.kind==='damsel'
 return swimTime(t,g.phase,reef?(g.showcase?'graze':'school'):'glide')
}
function fieldPoint(g,f,now,out,raw=false,time=schoolTime(g,now)){
 if(g.showcase||g.pilot){
  schoolOrbit(g,f,time,out)
  if(!raw)steer(g,f,now,out)
  return
 }
 if(g.s0===jackShelf){
  shelfPoint(g,f,time,out)
  skirtTurtles(out,g.y0+f.y)
  if(!raw)steer(g,f,now,out)
  return
 }
 let a=g.s0+g.speed*time+f.u
 let phase=g.phase+.55*f.u+.34*time
 let local=.67*time+f.phase
 let x,y
 if(g.whirl){
  const lead=time-f.delay
  const bend=.36*lead+.17*sin(.39*lead+g.phase)+g.phase
  const angle=bend+f.angle+.36*f.delay+.032*sin(f.phase+.69*time)
  const radius=f.radius+.052*sin(.59*lead+f.phase)
  if(g.pod){
   bait(time,angle,radius,f.y,f.u,out)
   if(!raw)steer(g,f,now,out)
   return
  }
  a=g.s0+2.18*radius*cos(angle)+.36*sin(bend*.78)
  x=g.x0+1.57*radius*sin(angle)+.28*sin(.51*lead+g.phase)
  y=g.y0+f.y+.42*sin(angle+.44*sin(.21*lead))+.085*cos(phase)
 }else if(g.over){
   let bend=g.crossing ? -.31+.124*time+.219*f.u : .139*time+.12*g.s0+.12*f.u
   x=7.9*sin(bend)+f.x+.42*sin(phase)+.12*cos(local)
   y=g.y0+f.y+.31*cos(phase)+.16*sin(local)
   a+=.42*cos(bend)
 }else{
   let sign=g.x0>0?1:-1
   let wide=Math.abs(g.x0)>4.5
   let span=wide?.83:.25
   x=g.x0+f.x+span*cos(phase)+.092*sin(local)
   if(sign<0){
    const near=R*abs(Math.atan2(sin((a-6)/R),cos((a-6)/R)))
    if(near<16)x=lerp(x,-4.76+1.5*Math.tanh((x+4.76)*.54),eased(16,10,near))
   }
   x=sign*max(3.04,abs(x))
   y=g.y0+f.y+.23*sin(phase*.93)+.115*cos(local)+.047*sin(f.phase*3+time*1.12)
 }
 a+=(g.whirl?.046:.107)*sin(local)+.19*sin(phase)
 if(!g.whirl&&abs(x)<10){
   let arc=(a%C+C)%C
   // The nearest opening in units of its width has the strongest influence.
   const room=bell(min(abs(arc-64)/6,abs(arc-halls[0])/10,abs(arc-halls[1])/9,
                     abs(arc-75)/6,min(arc,C-arc)/6))
   let detour=g.y0+f.y>2.61?1.51:-1.48
   y=lerp(y,clamp(.51,7.65,y+detour),room*eased(10,8,abs(x))*eased(0,3.8,abs(x)))
 }
 if(!g.over){
  x+=Math.sign(x)*expansion(a)*eased(9,3,abs(x))
  y+=floorY(a)*.66
  if(x<0)y=passWreck(wrap(a),x,y,g.y0<1)
 }else y+=max(0,floorY(a))*.82
 out.set(R-(R-x)*cos(a/R),y,-(R-x)*sin(a/R))
 skirtTurtles(out,g.y0+f.y)
 if(!raw)steer(g,f,now,out)
}
function steer(g,f,time,out){
 if(f.chase){
  makeRoom(g,f,out)
  preyMotion(f.chase,time,out)
  return
 }
 for(const h of liveHunts)scatter(h,f,time,out)
 makeRoom(g,f,out)
}
anim.push(time=>{
 const turtleLens=watch?.sub?.lens instanceof TurtleLens?watch.sub.lens:null
 cloud.begin(turtleLens?'yellow-tang':watch?.schoolId)
 const deckFocus=upper.deck?.follow
 const shoal=deckFocus?.school?deckFocus:null
 const target=watch?.specimen
 // A selected close-up is a dedicated shot. Exclude traffic in front of
 // the lens as a group, rather than cutting individual fish at a near plane.
 const portrait=target?.portrait||watch?.quiet
 // Keep the live prey in a close pass, even when other schools are hidden.
 const closeHunt=watch?.sub?.lens instanceof SharkLens?target.hunt:null
 const drive=watch?.podHunt
 // Leaving a single-school view reveals neighbours that were absent
 // a frame ago. Let the visible school keep its water for this one
 // step. Incoming small fish can then settle around it, in size order.
 const lastTime=space.time
 const returning=!watch&&watchedSchool&&time>=lastTime&&time-lastTime<.16?watchedSchool:null
 watchedSchool=watch?.bait?(watch.schoolId?schoolPortraits.get(watch.schoolId):jackPortrait):null
 const arrivals=returning?[]:null
 space.begin(time)
 for(const eel of morays)if(eel.o.visible)space.anchor(eel.body,eel.o)
 for(const info of bySize)if(info.model!==moray&&info.o.visible){
  // Keep a generous buffer for fish about to enter the window. Tracking
  // determines the final view after placement, so include every contender.
  if(!target&&info.length<1&&info.body.kind==='fish'&&!inView(info.o.position,3.4)){
   info.o.visible=false
   continue
  }
  if(returning&&info.length<1.12&&info.body.kind==='fish'&&info.body.time!==lastTime&&!info.hunt&&info!==playFish){
   arrivals.push(info)
   continue
  }
  space.place(info.body,info.o,null,!!info.hunt||info===playFish||info===calf&&inflation(time)>0)
  if(info===filterFeeder)escorts.update(time,space)
 }
 if(!filterFeeder.o.visible)escorts.update(time)
 if(target){
  aimAtFish(target)
  viewBounds()
  if(watch?.sub)sky.position.copy(camera.position)
 }
 if(windowAim){
  // Aim once after the seabed and other bodies have displaced the animal.
  // Let it swim through the window rather than steering the visitor.
  const {info,point}=windowAim
  const d=point.add(info.body.shift).sub(camera.position)
  yaw=tarYaw=Math.atan2(-d.x,-d.z)+s/R-.026
  pitch=tarPitch=clamp(-1.43,1.34,Math.atan2(d.y,Math.hypot(d.x,d.z))-.17)
  camera.rotation.set(.17+pitch,-s/R+.026+yaw,0,'YXZ')
  windowAim=null;viewBounds()
 }
 visibleObstacles.length=0
 for(const item of obstacles)if(item.o.visible){
  item.axis.set(1,0,0).applyQuaternion(item.o.quaternion)
  visibleObstacles.push(item)
 }
 // Along the tunnel, the station is a cheap proxy for the window.
 // A camera out at sea can be closer to a reef than to its station.
 const offshore=!!watch?.sub||!!upper.deck
 if(!shoal){
  cullReef(camera.position,frustum,offshore,deckFocus)
  reefDetail(upper.deck?upper.camera:camera,renderer.domElement?.height)
 }
 if(returning){
  swimSchool(returning)
  for(const info of arrivals)space.place(info.body,info.o)
 }
 for(const g of schools)if(g!==returning)swimSchool(g)
 function swimSchool(g){
   // Keep the overhead and offshore schools in long-lens shots while
   // leaving the first lane clear for the full duration of the pass.
   if(watch?.bait?(watch.schoolId?g.showcase!==watch.schoolId:g.s0!==jackShelf):
      portrait?g!==closeHunt?.group:drive&&!g.pod||watch?.openWater&&!g.over&&abs(g.x0)<13)return
   const clock=schoolTime(g,time)
   let arc=(g.s0+g.speed*clock)/R
   const center=one.set(R-(R-g.x0)*cos(arc),g.y0,-(R-g.x0)*sin(arc))
   const reach=g.pilot?(g.pilot.silver?6.6:3.6):g.over?13:g.whirl?6:g.span*1.5+4
   if((center.distanceToSquared(camera.position)>35*35||!inView(center,reach+5))&&
      !(liveHunts.length&&liveHunts.some(h=>h.group===g))){
     restoreSchool(g)
     return
   }
   // Reject distant predators once for the whole school, before sampling
   // the position and heading of every member.
   localObstacles.length=0
   for(const item of visibleObstacles){
    const {o,radius}=item
    const range=item.warning?.reach??(o.scale.x*.65+radius)
    if(center.distanceToSquared(o.position)<(range+reach+5)**2)localObstacles.push(item)
   }
   const needsSteering=liveHunts.length||localObstacles.length
   // At a macro scale even a small detour around a coral can move a
   // group beyond the original frame. Aim at the resolved positions.
   const followGroup=!shoal&&!reduced&&watch&&g.showcase===watch.schoolId&&!watch.tracking&&reefProfiles[g.showcase]
   if(followGroup)visibleCentre.set(0,0,0)
   let framed=0
   let nextClock
   for(let f of g.members){
     if(closeHunt&&f!==closeHunt.prey)continue
     if(f.chase&&time>f.chase.caught+.29*f.chase.tempo)continue
     fieldPoint(g,f,time,one,true,clock)
     // Keep simulating just outside the window. This margin lets avoidance
     // settle before a swimmer enters the image during a turn.
     if(needsSteering||f.chase){
       if(!f.chase&&!f.eaten&&!inView(one,liveHunts.length?8:5))continue
       steer(g,f,time,one)
     }
     if(f.eaten){
       if(one.distanceToSquared(camera.position)<26*26&&two.copy(one).sub(camera.position).dot(sight)>-1)continue
       f.eaten=false
     }
     let dist2=one.distanceToSquared(camera.position)
     // Keep two metres of offscreen neighbours for anticipation. A
     // pursuing shark still needs the wider margin around its target.
     if(dist2>26*26||!inView(one,f.chase?3.3:2.16))continue
     const hunt=f.chase
     const focus=hunt?eased(-2.5,-.8,(time-hunt.hit)/hunt.tempo)*(1-eased(.35,2.7,(time-hunt.hit)/hunt.tempo)):0
     pose.position.copy(one)
     const roll=g.s0===jackShelf?schoolBank(f,clock):.126*sin(g.phase+f.u*.51+clock*.69)+.074*sin(f.phase+clock*1.72)
     // Free swimmers turn from their safe displacement. Only sample the
     // route twice to initialise a new track or to line up a strike.
     if(hunt||!f.body?.free||time<f.body.time||time-f.body.time>=.16){
       nextClock??=schoolTime(g,time+.099)
       fieldPoint(g,f,time+.099,two,false,nextClock)
       two.sub(one).normalize()
       if(hunt&&time+.10>=hunt.caught)two.copy(hunt.forward)
       pose.rotation.set(roll,Math.atan2(-two.z,two.x),Math.asin(clamp(-1,1,two.y)),'YZX')
     }
     settlePose(f,pose,time,1-focus)
     let len=f.len*clamp(.01,1,(26-sqrt(dist2))*.24)
     pose.scale.set(len,len*(.64+.36*f.gold),len*.89)
     if(!f.body){
       f.body=smallBody(f.len,g.batch.girth,g.pilot)
       f.body.school=true
     }
     // Only the intended prey may enter this predator's mouth during a catch.
     const bite=hunt&&isFinite(hunt.caught)&&time>hunt.caught-.45*hunt.tempo
     if(hunt&&hunt.fish.o.visible)pose.position.addScaledVector(hunt.fish.body.shift,focus)
     // Continuing swimmers build their own orientation from velocity.
     // Pass the requested bank without rotating the shared pose twice.
     space.place(f.body,pose,bite?hunt.fish.body:null,!!hunt,roll)
     // In a close-up, collision avoidance can move the subject by more
     // than the width of the entire frame. Re-aim on its actual pose
     // before cutting the flanks of the school against the final lens.
     if(shoal){
      if(!shoal.single||f===g.members[0])shoal.resolve(pose.position)
     }
     else if(watch?.tracking===g&&f===g.members[0]){
       aimSchool(pose.position)
       camera.rotation.set(.17+pitch,-s/R+.026+yaw,0,'YXZ')
       viewBounds()
     }
     if(!f.heading)f.heading=pose.quaternion.clone()
     else f.heading.copy(pose.quaternion)
     if(followGroup){
       visibleCentre.add(pose.position)
       framed++
     }else if(!shoal&&!inView(pose.position,len*.72))continue
     pose.updateMatrix()
     cloud.put(g,f,pose.matrix)
   }
   if(framed){
    aimSchool(visibleCentre.multiplyScalar(1/framed))
    camera.rotation.set(.17+pitch,-s/R+.026+yaw,0,'YXZ')
    viewBounds()
   }
 }
 const shade=turtle[1].uniforms.shellShade.value
 if(turtleLens)grazeShell(cloud,schoolPortraits.get('yellow-tang'),target.o,turtleLens.age(time),shade)
 else shade[2]=shade[5]=0
 cloud.finish()
 if(shoal){
  // The school may have veered around a reef. Keep the lens, water
  // column and scenery on the same resolved position for this frame.
  if(shoal.refine()){
   const lens=upper.frame(camera.aspect)
   camera.position.copy(lens.position)
   passageRange.value.set(shoal.center.x,shoal.center.z,shoal.range)
   viewBounds(lens)
  }
  cullReef(camera.position,frustum,offshore,shoal)
  reefDetail(upper.camera,renderer.domElement?.height)
 }
 // A tracked school may have adjusted the final lens after avoidance.
 cullScenery(camera.position,frustum,!!upper.deck,upper.deck?.follow)
 cullFloor(camera.position,frustum,!!upper.deck,upper.deck?.follow)
 cullRavine(frustum)
})

anim.push(plankton(scene,nightSwimmers,uniforms,bubbleScale,canyonWake))
await welcome.stage(6,'수면을 통과하는 햇빛을 준비하고 있어요')
// Hunts use simulation time. Pausing freezes the jaw, pursuit and school.
const hunters=individuals.filter(i=>i?.jaw)
const predators={white:whiteShark,tip:blacktip,hammer,mega}
let nextHunt=9,huntIndex=0,watch=null
const liveHunts=[]
function timeGain(h,r){
 const u=r/h.tempo
 return h.burst*(eased(-1.25,.49,u)+.31*eased(.12,2.75,u))*(1-eased(2.8,14,u))
}
function pursuit(h,time){
 const r=time-h.hit,u=r/h.tempo
 const p=h.fish.basePath(time+timeGain(h,r))
 // Bank into the target and carry momentum through the strike.
 const chase=eased(-4.4,-.28,u)*(1-eased(.58,4.6,u))
 p.addScaledVector(h.steer,chase)
 p.addScaledVector(h.flank,h.sweep*eased(-4.6,-2.35,u)*(1-eased(-2.35,.05,u)))
 p.y+=h.lift*eased(-1.5,.31,u)*(1-eased(.31,3.5,u))
 return p
}
// Use the same jaw pose for the mesh and the prey contact point.
function openAmount(fish,time,phase){
 const big=fish.model===mega
 let cruise=0
 if(big||fish.model===whiteShark){
  const rhythm=time*(big?.73:.92)+fish.length*2.3
  // Keep the staggered crowns clear at rest while reserving the full
  // jaw excursion for the strike. Contact and rendering use this pose.
  cruise=(big?.40:.358)+(big?.031:.019)*sin(rhythm)+.009*sin(.47*rhythm)
 }
 if(phase===undefined)return cruise

 // Open for the strike, snap shut, then relax back into the swimming pose.
 const u=big?phase*.82:phase
 if(u<.075)return lerp(cruise,1,eased(-.66,-.11,u))
 const bite=min(.05,cruise)
 if(u<.41)return lerp(1,bite,eased(.075,.41,u))
 return lerp(bite,cruise,eased(.41,1.4,u))
}
function strikeMotion(info,time){
 const h=info.hunt,attack=info.o.userData.attack
 if(!h){attack.set(openAmount(info,time),0,0);return}
 const u=(time-h.hit)/h.tempo
 const thrust=eased(-2,-.65,u)*(1-eased(.15,1.85,u))
 attack.set(openAmount(info,time,u),thrust,tau*eased(-1.65,1.1,u))
}
function mouthAt(h,time){
 const {fish}=h,route=fish.route
 const [hinge,y,angle,width,tip,lipY]=fish.jaw
 const o=new T.Object3D(),p=route(time)
 const scale=fish.o.scale.x,opening=openAmount(fish,time,(time-h.hit)/h.tempo)
 coursePose(fish.jawPose,o,fish,time)
 const upper=moveJaw(fish.jaw,tip,lipY,0,0,opening)
 const lower=moveJaw(fish.jaw,tip,lipY,0,1,opening)
 const drop=upper[1]-lower[1]
 const x=tip+(upper[0]+lower[0])*.5
 const q=v(x,lipY+(upper[1]+lower[1])*.5,0)
 if(fish.model!==mega&&fish.model!==whiteShark){
  // Apply local head sway before the same rigid skull transform as the shader.
  const phase=time*2.42*(.92+.12*sin(44*scale))+scale*188+.37*sin(time*.99+scale*22)
  const u=(time-h.hit)/h.tempo,beat=tau*eased(-1.65,1.1,u)
  const force=eased(-2,-.65,u)*(1-eased(.15,1.85,u))
  const motion=fish.jawPose.motion
  q.z=.104*.035*motion.y*(1+force*.63)*sin(phase+motion.x-(.5-tip)*5.5+beat)
 }
 fish.jawPose.deform(q)
 return {point:q.multiplyScalar(scale).applyQuaternion(o.quaternion).add(p),
  rotation:o.quaternion,halfHeight:scale*drop*.5,
  halfWidth:scale*width,forward:v(1,0,0).applyQuaternion(o.quaternion)}
}
function escapePath(h,time,out){
 const r=time-h.hit,u=r/h.tempo
 out.copy(h.aim).addScaledVector(h.forward,r*h.flee*(.44+.56*eased(-1.8,-.1,u)))
 // A fish which reacts early can clear both dental arcs.
 out.addScaledVector(h.flank,h.jink*eased(-.54,.05,u))
 out.y+=.21*sin(r*2.35)*eased(-.18,-1.8,u)+abs(h.jink)*.59*eased(-.51,.03,u)
 if(u>0)out.y+=eased(0,1.22,u)*.91
 return out
}
function jawContact(h){
 // Sweep the actual open jaws in small time steps independent of display FPS.
 for(let i=-18;i<=9;i++){
  let time=h.hit+h.tempo*i/60
  const mouth=mouthAt(h,time)
  const prey=escapePath(h,time,v())
  keepOutside(prey)
  const q=prey.sub(mouth.point).applyQuaternion(mouth.rotation.invert())
  if(abs(q.x)<.047*h.prey.len+.022&&abs(q.y)+.06*h.prey.len<mouth.halfHeight&&abs(q.z)<mouth.halfWidth*.68)return time
 }
 return Infinity
}
function beginHunt(model,time,preferred){
 const big=model===mega,fast=model===blacktip,wide=model===hammer
 const tempo=big?1.42:fast?.76:1
 const hit=time+4.65*tempo
 const candidates=hunters.filter(i=>i.model===model&&!i.hunt)
 if(!candidates.length)return liveHunts.find(h=>h.fish.model===model)
 let best=-Infinity,fish
 for(const i of candidates){
  const pos=i.basePath(hit+2),x=R-Math.hypot(pos.x-R,pos.z)
  const near=pos.distanceTo(camera.position)
  const score=(preferred===i?100:0)-.48*min(near,31)-(i.bites||0)*2.7-abs(pos.y-2.65)-.61*abs(x+5.43)
  if(score>best){fish=i;best=score}
 }
 const burst=big?3.35:fast?1.86:2.79
 const h={fish,tempo,hit,burst,steer:v(),flank:v(),sweep:0,lift:big?.37:fast?.08:.19}
 fish.hunt=h
 const mouth=mouthAt(h,hit)
 h.flank.crossVectors(mouth.forward,v(0,1,0)).normalize()
 const start=mouthAt(h,time)
 const ideal=mouth.point.clone().addScaledVector(mouth.forward,-1.44*tempo)
 let cost=Infinity,initial=v()
 // Choose a visible-sized, living fish from a nearby school, never a proxy sprite.
 for(const g of schools){
  if(g.pod||g.showcase)continue
  const clock=schoolTime(g,time)
  const arc=(g.s0+g.speed*clock)/R
  if(loc(arc*R,g.x0,g.y0).distanceToSquared(ideal)>21*21)continue
  for(const f of g.members){
   if(f.chase||f.eaten)continue
   fieldPoint(g,f,time,initial,true,clock)
   const size=big?.68:fast?.23:wide?.34:.46
   const separation=initial.distanceTo(start.point)
   const price=initial.distanceTo(ideal)+(big?15:8)*abs(size-f.len)+max(0,1.38-separation)*3
   if(price<cost){cost=price;h.group=g;h.prey=f;h.origin=initial.clone()}
  }
 }
 if(!h.prey){fish.hunt=null;return null}
 h.prey.chase=h
 const side=clamp(-1,1,h.origin.clone().sub(ideal).dot(h.flank))
 const turn=Math.sign(side)||1
 h.sweep=-turn*(wide?.69:fast?.18:big?.48:.34)
 h.steer.addScaledVector(h.flank,side*(wide?.53:big?.62:.27))
 h.steer.y=clamp(-.29,.33,(h.origin.y-ideal.y)*.21)
 const strike=mouthAt(h,hit)
 h.aim=strike.point
 h.forward=strike.forward
 h.flee=fast?.67:big?1.07:.79
 const attempts=hunters.reduce((n,i)=>n+(i.model===model?i.bites||0:0),0)
 const dodge=attempts>0&&(attempts%3===2||sin(time*3.61+huntIndex*4.02)>.86)
 fish.bites=(fish.bites||0)+1
 h.jink=turn*(dodge?strike.halfWidth+.49:.06*strike.halfWidth)
 h.caught=jawContact(h)
 liveHunts.push(h)
 huntIndex++
 return h
}
function retireHunts(time){
 for(let i=liveHunts.length-1;i>=0;i--){
  const h=liveHunts[i],r=time-h.hit
  if(r>14*h.tempo){
   h.fish.hunt=null
   h.prey.chase=null
   if(isFinite(h.caught)){
    h.prey.eaten=true
    h.group.hasCatch=true
   }
   liveHunts.splice(i,1)
  }
 }
}
// A catch is rare. Only revisit the members of an offscreen school
// after a successful hunt, and only once until the next catch.
function restoreSchool(g){
 if(!g.hasCatch)return
 for(const f of g.members)f.eaten=false
 g.hasCatch=false
}
// Plan once from the last complete set of poses. The overhead lens and
// tunnel cameras share these decisions, including the prey chosen below.
function advanceReef(time){
 const active=!wing||scene.visible
 if(active){
  reefWorld.station=wing||watch||upper.deck?null:s
  reefWorld.offset=offset
  reefWorld.eye=floorY(s)+eye
  for(const pilot of pilots)advancePilot(pilot,time,reefWorld)
 }
 advanceHunts(time,active)
}
function advanceHunts(time,active){
 retireHunts(time)
 if(time>=nextHunt){
  // Skip unseen pursuits while inside a gallery. Keep the normal
  // cadence so returning through the door doesn't trigger a catch-up.
  if(active){
   const sequence=[whiteShark,hammer,blacktip,mega,whiteShark,blacktip,hammer]
   beginHunt(sequence[huntIndex%sequence.length],time)
  }
  nextHunt=time+15+5*(.5+.5*sin(time*7.73))
 }
}
function clearHunts(){
 for(const h of liveHunts){h.prey.chase=null;h.fish.hunt=null}
 for(const g of schools)restoreSchool(g)
 for(const fish of hunters)fish.bites=0
 liveHunts.length=0;watch=null;huntIndex=0;nextHunt=9
}
function preyMotion(h,time,out){
 const u=(time-h.hit)/h.tempo
 if(time>=h.caught){
  const m=mouthAt(h,time)
  const swallow=eased(0,.28*h.tempo,time-h.caught)
  out.copy(m.point).addScaledVector(m.forward,-swallow*(.135*h.fish.length+.4*h.prey.len))
  return true
 }
 if(u>=5)return false
 const blend=eased(-4.65,-1.15,u)*(1-eased(.7,5,u))
 out.lerp(escapePath(h,time,v()),blend)
 keepOutside(out)
 return u<1
}
function keepOutside(out){
 const radius=Math.hypot(out.x-R,out.z)
 const edge=R-radius,s=R*Math.atan2(-out.z,R-out.x)
 const clearance=3.07+expansion(s)
 if(abs(edge)<clearance&&out.y<clearance+1+floorY(s)){
  // Follow the round roof when a fish turns back over the glass.
  out.y=max(out.y,floorY(s)+.96+sqrt(max(0,clearance**2-edge**2)))
 }
 out.y=clamp(min(.28,.28+floorY(s)),8.62,out.y)
}
function scatter(h,f,time,out){
 const u=(time-h.hit)/h.tempo
 if(u < -1.8||u>4.8)return
 const d2=out.distanceToSquared(h.aim),range=h.fish.model===mega?7.34:5.42
 if(d2>range*range)return
 const d=sqrt(d2),lag=.17*sin(f.phase*13.1)+.09*d
 const strength=eased(-1.48+lag,-.12+lag,u)*(1-eased(.56+lag,4.6,u))
 const thrust=strength*(1-eased(.32,range,d))*(range*.52)
 if(thrust<=0)return
 const flee=delta.subVectors(out,h.aim)
 const axial=flee.dot(h.forward)
 flee.addScaledVector(h.forward,.32-axial*.75)
 flee.y+=.55*sin(f.phase+3*f.u)
 // Nearby fish turn across the predator's approach before regrouping.
 const depth=flee.dot(h.flank)
 flee.addScaledVector(h.flank,.74*Math.tanh(depth*3.2+.16*sin(f.phase)))
 out.addScaledVector(flee,thrust/sqrt(.28+flee.lengthSq()))
 keepOutside(out)
}
const eye=1.58
const viewerAt=(station,side)=>loc(station,side,floorY(station)+eye)
let offset=0,t=0,s=0,yaw=0,pitch=0
let zoom=1,zoomGoal=1
function baseZoom(){
 if(watch?.play)return min(.5,.9*camera.aspect)
 if(wing?.lens)return wing.lens.floor
 if(watch?.windowId==='blue'||watch?.windowId==='whale')return whaleZoomFloor(camera.aspect)
 if(isCrabShot(wing?.view))return .36
 if(watch?.sub)return .32
 if(wing?.view==='stream')return clamp(.31,1,camera.aspect*.84)
 if(wing?.view==='pirarucu')return min(.43,.58*camera.aspect)
 // Let the tracking lens fit a broadside pass on a narrow portrait screen.
 if(wing?.view==='elasmo'||wing?.view==='mosa-pass')return min(.36,.18*camera.aspect)
 if(wing?.view==='cretaceous')return clamp(.27,.777,camera.aspect*.696)
 if(wing&&eastWing.some(a=>a.id===wing.view))return clamp(.34,1,camera.aspect*1.321)
 if(wing?.view==='cascade')return cascadeZoom(camera.aspect)
 if(wing&&byRoom.has(annex.targets.get(wing.view)?.info.room))return .36
 if(streamViews.includes(wing?.view))return .38
 if(shoreAnimal(wing?.view)==='cuttlefish')return clamp(.28,1,camera.aspect*(reduced?.61:.97))
 if(bayViews.includes(wing?.view)){
  if(wing.view==='meadow'||reduced&&wing.view!=='rabbitfish')return clamp(.31,1,camera.aspect*(reduced?.85:1.061))
  return .41
 }
 if(wing?.view==='eagle-ray')return max(.45,min(1,camera.aspect*1.16))
 if(watch?.manualWindow||watch?.family&&!watch.encounter)return .54
 if(wing?.view==='flower-pool')return clamp(.51,.925,camera.aspect*1.56)
 if(wing?.view==='spirals')return clamp(.352,.862,camera.aspect*.567)
 if(spiralWindows.includes(wing?.view))return clamp(.37,.989,camera.aspect*.873)
 if(bloomWindows.includes(wing?.view))return clamp(.36,.882,camera.aspect*.86)
 if(caseOverviews.has(wing?.view))return clamp(.49,1,camera.aspect*1.18)
 if(watch?.savedZoom)return min(1,watch.savedZoom)
 if(wing||(!watch&&s===entrance&&facingDoor()))return min(1,max(.63,camera.aspect*1.26))
 if(!watch&&!dive&&camera.aspect<.82&&abs(distance(s,0))<4.4){
  const narrow=1-eased(.38,.82,camera.aspect)
  return 1-.309*narrow*(1-eased(0,4.4,abs(distance(s,0))))
 }
 if(!watch&&s===wreckStation)return wreckZoom(camera.aspect,camera.fov)
 // Preserve the pod's full horizontal spread on portrait screens.
 if(watch?.specimen?.model!==orca)return 1
 return clamp(.54,1,camera.aspect*Math.tan(camera.fov*PI/360)/.68)
}
function reefZoom(ratio=watch.ratio){
 const model=watch.specimen.model,den=model===moray
 const tan=Math.tan(camera.fov*PI/360)
 if(model===clown)return clamp(1,zoomLimit(),tan*min(3.31,camera.aspect/.32))
 const shot=watch.specimen.portrait
 if(shot){
  const dist=watch.reef.distanceTo(viewerAt(s,offset))
  // Leave room for the whole route when the camera is stationary.
  const framing=reduced?(model==='lionfish'?.44:model==='crab'?.55:den?.78:.63):1
  return clamp(1,zoomLimit(),framing*portraitZoom(shot,dist,camera.aspect,camera.fov))
 }
 const span=watch.reef.distanceTo(viewerAt(s,offset))*2*tan
 if(watch.mantle){
  const {width,height}=watch.mantle
  return clamp(1,zoomLimit(),ratio*span*min(1/height,camera.aspect/width))
 }
 if(watch.specimen.den)return clamp(1,zoomLimit(),span*min(1.18,camera.aspect/(.61*watch.specimen.length)))
 return clamp(1,zoomLimit(),span*min(1/(den?.76:1.98),camera.aspect/(den?1.13:1.91)))
}
function habitatZoom(){
 // Let portrait screens open nearer the stream. Pinching out can still
 // recover both ends of the tank at the original minimum zoom.
 if(wing.view==='stream')return max(baseZoom(),min(.62,1.36*camera.aspect))
 if(isCrabShot(wing.view))return max(baseZoom(),crabFrame(t,wing.view==='crab-feed',camera.aspect,camera.fov,reduced,crabLens).zoom)
 if(wing.view==='chambers')return max(baseZoom(),2*Math.tan(camera.fov*PI/360)*3.07*min(1/3.69,camera.aspect/3.39))
 if(wing.showDive||wing.view==='penguin-swim'){
  if(reduced)return max(baseZoom(),min(1.26,camera.aspect*1.24))
  return max(baseZoom(),penguinFrame().zoom)
 }
 if(wing.view==='eagle-ray')return watchLagoon()
 if(wing.view==='adelie')return max(baseZoom(),adelieZoom(camera.aspect,camera.fov,reduced))
 if(annex.targets.has(wing.view)){
  const target=annex.targets.get(wing.view)
  if(target.flightZoom&&!reduced&&wing.focusRange){
   return clamp(baseZoom(),zoomLimit(),target.flightZoom(t,wing.focusRange,camera.aspect,camera.fov))
  }
  if((target.meadow||target.glide)&&!reduced)return bayZoom()
  const [fixed,height,width]=reduced?target.still:target.tracking
  // Keep small subjects readable as they move between the pane and the
  // gravel. Manual zoom and reduced-motion portraits stay at a fixed lens.
  const distance=!reduced&&(target.info?.closeGeometry||wing.view==='ayu')&&wing.focusRange||fixed
  return max(baseZoom(),2*Math.tan(camera.fov*PI/360)*distance*min(1/height,camera.aspect/width))
 }
 if(isMacro(wing.view)){
  if(wing.view==='seahorse-strike')return max(baseZoom(),annex.pivotFeed.zoom(wing.focusRange??.733,camera.fov,camera.aspect,reduced))
  if(isShore(wing.view)){
   const cuttle=shoreAnimal(wing.view)==='cuttlefish'
   if(cuttle&&!reduced&&wing.focusRange){
    const d=annex.cuttleHunt.detail,close=wing.view==='cuttle-strike'
    const width=close?.689-.129*d:.689+.233*d
    const height=close?.37-.097*d:.37+.044*d
    return max(baseZoom(),2*Math.tan(camera.fov*PI/360)*wing.focusRange*min(1/height,camera.aspect/width))
   }
   const frame=2*Math.tan(camera.fov*PI/360)*(cuttle?.904:.889)
   const density=cuttle?(reduced?min(1.59,camera.aspect/1.39):min(2.63,camera.aspect/.702)):
     reduced?min(1.95,camera.aspect/.406):min(2.15,camera.aspect/.269)
   return max(baseZoom(),frame*density)
  }
  const snail=wing.view==='nudibranch'
  const film=2*Math.tan(camera.fov*PI/360)*(snail?.751:.737)
  const density=snail?(reduced?min(4.8,camera.aspect/.305):min(9.33,camera.aspect/.147)):min(3.06,camera.aspect/.214)
  return max(baseZoom(),film*density)
 }
 if(caseOverviews.has(wing.view)){
  if(wing.view===shoreViews.cuttlefish||wing.view===shoreViews['garden-eel'])return baseZoom()
  return max(baseZoom(),min(1.17,4.4*Math.tan(camera.fov*PI/360)*camera.aspect/2.97))
 }
 const factor=annexStops[wing.view]?.[4]
 if(!factor)return baseZoom()
 if(wing.view==='seal-close'&&!reduced&&sealLens.range){
  return max(baseZoom(),sealZoom(sealLens,camera.aspect,camera.fov))
 }
 if(wing.shoalSlot!=null&&wing.focusRange)return max(baseZoom(),shoalZoom(wing,camera.fov,camera.aspect))
 if(wing.view==='pirarucu'&&wing.focusRange)return max(baseZoom(),pirarucuZoom(wing,camera.fov,camera.aspect))
 if(wing.view==='arowana'&&wing.focusRange){
  const fit=wing.focusRange*Math.tan(camera.fov*PI/360)*min(1.47,1.18*camera.aspect)
  const crop=1+(wing.surfaceLook??0)*min(.38,.38*camera.aspect)
  return max(baseZoom(),min(factor,fit)*crop)
 }
 if(wing.view==='king-family'){
  // Keep both outer tails in frame as the chick turns. Portrait
  // displays get a wider vertical field, so fit the ledge horizontally.
  const fit=5.11*camera.aspect*Math.tan(camera.fov*PI/360)
  return max(baseZoom(),min(factor,fit))
 }
 if(otterShot(wing.view)){
  if(wing.view==='otter-paws'&&!reduced&&otterLens.range)return max(baseZoom(),pawZoom(otterLens,camera.aspect,camera.fov))
  if(!reduced&&otterLens.range)return max(baseZoom(),otterZoom(otterLens,camera.aspect,camera.fov))
  const fit=camera.aspect*Math.tan(camera.fov*PI/360)*1.45
  return max(baseZoom(),min(1.46,fit))
 }
 return max(baseZoom(),factor*min(1,camera.aspect*1.14))
}
function abyssZoom(){
 if(dive==='lure-shrimp')return lureZoom(camera.aspect,camera.fov)
 if(Object.hasOwn(twilightViews,dive))return twilightZoom(dive,camera.aspect,camera.fov)
 const factor=deepViews[dive][3]
 const tangent=Math.tan(camera.fov*PI/360)
 if(dive==='isopod')return clamp(1,5,factor*min(1.077,camera.aspect*tangent))
 if(dive==='medusa')return clamp(1,5,factor*tangent*min(1.732,camera.aspect*2.04))
 return factor===1?1:max(1,factor*min(1,camera.aspect*1.17))
}
function resize(){
 const atDeep=dive&&zoomGoal===abyssZoom()
 const atBase=zoomGoal===baseZoom(),lastAspect=camera.aspect
 camera.aspect=innerWidth/innerHeight
 camera.fov=60+max(0,1.18-camera.aspect)*24
 zoom=clamp(baseZoom(),zoomLimit(),zoom)
 zoomGoal=watch?.reef?reefZoom():atBase?baseZoom():clamp(baseZoom(),zoomLimit(),zoomGoal)
 if(watch?.mantle&&lastAspect!==camera.aspect)zoom=zoomGoal
 if(watch?.dial)zoomGoal=armillaryZoom(camera.aspect,camera.fov)
 if(watch?.play&&lastAspect!==camera.aspect){
  offset=playSide(camera.aspect)
  zoom=zoomGoal=playPower()
 }
 if(watch?.canyon==='canyon-shoal'&&lastAspect!==camera.aspect){
  const ratio=zoomGoal/watch.savedZoom
  watch.savedZoom=canyonZoom(camera.aspect,camera.fov)
  zoom=zoomGoal=clamp(baseZoom(),zoomLimit(),ratio*watch.savedZoom)
 }
 if(atDeep)zoom=zoomGoal=abyssZoom()
 if(watch?.shelf&&lastAspect!==camera.aspect){
  const ratio=zoomGoal/watch.savedZoom
  watch.savedZoom=intertidal.frame(watch.shelf,t,viewerAt,camera,reduced).zoom
  zoom=zoomGoal=clamp(baseZoom(),zoomLimit(),ratio*watch.savedZoom)
 }
 if(watch?.bait&&lastAspect!==camera.aspect){
  const ratio=zoomGoal/watch.savedZoom
  watch.savedZoom=watch.schoolId?schoolWindow(watch.schoolId,camera.aspect,camera.fov,!!watch.tracking).zoom:baitWindow(camera.aspect,camera.fov).zoom
  zoom=zoomGoal=clamp(baseZoom(),zoomLimit(),ratio*watch.savedZoom)
 }
 if(watch?.growth&&watch.still&&lastAspect!==camera.aspect){
  const ratio=zoomGoal/watch.savedZoom
  watch.savedZoom=emperorStillZoom(watch.growth,watch.range,camera)
  zoom=zoomGoal=clamp(baseZoom(),zoomLimit(),ratio*watch.savedZoom)
 }
 if(wing?.view&&!wing.freeLens)zoomGoal=habitatZoom()
 if(lastAspect!==camera.aspect&&wing?.view&&!wing.freeLens)zoom=zoomGoal
 camera.zoom=zoom;camera.updateProjectionMatrix()
 resizeBuffer()
}
// A change in render scale has no effect on the visitor's field of view.
function resizeBuffer(){
 const ratio=level*renderRatio(graphics,innerWidth,innerHeight,devicePixelRatio)
 renderer.setDrawingBufferSize(innerWidth,innerHeight,ratio)
 waterPass.geometry=waterGrids[waterQuality(level,innerHeight*ratio,graphics.id)]
 bubbleScale.value=clamp(.7,1.65,innerHeight*ratio/900)
}
addEventListener('resize',resize)
let lightTime=-Infinity
const macroOptics=macroFocus()
const polarPortraits=new Map([['king-family',4.61],['gentoo-pair',4.67],['adelie',5.51]])
const upper=new Overlook()
const walkTips=$('tips').firstElementChild.textContent,touchTips=$('small').textContent
const upperButton=$('overlook'),diagonal=$('diagonal'),nextTank=$('nextTank')
const deckPitch=$('deckPitch'),tilt=$('tilt'),orbitSlider=$('orbit'),deckYaw=$('deckYaw')
function swivel(value){
 upper.swivel(value)
 orbitSlider.value=upper.goal
 deckYaw.querySelector('output').value=(upper.goal>0?'+':'')+Math.round(upper.goal)+'°'
 dirty=true
}
function deckControls(){
 const active=!!upper.deck,angled=active&&upper.tilt!=null
 document.body.classList.toggle('above',active)
 $('tips').firstElementChild.textContent=active?'드래그 이동　휠 확대　0 구도 초기화　Esc 관람석으로':walkTips
 $('small').textContent=active?'드래그 이동　·　두 손가락 줌　·　생물 터치 도감':touchTips
 function setButton(button,on,label,key){
  button.setAttribute('aria-pressed',String(on))
  button.querySelector('span').textContent=on?'관람석으로':label
  button.title=(on?'관람석으로':label)+' ('+key+')'
 }
 setButton(upperButton,active&&!angled,'위에서 보기','V')
 setButton(diagonal,angled,'대각선','X')
 deckPitch.hidden=deckYaw.hidden=!angled
 if(angled){
  swivel(upper.goal)
  tilt.value=upper.elevation
  deckPitch.querySelector('output').value=tilt.value+'°'
 }
 nextTank.hidden=!active||upper.tanks.length<2
 if(!nextTank.hidden){
  nextTank.querySelector('span').textContent=upper.deck.label
  nextTank.setAttribute('aria-label',upper.deck.label+' · 다음 수조 보기')
  nextTank.title='다음 수조 · '+upper.tanks[(upper.tanks.indexOf(upper.deck)+1)%upper.tanks.length].label
 }
 dirty=true
}
const passageModels=new Set([whale,blueWhale,mega,liv,mosa,whaleShark,manta,whiteShark,hammer,squid,orca,dolphin])
function passageFocus(){
 if(watch?.schoolId)return new SchoolFocus(schoolPortraits.get(watch.schoolId),watch.bait,!!watch.tracking,schoolTime)
 const info=watch?.specimen??watch?.finished?.specimen
 if(!info||watch.play||!passageModels.has(info.model))return null
 if(info.model===orca&&!watch.family)
  return PassageFocus.group(info,loc(podStation,15.72,3.4),PI/2-podStation/R,21)
 return new PassageFocus(info,watch.companion,info===mantaRay)
}
function leaveDeck(resume=false){
 if(!upper.deck)return
 const follow=upper.deck.follow
 upper.sky?.removeFromParent()
 upper.deck=null
 upper.pond=null
 if(follow){
  sky.visible=true
  horizon.visible=false
  passageRange.value.z=0
 }
 // Changing destinations also closes the deck. Only restart a pass
 // when the visitor explicitly returns to the window they were using.
 if(resume&&follow&&!watch?.sub){
  const info=follow.subject,pan=watch.pan??watch.finished?.pan
  if(pan instanceof PassCamera){
   const pane=pan.resume(info,t,camera.aspect)
   s=pane.station;offset=pane.offset
   watch={specimen:info,pan,openWater:true,windowId:watch.windowId}
  }else if(pan instanceof PelagicLens||pan instanceof PodLens){
   pan.last=null
   if(pan instanceof PodLens){
    const pane=podWindow(info.model===orca?pod:dolphins,t,viewerAt,camera.aspect,info)
    s=pane.station;offset=pane.side
    pan.start=t
   }else if(Number.isFinite(pan.end))pan.end=t+14
   watch={specimen:info,pan,openWater:true,windowId:watch.windowId,family:info.model,clear:true}
  }
 }
 deckControls()
}
function enterDeck(saved,elevation=null,koiIndex=saved?.koiIndex){
 upper.tilt=elevation
 if(auto)walk(false)
 themes.stop()
 entering=false;joining=false;trip=null;vx=vz=glide=0
 showInfo(null);showHelp(false)
 if(wing){
  const [room,key]=tankAt(wing,yaw,nearCase())
  const tanks=annex.decks.get(room)
  upper.select(tanks,saved?.key??key)
 }else if(dive){
  upper.select([{room:6,key:'abyss',group:observatory.scene,x:0,z:-3.6,top:5.27,width:19,depth:19}])
 }else{
  const center=loc(s,offset,0)
  upper.select([{room:1,key:'ring',group:scene,x:center.x,z:center.z,top:8.84,
   width:38,depth:35,heading:-s/R,follow:passageFocus()}])
 }
 if(upper.deck.room===19&&Number.isInteger(koiIndex)&&pondFish[koiIndex]){
  upper.pond=new PondView(pondFish,koiIndex)
  upper.reset()
 }
 if(saved)upper.restore(saved)
 updateArea()
 deckControls()
 hints()
}
function toggleDeck(elevation){
 themes.stop()
 if(!reduced)canvas.animate([{opacity:.38},{opacity:1}],{duration:240,easing:'ease-out'})
 if(!upper.deck)return enterDeck(null,elevation)
 if((upper.tilt==null)===(elevation==null))return leaveDeck(true)
 upper.tilt=elevation
 upper.pitchGoal=null
 upper.dx=upper.dz=upper.turn=upper.goal=0
 deckControls()
 hints()
}
upperButton.onclick=()=>toggleDeck(null)
diagonal.onclick=()=>toggleDeck(Number(tilt.defaultValue))
tilt.oninput=()=>{
 upper.incline(Number(tilt.value))
 deckPitch.querySelector('output').value=tilt.value+'°'
 dirty=true
 hints()
}
orbitSlider.oninput=()=>{swivel(Number(orbitSlider.value));hints()}
orbitSlider.onpointerup=tilt.onpointerup=e=>e.currentTarget.blur()
nextTank.onclick=()=>{upper.next();showInfo(null);updateArea();deckControls();hints()}

function calfBreath(){
 // The dedicated family tour has its own cues. In the tunnel release
 // the air just before the calf crests, including on a view from above.
 if(watch?.companion||!humpbackCalf.o.visible)return
 const phase=passes.crest(t)
 const age=10+familyPeriod*(phase-Math.round(phase))
 if(age>=7.8&&age<17)whaleBubbles.update(null,humpbackCalf.o,age,lighting.value.y,t,!!upper.deck)
}
function drawDeck(){
 const {room,group,advance,follow}=upper.deck
 if(roomPaint.needs(1<<room)&&roomGate.wait(1<<room,firstPaint))return
 uT.value=t
 if(room===1){
  scene.visible=true
  advanceReef(t)
  if(follow){
   const h=follow.subject.hunt
   follow.sample(t,h?t+timeGain(h,t-h.hit):t)
   sky.visible=false
   horizon.visible=true
   passageRange.value.set(follow.center.x,follow.center.z,follow.range)
  }
 }
 if(upper.pond){
  advance(t)
  upper.pond.sample(t)
 }
 const lens=upper.frame(camera.aspect,lighting.value.y)
 if(room===6)observatory.animate(t)
 else{
  clocks.night.value=lighting.value.y
  clocks.growth.value=reduced?-1:t-growthStart
  if(room!==9||lightTime===-Infinity)waterFrame()
  if(room===1){
   // Keep the normal tracking shot intact, but cull the sea from the
   // upper lens. A close-up's visibility filters would hide other fish.
   const saved=watch,aim=windowAim,station=s
   windowAim=null
   if(!follow?.school)watch=null
   // Use the swimmer's sector for schools and light, but never move
   // the visitor's map marker or the saved perspective camera.
   if(follow)s=R*Math.atan2(-follow.center.z,R-follow.center.x)
   camera.position.copy(lens.position)
   uniforms.depthMix.value=depth01(s)
   intertidal.prepare(camera,t)
   viewBounds(lens)
   for(const {shell} of walkway)shell.setDrawRange(0,Infinity)
   sky.position.copy(lens.position)
   for(const animate of anim)animate(t)
   if(follow&&saved.companion)whaleBubbles.update(follow.subject.o,saved.companion.o,saved.sub.lens.age(t),lighting.value.y,t,true)
   else calfBreath()
   if(follow&&saved.sub?.lens instanceof FilterLens)feedAtWindow(follow.subject,saved.sub.lens)
   if(giantSquid.o.visible&&inView(giantSquid.o.position,giantSquid.length*.68))giantSquid.o.userData.jet.commit()
   skylight.render(renderer,lens.position,lighting.value,graphics.shadows,follow?.center)
   court.expose(lens.position)
   watch=saved;windowAim=aim;s=station
  }else{
   if(!upper.pond)advance(t)
   skylight.aim(lens.position,lighting.value)
  }
  fishDetail(lens,renderer.domElement?.height,upper.pond?.subject??follow?.subject,group)
  if(room===1)jellyDetail(lens,renderer.domElement?.height)
 }
 exposeScene()
}
function waterFrame(){
 // The slowly moving light pattern is common to all cameras. Reuse it
 // between updates without throttling animation, input or the main pass.
 if(t>=lightTime&&t-lightTime<graphics.interval)return
 waterPass.geometry=waterGrids[waterQuality(level,renderer.domElement?.height,graphics.id)] // respect offscreen sizes
 renderer.setRenderTarget(light);renderer.render(pass,flat);renderer.setRenderTarget(null)
 lightTime=t
}
function exposeScene(photo=false){
 const fullQuality=photo||level===1
 if(upper.deck){
  macroOptics.release()
  renderer.render(upper.deck.group,upper.camera)
  return
 }
 const lens=watch?.sub?.lens
 if(!photo&&!graphics.focus){
  macroOptics.release()
  renderer.render(dive?observatory.scene:world,camera)
 }else if(lens instanceof NestLens||lens instanceof MandarinLens||lens instanceof BurrowLens){
  macroOptics.render(renderer,world,camera,lens.focus(watch.specimen.o),lens.aperture,fullQuality)
 }else if(watch?.eyeStudy){
  const range=camera.position.distanceTo(watch.reef)-.2
  macroOptics.render(renderer,world,camera,range,.016*eased(3.,8.,camera.zoom),fullQuality)
 }else if(watch?.growth&&watch.pan){
  // Focus on the actual swimmer after avoidance, preserving sharp fin tips.
  // When zooming out, bring the surrounding coral back into focus as well.
  const fish=watch.specimen
  const range=camera.position.distanceTo(fish.o.position)
  const size=fish.length*camera.projectionMatrix.elements[5]/(range*min(1,camera.aspect))
  const aperture=(fish.length<.1?.021:.012)*T.MathUtils.smoothstep(size,.33,1.45)
  macroOptics.render(renderer,world,camera,range,aperture,fullQuality)
 }else if(wing?.view==='seahorse-strike'&&!reduced){
  macroOptics.render(renderer,world,camera,wing.focusRange,.007,fullQuality)
 }else if(wing?.view==='discus-fry'&&!reduced){
  macroOptics.render(renderer,world,camera,wing.focusRange,.011,fullQuality)
 }else if(wing?.view==='arowana'&&!reduced){
  macroOptics.render(renderer,world,camera,wing.focusRange,.0038+.0052*wing.surfaceLook,fullQuality)
 }else if(!reduced&&(wing?.view==='tree-frog'||wing?.view==='dragonfly')){
  macroOptics.render(renderer,world,camera,wing.focusRange,.014,fullQuality)
 }else if(!reduced&&annex.targets.get(wing?.view)?.info?.closeGeometry){
  macroOptics.render(renderer,world,camera,wing.focusRange,.011,fullQuality)
 }else if(!reduced&&(wing?.view==='salamander-face'||wing?.view==='ayu')){
  macroOptics.render(renderer,world,camera,wing.focusRange,wing.view==='ayu'?.023:.012,fullQuality)
 }else if(wing?.view==='crab-feed'){
  macroOptics.render(renderer,world,camera,crabLens.focus,reduced?.005:.016,fullQuality)
 }else if(wing&&polarPortraits.has(wing.view)){
  macroOptics.render(renderer,world,camera,polarPortraits.get(wing.view),.012,fullQuality)
 }else if(!reduced&&wing&&(wing.showDive||wing.view==='penguin-swim')){
  macroOptics.render(renderer,world,camera,polarLens.focus,.013,fullQuality)
 }else{
  macroOptics.release()
  renderer.render(dive?observatory.scene:world,camera)
 }
}
function animateTunnel(){
 sky.position.copy(camera.position)
 for(const update of anim)update(t)
 calfBreath()
 // Keep the tentacle contact tests even when the squid is outside the lens.
 if(giantSquid.o.visible&&inView(giantSquid.o.position,giantSquid.length*.68))
  giantSquid.o.userData.jet.commit()
 skylight.render(renderer,camera.position,lighting.value,graphics.shadows)
 court.expose(camera.position)
}

// The central stop starts right in the open doorway. Bind the buffers
// behind the visitor under the opening screen. A single tiny viewport
// primes both sides of the arch without advancing time or moving the eye.
function primeDoorway(){
 const pose=camera.quaternion.clone(),fov=camera.fov,zoom=camera.zoom
 const viewport=renderer.getViewport(new T.Vector4())
 const inside=annex.root.visible
 try{
  camera.rotation.y+=PI
  camera.fov=120;camera.zoom=1;camera.updateProjectionMatrix()
  viewBounds()
  scene.visible=true;annex.root.visible=false
  animateTunnel()
  syncVisible(scene)
  fishDetail(camera,renderer.domElement.height)
  jellyDetail(camera,renderer.domElement.height)
  renderer.setViewport(0,0,2,2)
  renderer.render(world,camera)
 }finally{
  renderer.setViewport(viewport)
  scene.visible=false;annex.root.visible=inside
  camera.quaternion.copy(pose);camera.fov=fov;camera.zoom=zoom
  camera.updateProjectionMatrix()
  viewBounds()
 }
}
function draw(){
 // Close both mouths when leaving a feeding camera, even on pause.
 filterFeeder.o.material.uniforms.feast.value.set(0,0,0,0)
 mantaRay.o.material.uniforms.feast.value.set(0,0,0,0)
 food.hide()
 whaleBubbles.hide()
 if(upper.deck||dive)pendingRooms(0)
 if(upper.deck)return drawDeck()
 if(dive){
  if(roomPaint.needs(abyss)&&roomGate.wait(abyss,firstPaint))return
  camera.position.set(0,0,0)
  camera.rotation.set(.17+pitch,-s/R+.026+yaw,0,'YXZ')
  uT.value=t
  observatory.animate(t)
  updateArea()
  exposeScene()
  return
 }
 advanceReef(t)
 for(const {shell,clear} of walkway)shell.setDrawRange(0,watch?.clear?clear:Infinity)
 if(watch?.specimen){
  // Keep the observer inside the tunnel, following the open-water pass
  // along the walkway. The reef close-up stays at its original window.
  const f=watch.specimen
  if(watch.rays){
   const mid=gardenRay(t).lerp(rayCompanion.route(t),.5)
   s=R*Math.atan2(-mid.z,R-mid.x)-3.88
  }else if(watch.direction){
   const p=f.route(t)
   const at=R*Math.atan2(-p.z,R-p.x)+watch.lead
   // Stop tracking at the last unobstructed pane before a closed arch.
   // Resume by selecting a visible individual in another section.
   const window=tunaWindow(at,watch.direction)
   s=window.station
   watch.pan.panRate=window.panRate
   if(window.done)watch={still:true,openWater:true,clear:true}
  }
 }else if(watch&&!watch.still)trackHunt()
 confine()
 uniforms.depthMix.value=depth01(s)
 if(wing)camera.position.set(wing.x,eye+(wing.lift||0)+deckY(wing.x,wing.d)-annex.origin.y,-wing.d).applyAxisAngle(upAxis,annexYaw).add(annex.origin)
 else camera.position.copy(viewerAt(s,offset))
 intertidal.prepare(camera,t)
 if(watch?.tracking){
  const g=watch.tracking
  aimSchool(schoolOrbit(g,g.members[0],schoolTime(g,t),one))
 }else if(!reduced&&watch?.schoolId&&schoolPortraits.get(watch.schoolId)?.pilot){
  const g=schoolPortraits.get(watch.schoolId)
  aimSchool(schoolCentre(g,schoolTime(g,t),one,two))
 }
 if(watch?.shelf==='wrasse'&&!reduced){
  const d=intertidal.fish.position.clone().sub(camera.position)
  yaw=tarYaw=Math.atan2(-d.x,-d.z)+s/R-.026
  pitch=tarPitch=Math.asin(d.y/d.length())-.17
 }
 camera.rotation.set(.17+pitch,-s/R+.026+yaw,0,'YXZ')
 uT.value=t
 // Both tanks use the same animated caustics, including direct annex links.
 // The jelly windows are self-lit. Initialise the shared water map
 // once, then skip its full offscreen pass behind their light baffles.
 clocks.night.value=lighting.value.y
 clocks.growth.value=reduced?-1:t-growthStart
 const selfLit=wing&&(bloomAnimals.includes(wing.view)||bloomWindows.includes(wing.view))
 if(!selfLit||lightTime===-Infinity)waterFrame()
 if(!watch?.specimen)viewBounds()
 scene.visible=annex.prepare(camera,frustum,t)
 const prime=firstPaint&&!dataSaver&&!scene.visible&&wing?.view==='gallery'
 const visible=annex.visibleRooms|(scene.visible||prime?tunnel:0)
 // A turn can see several more rooms through a distant doorway. Only
 // the destination itself needs the blocking loader after first paint.
 const required=firstPaint?visible:visible&(wing?1<<section(wing):tunnel)
 const pending=pendingRooms(visible&~required)
 if(roomPaint.needs(required)&&roomGate.wait(required,firstPaint))return
 if(pending){
  if(pending&tunnel)scene.visible=false
  for(const [room,group] of annex.exhibits)if(pending&(1<<room))group.visible=false
 }
 if(prime)primeDoorway()
 if(scene.visible)animateTunnel()
 else skylight.aim(camera.position,lighting.value)
 syncVisible(scene)
 syncVisible(annex.root)
 fishDetail(camera,renderer.domElement?.height,watch?.specimen??annex.targets.get(wing?.view)?.info)
 jellyDetail(camera,renderer.domElement?.height,watch?.specimen)
 exposeScene()
 updateArea()
}
// A small ID render uses the same deformed vertices, alpha masks and depth
// buffer as the visible scene. Even individual shoal members are selectable.
const book=new Map([
 ...eastAnimals.map(a=>[a.id,[a.name,a.text]]),
 ['andrias',['일본장수도롱뇽','납작한 머리의 돌기 사이에 작은 눈이 숨어 있어요. 얼굴을 확대하고 잠시 기다려 보세요. 가끔 하품하듯 입을 크게 벌려요.']],
 ['ayu',['은어','아가미 뒤쪽의 노란 얼룩과 등지느러미 뒤에 달린 작은 기름지느러미를 찾아보세요. 물살을 마주 보며 꼬리를 가볍게 흔들어요.']],
 ['amago',['아마고','등의 검은 점과 옆구리에 흩어진 붉은 점을 찾아보세요. 꼬리로 물살을 받으며 폭포 앞을 지켜요.']],
 ['chub',['피라미','수면 가까이에서 푸른 띠와 주홍빛 지느러미가 번쩍여요. 물살에 맞춰 몸을 기울이는 순간을 기다려 보세요.']],
 ['sculpin',['둑중개류','납작한 머리 양쪽으로 가슴지느러미를 부채처럼 펼쳐요. 돌처럼 가만히 있다가 짧게 앞으로 나아가요.']],
 ['river-crab',['민물게','양쪽 다리를 번갈아 움직이며 바위 곁을 옆으로 오가요. 집게다리까지 합치면 다리가 몇 개일까요?']],
 ['river-shrimp',['민물새우','긴 더듬이를 흔들며 돌 표면을 훑어요. 작은 물고기가 다가오면 뒤로 휙 튀는 모습을 볼 수 있어요.']],
 ['river-snail',['다슬기','이끼 낀 바위에 발을 붙인 채 천천히 움직여요. 뾰족한 껍데기 아래로 뻗은 더듬이를 살펴보세요.']],
 ['kingfisher',['물총새','푸른 등과 주황색 가슴을 지닌 새가 나뭇가지에서 물속을 살펴요. 작은 피라미를 노리고 뛰어들지만 빈 부리로 돌아올 때도 있어요.']],
 ['dipper',['물까마귀','바위에서 몸을 까딱이다 물속으로 뛰어들어요. 물속에서 날개를 저으며 자갈밭의 민물새우를 쫓아요.']],
 ['tree-frog',['청개구리','풀빛 등에 눈을 지나 옆구리로 이어지는 짙은 줄이 있어요. 뒷다리를 쭉 펴고 잎사귀 쪽으로 뛰어올라요.']],
 ['dragonfly',['잠자리','두 쌍의 날개를 펴고 계곡 위를 맴돌다가 나뭇가지 끝에 내려앉아요.']],
 ['strider',['소금쟁이','긴 가운데 다리로 물을 밀고 뒷다리로 방향을 잡아요. 발끝이 눌렀던 자리에 잔물결이 남아요.']],
 ['tadpole',['올챙이','개구리가 되기 전의 모습이에요. 금빛 반점이 있는 둥근 몸 뒤로 얇은 꼬리를 흔들며 잔잔한 물가를 헤엄쳐요.']],
 ['diving-beetle',['물방개','뒷다리를 노처럼 저어 헤엄쳐요. 수면에 배 끝을 내밀고 딱지날개 아래에 공기를 채운 뒤 다시 잠수해요.']],
 ['dugong',['듀공','아래로 굽은 넓은 주둥이로 모래에 뿌리내린 해초를 뜯어요. 주둥이 앞쪽을 따라가다 보면 가는 수염과 콧구멍이 보여요. 숨을 쉴 때는 코끝을 수면 위로 내밀어요.']],
 ['rabbitfish',['흰점독가시치','해초가 무성한 얕은 바다에 사는 물고기예요. 몸 옆에 흰 점이 흩어져 있고 아가미 뒤쪽에는 커다란 검은 점이 있어요.']],
 ...shelfNotes,
 ['chambers',['껍데기 속 30개의 방','앵무조개는 자라면서 껍데기 입구 쪽에 더 큰 방을 만들어요. 자신은 가장 바깥 방에 살고, 안쪽 방에 든 액체와 기체로 물에 뜨는 정도를 조절해요.','전시물 지름']],
 ['armillary',['청동 혼천의','고대 바닷속을 상상해 만든 전시물이에요. 기울어진 축을 따라 해와 달이 움직여요. 야간 조명에서는 가운데 구와 별 모양 눈금이 빛나요.','지름']],
 [whaleShark,['고래상어','넓은 입으로 바닷물을 들이마셔 작은 먹이를 걸러요. 등에는 크림색 반점과 가는 줄무늬가 있고, 흰 배에는 빨판상어가 붙어 있어요.']],
 ['remora',['빨판상어','눈을 가로지르는 검은 줄을 따라 머리 위를 살펴보세요. 등지느러미가 변한 타원형 빨판으로 큰 물고기 몸에 붙어 이동해요. 옆으로 몸을 기울이면 빨판 안쪽의 빗살 같은 주름이 드러나요.']],
 [dolphin,['큰돌고래','무리를 지어 이동해요. 위아래로 물을 밀어내는 꼬리와 동료의 움직임을 따라가는 모습을 살펴보세요.']],
 [moray,['곰치','코끝에 한 쌍 솟은 작은 관으로 물이 들어오면 냄새를 맡아요. 청소새우가 입가를 살피는 동안에는 입을 벌린 채 기다립니다.']],
 [cleaner,['청소새우','긴 흰 더듬이를 흔들며 곰치에게 다가가요. 입이 벌어지면 작은 집게로 입가를 청소하고 바위로 돌아갑니다.']],
 [octopus,['대왕문어','가로로 긴 눈동자 뒤쪽을 보세요. 숨을 쉴 때마다 외투막 가장자리가 벌어지고 눈 아래 깔때기가 움직여요. 몸빛이 붉게 바뀌면 팔 안쪽의 두 줄로 난 빨판도 찾아보세요.','팔 길이']],
 [anemone,['말미잘','바위에 몸을 붙이고 물결에 따라 촉수를 흔들어요. 큰 물고기가 지나가면 흰동가리가 촉수 사이로 숨어듭니다.','지름']],
 [squid,['대왕오징어','머리 양옆에 커다란 눈이 하나씩 있어요. 외투막 안에 물을 채웠다가 깔때기로 뿜어 나아갑니다. 긴 촉수 두 가닥과 팔 여덟 개를 찾아보세요.']],
 [jelly,['바다쐐기해파리','반투명한 갓 아래로 주름진 입팔 네 개가 늘어져요. 갓이 물을 밀어내면 가장자리의 가는 촉수들이 한 박자 늦게 물결쳐요.','우산 지름']],
 [clown,['흰동가리','주황색 몸에 흰 띠가 세 줄 있어요. 가운데 띠는 머리 쪽으로 볼록합니다. 큰 생물이 다가오면 말미잘에 숨었다가 한 마리씩 다시 나와요.']],
 [thor,['토르꼬마새우','말미잘 곁에서 꼬리를 등 위로 치켜들고 몸을 살랑살랑 흔들어요. 흰 반점 둘레에 가느다란 푸른 테가 있어요.']],
 [marlin,['청새치','창처럼 길게 뻗은 위턱과 앞쪽이 높이 솟은 등지느러미가 특징이에요. 푸른 등 아래로 옅은 줄무늬가 이어집니다.']],
 [tuna,['참치 · 참다랑어','등은 짙은 청색이고 배는 은빛이에요. 초승달 모양의 꼬리 앞에 작은 노란 지느러미가 줄지어 있습니다.']],
 [whiteShark,['백상아리','빠른 순간 가속으로 물개나 물고기에 접근해요. 등과 배의 색이 달라 위아래에서 몸을 숨기기 좋습니다.']],
 [hammer,['귀상어','넓은 머리 양끝에 눈이 있어요. 머리 아래의 감각 기관으로 모래에 숨은 먹이의 미약한 전기 신호도 감지합니다.']],
 [blacktip,['블랙팁 상어','등지느러미 끝의 검은 무늬가 특징인 검은지느러미초상어입니다. 얕은 산호초 주변에서 작은 물고기를 사냥해요.']],
 [mega,['메갈로돈','멸종한 거대 상어입니다. 남아 있는 이빨과 척추뼈를 바탕으로 크기와 생김새를 추정합니다.','추정 복원']],
 [liv,['리비아탄','리비아탄 멜빌레이는 페루에서 화석이 발견된 고대 향유고래류입니다. 위아래 턱에 모두 큰 이빨이 있었어요.','가상 전시']],
 [orca,['범고래','눈처럼 보이는 흰 반점 앞쪽에 작은 눈이 있어요. 가족 무리와 소리로 연락하고 함께 사냥합니다.']],
 [whale,['혹등고래','어미 곁을 오가는 새끼를 찾아보세요. 혹등고래의 가슴지느러미는 몸길이의 약 3분의 1이나 돼요. 머리와 턱에는 둥근 돌기가 줄지어 있어요.']],
 [blueWhale,['흰긴수염고래','대왕고래라고도 불려요. 넓적한 머리에서 꼬리까지 천천히 살펴보세요. 푸른 회색 피부의 얼룩무늬는 한 마리마다 달라요.']],
 [ray,['점무늬 가오리','등에는 흰 점이 흩어져 있고 눈 뒤에는 물을 들이는 숨구멍이 있어요. 터널에서 올려다보면 하얀 배 양쪽에 아가미구멍이 다섯 개씩 보여요.','너비']],
 [manta,['만타가오리','입 양옆에 말려 있던 머리지느러미를 펼쳐 플랑크톤을 입으로 모아요. 창 위로 지나갈 때는 하얀 배의 검은 반점과 다섯 쌍의 아가미구멍을 찾아보세요.','너비']],
 [turtle,['바다거북','푸른바다거북은 앞지느러미로 물을 밀고 뒷지느러미로 방향을 잡습니다. 숨을 쉬러 수면에 올라와요.']],
 [mola,['개복치','등지느러미와 뒷지느러미를 함께 움직여 헤엄칩니다. 해파리와 살파 같은 동물도 먹어요.']],
 [puffer,['복어','위협을 받으면 물을 삼켜 몸을 부풀려요. 돌고래와 만나는 장면에서는 가시복처럼 등과 배의 가시가 일어나는 모습도 볼 수 있어요.']],
 [ribbon,['산갈치','가늘고 긴 은빛 몸 위로 붉은 등지느러미가 이어져요. 이 지느러미를 물결처럼 움직여 헤엄칩니다.']],
 [fishCloud,['전갱이류','무리를 지어 움직이며 이웃한 물고기와 간격과 진행 방향을 맞춥니다.']],
 ...reefIds.map(id=>[id,[reefProfiles[id].name,reefProfiles[id].note]]),
 ['damsel',['해포리고기','푸른빛이 도는 옆구리와 노란 등 위에 검은 줄 다섯 개가 있어요. 산호 주변을 오가는 무리에서 줄무늬를 세어 보세요.']],
 ['anthias',['금강바리','주황색 무리 사이에 자줏빛 수컷이 보여요. 눈 아래에서 가슴지느러미 쪽으로 이어진 줄도 찾아보세요.']],
 ['bannerfish',['두동가리돔','흑백 띠 위로 길게 늘어진 흰 깃발을 찾아보세요. 등지느러미의 일부로, 몸이 방향을 바꿀 때 뒤따라 휘어져요.']],
 ['eel-catfish',['쏠종개','어릴 때는 바닥 가까이 빽빽하게 무리를 지어요. 주둥이 주위에 네 쌍의 수염이 있고 꼬리까지 지느러미가 이어집니다.']],
 ['trench-silver',['은빛 물고기','일본거미게 수조에서도 만날 수 있는 무리예요. 푸른 등 아래로 가느다란 은빛 선이 지나가요. 산호 정원과 침몰한 해적선 앞에서 찾아보세요.']],
 ['sardine',['정어리','은빛 옆구리의 검은 점과 청록색 등을 찾아보세요. 앞쪽부터 시차를 두고 방향을 바꾸면 반짝임이 무리 전체로 퍼져요.']],
 ['mackerel',['고등어','등에는 짙은 물결무늬가 있고 배는 은빛이에요. 무리가 함께 방향을 틀 때마다 옆구리에 비친 빛이 달라져요.']],
 [giantReef['giant-grouper'],['대왕바리','난파선이나 바위 그늘에 머무는 대형 바리예요. 가슴지느러미로 물을 밀며 제자리를 지킬 때 아가미 덮개가 여닫히는 모습도 보입니다.']],
 [giantReef.napoleon,['나폴레옹피시','산호초를 누비는 대형 놀래기예요. 이마의 둥근 혹과 두꺼운 입술, 눈 주위로 이어지는 구불구불한 무늬가 특징이에요.']],
 ['watchman-goby',['옐로 워치맨 고비','딱총새우와 굴을 함께 쓰는 망둑이예요. 위험이 다가오면 꼬리를 빠르게 흔들어 새우에게 신호를 보냅니다.']],
 ['pistol-shrimp',['타이거 딱총새우','모래를 밀어내며 굴을 손질해요. 더듬이 하나를 망둑이 옆구리에 대고 있다가 경고를 느끼면 굴속으로 물러섭니다.']],
 ['mandarin',['만다린피시','바위 가까이에서 부채 같은 가슴지느러미로 균형을 잡아요. 작은 요각류를 발견하면 고개를 숙이고 입을 앞으로 내밀어 빨아들여요.']],
 [featuredReef.get('emperor').info.model,['황제엔젤피시','눈을 가로지르는 검은 띠와 옆구리의 노란 줄을 찾아보세요. 어린 시절 꼬리 쪽에 있던 흰 고리는 자라면서 사라져요.']],
 [featuredReef.get('emperor-young').info.model,['어린 황제엔젤피시','꼬리 쪽 작은 고리를 중심으로 흰색과 파란색 무늬가 겹겹이 퍼져요. 다 자라면 같은 자리에 노란 줄무늬가 나타나요.']],
 ...school.map((model,i)=>[model,[reefSpecies[i].name,reefSpecies[i].fact]])
])
book.set(mosa,['모사사우루스','백악기 바다에 살았던 해양 파충류예요. 몸을 돌릴 때 네 개의 물갈퀴가 서로 다른 각도로 기울고 꼬리지느러미가 옆으로 휘는 모습을 살펴보세요. 피부색과 움직임은 상상해 복원했어요.','추정 복원'])
book.set('angler',['초롱아귀','머리 위로 뻗은 낚싯대 끝에 빛나는 미끼가 달렸어요. 몸을 가만히 둔 채 미끼와 지느러미를 흔드는 모습을 살펴보세요.','가상 전시'])
book.set('lure-shrimp',['심해새우','초롱아귀의 빛을 향해 가느다란 더듬이가 먼저 다가갑니다. 미끼가 아래로 처질 때 새우가 꼬리를 접어 뒤로 튀는 순간을 찾아보세요.','가상 전시'])
book.set('isopod',['대왕등각류','겹쳐진 등판 아래로 일곱 쌍의 다리가 움직입니다. 머리 앞에는 길게 뻗은 더듬이가 있어요.'])
book.set('nautilus',['앵무조개','눈 아래 깔때기로 물을 뿜고 미끄러지듯 헤엄쳐요. 가느다란 촉수가 90개도 넘어요. 껍데기 안쪽은 여러 개의 작은 방으로 나뉘어 있어요.','껍데기 지름'])
book.set('ammonite',['암모나이트','약 6,600만 년 전 멸종한 두족류예요. 껍데기에 새겨진 갈비뼈 같은 굴곡을 살펴보세요. 살아 있을 때의 색과 팔 모양은 상상해 복원했어요.','껍데기 지름'])
book.set('medusa',['심해 해파리','갓 안쪽의 방사상 무늬와 가장자리에서 흘러내리는 촉수를 찾아보세요.','우산 지름'])
book.set('barreleye',['통안어','입 위의 작은 검은 점은 콧구멍이에요. 투명한 머릿속의 초록색 눈이 위를 보다가 몸을 세울 때 앞으로 돌아가요.','몸길이'])
book.set('vampire-squid',['흡혈오징어','여덟 팔 사이의 막을 펼치면 작은 가시처럼 생긴 돌기가 보여요. 가느다란 실을 뻗어 물속에 가라앉는 유기물인 마린 스노를 모아요.','몸길이'])
book.set('lanternfish',['샛비늘치류','머리부터 배를 따라 이어지는 푸른 점이 발광기관이에요. 많은 종이 밤이면 먹이를 찾아 얕은 곳으로 올라와요.','몸길이'])
book.set('moon-jelly',['보름달물해파리','투명한 갓 안에 말발굽 모양 무늬가 네 개 보여요. 가장자리의 짧은 촉수와 입 아래로 늘어진 주름진 팔을 살펴보세요.','우산 지름'])
book.set('spotted-jelly',['라군해파리','흰 점이 수놓인 갓 아래로 여덟 갈래의 입팔이 달려 있어요. 몸속에 사는 작은 조류가 햇빛으로 만든 양분을 나눠 받아요.','우산 지름'])
book.set('flower-hat',['꽃모자해파리','갓에 돌돌 말린 촉수를 찾아보세요. 푸른빛을 받으면 끝부분에 형광빛이 돌아요. 해초 곁에 머물던 개체가 살며시 떠오르기도 해요.','우산 지름'])
book.set('comb-jelly',['빗해파리','몸을 따라 난 여덟 줄의 빗판이 물결치듯 움직여요. 가느다란 섬모에 빛이 닿아 여러 색으로 갈라지면서 무지갯빛이 흘러요.','몸길이'])
book.set('ringed-seal',['고리무늬물범','등과 옆구리에 옅은 고리 무늬가 있어요. 뒷지느러미를 좌우로 저어 헤엄치다 수면 위로 코를 내밀어 숨을 쉬어요.'])
book.set('penguin',['젠투펭귄','두 눈 위를 잇는 흰 띠와 주황색 부리를 찾아보세요. 가운데 바위에서 물로 뛰어든 펭귄은 날개로 물살을 가르며 헤엄쳐요.','키'])
book.set('king-penguin',['왕펭귄','귓가의 노란 무늬와 긴 부리가 특징이에요. 바위 위에서 부모가 번갈아 고개를 숙일 때 새끼가 어느 쪽을 보는지 살펴보세요.','키'])
book.set('king-chick',['어린 왕펭귄','갈색 솜털에 덮인 새끼가 짧은 걸음으로 방향을 바꿔요. 부모가 다가오면 목을 길게 빼고 부리를 들어 올려요.','키'])
book.set('adelie',['아델리펭귄','검은 머리와 가느다란 흰 눈테를 보세요. 뒤쪽 바위에서 작은 걸음으로 오가는 펭귄이에요.','키'])
book.set('spider-crab',['일본거미게','여덟 다리로 몸을 받치고 앞쪽 집게로 먹이를 집어요. 모래 위에 놓인 조갯살이 입까지 어떻게 옮겨지는지 지켜보세요.','다리 폭'])
book.set('lionfish',['쏠배감펭','선미 창문 앞에서 부채처럼 넓은 가슴지느러미를 펴고 떠 있어요. 등지느러미 위로 가늘고 긴 가시들이 솟아납니다.'])
book.set('crab',['바위게','갑판 바깥쪽의 부러진 판자를 따라 옆걸음으로 이동해요. 양쪽 집게가 조금씩 다른 박자로 움직입니다.','너비'])
book.set('lobster',['바닷가재','선체 밖으로 뻗은 판자 위에서 기다란 더듬이로 주변을 살피고 있어요. 겹쳐진 배마디와 꼬리부채를 찾아보세요.'])
book.set('clam',['대왕조개','산호 아래를 보면 주름진 껍데기 사이로 푸른 살이 펼쳐져요. 물결을 따라 살짝 움직이는 가장자리와 작은 점무늬를 찾아보세요.','껍데기 길이'])
book.set('pirarucu',['피라루쿠','몸 뒤쪽에 붉은 테를 두른 큰 비늘이 겹쳐 있어요. 수면 가까이 올라온 피라루쿠가 입으로 공기를 들이마시는 순간을 지켜보세요.'])
book.set('arowana',['실버아로와나','아래턱 끝에 달린 두 가닥의 수염을 찾아보세요. 수면에 곤충이 떨어지면 주둥이를 들고 다가와 위로 열린 입으로 낚아챕니다.'])
book.set('piranha',['붉은배피라냐','둥근 이마 아래로 짧고 두툼한 아래턱이 나와 있어요. 무리가 돌아설 때 은빛 비늘과 뒤쪽의 작은 기름지느러미를 찾아보세요.'])
book.set('discus',['그린 디스커스','청록색 물결무늬와 배 쪽의 붉은 점을 찾아보세요. 어린 디스커스는 부모의 피부에서 나오는 점액을 먹으며 자라요.'])
book.set('sea-otter',['해달','등을 대고 누운 채 조개를 가슴에 올려놨어요. 앞발로 조개를 입까지 가져갈 때 수염과 턱이 함께 움직여요.'])
book.set('seahorse',['해마','해초에 꼬리를 감은 채 작은 요각류를 눈으로 쫓아요. 먹이가 가까워지면 머리를 위로 튕기며 긴 주둥이로 쏙 빨아들여요.','키'])
book.set('nudibranch',['갯민숭달팽이','앞쪽의 주황색 촉각 한 쌍과 등 뒤에 꽃처럼 핀 아가미를 구별해 보세요. 파란 몸 가장자리의 노란 띠가 천천히 물결쳐요.'])
book.set('cuttlefish',['넓적갑오징어','W자 모양의 눈동자와 등 위로 흐르는 줄무늬를 찾아보세요. 새우가 다가오면 여덟 팔을 펼치고 그 사이에서 긴 촉수 두 개를 뻗어 낚아채요.'])
book.set('garden-eel',['가든일','모래에 몸을 묻고 물살을 향해 고개를 내밀어요. 가까이 다가가면 이웃들이 차례로 숨어요. 잠시 멈춰 서서 다시 올라오는 모습을 지켜보세요.'])
const card=$('guide'),pickTarget=new T.WebGLRenderTarget(7,7,{depthBuffer:true}),pixels=new Uint8Array(196)
const jellyDetail=nettleLOD(jelly,individuals)
for(let info of individuals.slice(1)){
 const o=info.o
 if(!info.annex&&(o.userData.course||info.model===ray||info.model===manta||info.model===turtle||info.model===dolphin))
  skylight.add(o,[orca,dolphin,whiteShark,hammer,blacktip,mega,liv,mosa,whaleShark,turtle,ray,manta,whale,blueWhale].includes(info.model))
 o.onBeforeRender=()=>{
  if(info.hitch){
   o.material.uniforms.hitch.value.copy(info.hitch)
   o.material.uniformsNeedUpdate=true
  }
  // The main, shadow and ID passes share the same individual's pose.
  if(info.model===moray){
   o.material.uniforms.stroke.value.set(info===resident?cleaning(t).open:0,1,info.den?.phase??0)
   o.material.uniformsNeedUpdate=true
  }
  if(info.annex&&o.userData.drive!=null){
   o.material.uniforms.stroke.value.set(0,.15+.85*o.userData.drive,0)
   o.material.uniformsNeedUpdate=true
  }
  if(info.body?.kind==='fish'){
   o.material.uniforms.stroke.value.copy(info.body.stroke)
   o.material.uniformsNeedUpdate=true
  }
  if(info.turtlePose||o.userData.turtleTurn!=null){
   o.material.uniforms.stroke.value.x=o.userData.turtleTurn??0
   o.material.uniformsNeedUpdate=true
  }
  if(info.jaw){
   const u=o.material.uniforms
   u.attack.value.copy(o.userData.attack)
   o.material.uniformsNeedUpdate=true
  }
  if(o.userData.podPose){
   o.material.uniforms.joints.value=o.userData.podPose.palette
   o.material.uniformsNeedUpdate=true
  }
  if(o.userData.course){
   const u=o.material.uniforms,pose=o.userData.course
   if(info.model===orca)u.stroke.value.z=info.podIndex
   if(info.model===whale)u.valve.value=info===whaleMother?whaleBubbles.valves.mother:
    info===humpbackCalf?whaleBubbles.valves.calf:0
   u.pathPoint.value=pose.points
   u.pathAxis.value=pose.axes
   u.swimMotion.value=pose.motion
   o.material.uniformsNeedUpdate=true
  }
  if(o.userData.spine){
   o.material.uniforms.spine.value.copy(o.userData.spine)
   o.material.uniformsNeedUpdate=true
  }
  if(picking.value){o.material.uniforms.pickKey.value=o.userData.pickId;o.material.uniformsNeedUpdate=true}
 }
}
// The display pass uses different programs from the shadow targets.
// Keep direct annex visits and low-quality sessions free of this cost.
let shadowsRegistered=false
function registerShadows(){
 if(shadowsRegistered||!graphics.shadows)return
 shadowsRegistered=true
 roomPaint.register(tunnel,()=>{
  // The automatic trial can downshift before the first tunnel visit.
  if(!graphics.shadows){shadowsRegistered=false;return}
  return skylight.prepare(renderer,graphics.shadows)
 })
}
registerShadows()
roomPaint.warm(firstMask)
// Build the light proxies from the original surfaces before any swaps.
const fishDetail=fishLOD(individuals,{ray,clown,marlin,tuna,school,anemone,
 distant:[[whiteShark,202],[hammer,202],[blacktip,204],[turtle,194,undefined,340],[manta,306],
  ...bySize.filter(i=>i.reefResident).map(i=>[i.model,126,reefLOD]),
  [[mandarin.info.o.geometry],126,reefLOD],
  // The whale shark's reduced throat is only for casting shadows.
  ...[blueWhale,whale,liv,mega,mosa,dolphin,orca,mola,ribbon].map(model=>[model,245]),
  [octopus,195,octopusLOD],[remora,96,()=>remoraFar],
  ...spiralAnimals.map((id,i)=>[[annex.targets.get(id).info.o.geometry],78,g=>spiralLOD(g,i===1)])]})
function identify(x,y){
 const cam=(upper.deck?upper.camera:camera).clone(),w=innerWidth,h=innerHeight
 cam.setViewOffset(w,h,Math.round(x)-3,Math.round(y)-3,7,7)
 if(upper.deck)upper.clipLid(cam)
 const current=upper.deck?.group??(dive?observatory.scene:world),skip=[]
 current.traverseVisible(o=>{
  if(o.material&&((o.material.transparent&&!o.userData.pickId)||!o.material.uniforms?.picking))skip.push(o)
 })
 const prev=renderer.getRenderTarget()
 try{
  skip.forEach(o=>o.visible=false);picking.value=1
  renderer.setRenderTarget(pickTarget);renderer.render(current,cam)
  renderer.readRenderTargetPixels(pickTarget,0,0,7,7,pixels)
 }finally{
  renderer.setRenderTarget(prev);picking.value=0
  skip.forEach(o=>o.visible=true)
 }
 let key=0,dist=99
 for(let i=0;i<49;i++){
  let id=pixels[i*4]+256*pixels[4*i+1],r=(i%7-3)**2+(Math.floor(i/7)-3)**2
  if(id&&r<dist){key=id;dist=r}
 }
 if(key===4092)return chamberDisplay
 if(key===4093)return skyDial
 if(key===4094||key===4095)return tridacna[key-4094]
 return key>=4096?cloud.identify(key-4096):individuals[key]
}
function showInfo(info){
 if(!info||!book.has(info.model)){card.hidden=true;return}
 const [name,desc,note]=book.get(info.model)
 finds.inspect(info===dancingShrimp?'anemone-shrimp':info.model)
 $('animal').textContent=name
 const focus=$('focusAnimal')
 const wreck=info.portrait
 const deep=info.exhibit&&typeof info.model==='string'&&Object.hasOwn(deepViews,info.model)
 const bird=info.room===4,spider=info.model==='spider-crab',moon=info.model==='moon-jelly'
 const seal=info.model==='ringed-seal',micro=isMacro(info.model),river=info.room===7
 const pass=river?info.model:!info.annex&&!info.exhibit&&followStops.get(info.model)
 const stop=bird?(info.model==='penguin'?'penguin-dive':info.model==='adelie'?'adelie':'king-family'):seal?'seal-close':spider&&isCrabShot(wing?.view)?'crab-feed':spider||moon?info.model:wreck?(info.den?'wreck-moray':info.model):deep?info.model:pass
 focus.hidden=!stop&&!micro&&info.model!==ray&&info!==octo&&info!==skyDial&&info.room!==8&&!windowFor.has(info.model)&&info.model!=='clam'
 if(info===burrow.fish||info===burrow.shrimp){
  const other=info===burrow.fish?burrow.shrimp:burrow.fish
  const destination=watch?.specimen===info?other:info
  focus.textContent=destination===burrow.shrimp?'더듬이 가까이 보기':'망둑이와 굴 보기'
  focus.onclick=()=>lookAtAnimal(destination.model)
 }else if(info===mandarin.info){
  const close=watch?.specimen===info
  focus.textContent=close?'황제엔젤피시 보기':'먹이 사냥 가까이 보기'
  focus.onclick=()=>lookAtAnimal(close?'emperor':'mandarin')
 }else if(watch?.growth&&watch.growth.info===info){
  focus.textContent=watch.growth.label
  focus.onclick=()=>lookAtAnimal(watch.growth.alternate)
 }else if(isSchool(info.model)){
  const close=watch?.tracking&&watch.schoolId===info.model
  focus.textContent=close?'무리 전체 보기':'한 마리 따라보기'
  focus.onclick=()=>lookAtAnimal(close?info.model:schoolDetail(info.model))
 }else if(info.shelf){
  const close=watch?.shelf===info.id||info.id==='tree-worms'&&watch?.shelf==='worm-crown'
  focus.hidden=false
  focus.textContent=close?'산호 절벽 전체 보기':'가까이 보기'
  focus.onclick=()=>lookAtAnimal(close?'living-reef':info.id)
 }else if(info.model==='remora'||(info===filterFeeder||info===mantaRay)&&watch?.windowId){
  focus.hidden=false
  const [id,label]=info.model==='remora'&&watch?.windowId!=='remora'?nextWindow('whale-feed'):nextWindow(watch.windowId)
  focus.textContent=label
  focus.onclick=()=>lookAtAnimal(id)
 }else if(info===dancingShrimp||info.model===clown||info.model===anemone){
  const here=watch?.windowId
  const from=info===dancingShrimp?(here==='anemone-shrimp'?here:'clown'):here==='clown'?here:'clown-reef'
  const [id,label]=nextWindow(from)
  focus.hidden=false
  focus.textContent=label
  focus.onclick=()=>lookAtAnimal(id)
 }else if(info.model===mega||info.model===whiteShark){
  const base=info.model===mega?'mega':'white'
  const [id,label]=nextWindow(watch?.sub&&watch.specimen===info?watch.windowId:base)
  focus.hidden=false
  focus.textContent=label
  focus.onclick=()=>lookAtAnimal(id,false,info)
 }else if(info.model===whale||info.model===blueWhale){
  const base=info.model===whale?'whale':'blue'
  const [id,label]=nextWindow(watch?.sub&&watch.specimen.model===info.model?watch.windowId:base)
  focus.hidden=false
  focus.textContent=label
  focus.onclick=()=>lookAtAnimal(id)
 }else if(info.model===ray){
  const balcony=wing?.view==='eagle-ray'
  focus.textContent=balcony?'터널에서 올려다보기':'등 무늬 가까이 보기'
  focus.onclick=()=>lookAtAnimal(balcony?'ray':'eagle-ray',false,info)
 }else if(info.model==='clam'){
  const close=watch?.shell===info.id
  focus.textContent=close?'산호 정원 전체 보기':'대왕조개 가까이 보기'
  focus.onclick=()=>lookAtAnimal(close?'clam':info.id)
 }else if(info===skyDial){
  const close=watch?.dial
  focus.textContent=close?'유적 전체 보기':'혼천의 가까이 보기'
  focus.onclick=()=>lookAtAnimal(close?'ruin':'armillary')
 }else if(info===chamberDisplay){
  const close=wing?.view==='chambers'
  focus.textContent=close?'전시실 전체 보기':'단면 가까이 보기'
  focus.onclick=()=>lookAtAnimal(close?'spirals':'chambers')
 }else if(info.room===12){
  const next=info.model==='andrias'&&wing?.view==='andrias'?'salamander-face':
   info.model==='ayu'&&wing?.view!=='ayu-leap'&&(wing?.view==='ayu'||info===annex.targets.get('ayu-leap').info)?'ayu-leap':
   annex.targets.get(wing?.view)?.info.model===info.model?'stream':info.model
  focus.textContent=streamLabels[next]
  focus.onclick=()=>lookAtAnimal(next)
 }else if(info.room===11){
  const id=info.model==='dugong'&&annex.targets.get(wing?.view)?.meadow?wing.view:info.model
  const next=id===wing?.view?bayNext(id):id
  focus.textContent=bayLabels[next]
  focus.onclick=()=>lookAtAnimal(next)
 }else if(info.model==='lagoon-ray'){
  const close=wing?.view==='ray-forage'
  focus.textContent=close?'가오리 전체 보기':'모래 속 먹이 찾기'
  focus.onclick=()=>lookAtAnimal(close?'lagoon-ray':'ray-forage')
 }else if(info.model==='hermit'){
  const close=wing?.view==='hermit-hide'
  focus.textContent=close?'소라게 다시 보기':'껍데기 속으로'
  focus.onclick=()=>lookAtAnimal(close?'hermit':'hermit-hide')
 }else if(info.model==='beluga'){
  const close=wing?.view==='beluga-ring'
  focus.textContent=close?'벨루가 전체 보기':'공기 고리 보기'
  focus.onclick=()=>lookAtAnimal(close?'beluga':'beluga-ring')
 }else if(info.model==='koi'){
  const current=upper.pond?.subject===info
  focus.textContent=current?'무리로 돌아가기':'이 잉어 따라보기'
  focus.onclick=()=>lookAtAnimal(current?'koi':'koi-pattern',false,info)
 }else if(annex.targets.has(info.model)){
  const close=wing?.view===info.model
  focus.textContent=close?'수조 전체 보기':'가까이 보기'
  focus.onclick=()=>lookAtAnimal(close?windowFor.get(info.model):info.model)
 }else if(info.model==='seahorse'){
  const close=wing?.view==='seahorse-strike'
  focus.textContent=close?'해마 전체 보기':'먹이 사냥 천천히 보기'
  focus.onclick=()=>lookAtAnimal(close?'seahorse':'seahorse-strike')
 }else if(info.model==='cuttlefish'){
  const close=wing?.view==='cuttle-strike'
  focus.textContent=close?'위장술 보기':'새우 사냥 천천히 보기'
  focus.onclick=()=>lookAtAnimal(close?'cuttlefish':'cuttle-strike')
 }else if(micro){
  const close=wing?.view===info.model
  focus.textContent=close?'수조 전체 보기':'가까이 보기'
  focus.onclick=()=>lookAtAnimal(close?caseViews[info.model]:info.model)
 }else if(info.room===8){
  const next=otterNext(wing?.view)
  focus.textContent=otterAction(wing?.view)
  focus.onclick=()=>lookAtAnimal(next)
 }else if(info===octo){
  const close=watch?.specimen===info
  const study=watch?.eyeStudy
  focus.textContent=study?'유적 전체 보기':close?'눈과 호흡 가까이 보기':'위장색 가까이 보기'
  focus.onclick=()=>lookAtAnimal(study?'ruin':close?'octopus-eye':'octopus')
 }else if(info.model===turtle&&!info.annex&&['turtle-clean','turtle'].includes(watch?.windowId)){
  const [id,label]=nextWindow(watch.windowId)
  focus.textContent=label
  focus.onclick=()=>lookAtAnimal(id,false,info)
 }else if(info.model===puffer){
  const close=watch?.study&&(watch.specimen===info||watch.restingFish===info)
  focus.textContent=close?'돌고래와 만나는 장면 보기':watch?.encounter?'평소 모습 가까이 보기':'가까이 보기'
  focus.onclick=()=>lookAtAnimal(close?'play':'puff')
 }else if(info.model===orca||info.model===dolphin){
  const followed=watch?.family===info.model&&watch.specimen===info
  focus.textContent=followed?(info.model===orca?'무리 전체 보기':'복어와 만나는 장면 보기'):'이 개체 따라보기'
  focus.onclick=()=>lookAtAnimal(followed?(info.model===orca?'orca':'play'):stop,false,info)
 }else if(info.model==='lure-shrimp'||info.model==='angler'&&dive==='angler'){
  const close=dive==='lure-shrimp'
  focus.textContent=close?'초롱아귀 전체 보기':'새우와 미끼 가까이 보기'
  focus.onclick=()=>lookAtAnimal(close?'angler':'lure-shrimp')
 }else if(Object.hasOwn(pelagicModels,stop)){
  focus.textContent='이 개체 따라보기'
  focus.onclick=()=>lookAtAnimal(stop,false,info)
 }else if(stop){
  const close=bird||spider||moon||seal?wing?.view===stop:wreck?watch?.specimen===info:deep&&dive===stop
  focus.textContent=pass?'유영 따라보기':close?(bird?'펭귄관 전체 보기':spider||moon||seal?'수조 전체 보기':wreck?'해적선 전체 보기':'심해 전체 보기'):stop==='crab-feed'?'먹이 집는 모습':stop==='penguin-dive'?'다이빙 보기':stop==='king-family'?'왕펭귄 가족 보기':'가까이 보기'
  focus.onclick=()=>lookAtAnimal(close?(bird?'penguins':spider?'trench':moon?'jelly-hall':seal?'seals':wreck?'wreck':'abyss'):stop)
  if(info.brood){
   const close=wing?.view==='discus-fry'
   focus.textContent=close?'디스커스 전체 보기':'치어 가까이 보기'
   focus.onclick=()=>lookAtAnimal(close?'discus':'discus-fry')
  }else if(river){
   const following=wing?.view===stop&&riverSubject(wing,info)&&(!info.batch||wing.shoalSlot!=null)
   focus.textContent=following?'수조 전체 보기':stop==='pirarucu'?'숨 고르기 보기':info.batch?'이 개체 따라보기':'가까이 보기'
   focus.onclick=()=>lookAtAnimal(following?'amazon':stop,false,info)
  }
 }
 $('facts').textContent=watch?.windowId==='turtle-clean'&&(info.model===turtle||info.model==='yellow-tang')?
  '옐로탱은 바다거북 등딱지에 자란 해조류도 먹어요. 두 마리가 어느 쪽에서 다가와 주둥이를 대는지 지켜보세요.':
  info.den?'좁은 틈에 몸을 숨기고 머리만 내민 채 주변을 살펴요. 입을 열고 닫아 아가미로 물을 보냅니다.':desc
 const measure=info.model==='lagoon-ray'?'너비':info.model==='fiddler'||info.model==='hermit'?'다리 포함 너비':info.shelf&&note?note:note==='너비'?(info.model==='crab'?'다리 포함 너비':'양 날개 너비'):['우산 지름','지름','팔 길이','키','다리 폭','껍데기 길이','껍데기 지름','전시물 지름'].includes(note)?note:'몸길이'
 const status=info.model==='ammonite'||info.room===16?'가상 복원':note==='추정 복원'||note==='가상 전시'?note:''
 const amount=info.length<.1?Math.round(info.length*1000)/10+' cm':info.length<1?Math.round(info.length*100)+' cm':Math.round(info.length*100)/100+' m'
 $('measure').textContent=(status?status+'  ·  ':'')+measure+' 약 '+amount
 card.hidden=false
}
$('dismiss').onclick=()=>showInfo(null)
// Ambient bed, rising bubbles and distant harmonic calls, synthesised locally.
let sound=null,choice='auto'
const musicPanel=$('musicPanel'),musicButton=$('musicButton')
const choices=[...musicPanel.querySelectorAll('[data-track]')]
function showMusic(open){
 musicPanel.hidden=!open
 musicButton.setAttribute('aria-expanded',String(open))
 if(open){
  showHelp(false);showInfo(null)
  musicPanel.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }
 hints()
}
musicButton.onclick=()=>showMusic(musicPanel.hidden)
$('closeMusic').onclick=()=>{showMusic(false);musicButton.focus()}
document.addEventListener('pointerdown',e=>{
 if(!musicPanel.hidden&&!musicPanel.contains(e.target)&&!musicButton.contains(e.target)&&!$('sound').contains(e.target))showMusic(false)
})
function mixSound(){
 if(!sound)return
 const {ctx,water,environment,music,playing}=sound
 const now=ctx.currentTime
 const withWater=choice==='water'||$('withWater').checked
 environment.gain.setTargetAtTime(withWater?1:0,now,.08)
 water.gain.setTargetAtTime(playing?.54:1,now,.32)
 music.volume(Number($('musicLevel').value)/100)
}
function reportSound(status,playing){
 sound.playing=playing
 mixSound()
 $('nowPlaying').textContent=sound.enabled?status:'소리 꺼짐'
 $('sound').title=sound.enabled?status+' / 소리 끄기 (M)':'소리 켜기 (M)'
}
function updateSound(){
 if(!sound?.enabled)return
 const lamp=lightMode.value==='cycle'&&targetLight.y>.58?'night':lightMode.value
 sound.music.select(trackFor(choice,$('zone').textContent,lamp))
}
for(const button of choices)button.onclick=()=>{
 choice=button.dataset.track
 for(const b of choices)b.setAttribute('aria-pressed',String(b===button))
 $('musicMix').hidden=choice==='water'
 mixSound()
 if(sound?.enabled)updateSound()
 else enableSound(true)
}
$('withWater').onchange=mixSound
$('musicLevel').oninput=mixSound
async function setSound(enabled){
 if(!sound){
  const ctx=new AudioContext(),master=ctx.createGain()
  master.gain.value=0;master.connect(ctx.destination)
  const water=ctx.createGain(),environment=ctx.createGain()
  water.connect(environment).connect(master)
  let bed=ctx.createBuffer(2,ctx.sampleRate*6,ctx.sampleRate)
  for(let i=0;i<2;i++){
   let a=bed.getChannelData(i),brown=0
   for(let j=0;j<a.length;j++){brown=.977*brown+.064*(Math.random()-.5);a[j]=brown}
  }
  const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
  filter.type='lowpass';filter.frequency.value=415
  source.buffer=bed;source.loop=true;source.connect(filter).connect(water);source.start()
  const drift=ctx.createOscillator(),amount=ctx.createGain()
  drift.frequency.value=.077;amount.gain.value=135;drift.connect(amount).connect(filter.frequency);drift.start()
  const rain=ctx.createGain(),spray=ctx.createBiquadFilter()
  rain.gain.value=0
  spray.type='highpass'
  spray.frequency.value=1190
  source.connect(spray).connect(rain).connect(environment)
  sound={ctx,master,water,environment,rain,noise:bed,enabled:false,next:0,call:0,playing:false,music:musicPlayer(ctx,master,reportSound)}
 }
 const {ctx,master}=sound
 sound.enabled=enabled
 clearTimeout(sound.suspendTimer)
 if(enabled){
  await ctx.resume()
  if(!sound.enabled)return
  mixSound()
  updateSound()
 }else{
  reportSound('',sound.playing)
  sound.suspendTimer=setTimeout(()=>{if(!sound.enabled)ctx.suspend()},420)
 }
 master.gain.setTargetAtTime(enabled?.68:0,ctx.currentTime,.09)
 $('sound').setAttribute('aria-pressed',String(enabled))
 $('soundWave').setAttribute('d',enabled?'M16 8q4 4 0 8m3-11q7 7 0 14':'M16 9l6 6m0-6-6 6')
 hints()
}
function enableSound(enabled){
 setSound(enabled).catch(()=>{
  if(sound)sound.enabled=false
  $('nowPlaying').textContent=$('sound').title='이 브라우저에서는 오디오를 재생할 수 없습니다'
 })
}
$('sound').onclick=()=>enableSound(!sound?.enabled)
function ambience(){
 if(!sound?.enabled)return
 const {ctx,environment}=sound,now=ctx.currentTime
 const inForest=!!wing&&section(wing)===12
 const showerLevel=inForest?annex.climate.rain(t)*.72:0
 if(inForest&&!sound.brook&&ctx.createStereoPanner)
  sound.brook=brookSound(ctx,environment,sound.noise,annex.root,extension,annex.climate)
 sound.brook?.(inForest,camera,t,lighting.value.y,paused)
 if(sound.rainLevel!==showerLevel){
  sound.rainLevel=showerLevel
  sound.rain.gain.setTargetAtTime(showerLevel,now,.24)
 }
 function note(start,duration,low,high,end,volume,output=environment){
  let tone=ctx.createOscillator(),level=ctx.createGain()
  tone.frequency.setValueAtTime(low,start)
  tone.frequency.exponentialRampToValueAtTime(high,start+duration*.46)
  tone.frequency.exponentialRampToValueAtTime(end,start+duration)
  level.gain.setValueAtTime(.00001,start)
  level.gain.linearRampToValueAtTime(volume,start+duration*.22)
  level.gain.exponentialRampToValueAtTime(.00001,start+duration)
  tone.connect(level).connect(output);tone.start(start);tone.stop(start+duration+.03)
 }
 if(inForest)return
 if(now>sound.next){
  sound.next=now+1.4+Math.random()*4
  for(let i=0;i<4;i++){
   let f=315+Math.random()*610
   note(now+.16*i,.115,f,1.29*f,1.34*f,.012,sound.water)
  }
 }
 if(now>sound.call){
  let near=clamp(0,1,1-camera.position.distanceTo(loc(252.2,-3,2))/23)
  if(near>.08){
   for(let h=1;h<=3;h++){
    note(now,4.85,112*h,183*h,81*h,.069*near/(h*h))
    note(now+3.06,3.06,229*h,137*h,106*h,.035*near/(h*h))
   }
   sound.call=now+12+Math.random()*8
  }
 }
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let paused=false,auto=false,last=performance.now(),timer,glide=0,tarYaw=0,tarPitch=0,dirty=true

const help=$('keys')
function showHelp(open){
 help.hidden=!open;$('help').setAttribute('aria-expanded',String(open))
 if(open){showMusic(false);showInfo(null)}
 hints()
}
$('help').onclick=()=>showHelp(help.hidden)
function confine(){
 // Keep a shoulder clearance from the rail even on the outside of a turn.
 const width=walkHalfWidth(s)
 const outside=offset<0&&inMouth(s,offset)?threshold+.05:width
 offset=clamp(-outside,width,offset)
}
const lightMode=$('lightMode')
const forestControls=$('forestControls'),seasonMenu=$('forestSeason'),weatherMenu=$('forestWeather')
const weatherCues=new Map([['clear',1],['rain',26],['sun',46]])
function setForestSeason(key,instant){
 annex.climate.set(key,t,instant)
 const winter=annex.climate.season==='winter'
 seasonMenu.value=annex.climate.season
 weatherMenu.options[2].textContent=winter?'함박눈':'소나기'
 weatherMenu.options[3].textContent=winter?'눈 갠 뒤':'비 갠 뒤'
}
const forestTour=brookTour(annex.climate,()=>t,setForestSeason)
setForestSeason(params.get('season'),true)
annex.climate.seek(t,weatherCues.get(params.get('weather')))
seasonMenu.onchange=()=>{
 forestTour.seasonChanged()
 setForestSeason(seasonMenu.value,paused||reduced)
 seasonMenu.blur();dirty=true;hints()
}
weatherMenu.onchange=()=>{
 forestTour.weatherChanged()
 annex.climate.seek(t,weatherCues.get(weatherMenu.value))
 weatherMenu.value='';weatherMenu.blur();dirty=true;hints()
}
const targetLight=vec()
let daylight=0
function setLight(mode){
 lightMode.value=mode
 if(mode==='cycle')lightingAt(daylight,targetLight)
 else targetLight.set(Number(mode==='dusk'),Number(mode==='night'))
 updateSound();dirty=true
}
const tourLights=tourLighting(()=>lightMode.value,setLight)
lightMode.onchange=()=>{
 tourLights.manual()
 setLight(lightMode.value)
 lightMode.blur();hints()
}
const graphicsMode=$('graphicsMode')
const autoOption=graphicsMode.querySelector('option[value="auto"]')
function showGraphics(){
 graphicsMode.value=trial?'auto':graphics.id
 autoOption.textContent=trial?'자동':'자동 설정'
 graphicsMode.title=trial?'그래픽 품질 · 재생 중 자동 측정':'그래픽 품질'
}
function applyGraphics(next,resetScale=false){
 // Measure a fresh trial at its native budget. Manual changes retain
 // any downscaling already needed while moving through a busy room.
 const redraw=next!==graphics||resetScale&&level!==1
 if(resetScale)level=1
 graphics=next
 annex.climate.coverBudget(graphics.id==='low')
 registerShadows()
 measure=frames=late=spare=0
 warmup=6
 if(redraw){
  light.setSize(graphics.caustics,graphics.caustics)
  lightTime=-Infinity
  resizeBuffer()
  dirty=true
 }
 showGraphics()
}
function measureGraphics(elapsed){
 if(warmup>0){warmup--;return}
 const result=trial.sample(elapsed)
 if(result){
  trial=null
  applyGraphics(saveGraphics(result.id))
 }else if(trial.mode!==graphics)applyGraphics(trial.mode)
}
showGraphics()
let pointerChoice=false
graphicsMode.onpointerdown=()=>{pointerChoice=true}
graphicsMode.onkeydown=()=>{pointerChoice=false}
graphicsMode.onchange=()=>{
 const id=graphicsMode.value
 trial=id==='auto'?graphicsTrial(navigator):null
 if(trial)applyGraphics(trial.mode,true)
 else applyGraphics(saveGraphics(id))
 if(pointerChoice)graphicsMode.blur()
 hints()
}
function playPower(){
 return clamp(baseZoom(),zoomLimit(),playZoom(t,camera.aspect,camera.fov,reduced)*watch.playRatio)
}
function zoomLimit(){
 if(watch?.mantle)return 16
 if(watch?.play)return 5.18
 if(wing?.lens)return wing.lens.limit
 if(watch?.schoolId)return 30
 if(watch?.sub)return 14
 if(wing?.shoalSlot!=null&&riverViews.has(wing.view)||wing?.view==='saved'&&section(wing)===7)return 15
 if(wing?.view==='arowana')return 7.5
 if(wing?.view==='otter-paws')return 12
 if(watch?.windowId==='manta')return 8
 if(watch?.canyon==='canyon-shoal')return 10
 if(watch?.shelf)return 36
 if(watch?.manualWindow||watch?.family&&!watch.encounter)return 5.18
 if(wing?.view==='tree-frog'||wing?.view==='dragonfly')return 56
 if(brookViews.includes(wing?.view))return 24
 if(wing&&(isCloseView(wing.view)||wing.view==='saved'&&(nearCase()||section(wing)>=9)))return 16
 if(dive)return 14
 if(wing)return 5
 if(watch?.savedZoom)return max(3.35,watch.savedZoom)
 if(watch?.study)return watch.feature?(watch.pan?.limit??22):14
 if(watch?.pan||watch?.still)return 3.35
 if(watch?.specimen?.portrait)return 36
 const model=watch?.specimen?.model
 const minFov=model===clown?16:watch?.reef?14:model===puffer?19:model===tuna?30:45
 return Math.tan(camera.fov*PI/360)/Math.tan(minFov*PI/360)
}
const highlights=individuals.slice(1).filter(i=>!i.annex&&!i.exhibit&&(i.length>1||i.reefResident||i.model===turtle||i.model===puffer||i.model===clown))
const portal=$('dive')
const wreckLinks=$('wreckLinks'),wreckStation=viewScene('wreck').station
const sideDoor=$('sideDoor'),wingMap=$('wingMap'),wingRoutes=$('wingRoutes')
const guideMap=$('visitorMap')
const diveWatch=$('diveWatch')
const sealPoint=new Float64Array(11),sealLens={}
const otterPoint=new Float64Array(5),otterLens={}
const bloomPoint=v()
const streamLabels={
 stream:'개울 전체 보기',andrias:'일본장수도롱뇽', 'salamander-face':'도롱뇽 얼굴 확대',ayu:'은어 따라보기',cascade:'숲속 폭포','ayu-leap':'은어의 도약',
 'amago':'아마고 따라보기',
 'chub':'피라미 무리',
 'sculpin':'자갈밭의 둑중개류',
 'river-crab':'민물게의 옆걸음',
 'river-shrimp':'민물새우 무리',
 'river-snail':'바위 위의 다슬기',
 'kingfisher':'물총새의 사냥',
 'dipper':'물까마귀의 잠수',
 'tree-frog':'청개구리의 뜀뛰기',
 'dragonfly':'잠자리의 비행',
 'strider':'소금쟁이의 물결',
 'tadpole':'물가의 올챙이',
 'diving-beetle':'물방개의 숨 고르기'
}
const bayLabels={meadow:'수조 전체 보기',dugong:'듀공 따라보기',graze:'해초 뜯는 모습','surface-breath':'숨 고르는 모습',rabbitfish:'흰점독가시치'}
const windowFor=new Map([...bloomAnimals.map((id,i)=>[id,bloomWindows[i]]),
 ...eastAnimals.map(a=>[a.id,byRoom.get(a.room).id]),
 ...streamViews.slice(1).map(id=>[id,'stream']),
 ...bayViews.slice(1).map(id=>[id,'meadow']),
 ...spiralAnimals.map((id,i)=>[id,spiralWindows[i]]),['chambers','spirals']])
function facingBrook(){
 return reflect(wing.x)>7.96&&abs(wing.d-extension-bay.axis)<bay.half&&sin(yaw-branchYaw)>.68
}
function facingMeadow(){
 return wing.x>7.96&&abs(wing.d-extension-bay.axis)<bay.half&&-sin(yaw-branchYaw)>.68
}
function facingEast(){
 return wing.x>eastGate-4.2&&facingMeadow()
}
function northExhibit(){
 if(byRoom.has(section(wing)))return eastAction(section(wing),wing.view).id
 if(section(wing)===12)return streamNext(wing.view)
 if(section(wing)===11)return bayNext(wing.view)
 if(section(wing)===10&&abs(wing.x-spiral.centre)<1.53)return 'chambers'
 if(section(wing)===10)return spiralAnimals[+(wing.x>spiral.centre)]
 return bloomAnimals[bloomSite(wing.x,wing.d-extension)]
}
const rayPoint=v()
const lagoonRays=annex.residents.filter(r=>r.lagoonIndex!=null)
function watchLagoon(){
 const lens=balcony(t,wing.lagoon,wing.d-extension,wing.lift,camera.aspect,camera.fov,reduced,rayPoint)
 wing.x=rayPoint.x
 tarYaw=branchYaw+rayPoint.y
 tarPitch=rayPoint.z-.17
 return max(baseZoom(),lens)
}
function nearLagoon(){
 return wing&&abs(wing.x)<6.46&&wing.d>=extension+17.11&&section(wing)===2
}
function bayZoom(){
 const [,h,w]=annex.targets.get(wing.view).tracking
 return clamp(baseZoom(),12,2*Math.tan(camera.fov*PI/360)*wing.focusRange*min(1/h,camera.aspect/w))
}
function watchBloom(){
 const target=annex.targets.get(wing.view)
 const p=target.aim(t,bloomPoint,reduced)
 if(target.glide&&!reduced)wing.x=p.x
 if(target.meadow&&!reduced)wing.x=clamp(bay.left+.82,bay.right-.82,p.x)
 const dx=wing.x-p.x,dd=extension-p.z-wing.d
 tarYaw=branchYaw+Math.atan2(dx,dd)
 const dy=p.y-eye-(wing.lift||0)
 tarPitch=Math.atan2(dy,Math.hypot(dx,dd))-.17
 if(target.info.room===12){
  wing.focusRange=Math.hypot(dx,dy,dd)
  if((target.flightZoom||target.info.closeGeometry||wing.view==='ayu')&&!wing.freeLens&&!reduced)zoomGoal=habitatZoom()
 }
 if((target.meadow||target.glide)&&!reduced){
  wing.focusRange=Math.hypot(dx,dy,dd)
  if(!wing.freeLens)zoomGoal=bayZoom()
 }
}
function watchOtter(){
 const p=floatingOtter(t+annex.otterClock.offset,false,otterPoint)
 if(wing.view==='otter-paws'&&!reduced){
  pawFrame(p,wing.d-extension,eye+wing.lift,otterLens)
  wing.x=coveX+otterLens.x
  tarYaw=branchYaw+otterLens.yaw
  tarPitch=otterLens.pitch-.17
  if(!wing.freeLens)zoomGoal=habitatZoom()
  return
 }
 if(!reduced){
  otterFrame(p,wing.x-coveX-p[0],extension+coveD-p[2]-wing.d,otterLens)
  tarYaw=branchYaw+otterLens.yaw
  tarPitch=Math.atan2(p[1]+.077-eye-wing.lift,otterLens.range)-.17
  if(!wing.freeLens)zoomGoal=habitatZoom()
  return
 }
 // With motion reduced keep a fixed view centred on the drift corridor.
 const paws=wing.view==='otter-paws'
 wing.x=coveX+(paws?1.287:.923)
 tarYaw=branchYaw
 tarPitch=Math.atan2(1.273+(paws?.117:.076)-eye-wing.lift,extension+coveD+1.307-wing.d)-.17
}
const crabLens={}
function isCrabShot(id){return Object.hasOwn(crabStops,id)}
function facingTrench(){
 return wing&&section(wing)===3&&wing.d<extension+18.62&&cos(yaw-branchYaw)<-.64
}
function watchCrab(){
 const pose=crabFrame(t,wing.view==='crab-feed',camera.aspect,camera.fov,reduced,crabLens)
 tarYaw=branchYaw+pose.heading
 tarPitch=pose.pitch
 if(!wing.freeLens)zoomGoal=pose.zoom
}
const polarLens={}
function penguinFrame(){
 const at=wing.showDive?t+annex.diveClock.offset:t
 return polarFrame(at,!wing.showDive,camera.aspect,camera.fov,polarLens)
}
function watchPenguin(){
 const frame=penguinFrame()
 wing.x=frame.x
 wing.d=extension-frame.z
 wing.lift=frame.y-eye
 tarYaw=branchYaw+frame.heading
 tarPitch=frame.pitch
 if(!wing.freeLens)zoomGoal=frame.zoom
}
function watchSeal(){
 const p=frontSeal(t,sealPoint)
 const dx=wing.x-p[1],dd=extension+p[3]-wing.d
 if(!reduced){
  wing.lift=sealLift(t)
  sealFrame(t,p,dx,dd,p[2]-eye-wing.lift,sealLens)
  tarYaw=branchYaw+sealLens.yaw
  tarPitch=sealLens.pitch-.17
  if(!wing.freeLens)zoomGoal=habitatZoom()
  return
 }
 tarYaw=branchYaw+Math.atan2(dx,dd)
 tarPitch=Math.atan2(p[2]+.251*sin(p[5])-eye-(wing.lift||0),Math.hypot(dx,dd))-.17
}
const riverViews=new Set(['arowana','piranha','pirarucu','discus','discus-fry'])
const macroTarget=new Float64Array(7)
const cuttleAim=v()
const caseViews={...closeCases,...shoreViews},caseOverviews=new Set(Object.values(caseViews))
const caseNames={seahorse:'해마의 숲',nudibranch:'갯민숭달팽이 수조',cuttlefish:'넓적갑오징어 수조','garden-eel':'가든일 정원'}
function isMacro(id){return typeof id==='string'&&Object.hasOwn(caseViews,shoreAnimal(id))}
function isCloseView(id){return id==='eagle-ray'||id==='penguin-swim'||id==='penguin-dive'||polarPortraits.has(id)||isCrabShot(id)||isMacro(id)||annex.targets.has(id)}
function isShore(id){return typeof id==='string'&&Object.hasOwn(shoreViews,shoreAnimal(id))}
function nearCase(){
 if(!wing||section(wing)>=9)return null
 if(abs(abs(wing.x)-caseX)<1.37)return wing.x<0?'nudibranch':'seahorse'
 if(wing.x<shoreX-2.64||wing.x>shoreX)return null
 if(abs(wing.d-extension-shoreD.cuttlefish)<1.63)return 'cuttlefish'
 if(abs(wing.d-extension-shoreD['garden-eel'])<1.63)return 'garden-eel'
 return null
}
function watchMacro(){
 if(isShore(wing.view)){
  const animal=shoreAnimal(wing.view)
  const tracking=animal==='cuttlefish'&&!reduced
  const p=tracking?annex.cuttleHunt.sample(t).frame(cuttleAim,wing.view==='cuttle-strike').toArray(macroTarget):
   shorePoint(animal,t,reduced,macroTarget)
  const dx=wing.x-shoreX+p[2],dd=extension+shoreD[animal]-wing.d-p[0]
  if(tracking){
   wing.focusRange=Math.hypot(dx,dd,shoreY+p[1]-eye)
   if(!wing.freeLens)zoomGoal=habitatZoom()
  }
  tarYaw=branchYaw+Math.atan2(dx,dd)
  tarPitch=Math.atan2(shoreY+p[1]-eye,Math.hypot(dx,dd))-.17
  return
 }
 const snail=wing.view==='nudibranch'
 const strike=wing.view==='seahorse-strike'
 const p=strike?feedingPoint(annex.pivotFeed,t,macroTarget,reduced):macroPoint(wing.view,t,macroTarget)
 const dx=wing.x-(snail?-caseX:caseX)-(snail&&reduced?0:p[0])
 const dd=extension+caseD-wing.d-(snail&&reduced?-.209:p[2])
 tarYaw=branchYaw+Math.atan2(dx,dd)
 tarPitch=Math.atan2(caseY+p[1]-eye,Math.hypot(dx,dd))-.17
 if(strike){
  wing.focusRange=Math.hypot(dx,dd,caseY+p[1]-eye)
  if(!wing.freeLens)zoomGoal=habitatZoom()
 }
}
function watchRiver(){
 // Compute the same pose the renderer will use, including a paused seek
 // or the first frame before the forest has ever been visible.
 if(wing.view==='piranha'||wing.view==='discus'||wing.view==='discus-fry')
  annex.riverLife.update(t+annex.riverClock.offset,wing.d-annexStops.amazon[1],wing.x+17.8)
 const target=riverTarget(wing,t+annex.riverClock.offset,annex.riverLife,camera.aspect,reduced)
 wing.d=annexStops.amazon[1]+wing.paneOffset
 const dx=wing.x+17.8-target[2],dd=target[0]-wing.paneOffset
 if(wing.view==='pirarucu'||wing.view==='arowana'||wing.shoalSlot!=null){
  wing.focusRange=Math.hypot(dx,dd,target[1]-eye-wing.lift)
  if(!wing.freeLens)zoomGoal=habitatZoom()
 }
 tarYaw=branchYaw+Math.atan2(dx,dd)
 tarPitch=Math.atan2(target[1]-eye-wing.lift,Math.hypot(dx,dd))-.17
}
diveWatch.onclick=()=>{
 if(diveWatch.getAttribute('aria-disabled')==='true')return
 if(upper.pond){
  themes.stop()
  showInfo(null)
  upper.pond.next(t,paused||reduced)
  updateArea();dirty=true;hints();return
 }
 if(burrowViews.includes(watch?.windowId)){
  themes.stop()
  if(burrow.life.warn())setPaused(false)
  dirty=true;hints();return
 }
 if(watch?.windowId==='mandarin'){
  themes.stop()
  if(mandarin.hunt.feed())setPaused(false)
  dirty=true;hints();return
 }
 if(watch?.growth){
  const id=watch.growth.alternate
  themes.stop()
  return lookAtAnimal(id)
 }
 if(upper.deck?.label)return lookAtAnimal(caseViews[upper.deck.key]||upper.deck.key)
 if(watch?.canyon)return lookAtAnimal(watch.canyon==='canyon'?'canyon-shoal':'canyon')
 if(watch?.schoolId){
  const angle=upper.deck?.follow?.school?upper.snapshot():null
  lookAtAnimal(watch.tracking?watch.schoolId:schoolDetail(watch.schoolId))
  if(angle)enterDeck({...angle,dx:0,dz:0,zoom:1})
  return
 }
 if(watch?.windowId)return lookAtAnimal(nextWindow(watch.windowId)[0],false,watch.specimen??watch.shark)
 if(!dive&&!wing)return lookAtAnimal(shelfNext(watch?.shelf))
 if(dive)return lookAtAnimal(nextDeepView(dive))
 if(facingTrench())return lookAtAnimal(wing.view==='crab-feed'?'trench':wing.view==='spider-crab'?'crab-feed':'spider-crab')
 if(wing&&section(wing)>=9){
  if(byRoom.has(section(wing)))return lookAtAnimal(northExhibit())
  if(section(wing)===11&&facingEast())return lookAtAnimal('mangrove')
  if(section(wing)===12)return lookAtAnimal(streamNext(wing.view))
  if(section(wing)===10&&facingBrook())return lookAtAnimal('stream')
  if(section(wing)===11)return lookAtAnimal(bayNext(wing.view))
  if(section(wing)===10&&facingMeadow())return lookAtAnimal('meadow')
  const id=northExhibit()
  lookAtAnimal(wing.view===id?windowFor.get(id):id)
 }else if(nearLagoon())lookAtAnimal(wing.view==='eagle-ray'?'lagoon-hall':'eagle-ray')
 else if(wing?.view==='seahorse')lookAtAnimal('seahorse-strike')
 else if(wing?.view==='cuttlefish')lookAtAnimal('cuttle-strike')
 else if(nearCase())lookAtAnimal(isMacro(wing.view)?caseViews[shoreAnimal(wing.view)]:nearCase())
 else if(wing&&section(wing)===8)lookAtAnimal(otterNext(wing.view))
 else if(wing&&section(wing)===7){
  const action=riverAction(wing)
  if(!reduced&&(action.id==='arowana'||action.id==='pirarucu'))setPaused(false)
  lookAtAnimal(action.id,false,action)
 }
 else if(wing&&section(wing)===5)lookAtAnimal(wing.view==='seal-close'?'seals':'seal-close')
 else lookAtAnimal(wing?.view==='penguin-swim'?'penguins':wing?.showDive?'penguin-swim':'penguin-dive')
}
function prepareMap(){
 showHelp(false);showInfo(null);showMusic(false)
 keys.clear();fingers.clear();stickX=stickZ=glide=vx=vz=0
 contact=null;$('knob').style.transform=''
}
const updateVenue=visitorMap(lookAtAnimal,()=>{
 if(!themes.active)walk(false)
 prepareMap()
})
const updateWingMap=wingGuide(wingMap,lookAtAnimal,prepareMap)
let entering=false
const guide=fieldGuide(lookAtAnimal,program=>themes.begin(program))
const finds=fieldNotes({
 prepare:prepareMap,go:lookAtAnimal,
 name:id=>book.get(id==='anemone-shrimp'?thor:id)[0]
})
sideDoor.onclick=()=>{
 if(entering){entering=false;return}
 if(wing){lookAtAnimal('ring-return');return}
 if(reduced){lookAtAnimal(facingDoor()?'gallery':'passage');return}
 // Follow the very same threshold as manual movement. Let the visitor
 // take over at any point with the keyboard, pad or a look gesture.
 walk(false);glide=vx=vz=0;windowAim=null
 const ds=distance(entrance,s),turn=branchYaw-yaw-ds/R
 if(abs(ds)>.07||cos(turn)<.9998){
  trip={from:s,ds,angle:yaw-s/R,turn:Math.atan2(sin(turn),cos(turn)),
   height:pitch,side:offset,time:0,duration:.74+.29*abs(ds),approach:true}
  zoomGoal=1;dirty=true;return
 }
 tarPitch=-.152;tarYaw=yaw=branchYaw
 zoomGoal=baseZoom();entering=true
}
function facingDoor(){return cos(yaw-branchYaw)>.79}
for(const btn of wreckLinks.querySelectorAll('button'))btn.onclick=()=>lookAtAnimal(btn.dataset.view)
portal.onclick=()=>lookAtAnimal(dive?'canyon':'abyss')
let nearby=null
$('nearby').onclick=()=>{themes.stop();showHelp(false);showInfo(nearby)}
let trip=null
const updateMap=ringMap($('course'),target=>{
 if(dive)lookAtAnimal('canyon')
 walk(false);watch=null;showHelp(false);showInfo(null);showMusic(false)
 const ds=distance(target,s)
 const angle=yaw-s/R,exit=halls.includes(target)?PI/2:0
 trip={from:s,ds,angle,turn:Math.atan2(sin(exit-target/R-angle),cos(exit-target/R-angle)),
       height:pitch,side:offset,time:0,duration:reduced?0:.55+Math.sqrt(abs(ds))*.215}
 zoomGoal=1;glide=vx=vz=0;dirty=true;hints()
},()=>lookAtAnimal('passage'))
function transit(dt){
 if(!trip)return
 const m=trip
 m.time+=dt
 const u=m.duration?eased(0,m.duration,m.time):1
 s=m.from+m.ds*u;offset=m.side*(1-u)
 yaw=tarYaw=m.angle+m.turn*u+s/R
 pitch=tarPitch=m.height*(1-u)-(m.approach?.152*u:0)
 if(u>=1){
  trip=null
  if(m.approach){s=entrance;yaw=tarYaw=branchYaw;zoomGoal=baseZoom();entering=true}
 }
 dirty=true
}
function updateArea(){
 // The two marine cases still belong to Tropical Seas. Stamp the
 // adjoining galleries only after the visitor passes their door.
 const atBloom=wing&&section(wing)>=9
 const room=wing?(atBloom||abs(wing.x)>=11.72?section(wing):2):dive?6:1
 updateVenue(room)
 if(forestControls.hidden===(room===12))forestControls.hidden=room!==12
 if(!dataSaver&&!upper.deck&&!dive){
  lookAhead(wing?neighbours(section(wing),wing.x,wing.d-extension):
   neighbours(1,0,abs(distance(s,entrance))))
 }
 let name=wing?areaName(wing):dive?'심해 관측소':zones[zoneIndex(s)].name
 if(room===10&&facingBrook())name='계곡의 숲 입구'
 if(room===10&&facingMeadow())name='해초 초원 입구'
 if(room===11&&facingEast())name='동쪽 관람로'
 const micro=nearCase()
 if(micro&&(isShore(micro)?-sin(yaw-branchYaw):cos(yaw-branchYaw))>.51)name=caseNames[micro]
 else if(wing&&!atBloom&&wing.x>11.7&&wing.x<20.68){
  const facing=cos(yaw-branchYaw)
  if(abs(facing)>.3)name=facing<0?'일본거미게 수조':'해중림 수조'
 }
 const entranceNear=!dive&&!watch&&!trip&&abs(distance(s,entrance))<6
 if(sideDoor.hidden===!!(wing||entranceNear))sideDoor.hidden=!(wing||entranceNear)
 const label=entering?'이동 중지':wing?'해저 터널로':reduced&&!facingDoor()?'열대 바다관 입구 ↗':'열대 바다관으로'
 if(sideDoor.textContent!==label)sideDoor.textContent=label
 const atSeals=wing&&section(wing)===5
 const atCove=wing&&section(wing)===8
 const atRiver=wing&&wing.x< -11.75&&!atCove&&!atBloom
 const atLagoon=nearLagoon()&&cos(yaw-branchYaw)>.44
 const atShelf=watch?.shelf||!dive&&!wing&&!watch&&!trip&&abs(distance(s,gardenStation))<1.95
 const pelagic=nextWindow(watch?.windowId)
 const atTrench=facingTrench()
 const dragonet=watch?.windowId==='mandarin'?mandarin.hunt:null
 const partners=burrowViews.includes(watch?.windowId)?burrow.life:null
 const waiting=!!(partners&&!partners.ready||dragonet&&!dragonet.canFeed)
 if(waiting!==diveWatch.hasAttribute('aria-disabled')){
  if(waiting)diveWatch.setAttribute('aria-disabled','true')
  else diveWatch.removeAttribute('aria-disabled')
 }
 const atPool=partners||dragonet||watch?.growth||watch?.canyon||watch?.schoolId||pelagic||atShelf||dive||atLagoon||atBloom||atTrench||micro||atSeals||atRiver||atCove||wing&&wing.x>23.4&&section(wing)===4
 if(diveWatch.hidden===!!atPool)diveWatch.hidden=!atPool
 if(atPool){
  const wait=(splashAt-(t+annex.diveClock.offset)%divePeriod+divePeriod)%divePeriod
  const breathing=t%breathPeriod
  const next=atShelf?shelfNext(watch?.shelf):dive&&nextDeepView(dive)
  const text=upper.pond?'다음 잉어 →':partners?partners.label:
   dragonet?(dragonet.canFeed?'먹이 주기':dragonet.time-dragonet.lastDrop<1.4?'먹이가 내려와요':'먹이 주기 · '+Math.ceil(dragonet.cooldown)+'초'):
   watch?.growth?watch.growth.label+' ↗':
   watch?.canyon?(watch.canyon==='canyon'?'은빛 물고기 떼 ↗':'협곡 전체 보기'):
   watch?.schoolId?(watch.tracking?'무리 전체 보기 ↗':'한 마리 따라보기 ↗'):dive?(next==='lure-shrimp'?'새우와 미끼':next==='lanternfish'?'발광기관 확대':book.get(next)?.[0]??(next==='lantern-school'?'샛비늘치 무리':next==='vents'?'열수 분출공':'심해 전체 보기'))+' →':
   atShelf?(({'living-reef':'산호 절벽','worm-crown':'나선 아가미 확대','gold-fan':'황금빛 부채산호','tree-worms':'갯지렁이 군락'}[next]??book.get(next)[0])+' →'):
   pelagic?pelagic[1]+' ↗':
   atTrench?(wing.view==='crab-feed'?'수조 전체 보기':wing.view==='spider-crab'?'먹이 집는 모습 ↗':'일본거미게 가까이 ↗'):
   room===12?streamLabels[streamNext(wing.view)]+' →':
   byRoom.has(room)?eastAction(room,wing.view).name+' →':
   room===11&&facingEast()?'맹그로브의 숲 →':
   room===10&&facingBrook()?'계곡의 숲으로 →':
   room===11?bayLabels[bayNext(wing.view)]+' →':
   room===10&&facingMeadow()?'해초 초원으로 →':
   atLagoon?(wing.view==='eagle-ray'?'수조 전체 보기':'가오리 등 무늬 ↗'):
   room===10&&northExhibit()==='chambers'?(wing.view==='chambers'?'전시실 전체 보기':'단면 가까이 ↗'):
   atBloom?(annex.targets.has(wing.view)?'수조 전체 보기':book.get(northExhibit())[0]+' 가까이 ↗'):
   wing.view==='seahorse'?'먹이 사냥 보기 ↗':
   wing.view==='cuttlefish'?'새우 사냥 보기 ↗':
   micro?(isMacro(wing.view)?'수조 전체 보기':book.get(micro)[0]+' 가까이 ↗'):
   atCove?otterAction(wing.view):
   atRiver?riverAction(wing).label:
   atSeals?(wing.view==='seal-close'?'물범관 전체 보기':breathing>6.25&&breathing<9.45?'숨 고르는 중 ↗':reduced?'가까이 보기':'물범 따라보기 ↗'):
   wing.view==='penguin-swim'?'펭귄관 전체 보기':wing.showDive?'젠투펭귄과 나란히 ↗':wait>14.5||wait<.65?'다이빙 중 ↗':'다이빙 보기 ↗'
  if(diveWatch.textContent!==text)diveWatch.textContent=text
 }
 if(upper.pond){
  name='비단잉어 '+(upper.pond.index+1)+' / '+pondFish.length
 }else if(upper.deck?.label){
  name=upper.deck.label
  diveWatch.hidden=false
  diveWatch.textContent='이 수조 정면에서 보기 ↗'
 }
 if(wingMap.hidden===!!wing){
  $('course').hidden=!!wing
  wingMap.hidden=!wing
  if(!wing)updateWingMap(room,null)
 }
 if(wing)updateWingMap(room,wing,yaw-branchYaw,name)
 const hidden=!dive&&abs(distance(s,first+38.5*step))>4
 if(portal.hidden!==hidden)portal.hidden=hidden
 const showWreck=!wing&&!dive&&!watch&&!trip&&!auto&&abs(distance(s,wreckStation))<2.75
 if(wreckLinks.hidden===showWreck)wreckLinks.hidden=!showWreck
 if(!wing)updateMap(s,yaw)
 if($('zone').textContent!==name){
  $('zone').textContent=name
  updateSound()
 }
 if(upper.deck)return
 let best=null,score=0,dir=camera.getWorldDirection(v()),delta=v()
 const inGallery=wing&&wing.d>extension+5.3
 const deepTarget=dive==='lantern-school'?'lanternfish':dive
 for(let info of inGallery?annex.residents:dive?observatory.residents:highlights){
   if(!info.o.visible||!info.o.parent?.visible||!book.has(info.model))continue
   if(inGallery&&info.room!==room)continue
   if(dive)delta.copy(info.o.position)
   else delta.setFromMatrixPosition(info.o.matrixWorld).sub(camera.position)
   let distance=delta.length(),cosine=dir.dot(delta.normalize())
   if(cosine<.86||distance>(info.reefResident&&info.length<1?5:wing?11:32))continue
   // The giant squid can pass behind a much smaller subject. Prefer the
   // subject while it stays on axis, and release it on a manual pan.
   if(dive&&deepTarget===info.model&&cosine>.995){best=info;break}
   const value=(cosine-.85)*Math.sqrt(info.length/distance)*(info===nearby?1.18:1)
   if(value>score){score=value;best=info}
 }
 if(wing?.view==='seal-close'&&!reduced)best=annex.residents.find(f=>f.featuredSeal)
 if(wing?.view==='adelie')best=annex.residents.find(f=>f.featuredAdelie)
 if(isCrabShot(wing?.view))best=annex.residents.find(f=>f.featuredCrab)
 if(wing?.showDive&&!reduced)best=annex.residents.find(f=>f.featuredDiver)
 if(wing?.view==='penguin-swim'&&!reduced)best=annex.residents.find(f=>f.featuredSwimmer)
 if(otterShot(wing?.view))best=annex.residents.find(f=>f.featuredOtter)
 if(dive==='vents')best=null
 if(riverViews.has(wing?.view))best=annex.residents.find(f=>riverSubject(wing,f))
 if(isMacro(wing?.view))best=annex.residents.find(f=>f.model===shoreAnimal(wing.view)&&f.featured)
 if(annex.targets.has(wing?.view))best=annex.targets.get(wing.view).info
 if(wing?.view==='eagle-ray'&&!reduced)best=lagoonRays[wing.lagoon]
 if(watch?.specimen)best=watch.specimen
 if(watch?.windowId==='remora')best=escorts.riders[0].info
 if(watch?.bait)best=watch.bait
 if(watch?.shelf)best=intertidal.targets.get(watch.shelf).info
 if(watch?.dial)best=skyDial
 if(room===10&&northExhibit()==='chambers'&&cos(yaw-branchYaw)>.978)best=chamberDisplay
 if(watch?.shell)best=tridacna[watch.shell==='clam-green'?1:0]
 if(watch?.restingFish)best=watch.restingFish
 if(!watch?.sub&&(insideGate(s)||(!wing&&entranceNear&&facingDoor())))best=null
 if(nearby!==best){
  nearby=best;$('nearby').hidden=!nearby
  $('nearby').textContent=nearby?book.get(nearby.model)[0]:''
 }
}
function magnify(ratio){
 if(upper.deck){themes.stop();upper.magnify(ratio);dirty=true;hints();return}
 themes.stop()
 if(watch?.sub){
  watch.sub.magnify(ratio)
  dirty=true;hints();return
 }
 if(watch?.pan)watch.pan.freeLens=true
 if(watch?.rays)watch.rays.freeLens=true
 if(wing)wing.freeLens=true
 zoomGoal=clamp(baseZoom(),zoomLimit(),zoomGoal*ratio)
 if(watch?.mantle)watch.ratio=zoomGoal/reefZoom(1)
 if(watch?.play)watch.playRatio=zoomGoal/playZoom(t,camera.aspect,camera.fov,reduced)
 dirty=true;hints()
}
let keys=new Set(),fingers=new Map()
function hints(){
 if(themes.selecting)return
 document.body.classList.remove('quiet')
 clearTimeout(timer)
 if(!paused&&help.hidden&&musicPanel.hidden)timer=setTimeout(()=>document.body.classList.add('quiet'),4600)
}
function setPaused(state){
 paused=state
 $('pause').setAttribute('aria-label',state?'재생':'일시 정지')
 $('pause').title=(state?'재생':'일시 정지')+' (Space)'
 $('pause').querySelector('path').setAttribute('d',state?'M7 5v14l11-7z':'M8 5v14M16 5v14')
 hints()
}
function gateSpeed(at){
 return 1-eased(gateHalf+.1,gateHalf+2,Math.min(...gates.map(g=>abs(distance(at,g)))))
}
function walk(state){
 leaveDeck()
 themes.stop()
 entering=false
 if(wing){wing.showDive=false;wing.moon=null}
 if(state&&(wing?.lens||inRiverLens()||isCloseView(wing?.view))){
  wing.view=null;wing.lens=null;zoomGoal=baseZoom()
 }
 if(state&&(wing?.view==='seal-close'||otterShot(wing?.view)))wing.view=null
 if(state&&dive)lookAtAnimal('canyon')
 if(state&&wing){wing.next=nextStop(wing);wing.shelf=null}
 trip=null
 if(state)watch=null
 auto=state;$('walk').setAttribute('aria-pressed',state)
 $('walk').querySelector('span').textContent=state?'산책 중지':'자동 산책'
 if(state){
 
 glide=0;vx=vz=0;setPaused(false)
 yaw=Math.atan2(sin(yaw),cos(yaw));tarYaw=0;tarPitch=wing?-.17:0;joining=true
 }
 hints()
}
function reset(){
 wing=null
 annex.riverClock.offset=riverStart
 pondClock.offset=pondStart
 annex.diveClock.offset=0
 windowAim=null
 dive=null;portal.textContent='심해로 ↓'
 trip=null
 clearHunts()
 showInfo(null);showHelp(false);zoomGoal=1
 walk(false);s=t=glide=vx=vz=offset=yaw=pitch=tarYaw=tarPitch=0;dirty=true
 openingView()
}
function openingView(){
 zoom=zoomGoal=baseZoom()
 yaw=tarYaw=.149*(1-eased(.49,.92,camera.aspect))
 camera.zoom=zoom;camera.updateProjectionMatrix()
}
$('walk').onclick=()=>walk(!auto)
$('pause').onclick=()=>setPaused(!paused)
$('reset').onclick=reset
$('full').hidden=!document.fullscreenEnabled
if(!$('full').hidden){
 $('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
 document.addEventListener('fullscreenchange',()=>{
 let name=document.fullscreenElement?'전체 화면 종료':'전체 화면'
 $('full').setAttribute('aria-label',name);$('full').title=name+' (F)'
 $('full').querySelector('path').setAttribute('d',document.fullscreenElement?'M4 9h5V4m6 0v5h5M9 20v-5H4m16 0h-5v5':'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5')
 })
}
let vx=0,vz=0,stickX=0,stickZ=0,joining=false,contact=null
function move(ds){
 if(upper.deck){themes.stop();upper.pan(0,ds*.19);dirty=true;return}
 themes.stop();entering=false;trip=null;watch=null
 if(auto)walk(false)
 glide=clamp(-3,3,glide+ds)
}
const pad=$('pad')
function dragPad(e){
 if(e.pointerId!==contact)return
 let b=pad.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,z=b.top+b.height/2-e.clientY
 let len=max(33,Math.hypot(x,z));stickX=x/len;stickZ=z/len
 $('knob').style.transform='translate('+33*stickX+'px,'+(-33*stickZ)+'px)'
}
pad.onpointerdown=e=>{contact=e.pointerId;pad.setPointerCapture(contact);move(0);dragPad(e)}
pad.onpointermove=dragPad
pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=e=>{if(contact===e.pointerId){stickX=stickZ=0;contact=null;$('knob').style.transform=''}}
const upAxis=v(0,1,0)
function inRiverLens(){
 return riverViews.has(wing?.view)||wing?.view==='saved'&&section(wing)===7
}
function travel(f,r){
 if(wing?.lens||inRiverLens()||isCloseView(wing?.view)){
  wing.lens=null;zoomGoal=baseZoom()
 }
 if(wing){wing.showDive=false;wing.view=null;wing.moon=null}
 if(dive){tarYaw-=r*.69;tarPitch=clamp(-1.66,1.34,tarPitch+f*.61);dirty=true;return}
 if(wing){
  if(stepInside(wing,yaw-branchYaw,f,r)){
   const back=toRing(wing.x,wing.d)
   const correction=(back.s-entrance)/R
   s=back.s;offset=back.offset;wing=null
   yaw+=correction;tarYaw+=correction;showInfo(null);hints()
  }else if(wing.shelf){
   // Follow the sand bed when walking straight in from the labelled
   // overview. A manual drag takes over immediately.
   const dx=shoreX-wing.x,dd=abs(wing.d-extension-shoreD[wing.shelf])
   const mix=(1-eased(.38,2.44,dx))*(1-eased(.75,1.79,dd))
   const depth=wing.shelf==='garden-eel'?.355:.216
   tarPitch=lerp(-.126,-.17-Math.atan2(depth,dx+.34),mix)
   if(dx>2.55||dd>1.79)wing.shelf=null
  }
  dirty=true;return
 }
 // Integrate world-space movement, then constrain the eye to the tunnel cross-section.
 let a=.026+yaw-s/R
 let dx=-sin(a)*f+cos(a)*r,dz=-cos(a)*f-sin(a)*r
 let u=s/R,xx=R-(R-offset)*cos(u)+dx,zz=-(R-offset)*sin(u)+dz
 let next=Math.atan2(-zz,R-xx)
 let turn=Math.atan2(sin(next-u),cos(next-u))
 s+=R*turn;yaw+=turn;tarYaw+=turn
 offset=R-Math.hypot(xx-R,zz)
 if(offset<0&&inMouth(s,offset)){
  const here=fromRing(s,offset)
  if(here.d>=threshold){
   const correction=distance(entrance,s)/R
   s=entrance;offset=0;wing=here
   yaw+=correction;tarYaw+=correction
   zoomGoal=baseZoom();showInfo(null);hints()
  }
 }
 confine()
 dirty=true
}
canvas.onwheel=e=>{
 e.preventDefault()
 magnify(exp(clamp(-.36,.36,-e.deltaY*(e.deltaMode===1?.044:e.deltaMode===2?.55:.00165))))
}
function pinchGap(){
 const [a,b]=fingers.values()
 return max(3,Math.hypot(a.x-b.x,a.y-b.y))
}
canvas.onpointerdown=e=>{
 if(e.button!==0)return
 canvas.setPointerCapture(e.pointerId)
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,moved:false})
 if(fingers.size>1)for(let f of fingers.values())f.moved=true
 hints()
}
canvas.onpointermove=e=>{
 const old=fingers.get(e.pointerId)
 if(!old)return
 let dx=e.clientX-old.x,dy=e.clientY-old.y
 const gap=fingers.size>1?pinchGap():0
 if(Math.hypot(e.clientX-old.x0,e.clientY-old.y0)>5)old.moved=true
 old.x=e.clientX;old.y=e.clientY
 if(gap)magnify(pinchGap()/gap)
 else if(old.moved){
  if(upper.deck){themes.stop();upper.pan(dx/innerWidth,dy/innerHeight);dirty=true;return}
  themes.stop()
  if(watch?.sub){
   const factor=1.68/(innerHeight*zoom)
   watch.sub.orbit(dx*factor,-dy*factor)
   dirty=true;return
  }
  if(wing){
   wing.showDive=false;wing.moon=null;wing.shelf=null
   if(wing.view==='seal-close')wing.view='seals'
   if(otterShot(wing.view))wing.view='otters'
   // A drag releases the animal but keeps the lens, including a wide
   // portrait framing or a zoom beyond the walking camera's 5x limit.
   if(riverViews.has(wing.view)||isCloseView(wing.view)){
    wing.lens={floor:baseZoom(),limit:zoomLimit()}
    wing.view='saved'
   }
   wing.freeLens=true
  }
  // Let go of the animal without changing focal length on the first
  // drag or the next one. Movement and Escape restore the walking lens.
  if(watch?.family&&!watch.encounter)watch={still:true,manualWindow:true,clear:watch.clear}
  else if(watch?.mantle||watch?.canyon==='canyon-shoal')watch={still:true,savedZoom:zoomLimit(),manualReef:!!watch.mantle}
  else if(!watch?.manualWindow&&!watch?.manualReef)watch=null
  entering=false;trip=null;joining=false
  const f=1.94/(innerHeight*zoom)
  tarYaw+=dx*f;tarPitch=clamp(-1.66,1.34,tarPitch+dy*f)
 }
}
canvas.onlostpointercapture=canvas.onpointercancel=e=>fingers.delete(e.pointerId)
canvas.onpointerup=e=>{
 const f=fingers.get(e.pointerId);fingers.delete(e.pointerId)
 if(f&&!f.moved&&Math.hypot(f.x0-e.clientX,f.y0-e.clientY)<6){
  showHelp(false)
  const animal=identify(e.clientX,e.clientY)
  if(animal&&themes.active)themes.stop()
  showInfo(animal)
 }
}
addEventListener('pointermove',hints)
// Only reattach a camera that was actively following an animal. A manual
// composition keeps its own position, lens and angles, even in the same tank.
function photoSubject(){
 if(watch?.sub)return watch.sub.id
 if(watch?.shelf)return watch.shelf
 if(watch?.canyon)return watch.canyon
 if(watch?.bait)return watch.tracking?schoolDetail(watch.schoolId):watch.schoolId??'bait'
 const preset=wing?.view
 if(isCloseView(preset))return preset
 if(wing?.moon)return 'moon-jelly'
 if(otterShot(preset)||preset==='seal-close'||riverViews.has(preset))return preset
 const f=watch?.specimen
 if(!f)return null
 if(watch.rays)return 'ray'
 if(f.model===orca&&!watch.podHunt)return watch.family?'orca-close':'orca'
 if(watch.play)return 'play'
 if(f.model===dolphin)return 'dolphin'
 if(f.model===clown||f.model===tuna||f.model===marlin)return f.model===clown?'clown-reef':f.model===tuna?'tuna':'marlin'
 if(watch.pan)return followStops.get(f.model)
 if(watch.reef){
  if(f===resident)return 'moray'
  if(f===octo)return watch.eyeStudy?'octopus-eye':'octopus'
  for(const [name,den] of dens)if(f===den.specimen)return name
  for(const [name,animal] of wreckResidents)if(f===animal)return name
 }
 return null
}
// Request only the single drawing-buffer copy needed for a photograph.
// Re-render the last displayed pose, including when playback is paused.
function captureView(){
 if(roomGate.busy)throw new Error('Waiting for gallery textures')
 const venue=$('venueName').textContent,area=$('zone').textContent
 const zone=venue===area?venue:venue+' · '+area
 const title=upper.deck?(upper.deck.label||area)+(upper.elevation===90?' · 위에서 보기':' · 대각선 '+Math.round(upper.elevation)+'°'):
  wing?.view==='otter-paws'?'해달의 앞발과 조개':
  wing?.view==='discus-fry'?'그린 디스커스와 치어들':
  wing?.view==='beluga-ring'?'벨루가의 공기 고리':
  wing?.view==='ray-forage'?'푸른점가오리의 먹이 찾기':
  wing?.view==='hermit-hide'?'소라게와 상어 그림자':
  wing?.view==='seahorse-strike'?'해마의 먹이 사냥':
  wing?.view==='cuttle-strike'?'넓적갑오징어의 새우 사냥':
  dive==='lure-shrimp'?'초롱아귀의 불빛과 심해새우':
  watch?.windowId==='turtle-clean'?'바다거북과 옐로탱':
  watch?.canyon?(watch.canyon==='canyon'?'해저 협곡':'협곡의 은빛 물고기 떼'):
  wing?.view==='ayu-leap'?streamLabels[wing.view]:whaleTitles[whaleViews.indexOf(watch?.windowId)]||
  sharkTitles[sharkViews.indexOf(watch?.windowId)]||
  (watch?.sub?.lens instanceof FilterLens?$('nearby').textContent+' 먹이 시간':$('nearby').textContent||area)
 const view={s,offset,yaw,pitch,zoom:camera.zoom,dive,light:lightMode.value,subject:photoSubject(),
  wing:wing?{x:wing.x,d:wing.d,lift:wing.lift||0}:null}
 if(lightMode.value==='cycle')view.daylight=daylight
 if(wing&&section(wing)===12){
  view.season=annex.climate.season
  view.weatherTime=annex.climate.phase(t)
 }
 if(upper.deck){
  view.overhead=upper.snapshot()
  const follow=upper.deck.follow
  if(upper.pond)view.subject='koi'
  else if(!follow)view.subject=null
  else if(follow.group)view.subject='orca'
  else view.subject??=followStops.get(follow.subject.model)
 }
 if(annex.targets.get(view.subject)?.meadow)view.meadowTime=t+annex.meadowClock.offset
 if(wing&&section(wing)===7)view.riverTime=t+annex.riverClock.offset
 if(wing&&section(wing)===8)view.otterTime=t+annex.otterClock.offset
 if(nearCase()==='seahorse'||upper.deck?.key==='seahorse')view.pivotTime=annex.pivotFeed.snapshot(t)
 if(nearCase()==='cuttlefish'||upper.deck?.key==='cuttlefish')view.cuttleTime=annex.cuttleHunt.snapshot(t)
 if(dive==='angler'||dive==='lure-shrimp')view.lureTime=t+observatory.visit.offset
 if(wing?.lens)view.annexLens=wing.lens
 if(watch?.manualWindow)view.manualWindow=true
 if(view.subject&&(wing?.freeLens||watch?.pan?.freeLens||watch?.finished?.pan?.freeLens))view.manualZoom=true
 if((watch?.pan||upper.deck?.follow)&&Object.hasOwn(pelagicGroups,view.subject)){
  view.pelagicIndex=pelagicGroups[view.subject].indexOf(upper.deck?.follow?.subject??watch.specimen)
 }
 if(view.subject==='play'){
  view.playTime=t
  view.playRatio=watch.playRatio
 }
 if(watch?.mantle&&view.subject){
  view.octopusTime=t+mantleOffset.value
  view.octopusRatio=watch.ratio
 }
 if(view.subject==='dolphin'||view.subject==='orca-close'){
  view.podSlot=(view.subject==='dolphin'?dolphins:pod).indexOf(upper.deck?.follow?.subject??watch.specimen)
 }
 if(riverViews.has(view.subject)){
  if(wing.riverSlot!=null)view.riverSlot=wing.riverSlot
  if(wing.shoalSlot!=null)view.shoalSlot=wing.shoalSlot
 }
 if(view.subject==='penguin-dive')view.diveTime=(t+annex.diveClock.offset)%divePeriod
 const leap=annex.targets.get(view.subject)?.leap
 if(leap)view.leapTime=t+leap.offset
 if(view.subject==='remora')view.rideTime=(t+escorts.clock.offset)%hitchPeriod
 if(watch?.sub){
  view.framing=watch.sub.snapshot()
  if(view.subject==='turtle-clean')view.grazingTime=watch.sub.lens.age(t)
  if(feedingViews.includes(view.subject))view.feedingTime=watch.sub.lens.age(t)
  if(whaleViews.includes(view.subject))view.whaleTime=watch.sub.lens.age(t)
  if(sharkViews.includes(view.subject)){
   view.sharkTime=watch.sub.lens.age(t)
   if(view.subject==='white-close')view.sharkIndex=whiteIndividuals.indexOf(watch.specimen)
  }
  if(nestViews.includes(view.subject))view.nestTime=watch.sub.lens.age(t)
 }
 return captureFrame({created:Date.now(),title,zone,view})
}
function captureFrame(metadata){
 const ratio=min(devicePixelRatio,Math.sqrt(4000000/(innerWidth*innerHeight)))
 const normal=renderer.getPixelRatio()
 const originalScale=bubbleScale.value,preview=[]
 try{
  if(normal<ratio){
   renderer.setDrawingBufferSize(innerWidth,innerHeight,ratio)
   bubbleScale.value=clamp(.7,1.65,innerHeight*ratio/900)
   const deck=upper.deck
   if(deck?deck.room!==6:!dive){
    // Reuse the displayed pose. LOD hysteresis means a second pass at
    // preview resolution would not necessarily restore the same meshes.
    for(const info of individuals){
     const o=info?.o
     if(o?.visible&&o.geometry)preview.push([o,o.geometry,o.count])
    }
    const lens=deck?upper.camera:camera,focus=deck?(upper.pond?.subject??deck.follow?.subject):watch?.specimen
    fishDetail(lens,canvas.height,deck?focus:focus??annex.targets.get(wing?.view)?.info,deck?.group)
    if(!deck||deck.room===1)jellyDetail(lens,canvas.height,focus)
   }
  }
  exposeScene(true)
  return photograph(canvas,metadata)
 }finally{
  if(normal<ratio){
   for(const [o,geometry,count] of preview){
    o.geometry=geometry
    if(o.isInstancedMesh)o.count=count
   }
   renderer.setDrawingBufferSize(innerWidth,innerHeight,normal)
   bubbleScale.value=originalScale
   exposeScene()
  }
  warmup=2
  hints()
 }
}
function revisit(view){
 if(!view||![view.s,view.offset,view.yaw,view.pitch,view.zoom].every(Number.isFinite))return
 if(view.wing&&![view.wing.x,view.wing.d,view.wing.lift].every(Number.isFinite))return
 walk(false);windowAim=watch=null
 if(view.light==='cycle'&&Number.isFinite(view.daylight))daylight=view.daylight%dayLength
 lightMode.value=view.light
 lightMode.onchange();lighting.value.copy(targetLight)
 if(view.wing&&section(view.wing)===12&&view.season){
  setForestSeason(view.season,true)
  annex.climate.seek(t,view.weatherTime)
 }
 const id=view.subject
 if(view.wing&&view.pivotTime)annex.pivotFeed.restore(t,view.pivotTime)
 if(view.wing&&section(view.wing)===3)annex.cuttleHunt.restore(t,view.cuttleTime)
 if((view.dive==='angler'||view.dive==='lure-shrimp')&&Number.isFinite(view.lureTime)&&abs(view.lureTime)<1e9)
  observatory.visit.offset=view.lureTime-t
 if((riverViews.has(id)||view.wing&&section(view.wing)===7)&&Number.isFinite(view.riverTime)&&abs(view.riverTime)<1e9)
  annex.riverClock.offset=view.riverTime-t
 if((otterShot(id)||view.wing&&section(view.wing)===8)&&Number.isFinite(view.otterTime)&&abs(view.otterTime)<1e9)
  annex.otterClock.offset=view.otterTime-t
 const follow=id&&(id==='octopus-eye'||id==='remora'||feedingViews.includes(id)||sharkViews.includes(id)||whaleViews.includes(id)||intertidal.targets.has(id)||isCloseView(id)||otterShot(id)||id==='seal-close'||id==='moon-jelly'||riverViews.has(id)||
  burrowViews.includes(id)||id==='mandarin'||id==='turtle-clean'||studyModels.has(id)||nestViews.includes(id)||['ray','orca','dolphin','clown-reef','marlin','tuna','mega','liv','mosa','manta','whaleshark','whale','blue','moray','octopus'].includes(id)||
  Object.hasOwn(pelagicModels,id)||id==='orca-close'||id==='play'||id==='bait'||isSchool(id)||schoolSubject(id)||dens.has(id)||wreckResidents.has(id))
 if(follow){
  if(id==='penguin-dive'&&Number.isFinite(view.diveTime))annex.diveClock.offset=view.diveTime%divePeriod-t
  const leap=annex.targets.get(id)?.leap
  if(leap)leap.offset=(Number.isFinite(view.leapTime)&&abs(view.leapTime)<1e9?view.leapTime:leap.peak)-t
  if(annex.targets.get(id)?.meadow){
   const age=view.meadowTime
   annex.meadowClock.offset=(Number.isFinite(age)&&abs(age)<1e9?age:annex.targets.get(id).cue)-t
  }
  let individual=null
  if(riverViews.has(id)||id==='play')individual=view
  else if((id==='dolphin'||id==='orca-close')&&Number.isInteger(view.podSlot))individual=(id==='dolphin'?dolphins:pod)[view.podSlot]
  else if(id==='white-close'&&Number.isInteger(view.sharkIndex))individual=whiteIndividuals[view.sharkIndex]
  else if(Number.isInteger(view.pelagicIndex)&&Object.hasOwn(pelagicGroups,id))individual=pelagicGroups[id][view.pelagicIndex]
  lookAtAnimal(id,true,individual)
  if(watch?.mantle){
   if(Number.isFinite(view.octopusTime)&&abs(view.octopusTime)<1e9)mantleOffset.value=view.octopusTime-t
   if(Number.isFinite(view.octopusRatio))watch.ratio=clamp(.05,16,view.octopusRatio)
   zoomGoal=reefZoom()
  }
  const lens=wing||watch?.pan
  if(lens&&view.manualZoom===true){
   lens.freeLens=true
   zoomGoal=clamp(baseZoom(),zoomLimit(),view.zoom)
  }
  if(id==='remora'&&Number.isFinite(view.rideTime))escorts.clock.offset=view.rideTime%hitchPeriod-t
  if(watch?.sub){
   watch.sub.restore(view.framing)
   if(id==='turtle-clean'&&Number.isFinite(view.grazingTime))watch.sub.lens.start=t-view.grazingTime%watch.sub.lens.period
   if(feedingViews.includes(id)&&Number.isFinite(view.feedingTime))watch.sub.lens.start=t-view.feedingTime%feedingPeriod
   if(sharkViews.includes(id)&&Number.isFinite(view.sharkTime))watch.sub.lens.start=t-view.sharkTime%watch.sub.lens.period
   if(whaleViews.includes(id)&&Number.isFinite(view.whaleTime))watch.sub.lens.start=t-view.whaleTime%watch.sub.lens.period
   if(nestViews.includes(id)&&Number.isFinite(view.nestTime))watch.sub.lens.start=t-view.nestTime%watch.sub.lens.period
  }
 }else{
  s=view.s;offset=view.offset
  dive=Object.hasOwn(deepViews,view.dive)?view.dive:null
  wing=!dive&&view.wing?{...view.wing,view:'saved',freeLens:true,lens:null}:null
  if(wing){
   const lens=view.annexLens
   if(Number.isFinite(lens?.floor)&&Number.isFinite(lens.limit)){
    wing.lens={floor:clamp(.27,1,lens.floor),limit:clamp(1,24,lens.limit)}
   }else if(view.zoom<baseZoom()||view.zoom>zoomLimit()){
    // Older photos contain the selected magnification only.
    const z=clamp(.27,24,view.zoom)
    wing.lens={floor:min(baseZoom(),z),limit:max(zoomLimit(),z)}
   }
  }
  portal.textContent=dive?'협곡으로 ↑':'심해로 ↓'
  if(!wing&&!dive&&(id==='canyon'||id==='canyon-shoal')){
   watch=canyonWatch(id)
  }else if(!wing&&!dive&&view.manualWindow===true){
   watch={still:true,manualWindow:true,clear:true}
  }else if(!wing&&!dive&&(view.zoom>zoomLimit()||view.zoom<baseZoom())){
   watch={still:true,savedZoom:clamp(.4,36,view.zoom)}
  }
  yaw=tarYaw=view.yaw;pitch=tarPitch=view.pitch
  zoomGoal=clamp(baseZoom(),zoomLimit(),view.zoom)
 }
 camera.zoom=zoom=zoomGoal
 camera.updateProjectionMatrix()
 if(view.overhead)enterDeck(view.overhead)
 dirty=true;hints()
}
const themes=themePlayer({
 prepare(id){
  if(navigator.connection?.saveData)return
  const mask=roomMask(id)
  if(!roomPaint.needs(mask))return
  const warm=()=>roomPaint.warm(mask)
  if(window.requestIdleCallback)window.requestIdleCallback(warm,{timeout:1400})
  else setTimeout(warm,0)
 },
 resumeGuide:id=>guide.resume(id),
 select(id,shot){
  lookAtAnimal(shot.followFish?schoolDetail(id):id)
  if(id==='angler'&&shot.light==='night')observatory.visit.offset=approachCue-shot.duration-t
  zoom=camera.zoom=zoomGoal;camera.updateProjectionMatrix()
  document.body.classList.toggle('cinema',!!shot.camera)
  if(shot.camera)enterDeck(null,shot.camera[0])
 },
 compose(shot,elapsed){
  composeShot(upper,shot,elapsed)
  dirty=true
 },
 finish(){
  document.body.classList.remove('cinema')
  if(upper.deck){
   upper.incline(Math.round(upper.tilt))
   upper.swivel(Math.round(upper.turn))
   deckControls()
  }
 },
 play(){setPaused(false);hints()},
 paused:()=>paused,reduced,lights:tourLights,forest:forestTour
})
const album=photoAlbum({
 capture:captureView,revisit,
 onOpen(){
  showHelp(false);showInfo(null);showMusic(false)
  keys.clear();fingers.clear();contact=null;stickX=stickZ=glide=vx=vz=0
  $('knob').style.transform=''
 },
 onClose(){
  last=performance.now();pace=measure=frames=0;warmup=4
  dirty=true;hints()
 }
})
for(let b of document.querySelectorAll('button'))b.addEventListener('click',e=>{if(e.detail)b.blur()})
addEventListener('keydown',e=>{
 if(!$('loading').hidden||roomGate.busy)return
 if(guideMap.open||wingRoutes.open||album.open||finds.active||e.code==='KeyB')return
 if(e.target.tagName==='SELECT')return
 if(e.altKey||e.ctrlKey||e.metaKey)return
 if(e.code==='Escape'&&!musicPanel.hidden){showMusic(false);musicButton.focus();return}
 if((e.target===tilt||e.target===orbitSlider)&&['Escape','KeyX','KeyV','Digit0','KeyQ','KeyE'].includes(e.code))e.target.blur()
 else if(e.target.tagName==='INPUT'&&e.code!=='KeyM')return
 hints()
 if(e.code==='KeyX'&&!e.repeat){diagonal.click();return}
 if(upper.deck&&upper.tilt!=null&&(e.code==='KeyQ'||e.code==='KeyE')){
  themes.stop()
  swivel(upper.goal+(e.code==='KeyE'?1:-1)*(e.repeat?1:5))
  return
 }
 if(e.code==='KeyV'&&!e.repeat){upperButton.click();return}
 if(upper.deck&&e.code==='Escape'&&card.hidden&&help.hidden){themes.stop();leaveDeck(true);return}
 if(e.code==='KeyH'&&!e.repeat){finds.open();return}
 if(e.code==='KeyT'&&!e.repeat){themes.choose();return}
 if(e.code==='KeyN'&&!e.repeat){e.preventDefault();guide.open(true);return}
 if(themes.active&&e.code==='Escape'&&!e.repeat){themes.stop();return}
 if(themes.active&&['BracketLeft','BracketRight'].includes(e.code)){
  if(!e.repeat)themes.skip(e.code==='BracketLeft'?-1:1)
  return
 }
 if(e.code==='Space'&&document.activeElement.tagName==='BUTTON')return
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','Space'].includes(e.code))e.preventDefault()
 if(e.repeat)return
 if(e.code==='KeyC'||e.code==='KeyP'){
  e.preventDefault()
  $(e.code==='KeyC'?'takePhoto':'openAlbum').click()
  return
 }
 keys.add(e.code)
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD'].includes(e.code)){
 if(upper.deck)return
 move(0)
 if(['ArrowUp','ArrowDown','KeyW','KeyS'].includes(e.code))vz+=['ArrowUp','KeyW'].includes(e.code)?.36:-.36
 if(['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(e.code))vx+=['ArrowRight','KeyD'].includes(e.code)?.36:-.36
 }
 if(e.code==='Enter'&&e.target.tagName!=='BUTTON'){
  const animal=identify(innerWidth/2,innerHeight/2)
  if(animal)themes.stop()
  showInfo(animal)
 }
 if(e.code==='KeyL'){lightMode.selectedIndex=(lightMode.selectedIndex+1)%lightMode.options.length;lightMode.onchange()}
 if(e.code==='KeyM')$('sound').click()
 if(e.code==='Slash')showHelp(help.hidden)
 if(e.code==='Escape'){
  entering=false
  if(watch?.sub){
   if(!card.hidden||!help.hidden){showInfo(null);showHelp(false);return}
   if(nestViews.includes(watch.windowId))return lookAtAnimal('clown-reef')
   if(watch.windowId==='mandarin')return lookAtAnimal('emperor')
   if(burrowViews.includes(watch.windowId))return lookAtAnimal(watch.windowId==='pistol-shrimp'?'watchman-goby':'emperor')
   return lookAtAnimal(watch.windowId==='whale-feed'?'whaleshark':nextWindow(watch.windowId)[0],false,watch.specimen)
  }
  if(wing&&card.hidden&&help.hidden){lookAtAnimal('ring-return');return}
  if((dive||watch?.canyon==='canyon-shoal')&&card.hidden&&help.hidden)return lookAtAnimal('canyon')
  if(trip&&insideGate(s,.5)){s=openStation(s);dirty=true}
  trip=null;watch=null;showInfo(null);showHelp(false)
 }
 if(e.code==='Equal'||e.code==='NumpadAdd')magnify(1.22)
 if(e.code==='Minus'||e.code==='NumpadSubtract')magnify(1/1.22)
 if(e.code==='Digit0'){
  if(upper.deck){themes.stop();upper.reset();deckControls();return}
  if(watch?.sub){watch.sub.reset();dirty=true}
  else if(watch?.play){watch.playRatio=1;zoomGoal=playPower();dirty=true}
  else if(watch?.mantle){watch.ratio=1;zoomGoal=reefZoom();dirty=true}
  else magnify(baseZoom()/zoomGoal)
 }
 if(e.code==='KeyG')walk(!auto)
 if(e.code==='Space')setPaused(!paused)
 if(e.code==='KeyR')reset()
 if(e.code==='KeyF'&&document.fullscreenEnabled)$('full').click()
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',()=>{keys.clear();fingers.clear()})
addEventListener('resize',()=>dirty=true)
let frames=0,measure=0,level=1,spare=0,pace=0,warmup=6,late=0
function sampleLoad(elapsed,moving=false){
 // Observe real time (not simulation time). A single slow frame, including
 // a shader warm-up, shouldn't cause another drawing-buffer allocation.
 if(warmup>0){late=0;warmup--;return}
 if(elapsed>.024)late++
 measure+=min(.06,elapsed)
 if(++frames<15||measure<.55)return
 const average=measure/frames
 let next=level
 // Several missed refreshes during a walk can be visible well before
 // the average frame time reaches 22 ms. Never resize for a lone spike.
 if(average>.022||moving&&average>.018&&late>=4&&late*6>=frames){
  next=max(.55,level*(average>.033?.81:.91))
  spare=0
 }else if(average<.0178&&level<1&&!moving){
  if(++spare>=10){next=min(1,level*1.065);spare=0}
 }else spare=0
 if(next!==level){level=next;resizeBuffer();warmup=3}
 measure=frames=late=0
}
document.addEventListener('visibilitychange',()=>{
 last=performance.now();pace=measure=frames=spare=0;warmup=6
})
function frame(now){
 if(roomGate.busy){last=now;requestAnimationFrame(frame);return}
 if(album.open||guideMap.open||wingRoutes.open||finds.active){last=now;requestAnimationFrame(frame);return}
 // Smooth alternating long/short frames without storing a backlog of time.
 // A tab switch or a long stall must not launch the fish forward.
 const elapsed=clamp(0,.1,(now-last)*.001);last=now
 const advance=!paused&&!document.hidden
 if(!advance)pace=0
 else pace=frameStep(pace,elapsed)
 const dt=advance?pace:min(elapsed,.046)
 if(upper.deck&&upper.advance(dt,reduced))dirty=true
 themes.advance(advance?dt:0)
 if(advance)t+=dt
 if(advance&&!upper.deck){
  if(wing?.view==='seal-close'&&!reduced)watchSeal()
  if(wing?.view==='adelie'&&!reduced)tarYaw=branchYaw+adelieHeading(t)
  if(otterShot(wing?.view)&&!reduced)watchOtter()
  if(wing?.view==='eagle-ray'&&!reduced){
   const lens=watchLagoon()
   if(!wing.freeLens)zoomGoal=lens
  }
  if(annex.targets.has(wing?.view)&&!reduced)watchBloom()
  if(riverViews.has(wing?.view)&&!reduced)watchRiver()
  if((wing?.view==='nudibranch'||wing?.view==='seahorse-strike'||isShore(wing?.view))&&!reduced)watchMacro()
  if(wing?.moon){
   // Hold the centre of the near bell, leaving extra room below its rim.
   const p=wing.moon.position,dx=wing.x-p.x,dd=extension-p.z-wing.d
   tarYaw=branchYaw+Math.atan2(dx,dd)
   tarPitch=Math.atan2(p.y-eye-.025,Math.hypot(dx,dd))-.17
  }
  if(!reduced&&(wing?.showDive||wing?.view==='penguin-swim'))watchPenguin()
  if(!reduced&&isCrabShot(wing?.view))watchCrab()
  if(auto&&wing){
   const heading=tour(wing,dt)+branchYaw
   tarYaw=yaw+Math.atan2(sin(heading-yaw),cos(heading-yaw))
   const shore=isShore(nearCase())&&-sin(heading-branchYaw)>.78
   tarPitch=shore?-.18:section(wing)===3?(cos(heading-branchYaw)<-.4?-.245:-.028):section(wing)>=4?-.116:-.17
  }else if(auto){s+=dt*(1.08+.35*gateSpeed(s));offset*=exp(-dt*2.1)}
 }
 if(advance&&!firstPaint){
  if(trial)measureGraphics(elapsed)
  else sampleLoad(elapsed,!!(fingers.size||contact!=null||abs(vz)+abs(vx)+abs(glide)>.01||entering||trip))
 }
 let key=k=>Number(keys.has(k))
 let f=stickZ+key('ArrowUp')+key('KeyW')-key('ArrowDown')-key('KeyS'),r=stickX+key('ArrowRight')+key('KeyD')-key('ArrowLeft')-key('KeyA')
 if(upper.deck&&(f||r)){
  themes.stop()
  upper.pan(-r*dt*.55,f*dt*.55)
  dirty=true;f=r=0
 }
 if(f||r){entering=false;watch=null;trip=null}
 transit(dt)
 const running=key('ShiftLeft')||key('ShiftRight')
 let speed=(running?3.8:1.97)/max(1,Math.hypot(f,r))
 if(entering){
  const remaining=annexStops.gallery[1]-(wing?wing.d:-offset)
  travel(min(remaining,dt*min(2.45,1.2+remaining*1.9)),0)
  if(wing&&wing.d>=annexStops.gallery[1]-.001)entering=false
 }else if(!auto){
 let k=1-exp(-dt*14)
 vz=lerp(vz,f*speed,k);vx=lerp(vx,r*speed,k)
 if(abs(vz)+abs(vx)+abs(glide)>.0005)travel(vz*dt+glide*k,vx*dt)
 glide*=1-k
 }
 zoomGoal=clamp(baseZoom(),zoomLimit(),zoomGoal)
 if(wing?.lift&&(auto||!wing.view)){
  wing.lift=abs(wing.lift)<.001?0:wing.lift*exp(-dt*4)
  dirty=true
 }
 if(abs(zoomGoal-zoom)>.00001){
  // Release the long lens immediately when leaving a wreck portrait.
  const leaving=zoom>5&&zoomLimit()<=5&&!inRiverLens()&&!dive&&!watch?.schoolId&&!watch?.sub&&!watch?.shelf&&!watch?.specimen?.portrait&&!watch?.study&&!nearCase()&&!(wing&&section(wing)>=9)
  zoom=lerp(zoom,zoomGoal,reduced||leaving?1:1-exp(-dt*13))
  camera.zoom=zoom;camera.updateProjectionMatrix();dirty=true
 }
 if(advance&&lightMode.value==='cycle'){
  const night=targetLight.y>.58
  daylight=(daylight+dt)%dayLength
  lightingAt(daylight,targetLight)
  if(night!==(targetLight.y>.58))updateSound()
 }
 if(lighting.value.distanceToSquared(targetLight)>.000001){
 lighting.value.lerp(targetLight,reduced?1:1-exp(-dt*5));dirty=true
 }
 ambience()
 const striking=wing?.view==='kingfisher'||wing?.view==='dipper'||wing?.view==='tree-frog'||wing?.view==='diving-beetle'||wing?.view==='dragonfly'
 let k=reduced?1:1-exp(-dt*(auto&&joining?1.45:striking?39:15))
 if(advance||dirty||abs(tarYaw-yaw)+abs(tarPitch-pitch)>.00005){
 const turn=(tarYaw-yaw)*k
 yaw+=auto&&joining&&!reduced?clamp(-dt*.87,dt*.87,turn):turn
 pitch+=(tarPitch-pitch)*k
 draw();dirty=false
 if(firstPaint&&!roomGate.busy){
  firstPaint=false
  welcome.finish();$('loading').hidden=true;hints()
  if(view==='guide'&&!params.has('tour'))guide.open()
  if(view==='finds'&&!params.has('tour'))finds.open()
 }
 }
 requestAnimationFrame(frame)
}
// Score the current and upcoming view of each live shark. Moving the
// observer never resets simulation time or relocates an animal.
function broadside(time){
 let best=-Infinity,view
 for(const route of whites){
  const pos=route(time),next=route(time+1.9),heading=next.clone().sub(pos).normalize()
  const angle=Math.atan2(-pos.z,R-pos.x),arc=R*angle
  const gap=R-Math.hypot(pos.x-R,pos.z)
  const panel=first+(Math.floor((arc-first)/step)+.5)*step
  const margin=camera.aspect<.87?.56:1.14
  const station=clamp(panel-margin,panel+margin,arc+.82*Math.sign(heading.dot(v(sin(angle),0,-cos(angle)))))
  const side=clamp(-.92,1.28,(1.35-camera.aspect)*2.2-.54)
  const viewer=viewerAt(station,side)
  const line=pos.clone().sub(viewer).normalize()
  const score=(insideGate(station,2.4)?-100:0)-2.35*abs(route(time+.12).sub(pos).normalize().y)-1.62*abs(heading.y)-abs(pos.y-2.05)-.87*abs(next.y-2.05)-2.7*abs(heading.dot(line))-.75*abs(gap+5.55)
  if(score>best){
   best=score
   view={station,side,route,target:pos.lerp(next,clamp(.08,.36,camera.aspect*.24))}
  }
 }
 return view
}
// Only a requested close-up seeks in time. During a walk the observer
// stays in control and all encounters play out on the current timeline.
const largeSwimmers=individuals.slice(1).filter(i=>i.length>2&&i.basePath)
function chooseHunt(model){
 const big=model===mega,fast=model===blacktip
 const tempo=big?1.42:fast?.76:1
 const burst=big?3.35:fast?1.86:2.79
 let best=Infinity,choice
 for(const fish of hunters){
  if(fish.model!==model)continue
  for(let skip=0;skip<=78;skip+=2){
   const start=t+skip
   if(fish.hunt&&start<=fish.hunt.hit+14*tempo)continue
   const hit=start+4.65*tempo,at=hit+timeGain({burst,tempo},0)
   const p=fish.basePath(at)
   const dir=fish.basePath(at+.25).sub(fish.basePath(at-.25)).normalize()
   const aim=p.clone().addScaledVector(dir,fish.length*.455)
   const gap=R-Math.hypot(aim.x-R,aim.z)
   const arc=R*Math.atan2(-aim.z,R-aim.x)
   if(insideGate(arc,3.2))continue
   const center=first+(Math.floor((arc-first)/step)+.5)*step
   const viewer=viewerAt(clamp(center-.95,center+.95,arc),Math.sign(gap)*1.2)
   const line=aim.clone().sub(viewer),distance=line.length()
   line.normalize()
   let score=abs(gap+(big?11.5:5.25))*.65+abs(aim.y-2.5)+4*abs(dir.y)+5*abs(dir.dot(line))+.035*skip
   if(score>=best)continue
   for(const other of largeSwimmers){
    if(other===fish)continue
    const q=other.basePath(hit).sub(viewer)
    const axis=other.basePath(hit+.18).sub(other.basePath(hit-.18)).normalize()
    for(const k of [-.34,0,.34]){
     const sample=q.clone().addScaledVector(axis,k*other.length)
     sample.addScaledVector(line,-clamp(0,distance,sample.dot(line)))
     score+=max(0,1.15+.13*other.length-sample.length())*3
    }
   }
   if(score<best){best=score;choice={start,fish}}
  }
 }
 return choice
}
// Project the sight line onto the curved tunnel. Keep the head, open
// jaws and prey inside one glass panel for the duration of the bite.
function clearPanel(h,station,side){
 const at=mouthAt(h,h.hit-.41*h.tempo)
 const samples=[h.aim,at.point,at.point.clone().addScaledVector(at.forward,-.19*h.fish.length),
  mouthAt(h,h.hit+.27*h.tempo).point]
 let best=Infinity,chosen=station
 for(let k=-32;k<=32;k++){
  const here=station+.12*k,eyePos=viewerAt(here,side)
  if(insideGate(here,1.5))continue
  let cost=abs(k)*.022
  for(const p of samples){
   const q=v()
   let lo=0,hi=1
   for(let i=0;i<11;i++){
    const u=.5*(lo+hi)
    q.lerpVectors(eyePos,p,u)
    const x=R-Math.hypot(q.x-R,q.z),at=R*Math.atan2(-q.z,R-q.x)
    if(x*x+(q.y-base-floorY(at))**2>(tubeRadius+expansion(at))**2)hi=u
    else lo=u
   }
   const arc=R*Math.atan2(-q.z,R-q.x)
   const gap=abs(arc-first-step*Math.round((arc-first)/step))
   cost+=max(0,1.18-gap)**2*3.3
  }
  if(cost<best){best=cost;chosen=here}
 }
 return chosen
}
function watchHunt(key){
 const model=predators[key]
 if(!model)return
 const shot=chooseHunt(model)
 if(!shot)return
 t=shot.start
 retireHunts(t);nextHunt=t+30
 watch=beginHunt(model,t,shot.fish)
 if(!watch)return
 const {aim}=watch,arc=R*Math.atan2(-aim.z,R-aim.x)
 const along=watch.forward.dot(v(sin(arc/R),0,-cos(arc/R)))
 const station=arc+(model===mega?Math.sign(along)*5.85:0)
 const panel=first+(Math.floor((station-first)/step)+.5)*step
 s=clamp(panel-.95,panel+.95,station)
 const sign=Math.sign(R-Math.hypot(aim.x-R,aim.z))
 offset=sign*(camera.aspect<.87?-.98:model===blacktip?1.76:1.21)
 s=openStation(clearPanel(watch,openStation(station),offset))
 if(camera.aspect>=.87||model===blacktip)zoomGoal=model===whiteShark?1.17:zoomLimit()
 trackHunt();setPaused(false);dirty=true;hints()
}
function trackHunt(){
 const h=watch,u=(t-h.hit)/h.tempo
 if(u>2.1){watch=null;return}
 const m=mouthAt(h,t)
 const body=h.fish.body
 if(t>=body.time&&t-body.time<.16)m.point.add(body.shift)
 const bias=clamp(.035,.19,.105*camera.aspect)*(h.fish.model===mega?.7:1)
 const target=m.point.addScaledVector(m.forward,-bias*h.fish.length+.47*(1-eased(-2,0,u)))
 const dir=target.sub(viewerAt(s,offset)).normalize()
 // Bring the pan to rest as the shark coasts out of frame.
 const end=1-eased(1.24,2.1,u)
 const angle=Math.atan2(-dir.x,-dir.z)+s/R-.026-yaw
 yaw=tarYaw=yaw+end* Math.atan2(sin(angle),cos(angle))
 pitch=tarPitch=lerp(pitch,clamp(-1.43,1.34,Math.asin(dir.y)-.17),end)
}
const podEnd=v(),podAxis=v()
function aimAtPod(){
 // Centre the extremes in angular space so the closest whale's head
 // and tail count as much as the full span of a more distant animal.
 let left=Infinity,right=-Infinity,low=Infinity,high=-Infinity
 // The pod can straddle the -PI/+PI seam. Unwrap both tips about
 // the centre of the viewing pane before finding their midpoint.
 const facing=-PI/2-s/R
 for(const {o} of pod){
  for(let side=-1;side<=1;side+=2){
   podAxis.set(.5*side,0,0)
   o.userData.course.deform(podAxis).multiplyScalar(o.scale.x).applyQuaternion(o.quaternion)
   const d=podEnd.copy(o.position).add(podAxis).sub(camera.position)
   const delta=Math.atan2(-d.x,-d.z)-facing
   const az=facing+Math.atan2(sin(delta),cos(delta)),el=Math.atan2(d.y,Math.hypot(d.x,d.z))
   left=min(left,az);right=max(right,az)
   low=min(low,el);high=max(high,el)
  }
 }
 yaw=tarYaw=(left+right)/2+s/R-.026
 pitch=tarPitch=(low+high)/2-.17
}
function feedAtWindow(info,lens){
 const age=lens.age(t)
 const feast=filterStroke(info.o.material.uniforms.feast.value,age,lens.manta)
 food.update(info,age,feast,lens.manta,lighting.value.y)
}
function aimAtFish(info){
 // Evaluate after avoidance, before the schools are culled against the view.
 if(watch.sub){
  const {sub}=watch,{lens}=sub
  if(lens instanceof FilterLens){
   feedAtWindow(info,lens)
   lens.update(info.o,t,camera)
  }else if(lens instanceof TurtleLens||lens instanceof NestLens||lens instanceof SharkLens||lens instanceof MandarinLens||lens instanceof BurrowLens){
   lens.update(info.o,t,camera)
  }else if(lens instanceof WhaleLens){
   lens.update(info.o,watch.companion?.o,t,camera)
   if(watch.companion)whaleBubbles.update(info.o,watch.companion.o,lens.age(t),lighting.value.y,t)
  }else lens.update(info.o,escorts.riders[0].info,camera)
  const power=sub.compose()
  camera.position.copy(lens.eye)
  const dir=sight.subVectors(lens.target,lens.eye)
  yaw=tarYaw=Math.atan2(-dir.x,-dir.z)+s/R-.026
  pitch=tarPitch=Math.atan2(dir.y,Math.hypot(dir.x,dir.z))-.17
  if(camera.zoom!==power||zoomGoal!==power){
   zoom=camera.zoom=zoomGoal=power
   camera.updateProjectionMatrix()
  }
 }else if(watch.pan){
  const firstPass=watch.growth?watch.pan.aspect!==camera.aspect:
   watch.pan.last===null&&watch.pan.whale&&whaleZoomFloor(camera.aspect)<1
  const pan=watch.pan.update(info,camera.position,t,camera.fov,camera.aspect)
  yaw=tarYaw=pan.yaw+s/R-.026
  pitch=tarPitch=clamp(-1.43,1.34,pan.pitch-.17)
  if(!pan.freeLens)zoomGoal=pan.zoom
  if((firstPass||pan.reframe)&&!pan.freeLens){
   zoom=camera.zoom=pan.zoom
   camera.updateProjectionMatrix()
  }
  if(pan.done)watch={still:true,openWater:true,family:watch.family,windowId:watch.windowId,
   finished:passageModels.has(info.model)?{specimen:info,pan:watch.pan}:null,
   shark:watch.windowId==='white'?info:null,clear:watch.clear&&!!watch.family}
 }else if(watch.reef){
  const d=sight.copy(watch.reef)
  if(info.portrait?.centre&&!reduced){
   d.copy(info.portrait.centre).multiply(info.o.scale).applyQuaternion(info.o.quaternion).add(info.o.position)
  }
  d.sub(camera.position)
  yaw=tarYaw=Math.atan2(-d.x,-d.z)+s/R-.026
  pitch=tarPitch=Math.atan2(d.y,Math.hypot(d.x,d.z))-.17
 }else if(watch.rays){
  const lens=watch.rays
  const snap=lens.update(gardenPair,camera.position,t,camera.fov,camera.aspect)
  yaw=tarYaw=lens.yaw+s/R-.026
  pitch=tarPitch=lens.pitch-.17
  if(!lens.freeLens){
   zoomGoal=lens.zoom
   if(snap){zoom=camera.zoom=zoomGoal;camera.updateProjectionMatrix()}
  }
  if(reduced){
   zoomGoal=zoom=camera.zoom=min(zoomGoal,max(.54,camera.aspect*.69))
   camera.updateProjectionMatrix()
   watch={family:ray,still:true,openWater:true,clear:true}
  }
 }else if(watch.play){
  const point=playView(t)
  const dir=point.sub(camera.position)
  yaw=tarYaw=Math.atan2(-dir.x,-dir.z)+s/R-.026
  pitch=tarPitch=Math.atan2(dir.y,Math.hypot(dir.x,dir.z))-.17
  zoomGoal=playPower()
  if(t>=playEnd)watch={still:true,openWater:true,family:dolphin,encounter:true,savedZoom:zoomGoal}
 }else if(watch.podHunt){
  const d=loc(podStation,12.4,3.43).sub(camera.position)
  yaw=tarYaw=Math.atan2(-d.x,-d.z)+s/R-.026
  pitch=tarPitch=Math.atan2(d.y,Math.hypot(d.x,d.z))-.17
 }else if(info.model===orca)aimAtPod()
 else{
  // Track the route directly, easing only the short avoidance component.
  // Contact should move the fish without shaking the entire background.
  const p=info.o.position,shift=info.body.shift
  const dt=t-watch.time
  if(!watch.offset)watch.offset=shift.clone()
  else if(dt>=0&&dt<.16)watch.offset.lerp(shift,1-exp(-dt*8))
  else watch.offset.copy(shift)
  watch.time=t
  const delta=watch.offset
  const focus=sight.copy(p).sub(shift)
  const {x:dx,y:dy,z:dz}=focus.add(delta).sub(camera.position)
  yaw=tarYaw=Math.atan2(-dx,-dz)+s/R-.026
  pitch=tarPitch=Math.atan2(dy,Math.hypot(dx,dz))-.17
 }
 camera.rotation.set(.17+pitch,-s/R+.026+yaw,0,'YXZ')
}
function followFish(id){
 const model={clown,marlin,tuna}[id]
 const small=model===clown
 const lead=small?0:model===tuna?-.66:.18
 let best=-Infinity
 for(const f of individuals){
  if(f?.model!==model)continue
  if(small&&f.route!==landmarks.clown)continue
  const p=f.route(t),arc=R*Math.atan2(-p.z,R-p.x)
  // Prefer a wide view between window ribs with room in front of the nose.
  const rib=first+step*Math.round((arc-first)/step)
  const direction=model===tuna?-1:1
  const approach=gates.some(g=>direction*distance(g,arc+lead)>0&&direction*distance(g,arc+lead)<21)
  const score=(insideGate(arc+lead,3.35)?-100:approach?-10:0)+abs(arc-rib)+f.length*.91-abs(p.y-3.12)*.62
  if(score>best){
   best=score
   watch=small?{specimen:f,openWater:true}:{specimen:f,lead,direction,clear:true,openWater:true,pan:new StudyCamera(id)}
   if(small){
    watch.reef=nests[0].center.clone().add(v(0,.185,0))
    watch.windowId='clown-reef'
   }
   s=small?first+.5*step:openStation(arc+lead)
  }
 }
 offset=small?1.78:camera.aspect<.92?-.8:model===tuna?1.33:.71
 zoomGoal=small?reefZoom():clamp(1,zoomLimit(),camera.aspect*(model===tuna?1.64:1.22))
 dirty=true;hints()
}
let windowAim=null
function canyonWatch(id){
 const close=id==='canyon-shoal'
 return {still:true,canyon:id,quiet:close,savedZoom:close?canyonZoom(camera.aspect,camera.fov):1}
}
function lookAtAnimal(id,fromPhoto=false,preferred=null){
 const pattern=id==='koi-pattern'
 if(pattern)id='koi'
 leaveDeck()
 if(id==='penguin-dive'&&!fromPhoto){
  const clock=annex.diveClock
  clock.offset=diveCue(t+clock.offset,wing&&section(wing)===4,paused||reduced)-t
 }
 const previousRoom=wing&&section(wing)
 const switchingOtters=otterShot(wing?.view)&&otterShot(id)&&wing.view!==id
 windowAim=null;watch=null;wing=null
 dive=Object.hasOwn(deepViews,id)?id:null
 portal.textContent=dive?'협곡으로 ↑':'심해로 ↓'
 showHelp(false);showInfo(null);zoomGoal=1
 if(id==='entry'){reset();return}
 walk(false);offset=glide=vx=vz=0
 if(id==='turtle-clean'){
  const specimen=bySize.find(info=>info.route===landmarks.turtle)
  s=turtleLanes[0][1];offset=1.66
  const lens=new TurtleLens(t-(paused||reduced?1.35:0),reduced)
  watch={specimen,quiet:true,openWater:true,windowId:id,sub:new SubCamera(id,lens)}
  dirty=true;hints();return
 }
 if(burrowViews.includes(id)){
  s=burrow.station;offset=1.66
  const close=id==='pistol-shrimp',specimen=close?burrow.shrimp:burrow.fish
  // Keep the antenna close-up quiet and cue a full warning in the
  // wider shot. Never interrupt a retreat that has already started.
  if(themes.selecting)burrow.life.next=burrow.life.time+(close?19:7.1)
  watch={specimen,quiet:true,openWater:true,windowId:id,sub:new SubCamera(id,new BurrowLens(burrow,close,reduced))}
  dirty=true;hints();return
 }
 if(id==='mandarin'){
  s=mandarin.station;offset=1.66
  watch={specimen:mandarin.info,quiet:true,openWater:true,windowId:id,sub:new SubCamera(id,new MandarinLens(mandarin,reduced))}
  dirty=true;hints();return
 }
 if(nestViews.includes(id)){
  const macro=id==='anemone-shrimp'
  const lens=new NestLens(firstNest,macro,t,reduced)
  s=patches[0];offset=1.78
  firstNest.family.settleAtHome(t)
  watch={specimen:macro?dancingShrimp:firstNest.fish,openWater:true,family:clown,windowId:id,sub:new SubCamera(id,lens)}
  dirty=true;hints();return
 }
 if(sharkViews.includes(id)){
  const ancient=id==='mega-close'
  const specimen=ancient?giantShark:preferred?.model===whiteShark?preferred:outerWhite
  const lens=new SharkLens(ancient,t,reduced,seabed)
  const pane=passWindow(specimen.route,t,specimen.length,camera.aspect)
  s=pane.station;offset=pane.offset
  watch={specimen,quiet:true,openWater:true,windowId:id,sub:new SubCamera(id,lens)}
  dirty=true;hints();return
 }
 if(whaleViews.includes(id)){
  const solo=id==='blue-close',specimen=solo?blueGiant:whaleMother
  const lens=new WhaleLens(solo,t,reduced,seabed)
  s=halls[1];offset=solo?1.35:-1.35
  watch={specimen,companion:solo?null:humpbackCalf,quiet:true,openWater:true,windowId:id,sub:new SubCamera(id,lens)}
  dirty=true;hints();return
 }
 if(id==='remora'||feedingViews.includes(id)){
  const ray=id==='manta-feed'
  s=ray?174.85:173.6;offset=-1.34
  const specimen=ray?mantaRay:filterFeeder
  if(id==='remora')escorts.clock.offset=(paused||reduced?7.1:.25)-t
  const lens=id==='remora'?new HitchLens(reduced):new FilterLens(ray,t-(paused?8:0),reduced)
  // These cameras are outside the glass. Leave all the tunnel ribs in
  // place, even when the distant walkway is visible beyond the animal.
  watch={specimen,quiet:true,openWater:true,windowId:id,sub:new SubCamera(id,lens)}
  dirty=true;hints();return
 }
 if(id==='ring-return'||id==='branch'){
  s=entrance-(id==='branch'?5.4:0)
  offset=id==='branch'?-1.16:0
  yaw=tarYaw=id==='branch'?branchYaw-5.4/R-Math.atan2(5.5,7.9):0
  pitch=tarPitch=id==='branch'?-.23:-.092
  dirty=true;hints();return
 }
 if(id==='passage'||id==='penguin-dive'||Object.hasOwn(annexStops,id)){
  s=entrance
  const [x,d,heading,tilt,,lift]=annexStops[id]||[0,-1.23,0]
  if(id==='passage')offset=-d
  else if(id==='penguin-dive')wing={x:reduced?26.45:28.34,d:extension+18.95,view:id,showDive:true}
  else wing={x,d,view:id,lift}
  if(id==='chambers')growthStart=t-.92
  if(!reduced&&(id===shoreViews.cuttlefish||id===shoreViews['garden-eel']))wing.shelf=nearCase()
  if(id==='moon-jelly'&&!reduced)wing.moon=annex.residents.find(f=>f.featuredMoon)?.o
  yaw=tarYaw=(wing?.showDive?-PI/2:heading)+branchYaw
  pitch=tarPitch=wing?.showDive?-.065:id==='passage'?-.232:tilt??-.152
  if(isMacro(id)){
   if(id==='cuttle-strike'&&!fromPhoto)annex.cuttleHunt.cue(t,paused)
   if(id==='seahorse-strike'&&!fromPhoto)annex.pivotFeed.cue(t,paused)
   watchMacro()
   yaw=tarYaw;pitch=tarPitch
  }
  if(annex.targets.has(id)){
   const target=annex.targets.get(id)
   if(target.breathe&&!fromPhoto&&!paused&&!reduced)target.breathe()
   if(target.leap&&!fromPhoto){
    const clock=target.leap
    if(clock.trigger){
     // A dedicated action can cue the whole swimming group. Moving
     // between the regular portraits must preserve the current pass.
     if(target.replay||id===clock.trigger){
      const cue=target.replay??clock
      clock.offset=(paused?cue.peak:cue.start??0)-t
     }
    }else if(id==='archer'){
     const cue=paused?clock.peak:0
     // Cue the nearest hunt instead of always draining the mangrove at entry.
     clock.offset=Math.round((t+clock.offset-cue)/clock.period)*clock.period+cue-t
    }else if(id==='koi'&&previousRoom!==19){
     const meal=Math.ceil((t+clock.offset)/clock.period)
     clock.offset=meal*clock.period+(paused?clock.peak:0)-t
    }else if(id!=='koi')clock.offset=(paused?clock.peak:0)-t
   }
   if(id==='dipper'&&!reduced)wing.lift=.86
   if(target.meadow){
    if(reduced)wing.d=annexStops.meadow[1]
    if(id==='graze'&&!reduced)wing.lift=-.646
    if(id==='surface-breath'&&!reduced)wing.lift=1.095
    if(!fromPhoto&&!preferred)annex.meadowClock.offset=target.cue-(id==='surface-breath'&&!paused&&!reduced?3.28:0)-t
   }
   watchBloom()
   yaw=tarYaw;pitch=tarPitch
  }
  if(id==='eagle-ray'){
   wing.lagoon=preferred?.lagoonIndex??closestRay(t)
   watchLagoon()
   yaw=tarYaw;pitch=tarPitch
  }
  if(id==='seal-close'){
   watchSeal()
   yaw=tarYaw;pitch=tarPitch
  }
  if(id==='adelie'&&!reduced)yaw=tarYaw=branchYaw+adelieHeading(t)
  if(!reduced&&(wing?.showDive||id==='penguin-swim')){
   watchPenguin()
   yaw=tarYaw;pitch=tarPitch
  }
  if(isCrabShot(id)){
   watchCrab()
   yaw=tarYaw;pitch=tarPitch
  }
  if(otterShot(id)){
   if(!fromPhoto&&!switchingOtters)annex.otterClock.offset=otterBite-((paused||reduced)?0:3.61)-t
   watchOtter()
   yaw=tarYaw;pitch=tarPitch
  }
  // Switching lenses inside the forest must not restart an excursion.
  // A direct highlight can cue a breath or an approach to the pane.
  if(riverViews.has(id)){
   selectRiverFish(wing,annex,t,preferred,previousRoom!==7,paused||reduced,fromPhoto)
   watchRiver()
   yaw=tarYaw;pitch=tarPitch
  }
  zoomGoal=wing?habitatZoom():baseZoom()
  if(pattern)enterDeck(null,null,Math.max(0,pondFish.indexOf(preferred)))
  dirty=true;hints();return
 }
 if(dive){
  const [x,y,z]=deepViews[id]
  if(id==='lure-shrimp'&&!fromPhoto)observatory.visit.offset=(paused?hoverCue:approachCue)-t
  s=viewScene('canyon').station
  yaw=tarYaw=Math.atan2(-x,-z)+s/R-.026
  pitch=tarPitch=Math.atan2(y,Math.hypot(x,z))-.17
  zoomGoal=abyssZoom()
  dirty=true;hints();return
 }
 if(dens.has(id)){
  const den=dens.get(id)
  const view=viewScene(den.site)
  s=view.station;offset=-1.69
  watch={specimen:den.specimen,reef:den.target}
  zoomGoal=reefZoom()
  dirty=true;hints();return
 }
 if(id==='octopus'||id==='octopus-eye'){
  const eyeStudy=id==='octopus-eye',mantle=octopusFrame(eyeStudy)
  s=mantle.station;offset=-1.69
  const reef=octo.o.localToWorld(mantle.point)
  watch={specimen:octo,reef,quiet:true,eyeStudy,mantle,ratio:1}
  zoomGoal=reefZoom()
  dirty=true;hints();return
 }
 if(id==='moray'){
  s=morayHome-.55;offset=1.74
  watch={specimen:resident,reef:loc(morayHome-.71,4.21,2.305),quiet:true}
  zoomGoal=reefZoom()
  dirty=true;hints();return
 }
 if(id==='ray'){
  watch={specimen:rayLeader,rays:new RayLens(),family:ray,clear:true,openWater:true}
  dirty=true;hints();return
 }
 if(wreckResidents.has(id)){
  const specimen=wreckResidents.get(id)
  s=wreckStation
  offset=-1.69
  watch={specimen,reef:specimen.world}
  zoomGoal=reefZoom()
  dirty=true;hints();return
 }
 if(id==='play'){
  clearHunts()
  const age=preferred?.playTime
  t=Number.isFinite(age)&&age>=playStart&&age<playEnd?age:playStart
  nextHunt=t+15
  // Look diagonally through the pane, clear of the near reef patrol.
  s=playWindow-1.36
  offset=playSide(camera.aspect)
  const playRatio=Number.isFinite(preferred?.playRatio)?clamp(.05,16,preferred.playRatio):1
  watch={specimen:playFish,play:true,playRatio,family:dolphin,encounter:true,openWater:true}
  camera.zoom=zoom=zoomGoal=playPower()
  camera.updateProjectionMatrix()
  setPaused(false);dirty=true;hints();return
 }
 if(Object.hasOwn(pelagicModels,id)){
  const model=pelagicModels[id],candidates=pelagicGroups[id]
  const continuous=!reduced&&!themes.selecting
  const pane=pelagicWindow(candidates,t,viewerAt,seabed,camera.aspect,preferred,field,continuous)
  if(pane){
   const {info}=pane
   s=pane.station;offset=pane.offset
   watch={specimen:info,family:model,clear:true,openWater:true,windowId:id==='white'?id:null,pan:new PelagicLens(t,reduced,continuous)}
   dirty=true;hints();return
  }
 }
 if(id==='orca-close'||id==='dolphin'){
  const killer=id==='orca-close'
  const pane=podWindow(killer?pod:dolphins,t,viewerAt,camera.aspect,preferred)
  const {info}=pane
  s=pane.station;offset=pane.side
  const d=info.route(t).distanceTo(viewerAt(s,offset))
  const scale=2*Math.tan(camera.fov*PI/360)*d/info.length
  const view={family:info.model,openWater:true,clear:true}
  if(reduced){
   watch={...view,still:true,finished:{specimen:info}}
   windowAim={info,point:info.route(t)}
  }else{
   watch={...view,specimen:info,pan:new PodLens(t,killer)}
  }
  zoomGoal=clamp(baseZoom(),zoomLimit(),scale*min(1.13,camera.aspect*(reduced?.41:.58)))
  dirty=true;hints();return
 }
 if(id==='orca'||id==='hunt-orca'){
  const podHunt=id==='hunt-orca'
  if(podHunt){
   clearHunts()
   t=period*Math.floor(t/period)+7
   nextHunt=t+41
   setPaused(false)
  }
  watch={specimen:pod[0],podHunt,openWater:true}
  s=first+11.5*step;offset=camera.aspect<1.28?1.64:-.48
  if(podHunt)offset=-.35
  zoomGoal=podHunt?clamp(baseZoom(),1.48,camera.aspect*.83):baseZoom()
  dirty=true;hints();return
 }
 if(['clown-reef','marlin','tuna'].includes(id)){followFish(id==='clown-reef'?'clown':id);return}
 if(studyModels.has(id)){
  const feature=featuredReef.has(id)
  const returning=id==='turtle'&&preferred?.model===turtle&&!preferred.annex
  const pane=featuredReef.get(id)??studyWindow(returning?[preferred]:bySize.filter(f=>f.model===studyModels.get(id)&&f!==playFish),t,viewerAt,seabed,nests)
  if(pane){
   const {info,station}=pane
   s=station;offset=pane.offset
   const pan=new StudyCamera(id,feature)
   watch={specimen:info,study:true,clear:true,openWater:true,feature,quiet:feature,pan}
   if(reduced){
    const p=info.route(t)
    pan.update({o:{position:p},length:info.length},viewerAt(s,offset),t,camera.fov,camera.aspect)
    zoomGoal=max(1,pan.zoom*.62)
    watch={still:true,study:true,openWater:true,keep:info.model}
    if(feature){
     const side=Math.sign(offset)
     // Frame the entire home range for visitors who prefer a still camera.
     const mid=loc(s,pane.lateral??side*3.94,floorY(s)+(pane.height??reefSpecies.find(q=>q.id===id).height))
     const d=mid.sub(viewerAt(s,offset))
     yaw=tarYaw=Math.atan2(-d.x,-d.z)+s/R-.026
     pitch=tarPitch=Math.atan2(d.y,Math.hypot(d.x,d.z))-.17
     const fit=pane.lateral?min(1.65,camera.aspect*1.24):min(2.4,camera.aspect*1.52)
     if(pane.alternate){
      watch.range=d.length()
      zoomGoal=watch.savedZoom=emperorStillZoom(pane,watch.range,camera)
     }else zoomGoal=watch.savedZoom=max(.6,Math.tan(camera.fov*PI/360)*fit)
     watch.feature=true;watch.restingFish=info
    }else windowAim={info,point:p.clone()}
   }
   if(id==='turtle')watch.windowId=id
   if(pane.alternate)watch.growth=pane
   dirty=true;hints();return
  }
 }
 if(id.startsWith("hunt-")){watchHunt(id.slice(5));return}
 let target
 if(intertidal.targets.has(id)){
  const a=intertidal.frame(id,t,viewerAt,camera,reduced)
  s=a.station;offset=a.offset;target=a.target;zoomGoal=a.zoom
  watch={still:true,shelf:id,quiet:id!=='living-reef',savedZoom:a.zoom}
 }else if(pointsOfInterest.includes(id)){
  const view=viewScene(id)
  s=view.station;offset=view.side;target=view.target
  if(id==='wreck')zoomGoal=baseZoom()
  else{
   watch=canyonWatch(id)
   zoomGoal=watch.savedZoom
  }
 }else if(id==='ruin'||id==='armillary'){
  s=6;target=v(-10.6,id==='ruin'?1.94:2.33,-7.19);offset=-1.51
  if(id==='armillary'){
   watch={still:true,dial:true,quiet:true}
   zoomGoal=armillaryZoom(camera.aspect,camera.fov)
  }
 }else if(id==='bait'||isSchool(id)||schoolSubject(id)){
  const schoolId=isSchool(id)?id:schoolSubject(id)
  const tracking=schoolSubject(id)?schoolPortraits.get(schoolId):null
  const a=schoolId?schoolWindow(schoolId,camera.aspect,camera.fov,!!tracking):baitWindow(camera.aspect,camera.fov)
  s=a.station;offset=a.offset;target=a.target;zoomGoal=a.zoom
  watch={still:true,schoolId,tracking,quiet:!!tracking,bait:{model:schoolId??fishCloud,length:tracking?.members[0].len??a.length??.352},clear:true,openWater:true,savedZoom:a.zoom}
 }else if(id==='clam-close'||id==='clam-green'){
  const home=patches[0],green=id==='clam-green'
  const x=green?.946:-.849,r=green?.279:.37
  s=home+x*.85;offset=1.72
  const mid=nests[0].center
  target=mid.clone().addScaledVector(v(sin(home/R),0,-cos(home/R)),x)
   .addScaledVector(v(cos(home/R),0,sin(home/R)),r)
  target.y-=green?.353:.37
  const span=target.distanceTo(viewerAt(s,offset))*2*Math.tan(camera.fov*PI/360)
  zoomGoal=clamp(1,7,span*min(.97,camera.aspect/1.13)*(green?1.29:1))
  watch={still:true,shell:id,quiet:true,savedZoom:zoomGoal}
 }else if(id==='clam'){
  const home=patches[0],focus=eased(.7,1.52,camera.aspect)
  watch={still:true,shell:id}
  s=home-.83+.62*focus;offset=1.72
  target=loc(home-.89+.86*focus,3.56,floorY(home)+1.05+.126*focus)
  zoomGoal=clamp(1,zoomLimit(),Math.tan(camera.fov*PI/360)*min(2.62,2.06*camera.aspect+.27))
 }else if(id==='reefFish'){
  s=first+.5*step;target=loc(8.25,4.19,2.43);offset=.53
 }else if(id==='white'){
  const pass=broadside(t)
  s=pass.station;offset=pass.side;target=pass.target
 }else{
 target=landmarks[id](t)
 let angle=Math.atan2(-target.z,R-target.x),gap=R-Math.hypot(target.x-R,target.z)
 s=angle*R
 if(id==='puff'||id==='mola')offset=1.74*Math.sign(gap)
 if(id==='oar')offset=-1.67
 if(id==='jelly'){offset=1.34;zoomGoal=1.21}

 if(['blue','whale','mega','liv','whaleshark','manta','mosa','squid'].includes(id)){

  s=first+(Math.floor((s-first)/step)+.5)*step
  offset=(id==='mega'?-.23:.09)+.8*clamp(0,1,(1.8-camera.aspect)*3.2)
  // Frame the projected snout and flukes, biasing towards the head on phones.
  const axis=landmarks[id](t+.05).sub(target).normalize()
  const len=largeSwimmers.find(i=>i.route===landmarks[id]).length
  if(id==='mega'||id==='liv'||id==='mosa'){
   // On narrow screens look squarely through the pane at the jaws.
   // A side-on view of the 20 m body needs more viewing distance.
   if(id==='liv')offset=clamp(.42,1.74,.55+4*(1.86-camera.aspect))
   if(camera.aspect<1.20){
    const head=target.clone().addScaledVector(axis,len*.405)
    const station=R*Math.atan2(-head.z,R-head.x)
    s=first+(Math.floor((station-first)/step)+.5)*step
   }
  }
  if(id!=='squid'&&!reduced){
   const pane=passWindow(landmarks[id],t,len,camera.aspect)
   s=pane.station;offset=pane.offset
  }
  const viewer=viewerAt(s,offset)
  const nose=target.clone().addScaledVector(axis,len*.5).distanceTo(viewer)
  const tail=target.clone().addScaledVector(axis,-len*.5).distanceTo(viewer)
  const center=.5*(tail-nose)/(nose+tail)
  const bias=clamp(0,1,(1.55-camera.aspect)*1.1)
  target.addScaledVector(axis,lerp(center+(id==='mega'?.042:id==='squid'?.069:0),id==='squid'?.248:.389,bias)*len)
  if(id==='squid')zoomGoal=1.14
  else{
   const distance=target.distanceTo(viewer)
   const frame=distance*2*Math.tan(camera.fov*PI/360)*camera.aspect
   zoomGoal=clamp(1,zoomLimit(),.72*frame/len)
  }
 }
 if(['hammer','tip'].includes(id)){
 offset=clamp(-1.41,1.41,gap*.6)
 if(abs(gap)<2.5)s-=1.76
 }
 if(id==='mola')offset=-.83
 if(id==='turtle'){offset=Math.sign(gap)*1.72;s-=1.09}
 if(id==='hammer')s-=1.23
 if(id==='tip'){offset=clamp(-1.74,1.74,gap*.79)}
 let frameGap=Math.round((s-first)/step)*step+first-s
 if(abs(frameGap)<.61)s-=Math.sign(frameGap||1)*(.61-abs(frameGap))
 
 }
 s=openStation(s)
 const specimen=bySize.find(info=>info.route===landmarks[id])
 if(!reduced&&specimen&&['whaleshark','manta','mega','liv','mosa','whale','blue'].includes(id)){
  watch={specimen,openWater:true,pan:new PassCamera(t,id==='manta',id==='blue'||id==='whale')}
 }
 if(specimen&&!watch)windowAim={info:specimen,point:target.clone()}
 if(reduced&&specimen&&passageModels.has(specimen.model)&&!watch)watch={still:true,finished:{specimen}}
 if(specimen===filterFeeder||specimen===mantaRay||specimen===whaleMother||specimen===blueGiant||specimen===giantShark||specimen?.model===whiteShark){
  watch??={still:true}
  watch.windowId=id
 }
 confine()
 let delta=target.clone().sub(viewerAt(s,offset))
 yaw=tarYaw=Math.atan2(-delta.x,-delta.z)+s/R-.026
 pitch=tarPitch=clamp(-1.43,1.34,Math.asin(delta.y/delta.length())-.17)
 dirty=true;hints()
}
$('stops').onchange=e=>{
 const id=e.target.value
 if(id==='guide')guide.open()
 else if(id==='finds')finds.open()
 else if(id.startsWith('film-'))themes.start(id.slice(5))
 else if(id)lookAtAnimal(id)
 e.target.selectedIndex=0;e.target.blur()
}
let firstPaint=true
const roomGate=galleryGate(roomPaint,$('roomWait'),home=>{
 if(home)reset()
 dirty=true;warmup=5;pace=0
})
// Start the selected destination while the visitor is still reading
// its label. Don't fetch all exhibits just because a menu opened.
if(!navigator.connection?.saveData){
 const previewRoom=e=>{
  const id=e.target.closest('button[data-view]')?.dataset.view
  if(id)roomPaint.warm(roomMask(id))
 }
 for(const map of [wingRoutes,guideMap]){
  map.addEventListener('pointerover',previewRoom)
  map.addEventListener('focusin',previewRoom)
 }
}
setPaused(paused);resize();openingView()
await welcome.stage(4,'생물의 무늬와 물빛을 입히고 있어요')
// The first draw binds the remaining artwork for the visible materials.
// The room gate handles late assets and retries on the first frame too.
await waterLight()
await welcome.stage(4,'첫 장면을 준비하고 있어요')
if(['night','dusk','cycle'].includes(params.get('light')))setLight(params.get('light'))
if(params.has('tour'))themes.start(params.get('tour'))
else if(view&&view!=='guide'&&view!=='finds'&&!view.startsWith('film-')&&(schoolSubject(view)||Array.from($('stops').options).some(o=>o.value===view)))lookAtAnimal(view)
lighting.value.copy(targetLight)
const above=Number(params.get('above'))
if(!params.has('tour')&&view!=='guide'&&view!=='finds'){
 if(above===1)enterDeck(null,null,upper.pond?.index)
 else if(above>=10&&above<=90)enterDeck(null,Math.round(above),upper.pond?.index)
}
last=performance.now();frame(last);
}
openAquarium().catch(error=>{
 $('loading').hidden=true
 $('fail').textContent="장면을 불러오지 못했습니다. 페이지를 새로고침해 주세요."
 $('fail').hidden=false;console.error(error)
})

