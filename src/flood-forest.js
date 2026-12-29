import * as T from 'three'
import {riverShadows} from './pirarucu.js'
import {leafBatch,riverCut,cutSkin,snags,riverPlants} from './amazon-understory.js'

const {PI,sin,cos,min,max,abs,floor,hypot}=Math
const tau=2*PI,water=2.48
const clamp=(x,a,b)=>max(a,min(b,x))
const bed=(x,z)=>.168+.023*sin(1.36*x+2.52*z)+.021*cos(2.95*x-.94*z)+.009*sin(5.43*x+2.1*z)
const bark=[[.344,.203,.125],[.264,.165,.114],[.304,.204,.143],[.263,.194,.132]]
const jade=[[.095,.315,.149],[.24,.4,.105],[.122,.364,.173],[.088,.269,.107],[.33,.467,.144]]

// Cast contact shadows once, directly onto the river bed. The elongated
// shadow of a prop root follows its actual curve all the way into the sand.
function contactMap(){
 const width=512,height=256
 const pixels=new Uint8Array(width*height).fill(255)
 const map=new T.DataTexture(pixels,width,height,T.RedFormat)
 map.minFilter=map.magFilter=T.LinearFilter
 map.needsUpdate=true
 function shade(x,z,rx,rz,strength){
  const a=(x+8)*32-.5,b=(z+8)*32-.5,w=rx*32,d=rz*32
  for(let j=max(0,floor(b-d));j<=min(height-1,b+d);j++){
   for(let i=max(0,floor(a-w));i<=min(width-1,a+w);i++){
    const fall=max(0,1-((i-a)/w)**2-((j-b)/d)**2)
    const at=i+j*width
    pixels[at]=min(pixels[at],255*(1-strength*fall*fall))
   }
  }
 }
 return {shade,map}
}

