import {Object3D,Matrix4} from 'three'
import {colony,portrait,wrap,pulse,ease} from './brook-kit.js'
import {form,socket} from './brook-form.js'
import {fisher as fisherForm,dipper as dipperForm} from './brook-forms.js'
import {eye,eyeLight} from './east-sculpt.js'
const {sin,PI}=Math
const dark=[.061,.047,.034]

// Time, x, y, z, pitch, yaw and wing extension. Each bird has its own
// clock so following a strike doesn't reset other animals or the rain.
const fisher=[
 [0,-1.62,2.711,-3,.13,-.19,0],[2.63,-1.62,2.711,-3,.12,-.19,0],
 [3.05,-1.6,2.702,-3,-.36,-.16,.1],[3.34,-1.316,2.55,-2.923,-.77,-.22,.68],
 [3.71,-.683,1.65,-2.78,-.96,-.17,.04],[3.91,-.492,1.419,-2.713,-.13,-.08,.04],
 [4.15,-.329,1.65,-2.697,.92,-.17,.84],[4.58,-.318,2.223,-2.801,.67,-1.9,1],
 [5.24,-1.233,2.746,-3,.24,-3.04,1],[5.68,-1.598,2.768,-3,.259,-1.6,.76],
 [6.02,-1.62,2.711,-3,.13,-.19,0],[23,-1.62,2.711,-3,.13,-.19,0]
]
const dipper=[
 [0,4.248,1.991,-4.59,.12,PI,0],[3.75,4.248,1.991,-4.59,.12,PI,0],
 [4.22,4.19,1.99,-4.546,-.41,PI+.36,.34],[4.63,3.882,1.65,-4.421,-.7,PI+.51,.72],
 [5.44,3.232,.927,-4.184,-.63,PI+.46,.51],[6.44,2.932,.764,-3.573,-.19,PI+.68,.13],
 [7.1,2.903,.762,-3.471,-.42,PI*1.68,.19],[7.63,3.081,.813,-3.562,.23,PI*2+.67,.39],
 [8.89,3.612,1.65,-4.355,.649,PI*2+.55,.73],[9.5,4.014,2.045,-4.43,.27,2*PI+.43,1],
 [9.98,4.238,2.058,-4.59,.15,PI*1.44,.88],[10.4,4.248,1.991,-4.59,.12,PI,0],
 [29,4.248,1.991,-4.59,.12,PI,0]
]
export function birdPose(t,o,isFisher){
 const keys=isFisher?fisher:dipper
 const a=wrap(t,keys.at(-1)[0])
 let i=0
 while(keys[i+1][0]<a)i++
 const left=keys[i],right=keys[i+1],before=keys[i-1]||left,after=keys[i+2]||right
 const span=right[0]-left[0],u=(a-left[0])/span
 function value(k){
  const d=right[k]-left[k]
  // Limit tangents at perches and changes of direction.
  const m=(left[k]-before[k])*d>0?span*(right[k]-before[k])/(right[0]-before[0]):0
  const n=(after[k]-right[k])*d>0?span*(after[k]-left[k])/(after[0]-left[0]):0
  const limit=v=>Math.sign(d)*Math.min(Math.abs(v),2*Math.abs(d))
  return left[k]+u*u*(3-2*u)*d+u*(1-u)*((1-u)*limit(m)-u*limit(n))
 }
 const rest=1-pulse(isFisher?2:3,isFisher?3:4,isFisher?6:10.4,isFisher?7:11,a)
 const nod=pulse(1.1,1.37,1.41,1.82,wrap(t,5.73))
 const shift=.23*sin(1.019*t)+.117*sin(2.06*t)
 o.position.set(value(1),value(2)+rest*(isFisher?-.009:-.004*nod),value(3))
 o.rotation.set(.024*sin(t*3.2),value(5)+rest*(shift+(isFisher?-.13:.28)),value(4)+rest*(.027*sin(t*2.7)-.134*nod),'YZX')
 return value(6)
}

