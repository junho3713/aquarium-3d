import {BufferGeometry,DoubleSide,Float32BufferAttribute,Mesh,MeshBasicMaterial,Raycaster,Vector3} from 'three'

const {sin,cos,min,max,exp,sqrt,ceil,round,PI}=Math
const clamp=x=>max(0,min(1,x))
const tau=2*PI
function merge(a,b,w){
 const h=max(0,w-Math.abs(a-b))
 return min(a,b)-h*h/(4*w)
}
function ramp(lo,hi,x){
 const u=clamp((x-lo)/(hi-lo))
 return u*u*(3-2*u)
}

// Surface nets give the limestone, overhangs and grazing surface a single
// connected skin. A cell on the horizontal portion of the crown has its
// vertical crossings at precisely the height of the moving sole.
function limestone(i,x,y,depth,length){
 const phase=1.41+3.18*i,side=i===1?-1:1
 // Centres and radii of the head, inclined spine and buried roots. The
 // two unequal lateral shelves grow out of the spine, below the animal.
 const lobes=[
  [.012*side,y-.076,-.026,.224,.134,.16],
  [-.039*side,.51*y,-.049,.186,.548*y,.186],
  [.024*side,.089,-.101,.288,.44*y,.203],
  [.165*side,.34*y,-.13,.14,.434*y,.197],
  [-.212*side,.17*y,-.074,.12,.285*y,.201],
  [-.138*side,.632*y,-.019,.128,.198*y,.134],
  [.161*side,.727*y,-.056,.103,.155*y,.128],
  [.075*side,.222*y,.052,.116,.257*y,.087]
 ].map(([a,b,c,w,h,d])=>[a,b,c,1/(w*w),1/(h*h),1/(d*d),min(w,h,d)*.54])
 // The animal travels on a .078 by .048 ellipse, turning tangentially.
 // Reserve extra width both for the rotated extremities and the ripple
 // at the edge of the foot. Roughness fades in beyond that envelope.
 const rx=.098+.41*length,rz=.073+.33*length
 function field(u,h,w){
  const f=sin(19*u+13*h+8*w+phase),g=cos(8*u-29*h+12*w+phase)
  const a=u+.021*g+.014*sin(w*17+h*15+phase)
  const b=h+.014*sin(15*w-22*u+phase)+.008*f
  const c=w+.022*f+.012*cos(21*u-15*h+phase)
  let s=1
  for(const [x,y,z,xx,yy,zz,r] of lobes){
   const dx=a-x,dy=b-y,dz=c-z
   s=merge(s,(dx*dx*xx+dy*dy*yy+dz*dz*zz-1)*r,.048)
  }
  const seam=sin(58*b+13*u+8*w+phase+1.6*g)
  const grain=cos(84*u-57*w+23*h)*sin(67*h+51*w+phase)
  s+=.008*seam+.006*grain+.004*cos(119*w+76*h-93*u)*f
  const r=sqrt(u*u/(rx*rx)+w*w/(rz*rz))
  const core=max((r-1.35)*.096,y-.129-h)
  s=merge(s,core,.044)
  const wear=ramp(1,1.69,r)*(.022+.009*grain+.008*f+.004*seam)
  return max(.011-h,-merge(-s,y-h-wear,.027))
 }
 const nx=47,nz=43,ny=min(30,ceil(y/.016)+3),layer=nx*ny
 const samples=new Float32Array(layer*nz),idx=new Int32Array(layer*nz).fill(-1)
 const X=u=>(u-23)*.019,Y=v=>-.009+v*(y+.024)/(ny-1),Z=w=>(w-25)*.019
 for(let w=0,o=0;w<nz;w++)for(let v=0;v<ny;v++)for(let u=0;u<nx;u++){
  samples[o++]=field(X(u),Y(v),Z(w))
 }
 // A diagonal pair of isolated corners would make four triangles share
 // a single edge. Fill the shallower notch, then check adjacent cells.
 function connect(o,j,k){
  const sign=samples[o]<0
  if(sign===(samples[o+j]<0)||sign===(samples[o+k]<0)||sign!==(samples[o+j+k]<0))return false
  const a=sign?o+j:o,b=sign?o+k:o+j+k
  samples[samples[a]<samples[b]?a:b]=-.001
  return true
 }
 let filled
 do{
  filled=false
  for(let o=0;o<samples.length-layer-nx-1;o++){
   if(connect(o,1,nx)||connect(o,nx,layer)||connect(o,layer,1))filled=true
  }
 }while(filled)
 const offsets=[0,1,nx,nx+1,layer,layer+1,layer+nx,layer+nx+1]
 const edges=[0,1,2,3,4,5,6,7,0,2,1,3,4,6,5,7,0,4,1,5,2,6,3,7]
 const points=[],faces=[],light=[]
 function quad(o,j,k){
  const a=idx[o],b=idx[o-j],c=idx[o-j-k],d=idx[o-k]
  if(samples[o]<0)faces.push(a,b,c,a,c,d)
  else faces.push(a,d,c,a,c,b)
 }
 for(let w=0;w<nz-1;w++)for(let v=0;v<ny-1;v++)for(let u=0;u<nx-1;u++){
  const o=u+v*nx+w*layer
  let mask=0
  for(let j=0;j<8;j++)if(samples[o+offsets[j]]<0)mask|=1<<j
  if(mask===0||mask===255)continue
  let dx=0,dy=0,dz=0,n=0
  for(let j=0;j<edges.length;j+=2){
   const a=edges[j],b=edges[j+1]
   if(!(((mask>>a)^(mask>>b))&1))continue
   const f=samples[o+offsets[a]],t=f/(f-samples[o+offsets[b]])
   dx+=(a&1)+(b-a===1?t:0)
   dy+=((a>>1)&1)+(b-a===2?t:0)
   dz+=((a>>2)&1)+(b-a===4?t:0)
   n++
  }
  const px=X(u+dx/n),pz=Z(w+dz/n),height=Y(v+dy/n)
  const h=height>y-.011&&(px/rx)**2+(pz/rz)**2<1.13?y:height
  // Ease the closest face back before the front pane, never truncate it.
  const room=depth-.145
  const front=pz<.12?pz:.12+room*(1-exp((.12-pz)/room))
  idx[o]=points.length/3
  points.push(x+px,h,front-depth)
  let blocked=0
  for(const r of [2,4])for(const d of [1,-1,layer,-layer,nx,nx+1,nx-1,nx+layer,nx-layer]){
   if(samples[o+d*r]<0)blocked++
  }
  light.push((1-.04*blocked)*(.55+.45*ramp(.046,.134,h)))
  if((mask&1)!==((mask>>1)&1))quad(o,nx,layer)
  if((mask&1)!==((mask>>2)&1))quad(o,layer,1)
  if((mask&1)!==((mask>>4)&1))quad(o,1,nx)
 }
 const rock=new BufferGeometry()
 rock.setAttribute('position',new Float32BufferAttribute(points,3))
 rock.setIndex(faces)
 rock.computeVertexNormals()
 return {rock,light}
}

