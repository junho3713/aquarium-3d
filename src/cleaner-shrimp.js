import {Vector3,SphereGeometry} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {anatomy,section} from './anatomy.js'

const {PI,cos,sin,max,min,exp,round}=Math
const V=(x,y,z)=>new Vector3(x,y,z)

// Millimetre stations from the eye stalks to the base of the tail.
// The six abdominal plates are relief on one watertight flank. Neither
// the white dorsal blaze nor the underside breaks at a joint.
const profile=[
 [55,8,.15,.13],[52,7,5,5.9],[46,5,9.1,8.9],[38,4,11.7,10.3],
 [26,4.6,13.2,11.4],[13,5.6,13.1,11.3],[3,6.4,12.3,10.9],
 [-7,6.3,11.8,10.4],[-17,4.7,11,9.4],[-27,1,9.9,8.9],
 [-37,-5.3,8.8,7.7],[-46,-13.8,7,6.2],[-55,-21,5.4,5.3],
 [-60,-24,3.5,3.9],[-62,-25,.17,.22]
]

export function cleanerShrimp({grid,paint,material}){
 const parts=[]
 function add(g,tag){
  parts.push(paint(g,tag))
  return g
 }
 const {surface,sweep}=anatomy({V,grid,add})
 const point=t=>section(profile,t)
 const axis=u=>{
  const before=point(max(0,u-.001)),after=point(min(1,u+.001))
  return V(before[0]-after[0],before[1]-after[1],0).normalize()
 }
 const n=84,m=26
 const sections=Array.from({length:n+1},(_,j)=>{
  const u=j/n
  return {shape:point(u),dir:axis(u)}
 })
 const shell=surface(n,m,(u,a)=>{
  const {shape:[x,y,height,width],dir}=sections[round(u*n)]
  const c=cos(a),s=sin(a)
  const station=14*u
  const skirt=station>=6&&station<=12?sin(a)**2:0
  const wave=station+.099*skirt
  const edge=exp(-(((wave-round(wave))/.107)**2))
  const joint=station>=6&&station<=12?.091*edge:0
  const rise=height*(c*(1-joint)-.088*skirt)
  return V(x-dir.y*rise,y+dir.x*rise,width*s*(1+.092*skirt-joint))
 },(_x,_y,_z,i)=>{
  const a=Math.floor(i/(n+1))*2*PI/m
  return [0,cos(a),sin(a)]
 })
 const faces=Array.from(shell.index.array)
 for(let i=1;i<m-1;i++){
  const a=i*(n+1),b=a+n+1
  faces.push(0,a,b,n,n+b,n+a)
 }
 shell.setIndex(faces)

 // A swept serrated rostrum follows the head between the paired eyes.
 sweep([[33,15,0,2],[44,16,0,2.2],[54,16.8,0,1.42],
  [64,18.5,0,.81],[71,21.8,0,.061]],[8,0,0],0,7,3)
 for(let j=0;j<5;j++){
  const x=46+4.2*j,y=17+.368*j
  sweep([[x,y,0,.56],[x+1.52,y+1.43,0,.364],[x+3.48,y+2.17,0,.041]],[8,0,0],0,4,1)
 }

 for(const side of [-1,1]){
  const limb=(kind,phase,rows,n=6,steps=2,claw=0)=>{
   sweep(rows.map(([x,y,z,r])=>[x,y,z*side,r]),[kind,phase,claw||side],0,n,steps)
  }
  limb(8,1,[[41,10,5,3.1],[47,13,8,2.12],[51.4,15.1,10.7,2.4]],7)
  add(new SphereGeometry(1,14,9).scale(3.37,3.25,3.19)
   .translate(52,15.54,11.2*side),[2,0,side])

  // Three long walking legs per side, with a narrow tarsus and bent
  // terminal claw. Unequal strokes ripple from the rear legs forward.
  for(let j=0;j<3;j++){
   const x=20-8.3*j,offset=2.1*j
   limb(1,j,[[x,1,6,1.69],[x+2,-5,11,1.18],
    [x+1-3*j,-9,19+offset,.819],[x+4-4.2*j,-3.7,28+offset,1.123],
    [x+6.7-6*j,-9,32+offset,.82],[x+12-10*j,-26,37+offset,.649],
    [x+13-11*j,-31,37+offset,.561],[x+16-12*j,-32,36+offset,.07]])
  }

  // The two pairs of cleaning arms have a slender wrist and opposed
  // fingers. Both fingers start inside the same small palm.
  for(let j=0;j<2;j++){
   const x=j?67:77,y=j?-12:-4,z=j?26:18
   limb(3,j,[[33-6*j,2,6,1.81],[38-5*j,-6,12,1.47],
    [46-3*j,-11-4*j,15+5*j,1.17],[54-4*j,-13-4*j,z,1.24],
    [x-6,y-4,z,.89],[x-2,y-.5,z,1.51],[x+.54,y+.26,z,.725]])
   for(const sign of [-1,1]){
    limb(9,j,[[x-1.3,y-.82,z,.84],[x+2,y+.4+1.26*sign,z,.73],
     [x+5.4,y+1.36+1.61*sign,z,.424],[x+8.3,y+2.71+.57*sign,z,.066]],5,2,sign)
   }
  }

  // Pale swimmerets beneath the pleon and short mouthparts between
  // the arms. Flatten the swimmerets along the axis of the tail.
  for(let j=0;j<5;j++){
   const [x,y,h,w]=point((6.59+j)/14)
   const Z=side*w*.39
   sweep([[x,y-h*.64,Z,1.48,1.49],[x-1.2,y-h,Z,1.71,1.33],
    [x-6,y-h-3.94,Z+side*1.3,2.41,.672],
    [x-11,y-h-4.61,Z+side*.61,.087,.087]],[6,j,side],0,5,2)
  }
  limb(6,-1,[[38,2,3,1.26],[46,-4,4,1.03],[56,-5.2,6,.59],[63,-1,7,.078]],5)
  // Long pale flagella have a thickened, segmented peduncle and a
  // very fine taper. Their sockets remain embedded in the head.
  limb(4,0,[[48,8,5,1.61],[57,14,9,1.1],[67,22,12,.792],
   [86,33,18,.662],[116,44,32,.551],[146,49,59,.46],[170,44,94,.294]],5,4)
  limb(4,1,[[46,11,5,1.36],[54,21,8,1.06],[57,42,14,.724],
   [54,68,26,.57],[42,91,49,.523],[21,108,79,.39],[8,111,103,.236]],5,4)
  limb(4,2,[[52,9,4,1.14],[61,11,5,.831],[80,14,11,.532],
   [103,13,19,.406],[117,10,31,.211]],5,3)
 }

 // The paired uropods fan out under a central, pointed telson. All
 // five blades share the last abdominal plate at their root.
 for(let j=-2;j<=2;j++){
  const lobe=Math.abs(j),length=[24.6,25.2,19.1][lobe]
  surface(12,10,(u,a)=>{
   const r=(.031+sin(PI*u)**.66)*(lobe?4.39:3.38)
   const spread=j*(1.34+7.23*u)
   return V(-55.3-length*u,-20.6-u*(9.31+1.69*lobe)-1.7*sin(u*PI)+r*.233*cos(a),
    spread+r*sin(a))
  },[7,lobe,Math.sign(j)])
 }
 const mesh=mergeGeometries(parts)
 mesh.scale(.001,.001,.001)
 mesh.computeBoundingSphere()
 mesh.boundingSphere.radius+=.032
 mesh.userData.species='cleaner'
 return [mesh,material(colour,stroke,{transparent:true,forceSinglePass:true,depthWrite:true})]
}

