import {swimTime,trim} from './swim-rhythm.js'
import {flow,shoalTime,forage} from './habitat-motion.js'
import {farCanopy} from './marine-detail.js'
import {relief} from './habitat-detail.js'
import {kelpSand,tidePools,understory} from './kelp-bed.js'
const {cos,sin,min,max,PI}=Math
const tau=2*PI
const center=16.225

// The sun filters through the canopy in the same direction on the back
// and side walls. Work in tank coordinates so the beams meet in the corners.
const underCanopy=`
 float id=floor(U.x+.5);
 float h=sat(L.y/5.78);
 float back=smoothstep(25.,31.55,-L.z);
 float seed=L.x-.33*L.y-.16*(L.z+30.);
 float curtain=n(vec2(seed*1.8+.084*t,L.y*.068-.041*t));
 float ca=caustic(P,1.8);
 float light=exp(-.36*(seed-15.26)*(seed-15.26));
 float beam=(.18+.82*light)*(.21+.79*curtain);
 vec3 waterCol=mix(vec3(.004,.113,.157),vec3(.052,.59,.58),h);
 waterCol+=vec3(.25,.345,.209)*beam*(.6+h);
 if(id==3.){
  float b=n(vec2(seed*5.9-.114*t,.22*L.y+t*.071));
  float c=n(vec2(seed*23.+.07*t,.156*L.y-t*.045));
  float bands=pow(sat(.64*curtain+.26*b+.18*c),3.);
  float haze=fb(vec2(seed*1.42,L.y*.552+.113*t));
  float glow=exp(-.42*(L.x-17.12)*(L.x-17.12)-.6*(5.67-L.y)*(5.67-L.y));
  col=waterCol*(.74+.19*back+.15*haze);
  col+=vec3(.64,.79,.452)*bands*(.09+.86*h)*(.49+.91*light);
  col+=vec3(.515,.521,.233)*glow;
  col*=.74+.26*smoothstep(.22,1.4,L.y+.58*haze);
  // Distant banks recede into the green water beyond the living fronds.
  float bank=smoothstep(2.1,4.15,abs(L.x-16.225));
  float u=(L.x-16.225)*.84+L.z+.09*sin(.71*t+L.y*1.7);
  float fronds=fb(vec2(u*3.8,L.y*.29)+.32*haze);
  float veil=smoothstep(.36,.64,.73*fronds+.27*fb(vec2(u*8.,L.y*6.)));
  col=mix(col,vec3(.014,.154,.151)+vec3(.037,.157,.059)*h,bank*(.23+.61*veil));
 }else if(id==2.){
  vec2 swell=wave(L.xz*1.73);
  float folds=fb(L.xz*vec2(3.1,6.67)+swell*3.8);
  float glints=pow(sat(1.-abs(.077+swell.y+.18*rd.y)*4.),4.);
  float shine=smoothstep(.54,.81,folds);
  col=mix(vec3(.014,.289,.348),vec3(.65,.92,.81),sat(.22+beam*.5+.4*folds));
  col+=vec3(.88,.94,.63)*(.22*shine+.6*glints+.21*ca)*(.41+beam);
  float canopy=smoothstep(1.47,4.,abs(L.x-16.225)+.7*swell.x);
  col=mix(col,vec3(.065,.207,.146)+vec3(.164,.236,.098)*folds,
   canopy*(.35+.48*smoothstep(.32,.59,folds)));
 }else if(id==4.||id==5.||id==7.){
  float rim=pow(sat(1.+dot(norm,rd)),2.3);
  float grain=n(vec2(L.y*51.,L.x*98.+L.z*83.));
  float side=id==5.?abs(U.y):.4;
  float tip=id==5.?(U.x-5.)*4.:0.;
  float tissue=.72+.29*grain+.19*sin(26.*side+L.y*6.+2.*sin(tip*13.));
  float vein=1.-smoothstep(.02,.089+fwidth(side),side);
  float edge=smoothstep(.71,.97,side);
  float glimmer=pow(sat(dot(reflect(rd,norm),normalize(vec3(.25,1.,.33)))),9.);
  float translucent=(.32+.6*h+.19*top+.25*tip)*(.43+.76*beam+.28*ca);
  col=B*(.4+.21*top+.31*tissue+translucent);
  col+=vec3(.17,.14,.029)*(.64*edge+.72*vein+.26*tip)*translucent;
  col+=vec3(.281,.437,.318)*(glimmer*.56+.16*rim)*(.4+.6*h);
  col*=vec3(.74,.81,.76)+vec3(.48,.35,.24)*h;
  col=mix(col,waterCol,.029+.45*pow(back,3.)+.045*rim);
 }else{
  vec2 plane=L.xz+vec2(.34,.77)*L.y;
  float grain=texture2D(randomMap,plane*(302./512.)).r;
  float grit=fb(plane*4.3);
  float lit=.37+.5*beam+.46*top+.55*ca;
  if(id==1.){
   float ridge=sin(L.z*28.+L.x*6.+4.*grit);
   col=B*lit*(.62+.31*grit+.203*grain+.092*ridge)*U.y;
   col*=1.-.52*smoothstep(26.8,29.,-L.z);
  }else if(id==0.){
   vec3 rock=habitatTex(vec2(1.,1.),plane*.53);
   col=B*(.58+.88*rock)*(.64+.31*grain+.39*grit)*lit*U.y;
   float crust=smoothstep(.72,.85,grit+.16*grain+.29*n(plane*46.));
   col+=vec3(.12,.19,.061)*smoothstep(.35,.74,grit)*top;
   col=mix(col,vec3(.56,.235,.263)*lit*U.y,crust*.64);
   col*=.64+.36*smoothstep(.12,.61,L.y+.31*top);
  }else if(id==6.){
   vec2 skin=L.xy+vec2(.23,-.44)*L.z;
   float nodes=smoothstep(.67,.88,texture2D(randomMap,skin*(118./512.)).r+.17*grain);
   col=B*lit*(.49+.53*U.y+.27*grain)+vec3(.52,.44,.29)*nodes*U.y;
  }else{
   col=B*(.65+.24*grain+.31*grit)*lit*(.38+.91*U.y);
   col+=vec3(.53,.44,.29)*smoothstep(.42,.87,U.y);
  }
  col*=vec3(.86,.96,.98);
  col=mix(col,waterCol,.05+.38*back);
 }
`
// Stipes and blades sample one shared current at their rest positions.
// This also moves both ends of every attachment without opening seams.
const current=`
 if(U.x==4.||U.x==5.||U.x==7.){
  float h=smoothstep(.3,5.54,L.y);
  float phase=t*.74+.92*L.y+.52*L.x+.29*L.z;
  float surge=sin(phase)+.37*sin(phase*1.83-.48*t);
  float edge=smoothstep(3.57,4.12,abs(L.x-16.225));
  p.x+=.183*h*surge*(1.-.76*edge);
  p.z+=.132*h*cos(phase*.78+t*.21);
  p.y+=.027*h*sin(phase+t+.68*L.x);
  norm.y-=.16*h*cos(phase)*norm.x;
  if(U.x==5.){
   // The three columns are -1, 0 and 1. Decode before interpolation.
   float side=floor(U.y+.5);
   float tip=(U.y-side)*4.;
   U=vec2(5.+.25*tip,side);
   float ripple=sin(phase*2.2+t*.73-4.*tip);
   p.x+=.049*ripple*tip*tip;
   p.y+=.041*cos(phase*1.7-5.*tip)*tip;
   norm.y+=.19*ripple*tip;
  }
  p=clamp(p,vec3(11.8,.02,-31.54),vec3(20.65,5.81,-24.54));
 }else if(U.x==8.){
  float tip=max(0.,U.y-.48);
  p.x+=.076*tip*sin(t*1.16+L.x*1.75+L.z+tip*1.6);
  p.z+=.041*tip*cos(.83*t-L.x+3.*L.z);
 }
`

