const {PI,cos,sin,pow,sqrt,atan2,hypot,min,max,abs,round}=Math
const tau=2*PI
const bed=(x,d)=>.316+.021*sin(2.93*d-x*.807)+.019*cos(d*.83+x*2.79)
const rocks=[[.424,.361,.286],[.348,.379,.356],[.438,.329,.307],[.413,.401,.323]]
const roses=[[.795,.374,.162],[.746,.247,.294],[.396,.619,.438],[.681,.467,.347]]
const fans=[[.852,.234,.137],[.888,.409,.158],[.831,.207,.346],[.607,.279,.467]]
const palms=[[.492,.592,.375],[.562,.376,.604],[.886,.529,.282],[.436,.687,.61]]
const massives=[[.615,.546,.251],[.294,.599,.473],[.642,.376,.231],[.558,.603,.353]]

// Along each bank the shore rises in irregular lobes. Between the
// headlands the sand runs back to the foot of the distant blue shelf.
// Stations are [distance, height, colony, size].
const left=[
 [21.84,.461,8,.68],[22.89,.931,4,1.019],[23.96,1.715,3,.976],
 [24.76,2.13,4,1.08],[26.36,.895,5,.84],[27.64,.475,3,.89],
 [28.91,.764,8,.97],[30.13,1.747,4,1.21]
]
const right=[
 [21.74,.51,5,.613],[22.98,.737,3,.932],[24.11,.39,4,.955],
 [25.61,.579,8,.98],[26.74,1.259,3,1.06],[27.64,1.993,4,1.18],
 [28.68,1.508,5,1.057],[30.23,.836,3,.99]
]
const rear=[
 [-6.53,1.93,3,.926],[-5.52,1.257,4,1.031],[-4.51,.697,8,.831],
 [-3.5,.893,5,.841],[-2.49,.447,3,.98],[-1.48,.38,4,.817],
 [-.47,.519,5,.75],[.54,.783,3,.911],[1.55,.356,8,.981],
 [2.56,.533,4,.857],[3.57,.926,3,.875],[4.58,1.16,5,.882],
 [5.59,1.831,4,1.123],[6.6,2.04,8,.967]
]