const stroke=`
 float kind=floor(B.x+.5);
 float side=sign(L.z);
 float visit=mod(t,14.);
 float reach=smoothstep(1.8,3.34,visit)-smoothstep(6.53,7.54,visit);
 float brush=smoothstep(3.36,3.86,visit)-smoothstep(5.98,6.5,visit);
 if(kind==1.){
  float phase=7.23*t-1.76*B.y+1.33*B.z;
  float lift=smoothstep(.34,.943,U.x);
  float stepSize=.369+.631*sin(3.141593*reach);
  p.x+=.0057*lift*stepSize*cos(phase);
  p.y+=.0038*lift*stepSize*max(0.,sin(phase));
  p.z+=.0023*lift*B.z*sin(.66*phase);
 }else if(kind==3.||kind==9.){
  float phase=14.7*t+1.946*side+2.71*B.y;
  float hand=smoothstep(.034,.066,L.x);
  p.y+=hand*(.0023*sin(3.2*t+side)+(.0012+.0046*brush)*sin(phase));
  p.x+=hand*(.0016+.0033*brush)*cos(phase);
  p.z+=side*hand*.002*cos(phase*.67);
  if(kind==9.)p.y+=B.z*U.x*(.00051+.00078*sin(phase+.37));
 }else if(kind==4.){
  float q=U.x*U.x;
  float arc=2.18*t-1.82*U.x+.894*B.z+1.71*B.y;
  float size=B.y>1.5?.431:1.;
  vec3 drift=vec3(.009*sin(.77*arc),.016*sin(arc),.022*cos(arc*.87+.5*t));
  p+=q*size*drift;
 }else if(kind==6.){
  float wave=12.7*t-.9*B.y+side*.64;
  p.x+=.0021*U.x*sin(wave);
  p.z+=.0019*U.x*cos(wave);
 }
 float tail=smoothstep(.017,.079,-L.x);
 float fan=kind==7.?U.x:0.;
 float flutter=sin(2.63*t-11.*L.x);
 p.z+=tail*.0046*flutter+fan*.0016*B.z*sin(3.7*t);
 p.y+=tail*.0033*cos(3.18*t+.5*flutter);
`

