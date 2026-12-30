import {schoolMesh,refine} from './school-mesh.js'
import {schoolFace,schoolFaceSkin,schoolFaceMotion} from './school-face.js'

// Heniochus acuminatus. Narrow snout, deep breast, sail and flexible
// fourth dorsal ray. The banner is separate from the shorter yellow web.
export function bannerBody(detail=false){
 const mesh=schoolMesh(),{trunk,fin,finish}=mesh
 const n=detail?4:1
 const skin=trunk(refine([
  [.488,-.061,-.087,.016],[.439,-.053,-.098,.023],[.389,-.013,-.128,.04],
  [.34,.089,-.16,.056],[.251,.173,-.217,.076],[.143,.236,-.253,.083],
  [.043,.284,-.264,.084],[-.057,.279,-.252,.076],[-.133,.223,-.205,.061],
  [-.202,.144,-.124,.042],[-.263,.072,-.076,.026],[-.32,.054,-.043,.02]
 ],n),[.5,-.076,0],[-.354,.004,0],detail?28:10)
 if(detail)schoolFace(mesh,skin,{eye:[.305,.028,.035],plate:[.197,-.013,.146,2.58],
  lips:[.496,-.076,.082,.017,.015]})
 fin(1,[
  [.181,.187,0,.129,.301,0],[.083,.211,0,.034,.407,0],
  [.006,.243,0,-.082,.358,.002],[-.029,.244,0,-.183,.324,.005],
  [-.098,.222,0,-.26,.275,.007],[-.151,.173,0,-.294,.212,.008],
  [-.206,.114,0,-.276,.139,.006],[-.25,.07,0,-.266,.071,0]
 ],1,n,n,.008)
 fin(6,[
  [.121,.248,0,.022,.264,0],[.063,.381,0,-.016,.379,.003],
  [-.048,.503,.003,-.098,.479,.009],[-.192,.586,.018,-.215,.56,.021],
  [-.345,.638,.035,-.36,.62,.038],[-.524,.727,.018,-.531,.717,.02],
  [-.613,.813,-.013,-.616,.811,-.01]
 ],1,n+1,n,.002)
 fin(2,[
  [.008,-.221,0,-.039,-.286,0],[-.056,-.204,0,-.16,-.308,0],
  [-.108,-.172,0,-.254,-.293,.002],[-.156,-.131,0,-.293,-.239,.005],
  [-.22,-.096,0,-.292,-.166,.006],[-.259,-.042,0,-.277,-.066,0]
 ],1,n,n,.01)
 fin(3,[
  [-.289,.041,0,-.476,.142,.003],[-.315,.025,0,-.491,.082,.006],
  [-.325,.003,0,-.5,.004,.004],[-.315,-.019,0,-.491,-.069,0],
  [-.289,-.037,0,-.477,-.123,-.004]
 ],1,n,n,.003)
 for(const side of [-1,1]){
  fin(4,[
   [.204,-.033,.062,.006,.007,.125],[.188,-.048,.062,-.049,-.035,.153],
   [.179,-.061,.061,-.016,-.11,.147],[.162,-.072,.061,.08,-.106,.107]
  ],side,n+1,n,.018)
  fin(5,[
   [.205,-.185,.013,.074,-.306,.047],[.164,-.199,.012,.014,-.349,.056],
   [.132,-.21,.012,.061,-.277,.042]
  ],side,n,n,.007)
 }
 return finish()
}

export const bannerStroke=`
 ${schoolFaceMotion}
 if(fin==6.){
  float streamer=smoothstep(.3,.82,L.y);
  float lag=B.x+2.95*t-9.5*L.y;
  p.z+=streamer*(.109*sin(lag)+.24*stroke.z+.027*sin(1.63*lag));
  p.y+=streamer*(.057*cos(lag)-.058*stroke.y);
  p.x+=streamer*.043*sin(lag+.9);
 }
`