// Lighting is fixed to the exhibit even if the gallery is rotated in the world.
const vertex=`
 forestLight=normalize(mat3(modelMatrix)*vec3(-.53,.81,-.31));
`
const light=`
 vec2 shaft=L.xz+vec2(.654,.383)*L.y;
 float wet=1.-smoothstep(2.46,2.494,L.y);
 float back=smoothstep(1.,8.,-L.z);
 float spots=n(shaft*1.17+.052*sin(.41*t+L.y));
 spots=.54*spots+.29*n(shaft*3.38+vec2(.022*t,0.))+.17*n(shaft*8.7);
 float dap=smoothstep(.365,.692,spots);
 float sunPatch=.27+.94*dap;
 float film=textureLod(lightMap,shaft*.143+.011*spots,1.6).r;
 float beam=wet*(.52*film+.22*dap);
 vec3 shade=vec3(.4,.45,.39);
 vec3 warm=vec3(1.,.903,.673)*sunPatch;
`
const mist=`
 float amber=smoothstep(-.2,2.5,L.y);
 vec3 river=mix(vec3(.031,.143,.136),vec3(.174,.35,.268),amber);
 river+=vec3(.144,.104,.044)*dap*amber;
 vec3 below=col*mix(vec3(.82,.92,.963),vec3(.99,1.,1.),amber);
 col=mix(mix(col,vec3(.232,.377,.29),.085*back),
    mix(below,river,.056+back*(.43-.095*amber)),wet);
`
const wood=`
 // Axial coordinates follow every kink in the trunk. Fractured ridges
 // broaden towards the root flares and disappear on thin vine tips.
 vec2 uvBark=U*vec2(29.,4.9);
 uvBark.x+=.84*n(uvBark*.288)+.29*n(uvBark*.97);
 float cut=.66*n(uvBark)+.34*n(uvBark*vec2(2.81,1.48));
 float grain=texture(randomMap,uvBark*vec2(.013,.022)).r;
 float ridge=smoothstep(.24,.51,cut);
 vec2 bank=L.xy+vec2(.56,.23)*L.z;
 float lichen=.68*n(bank*4.6)+.32*n(bank*17.3);
 float fibre=valueOf(habitatTex(vec2(0.),U*vec2(1.04,.69)+.017*cut));
 float furrow=1.-smoothstep(.16,.339,cut+.23*fibre);
 float raised=smoothstep(.156,.345,fibre+.087*grain);
 vec3 face=microNormal(P,norm,.0051*ridge+.0016*grain+.003*lichen+.013*fibre-.006*furrow);
 float direct=sat(dot(face,forestLight));
 float moss=smoothstep(.54,.765,lichen+.15*top+.09*wet);
 vec3 base=mix(B,vec3(.224,.293,.094)*(.58+.73*grain),moss);
 base*=.426+.311*ridge+.217*grain+.16*lichen+.42*raised-.217*furrow;
 base+=vec3(.164,.158,.098)*raised*smoothstep(.45,.812,lichen);
 float band=1.-smoothstep(.02,.201,abs(2.53-L.y)+.026*grain);
 float sheen=pow(sat(dot(reflect(rd,face),forestLight)),15.);
 col=base*(shade+.26*top+warm*direct+beam)*(.9-.32*band+.18*ridge);
 col+=vec3(.4,.38,.27)*(.15*band+.5*wet+.11)*sheen;
 col*=.54+.46*smoothstep(.1,.54,L.y);
`
const shadows=`
 uniform sampler2D riverShade;
 uniform vec3 swimShadow[${riverShadows.length*3}];
 vec2 foot(vec3 body){
  return body.xz+max(.0,body.y-.17)*vec2(.41,.237);
 }
 float distanceToSegment(vec2 p,vec2 a,vec2 b){
  vec2 span=b-a;
  return length(p-a-span*sat(dot(p-a,span)/max(.0001,dot(span,span))));
 }
 float fishShade(vec3 a,vec3 b,vec3 c,float r){
  vec2 centre=foot(b);
  float size=r+.26*b.y;
  // Reject distant fragments before projecting both ends of the fish.
  // Four radii cover eight spine segments and their oblique projection.
  float reach=size+4.*r;
  if(dot(L.xz-centre,L.xz-centre)>reach*reach)return 0.;
  float delta=min(distanceToSegment(L.xz,foot(a),centre),distanceToSegment(L.xz,centre,foot(c)));
  return (1.-smoothstep(.0,size,delta))*r/max(.01,size);
 }
`
const gravel=`
 vec2 bank=L.xz+L.y*vec2(.63,.21);
 vec3 sand=habitatTex(vec2(1.,1.),bank*.611);
 float grain=texture(randomMap,bank*.652).r;
 float grit=.48*n(bank*24.)+.31*n(bank*62.)+.21*grain;
 float silt=n(bank*1.67+.51*grit);
 // The shallow sand ridges follow bends in the channel and fade out
 // between gravel patches. Their fine grain filters down at the far bank.
 vec2 flow=bank+vec2(.163*sin(1.26*L.z),.132*sin(2.71*L.x-.62*L.z));
 float bar=smoothstep(.36,.827,.67*n(flow*vec2(.67,1.42))+.41*silt);
 float ripple=sin(flow.y*34.+4.3*n(flow*1.86)+.619*grit);
 float ridge=bar*(1.-smoothstep(.089,.727,abs(ripple-.498)));
 float shadeMap=texture(riverShade,(L.xz+8.)/vec2(16.,8.)).r;
 float pebble=step(.5,U.x);
 float contact=mix(shadeMap,1.,pebble*.91);
 float swimmers=${riverShadows.map((radius,i)=>
  `fishShade(swimShadow[${3*i}],swimShadow[${3*i+1}],swimShadow[${3*i+2}],${radius})`).join('+')};
 contact*=1.-.62*sat(swimmers);
 vec3 face=microNormal(P,norm,.003*grit+.005*valueOf(sand)+.0038*ridge*(1.-pebble));
 float direct=sat(dot(face,forestLight));
 vec3 base=B*(.56+.86*sand)*(.55+.46*grit+.26*silt+.137*grain);
 base*=1.+(bar*.158+.096*ridge-.047)*(1.-pebble);
 base*=mix(1.,U.y,pebble);
 col=base*(shade+.14*top+.69*warm*direct+beam)*contact;
 col*=1.-.41*smoothstep(4.9,8.,-L.z);
 ${cutSkin}
`
const foliage=`
 bool strap=U.x>3.5;
 bool dry=U.x>6.5;
 float side=abs(U.x-(dry?8.:strap?5.:0.)),v=U.y;
 float vein=side;
 float ribs=abs(fract(10.*v-1.83*side-.45*side*side)-.5);
 float rim=smoothstep(.72,1.,side);
 // Radial veins of a water lily continue right up the turned-up margin.
 if(U.x>1.5&&!strap){
  vein=abs(fract(24.*(U.x-2.))-.5)*v;
  ribs=abs(fract(v*17.+.64*vein)-.5);
  rim=smoothstep(.88,.98,v);
 }
 float midrib=1.-smoothstep(.013,.045+fwidth(vein),vein);
 float striae=(1.-smoothstep(.013,.071+fwidth(ribs),ribs))*(1.-smoothstep(.11,.5,fwidth(ribs)));
 float speckle=n(L.xz*104.+L.y*77.);
 // Filter the fine fibres at walking distance, keeping the midrib and
 // larger secondary veins readable through the water. Fallen leaves
 // gradually lose their waxy highlights.
 vec2 scan=vec2(side*(1.-.37*v)+.018*speckle,v);
 vec3 fibre=texture(randomMap,scan*vec2(.164,.0091)).rgb;
 float scar=smoothstep(.64,.92,.52*speckle+.473*fibre.r);
 vec3 base=B*(.589+.239*v+.151*speckle+.19*striae+.138*rim+.338*fibre.g);
 base+=vec3(.075,.078,.017)*midrib;
 base=mix(base,base*vec3(1.14,.68,.54),.46*scar);
 if(strap)base*=.397+.686*smoothstep(.0,.584,v);
 float through=abs(dot(forestLight,norm));
 float glint=pow(sat(dot(forestLight,reflect(rd,norm))),17.)*(dry?.06:strap?.61:1.);
 float edge=pow(sat(1.+dot(norm,rd)),3.);
 col=base*(shade+.17+warm*(.24+through)+beam);
 col+=vec3(.54,.65,.43)*(.49*glint+.072*edge)*(.42+dap);
 col+=vec3(.113,.109,.028)*sunPatch*rim;
`
const wind=`
 if(U.x>3.5&&U.x<6.5){
  float current=t*.767+L.x*2.11+L.z*.64;
  float bend=U.y*U.y;
  p.x+=bend*(.019*sin(current)+.009*sin(current*2.1+L.y));
  p.z+=bend*.011*cos(.87*current);
 }else if(L.y>2.72){
  float phase=1.26*L.x+.76*L.z+1.34*L.y+t*1.16;
  float breeze=.023*sin(phase)+.012*sin(2.2*phase-.46*t);
  p.x+=U.y*breeze;
  p.y+=U.y*breeze*(.48+U.x*.42);
  p.z+=U.y*.012*cos(phase);
 }else if(U.x>1.5&&U.x<3.5)p.y+=.006*sin(.88*t+L.x*3.+L.z*4.);
`