// Spread low encrusting lobes over the sides. Every lobe takes its own
// bearing from a triangle of the final rock, including on sloping ledges.
function growth(k,i,x,y,rock,light){
 const mat=new MeshBasicMaterial({side:DoubleSide}),mesh=new Mesh(rock,mat)
 const ray=new Raycaster(),p=rock.attributes.position
 const dir=new Vector3(0,0,-1)
 const rows=[[.14,-.52,.32],[.85,-.31,.42],[1,.04,.64],[.87,.36,.85],[.66,.57,1.03],
  [.48,.673,1.18],[.317,.674,1.23],[.202,.553,.73],[.087,.333,.24],[.013,.275,.125]]
 let seed=2807+i*83
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const side=i===1?-1:1
 const patches=[[-.126,.591,.024,5],[.154,.484,.018,4],[.056,.328,.021,5],[-.194,.268,.016,3]]
 for(const [offset,f,size,count] of patches){
  const tone=.88+.26*random()
  for(let j=0;j<count;j++){
   const phase=tau*random(),a=2.35*j+i
   const px=x+offset*side+size*1.47*sqrt(j)*cos(a)
   const py=y*f+size*.95*sqrt(j)*sin(a)
   ray.set(new Vector3(px,py,0),dir)
   const hit=ray.intersectObject(mesh,false)[0]
   if(!hit||hit.point.z>-.042||hit.point.y<.079)continue
   const base=hit.point,up=hit.normal.normalize()
   const across=new Vector3().crossVectors(up,new Vector3(0,1,0)).normalize()
   const along=new Vector3().crossVectors(across,up)
   const r=size*(.75+.49*random()),stretch=.8+.58*random()
   const rise=.64+.6*random()
   const sides=13
   const piece=k.grid(sides,rows.length-1,(u,v)=>{
    const [radius,h]=rows[round((rows.length-1)*v)]
    const b=tau*u
    const ridge=sin(3*b+phase+.78*v)+.6*sin(5*b-phase*.61)
    const w=r*radius*(1+.112*ridge)
    const height=r*rise*(h+v*(.087*cos(b+phase)+.035*ridge))
    return base.clone().addScaledVector(across,w*cos(b)*stretch+.24*r*v*v)
     .addScaledVector(along,w*sin(b)+.15*r*v).addScaledVector(up,height)
   })
   const end=(sides+1)*(rows.length-1),indices=Array.from(piece.index.array)
   for(let j=1;j<sides-1;j++)indices.push(0,j+1,j,end,end+j,end+j+1)
   piece.setIndex(indices)
   const normals=piece.attributes.normal,normal=new Vector3(),other=new Vector3()
   for(let row=0;row<rows.length;row++){
    const a=row*(sides+1),b=a+sides
    normal.fromBufferAttribute(normals,a).add(other.fromBufferAttribute(normals,b)).normalize()
    normals.setXYZ(a,...normal);normals.setXYZ(b,...normal)
   }
   k.add(piece,[1.043*tone,1.24*tone,1.08*tone],2,(_x,_y,_z,n)=>rows[Math.floor(n/(sides+1))][2])
   const reach=r*1.85
   for(let n=0;n<p.count;n++){
    const dx=p.getX(n)-base.x
    if(Math.abs(dx)>reach)continue
    const d=(dx*dx+(p.getY(n)-base.y)**2+(p.getZ(n)-base.z)**2)/(reach*reach)
    if(d<1)light[n]=min(light[n],.52+.48*d)
   }
  }
 }
 mat.dispose()
}

