import {section} from './anatomy.js'
import {body,eye,eyeLight,shade,ink,channel} from './east-sculpt.js'
const {PI,sin,cos,sqrt,exp,abs,max}=Math
const ivory=[.959,.868,.703],clay=[.733,.309,.095],rust=[.448,.212,.106]
const olive=[.319,.239,.129],ochre=[.719,.49,.259],pearl=[.846,.76,.573]

// UV.y identifies the rigid section within a limb. Keep the existing
// UV.x material IDs so all legs and the two claws still share one draw.
function plate(k,rows,c,tag,bone=0,sides=8,steps=2){
 const g=k.sweep(rows,c,tag,sides,steps)
 channel(g,()=>bone)
 return g
}
// Sample actual vertices of the swept palm. An ellipsoid approximation
// can leave the largest tubercles visibly suspended above the armour.
function bumps(k,palm,tag,stride,s,rows){
 const p=palm.attributes.position
 for(const [a,i,r] of rows){
  const j=(s>0?a:14-a)*stride+i
  const g=k.oval(p.getX(j),p.getY(j),p.getZ(j),r,.83*r,r,ochre,tag,0,5,3)
  channel(g,()=>.5)
 }
}

function shell(k){
 // A low turban spire leaning back over the abdomen. Space rings closer
 // together on the broad last whorl. The outermost few roll back over
 // the aperture, leaving the pale polished underside visible.
 const n=174,m=30
 const ring=(u,a)=>{
  const turn=1.56*u/(.56+u)
  const angle=6.32*PI*(turn-1)-1.723,r=exp((turn-1)*3.84)
  const flare=exp(-(((1-turn)/.031)**2))
  const lip=.012*exp(-(((turn-.996)/.0046)**2))
  const rib=.007*cos(22*a+.27*sin(3*angle))+.0028*sin(39*a+angle)
  const crown=.014*max(0,cos(13*angle))**4*exp(-11*(cos(a)-.91)**2)
  const band=(rib+crown)*(1-.94*flare)+lip
  const d=r*(.201-.022*flare+(.177-.033*flare+band)*cos(a))
  const x=d*cos(angle),y=d*sin(angle),z=(r-.55)*.428+(.217-.056*flare+band)*r*sin(a)
  // Tilt about the aperture. The lower part of the last whorl comes
  // to rest on the sand behind the front walking legs.
  const dx=-.132+.112*flare+.866*x+.125*y+.484*z
  const dy=.218+.942*y-.231*z
  const height=.128+.3746*dx+.9272*dy
  return k.V(.035+.9272*dx-.3746*dy,-.05+1.17*height,.101+.5*x-.217*y-.839*z)
 }
 const g=k.surface(n,m,ring,(x,y,z,i)=>{
  const a=2*PI*Math.floor(i/(n+1))/m,u=i%(n+1)/n
  const wear=.5+.5*cos(22*a+1.7*u)
  return [wear,.5+.5*sin(a),.5+.5*cos(a)]
 },9)
 channel(g,i=>i%(n+1)/n)
 k.sweep([[-.164,.227,-.036,.042],[-.072,.146,.006,.092],[.012,.134,.004,.106],[.12,.105,0,.057]],rust,0,14,4)
 // Stop short of a collapsed pole inside the shoulder. A row of
 // zero-area triangles there would produce undefined normals.
 const lip=k.surface(8,m,(u,a)=>{
  const p=ring(1,a)
  p.lerp(k.V(-.122,.173,-.012),.96*u)
  p.x+=.014*sin(PI*u)*exp(-u*4)
  return p
 },pearl,10)
 channel(lip,i=>i%9/8)
}