// Each branch carries its own longitudinal coordinates. Leaf positions use
// the same parameterisation as their parent, so stems meet at the nodes.
function grove(k,shade){
 const {V,roll,pick,tint,add,grid}=k
 const sprays=[],rosettes=[],runners=[],tips=[],trunks=[]
 function limb(points,r0,r1,col,slices=9,sides=7,flare=0,random=roll){
  const path=new T.CatmullRomCurve3(points),rings=[]
  const phase=random(0,tau)
  let axis=V(1,0,0),along=random(0,2)
  for(let j=0;j<=slices;j++){
   const v=j/slices,center=path.getPoint(v),heading=path.getTangent(v)
   if(abs(axis.dot(heading))>.99)axis=V(0,0,1)
   axis=axis.clone().addScaledVector(heading,-axis.dot(heading)).normalize()
   const out=V().crossVectors(axis,heading)
   const swollen=flare*(1-v)**4
   const radius=(r0*(1-v)+r1*v)*(1+swollen+.073*sin(phase+8*v))
   if(j)along+=center.distanceTo(rings[j-1].center)
   rings.push({center,axis,out,radius,along,swollen})
   if(center.y<1.6){
    const r=radius*2.52+.046+.28*center.y
    shade(center.x+.36*center.y,center.z+.21*center.y,r,r,.81/(1+center.y))
   }
  }
  const g=grid(sides,slices,(u,v)=>{
   const {center,axis,out,radius,swollen}=rings[Math.round(v*slices)]
   const a=tau*u+v*.39
   const r=radius*(1+(.081+.32*swollen)*sin(5*a+phase+1.4*v)+.073*cos(3*a-5*v))
   return center.clone().addScaledVector(axis,r*cos(a)).addScaledVector(out,r*sin(a))
  })
  add(g,col)
  const {uv,normal}=g.attributes
  for(let j=0;j<=slices;j++){
   const start=j*(sides+1),end=start+sides
   const n=V().fromBufferAttribute(normal,start).add(V().fromBufferAttribute(normal,end)).normalize()
   normal.setXYZ(start,...n);normal.setXYZ(end,...n)
   for(let i=0;i<=sides;i++)uv.setXY(start+i,tau*r0*i/sides,rings[j].along)
  }
  // Seal broken ends without blending a flat cap into the bark normals.
  const end=rings[slices].center
  if(end.y>.23&&end.y<water&&r1>.004){
   const cap=[],first=slices*(sides+1)
   for(let i=1;i<sides-1;i++)cap.push(first,first+i,first+i+1)
   g.setIndex([...g.index.array,...cap])
  }
  return path
 }
 // Alternate solid buttresses and hollow arches. The side trees send
 // their roots down the long axis of the tank, away from the fish.
 const trees=[
  [-7.49,-1.66,.26,1.14],[-7.44,-4.49,.32,.57],
  [-5.37,-6.53,.427,1.14],[-3.46,-7.48,.175,-.4],
  [-1.22,-7.28,.226,-1.12],[1.44,-7.51,.159,.57],
  [3.69,-6.71,.382,-.97],[5.92,-7.09,.241,.46],
  [7.49,-4.93,.324,-.86],[7.43,-2.05,.272,-1.31]
 ]
 for(const [x,z,r,lean] of trees){
  const edge=abs(x)>7,dir=Math.sign(x),tone=pick(bark)
  const stem=limb([V(x,.088,z),V(x+.04,1.21,z+.116),V(x+.05*lean,2.9,z-.04),
   V(x+.38*lean,4.2,z+.27),V(x+.76*lean,4.93,z+.34),V(x+lean,5.791+.17*sin(5*x),z+.51)],
   r,r*.124,tone,18,12,.61)
  tips.push(stem.getPoint(1))
  trunks.push(stem)
  for(let j=0;j<7;j++){
   const a=tau*j/7+roll(-.24,.24),dx=cos(a),dz=sin(a)
   const attach=stem.getPoint(roll(.244,.518)),len=roll(1.07,2.37)
   function node(d,h,twist=0){
    const spread=d*len
    return edge?V(x+.322*dx*d+twist*.41,h,clamp(z+spread*dz,-7.77,-.198)):
      V(clamp(x+spread*dx,-7.76,7.76),h,clamp(z+.72*spread*dz+twist,-7.77,-5.698))
   }
   const root=limb([attach,node(.23,attach.y*.65,.075),node(.48,roll(.57,1.02),-.12),
    node(.74,.26,.115),node(1,.104)],r*roll(.44,.72),.031,tint(tone,.83),9,7)
   for(let i=0;i<2;i++){
    const u=roll(.29,.69),p=root.getPoint(u),q=node(roll(.68,1),.108,roll(-.49,.49))
    if(edge)q.z=clamp(q.z+roll(-.53,.53),-7.87,-.114)
    const mid=p.clone().lerp(q,.58)
    mid.y+=roll(-.15,.18)
    limb([p,mid,q],roll(.038,.064),.009,tone,5,5)
   }
  }
  // Forks reach into the light. Ferns take root in their damp crotches.
  for(let j=0;j<4;j++){
   const anchor=stem.getPoint(.596+.085*j),a=roll(-1.32,1.32)
   let dx=(j%2?-1:1)*roll(.82,2.31),dz=sin(a)*1.45
   if(abs(anchor.x+dx)>7.66)dx*=-1
   if(anchor.z+dz< -7.61||anchor.z+dz>-.27)dz*=-1
   const tip=V(anchor.x+dx,clamp(anchor.y+roll(.42,1.31),4.19,5.72),anchor.z+dz)
   const joint=anchor.clone().lerp(tip,.54)
   joint.y-=roll(.077,.38);joint.z+=roll(-.135,.135)
   const fork=limb([anchor,joint,tip],r*.52,.018,tone,8,7)
   sprays.push(tip)
   if(j<2)rosettes.push(fork.getPoint(.29))
   for(const side of [-1,1]){
    const p=fork.getPoint(roll(.47,.85)),q=p.clone().add(V(dx*.316,roll(.11,.52),dz*.24+.49*side))
    const end=V(clamp(q.x,-7.69,7.69),min(5.69,q.y),clamp(q.z,-7.62,-.34))
    limb([p,p.clone().lerp(end,.38).add(V(.067,-.083,0)),end],.041,.007,tone,4,5)
    sprays.push(end)
   }
   if(j===1||j===3){
    const p=fork.getPoint(.83),drop=roll(.78,p.y-3.02)
    const curl=V(roll(-.44,.44),0,roll(-.22,.22))
    const pts=Array.from({length:7},(_,i)=>{
     const u=i/6
     return V(p.x+curl.x*u+.063*sin(u*9),p.y-drop*u,p.z+curl.z*u+.064*sin(u*7))
    })
    runners.push(limb(pts,.022,.007,[.198,.245,.068],14,5))
    const loop=stem.getPoint(.623),bight=p.clone().lerp(loop,.48)
    bight.y=roll(2.98,3.52)
    limb([p,bight,loop],.028,.019,tone,15,5)
   }
  }
 }
 // A pale, fallen crown spans the back bank; smaller broken branches
 // protrude from the submerged wood rather than standing on their own.
 const old=[.414,.31,.206]
 const log=limb([V(5.72,.248,-6.21),V(4.75,.56,-6.04),V(2.65,.775,-5.92),
  V(.91,1.33,-6.58),V(-.31,1.29,-6.319),V(-1.92,1.82,-6.04)],.26,.049,old,29,11)
 for(let i=0;i<11;i++){
  const p=log.getPoint(.14+.075*i)
  const q=V(p.x-roll(.62,1.47),i%3===0?.129:min(2.29,p.y+roll(.14,.92)),p.z-.36)
  const mid=p.clone().lerp(q,.64)
  mid.y+=roll(-.21,.25);mid.z+=roll(-.21,.29)
  limb([p,mid,q],.079,.011,old,7,6)
  // Split away from the branch in a single direction. A short parent
  // used to send the terminal twig sharply back towards its own base.
  const tip=mid.clone().add(V(-.384-.119*cos(i*2.4),.276+.112*sin(i*2.2),.217))
  const turn=mid.clone().lerp(tip,.46).add(V(-.055,-.04,.045))
  limb([mid,turn,tip],.034,.007,old,4,5)
 }
 const sockets=snags(limb,trunks,log)
 return {sprays,rosettes,runners,tips,sockets}
}