function garden(k){
 const {V,grid,add,tint}=k
 let seed=801107
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const roll=(a,b)=>a+rnd()*(b-a),pick=a=>a[Math.floor(a.length*rnd())]

 // Average normals on either side of the seam. The first and last
 // vertex of each ring still have their own material coordinates.
 function ring(n,m,point,colour,kind,progress=v=>v){
  const g=grid(n,m,(u,v)=>point(tau*u,v)),normal=g.attributes.normal
  const a=V(),b=V()
  for(let i=0;i<normal.count;i+=n+1){
   a.fromBufferAttribute(normal,i).add(b.fromBufferAttribute(normal,i+n)).normalize()
   normal.setXYZ(i,...a);normal.setXYZ(i+n,...a)
  }
  add(g,colour,kind,(_x,_y,_z,i)=>progress(Math.floor(i/(n+1))/m))
 }

 function shallows(){
  const sand=[.729,.736,.668],pebble=[.403,.414,.386]
  k.box(0,2,-31.27,15.708,3.53,.044,sand,2)
  for(const sign of [-1,1])k.box(7.82*sign,2,-26.055,.045,3.53,10.41,sand,2)
  add(grid(54,30,(u,v)=>{
   const x=15.69*(u-.5),d=20.855+10.45*v
   return V(x,bed(x,d),-d)
  }),sand,1)
  // Chips concentrate at the edges of the pass. Small ridged, open
  // scallop valves have their hinges half buried in the sand.
  for(let j=0;j<16;j++){
   const x=roll(2.563,6.182)*(j%2?1:-1),d=roll(21.529,29.518)
   for(let i=0;i<5;i++){
    const X=x+roll(-.404,.371),D=d+roll(-.254,.291),r=roll(.027,.092)
    ring(6,3,(a,v)=>{
     const w=sin(.024+v*(PI-.048))*r*(1+.18*cos(3*a+j))
     return V(X+w*cos(a),bed(X,D)-.007-.463*r*cos(v*PI),-D+w*.758*sin(a))
    },tint(pebble,roll(.55,1.51)),0)
   }
   if(j%3===1)continue
   const phase=roll(0,tau),size=roll(.077,.139)
   const ivory=pick([[.87,.761,.596],[.757,.557,.394],[.761,.694,.634]])
   for(let q=0;q<(j%2?2:1);q++){
    add(grid(14,3,(u,v)=>{
     const a=phase+q*PI+(u-.5)*1.62,r=size*(.027+.973*v)*(1-.43*(u-.5)**2)
     const X=x+cos(a)*r,D=d+sin(a)*r
     const h=.009+.026*sin(v*PI)-.019*(1-v)+.005*cos(14*PI*u)*v
     return V(X,bed(X,D)+h,-D)
    }),ivory,7,(_x,_y,_z,i)=>Math.floor(i/15)/3)
   }
  }
 }

 // A single rough surface supports the staggered outcrops. Along is
 // parallel to the rim and "face" runs towards the open water, so
 // none of the branches need to be sliced off against an invisible box.
 function bank(side,stations){
  const start=side?21.051:-7.16,end=side?31.096:7.16,n=side?72:96
  const world=(along,h,face)=>side?V(side*(7.225-face),h,-along):V(along,h,-30.591+face)
  const crest=a=>{
   let j=1
   while(j<stations.length-1&&stations[j][0]<a)j++
   const [l,h]=stations[j-1],[r,g]=stations[j]
   const t=max(0,min(1,(a-l)/(r-l)))
   return h+(g-h)*t*t*(3-2*t)
  }
  const profile=[[.509,-.146],[.456,.071],[.474,.163],[.39,.271],
   [.414,.357],[.304,.512],[.38,.616],[.362,.739],[.237,.778],
   [.21,.909],[.073,.997],[-.146,.934],[-.356,.661],[-.441,-.211]]
  const point=(i,j)=>{
   const [offset,t]=profile[j]
   const a=start+(end-start)*i/n,b=3.17*a+.83*side
   const rift=sin(2.34*b+1.73*t)+.483*cos(4.3*b-7.7*t)
   const lobe=cos(b-.74*t)+.639*sin(1.71*b+6.12*t)
   const face=offset+.04*rift+.048*lobe*sin(PI*t)
   const h=.294+t*crest(a)+.042*lobe+.023*rift
   const along=a+.066*sin(7.32*t+b)+.031*cos(2.71*b-13*t)
   // Both free ends dip into the sand instead of exposing a cut face.
   const rise=j===0||j===profile.length-1?0:min(1,i/4,(n-i)/4)
   return world(along,.196+rise*(h-.196),face)
  }
  add(grid(n,13,(u,v)=>point(round(u*n),round(13*v))),
   (_x,y,z,i)=>tint(rocks[(side+2)%rocks.length],.914+.136*sin(11*y+2.3*z+.56*i/(n+1))),
   0,(_x,y,_z,i)=>.519+.369*min(1,y)+.102*cos(4.29*Math.floor(i/(n+1))))
  function placement(i,row){
   const p=point(i,row)
   return (u,h,w)=>side?V(p.x-side*w,p.y+h,p.z-u):V(p.x+u,p.y+h,p.z+w)
  }
  for(const [a,h,kind,size] of stations){
   const i=round((a-start)*n/(end-start))
   const anchor=placement(i,10)
   const at=(u,y,w)=>anchor(size*u,size*y,size*w)
   // A rounded front shoulder overlaps the buttress at a different
   // height on every promontory. Lower ones support a second colony.
   const shelf=placement(i+(i%2?2:-2),h>1.2?5:6)
   const width=roll(.246,.428),high=roll(.13,.269)
   lobe(shelf,width,high,.133,pick(rocks),0,11,6)
   if(kind===4||kind===5){
    const nook=(u,v,w)=>shelf(u*.431,high*.73+.413*v,.031+w*.387)
    boulder(nook,.651)
   }
   if(kind===3)lettuce(at)
   else if(kind===4)seaFan(at)
   else if(kind===5)soft(at)
   else boulder(at,1)
  }
 }

 function lobe(at,w,h,d,c,kind,n,m){
  const phase=roll(0,tau)
  ring(n,m,(a,v)=>{
   const b=PI*(v-.5),r=max(.002,cos(b))
   const l=.094*sin(4*a+phase+v*2)+.069*cos(7*a-v*4+phase)
   const f=r*(1+l*r)
   return at(w*f*cos(a),h*(sin(b)+.825*l*r),d*f*sin(a))
  },c,kind,v=>.34+.66*v)
 }
 function boulder(at,s){
  const c=pick(massives)
  lobe((u,v,w)=>at(u,v+.122*s,w),.392*s,.326*s,.294*s,c,8,s<1?10:13,s<1?5:7)
  for(let j=0;j<3;j++){
   const a=j*2.3996,r=s*roll(.162,.248)
   const bud=(u,v,w)=>at(u+.213*s*cos(a),.232*s+v,w+.186*s*sin(a))
   lobe(bud,r,r,r*.715,tint(c,roll(.82,1.127)),8,s<1?6:8,s<1?3:4)
  }
 }

 // Scrolls start on a common substrate. Each blade grows at its
 // own azimuth, with an undulating, rolled terminal edge.
 function lettuce(at){
  const c=pick(roses),phase=roll(0,tau)
  for(let j=0;j<6;j++){
   const angle=phase+j*2.4,width=roll(.894,1.256)
   const radius=roll(.507,.722)*(1-j*.081),rise=.266+.074*j
   add(grid(12,5,(u,v)=>{
    const t=v===1?.919:1.25*v
    const a=angle+width*(2*u-1)+.49*t
    const fold=.082*sin(a*6+2*t)+.041*cos(11*a+.77*j)
    const r=radius*(.046+.954*t)*(.326+.674*sqrt(sin(PI*u))+fold)
    const h=-.086+rise*t+.132*t*t+t*fold-(v===1?.057:0)
    return at(r*cos(a),h,.547*r*sin(a))
   }),tint(c,roll(.872,1.115)),3,(_x,_y,_z,i)=>{
    const j=Math.floor(i/13)
    return j===5?.871:j*.25
   })
  }
 }

 // Gorgonian ribs and their fine lateral branches follow a warped
 // plane. Each child shares a point on the curved axis of its parent.
 function seaFan(at){
  const c=pick(fans),lean=roll(-.184,.154),yaw=roll(-.296,.282)
  const body=(u,v,w)=>at(u+lean*v,v,w+yaw*u+.257*u*u+.072*sin(v*3.56))
  function branch(x,y,q,h,w,base,end,terminal){
   const dx=q-x,dy=h-y,r=1/hypot(dx,dy),bend=roll(-.057,.057)
   const axis=v=>[x+dx*v+bend*sin(PI*v),y+dy*v]
   ring(w<.02?4:5,4,(a,v)=>{
    const [u,t]=axis(v),width=w*(terminal&&v===1?.026:1-.526*v)
    return body(u+width*cos(a)*dy*r,t-width*cos(a)*dx*r,width*sin(a))
   },c,4,v=>base+(end-base)*v)
   return axis
  }
  branch(0,-.106,.01,.238,.057,.03,.23,false)
  for(let j=0;j<5;j++){
   const spread=(j-2)*.5,tip=.562*spread+roll(-.045,.044)
   const rise=roll(.967,1.124)-.366*spread*spread
   const main=branch(.01,.238,tip,rise,.029,.23,1,true)
   for(let l=0;l<4;l++){
    const v=.123+.174*l,[x,y]=main(v)
    const edge=x+(l%2?1:-1)*roll(.081,.199)+.056*spread
    branch(x,y,edge,y+roll(.123,.28),.018,.23+.77*v,1,true)
   }
  }
 }

 // Groups of short, fleshy lobes broaden into a branch crown rather
 // than the same straight radial cylinder repeated at different angles.
 function soft(at){
  const c=pick(palms),lean=roll(-.142,.139)
  for(let i=0;i<4;i++){
   const angle=2.4*i,h=roll(.323,.492),x=.264*cos(angle),z=.16*sin(angle)
   ring(6,4,(a,v)=>{
    const r=.092*(1-.391*v+.132*sin(4*v))
    return at(x*v+lean*v+r*cos(a),-.093+(h+.093)*v,z*v+r*sin(a))
   },tint(c,.794),5,v=>.567*v)
   for(let j=0;j<3;j++){
    const b=angle+2.13*j,size=roll(.125,.273),w=roll(.053,.077)
    ring(5,4,(a,v)=>{
     const r=w*(.728+.381*sin(PI*v))*(v===1?.038:1)
     const spread=.124*sin(v*1.621)
     return at(x+lean+spread*cos(b)+r*cos(a),h-.054+(size+.054)*v,
      z+.69*spread*sin(b)+r*sin(a))
    },c,5,v=>.48+.52*v)
   }
  }
 }

 // Short eelgrass bends away from the pavement, leaving bright
 // breaks of sand between stands and below the rays' wing tips.
 function grasses(){
  for(const side of [-1,1])for(let i=0;i<10;i++){
   const d=21.467+.937*i,x=side*roll(6.912,6.976)
   const c=pick([[.193,.408,.163],[.236,.497,.177],[.178,.382,.212],[.267,.449,.17]])
   const scale=roll(.434,.831)
   for(let j=0;j<9;j++){
    const a=j*2.3996,h=scale*roll(.41,1.13),w=roll(.018,.039),phase=roll(0,tau)
    add(grid(1,5,(u,v)=>{
     const spread=.037+.121*v,turn=phase+v*1.38
     const width=(2*u-1)*w*(1-.964*v**5)
     return V(x+spread*cos(a)+width*cos(turn)+.038*v*sin(turn*3),
      .261+h*v,-d+spread*sin(a)+width*sin(turn))
    }),tint(c,roll(.771,1.177)),6,(_x,_y,_z,i)=>Math.floor(i/2)/5)
   }
  }
 }
 shallows()
 bank(-1,left)
 bank(1,right)
 bank(0,rear)
 grasses()
}