// The large chela crosses the front of the carapace. The outer face
// of the manus bears rows of granules, with opposed teeth only on the
// cutting edges. Palm and fixed finger rotate together about the wrist.
function major(k){
 plate(k,[[.103,.076,.144,.031],[.137,.061,.241,.054],[.15,.049,.326,.042],
  [.212,.078,.349,.043],[.268,.117,.319,.037]],rust,2,0,10,3)
 const palm=plate(k,[[.246,.116,.359,.012,.016],[.275,.135,.328,.076,.047],
  [.302,.161,.265,.123,.063],[.322,.165,.198,.109,.059],
  [.334,.159,.153,.083,.039],[.348,.169,.111,.029,.011]],
  (x,y,z)=>shade(clay,.84+.7*y+.24*(.26-z)),2,.5,16,4)
 for(const moving of [false,true]){
  const bone=moving?1:.5
  const jaw=moving?[[.32,.221,.219,.047],[.341,.251,.147,.048],[.361,.252,.056,.033],
   [.374,.232,-.039,.026],[.378,.195,-.119,.019],[.372,.166,-.166,.009],[.366,.134,-.185,.001]]:
   [[.311,.094,.245,.049],[.333,.09,.166,.046],[.353,.085,.073,.028],
    [.368,.086,-.015,.023],[.371,.093,-.097,.016],[.368,.104,-.154,.009],[.362,.119,-.183,.001]]
  plate(k,jaw,(x,y,z)=>shade(ivory,.963-.35*max(0,z)),2,bone,10,3)
  for(let i=0;i<8;i++){
   const [x,y,z,r]=section(jaw,.268+.068*i),d=moving?-1:1
   const w=r*(i===2||i===5?.774:.44)
   plate(k,[[x,y+d*r*.68,z,.79*w],[x,y+d*(r+.72*w),z-.006,.001]],pearl,2,bone,5,1)
  }
 }
 bumps(k,palm,2,21,1,[
  [2,6,.004],[2,8,.006],[2,10,.005],[2,12,.004],[2,14,.003],
  [3,5,.005],[3,7,.006],[3,9,.007],[3,11,.006],[3,13,.004],
  [4,6,.004],[4,8,.005],[4,10,.006],[4,12,.005],[4,14,.004],
  [5,7,.004],[5,9,.005],[5,11,.004],[5,13,.004]
 ])
}

// Feeding claw. The thumb and finger meet just above the silt, then
// the elbow folds toward the mouth before the next pick.
function minor(k){
 plate(k,[[.117,.093,-.124,.018],[.141,.073,-.188,.028],[.211,.057,-.24,.019]],rust,8,0,8,3)
 plate(k,[[.207,.059,-.242,.018],[.254,.05,-.218,.022],[.297,.027,-.169,.016]],ochre,8,.5,8,3)
 plate(k,[[.286,.028,-.179,.01],[.308,.018,-.158,.026],[.318,-.006,-.136,.022],[.32,-.013,-.123,.009]],clay,8,.5,10,2)
 for(const d of [-1,1]){
  plate(k,[[.319+d*.012,-.002,-.14,.011],[.33+d*.014,-.029,-.12,.009],
   [.329+d*.009,-.049,-.104,.006],[.328+d*.002,-.06,-.084,.002]],ivory,8,d>0?1:.5,7,2)
 }
 const grain=k.oval(.328,-.06,-.084,.007,.005,.008,[.179,.106,.056],8,.34,7,4)
 channel(grain,()=>.375)
}

function hermitClaw(k,s){
 const r=s>0?.068:.046
 plate(k,[[.092,.092,.073*s,.022],[.154,.062,.175*s,.043],[.221,.089,.224*s,.03],
  [.261,.09,.201*s,.041],[.302,.081,.187*s,.03]],rust,8,0,10,3)
 const palm=plate(k,[[.276,.088,.189*s,.021],[.311,.074,.178*s,r*.88],[.361,.066,.16*s,r],
  [.408,.049,.153*s,r*.64],[.413,.043,.14*s,r*.31]],olive,8,.5,14,3)
 for(const d of [-1,1]){
  plate(k,[[.365,.063+r*.36*d,.166*s,.42*r],[.412,.049+r*.49*d,.149*s,.36*r],
   [.453,.032+r*.39*d,.125*s,.24*r],[.476,.019+r*.213*d,.107*s,.15*r],
   [.486,.017+r*.087*d,.104*s,.001]],(x,y,z)=>x>.459?ink:pearl,8,d>0?1:.5,9,3)
 }
 bumps(k,palm,8,13,s,[
  [1,3,.003],[1,5,.004],[1,7,.004],[1,9,.003],
  [2,4,.005],[2,6,.005],[2,8,.004],
  [3,3,.004],[3,5,.006],[3,7,.005],[3,9,.004],
  [4,4,.005],[4,6,.005],[4,8,.005]
 ])
}

