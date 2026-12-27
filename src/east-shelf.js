import {tau,ease} from './brook-kit.js'
const {sin,cos,PI,abs,pow}=Math
const chalk=[.307,.408,.403],cold=[.71,.872,.966]

// The old coast crosses the back of the tank below the silver shoals.
// Carve the opening into the stone by bending a lobed, faulted section
// around an unequal pair of abutments. The foot never crosses z=-12.7.
function arch(k){
 k.add(k.grid(58,21,(u,v)=>{
  const a=PI*u,b=tau*v,s=sin(a),c=cos(a)
  const strata=.097*sin(36*s+1.31*c+.36*cos(b))
  const r=(.91-.43*s+strata)*(1+.148*sin(5*b+2*a)+.087*sin(8*b+.5))
  return [-5.28+c*(2.876+cos(b)*r)+.247*s,.132+s*(2.858+r*cos(b))+.31*c*s,
   -13.592+.579*sin(b)*r+.182*sin(3*a)]
 }),chalk,8,(x,y,z)=>.51+.49*ease(.25,2.35,y))
}

// Tiered, scalloped colonies. Their dark siphon openings are part of
// the surface, so the colour remains stable when seen from overhead.
function reefPatch(k,x,y,z,size,angle){
 const {roll}=k
 const tint=k.pick([[.855,.474,.183],[.737,.353,.283],[.754,.626,.329],[.437,.648,.567]])
 const c=cos(angle),s=sin(angle)
 for(let j=0;j<6;j++){
  const a=2.4*j,r=size*.175*Math.sqrt(j)
  const X=x+r*cos(a),Z=z+r*sin(a)
  const h=size*roll(.278,.836),w=size*roll(.071,.124)
  const profile=[.58,.92,1.09,1,.74,.56,.02]
  const levels=[-.29,.37,.81,1,1.013,.86,.67]
  k.add(k.grid(8,6,(u,v)=>{
   const i=Math.round(v*6),p=u*tau,b=w*profile[i]*(1+.093*sin(4*p+j))
   const t=levels[i],lean=.477*r*t
   return [X+cos(p)*b+lean*cos(a),y+h*t+w*.14*sin(3*p+j),Z+sin(p)*b+lean*sin(a)]
  }),k.tint(tint,roll(.87,1.1)),11,(x,y,z,i)=>[.441,.819,1,1.17,1.24,.361,.081][Math.floor(i/9)])
 }
 // Fans of feathered arms grow from a shared holdfast. A single
 // strip on each side carries the pinnules and a bright central shaft.
 const height=roll(.61,1.36)*size
 for(let j=0;j<13;j++){
  const angle=-1.316+2.643*j/12,r=roll(.58,1.084)*height
  const radial=sin(angle),up=cos(angle),bend=roll(-.21,.21)
  k.add(k.grid(2,6,(u,v)=>{
   const w=(u-.5)*size*.069*(.05+sin(v*PI)**.49)
   const d=r*radial*v**1.49+w*up,drift=bend*v*v+.059*size*sin(j)*v
   return [x+d*c-drift*s,y+r*v*(.91+up*.33-.568*v*radial**2)-w*radial-.094*size,
    z+d*s+drift*c]
  }),k.tint([.897,.444,.141],roll(.71,1.21)),12,(x,y,z,i)=>i%3-1)
 }
}
export function chalkReef(k){
 arch(k)
 // The islands on the sand are low enough to see the turtle pass
 // beyond them. Taller formations sit on the two outer shoulders.
 for(const [cx,cz,rad,scale] of [[-7.23,-2.31,2.17,.78],[6.62,-1.74,1.92,.86],
   [-10.78,-6.07,1.36,1.41],[10.94,-7.86,1.03,1.33],[-1.38,-12.98,1.16,.91],
   [5.31,-12.98,1.66,1.24],[1.28,-.756,.687,.351]]){
  for(let j=0;j<12;j++){
   const a=j*2.399,r=Math.sqrt(j/12)*rad,x=cx+cos(a)*r,z=cz+sin(a)*r*.42
   const w=k.roll(.32,.583)*scale,h=scale*k.roll(.232,.856)*(1-.042*j)
   k.blob(x,.194,z,w,h,w*.857,chalk,8,1)
   if(j<(cz< -5?2:4))reefPatch(k,x,.177+h*.83,z,scale*k.roll(.57,1.03),k.roll(-.96,.96))
   else if(j%2===1)k.colony(x,.14+h*.88,z,scale*k.roll(.36,.63))
  }
 }
}

