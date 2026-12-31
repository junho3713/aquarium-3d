import {anatomy,section} from './anatomy.js'
import {shapes} from './marine-forms.js'

const {cos,sin,PI,abs,exp,round}=Math
// Millimetres along the dorsal ridge, from the antenna sockets back
// to the telson. The last six sections share a continuous flexible skin.
const stations=[
 [56,4,.3,.3],[52,5,9,7],[42,4,15,11],[23,3,18.2,13.8],
 [5,5,16.7,13.3],[-9,6.4,15.6,13.1],[-23,6.1,14.7,12],
 [-38,3.6,13.3,10.9],[-53,-1.2,11,9],[-68,-8.3,8.2,7.2],
 [-84,-15.3,5.1,4.7],[-87,-16,.28,.22]
]
export function lureShrimp(k){
 const {V}=k,{oval}=shapes(k)
 const {surface,sweep}=anatomy(k)
 const n=66,m=20
 // The scalloped lower edge of each side plate laps the next one.
 // Carry the displaced seam through to the translucent shell shader.
 function plates(u,a){
  const s=11*u,flank=sin(a)**2
  const wrap=s<3.4?0:.17*flank*(1-.54*cos(a))
  return s-wrap
 }
 surface(n,m,(u,a)=>{
  const [x,y,h,w]=section(stations,u),c=cos(a),s=sin(a)
  const plate=plates(u,a)
  const groove=plate<3.5?0:exp(-(((plate-round(plate))/.116)**2))
  const flange=plate<3.5?0:s*s*(1-groove)
  const ridge=exp(-((s/.17)**2))*Math.max(0,c)
  return V(x,y+h*(c*(1+.081*ridge-.087*groove)-.152*flange),w*s*(1-.11*groove+.046*flange-.087*c)).multiplyScalar(.001)
 },(_x,_y,_z,i)=>{
  const u=(i%(n+1))/n,a=Math.floor(i/(n+1))*2*PI/m
  return [plates(u,a),cos(a),sin(a)]
 },0)

 function tube(part,index,side,path,sides=5,steps=2){
  const end=steps*(path.length-1)
  sweep(path.map(([x,y,z,h,w=h])=>[x*.001,y*.001,z*.001*side,h*.001,w*.001]),
   (_x,_y,_z,i)=>[(i%(end+1))/end,index,side],part,sides,steps)
 }
 tube(1,0,1,[[28,19,0,2.5,2],[43,20,0,2.8,1.6],[57,20.7,0,2.2,1.1],
  [74,23,0,1.3,.82],[91,29,0,.1,.12]],7,3)
 for(let i=0;i<7;i++){
  const x=42+5.7*i,y=20+(x-42)**2*.0033
  tube(1,i,1,[[x,y,0,1.26],[x+2,y+2.7,0,.87],[x+4,y+4.7-i*.23,0,.1]],4,1)
 }

 for(const side of [-1,1]){
  tube(1,0,side,[[43,9,5,4.5],[50,12,10,3.2],[55,14,12,3.7]],7)
  oval(.056,.014,.012*side,.0057,.0054,.0051,[0,0,side],2,.26,14)
  // Flat antennal scale and two classes of fine flagella. The long
  // pair diverges laterally, leaving the centre of the rostrum clear.
  tube(1,0,side,[[42,2,8,2,3],[54,2,12,2.9,4.2],[66,4,15,2.1,2.9],[75,7,17,.18]],7,3)
  tube(3,0,side,[[47,5,6,2.2],[61,8,13,1.4],[79,11,23,.92],[113,15,36,.77],
   [151,15,54,.68],[183,8,73,.56],[212,-3,86,.35]],5,3)
  tube(3,1,side,[[49,7,4,1.7],[62,14,7,1.16],[77,26,11,.81],
   [98,42,17,.73],[126,51,25,.51],[148,52,31,.3]],5,3)
  tube(3,2,side,[[49,8,4,1.31],[67,12,6,.86],[96,18,8,.66],[126,21,13,.34]])
  tube(4,0,side,[[38,0,4,2],[46,-7,6,1.23],[58,-9,8,.93],[68,-7,10,.18]])
  for(let i=0;i<5;i++){
   // Long, angled walking legs beneath the carapace. The first pair
   // reaches out towards the mouth, with the last pair swept back.
   const x=38-i*7.2,y=-34+abs(i-2)*1.9,z=14+2*i,f=x+35-i*12
   tube(4,i+1,side,[[x,-3,5,2.2],[x+2,-11,9,1.55],[x+6-i*2,-16,z,1.13],
    [x+11-i*4,-19,z+1,1.42],[f-5,y+3,z+2,.84],[f,y,z,.61],[f+2,y+1,z-1,.16]],5,2)

   // Each swimmeret has a flattened paddle and a shorter outer branch.
   const [sx,sy,h,w]=section(stations,(4.5+i)/11)
   const root=sy-h,base=w*.51
   tube(5,i,side,[[sx,root+5,base,1.92],[sx-1,root-3,base+1,1.6],
    [sx-6,root-9,base+2,2.8,.89],[sx-13,root-12+i,base+3,.13]],6,2)
   tube(5,i,side,[[sx-1,root-3,base+1,1.42],[sx-8,root-6,base+4,1.7,.72],
    [sx-14,root-6,base+6,.21]],5,2)
  }
 }

 // Two pairs of flattened blades either side of the tapered telson.
 for(let j=-2;j<=2;j++){
  const lobe=abs(j),length=[38,35,27][lobe]
  surface(10,8,(u,a)=>{
   const r=(.027+sin(PI*u)**.72)*(lobe?5.5:3.71)
   return V(-81-length*u,-14-u*(11+2*lobe)+r*.29*cos(a)-2*sin(PI*u),
    j*(.93+10.4*u)+r*sin(a)).multiplyScalar(.001)
  },(_x,_y,_z,i)=>[(i%11)/10,j,sin(Math.floor(i/11)*PI/4)],6)
 }
}

