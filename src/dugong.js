import * as T from 'three'
import {section} from './anatomy.js'

const {abs,sin,cos,PI,exp,max,min}=Math
const smooth=(lo,hi,x)=>{const q=min(1,max(0,(x-lo)/(hi-lo)));return q*q*(3-2*q)}
const lump=v=>exp(-v*v)
const TAU=2*PI

// Upper and lower edge of each hoop, half breadth. The last hoops turn
// through the cheek into the broad, downward-facing oral disc.
const contours=[
 [-.436,.003,-.436,.003,0],
 [-.409,.018,-.409,-.008,.016],
 [-.384,.025,-.384,-.019,.0176],
 [-.350,.034,-.350,-.027,.0192],
 [-.307,.042,-.307,-.038,.025],
 [-.250,.057,-.250,-.056,.039],
 [-.196,.073,-.196,-.073,.055],
 [-.132,.095,-.132,-.091,.075],
 [-.062,.119,-.062,-.108,.096],
 [ .006,.135,.006,-.121,.111],
 [ .068,.142,.068,-.125,.121],
 [ .116,.141,.116,-.125,.124],
 [ .152,.136,.152,-.121,.122],
 [ .184,.129,.184,-.116,.117],
 [ .214,.119,.214,-.107,.112],
 [ .242,.109,.242,-.097,.106],
 [ .265,.101,.265,-.088,.098],
 [ .284,.095,.284,-.081,.09],
 [ .299,.091,.299,-.077,.083],
 [ .313,.088,.313,-.074,.079],
 [ .328,.086,.328,-.072,.0774],
 [ .343,.084,.343,-.070,.077],
 [ .357,.081,.357,-.066,.076],
 [ .372,.076,.372,-.062,.0738],
 [ .387,.070,.387,-.059,.072],
 [ .402,.063,.402,-.059,.0702],
 [ .417,.057,.408,-.063,.0687],
 [ .430,.053,.409,-.069,.067],
 [ .442,.050,.408,-.074,.065],
 [ .453,.045,.408,-.079,.064],
 [ .463,.037,.410,-.083,.063],
 [ .471,.024,.412,-.086,.0625],
 [ .476,.008,.413,-.089,.062],
 [ .482,-.008,.415,-.095,.0613],
 [ .491,-.024,.416,-.102,.0607],
 [ .497,-.043,.417,-.109,.0597],
 [ .499,-.060,.419,-.116,.057],
 [ .495,-.074,.423,-.122,.053],
 [ .487,-.085,.430,-.126,.047],
 [ .477,-.094,.439,-.124,.035],
 [ .466,-.103,.449,-.118,.0195],
 [ .457,-.111,.457,-.111,0]
]

function upper(q,a,ring=section(contours,q/(contours.length-1))){
 const [xa,ya,xb,yb,width]=ring
 const c=cos(a),s=sin(a),h=.5+.5*c
 let x=xb+h*(xa-xb),y=yb+h*(ya-yb),z=width*s
 const cheek=smooth(18,25,q)*(1-smooth(28,37,q)),head=smooth(21,28,q)
 z*=1-.065*c*cheek+.046*c*c*head
 if(q>16){
  // Mildly concave orbit, heavy supraorbital ridge, jowl and neck folds.
  const eye=(x-.393)/.015,dy=y-.004-.105*(x-.393)
  const orbit=lump(eye)*(.0031*lump((dy-.010)/.007)-.0035*lump(dy/.0068))
  const fold=x+.15*y-4.2*y*y
  const wrinkles=-.0016*lump((fold-.356)/.004)+.0013*lump((fold-.363)/.006)
    -.0012*lump((fold-.339)/.0037)+.001*lump((fold-.344)/.006)
    -.0014*lump((fold-.309)/.0053)+.0011*lump((fold-.315)/.008)
  z+=s*(orbit+wrinkles*lump((y+.013)/.039)+.0032*lump((x-.379)/.022)*lump((y+.024)/.017))
  // The upper lip has paired cushions, divided by a philtrum. Don't
  // split the head mesh at the seam, even when the lip contracts.
  const split=lump(z/.0062)*smooth(31,36,q)
  const flank=lump((abs(z)-.028)/.017)*smooth(32,38,q)
  x+=-.0047*split+.0031*flank
  y+=.004*split-.0022*flank
  const bridge=lump((x-.442)/.017)*smooth(.018,.036,y)
  y+=bridge*(.0029*lump((abs(z)-.017)/.013)-.0017*lump(z/.005))
  const seam=q+.61*c+.13*cos(2*a)
  const pinch=(.0017*lump((seam-32.91)/.32)+.00095*lump((seam-31.86)/.37))*(1-smooth(.68,.99,c))
  z-=s*pinch
  x-=pinch*.37
 }
 return [x,y,z,c,s,q]
}

