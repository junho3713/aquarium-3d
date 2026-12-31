import {BufferGeometry,Matrix4,Frustum,Sphere} from 'three'

// A jaw is split into upper and lower grids with different lengths. Keep
// every vertex along *all* patch boundaries so the halves meet even when
// their interiors take different strides. This also joins a reduced grid
// to any non-grid parts that follow, such as the turtle's tucked shell.
function rimCell(index,a,b,c,d,stride,top,right,bottom,left){
 function fan(from,to,step,tip){
  for(let i=from;i!==to;i+=step)index.push(i,i+step,tip)
 }
 // At these corners flip the diagonal to split both incident edges.
 if(top&&right){fan(a,b,1,d);fan(b,c,stride,d);return}
 if(bottom&&left){fan(c,d,-1,b);fan(d,a,-stride,b);return}
 if(top)fan(a,b,1,c)
 else if(right)fan(b,c,stride,a)
 else index.push(a,b,c)
 if(bottom)fan(c,d,-1,a)
 else if(left)fan(d,a,-stride,c)
 else index.push(a,c,d)
}

function gridRow(source,k,first,stride){
 for(let i=0;i<stride-1;i++){
  const q=k+6*i,a=first+i,b=a+stride
  if(source[q]!==a||source[q+1]!==a+1||source[q+2]!==b+1||
     source[q+3]!==a||source[q+4]!==b+1||source[q+5]!==b)return false
 }
 return true
}

// ocean.grid writes two triangles per cell, row-major. Each body, fin or
// tentacle starts a fresh grid after merging. Stop at non-grid parts such
// as the eyes of a ray and copy those triangles (and its thin tail) exactly.
export function gridLOD(g,step,keepRim=false){
 const source=g.index.array,index=[]
 let k=0
 while(k<source.length){
  const first=source[k],stride=source[k+2]-first-1,n=stride-1
  if(n<1||source[k+1]!==first+1||source[k+3]!==first||source[k+5]!==first+stride)break
  let m=0
  const start=k
  while(source[k]===first+m*stride&&source[k+6*n-1]===first+(m+2)*stride-2){
   // A cap or an irregular cut may share the endpoints of a row.
   if(keepRim&&!gridRow(source,k,first+m*stride,stride)){k=start;m=0;break}
   k+=6*n
   m++
  }
  if(!m)break
  // Retain each station along short fins, both seam vertices and the
  // quadrants of a body. The pleated oral disc has an irregular rim.
  const disc=first===0&&g.userData.species==='anemone'
  const custom=typeof step==='function'&&step(n,m,first)
  const nx=custom?custom[0]:disc||n<10?n:2*Math.round(n/(2*step))
  const ny=custom?custom[1]:disc||m<=6?m:4*(n>10?Math.ceil(m/8):Math.round(m/8))
  let row=first
  for(let j=1;j<=ny;j++){
   const next=first+stride*Math.round(m*j/ny)
   let left=0
   for(let i=1;i<=nx;i++){
    const right=Math.round(n*i/nx)
    if(keepRim&&(j===1||j===ny||i===1||i===nx)){
     rimCell(index,row+left,row+right,next+right,next+left,stride,
       j===1,i===nx,j===ny,i===1)
    }else index.push(row+left,row+right,next+right,row+left,next+right,next+left)
    left=right
   }
   row=next
  }
 }
 if(!k)return g
 for(;k<source.length;k++)index.push(source[k])
 return reindex(g,index)
}
function reindex(g,index){
 const out=new BufferGeometry().setIndex(index)
 for(const [key,attribute] of Object.entries(g.attributes))out.setAttribute(key,attribute)
 if(!g.boundingSphere)g.computeBoundingSphere()
 out.boundingSphere=g.boundingSphere
 out.boundingBox=g.boundingBox
 out.userData=g.userData
 return out
}

