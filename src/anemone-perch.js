import {Float32BufferAttribute,Vector3} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

const {cos,sin,PI}=Math
const v=(...p)=>new Vector3(...p)

// The reef height field is coarser than the entire shrimp. Attach a small
// encrusted lip to the existing ledge without creating a new collision column.
// Local +Z faces the visitor. The shrimp's feet sit on the origin.
export function anemonePerch({grid,material}){
 const parts=[]
 function skin(n,m,tag,fn){
  const attr=[]
  const g=grid(n,m,(u,w)=>{
   attr.push(tag,u,w)
   return fn(u,w*2*PI)
  })
  const normal=g.attributes.normal,a=v(),b=v()
  for(let i=0;i<=n;i++){
   const j=i+(n+1)*m
   a.fromBufferAttribute(normal,i).add(b.fromBufferAttribute(normal,j)).normalize()
   normal.setXYZ(i,a.x,a.y,a.z)
   normal.setXYZ(j,a.x,a.y,a.z)
  }
  g.setAttribute('tint',new Float32BufferAttribute(attr,3))
  parts.push(g)
 }
 skin(29,40,0,(u,a)=>{
  const w=u**1.66
  const ripple=.162*sin(a*3+.34+7*w)+.089*cos(7*a+13*w)+.086*sin(31*w-a*5)
  const r=.0242*(1+.44*w)*(1+ripple)*(1-(1-u)**7)*(1-w**9)
  const top=.00033*sin(7*a+11*u)*u+.00058*sin(3*a)*u
  return v(.034*w+r*cos(a),top-.135*w*w-.003*(1-(1-u)**4),-.057*w+r*sin(a)*.86)
 })
 // A level, slightly stippled crown and a scalloped lower skirt.
 skin(32,48,1,(u,a)=>{
  const t=u*PI,r=.0257*sin(t)*(1+.066*sin(3*a)+.055*cos(6*a)+.032*cos(11*a+7*u))
  const p=sin(9*a+2*u)*cos(34*u+2*sin(a))
  const cap=Math.min(1,Math.max(0,(u-.16)*2))
  const drop=.015*(1-cos(t))**2*.43+(.00086*p+.00126*sin(5*a))*cap*sin(t)
  const toe=Math.min(1,Math.max(0,(u-.144)*9))
  const lip=cap**3
  return v(.007*lip+r*cos(a),.000083-toe*drop,r*sin(a)-.011*lip)
 })
 // Small sponge tubes with real rims and dark recessed cavities.
 const tubes=[[-.021,.002,.0042,.006],[-.018,.009,.0033,.0032],[-.013,.014,.002,.002],
  [.018,.0005,.005,.004],[.013,-.009,.0038,.007],[.018,-.009,.0023,.004],
  [.02,.009,.0024,.001],[.002,-.02,.0038,.0023],[-.004,-.018,.0028,.0041]]
 for(const [x,z,r,h] of tubes){
  const steps=[[0,-1.25],[.34,-1.06],[.53,-.49],[.63,-.11],[.74,.01],[.87,.024],[1,-.096],[1.08,-.38],[1.21,-.83],[1.38,-1.51],[1.3,-2.13],[.86,-2.48],[0,-2.6]]
  skin(steps.length-1,22,2,(u,a)=>{
   const [width,y]=steps[Math.round((steps.length-1)*u)]
   const d=r*width*(1+.112*sin(3*a+x*614)+.056*sin(5*a+3*u)+.036*sin(8*a-7*u))
   const base=Math.max(0,(u-.5)*2)**2
   const height=h+r*(y+.116*width*sin(4*a+x*731)+.058*width*sin(7*a-z*72))
   return v(x*(1-.33*base)+d*cos(a),height*(1-base)-.009*base,z*(1-.31*base)+d*sin(a))
  })
 }
 const g=mergeGeometries(parts)
 return [g,material(`
  vec2 q=(L.xz+L.y*vec2(.41,.73))*493.;
  vec2 w=(L.xy+L.z*vec2(-.17,.51))*673.;
  float spot=.41*n(q*.72)+.59*n(w*.77);
  float fleck=.52*n(q*3.7+spot)+.48*n(w*3.88+spot);
  float grain=.59*n(q*12.3+fleck)+.41*n(w*11.8+fleck);
  float coat=.6*n(q*.28+.36*spot)+.4*n(w*.64+spot);
  float pore=smoothstep(.49,.77,fleck*.69+grain*.31);
  float cavity=B.x>1.5?smoothstep(.057,.346,B.y):1.;
  float exposure=B.x<.5?smoothstep(-.034,-.004,L.y):1.;
  vec3 stone=mix(vec3(.117,.154,.102),vec3(.531,.352,.297),smoothstep(.38,.68,coat+.22*(spot-.5)));
  vec3 lichen=mix(vec3(.197,.318,.215),vec3(.576,.584,.317),coat);
  vec3 amber=mix(vec3(.326,.126,.075),vec3(.835,.581,.254),.37*grain+.63*spot);
  col=mix(stone,lichen,smoothstep(.341,.593,.66*fleck+.34*spot));
  if(B.x>1.5)col=amber;
  col=mix(col,vec3(.812,.729,.547),smoothstep(.743,.87,.72*grain+.28*fleck)*.82);
  vec3 nn=microNormal(P,norm,.000288*spot+.000145*fleck+.000064*grain-.000091*pore);
  float key=sat(dot(nn,sun));
  float shade=exp(-dot(L.xz*vec2(106.,195.),L.xz*vec2(106.,195.)));
  col*=(.42+.54*key+.15*caustic(P,1.9))*(.88+.296*grain-.42*pore);
  col*=(.38+.62*exposure)*(.086+.914*cavity)*(1.-.63*shade);
  col=mist(col,rd,d)+rays(rd,d)*.19;
 `)]
}
