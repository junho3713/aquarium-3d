// One field per shark. A longer wake than approach gives the school time
// to close behind the tail without a timer or a second pass over its members.
export function sharkField(length,radius){
 const nose=.5*length,tail=.4*length
 const lead=1.9+.68*radius,wake=3+.91*radius,width=radius+1.22
 const reach=Math.hypot(Math.max(nose+lead,tail+wake),width)
 return {nose,tail,lead,wake,width,radius,reach}
}

const ease=x=>x*x*(3-2*x)

// delta starts as the offset from the shark and becomes the displacement
// of the route target. The swimmer still controls acceleration and turning.
export function splitShoal(field,axis,delta,fish){
 const d2=delta.lengthSq()
 if(d2>=field.reach*field.reach)return false
 const along=delta.dot(axis)
 const cross2=Math.max(0,d2-along*along)
 if(cross2>=field.width*field.width)return false
 const end=Math.max(0,(along-field.nose)/field.lead,(-along-field.tail)/field.wake)
 if(end>=1)return false

 // Project onto the two axes normal to the pass. Fish abreast of the
 // nose peel sideways rather than being pushed straight ahead of it.
 const flat=Math.sqrt(axis.x*axis.x+axis.z*axis.z)
 const rx=flat>1e-6?axis.z/flat:1,rz=flat>1e-6?-axis.x/flat:0
 const ux=axis.y*rz,uy=flat,uz=-axis.y*rx
 const radius=field.radius
 const side=delta.x*rx+delta.z*rz+.26*radius*Math.cos(fish.phase)
 const rise=.68*(delta.x*ux+delta.y*uy+delta.z*uz)+.14*radius*Math.sin(fish.phase)
 const fade=ease(1-end)*ease(1-Math.sqrt(cross2)/field.width)
 // The same phase breaks ties on both heading samples and after seeking.
 // Soften the direction change if the route crosses the shark's midline.
 const push=(1.08*radius+.12)*fade/Math.sqrt(side*side+rise*rise+.016*radius*radius)
 delta.set((side*rx+rise*ux)*push,rise*uy*push,(side*rz+rise*uz)*push)
 return true
}
