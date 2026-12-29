import {section} from './anatomy.js'
import {rings} from './river-rings.js'

const {sin,cos,PI,exp,floor}=Math

// Pygocentrus nattereri. Narrow back, deep shoulder, notch above the
// protruding mandible. The ends are single poles even in end-on views.
const profile=[
 [.499,-.045,-.045,0],[.495,-.032,-.061,.021],[.483,.011,-.076,.037],
 [.459,.051,-.093,.054],[.425,.086,-.114,.067],[.391,.119,-.134,.077],
 [.343,.158,-.159,.086],[.274,.196,-.191,.094],[.185,.222,-.214,.103],
 [.089,.233,-.221,.109],[-.011,.222,-.211,.103],[-.095,.199,-.188,.087],
 [-.172,.151,-.136,.063],[-.247,.093,-.081,.036],[-.302,.066,-.054,.024],
 [-.347,.05,-.039,.016],[-.389,.006,.006,0]
]
export function redbelly(k){
 const {add,grid,V}=k
 rings(k,32,16,0,(u,a)=>{
  const [x,high,low,w]=section(profile,u),q=cos(a),y=low+.5*(high-low)*(1+q)
  const socket=exp(-(((x-.397)/.039)**2+((y-.011)/.043)**2))
  const gill=x-.224-1.99*(y+.019)**2
  const cover=(.066*exp(-((gill-.035)**2)/.0012)-.078*exp(-gill*gill/.00033))*exp(-y*y/.021)
  const lip=y+.025+.61*(.48-x)
  const seam=exp(-lip*lip/.000084-((.492-x)**2)/.00085)
  const chin=exp(-((x-.482)**2)/.00083-((y+.05)**2)/.00037)
  return [x-.013*seam,y,w*sin(a)*(1-.19*socket+cover+.111*chin-.108*seam),q,0]
 },true)

 // Broad hinged pectorals, a long anal fin and two distinct dorsal fins.
 // UV coordinates run along each ray from the embedded root to the edge.
 function fin(tag,n,m,rays,rows,sign=1){
  add(grid(n,m,(u,v)=>{
   const [x,y,z,X,Y,Z]=section(rows,u)
   const flute=sin(PI*u)*(.5-.5*cos(2*PI*u*rays))
   const r=v-.023*flute*v**4
   return V(x+(X-x)*r,y+(Y-y)*r,sign*(z+(Z-z)*r+.009*sin(r*PI)*sin(u*PI)))
  }),(_x,_y,_z,i)=>[i%(n+1)/n,floor(i/(n+1))/m,rays],tag)
 }
 fin(1,14,3,10,[
  [.065,.205,0,-.026,.311,0],[.018,.201,0,-.06,.309,.001],
  [-.065,.177,0,-.151,.254,.004],[-.139,.148,0,-.18,.203,.002],
  [-.174,.121,0,-.176,.153,0]])
 fin(2,5,2,0,[[-.224,.088,0,-.255,.124,0],[-.254,.071,0,-.288,.116,.003],
  [-.29,.056,0,-.29,.068,0]])
 fin(3,20,4,18,[
  [-.295,.046,0,-.462,.137,0],[-.324,.036,0,-.49,.129,.001],
  [-.349,.022,0,-.457,.068,.003],[-.358,.003,0,-.426,.008,0],
  [-.349,-.015,0,-.459,-.063,.003],[-.327,-.031,0,-.498,-.114,.001],
  [-.304,-.041,0,-.464,-.128,0]])
 fin(4,16,3,18,[
  [-.067,-.163,0,-.121,-.249,0],[-.111,-.155,0,-.152,-.238,.002],
  [-.177,-.111,0,-.231,-.135,.002],[-.244,-.056,0,-.307,-.063,0]])
 for(const side of [-1,1]){
  fin(5,10,3,11,[
   [.227,-.084,.076,.081,-.097,.152],[.203,-.095,.08,.043,-.121,.161],
   [.179,-.102,.075,.072,-.158,.148],[.171,-.111,.071,.115,-.161,.112]],side)
  fin(6,6,2,6,[[.114,-.19,.024,.018,-.252,.054],
   [.086,-.197,.029,-.006,-.244,.066],[.053,-.19,.035,.019,-.217,.054]],side)
  // A low corneal dome follows the cheek taper, with its skirt buried
  // inside the socket. Both sides retain a circular iris in profile.
  rings(k,4,12,7,(r,a)=>{
   const u=r*cos(a),v=side*r*sin(a)
   const z=.083-.012*u-.003*v-.016*r*r-.019*r**8
   return [.397+.036*u,.011+.036*v,side*z,u,v]
  })
 }
}

export const piranhaMotion=`
 float phase=t*(8.91+1.66*variation)+fishLength*411.;
 float tail=smoothstep(-.221,.49,-p.x);
 float swing=phase+p.x*5.8;
 if(U.x>4.5&&U.x<6.5){
  float beat=1.24*phase-.75*B.y+.52*sign(p.z);
  p.z+=sign(p.z)*B.y*(.027*sin(beat)-.009);
  p.y+=.014*B.y*cos(beat);
  p.x+=.009*B.y*sin(beat);
 }else if(U.x>.5&&U.x<4.5){
  p.z+=.011*B.y*B.y*sin(swing-1.42*B.y+4.1*p.y);
 }
 p.z+=power*.092*tail*tail*sin(swing);
 norm.x+=power*tail*(.313*sin(swing)-.48*tail*cos(swing))*norm.z;
`