const colour=`
 float kind=floor(B.x+.5);
 float rim=pow(sat(1.+dot(rd,norm)),2.23);
 float speck=n(L.xy*1381.+L.z*vec2(733.,-342.));
 float gloss=pow(sat(dot(reflect(rd,norm),sun)),38.);
 float sparkle=pow(sat(dot(reflect(rd,norm),normalize(vec3(-.429,.567,.72)))),58.);
 float backlight=sat(.61-.56*dot(sun,norm));
 float ca=caustic(P,1.74);
 vec3 pearl=vec3(.947,.916,.797);
 vec3 flesh=mix(vec3(.831,.539,.249),vec3(.972,.797,.596),speck*.69);
 vec3 red=mix(vec3(.754,.087,.016),vec3(1.03,.276,.061),speck);
 float shine=.46;
 if(kind==0.){
  // A single uninterrupted cream blaze lies between two red bands.
  // The largely unpigmented lower flanks transmit amber light.
  float plate=14.*U.x;
  float rear=smoothstep(5.82,6.17,plate)*(1.-smoothstep(11.8,12.3,plate));
  float fold=abs(fract(plate+.099*B.z*B.z+.5)-.5);
  float scute=rear*(1.-smoothstep(.024,.124,fold));
  float flank=smoothstep(-.184,.484,B.y+.084*(speck-.5));
  float stripe=smoothstep(.79,.937,B.y)*(1.-smoothstep(.206,.317,abs(B.z)));
  float pore=smoothstep(.671,.919,speck);
  float gill=sin(24.*plate+11.46*B.y);
  vec3 abdomen=flesh*(.801+.136*B.y+.147*speck+.077*gill);
  col=mix(abdomen,red,flank*.953);
  col=mix(col,pearl,stripe);
  col*=1.-.178*scute+.101*pore;
  col+=vec3(.211,.138,.083)*scute*(1.-stripe);
  alpha=.716+.258*flank;
  shine=.82;
 }else if(kind==2.){
  col=vec3(.017,.015,.012)+vec3(.141,.073,.028)*rim;
  shine=1.66;
 }else if(kind==3.||kind==9.){
  float palm=smoothstep(.053,.071,L.x);
  col=mix(flesh,pearl,.294+.674*palm);
  if(kind==9.)col=mix(col,vec3(.881,.613,.354),smoothstep(.778,1.,U.x));
  alpha=.921;
 }else if(kind==4.){
  float base=1.-smoothstep(.061,.293,U.x);
  col=mix(vec3(1.029,1.044,.981),flesh,base);
  col*=.964+.047*sin(78.54*U.x);
  shine=.212;
 }else if(kind==7.){
  float tip=smoothstep(.683,.816,U.x);
  float rib=.5+.5*cos(37.699*U.y+.324*U.x);
  col=mix(flesh,red,.51+.36*step(.5,B.y));
  col=mix(col,pearl,tip);
  col*=.863+.156*rib;
  alpha=.814+.141*tip;
 }else if(kind==8.){
  col=mix(red,pearl,.622*B.y+.226);
 }else{
  float joint=pow(.5+.5*cos(43.982*U.x),7.);
  col=mix(flesh,pearl,.439+.371*U.x);
  col*=.953+.052*speck-.084*joint;
  alpha=kind==6.?.691:.869;
 }
 float glow=kind==2.?0.:.152*backlight+.097*rim;
 float light=.648+.473*facing+.213*top+.313*ca;
 col*=vec3(.99,.963,.927)*(light+glow);
 col+=vec3(.703,.871,.933)*shine*(.28*gloss+.546*sparkle+.142*rim);
 col=mist(bounceLight(col,norm,rd),rd,d)+rays(rd,d)*.5;
`
