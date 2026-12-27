import {Object3D,Matrix4} from 'three'
import {colony,portrait,wrap,pulse,ease} from './brook-kit.js'
import {trunk,bell} from './east-form.js'
import {eye,eyeLight,channel} from './east-sculpt.js'
const {sin,PI}=Math
const dark=[.061,.047,.034],teal=[.018,.386,.476]
const umber=[.327,.193,.117]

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
 o.position.set(value(1),value(2)+(isFisher?.002:.009)*sin(4.1*t)*rest,value(3))
 o.rotation.set(.05*sin(t*3.2),value(5)+.136*rest*sin(2.37*t),value(4)+.047*rest*sin(4.1*t),'YZX')
 return value(6)
}

// One shell from rump to forehead. Both the eye sockets and the
// folded wing follow the same surface instead of floating on top.
const fisherShell=[
 [-.365,-.068,.018,.017,.019],[-.294,-.05,.068,.068,.069],[-.183,-.035,.124,.113,.102],
 [-.065,-.008,.155,.141,.146],[.033,.034,.19,.142,.181],[.092,.076,.193,.137,.197],
 [.157,.125,.161,.131,.194],[.205,.15,.133,.122,.137],[.248,.159,.106,.096,.082],
 [.284,.166,.067,.066,.05],[.311,.163,.031,.036,.026],[.329,.16,.001,.001,.001]
]
const dipperShell=[
 [-.381,-.008,.012,.014,.01],[-.306,-.016,.072,.076,.062],[-.213,-.027,.131,.127,.098],
 [-.094,-.015,.166,.159,.146],[.031,.008,.175,.16,.165],[.123,.043,.181,.147,.171],
 [.176,.086,.166,.129,.164],[.224,.143,.117,.113,.127],[.264,.157,.094,.095,.089],
 [.304,.161,.06,.066,.048],[.33,.157,.026,.029,.022],[.34,.156,.001,.001,.001]
]

function plumes(k,f,s,flank){
 // Slightly convex vanes. Outer primaries taper further back than
 // the secondaries. The smaller rows overlap their exposed roots.
 for(let row=0;row<3;row++){
  const count=[9,7,5][row]
  for(let j=0;j<count;j++){
   const a=j/(count-1),y0=.003+.094*a,x0=.082-.023*a
   const tipX=[-.382,-.265,-.155][row]+.115*a*a+.022*a
   const tipY=[-.104,-.078,-.038][row]+.171*a+(f?0:.038)*(1-a)
   const shade=.74+.21*a+.045*sin(13*j+row)
   const base=f?[[.052,.229,.303],[.042,.319,.376],[.066,.336,.341]][row]
               :[[.145,.132,.143],[.175,.15,.147],[.222,.17,.146]][row]
   const feather=k.surface(8,6,(u,b)=>{
    const arc=sin(PI*u),taper=Math.pow(Math.max(.0001,arc),.43)
    const across=Math.cos(b)*(.019+.006*row)*taper
    const x=x0+(tipX-x0)*u-.33*across
    const y=y0+(tipY-y0)*u-.023*arc+across
    const fall=ease(.16,.401,-x)
    const z=Math.max(flank(x,y),(.136-.029*a)*(1-.73*fall))
    const thickness=(.007+.006*row+.004*sin(b)+.18*across)*taper
    return k.V(x,y,s*(z+thickness-.022*(1-ease(0,.38,u))))
   },base.map(c=>c*shade),4)
   channel(feather,i=>Math.cos(2*PI*Math.floor(i/9)/6))
  }
 }
 // Flattened fan of rectrices, shorter and cocked in the dipper.
 for(let j=0;j<5;j++){
  const a=(j+.5)/5
  k.surface(7,6,(u,b)=>{
   const spread=Math.pow(Math.max(.0001,sin(PI*u)),.34)
   return k.V(-.239-u*((f?.259:.238)-.031*a*a),
    -.033+(f?-.068:.06)*u-.013*a*a+.006*spread*sin(b),
    s*(a*(.036+.042*u)+.013*spread*Math.cos(b)))
  },f?[.034,.246+.106*a,.341+.126*a]:[.145,.119,.118],7)
 }
}