export function lagoon({k,material,animal,school,motion,discs}){
 garden(k)
 // Advance to the same sample used by the original lagoon's scad.
 // Its neighbouring schools keep their established sizes and phases.
 for(let i=0;i<4205;i++)k.rnd()
 const scad=[]
 const habitat=k.flush(null,false,material(reef,surge,{},
  {discs:{value:discs},scad:{value:scad}},'uniform vec4 discs[3]; uniform vec3 scad[8];'))
 // Two staggered lines of yellowtail scad occupy the upper, outer
 // pass behind the rays. Each traces a separate continuously banked arc.
 for(let i=0;i<8;i++){
  const row=i%2,h=2.586+.531*row,rx=4.01-row*.313
  const o=animal(school[3],k.roll(.363,.483),0,h,30.538)
  scad.push(o.position)
  motion.push(t=>{
   const u=.227*t+PI*(i-row)/4+.29*row
   const a=u+.061*sin(2*u),rate=.227*(1+.122*cos(2*u))
   const dx=rx*cos(a)*rate,dz=-.403*sin(a)*rate
   const y=h+.123*sin(a+.794)+.039*sin(t*.752+i)
   const dy=.123*cos(a+.794)*rate+.02933*cos(t*.752+i)
   o.position.set(rx*sin(a),y,-30.538+.403*cos(a))
   o.rotation.set(.181*sin(a)+.037*cos(t+i),atan2(-dz,dx),atan2(dy,hypot(dx,dz)),'YZX')
  })
 }
 return habitat
}