export function spongeBase(k,i,[x,y,depth,length]){
 const {rock,light}=limestone(i,x,y,depth,length)
 growth(k,i,x,y,rock,light)
 // Split material tags only after computing normals on the continuous
 // skin. Both sides of the colour boundary use the same vertex positions.
 const {position:p,normal}=rock.attributes,indices=rock.index.array
 const parts=[[],[]]
 for(let j=0;j<indices.length;j+=3){
  const a=indices[j],b=indices[j+1],c=indices[j+2]
  const edge=.066+.014*sin(39*p.getX(a)+14*p.getZ(a))+.006*cos(82*p.getZ(a))
  const top=(p.getY(a)+p.getY(b)+p.getY(c))/3>=y-edge
  parts[+top].push(a,b,c)
 }
 for(const [top,faces] of parts.entries()){
  const map=new Int32Array(p.count).fill(-1),points=[],norms=[],shade=[]
  for(let j=0;j<faces.length;j++){
   const a=faces[j]
   if(map[a]===-1){
    map[a]=shade.length
    points.push(p.getX(a),p.getY(a),p.getZ(a))
    norms.push(normal.getX(a),normal.getY(a),normal.getZ(a))
    shade.push(light[a])
   }
   faces[j]=map[a]
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(points,3))
  g.setAttribute('normal',new Float32BufferAttribute(norms,3))
  g.setIndex(faces)
  k.add(g,(u,h,w)=>{
   const coral=.5+.3*sin(33*u+21*w+19*h)+.2*cos(17*u-26*w+43*h)
   const level=.87+.2*coral
   if(top)return [1.07*level,(1.46-.24*coral)*level,1.18*level]
   return [level,1.07-.22*coral,.92+.09*coral]
  },top?6:1,(_x,_y,_z,n)=>shade[n])
 }
}