function forest(k){
 const {V,grid,add,blob,box,roll,tint,pick}=k
 const sand=[.565,.559,.413],stone=[.353,.374,.339]
 const bed=relief(k,224),{strip}=bed
 const floor=(x,d)=>.164+.035*cos(3.17*x+1.33*d)+.045*sin(2.38*d-1.61*x)
 box(center,2.93,-31.58,8.94,5.86,.034,sand,3)
 for(const x of [11.771,20.679])box(x,2.93,-28.04,.035,5.86,7.1,sand,3)
 box(center,5.837,-28.04,8.94,.036,7.1,sand,2)
 const shadow=kelpSand(k,floor,sand)
 function rock(...args){
  const [x,,z,w,,depth]=args
  shadow(x,-z,w,depth)
  // The sides of the tank also border dry visitor space.
  const p=blob(...args).attributes.position
  for(let i=0;i<p.count;i++){
   p.setXYZ(i,max(11.79,min(20.66,p.getX(i))),max(.014,p.getY(i)),max(-31.54,min(-24.53,p.getZ(i))))
  }
 }
 for(let i=0;i<185;i++){
  const x=roll(12,20.45),d=roll(24.79,31),r=i<55?roll(.058,.27):roll(.02,.08)
  rock(x,floor(x,d),-d,r,.69*r,.87*r,tint(stone,roll(.55,1.52)),0,r>.086?1:0)
 }
 tidePools(k,bed,shadow)
 understory(bed,shadow)
 // Define each holdfast once. Several stipes share the base but open out
 // toward the light. Keep a gap in the middle for the backlit blue water.
 const anchors=[
  [12.46,30.64,5.25,3],[13.91,30.51,4.86,2],[15.43,30.65,3.51,2],
  [16.53,30.61,2.15,1],[18.19,30.47,4.56,2],[19.63,30.46,5.28,3],
  [12.65,28.9,4.81,2],[13.81,29.13,5.39,3],[14.91,28.89,2.67,1],
  [17.19,29.22,2.76,2],[18.27,28.92,5.22,2],[19.66,28.91,5.03,3],
  [12.03,25.37,4.08,1],[12.07,26.55,5.64,2],[11.98,27.78,5.36,1],
  [20.43,25.47,5.53,1],[20.37,26.39,3.47,1],[20.47,27.78,5.65,2]
 ]
 for(const [x,d,canopy,count] of anchors){
  const edge=d<28,base=roll(.49,.92)
  const inward=x<center?1:-1
  const bound=(offset,fan)=>x+inward*max(-.105,min(.17+1.36*fan,inward*offset))
  rock(x,.19,-d,edge?.29:.72,base,.7,tint(stone,roll(.66,1.22)),0,3)
  for(let j=0;j<4;j++){
   const at=roll(0,tau),r=roll(.16,edge?.25:.45)
   rock(x+(edge?.1:.56)*cos(at),.156,-d+.49*sin(at),r,roll(.24,.54),r,tint(stone,roll(.69,1.21)),0,r>.34?2:1)
  }
  for(let j=0;j<count;j++){
   const phase=roll(0,tau),height=canopy-roll(0,.83)-base
   const lean=(j-(count-1)*.5)*.51+roll(-.24,.24)
   const stem=u=>{
    const spread=min(1,u*3.6)
    const drift=(x<center?1:-1)*u*u*(.46+.31*cos(phase))
    const x0=x+u*lean+drift+spread*(.22*cos(phase+u*7)+.154*sin(phase+u*3.4))
    const z=-d+spread*.271*sin(phase+u*3.2)
    if(edge){
     const y=base+height*u
     const bend=max(0,y-4.68)
     return V(bound(.31*(x0-x)+inward*.58*bend,bend),y,z+lean*u)
    }
    return V(max(12.06,min(20.38,x0)),base+height*u,z)
   }
   const olive=pick([[.247,.285,.052],[.372,.326,.058],[.16,.276,.092],[.387,.279,.057]])
   const steps=Math.ceil(6.2*height)
   add(grid(5,steps,(u,v)=>{
    const p=stem(v),r=.018-.008*v
    return V(p.x+cos(u*tau)*r,p.y,p.z+sin(u*tau)*r)
   }),olive,4)
   for(let i=1;i<=steps;i++){
    const f=i/steps,anchor=stem(f)
    const angle=phase+i*2.46+roll(-.431,.431)
    const length=roll(.51,1.22)*min(1,.35+height*.32)
    const breadth=roll(.085,.164),twist=roll(-1.73,1.73)
    const lift=min(1,(5.77-anchor.y)/length)
    // Hug the sides beside the swim lane, then fan over the shoal.
    const overhang=edge?min(1,max(0,(anchor.y-4.62)*1.9)):0
    const c=edge?.17*cos(angle)+overhang*inward:cos(angle)
    const s=edge?Math.sign(sin(angle))*(.94-.54*overhang):sin(angle)
    const color=tint(olive,roll(.77,1.24))
    // Pear-shaped floats at the visible blade bases.
    if(d<30&&i%3===1)strip(5,3,7,[.492,.397,.078],(u,v)=>{
     const r=.036*(.09+sin(PI*v))*(.63+.68*v)
     return [anchor.x+c*.043*v+r*cos(u*tau),anchor.y+.108*v,anchor.z+s*.043*v+r*sin(u*tau)]
    },true)
    // The centre rib stays taut while the edges fold over the current.
    const droop=.639+.261*sin(angle*2.1)
    strip(2,d>30?7:9,5,color,(u,v)=>{
     const side=u*2-1,turn=twist*v+.49*sin(v*7+angle)
     const width=breadth*(.043+sin(v*PI)**.73)*(.93+.16*cos(23*v+angle))
     const bend=length*v*(.34+.37*v)
     const offset=side*width*cos(turn)+.093*v*sin(angle+7*v)
     const rise=length*v*(1-droop*v)*lift+.071*v*sin(v*8+phase)
     const fold=width*(side*sin(turn)+side*side*(.19+.36*sin(21*v+angle)))
     const X=anchor.x+c*bend-s*offset,Z=anchor.z+s*bend+c*offset
     const px=edge?bound(X-x,overhang):max(12.06,min(20.38,X))
     const pz=edge?min(-24.75+.15*(Z+24.75),Z):max(-31.32,min(-27.97,Z))
     return [px,min(5.77,anchor.y+rise+fold),pz,side+.25*v]
    })
   }
  }
 }
 // Low clumps at the foot of the pane frame the sand without reaching
 // into the swimming lanes. Each blade grows from a single rock.
 for(const side of [-1,1])for(let i=0;i<8;i++){
  const x=center+side*(4.02-i*.244),d=roll(24.71,24.86)
  const r=roll(.14,.27),gap=i>1&&i<7,h=gap?.145:.128+.21*(1-i/8)
  rock(x,.165,-d,r,h,r*.71,tint(stone,roll(.83,1.36)),0,1)
  for(let j=0;j<9;j++){
   const a=j*2.4,lean=roll(.09,.354),rise=roll(.23,.8)*(1.04-i*.08)*(gap?.43:1)
   const green=pick([[.218,.365,.102],[.285,.34,.074],[.133,.276,.131]])
   strip(2,5,5,green,(u,v)=>{
    const width=(2*u-1)*.064*(.052+sin(v*PI)**.68)
    const dx=lean*cos(a)*v+.057*sin(a+v*7)*v+width
    return [x+dx,.116+h+rise*v-.09*v*v,-d+.116*sin(a)*v+.46*width,2*u-1+.25*v]
   })
  }
 }
 bed.finish()
}