function riverBed(k,shade){
 const {V,add,blob,grid,roll,pick,tint}=k
 add(grid(76,42,(u,v)=>{
  const x=16*u-8,z=-8*v
  return V(x,Math.min(bed(x,z),.121+.371*abs(z)),z)
 }),[.601,.476,.321])
 const tones=[[.494,.413,.329],[.384,.342,.308],[.259,.253,.211],[.687,.629,.51],[.62,.424,.287]]
 // Exposed gravel bars alternate with fine sand. Leave pale openings
 // between them so the soft moving shadows remain easy to see.
 for(let bar=0;bar<29;bar++){
  const x0=roll(-7.61,7.61),z0=roll(-7.76,-.42)
  for(let i=0;i<16;i++){
   const x=x0+roll(-.75,.75),z=z0+roll(-.374,.374)
   const r=i===0?roll(.114,.21):roll(.021,.103)
   if(abs(x)>7.98-1.28*r||z>-.018-1.28*r||z< -7.98+1.28*r)continue
   const w=r*roll(.63,.98),h=r*roll(.31,.59)
   const y=bed(x,z)+.012
   blob(x,y,z,r,h,w,tint(pick(tones),roll(.74,1.21)),1,r>.129?1:0)
   shade(x+.34*h,z+.21*h,r*1.91,w*1.94,.76)
  }
 }
}

