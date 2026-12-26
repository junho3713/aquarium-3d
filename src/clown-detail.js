import {Triangle,Vector3} from 'three'

const {PI,sin,cos,min,max,sqrt,abs,exp,sign}=Math
const bell=x=>exp(-x*x)
const ease=(a,b,x)=>{
 const u=min(1,max(0,(x-a)/(b-a)))
 return u*u*(3-2*u)
}

// Match ocean.grid's shared longitude in both the full and reduced mesh.
function smooth(geo,n,m,kind='body'){
 const {normal,position}=geo.attributes,p=new Vector3(),q=new Vector3()
 for(let i=0;i<=n;i++){
  const j=i+(n+1)*m
  p.fromBufferAttribute(normal,i).add(q.fromBufferAttribute(normal,j)).normalize()
  normal.setXYZ(i,...p)
  normal.setXYZ(j,...p)
 }
 if(kind==='body')return
 // Where the membrane closes to zero thickness, its narrow end face
 // must not inherit a normal pointing through the opposite side.
 const tri=new Triangle(),idx=geo.index.array
 function align(a,b,c,limit){
  tri.setFromAttributeAndIndices(position,a,b,c).getNormal(q)
  for(const k of [a,b,c]){
   const d=p.fromBufferAttribute(normal,k).dot(q)
   if(d>=limit)continue
   p.addScaledVector(q,limit+.009-d).normalize()
   normal.setXYZ(k,...p)
   const r=k%(n+1)
   if(k===r||k===r+m*(n+1)){
    normal.setXYZ(r,...p)
    normal.setXYZ(r+m*(n+1),...p)
   }
  }
 }
 for(let pass=0;pass<2;pass++)for(let row=0;row<m;row++){
  const i=6*(row*n+n-1)
  align(idx[i],idx[i+1],idx[i+2],.053)
  align(idx[i+3],idx[i+4],idx[i+5],.053)
 }
 if(kind==='fin'){
  // The far grid shares normals. Check the wider cells at both ends,
  // where a grazing face can switch sides as triangles are skipped.
  const rows=4*Math.ceil(m/8),steps=2*Math.round(n/6)
  for(let row=0;row<rows;row++){
   const top=Math.round(row*m/rows)*(n+1),bottom=Math.round((row+1)*m/rows)*(n+1)
   for(const u of [0,steps-1]){
    const l=Math.round(u*n/steps),r=Math.round((u+1)*n/steps)
    align(top+l,top+r,bottom+r,.007)
    align(top+l,bottom+r,bottom+l,.007)
   }
  }
 }
 // At both corners of a flat fold the two sides are almost parallel.
 // Bisect the opposing face directions to keep the edge facing inward.
 if(kind==='mouth')for(const row of [m/4,3*m/4]){
  const i=6*(row*n+n-1),j=i-6*n
  tri.setFromAttributeAndIndices(position,idx[i],idx[i+1],idx[i+2]).getNormal(p)
  tri.setFromAttributeAndIndices(position,idx[j],idx[j+1],idx[j+2]).getNormal(q)
  normal.setXYZ(row*(n+1)+n,...p.add(q).normalize())
 }
}

