import {spongeBank} from './marine-detail.js'
import * as T from 'three'
const {PI,cos,sin,abs,min,max,pow,sqrt}=Math
const tau=2*PI
// A small two-deck privateer, heeled over to starboard. All spars,
// shrouds, ratlines and sails reference the same local attachment points.
export function galleon(k){
 const {add,line,ring,V,rod,grid,box,blob,colony,pick,tint,flush,rnd,roll}=k
 const frame=new T.Matrix4().compose(V(-.11,-.24,-14.02),new T.Quaternion().setFromEuler(new T.Euler(.21,-.257,-.062,'YZX')),V(1,1,1))
 const black=[.037,.035,.025],tar=[.153,.103,.061],oak=[.375,.234,.138],worn=[.499,.318,.175],rust=[.385,.126,.073],verdigris=[.139,.24,.181],brass=[.696,.447,.17],iron=[.086,.107,.118],hemp=[.268,.196,.115],blue=[.057,.138,.134]
 function timber(a,b,w,h,col=oak,kind=5){
  const axis=b.clone().sub(a),mid=a.clone().lerp(b,.5)
  const g=new T.BoxGeometry(axis.length(),w,h)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(1,0,0),axis.normalize()))
  return add(g.translate(...mid),col,kind)
 }
 const belt=(a,b,lo,hi,r,c=iron,m=11)=>{
  const p=a.clone().lerp(b,lo),q=a.clone().lerp(b,hi)
  rod(p,q,r,c,m,r,14)
 }
 const rope=(a,b,depth=.29,w=.019,c=hemp)=>{
  let mid=a.clone().lerp(b,.52);mid.y-=depth
  line([a,mid,b],w,c,3,14)
 }
 const bow=-8.05,stern=7.37
 const span=x=>2.35*pow(sin(PI*.5*min(1,max(0,(x-bow)/5.8))),.69)*(1-.29*min(1,pow(max(0,x/7.64),3)))
 const rake=x=>.94*pow(max(0,x/bow),4)+1.54*pow(max(0,x/stern),3)
 const hull=(x,y,side=1,pad=0)=>{
  const l=min(1,max(0,(1.22-y)/4.03)),q=x+(x<0?1.84:-1.46)*l*l
  const z=span(x)*(1-.847*l**3+.058*sin(l*PI*1.34))
  return V(q,y+rake(x)*(1-l*l),side*(z+pad))
 }
 const deck=(x,s=1,h=0)=>hull(x,1.46+h,s)
 k.frame=frame
 k.hull=hull
 const ports=[-5.85,-4.44,-3.02,-1.61,-.19,1.23,2.65,4.07,5.49,6.74]
 const trace=(x1,x2,h,side,offset=.04,n=36)=>Array.from({length:n+1},(_,i)=>hull(x1+(x2-x1)*i/n,h,side,offset))
 // Each port has a continuous return through the planking into the hold.
 // Coordinates are half-width, lintel, sill, depth and ambient exposure.
 // Behind the empty port the moray swings to starboard and down almost 90 cm.
 function gunport(G,i,near){
  const den=near&&i===4,n=den?9:near?4:1
  const rim=[[.49,.39,-.38,-.093,.36],[.484,.39,-.38,.043,.73],
   [.469,.377,-.368,.071,.96],[.371,.339,-.313,.072,.88],
   [.349,.316,-.302,.052,.66],[.348,.315,-.328,-.016,.49]]
  const inside=[rim.at(-1),[.371,.331,-.397,-.134,.31],[.414,.35,-.496,-.304,.16],
   den?[.536,.48,-1.18,-1.85,.038]:[.458,.384,-.544,-.686,.074]]
  for(const vertical of [false,true])for(const sign of [-1,1]){
   const phase=5.32*i+sign*2+(vertical?1:0)
   // Keep the end cuts flush at the four mitres. Shallow chips and uneven
   // arrises catch the light without changing the clear opening.
   function edge(rows,color,type){
    add(grid(n,rows.length-1,(u,v)=>{
     const [w,top,bottom,z]=rows[Math.round(v*(rows.length-1))]
     const chip=sin(PI*u)*(.006*sin(35*u+phase)+.003*cos(17*u-phase))
     const x=vertical?sign*w:w*(2*u-1),y=vertical?bottom+(top-bottom)*u:sign>0?top:bottom
     return G(x+(vertical?chip:0),y+(vertical?0:chip),z+chip)
    }),color,type,(_,y,z,j)=>rows[Math.floor(j/(n+1))][4]*(.71+.28*sin(PI*(j%(n+1))/n)))
   }
   edge(rim,tint(vertical?oak:worn,.72+.16*sin(phase)),vertical?6:5)
   edge(inside,tar,3)
  }
  const [w,top,bottom,d]=inside.at(-1)
  add(grid(2,2,(u,v)=>G(w*(2*u-1),bottom+(top-bottom)*v,d-.07*sin(u*PI)*sin(v*PI))),black,3,.054)
  if(!near)return
  for(const sign of [-1,1])for(const y of [.355,-.342]){
   const u=sign*(.312+.009*sin(i*5+y))
   rod(G(u,y,.03),G(u,y,.081),.024,verdigris,7,.022,7)
   rod(G(u,y,.073),G(u,y,.091),.017,brass,7,.011,6)
  }
  if(i<2||i>6)return
  // Compact clusters of fluted calcareous shells. Use independent phases,
  // never the hull generator's random stream, including for the algae.
  function cluster(x,y,angle,count){
   const key=17*i+31*x+2*y
   for(let j=0;j<count;j++){
    const r=.016+.008*cos(j*4.17+key),gap=(j-(count-1)*.5)*.032
    const a=x+gap*cos(angle)+.012*cos(3*j+key),b=y+gap*sin(angle)+.011*sin(2*j+key)
    const h=r*(.87+.28*sin(j+key))
    // Fold the shell inward at its mouth to expose a recessed dark aperture.
    add(grid(7,4,(u,v)=>{
     const t=u*tau+key+j,rad=r*[1.32,.94,.61,.38,.04][v*4]*(1+.095*sin(3*t+j))
     return G(a+rad*cos(t)+.14*r*v,b+rad*sin(t),.066+h*[-.94,.25,1.17,1.03,.06][v*4])
    }),tint([.623,.551,.41],.84+.15*sin(j+key)),3,(_,y,z,j)=>[.37,.7,1,.53,.072][Math.floor(j/8)])
   }
  }
  const s=i%2?-1:1
  cluster(.416*s,.07*sin(4*i),PI/2,den?9:4)
  cluster(-.167*s,-.341,0,den?6:3)
  if(den)cluster(-.414,.184,PI/2,5)
  for(let j=0;j<(den?6:3);j++){
   const phase=j*3.7+i,h=.068+.114*(.5+.5*cos(phase))
   add(grid(2,6,(u,v)=>{
    const blade=(u*2-1)*(.001+.013*sin(PI*v))
    return G(-s*(.394+.009*j)+blade+.036*v*sin(5*v+phase),-.173+.031*cos(phase)-v*h,
     .048+.086*v**.54+v*.014*sin(8*v+phase+u))
   }),tint([.153,.276,.14],.84+.23*sin(phase)),2,(_,y,z,j)=>.45+.5*Math.floor(j/3)/6)
  }
 }
 for(const side of [-1,1]){
  // Individual strakes break at gun ports and at the collapsed bow.
  for(let j=0;j<18;j++){
   const h=1.46-j*.226,holed=j>=2&&j<5
   const joints=[bow,...ports.flatMap(x=>[x-.367,x+.367]),stern]
   for(let i=0;i<joints.length-1;i++){
    // At the change in hull rake the lower edge of this strake otherwise
    // protrudes past the inner jamb and into the eel's path.
    const a=joints[i]+(side===1&&holed&&i===10?.079:0),b=joints[i+1]
    if(holed&&i%2)continue
    const breach=side===1&&((i>=3&&i<=6&&j>=8&&j<15)||((i===4||i===5)&&j===7)||(i>=15&&i<=17&&j>=8&&j<14))
    if(breach)continue
    const split=side===1&&((i===2||i===7||i===14||i===18)&&j>=8&&j<13)
    const c=pick(j===1||j===5||j===6?[blue,tar]:j>=13?[rust,tar]:j===2||j===4?[worn,oak]:j%3?[oak,oak]:[tint(oak,.796),tint(oak,.688)])
    const pad=roll(.015,.047)
    add(grid(i===0?10:4,3,(u,v)=>{
     const jag=split&&((u===1&&(i===2||i===14))||(u===0&&(i===7||i===18)))?roll(-.21,.21):0
     return hull(a+(b-a)*u*.992+jag,h-.214*v,side,pad+abs(jag)*.9)
    }),tint(c,roll(.84,1.12)),5,(x,y,z,i)=>(.92+.1*sin(i*.689))*max(.45,.83+.174*y))
   }
  }
  // Exposed inner frames under missing strips.
  for(let i=0;i<29;i++){
   const x=bow+.32+i*.526
   line([-2.32,-1.84,-.94,-.18,.161].map(y=>hull(x,y,side,-.095)),.084,tar,5,7)
  }
  for(const [h,r,c] of [[1.454,.1,tar],[1.51,.056,brass],[1.088,.038,brass],[.23,.05,worn],[-.02,.108,tar],[-.144,.035,brass],[-1.76,.08,tar]]){
   line(trace(bow,stern,h,side,.079),r,c,c===brass?7:5,44)
  }
  for(let i=0;i<ports.length;i++){
   const x=ports[i],p=hull(x,.658,side,.042),a=hull(x-.363,.658,side,.043),b=hull(x+.363,.658,side,.043)
   const right=b.clone().sub(a).normalize(),up=V(0,1,0)
   const f=V(-right.z*side,0,right.x*side)
   const G=(u,v,z)=>p.clone().addScaledVector(right,u).addScaledVector(up,v).addScaledVector(f,z)
   gunport(G,i,side===1)
   if(i===4&&side===1){
    // An empty, shadowed gun port in the waist of the ship.
    // Extend past the sill before turning, clear of the adjacent gun lid.
    k.den(G(0,-.038,.042).applyMatrix4(frame),-1.46,.123,3.14,3.72)
   }
   if(i===2||i===7||i===4)continue
   const tip=roll(.53,.921)
   // The muzzle rolls over into a deep bore. Its dark return has no cap
   // at the face, so the visible crescent follows the observer.
   const n=side===1?18:12
   const tube=[[-.41,.206,.17],[.035,.176,.65],[tip-.09,.144,.9],
    [tip-.04,.155,.78],[tip-.009,.161,.96],[tip,.151,.94],
    [tip,.117,.77],[tip-.012,.105,.45],[tip-.079,.105,.09],[tip-.312,.104,.026]]
   const point=(u,z,r)=>G(r*cos(tau*u),.029*(z+.41)/(tip+.41)+r*sin(tau*u),z)
   add(grid(n,tube.length-1,(u,v)=>{
    const [z,r]=tube[Math.round(v*(tube.length-1))]
    return point(u,z,r)
   }),iron,11,(_,y,z,j)=>tube[Math.floor(j/(n+1))][2])
   const base=G(0,.029*(tip+.1)/(tip+.41),tip-.31)
   add(new T.CircleGeometry(.113,n).rotateY(Math.atan2(f.x,f.z)).translate(...base),black,3,.048)
   // The reinforcing hoops have open centres so their end caps cannot
   // fill the bore when looking into a gun from the walkway.
   for(const [t,r] of [[.52,.194],[.754,.177],[.943,.175]]){
    const z=(tip+.41)*t-.41,h=t>.9?.028:.017
    add(grid(n,3,(u,v)=>point(u,z+(v*2-1)*h,r-(v===0||v===1?.041:0))),i%3?iron:brass,i%3?11:7)
   }
   if(i%3!==0){
    const pivot=G(0,.346,.069),end=G(0,roll(.68,.848),.53)
    const high=end.clone().sub(pivot),length=high.length()
    const normal=right.clone().cross(high).normalize(),across=high.clone().cross(normal).normalize()
    const lid=new T.Matrix4().makeBasis(across,high.normalize(),normal).setPosition(pivot)
    add(new T.BoxGeometry(.771,length,.068).translate(0,length*.5,0).applyMatrix4(lid),tar,5)
    for(const s of [-1,1]){
     add(new T.BoxGeometry(.059,length*.92,.022).translate(s*.258,length*.45,side*.043).applyMatrix4(lid),iron,11)
     for(const u of [.12,.81])rod(V(s*.258,length*u,side*.047).applyMatrix4(lid),V(s*.258,length*u,side*.064).applyMatrix4(lid),.014,brass,7,.011,6)
    }
   }
  }
  // Turned belaying posts on the waist and raised foredeck.
  for(const [a,b,n] of [[bow,-5,6],[-5,-3.91,3],[-1.92,1.27,7],[1.97,3.91,4]]){
   const points=[]
   for(let j=0;j<=n;j++){
    const x=a+(b-a)*j/n,p=deck(x,side,.025),r=j===0||j===n?.076:.048
    const t=p.clone().add(V(0,.54,.039*side))
    rod(p,t,r,tar,6,r*.83)
    belt(p,t,.74,.88,r*1.32,worn,5)
    if(r>.07)belt(p,t,.985,1.193,.103,brass,7)
    points.push(t)
   }
   line(points,.055,worn,5,n*2)
  }
 }
 // Curving main deck, transom, and shadowed inner hold.
 add(grid(68,18,(u,v)=>{
  const x=bow+(stern-bow)*u,p=deck(x)
  return V(p.x,p.y-.119,p.z*(2*v-1))
 }),oak,5)
 add(grid(46,4,(u,v)=>{
  const x=bow+(stern-bow)*u,p=hull(x,-1.71)
  return V(p.x,p.y,p.z*(2*v-1))
 }),black,3)
 add(grid(14,14,(u,v)=>{const p=hull(stern,-2.24+3.7*v);p.z*=u*2-1;return p}),tar,5)
 for(let i=0;i<32;i++){
  const x=-7.78+i*.469,p=deck(x)
  if(x>-4.71&&x< -3.2)continue
  timber(V(x,p.y-.09,-p.z),V(x,p.y-.09,p.z),.122,.14,tar)
 }

 // Quarter galleries, carved mouldings, missing panes and tiny lanterns.
 const aft=(u,v,s)=>V(3.86+u*3.5+.39*v,1.92+.98*u**1.5+v*1.48,s*(2.14-.34*u-.19*v))
 for(const side of [-1,1]){
  add(grid(18,6,(u,v)=>aft(u,v,side)),blue,5)
  for(const y of [0,.16,.87,.965,1]){
   const c=y===.965||y===0?tar:brass
   line(Array.from({length:14},(_,j)=>aft(j/13,y,side)),c===tar?.127:.041,c,c===tar?5:7,16)
  }
  const G=(u,v,out=.048)=>aft(u,v,side).add(V(0,0,out*side))
  for(let i=0;i<6;i++){
   const l=(i+.09)/6,r=(i+.89)/6
   add(grid(3,4,(x,y)=>G(l+(r-l)*x,.238+y*.539+.072*sin(PI*x))),i===4||i===1?[.23,.15,.055]:black,3)
   line([G(l,.225),G(l,.774),G((l+r)/2,.853),G(r,.774),G(r,.225)],.029,brass,7,14)
   if(i!==2&&i!==5){
    timber(G(l,.531,.069),G(r,.531,.069),.032,.036,worn)
    timber(G((l+r)/2,.239,.069),G((l+r)/2,.82,.069),.029,.035,worn)
   }
  }
  for(let j=0;j<=13;j++){
   if(j===6)continue
   const p=G(j/13,1,0),t=p.clone().add(j===5||j===7?V(.095,.119,.088*side):V(.05,.46,.03*side))
   rod(p,t,j%3?.047:.071,tar,6,.041)
   belt(p,t,.42,.67,.064,worn,5)
   if(j===0||j===13){
    const a=t.clone().add(V(0,.24,0)),b=t.clone().add(V(0,.53,0))
    rod(t,a,.039,brass,7)
    rod(a,b,.102,[.84,.427,.083],10,.169,6)
    rod(b,b.clone().add(V(0,.157,0)),.209,tar,5,.036,6)
    for(let i=0;i<6;i++)rod(a.clone().add(V(.1*sin(i*PI/3),0,.1*cos(i*PI/3))),b.clone().add(V(.17*sin(i*PI/3),0,.17*cos(i*PI/3))),.014,iron,11)
   }
  }
  for(const [a,b] of [[0,.31],[.604,1]]){
   line(Array.from({length:9},(_,j)=>G(a+(b-a)*j/8,1,0).add(V(.05,.46,.03*side))),.059,worn,5)
  }
  for(const x of [4.29,5.63,6.87]){
   const p=deck(x,side),q=hull(x,.986,side,.146)
   line([q,p.clone().add(V(.27,.12,.29*side)),p.clone().add(V(.33,.24,.11*side))],.054,brass,7)
  }
 }
 add(grid(20,12,(u,v)=>{let p=aft(u,1,1);p.z*=2.13*v-1.065;return p}),worn,5)
 for(const u of [0,1]){
  add(grid(10,4,(x,v)=>{let p=aft(u,v,1);p.z*=2*x-1;return p}),tar,5)
 }
 // Port-side staircase to the main deck.
 for(let i=0;i<10;i++)box(2.22+.183*i,1.61+i*.187,1.38,.243,.092,.66,worn,5)
 // Beakhead, stem curl, bowsprit and jib stays.
 const eye=V(-8.17,2.61,0),fore=V(-12.66,4.12,-.07)
 const stem=[V(-7.84,.82,0),eye,V(-9.34,2.71,0),V(-9.53,3.12,0),V(-9.26,3.31,0),V(-9.06,3.09,0)]
 line(stem,.177,oak,5,32)
 for(const side of [-1,1]){
  line(stem.map(p=>p.clone().add(V(0,.017,.18*side))),.054,brass,7,31)
  line([hull(-6.28,1.44,side),hull(-7.5,1.14,side),V(-9.44,2.95,.16*side)],.079,worn,5,17)
  rope(hull(-6.82,.51,side),fore,.309,.027)
 }
 const sprit=V(-6,2.26,0)
 rod(sprit,fore,.151,oak,5,.058,15)
 for(let i=0;i<4;i++)belt(sprit,fore,.29+.19*i,.31+.19*i,.147-i*.016,tar,3)
 // A heavy anchor hangs from the cathead. Flukes and stock lie on different axes.
 const hawse=hull(-6.92,.98,1,.19)
 ring(...hawse,.174,.06,brass,7,-.67)
 const head=hawse.clone().add(V(-.39,-.58,.37)),heel=head.clone().add(V(.17,-1.22,.19))
 line([hawse,head.clone().add(V(-.021,.22,.03)),head],.052,tar,3)
 ring(...head,.151,.045,iron,11)
 rod(head,heel,.075,iron,11,.09)
 timber(head.clone().add(V(-.51,-.36,.14)),head.clone().add(V(.62,-.21,-.08)),.092,.088,worn)
 for(const s of [-1,1]){
  const q=heel.clone().add(V(.65*s,.48,.11))
  line([heel,heel.clone().add(V(.38*s,.084,.065)),q],.081,iron,11)
  add(new T.ConeGeometry(.19,.438,4).rotateZ(-s*.28).translate(...q),iron,11)
 }

 function shrouds(x,end,width,n){
  for(const s of [-1,1]){
   const cords=[]
   for(let i=0;i<=n;i++){
    const f=i/n-.5,a=deck(x+width*f,s,.14),b=end.clone().add(V(f*.64,-.11,s*.194))
    a.z+=s*.105
    rod(a,b,.018,hemp,3,.012,5)
    if(s>0){
     const d=V(0,.12,0)
     rod(a,a.clone().add(d),.078,tar,5)
     ring(...a.clone().add(d),.056,.015,worn,5)
    }
    cords.push([a,b])
   }
   const rows=Math.floor((end.y-1.56)/.251)
   for(let i=1;i<rows;i++){
    const q=i/rows
    const at=index=>cords[index][0].clone().lerp(cords[index][1],q)
    if(s<0&&i%2)continue
    if(x<0&&i>5&&i<9){rope(at(0),at(2),.116,.009);continue}
    rope(at(0),at(n),.034,.01)
   }
  }
 }
 function mast(base,peak,r,levels){
  rod(base,peak,r,oak,6,r*.59,18)
  for(let i=1;i<=levels;i++){
   const u=i/(levels+1)
   belt(base,peak,u-.013,u+.014,r*(1.158-.447*u),tar,3)
  }
 }
 const root=V(.15,1.23,-.36),tip=V(.88,8.12,-.4)
 const stub=V(-4.33,1.46,.02),split=V(-4.85,4.6,-.06)
 mast(root,tip,.206,6);mast(stub,split,.164,4)
 const mid=root.clone().lerp(tip,.806)
 shrouds(.72,mid,2.81,7);shrouds(-4.54,split,1.88,5)
 const top=mid.clone().add(V(0,.39,0))
 rod(mid,top,.356,tar,5,.649,23)
 belt(mid,top,.85,1,.667,worn,5)
 for(let i=0;i<16;i++){
  let a=top.clone().add(V(.608*cos(tau*i/16),0,.608*sin(tau*i/16)))
  rod(a,a.clone().add(V(0,.33,0)),.027,oak,6)
 }
 add(new T.TorusGeometry(.61,.036,5,28).rotateX(PI*.5).translate(top.x,top.y+.33,top.z),brass,7)
 const fallen=V(-8.06,2.04,.32)
 mast(split,fallen,.136,4)
 for(let i=0;i<9;i++){
  const a=split.clone().add(V(.099*cos(i*2.4),-.125,.099*sin(i*2.4)))
  rod(a,a.clone().add(V(roll(-.21,.18),roll(.18,.54),0)),.046,worn,6,.004,5)
 }
 const aftTip=V(6.84,6.46,-.148)
 mast(V(5.64,3.81,-.09),aftTip,.122,3)
 rope(fore,split,.58,.028);rope(split,tip,.94,.023)
 rope(fore,tip,1.69,.017)
 rope(mid,aftTip,.74,.017)
 for(const side of [-1,1]){
  rope(aftTip,aft(.97,1,side),.21,.022)
  rope(tip,aft(.54,1,side),1.36,.023)
  rope(mid,deck(-3.11,side),.64,.02)
 }
 // Each cloth panel has two bevelled spars, curved seams, hanging strips,
 // scalloped foot and fraying. The crest is painted in the sail coordinates.
 function canvas(a,b,fall,kind,skew,damage){
  rod(a,b,.079,oak,5,.066,14)
  for(const f of [.05,.27,.5,.73,.95])belt(a,b,f-.009,f+.009,.088,tar,3)
  const point=(u,v)=>{
   const p=a.clone().lerp(b,u)
   const hem=1-.135*sin(PI*u)-damage*(.049*sin(22.*u)+.057*cos(41*u)+.085*sin(126*u)+.11*max(0,sin(55*u))**8)
   p.y-=fall*v*(1+(hem-1)*v**6)
   p.z+=.12+.67*sin(PI*v*.855)*sin(PI*u)+.076*sin(12*PI*u+.86*v)
   p.x+=skew*v+v*(u-.5)*.44
   return p
  }
  const n=kind===9?152:89,m=kind===9?33:21
  add(grid(n,m,point),(x,y,z,i)=>[i%(n+1)/n,Math.floor(i/(n+1))/m,damage],kind)
  return point
 }
 const main=canvas(V(-2.91,6.07,1.33),V(3.81,6.81,-1.42),3.78,9,-.334,.48)
 const torn=canvas(V(-7.41,3.37,.93),V(-3.36,5.04,-.97),2.27,8,-.218,1.)
 const miz=canvas(V(4.32,4.51,-.39),V(6.84,6.11,.23),1.489,8,.12,.63)
 for(const [fn,peak,x] of [[main,tip,.65],[torn,split,-4.75]]){
  for(const s of [-1,1]){
   const u=s<0?0:1
   rope(peak,fn(u,0),.22,.016)
   rope(fn(u,0),deck(x+s*2.13,1),.29,.014)
   rope(fn(u,1),deck(x+s*1.86,1),.19,.016)
  }
 }
 const flag=grid(56,12,(u,v)=>V(tip.x+u*(2.13-.24*v+.15*sin(34*v)),tip.y-.76*v-.134*u+.164*sin(u*4.69),tip.z+.26*sin(7*u+v)))
 add(flag,(x,y,z,i)=>[(i%57)/56,Math.floor(i/57)/12,0.12],12)
 for(let i=0;i<34;i++){
  const x=roll(-7.8,7.32),h=pick([1.429,.027,-.14,-1.6])
  if(x>3.5&&h>1)continue
  const p=hull(x,h,1,.092)
  const behindLobster=Math.abs(x+3.02)<.73&&h<.2
  colony(...p,roll(.16,.56)*(behindLobster?.39:1),i%6===0)
 }
 for(let j=0;j<123;j++){
  const p=hull(roll(-7.69,7.13),pick([1.445,-.143,.238]),1,.101)
  const r=roll(.027,.132)
  blob(...p,r*1.48,r*.64,r,pick([verdigris,tar,worn]),0,0)
 }

 // Broken gallery floor and twin stair strings. The catwalk has lost
 // the middle panel of its balustrade and the boarding net is slack.
 for(const z of [1.052,1.692]){
  timber(V(2.042,1.41,z),V(4.21,3.46,z),.126,.108,tar)
 }
 line([V(2.29,1.66,1.695),V(2.25,2.07,1.695),V(4.38,4.109,1.881)],.033,worn,5)
 for(let i=0;i<5;i++){
  const p=deck(-1.19+.396*i,1,.046)
  const q=p.clone().add(V(roll(-.43,.14),roll(.026,.34),.036))
  rod(p,q,.054,tar,6,.029)
 }
 for(const [u,d] of [[.07,.92],[.97,1.35]]){
  const p=aft(u,.02,1)
  rope(p,p.clone().add(V(-d,-1.88,.78)),1.06,.034,tar)
 }
 // Aquatic growth concentrates around timbers and breaks. Small clusters
 // of encrusting shells sit between the rail and the long fronds.
 const mosses=[[.18,.265,.118],[.29,.367,.217],[.09,.185,.12],[.312,.283,.11]]
 const shells=[[.526,.453,.336],[.403,.378,.327],[.299,.281,.206]]
 function fouled(p,size,count,drift=-.17){
  for(let j=0;j<count;j++){
   const x=p.x+roll(-.335,.335)*size,y=p.y+roll(-.074,.066),z=p.z+roll(-.043,.024)
   const w=roll(.036,.108)*size
   blob(x,y,z,w*1.66,w*.74,w,pick(mosses),0,1)
   if(j%2===0){
    const q=V(x,y+.029,z+.045),r=roll(.015,.039)*size
    rod(q,q.clone().add(V(.008,.028,.041)),r,pick(shells),5,r*.72,5)
   }
   if(j%3)continue
   const len=roll(.16,.964)*size,b=roll(1,8),wid=roll(.012,.039)*size
   add(grid(2,8,(u,v)=>V(x+wid*(2*u-1)*(1-v*v)+(.091*sin(6*v+b)+drift)*v,y-v*len,z+.04+.144*v+.037*sin(v*8+b+u))),pick(mosses),2)
  }
 }
 for(const [x,h,r] of [[-6.14,1.41,1.17],[-4.68,-.07,1.12],[-3.71,1.41,.75],[-2.1,.087,.87],[.47,1.48,.81],[1.45,.03,.92],[3.56,1.38,1.28],[6.03,1.49,1.16],[4.47,-.16,.88]]){
  // Sweep the two longest fronds above the occupied port away from the eel.
  fouled(hull(x,h,1,.152),r,17,x===.47?.137:-.17)
 }
 for(const u of [.17,.37,.916]){
  fouled(aft(u,.997,1).add(V(0,.034,.107)),roll(.84,1.29),14)
 }
 for(const [x,y,z] of [[-6.64,3.61,.702],[1.01,6.49,-.266],[.162,6.48,.05],[-2.57,6.28,1.21]]){
  fouled(V(x,y,z),.687,12)
 }

 flush(frame)
 // Broken timbers and rock rubble spilling across the shallows.
 const slate=[[.141,.226,.214],[.104,.237,.206],[.238,.303,.263]]
 for(let i=0;i<47;i++){
  const x=roll(-9.8,7.71),z=-10.793+.27*x+roll(-.36,1.3)
  const y=-1.993-.048*x, r=roll(.26,.787)*(x<-4.8?1.42:1)
  blob(x,y,z,r*1.616,r*.88,r*1.32,pick(slate),0,3)
  if(i%3===1)colony(x,y+.701*r,z,r*.822,i%2===0)
 }
 for(let i=0;i<120;i++){
  const x=roll(-11,11),z=roll(-10.1,-3.86),h=-1.91-.034*x,r=.064+.58*pow(rnd(),3)
  blob(x,h,z,r*1.52,r*.81,r,pick(slate),0,1)
  if(i%6===1&&r>.193)colony(x,h+.61*r,z,roll(.29,.94),i%4===1)
 }
 for(let i=0;i<21;i++){
  const x=roll(-9.65,6.38),z=roll(-11.1,-6.09)
  const p=V(x,-1.837-.041*x,z)
  timber(p,p.clone().add(V(roll(.487,2.46),roll(-.13,.116),roll(-.76,.98))),roll(.064,.196),roll(.11,.357),pick([oak,worn,tar]))
 }
 for(const s of [-1,1])for(let i=0;i<27;i++){
  const x=s*roll(8.23,14.76),z=roll(-16.8,-6.62),y=-2.043-.051*x,r=roll(.54,1.77)
  blob(x,y,z,r*1.41,r,r*1.2,pick(slate),0,3)
  if(i%3===1)colony(x,y+.89*r,z,roll(.45,1.36),i%2===1)
 }
 spongeBank(k,[[-6.87,-1.51,-10.82,1.34],[-5.71,-1.57,-10.54,.73],
  [4.29,-2.04,-8.54,1.16],[6.74,-1.96,-8.77,1.53]])
 // Split casks among the ballast, with sprung staves and surviving hoops.
 for(const [x,y,z,yaw,lean] of [[-3.84,-1.53,-8.33,.63,1.32],[-4.65,-1.54,-9.19,.39,.27]]){
  const local=g=>g.rotateX(lean).rotateY(yaw).translate(x,y,z)
  for(let i=0;i<16;i++){
   const height=i===6?.48:i===7?.74:1
   const g=grid(2,7,(u,v)=>{
    const a=tau*(i+.97*u)/16,r=.361+.072*sin(PI*height*v)
    return V(cos(a)*r,1.11*(height*v-.5),sin(a)*r)
   })
   add(local(g),i%3?oak:worn,5)
  }
  for(const t of [.093,.316,.816]){
   const hoop=new T.TorusGeometry(.366+.072*sin(PI*t),.026,5,24)
   add(local(hoop.rotateX(PI*.5).translate(0,1.11*(t-.5),0)),rust,11)
  }
  add(local(new T.CircleGeometry(.381,16).rotateX(PI*.5).translate(0,-.489,0)),tar,5)
 }
}
