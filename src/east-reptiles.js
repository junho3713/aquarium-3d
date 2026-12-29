import {body,eye,eyeLight,crease,shade,ink} from './east-sculpt.js'
const {PI,sin,cos,abs,pow}=Math
const leather=[.307,.323,.226],ochre=[.548,.477,.313],bone=[.797,.757,.573]
function carapace(k){
 k.surface(42,80,(u,a)=>{
  const t=PI*u,r=sin(t),x=cos(a)*r,z=sin(a)*r
  const flange=1-.042*cos(8*a)*r**9
  const y=u<.5?.097*pow(cos(t),2.62):-.061*pow(abs(cos(t)),1.41)
  return k.V(x*.343-.075,.019+y+.012*x+.008*sin(7*a)*r**6,.262*z*(1+.105*x)*flange)
 },(x,y)=>y<.017+.028*x?[.798,.69,.501]:leather,3)
}

function turtle(k){
 carapace(k)
 const c=ochre
 const cheek=body(k,[
  [.117,.002,.051,.063,.056],[.216,.004,.04,.056,.045],[.295,.018,.036,.043,.04],
  [.353,.033,.044,.061,.048],[.387,.038,.047,.066,.047],[.42,.037,.042,.059,.04],
  [.446,.036,.031,.043,.034],[.462,.044,.022,.027,.027],[.474,.05,.015,.017,.017],
  [.506,.057,.013,.014,.012],[.514,.059,.012,.012,.011],[.516,.059,.001,.001,.001]
 ],c,0,5,40)
 k.sweep([[-.298,0,0,.053,.084],[-.413,-.008,0,.028,.043],[-.49,-.024,.008,.002]],c,0,12,6)
 for(const s of [-1,1]){
  eye(k,s,.415,.055,cheek,.00871,c,[.392,.283,.103],.81)
  const line=[[.368,.012,.05],[.395,.017,.74],[.421,.022,.93],[.449,.024,.87],[.464,.024,.13]]
  crease(k,s,cheek,line,.00161,shade(c,.229))
  crease(k,s,cheek,line.map(([x,y,w])=>[x,y-.006*w,w]),.0025,shade(c,1.02))
  k.oval(.514,.061,s*.0062,.0038,.003,.0044,ink,7)
  for(const hind of [false,true]){
   const x=hind?-.246:.159,d=hind?-1:1,tag=hind?2:1
   k.sweep([[x,-.008,s*.12,.043,.056],[x+.039*d,-.033,s*.188,.039,.049],
    [x+.084*d,-.064,s*.244,.031,.031],[x+.064*d,-.085,s*.28,.022,.038]],c,tag,16,5)
   const web=(u,v)=>{
    const w=(v-.5)*(1+u),t=.088+.012*cos(v*8*PI)
    return [x+d*(.066-.047*u+.079*w),-.08-.035*u+.009*w*w,s*(.264+u*t)]
   }
   k.add(k.grid(7,32,web),c,tag)
   for(let j=0;j<5;j++){
    const v=j/4,end=web(1,v)
    k.line([[...web(0,v),1.34],web(.59,v),[...end,.44]],.009,c,tag,7,3)
    if(j>1)k.line([end,[end[0]+.007*d,end[1]-.006,end[2]+s*.022,.05]],.0046,bone,tag)
   }
  }
 }
}

export const softshell={
 shape:turtle,
 motion:`
  if(part==1.||part==2.){
   int foot=4*gl_InstanceID+(part==2.?2:0)+(p.z>0.?1:0);
   float weight=smoothstep(.148,.326,abs(p.z));
   float turn=ankleTurn[foot]*weight;
   float c=cos(turn),s=sin(turn);
   mat2 sweep=mat2(c,s,-s,c);
   vec2 pivot=vec2(0.,shellPivot[gl_InstanceID]);
   p.xz=pivot+sweep*(p.xz-pivot);
   norm.xz=sweep*norm.xz;
   p.y+=weight*ankleHeight[foot];
  }else if(part!=3.&&p.x>.161){
   // Lift the whole head from the collar. The cornea, nostrils and
   // mouth follow the skull without borrowing the front foot's stroke.
   float head=smoothstep(.161,.344,p.x);
   float explore=smoothstep(.13,.97,sin(.64*age+.51*sin(.389*age)));
   float raise=(.089*cos(.791*age)-.259*explore)*head;
   float gaze=(.154*sin(.538*age)+shellGaze[gl_InstanceID])*head;
   mat2 lift=mat2(cos(raise),sin(raise),-sin(raise),cos(raise));
   mat2 turn=mat2(cos(gaze),sin(gaze),-sin(gaze),cos(gaze));
   p.x-=.194;
   p.x+=head*(.031*explore+.009*cos(.733*age));
   p.xy=lift*p.xy;
   p.xz=turn*p.xz;
   norm.xy=lift*norm.xy;
   norm.xz=turn*norm.xz;
   p.x+=.194;
  }
 `,
 skin:`
  if(part==3.){
   vec2 st=L.xz*vec2(1.,1.24);
   float r=length(st+vec2(.075,0.));
   float line=smoothstep(.284,.367,r);
   col*=.636+.28*mottling+.121*dust+.15*line+.287*tone;
   float spot=fb(49.*st+mottling*.71);
   col+=vec3(.16,.129,.072)*smoothstep(.59,.744,spot);
   col*=1.-.33*smoothstep(.703,.771,mottling);
   col+=vec3(.053,.048,.039)*smoothstep(.5,.65,tone);
  }else if(part<3.){
   col=mix(col,dermis,.593);
   col*=.667+.214*mottling+.128*dust+.307*tone;
   float stripe=L.y-.049-.284*(L.x-.414)+.003*mottling;
   col*=1.-.293*exp(-pow(abs(stripe)*135.,2.))*smoothstep(.25,.353,L.x);
   col+=vec3(.152,.114,.085)*exp(-pow(abs(stripe+.011)*154.,2.))*smoothstep(.22,.383,L.x);
   float throat=sin(265.*(L.x+.311*L.y+.007*mottling));
   if(part==0.&&L.x>.17&&L.x<.33)col*=1.+.067*throat;
   if(part==0.)col=mix(col,vec3(.717,.648,.469),.66*smoothstep(-.03,.036,-L.y));
  }
  ${eyeLight}
 `
}
