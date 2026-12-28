import {schoolMesh,refine} from './school-mesh.js'

// Heniochus acuminatus. Narrow snout, deep breast, sail and flexible
// fourth dorsal ray. The banner is separate from the shorter yellow web.
export function bannerBody(detail=false){
 const {trunk,fin,finish}=schoolMesh()
 const n=detail?3:1
 trunk(refine([
  [.488,-.059,-.093,.014],[.444,-.044,-.103,.023],[.391,-.004,-.133,.041],
  [.334,.093,-.164,.058],[.252,.183,-.203,.072],[.143,.254,-.25,.08],
  [.043,.284,-.264,.084],[-.057,.279,-.252,.076],[-.133,.223,-.205,.061],
  [-.202,.144,-.124,.042],[-.263,.072,-.076,.026],[-.32,.054,-.043,.02]
 ],n),[.5,-.076,0],[-.354,.004,0],detail?22:10)
 fin(1,[
  [.173,.217,0,.103,.34,0],[.089,.247,0,.034,.407,0],
  [.006,.243,0,-.082,.358,.002],[-.029,.244,0,-.183,.324,.005],
  [-.098,.222,0,-.26,.275,.007],[-.151,.173,0,-.294,.212,.008],
  [-.206,.114,0,-.276,.139,.006],[-.25,.07,0,-.266,.071,0]
 ],1,n,n,.008)
 fin(6,[
  [.134,.261,0,.022,.28,0],[.063,.381,0,-.016,.379,.003],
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
   [.204,-.033,.062,.002,.003,.14],[.188,-.048,.062,-.035,-.038,.146],
   [.179,-.061,.061,-.018,-.08,.131],[.162,-.072,.061,.083,-.097,.107]
  ],side,n+1,n,.018)
  fin(5,[
   [.205,-.185,.013,.074,-.306,.047],[.164,-.199,.012,.014,-.349,.056],
   [.132,-.21,.012,.061,-.277,.042]
  ],side,n,n,.007)
 }
 return finish()
}

export const bannerStroke=`
 if(U.x>=6.){
  float streamer=smoothstep(.3,.82,L.y);
  p.z+=streamer*(.11*sin(B.x+3.6*t-8.*L.y)+.06*stroke.z);
  p.y+=streamer*.038*cos(B.x+3.6*t-8.*L.y);
 }
`