export function clownSurfaces({part,line,halfWidth,curve,fins,paired,ex,ey,er}){
 // Dishes behind the corneas, a crescent-shaped operculum behind the
 // cheek and a rolled lip. All dimensions use the original atlas pixels.
 function skin(u,c,s){
  const {x,y:hi,z:lo}=line.getPoint(u)
  const y=(hi+lo+(hi-lo)*c)*.5
  const r=Math.hypot(x-ex,y-ey)/er
  const eye=-2.7*bell(r/.82)+2.4*bell((r-1.132)/.216)
  const edge=x-375+.0056*(y-1053)**2
  const gill=(3.87*bell((edge+8.3)/11.91)-1.92*bell(edge/4.86))*ease(1013,1041,y)*(1-ease(1101,1123,y))
  const joint=y-1054-.489*(x-264)
  const jaw=(2.03*bell((joint+6.7)/5.31)+2.72*bell((joint-6.71)/6.75)-1.21*bell(joint/2.88))*
    (1-ease(285,314,x))*ease(264,271,x)
  const z=s*halfWidth.getPoint(u).x+sign(s)*ease(.03,.41,abs(s))*(eye+gill+jaw)
  return [x,y,z,max(270,x),y-3*c]
 }
 const n=140,m=52
 const ring=(u,v)=>skin(u,cos(2*PI*v),v===1?0:sin(2*PI*v))
 smooth(part(0,n,m,ring),n,m)
 // The mouth shares the first ring exactly. It closes into a flattened
 // fold at the back instead of leaving a pinhole through the snout.
 smooth(part(4,2,m,(u,v)=>{
  const [x,y,z]=ring(0,v),r=1-u*u
  return [x+13*u,1054+3.1*u+(y-1054)*r,z*(1-.39*u),270,y]
 }),2,m,'mouth')

 // Map a square grid onto each curved cornea. The centre and iris stay
 // resolved when distant grids skip stations. Turn the rim into the skin.
 for(const side of [-1,1])part(3,14,16,(a,b)=>{
  const p=2*a-1,q=2*b-1
  const u=1.34*p*sqrt(1-.5*q*q),v=1.34*q*sqrt(1-.5*p*p)
  const r=Math.hypot(u,v),x=ex+er*u,y=ey+er*.94*v
  let lo=0,hi=.34
  for(let j=0;j<13;j++){
   const t=.5*(lo+hi)
   if(line.getPoint(t).x<x)lo=t
   else hi=t
  }
  const t=.5*(lo+hi),row=line.getPoint(t)
  const c=(row.y+row.z-2*y)/(row.z-row.y)
  const [,py,z]=skin(t,c,sqrt(max(0,1-c*c)))
  const lens=8.84*max(0,1-(r/.97)**2)**.698
  const brow=2.31*bell((r-1.062)/.133)*(1-.29*v)
  return [x,py,side*(z+lens+brow+1.38-5.48*ease(1.121,1.34,r))]
 })

 // A paired fin can have a nearly vertical chord. Its thickness runs
 // across the membrane, perpendicular to both the chord and the sweep.
 function blade(rows,side,id){
  const a=curve(rows.map(p=>p.length===6?p.slice(0,3):[p[0],p[1],side?18.8:0]))
  const b=curve(rows.map(p=>p.length===6?p.slice(3):[p[2],p[3],side?36.1:0]))
  const w=side?4.81:3.76
  const steps=20,edges=14
  const spans=Array.from({length:steps+1},(_,i)=>{
   const u=i/steps,A=a.getPoint(u),B=b.getPoint(u)
   const sweep=a.getTangent(u).add(b.getTangent(u))
   const across=B.clone().sub(A)
   const axis=sweep.cross(across).normalize()
   if(axis.z<0)axis.negate()
   return {A,B,axis}
  })
  smooth(part(side?2:1,steps,edges,(u,v)=>{
   const {A,B,axis}=spans[Math.round(u*steps)]
   const t=.5-.5*cos(2*PI*v),q=.865*t*t*(3-2*t)+.135*t
   const p=A.clone().lerp(B,q)
   const edge=A.clone().lerp(B,.078+q*.844)
   p.addScaledVector(axis,v===1?0:w*sin(2*PI*v)*(1-u)**.61)
   if(!side){
    const sink=(1-u)**4
    if(id===3){
     p.x-=17*sink
     p.y+=(.5-q)*16*sink
    }
    else p.y+=[6,19,-8][id]*sink
   }
   return [p.x,p.y,side?side*p.z:p.z,edge.x,edge.y]
  }),steps,edges,'fin')
 }
 fins.forEach((rows,i)=>blade(rows,0,i))
 for(const side of [-1,1])paired.forEach((rows,i)=>blade(rows,side,i))
}

export const clownMotion=`
 if(B.x==0.||B.x==4.){
  vec2 face=vec2(639.-752.*L.x,1058.-752.*L.y);
  if(face.x<416.){
   float breath=t*6.57+scale*114.+.27*sin(t*1.38+stroke.x)+stroke.x;
   float g=face.x-375.+.0056*(face.y-1053.)*(face.y-1053.);
   float h=(g+7.9)/13.2;
   float cover=exp(-h*h)*smoothstep(1013.,1041.,face.y)*(1.-smoothstep(1101.,1123.,face.y));
   p.z+=sign(L.z)*cover*(.0036+.0033*sin(breath-.84));
   float jaw=(1.-smoothstep(266.,307.,face.x))*smoothstep(-.41,3.71,face.y-1054.-.489*(face.x-264.));
   p.y-=.0034*jaw*(.51+.49*sin(breath));
  }
 }
 if(B.x==1.){
  float flow=cycle-5.9*along;
  float tip=B.y*B.y;
  p.z+=tip*(.0042*sin(flow-1.04)+.0026*sin(2.*flow+3.2*L.y));
 }
`

