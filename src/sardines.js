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
 // B.x is the fish's permanent phase. The packed instance index changes
 // whenever a neighbour leaves the view, and B.y changes as the fish rolls.
 vec2 traits=fract(B.x*vec2(1.371,2.619));
 vec2 footprint=fwidth(L.xy);
 float pix=max(footprint.x,footprint.y);
 float detail=1.-smoothstep(.004,.036,footprint.x+footprint.y);
 float fine=1.-smoothstep(.003,.011,pix);
 float spotY=y-.009+.077*(x-.065)*(x-.065)-.005*(traits.x-.5);
 float back=smoothstep(.001,.047,spotY+.013*smoothstep(.125,.354,abs(x)));
 vec3 dorsal=mix(vec3(.028,.127,.223),vec3(.026,.244,.212),traits.x);
 vec3 pearl=mix(vec3(.712,.817,.87),vec3(.836,.857,.802),traits.y);
 vec3 skin=mix(pearl,dorsal,back);
 vec2 lens=(L.xy-vec2(.414,.009))/.021;
 vec3 irisTint=mix(vec3(.682,.753,.792),vec3(.872,.82,.647),traits.y),lipTint=vec3(.497,.482,.426);
 float eye=0.,ink=0.,sparkle=0.;
 if(fin==0.){
  skin+=vec3(.037,.128,.164)*exp(-abs(spotY-.024)*172.);
  skin+=vec3(.046,.027,-.058)*sin(112.*spotY+4.*x+B.x);
  skin*=1.-.116*smoothstep(.039,.074,abs(y));
  float keel=1.-smoothstep(.001,.004,abs(spotY+.017));
  skin+=vec3(.095,.104,.132)*keel*detail;
  if(fine>.001&&x<.315){
   // Stagger the overlapping scales along the curve of the flank. Fade
   // their rims before they drop below the resolution of the window.
   vec2 cell=vec2(x*(73.+6.*traits.y)+8.*spotY,spotY*93.)+traits;
   cell.x+=.5*mod(floor(cell.y),2.);
   vec2 arc=fract(cell)-.5;
   vec3 scale=ns(floor(cell)+B.x*29.).rgb-.5;
   float rim=arc.x+.219-.91*arc.y*arc.y+.076*scale.y;
   float edge=1.-smoothstep(.014,.166,abs(rim));
   float shine=1.-smoothstep(.012,.16,abs(rim-.164));
   float scales=fine*(1.-smoothstep(.265,.315,x));
   skin*=1.+scales*(.215*scale.r-.124*edge+.093*shine);
   sparkle=scales*(.47*scale.z+.24*shine);
  }
  if(detail>.002){
   // One main series of spots and up to two interrupted rows. One noise
   // sample per slot gives both the jitter and the secondary markings.
   if(x<.298&&x>-.257&&abs(spotY)<.036){
    float slot=(.276-x)*(17.5+7.*traits.x)+.39+.22*traits.y;
    vec4 fleck=ns(vec2(floor(slot)+31.*sign(L.z),B.x*61.));
    vec2 q=vec2(fract(slot)-.5,spotY*22.)+.21*(fleck.xy-.5);
    float aa=min(.102,9.*pix);
    float radius=.093+.102*fleck.z;
    float dots=1.-smoothstep(radius-.048-aa,radius+.052+aa,length(q));
    float extra=smoothstep(.37,.8,traits.y);
    float upper=1.-smoothstep(.049-aa,.146+aa,length(q-vec2(.131,.341)));
    float lower=1.-smoothstep(.038-aa,.129+aa,length(q+vec2(.119,.383)));
    dots+=extra*(.72*upper*smoothstep(.31,.78,fleck.w)
                 +.65*lower*smoothstep(.73,.95,traits.y)*smoothstep(.26,.83,fleck.y));
    float span=smoothstep(-.257,-.117,x)*(1.-smoothstep(.283,.298,x));
    ink=detail*span*dots*(.59+.32*fleck.w);
    skin=mix(skin,vec3(.013,.032,.057),ink);
   }
   float cover=x-.315-4.95*(y+.004)*(y+.004);
   // The two gill covers taper away under the chin. Don't continue
   // their dark edge around the belly when the shoal banks overhead.
   float flank=detail*smoothstep(.012,.038,abs(L.z));
   skin*=1.-.37*flank*(1.-smoothstep(.0007,.005,abs(cover)));
   skin+=vec3(.112,.108,.088)*flank*exp(-abs(cover-.012)*86.);
   // Fine ridges fan down from the hinge of the gill plate.
   if(x>.315&&x<.40&&y<-.004){
    float plate=smoothstep(.0,.012,cover)*(1.-smoothstep(.029,.056,cover));
    float rays=cos(28.*(x-.355)/(.019-y));
    skin*=1.+.113*rays*plate*flank*fine*smoothstep(.011,.036,-y);
   }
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
 float glimmer=(.52*flash+.237*wash+.19*B.y+.119*iridescence)
               *(1.+sparkle)*(1.-.87*eye)*(1.-.69*ink);
 col=skin*(.56+.272*top+.261*facing+.178*caustic(P,2.4))+vec3(.861,.927,.994)*glimmer;
 col/=1.+.81*max(0.,max(col.r,max(col.g,col.b))-.927);
 col=mist(col,rd,d);
`
