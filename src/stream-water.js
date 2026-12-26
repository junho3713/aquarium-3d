import {stream} from './meadow-route.js'

const {sin,cos,PI}=Math
const level=stream.water
// Centre x, source height and depth, impact depth, width at the lip.
export const falls=[[-4.35,3.12,6.43,5.13,.562],[3.36,2.83,6.31,5,.374]]
const distances=`
 float west=length(L.xz-vec2(-4.35,-5.13));
 float east=length(L.xz-vec2(3.36,-5.));
 float r=min(west,east);
`

export function creekSurface({k,material}){
 const {add,grid,flush}=k
 // A shallow current broken by concentric waves at each impact. Opaque
 // geometry behind the transparent surface remains available to picking.
 const g=grid(175,83,(u,v)=>[16.5*(u-.5),level,-8.55*v])
 add(g,[1,1,1])
 const surface=flush(null,false,material(`
  ${distances}
  vec2 q=L.xz;
  vec2 flow=q*1.68+vec2(-.21*t,.08*t);
  vec2 riffle=wave(flow+.47*wave(flow*.795))*.42;
  vec2 dir=q-(west<east?vec2(-4.35,-5.13):vec2(3.36,-5.));
  float rings=exp(-1.58*r)*sin(27.*r-5.42*t);
  riffle+=dir/max(.057,r)*.44*rings;
  vec3 up=normalize(vec3(riffle.x,1.,riffle.y));
  float grazing=pow(1.-abs(dot(rd,up)),4.);
  float sparkle=textureLod(lightMap,.219*q+riffle*.087,1.39).r;
  vec3 tree=texture(cedarShade,clamp(vec2(.5+L.x*.052,.29-.056*L.z)
           +riffle*.13,.003,.997)).rgb;
  vec3 mirror=tree*vec3(.68,.844,.883)+vec3(.161,.296,.269);
  float fizz=fb(12.*q+.613*wave(flow)+.62*t);
  float foam=(1.-smoothstep(.029,.486,r))*(.54+.79*fizz);
  float glitter=pow(sat(sparkle+.48*riffle.y),5.);
  col=mix(mirror,vec3(.916,1.,.98),sat(foam+glitter+.036*rings));
  alpha=sat(.239+.575*grazing+.64*foam+.25*glitter);
 `,`
  ${distances}
  p.y+=.008*sin(p.x*4.6-p.z*3.61-1.8*t)+.004*cos(6.31*p.z+1.8*p.x+.95*t)
    +.039*exp(-1.54*r)*sin(27.*r-5.42*t);
 `,{transparent:true,depthWrite:false,forceSinglePass:true},{},'uniform sampler2D cedarShade;'))
 surface.renderOrder=2
}