export const clownSkin=`
 float part=floor(B.x+.5);
 vec2 px=U*1254.;
 vec2 at=vec2(639.-752.*L.x,1058.-752.*L.y);
 vec3 base=texture(hideMap,U).rgb;
 float span=752.*max(length(dFdx(L)),length(dFdy(L)));
 float detail=1.-smoothstep(1.1,5.4,span);
 vec2 site=at+L.z*vec2(178.,-209.);
 float fleck=n(site*.142)-.5;
 float grain=(n(site*.818)-.5)*detail;
 float shade=1.,shine=1.,pearl=0.;
 float relief=.000029*fleck+.000011*grain;
 vec2 orbit=(at-vec2(329.,1022.))/vec2(21.,19.74);
 float radius=length(orbit);
 if(part==0.){
  // Remove the flat pectoral from the atlas where the live blade lifts.
  vec2 finArea=(px-vec2(528.,1080.))/vec2(60.,78.);
  float mask=max(1.-smoothstep(.86,1.14,length(finArea)),
    (1.-smoothstep(22.,42.,abs(px.y-1094.)))*smoothstep(427.,491.,px.x)*(1.-smoothstep(550.,581.,px.x)));
  vec3 behind=texture(hideMap,vec2(464.+.50*(px.x-440.),952.+.53*(px.y-998.))/1254.).rgb;
  base=mix(base,behind*(.86+.12*sat((px.x-440.)/147.)),mask);
  shade*=1.-.37*exp(-dot(finArea,finArea)*1.53);
  // The chalky bars have a much softer, silvery reflection than the
  // orange ground colour. Keep their irregular black outlines intact.
  pearl=smoothstep(.36,.81,base.b);
  base=mix(base*vec3(1.082,.994,.94),base*vec3(.882,.921,.91),pearl);
  base*=.97+.069*fleck+.043*grain;
  if(detail>0.){
   // Staggered, overlapping scales follow the curved flank. Fade their
   // short trailing crescents before they shrink below a pixel.
   float row=abs(2.*B.z-1.)*26.+.48*sin(.0113*at.x)+.137*fleck;
   vec2 cells=vec2((at.x+.32*at.y)*.077+.5*mod(floor(row),2.),row);
   vec2 shell=fract(cells)-.5;
   vec3 scatter=ns(floor(cells)).rgb;
   float seam=shell.x-.256+.944*shell.y*shell.y+.059*fleck;
   float line=exp(-abs(seam)*15.)*(1.-smoothstep(.29,.498,abs(shell.y)));
   float edge=exp(-abs(seam+.117)*11.);
   float weight=detail*smoothstep(340.,413.,at.x)*(1.-smoothstep(824.,864.,at.x));
   weight*=.41+.59*smoothstep(.09,.51,abs(sin(B.z*6.283185)));
   shade+=weight*(.085*(scatter.g-.5)-.151*line+.069*edge);
   relief+=.000047*weight*(edge-.831*line+.267*scatter.r);
   shine+=weight*(scatter.b-.5)*.75;
  }
  if(at.x<421.){
   float g=at.x-375.+.0056*(at.y-1053.)*(at.y-1053.);
   float gate=smoothstep(1014.,1041.,at.y)*(1.-smoothstep(1109.,1126.,at.y));
   float edge=exp(-abs(g)*.56)*gate;
   float rim=exp(-abs(g+4.8)*.427)*gate;
   shade*=1.-.596*edge-.142*gate*exp(-abs(g+11.4)*.42);
   base+=vec3(.152,.122,.092)*rim;
   relief+=.000109*(rim-edge);
   float mouth=at.y-1054.-.489*(at.x-264.);
   float corner=1.-smoothstep(282.,310.,at.x);
   float joint=corner*exp(-abs(mouth)*.72);
   float bevel=corner*exp(-abs(abs(mouth)-4.1)*.412);
   base=mix(base,vec3(.21,.071,.035),.866*joint);
   base+=vec3(.099,.086,.051)*bevel;
   relief+=.000071*(bevel-joint);
   vec2 pit=(at-vec2(295.,1024.))*vec2(.384,.653);
   shade*=1.-.682*exp(-dot(pit,pit));
   shade*=1.-.431*exp(-abs(radius-1.14)*8.1);
  }
 }else if(part==3.){
  // The corneal dome is a separate curved surface with an inset margin.
  float rim=exp(-abs(radius-1.063)*12.);
  float socket=exp(-abs(radius-1.149)*13.);
  base=mix(vec3(.183,.074,.026)+.053*fleck,base,smoothstep(.939,1.33,radius));
  base+=vec3(.249,.166,.089)*rim;
  shade=.873-.4*socket;
  shine=.48;
  relief*=smoothstep(.926,1.2,radius);
 }else if(part==4.){
  base=mix(vec3(.277,.093,.042),vec3(.052,.024,.019),smoothstep(0.,.49,B.y));
  shade=.693;
  shine=.144;
  relief=0.;
 }else{
  float distal=B.y;
  float chord=.5-.5*cos(6.283185*B.z);
  chord=.865*chord*chord*(3.-2.*chord)+.135*chord;
  float count=part==2.?(at.y>1154.?6.:17.):(at.x>833.?17.:at.y>1101.?13.:at.x<661.?11.:15.);
  // Fin rays fan out from the base and divide near the soft margin.
  float vein=count*(chord+.029*distal*sin(3.141593*chord));
  float visible=1.-smoothstep(.207,.67,fwidth(vein));
  float ray=exp(-abs(fract(vein+.5)-.5)*14.);
  ray+=.45*exp(-abs(fract(2.*vein+.5)-.5)*13.)*smoothstep(.48,.944,distal);
  float fringe=smoothstep(.707,.945,min(base.r,min(base.g,base.b)));
  vec3 border=mix(vec3(.124,.081,.064),vec3(.479,.432,.344),.58*visible*ray+.26*distal);
  base=mix(base,border,fringe);
  base+=vec3(.101,.081,.053)*visible*ray;
  shade=.68+.256*smoothstep(0.,.648,distal)+.067*visible*ray;
  relief+=.000054*visible*ray;
  shine=.535+.194*visible*ray;
  base+=vec3(.082,.041,.018)*distal*sat(dot(rd,sun));
 }
 norm=microNormal(P,norm,relief);
 vec3 ref=reflect(rd,norm);
 float rim=pow(1.-sat(dot(-rd,norm)),3.);
 float sheen=pow(sat(dot(ref,normalize(vec3(-sun.x,.69,-sun.z)))),17.);
 float sparkle=pow(sat(dot(ref,sun)),42.);
 float up=.5+.5*norm.y;
 facing=sat(dot(norm,sun));
 float light=.519+.36*up+.207*facing+.072*fb(P.xz*1.6-P.y*.4);
 col=base*shade*(light+caustic(P,1.99)*(.087+.584*facing));
 col+=vec3(.634,.864,1.)*(.109*rim+.057*sheen+.134*sparkle)*shine;
 col+=vec3(.054,.094,.117)*pearl*(rim+.372*sheen);
 if(part==3.){
  // Quiet grey-amber iris with fine radiating fibres and a wet limbus.
  float angle=atan(orbit.y,orbit.x+.000001);
  float strands=sin(69.*angle+1.52*fleck)+.47*sin(37.*angle+3.5*radius);
  vec3 amber=mix(vec3(.203,.118,.048),vec3(.467,.287,.112),.5+.469*orbit.y);
  amber*=.957+.014*strands*detail+.167*fleck;
  amber+=vec3(.174,.123,.046)*exp(-abs(radius-.539)*35.);
  float pupil=1.-smoothstep(.454,.513,length(orbit+vec2(.043,-.012)));
  vec3 eye=mix(amber,vec3(.012,.011,.008),smoothstep(.697,.898,radius));
  eye=mix(eye,vec3(.007,.011,.013),pupil);
  float window=.138*smoothstep(.081,.818,ref.y)+.176*exp(-abs(ref.y-.57)*22.);
  eye+=vec3(.669,.821,.891)*(window+.657*pow(sat(dot(ref,sun)),78.)+.078*rim);
  col=mix(eye,col,smoothstep(.867,.973,radius));
 }
 col=bounceLight(col,norm,rd);
 vec3 transmission=exp(-vec3(.082,.046,.033)*max(0.,d-2.47));
 col=mix(water(rd),col,transmission)+rays(rd,d)*.739;
`