const chin=[
 [.271,-.048,-.048,0],[.301,-.033,-.074,.030],
 [.332,-.027,-.082,.043],[.356,-.027,-.092,.049],
 [.376,-.031,-.104,.050],[.389,-.037,-.114,.048],
 [.399,-.043,-.118,.044],[.405,-.053,-.118,.041],
 [.409,-.068,-.117,.036],[.412,-.081,-.115,.029],
 [.414,-.096,-.111,.018],[.414,-.105,-.105,0]
]
function lower(u,a){
 const [x,hi,lo,w]=section(chin,u),c=cos(a),s=sin(a)
 const y=(hi+lo+c*(hi-lo))*.5
 const crease=.0019*lump((x-.399+.13*(y+.09))/.0023)
 return [x,y+crease*max(0,-c)*.3,s*(w-crease),c,s,u]
}
const cleft=[
 [.370,-.052,-.052,0],[.378,-.035,-.070,.026],
 [.388,-.035,-.089,.031],[.397,-.037,-.099,.035],
 [.404,-.039,-.105,.035],[.410,-.046,-.111,.033],
 [.414,-.054,-.114,.031],[.419,-.068,-.115,.028],
 [.423,-.076,-.114,.027],[.427,-.081,-.108,.018],
 [.431,-.096,-.096,0]
]

// The lids, ear pits and nose valves have to sit on the actual curved
// surface. Project each ring into the head's parameterisation.
function skin(x,value,top){
 let q=20+(x-.328)/.014,prevX,prevQ,p
 for(let j=0;j<5;j++){
  const ring=section(contours,q/(contours.length-1)),[,ya,,yb,w]=ring
  const a=top?Math.asin(value/w):Math.acos((2*value-ya-yb)/(ya-yb))
  p=upper(q,a,ring)
  if(abs(p[0]-x)<1.e-7)break
  const slope=j?(p[0]-prevX)/(q-prevQ):.014
  prevQ=q;prevX=p[0]
  q+=(x-p[0])/slope
 }
 return top?p[1]:p[2]
}

const tail=[
 [0,-.353,-.466,.0097,.005],
 [.007,-.356,-.477,.0099,.005],
 [.016,-.360,-.481,.0104,.005],
 [.035,-.366,-.476,.0102,.004],
 [.059,-.373,-.471,.0096,.002],
 [.082,-.383,-.469,.0087,-.001],
 [.106,-.398,-.473,.0074,-.004],
 [.127,-.416,-.481,.0061,-.006],
 [.144,-.437,-.490,.0046,-.0065],
 [.156,-.458,-.497,.0033,-.0045],
 [.164,-.479,-.500,.002,-.001],
 [.168,-.494,-.498,.001,.002],
 [.1686,-.497,-.497,0,.0028]
]
const paddle=[
 // Shoulder to rounded tip, leading/trailing x, section thickness.
 [.065,-.034,.281,.253,.009],
 [.077,-.043,.290,.236,.017],
 [.089,-.052,.294,.228,.020],
 [.103,-.065,.292,.216,.0185],
 [.117,-.077,.280,.200,.0156],
 [.129,-.087,.263,.182,.0132],
 [.140,-.097,.244,.167,.011],
 [.147,-.106,.223,.155,.009],
 [.152,-.113,.204,.148,.0075],
 [.155,-.118,.186,.146,.0054],
 [.156,-.121,.167,.149,.0036],
 [.156,-.122,.155,.155,0]
]