// Plotosus lineatus. The second dorsal and anal fins merge into a
// single ribbon around the tapering tail. Four paired, tapered barbels.
export function catfishBody(detail=false){
 const {trunk,fin,patch,finish}=schoolMesh()
 const n=detail?3:1
 trunk(refine([
  [.485,.016,-.025,.04],[.447,.043,-.047,.063],[.386,.068,-.058,.074],
  [.316,.077,-.064,.076],[.225,.071,-.069,.066],[.126,.063,-.061,.056],
  [.031,.054,-.05,.045],[-.082,.046,-.043,.036],[-.21,.032,-.031,.023],
  [-.321,.019,-.021,.012],[-.419,.009,-.011,.006],[-.477,.004,-.005,.002]
 ],n),[.5,-.006,0],[-.5,0,0],detail?20:8)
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
   [.31,-.023,.052,.18,-.047,.146],[.295,-.034,.049,.173,-.063,.143],
   [.273,-.041,.042,.145,-.069,.115],[.249,-.041,.033,.187,-.066,.071]
  ],s,n,n,.009)
  for(const [x,y,z,dx,dy,dz] of [
   [.449,.021,.037,.069,.022,.041],[.456,-.011,.049,-.074,-.052,.093],
   [.467,-.031,.028,.034,-.063,.037],[.455,-.032,.011,.015,-.065,.009]
  ])patch(detail?9:3,detail?6:3,(u,v)=>{
   const a=2*Math.PI*v,r=.0044*(1-.89*u)
   return [x+u*dx+.018*Math.sin(u*3.14)+r*Math.cos(a),
    y+u*dy-.009*u*u+r*Math.sin(a),s*(z+dz*u+.006*Math.sin(u*4)+r*Math.cos(a)),5+.8*u,u]
  })
 }
 return finish()
}
export const catfishStroke=`
 float tail=pow(max(0.,.34-p.x),1.37);
 float ripple=t*B.y+stroke.x+B.x-8.8*(.5-p.x);
 p.z+=.089*stroke.y*tail*sin(ripple);
 norm.x-=.78*stroke.y*tail*norm.z*cos(ripple);
 if(U.x>=5.)p.y+=.007*U.y*sin(3.*t+L.z*15.+B.x);
`
const light=`
 float gloss=pow(sat(dot(reflect(rd,norm),normalize(vec3(-.32,1.,.13)))),16.);
 float v=(U.x-fin)*1.25;
 if(fin>0.&&fin<5.){
  float ray=v*(fin==3.?18.:13.)+.14*U.y;
  float rib=(1.-smoothstep(.011,.105+min(.22,fwidth(ray)),abs(fract(ray+.5)-.5)))*detail;
  skin*=.79+.21*rib+.08*U.y;
  skin+=vec3(.137,.138,.116)*detail*smoothstep(.932,1.,U.y);
 }
 float r=length(lens);
 if(fin==0.&&r<1.21){
  vec3 iris=mix(vec3(.078,.044,.036),vec3(.784,.583,.262),sat(.48-.67*lens.y));
  vec3 eye=mix(vec3(.008,.014,.029),iris,smoothstep(.485,.58,r)*(1.-smoothstep(.78,.937,r)));
  eye+=vec3(.659,.821,.981)*(1.-smoothstep(.025,.154,length(lens-vec2(.154,.216))));
  skin=mix(skin,eye,1.-smoothstep(.967,1.13,r));
 }
 vec3 film=ns(94.*L.xy+B.x).rgb;
 skin*=1.+.141*detail*(film.r-.5);
 col=skin*(.681+.28*top+.21*facing+.24*caustic(P,2.52));
 col+=vec3(.61,.89,.986)*(.31*gloss+.071*B.y+.056*detail*film.b);
 col=mist(mix(col,bounceLight(col,norm,rd),.38),rd,max(.0,d-1.6));
`
export const bannerSkin=`
 float fin=floor(U.x+.001),x=L.x,y=L.y;
 float detail=1.-smoothstep(.008,.05,fwidth(x)+fwidth(y));
 vec2 lens=(L.xy-vec2(.305,.028))/.043;
 float s=x-.244*y+.31*y*y;
 float band=1.-smoothstep(.069,.086,abs(s-.174));
 band=max(band,1.-smoothstep(.082,.104,abs(s+.125)));
 band=max(band,smoothstep(.299,.37,x)*(1.-smoothstep(.037,.089,abs(y+.067))));
 vec3 gold=vec3(.99,.726+.101*sin(B.x),.052);
 vec3 skin=mix(vec3(.848,.858,.798),vec3(.029,.039,.068),band);
 if(fin==1.)skin=mix(skin,gold,smoothstep(.183,.207,-s));
 if(fin==3.)skin=gold;
 if(fin==4.)skin=mix(skin,gold,.26+.145*U.y);
 if(fin==5.)skin=vec3(.041,.061,.077);
 if(fin==6.)skin=vec3(.879,.902,.866)*(.89+.09*sin(U.y*3.14));
 if(fin==0.){
  skin*=1.-.36*(1.-smoothstep(.0001,.006,abs(y+.079+.14*(.5-x))))*smoothstep(.399,.473,x);
  skin*=1.-.28*(1.-smoothstep(.002,.011,abs(x-.203-y*y*2.32)))*(1.-smoothstep(.058,.154,abs(y)));
  float flank=1.-smoothstep(.111,.298,abs(y));
  vec2 cell=vec2(x*52.,66.*(y+.27*x*x))+.196*ns(32.*L.xy).xy;
  cell.x+=.5*mod(floor(cell.y),2.);
  vec2 scute=fract(cell)-.5;
  float seam=1.-smoothstep(.037,.21,abs(scute.x+.29-.98*scute.y*scute.y));
  float shine=1.-smoothstep(.06,.18,abs(scute.y+.36));
  skin*=.78+.19*flank+.142*top-.16*band;
  skin+=vec3(.136,.164,.187)*detail*flank*(.63*shine-.56*seam+.65*ns(floor(cell)).r);
 }
 ${light}
`
export const catfishSkin=`
 float fin=floor(U.x+.001),x=L.x,y=L.y;
 float detail=1.-smoothstep(.006,.05,fwidth(x)+fwidth(y));
 vec2 lens=(L.xy-vec2(.41,.027))/.0169;
 float k=smoothstep(-.487,.368,x),a=.006*sin(12.*x+B.x)*.12;
 float stripe=min(abs(y-.039*k-a),abs(y+.018*k+.002+a));
 float line=1.-smoothstep(.004*k,.009*k+.001,stripe);
 vec3 skin=mix(vec3(.084,.058,.051),vec3(.347,.273,.191),smoothstep(.038,.073,y));
 if(fin==0.){
  skin=mix(skin,vec3(.853,.748,.484),line*(smoothstep(-.483,-.205,x)*(.71+.26*k)));
  skin=mix(skin,vec3(.921,.823,.661),smoothstep(-.422,.14,x)*(1.-smoothstep(-.058*k-.014,-.031*k-.01,y)));
  skin*=.84+.16*smoothstep(.0,.048,abs(L.z));
  skin+=vec3(.128,.101,.064)*detail*(.5-ns(L.xy*47.+B.x).r);
  skin*=1.-.41*detail*(1.-smoothstep(.001,.006,abs(x-.306-y*y*5.26)));
  skin*=1.-.83*smoothstep(.425,.499,x)*(1.-smoothstep(.001,.004,abs(y+.01+.18*(.5-x))));
 }else if(fin==5.)skin=mix(vec3(.224,.188,.138),vec3(.737,.625,.478),U.y);
 else skin=mix(skin,vec3(.601,.493,.311),.18+.49*smoothstep(.75,1.,U.y));
 ${light}
`
