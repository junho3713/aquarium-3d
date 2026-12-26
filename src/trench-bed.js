import {DataTexture,LinearFilter,LinearMipmapLinearFilter,RedFormat} from 'three'

const {abs,sin,cos,PI,floor,ceil,max,min}=Math
const turn=2*PI

// Shadow footprints for static stones and shell valves. Sample at the
// scale of the coarser gravel, leaving the live leg shadows independent.
function contactMap(){
 const w=768,h=576,pixels=new Uint8Array(w*h).fill(255)
 const tex=new DataTexture(pixels,w,h,RedFormat)
 tex.magFilter=LinearFilter
 tex.minFilter=LinearMipmapLinearFilter
 tex.generateMipmaps=true
 tex.needsUpdate=true
 function mark(x,d,width,depth,strength){
  const u=(x-11.76)*w/8.92-.5,v=(d-6.55)*h/6.76-.5
  const a=max(1.16,width*w/8.92),b=max(1.16,depth*h/6.76)
  for(let j=max(0,ceil(v-b));j<=min(h-1,floor(v+b));j++){
   const row=1-((j-v)/b)**2
   for(let i=max(0,ceil(u-a));i<=min(w-1,floor(u+a));i++){
    const falloff=row-((i-u)/a)**2
    if(falloff>0)pixels[i+w*j]*=1-strength*falloff*falloff
   }
  }
 }
 return {tex,mark}
}

// The two forward claws reach into the fan between the front legs.
// Keep all physical debris clear of that fan and of the walking tracks.
function clear(x,d,r,crabs){
 if(x<12.07+r||x>20.31-r||d>13.27-r||d<7.52+r)return false
 for(const [cx,cd,size,yaw,stride] of crabs){
  const side=abs((x-cx)*cos(yaw)-(cd-d)*sin(yaw))
  const depth=(x-cx)*sin(yaw)+(cd-d)*cos(yaw)
  if(side>1.77*size+stride+r||depth>1.23*size+r||depth< -1.51*size-r)continue
  if(depth<-.36*size+r||side>.91*size-stride-r)return false
 }
 return true
}