// Apply the distal hinges first. Every point behind a joint rotates
// about the same centre, including the fan and the paired swimmerets.
const hinges=stations.slice(4,10).map(([x,y],i)=>[x*.001,y*.001,[.17,.251,.367,.409,.327,.208][i]]).reverse()
const hingeData=hinges.map(v=>'vec3('+v.map(s=>s.toFixed(5)).join(',')+')').join(',\n   ')
export const shrimpPaddling=`
 float part=U.x;
 float u=B.x;
 float side=B.z;
 float root=L.x;
 float escape=clamp(kick,0.,1.);
 if(part==3.){
  float wave=2.93*t+.74*side+1.61*B.y-2.38*u;
  float tip=u*u*(1.-.32*B.y);
  p.y+=tip*(.013*sin(wave)-.012*escape);
  p.z+=tip*(.018*cos(wave*.73+side)-.017*side*escape);
 }else if(part==4.){
  float sweep=7.42*t-1.28*B.y+.78*side;
  float bend=u*u;
  p.xy+=bend*vec2(.0058*cos(sweep),.0037*sin(sweep));
  p.z+=.003*bend*side*sin(sweep*.67);
 }else if(part==5.){
  root=-.002-.0146*B.y;
  float wave=16.27*t-1.17*B.y+.27*side;
  float paddle=smoothstep(.0,.014,root-p.x);
  p.x+=paddle*(.0048*cos(wave)-.004*escape);
  p.y+=paddle*(.0039*sin(wave)+.003*escape);
  p.z+=paddle*.002*sin(wave+.19)*side;
 }else if(part==6.){
  p.z*=1.+u*(.23*escape+.076*sin(3.47*t)-.106);
  p.y+=u*u*.002*sin(4.35*t-.7*B.y);
 }
 if(root<.013){
  float tail=smoothstep(.0,.108,-root);
  p.z+=.0062*tail*sin(3.15*t+22.*root);
  p.y+=.0038*tail*cos(3.49*t+18.*root);
  if(escape>.00001){
   const vec3 hinge[6]=vec3[6](
   ${hingeData});
   for(int i=0;i<6;i++){
    vec3 joint=hinge[i];
    float weight=smoothstep(-.006,.006,joint.x-root);
    if(weight>0.){
     float a=weight*escape*joint.z;
     mat2 curl=mat2(cos(a),sin(a),-sin(a),cos(a));
     p.xy=joint.xy+curl*(p.xy-joint.xy);
     norm.xy=curl*norm.xy;
    }
   }
  }
 }
`
export const shrimpMotion=shrimpPaddling+`
 // Store the local light response before the material transforms the
 // normal to world coordinates. Cyan backscatter outlines the fine legs.
 vec3 delta=lampLocal-p;
 float d2=dot(delta,delta);
 vec3 lamp=delta*inversesqrt(max(.000001,d2));
 vec3 eye=normalize((cameraPosition-(modelMatrix*vec4(p,1.)).xyz)*mat3(modelMatrix));
 vec3 Np=normalize(norm);
 if(dot(eye,Np)<0.)Np=-Np;
 float shine=max(0.,dot(reflect(-eye,Np),lamp));
 U.y=(.13+.28*max(0.,dot(lamp,Np))+.15*abs(dot(lamp,Np))+1.46*pow(shine,24.))/(1.+18.*d2);
`