function walkingLeg(k,fiddler,s,j){
 const x=(fiddler?.121:.103)-j*(fiddler?.087:.169)
 const dx=(fiddler?.117:.176)-j*(fiddler?.109:.284)
 const z=s*((fiddler?.463:.391)-.014*abs(j-1.5))
 const part=3+j,side=fiddler?.154:.096
 const knee=[x+dx*.49,.148+.034*sin(j*1.66),z*.69]
 const wrist=[x+dx*.769,.078,z*.91]
 // Bury just the pointed tip in the local relief. The folded feet
 // clear the grains again on the return stroke.
 const toe=[x+dx,fiddler?-.083:-.069,z*1.113]
 const c=fiddler?rust:olive
 // A flat merus, faceted carpus and tapered propodus replace the
 // spherical hinges. Overlap the end plates at the flexion axes.
 plate(k,[[x,.093,s*side,.019],[x+dx*.27,knee[1]-.019,z*.522,.036,.024],
  [x+dx*.426,knee[1],z*.623,.033,.022],[...knee,.021]],c,part,0,8,2)
 plate(k,[[...knee,.022],[knee[0]+dx*.079,knee[1]-.011,z*.763,.026],
  [wrist[0]-.054*dx,.103,z*.857,.021],[...wrist,.017]],(x,y)=>shade(ochre,.61+.23*sin(106*y)),part,.5,8,2)
 plate(k,[[...wrist,.018],[x+dx*.854,.058,z*.965,.021],
  [x+dx*.929,.012,z*1.032,.014],[x+dx*.959,-.006,z*1.062,.01],
  [x+dx*.99,toe[1]+.025,z*1.104,.006],[...toe,.001]],
  (x,y)=>y<-.039?ink:y<.011&&!fiddler?[.167,.52,.707]:c,part,1,7,2)
}

function feelers(k,s){
 const copper=[.797,.235,.075]
 // The long red antenna and the shorter forked antennule have
 // separate sockets. Only the flagellum sweeps beyond the joint.
 plate(k,[[.146,.152,.068*s,.009],[.2,.182,.101*s,.009],[.227,.198,.116*s,.006]],
  ochre,11,0,6,2)
 plate(k,[[.224,.197,.115*s,.005],[.294,.237,.167*s,.0046],[.433,.286,.256*s,.0033],
  [.53,.294,.313*s,.0024],[.623,.281,.365*s,.0005]],copper,11,.5,5,3)
 plate(k,[[.151,.168,.022*s,.007],[.227,.201,.034*s,.005],[.298,.244,.042*s,.004]],
  ochre,11,1,5,3)
 for(const d of [-1,1]){
  plate(k,[[.295,.243,.041*s,.0031],[.339,.268+d*.008,.051*s,.0026],
   [.382,.283+d*.015,.059*s,.0005]],copper,11,1,5,2)
 }
}
function crab(k,fiddler){
 if(!fiddler)shell(k)
 const c=fiddler?[.36,.207,.123]:[.465,.322,.161],width=fiddler?.228:.141
 // A trapezoidal shield with broad orbital margins and paired shallow
 // depressions behind the gastric region. Flatten the folded underside.
 body(k,[[-.182,.104,.009,width*.34],[-.152,.11,.053,width*.684],[-.071,.122,.076,width*.863],
  [.019,.116,.089,width*.951],[.107,.131,.083,width],[.152,.132,.061,width*.989],
  [.179,.129,.032,width*.831],[.182,.13,.002,width*.637]],c,0,3,24,
  (p,a)=>{
   const q=sin(a)
   p.z*=1+.153*sin(2*a)**2
   if(q>0)p.y+=.024*sin(2*a)**2-.012*exp(-839*(p.x+.026)**2-806*(abs(p.z)-.072)**2)
   return p
  })
 for(const s of [-1,1]){
  for(let j=0;j<(fiddler?4:2);j++)walkingLeg(k,fiddler,s,j)
  if(fiddler){if(s>0)major(k);else minor(k)}
  else{hermitClaw(k,s);feelers(k,s)}
  const w=s*(fiddler?.108:.077),h=fiddler?.326:.237
  // Slender, banded ocular peduncles with small dark compound eyes.
  plate(k,[[.132,.155,w*.54,.014],[.162,.179,w*.67,.018],[.186,h-.043,w*.93,.012],
   [.203,h-.021,w,.014],[.209,h-.012,w,.013]],
   (x,y,z)=>shade(ochre,.74+.156*cos(154*y+s)+.34*(y>h-.036?1:0)),1,0,9,3)
  plate(k,[[.196,h-.023,w,.007],[.204,h-.015,w,.015],[.21,h-.004,w,.017],
   [.215,h+.009,w,.015],[.218,h+.019,w,.006],[.219,h+.02,w,.0005]],
   (x,y,z)=>y<h-.016?ochre:y<h-.011?olive:[.044,.045,.037],12,0,11,2)
  // Hard orbital edge, low ridges on the branchial plates, and a
  // closely folded fan of mouthparts below the rostrum.
  k.line([[.166,.163,s*.014,.29],[.174,.183,s*.084],[.151,.173,s*width*.874,.07]],
   .009,shade(c,1.42),1,7,3)
  k.line([[.144,.165,s*width*.95,.9],[.04,.16,s*width*.979],[-.091,.151,s*width*.793,.06]],
   .005,shade(c,1.37),1,5,3)
  for(let j=0;j<3;j++){
   plate(k,[[.161,.143,w*.58,.011],[.194,.142-.014*j,w*.384,.009],
    [.214,.131-.015*j,.014*s,.003]],j?ochre:rust,1,1,6,2)
  }
 }
}

