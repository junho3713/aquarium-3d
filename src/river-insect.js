import {Float32BufferAttribute,Vector3} from 'three'
import {schoolMesh} from './school-mesh.js'

// Fallen grasshopper, one unit from the folded wing tips to the forehead.
// Local +X points forward and the surface cuts the thorax at Y = 0.
// All pieces share an index buffer. U.x selects the part, U.y runs from
// its root to its tip, and B describes the section and left/right side.
export function insectMesh(){
 const mesh=schoolMesh(),spans=[],uv=[],tint=[]
 function hull(part,side,from,to,rings,profile,roll=0){
  const origin=new Vector3(...from),span=new Vector3(...to).sub(origin)
  const axis=span.clone().normalize()
  const lateral=new Vector3(-axis.z,0,axis.x).normalize().applyAxisAngle(axis,roll)
  const up=new Vector3().crossVectors(lateral,axis)
  // Stations are fractions, vertical and lateral radii, then optional
  // local offsets. The shared trunk routine joins rings and closes poles.
  const rows=profile.slice().reverse().map(([u,r,w=r])=>[u,r,-r,w])
  mesh.trunk(rows,[1,0,0],[0,0,0],rings)
  spans.push((p,start)=>{
   const count=rows.length*rings+2
   const v=new Vector3()
   for(let j=0;j<count;j++){
    const i=start+j,k=profile.length-1-Math.floor((j-1)/rings)
    const [u,h,w=h,dy=0,dz=0]=profile[k]??[p.getX(i),1]
    const a=p.getY(i),b=p.getZ(i)
    v.copy(origin).addScaledVector(span,u)
     .addScaledVector(up,a+dy).addScaledVector(lateral,b+dz)
    p.setXYZ(i,v.x,v.y,v.z)
    uv.push(part,u)
    tint.push(a/h,b/w,side)
   }
   return start+count
  })
 }
 // The taper of the abdomen shows through below the pair of longer,
 // roof-shaped forewings. Pinches between plates follow its curvature.
 const abdomen=[]
 for(let i=0;i<7;i++){
  const u=.046+.126*i
  const r=.019+.077*Math.sin(1.84*u)
  abdomen.push([u,.898*r,.744*r],[u+.061,r,.816*r])
 }
 abdomen.push([.933,.074,.068])
 hull(0,0,[-.436,-.015,0],[.277,0,0],10,abdomen)
 // Flared saddle behind the head and a slanting, tucked-in face.
 hull(1,0,[.087,.01,0],[.354,.014,0],12,[
  [.1,.083,.073,.008],[.234,.111,.099,.004],[.327,.115,.102,.006],
  [.48,.099,.091,.004],[.722,.103,.093],[.845,.101,.089],[.94,.073,.063]
 ])
 hull(2,0,[.288,.028,0],[.5,.013,0],12,[
  [.09,.063,.069],[.219,.099,.092],[.39,.116,.1],
  [.587,.122,.102,-.002],[.784,.108,.082,-.008],
  [.905,.079,.057,-.012],[.977,.04,.031,-.008]
 ])

 for(const side of [-1,1]){
  const pair=(part,a,b,rings,profile,roll=0)=>{
   hull(part,side,[a[0],a[1],a[2]*side],[b[0],b[1],b[2]*side],rings,profile,roll*side)
  }
  // The compound eyes are oval, partly embedded in either side of the
  // crown. A pair of short mouthparts sits under the pointed frons.
  pair(3,[.35,.071,.077],[.463,.061,.076],9,[
   [.083,.031,.02],[.291,.053,.036],[.56,.056,.039],
   [.777,.046,.032],[.921,.031,.017]
  ])
  pair(4,[.409,-.042,.047],[.482,-.098,.024],6,[
   [.181,.029,.026],[.48,.037,.032],[.847,.023,.018]
  ])
  pair(4,[.416,-.056,.061],[.463,-.129,.051],5,[
   [.161,.012],[.547,.01,.01,.009],[.819,.008,.008,.004]
  ])
  pair(5,[.443,.08,.036],[.766,.17,.167],5,[
   [.058,.012,.011,.008],[.139,.009,.009,.018],[.31,.008,.008,.038],
   [.493,.007,.007,.046],[.676,.006,.006,.041],[.832,.005,.005,.021],[.973,.004,.004,.002]
  ])
  pair(6,[.254,.043,.054],[-.5,.019,.009],10,[
   [.053,.019,.039],[.127,.022,.071],[.233,.023,.081],
   [.436,.023,.079],[.623,.021,.071],[.781,.018,.056],
   [.897,.015,.043],[.969,.011,.026]
  ],-.895)
  // Hind femur, ridged tibia, tarsus. Their hinge sits well above
  // the water. The reverse stroke sweeps the tibia under the abdomen.
  pair(7,[.121,-.032,.052],[-.276,.225,.167],9,[
   [.056,.032,.024],[.15,.054,.043],[.318,.061,.046],
   [.538,.049,.034],[.762,.032,.026],[.899,.023,.02],[.952,.026,.023]
  ])
  pair(8,[-.255,.211,.162],[-.079,-.103,.294],6,[
   [.049,.02],[.173,.014],[.49,.011,.011,-.009],[.796,.011],[.945,.014]
  ])
  pair(9,[-.089,-.091,.289],[.042,-.111,.332],5,[
   [.084,.013],[.411,.01,.008,-.011],[.824,.008,.007,-.007]
  ])
  for(let j=0;j<5;j++){
   const u=.287+.123*j,x=-.255+.176*u,y=.211-.314*u,z=.162+.132*u
   pair(10,[x,y,z],[x-.019,y-.038,z+.013],4,[[.173,.0064]])
  }
  // Two lighter pairs of walking legs fan out to either side. Each
  // elbow overlaps the next section. Separate tags let the feet scull.
  for(let j=0;j<2;j++){
   const root=j?[.166,-.041,.049]:[.273,-.042,.041]
   const knee=j?[.028,.008,.19]:[.323,.01,.179]
   const ankle=j?[.077,-.143,.255]:[.388,-.132,.223]
   const toe=j?[.141,-.147,.279]:[.457,-.133,.227]
   const part=11+j*3
   pair(part,root,knee,6,[[.133,.021],[.426,.023],[.837,.014]])
   pair(part+1,[knee[0]+(j?.009:-.003),knee[1]-.002,knee[2]-.01],ankle,5,[
    [.082,.015],[.529,.01],[.872,.011]
   ])
   pair(part+2,[ankle[0]-.004,ankle[1]+.008,ankle[2]-.005],toe,5,[
    [.116,.011],[.482,.008,.008,-.009],[.859,.0065]
   ])
  }
 }
 const g=mesh.finish(p=>{
  let start=0
  for(const fill of spans)start=fill(p,start)
 })
 g.setAttribute('uv',new Float32BufferAttribute(uv,2))
 g.setAttribute('tint',new Float32BufferAttribute(tint,3))
 g.computeBoundingSphere()
 // Include the bow of the feelers at full struggle.
 g.boundingSphere.radius+=.058
 return g
}

