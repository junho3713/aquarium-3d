import {Float32BufferAttribute,Mesh,Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {anatomy} from './anatomy.js'

// Calanoid in body lengths. The transparent prosome has a continuous
// rounded head shield and four overlapping thoracic plates. The narrow
// segmented urosome ends at a pair of caudal rami, before the bristles.
const trunk=[
 [-.417,-.031,0,.028,.024],[-.371,-.022,0,.036,.029],[-.36,-.02,0,.029,.028],
 [-.314,-.014,0,.043,.034],[-.302,-.012,0,.035,.028],[-.24,-.008,0,.052,.042],
 [-.23,-.007,0,.045,.035],[-.193,-.002,0,.055,.045],[-.187,.009,0,.09,.082],
 [-.136,.012,0,.11,.089],[-.125,.012,0,.096,.081],[-.114,.009,0,.119,.098],
 [-.049,.009,0,.135,.104],[-.038,.008,0,.122,.098],[-.022,.008,0,.14,.111],
 [.044,.011,0,.153,.122],[.058,.012,0,.14,.116],[.074,.011,0,.157,.127],
 [.153,.014,0,.166,.14],[.165,.017,0,.154,.129],[.183,.018,0,.171,.144],
 [.277,.017,0,.168,.142],[.371,.008,0,.138,.114],[.449,-.002,0,.089,.074],
 [.481,-.007,0,.052,.04],[.499,-.021,0,.016,.012],[.5,-.024,0,.001,.001]
]
const {sin}=Math

export function copepod({grid,material}){
 const pieces=[]
 const add=(g,[part,index=0,side=0])=>{
  const count=g.attributes.position.count
  const tint=new Float32BufferAttribute(new Float32Array(3*count),3)
  for(let i=0;i<count;i++)tint.setXYZ(i,part,index,side)
  g.setAttribute('tint',tint)
  pieces.push(g)
  return g
 }
 const V=(x,y,z)=>new Vector3(x,y,z)
 const {surface,sweep}=anatomy({grid,V,add})
 // Keep rings perpendicular to X so the two lips of a joint cannot
 // intersect where the dorsal line changes abruptly.
 surface(trunk.length-1,14,(u,a)=>{
  const [x,y,z,h,w]=trunk[Math.round(u*(trunk.length-1))]
  return V(x,y+h*Math.cos(a),z+w*sin(a))
 },[0])
 for(const side of [-1,1]){
  const limb=([part,index=0],n,path)=>sweep(path.map(([x,y,z,r,w=r])=>[x,y,z*side,r,w]),[part,index,side],0,n,1)
  // The long first antennae fan out sideways. Several tapered sensory
  // bristles follow the same bending wave as their attachment points.
  const stalk=[
   [.358,.063,.051,.023],[.421,.102,.149,.02],[.446,.148,.242,.015],
   [.446,.188,.323,.015],[.423,.23,.396,.014],[.38,.256,.48,.011],
   [.317,.268,.558,.009],[.23,.263,.625,.007],[.131,.235,.682,.002]
  ]
  limb([1],6,stalk)
  for(const i of [2,3,5,6,7]){
   const [x,y,z]=stalk[i]
   limb([1],3,[[x,y,z,.0043],[x+.046,y+.029+.009*sin(i),z+.058,.0005]])
  }
  // Second antenna and a shorter feeding palp below the eye.
  limb([2],5,[[.344,-.046,.063,.018],[.392,-.139,.102,.019],[.47,-.19,.136,.011],[.56,-.187,.149,.002]])
  limb([2],5,[[.246,-.08,.056,.023],[.277,-.167,.092,.018],[.342,-.219,.103,.014],[.409,-.23,.118,.002]])
  for(let j=0;j<4;j++){
   const x=.151-.082*j,y=-.105+.01*j
   // Two distal rakes on each of four pairs of swimming legs.
   limb([3,j],6,[[x,y,.052,.02],[x-.029,y-.066,.103,.023],
    [x-.108,y-.123,.133,.015],[x-.176,y-.15,.156,.006]])
   for(const s of [-1,1])limb([3,j],4,[[x-.109,y-.12,.132,.011],
    [x-.154,y-.143+.021*s,.171,.009],[x-.212,y-.155+.031*s,.19,.001]])
  }
  limb([4],6,[[-.408,-.03,.013,.022],[-.454,-.034,.029,.022],[-.495,-.042,.043,.013],[-.5,-.043,.045,.003]])
  for(let i=0;i<4;i++){
   const x=-.605-.057*sin(1.1*i),dy=.036*(i-1.5),z=.061+i*.025
   limb([4],4,[[-.487,-.041,.04,.007],[(x-.487)*.5,-.047+dy*.54,.051+i*.01,.005],
    [x,-.042+dy,z,.0007]])
  }
 }
 const g=mergeGeometries(pieces)
 g.computeBoundingSphere()
 g.boundingSphere.radius+=.16
 const shader=material(shell,paddle,{transparent:true,forceSinglePass:true},
  {copeTime:{value:0},copeKick:{value:0}},'','uniform float copeTime,copeKick;')
 return new Mesh(g,shader)
}

const paddle=`
 float kick=clamp(copeKick,0.,1.);
 float phase=copeTime*23.;
 if(B.x==3.){
  // The distal pair starts the power stroke, then its neighbours.
  float beat=phase+1.08*B.y;
  float angle=(.29+.47*kick)*sin(beat)-.19*kick;
  mat2 turn=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  vec2 joint=vec2(.151-.082*B.y,-.105+.01*B.y);
  p.xy=joint+turn*(p.xy-joint);
  norm.xy=turn*norm.xy;
  p.z+=B.z*(p.x-joint.x)*.18*cos(beat);
 }else if(B.x==2.){
  p.x+=.035*smoothstep(.09,.22,-p.y)*sin(1.61*phase+.72*B.z);
 }else if(B.x==1.){
  float tip=smoothstep(.116,.761,abs(p.z));
  float wave=sin(copeTime*5.3+1.54*B.z-2.46*tip);
  p.x-=tip*(.122*kick+.031*wave);
  p.y+=tip*(.054*wave+.056*B.z-.033*kick);
 }else if(B.x==4.||p.x<-.196){
  float bend=smoothstep(.204,.633,-p.x);
  p.y+=bend*(.019+.066*kick)*sin(.68*phase+2.56*p.x);
  p.z+=bend*.029*cos(.48*phase+3.6*p.x);
 }`

const shell=`
 if(picking>.5)discard;
 vec3 pearl=vec3(1.28,1.11,.812);
 float edge=pow(1.-sat(dot(-rd,norm)),2.);
 float shine=pow(sat(dot(reflect(rd,norm),normalize(vec3(-.43,.8,.43)))),9.);
 if(B.x==0.){
  float rim=abs(fract(U.x*26./3.+.167)-.5);
  float plate=(1.-smoothstep(.0,.115+fwidth(U.x),rim))*(1.-smoothstep(.12,.19,L.x));
  float fleck=n(33.*L.xy+L.z*vec2(29.,13.));
  float gut=length((L.xy-vec2(.125,-.009))*vec2(3.25,14.4));
  float oil=1.-smoothstep(.694,1.13,gut+.17*fleck);
  col=mix(vec3(1.14,.664,.292),pearl,.29+.37*plate+.13*fleck);
  col=mix(col,vec3(1.06,.297,.054),.81*oil);
  alpha=.54+.22*oil+.17*plate+.27*edge;
  // The single median naupliar eye shows through the head shield.
  float lens=length((L.xy-vec2(.414,.052))*vec2(33.,39.));
  float eye=1.-smoothstep(.67,1.16,lens);
  col=mix(col,vec3(.329,.041,.021),eye);
  alpha=mix(alpha,1.,eye);
 }else{
  col=mix(pearl,vec3(1.14,.438,.134),.73*(1.-U.x));
  alpha=.94-.22*U.x;
 }
 col*=.819+.24*top+.154*facing;
 col+=vec3(.337,.371,.422)*edge+vec3(.51,.48,.394)*shine;
 col*=vec3(1.)+vec3(.18,.41,.66)*mood.y;
 alpha=min(alpha,1.);
`
