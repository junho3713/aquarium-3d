import {Mesh,PlaneGeometry,Vector4} from 'three'
import {cups,fan,finishTank} from './macro-reef.js'
import {broadclub} from './broadclub.js'
import {changingSkin,addHunt} from './cuttle-hunt.js'
export {changingSkin}
import {gardenEels,eelPoint} from './garden-eels.js'
import {shoreX,shoreY,shoreD} from './shore-cases.js'

const {PI,sin,cos,abs,exp,max,min,sqrt}=Math,tau=2*PI
function step(lo,hi,t){
 const u=min(1,max(0,(t-lo)/(hi-lo)))
 return u*u*(3-2*u)
}

// Leave a low channel in front of the grazing ledges. The other
// bed rises at the back so more distant burrows can be seen as well.
export function sandHeight(x,z){
 const r=2.5*x+1.42*z+.22*cos(4*z)
 const ripple=.007*sin(9*r+.65*cos(6*x))+.0025*sin(21*r)
 return .099+.039*sin(4.52*x-1.9*z)+.021*sin(9.46*z+1.5*x)+.234*z*z+ripple
}
function flats(x,z){
 return .069+.014*sin(7*x-5.4*z)+.008*cos(21*z+x*7)+.005*sin(42*x+13*z)+.064*z*z
}
export function shorePoint(id,t,reduced,out){
 if(id==='cuttlefish'){
  if(reduced){
   out[0]=0;out[1]=.416;out[2]=-.41
  }else changingSkin(t,out)
 }else{
  eelPoint(reduced?0:t,out)
  out[0]=reduced?.073:out[0]*.68
  out[1]=sandHeight(0,-.28)+(reduced?.174:.66*out[1])
 }
 return out
}

// Trigger once per approach. A stationary visitor can see the whole
// colony return without stepping away. The wider exit band prevents
// repeated alarms if the visitor rests by the threshold.
export function visitors(){
 let entered=-Infinity,inside=false,value=0
 return {
  update(dx,dz,t){
   const d2=dx*dx+dz*dz*.66
   if(d2>2.79){inside=false;value=0;return}
   if(!inside&&d2<1.75){inside=true;entered=t}
   value=inside?(1-step(1.64,4.12,t-entered))*(1-step(1.64,2.79,d2)):0
  },
  level:()=>value
 }
}

function pool(k,eels){
 const {grid,add,blob,pick,roll}=k
 const level=eels?sandHeight:flats
 const white=[1,1,1]
 const sand=eels?[.87,.855,.758]:[1.02,.875,.79]
 add(grid(108,50,(u,v)=>{
  const x=2.51*(u-.5),z=-1.074*v
  return [x,level(x,z),z]
 }),sand,0,(x,y,z)=>{
  const shadow=step(.85,1.193,abs(x))*.59+step(eels?.64:.49,1.035,-z)*.58
  return max(.23,1-shadow+.039*cos(68*x+z*9))
 })
 add(grid(108,1,(u,v)=>{
  const x=2.51*(u-.5)
  return [x,v?level(x,0):-.01,0]
 }),sand,7)
 add(new PlaneGeometry(2.51,1.241).translate(0,.6,-1.068),white,5)
 for(const s of [-1,1])add(new PlaneGeometry(1.074,1.241).rotateY(s*PI/2).translate(s*1.253,.6,-.536),white,5)
 add(new PlaneGeometry(2.51,1.074).rotateX(PI/2).translate(0,1.201,-.536),white,5)
 // Broken shell fragments and washed-up ribbed valves amongst the sand.
 for(let i=0;i<384;i++){
  const x=roll(-1.19,1.19),z=roll(-.876,-.039),y=level(x,z),r=roll(.003,.012)
  if(i%13){
   const color=pick([[1.51,1.46,1.31],[.59,.646,.567],[.44,.33,.29],[1,.86,.631]])
   blob(x,y-.0007,z,r,r*roll(.28,.77),r*.85,color,1,0)
   continue
  }
  const a=roll(-PI,PI),size=.019+r,rose=roll(.43,.95)
  add(grid(22,5,(u,v)=>{
   const b=a+(u-.5)*1.97,l=size*v*(.91+.089*sin(PI*u)+.021*cos(u*22*PI))
   const h=.28*sin(PI*v)*sin(PI*u)+.064*cos(22*PI*u)*v
   return [x+l*cos(b),y+size*(h+.22*v-.044),z+l*sin(b)]
  }),[.94,.836*rose,.72*rose],4,(_x,_y,_z,j)=>.65+.096*Math.floor(j/23))
 }
}