// Plotosus lineatus. The second dorsal and anal fins merge into a
// single ribbon around the tapering tail. Four paired, tapered barbels.
export function catfishBody(detail=false){
 const mesh=schoolMesh(),{trunk,fin,patch,finish}=mesh
 const n=detail?4:1
 const skin=trunk(refine([
  [.485,.019,-.025,.044],[.447,.054,-.046,.071],[.386,.068,-.057,.081],
  [.316,.077,-.064,.076],[.225,.071,-.069,.066],[.126,.063,-.061,.056],
  [.031,.054,-.05,.045],[-.082,.046,-.043,.036],[-.21,.032,-.031,.023],
  [-.321,.019,-.021,.012],[-.419,.009,-.011,.006],[-.477,.004,-.005,.002]
 ],n),[.5,-.006,0],[-.5,0,0],detail?26:8,(x,y,z)=>z*(1+.084*Math.exp(-((x-.38)**2)/.009)))
 if(detail)schoolFace(mesh,skin,{eye:[.405,.028,.0158],plate:[.3,.001,.053,5.26],
  lips:[.496,-.011,.059,.016,.011]})
 fin(1,[
  [.268,.054,0,.237,.148,0],[.234,.052,0,.197,.137,0],
  [.19,.048,0,.147,.106,0],[.128,.047,0,.095,.067,0]
 ],1,n,n,.004)
 for(const s of [-1,1]){
  fin(s<0?2:3,[
   [.023,s*.032,0,.009,s*.055,0],[-.068,s*.023,0,-.084,s*.078,0],
   [-.157,s*.014,0,-.172,s*.074,0],[-.266,s*.012,0,-.281,s*.065,0],
   [-.368,s*.005,0,-.396,s*.054,0],[-.433,s*.003,0,-.467,s*.033,0],
   [-.488,0,0,-.5,0,0]
  ],s,n,n,.002)
  fin(4,[
   [.31,-.019,.05,.159,-.051,.17],[.295,-.029,.049,.141,-.053,.156],
   [.273,-.041,.042,.145,-.069,.115],[.249,-.041,.033,.187,-.066,.071]
  ],s,n,n,.009)
  for(const [x,y,z,dx,dy,dz] of [
   [.456,.027,.046,.063,.027,.039],[.454,-.006,.056,-.099,-.06,.092],
   [.462,-.024,.04,.02,-.082,.048],[.467,-.024,.013,.038,-.058,.01]
  ])patch(detail?9:3,detail?6:3,(u,v)=>{
   const a=2*Math.PI*v,r=.0047*(1-.896*u)
   return [x+u*dx+.021*Math.sin(u*3.14)-.024*u*u+r*Math.cos(a),
    y+u*dy-.009*u*u+r*Math.sin(a),s*(z+dz*u+.006*Math.sin(u*4)+r*Math.cos(a)),5+.8*u,u]
  })
 }
 return finish()
}
export const catfishStroke=`
 ${schoolFaceMotion}
 float tail=pow(max(0.,.38-p.x),1.28);
 float ripple=t*B.y+stroke.x+B.x-9.6*(.5-p.x);
 p.z+=.114*stroke.y*tail*sin(ripple);
 norm.x-=1.08*stroke.y*tail*norm.z*cos(ripple);
 if(fin==5.){
  float feel=3.12*t+L.z*17.+B.x-2.3*U.y;
  p.y+=.011*U.y*U.y*sin(feel);
  p.x+=.015*U.y*cos(feel);
 }
`
// Reduce ray contrast and surface grain on thin, translucent fins.
const lighting=soft=>`
 float v=clamp((U.x-fin)*1.25,0.,1.);
 vec3 film=ns(112.*L.xy+B.x).rgb;
 float relief=.07*(film.g-.5);
 if(fin>0.&&fin<5.){
  float ray=v*(fin==3.?18.:13.)+.14*U.y;
  float fork=.184*smoothstep(.48,.873,U.y);
  float rib=(1.-smoothstep(.018,.106+min(.164,fwidth(ray)),abs(abs(fract(ray+.5)-.5)-fork)))*detail;
  skin*=${soft?'.85+.145*rib+.078*U.y':'.758+.241*rib+.135*U.y'};
  skin+=vec3(.128,.151,.137)*detail*smoothstep(.923,1.,U.y);
  relief+=${soft?'.086':'.194'}*rib;
 }
 float r=length(lens);
 if(fin==0.&&r<1.45){
  vec3 iris=mix(vec3(.078,.062,.046),irisTint,sat(.46-.51*lens.y));
  vec3 eye=mix(vec3(.008,.014,.029),iris,smoothstep(.499,.568,r)*(1.-smoothstep(.762,.944,r)));
  eye+=vec3(.559,.761,.853)*(1.-smoothstep(.025,.19,length(lens-vec2(.23,.246))));
  skin=mix(skin*.73,eye,1.-smoothstep(.967,1.17,r));
 }
 ${schoolFaceSkin}
 skin*=1.+${soft?'.091':'.171'}*detail*(film.r-.5);
 vec3 wet=reflect(rd,norm);
 float gloss=pow(sat(dot(wet,normalize(vec3(-.32,1.,.13)))),22.);
 float rim=pow(sat(1.+dot(rd,norm)),3.9);
 float sky=smoothstep(.17,.8,wet.y);
 col=skin*(.631+.279*top+.248*facing+.236*caustic(P,2.52)+relief);
 col+=vec3(.61,.89,.986)*(.25*gloss+.079*B.y+.111*rim+.069*sky+.034*detail*film.b);
 col=mist(mix(col,bounceLight(col,norm,rd),.38),rd,max(.0,d-1.6));
`
const light=lighting(false)
export const schoolLight=lighting(true)
export const bannerSkin=`
 float x=L.x,y=L.y;
 float detail=1.-smoothstep(.006,.042,fwidth(x)+fwidth(y));
 vec2 lens=(L.xy-vec2(.305,.028))/.035;
 vec3 irisTint=vec3(.819,.698,.417),lipTint=vec3(.234,.243,.243);
 vec2 grain=ns(vec2(93.,136.)*L.xy+B.x).xy-.5;
 float s=x-.257*y+.284*y*y+.006*grain.y+.007*sin(23.*y+B.x);
 float band=1.-smoothstep(.076,.092,abs(s-.167));
 band=max(band,1.-smoothstep(.086,.119,abs(s+.135)));
 band=max(band,smoothstep(.304,.393,x)*(1.-smoothstep(.047,.088,abs(y+.062))));
 band=max(band,(1.-smoothstep(.014,.064,abs(x-.331+.51*y)))*smoothstep(-.027,.057,y));
 vec3 gold=vec3(.957,.753+.054*sin(B.x),.094);
 vec3 ivory=mix(vec3(.852,.862,.83),vec3(.718,.778,.77),smoothstep(.064,.234,y));
 vec3 skin=mix(ivory,vec3(.021,.03,.061)+.023*grain.x,band);
 if(fin==1.)skin=mix(skin,gold,smoothstep(.16,.216,-s));
 if(fin==3.)skin=gold*(.899+.094*cos(U.x*7.85));
 if(fin==4.)skin=mix(vec3(.665,.557,.343),ivory,.235+.18*U.y);
 if(fin==5.)skin=vec3(.033,.044,.069);
 if(fin==6.)skin=vec3(.845,.887,.839)*(.96+.113*sin(U.y*3.14)-.17*U.y);
 if(fin==0.){
  skin*=1.-.61*(1.-smoothstep(.0001,.006,abs(y+.076+.198*(.5-x))))*smoothstep(.403,.477,x);
  float cover=x-.197-(y+.013)*(y+.013)*2.58;
  skin*=1.-.322*(1.-smoothstep(.002,.012,abs(cover)))*(1.-smoothstep(.079,.16,abs(y)));
  float flank=1.-smoothstep(.144,.313,abs(y));
  vec2 cell=vec2(x*58.,73.*(y+.33*x*x))+.187*ns(32.*L.xy).xy;
  cell.x+=.5*mod(floor(cell.y),2.);
  vec2 scute=fract(cell)-.5;
  float seam=1.-smoothstep(.037,.21,abs(scute.x+.29-.98*scute.y*scute.y));
  float shine=1.-smoothstep(.06,.18,abs(scute.y+.36));
  skin*=.806+.137*flank+.112*top-.162*band;
  skin+=vec3(.126,.149,.17)*detail*flank*(.44*shine-.311*seam+.51*ns(floor(cell)).r);
  skin*=1.-.6*(1.-smoothstep(.001,.008,length(L.xy-vec2(.374,-.016))));
 }
 ${light}
`
export const catfishSkin=`
 float x=L.x,y=L.y;
 float detail=1.-smoothstep(.004,.036,fwidth(x)+fwidth(y));
 vec2 lens=(L.xy-vec2(.405,.028))/.0158;
 vec3 irisTint=vec3(.676,.586,.368),lipTint=vec3(.415,.308,.241);
 vec2 marbling=ns(vec2(46.,72.)*L.xy+B.x).xy-.5;
 float k=smoothstep(-.49,.28,x),a=.0032*sin(12.*x+.24*B.x)+.0015*marbling.y;
 float stripe=min(abs(y-.037*k-a+.018*smoothstep(.429,.516,x)),abs(y+.018*k+.002+a));
 float line=1.-smoothstep(.0046*k,.0091*k+.0017,stripe);
 vec3 skin=mix(vec3(.092,.059,.046),vec3(.311,.241,.171),smoothstep(.027,.082,y));
 if(fin==0.){
  skin=mix(skin,vec3(.885,.798,.55),line*(smoothstep(-.464,-.196,x)*(.716+.24*k)));
  skin=mix(skin,vec3(.872,.782,.659),smoothstep(-.422,.112,x)*(1.-smoothstep(-.047*k-.012,-.024*k-.009,y)));
  skin*=.844+.177*smoothstep(.0,.048,abs(L.z));
  skin+=vec3(.146,.122,.083)*detail*(.53*marbling.x+.29*marbling.y);
  skin*=1.-.412*detail*(1.-smoothstep(.001,.006,abs(x-.30-y*y*5.26)));
  skin*=1.-.831*smoothstep(.416,.489,x)*(1.-smoothstep(.001,.004,abs(y+.012+.224*(.5-x))));
 }else if(fin==5.)skin=mix(vec3(.246,.215,.153),vec3(.685,.622,.491),U.y);
 else if(fin<5.)skin=mix(skin,vec3(.482,.445,.338),.087+.408*smoothstep(.49,1.,U.y));
 ${light}
`