// The turtle and each shoal pick a new outer stipe to turn beside.
// Some traversals double back through the middle, others skirt the glass.
// Keep the height wave on the same clock as the horizontal glide.
function traverse(o,t,seed,a,width,depth,y,rise){
 const p=o.position
 const yaw=forage(p,a,seed,width,.322,depth)
 const h=t*.413+seed
 p.set(center+p.x,y+rise*(.71*sin(h)+.29*cos(a)),p.z-26.28)
 o.rotation.set(.148*sin(a+h*.4),yaw,.177*cos(h)-.064*sin(a),'YZX')
}

export function buildKelp({k,material,animal,school,turtle,motion}){
 forest(k)
 farCanopy(k)
 k.flush(null,false,material(underCanopy,current))
 // The flippers have their own unobstructed lane, below the first shoal
 // and in front of the nearest blades, even at full extension.
 const green=animal(turtle,1.64,center,2.35,26.34)
 motion.push(t=>{
  const u=flow(swimTime(t,17,'glide'),17,.81)
  traverse(green,u,17,.227*u+1.57,2.246,.741,2.35,.452)
 })
 for(let i=0;i<17;i++){
  const upper=i<11,j=upper?i:i-11
  const row=j%3
  const fish=animal(school[upper?2:3],k.roll(.312,.46),center,upper?4:.8,26.34)
  const schoolId=upper?8:4,rank=Math.floor(j/3)
  const y=upper?3.71+.311*row:.674+.242*row
  motion.push(t=>{
   t=swimTime(t,schoolId,upper?'school':'graze',fish.userData)
   const clock=shoalTime(t,schoolId,rank,i)
   const u=t+.41*(clock-t)-rank*1.68-row*.39
   traverse(fish,u,schoolId,(upper?.346:.318)*u+(upper?3.29:5.08),
    2.52-.132*row,1.066-.084*row,y,upper?.176:.082)
   trim(fish)
  })
 }
}
