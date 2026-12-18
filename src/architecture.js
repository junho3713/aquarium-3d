import {C,R,gates,gateLength,gateHalf,halls,panels,step,first,hall,expansion,floorY,distance} from './course.js'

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
 function strip(x,y,u,h,k){
  const g=grid(1200,1,(a,b)=>deck(a*C,x+(u-x)*b,y+(h-y)*b)),uv=g.attributes.uv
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
  solid(grid(80,8,(a,b)=>vault(s+h*sin(b*2*PI),a*PI,r+w*cos(b*2*PI))),k)
 }
 strip(-2.32,0,2.32,0,0)
 for(const side of [-1,1]){
  const x=2.27*side
  strip(x,-.1,x,.92,.2);strip(x,.92,side*2.69,.92,.5)
  strip(side*2.69,.92,side*2.69,-3.8,.2)
  strip(x,.035,x-side*.018,.04,.5);strip(x,.86,x-side*.02,.876,.5)
  for(const [offset,y,r] of [[2.27,.94,.042],[2.53,.97,.032],[2.635,.965,.042],[2.26,.064,.013]]){
   solid(grid(1200,8,(a,b)=>deck(a*C,side*offset+r*cos(b*2*PI),y+r*sin(b*2*PI))),.5)
  }
  for(let s=1.8;s<C;s+=C/71){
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
 for(let i=0;i<20;i++){
  mesh(grid(68,64,(a,b)=>vault((i+a)*C/20,b*PI)),glass).renderOrder=5
 }
}