function crown(k,{sprays,rosettes,runners,tips,sockets},shade){
 const {V,roll,pick,tint,grid,add}=k
 const leaves=leafBatch(k)
 // Water lily pads use polar coordinates above the blades' signed UVs.
 function pad(n,m,fn,col){
  const g=add(grid(n,m,fn),col)
  const {uv}=g.attributes
  for(let i=0;i<uv.count;i++){
   const u=i%(n+1)/n
   uv.setXY(i,2+u,floor(i/(n+1))/m)
  }
 }
 function blade(p,a,len,lift,arch,width,col,steps=4,twist=.26){
  const dx=cos(a),dz=sin(a),bend=roll(-.21,.21)
  leaves.blade(steps,(t,v)=>{
   const w=width*(.025+sin(PI*v)**.75)*(1.17-.32*v)
   const across=t*w+len*bend*v*v
   const y=p.y+lift*v+4*arch*v*(1-v)+w*(t*twist*(1-1.56*v)+t*t*.266)
   return V(p.x+dx*v*len-dz*across,y,p.z+dz*v*len+dx*across)
  },col)
 }
 for(const p of sprays){
  const hue=pick(jade),a=roll(0,tau)
  for(let i=0;i<9;i++){
   const len=roll(.24,.664)
   const rise=roll(-.26,min(.29,5.94-p.y))
   blade(p,a+i*2.388,len,rise,len*roll(.085,.39),len*roll(.112,.277),
    tint(hue,roll(.62,1.38)),4,roll(-.72,.72))
  }
 }
 // Broad hanging leaves cap each trunk as it meets the far canopy.
 for(const p of tips)for(let i=0;i<22;i++){
  const reach=.39+.62*(.5+.5*sin(i*.43+p.x))
  const a=i*2.39+p.z
  const start=p.clone().add(V(.036*cos(a),-.023*(i%7),.036*sin(a)))
  blade(start,a,reach,-reach*(.19+.79*(.5+.5*cos(i*1.72))),.086,reach*.218,
   tint(jade[i%5],.68+.34*sin(i*2.718)),5,sin(i*7.95)*.42)
 }
 // Strap-like bromeliads, and feathered ferns suspended below the fork.
 for(const p of rosettes){
  const hue=pick(jade)
  for(let j=0;j<12;j++){
   const a=j*2.4,open=j/12
   const col=j<3?[.573,.254,.098]:tint(hue,roll(.76,1.31))
   blade(p,a,.09+.54*open,.42-.58*open,.21*open,.058,col,6)
  }
  for(const sign of [-1,1]){
   const a=roll(.22,1.11)*sign+1.37,r=roll(.57,1.05)
   const fall=min(.91*r,p.y-2.985)
   const at=u=>V(p.x+r*cos(a)*u,p.y+.21*sin(u*PI)-fall*u*u,p.z+r*sin(a)*u)
   // The fern's thin, mostly hidden axis only needs a four-sided stem.
   const axis=new T.CatmullRomCurve3(Array.from({length:9},(_,i)=>at(i/8)))
   add(new T.TubeGeometry(axis,9,.007,4,false),hue)
   for(let j=1;j<=12;j++){
    const u=j/13,len=r*(.052+.196*sin(PI*u)**.53)
    for(const side of [-1,1])blade(at(u),a+side*1.08,len,-.45*len,.024,.121*len,hue,3)
   }
  }
 }
 for(const path of runners){
  const hue=pick(jade)
  for(let j=1;j<12;j++){
   const p=path.getPoint(j/12),d=roll(.127,.231)*(1.2-j*.046)
   blade(p,j*2.94,d,-d*.66,.041,d*.445,tint(hue,roll(.75,1.27)),4)
  }
 }
 // Dry leaves collect at the edge of the current.
 for(let i=0;i<134;i++){
  const x=roll(-7.7,7.7),z=roll(-7.55,-.23),d=roll(.083,.204)
  blade(V(x,bed(x,z)+.01,z),roll(0,tau),d,0,.016,d*.245,
   pick([[.351,.174,.075],[.583,.294,.09],[.526,.415,.167],[.27,.245,.091]]),3)
  shade(x,z,d,d,.58)
 }
 // Broad floating rosettes catch the overhead light. A notch extends
 // from the centre of each pad through its reddish, raised lip.
 const lilies=[[-7.46,-2.64,.335],[-7.39,-3.36,.225],[-5.74,-5.99,.357],
  [-3.17,-6.35,.482],[-2.23,-6.07,.338],[-1.69,-6.51,.25],[.17,-6.12,.306],
  [2.27,-6.21,.433],[3.01,-5.93,.277],[5.31,-6.14,.359],[7.43,-3.05,.39],[7.44,-3.8,.23]]
 for(const [x,z,r] of lilies){
  const phase=roll(0,tau),hue=pick(jade)
  const p=V(x,water+.011,z)
  pad(36,5,(u,v)=>{
   const a=phase+(tau-.114)*u
   const radius=r*(.018+.982*sin(v*1.55))*(1+.035*sin(5*a)+.027*cos(9*a))
   const rise=r*(.103*v**13+.029*sin(6*a)*v+.029*sin(12*a)*v**5)
   return V(x+radius*cos(a),p.y+rise,z+radius*sin(a))
  },(X,Y,Z,i)=>i>=185?[.439,.234,.109]:hue)
  const root=V(x+.074,.098,z-.145)
  k.line([root,V(x-.127,1.2,z+.198),p],.012,[.216,.27,.094],0,10)
  shade(x+1.36,z+.83,r*1.71,r*1.71,.49)
  if(x===-2.23||x===2.27||x===7.43){
   const base=V(x+.135,water+.042,z+.031)
   for(let i=0;i<21;i++){
    const s=i/21
    blade(base,i*2.4,.031+.127*s,.133-.114*s,.014,.034,
     i<4?[.864,.557,.102]:[.883,.806-.17*s,.74-.111*s],4)
   }
  }
 }
 riverPlants(leaves,bed,shade,sockets)
 leaves.finish()
}

