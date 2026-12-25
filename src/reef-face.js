// Measured in pixels of the original 1254px reef atlas. Use the centre
// of each tile (x0 in specimen) so the models can be built in any order.
// Eye x/y/r, brow height, mouth x/y/half-width/half-height/gap,
// operculum x/y, vertical extent and sweep.
const faces={
 323:[106,197,19.5,4, 27,269.5,7.6,5.1,1.32, 170,232,64,.0115],
 938:[782,241,17,10, 644,282.4,3.94,3.7,.87, 833,252,55,.006],
 319:[94,612,20,0, 20,648,11.3,7.4,1.93, 193,610,69,.0066],
 936:[693,610,18,0, 635,639,10.2,6.9,1.92, 789,622,71,.0091],
 318:[79,1011,22,4, 21,1057,10.7,7.4,1.62, 161,1036,67,.0116],
 949:[728,1040,20,0, 655,1075,9.4,6.3,1.39, 818,1051,64,.009]
}
const {PI,sin,cos,sqrt,exp}=Math
const tau=2*PI

// Replace only the first loft grid. Matching the 16-sided oral rim to
// the 16 body rows keeps the lip seam welded at either detail level.
export function reefBody(add,x0,line,width){
 const [ex,ey,r,brow,mx,my,mw,mh,gap,gx,gy,span,sweep]=faces[x0]
 let lo=0,hi=1
 for(let i=0;i<18;i++){
  const mid=(lo+hi)/2
  if(line(mid).x<ex)lo=mid
  else hi=mid
 }
 const eye=(lo+hi)/2,stations=[]
 // Concentrate rings around the snout and eye; retain more uniform
 // spacing over the trunk and tail stalk. Raise the brow to seat the lens.
 for(let i=0;i<=30;i++){
  const u=i<=10?eye*i/10:eye+(1-eye)*(i-10)/20
  const {x,y,z}=line(u)
  let top=y-brow*exp(-(((x-ex+.71*r)/(1.14*r))**2))
  let bottom=z,w=width(u).x
  if(i<4){
   const k=(4-i)/4
   top+=(my-mh-y)*k*k
   bottom+=(my+mh-z)*k*k
   w+=(mw-width(0).x)*k*k
  }
  stations.push({x,top,bottom,w})
 }
 const rim=a=>[mx,my-mh*cos(a),mw*sin(a)]
 add(30,16,(u,v)=>{
  if(!u)return rim(tau*v)
  const {x,top,bottom,w}=stations[Math.round(u*30)]
  const y=top+(bottom-top)*(.5-.5*cos(tau*v)),z=w*sin(tau*v)
  const h=y-gy
  const q=(x-gx+9+sweep*h*h)/22
  const pump=Math.abs(q)<2.5?exp(-q*q-(h/span)**4):0
  return [x,y,z,0,0,pump]
 })

 // A small everted labial fold turns into the dark oral cavity. The
 // last row closes on a line behind the lips, across the lower jaw.
 add(16,2,(u,v)=>{
  const a=tau*u
  if(!v)return rim(a)
  const edge=v<1
  return [mx+(edge?-1.85:6.8),my-(edge?gap*cos(a):0),mw*sin(a)*(edge?.82:.55),0,0,edge?-.28:-1]
 })

 // A smooth disk has no degenerate triangles at the centre of the
 // pupil. Each rim sinks into the cheek. The atlas projection stays
 // identical across the seam and the original iris is visible on top.
 for(const side of [-1,1])add(10,8,(u,v)=>{
  const a=2*u-1,b=side*(2*v-1)
  const dx=a*sqrt(1-.5*b*b),dy=b*sqrt(1-.5*a*a)
  const x=ex+1.18*r*dx,y=ey+1.18*r*dy
  let i=1
  while(i<30&&stations[i].x<x)i++
  const A=stations[i-1],B=stations[i],k=(x-A.x)/(B.x-A.x)
  const top=A.top+k*(B.top-A.top),bottom=A.bottom+k*(B.bottom-A.bottom)
  const h=(2*y-top-bottom)/(bottom-top)
  const cheek=(A.w+k*(B.w-A.w))*sqrt(Math.max(0,1-h*h))
  const q=dx*dx+dy*dy
  // The distant mesh uses an octagonal cross-section. Embed the
  // skirt past its chords too, without piercing the opposite flank.
  const lens=r*(.356-.27*q-.652*q**12)
  return [x,y,side*Math.max(.2*cheek,cheek+lens),0,0,2+1.18*sqrt(q)]
 })
}

// The blue channel is unused by the original body. Keep the red and
// green fin flags as-is, including the pectoral's signed paddle weight.
export const reefBreath=`
 if(B.r<.5&&B.b>0.&&B.b<1.1){
  float pump=.5+.5*sin(.61*phase+.28*sin(.17*phase));
  p.z+=L.z*B.b*(.012+.031*pump);
  p.y-=.0018*B.b*pump;
 }else if(B.r>.5&&B.r<1.5){
  // The free edge lags behind the firmer base of each fin.
  p.z+=.0064*B.b*sin(phase*.91+5.8*L.x-1.24*B.b);
 }
`

// Applied after the ordinary skin lighting and before the water haze.
// Retain the photographed iris, shading the cornea as a wet curved
// surface with a subdued reflection of the water above.
export const reefFace=`
 if(B.r<.5){
  if(B.b>1.5){
   float radius=B.b-2.;
   float socket=smoothstep(.83,1.03,radius)*(1.-smoothstep(1.03,1.18,radius));
   vec3 iris=base*vec3(.78,.89,.96)*(.69+.36*top+.15*facing);
   iris=mix(iris,vec3(.006,.013,.018),.72*(1.-smoothstep(.29,.57,radius)));
   vec3 reflected=reflect(rd,norm);
   float wet=smoothstep(.08,.86,reflected.y);
   float glint=pow(sat(dot(reflected,normalize(vec3(-.4,1.,-.16)))),38.);
   iris+=vec3(.124,.184,.21)*(.27*wet+.64*glint);
   col=mix(col,iris,1.-smoothstep(.8,1.13,radius))*(1.-.22*socket);
  }else if(B.b<0.){
   col=mix(col,vec3(.044,.02,.016),smoothstep(.16,.64,-B.b));
  }else{
   col*=1.-.065*B.b;
  }
 }
`
