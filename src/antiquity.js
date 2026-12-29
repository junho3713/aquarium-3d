import {BufferGeometry,Float32BufferAttribute,ShapeUtils,Vector2} from 'three'

const {sin,cos,max,min,abs,exp,PI}=Math
const turn=PI*2

// Growing shelves wrap round the seaward half of the ancient drums.
// Keep the shaft's batch and collision cylinder, and leave the broken
// capitals clear for the octopus.
export function pillarCoral(grid,x,z,h,r){
 const plates=[]
 const tone=x<0?[.793,.337,.202]:[.934,.591,.273]
 for(let j=0;j<6;j++){
  const angle=1.57+.67*sin(x*3+j*.83),y=.47*h+.16*j+.053*cos(j*4+x)
  const size=r*(.69+.32*cos(3.71*j+z))
  const g=grid(24,5,(u,v)=>{
   const a=angle+(1.61+.23*v)*(u-.5)
   const lobe=Math.sqrt(max(0,1-(2*u-1)**2))
   const rim=.96+.106*cos(6*a)+.057*sin(15*a+j)+.03*sin(27*a+x)
   const w=r*.77+size*v*rim*lobe
   const rise=.25*v+.192*v*v+.143*sin(7*a+x)+.082*sin(13*a+j)
   return [x+w*cos(a),y+size*v*(rise*lobe+.025*sin(29*a+z)),z+w*sin(a)]
  })
  const uv=g.attributes.uv,colors=[]
  for(let i=0;i<uv.count;i++){
   const t=uv.getY(i)
   uv.setXY(i,3,t)
   for(const c of tone)colors.push(c*(.385+.66*t+.102*cos(j+z)))
  }
  g.setAttribute('tint',new Float32BufferAttribute(colors,3))
  plates.push(g)
 }
 return plates
}
const saturate=x=>max(0,min(1,x))
const mix=(a,b,t)=>a+(b-a)*t

// A row starts at +X and runs towards +Z. Adjacent patches meet at
// identical positions, but the bevels and arrises keep separate normals.
// The last two faces are independent of the sides, as on BoxGeometry.
function stone(rows,panels,bands,width,depth,fracture,slab=false){
 const positions=[],uv=[],index=[]
 const sides=rows[0].length,last=rows.length-1
 for(const [start,end] of panels)for(const [lo,hi] of bands){
  const stride=end-start+1
  for(let j=lo;j<=hi;j++)for(let k=start;k<=end;k++){
   const b=positions.length/3
   positions.push(...rows[j][k%sides])
   uv.push(k/sides,j/last)
   if(j>lo&&k>start){
    const a=b-stride-1
    index.push(a,b-1,b,a,b,a+1)
   }
  }
 }
 for(const top of [false,true]){
  const rim=rows[top?last:0],start=positions.length/3
  const split=top&&fracture
  const vertex=([x,y,z])=>{
   positions.push(x,y,z)
   uv.push(.5+x/width,.5+(top?-z:z)/depth)
  }
  for(const p of rim)vertex(p)
  if(slab){
   // A notch on the long side of a tread can hide its adjacent corner
   // from the centre. Triangulate the actual outline to avoid overlaps.
   const outline=rim.map(([x,,z])=>new Vector2(x,z))
   for(const [a,b,c] of ShapeUtils.triangulateShape(outline,[])){
    if(top)index.push(start+a,start+c,start+b)
    else index.push(start+a,start+b,start+c)
   }
   continue
  }
  // A weathered fracture runs across the face, not just its silhouette.
  if(split)for(let k=0;k<sides;k++){
   const x=.57*rim[k][0],z=.57*rim[k][2]
   vertex([x,split(x,z),z])
   const a=start+k,b=start+(k+1)%sides
   index.push(a,a+sides,b+sides,a,b+sides,b)
  }
  const centre=positions.length/3
  vertex([0,split?split(0,0):rim[0][1],0])
  for(let k=0;k<sides;k++){
   const a=centre-sides+k,b=centre-sides+(k+1)%sides
   if(top)index.push(centre,b,a)
   else index.push(centre,a,b)
  }
 }
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(positions,3))
 g.setAttribute('uv',new Float32BufferAttribute(uv,2))
 g.setIndex(index)
 g.computeVertexNormals()
 if(panels.length===1){
  // The turned mouldings have no sharp vertical joint at the UV seam.
  const n=g.attributes.normal
  for(let j=0;j<rows.length;j++){
   const a=j*(sides+1),b=a+sides
   const x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b)
   const len=Math.hypot(x,y,z)
   n.setXYZ(a,x/len,y/len,z/len)
   n.setXYZ(b,x/len,y/len,z/len)
  }
 }
 return g
}

