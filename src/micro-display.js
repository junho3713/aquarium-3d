import {BufferGeometry,CircleGeometry,Float32BufferAttribute,PlaneGeometry} from 'three'

// Both cases open off the north wall of a passage. d is local to the
// building, increasing away from the ring. The tank starts at the gasket.
const center=9.68,y=1.53,d=20.38,w=1.25,h=.60
const rubber=[.018,.033,.035],enamel=[.056,.098,.112]
const bronze=[.489,.312,.147],nickel=[.256,.361,.38]
const mint=[.49,.927,.797],apricot=[1.01,.714,.447]

// Join the same transparent batch as the panoramic windows.
export function microGlass(k){
 for(const side of [-1,1]){
  k.add(new PlaneGeometry(2*w,2*h).translate(side*center,y,-d),
   side<0?[.481,.643,.756]:[.327,.725,.619],7)
 }
}

// Cut each of the two wall layers and interrupt the existing battens only
// behind the frame. The gap between the old layers stays out of sight.
export function microDisplay({k,panel,scene,sign},side){
 const x=side*center,east=side>0,light=east?mint:apricot
 const trim=east?nickel:bronze
 // Mitred strips run from the rubber seal to the brushed outer return.
 // Distinct normals across the mitres give the four sides their own glints.
 function strip(start,z0,end,z1,color,kind){
  const corner=(sx,sy,r,z)=>[x+sx*(w+r),y+sy*(h+r),-z]
  const corners=[[-1,-1],[1,-1],[1,1],[-1,1]]
  const vertices=[],indices=[]
  for(let j=0;j<4;j++){
   const a=corners[j],b=corners[(j+1)%4],i=j*4
   vertices.push(...corner(...a,start,z0),...corner(...a,end,z1),
    ...corner(...b,end,z1),...corner(...b,start,z0))
   indices.push(i,i+1,i+2,i,i+2,i+3)
  }
  const g=new BufferGeometry().setIndex(indices)
  g.setAttribute('position',new Float32BufferAttribute(vertices,3))
  g.computeVertexNormals()
  k.add(g,color,kind)
 }
 strip(0,d,.013,20.362,rubber,2)
 strip(.013,20.362,.041,20.33,trim,4)
 strip(.041,20.33,.048,20.319,light,3)
 strip(.048,20.319,.109,20.315,enamel,2)
 strip(.109,20.315,.13,20.322,trim,4)
 strip(.13,20.322,.13,20.419,rubber,2)

 // Flush retaining screws with a small recessed hex socket.
 for(const s of [-1,1])for(const t of [-1,1]){
  const cx=x+s*(w+.079),cy=y+t*(h+.079)
  k.rod(k.V(cx,cy,-20.341),k.V(cx,cy,-20.311),.02,trim,4,.016,12)
  k.add(new CircleGeometry(.006,6).rotateZ(s*.37).translate(cx,cy,-20.31),rubber,2)
 }
 panel(x,2.445,20.372,1.782,.361,.128,trim,4)
 sign(scene,x,2.445,20.305,1.749,.333,east?'해마의 숲':'갯민숭달팽이',
  east?'S E A H O R S E S':'N U D I B R A N C H S',east?'#8cecd6':'#ffc285')

 return (cx,cy,z,width,height,depth,color,kind)=>{
  const left=cx-width/2,right=cx+width/2,low=cy-height/2,high=cy+height/2
  const a=Math.max(left,x-w-.075),b=Math.min(right,x+w+.075)
  const bottom=y-h-.075,top=y+h+.075
  if(a>=b||low>=top||high<=bottom)return panel(cx,cy,z,width,height,depth,color,kind)
  if(a>left)panel((a+left)/2,cy,z,a-left,height,depth,color,kind)
  if(b<right)panel((b+right)/2,cy,z,right-b,height,depth,color,kind)
  if(low<bottom)panel((a+b)/2,(low+bottom)/2,z,b-a,bottom-low,depth,color,kind)
  if(high>top)panel((a+b)/2,(top+high)/2,z,b-a,high-top,depth,color,kind)
 }
}
