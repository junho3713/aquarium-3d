import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {cos,sin,PI}=Math, tau=2*PI
const v=(...a)=>new T.Vector3(...a)
const ease=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)

// Use one clock for the jaw and the cleaning pass. The cleaner only goes
// between the lips during the held breath, and leaves before closure.
export function cleaning(t){
 const u=t-14*Math.floor(t/14)
 return {
  open:ease(1,2.25,u)-ease(7.65,8.9,u),
  approach:ease(1.8,3.34,u)-ease(6.53,7.54,u),
  brush:ease(3.36,3.86,u)-ease(5.98,6.5,u)
 }
}

export function cleanerPose(o,eel,t){
 const {approach:a,brush:b}=cleaning(t)
 const x=.54-.035*a-.014*b+.004*b*sin(6*t)
 // Follow the same three components of the neck wave as the moray skin.
 const dx=.034*sin(t*.61),dy=.032*sin(t*.71)+.049,dz=-.028*sin(t*.53+x*4)
 const q=o.position.set(x+dx*a,-.128-.009*sin(1.6*t)+a*(.098+.009*sin(1.6*t)+dy)+.006*b*sin(t*8),
   .047+.008*sin(t*1.6)+a*(dz-.018-.008*sin(t*1.6))-.01*b)
 q.multiplyScalar(eel.scale.x).applyQuaternion(eel.quaternion).add(eel.position)
 o.rotation.set(.18*sin(t*2.2),2.9+.18*a,.13+.71*sin(a*PI)+.052*sin(t*4.2),'YZX')
 o.quaternion.premultiply(eel.quaternion)
}

// Smooth, staggered retreats. The same amount is used for both heading
// samples in one frame so that stopping under cover can't flip the fish.
export function shelter(previous,nearest,dt,index){
 const alarm=1-ease(.88,1.57-.043*index,nearest)
 if(dt<0||dt>.25)return alarm
 return T.MathUtils.lerp(previous,alarm,1-Math.exp(-dt*(alarm>previous?7-.57*index:1.14+.16*index)))
}

const lighting=`
 float gloss=pow(sat(dot(reflect(rd,norm),sun)),32.);
 float rim=pow(1.-abs(dot(rd,norm)),3.);
 col*=vec3(.60,.62,.67)+vec3(.62,.73,.77)*(.77*facing+.39*top)+caustic(P,1.62)*(.23+.77*facing);
 col+=vec3(.42,.67,.78)*(.36*gloss+.14*rim);
 col=mist(bounceLight(col,norm,rd),rd,d)+rays(rd,d)*.6;
`

