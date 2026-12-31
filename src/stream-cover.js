import * as T from 'three'
import {falls} from './stream-water.js'

const {sin,cos,PI}=Math
const tau=PI*2
// Separate seed and packed attributes so that sculpting a branch cannot move
// the fireflies, change a hunt, or add one draw per leaf.
export function streamCover({k,material,climate}){
 let seed=29372
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const pick=(lo,hi)=>lo+(hi-lo)*rand()
 const {V}=k
 const points=[],tints=[],parts=[],indices=[],dense=[]
 let batch=indices
 function vertex(x,y,z,u,v,s,type,variant=s){
  points.push(x,y,z)
  tints.push(u,v,s)
  parts.push(type,variant)
 }
 function quad(a,b,c,d){
  batch.push(a,b,c,a,c,d)
 }
 // Transport the section frame along the grain to avoid a twist at a
 // vertical bend. The radial flutes continue uninterrupted through forks.
 function limb(path,sides=8,steps=3,type=0){
  const curve=new T.CatmullRomCurve3(path.map(p=>V(...p)))
  const count=steps*(path.length-1),phase=rand()
  const right=V(0,0,1),up=V(),p=V(),tangent=V(),dir=V()
  let arc=0
  for(let i=0;i<=count;i++){
   const u=i/count,at=Math.min(path.length-2,Math.floor(i/steps)),f=i/steps-at
   const r=path[at][3]*(1-f)+path[at+1][3]*f
   const q=curve.getPoint(u)
   if(i)arc+=p.distanceTo(q)
   p.copy(q)
   curve.getTangent(u,tangent)
   if(Math.abs(right.dot(tangent))>.998)right.set(1,0,0)
   up.crossVectors(right,tangent).normalize()
   right.crossVectors(tangent,up)
   const start=points.length/3
   for(let j=0;j<sides;j++){
    const a=tau*j/sides
    const w=r*(1+.092*sin(3*a+arc+phase*17)+.063*cos(5*a-arc))
    dir.copy(right).multiplyScalar(w*cos(a)).addScaledVector(up,w*sin(a))
    const x=p.x+dir.x,y=p.y+dir.y,z=p.z+dir.z
    // Ice grows from a fixed point on the rock. Its offsets replace
    // the bark coordinates so the tip stays tapered during a thaw.
    if(type===3)vertex(x,y,z,x-path[0][0],y-path[0][1],z-path[0][2],type,phase)
    else vertex(x,y,z,cos(a),arc,sin(a),type)
    if(i){
     const b=start+j,c=start+(j+1)%sides
     quad(b-sides,c-sides,c,b)
    }
   }
  }
 }
 // Branches, root toes and thin streamers over a dark hollow on the right.
 limb([[7.85,4.25,-4.26,.134],[7.14,3.85,-5.34,.26],[7.24,3.16,-5.16,.28],[6.91,2.41,-5.07,.43],[6.94,1.04,-4.98,.26],[7.33,.44,-4.84,.093]],15,5)
 limb([[7.31,3.61,-5.22,.17],[6.52,3.94,-5.02,.13],[5.51,4.21,-4.77,.073],[4.17,4.13,-4.8,.024],[3.61,4.39,-4.62,.006]])
 limb([[6.92,2.27,-5.16,.38],[6.26,2.12,-4.89,.293],[5.93,1.86,-4.75,.19],[5.23,1.57,-4.75,.141],[4.61,1.19,-4.64,.09],[4.44,.54,-4.69,.052],[3.62,.4,-4.54,.018]],11,5)
 for(let j=0;j<11;j++){
  const x=4.33+j*.334+pick(-.15,.15),y=pick(1.2,1.92),z=pick(-4.75,-4.59),w=pick(.034,.117)
  limb([[6.98,2.68,-5.26,w*1.55],[x*.54+3.25,2.19+.19*rand(),-4.93,w*1.22],
   [x-.12,y,z,w],[x+pick(-.36,.27),y*.68,z+.04,w*.63],[x+pick(-.49,.36),.54,z,.029],[x-.31,.375,z+.055,.005]],7)
  for(const s of [-1,1])limb([[x-.12,y,z,.025],[x+.1*s,y*.83,z+.05,.016],
   [x+.21*s,y*.65,z+.09,.009],[x+.29*s,y*.63-.23,z+.06,.001]],4,2)
 }
 for(const [x,y,z,h] of [[-6.36,3.16,-6.64,4.56],[1.17,2.82,-7.69,4.59],[-2.87,3.08,-7.68,4.54]]){
  limb([[x+.22,y,z,.169],[x-.06,h-.53,z-.07,.121],[x,h,z,.051],[x+.49,h+.24,z,.02],[x+.81,h+.17,z,.004]],8)
  limb([[x-.06,h-.53,z-.07,.079],[x-.43,h-.19,z,.039],[x-.71,h+.24,z+.09,.013],[x-1.16,h+.43,z,.002]],6)
 }
 // Fine, folded pairs of lanceolate leaves. Only the free ends bend in wind.
 function blade(x,y,z,a,len,w,rise,droop,type){
  const c=cos(a),s=sin(a),base=points.length/3,hue=rand()
  const rows=type===1?3:4
  for(let j=0;j<=rows;j++){
   const v=j/rows,bend=sin(PI*v),width=w*(.017+bend*(1.27-.62*v))
   const h=y+rise*v+droop*bend
   for(let k=-1;k<=1;k++){
    const lateral=k*width+w*.49*bend
    // Curl tips back towards the inside before accounting for wind.
    const depth=z+s*len*v+c*lateral
    const margin=depth>-.16?-.16+.36*(depth+.16):depth< -8.37?-8.37+.42*(depth+8.37):depth
    vertex(x+c*len*v-s*lateral,h-.34*width*Math.abs(k),margin,k,v,hue,type)
   }
   if(j)for(let i=0;i<2;i++){
    const b=base+3*j+i
    quad(b-3,b-2,b+1,b)
   }
  }
 }
 // Layered sprays frame the head of the fall without obscuring the bird ledges.
 for(const [x,y,z,sign,count] of [[-7.82,4.78,-2.64,1,13],[7.92,4.81,-3.37,-1,14],
  [6.5,3.99,-5.01,-1,12],[-6.36,4.56,-6.64,1,7],[1.17,4.59,-7.69,1,8],[-2.87,4.54,-7.68,1,7]]){
  for(let i=0;i<count;i++){
   batch=i%3?indices:dense
   const reach=pick(.42,2.76)*sign,dz=pick(-.53,1.12),dy=pick(-.81,.4)
   const path=[]
   for(let j=0;j<=6;j++){
    const v=j/6
    const p=x+reach*v,q=y+dy*v+.27*sin(PI*v),r=z+dz*v+.093*sin(6*v)
    path.push([p,q,r,.027*(1-v)+.004])
    if(!j)continue
    for(const side of [-1,1]){
     const a=Math.atan2(dz,reach)+side*pick(.38,1.63)
     const l=pick(.16,.39),dip=pick(-.24,.046)
     const tip=[p+cos(a)*l,q+dip,r+sin(a)*l,.002]
     limb([[p,q,r,.007],tip],3,1)
     for(let f=1;f<=4;f++){
      const w=f/4
      blade(p+w*l*cos(a),q+dip*w,r+w*l*sin(a),a+(f%2?-1:1)*pick(.38,1.13),pick(.1,.226),pick(.029,.057),pick(-.14,.028),.046,1)
     }
    }
   }
   limb(path,5,1)
  }
 }
 // Ribbon grass in the slack water, well below the fish routes. Taper
 // towards the two gaps where the salamanders walk up to the glass.
 for(const [x,d,h,span] of [[-6.86,1.5,.92,.65],[-5.24,.42,.69,.56],[-4.36,2.49,.409,.37],
  [-.14,1.23,.32,.39],[4.48,.66,.58,.58],[5.86,1.62,.76,.65],[7.02,.53,1.03,.62],
  [-6.04,4.54,.86,.86],[-2.91,4.68,.72,.68],[1.09,4.65,.61,1.06],[5.67,4.61,.51,1.41]]){
  for(let j=0;j<13;j++){
   batch=j%2?indices:dense
   const px=x+pick(-span,span),pz=-d+pick(-.187,.187)
   const length=h*pick(.45,1)
   for(let i=0;i<7;i++){
    const l=length*pick(.46,1)
    blade(px,.389,pz,pick(0,tau),l*pick(.13,.57),pick(.011,.031),l,.059,2)
   }
  }
 }
 // Seasonal detail is attached to solid surfaces. Icicles hang just
 // outside the falling water, leaving the open channel clear.
 batch=indices
 for(const [x,y,d,,width] of falls)for(const side of [-1,1])for(let i=0;i<9;i++){
  const a=x+side*(width*.5+.067+i*.04+pick(-.007,.007)),b=-d+pick(.028,.091)
  const length=pick(.147,.61),r=.012+.027*length
  limb([[a,y+.016,b-.097,r*1.38],[a,y-.068,b+.123,r*.77],
   [a+.006*sin(169*a),y-length,b+.136,.001]],6,2,3)
 }
 // In the cold months a layer of curled litter settles among the gravel.
 for(let i=0;i<187;i++){
  const side=i%2?1:-1
  blade(side*pick(3.89,7.39),.418,-pick(.112,2.24),pick(0,tau),pick(.081,.209),pick(.029,.053),.008,pick(.006,.03),4)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setIndex(indices.concat(dense))
 g.computeVertexNormals()
 k.add(g,[0,0,0])
 g.attributes.tint.array.set(tints)
 g.attributes.uv.array.set(parts)
 const o=k.flush(null,false,material(skin,wind))
 fitBudget(o,indices.length,climate)
 return o
}

function fitBudget(mesh,base,climate){
 const g=mesh.geometry
 climate.coverBudget=low=>g.setDrawRange(0,low?base:g.index.count)
 climate.coverBudget(false)
}

const wind=`
 if(U.x==3.)p-=B*(1.-smoothstep(.09+.22*U.y,.9,treeSeason.w));
 if(U.x>.5&&U.x<2.5){
  float gust=.8*sin(1.74*t+1.98*L.x+L.z)+.31*sin(4.6*t+L.z*3.+B.z);
  if(U.x<1.5){
   p.y+=.033*gust*B.y;
   p.x+=.028*gust*B.y;
  }else{
   p.x+=(.092+.078*gust)*B.y*B.y;
   p.z+=.055*B.y*sin(3.7*t+L.x*3.+B.z);
  }
 }
`
const skin=`
 float highlight=smoothstep(.3,.74,fb(L.xz*1.48+L.y*.77+t*.023));
 float under=1.-smoothstep(1.62,1.687,L.y);
 float fleck=n(L.xy*162.+L.z*104.);
 if(U.x<.5){
  vec2 bark=B.xz*2.3+B.y*vec2(.1,.19);
  float grain=fb(bark+.16*L.y+fb(4.*L.xy+L.z)*.34);
  float split=n(6.3*bark+1.24*grain+L.xy*vec2(4.,2.));
  float scale=fb(L.xy*6.4+.89*L.z+grain*.287);
  float moss=smoothstep(.44,.79,scale+.21*top-.18*under);
  col=vec3(.296,.237,.184)*(.25+grain*.52+.41*fleck+.21*scale)*(.52+.56*smoothstep(.13,.58,split));
  col=mix(col,vec3(.176,.257,.053)*(.32+.72*split+.46*fleck),moss);
  col*=.53+.47*top+.35*highlight;
  col=mix(col,vec3(.784,.842,.882)*(.85+.17*fleck),treeSeason.w*smoothstep(.41,.77,top+.24*(scale-.43))*(1.-under));
 }else if(U.x>2.5&&U.x<3.5){
  float rim=pow(1.-sat(-dot(norm,rd)),3.);
  float bands=.5+.5*sin(114.*B.y+7.*U.y+1.3*fleck);
  float core=smoothstep(-.3,-.052,B.y);
  col=vec3(.337,.529,.641)+.19*core+.076*bands+.085*fleck+.32*rim;
  col+=vec3(.36,.428,.49)*pow(sat(dot(reflect(rd,norm),sun)),16.);
 }else{
  bool grass=U.x>1.5&&U.x<2.5;
  bool litter=U.x>3.5;
  if(litter&&B.z>treeSeason.z+.52*treeSeason.w)discard;
  if(!grass&&!litter&&B.z<.93*treeSeason.w)discard;
  float leaf=smoothstep(.25,.87,B.z+.19*highlight);
  float rib=1.-smoothstep(.018,.079,abs(B.x));
  float veins=sin(53.*B.y-11.*abs(B.x)+.2*fleck);
  vec3 summer=mix(vec3(.093,.24,.058),vec3(.484,.674,.14),leaf);
  vec3 spring=mix(vec3(.29,.453,.103),vec3(.72,.843,.248),leaf);
  vec3 autumn=mix(vec3(.53,.088,.027),vec3(.987,.64,.094),leaf);
  col=mix(summer,spring,treeSeason.x);
  col=mix(col,autumn,treeSeason.z);
  if(grass)col=mix(vec3(.074,.24,.114),vec3(.43,.653,.229),leaf)*(1.-.52*treeSeason.w);
  if(litter)col=autumn*.75;
  col*=.69+.21*fleck+.06*veins+.22*rib+.15*B.y;
  col*=.57+.24*top+.52*highlight;
  if(grass)col*=.4+.79*B.y;
 }
 col*=1.-.27*streamSky.x+.17*streamSky.y*highlight;
 col=mix(col,col*vec3(.82,1.14,1.11)*(.98+.47*caustic(P,1.45))+vec3(.013,.074,.071),under);
 col=mix(col,vec3(.047,.25,.24),under*.46*smoothstep(1.43,6.21,-L.z));
`