export const shrimpSkin=`
 float part=floor(U.x+.5);
 vec2 uvShell=L.xy+vec2(.3,.41)*L.z;
 float fleck=n(uvShell*1294.);
 float pigment=n(uvShell*391.+.076);
 vec3 key=normalize(vec3(-.39,.79,.52));
 float glint=sat(dot(reflect(rd,norm),key));
 float gloss=.184*pow(glint,12.)+.526*pow(glint,65.);
 float rim=pow(sat(1.+dot(rd,norm)),2.53);
 float light=.52+.52*sat(dot(norm,key))+.12*top;
 vec3 blue=vec3(.38,.89,1.)*(U.y*bulb.w);
 vec3 red=mix(vec3(.539,.052,.031),vec3(.99,.228,.106),.63*pigment+.37*fleck);
 vec3 shell=vec3(.942,.586,.397);
 float vitreous=.61;
 if(part==0.){
  float edge=abs(fract(B.x+.5)-.5);
  float plated=smoothstep(3.55,3.88,B.x)*(1.-smoothstep(9.95,10.35,B.x));
  float seam=plated*(1.-smoothstep(.013,.107,edge));
  float seamLight=plated*(1.-smoothstep(.019,.113,abs(fract(B.x)-.881)));
  float underside=1.-smoothstep(-.84,-.116,B.y+.12*pigment);
  float flush=smoothstep(.47,.738,pigment+.17*(fleck-.5));
  vec2 pigmentPatch=(L.xy-vec2(.031,.006))/vec2(.016,.010);
  float gut=exp(-dot(pigmentPatch,pigmentPatch));
  float vessel=exp(-pow(abs(B.y-.57+.08*pigment)*12.,2.));
  col=mix(red,shell,.19+.31*underside+.15*seamLight);
  col*=.94+.18*fleck-.43*seam-.21*flush-.18*vessel;
  col=mix(col,vec3(.352,.046,.025),.72*gut);
  col+=shell*(.216*seamLight+.137*rim+.056*underside);
  alpha=.893-.164*underside+.076*gut;
 }else if(part==2.){
  col=vec3(.014,.009,.012)+vec3(.134,.039,.015)*rim;
  col+=vec3(.059,.089,.12)*smoothstep(.32,.87,reflect(rd,norm).y);
  vitreous=1.31;
  blue*=.23+1.18*rim;
 }else if(part==6.){
  float rib=.5+.5*cos(22.*B.z+.86*fleck);
  float margin=smoothstep(.749,.971,B.x);
  col=mix(red,shell,.18+.27*rib+.21*margin);
  col*=1.-.33*abs(B.z);
  alpha=.718+.16*margin;
 }else{
  float band=.5+.5*cos((part==3.?124.:36.)*B.x);
  float glass=part==3.?.59:part==5.?.42:.23;
  col=mix(red,shell,glass+.22*B.x);
  col*=.776+.208*band+.161*fleck;
  alpha=part==5.?.735:.935;
  vitreous=.27;
 }
 col=col*light+blue*(.56+.49*rim)+vec3(.69,.83,.94)*vitreous*(gloss+.214*rim);
 col=mix(col,vec3(.003,.082,.123),smoothstep(2.1,10.,d));
 col*=vec3(1.)+vec3(1.39,.74,.24)*mood.y;
`
