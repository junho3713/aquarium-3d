import {schoolMesh,refine} from './school-mesh.js'
import {R} from './course.js'

// A shoal of Pacific sardines. The front rolls into the turn while the
// back is still approaching it. Each member samples distance behind the
// front along a curve instead of rotating an entire rigid formation.
export function sardinePoint(g,f,time,out){
 const {sin,cos}=Math
 const drift=.88*time-.33*f.x+g.phase
 const t=drift-1.21*f.u
 const a=.392*t+.21*sin(.31*t)+.117*sin(.57*t+.63)
 const across=sin(.146*t+.66*g.phase)
 const flick=.92*t+f.phase
 const s=g.s0+1.69*sin(a)+.48*across+.17*f.u+.079*sin(flick)
 const x=g.x0-(1.17+.21*across)*cos(a)+f.x*.91+.067*cos(flick*.82)
 const y=g.y0+.31*sin(1.85*a+.44*across)+.16*sin(.267*t)+f.y*.84+.041*sin(flick*.76)
 return out.set(R-(R-x)*cos(s/R),y,-(R-x)*sin(s/R))
}
export function sardineBody(detail=false){
 const mesh=schoolMesh(),n=detail?4:1
 mesh.trunk(refine([
  [.488,.014,-.016,.014],[.453,.028,-.037,.027],[.398,.044,-.059,.041],
  [.334,.057,-.075,.052],[.243,.071,-.082,.055],[.115,.075,-.08,.052],
  [-.006,.067,-.066,.045],[-.116,.048,-.049,.034],[-.214,.03,-.031,.026],
  [-.284,.016,-.017,.014],[-.34,.018,-.016,.009]
 ],n),[.5,.004,0],[-.363,.001,0],detail?22:8)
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
   [-.315,side*.012,0,-.5,side*.118,.004],[-.327,side*.009,0,-.476,side*.077,.006],
   [-.332,side*.005,0,-.421,side*.029,.004],[-.338,0,0,-.389,0,0]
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
 float fin=floor(U.x+.001),x=L.x,y=L.y;
 float detail=1.-smoothstep(.004,.036,fwidth(x)+fwidth(y));
 float spotY=y-.015+.071*(x-.103)*(x-.103);
 float back=smoothstep(.0,.054,spotY);
 vec3 skin=mix(vec3(.781,.847,.839),vec3(.063,.262,.301),back);
 float eye=0.;
 if(fin==0.){
  skin+=vec3(.006,.112,.121)*exp(-abs(spotY-.024)*172.);
  if(detail>.002){
   vec2 cell=vec2(x*67.,y*92.)+.114*ns(44.*L.xy+B.x).xy;
   cell.x+=.5*mod(floor(cell.y),2.);
   vec2 arc=fract(cell)-.5;
   float edge=1.-smoothstep(.011,.156,abs(arc.x+.24-.96*arc.y*arc.y));
   skin*=1.+detail*(.186*(ns(floor(cell)).r-.5)-.117*edge);
   float repeatX=x*24.6+.112*sin(x*26.+B.x);
   float spot=length(vec2(fract(repeatX)-.5,spotY*22.));
   float dots=1.-smoothstep(.102,.219,spot);
   skin*=1.-.79*detail*dots*smoothstep(-.222,-.091,x)*(1.-smoothstep(.255,.298,x));
   float cover=x-.315-4.6*y*y;
   skin*=1.-.55*detail*(1.-smoothstep(.001,.006,abs(cover)));
   skin+=vec3(.101,.071,.034)*exp(-abs(cover-.012)*86.);
   skin*=1.-.73*smoothstep(.424,.484,x)*(1.-smoothstep(.0008,.004,abs(y+.62*(.5-x))));
  }
  vec2 p=(L.xy-vec2(.418,.011))/.024;
  float r=length(p);
  eye=(1.-smoothstep(.924,1.14,r))*smoothstep(.012,.028,abs(L.z));
  float edge=smoothstep(.463,.583,r)*(1.-smoothstep(.76,.981,r));
  vec3 lens=vec3(.023,.038,.062)+vec3(.661,.688,.594)*edge;
  lens+=vec3(.68,.823,.992)*(1.-smoothstep(.032,.188,length(p-vec2(.19,.25))));
  skin=mix(skin,lens,eye);
 }else{
  float u=1.25*(U.x-fin),spoke=u*(fin==3.?9.:14.);
  float ray=1.-smoothstep(.02,.149,abs(fract(spoke+.5)-.5));
  skin=mix(vec3(.148,.287,.296),vec3(.514,.565,.467),1.-U.y);
  skin+=vec3(.204,.202,.157)*detail*ray;
 }
 vec3 wet=reflect(rd,norm);
 float flash=pow(sat(dot(wet,normalize(vec3(-.36,1.,.068)))),15.);
 float wash=exp(-6.41*abs(wet.y-.51));
 float glimmer=(.46*flash+.24*wash+.26*B.y)*(1.-.84*eye);
 col=skin*(.641+.234*top+.21*facing+.143*caustic(P,2.4))+vec3(.861,.927,.994)*glimmer;
 col/=1.+.81*max(0.,max(col.r,max(col.g,col.b))-.927);
 col=mist(col,rd,d);
`