// Bottom to top, the base has four courses (-4..-1) and the capital
// three (count..count+2). Depth is measured inward from the turned stone.
const profiles=[
 [[0,.022],[.16,.005],[.49,0],[.83,.006],[1,.028]],
 [[0,.017],[.13,.004],[.64,.034],[1,.012]],
 [[0,.013],[.26,.048],[.68,.021],[.91,0],[1,.012]],
 [[0,.017],[.28,.003],[.73,0],[1,.014]],
 [[0,.017],[.17,.004],[.7,0],[1,.021]],
 [[0,.012],[.12,.006],[.32,.011],[.59,.006],[.83,.003],[.936,0],[1,.015]],
 [[0,.021],[.22,.009],[.63,0],[.86,.003],[1,.018]]
]
function moulding(bottom,top,height,part,phase,near){
 const bell=part===5,leaves=near?12:8
 const n=bell?leaves*(near?5:3):near?30:18
 const profile=profiles[part]
 const rows=profile.map(([t,inset])=>Array.from({length:n},(_,j)=>{
  const a=turn*j/n
  const wear=.0037+.0022*sin(5*a+phase+2*t)+.0015*cos(9*a-phase+t)
  const edge=exp(59*(cos(a-phase)-1))
  const chip=edge*.022*max(0,1-3*t)
  let r=mix(bottom,top,bell?1-(1-t)**1.41:t)-inset-wear-chip
  if(bell){
   // A low relief of tapering tongues on the outward sweep of the bell.
   const q=a*leaves+.57*sin(PI*t)
   const cut=(.5+.5*cos(q))**1.74
   r-=.038*sin(PI*t)*cut*(.92+.08*sin(3*a+phase))
  }
  return [cos(a)*r,(t-.5)*height,sin(a)*r]
 }))
 return stone(rows,[[0,n]],[[0,rows.length-1]],2*max(top,bottom),2*max(top,bottom))
}

// Dimensions and local origin match CylinderGeometry(top,bottom,height).
// Only the location of the pillar determines the azimuth of the flutes.
// The weathering varies between courses without consuming a scene seed.
export function drum(bottomRadius,topRadius,height,x,z,i,count,broken=false){
 const near=z>-12.6,far=z<-16
 const angle=sin(x*8.171+z*2.513)*PI,phase=angle+2.397*i
 if(i<0||i>=count)return moulding(bottomRadius,topRadius,height,
  i<0?4+i:4+i-count,phase,near)
 const grooves=near?16:far?10:12,steps=far?3:4,n=grooves*steps
 const perch=abs(x-6.86)<.001&&abs(z+6.6)<.001
 const split=broken&&i===count-1&&!perch
 const cut=split?(u,w)=>{
  const q=(cos(phase)*u+sin(phase)*w)/topRadius
  const fracture=saturate(.29+.876*q+.096*sin(19*u+10*w)+.062*cos(24*w-8*u+phase))
  return height*(.5-.454*fracture)
 }:null
 const panels=Array.from({length:grooves},(_,k)=>[k*steps,(k+1)*steps])
 const rows=Array.from({length:near?5:4},()=>[])
 for(let j=0;j<n;j++){
  const a=angle+turn*j/n,c=cos(a),s=sin(a)
  const flute=4*(j%steps)/steps*(1-(j%steps)/steps)
  const flank=sin(5*a+phase)
  const foot=exp(47*(cos(a-phase)-1))+.61*exp(83*(cos(a+phase+.94)-1))
  const shoulder=exp(41*(cos(a-phase-1.71)-1))+.72*exp(62*(cos(a+phase-.57)-1))
  const wear=.004+.0022*flank+.0018*cos(11*a-phase)
  const depth=(perch?.035:.068)*bottomRadius*flute
  const bevel=min(.025,height*.041)
  const crown=perch&&i===count-1
  // Fade the channels out where they meet the collars. A fracture
  // interrupts them in full depth instead of terminating the carving.
  const lower=bottomRadius-depth*(i===0?.28:1)-wear
  const upper=topRadius-depth*(i===count-1&&!split?.32:1)-wear
  const rim=upper-(crown?.008:.019+.029*shoulder)
  const end=cut?cut(rim*c,rim*s):height*.5
  const start=-height*.5
  let k=0
  const point=(r,y)=>rows[k++].push([r*c,y,r*s])
  point(lower-.018-.025*foot,start)
  point(lower-.007*foot,start+bevel*(.87+.18*flank+1.24*foot))
  if(near)point((bottomRadius+topRadius)*.5-depth-wear+.002*sin(9*a+phase)-.006*foot,
   mix(start,end,.5+.072*cos(3*a+phase)))
  point(upper-.006*shoulder,end-bevel*(.93-.16*flank+(crown?.07:1.37)*shoulder))
  point(rim,end)
 }
 const last=rows.length-1
 return stone(rows,panels,[[0,1],[1,last-1],[last-1,last]],bottomRadius*2,bottomRadius*2,cut)
}