// Rotate both the rest normal and its vertex around the same pivot.
// Apply the child joint first, then carry it with the parent segment.
function hinge(axes,pivot,angle){
 return `{
   float turn=${angle};
   mat2 arc=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
   vec2 root=vec2(${pivot});
   p.${axes}=root+arc*(p.${axes}-root);
   norm.${axes}=arc*norm.${axes};
  }`
}
const display=`
 if(part==2.){
  float phase=mod(age+.082*sin(1.57*age),6.91+.117*individual);
  float signal=smoothstep(.33,1.07,phase)-smoothstep(1.28,2.214,phase);
  signal+=.766*(smoothstep(2.36,2.93,phase)-smoothstep(3.06,3.73,phase));
  if(U.y>.75)${hinge('yz','.215,.195','.047*sin(age*4.31)+.118*signal')}
  if(U.y>.25)${hinge('yz','.117,.319','-.058+.628*signal')}
  ${hinge('xy','.103,.076','.199*signal+.014*sin(3.42*age)')}
 }else if(part==8.){
  float phase=mod(age+.119*sin(age*1.759),2.52+.06*individual);
  float carry=smoothstep(.39,.96,phase)-smoothstep(1.23,1.91,phase);
  if(U.y>.32&&U.y<.4){
   float silt=smoothstep(.219,.35,phase)-smoothstep(.99,1.137,phase);
   p=mix(vec3(.328,-.06,-.084),p,silt);
  }
  if(U.y>.75){
   float grasp=smoothstep(.06,.348,phase)-smoothstep(1.038,1.406,phase);
   ${hinge('xy','.317,.001','.269*(1.-grasp)')}
  }
  if(U.y>.25){
   ${hinge('xz','.211,-.24','.62*carry')}
   ${hinge('yz','.057,-.24','-.71*carry')}
  }
  ${hinge('xy','.117,.093','.16*carry')}
 }`