// Build once in metres. One indexed draw per animal, even with the two
// rows of cupped suckers and the flexible antennae.
export function reefLife({grid,paint,ellip,tube,material}){
 const parts=[]
 function model(name,color,motion){
  const g=mergeGeometries(parts)
  parts.length=0
  g.userData.species=name
  return [g,material(color+lighting,motion)]
 }
 function oval(point,radii,tag,angle=0){
  ellip(parts,...point,...radii,[tag,0,0],angle)
 }
 function stalk(points,r,tag,n=10){
  tube(parts,points,r,[tag,0,0],n)
 }
 function octopus(){
  // Local +Z looks out from the stone. The collar and the mantle overlap
  // behind the eyes, with separate breathing and tracking movements.
  const mantle=grid(62,44,(u,w)=>{
   const a=tau*u,h=PI*w,r=sin(h)*(.258+.052*cos(h))
   const bump=.005*sin(19*a+sin(h*12))*sin(h*21)+.003*sin(a*31+h*8)
   return [r*sin(a),.40+.31*cos(h)+.042*cos(a)*sin(h),
    -.113-.107*cos(h)+(r+bump)*cos(a)*1.11]
  })
  parts.push(paint(mantle,[0,0,0]))
  oval([0,.222,.093],[.256,.18,.223],0)
  for(const side of [-1,1]){
   const eye=v(.179*side,.329,.222)
   oval(eye,[.099,.102,.091],0,.26*side)
   oval([.204*side,.333,.259],[.061,.053,.054],3)
   const axis=v(.57*side,0,.82)
   for(const [dist,rx,ry,rz,tag] of [[.044,.04,.031,.014,4],[.053,.034,.008,.008,5],[.059,.005,.003,.003,6]]){
    const center=v(.204*side,.333,.259).addScaledVector(axis,dist)
    if(tag===6)center.add(v(-.011,.009,.003))
    const globe=new T.SphereGeometry(1,30,16).scale(rx,ry,rz).rotateY(.607*side).translate(...center)
    parts.push(paint(globe,[tag,0,0]))
   }
   stalk([[.16*side,.376,.282],[.213*side,.396,.268],[.27*side,.357,.232]],.02,0)
   // The papillae break the outline without an extra displacement pass.
   for(let i=0;i<13;i++){
    const a=side*(.34+2.41*(i*.618%1)),h=.52+1.16*(i*.3827%1)
    const r=sin(h)*(.258+.052*cos(h)),s=.008+.005*cos(i*9.83)
    oval([r*sin(a),.40+.31*cos(h)+.042*cos(a)*sin(h),-.113-.107*cos(h)+r*cos(a)*1.11],[s,s*1.24,s],0)
   }
  }
  stalk([[-.153,.218,.117],[-.231,.21,.134],[-.305,.18,.14]],.043,0)
  oval([-.304,.18,.14],[.012,.033,.032],3)
  // Each path specifies bend angle, distance from the axis and elevation.
  // The first pair reach out and unroll, the others grip the column.
  const tips=[
   [[.16,.51,-.23],[.59,.58,-.41],[.99,.65,-.27],[.83,.68,-.14],[.68,.66,-.19],[.74,.65,-.24]],
   [[-.17,.53,-.23],[-.48,.51,-.56],[-.95,.49,-.77],[-1.48,.50,-.67],[-1.38,.54,-.57],[-1.23,.53,-.62]],
   [[1.09,.57,-.07],[1.38,.72,.14],[1.55,.79,.33],[1.3,.73,.39],[1.19,.68,.29],[1.32,.69,.245]],
   [[-1.21,.56,-.22],[-1.46,.64,-.30],[-1.86,.69,-.16],[-1.79,.66,.014],[-1.59,.65,.032],[-1.55,.64,-.055]],
   [[1.78,.48,-.24],[1.53,.48,-.55],[1.13,.477,-.68],[.59,.46,-.64],[.36,.46,-.56]],
   [[-1.90,.49,-.21],[-1.58,.48,-.41],[-1.10,.48,-.46],[-.66,.46,-.35],[-.52,.46,-.25]],
   [[2.56,.48,-.19],[2.37,.48,-.48],[1.97,.46,-.77],[1.47,.45,-.93],[1.07,.46,-.90]],
   [[-2.6,.48,-.21],[-2.89,.48,-.48],[-3.43,.49,-.51],[-3.99,.47,-.4],[-4.09,.46,-.30]]
  ]
  const polar=([a,r,h])=>v(sin(a)*r,h,cos(a)*r)
  const curves=tips.map((rows,i)=>{
   const a=(i%2?-1:1)*(.34+.8*Math.floor(i/2))
   return new T.CatmullRomCurve3([[a,.11,.169],[a,.272,.132],[a,.405,.085],[a,.493,-.016],...rows].map(polar))
  })
  const order=[0,2,4,6,7,5,3,1]
  for(const [k,i] of order.entries()){
   const path=curves[i],next=curves[order[(k+1)%8]]
   const web=grid(16,12,(u,w)=>{
    const f=(.012+.343*w)*(1-.185*sin(PI*u))
    const p=path.getPointAt(f).lerp(next.getPointAt(f),u)
    p.y+=.115*(1-.21*w-.15*w*sin(PI*u))
    return p.toArray()
   })
   parts.push(paint(web,[0,0,0]))
   const N=68,frames=path.computeFrenetFrames(N,false)
   const ref=v(0,-1,0),twist=Math.atan2(ref.dot(frames.binormals[0]),ref.dot(frames.normals[0]))
   const radius=f=>.004+.126*(1-f)**1.36
   const radial=(j,a)=>frames.normals[j].clone().multiplyScalar(cos(a)).addScaledVector(frames.binormals[j],sin(a))
   const points=Array.from({length:N+1},(_,j)=>path.getPointAt(j/N))
   const face=j=>twist+[3.9,2.98,-2.72,1.8,-1,2,2,-2][i]*ease(.16,.66,j/N)
   const arm=grid(16,N,(u,w)=>{
    const j=Math.round(N*w)
    return points[j].clone().addScaledVector(radial(j,face(j)+tau*u),radius(w)).toArray()
   })
   parts.push(paint(arm,(x,y,z,j)=>[1,arm.attributes.uv.getY(j),i]))
   for(let j=17;j<65;j+=j<30?4:j<45?3:2){
    for(const sign of [-1,1]){
     const a=face(j)+sign*.405,r=radius(j/N),out=radial(j,a),right=radial(j,a+PI/2)
     const center=points[j].clone().addScaledVector(out,r*.89)
     const lip=[[.26,0],[.35,.19],[.33,.26],[.224,.263],[.126,.178],[0,.159]]
     const cup=grid(9,5,(u,w)=>{
      const [rr,h]=lip[Math.round(w*5)]
      return center.clone().addScaledVector(out,r*h).addScaledVector(right,cos(tau*u)*rr*r)
       .addScaledVector(frames.tangents[j],sin(tau*u)*rr*r).toArray()
     })
     parts.push(paint(cup,[2,j/N,i]))
    }
   }
  }
  return model('octopus',`
   // Two projections keep the pattern continuous over curled arms.
   vec2 q=L.xy+vec2(.47,.71)*L.z;
   vec2 h=L.yz+vec2(.39,-.83)*L.x;
   float grain=.54*n(q*255.)+.46*n(h*238.);
   float islands=.54*fb(q*8.)+.46*fb(h*7.);
   float freckles=.44*fb(q*53.)+.56*fb(h*69.);
   float tinting=smoothstep(.21,.79,.5+.5*cos(t*.54-1.36)+.48*(islands-.5));
   float pigment=smoothstep(.34,.655,.65*islands+.35*freckles+.105*(grain-.5));
   vec3 stone=mix(vec3(.053,.125,.136),vec3(.34,.46,.41),pigment);
   vec3 copper=mix(vec3(.29,.034,.014),vec3(1.18,.427,.187),pigment);
   col=mix(stone,copper,tinting);
   col+=vec3(.56,.41,.28)*smoothstep(.62,.74,freckles*.7+grain*.3);
   col*=.91+.18*grain;
   col*=.81+.19*smoothstep(.0,.23,L.y+.13);
   float skinFold=sin(L.y*135.+8.*fb(h*6.));
   col*=1.-.094*skinFold*smoothstep(.21,.47,L.y);
   if(B.x>.5&&B.x<1.5)col=mix(col,vec3(.82,.45,.307),.62*smoothstep(.75,.95,cos(6.283185*U.x)));
   if(B.x>1.5&&B.x<2.5)col=mix(vec3(.313,.093,.06),vec3(1.,.81,.615),smoothstep(.1,.49,U.y)*(1.-smoothstep(.56,.93,U.y)));
   if(B.x>2.5)col=vec3(.054,.026,.011);
   if(B.x>3.5)col=mix(vec3(.27,.071,.017),vec3(.91,.612,.15),.4+.53*n(q*150.));
   if(B.x>4.5)col=vec3(.009,.013,.016);
   if(B.x>5.5)col=vec3(.92,1.,1.);
  `,`
   float wave=t*1.38;
   float mantle=smoothstep(.31,.69,L.y);
   float reach=smoothstep(.23,.87,B.y);
   float travel=wave+B.z*2.47-B.y*5.2;
   if(B.x<2.5){
    p.y+=mantle*(.022*sin(wave)-.012*cos(wave*.54));
    p.xz+=mantle*(L.xz+vec2(0.,.16))*.09*cos(wave);
    p.y+=reach*(.052*sin(travel)+.044*cos(.61*t+B.z));
    p.xz+=reach*vec2(.032*cos(travel),.028*sin(travel*.72));
   }
   // Roll the two reaching arms from the elbow to the tip. Both
   // suckers and their support share the pivot, keeping each cup attached.
   if(B.x>.5&&B.x<2.5&&B.z<2.5){
    float curl=.62*sin(t*1.17+B.z*2.5-B.y*2.)*smoothstep(.38,.92,B.y);
    vec2 pivot=B.z<.5?vec2(.306,-.41):B.z<1.5?vec2(-.36,-.684):vec2(.64,.12);
    mat2 turn=mat2(cos(curl),sin(curl),-sin(curl),cos(curl));
    p.xy=pivot+turn*(p.xy-pivot);
    norm.xy=turn*norm.xy;
   }
   float lift=smoothstep(.06,.23,L.y);
   p.x+=lift*(.052*sin(t*.65)+.018*cos(t*1.41));
   p.y+=lift*.028*cos(t*.67);
   p.z+=lift*.072*sin(t*.59);
   p.y+=lift*.044*sin(.83*t+.6);
  `)
 }
 function cleaner(){
  // Arched abdomen, paired walking legs, cleaning chelae and tail fan.
  oval([.025,.004,0],[.036,.015,.014],0,.06)
  for(let j=0;j<6;j++){
   const u=j/5
   oval([-.007-.051*u,.006-.033*u*u,0],[.014-u*.005,.013-u*.006,.012-u*.005],0,.84*u)
  }
  for(const side of [-1,1]){
   oval([.052,.017,.009*side],[.0046,.0047,.0047],2)
   for(let j=0;j<4;j++){
    const x=.024-.009*j,b=side*(.031+.003*j)
    stalk([[x,0,0],[x+.01,-.012,b*.42],[x-.002*j,-.01,b*.82],[x+.009-.014*j,-.032,b]],.00127,1)
   }
   stalk([[.03,.004,.008*side],[.045,-.011,.013*side],[.064,-.014,.02*side],[.078,-.003,.022*side]],.00156,3)
   for(const k of [-1,1])stalk([[.078,-.003,.022*side],[.084,-.001+.003*k,.022*side],[.089,.002+.002*k,.022*side]],.0011,3)
   stalk([[.05,.013,0],[.077,.033,.014*side],[.128,.052,.073*side],[.17,.046,.102*side]],.00091,4,17)
   stalk([[.047,.015,0],[.054,.048,.012*side],[.042,.092,.045*side],[.013,.116,.108*side]],.00083,4,17)
   for(let j=0;j<2;j++)oval([-.067,-.033,side*(.004+.008*j)],[.017,.004,.006],j,.74)
  }
  return model('cleaner',`
   float ivory=1.-smoothstep(.0021,.0038,abs(L.z));
   float rings=smoothstep(.72,.95,cos(L.x*584.))*smoothstep(.0,.055,-L.x);
   col=mix(vec3(.85,.102,.03),vec3(.98,.885,.772),max(ivory,smoothstep(.61,.84,norm.y)));
   col+=vec3(.049,.33,.24)*rings;
   col*=.74+.26*smoothstep(-.01,.005,L.y);
   if(B.x>.5)col=vec3(.885,.82,.706);
   if(B.x>1.5&&B.x<2.5)col=vec3(.02,.009,.004);
   if(B.x>2.5&&B.x<3.5)col=mix(col,vec3(.73,.235,.102),smoothstep(.055,.067,L.x));
   col*=.74+.26*n(L.xy*412.);
  `,`
   float side=sign(L.z);
   if(B.x>3.5){
    float tip=smoothstep(.03,.16,L.x+L.y);
    p.y+=tip*.026*sin(t*3.+side*L.x*12.);
    p.z+=tip*.033*cos(t*2.33+L.y*21.+side);
   }else if(B.x>2.5){
    p.y+=.009*smoothstep(.034,.08,L.x)*sin(18.*t+side);
   }else if(B.x>.5&&B.x<1.5){
    p.x+=.006*smoothstep(.012,.032,-L.y)*cos(11.*t+side*L.x*200.);
   }
  `)
 }
 function anemone(){
  // Keep one mesh and one material per host. Weld the shading across
  // each radial seam without breaking the circumference coordinate.
  function radial(g,sides,tag,axis){
   const n=g.attributes.normal,w=sides+1,last=n.count-w
   const a=v(),b=v()
   for(let i=0;i<=last;i+=w){
    a.fromBufferAttribute(n,i).add(b.fromBufferAttribute(n,i+sides)).normalize()
    n.setXYZ(i,...a);n.setXYZ(i+sides,...a)
   }
   for(let i=0;i<w;i++){
    if(axis)n.setXYZ(i+last,...axis)
    else{n.setXYZ(i,0,1,0);n.setXYZ(i+last,0,-1,0)}
   }
   parts.push(paint(g,tag))
  }
  // The oral disc rises in folds, then rolls down into the pedal column.
  // The first rings describe a slightly open, oval mouth at the centre.
  const rings=[
   [0,.027],[.061,.033],[.096,.052],[.141,.058],[.25,.049],
   [.48,.045],[.736,.036],[.919,.033],[.986,.027],[1,.014],
   [.946,-.005],[.832,-.021],[.692,-.034],[.364,-.039],[0,-.041]
  ]
  const pleat=(a,r)=>.012*r*(sin(5*a+.46*r)+.61*cos(9*a-1.71*r))+.004*r*sin(17*a)
  radial(grid(72,14,(u,t)=>{
   const a=u*tau,[r,y]=rings[Math.round(t*14)]
   const rim=.049*sin(3*a+.6)+.031*cos(7*a+1.4*r)+.021*sin(13*a)
   const w=r*(1+r*rim)
   return [.272*w*cos(a),y+pleat(a,r)*(1-ease(.664,.91,t)),
    .243*w*sin(a)*(.52+.48*ease(.103,.302,r))]
  }),72,(_x,_y,_z,i)=>[0,rings[Math.floor(i/73)][0],0])

  // More rings on the bulbs, fewer on the long shafts. The final rings
  // make a soft rounded cap even where the bulb tapers to a short nipple.
  const rows=[0,.115,.234,.362,.479,.578,.661,.722,.771,.81,.847,.881,.912,.939,.961,.978,.992,1]
  const thickness=[1.147,1.068,.936,.826,.756,.697,.683,.711,.817,.979,1.176,1.33,1.279,1.067,.748,.471,.287,0]
  const count=126,sides=10
  for(let i=0;i<count;i++){
   const a=i*2.399963+.026*sin(i*13.72),r=Math.sqrt(.037+.914*(i+.5)/count)
   const c=cos(a),s=sin(a),phase=(i*.738217%1)*tau
   const seed=.5+.5*cos(7.41*i+.96)
   const height=.214-.112*r*r+.068*seed+.014*sin(i*4.36)
   const w=.0142+.0027*sin(i*1.733)+.0019*(1-seed)
   const start=.026-.022*r*r+pleat(a,r)
   const spread=.083*r+.014*cos(5.29*i)
   const points=rows.map(t=>{
    const wave=t*(.069*sin(4.43*t+phase)+.036*cos(7*a))
    const radius=r+.025*t*sin(t*6+phase)
    const turn=spread*t*(1.98-t)+t*.012*cos(5*t+a)
    const offset=radius*.235*wave+.009*t*sin(5*t+8*a)
    return v((.259*r+turn)*c-offset*s,start+height*t,(.228*r+turn)*s+offset*c)
   })
   // Sections are perpendicular to the actual curve, retaining the
   // rounded silhouette as the outer tentacles curl over the disc.
   const axes=points.map((p,j)=>{
    const along=(points[j+1]||p).clone().sub(points[j-1]||p).normalize()
    const wide=v(c,0,s).cross(along).normalize()
    return {along,wide,deep:v().crossVectors(along,wide)}
   })
   const tube=grid(sides,rows.length-1,(u,v)=>{
    const j=Math.round(v*(rows.length-1)),t=rows[j]
    const bulb=1+(.23*cos(3.67*i)-.087)*ease(.714,.861,t)
    const radius=w*thickness[j]*bulb
    const {wide,deep}=axes[j]
    return points[j].clone().addScaledVector(wide,radius*cos(tau*u))
     .addScaledVector(deep,radius*sin(tau*u))
   })
   const uv=tube.attributes.uv
   for(let j=0;j<uv.count;j++)uv.setY(j,rows[Math.floor(j/(sides+1))])
   radial(tube,sides,[1,phase,r],axes[axes.length-1].along)
  }
  const g=mergeGeometries(parts)
  parts.length=0;g.userData.species='anemone'
  g.computeBoundingSphere()
  g.boundingSphere.radius+=.052 // include the maximum shader deflection
  // Simulate transmission through the soft tissue without alpha-sorting
  // hundreds of overlapping tentacles. Keep the picking shell identical.
  return [g,material(`
   float stem=step(.5,B.x);
   float h=stem*U.y;
   float rim=pow(sat(1.+dot(norm,rd)),2.34);
   float bulb=smoothstep(.714,.894,h);
   float warm=.5+.5*sin(2.81*B.y+4.71*B.z+L.x*5.1);
   float fleck=n((L.xy+L.z*vec2(.79,.43))*487.);
   float grain=n(L.xz*123.+L.y*vec2(41.,61.));
   float rootLight=smoothstep(.014,.65,h);
   float occlusion=mix(.36+.137*B.z,1.,rootLight);
   vec3 pigment;
   if(stem<.5){
    float channel=.5+.5*sin(144.5133*U.x+U.y*3.);
    pigment=mix(vec3(.121,.112,.049),vec3(.369,.291,.146),channel);
    pigment*=.66+.34*smoothstep(.068,.117,B.y);
    pigment+=vec3(.241,.085,.061)*exp(-abs(B.y-.122)*37.);
    occlusion=.62-.27*smoothstep(.286,.592,U.y);
   }else{
    vec3 stalk=mix(vec3(.235,.379,.169),vec3(.648,.578,.304),warm*.664);
    vec3 rose=mix(vec3(.934,.254,.247),vec3(.987,.612,.309),warm);
    float streak=.5+.5*sin(31.41593*U.x+1.842*h+grain*.273);
    pigment=mix(vec3(.119,.132,.051),stalk,smoothstep(.018,.454,h));
    pigment=mix(pigment,rose,smoothstep(.46,.854,h+.035*grain));
    pigment*=.941+.074*streak;
    pigment+=vec3(.211,.173,.128)*exp(-abs(h-.746)*32.);
    pigment=mix(pigment,vec3(.996,.813,.627),.718*smoothstep(.921,.998,h));
   }
   float key=.43+.454*sat(dot(sun,norm)*.73+.27)+.221*top;
   float ca=caustic(P,1.67);
   float transmission=sat(.63-.58*dot(sun,norm))*(.39+.61*rim);
   float gleam=pow(sat(dot(reflect(rd,norm),normalize(vec3(.24,.86,.37)))),27.);
   float glint=pow(sat(dot(reflect(rd,norm),sun)),46.);
   col=pigment*(key+.287*ca)*(.897+.134*fleck+.063*grain);
   col+=mix(vec3(.333,.338,.105),vec3(.941,.356,.19),bulb)*transmission*rootLight*.52;
   col+=vec3(.677,.811,.812)*(.15*rim+.26*gleam+.177*glint)*(.46+.54*bulb);
   col=mist(col*occlusion,rd,d)+rays(rd,d)*.57;
  `,`
   if(B.x>.5){
    // The whole colony follows the swell. Local phase offsets let the
    // tips drift independently while keeping each socket planted.
    float h=U.y;
    float phase=modelMatrix[3].z*.784+L.x*5.03+L.z*4.14-h*.853;
    float eddy=1.68*t+B.y-.673*h;
    vec2 flow=vec2(.028*sin(1.194*t+phase)+.011*cos(eddy),
                   .022*cos(.91*t+.711*phase)+.008*sin(eddy*1.36));
    p.xz+=h*h*flow;
    p.y+=.009*h*h*sin(eddy+.831*phase);
    norm.y-=h*dot(norm.xz,flow)*(7.4+3.1*B.z);
   }
  `)]
 }
 return {octopus:octopus(),cleaner:cleaner(),anemone:anemone()}
}
