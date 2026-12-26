import {colony,sculpt,portrait,pulse,wrap,tau,ease} from './brook-kit.js'
const {sin,cos,PI}=Math
const islands=[[5.19,1.828,-4.564],[-5.57,1.874,-4.654],[1.52,1.794,-4.592]]
const twig=[-2.883,2.526,-4.189]
const ebony=[.062,.047,.024],moss=[.299,.472,.089]

function perches({k,material}){
 const {oval,line,add,grid}=sculpt(k)
 const wood=[.341,.247,.153]
 line([[-2.72,1.363,-5.27,2.31],[-2.516,1.801,-4.645,1.98],[-2.51,2.343,-3.75,1.23],
  [-1.988,2.567,-3.172,.918],[-1.62,2.622,-3,.61],[-1.283,2.641,-2.773,.11]],.054,wood,1,12,4)
 line([[-2.46,2.369,-3.687],[-2.27,2.385,-3.481,.7],[-2.134,2.46,-3.301,.27],[-1.981,2.454,-3.222,.01]],.029,wood,1,8,3)
 line([[-2.515,2.041,-4.111],[-2.797,2.297,-4.288,.73],[-2.876,2.501,-4.188,.15],[-2.954,2.53,-4.185,.04]],.064,wood,1,8,3)
 // Irregular wet granite with a raised shelf and overhanging fronds.
 for(const [x,y,z] of [[4.248,1.935,-4.59],...islands]){
  for(const [dx,dz,w,h,b] of [[0,0,.397,.861,.389],[-.284,-.152,.27,.71,.271],[.236,-.053,.243,.592,.208]]){
   const rock=oval(x+dx,y-.86,z+dz,w,h,b,[.314,.353,.318],2,0,19,16)
   const p=rock.attributes.position
   for(let j=0;j<p.count;j++){
    const u=p.getX(j)-x,v=p.getZ(j)-z,r=p.getY(j)
    const irregular=sin(18*u+.3)*cos(v*17.+r*9.)*.028+sin(v*13.+r*5.)*.014
    p.setXYZ(j,x+u+irregular,r+irregular*ease(.09,.3,Math.hypot(u,v)),z+v-irregular)
   }
   rock.computeVertexNormals()
  }
  for(let i=0;i<14;i++){
   const a=i*2.3999
   const len=.134+.111*sin(i*3.97)**2
   const lx=x+.184*cos(a),lz=z-.244+.087*sin(a)
   add(grid(9,6,(u,v)=>{
    const side=.037*(v*2-1)*sin(PI*u),d=len*u
    return [lx+cos(a)*d+side*sin(a),y-.167+.187*sin(u*1.84)+.064*u*sin(i*5)+.39*Math.abs(side),lz+sin(a)*d-side*cos(a)]
   }),(x,y,z,j)=>[j%10/9,Math.floor(j/10)/6,i],3)
  }
 }
 k.flush(null,false,material(`
  float patches=fb(L.xy*19.7+L.z*11.);
  float pores=n(L.xy*173.+L.z*78.);
  if(U.x<1.5){
   float bark=fb(vec2(L.x-L.y*.76,L.z-L.x*.39)*vec2(11.,56.));
   col*=.49+.82*bark+.32*patches+.25*pores;
  }else if(U.x<2.5){
   float lichen=smoothstep(.504,.83,.63*patches+.23*pores+.31*top)*smoothstep(1.593,1.81,L.y);
   col=mix(col,vec3(.206,.366,.055),lichen)*(.47+patches*.69+pores*.42);
  }else{
   float vein=1.-smoothstep(.008,.071,abs(B.y-.5));
   col=vec3(.19,.37,.046)*(.76+.26*sin(B.z)+.34*patches+.164*pores)+vein*vec3(.123,.145,.042);
  }
  col*=.54+.39*top+.22*facing;
  col+=vec3(.333,.391,.392)*pow(sat(dot(reflect(rd,norm),sun)),21.);
  if(L.y<1.65)col=mix(col*vec3(.46,.811,.829),vec3(.032,.207,.197),.36);
 `))
}
function treeFrog({oval,line}){
 const pale=[.844,.791,.501]
 oval(-.053,.212,0,.346,.191,.214,moss,0,.237,18,12)
 oval(.212,.272,0,.211,.153,.241,moss,0,-.183,18,12)
 oval(.209,.199,0,.205,.108,.228,pale,1)
 for(const s of [-1,1]){
  oval(.227,.383,.159*s,.095,.096,.086,moss)
  oval(.256,.393,.207*s,.069,.072,.047,[.674,.513,.201],2)
  oval(.268,.397,.239*s,.057,.023,.021,[.021,.017,.008],3)
  line([[.399,.285,.084*s,.26],[.268,.302,.211*s],[.107,.284,.234*s],[.001,.227,.207*s,.58],[-.189,.199,.198*s,.084]],.031,ebony,2,7,3)
  oval(-.21,.148,.202*s,.206,.117,.103,moss,4,.17)
  line([[.031,.122,.249*s],[-.342,.093,.256*s,.87],[-.415,.05,.243*s,.46],[-.217,.019,.263*s,.22]],.068,moss,4,8,2)
  line([[.093,.206,.16*s],[.038,.117,.262*s,.72],[.174,.029,.274*s,.431]],.059,moss,5,8,3)
  for(let j=-1;j<3;j++){
   const z=s*(.249+.041*j),x=.268+.031*cos(j)
   line([[.159,.031,.272*s],[x,.017,z,.61]],.016,moss,5)
   oval(x,.016,z,.022,.011,.019,moss,5,0,7,4)
  }
 }
}
function frogPose(t,out,i=0){
 const [x,y,z]=islands[i],a=wrap(t+i*5.137,15)
 const u=pulse(3.1,3.58,10.28,10.76,a)
 return out.set(x-.061+.166*u,y+.174*4*u*(1-u)+.009*u,z-.197*u)
}
function dragon({oval,line}){
 const red=[.759,.169,.054]
 line([[-.568,0,0,.23],[-.474,0,0,.71],[-.196,.017,0,.58],[.146,.025,0,1]],.034,red,0,9,4)
 oval(.204,.017,0,.128,.085,.092,red)
 for(const s of [-1,1]){
  oval(.339,.037,s*.054,.071,.073,.063,[.36,.169,.071],2)
  for(let j=0;j<2;j++){
   const x=.095+.154*j
   oval(x,.082,.347*s,.078,.004,.354,[.704,.877,.927],1,0,16,6)
   line([[x+.06,.083,.044*s],[x+.061,.081,.439*s],[x+.03,.083,.669*s,.37]],.006,ebony,1,4)
   oval(x+.037,.081,.573*s,.018,.006,.052,red,1,0,7,4)
  }
  for(let j=0;j<3;j++)line([[.144,.022,.031*s],[.117+j*.061,-.058,.096*s],[.149+j*.074,-.123,.051*s,.29]],.008,ebony,0,5)
 }
}
function dragonPose(t,out,i=0){
 const a=wrap(t+5.13*i,20),u=pulse(2.1,4.2,16.8,19.8,a)
 const [x,y,z]=i===0?twig:islands[i-1]
 return out.set(x+u*(.51*sin(a*.781)+.164),y+(i?.013:0)+u*(.287+.183*sin(a*1.431)),z+.379*u*cos(a*.896))
}
function strider({oval,line}){
 oval(0,.101,0,.308,.053,.043,ebony)
 oval(.243,.122,0,.083,.068,.069,ebony)
 for(const s of [-1,1])for(let j=0;j<3;j++){
  const x=.216-.185*j
  line([[x,.119,0],[x+.119-j*.247,.156,s*(.131+.125*j),.77],
   [x+.226-j*.386,.002,s*[.244,.735,.611][j],.52],[x+.327-j*.489,.003,s*[.293,.86,.733][j],.13]],.014,ebony,1,5,2)
 }
}
export function striderPose(t,out,i=0){
 const a=t+i*2.837
 return out.set([.481,-.26,-.817,1.724,2.746,3.984,-3.149,-4.26][i]+.17*sin(.918*a)+.033*sin(3.1*a),
 1.656+.006*sin(a*1.8),-.971-.246*(i%4)+.178*cos(.731*a))
}
export function brookShore(context,targets){
 perches(context)
 const frog=colony(context,'tree-frog',[.093,.083,.077],treeFrog,(t,o,i)=>{
  frogPose(t,o.position,i)
  const a=wrap(t+i*5.137,15)
  o.rotation.y=-.28+PI*pulse(8.8,10.12,13.71,14.89,a)
 },`
 if(part==0.)col=mix(vec3(.793,.784,.456),B,smoothstep(.09,.194,L.y));
 col*=.742+.364*mottling+.137*dust;
 wet=part==3.?1.:.34;
 `,`
 float a=mod(brookTime+individual*5.137,15.);
 float hop=smoothstep(3.1,3.305,a)-smoothstep(3.305,3.58,a)+smoothstep(10.28,10.485,a)-smoothstep(10.485,10.76,a);
 if(part==4.)p.x-=.43*hop;
 if(part==1.)p.y-=.017*(1.+sin(5.*age));
 `)
 portrait(context,targets,frog,[5.34,.244,.393],[5.243,1.929,-4.667],{track:frogPose,still:[5.34,.385,.565]})
 const fly=colony(context,'dragonfly',[.13,.117,.125,.103],dragon,(t,o,i)=>{
  dragonPose(t,o.position,i)
  o.rotation.y=-.247+.437*sin(t*1.7+i)
 },`
 if(part==1.&&B.b>.4){
  float network=smoothstep(.8,.96,cos(273.*L.z+1.4*mottling))*smoothstep(.21,.81,dust);
  alpha=.324+.432*network;
  col*=.82+.17*dust;
 }else col*=.527+.412*mottling+.233*dust+.124*sin(71.*L.x);
 `,`
 float elapsed=mod(brookTime+individual*5.13,20.);
 float fly=smoothstep(1.87,2.175,elapsed)-smoothstep(19.62,19.967,elapsed);
 if(part==1.)p.y+=abs(p.z)*(.109+fly*.383*sin(brookTime*92.));
 `)
 fly.o.material.transparent=true
 fly.o.material.forceSinglePass=true
 portrait(context,targets,fly,[4.91,.246,.401],[-2.831,2.754,-4.19],{track:dragonPose,still:[4.91,1.062,1.764]})
 const walker=colony(context,'strider',Array(8).fill(.067),strider,(t,o,i)=>{
  striderPose(t,o.position,i)
  o.rotation.y=-.247+.53*sin(t*.71+i)
 },'col+=.12*dust;','if(part==1.)p.x+=.089*sin(8.*age)*abs(p.z);')
 portrait(context,targets,walker,[1.89,.119,.204],[.481,1.65,-.97],{track:striderPose,still:[1.91,.371,.781]})
}
