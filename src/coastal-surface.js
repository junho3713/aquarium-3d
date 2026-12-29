// Four material scans. In each quadrant leave space for the anisotropic
// footprint and use the pre-fold derivatives to avoid sharp mirrored seams.
export const marineGLSL=`
 uniform sampler2D submerged;
 vec3 marineTex(vec2 tile,vec2 uv){
  vec2 q=1.-abs(mod(uv,2.)-1.);
  return textureGrad(submerged,.5*tile+.014+.472*q,dFdx(uv)*.472,dFdy(uv)*.472).rgb;
 }
 vec3 surfaceScan(vec2 tile,vec3 p,vec3 normalW){
  vec3 w=normalW*normalW;
  w=w*w;
  w/=max(.001,w.x+w.y+w.z);
  return w.x*marineTex(tile,p.zy)+w.y*marineTex(tile,p.xz)+w.z*marineTex(tile,p.xy);
 }
`
export const stoneGLSL=`
 // Flag 5 denotes all of the instrument, including enamel and bone inlay.
 // Reef fans (-1), branches (2) and plates (3) share the court's draw.
 bool metal=U.x>4.5;
 vec3 restPoint=metal?L:P;
 bool coral=!metal&&(U.x<-.5||U.x>1.5);
 vec2 uv=vec2(P.x+.81*P.z,.37*P.x+P.y);
 float a=fb(uv*1.67+fb(P.xz*1.5)),b=n(uv*21.+P.xz*6.);
 float fleck=texture(randomMap,uv*.54).r;
 float pit=smoothstep(.31,.72,a+.185*top-.1*fleck);
 vec3 marble=surfaceScan(metal?vec2(1.,0.):vec2(0.),restPoint*(metal?2.12:.68)+a*.031,norm);
 vec3 growth=marineTex(vec2(1.),vec2(P.x-P.z*.64,P.y+P.z*.34)*1.045+.03*a);
 float relief=valueOf(marble);
 vec3 nn=microNormal(P,norm,(metal?.0039:.016)*relief+.0041*pit+.0017*b);
 float vis=1.-.81*beneathRuins(P);
 float passing=passingShade(P);
 float direct=sat(dot(nn,sun))*vis;
 float l=caustic(P,1.6)*(1.-.91*passing)*vis;
 float ao=.54+.46*smoothstep(-1.51,-.58,P.y);
 vec3 rock=B*(.34+.97*marble)*vec3(.99,.97,.965);
 float moss=smoothstep(.49,.88,pit+.12*b)*(.51+.39*top);
 vec3 surf=mix(rock,growth*vec3(.56,.74,.58),.71*moss);
 // Reflected skylight in the backs of the flutes.
 float fill=sat(dot(nn,normalize(vec3(.6,.37,.73))));
 float diffuse=.38+.24*fill+.36*top+.41*direct;
 col=surf*diffuse*(.86+.24*a+.09*b)*vec3(.87,.965,1.03);
 col+=surf*(.13+.54*direct+.19*top)*min(l,1.6);
 if(metal){
  float patina=smoothstep(-.07,.18,marble.g-marble.r);
  float inlay=1.-step(1.18*B.g,B.r);
  float shine=pow(sat(dot(nn,normalize(sun-rd))),25.);
  float fresnel=pow(sat(1.+dot(nn,rd)),3.);
  float high=smoothstep(-.4,1.,reflect(rd,nn).y);
  vec3 bronze=B*vec3(1.16,.97,.79)*(.58+.49*relief+.19*b);
  bronze=mix(bronze,marble*vec3(.59,.87,.8),.79*patina*(1.-inlay));
  col=bronze*(.62+.42*fill+.21*high+.43*direct+.48*l);
  col+=vec3(.95,.85,.59)*shine*vis*(1.-.75*patina)+vec3(.13,.23,.28)*fresnel;
  col+=B*vec3(.27,.13,.065)*high;
 }else if(coral){
  col=B*(.57+.19*top+.18*direct+.14*fill+.29*l)*(.74+.24*b+.23*a);
  if(U.x>2.5){
   // Use the same surface samples as the stone to break up the rings
   // and pick out the pale growing lip of each shelf.
   float ring=cos(53.*U.y+6.8*a+2.1*b);
   float edge=smoothstep(.921,.997,U.y+.041*(b-.5));
   col*=.81+.14*ring+.25*fleck+.205*relief;
   col+=edge*vec3(.415,.296,.183)*(.64+.45*fleck);
  }
 }else{
  // A broken column is still a perch. Darken the footprints of the
  // octopus and the instrument socket, leaving the outer rims exposed.
  float rest=length((L.xz-vec2(6.86,-6.6))/vec2(.36,.37));
  float pivot=length(L.xz-vec2(.34,-10.6));
  float contact=(1.-smoothstep(.58,1.14,rest))*smoothstep(2.29,2.423,L.y)
    +(1.-smoothstep(.39,.72,pivot))*smoothstep(.63,.82,L.y);
  col*=1.-.51*contact;
 }
 col=bounceLight(col,nn,rd)*ao*(1.-.31*passing)*(.72+.28*vis);
 col=mist(col,rd,d)+rays(rd,d)*.88;
 // Recessed lights in the enamel globe and gilded graduations.
 float globe=distance(L,vec3(.34,2.33,-10.6));
 float foot=length((L.xz-vec2(.34,-10.6))*vec2(.96,1.14));
 vec3 accent=vec3(.046,.132,.12)*exp(-.62*foot)*(.57+.74*top);
 if(metal){
  accent+=B*vec3(.83,.69,.46)*(.69+.52*fill);
  accent+=vec3(.94,.62,.26)*step(.5,U.y)*(1.-step(1.5,U.y));
  accent+=vec3(.15,1.,.94)*step(1.5,U.y)*(.78+.126*sin(t*.72));
  accent+=vec3(.15,.67,.53)*exp(-2.3*globe);
 }
`