// The parent scene handles the fall, bob and interception. Use elapsed
// seconds and the supplied effort only. Both heels pivot about the knee
// before the whole hind leg swings at the hip, including the tibial spines.
export function insectStroke(){
 return `
 float part=floor(U.x+.5),u=U.y,side=B.z;
 float age=stroke.x,effort=clamp(stroke.y,0.,1.);
 float phase=age*13.76+.63*sin(age*4.27)+1.24*side;
 if(part==5.){
  float bend=effort*u*(.102*sin(.831*phase-1.76*u)+.048*sin(2.34*phase-u));
  p.y+=.327*bend;
  p.z+=.027*effort*side*u*sin(phase*.73-2.11*u);
 }else if(part==6.){
  float fold=effort*u*u*(.53+.47*sin(25.47*age+.75*side+sin(phase)));
  p.y+=.023*fold;
  p.z+=.02*fold*side;
  norm.y+=.086*fold;
 }else if(part>=7.&&part<=10.){
  // Most of the stroke is recovery. Short, offset pulses keep the two
  // legs from opening and closing like a single pair of scissors.
  float beat=.5+.5*sin(phase+.421*sin(phase-.77));
  float kick=effort*beat*beat*beat;
  if(part!=7.){
   float angle=-.64*kick;
   mat2 knee=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
   vec2 hinge=vec2(-.255,.211);
   p.xy=hinge+knee*(p.xy-hinge);
   norm.xy=knee*norm.xy;
  }
  float angle=.073*kick+.034*effort*sin(phase-.81);
  mat2 hip=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  vec2 socket=vec2(.121,-.032);
  p.xy=socket+hip*(p.xy-socket);
  norm.xy=hip*norm.xy;
  p.z+=side*.024*kick*smoothstep(.061,.294,abs(L.z));
 }else if(part>=11.){
  float reach=smoothstep(.091,.229,abs(L.z));
  float paddle=phase*1.17+1.76*step(13.5,part)+.58*side;
  p.xy+=reach*effort*vec2(.039*sin(paddle),.025*cos(paddle));
 }
 `
}