// The 512² light patch spans 30 m. Use the same pose and all original
// attributes, replacing only the triangles submitted to this pass.
const silhouettes=new WeakMap(),customIndices=new WeakMap()
// A loft with collapsed pole triangles removed is no longer a grid.
// Retain just its coarse index until all animation attributes exist.
export function setShadowIndex(g,index){
 customIndices.set(g,index)
 silhouettes.delete(g)
}
export function shadowLOD(g){
 if(!g.index||g.groups.length||g.drawRange.start||g.drawRange.count!==Infinity)return g
 if(!silhouettes.has(g)){
  const index=customIndices.get(g)
  silhouettes.set(g,index?reindex(g,index):gridLOD(g,3,true))
 }
 return silhouettes.get(g)
}

// Local origins need not be at the middle of the model. Include tail
// extensions and a reserve for the vertex shader's moving fins and limbs.
export function memberReach(geometry){
 if(!geometry.boundingSphere)geometry.computeBoundingSphere()
 const {center,radius}=geometry.boundingSphere
 return Math.max(1.12,center.length()+radius+.21)
}

// These residents draw separately even when sharing a template. Switch
// below a small screen span and preserve every patch boundary.
const windowPixels=new Map([
 ['seahorse',97],['penguin',102],['king-penguin',102],['adelie',102],
 ['king-chick',91],['ringed-seal',103],['arowana',94]
])

// Each close-up colony keeps its complete set of local poses on the CPU.
// Gather only the visible transforms, in original order. Re-evaluate the
// slot map even while paused, since the camera can move independently.
function submitColony(o,packed,count,changed){
 const {slot,ids,poses}=packed
 if(changed){
  if(slot)slot.needsUpdate=true
  else o.material.uniformsNeedUpdate=true
 }
 if(count&&(changed||packed.moved||count!==o.count)){
  const out=o.instanceMatrix.array
  if(count*16===poses.length)out.set(poses)
  else for(let j=0;j<count;j++){
   const src=ids[j]*16
   for(let k=0;k<16;k++)out[16*j+k]=poses[src+k]
  }
  o.instanceMatrix.needsUpdate=true
  packed.moved=false
 }
 o.count=count
}

