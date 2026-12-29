import {Vector3,CatmullRomCurve3,Float32BufferAttribute} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {clownSurfaces,clownSkin,clownMotion} from './clown-detail.js'
import {smoothLoft} from './gallery-normals.js'
import {pelagicTrunk,tunaJaw} from './pelagic-trunk.js'

// Stations and outlines are registered to a 1254 px skin atlas. The two
// flanks share pigment coordinates, with independent world-space lighting.
const curve=pts=>new CatmullRomCurve3(pts.map(p=>new Vector3(...p)),false,'catmullrom',.32)
const {PI,sin,cos}=Math
const models={
 clown:{
  origin:[263,1058,752],eye:[329,1022,21],stroke:[13.2,.152,.18,5.9],
  body:[[264,1052,1056,9],[271,1033,1076,18],[286,1013,1096,32],[309,990,1119,52],
    [337,976,1137,66],[379,951,1154,79],[420,929,1167,87],[469,908,1176,90],
    [534,892,1173,86],[595,893,1169,79],[653,906,1177,68],[717,907,1154,54],
    [764,973,1129,39],[807,1000,1115,26],[845,1001,1121,18],[874,1019,1108,5]],
  // First and second dorsal, anal, tail. Rows pair the leading and trailing
  // edge of the same cross-section.
  fins:[
   [[458,918,648,922],[473,886,632,892],[495,862,604,868],[534,850,565,852]],
   [[676,933,812,1001],[714,902,839,974],[758,888,823,917],[784,890,804,899]],
   [[608,1157,772,1110],[657,1180,816,1142],[706,1209,802,1190],[745,1216,770,1211]],
   [[836,1008,836,1117],[879,991,879,1138],[929,962,929,1163],[967,966,967,1161],
    [996,999,996,1122],[1013,1057,1013,1079]]
  ],
  paired:[
   [[437,1073,78,461,1125,65],[487,1044,99,499,1144,88],[547,1011,118,547,1148,113],
    [572,1036,131,574,1126,129],[584,1072,137,584,1099,137]],
   [[454,1162,542,1157],[481,1213,571,1190],[516,1240,564,1231],[534,1245,549,1245]]
  ]
 },
 marlin:{
  origin:[6,242,1243],eye:[281,240,12],stroke:[5.56,.164,.29,5.8],
  body:[[6,251,252,1],[72,248,253,2.1],[145,244,253,3.9],[187,239,254,7],
   [218,234,260,12],[256,224,277,21],[284,213,289,31],[316,193,299,41],[356,168,307,53],
   [422,154,312,60],[505,156,315,62],[584,165,318,59],[682,174,313,51],
   [766,182,311,43],[862,191,291,32],[952,201,274,22],[1008,213,260,16],
   [1059,218,254,12],[1100,214,256,5]],
  fins:[
   [[345,174,949,202],[364,132,772,166],[389,73,586,132],[414,27,478,90],[433,10,433,24]],
   [[948,204,1001,213],[966,193,977,201],[979,189,976,194]],
   [[765,307,857,290],[798,329,827,313],[849,354,838,341]],
   [[944,272,1007,260],[966,279,978,272],[980,282,976,278]],
   [[1050,235,1134,235],[1080,205,1134,210],[1126,143,1160,150],[1185,81,1208,87],[1246,52,1237,57]],
   [[1050,235,1134,235],[1084,275,1138,265],[1136,333,1164,318],[1181,373,1212,379],[1246,406,1233,399]]
  ],
  paired:[
   [[392,265,46,411,278,47],[434,266,95,453,290,86],[501,271,148,512,289,144],[568,287,203,562,288,197]]
  ]
 },
 tuna:{
  origin:[37,641,1203],eye:[154,635,24],stroke:[7.71,.184,.315,5.21],
  body:[[39,644,649,2],[48,635,678,15],[71,618,696,30],[100,596,717,46],[136,573,736,63],
   [167,558,747,76],[225,534,765,93],[302,507,782,111],[389,487,795,123],[472,475,798,125],
   [560,477,794,120],[658,487,783,109],[743,511,768,92],[839,548,736,67],[940,590,695,43],
   [1027,621,663,25],[1067,626,657,21],[1110,620,663,8]],
  fins:[
   [[398,489,668,489],[424,448,570,457],[451,413,516,421],[486,388,490,400]],
   [[697,502,802,534],[738,476,782,495],[776,453,792,470],[807,444,800,453]],
   [[744,763,847,731],[784,786,820,762],[851,815,838,802]],
   [[1059,641,1163,641],[1095,610,1174,598],[1144,526,1194,536],[1196,476,1218,485],[1237,457,1227,466]],
   [[1059,641,1163,641],[1097,681,1171,686],[1150,773,1186,754],[1202,829,1217,824],[1232,849,1224,838]]
  ],
  paired:[
   [[358,641,106,385,658,108],[424,625,161,441,681,157],[498,623,192,510,651,187],[560,638,215,555,638,212]],
   [[398,788,475,787],[439,804,473,798],[507,814,494,809]]
  ]
 }
}

