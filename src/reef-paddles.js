// Pectoral roots and the swept, rounded tips of the fin rays in reef.png.
// Spread and camber are in the same atlas units (604 per body length).
// The donor offset follows the flank pattern behind each folded fin.
const fans={
 323:[172,269,185,292, 245,205,258,249,234,298,198,298, 39,4, 82,14],
 938:[860,273,871,300, 947,217,955,246,959,276,937,296, 35,3, -11,-92],
 319:[193,648,203,668, 268,632,276,641,282,665,265,678, 33,2, 117,-7],
 936:[798,640,812,663, 938,598,926,620,876,650,840,661, 42,10, 7,-55],
 318:[166,1064,181,1102, 257,1009,263,1045,265,1086,239,1110, 42,3, -6,-112],
 949:[827,1072,845,1101, 921,997,939,1042,916,1094,865,1102, 39,4, 78,-103]
}
const {sin,PI,sqrt}=Math
function point(f,u,v){
 const w=1-u,bend=sin(v*PI)*w*f[13]
 const edge=i=>w*w*w*f[i+4]+3*u*w*w*f[i+6]+3*u*u*w*f[i+8]+u*u*u*f[i+10]
 return [(1-v)*(w*f[0]+u*f[2])+v*edge(0),
         (1-v)*(w*f[1]+u*f[3])+v*edge(1)-bend]
}

// The shoulder of each double-sided web lies below the chords of the
// coarse body mesh. The unsupported tip clears the skin on recovery.
export function reefPaddles(add,x0,line,width){
 const fan=fans[x0]
 for(const side of [-1,1])add(12,5,(a,v)=>{
  const u=side<0?a:1-a
  const [x,y]=point(fan,u,v)
  let lo=0,hi=1
  for(let i=0;i<16;i++){
   const t=(lo+hi)*.5
   if(line(t).x<x)lo=t
   else hi=t
  }
  const t=(lo+hi)*.5,{y:top,z:bottom}=line(t)
  const h=(2*y-top-bottom)/(bottom-top)
  const flank=width(t).x*sqrt(Math.max(0,1-h*h))
  const bow=sin(PI*v)*(7+4*sin(PI*u))
  const lift=v*fan[12]*(1-.24*u)+bow-9*(1-v)**6
  return [x,y,side*(flank+lift),2,side*v,u]
 })
}

// Runs in place of the generic paired-fin stroke. The root follows the
// body and the last rays trail the leading edge during the recovery.
export const reefPaddleStroke=`
 if(B.r>1.5){
  float reach=abs(B.g);
  float beat=.94*phase-.72*reach-.87*B.b+.16*sign(B.g);
  float sweep=sin(beat);
  p.z+=.024*B.g*sweep;
  p.y+=.009*reach*cos(beat+.38);
  p.x+=.011*reach*sweep;
  norm.x+=.158*sign(B.g)*sweep*norm.z;
 }
`

// The atlas is a lateral view with the fins folded. Continue the adjacent
// scales on the body only, or the photo would leave a second stationary
// fin. Build a soft, convex clip from the very same outline as the web.
function shoulder(f){
 const points=[[0,0],[0,.5],[0,1],[1/3,1],[2/3,1],[1,1],[1,0]].map(([u,v])=>point(f,u,v))
 const edges=points.map(([x,y],i)=>{
  const [a,b]=points[(i+1)%points.length],span=Math.hypot(a-x,b-y)
  const nx=(y-b)/span,ny=(a-x)/span
  return 'dot(vec3(px,1.),vec3('+[nx,ny,-x*nx-y*ny].map(n=>n.toFixed(5)).join(',')+'))'
 })
 // Curve the tang's dark stripe back toward its upper shoulder.
 const bend=f===fans[323]?'+.69*max(0.,246.-px.x)*(1.-smoothstep(250.,292.,px.y))':''
 const clip=edges.reduce((a,b)=>'min('+a+','+b+')')
 return `
 if(px.x>${f[0]-9}.&&px.x<${Math.max(f[4],f[6],f[8])+9}.&&px.y>${f[5]-12}.&&px.y<${f[11]+12}.){
  float mask=smoothstep(-8.,-1.,${clip})*smoothstep(${f[0]-7}.,${f[0]+10}.,px.x);
  vec2 sampleUV=U+vec2(${f[14]}.,${f[15]}.${bend})/1254.;
  vec3 flank=textureGrad(pattern,sampleUV,du,dv).rgb;
  base=mix(base,.91*flank,mask);
 }
`
}
export const reefPaddleSkin=`
 {
  vec2 du=dFdx(U),dv=dFdy(U);
  float blur=13.*fwidth(B.b);
  if(B.r<.5){
   vec2 px=U*1254.;
   if(px.y<420.){
    if(px.x<627.){${shoulder(fans[323])}}else{${shoulder(fans[938])}}
   }else if(px.y<800.){
    if(px.x<627.){${shoulder(fans[319])}}else{${shoulder(fans[936])}}
   }else{
    if(px.x<627.){${shoulder(fans[318])}}else{${shoulder(fans[949])}}
   }
  }else if(B.r>1.5){
   float detail=1.-smoothstep(.24,.81,blur);
   float ray=pow(.5+.5*cos(81.68*B.b+.41*sin(11.*B.b)),6.);
   base*=1.+detail*(.25*ray-.054)*smoothstep(.08,.52,abs(B.g));
  }
 }
`