// Broken tidewater ice. The front follows a succession of sharp
// irregular facets with a recessed blue seam and a rounded snow lip.
// Smaller plates use the same section with a shallower submerged keel.
function iceBlock(k,x,z,rx,rz,top,base,tilt,phase,small=false){
 const count=small?8:15
 const radial=[0,.84,1.019,.964,1.012,.942,.77,0]
 const rises=[0,.126,.414,.49,.81,.948,.993,1.]
 const geo=k.grid(count,7,(u,v)=>{
  const a=tau*u,c=cos(a),s=sin(a),j=Math.round(7*v)
  const rr=radial[j]*(1+.084*cos(5*a+phase)+.054*sin(8*a-phase)+.044*sin(3*a+v*3.24))
  const dx=rr*Math.sign(c)*pow(abs(c),.667),dz=rr*Math.sign(s)*pow(abs(s),.667)
  const ridge=.047*cos(3*a+phase)+.028*sin(9*a+v+phase)
  const h=rises[j]+rr*(ridge+tilt*dx)*v
  return [x+rx*(dx+.136*v*cos(phase)),base+h*(top-base),z+rz*(dz+.103*v*sin(phase))]
 })
 // Keep flat planes on fractured faces, with a soft snow cap.
 const slab=geo.toNonIndexed()
 slab.computeVertexNormals()
 k.add(slab,k.tint(cold,k.roll(.884,1.03)),small?14+.71*k.rnd():13,(x,y,z)=>.64+.36*ease(base,top,y))
}

export function iceField(k){
 // Taller to the west, with the eastern break framing the walrus.
 for(const [x,z,w,d,h,tilt] of [[-6.39,-6.93,1.01,1.13,4.02,.14],[-5.23,-7.52,.72,.88,4.63,-.127],
   [-4.32,-7.68,.59,.81,4.16,.093],[-3.52,-7.72,.44,.75,4.38,-.129],[-2.47,-7.43,.89,.77,3.72,-.108],
   [-1.34,-7.81,.62,.69,3.451,.068],[-.621,-7.45,.47,.69,3.31,-.135],
   [.432,-7.63,.867,.59,3.026,-.011],[2.09,-7.716,1.06,.717,3.182,.141],
   [3.741,-7.75,.79,.501,3.428,-.062],[5.193,-7.658,1.15,.724,3.179,.166],[6.81,-7.71,.741,.81,4.041,.127],
   [-6.12,-4.739,1.02,1.28,3.598,-.162],[-5.821,-3.149,.731,.91,3.146,.096],
   [6.736,-4.648,.786,1.451,3.813,.114],[6.227,-2.861,.779,.911,3.264,-.16]]){
  iceBlock(k,x,z,w,d,h,k.roll(.913,1.778),tilt,k.roll(0,tau))
 }
 for(let j=0;j<54;j++){
  const side=j%2?1:-1
  const x=side*k.roll(5.14,6.997),z=k.roll(-6.565,-1.62)
  const r=k.roll(.11,.597)
  iceBlock(k,x,z,r,r*k.roll(.51,1.11),2.663+r*.542,2.602-r*1.39,k.roll(-.246,.237),j,true)
 }
 for(let j=0;j<35;j++){
  const x=k.roll(-5.63,2.67),z=k.roll(-7.031,-5.811)
  const r=k.roll(.071,.337)
  if(abs(x-.49)<1.1&&r>.172)continue
  iceBlock(k,x,z,r,r*.76,2.655+r*.271,2.602-r*.61,k.roll(-.16,.22),j,true)
 }
}

