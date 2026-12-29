import {schoolMesh,refine} from './school-mesh.js'
import {schoolFace,schoolFaceSkin,schoolFaceMotion} from './school-face.js'
export const sardineStroke=schoolFaceMotion

export function sardineBody(detail=false){
 const mesh=schoolMesh(),n=detail?4:1
 const skin=mesh.trunk(refine([
  [.489,.012,-.013,.014],[.451,.029,-.036,.029],[.398,.044,-.058,.042],
  [.334,.058,-.071,.05],[.243,.076,-.078,.057],[.115,.078,-.076,.055],
  [-.006,.067,-.066,.045],[-.116,.048,-.049,.034],[-.214,.03,-.031,.026],
  [-.284,.016,-.017,.014],[-.34,.018,-.016,.009]
 ],n),[.5,.004,0],[-.363,.001,0],detail?26:8)
 if(detail)schoolFace(mesh,skin,{eye:[.414,.009,.021],plate:[.315,-.004,.056,4.95],
  lips:[.496,.002,.061,.032,.0072]})
 mesh.fin(1,[
  [.148,.061,0,.087,.127,0],[.109,.059,0,.043,.113,.001],
  [.062,.049,0,-.027,.088,.003],[.006,.053,0,-.042,.069,.002]
 ],1,n,n,.002)
 mesh.fin(2,[
  [-.092,-.041,0,-.151,-.061,0],[-.151,-.025,0,-.197,-.046,.001],
  [-.222,-.016,0,-.267,-.037,.002],[-.267,-.013,0,-.274,-.025,0]
 ],1,n,n,.002)
 for(const side of [-1,1]){
  mesh.fin(3,[
   [-.315,side*.012,0,-.5,side*.121,.004],[-.327,side*.009,0,-.479,side*.085,.006],
   [-.332,side*.005,0,-.414,side*.024,.004],[-.338,0,0,-.38,0,0]
  ],side,n,n,.004)
  mesh.fin(4,[
   [.319,-.008,.043,.184,-.035,.098],[.308,-.019,.043,.172,-.051,.102],
   [.307,-.029,.042,.212,-.055,.096],[.292,-.034,.041,.273,-.049,.068]
  ],side,n,n,.009)
  mesh.fin(5,[
   [.085,-.061,.014,.027,-.098,.034],[.047,-.059,.011,-.001,-.081,.022]
  ],side,n,n,.003)
 }
 return mesh.finish()
}
export const sardineSkin=`
 float x=L.x,y=L.y;
 float detail=1.-smoothstep(.004,.036,fwidth(x)+fwidth(y));
 float spotY=y-.011+.077*(x-.065)*(x-.065)-.002*sin(B.x*2.);
 float back=smoothstep(-.007,.047,spotY+.013*smoothstep(.125,.354,abs(x)));
 vec3 skin=mix(vec3(.738,.819,.831),vec3(.022,.192,.224),back);
 vec2 lens=(L.xy-vec2(.414,.009))/.021;
 vec3 irisTint=vec3(.815,.824,.765),lipTint=vec3(.497,.482,.426);
 float eye=0.;
 if(fin==0.){
  skin+=vec3(.047,.15,.158)*exp(-abs(spotY-.024)*172.);
  skin+=vec3(.041,.058,.079)*sin(129.*y+4.*x+B.x);
  skin*=1.-.116*smoothstep(.039,.074,abs(y));
  float keel=1.-smoothstep(.001,.004,abs(spotY+.017));
  skin+=vec3(.116,.112,.075)*keel;
  if(detail>.002){
   vec2 cell=vec2(x*67.,y*92.)+.114*ns(44.*L.xy+B.x).xy;
   cell.x+=.5*mod(floor(cell.y),2.);
   vec2 arc=fract(cell)-.5;
   float edge=1.-smoothstep(.011,.156,abs(arc.x+.24-.96*arc.y*arc.y));
   skin*=1.+detail*(.186*(ns(floor(cell)).r-.5)-.117*edge);
   float repeatX=x*22.1+.118*sin(x*26.+B.x)+B.x*.42;
   float spot=length(vec2(fract(repeatX)-.5,spotY*22.));
   float dots=1.-smoothstep(.089,.19+.047*sin(17.*floor(repeatX)+B.x),spot);
   skin*=1.-.79*detail*dots*smoothstep(-.222,-.091,x)*(1.-smoothstep(.255,.298,x));
   float cover=x-.315-4.95*(y+.004)*(y+.004);
   skin*=1.-.55*detail*(1.-smoothstep(.001,.006,abs(cover)));
   skin+=vec3(.144,.097,.046)*exp(-abs(cover-.012)*86.);
   skin*=1.-.33*(1.-smoothstep(.0003,.003,abs(cover-.024+.35*y)))*(1.-smoothstep(.008,.048,abs(y)));
   skin*=1.-.47*(1.-smoothstep(.001,.004,length(L.xy-vec2(.461,.009))));
   skin*=1.-.73*smoothstep(.424,.484,x)*(1.-smoothstep(.0008,.004,abs(y+.62*(.5-x))));
  }
  vec2 p=lens;
  float r=length(p);
  eye=(1.-smoothstep(.924,1.14,r))*smoothstep(.012,.028,abs(L.z));
  float edge=smoothstep(.463,.583,r)*(1.-smoothstep(.76,.981,r));
  vec3 lens=vec3(.023,.038,.062)+vec3(.661,.688,.594)*edge;
  lens+=vec3(.68,.823,.992)*(1.-smoothstep(.032,.188,length(p-vec2(.19,.25))));
  skin=mix(skin,lens,eye);
 }else if(fin<6.){
  float u=1.25*(U.x-fin),spoke=u*(fin==3.?9.:14.)+.159*U.y;
  float ray=1.-smoothstep(.02,.149,abs(fract(spoke+.5)-.5));
  skin=mix(vec3(.177,.294,.321),vec3(.536,.599,.53),1.-U.y);
  if(fin==3.)skin+=vec3(.193,.129,.029)*smoothstep(.66,1.,U.y);
  skin+=vec3(.204,.202,.157)*detail*ray;
 }
 ${schoolFaceSkin}
 if(fin==7.)eye=1.;
 vec3 wet=reflect(rd,norm);
 float flash=pow(sat(dot(wet,normalize(vec3(-.36,1.,.068)))),15.);
 float wash=exp(-6.41*abs(wet.y-.51));
 float iridescence=smoothstep(.09,.77,wet.y);
 float glimmer=(.52*flash+.237*wash+.19*B.y+.119*iridescence)*(1.-.87*eye);
 col=skin*(.56+.272*top+.261*facing+.178*caustic(P,2.4))+vec3(.861,.927,.994)*glimmer;
 col/=1.+.81*max(0.,max(col.r,max(col.g,col.b))-.927);
 col=mist(col,rd,d);
`