function plumes(k,f,s,shape){
 form(k,shape.shoulder,8,s)
 form(k,shape.quills,4,s)
 // Flattened fan of rectrices, shorter and cocked in the dipper.
 for(let j=0;j<5;j++){
  const a=(j+.5)/5
  k.surface(6,4,(u,b)=>{
   const spread=Math.pow(Math.max(.0001,sin(PI*u)),.34)
   return k.V(-.239-u*((f?.259:.238)-.031*a*a),
    -.033+(f?-.063:.109)*u-.013*a*a+.006*spread*sin(b),
    s*(a*(.036+.042*u)+.013*spread*Math.cos(b)))
  },f?[.034,.246+.106*a,.341+.126*a]:[.145,.119,.118],7)
 }
}

function bird(k,f){
 const {sweep,line,oval}=k
 const feet=f?[.71,.216,.082]:[.197,.164,.146]
 const ex=f?.217:.241,ey=f?.191:.182
 const shape=f?fisherForm:dipperForm
 const flank=socket(shape.eye,ex,ey)
 const tip=f?.631:.462
 const point=f?.117:.129
 // Upper and lower mandibles pivot separately around the gape. The
 // catch fits between them as they close at the end of the dive.
 sweep([[.267,.175,0,.019,.046],[.308,.172,0,.022,.042],[.357,.166,0,.019,.031],
  [tip-.05,point+.009,0,.006,.011],[tip,point,0,.0004,.0004]],dark,2,12,3)
 sweep([[.268,.139,0,.01,.038],[.32,.139,0,.013,.036],[.362,.138,0,.013,.027],
  [tip-.052,point+.001,0,.004,.009],[tip-.004,point-.002,0,.0004,.0004]],dark,9,10,2)
 for(const s of [-1,1]){
  eye(k,s,ex,ey,flank,f?.024:.0195,f?[.045,.095,.101]:[.176,.12,.102],[.135,.083,.053],.94)
  oval(.318,.175,.039*s,.016,.004,.003,[.014,.013,.013],3,-.16,8,4)
  form(k,shape.shell,0,s)
  plumes(k,f,s,shape)
  line([[-.048,-.098,.058*s,1.49],[-.081,-.173,.071*s],[-.041,-.204,.075*s,.81],[.007,-.224,.075*s,.76]],.011,feet,5,8,3)
  for(let j=-1;j<2;j++){
   const x=j===0?.085:.069,z=.074*s+.025*j
   line([[.005,-.224,.075*s],[x*.62,-.222,z],[x,-.238,z+.004*j,.74],[x+.004,-.259,z+.005*j,.07]],.0065,feet,5,6,3)
  }
  line([[.006,-.225,.075*s],[-.03,-.229,.077*s,.73],[-.052,-.256,.078*s,.06]],.007,feet,5,6,3)
 }
 // Carry the catch crosswise in the bill through the turn.
 if(f){
  sweep([[.473,.137,-.198,.003],[.462,.133,-.143,.029,.022],[.46,.128,-.047,.038,.026],
   [.462,.128,.086,.017],[.46,.13,.126,.011],[.461,.131,.193,.035,.005]],[.781,.837,.749],6,10,2)
  oval(.481,.143,-.145,.005,.006,.007,dark,6,0,8,5)
 }else line([[.426,.135,-.072,.39],[.396,.134,-.011],[.411,.108,.048],[.424,.05,.082,.47]],.012,[.531,.316,.159],6,6,3)
}
const feathers=`
 wet=.038;
 float x=L.x,y=L.y,z=abs(L.z);
 float fuzz=.018*(mottling-.5)+.007*(dust-.5);
 float cheek=y-.23*x+fuzz;
 float soft=.003+fwidth(cheek);
 float lay=y-.37*x+z*.24-.4*x*x;
 float lint=sin(531.*lay+mottling*8.1+dust*2.31);
 float rows=49.*lay+1.01*mottling;
 float pin=fract(x*27.+.49*floor(rows));
 float scallop=pow(1.-abs(fract(rows-.49*pin*(1.-pin))-.5)*2.,7.);
 float grain=.847+.156*dust+.103*mottling+.045*lint+.08*scallop;
 float daylight=sat(dot(norm,normalize(vec3(-.26,.839,.57))));
 float rim=pow(sat(dot(shineDir,normalize(vec3(.31,.801,.53)))),9.);
 if(part==0.){
  if(fisher){
   float back=1.-smoothstep(.092-soft,.092+soft,x-.64*y+1.24*(z-.095)+fuzz);
   back*=smoothstep(-.045,.023,y-.234*x+fuzz);
   col=mix(vec3(.883,.423,.115),vec3(.019,.264,.34),back);
   col=mix(col,vec3(.973,.672,.346),.78*(1.-smoothstep(-.16,-.046,y+.076*x+fuzz)));
   col+=vec3(.018,.32,.495)*back*(1.-smoothstep(.018,.068,z+fuzz))*smoothstep(.02,.089,y-.47*x);
   float head=smoothstep(.076-soft,.076+soft,cheek);
   vec3 hood=mix(vec3(.021,.103,.132),vec3(.033,.274,.29),smoothstep(.14,.268,y));
   vec2 bars=vec2(x*52.-z*24.,(y-.18*x+.38*z)*51.)+.62*mottling;
   bars.x+=.46*floor(bars.y)+.21*mottling;
   float spot=length((fract(bars)-.5)*vec2(.81,1.3));
   hood+=vec3(.099,.409,.517)*(1.-smoothstep(.13,.38,spot+3.*fuzz))*smoothstep(.17,.219,y);
   hood*=.59+.41*smoothstep(.012,.034,abs(cheek-.142));
   float earCoverts=length(vec2((x-.115)/.118,(cheek-.112)/.033));
   float side=smoothstep(.06,.097,z)*smoothstep(.085,.113,y);
   hood=mix(hood,mix(vec3(.975,.929,.807),vec3(.843,.368,.081),smoothstep(.06-soft,.06+soft,x+.31*(y-.16)+fuzz)),
    side*(1.-smoothstep(.88,1.07,earCoverts+fuzz*13.)));
   col=mix(col,hood,head);
   float bib=x-.93*z-.32*y+fuzz;
   col=mix(col,vec3(.984,.944,.84),smoothstep(.138-soft,.138+soft,bib)*(1.-smoothstep(.089,.101,cheek))*smoothstep(-.023,.024,y+fuzz));
  }else{
   float breast=smoothstep(-.05,.226,x-.41*y);
   col=mix(vec3(.179,.143,.138),vec3(.296,.194,.141),breast);
   col=mix(col,vec3(.363,.234,.158),.66*smoothstep(.03,.203,x-y)*smoothstep(-.137,.017,y));
   col*=.65+.35*smoothstep(.014,.068,length(vec2(x-.241,y-.183)));
   col+=vec3(.073,.082,.104)*smoothstep(.061,.156,y-.24*x)*(.46+.54*scallop);
   col*=.81+.28*sat((y+.21)*4.)+.13*scallop;
   col+=vec3(.062,.045,.039)*smoothstep(.06,.145,y-.26*x);
  }
  float shadow=1.-smoothstep(.132,.181,length(vec2(x+.099,1.73*(y-.213*x))));
  col*=grain*(.82+.28*daylight-.32*shadow*smoothstep(.067,.129,z));
  col+=vec3(.117,.164,.181)*edgeLight*(.79+.41*lint);
  col*=.24+.76*B.x;
 }else if(part==4.||part==7.||part==8.){
  if(part!=7.){
   float cover=smoothstep(-.34,.03,x+.275*y+.021*(dust-.5));
   vec3 mantle=fisher?mix(vec3(.029,.151,.224),vec3(.043,.339,.403),cover)
                       :mix(vec3(.116,.101,.103),vec3(.226,.166,.137),cover);
   col=mantle*(.23+.84*B.x)*(.91+.13*scallop);
  }
  if(part==4.){
   float shaft=1.-smoothstep(.014,.091,abs(U.y));
   float barb=sin(371.*(x-.49*y)-14.*abs(U.y)+mottling*3.22+dust);
   float enamel=.21*smoothstep(.73,.99,U.y);
   col*=1.-.46*smoothstep(.456,.988,abs(U.y))+.37*shaft+.128*barb;
   col+=vec3(.17,.239,.237)*enamel;
   col+=fisher?vec3(.013,.089,.164)*sat(top+.53*edgeLight):vec3(.054,.061,.083)*top;
   if(fisher){
    vec2 flecks=fract(vec2(32.*x+11.*y,46.*(y-.351*x))+.34*mottling)-.5;
    col+=vec3(.154,.373,.402)*(1.-smoothstep(.089,.21,length(flecks)+.03*dust))*smoothstep(-.238,-.111,x);
   }
  }
  col*=grain+.241*edgeLight+.169*top;
  col+=vec3(.063,.094,.137)*(.245*daylight+.353*rim);
 }else if(part==2.||part==9.){
  wet=.29;
  col=part==2.?vec3(.053,.046,.048):fisher?vec3(.716,.224,.061):vec3(.133,.118,.107);
  col*=.59+.18*dust+.32*top;
  col+=vec3(.115,.132,.148)*smoothstep(.27,1.,top);
 }else if(part==6.&&fisher){
  float back=smoothstep(.117,.15,y+.005*mottling);
  col=mix(vec3(.853,.839,.703),vec3(.124,.239,.243),back);
  float bars=sin(145.*z+9.*mottling);
  col*=.746+.356*dust+.088*bars;
  col+=vec3(.19,.271,.293)*rim;
  if(z>.135&&L.z>0.)col=mix(col,vec3(.364,.273,.168),.6);
  if(B.r<.1)col=vec3(.023,.016,.013);
  wet=.84;
 }
 col*=.89+.278*daylight;
 col+=vec3(.092,.103,.126)*rim*(.47+.51*dust);
 ${eyeLight}
 if(part==21.){
  vec2 uv=(L.xy-(fisher?vec2(.217,.191):vec2(.241,.182)))/(fisher?.024:.0195);
  float reflection=length((uv-vec2(.223,.334))*vec2(1.,1.143));
  col+=vec3(1.,.958,.836)*(1.-smoothstep(.062,.207,reflection));
  col+=vec3(.076,.143,.167)*smoothstep(.035,.61,uv.y)*(1.-smoothstep(.461,.787,U.y));
  float blink=1.-smoothstep(.011,.073,abs(mod(age,5.67)-2.29));
  float closure=smoothstep(.84,.96,abs(uv.y)+blink);
  col=mix(col,fisher?vec3(.034,.131,.149):vec3(.203,.152,.109),closure*(1.-smoothstep(.84,1.29,U.y)));
 }
`
const flight=`
 if(part==4.||part==8.){
  float side=sign(p.z);
  float reach=smoothstep(-.068,.43,.078-p.x);
  float beat=brookTime*41.-.592*reach+.46*sin(brookTime*4.);
  float lift=flap*(1.16*sin(beat)+.137);
  float spread=side*flap*(1.04+.42*reach+.13*sin(beat+.9));
  vec3 joint=vec3(.078,.052,side*.104);
  p-=joint;
  // As the wrist unfolds, the outer primaries open into a fan.
  p.x*=1.+flap*(.36+.47*reach);
  p.y+=flap*reach*(p.y*.68+.084);
  p.z+=side*flap*reach*.061;
  norm.x/=1.+flap*(.36+.47*reach);
  mat2 sweep=mat2(cos(spread),-sin(spread),sin(spread),cos(spread));
  mat2 roll=mat2(cos(lift),side*sin(lift),-side*sin(lift),cos(lift));
  p.xz=sweep*p.xz;
  norm.xz=sweep*norm.xz;
  p.zy=roll*p.zy;
  norm.zy=roll*norm.zy;
  p+=joint;
 }else if(part==2.||part==9.||part==3.){
  float opening=caught*catchSize;
  float hinge=smoothstep(.27,.448,p.x);
  float room=fisher?.034:.011;
  p.y+=(part==9.?-1.:.81)*room*opening*hinge;
 }else if(part==7.){
  p.z*=1.+flap*.56;
  p.y+=.023*sin(6.*age)*smoothstep(.28,.49,-p.x);
 }else if(part==5.){
  float tuck=flap*(1.-smoothstep(-.226,-.115,p.y));
  p.y+=.103*tuck;
  p.x-=.226*tuck;
 }else if(part==6.){
  vec3 nearBill=mix(vec3(.308,.152,0.),p,catchSize);
  vec3 swimming=vec3(p.z,p.y-.13,.46-p.x);
  swimming.z+=.05*smoothstep(.02,.18,p.z)*sin(47.*brookTime);
  p=mix((preyFrame*vec4(swimming,1.)).xyz,nearBill,caught);
  norm=mix(mat3(preyFrame)*vec3(norm.z,norm.y,-norm.x),norm,caught);
 }
 if(part==0.||part==4.||part==8.){
  float breath=(.0046*sin(5.19*brookTime)+.0017*sin(8.17*brookTime))*(1.-flap);
  p.y-=breath*(1.-smoothstep(-.106,.069,p.y));
 }
 // A short glance from the perch. The beak and its catch turn together.
 float turn=glance*(part==6.?caught:smoothstep(.103,.228,p.y+.38*p.x));
 mat2 glanceYaw=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
 p.xz=vec2(.151,0.)+glanceYaw*(p.xz-vec2(.151,0.));
 norm.xz=glanceYaw*norm.xz;
`
export function brookBirds(context,targets){
 const clocks=[]
 for(const f of [true,false]){
  const id=f?'kingfisher':'dipper'
  const clock={offset:0,period:f?23:29,peak:f?4.24:7.69}
  const glance={value:0},flap={value:0},catchSize={value:0},caught={value:1},preyFrame={value:new Matrix4()}
  const prey=new Object3D()
  const info=colony(context,id,[f?.258:.267],k=>bird(k,f),(t,o)=>{
   flap.value=birdPose(t,o,f)
   const a=wrap(t,clock.period)
   glance.value=pulse(f?9:13,f?10:14,clock.period-1,clock.period,a)*.274*Math.tanh(3*sin(t*1.75)+sin(3.11*t))
   catchSize.value=f?1-ease(8.6,9,a):1-ease(12.4,12.67,a)
   // Join the world-space approach to the moving bill just at contact.
   // Fade in the next visitor to the pool before the clock loops.
   const time=a>clock.period-3?a-clock.period:a
   const hit=f?3.91:7.08
   caught.value=ease(hit-.104,hit,time)
   if(caught.value<1){
    catchSize.value=1
    prey.scale.setScalar(o.scale.x*ease(-3,-1.6,time))
    if(f)prey.position.set(-.38+.174*(hit-time),1.443+.021*sin(time*3.3),-2.708+.04*sin(time))
    else prey.position.set(2.929+.018*sin(3.2*time),.749+.022*sin(2.76*time),-3.393)
    prey.updateMatrix()
    o.updateMatrix()
    preyFrame.value.copy(o.matrix).invert().multiply(prey.matrix)
   }
  },'bool fisher='+f+';'+feathers,'bool fisher='+f+';'+flight,clock,{glance,flap,catchSize,caught,preyFrame})
  info.o.frustumCulled=false
  clocks.push(clock)
  const view=new Object3D()
  portrait(context,targets,info,f?[3.79,.376,.547]:[5.021,.354,.512],f?[-.982,2.109,-2.89]:[3.592,1.392,-4.11],{
   clock,still:f?[3.75,1.944,2.1]:[4.24,1.89,2.18],
   track(t,out){
    birdPose(t,view,f)
    return out.copy(view.position)
   }
  })
 }
 return clocks
}