export const polarSky=`
  // Reuse the fjord panorama, cooled to match the aurora at dusk.
  vec2 peaks=vec2(1.-abs(mod(.615-.844*q.x,2.)-1.),clamp(.819-1.12*q.y,.004,.996));
  vec3 photo=texture(fjordSky,peaks).rgb;
  float dusk=1.-smoothstep(.226,.431,h);
  vec3 fjord=mix(vec3(.112,.186,.292),photo*vec3(.727,.853,.986),.858);
  horizon=mix(horizon,fjord,dusk);
`
export const iceShade=`
  if(type==13.||type==14.){
   float height=L.y-eastLevel;
   float seam=L.y+.109*L.x+.05*L.z+.061*noiseA;
   float vein=sin(28.*seam+2.*patina);
   float blue=smoothstep(-.84,.217,height+.107*patina);
   vec3 deepIce=mix(vec3(.072,.331,.496),vec3(.187,.706,.824),blue)*(.734+.36*noiseA+.17*lit);
   vec3 alpine=mix(vec3(.196,.474,.671),B,.26+.338*lit+.337*patina);
   vec2 wall=vec2(L.x+.869*L.z,L.y+.129*L.x);
   vec2 field=mix(wall,L.xz,top*top);
   vec2 frostUV=1.-abs(mod(field*.62+patina*.07,2.)-1.);
   vec3 frost=texture(plumage,.513+frostUV*.474).rgb;
   float split=abs(fract(wall.x*.883-.172*L.y+.346*patina+.133*noiseA)-.5);
   alpine*=.79+.18*grain+.057*vein+.083*speck+.062*noiseA;
   alpine*=.753+.247*smoothstep(.009,.063,split);
   col=mix(deepIce,alpine,smoothstep(.011,.497,height+.162*(patina-.51)));
   float snow=smoothstep(.327,.846,top+.162*(noiseA-.5))*smoothstep(-.115,.13,height);
   col=mix(col,vec3(.848,.943,1.)*(.891+.094*grain+.111*speck),snow);
   col*=U.y*(.886+.224*lit)*(.613+.522*frost);
   col+=vec3(.017,.078,.104)*sub*(.579+.57*grain);
  }
  if(type==0.||type==1.){
   col*=vec3(.572,.793,.927)*(.727+.36*grain+.164*noiseA);
   col*=1.-.446*smoothstep(4.19,7.69,-L.z);
  }
`
export const reefShade=`
  if(type==2.)col=mix(col,vec3(.139,.284,.297),.361);
  if(type==11.)col*=U.y*(.73+.369*grain+.223*speck);
  if(type==12.){
   float plume=abs(U.y);
   float ribs=sin(L.y*239.+plume*4.);
   col*=.69+.32*plume+.185*ribs+.176*speck;
  }
  if(type==8.){
   float ledge=fract(3.32*L.y+L.x*.327+L.z*.19+.314*noiseA);
   col*=U.y*(.717+.287*smoothstep(.03,.21,ledge)+.167*top);
   col+=vec3(.024,.083,.098)*smoothstep(1.4,3.4,L.y);
  }
  if(type==0.){
   float shoulder=length((vec2(abs(L.x),L.z)-vec2(6.96,-2.04))*vec2(.48,1.046));
   col*=(.87+.29*patina)*(.587+.413*smoothstep(.53,1.31,shoulder));
  }
`
// The phase is constant over each slab. No per-frame transform uploads.
export const iceDrift=`
 if(uv.x>=14.){
  float phase=8.7*(uv.x-14.);
  p.x+=.043*sin(.55*t+phase);
  p.y+=.021*sin(1.328*t+phase);
  p.z+=.028*cos(.73*t+phase);
  L=p;
 }`