export function cascade({k,material}){
 const {add,grid,flush,roll}=k
 // Separate ribbons leave gaps for the exposed ledge. u is cross-stream,
 // v is time since leaving the lip, so the stream narrows as it speeds up.
 for(const [x,y,start,end,width] of falls){
  for(let i=0;i<5;i++){
   const bias=(i-2)*.192,seed=roll(1,39),w=roll(.207,.257),bend=roll(-.074,.074)
   add(grid(6,27,(u,v)=>{
    const a=(u-.5)*w
    const z=-start+(start-end+.042*sin(seed))*v
    return [x+width*(bias*(1-.21*v)+a*(1-.52*v)+bend*v*v),
     y-.006+(level-.046-y)*v*v+.023*sin(u*3.1+seed)*v,z+.022*cos(u*3.14+seed)]
   }),(_,y,z,j)=>[j%7/6,Math.floor(j/7)/27,seed],1)
  }
  // Water breaking onto the pool and the short trail of bubbles below it.
  for(let i=0;i<104;i++){
   const underwater=i>35,a=roll(0,2*PI)
   const radius=roll(.003,.012),s=roll(0,1)
   const px=x+roll(-.45,.45)*width,pz=-end+roll(-.105,.125)
   add(grid(1,1,(u,v)=>[px+(u-.5)*2*radius,level+(v-.5)*2*radius,pz]),
    (_,y,z,j)=>[j%2-.5,Math.floor(j/2)-.5,s],underwater?3:2,a)
  }
 }
 const veil=flush(null,false,material(`
  if(U.x<1.5){
   vec2 water=vec2(B.x*7.+B.z,B.y*5.34-9.47*t);
   float jet=fb(water*vec2(1.,.41));
   float thread=n(water*vec2(3.83,.161));
   float edge=smoothstep(0.,.159,min(B.x,1.-B.x));
   float bubbles=.82*smoothstep(.69,1.,B.y)+.248*jet;
   col=mix(vec3(.215,.397,.391),vec3(.917,.997,1.),sat(.68*jet+.85*thread+bubbles));
   alpha=sat(.291+.43*jet+.49*thread+.41*bubbles)*edge;
  }else{
   float v=dot(B.xy,B.xy);
   if(v>.245)discard;
   float life=fract(t*(1.39+B.z)+B.z*24.51);
   col=vec3(.762,.944,.975)+vec3(.184)*smoothstep(.098,.176,v);
   alpha=(1.-smoothstep(.124,.246,v))*sin(3.14159*life)*.805;
  }
 `,`
  if(uv.x<1.5){
   p.x+=.008*sin(14.*B.y-12.*t+B.z)*B.y;
   p.z+=.014*sin(23.*B.y-17.*t+B.z)*B.y;
  }else{
   float life=fract(t*(1.39+B.z)+B.z*24.51);
   float speed=.218+.147*cos(24.*B.z);
   p.xz+=vec2(sin(uv.y),cos(uv.y))*speed*life;
   p.y+=uv.x>2.5?-(.042+.362*B.z)*sin(3.14159*life)
     :4.*life*(1.-life)*(.039+.128*B.z);
  }
 `,{transparent:true,depthWrite:false,forceSinglePass:true}))
 veil.renderOrder=3
}

export function fireflies({k,material}){
 const {grid,add,flush,roll}=k
 // Use one draw for the twilight lights, their halos and faint reflections.
 for(let i=0;i<74;i++){
  const x=roll(-7.56,7.56),y=roll(1.91,4.23),z=roll(-4.89,-1.33),phase=roll(0,91)
  const r=roll(.088,.167)
  for(const side of [1,-1]){
   if(side<0&&y>2.63)continue
   add(grid(1,1,(u,v)=>[x+(u-.5)*2*r,level+(y-level)*side+(v-.5)*2*r,z]),
    (_,y,z,j)=>[j%2-.5,Math.floor(j/2)-.5,phase],side)
  }
 }
 const lights=flush(null,false,material(`
  float pulse=pow(.5+.5*cos(B.z+t*(1.881+.22*sin(B.z))),5.);
  float low=step(.0,-U.x);
  if(low>.5&&rd.y>0.)discard;
  float a=length(B.xy*vec2(1.+low,1.));
  float core=1.-smoothstep(.012,.039,a);
  float halo=exp(-9.5*a);
  col=mix(vec3(1.36,1.74,.198),vec3(3.23,2.49,.946),core);
  alpha=(.72*mood.x+mood.y)*pulse*(halo*.84+core)*(1.-.816*low);
 `,`
  float phase=B.z;
  p.x+=.342*sin(.624*t+phase)+.135*cos(.386*t+3.43*phase);
  p.y+=uv.x*(.121*cos(.88*t+phase)+.069*sin(.61*t+2.4*phase));
  p.z+=.331*cos(.55*t+phase);
  if(uv.x<0.)p.x+=.064*sin(4.43*t+phase);
 `,{transparent:true,depthWrite:false,forceSinglePass:true}))
 lights.renderOrder=4
 return lights
}
