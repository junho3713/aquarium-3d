import {Object3D,Matrix4} from 'three'
import {colony,portrait,wrap,pulse,ease} from './brook-kit.js'
const {sin,PI}=Math
const dark=[.061,.047,.034],teal=[.018,.386,.476],chestnut=[.771,.307,.084]
const umber=[.327,.193,.117],cream=[1,.938,.763]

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

function bird({oval,line,sweep},f){
 const back=f?teal:umber,feet=f?[.84,.236,.056]:[.247,.171,.112]
 sweep([[-.414,-.083,0,.002],[-.306,-.048,0,.081,.081],[-.186,-.019,0,.142,.119],
  [-.039,.004,0,.176,.148],[.09,.037,0,.154,.139],[.163,.101,0,.082,.089],[.19,.127,0,.002]],back,0,18,3)
 oval(.159,.173,0,.165,.145,.133,back,1,.11,20,14)
 oval(.208,.094,0,.086,.059,.09,f?cream:[.349,.217,.131],2,-.437)
 const tip=f?.589:.466
 sweep([[.252,.162,0,.039,.043],[.345,.154,0,.031,.033],[tip-.031,.135,0,.009,.009],[tip,.128,0,.001]],dark,2,8,2)
 line([[.29,.152,0],[.374,.139,0],[tip,.126,0,.02]],.009,f?[.499,.179,.057]:dark,2)
 for(const s of [-1,1]){
  if(f){
   oval(.118,.155,.119*s,.086,.051,.016,chestnut,2,.14)
   oval(.044,.14,.103*s,.041,.052,.013,cream,2,-.56)
   line([[.222,.177,.108*s],[.157,.198,.13*s],[.064,.203,.105*s]],.017,[.026,.17,.213],2)
  }
  oval(.233,.193,.117*s,.024,.025,.013,[.274,.187,.085],2)
  oval(.235,.193,.123*s,.021,.021,.014,[.013,.012,.01],3)
  oval(.24,.201,.136*s,.004,.004,.002,cream,3,0,6,4)
  oval(-.147,.019,.119*s,.205,.107,.04,back,4,.325,16,9)
  for(let j=0;j<8;j++){
   const v=j/7
   oval(-.224+.078*v,-.049+.129*v,s*(.132+.015*sin(PI*v)),.203-.073*v,.026,.012,
    f?[.032,.186+.18*v,.276+.21*v]:[.147+.092*v,.095+.067*v,.062+.043*v],4,.307-.154*v,10,5)
  }
  for(let j=0;j<3;j++)oval(-.361,-.056,s*(.014+.022*j),.171,.019,.022,back,2,f?.305:-.19,9,5)
  line([[-.067,-.092,.067*s],[-.082,-.173,.076*s],[.018,-.229,.078*s]],.018,feet,5)
  for(let j=-1;j<2;j++)line([[.014,-.226,.079*s],[.069,-.228,.079*s+.026*j],[.087,-.257,.08*s+.036*j,.14]],.009,feet,5)
 }
 // Carry the catch crosswise in the bill through the turn.
 if(f){
  sweep([[.473,.137,-.198,.003],[.462,.133,-.143,.029,.022],[.46,.128,-.047,.038,.026],
   [.462,.128,.086,.017],[.46,.13,.126,.011],[.461,.131,.193,.044,.005]],[.781,.837,.749],6,8,2)
  oval(.479,.145,-.144,.005,.007,.007,dark,6)
 }else line([[.426,.135,-.072,.39],[.396,.134,-.011],[.411,.108,.048],[.424,.05,.082,.47]],.012,[.531,.316,.159],6,6,3)
}
const feathers=`
 wet=part==3.?1.:.103;
 if(part==0.||part==1.||part==4.||part==2.&&B.r>.3){
  float threads=.5+.5*sin(356.*L.y-122.*L.x+32.*mottling);
  if(part==0.)col=mix(belly,B,smoothstep(-.016,.036,L.y-.237*L.x+.016*mottling));
  if(part==1.&&B.b>B.r){
   col*=.52+.41*smoothstep(.19,.33,L.y);
   col+=vec3(.024,.269,.314)*smoothstep(.641,.902,mottling+.19*sin(L.y*283.));
  }
  if(part==4.)col+=vec3(.039,.153,.181)*step(B.r,B.b)*smoothstep(.703,.877,mottling+.076*threads);
  float vane=.11*sin(129.*L.x+272.*L.y+4.*mottling);
  col*=.665+.218*dust+.2*threads+.236*mottling+vane;
  if(B.r>B.b)col+=vec3(.051,.028,.017)*(.61+threads);
 }
`
const flight=`
 if(part==4.){
  float wing=sin(brookTime*47.)*1.13;
  float span=(.073-p.x)*flap;
  p.z+=sign(p.z)*span*(.57+.65*cos(wing));
  p.y+=span*(sin(wing)+.134);
  p.x+=span*.37;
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
`
export function brookBirds(context,targets){
 const clocks=[]
 for(const f of [true,false]){
  const id=f?'kingfisher':'dipper'
  const clock={offset:0,period:f?23:29,peak:f?4.24:7.69}
  const flap={value:0},catchSize={value:0},caught={value:1},preyFrame={value:new Matrix4()}
  const prey=new Object3D()
  const info=colony(context,id,[f?.258:.267],k=>bird(k,f),(t,o)=>{
   flap.value=birdPose(t,o,f)
   const a=wrap(t,clock.period)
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
  },'vec3 belly='+(f?'vec3(.89,.372,.078);':'vec3(.326,.207,.136);')+feathers,flight,clock,{flap,catchSize,caught,preyFrame})
  info.o.frustumCulled=false
  clocks.push(clock)
  const view=new Object3D()
  portrait(context,targets,info,f?[3.79,.484,.77]:[5.021,.478,.766],f?[-.982,2.109,-2.89]:[3.592,1.392,-4.11],{
   clock,still:f?[3.75,1.944,2.1]:[4.24,1.89,2.18],
   track(t,out){
    birdPose(t,view,f)
    return out.copy(view.position)
   }
  })
 }
 return clocks
}