// Long sand ripples refract the sunlight differently along their flanks.
// The bottom's contact field and the calibrated court projection soften
// the points where groups of rubble intersect the ripple field.
export const sandGLSL=`
 uniform sampler2D microReef;
 vec3 carbonate(vec2 uv){
  vec2 q=1.-abs(mod(uv,2.)-1.);
  return textureGrad(microReef,.015+.47*q,dFdx(uv)*.47,dFdy(uv)*.47).rgb;
 }
`
export const sandBody=`
 vec2 p=P.xz;
 float shade=beneathRuins(P);
 float passing=passingShade(P);
 float n1=fb(p*.67);
 float l=caustic(P,1.87)*(1.-.91*passing)*(1.-.86*shade);
 float ridge=p.x*15.3+p.y*6.25+n1*5.3+sin(p.x*3.21-p.y*2.81)+2.5*fb(p*1.61);
 float ripple=sin(ridge)+.34*sin(2.*ridge+.41);
 float oc=smoothstep(2.51,4.5,abs(radial(P)));
 vec3 lime=carbonate(p*.76+.022*n1);
 float shell=valueOf(lime);
 float patches=smoothstep(.45,.69,n1);
 vec3 clay=mix(vec3(.62,.76,.78),vec3(.39,.553,.54),patches);
 clay*=.36+.81*shell+.16*lime+.044*ripple;
 vec3 nn=microNormal(P,vec3(0.,1.,0.),.008*ripple+.006*shell);
 col=clay*(.58+.43*sat(dot(nn,sun))+.56*min(l,1.6))*vec3(.78,.98,1.11);
 col*=oc*(1.-.33*passing)*(1.-.52*shade)*(1.-bedContact(P));
 col=mix(mist(col,rd,d),water(rd),smoothstep(16.,36.,d))+rays(rd,d);
`

// Light on the two sides of a canyon shelf is quite different. Mineral
// layers follow world space across the overlapping blocks and buttresses.
export const canyonStone=`
  vec3 q=P*vec3(.81,1.02,.83);
  vec3 stone=surfaceScan(vec2(0.),q+.025*broad,norm);
  vec3 crust=surfaceScan(vec2(0.,1.),q*1.21+.014*moss,norm);
  float vein=valueOf(stone),pores=valueOf(crust);
  float drift=fb(vec2(.49*P.x+.77*P.z,P.y*.43)+broad*.45);
  float beds=sin(9.81*P.y+1.76*P.x-.63*P.z+4.2*drift+1.23*pores);
  float erosion=smoothstep(.66,1.,beds)*smoothstep(.29,.67,broad);
  float algae=smoothstep(.48,.77,.54*drift+.17*top+.37*moss);
  float lichen=smoothstep(.52,.715,.33*pits+.29*pores+.48*broad+.044*top);
  albedo=(.318+1.67*stone)*B*vec3(1.23,1.03,.91);
  albedo=mix(albedo,(.49+crust)*vec3(.332,.201,.184),.83*lichen);
  albedo=mix(albedo,stone*vec3(.387,.514,.277),algae*.71);
  albedo*=.831+.32*drift+.14*pits-.35*erosion;
  if(kind>.18)albedo*=.49;
  relief=.028*vein+.013*pores+.004*pits-.014*erosion;
`

export const crustLife=`
  float grain=n(uv*81.+2.26*pits);
  float shell=smoothstep(.62,.859,grain);
  albedo*=.74+.42*moss+.125*grain;
  relief=.0021*grain+.0028*shell;
  if(kind>2.05){
   cover=.625+.4*U.y;
   if(kind<2.17){
    float lip=smoothstep(.932,1.,U.y);
    albedo*=.912+.075*sin(61.*U.y+2.3*grain);
    albedo+=vec3(.291,.253,.167)*lip+.143*shell;
   }else if(kind<2.3){
    albedo*=vec3(1.09,1.043,.902)*(.802+.218*grain);
    albedo+=vec3(.079,.048,.021)*smoothstep(.86,.985,U.y);
   }else{
    float dots=smoothstep(.581,.734,n(uv*91.1+1.73*moss));
    albedo=mix(albedo,vec3(.816,.719,.527),.45*dots);
    relief+=.004*dots;
   }
  }
`