export function trenchRelief(k,bed,crabs){
 const {V,grid,add,roll,pick,tint}=k
 const {tex,mark}=contactMap()
 // Roll off towards a wall instead of cutting the boulders into planes.
 function taper(x,lo,hi){
  const pad=.129
  if(x<lo+pad)return lo+pad/(1+(lo+pad-x)/pad)
  if(x>hi-pad)return hi-pad/(1+(x-hi+pad)/pad)
  return x
 }
 // Angular basalt with broad inclined faces, a weathered cap and thin
 // undercuts following the bedding. Join the normals at the back seam.
 function stack(x,d,w,h,b,small=false){
  const phase=roll(0,turn),skew=roll(-.33,.33)
  const m=small?11:16,n=small?18:28
  const base=bed-.126,colour=tint([.106,.157,.202],roll(.72,1.31))
  const polygon=z=>Math.sign(z)*abs(z)**.684
  const tones=[]
  const g=grid(n,m,(u,v)=>{
   const a=u===1?0:turn*u,angle=PI*(v-.5)
   const q=polygon(sin(angle)),s=polygon(cos(angle))
   const c=polygon(cos(a)),f=polygon(sin(a))
   const y=q+.109*s*(skew*c+.48*f+.21*cos(4*a+phase))
   const cleft=max(0,cos(8*y+1.64*c+phase))**6
   const ridge=.131*cos(3*a+phase)+.089*sin(7*a+1.8*q)+.054*sin(9*a-5*q+phase)
   const radius=s*(.89+.9*ridge-.097*cleft+.045*cos(17*y+4*c))
   const dx=w*(radius*c+.31*skew*q),dz=b*(radius*f+.087*q*sin(phase))
   tones.push(.603+.39*v+.48*ridge-.243*cleft)
   return V(taper(x+dx,11.812,20.627),base+(h-base)*(.5+.5*y),
    -taper(d+dz,6.625,13.278))
  })
  g.computeVertexNormals()
  const {normal,position}=g.attributes
  for(let j=0;j<=m;j++){
   const i=j*(n+1),a=V().fromBufferAttribute(normal,i)
   a.add(V().fromBufferAttribute(normal,i+n)).normalize()
   normal.setXYZ(i,...a);normal.setXYZ(i+n,...a)
  }
  for(let i=0;i<=n;i++){
   normal.setXYZ(i,0,-1,0);normal.setXYZ(m*(n+1)+i,0,1,0)
  }
  mark(x,d,w*1.92,b*1.82,.72)
  add(g,colour,0,(_x,_y,_z,i)=>tones[i])
  return (u,v)=>V().fromBufferAttribute(position,Math.round(v*m)*(n+1)+Math.round(u*n))
 }
 // Small colonies of sessile cups set directly into the sloping faces.
 // Each wall rolls over a cream lip and returns into the dark lumen.
 function cups(at,u,v){
  const profile=[[0,.58],[.47,.76],[.86,1],[1,.89],[.971,.61],[.48,.46],[.42,0]]
  for(let j=0;j<8;j++){
   const a=j*2.4,base=at(u+(j%3-1)*.041,v+.068*floor(j/3))
   const r=roll(.017,.038),h=roll(.053,.122),lean=roll(.46,.97)
   const axis=V(.22*sin(a)+lean*cos(turn*u),1,-.22*cos(a)-lean*sin(turn*u)).multiplyScalar(h)
   const g=grid(9,6,(q,w)=>{
    const [f,z]=profile[Math.round(6*w)],radius=r*z
    const rim=turn*q
    return base.clone().addScaledVector(axis,f-.24)
     .add(V(radius*cos(rim),f*.005*cos(3*rim+a),radius*sin(rim)))
   })
   g.computeVertexNormals()
   add(g,tint([.612,.362,.232],roll(.71,1.11)),6,(_x,_y,_z,i)=>floor(i/10)/6)
  }
 }
 const back=[
  [12.28,1.12,2.237],[13.25,.82,1.771],[14.13,.87,2.253],[15.07,1.08,1.324],
  [16.48,.97,.929],[17.58,.941,1.48],[18.42,.78,1.964],[19.19,1.16,2.648],[20.28,.92,2.15]
 ]
 for(const [x,w,h] of back)stack(x,6.897,w,h,.577)
 for(let i=0;i<12;i++){
  const x=11.955+.743*i
  const ledge=stack(x,7.33,roll(.52,.941),roll(.62,1.254),.359,true)
  if(i===3||i===8||i===10)cups(ledge,.23,.602)
 }
 for(let i=0;i<7;i++){
  const depth=7.39+.79*i
  const left=stack(20.48,depth,.409,1.87+.55*sin(2.22*depth),.773)
  const right=stack(11.936,depth,.195,1.28+.49*cos(2.09*depth),.74)
  if(i===4)cups(left,.48,.56)
  if(i===5)cups(right,.061,.64)
 }
 stack(12.24,8.014,.493,1.197,.778)
 stack(12.38,12.67,.655,.73,.519)
 stack(12.272,11.953,.461,1.11,.38,true)
 stack(20.066,11.781,.562,1.428,.763)
 const front=stack(19.674,12.718,.94,.958,.703)
 cups(front,.598,.688)
 stack(18.995,12.821,.559,.546,.421,true)

 // Scalloped, half-buried valves. Encode the raised ribs in the actual
 // profile and the growth bands in the remaining scalar coordinate.
 function shell(x,d,r){
  const yaw=roll(0,turn),tilt=roll(-.14,.07)
  const g=grid(22,5,(u,v)=>{
   const a=(u-.5)*1.97
   const rib=.5+.5*cos(22*PI*u)
   const reach=r*v*(.938+.062*rib)
   const sx=reach*sin(a),sz=reach*cos(a)-.364*r
   const arch=(.228+.041*rib)*sin(PI*v)**.79+.047*cos(a)*v
   return V(x+sx*cos(yaw)-sz*sin(yaw),bed-.0004+r*(arch-.044)+sz*tilt,
    -d+sz*cos(yaw)+sx*sin(yaw))
  })
  g.computeVertexNormals()
  for(let i=0;i<23;i++)g.attributes.normal.setXYZ(i,0,1,0)
  add(g,tint([.789,.724,.626],roll(.79,1.12)),5,(_x,_y,_z,i)=>floor(i/23)/5)
  mark(x,d,r*1.36,r*1.36,.56)
 }
 const gravel=[[.516,.613,.677],[.766,.815,.854],[.257,.337,.442],[.12,.163,.224],[.497,.42,.371]]
 for(let j=0;j<65;j++){
  const near=j<31,x0=near?roll(13,19.5):roll(12.12,20.23)
  const d0=near?roll(11.58,13.19):roll(7.69,12.11)
  for(let i=0;i<18;i++){
   const r=.012+roll(0,1)**2*(near?.036:.081)
   const x=x0+roll(-.63,.63),d=d0+roll(-.44,.44)
   if(!clear(x,d,1.61*r,crabs))continue
   if(i===0&&r>.026){shell(x,d,r*1.33);continue}
   const w=r*roll(.84,1.24),b=r*roll(.53,.973),h=r*roll(.293,.643)
   k.blob(x,bed+.001,-d,w,h,b,pick(gravel),4,r>.052?1:0)
   mark(x-.27*h,d-.13*h,w*1.568,b*1.727,.683)
  }
 }
 return tex
}