function build(kind,grid,material,texture){
 const {origin:[nose,axis,len],eye:[ex,ey,er],body,fins,paired,stroke}=models[kind]
 const clown=kind==='clown',bill=kind==='marlin',pieces=[]
 function part(tag,n,m,fn){
  const tint=[],uv=[]
  const g=grid(n,m,(u,v)=>{
   const [x,y,z,tx=x,ty=y]=fn(u,v)
   uv.push(tx/1254,ty/1254)
   tint.push(tag,u,v)
   return [(nose+.5*len-x)/len,(axis-y)/len,z/len]
  })
  g.setAttribute('uv',new Float32BufferAttribute(uv,2))
  g.setAttribute('tint',new Float32BufferAttribute(tint,3))
  pieces.push(g)
  return g
 }
 const line=curve(body.map(([x,y,z])=>[x,y,z])),halfWidth=curve(body.map(p=>[p[3],0,0]))
 if(clown){
  clownSurfaces({part,line,halfWidth,curve,fins,paired,ex,ey,er})
  return finish(clownSkin,swim(stroke,true)+clownMotion)
 }
 pelagicTrunk({part,line,halfWidth,bill,ex,ey,er})
 function fin(rows,side,tag,w,n=24){
  const a=curve(rows.map(p=>p.length===6?p.slice(0,3):[p[0],p[1],side?len*.025:0]))
  const b=curve(rows.map(p=>p.length===6?p.slice(3):[p[2],p[3],side?len*.048:0]))
  // A pectoral blade has a nearly vertical chord. Give it thickness
  // across the web, not along that chord, and close the two tip faces.
  const m=tag===3?6:16,spans=[]
  for(let i=0;i<=n;i++){
   const u=i/n,A=a.getPoint(u),B=b.getPoint(u)
   const normal=side?a.getTangent(u).add(b.getTangent(u)).cross(B.clone().sub(A)).normalize():new Vector3(0,0,1)
   if(i&&normal.dot(spans[i-1].normal)<0)normal.negate()
   spans.push({A,B,normal})
  }
  const g=part(tag,n,m,(u,v)=>{
   const {A,B,normal}=spans[Math.round(u*n)],q=.5-.5*cos(2*PI*v)
   const p=A.clone().lerp(B,q)
   const edge=A.clone().lerp(B,.078+q*.844)
   p.addScaledVector(normal,v===1?0:w*sin(2*PI*v)*(1-u)**.71)
   const root=(1-u)**4
   if(side){
    p.z-=root*(bill?7:9)
    if(rows[0].length===4)p.y-=root*13
   }else if(tag===1&&rows[0][0]<1000){
    p.y+=Math.sign(axis-p.y)*root*(bill?6:7)
   }
   return [p.x,p.y,side?side*p.z:p.z,edge.x,edge.y]
  })
  smoothLoft(g,n,m,'fin')
 }
 for(const rows of fins)fin(rows,0,1,len*.005)
 for(const side of [-1,1]){
  for(const rows of paired)fin(rows,side,2,len*.0064)
  if(bill)fin([[403,297,16,431,297,9],[503,328,41,517,322,39],[658,328,62,652,325,61]],side,4,2.8)
 }
 if(kind==='tuna'){
  const rows=[
   [[811,535],[845,549],[881,563],[914,578],[946,591],[977,603],[1005,615],[1031,621],[1051,626]],
   [[847,733],[878,721],[917,704],[951,692],[981,679],[1008,669],[1034,663],[1053,659]]
  ]
  rows.forEach((line,i)=>line.forEach(([x,y],j)=>{
   const f=1-j/line.length,h=(i?1:-1)*(5+12*f)
   fin([[x-14*f-5,y-.37*h,x+12*f+3,y-.64*h],[x,y+h*.62,x+6*f,y+h*.25],
        [x+6*f,y+h,x+5*f,y+.83*h]],0,3,2.3,6)
  }))
 }
 return finish(skin(bill,ex,ey,er),swim(stroke,clown)+(bill?'':tunaJaw))
 function finish(coat,pose){
  const g=mergeGeometries(pieces)
  g.userData.stroke=stroke
  g.computeBoundingSphere()
  g.boundingSphere.radius+=.085
  const uniforms={hideMap:{value:texture}}
  const markings=kind==='tuna'?'flat varying float hidePhase;':''
  return [g,material(coat,pose,{},uniforms,'uniform sampler2D hideMap;'+markings,markings)]
 }
}