// Courses of dressed stone. Cut each of the four corners independently.
// The broad bed faces stay planar, even at a spalled tread or lintel.
export function ashlar(w,h,depth,x,y,z){
 const a=w/2,b=depth/2,h2=h/2
 const bevel=min(.046,.134*h,.081*w,.081*depth)
 const phase=x*3.352-y*7.416+z*11.983
 const tall=h>.76,rows=Array.from({length:tall?5:4},()=>[]),panels=[]
 const corners=[[a,-b],[a,b],[-a,b],[-a,-b]]
 for(let i=0;i<4;i++){
  const [u,v]=corners[i],[toU,toV]=corners[(i+1)%4]
  const len=i%2?w:depth
  const divisions=len>2?7:len>1?3:2
  const offset=phase+i*2.51
  const chip=1+Math.floor((divisions-1)*(.5+.49*sin(offset)))
  const start=rows[0].length
  const stations=Array.from({length:divisions+1},(_,j)=>j)
  if(len>2){
   const radius=.105*divisions/len
   stations.splice(chip,1,chip-radius,chip,chip+radius*.71)
  }
  for(const j of stations){
   const corner=j===0||j===divisions
   const pit=j===chip&&cos(phase*3.13+i)>.05
   const seed=offset+j*3.7
   const low=.82+.25*sin(seed)
   const high=.93+.25*cos(seed)+(pit?1.14:0)
   const cut=bevel*(1.42+.533*sin(seed+.67))
   const erosion=.0038*(1+.86*cos(4.52*seed))
   const at=j/divisions
   let row=0
   function place(inset,level,damage){
    const trim=corner?(cut+inset*.51+damage*bevel*.65)/len:0
    const t=corner?(j?1-trim:trim):at
    const edge=inset+erosion+damage*bevel*.13
    const px=mix(u,toU,t)-(i%2?0:Math.sign(u)*edge)
    const pz=mix(v,toV,t)-(i%2?Math.sign(v)*edge:0)
    rows[row++].push([px,level,pz])
   }
   place(bevel*low,-h2,low*.4)
   place(0,-h2+bevel*low,0)
   if(tall)place(.002+.002*sin(seed),h2*.21*sin(offset+j*.8),.23)
   place(0,h2-bevel*high,pit?.71:.12)
   place(bevel*high,h2,high*.64)
  }
  const last=rows[0].length-1
  panels.push([start,last],[last,last+1])
 }
 const last=rows.length-1
 return stone(rows,panels,[[0,1],[1,last-1],[last-1,last]],w,depth,null,true)
}
