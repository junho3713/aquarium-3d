import {section} from './anatomy.js'
import {body,eye,eyeLight,shade,ink,channel} from './east-sculpt.js'
const {PI,sin,cos,sqrt,exp,abs}=Math
const ivory=[.935,.808,.586],red=[.702,.255,.077],russet=[.486,.178,.107]
function shell(k){
 // A growing logarithmic spiral. The spire leans away from the
 // aperture and the final whorl flares out into a rolled lip.
 const ring=(u,a)=>{
  const angle=6.48*PI*(u-1)-1.772,r=exp((u-1)*3.513)
  const bevel=.016*exp(-(((u-.994)/.004)**2))
  const ridge=.007*cos(339*u+sin(2*a))+.003*sin(33*a)+.021*Math.max(0,cos(113*u))**6*exp(-((cos(a)-.85)**2)*19)
  const d=r*(.191+(.172+ridge+bevel)*cos(a))
  const x=d*cos(angle),y=d*sin(angle),z=(r-.55)*.468+(.22+bevel)*r*sin(a)
  return k.V(-.045+.866*x+.125*y+.484*z,.339+.925*y-.231*z,.114+.5*x-.217*y-.839*z)
 }
 const g=k.surface(208,32,ring,[.741,.573,.37],9)
 channel(g,i=>i%209/208)
 // The shoulder fills the umbilicus, with a dark recessed aperture.
 k.sweep([[-.19,.226,-.03,.052],[-.078,.144,.006,.127],[.012,.129,.004,.109],[.12,.112,0,.054]],russet,0,18,5)
 k.add(k.grid(6,42,(u,v)=>{
  const p=ring(1,v*PI*2)
  return p.lerp(k.V(-.128,.211,-.023),u)
 }),[.201,.091,.055],10)
}
function joint(k,points,r,c,tag){
 const rows=points.map(([x,y,z,w])=>[x,y,z,r*w])
 k.sweep(rows,(x,y,z,i)=>shade(c,.82+.185*sin(i%((rows.length-1)*3+1)*.71)),tag,8,3)
}
function claw(k,s,big,fiddler){
 const tag=big?2:8,c=big?red:russet
 const z=s*(big?.246:.186)
 k.sweep([[.105,.064,s*.108,.032],[.164,.026,z,.037],
  [.213,.037,z*1.32,.041],[.269,big?.169:.069,z*1.16,big?.048:.03]],c,tag,10,4)
 if(big){
  // Broad manus with two opposed, toothed fingers.
  k.sweep([[.225,.17,z*1.12,.025,.027],[.298,.204,z*1.14,.105,.067],
   [.387,.225,z*1.12,.126,.081],[.446,.233,z*1.09,.084,.063],
   [.462,.252,z*1.08,.027,.023]],red,2,18,5)
  for(const upper of [false,true]){
   const jaw=upper?[[.39,.294,1],[.461,.323,.97],[.532,.315,.68],[.596,.284,.43],[.648,.232,.21],[.649,.218,.025]]:
    [[.367,.17,1],[.434,.16,.94],[.512,.167,.52],[.567,.178,.39],[.616,.2,.26],[.642,.22,.03]]
   k.sweep(jaw.map(([x,y,w])=>[x,y,z*(1.3-.48*x),w*.043,w*.035]),ivory,2,12,4)
   for(let i=0;i<9;i++){
    const [x,y,w]=section(jaw,.252+.063*i),dy=upper?-1:1
    k.line([[x,y+dy*.034*w,z*(1.3-.48*x)],[x+.002,y+dy*.062*w,z*(1.3-.48*x),.06]],.012*w,ivory,2)
   }
  }
  for(let j=0;j<18;j++){
   const h=j*2.4,r=.065*sqrt((j+.5)/18)
   k.oval(.37+r*cos(h),.229+r*sin(h),z*1.11+.076-r*r*2.34,.006,.006,.005,[.976,.58,.206],2,0,6,4)
  }
 }else{
  const r=fiddler?.036:s>0?.072:.049
  k.sweep([[.219,.069,z*1.17,.02],[.279,.084,z*1.16,r],[.339,.091,z*1.124,r*.81],
   [.372,.093,z*1.092,r*.27]],c,tag,12,3)
  for(const d of [-1,1])k.sweep([[.326,.09+d*r*.53,z*1.115,r*.39],
   [.379,.085+d*r*.61,z,r*.29],[.421,.077+d*r*.34,z*.904,r*.17],
   [.436,.077+d*r*.12,z*.857,.001]],ivory,tag,8,3)
 }
}

