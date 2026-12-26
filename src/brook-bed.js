import {colony,portrait,pulse,wrap,tau,seatOnRocks} from './brook-kit.js'
import {forage} from './brook-fish.js'

const {sin,cos,PI}=Math
const ink=[.034,.022,.013],amber=[.783,.417,.161]
function crab({oval,line,sweep}){
 const shell=[.446,.185,.066],rust=[.613,.258,.083]
 sweep([[-.231,.14,0,.002,.098],[-.191,.152,0,.062,.203],[-.054,.174,0,.097,.273],
  [.114,.177,0,.084,.271],[.171,.174,0,.051,.224],[.196,.171,0,.002,.127]],shell,0,14,3)
 for(const s of [-1,1]){
  line([[.159,.201,.153*s],[.222,.242,.183*s]],.022,amber)
  oval(.222,.244,.184*s,.024,.023,.023,ink,2)
  for(let i=0;i<4;i++){
   const x=.107-.096*i
   const d=.111-.093*i
   const a=[x,.148,s*.191,.9],b=[x+d,.194-.018*i,s*(.361-.013*i),.86]
   const c=[x+d*1.31,.092,s*(.422-.007*i),.58]
   const foot=[x+d*1.82,0,s*(.483-.018*i),.05]
   const tag=3+2*i+(s===1?1:0)
   line([a,b],.036,shell,tag)
   line([b,c,foot],.029,rust,tag,6,2)
   oval(...b.slice(0,3),.03,.031,.03,amber,tag,0,7,4)
  }
  line([[.101,.135,.18*s],[.181,.12,.325*s],[.283,.148,.312*s]],.053,shell,1,8,2)
  oval(.313,.151,.286*s,.09,.064,.062,rust,1,-.16)
  line([[.341,.127,.274*s],[.388,.107,.229*s,.63],[.423,.108,.148*s,.04]],.036,amber,1,7,2)
  line([[.333,.175,.273*s],[.398,.168,.218*s,.74],[.425,.131,.151*s,.04]],.029,amber,1,7,2)
 }
}
const hardSkin=`
 if(part!=2.){
  col*=.575+.607*mottling+.347*dust;
  col+=vec3(.21,.146,.079)*smoothstep(.81,.88,dust);
  col*=.58+.42*smoothstep(.0,.13,L.y);
  wet=.422;
 }
`
const crabWalk=`
 float phase=mod(brookTime+individual*3.21,18.);
 float activity=smoothstep(1.,1.5,phase)-smoothstep(4.65,5.,phase)+smoothstep(10.,10.5,phase)-smoothstep(14.5,15.,phase);
 if(part>=3.){
  float wave=age*11.+floor((part-3.)*.5)*3.14+sign(p.z)*1.5;
  float stepSize=activity*(1.-smoothstep(.0,.166,p.y));
  p.y+=.071*stepSize*max(0.,cos(wave));
  p.z+=.068*stepSize*sin(wave);
 }else if(part==1.)p.y+=.031*sin(age*2.1+p.z*6.);
`
function shrimp({oval,line,sweep}){
 const green=[.605,.588,.374],pale=[.813,.784,.526]
 sweep([[-.422,.128,0,.018],[-.345,.134,0,.038],[-.213,.179,0,.052],
  [-.124,.183,0,.061],[-.022,.152,0,.071],[.122,.128,0,.088],
  [.253,.144,0,.058],[.37,.205,0,.001]],green,0,10,2)
 for(const s of [-1,1]){
  oval(-.412,.104,.031*s,.094,.015,.044,green,0,.213,8,4)
  line([[.182,.167,.029*s],[.237,.189,.072*s]],.016,green)
  oval(.24,.192,.071*s,.024,.024,.022,ink,2,0,8,5)
  for(let j=0;j<5;j++){
   const x=.169-j*.067
   line([[x,.117,.034*s],[x+.039,.054,.077*s,.66],[x+.087,.011,.092*s,.24]],.009,pale,1,5)
  }
  for(let j=0;j<2;j++)line([[.227,.144,.034*s],[.347,.181,.083*s,.9],
   [.481,.211-j*.097,.152*s,.64],[.604,.189-j*.161,.275*s,.12]],.005,pale,3,4,2)
 }
}
function snail({oval,line,surface,V}){
 const horn=[.223,.214,.11]
 oval(0,.094,0,.345,.092,.152,horn)
 for(const s of [-1,1])line([[.25,.094,s*.064],[.374,.174,s*.101,.64],[.48,.209,s*.157,.06]],.024,horn,3,5,2)
 surface(84,10,(u,a)=>{
  const turn=5.12*tau*u,rad=.122*(1-u)+.009
  const r=rad*(1+cos(a))
  return V(.103-.676*u+sin(turn)*r,.304+.451*u+.97*cos(turn)*r+.64*rad*sin(a),cos(turn)*r-.97*rad*sin(a))
 },[.375,.288,.109],1)
}
const stones=[[-.278,-1.62],[.446,-1.353],[4.067,-1.12],[-4.771,-1.091],[5.71,-.553]]
const banks=[[-.986,-.79],[1.184,-.934],[3.523,-1.61],[-3.549,-1.1],[1.423,-1.68]]
const sites=[[-2.729,-.784],[2.688,-.576],[-1.132,-1.552],[1.7,-1.944],[-3.236,-1.781]]
export function brookBed(context,targets,ground){
 const crabs=colony(context,'river-crab',[.135,.115,.109,.138,.12],crab,(t,o,i)=>{
  const [x,z]=banks[i]
  o.position.set(x,.41,z+.223*pulse(1,5,10,15,wrap(t+3.21*i,18)))
  o.rotation.y=-1.04+.25*sin(i+t*.67)
 },hardSkin,crabWalk)
 portrait(context,targets,crabs,[1.406,.158,.244],[-.99,.437,-.681],{
  track:(t,out)=>out.set(-.986,.436,-.79+.223*pulse(1,5,10,15,wrap(t,18)))
 })

 const prawns=colony(context,'river-shrimp',Array.from({length:20},(_,i)=>.074+.011*cos(i*4.65)),shrimp,(t,o,i)=>{
  const [x,z]=sites[Math.floor(i/4)],a=t+.348*i
  const px=x+.144*((i+1)%4-1.5),pz=z+.081*sin(i*2.25)
  const pass=forage(t-.039*(i%4),x)
  const dart=i<8?pulse(.78,.977,.99,1.28,pass)*pulse(1.4,2.5,3.52,4.29,wrap(t+(x>0?6.5:0),13)):
   .45*pulse(3.2,3.38,3.51,4.41,wrap(a,8.13))
  o.position.set(px-.066*dart+.009*sin(a),.41+.101*dart,pz+.023*dart)
  o.rotation.set(0,-.12+.28*sin(a*.53),.21*dart,'YZX')
 },`
 if(part!=2.){
  float lines=pow(.5+.5*cos(L.x*104.+3.*L.y),6.);
  col=mix(vec3(.173,.297,.199),B,.46+.25*dust+.161*lines);
  col*=.62+.42*mottling+.21*lines;
 }
 `,`
 if(part==1.)p.x+=.022*sin(22.*age+p.x*34.);
 if(part==3.)p.y+=.041*sin(7.*age+p.x*12.);
 p.y+=.029*sin(age*5.)*smoothstep(.18,.52,-p.x);
 `)
 portrait(context,targets,prawns,[1.67,.313,.592],[-2.762,.537,-.784],{
  track:(t,out)=>out.set(-2.762,.452+.088*forage(t,-1),-.784)
 })
 const places=Array.from({length:15},(_,i)=>{
  const [x,z]=stones[Math.floor(i/3)],a=tau*(i%3)/3
  const u=x+.107*cos(a),v=z+.09*sin(a)
  return [u,.41,v]
 })
 seatOnRocks(ground,places)
 const snails=colony(context,'river-snail',places.map((_,i)=>.056+.01*cos(i)),snail,(t,o,i)=>{
  const [x,y,z]=places[i]
  o.position.set(x+.006*sin(.178*t+i),y-.001,z)
  o.rotation.y=-.38+.35*sin(.1*t+i*5)
 },hardSkin+`
 if(part==1.)col*=.82+.22*cos(164.*(L.x-.424*L.y)+mottling);
 `,'if(part==3.)p.y+=.019*sin(age*2.8);')
 const [x,y,z]=places[0]
 portrait(context,targets,snails,[2.32,.152,.242],[x,y+.015,z])
}
