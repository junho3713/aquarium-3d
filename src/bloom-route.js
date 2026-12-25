import {passSpirals} from './spiral-route.js'

// A second cross hall at the back connects the otter boardwalk directly
// to the seals. Distances here use the same local frame as the building.
export const bloom={
 west:-10.53,east:19.73,front:32.32,back:41.52,axis:34.55,half:1.31,
 left:-4.32,right:13.44,x:4.56,d:37.73,r:1.52,
 doorWest:-12.4,doorEast:21.71
}
export const bloomAnimals=['spotted-jelly','flower-hat','comb-jelly']
// The same cross section cuts the cove and seal rooms, both exterior
// shells, and the two ends of the dark hall. No overlapping wall planes.
export function cutSide(box,x,w,front,back,h,material,type){
 const {axis,half}=bloom,lintel=3.34
 for(const [a,b] of [[front,axis-half],[axis+half,back]]){
  box(x,(h-.06)/2,(a+b)/2,w,h+.06,b-a,material,type)
 }
 box(x,(h+lintel)/2,axis,w,h-lintel,2*half,material,type)
}
export const bloomWindows=['spotted-pool','flower-pool','comb-pool']
export const bloomNames=['라군해파리 수조','꽃모자해파리 수조','빗해파리 수조']
export function bloomStops(extension){
 const {left,right,x,d,back}=bloom
 return {
  'jelly-gallery':[.61,extension+33.46,-.79,-.044],
  'spotted-pool':[left,extension+back-3.24,0,-.012],
  'spotted-jelly':[left,extension+back-.675,0,-.08],
  'flower-pool':[x,extension+33.02,0,-.046],
  'flower-hat':[x,extension+d-2.21,0,-.056],
  'comb-pool':[right,extension+back-3.24,0,-.012],
  'comb-jelly':[right,extension+back-.675,0,-.081]
 }
}
export function bloomSite(x,d){
 if(d<bloom.front||x<bloom.doorWest||x>bloom.doorEast)return -1
 return x<.28?0:x>8.84?2:1
}
export function inBloom(x,d){
 return d>bloom.front&&x>=bloom.doorWest&&x<=bloom.doorEast
}
const {min,max,hypot}=Math
const clamp=(a,b,n)=>min(b,max(a,n))
export function crossHall(p,x,d,w,extension){
 const a=bloom,near=extension+a.axis-.716,far=extension+a.axis+.716
 if(p.d<w.otterFront)return false
 const rear=extension+a.back-.578
 if(p.d>=rear-.09&&passSpirals(p,x,d,extension,rear))return true
 const free=p.d>=near&&p.d<=far
 // Keep the cove and the fjord's original walk strips. Only a stride
 // aligned with both cheeks of a doorway can cross its threshold.
 if(p.x<=w.otterRight&&(!free||x<=w.otterRight))return false
 if(p.x>=w.arcticLeft&&(!free||x>=w.arcticLeft))return false
 const left=a.west+.61,right=a.east-.61
 if(!free)x=clamp(left,right,x)
 if(x<=w.otterRight){
  p.x=x;p.d=clamp(w.otterFront,w.otterBack,d)
 }else if(x>=w.arcticLeft){
  p.x=x;p.d=clamp(w.arcticFront,w.arcticBack,d)
 }else if(x<left||x>right){
  p.x=x;p.d=clamp(near,far,d)
 }else{
  p.d=clamp(extension+a.front+.57,extension+a.back-.578,d)
  p.x=x
  const dx=x-a.x,dd=p.d-extension-a.d,rad=hypot(dx,dd)
  if(rad<a.r+.59){
   const k=(a.r+.59)/rad
   p.x=a.x+dx*k
   p.d=extension+a.d+dd*k
  }
 }
 return true
}