// Tiered plates grow from discrete attachment points with a fine
// scalloped lip on the outside of each new whorl.
function scroll(k,x,y,z,radius,hue,turn){
 const {grid,add,tint,roll}=k
 for(let i=0;i<5;i++){
  const lift=i*.115,w=radius*(1-.115*i),phase=i*2.38+turn,tilt=roll(-.134,.11)
  const size=roll(.79,1.14)
  // All the shelves meet the same low central stalk. The last band
  // folds around the rim, carrying a thin line of new pale growth.
  add(grid(44,5,(u,v)=>{
   const a=u*tau+turn
   const reach=v>.99?1:v*1.197
   const r=reach*(.89+.327*cos(a-phase)+.122*sin(4*a+phase)+.058*sin(9*a)+.033*sin(17*a))*w
   const curl=.203+.063*sin(a*6+phase)+.092*sin(3*a+phase)+.023*sin(13*a)
   const h=(lift+.021)*(1-(1-reach)**6)+curl*reach*reach-(v>.99?.029:0)
   return [x+r*cos(a),y+radius*h+r*tilt,z+r*sin(a)*.78]
  }),(_x,_y,_z,j)=>j>=225?hue.map(c=>size*(.61*c+.536)):tint(hue,size),4,
   (_x,_y,_z,j)=>.29+.86*sqrt(Math.floor(j/45)/5))
 }
}
function ledges(k,eels){
 const {blob,roll,pick}=k
 const limestone=eels?[.911,.93,.655]:[1.08,.87,.736]
 const colors=eels?[[.558,.552,.197],[.479,.62,.427],[.685,.413,.183]]:
  [[.945,.217,.126],[.896,.371,.128],[.526,.161,.221],[.752,.559,.351]]
 // Staggered limestone benches leave slate-blue channels of open
 // water behind the pale animals. Avoid towers of stretched UVs.
 for(let i=0;i<13;i++){
  const x=(i-6)*.163
  const crag=.26+.12*sin(x*6-.61)+.074*cos(11*x+2)+.302*abs(x)
  // A low saddle keeps the moving shrimp silhouetted against water,
  // including the instant it reaches the two outstretched tentacles.
  const saddle=eels?0:.34*exp(-(((x-.65)/.32)**2))
  const h=crag*(1-saddle)+roll(-.071,.049),z=eels?-.969:-.894
  for(let j=0;j<5;j++){
   const t=j*.21,w=roll(.126,.191)*(1-.29*t),shift=.038*sin(i*5+t*7)
   const tint=k.tint(limestone,roll(.59,1.08))
   blob(x+shift,h*t,z+shift*.39,w,roll(.083,.134),eels?.067:.097,tint,1,2)
  }
  if(h>.31){
   if(i%2)scroll(k,x,h*.843,z+.076,eels?.072:.103,pick(colors),i)
   else if(!eels)cups(k,x,h*.74,z+.074,8)
  }
 }
 for(const s of [-1,1]){
  for(let i=0;i<9;i++){
   const z=-.129-i*.098,h=.162+.069*i+roll(-.045,.109)
   for(let j=0;j<3;j++){
    blob(s*1.165,.05+h*j*.34,z,.074,h*.383,.117,limestone,1,2)
   }
  }
  if(!eels)for(let i=0;i<9;i++){
   const x=roll(s>0?.82:.706,1.051)*s,z=roll(-.761,-.282)
   const h=.179+.41*(abs(x)-.732)+roll(-.082,.117)
   blob(x,.048,z,.132,h,.14,limestone,1,3)
   if(i%3!==1)scroll(k,x,h*.814,z+.053,roll(.074,.136),pick(colors),i)
   else cups(k,x,h*.863,z+.062,7)
  }
 }
 if(!eels){
  fan(k,-.779,-.636,.76,[.935,.302,.105])
  fan(k,.978,-.671,.602,[.643,.17,.118])
 }
}
function cephalopod(args,hunt,shadow){
 const {k,material,group,residents}=args
 const [geometry,mat]=broadclub({grid:k.grid,material})
 const o=new Mesh(geometry,mat)
 group.add(o)
 residents.push({o,model:'cuttlefish',length:.46,featured:true})
 addHunt(args,hunt,o,shadow)
}
export function shoreHabitat(id,behavior){
 return args=>{
  const {group,k}=args
  group.position.set(shoreX,shoreY,-shoreD[id])
  group.rotation.y=-PI/2
  const eels=id==='garden-eel',shadow=new Vector4()
  pool(k,eels)
  ledges(k,eels)
  if(eels)gardenEels(args,sandHeight,behavior)
  finishTank(args,eels?.595:.178,undefined,shadow)
  if(!eels)cephalopod(args,behavior,shadow)
 }
}