function crab(k,fiddler){
 if(!fiddler)shell(k)
 const c=fiddler?[.373,.113,.063]:[.64,.312,.124]
 const width=fiddler?.228:.141
 body(k,[[-.186,.103,.005,.033],[-.151,.112,.046,width*.649],[-.069,.123,.079,width*.832],
  [.024,.117,.087,width*.977],[.111,.128,.069,width],[.166,.132,.043,width*.892],[.183,.131,.006,width*.61]],c,0,4,24,
  (p,a)=>{p.z*=1+.11*sin(2*a)**2;return p})
 for(const s of [-1,1]){
  // Exposed walking legs carry the animal, folded pairs grip the shell.
  for(let j=0;j<(fiddler?4:2);j++){
   const x=(fiddler?.121:.103)-j*(fiddler?.087:.169)
   const dx=(fiddler?.117:.176)-j*(fiddler?.109:.284)
   const z=s*((fiddler?.463:.391)-.014*abs(j-1.5))
   const part=3+j,base=[x,.093,s*width*.68],knee=[x+dx*.49,.148+.034*sin(j*1.66),z*.69]
   const wrist=[x+dx*.769,.078,z*.91],toe=[x+dx,-.071,z*1.113]
   joint(k,[[...base,.54],[x+dx*.35,.147,z*.55,1],[...knee,.79]],.037,c,part)
   joint(k,[[...knee,.95],[(knee[0]+wrist[0])*.5,.122,z*.828,1],[...wrist,.74]],.027,russet,part)
   joint(k,[[...wrist,.96],[x+dx*.94,.009,z*1.041,.69],[...toe,.04]],.023,c,part)
   k.oval(...knee,.026,.023,.026,shade(c,1.38),part,0,8,6)
   k.oval(...wrist,.018,.018,.018,ochreJoint,part,0,8,6)
  }
  claw(k,s,fiddler&&s===1,fiddler)
  const w=s*(fiddler?.104:.074),h=fiddler?.332:.267
  k.sweep([[.124,.148,w*.6,.021],[.158,.182,w*.72,.017],[.206,h-.021,w,.019]],ochreJoint,1,10,4)
  k.oval(.21,h,w,.021,.031,.02,[.095,.073,.043],1,-.29,16,10)
  k.oval(.214,h+.01,w+.004*s,.019,.022,.018,ink,1,-.29)
  for(let j=0;j<3;j++){
   k.line([[.164,.141,w*.57],[.206,.157-.02*j,w*.394],[.244,.14-.019*j,.018*s,.22]],.009,ochreJoint,1)
  }
  if(!fiddler){
   k.line([[.143,.16,.053*s],[.232,.197,.071*s],[.344,.257,.178*s,.6],
    [.461,.269,.304*s,.39],[.525,.241,.41*s,.06]],.0049,ivory,11,5,3)
   k.line([[.143,.157,.034*s],[.257,.209,.041*s],[.324,.264,.047*s,.23]],.004,ivory,11)
  }
 }
}
const ochreJoint=[.769,.476,.223]
export function crustacean(fiddler){
 return {
  shape:k=>crab(k,fiddler),
  motion:`
   if(part==2.){
    float w=.17+.36*sin(age*3.26);
    mat2 turn=mat2(cos(w),sin(w),-sin(w),cos(w));
    p.xy=vec2(.177,.044)+turn*(p.xy-vec2(.177,.044));
    norm.xy=turn*norm.xy;
   }
   if(part>=3.&&part<=6.){
    float phase=age*10.33+part*3.14159+sign(p.z)*1.57;
    float leg=1.-smoothstep(-.07,.104,p.y);
    p.y+=.039*max(.0,sin(phase))*leg;
    p.z+=.027*cos(phase)*leg;
   }
   if(part==11.)p.y+=.062*sin(3.52*age+7.*p.x)*smoothstep(.158,.533,p.x);
  `,
  skin:`
   if(part==9.){
    float band=sin(166.*U.y+2.1*mottling);
    float lacquer=smoothstep(.573,.735,fb(vec2(44.*U.y,61.*(L.x-L.y))));
    col*=.764+.34*mottling+.191*dust+.177*band-.398*lacquer;
    col+=.22*smoothstep(.981,.999,U.y);
   }else{
    col*=.757+.328*mottling+.191*dust;
    if(part==0.)col*=.59+.44*smoothstep(.1,.203,L.y);
    if(part==1.)wet=.37;
    else wet=.215;
    if(part<9.)col*=.83+.232*dust+.169*smoothstep(.43,.74,mottling);
   }
  `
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
   vec2 q=L.xz*13.5;
   vec2 cell=floor(q);
   vec2 offset=vec2(n(cell+6.31),n(cell-5.71))*.43+.285;
   float r=length(fract(q)-offset);
   float rad=.086+.131*n(cell+9.17);
   float aa=max(.021,fwidth(r));
   vec3 spots=mix(vec3(.035,.711,.969),vec3(.013,.176,.311),smoothstep(rad*.79-aa,rad*.79+aa,r));
   col*=.78+.279*mottling+.184*dust;
   col=mix(col,spots,(1.-smoothstep(rad-aa,rad+aa,r))*smoothstep(.17,.46,n(cell+4.6)));
   col=mix(vec3(.904,.86,.755),col,smoothstep(-.02,.239,U.y));
  }else if(part==2.){
   col=mix(col,vec3(.063,.551,.729),smoothstep(.43,.59,U.y)*(1.-smoothstep(.81,.95,U.y)));
  }
  ${eyeLight}
 `
}