export function galleryFish(grid,material,texture){
 return Object.keys(models).map(kind=>build(kind,grid,material,texture))
}

// Water moves the tail sideways. Adjust the surface tangent with the wave
// so specular reflections travel along the flank instead of sliding off.
function swim(stroke,clown){
 const [rate,amp,hinge,lag]=stroke
 return `
 float scale=length(modelMatrix[0].xyz);
 float cycle=t*${rate}*(.98+.056*sin(scale*47.))+scale*194.+.34*sin(t*1.36+scale)+stroke.x;
 float along=.5-p.x;
 float q=max(0.,along-${hinge});
 float arg=cycle-${lag}*along;
 float flex=${amp}*(q*q+.009);
 float slope=${amp}*2.*q*sin(arg)-${lag}*flex*cos(arg);
 float trail=min(0.,p.x);
 p.z+=stroke.y*flex*sin(arg)+stroke.z*trail*trail;
 norm.x+=norm.z*(slope*stroke.y-2.*stroke.z*trail);
 if(B.x>1.5 && B.x<2.5){
  float pulse=sin(cycle*${clown?'.71':'.36'}-1.3*B.y+sign(L.z)*.21);
  p.z+=sign(L.z)*B.y*B.y*pulse*${clown?'mix(.009,.045,smoothstep(-.145,-.122,L.y))':'.013'};
  p.y+=B.y*pulse*${clown?'mix(.006,.019,smoothstep(-.145,-.122,L.y))':'.008'};
 }
 `
}

