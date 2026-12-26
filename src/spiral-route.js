import {crossBay} from './meadow-route.js'

// Two short passages through the rear wall of the jelly hall. On the
// return trip the same jambs lead to opposite sides of the central drum.
export const spiral={
 left:-2.64,right:11.76,front:44.22,back:50.72,end:53.14,
 doors:[0,9.12],half:1.22,head:3.26,
 centre:4.56,windows:[.49,8.63]
}
export const spiralAnimals=['nautilus','ammonite']
export const spiralWindows=['nautilus-pool','ammonite-pool']
export function spiralStops(offset){
 const d=offset+spiral.back
 const [w,e]=spiral.windows
 return {
  spirals:[spiral.centre,d-5.68,0,-.103],
  chambers:[spiral.centre,d-3.3,0,-.081],
  'nautilus-pool':[w,d-3.24,0,-.094],
  'ammonite-pool':[e,d-3.24,0,-.094],
  nautilus:[w,d-.66,0,-.15],
  ammonite:[e,d-.77,0,-.15]
 }
}
export function spiralName(x,d){
 if(d<spiral.front)return '나선의 바다 통로'
 if(Math.abs(x-spiral.centre)<1.53)return '껍데기 단면'
 return x<spiral.centre?'앵무조개 수조':'암모나이트 수조'
}
const clamp=(lo,hi,n)=>Math.min(hi,Math.max(lo,n))
export function passSpirals(p,x,d,offset,exit){
 const inner=offset+spiral.front+.59
 if(p.d>=inner){
  if(crossBay(p,x,d,offset,spiral.right)||crossBay(p,x,d,offset,spiral.left,true))return true
  // Return only between the posts. Stop before the lit wall on either side.
  p.x=clamp(spiral.left+.61,spiral.right-.61,x)
  const axis=spiral.doors[+(p.x>spiral.centre)]
  const open=p.x>=axis-(spiral.half-.59)&&p.x<=axis+(spiral.half-.59)
  p.d=clamp(open?exit:inner,offset+spiral.back-.609,d)
  return true
 }
 if(d<=exit&&p.d<=exit)return false
 const half=spiral.half-.59,axis=spiral.doors[+(p.x>spiral.centre)]
 if(p.d<=exit&&(x<axis-half||x>axis+half))return false
 p.x=clamp(axis-half,axis+half,x)
 // advance() caps substeps at 8.5 cm. Carry the surplus past each
 // threshold, otherwise the guided walk hesitates for one frame.
 p.d=d
 return true
}

// Full-width panels up to the door frame. Both the outer shell and
// interior finish take their dimensions from this same cut.
export function doorPanels(panel,left,right,d,h,depth){
 let from=left
 for(const x of spiral.doors){
  const edge=x-spiral.half
  panel((edge+from)*.5,h*.5,d,edge-from,h,depth)
  panel(x,(h+spiral.head)*.5,d,2*spiral.half,h-spiral.head,depth)
  from=x+spiral.half
 }
 panel((from+right)*.5,h*.5,d,right-from,h,depth)
}