const forage=`
 if(part==8.){
  float side=sign(p.z);
  float phase=mod(age+.81*side+.138*sin(1.88*age),3.32);
  float pick=smoothstep(.39,1.06,phase)-smoothstep(1.173,2.13,phase);
  if(U.y>.75)${hinge('xy','.368,.066','.18*(1.-pick)')}
  if(U.y>.25)${hinge('xy','.291,.089','-.17*pick')}
  ${hinge('xy','.104,.092','-.014+.024*sin(1.98*age+side)')}
 }else if(part==11.){
  float side=sign(p.z);
  if(U.y>.75){
   ${hinge('xy','.153,.17','.147*sin(5.74*age+1.51*side)')}
  }else if(U.y>.25){
   float probe=.163*sin(age*2.396+side)+.116*sin(age*3.14+1.214*side);
   ${hinge('xz','.225,.116*side','side*probe')}
   ${hinge('xy','.225,.197','.131*sin(age*3.52+.62*side)-.19*probe')}
  }
 }`
const footwork=fiddler=>`
 if(part>=3.&&part<=6.&&U.y>.25){
  float side=sign(p.z),joint=part-3.;
  float phase=age*${fiddler?'6.41':'5.52'}+joint*3.14159+side*1.571;
  float stepUp=max(0.,sin(phase+.51*sin(.63*age)));
  stepUp*=stepUp*(.68+.32*sin(1.314*age+individual));
  float span=side*(${fiddler?'.463':'.391'}-.014*abs(joint-1.5));
  if(U.y>.75)${hinge('yz','.078,.91*span','-.206*side*stepUp')}
  ${hinge('yz','.148+.034*sin(1.66*joint),.69*span','-.109*side*stepUp')}
 }else if(part==1.||part==12.){
  if(part==1.&&U.y>.75&&p.x>.16&&abs(p.z)<.072){
   p.y+=.004*sin(age*12.42+21.*p.y);
  }else if(p.y>.176){
   p.z+=.008*sin(1.697*age+sign(p.z)*.726)*smoothstep(.18,.251,p.y);
  }
 }`

const whorls=`
 if(part==9.){
  // A dark, worn turban shell. Keep growth stripes tied to the spiral,
  // fading them into a continuous tone when the shell is only a few pixels.
  float ageLine=1.56*U.y/(.56+U.y);
  float phase=ageLine*339.+2.43*mottling+1.87*B.y;
  float grain=(1.-smoothstep(.85,3.39,fwidth(phase)))*sin(phase);
  float lime=smoothstep(.631,.823,mottling+.143*dust);
  float worn=smoothstep(.722,.958,B.x)*(.219+.54*lime);
  col=mix(vec3(.122,.087,.073),vec3(.358,.291,.216),.171+.65*mottling+.124*grain);
  col*=.813+.22*dust+.133*grain;
  col=mix(col,vec3(.537,.549,.362),worn*.64);
  col+=vec3(.155,.108,.064)*(1.-smoothstep(.016,.179,U.y));
  col=mix(col,vec3(.799,.671,.491),smoothstep(.978,.999,U.y));
  wet=.289+.343*B.x;
 }else if(part==10.){
  col*=.184+.816*(1.-smoothstep(.012,.614,U.y));
  wet=.673;
 }else if(part==11.){
  col*=.934+.28*dust;
  wet=.236;
 }else `
const unarmoured=`
 if(part==12.){
  col*=.749+.446*dust;
  wet=.113;
  col+=vec3(.19,.136,.067)*smoothstep(.67,.988,shineDir.y);
 }else if(part==1.){
  col*=.678+.184*tone+.234*dust;
  wet=.267;
 }else{
  float bone=smoothstep(.459,.646,B.b);
  col=mix(B,B*(.49+1.13*dermis),.43-.32*bone);
  col*=.697+.173*dust+.148*mottling+.117*tone;
  if(part==0.){
   float crest=abs(L.x-.036-.44*abs(L.z));
   col*=.736+.304*smoothstep(.069,.198,L.y)-.183*exp(-94.*crest);
   col+=vec3(.29,.273,.199)*smoothstep(.681,.808,mottling+.134*dust);
  }
  wet=.347;
 `