function skin(bill,ex,ey,er){
 // Folded fins in the source atlas must not appear twice when a fin lifts.
 const finShadow=bill?`
  float f=sat((px.x-394.)/176.);
  float mask=(1.-smoothstep(9.,19.,abs(px.y-(275.+12.*f))))*smoothstep(392.,412.,px.x)*(1.-smoothstep(559.,575.,px.x));
  base=mix(base,texture(hideMap,vec2(px.x,296.+(px.y-282.)*.29)/1254.).rgb,mask*.93);
 `:`
  float mask=(1.-smoothstep(.79,1.08,length(vec2((px.x-460.)/112.,(px.y-649.)/41.))));
  base=mix(base,texture(hideMap,vec2(px.x,698.+(px.y-650.)*.44)/1254.).rgb,mask);
  base=mix(vec3(.301,.284,.244),base,.18+.82*smoothstep(0.,.026,B.y));
  // Broken silver bars follow the belly curve. Vary the spacing and
  // pearlescent tint per swimmer, fading the fine pattern at distance.
  float flank=smoothstep(-.31,-.16,L.x)*(1.-smoothstep(.158,.235,L.x));
  float belly=-L.y-.43*(L.x-.048)*(L.x-.048);
  float bars=flank*smoothstep(.008,.048,belly)*(1.-smoothstep(.092,.121,belly));
  vec2 spots=vec2(L.x*(21.+hidePhase*4.)+1.92*belly+hidePhase,belly*46.+hidePhase);
  float resolve=1.-smoothstep(.24,.75,fwidth(spots.y));
  vec2 mark=fract(spots)-.5;
  float fleck=1.-smoothstep(.055,.36,length(mark*vec2(1.65,.88)));
  base+=bars*resolve*(.12+.086*hidePhase)*fleck*vec3(.78,.89,1.);
  base*=1.+smoothstep(.0,.078,L.y)*(hidePhase-.5)*vec3(-.18,.13,.27);
 `
 return `
 vec2 px=U*1254.;
 vec3 base=texture(hideMap,U).rgb;
 float iris=0.;
 float shade=1.;
 if(B.x<.5){
  ${finShadow}
  // Suppress white paper picked up by the mip chain on a narrow ridge.
  float paper=smoothstep(.8,.97,min(base.r,min(base.g,base.b)))*
              max(smoothstep(.43,.49,L.x),smoothstep(.75,.95,abs(cos(B.z*6.283185))));
  base=mix(base,mix(vec3(.54,.61,.64),vec3(.047,.114,.178),smoothstep(-.025,.018,L.y)),paper);
  vec2 eye=(px-vec2(${ex}.,${ey}.))/${er}.;
  iris=1.-smoothstep(.74,1.15,length(eye));
  // Preserve the pigment of the iris and the dark pupil in bright water.
  base*=1.-iris*.13;
  shade-=.13*exp(-abs(length(eye)-1.06)*8.);
 }else{
  if(B.x>4.5){
   base=mix(vec3(.312,.292,.247),vec3(.028,.018,.02),smoothstep(.083,.47,B.y));
   shade=1.-.55*B.y;
  }else if(B.x>3.5)base=vec3(.086,.149,.162);
  else if(B.x>2.5){
   float edge=abs(sin(B.z*6.283185));
   base=mix(vec3(.094,.104,.086),vec3(.93,.721,.178),smoothstep(.024,.47,edge)*(1.-smoothstep(.83,1.,B.y)));
  }else{
   // Small, translucent fin edges can pick up the white background of the
   // reference at low mip levels. Tint those edges in the submerged colour.
   float fade=smoothstep(.78,.96,min(base.r,min(base.g,base.b)));
   base=mix(base,${bill?'vec3(.075,.129,.218)':'vec3(.186,.214,.232)'},fade);
   shade=.78+.22*B.y;
  }
 }
 // The reflective layer is view dependent. Break up the sheen at the scale
 // level and attenuate the red channel with the length of the water path.
 float grain=ns(px*.51).g-.5;
 float ripple=caustic(P,1.99);
 float up=.5+.5*norm.y;
 float rim=pow(sat(1.-abs(dot(norm,rd))),3.);
 vec3 ref=reflect(rd,norm);
 float sheen=pow(sat(dot(ref,normalize(vec3(-sun.x,.69,-sun.z)))),17.);
 float sparkle=pow(sat(dot(ref,sun)),42.);
 float light=.53+.38*up+.195*facing+.072*fb(P.xz*1.6-P.y*.4);
 col=base*shade*(1.+.074*grain)*vec3(.865,.978,1.066)*(light+ripple*(.096+.65*facing));
 col+=vec3(.62,.868,1.)*(.13*rim+sheen*.177+sparkle*.162)*(1.-iris*.8)*(B.x>4.5?1.-.93*smoothstep(.08,.32,B.y):1.);
 col+=vec3(.64,.83,.91)*iris*pow(sat(dot(ref,sun)),89.)*.26;
 col=bounceLight(col,norm,rd);
 vec3 transmission=exp(-vec3(.082,.046,.033)*max(0.,d-2.47));
 col=mix(water(rd),col,transmission)+rays(rd,d)*.79;
 `
}