// Warm, speckled cuticle and an ochre line from the cheek to the tips
// of the folded forewings. Fade the fine markings below pixel scale.
export function insectSkin(){
 return `
 float part=floor(U.x+.5),u=U.y,side=B.z;
 float pixel=max(fwidth(L.x),max(fwidth(L.y),fwidth(L.z)));
 float detail=1.-smoothstep(.007,.039,pixel);
 vec2 q=L.xy+vec2(.32,.81)*L.z;
 vec3 mottle=ns(q*24.64).rgb-.5;
 vec3 dust=ns(q*98.3).rgb-.5;
 vec3 umber=vec3(.264,.117,.046)+detail*mottle.r*vec3(.137,.076,.034);
 vec3 straw=vec3(1.,.783,.377)+detail*mottle.g*vec3(.071,.097,.083);
 vec3 copper=vec3(.811,.422,.113)+detail*mottle.b*vec3(.197,.173,.082);
 vec3 husk=vec3(.076,.04,.027);
 float gloss=.41;
 if(part==0.){
  float joint=abs(fract((u-.046)/.126+.5)-.5);
  float seam=1.-smoothstep(.021,.184,joint);
  col=mix(copper,straw,.51-.307*B.x);
  col=mix(col,umber,seam*(.33+.394*detail));
 }else if(part==1.||part==2.){
  float stripe=abs(L.y-.039-.057*(L.x-.2)-.008*mottle.r);
  float mask=1.-smoothstep(.011,.035,stripe);
  col=mix(copper,straw,.31+.316*B.x);
  col=mix(col,umber,.813*mask);
  col=mix(col,straw,.717*(1.-smoothstep(.003,.012,abs(stripe-.034))));
  if(part==1.){
   float ridge=1.-smoothstep(.009,.055,abs(L.z));
   col=mix(col,straw,.797*ridge*step(.1,L.y));
   col*=.785+.215*smoothstep(.209,.463,u);
  }
 }else if(part==3.){
  float fleck=.5+.5*cos(19.1*B.x-3.4*B.y);
  col=mix(husk,umber,.32+.475*fleck*detail);
  col+=vec3(.353,.245,.131)*smoothstep(.14,.79,B.x);
  gloss=1.34;
 }else if(part==6.){
  float vein=.5+.5*cos(22.4*B.y+2.21*u+.47*mottle.x);
  float spots=detail*smoothstep(.064,.313,.714*mottle.x+.328*dust.g);
  col=mix(copper,umber,.381+.525*spots);
  col=mix(col,straw,.757*smoothstep(.31,.831,side*B.y));
  col+=straw*.179*vein*detail;
  col*=1.-.32*smoothstep(.839,1.,u);
 }else if(part==7.){
  float ridge=1.-smoothstep(.13,.38,abs(B.x));
  float chevron=cos(35.6*u+4.87*abs(B.x)+.52*mottle.x);
  col=mix(copper,straw,.588+.217*B.x);
  col=mix(col,umber,(.271+.365*detail)*smoothstep(.14,.82,chevron));
  col=mix(col,straw,.844*ridge);
  col=mix(col,husk,.883*smoothstep(.823,.953,u));
 }else if(part==4.||part==5.||part==10.){
  col=mix(umber,husk,smoothstep(.27,1.,u));
  if(part==5.)col=mix(col,straw,.56*(1.-smoothstep(.019,.342,u)));
 }else{
  float band=1.-smoothstep(.041,.123,abs(u-.851));
  col=mix(copper,straw,.4+.266*B.x);
  col=mix(col,umber,.864*band);
  if(part==8.)col*=vec3(.91,.673,.688);
 }
 // At the tank window the insect occupies only a few pixels. Preserve
 // the broad, sunlit yellow belly seen from below as fine spots disappear.
 float smallBody=smoothstep(.014,.058,pixel);
 float belly=1.-smoothstep(-.079,.036,L.y);
 if(part<=2.||part==7.){
  vec3 gold=mix(vec3(1.,.644,.139),vec3(1.,.881,.382),belly);
  col=mix(col,gold,.226*belly+.584*smallBody);
 }else if(part==6.){
  col=mix(col,vec3(.881,.469,.104),.397*smallBody);
 }
 float rim=pow(sat(1.+dot(rd,norm)),3.);
 float flash=pow(sat(dot(reflect(rd,norm),sun)),27.);
 float light=.704+.26*facing+.128*top+.142*min(1.32,caustic(P,2.4));
 col=(col+.126*detail*dust)*(light+.126*smallBody);
 col+=gloss*vec3(.983,.923,.732)*(.174*rim+.49*flash);
 col=mix(col,vec3(.085,.204,.131),.043+.196*smoothstep(2.,8.,d));
 `
}