function bird(k,f){
 const {sweep,line,oval}=k
 const feet=f?[.71,.216,.082]:[.197,.164,.146]
 const ex=f?.217:.241,ey=f?.191:.182
 const flank=trunk(k,f?fisherShell:dipperShell,f?teal:umber,(x,y,h,w)=>
  w-.006*bell((x-ex)/.036)*bell((y-ey)/.024),{steps:4,sides:32})
 const tip=f?.631:.462
 sweep([[.25,.164,0,.033,.054],[.31,.16,0,.033,.037],[.357,.154,0,.028,.03],
  [tip-.04,f?.126:.141,0,.008,.008],[tip,f?.117:.129,0,.0002,.0002]],dark,2,14,3)
 for(const s of [-1,1]){
  eye(k,s,ex,ey,flank,f?.021:.016,f?[.045,.095,.101]:[.176,.12,.102],[.135,.083,.053],.94)
  line([[.291,.151,s*.041,.21],[.324,.151,s*.035],[.36,.147,s*.029],
   [tip-.04,f?.124:.138,s*.008,.45],[tip,f?.117:.129,0,.03]],.0025,[.015,.014,.012],3)
  plumes(k,f,s,flank)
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
   [.462,.128,.086,.017],[.46,.13,.126,.011],[.461,.131,.193,.044,.005]],[.781,.837,.749],6,8,2)
  oval(.479,.145,-.144,.005,.007,.007,dark,6)
 }else line([[.426,.135,-.072,.39],[.396,.134,-.011],[.411,.108,.048],[.424,.05,.082,.47]],.012,[.531,.316,.159],6,6,3)
}
const feathers=`
 wet=.038;
 float x=L.x,y=L.y,z=abs(L.z);
 float fuzz=.018*(mottling-.5)+.007*(dust-.5);
 float cheek=y-.23*x+fuzz;
 float soft=.003+fwidth(cheek);
 float lint=sin(619.*(y-.32*x)+mottling*10.+dust*2.);
 float grain=.788+.283*dust+.13*mottling+.071*lint;
 if(part==0.){
  if(fisher){
   float back=1.-smoothstep(.092-soft,.092+soft,x-.64*y+1.24*(z-.095)+fuzz);
   back*=smoothstep(-.045,.023,y-.234*x+fuzz);
   col=mix(vec3(.901,.445,.125),vec3(.028,.265,.31),back);
   col+=vec3(.018,.32,.495)*back*(1.-smoothstep(.018,.068,z+fuzz))*smoothstep(.02,.089,y-.47*x);
   float head=smoothstep(.076-soft,.076+soft,cheek);
   vec3 hood=mix(vec3(.021,.103,.132),vec3(.033,.274,.29),smoothstep(.14,.268,y));
   vec2 bars=vec2(x*41.-z*24.,(y-.21*x+.38*z)*54.);
   bars.x+=.46*floor(bars.y)+.21*mottling;
   float spot=length((fract(bars)-.5)*vec2(.81,1.3));
   hood+=vec3(.09,.355,.407)*(1.-smoothstep(.13,.38,spot+3.*fuzz))*smoothstep(.17,.219,y);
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
   col*=.72+.28*smoothstep(.014,.068,length(vec2(x-.241,y-.183)));
   col+=vec3(.062,.045,.039)*smoothstep(.06,.145,y-.26*x);
  }
  col*=grain;
 }else if(part==4.||part==7.){
  if(part==4.){
   float shaft=1.-smoothstep(.026,.165,abs(U.y));
   col*=1.-.31*smoothstep(.51,.988,abs(U.y))+.16*shaft;
   if(fisher){
    vec2 flecks=fract(vec2(32.*x+11.*y,46.*(y-.351*x))+.34*mottling)-.5;
    col+=vec3(.154,.373,.402)*(1.-smoothstep(.089,.21,length(flecks)+.03*dust))*smoothstep(-.238,-.111,x);
   }
  }
  col*=grain+.27*edgeLight+.13*top;
 }else if(part==2.){
  wet=.23;
  float line=.15-(x-.324)*(fisher?.103:.16);
  col=mix(vec3(.048,.039,.033),fisher?vec3(.77,.236,.055):vec3(.14,.124,.108),
   smoothstep(.001,.006,line-y)*(1.-smoothstep(.459,.543,x)));
  col+=vec3(.071,.079,.093)*smoothstep(.41,1.,top);
 }
 ${eyeLight}
`
const flight=`
 if(part==4.){
  float side=sign(p.z);
  float reach=smoothstep(-.068,.43,.078-p.x);
  float beat=brookTime*41.-.68*reach;
  float lift=flap*(1.17*sin(beat)+.11);
  float spread=side*flap*(1.04+.42*reach+.13*sin(beat+.9));
  vec3 joint=vec3(.078,.052,side*.104);
  p-=joint;
  mat2 sweep=mat2(cos(spread),-sin(spread),sin(spread),cos(spread));
  mat2 roll=mat2(cos(lift),side*sin(lift),-side*sin(lift),cos(lift));
  p.xz=sweep*p.xz;
  norm.xz=sweep*norm.xz;
  p.zy=roll*p.zy;
  norm.zy=roll*norm.zy;
  p+=joint;
 }else if(part==7.){
  p.y+=.023*sin(6.*age)*smoothstep(.28,.49,-p.x);
 }else if(part==5.){
  p.y+=.091*flap;
  p.x-=.176*flap;
 }else if(part==6.){
  vec3 nearBill=mix(vec3(.308,.152,0.),p,catchSize);
  vec3 swimming=vec3(p.z,p.y-.13,.46-p.x);
  swimming.z+=.05*smoothstep(.02,.18,p.z)*sin(47.*brookTime);
  p=mix((preyFrame*vec4(swimming,1.)).xyz,nearBill,caught);
  norm=mix(mat3(preyFrame)*vec3(norm.z,norm.y,-norm.x),norm,caught);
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
  },'bool fisher='+f+';'+feathers,flight,clock,{glance,flap,catchSize,caught,preyFrame})
  info.o.frustumCulled=false
  clocks.push(clock)
  const view=new Object3D()
  portrait(context,targets,info,f?[3.79,.484,.612]:[5.021,.478,.61],f?[-.982,2.109,-2.89]:[3.592,1.392,-4.11],{
   clock,still:f?[3.75,1.944,2.1]:[4.24,1.89,2.18],
   track(t,out){
    birdPose(t,view,f)
    return out.copy(view.position)
   }
  })
 }
 return clocks
}