export function dugong({k,material}){
 const xyz=[],tags=[],param=[],data=[],near=[],far=[]
 // Both levels use identical vertices, normals and movement. Only the
 // list of triangles changes. Close each pole with a single shared point.
 function loft(id,n,m,point,step=2,start=true,end=true){
  const rows=[]
  for(let j=0;j<=n;j++){
   const row=[],u=j/n,cap=(!j&&start)||(j===n&&end)
   for(let i=0;i<(cap?1:m);i++){
    const [x,y,z,r=0,g=0,b=0]=point(u,TAU*i/m)
    row.push(tags.length)
    xyz.push(x,y,z);tags.push(id);param.push(u);data.push([r,g,b])
   }
   rows.push(row)
  }
  function connect(indices,stride){
   for(let j=0;j<n;j+=stride){
    const a=rows[j],b=rows[j+stride]
    for(let i=0;i<m;i+=stride){
     const h=(i+stride)%m
     if(a.length>1)indices.push(a[i],a[h],b[i]??b[0])
     if(b.length>1)indices.push(a[h]??a[0],b[h],b[i])
    }
   }
  }
  connect(near,1)
  if(step)connect(far,step)
 }
 const hoops=Array.from({length:247},(_,i)=>section(contours,i/246))
 loft(1,246,120,(u,a)=>upper((contours.length-1)*u,a,hoops[Math.round(u*246)]),3)
 loft(2,60,72,lower,3)
 // Soft dark margin between chin and lip, recessed between both pads.
 loft(3,40,36,(u,a)=>{
  const [x,hi,lo,w]=section(cleft,u),c=cos(a),s=sin(a)
  return [x,(hi+lo+c*(hi-lo))*.5,w*s,c,s]
 },2)
 loft(4,96,36,(u,a)=>{
  const [span,x1,x2,h,y]=section(tail,abs(2*u-1)),c=cos(a),s=sin(a)
  return [(x1+x2+c*(x1-x2))*.5,y+h*s*(1+.35*c)+.0032*c*span/.168*(1-smooth(.15,.169,span)),Math.sign(u-.5)*span,c,s]
 },2)
 for(const side of [-1,1]){
  loft(5,44,32,(u,a)=>{
   const [span,y,x1,x2,h]=section(paddle,u),c=cos(a),s=sin(a)
   const bow=h*s*(1+.21*c)+.0035*c*(u-.15)*(1-smooth(.74,1,u))
   return [(x1+x2+c*(x1-x2))*.5,y+bow*.82,side*(span+bow*.58),c,s]
  },2,false)

  // One uninterrupted globe-to-lid surface. Several nested creases
  // conceal the edge where the skin disappears into the cheek.
  loft(6,48,48,(u,a)=>{
   const r=u*3,c=cos(a),s=sin(a)
   const dx=.0067*c*r,dy=.00475*s*r*(1-.27*c*c)+dx*.126
   const x=.393+dx,y=.004+dy
   const h=.0033*max(0,1-r*r)+.00146*lump(r/1.38)
     +.00168*lump((r-1.21)/.18)+.00092*lump((r-1.87+.11*c)/.26)
     +.00039*lump((r-2.33+.07*s)/.12)-.002*smooth(2.48,3,r)
   return [x,y,side*(skin(x,y,false)+h),dx,dy,r]
  },3,true,false)
  loft(7,30,36,(u,a)=>{
   const r=u*2.5,c=cos(a),s=sin(a)
   const dx=.0103*r*c,dz=.0067*r*s-.19*dx+.00143*r*c*c
   const x=.442+dx,z=.017+dz
   const h=.0016*lump(r/1.16)+.0018*lump((r-1.19+.13*s)/.29)
     +.00081*lump((r-1.79)/.24)-.00152*smooth(2.05,2.5,r)
   return [x,skin(x,z,true)+h,side*z,r*c,r*s,r]
  },3,true,false)
  loft(8,12,20,(u,a)=>{
   const x=.333+.0033*u*cos(a),y=.009+.0043*u*sin(a)
   return [x,y,side*(skin(x,y,false)+.00022+.00064*lump((u-.51)/.20)-.00069*smooth(.73,1,u)),u]
  },2,true,false)
 }

 // Follicles are rooted on the same continuous surfaces as the lips,
 // rather than in thin shells hovering above them.
 let seed=9183
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 function hair(surface,q,a,length,radius){
  const at=(v,w)=>new T.Vector3(...surface(v,w))
  const root=at(q,a),along=at(q+.0001,a).sub(at(q-.0001,a)).normalize()
  const across=at(q,a+.0001).sub(at(q,a-.0001)).normalize()
  const n=new T.Vector3().crossVectors(across,along).normalize()
  const drift=along.clone().multiplyScalar((rnd()-.5)*.82).addScaledVector(across,(rnd()-.5)*.62)
  drift.y-=.34
  length=min(length,(.49988-root.x)/max(.01,n.x+abs(drift.x)))
  const base=root.clone().addScaledVector(n,-.00073)
  const value=.58+.42*rnd()
  loft(9,4,4,(u,b)=>{
   const rad=radius*(1-u*u)
   const p=base.clone().addScaledVector(n,u*(length+.00073)).addScaledVector(drift,length*u*(.64+.36*u))
   const tangent=n.clone().addScaledVector(drift,(u>=.75?1.27:.64+.72*u)*length/(length+.00073)).normalize()
   const e=tangent.clone().cross(across).normalize(),f=tangent.cross(e)
   p.addScaledVector(e,rad*cos(b)).addScaledVector(f,rad*sin(b))
   return [p.x,p.y,p.z,value,surface===lower?1:0]
  },0,false)
 }
 for(let i=0;i<172;i++){
  const q=33.4+rnd()*6.75
  hair(upper,q,TAU*rnd(),(.0022+.0039*rnd())*(q>38?.74:1),.000107+.000092*rnd())
 }
 for(let i=0;i<60;i++)hair(lower,.565+.34*rnd(),PI*(.33+1.34*rnd()),.0017+.0039*rnd(),.000113+.000092*rnd())
 // Short tactile tufts framing the working edge of the disc.
 for(const side of [-1,1])for(let i=0;i<34;i++){
  hair(upper,37.3+1.97*rnd(),PI+side*(.22+.8*rnd()),.0026+.0037*rnd(),.00017+.000092*rnd())
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setIndex(near)
 g.computeVertexNormals()
 g.setIndex(far.concat(near))
 k.add(g,(_x,_y,_z,i)=>data[i],0,(_x,_y,_z,i)=>param[i])
 for(let i=0;i<tags.length;i++)g.attributes.uv.setX(i,tags[i])
 const uniforms={feeding:{value:0},curvature:{value:0},breath:{value:0}}
 const o=k.flush(null,false,material(hide,swim,{},uniforms,skinDecl,swimDecl))
 o.userData.farCount=far.length
 o.geometry.setDrawRange(far.length,Infinity)
 // A fluke on the outside of a tight turn reaches .578 from the origin.
 o.geometry.boundingSphere=new T.Sphere(new T.Vector3(),.59)
 return o
}

const swimDecl=`
 uniform float curvature,feeding,breath;
 mat2 dugTurn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 void tailLift(inout vec3 p,inout vec3 normalAt,float x,float power,float hinge,float phase){
  float angle=power*sin(phase)*smoothstep(-.087,.099,hinge-x);
  mat2 roll=dugTurn(angle);
  p.xy=vec2(hinge,0.)+roll*(p.xy-vec2(hinge,0.));
  normalAt.xy=roll*normalAt.xy;
 }
`
const swim=`
 float part=floor(U.x+.5),side=sign(L.z);
 float beat=1.81*t+.24*sin(.73*t);
 if(part==6.){
  float blink=1.-smoothstep(.023,.119,abs(mod(t+.26*sin(.91*t)+2.27,6.73)-3.365));
  float closeLid=blink*(1.-smoothstep(1.,2.38,B.z));
  p.y-=(B.y-.126*B.x+.00038)*closeLid*.956;
  p.z-=side*.00254*closeLid*max(0.,1.-B.z*B.z);
 }else if(part==7.){
  float valve=breath*(1.-smoothstep(.5,1.82,B.z));
  p.z+=side*.00193*B.y*valve;
  p.y-=valve*.00105*max(0.,1.-B.z*B.z);
 }else if(part==5.){
  float hinge=smoothstep(.09,.56,U.y);
  vec3 shoulder=vec3(.263,-.052,.088*side);
  float lead=1.11*t+.54*side+.28*sin(beat-.6);
  mat2 sweep=dugTurn(-side*hinge*(.132*sin(lead)+feeding*.105+.084*side*curvature));
  mat2 feather=dugTurn(side*hinge*(.126*cos(lead-.30)+.10*side*curvature-.187*feeding));
  p-=shoulder;p.xz=sweep*p.xz;p.yz=feather*p.yz;p+=shoulder;
  norm.xz=sweep*norm.xz;norm.yz=feather*norm.yz;
 }else if(L.x>.317&&L.y<-.022){
  float cycle=t*5.47+.53*sin(1.48*t);
  float pull=feeding*(.49-.404*cos(cycle)+.092*sin(2.*cycle-.79));
  float jaw=(part==2.||(part==9.&&B.y>.5))?1.:0.;
  if(part==3.)jaw=1.-smoothstep(.4,.85,U.y);
  float weight=smoothstep(.325,.409,L.x)*(1.-smoothstep(-.084,-.022,L.y));
  p.x+=weight*pull*mix(.00176,-.00567,jaw);
  p.y+=weight*mix(.002*sin(cycle)*feeding,-.00312*pull,jaw);
  p.z+=weight*mix(-.088*pull*L.z,.00135*feeding*sin(cycle+.35),jaw);
  if(part==9.)p.y+=.00067*feeding*U.y*sin(10.*t+208.*L.z);
 }
 if(L.x<.176){
  float effort=.84+.16*sin(t*.55)-.44*feeding;
  tailLift(p,norm,L.x,.158*effort,-.289,beat-1.57);
  tailLift(p,norm,L.x,.116*effort,-.154,beat-.91);
  tailLift(p,norm,L.x,.056*effort,-.005,beat-.38);
  if(part==4.){
   float wing=abs(L.z)/.169;
   p.y+=.0063*effort*wing*wing*cos(beat-1.84);
  }
 }
 // Arc-length preserving turn in the horizontal plane. Keep the eyes
 // and snout in the same reference frame as the feeding target.
 if(p.x<.185&&abs(curvature)>.0001){
  float u=p.x-.185,theta=curvature*u;
  float h=sin(.5*theta);
  p.xz=vec2(.185+sin(theta)/curvature,2.*h*h/curvature)+vec2(-sin(theta),cos(theta))*p.z;
  norm.xz=dugTurn(theta)*norm.xz;
 }
`

const skinDecl=`
 uniform float breath;
 float softMark(float h){return exp(-h*h);}
 float scratch(vec2 p,vec2 start,vec2 end,float bow,float width){
  vec2 axis=end-start;
  float h=dot(p-start,axis)/dot(axis,axis);
  float gate=smoothstep(0.,.22,h)*(1.-smoothstep(.62,1.,h));
  float v=dot(p-start,normalize(vec2(-axis.y,axis.x)))+bow*h*(h-1.);
  return softMark(v/(width*(.29+.71*gate)))*gate;
 }
`

const hide=`
 float part=floor(U.x+.5),x=L.x,y=L.y,z=abs(L.z);
 // Sample two oblique projections in rest space. The smaller pores
 // fade out when they are finer than the projected pixel size.
 vec2 q=L.xy+L.z*vec2(.353,.75),r=L.xz+L.y*vec2(-.43,-.88);
 float footprint=max(length(dFdx(L)),length(dFdy(L)));
 float highDetail=1.-smoothstep(.00035,.00168,footprint);
 float mottling=fb(q*21.)+.48*(n(r*49.)-.5)-.49;
 vec4 patina=ns(95.*r+19.*q);
 float pebble=fb(206.*q+patina.ba*.79)-.51;
 float grit=(n(r*1164.+q*88.)+n(q*1441.)-1.)*highDetail;
 float scar=0.;
 if(part==1.){
  vec2 spot=L.xy+.00062*vec2(pebble,mottling);
  if(L.z>0.){
   scar=scratch(spot,vec2(.062,.091),vec2(.113,.043),.027,.00152)
       +scratch(spot,vec2(.065,.083),vec2(.105,.043),.018,.00082)
       +scratch(spot,vec2(-.146,.033),vec2(-.109,.052),-.007,.0013)
       +scratch(spot,vec2(.279,.046),vec2(.303,.023),.003,.00072);
  }else{
   scar=scratch(spot,vec2(-.079,.077),vec2(.009,.041),-.016,.00131)
       +scratch(spot,vec2(.154,-.018),vec2(.192,-.023),.006,.0011);
  }
  scar*=smoothstep(.022,.055,z)*(.55+.61*patina.b);
 }
 float relief=.00029*pebble+.000118*grit+.00053*mottling+.00032*scar;
 float face=smoothstep(.353,.418,x);
 float lip=face*(1.-smoothstep(-.088,-.006,y));
 float wrinkle=0.;
 if(part==1.||part==2.){
  float w=x+.19*y-3.8*y*y+.00086*pebble;
  float pleat=softMark((w-.305)/.0026)+softMark((w-.339)/.00179)+softMark((w-.356)/.0021);
  wrinkle=pleat*softMark((y+.012)/.046)*smoothstep(.034,.074,z);
  if(part==1.){
   float fold=B.z+.61*B.x+.13*(B.x*B.x-B.y*B.y)+.055*pebble;
   wrinkle+=(softMark((fold-32.91)/.206)+.57*softMark((fold-31.86)/.28))*(1.-smoothstep(.72,.98,B.x));
   wrinkle+=.58*softMark((fold-34.12)/.199)*smoothstep(.016,.05,z);
   float lipLine=softMark((z+.0008*pebble)/.0026)*smoothstep(32.,37.,B.z);
   wrinkle+=1.59*lipLine;
  }else{
   float fold=x+.12*(y+.089)+.0005*pebble;
   wrinkle+=.86*softMark((fold-.399)/.0014)+.53*softMark((fold-.395)/.0014);
  }
  relief-=.00056*wrinkle;
 }
 float luster=.092;
 float cavity=1.;
 float under=1.-smoothstep(-.094,.038,y+.016*mottling+.004*pebble);
 col=mix(vec3(.416,.382,.343),vec3(.652,.626,.568),under*.91);
 col+=vec3(.161,.138,.117)*mottling+.078*pebble+.064*grit;
 col*=1.-.081*smoothstep(.68,.9,patina.r)*smoothstep(.16,.83,patina.b);
 col+=vec3(.196,.181,.157)*scar;
 if(part==1.||part==2.||part==6.||part==7.||part==8.){
  vec2 socket=(L.xy-vec2(.393,.004))*vec2(43.,69.);
  float mask=exp(-dot(socket,socket))*smoothstep(.02,.06,z);
  cavity-=.36*mask;
  col+=face*vec3(.037,.022,.016)*(1.-mask);
 }
 if(part==1.||part==2.){
  // Shadow under the paddle and in the corner of the mouth.
  vec2 wing=(L.xy-vec2(.236,-.065))*vec2(16.,27.);
  wing.y-=.63*wing.x;
  cavity-=.36*exp(-dot(wing,wing))*smoothstep(.051,.09,z);
  float seam=softMark((x-.413-.254*(y+.091))/.0085)*smoothstep(.051,.098,-y);
  cavity-=.55*seam;
  cavity*=1.-.19*wrinkle;
  float pad=part==1.?smoothstep(32.5,38.,B.z):smoothstep(.34,.8,U.y);
  float pin=smoothstep(.62,.86,n(667.*r+q*91.))*highDetail;
  col=mix(col,vec3(.39,.337,.283)+.21*mottling+.124*pebble+.076*grit,.64*pad);
  col-=lip*.146*pin;
  relief-=lip*.00034*pin;
 }else if(part==3.){
  float lipEdge=smoothstep(.026,.038,z);
  col=mix(vec3(.067,.042,.036),vec3(.281,.247,.226),lipEdge)+.026*pebble;
  luster=.021;
 }else if(part==4.||part==5.){
  float ventral=smoothstep(-.6,.7,-B.y);
  col*=mix(vec3(.81,.83,.87),vec3(.99,.97,.94),ventral);
  float edge=smoothstep(.78,1.,abs(B.x)+.086*pebble);
  col+=.063*edge;
  if(part==5.){
   cavity*=.59+.41*smoothstep(.17,.39,U.y);
   float pleat=sin(92.*U.y+3.8*B.x+pebble);
   col*=1.+.05*pleat*(1.-smoothstep(.25,.61,U.y));
  }
 }else if(part==6.){
  float radius=B.z;
  if(radius<1.){
   cavity=1.;
   float iris=smoothstep(.49,.711,radius)*(1.-smoothstep(.76,.97,radius));
   col=vec3(.012,.014,.015)+vec3(.119,.079,.047)*iris*(1.+.65*pebble);
   vec3 env=reflect(rd,norm);
   float sky=smoothstep(.04,.82,env.y);
   col+=vec3(.066,.145,.163)*sky;
   float window=softMark((env.y-.56)/.049)*softMark((env.x+.3)/.37);
   float glint=softMark((env.y-.454)/.029)*softMark((env.x+.31)/.035);
   col+=vec3(.57,.77,.82)*(window+.9*glint);
   luster=.52;
   relief=0.;
  }else{
   float edge=softMark((radius-1.)/.145),ridge=softMark((radius-1.26)/.19);
   cavity=mix(.57,cavity,smoothstep(1.,2.24,radius))-.34*edge;
   cavity-=.21*softMark((radius-1.55+.078*B.x*142.)/.18);
   col+=vec3(.09,.049,.03)*ridge;
   luster+=.11*ridge;
  }
 }else if(part==7.){
  float radial=B.z,slit=abs(B.y-.083*B.x*B.x+.1+.065*pebble);
  float openValve=softMark(slit/(.092+.52*breath))*(1.-smoothstep(.63,.94,radial));
  cavity=1.-.34*softMark(radial/.94)-.2*softMark((radial-1.51)/.18);
  col=mix(col,vec3(.044,.038,.037),openValve);
  relief-=.00079*openValve;
  luster*=1.-openValve;
 }else if(part==8.){
  cavity=.16+.84*smoothstep(.16,.54,U.y);
 }else if(part==9.){
  col=mix(vec3(.26,.217,.182),vec3(.851,.807,.682),U.y)*B.x;
  luster=.12;
  relief=0.;
 }
 norm=microNormal(P,norm,relief);
 vec3 lightDir=normalize(vec3(-.38,.87,.32));
 float key=sat(.27+.73*dot(norm,lightDir));
 float up=smoothstep(-.54,.95,norm.y);
 float wet=sat(dot(reflect(rd,norm),lightDir));
 float rim=pow(1.-sat(dot(-rd,norm)),3.4);
 float streak=min(.77,caustic(P,2.28));
 vec3 fill=mix(vec3(.511,.599,.64),vec3(.668,.773,.822),up);
 col*=fill+key*(vec3(.437,.432,.416)+streak*.73);
 col+=luster*vec3(.64,.9,1.)*(.78*rim*(.39+up)+.62*pow(wet,17.)+1.48*pow(wet,116.));
 col*=cavity;
 // Focused ripples skim the dorsal surface and the forehead as it
 // approaches the sunlit upper metre of the tank.
 float lens=caustic(P+vec3(.25,.0,.39),1.34);
 col+=vec3(.185,.251,.197)*smoothstep(.19,.56,lens)*up*up*(.53+.47*key);
 col+=vec3(.082,.103,.089)*pow(wet,6.)*up*cavity;
 col=mix(col,vec3(.031,.399,.467),.53*smoothstep(1.92,10.,d));
 col*=1.+vec3(.68,.35,.12)*mood.y;
`