// Register after collision volumes and shadow casters. Moving jaws,
// shells and wing roots keep all seam vertices in the distant pass.
export function fishLOD(individuals,{ray,clown,marlin,tuna,school,anemone,distant=[]}){
 const models=new Map(),groups=new Map(),view=new Matrix4()
 function register([high],threshold,step){
  models.set(high,{high,low:gridLOD(high,step),threshold})
 }
 register(ray,425,3)
 for(const model of [clown,marlin,tuna])register(model,183,3)
 for(const model of school)register(model,66,2)
 register(anemone,95,2)
 // Dense, smoothly curved models can also request an intermediate
 // screen span. Keep every perimeter sample on the finer grid too.
 for(const [[high],threshold,reduce=shadowLOD,fullAt] of distant){
  const low=reduce(high)
  if(low!==high){
   const middle=fullAt?gridLOD(high,2,true):null
   models.set(high,{high,low,threshold,middle,fullAt})
  }
 }
 const colonies=new Map(),clip=new Matrix4(),frustum=new Frustum(),bound=new Sphere()
 for(const info of individuals){
  if(!info?.annex)continue
  const {batch}=info
  if(batch){
   if(colonies.has(batch)){
    colonies.get(batch).push(info)
    continue
   }
   colonies.set(batch,[info])
  }
  const threshold=batch?150:windowPixels.get(info.model)
  if(!threshold)continue
  const high=info.o.geometry
  if(info.closeGeometry){
   models.set(high,{high:info.closeGeometry,low:high,threshold})
  }else if(batch&&(info.model==='tree-frog'||info.drawSlots)){
   // The frogs and Amazon shoals have no grid LOD, but a narrow
   // portrait can still skip most members of a group.
   models.set(high,{high,low:high,threshold})
  }else if(high?.index?.count>=4500&&!models.has(high)){
   const low=shadowLOD(high)
   if(low!==high||info.brookSlot)models.set(high,{high,low,threshold})
  }
 }
 for(const info of individuals){
  if(!info)continue
  const {o,length}=info,model=models.get(o.geometry)
  if(!model)continue
  if(!groups.has(o.parent))groups.set(o.parent,[])
  const members=colonies.get(o)
  if(members&&(info.brookSlot||info.drawSlots)&&!info.packed){
   const slot=info.brookSlot
   info.packed={slot,ids:slot?.array??info.drawSlots,poses:o.instanceMatrix.array.slice(),moved:false}
  }
  const reach=members?(info.animatedReach??memberReach(model.high)):0
  groups.get(o.parent).push({info,o,model,members,reach,
   limit:length/model.threshold,full:model.fullAt?length/model.fullAt:0})
  o.geometry=model.low
 }
 return (camera,height=1080,target,root)=>{
  // Use camera-space depth, including zoom and habitat transforms, not
  // distance around the ring. The small dead band prevents toggling when
  // hovering near a threshold or changing the rendering resolution.
  const ortho=camera.isOrthographicCamera
  const pixels=.5*Math.max(540,height)*camera.projectionMatrix.elements[5]
  for(const [parent,fish] of groups){
   let p=parent
   while(p&&p!==root&&p.visible)p=p.parent
   if(root?p!==root:p)continue
   const e=view.multiplyMatrices(camera.matrixWorldInverse,parent.matrixWorld).elements
   let ready=false
   for(const {info,o,model,members,reach,limit,full} of fish){
    if(!o.visible)continue
    if(members){
     const tracking=target?.batch===o,packed=info.packed
     // Unmapped colonies still use gl_InstanceID directly and can
     // only skip a trailing run without changing animation and picking.
     if(tracking&&!packed){
      o.geometry=model.high
      o.count=members.length
      continue
     }
     if(!ready){
      frustum.setFromProjectionMatrix(clip.multiplyMatrices(camera.projectionMatrix,view))
      ready=true
     }
     const scale=pixels*(o.geometry===model.low?1:1.17)/model.threshold
     let near=false,count=0
     if(packed){
      let changed=false
      for(let i=0;i<members.length;i++){
       const member=members[i],p=member.o.position
       bound.set(p,reach*member.length)
       if(member!==target&&!frustum.intersectsSphere(bound))continue
       if(packed.ids[count]!==i){
        packed.ids[count]=i
        changed=true
       }
       count++
       const depth=ortho?1:-(e[2]*p.x+e[6]*p.y+e[10]*p.z+e[14])
       if(depth<scale*member.length)near=true
      }
      submitColony(o,packed,count,changed)
      o.geometry=tracking||near?model.high:model.low
      continue
     }
     for(let i=members.length-1;i>=0;i--){
      const {o:member,length}=members[i]
      const {x,y,z}=member.position
      const depth=ortho?1:-(e[2]*x+e[6]*y+e[10]*z+e[14])
      if(count&&depth>=scale*length)continue
      bound.set(member.position,reach*length)
      if(!frustum.intersectsSphere(bound))continue
      if(!count)count=i+1
      if(depth<scale*length){near=true;break}
     }
     o.count=count
     o.geometry=near?model.high:model.low
     continue
    }
    const {x,y,z}=o.position
    const depth=ortho?1:-(e[2]*x+e[6]*y+e[10]*z+e[14])
    const near=depth<pixels*limit*(o.geometry===model.low?1:1.17)
    const tracking=target&&(info===target||info.model===target.model&&!info.annex)
    if(tracking)o.geometry=model.high
    else if(!near)o.geometry=model.low
    else if(full&&depth>=pixels*full*(o.geometry===model.high?1.17:1))o.geometry=model.middle
    else o.geometry=model.high
   }
  }
 }
}