export function crustacean(fiddler){
 return {
  shape:k=>crab(k,fiddler),
  motion:(fiddler?display:forage)+footwork(fiddler),
  skin:(fiddler?'':whorls)+unarmoured+(fiddler?`
   if(part==2.){
    vec3 burnt=mix(vec3(.721,.184,.052),vec3(.978,.576,.212),smoothstep(.031,.295,L.y));
    burnt*=.736+.171*dust+.163*tone+.194*mottling;
    col=mix(burnt,col,.104+.896*bone);
    col+=vec3(.111,.09,.052)*smoothstep(.592,.848,mottling+.174*dust);
    wet=.478;
   }else if(part>=3.&&part<=6.){
    col*=.829+.178*cos(86.*abs(L.z)+7.13*L.x);
   }
  }`:`
   if(part>=3.&&part<=4.){
    float band=smoothstep(-.042,-.031,L.y)*(1.-smoothstep(.012,.021,L.y))*step(.75,U.y);
    col=mix(col,vec3(.116,.541,.738)*(.79+.25*dust+.137*mottling),band);
   }else if(part==8.){
    col+=vec3(.191,.147,.078)*smoothstep(.646,.843,mottling+.168*dust);
   }
  }`)
 }
}

const sand=[.656,.576,.328]
function stingray(k){
 // Continuous dorsal and ventral surfaces taper into one thin margin.
 const g=k.surface(42,88,(u,a)=>{
  const r=sin(PI*u),q=cos(a),z=.493*r*sin(a)*(1+.021*cos(4*a))
  const x=.374*r*q+.046-.089*abs(z)-.044*r**4*(1-q*q)
  const h=cos(PI*u)
  const y=.011+(.022*h+.043*h**3)*exp(-13*z*z)+.008*h+.009*r**4*sin(3*a+1.6)
  return k.V(x,y,z)
 },sand,0)
 channel(g,i=>cos(PI*(i%43)/42))
 for(const s of [-1,1]){
  k.oval(.244,.065,.069*s,.046,.022,.022,sand,1,-.083,20,14)
  const side=(x,y)=>.069+.022*sqrt(Math.max(0,1-((x-.244)/.046)**2-((y-.065)/.022)**2))
  eye(k,s,.249,.071,side,.0103,sand,[.722,.519,.182],.69)
  k.oval(.185,.07,.075*s,.024,.006,.016,shade(sand,.63),1,.061)
  k.oval(.185,.074,.075*s,.018,.004,.01,ink,7,.061)
  for(let j=0;j<5;j++){
   const x=.201-.043*j
   k.line([[x,-.048,s*.052,.1],[x-.008,-.05,s*.084],[x-.006,-.042,s*.123,.1]],.0024,shade(sand,.71),7)
  }
  k.line([[.258,-.039,s*.044,.02],[.272,-.04,s*.027],[.276,-.04,0,.61]],.004,ink,7)
 }
 body(k,[[-1.147,-.058,.001,.001],[-1.083,-.046,.005,.005],[-.841,-.027,.008,.01],
  [-.646,-.009,.01,.013],[-.512,.006,.012,.016],[-.38,.01,.022,.024],
  [-.277,.018,.037,.054],[-.193,.021,.029,.094],[-.126,.023,.016,.026]],sand,2,6,20)
 k.line([[-.538,.011,0],[-.608,.025,0,.71],[-.692,.027,0,.05]],.007,ivory,7)
}

export const ray={
 shape:stingray,
 motion:`
  float w=abs(p.z),edge=smoothstep(.08,.535,w),a=3.31*age+6.32*p.x-3.1*w;
  p.y+=.145*edge*sin(a);
  norm.x-=.916*norm.y*edge*cos(a);
  float q=clamp((w-.08)/.455,0.,1.);
  norm.z-=norm.y*sign(p.z)*(1.912*q*(1.-q)*sin(a)-.449*edge*cos(a));
  p.z+=.131*smoothstep(.29,1.18,-p.x)*sin(1.7*age+p.x*3.);
 `,
 skin:`
  if(part==0.){
   float spots=smoothstep(.04,.38,dermis.b-dermis.r);
   col=dermis*vec3(.883,.928,.851);
   col+=vec3(.027,.111,.039)*spots;
   col*=.827+.27*mottling+.104*dust;
   col=mix(vec3(.904,.86,.755),col,smoothstep(-.02,.239,U.y));
  }else if(part==2.){
   col=mix(col,vec3(.063,.551,.729),smoothstep(.43,.59,U.y)*(1.-smoothstep(.81,.95,U.y)));
  }
  ${eyeLight}
 `
}
