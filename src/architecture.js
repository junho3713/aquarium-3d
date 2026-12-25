import {C,R,gates,gateLength,gateHalf,halls,panels,step,first,hall,expansion,floorY,distance} from './course.js'

import {entrance,radius,toRing,deckY,extension} from './annex-route.js'

// Floors and wall caps translate laterally. The circular roof must instead
// grow around its spring line, with no gap where it meets the cap.
export function architecture({T,stone,paint,grid,mesh,glass,loc}){
 const {PI,sin,cos,abs}=Math
 function deck(s,x,h){
  const slide=Math.max(-1,Math.min(1,x/2.27))*expansion(s)
  return loc(s,x+slide,floorY(s)+h)
 }
 function vault(s,a,r=2.55){
  r+=expansion(s)
  return loc(s,r*cos(a),floorY(s)+.96+r*sin(a))
 }
 function solid(g,k){
  const pos=g.attributes.position
  const color=[],floors=[]
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i)-R,z=pos.getZ(i),s=R*Math.atan2(-z,-x)
   let dark=0
   for(const g of gates)dark=Math.max(dark,Math.min(1,(gateHalf+.48-abs(distance(s,g)))*1.8))
   color.push(k,expansion(s),dark)
   floors.push(floorY(s))
  }
  g.setAttribute('deckHeight',new T.Float32BufferAttribute(floors,1))
  g.setAttribute('tint',new T.Float32BufferAttribute(color,3))
  stone.push(g)
 }
 // Terminate only the outside parapet at the new junction. The inside
 // wall remains a complete circle. Sample the floor without any cut.
 function railStation(a){
  const half=R*Math.asin(radius/(R+2.27))
  return entrance+half+a*(C-2*half)
 }
 function strip(x,y,u,h,k){
  const g=grid(1200,1,(a,b)=>deck(x<0&&k!==0?railStation(a):a*C,x+(u-x)*b,y+(h-y)*b)),uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*C+1.2,uv.getY(i)*Math.hypot(x-u,y-h))
  solid(g,k)
 }
 function box(s,x,y,w,h,d,k){
  const g=new T.BoxGeometry(w,h,d,1,1,Math.ceil(d/.28)),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,...deck(s-p.getZ(i),x+p.getX(i),y+p.getY(i)))
  g.computeVertexNormals()
  solid(g,k)
 }
 function rib(s,r,w,h,k){
  const g=grid(80,8,(a,b)=>vault(s+h*sin(b*2*PI),a*PI,r+w*cos(b*2*PI)))
  g.userData.joint=k===.5
  solid(g,k)
 }
 strip(-2.32,0,2.32,0,0)
 for(const side of [-1,1]){
  const x=2.27*side
  strip(x,-.1,x,.92,.2);strip(x,.92,side*2.69,.92,.5)
  strip(side*2.69,.92,side*2.69,-3.8,.2)
  strip(x,.035,x-side*.018,.04,.5);strip(x,.86,x-side*.02,.876,.5)
  // Recessed lamp with a narrow brushed-steel lip.
  strip(x-side*.012,.111,x-side*.012,.132,1.2)
  strip(x-side*.012,.132,x-side*.029,.14,.5)
  for(const [offset,y,r] of [[2.27,.94,.042],[2.53,.97,.032],[2.635,.965,.042],[2.26,.064,.013]]){
   solid(grid(1200,8,(a,b)=>deck(side<0?railStation(a):a*C,side*offset+r*cos(b*2*PI),y+r*sin(b*2*PI))),.5)
  }
  for(let s=1.8;s<C;s+=C/71){
   if(side<0&&abs(distance(s,entrance))<radius)continue
   box(s,x-side*.02,.29,.048,.17,.246,.6)
   box(s,x-side*.049,.29,.016,.103,.188,1)
  }
 }
 for(let i=0;i<panels;i++){
  const s=i*step+first
  if(hall(s)>.93||gates.some(g=>abs(distance(s,g))<gateHalf+.25))continue
  rib(s,2.545,.034,.042,.5)
  rib(s-.036,2.517,.009,.009,.5)
  rib(s+.036,2.517,.009,.009,.5)
 }
 for(const s of gates){
  // Render the opaque lining just inside the glass. All frames stay
  // within the same outer clearance as the standard parapet.
  const band=(a,b,r,k)=>solid(grid(14,Math.max(2,Math.ceil((b-a)*31)),(u,w)=>
    vault(s+gateLength*(u-.5),a+(b-a)*w,r)),k)
  band(0,PI,2.515,1.4)
  for(let i=0;i<=10;i++){
   const angle=.015+i*(PI-.03)/10
   band(angle-.005,angle+.005,2.501,1.6)
  }
  for(const a of [.32,PI-.32]){
   band(a-.044,a+.044,2.496,1.6)
   band(a-.009,a+.009,2.48,1.2)
  }
  for(const d of [-gateHalf+.04,0,gateHalf-.04]){
   const end=d!==0
   rib(s+d,2.48,end?.072:.033,end?.088:.027,1.6)
   if(end)rib(s+d+Math.sign(d)*.073,2.464,.013,.017,1.2)
  }
  for(const side of [-1,1]){
   box(s,side*2.264,.476,.12,.95,gateLength,1.4)
   box(s,side*2.192,.19,.04,.027,gateLength-.08,1.2)
  }
 }
 // The two oak seats in each hall sit outside the walkable strip.
 for(const s of halls)for(const side of [-1,1]){
  for(let i=0;i<4;i++)box(s,side*(2.091+.061*i),.452,.055,.067,2.68,1.8)
  for(const d of [-1.03,1.03])box(s+d,side*2.187,.213,.176,.42,.161,1.6)
  box(s,side*2.184,.372,.178,.08,2.49,1.6)
  box(s,side*2.08,.36,.024,.032,2.39,1.2)
 }
 // The two barrel vaults share a curved rim. Parameterise it by the
 // branch angle, so both pieces have exactly the same boundary vertices.
 const segments=64,last=extension+5.59,base=.96
 function joint(angle){
  const x=radius*cos(angle),h=radius*sin(angle)
  const r=R+Math.sqrt(2.55**2-h*h)
  return {x,h,d:Math.sqrt(r*r-x*x)-R,s:entrance+R*Math.asin(x/r)}
 }
 const half=R*Math.asin(radius/(R+2.55))
 function glazing(g){mesh(g,glass).renderOrder=5}
 for(let i=0;i<20;i++){
  const start=i*C/20,end=(i+1)*C/20
  if(start>entrance||end<entrance){
   glazing(grid(68,64,(a,b)=>vault((i+a)*C/20,b*PI)))
   continue
  }
  for(const [lo,hi] of [[start,entrance-half],[entrance+half,end]]){
   glazing(grid(Math.ceil((hi-lo)*5),64,(a,b)=>vault(lo+a*(hi-lo),b*PI)))
  }
  glazing(grid(segments,64,(a,b)=>{
   const edge=joint(PI*(1-a))
   return vault(edge.s,b*(PI-Math.asin(edge.h/2.55)))
  }))
 }
 function point(x,d,y){
  const {s,offset}=toRing(x,d)
  return loc(s,offset,deckY(x,d)+y)
 }
 glazing(grid(segments,44,(u,v)=>{
  const {x,h,d}=joint(u*PI)
  return point(x,d+(last-d)*v,base+h)
 }))
 // Continue the polished floor and rail profiles all the way out to
 // the gallery. The first cross-section follows the outer deck edge.
 const branchDeck=grid(38,54,(u,v)=>{
  const x=(u-.5)*2*radius,edge=Math.sqrt((R+2.32)**2-x*x)-R
  // Tuck the first centimetres under the chord of the ring mesh.
  return v===0?point(x,edge-.025,-.001):point(x,edge+v*(last-edge),0)
 })
 const uv=branchDeck.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getY(i)*(last-2.3),(uv.getX(i)-.5)*2*radius)
 solid(branchDeck,-1)
 for(const side of [-1,1]){
  const face=radius-.14
  function trim(x,y,w,h,k){
   const g=grid(54,1,(u,v)=>point(side*(x+v*(w-x)),2.2+u*(last-2.2),y+v*(h-y)))
   const uv=g.attributes.uv
   for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(last-2.2),uv.getY(i)*Math.hypot(w-x,h-y))
   solid(g,k)
  }
  trim(face,-.16,face,.91,.2)
  trim(face,.91,radius+.12,.91,.5)
  trim(radius+.12,.91,radius+.12,-5.6,.2)
  trim(face-.018,.071,face-.018,.091,1)
  for(const x of [face,radius,radius+.08]){
   solid(grid(54,10,(u,v)=>point(side*(x+.04*cos(2*PI*v)),2.2+u*(last-2.2),.938+.04*sin(2*PI*v))),.5)
  }
  const cheek=new T.BoxGeometry(.42,1.11,.56)
  const verts=cheek.attributes.position
  for(let j=0;j<verts.count;j++)verts.setXYZ(j,...point(side*(radius+verts.getX(j)),2.42+verts.getZ(j),.394+verts.getY(j)))
  cheek.computeVertexNormals()
  solid(cheek,.5)
 }
 function hoop(depth,width,k){
  solid(grid(segments,10,(u,v)=>{
   const a=u*PI,r=radius+width*cos(v*2*PI)
   return point(r*cos(a),(depth??joint(a).d)+width*sin(v*2*PI),base+r*sin(a))
  }),k)
 }
 hoop(null,.085,.5)
 for(const d of [5.45,8.65,11.85,14.98]){
  hoop(d,.055,.5)
  hoop(d-.078,.014,.5)
 }
}