// The back and sides share one optically continuous bank. The same shaft
// coordinates fall on the sand, the living crest and distant water.
const reef=`
 float id=floor(U.x+.5);
 float stratum=smoothstep(.26,3.77,L.y);
 float depth=smoothstep(21.,31.3,-L.z);
 float stripe=L.x-.386*L.y+.251*(L.z+30.);
 float shaft=fb(vec2(stripe*1.8+.076*t,L.y*.106+.034*t));
 float sunbeam=pow(sat(shaft+.095),4.);
 vec3 blue=mix(vec3(.009,.169,.327),vec3(.022,.635,.742),stratum*.81);
 float ca=caustic(P,2.21);
 if(id==1.){
  float shoal=fb(L.xz*.68+L.y*.23);
  float ridge=27.*L.z+6.2*shoal+3.6*L.x+sin(L.x*3.2);
  float wavelet=sin(ridge)+.36*cos(2.*ridge);
  vec3 silt=habitatTex(vec2(1.),.43*L.xz+.131*shoal);
  float grit=n(L.xz*224.);
  float level=.752+.192*shoal+.145*grit+.043*wavelet+.349*ca;
  float slope=smoothstep(5.27,7.55,abs(L.x)+.41*shoal)+smoothstep(28.87,30.86,-L.z+shoal*.36);
  float trough=smoothstep(.36,.72,shoal+.084*wavelet);
  col=B*vec3(.788,.91,.983)*level*(.792+.681*silt)*(.942+.127*trough);
  col*=1.-.697*sat(slope);
  col+=vec3(.084,.147,.128)*(ca+.48*sunbeam);
  // Wing and body shadows soften through the water before reaching the sand.
  for(int i=0;i<3;i++){
   vec4 pose=discs[i];
   vec2 off=(L.xz-pose.xy+vec2(.23,.11))*pose.w;
   float s=sin(pose.z),c=cos(pose.z);
   vec2 plane=mat2(c,s,-s,c)*off;
   plane.x+=.286*abs(plane.y);
   vec2 penumbra=plane*vec2(1.2,.687);
   col*=1.-.295*exp(-dot(penumbra,penumbra)*1.66);
  }
 }else if(id==2.){
  float sunwash=exp(-.054*(L.x+.97)*(L.x+.97));
  float fine=n(vec2(stripe*10.-.132*t,L.y*.19+.081*t));
  float gleam=(sunbeam+.23*fine*fine)*(.37+.82*sunwash);
  col=blue*(.83+.19*sunwash)+vec3(.29,.582,.487)*gleam*(.5+stratum);
  float contour=.55*L.x-.73*L.z;
  float relief=fb(vec2(contour*1.26,L.y*.52))+n(vec2(contour*8.6,L.y*3.6))*.211;
  float bank=1.-smoothstep(.42,1.19,L.y-1.1*relief-.081*abs(L.x));
  col=mix(col,vec3(.027,.213,.332)+.06*relief,.68*bank);
 }else{
  vec2 uv=L.xz+L.y*vec2(.824,.557);
  vec2 uv2=L.xy+L.z*vec2(-.683,.357);
  float lichen=fb(uv*4.3+.227*cos(6.7*uv2));
  float grain=n(uv2*172.+63.*uv);
  float rim=pow(sat(1.+dot(norm,rd)),3.);
  float light=.682+.179*top+.144*sunbeam+.494*ca;
  vec3 key=normalize(vec3(-.34,.83,.51));
  if(id==0.){
   // Weathered limestone and coralline encrustation. The oblique
   // projections avoid stretched bands on the vertical faces.
   vec3 lime=habitatTex(vec2(1.),uv*.687+.212*lichen);
   vec3 grit=habitatTex(vec2(1.),uv2*.947-.112*lichen);
   vec3 rock=.547*lime+.453*grit;
   float pore=n(uv*52.+.479*cos(uv2*13.));
   float pit=1.-smoothstep(.12,.519,pore);
   vec3 b=microNormal(P,norm,.016*valueOf(rock)+.0019*grain-.0037*pit);
   float up=sat(dot(b,key));
   float weed=smoothstep(.417,.671,lichen+.153*(grain-.5));
   float crust=smoothstep(.58,.776,lichen+.138*pore);
   vec3 algal=mix(vec3(1.),vec3(.622,1.171,.776),weed);
   vec3 oxide=mix(vec3(1.),vec3(1.813,.453,.983),crust);
   vec3 base=B*algal*oxide*(.728+.458*pore-.231*pit);
   col=base*(.504+1.58*rock)*(.546+.598*up+.196*grain)*light*U.y;
   col+=vec3(.074,.123,.096)*smoothstep(.642,.883,lichen)*up;
  }else if(id==6.){
   col=B*(.436+.623*U.y)*light*(.723+.513*grain);
   col+=vec3(.131,.241,.123)*(.372+top)*rim;
  }else if(id==7.){
   col=B*light*(.675+.284*U.y+.261*grain);
  }else{
   // A soft ring of septa radiates from each corallite. Fade to the
   // average pigment once individual cups fall below a screen pixel.
   float scale=id==8.?14.:id==3.?37.:56.;
   vec2 grid=(.702*uv+.543*uv2)*scale+vec2(.331,-.177)*lichen;
   float aa=clamp(max(length(dFdx(grid)),length(dFdy(grid))),.021,.721);
   grid.x+=.5*mod(floor(grid.y),2.);
   vec2 disk=fract(grid)-.5+.136*(ns(floor(grid)).xy-.5);
   float r=length(disk);
   float lip=1.-smoothstep(.029,.092+.43*aa,abs(r-.324));
   float polyp=1.-smoothstep(.024,.136+.24*aa,r);
   float stria=.5+.5*sin(12.*atan(disk.y,disk.x+.0001));
   float cup=(lip*(.534+.466*stria)-polyp)*(1.-smoothstep(.213,.747,aa));
   float fold=sin(83.*U.y+9.1*lichen);
   vec3 b=microNormal(P,norm,.00071*grain+.00147*cup+.000413*fold);
   float up=sat(dot(b,key));
   vec3 tissue=B*(.727+.252*grain+.217*lichen);
   if(id==3.){
    float margin=smoothstep(.873,.996,U.y);
    tissue*=.628+.328*U.y+.093*fold+.26*cup;
    tissue+=vec3(.386,.261,.169)*margin;
   }else if(id==8.){
    tissue*=.69+.279*U.y+.527*cup+.129*grain;
   }else{
    float tip=smoothstep(.682,.986,U.y);
    tissue*=.588+.512*U.y+.189*cup;
    vec3 newGrowth=id==4.?vec3(.959,.543,.212):vec3(.813,.774,.574);
    tissue=mix(tissue,newGrowth,.446*tip);
   }
   col=tissue*light*(.751+.329*up+.153*rim);
  }
  col*=vec3(.871,.978,1.)*(.773+.286*smoothstep(.26,.95,L.y));
 }
 if(id!=2.){
  // The scad only cross the back shelf. Their position vectors are
  // shared with their meshes instead of copied in a second update.
  if(L.z< -29.36&&abs(L.x)<4.71){
   float shadow=0.;
   for(int i=0;i<8;i++){
    float depthGap=scad[i].y-L.y;
    vec2 q=(L.xz-scad[i].xz+vec2(.063,.049)*depthGap)*vec2(2.67,4.57);
    shadow+=sat(1.-dot(q,q))*smoothstep(.21,.66,depthGap);
   }
   col*=1.-.184*sat(shadow);
  }
  col=mix(col,blue,.024+.143*depth+.146*smoothstep(4.,14.,d));
 }
`

const surge=`
 if(U.x>3.5&&U.x<6.5){
  float phase=t*.827+L.y*1.98+L.x*.729+.468*L.z;
  float curl=sin(phase)+.34*cos(phase*1.7-.53*t);
  float reach=U.y*U.y*(U.x>5.5?.092:.043);
  p.x+=reach*curl;
  p.z+=reach*.79*cos(phase+.28*t);
  p.y-=reach*.24*abs(curl);
  norm.y-=reach*1.76*cos(phase)*norm.x;
 }
`
