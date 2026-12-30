import {Box3,BufferAttribute,BufferGeometry,Vector3} from 'three'
import {floorColumns as columns} from './landscapes.js'

// The centre of the circular mesh belongs to every azimuth. Isolate
// its four broad rows so a glimpse of the centre cannot force the
// entire outer reef and deep channel into the draw.
const sectors=50,width=columns/sectors,coreRows=4

// Install only after the original, row-major bed has been sampled
// for collisions. The two passes share the same normals at the seam.
export function seafloorView(bed,mesh,skyRadius){
 const g=bed.geometry,src=g.index.array,p=g.attributes.position
 const rows=src.length/(6*columns)
 const stride=6*width*(rows-coreRows)
 const centre=new BufferGeometry()
 for(const [key,attr] of Object.entries(g.attributes))centre.setAttribute(key,attr)
 centre.setIndex(new BufferAttribute(src.slice(0,6*columns*coreRows),1))
 const core=mesh(centre,bed.material)
 core.renderOrder=bed.renderOrder
 const point=new Vector3()
 function bounds(x0,x1,y0,y1){
  const box=new Box3()
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   box.expandByPoint(point.fromBufferAttribute(p,y*(columns+1)+x))
  }
  return box.expandByScalar(.012)
 }
 const hub=bounds(0,columns,0,coreRows)
 const sectorsByDepth=[]
 // Repeat the index once so any arc crossing zero can still be drawn
 // with one range. No per-frame buffer updates or vertex duplication.
 const index=new src.constructor(2*stride*sectors)
 for(let i=0;i<sectors;i++){
  const x=i*width,boxes=[]
  for(let y=coreRows;y<rows;y++){
   const start=6*(y*columns+x)
   index.set(src.subarray(start,start+6*width),i*stride+(y-coreRows)*6*width)
  }
  // Split the broad outer slope from the shallow ledge. A long diagonal
  // box spanning both can reach far into the next pane of the tunnel.
  for(let y=coreRows;y<rows;y+=6)boxes.push(bounds(x,x+width,y,Math.min(rows,y+6)))
  sectorsByDepth.push(boxes)
 }
 index.copyWithin(stride*sectors,0,stride*sectors)
 g.setIndex(new BufferAttribute(index,1))
 g.setDrawRange(0,stride*sectors)
 return (eye,frustum,overhead,focus)=>{
  core.visible=(!focus||focus.reaches(hub))&&frustum.intersectsBox(hub)
  let first=-1,last=-1,gap=0,start=0
  for(let i=0;i<sectors;i++){
   const boxes=sectorsByDepth[i]
   for(let j=0;j<boxes.length;j++){
    const b=boxes[j]
    if((focus&&!focus.reaches(b))||!frustum.intersectsBox(b)||(!overhead&&b.distanceToPoint(eye)>skyRadius+.25))continue
    if(first<0)first=i
    else if(i-last-1>gap){gap=i-last-1;start=i}
    last=i
    break
   }
  }
  bed.visible=first>=0
  if(!bed.visible)return
  // Remove only the longest invisible gap. Shorter gaps stay in the
  // same draw, including views across both sides of the ring.
  const wrap=sectors+first-last-1
  if(wrap>=gap){gap=wrap;start=first}
  g.setDrawRange(start*stride,(sectors-gap)*stride)
 }
}
