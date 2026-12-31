import {enterEast} from './east-route.js'
// East of the shell displays, beyond the back of the arctic tank.
// Same d-axis as bloom and spiral. Front glass is the z=0 plane of the tank.
export const bay={
 left:16.35,right:33.45,x:24.9,front:46.81,glass:54.02,end:62.57,
 axis:48.34,half:1.255,head:3.24,height:5.43,water:4.48
}
export const bayViews=['meadow','dugong','graze','surface-breath','rabbitfish']
export function bayStops(extension){
 const a=bay.x,d=bay.glass+extension
 return {
  'meadow-entry':[8.24,bay.axis+extension,-Math.PI/2,-.024],
  meadow:[a,d-6.27,0,-.088],
  dugong:[a,d-2.83,0,-.18],
  graze:[a,d-1.53,0,-.43],
  'surface-breath':[a,d-2.04,0,.046],
  rabbitfish:[a,d-.685,0,-.489]
 }
}
export function bayNext(id){
 return bayViews[(bayViews.indexOf(id)+1)%bayViews.length]
}
const clamp=(a,b,n)=>Math.min(b,Math.max(a,n))
export function inBay(x,d,edge){
 return d>=bay.front&&x>edge
}
// The two sides of Spirals share a door profile and walking clearances.
// Reflect just the plan so labels, camera coordinates and geometry can
// still be authored in their own orientation in the west wing.
export const reflect=x=>9.12-x
export const stream={...bay,x:reflect(bay.x),left:reflect(bay.right),right:reflect(bay.left),water:1.65}
export const brookViews=['amago','chub','sculpin','river-crab','river-shrimp','river-snail','kingfisher','dipper','tree-frog','dragonfly','strider','tadpole','diving-beetle']
export const streamViews=['stream','andrias','salamander-face','ayu','cascade','ayu-leap',...brookViews]
// Keep the lip and plunge pool in one shot, with room for the fish
// crossing in front of them even in portrait orientation.
export function cascadeZoom(aspect){
 return clamp(.46,2.34,aspect*3.97)
}
export function streamNext(id){
 return streamViews[(streamViews.indexOf(id)+1)%streamViews.length]
}
export function streamStops(extension){
 const x=stream.x,d=stream.glass+extension
 return {
  'stream-entry':[reflect(8.24),stream.axis+extension,Math.PI/2,-.024],
  stream:[x,d-6.24,0,-.074],
  andrias:[x-2.36,d-.89,0,-.43,1,-.487],
  'salamander-face':[x-1.99,d-.649,0,-.32,1,-.76],
  ayu:[x+1.02,d-.82,0,-.268],
  cascade:[x-.72,d-1.76,.453,-.097,1,.587],
  'ayu-leap':[x-4.2,d-1.39,0,-.184,1,.104],
  'amago':[x-3.62,d-0.87,0,0,1,-0.5],
  'chub':[x+2.14,d-0.82,0,0,1,-0.14],
  'sculpin':[x-1.5,d-0.67,0,0,1,-0.843],
  'river-crab':[x-0.91,d-0.684,0,0,1,-0.73],
  'river-shrimp':[x-2.926,d-0.688,0,0,1,-0.444],
  'river-snail':[x-0.08,d-0.661,0,0,1,-0.452],
  'kingfisher':[x-1.11,d-0.809,0,0,1,0.481],
  'dipper':[x+3.46,d-0.706,0,0,1,0.133],
  'tree-frog':[x+5.915,d-0.681,0,0,1,1.032],
  'dragonfly':[x-3.638,d-0.734,0,0,1,1.384],
  'strider':[x+0.532,d-0.711,0,0,1,0.951],
  tadpole:[x+2.29,d-.739,0,0,1,-.714],
  'diving-beetle':[x-2.41,d-.73,0,0,1,-.42]
 }
}
// Clamp each wall in the direction of the crossing. An oblique stride
// sliding along a wall may still line up with the passage on the next step.
export function crossBay(p,x,d,extension,edge,westWing=false){
 if(!westWing&&enterEast(p,x,d,extension))return true
 const project=westWing?reflect:n=>n
 const px=project(p.x)
 x=project(x)
 edge=project(edge)
 const west=edge-.61,east=bay.left+.61
 const mid=bay.axis+extension,half=bay.half-.6
 const open=Math.abs(d-mid)<=half+1e-8
 if(px<=west&&(!open||x<=west))return false
 if(px>=east&&(!open||x>=east)){
  p.x=project(clamp(east,bay.right-.61,x))
  p.d=clamp(extension+bay.front+.61,extension+bay.glass-.62,d)
 }else{
  p.x=project(x)
  p.d=clamp(mid-half,mid+half,d)
 }
 return true
}

// The two ends and the outer shell use identical dimensions. There is no
// panel behind the open throat at either end of the corridor.
export function bayOpening(panel,x,front,end,h,width){
 const lo=bay.axis-bay.half,hi=bay.axis+bay.half
 panel(x,h/2,(front+lo)/2,width,h,lo-front)
 panel(x,h/2,(end+hi)/2,width,h,end-hi)
 panel(x,(h+bay.head)/2,bay.axis,width,h-bay.head,bay.half*2)
}
export const bayWalk=[
 [9.46,48.37,-1.037],[11.42,48.34,-1.57],[14.36,48.34,-1.57],
 [16.67,48.34,-1.57],[18.98,48.54,-1.03],[21.61,49.41,-.69],
 [24.26,50.64,-.158],[25.15,52.27,.04],[27.63,52.12,.383],
 [30.19,50.72,.75],[30.77,48.8,.79],[28.04,47.94,.414],
 [24.92,47.86,0],[21.41,47.94,-.19],[18.38,48.21,.83],
 [16.67,48.34,1.57],[13.77,48.34,1.57],[11.42,48.34,1.57],
 [9.47,48.34,1.89]
]
