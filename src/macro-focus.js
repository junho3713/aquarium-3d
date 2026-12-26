import {Camera,DepthTexture,Mesh,PlaneGeometry,Scene,ShaderMaterial,Vector2,Vector4,WebGLRenderTarget,LinearMipmapLinearFilter} from 'three'

// Depth is affine in reciprocal view distance. Evaluate the signed blur
// radius directly in these units, with a small in-focus range for fins.
const fragmentShader=`
 uniform vec4 lens;
 uniform vec2 pixel;
 uniform sampler2D film,depthMap;
 varying vec2 uv0;
 float defocus(vec2 p){
  float distanceRatio=lens.x*(lens.y+(1.-textureLod(depthMap,p,0.).x)*lens.z);
  return 1.-distanceRatio;
 }
 void main(){
  vec3 centre=textureLod(film,uv0,0.).rgb;
  float delta=defocus(uv0);
  float radius=lens.w*smoothstep(.056,.578,abs(delta));
  if(radius<.36){gl_FragColor=vec4(centre,1.);return;}
  // The depth check keeps a feeler or a leg from bleeding into the rock
  // behind it. Choose a coarser texture level only for large blur circles.
  float level=max(0.,log2(max(radius,.5))-1.51);
  vec3 total=centre*centre;
  float weight=1.;
  vec2 ray=vec2(.75,.66144);
  mat2 golden=mat2(-.73737,.67549,-.67549,-.73737);
  for(int i=0;i<12;i++){
   vec2 p=uv0+pixel*ray*radius*sqrt((float(i)+.56)/12.);
   float q=defocus(p);
   float w=smoothstep(.012,.112,sign(delta)*q);
   vec3 value=textureLod(film,p,level).rgb;
   total+=w*value*value;
   weight+=w;
   ray=golden*ray;
  }
  vec3 bokeh=sqrt(total/weight);
  // Water absorbs reds with distance, even in the shaded canopy.
  float behind=smoothstep(.078,.61,delta);
  bokeh*=1.-vec3(.204,.082,.019)*behind;
  bokeh+=behind*vec3(.001,.041,.069);
  gl_FragColor=vec4(mix(centre,bokeh,smoothstep(.36,1.41,radius)),1.);
 }
`

// Allocate only on entry into a macro shot. The normal aquarium, gallery
// and ID picking passes stay on their original targets.
export function macroFocus(){
 const screen=new Scene(),flat=new Camera(),lens=new Vector4(),pixel=new Vector2()
 const uniforms={film:{value:null},depthMap:{value:null},lens:{value:lens},pixel:{value:pixel}}
 const effect=new ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
  vertexShader:`varying vec2 uv0;
   void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader})
 const quad=new Mesh(new PlaneGeometry(2,2),effect)
 quad.frustumCulled=false
 screen.add(quad)
 let target=null
 function release(){
  if(!target)return
  target.dispose()
  target=uniforms.film.value=uniforms.depthMap.value=null
 }
 function render(renderer,scene,camera,distance,aperture,fullQuality=true){
  const canvas=renderer.domElement
  if(!canvas||!aperture){
   release()
   renderer.render(scene,camera)
   return
  }
  const {width:w,height:h}=canvas
  // Crossing the pixel threshold during automatic downscaling must
  // never allocate additional multisampled colour and depth buffers.
  const samples=fullQuality&&w*h<=1600000?2:0
  if(target&&target.samples!==samples)release()
  if(!target){
   target=new WebGLRenderTarget(w,h,{depthTexture:new DepthTexture(w,h),generateMipmaps:true,
    minFilter:LinearMipmapLinearFilter,samples})
   uniforms.film.value=target.texture
   uniforms.depthMap.value=target.depthTexture
  }else if(target.width!==w||target.height!==h)target.setSize(w,h)
  pixel.set(1/w,1/h)
  lens.set(distance,1/camera.far,1/camera.near-1/camera.far,aperture*Math.min(w,h))
  const previous=renderer.getRenderTarget()
  try{
   renderer.setRenderTarget(target)
   renderer.render(scene,camera)
  }finally{
   renderer.setRenderTarget(previous)
  }
  renderer.render(screen,flat)
 }
 return {render,release}
}