export function buildForest({k,material}){
 const {map,shade}=contactMap()
 const points=Array.from({length:riverShadows.length*3},()=>k.V(0,0,-20))
 const decl='varying vec3 forestLight;'
 function batch(body,deform='',extra={},header=''){
  const shader=material(light+body+mist,vertex+deform,{},extra,decl+header,decl)
  return k.flush(null,false,shader)
 }
 // Bend growth back from the walls instead of cutting off leaves. A few
 // centimetres remain for wind even where the canopy reaches the ceiling.
 const limit=(v,edge,r)=>v<=edge-r?v:edge-r+r*Math.tanh((v-edge+r)/r)
 function contain(mesh){
  const p=mesh.geometry.attributes.position
  for(let i=0;i<p.count;i++){
   let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   if(y<2.843&&z>-5.48&&abs(x)>6.6)x=Math.sign(x)*max(6.966,abs(x))
   p.setXYZ(i,Math.sign(x)*limit(abs(x),7.951,.184),clamp(y,.062,6.044),
    -4+Math.sign(z+4)*limit(abs(z+4),3.962,.212))
  }
 }
 const branches=grove(k,shade)
 contain(batch(wood))
 riverBed(k,shade)
 riverCut(k,shade)
 batch(gravel,'',{riverShade:{value:map},swimShadow:{value:points}},shadows)
 crown(k,branches,shade)
 contain(batch(foliage,wind))
 return points
}