// Silver flashes follow staggered scale rows. Average sub-pixel flecks
// into the underlying flank instead of sparkling across a distant shoal.
export const piranhaSkin=`
 float part=floor(U.x+.5);
 float height=L.y-.053*L.x;
 float grain=n(L.xy*124.+variation*21.);
 float topLight=smoothstep(-.16,.9,B.x);
 float shine=pow(sat(dot(reflect(rd,norm),riverKey)),12.);
 float grazing=1.-sat(abs(dot(rd,norm)));
 vec3 rust=mix(vec3(.736,.119,.054),vec3(.982,.347,.081),variation);
 float shell=.13;
 if(part==0.){
  vec2 uv=vec2((L.x+.039*B.x*B.x)*64.,(L.y+.23*L.x*L.x-.026*L.x)*79.);
  float footprint=max(fwidth(uv.x),fwidth(uv.y));
  uv.x+=.5*mod(floor(uv.y),2.);
  vec2 cell=fract(uv)-.5;
  float freckle=n(floor(uv)*2.41+variation*85.);
  float flash=sat(.54+.456*sin(17.*freckle+dot(norm,rd)*5.+2.3*variation));
  float arc=abs(length(vec2(cell.x-.19,.84*cell.y))-.501);
  float fine=1.-smoothstep(.29,1.25,footprint);
  float scale=1.-smoothstep(.018,.12+.12*footprint,arc);
  float gill=L.x-.224-1.99*(L.y+.019)*(L.y+.019);
  float flank=1.-smoothstep(-.035,.011,gill);
  float fleck=smoothstep(.55,.87,freckle)*(1.-smoothstep(.09,.416,length(cell*vec2(1.19,.884))));
  float wash=.032*(grain-.5)+.028*(variation-.5);
  float red=(1.-smoothstep(-.19,-.05,height+wash))*smoothstep(-.187,.078,L.x);
  vec3 pewter=mix(vec3(.61,.63,.524),vec3(.13,.173,.193),topLight);
  vec3 cheek=mix(vec3(.535,.43,.289),vec3(.112,.15,.174),topLight);
  col=mix(cheek,pewter,flank);
  col=mix(col,rust,red*(.72+.265*flank));
  col*=.873+.213*grain+fine*flank*(.132*(freckle-.5)-.18*scale);
  float frost=mix(.039,fleck*(.38+.614*flash),fine);
  col+=vec3(.854,.937,.958)*flank*frost*(.59+.83*shine+.31*grazing)*(1.-.67*red)
       *(1.-.655*smoothstep(.76,.98,B.x));
  col+=vec3(.086,.095,.092)*flank*fine*scale*(1.-.76*red)*(.53+shine);
  // Curved gill opening, a second faint cheek fold and closed dark lips.
  float slit=exp(-abs(gill)*182.)*(1.-smoothstep(.079,.147,abs(L.y)));
  float fold=abs(length((L.xy-vec2(.348,.017))*vec2(1.18,.874))-.105);
  col*=1.-.54*slit-.18*exp(-159.*fold)*smoothstep(.251,.302,L.x);
  float lip=L.y+.025+.61*(.48-L.x);
  float join=smoothstep(.405,.458,L.x);
  col+=vec3(.116,.06,.023)*exp(-abs(lip+.014)*95.)*join;
  col*=1.-.783*(1.-smoothstep(.001,.0045+.31*fwidth(lip),abs(lip)))*join;
  vec2 pupil=(L.xy-vec2(.397,.011))/.036;
  col*=.52+.48*smoothstep(.82,1.38,length(pupil));
  vec2 nare=(L.xy-vec2(.445,.032))*vec2(153.,208.);
  col*=1.-.696*exp(-dot(nare,nare));
  shell=.166+.14*flank;
 }else if(part==7.){
  float dist=length(B.xy);
  float iris=smoothstep(.387,.497,dist)*(1.-smoothstep(.76,.91,dist));
  float bronze=smoothstep(-.24,.55,-B.y);
  vec3 copper=mix(vec3(.511,.132,.053),vec3(.646,.533,.286),bronze);
  col=vec3(.011,.017,.022)+copper*iris*(.545+.289*grain);
  col+=vec3(.33,.323,.296)*exp(-abs(dist-.473)*31.);
  shell=.304;
 }else{
  float ray=B.x*B.z;
  float ridge=(.5+.5*cos(6.283185*ray))*(1.-smoothstep(.29,1.,fwidth(ray)));
  float warm=part==6.?.92:part==5.?.62:part==4.?.38*(1.-smoothstep(.09,.26,-L.x)):0.;
  col=mix(vec3(.19,.213,.206),rust,warm)*(.67+.31*ridge+.18*grain);
  if(part==3.)col*=1.-.684*smoothstep(.36,.59,B.y)*(1.-smoothstep(.864,.977,B.y));
  col+=vec3(.139,.147,.132)*smoothstep(.92,.998,B.y);
  shell=.067;
 }
 col*=vec3(.652,.688,.597)+.459*sat(dot(norm,riverKey))+.217*top+.19*caustic(P,2.);
 col+=vec3(.751,.852,.88)*shell*(shine+.44*grazing*grazing);
 col=mix(col,vec3(.072,.187,.116),.036+.196*smoothstep(3.,10.,d));
`
